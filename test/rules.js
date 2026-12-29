'use strict';
/* 规则测试：提前判定、换先手、线索方向错开、提议解析。运行：npm test */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const stub = read('server/room.js').match(/const STUB = `([\s\S]*?)`;/)[1];
const g = vm.runInNewContext(stub + read('src/game.js') + '\n' + read('src/room.js') + '\n({get S(){return S},set S(v){S=v},fresh,settled,isOver,finish,laneOf,planClues,planSeries,setTeam,deal,parseCode,abcText,command,SETS})',
  { console, setTimeout, window: { JM_PACE: 0 }, SRV: { push() {}, toast() {}, online: () => true, models: () => [] }, localStorage: { getItem: () => null, setItem() {} } });
const plain = x => JSON.parse(JSON.stringify(x));

/* 参数：先手、轮次、红截、红误、蓝截、蓝误、刚打完的是谁。返回赢家，没结束返回 null */
function end(first, round, rw, rb, bw, bb, turn = first) {
  const S = g.fresh(); Object.assign(S, { stage: 'play', step: 'reveal', first, turn, round, tok: { R: { w: rw, b: rb }, B: { w: bw, b: bb } } }); g.S = S;
  if (!g.isOver()) return null; g.finish(); return S.win.w;
}
assert.equal(end('R', 3, 0, 2, 0, 0), 'B', '红队失误 2 次，蓝队怎么打都赢');
assert.equal(end('R', 3, 0, 0, 2, 0), 'B', '红队被截 2 次，蓝队怎么打都赢');
assert.equal(end('B', 3, 0, 0, 0, 2), 'R', '蓝队先手时同样成立');
assert.equal(end('R', 3, 0, 0, 2, 1), null, '蓝队可能也失误 2 次，要打完');
assert.equal(end('R', 3, 1, 2, 0, 0), null, '红队可能也截满 2 次，要打完');
assert.equal(end('R', 3, 0, 1, 1, 0), null, '还没人达成');
assert.equal(end('R', 3, 1, 0, 0, 0, 'B'), null, '打完一轮没人达成');

g.S = g.fresh(); g.S.stage = 'over'; g.command('again'); assert.equal(g.S.first, 'B', '下一局蓝队先手');

/* 每组题连打四轮同一个词：不能连着两次强特征，也不能重复 */
g.SETS.forEach((set, n) => {
  assert(set.q.length === 4 && set.q.every((q, k) => q.length === 4 && q.every(c => ![...set.w[k]].some(ch => c.includes(ch)))), '低暴露线索不合规：' + set.w);
  assert(set.e.length === 4 && set.e.every((q, k) => q.length === 3 && q.every(c => c.length <= 8 && ![...set.w[k]].some(ch => c.includes(ch)))), '极限线索不合规：' + set.w);
  g.S = g.fresh(); g.setTeam('R', n); const S = g.S; S.seats.R.forEach(s => { s.ai = true; });
  let last = null; const seen = new Set();
  for (let r = 1; r <= 4; r++) {
    S.round = r; const lane = g.laneOf('R', 1, r), clues = g.planClues('R', [1, 2, 3], r);
    assert(!(lane === 'hot' && last === 'hot'), '连着两次强特征'); last = lane;
    if (r >= 3) { assert.equal(lane, 'edge', '第三轮起走极限打法'); if (r === 3) clues.forEach((t, i) => assert(S.study.R.words[i].edge.includes(t), '第三轮没用比较型线索：' + t)); }
    clues.forEach((t, i) => { assert(t && !seen.has(t), '线索重复：' + t); seen.add(t); S.hist.R[i].push({ r, t }); });
  }
});

/* 预演过的成串线索：每组够用，任何密码都能取出三条合规的，同一串一局只出一次 */
g.SETS.forEach((set, n) => {
  assert((set.m || []).length >= 4, '成串线索不够：' + set.w);
  set.m.forEach(m => { assert(m.length === 4 && new Set(m).size === 4, '成串线索不全：' + set.w); m.forEach(t => assert(t.length >= 2 && t.length <= 8 && !set.w.some(w => [...w].some(c => t.includes(c))), '成串线索不合规：' + set.w + ' ' + t)); });
  g.S = g.fresh(); g.setTeam('R', n); const S = g.S, seen = new Set();
  for (let r = 3; r < 3 + set.m.length; r++) {
    const c = [[1, 2, 3], [4, 3, 2], [2, 4, 1]][r % 3], l = g.planSeries('R', c); assert(l.length, '成串线索提前用完：' + set.w);
    const ser = S.study.R.ser.find(m => c.every((k, i) => m[k - 1] === l[0][i])); assert(ser && !seen.has(ser.join()), '同一串重复使用：' + set.w); seen.add(ser.join());
    c.forEach((k, i) => { assert.equal(set.w[set.m.find(m => m.includes(l[0][i]) && ser.every(t => m.includes(t))).indexOf(l[0][i])], S.words.R[k - 1], '线索和词没对上'); S.hist.R[k - 1].push({ r, t: l[0][i] }); });
  }
});

for (const t of ['提议 231', '先看看\n\n提议：231', '提议：A2 B3 C1', '提议：B3 C1 A2', '提议 124\n改主意了，提议 2-3-1']) assert.deepEqual(plain(g.parseCode(t, null)), [2, 3, 1], t);
assert.equal(g.abcText('酒桌归二\n\n提议：A2 B3 C1'), '酒桌归二　提议 231');
/* 两队的词组不能互相撞：一队的线索里不出现另一队的密词；换一组最多一次 */
for (let n = 0; n < 400; n++) {
  const S = g.S = g.fresh(); g.deal();
  const chk = () => ['R', 'B'].forEach(T => { const set = g.SETS.find(x => x.w.includes(S.words[T][0])), o = S.words[T === 'R' ? 'B' : 'R']; assert(set, '没用精选词组'); const t = JSON.stringify([set.p, set.l, set.e, set.m]); o.forEach(w => assert(!t.includes(w), `${set.w} 的线索里有对方的密词 ${w}`)); });
  chk(); S.stage = 'deal'; const a = S.words.R.join(); g.command('reroll'); const b = S.words.R.join(); assert.notEqual(a, b, '换一组没换'); chk(); g.command('reroll'); assert.equal(S.words.R.join(), b, '换一组用了两次');
}
/* 单人局：自己可以坐任何位置，缩人数时不会丢；先手可选 */
{ const S = g.S = g.fresh(); g.command('start', { n: '甲' }); g.command('psize', { n: 8 }); g.command('myseat', { T: 'B', i: 3 }); g.command('first', { T: 'B' });
  const at = () => ['R', 'B'].flatMap(T => g.S.seats[T].map((s, i) => (s.ai ? '' : T + i))).filter(Boolean).join();
  assert.equal(at(), 'B3'); assert.equal(g.S.first, 'B'); g.command('psize', { n: 4 }); assert.equal(at(), 'B0');
  g.deal(); g.S.stage = 'deal'; const r = g.S.words.R.join(), b = g.S.words.B.join(); g.command('reroll'); assert.equal(g.S.words.R.join(), r, '换了对手的词'); assert.notEqual(g.S.words.B.join(), b); }
console.log('规则测试通过');
