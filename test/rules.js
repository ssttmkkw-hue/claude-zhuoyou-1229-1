'use strict';
/* 规则测试：提前判定、换先手、线索方向错开、提议解析。运行：npm test */
const fs = require('fs'), path = require('path'), vm = require('vm'), assert = require('assert');
const read = f => fs.readFileSync(path.join(__dirname, '..', f), 'utf8');
const stub = read('server/room.js').match(/const STUB = `([\s\S]*?)`;/)[1];
const g = vm.runInNewContext(stub + read('src/game.js') + '\n' + read('src/room.js') + '\n({get S(){return S},set S(v){S=v},fresh,settled,isOver,finish,aiStudy,aiEncrypt,setAsk(f){askText=f},planClues,planSeries,setTeam,deal,parseCode,abcText,command,SETS})',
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

/* 成串线索：每组够打一整局，任何密码都能取出三条合规的，同一串一局只出一次，位置和词对得上 */
const CODES = [[1, 2, 3], [4, 3, 2], [2, 4, 1], [3, 1, 4]];
g.SETS.forEach((set, n) => {
  assert(set.m.length >= 7, '成串线索不够：' + set.w); assert(set.m.filter(m => m[4]).length >= 4, '开话题的太少：' + set.w);
  assert(set.e.length >= 5, '松一点的话题太少：' + set.w); set.e.forEach(m => assert(m.length === 5, '松话题要有名字：' + set.w));
  set.m.concat(set.e).forEach(m => { const a = m.slice(0, 4); assert(a.length === 4 && new Set(a).size === 4, '成串线索不全：' + set.w); a.forEach(t => assert(t.length >= 2 && t.length <= 8 && !/[0-9，。]/.test(t) && !set.w.some(w => [...w].some(c => t.includes(c))), '成串线索不合规：' + set.w + ' ' + t)); });
  g.S = g.fresh(); g.setTeam('R', n); const S = g.S, seen = new Set();
  for (let r = 1; r <= 6; r++) {
    const c = CODES[r % 4], l = g.planSeries('R', c); assert(l.length, '成串线索提前用完：' + set.w);
    const cl = l[0].cl, src = set.m.concat(set.e).find(m => c.every((k, i) => m[set.w.indexOf(S.words.R[k - 1])] === cl[i]));
    assert(src, '线索和词没对上：' + cl); assert(!seen.has(src.join()), '同一串重复使用：' + set.w); seen.add(src.join());
    c.forEach((k, i) => S.hist.R[k - 1].push({ r, t: cl[i] }));
  }
  /* 特征词只作后期调剂：一套里最多一条，另外两条是宽话 */
  const p = g.planClues('R', [1, 2, 3]); if (p) assert(p.filter((t, i) => S.study.R.line[i].includes(t)).length <= 1, '一套里特征词太多：' + p);
});

for (const t of ['提议 231', '先看看\n\n提议：231', '提议：A2 B3 C1', '提议：B3 C1 A2', '提议 124\n改主意了，提议 2-3-1']) assert.deepEqual(plain(g.parseCode(t, null)), [2, 3, 1], t);
assert.equal(g.abcText('酒桌归二\n\n提议：A2 B3 C1'), '酒桌归二　提议 231');
/* 两队的词组不能互相撞：一队的线索里不出现另一队的密词；换一组最多一次 */
for (let n = 0; n < 400; n++) {
  const S = g.S = g.fresh(); g.deal();
  const chk = () => ['R', 'B'].forEach(T => { const set = g.SETS.find(x => x.w.includes(S.words[T][0])), o = S.words[T === 'R' ? 'B' : 'R']; assert(set, '没用精选词组'); const t = JSON.stringify([set.l, set.q, set.m, set.e]); o.forEach(w => assert(!t.includes(w), `${set.w} 的线索里有对方的密词 ${w}`)); });
  chk(); S.stage = 'deal'; const a = S.words.R.join(); g.command('reroll'); const b = S.words.R.join(); assert.notEqual(a, b, '换一组没换'); chk(); g.command('reroll'); assert.equal(S.words.R.join(), b, '换一组用了两次');
}
/* 单人局：自己可以坐任何位置，缩人数时不会丢；先手可选 */
{ const S = g.S = g.fresh(); g.command('start', { n: '甲' }); g.command('psize', { n: 8 }); g.command('myseat', { T: 'B', i: 3 }); g.command('first', { T: 'B' });
  const at = () => ['R', 'B'].flatMap(T => g.S.seats[T].map((s, i) => (s.ai ? '' : T + i))).filter(Boolean).join();
  assert.equal(at(), 'B3'); assert.equal(g.S.first, 'B'); g.command('psize', { n: 4 }); assert.equal(at(), 'B0');
  g.deal(); g.S.stage = 'deal'; const r = g.S.words.R.join(), b = g.S.words.B.join(); g.command('reroll'); assert.equal(g.S.words.R.join(), r, '换了对手的词'); assert.notEqual(g.S.words.B.join(), b); }
/* 题库以外的词：现编话题，队友对不上的、对手猜得出的都要筛掉；出题提示里不含特征词打法 */
(async () => {
  const S = g.S = g.fresh(); S.stage = 'play'; S.words = { R: ['长城', '钢琴', '感冒', '老虎'], B: ['地震', '咖喱', '律师', '拖鞋'] }; S.cur = { code: [3, 1, 4] };
  const T = [['甲题', '每天', '过节', '偶尔', '就一天'], ['微露题', '没变化', '难得一回', '隔几天', '看缘分'], ['露底题', '每回', '过年', '有时', '就一回'], ['混乱题', '天天', '年年', '月月', '时时'], ['乙题', '贵得很', '白送', '便宜', '随缘'], ['丙题', '很吵', '不吭声', '嘀咕', '唱歌'], ['犯规题', '长长的', '白的', '黑的', '花的']];
  let prompts = [];
  g.setAsk(async p => { prompts.push(p);
    if (p.includes('准备话题库')) return JSON.stringify({ topics: T.map(x => ({ t: x[0], a: x.slice(1) })) });
    const rows = [...p.matchAll(/^\d+\. 甲 (\S+)  乙 (\S+)  丙 (\S+)  丁 (\S+)$/gm)].map(m => m.slice(1));
    if (p.includes('话题配对')) return JSON.stringify({ r: rows.map(r => { const t = T.find(x => x.includes(r[0])), n = r.map(v => t.indexOf(v)); return { n: t[0] === '混乱题' ? [n[1], n[0], n[2], n[3]] : n, sure: true }; }) });
    if (p.includes('话题猜词')) return JSON.stringify({ r: rows.map(r => { const t = T.find(x => x.includes(r[0])); return r.map(v => t[0] === '露底题' || (t[0] === '微露题' && v === '没变化') ? S.words.R[t.indexOf(v) - 1] : '空气'); }) });
    throw new Error('stop'); });
  await g.aiStudy('R');
  assert.equal(plain(S.study.R.ser).map(m => m[4]).sort().join(), ['甲题', '乙题', '丙题'].sort().join(), '现编话题没筛对');
  assert.deepEqual(plain(g.planSeries('R', [3, 1, 4])[0].cl).length, 3); assert.equal(g.planSeries('R', [3, 1, 4], 1, true)[0].topic, '微露题', '放水时没用松话题'); assert(prompts[0].includes('尺子'));
  console.log('规则测试通过');
})().catch(e => { console.error(e); process.exit(1); });
