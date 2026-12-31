'use strict';
/* 掉线测试：4 / 6 / 8 人的真人局，打的过程中随机断线、重连、刷新、误点离开再回来。
   每桌都要能打完，不能卡住，也不能把对方的密词发错人。运行：npm run test:chaos */
const { spawn } = require('child_process'), path = require('path'), assert = require('assert'), crypto = require('crypto'), WebSocket = require('ws');
const root = path.join(__dirname, '..'), PORT = 3141, sleep = ms => new Promise(r => setTimeout(r, ms)), rnd = n => crypto.randomInt(n);
const until = async (f, what, ms = 25000) => { const t = Date.now(); for (;;) { const v = f(); if (v) return v; if (Date.now() - t > ms) throw new Error('等不到：' + what); await sleep(15); } };
/* 加密的人把密码悄悄记在这里，队友多半能猜对，局才打得长 */
const TRUE = new Map();
class P {
  constructor(n) { this.n = n; this.token = crypto.randomUUID(); this.S = null; this.back = 0; this.toasts = []; this.kills = 0; }
  open() {
    return new Promise(ok => {
      const w = this.w = new WebSocket(`ws://127.0.0.1:${PORT}/ws`); w.on('error', () => {});
      w.on('open', () => w.send(JSON.stringify({ t: 'hello', token: this.token })));
      w.on('message', d => { if (this.w !== w) return; const m = JSON.parse(d);
        if (m.t === 'welcome') { this.uid = m.uid; this.inRoom = m.room; ok(this); }
        if (m.t === 'toast') this.toasts.push(m.m);
        if (m.t === 'up') { this.S = m.full ? m.d : { ...this.S, ...m.d }; this.room = m.code; this.check(); this.play(); } });
    });
  }
  send(m) { if (this.w.readyState === 1) this.w.send(JSON.stringify(m)); }
  seat() { for (const T of ['R', 'B']) { const i = this.S.seats[T].findIndex(s => s.uid === this.uid); if (i >= 0) return { T, i }; } return null; }
  key() { const S = this.S; return [S.gid, S.stage, S.round, S.turn, S.step].join('|'); }
  check() {
    const S = this.S, M = this.seat(); if (S.stage === 'over' || S.stage === 'lobby') return; assert(!('was' in S), '离座名单不该下发');
    for (const T of ['R', 'B']) if (!M || M.T !== T) { assert.equal((S.words[T] || []).length, 0, this.n + ' 看到了对方密词'); S.log.forEach(x => x.team === T && assert(!x.note && !x.dwhy, '看到了对方的思路')); }
  }
  play() {
    const S = this.S, M = this.seat(); if (!M || S.stage !== 'play') return;
    const k = this.key(); if (this.did === k) return; const e = (S.round - 1) % S.seats[S.turn].length, act = a => { this.did = k; setTimeout(() => this.send({ t: 'act', a: { ...a, k } }), rnd(25)); };
    if (S.step === 'encrypt' && M.T === S.turn && M.i === e) { TRUE.set(k.replace(/\|\w+$/, ''), S.cur.code); act({ t: 'encrypt', clues: ['说来话长', '隔壁老张', '不好意思'] }); }
    else if (S.step === 'guess' && (M.T === S.turn ? M.i !== e && !S.cur.dn.decode : S.round > 1 && !S.cur.dn.intercept)) act(rnd(3) ? { t: 'guess', code: M.T === S.turn && rnd(20) && TRUE.get(k.replace(/\|\w+$/, '')) || [[1, 2, 3], [4, 3, 1], [2, 4, 1], [3, 1, 4]][rnd(4)] } : { t: 'say', text: '我再想想', pick: [1, 2, 3] });
    else if (S.step === 'reveal') act({ t: 'next' });
  }
}
async function table(size, humans, id) {
  const ps = []; for (let i = 0; i < humans; i++) ps.push(await new P('玩' + id + i).open());
  const h = ps[0]; h.send({ t: 'create', size, n: h.n, opts: { max: 6 } }); await until(() => h.S && h.S.mp, '开房');
  for (const p of ps.slice(1)) { p.send({ t: 'join', code: h.room, n: p.n }); await until(() => p.S && p.seat(), '入座'); }
  h.send({ t: 'cmd', a: 'mp-start' }); await until(() => h.S.stage === 'deal', '发词'); h.send({ t: 'cmd', a: 'dealt' });
  await until(() => ps.every(p => p.S.stage !== 'lobby' && p.S.stage !== 'deal'), '开打');
  const seats = new Map(ps.map(p => [p, JSON.stringify(p.seat())])); let cuts = 0, leaves = 0; const over = () => ps.some(p => p.S && p.S.stage === 'over'), t0 = Date.now();
  while (!over()) {
    assert(Date.now() - t0 < 50000, `${size} 人局卡住：${ps.map(p => p.key()).join(' / ')}`); await sleep(20 + rnd(90)); if (over()) break;
    const p = ps[rnd(ps.length)], kind = rnd(4);
    if (kind === 3 && leaves < 3 && p.S.stage === 'play') { /* 误点离开，再用房间号回来 */
      p.send({ t: 'leave' }); await sleep(30 + rnd(120)); p.S = null; p.did = ''; p.send({ t: 'join', code: h.room, n: p.n }); await until(() => p.S, '回到房间'); leaves++;
      if (p.S.stage === 'play') assert.equal(JSON.stringify(p.seat()), seats.get(p), '离开后没坐回原座位'); }
    else { /* 断线：有时直接掐断，有时旧连接还没断新连接就来了 */
      if (kind === 0) { await p.open(); } else { p.w.terminate(); await sleep(rnd(500)); await p.open(); } p.did = ''; cuts++; assert(p.inRoom, '重连后丢了房间');
      await sleep(40); if (p.S.stage === 'play') assert.equal(JSON.stringify(p.seat()), seats.get(p), '重连后座位变了'); }
  }
  await Promise.all(ps.map(async p => { if (p.w.readyState !== 1) await p.open(); await until(() => p.S && p.S.stage === 'over', '所有人都看到终局'); }));
  assert.equal(new Set(ps.map(p => JSON.stringify([p.S.words, p.S.win, p.S.log.length]))).size, 1, '各人看到的结果不一样');
  console.log(`  通过 ${size} 人局（真人 ${humans}）：断线 ${cuts} 次、离开又回来 ${leaves} 次，打完 ${ps[0].S.round} 轮，各人结果一致`);
  h.w.readyState === 1 && ps[0].send({ t: 'leave' }); ps.slice(1).forEach(p => p.send({ t: 'leave' }));
}
(async () => {
  const s = spawn('node', ['server/index.js'], { cwd: root, env: { ...process.env, AI_PROVIDER: 'mock', MOCK_MS: '15', PACE: '0', OFFLINE_MS: '300', HOST_MS: '400', TICK_MS: '100', PORT } }); let log = '';
  s.stdout.on('data', d => { log += d; }); s.stderr.on('data', d => { log += d; });
  try {
    await until(() => /端口/.test(log), '启动');
    await Promise.all([[4, 4], [4, 2], [6, 6], [6, 3], [8, 8], [8, 5]].flatMap(([a, b], i) => [table(a, b, i), table(a, b, i + 6)]));
    assert(!/\[room\]|\[出错\]|Error/.test(log), log); console.log('掉线测试全部通过');
  } finally { s.kill(); }
  process.exit(0);
})().catch(e => { console.error('失败：', e); process.exit(1); });
