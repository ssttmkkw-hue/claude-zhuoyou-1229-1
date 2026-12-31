'use strict';
/* 无头联机测试：起一台用假 AI 的服务器，真的连 WebSocket 打完整局，并逐条检查消息有没有泄露。
   运行：npm test */
const { spawn } = require('child_process'), path = require('path'), assert = require('assert'), crypto = require('crypto'), WebSocket = require('ws');
const root = path.join(__dirname, '..'), sleep = ms => new Promise(r => setTimeout(r, ms));
const until = async (f, what, ms = 20000) => { const t = Date.now(); for (;;) { const v = f(); if (v) return v; if (Date.now() - t > ms) throw new Error('等不到：' + what); await sleep(15); } };
async function serve(port, env) {
  const p = spawn('node', ['server/index.js'], { cwd: root, env: { ...process.env, AI_PROVIDER: 'mock', MOCK_MS: '15', PACE: '0', OFFLINE_MS: '400', HOST_MS: '500', TICK_MS: '100', PORT: port, ...env } });
  let log = ''; p.stdout.on('data', d => { log += d; }); p.stderr.on('data', d => { log += d; });
  await until(() => /端口/.test(log), '服务器启动'); return { port, stop: () => p.kill(), log: () => log };
}
class Bot {
  constructor(port, n) { this.port = port; this.n = n; this.token = crypto.randomUUID(); this.S = null; this.raw = []; this.auto = true; this.toasts = []; this.all = []; }
  open(code) {
    return new Promise((ok, no) => {
      const w = this.w = new WebSocket(`ws://127.0.0.1:${this.port}/ws`);
      w.on('open', () => w.send(JSON.stringify({ t: 'hello', token: this.token, code })));
      w.on('close', c => { this.closed = c; no(new Error('关闭 ' + c)); }); w.on('error', () => {});
      w.on('message', d => { const m = JSON.parse(d); this.on(m, String(d)); if (m.t === 'welcome') ok(this); });
    });
  }
  send(m) { this.w.send(JSON.stringify(m)); }
  cmd(a, d) { this.send({ t: 'cmd', a, d }); }
  key() { const S = this.S; return [S.gid, S.stage, S.round, S.turn, S.step].join('|'); }
  act(a) { this.send({ t: 'act', a: { ...a, k: this.key() } }); }
  seat() { if (!this.S.mp) return this.S.seats.R[0].ai ? null : { T: 'R', i: 0 }; for (const T of ['R', 'B']) { const i = this.S.seats[T].findIndex(s => s.uid === this.uid); if (i >= 0) return { T, i }; } return null; }
  on(m, raw) {
    if (m.t === 'welcome') { this.uid = m.uid; this.info = m.info; }
    if (m.t === 'toast') this.toasts.push(m.m);
    if (m.t === 'gone') { this.gone = true; this.S = null; }
    if (m.t !== 'up') return;
    this.S = m.full ? m.d : { ...this.S, ...m.d }; this.room = m.code;
    this.raw.push({ raw, stage: this.S.stage, gid: this.S.gid, T: (this.seat() || {}).T }); this.audit();
    if (this.auto) this.play();
  }
  audit() {
    const S = this.S, c = S.cur, M = this.seat(), over = S.stage === 'over', watch = !S.mp && !M;
    assert(!('study' in S), '不该下发线索库'); if (over || watch) return;
    for (const T of ['R', 'B']) if (!M || M.T !== T) { assert.equal(S.words[T].length, 0, '看到了对方密词'); S.log.forEach(x => x.team === T && assert(!x.note, '看到了对方出题思路')); }
    if (c && S.step !== 'reveal') {
      const enc = M && M.T === S.turn && M.i === (S.round - 1) % S.seats[S.turn].length;
      if (!enc) assert(!c.code, '提前看到了密码'); assert(!c.dec && !c.int, '提前看到了猜测'); assert(!c.note);
      if (S.step === 'guess' && M) {
        const own = M.T === S.turn, can = S.round > 1 || S.opts.first === 'none'; assert(!Object.keys(c.pk || {}).some(t => t !== M.T), '看到了对方正在选的号');
        if (own ? !enc && !c.dn.decode : can && !c.dn.intercept) assert(!((own ? c.talk : c.dtalk) || []).length, '自己还没交，就看到了对方的讨论');
      }
    }
  }
  play() {
    const S = this.S, M = this.seat(), c = S.cur; if (!M || S.stage !== 'play') return;
    const k = this.key() + (c.rdy || []).includes(this.uid); if (this.did === k) return; const n = S.seats[S.turn].length, e = (S.round - 1) % n;
    if (S.step === 'encrypt' && M.T === S.turn && M.i === e) { this.did = k; this.act({ t: 'encrypt', clues: ['说来话长', '隔壁老张', '不好意思'] }); }
    if (S.step === 'guess' && (M.T === S.turn ? M.i !== e && !c.dn.decode : (S.round > 1 || S.opts.first === 'none') && !c.dn.intercept)) { this.did = k; this.act({ t: 'guess', code: crypto.randomInt(2) ? [1, 2, 3] : [4, 3, 1] }); }
    if (S.step === 'reveal') { this.did = k; if (S.mp) this.act({ t: 'next' }); else this.cmd('next'); }
  }
}
/* 事后再查一遍原文：终局之前，任何一条消息里都不能出现对方的密词 */
function leaks(bots, words) { let n = 0; for (const b of bots) for (const r of b.raw) { if (r.stage === 'over' || !words[r.gid]) continue; n++; assert(!r.raw.includes('"ix"'), '讨论结论提前发给了玩家'); for (const T of ['R', 'B']) if (r.T !== T) for (const w of words[r.gid][T]) assert(!r.raw.includes(w), `${b.n} 收到了 ${T} 的密词 ${w}`); } return n; }
const pass = t => console.log('  通过 ' + t);

(async () => {
  const s = await serve(3121), a = [];
  try {
    /* 1 四位真人，打完整局 */
    for (const n of ['甲', '乙', '丙', '丁']) a.push(await new Bot(3121, n).open());
    const [h, b, c, d] = a, words = {};
    h.send({ t: 'create', size: 4, n: '甲' }); await until(() => h.S && h.S.mp, '开房');
    for (const x of [b, c, d]) { x.send({ t: 'join', code: h.room, n: x.n }); await until(() => x.S && x.seat(), '入座'); }
    b.cmd('mp-start'); b.cmd('model', { m: 'mock-2' }); await sleep(60); assert.equal(h.S.stage, 'lobby', '不是房主也能开局');
    h.cmd('mp-start'); await until(() => a.every(x => x.S.stage === 'deal'), '发词'); h.cmd('dealt');
    await until(() => a.every(x => x.S.stage === 'over'), '四人局打完'); words[h.S.gid] = h.S.words;
    pass(`四位真人打完 ${h.S.round} 轮，${leaks(a, words)} 条消息无泄露`);

    /* 2 两真人加两 AI，中途掉线、代打、重连、换房主 */
    h.cmd('again'); await until(() => h.S.stage === 'lobby', '回房间'); d.send({ t: 'leave' }); c.send({ t: 'leave' });
    await until(() => h.S.seats.R.concat(h.S.seats.B).filter(x => x.ai).length === 2, '空位给 AI');
    h.cmd('model', { m: 'mock-2', T: 'R', i: h.S.seats.R.findIndex(x => x.ai) }); h.cmd('opt', { k: 'max', v: '6' });
    await until(() => h.S.opts.max === 6 && h.S.seats.R.some(x => x.m === 'mock-2'), '房主改设置和模型'); pass('房主可改设置，单个座位可换模型');
    h.auto = false; h.cmd('mp-start'); await until(() => h.S.stage === 'deal', '发词'); h.cmd('dealt'); await until(() => h.S.stage === 'play', '开始');
    h.w.close(); await sleep(50); assert(b.S.stage === 'play'); await h.open().catch(() => {}); await until(() => h.S.stage === 'play', '重连');
    assert(h.seat(), '重连后座位没了'); pass('刷新重连回到原座位');
    h.w.close(); h.w.removeAllListeners('message'); h.S = null;
    await until(() => b.S.mp.host === b.uid, '换房主', 8000); pass('房主掉线后自动换房主');
    await until(() => b.S.stage === 'over', '掉线的人由 AI 代打到结束', 40000); words[b.S.gid] = b.S.words; pass('掉线玩家由 AI 代打，对局没有卡住');
    leaks([h, b], words);

    /* 2b 倒计时：两队同时猜，同队共用一份答案；到点自动交、自动写、自动进下一步 */
    const q = await serve(3124, { ENCRYPT_MS: '1500', GUESS_MS: '1500', REVEAL_MS: '900' });
    try {
      const t = []; for (const n of ['子', '丑', '寅', '卯', '辰', '巳']) t.push(Object.assign(await new Bot(3124, n).open(), { auto: false }));
      const z = t[0]; z.send({ t: 'create', size: 6, n: '子', opts: { first: 'none' } }); await until(() => z.S && z.S.mp, '开房');
      for (const x of t.slice(1)) { x.send({ t: 'join', code: z.room, n: x.n }); await until(() => x.S && x.seat(), '入座'); }
      z.cmd('mp-start'); await until(() => z.S.stage === 'deal', '发词'); z.cmd('dealt'); await until(() => t.every(x => x.S.stage === 'play'), '开打');
      const at = (T, i) => t.find(x => x.seat().T === T && x.seat().i === i), T = z.S.turn, O = T === 'R' ? 'B' : 'R';
      assert(z.S.cur.due > Date.now() - 100, '没有倒计时'); await until(() => z.S.step === 'guess', '写线索超时由 AI 代写', 6000);
      at(T, 1).act({ t: 'pick', v: [1, 2, 0] }); at(T, 2).act({ t: 'guess', code: [9, 9, 9] }); await until(() => at(T, 2).S.cur.pk && at(T, 2).S.cur.pk[T].v.join() === '1,2,0', '同队看到选号');
      at(O, 0).act({ t: 'pick', v: [4, 3, 2] }); at(T, 0).act({ t: 'guess', code: [1, 2, 3] }); await sleep(80); assert(!z.S.cur.dn.decode, '加密的人不能替队友交');
      at(T, 2).act({ t: 'guess', code: [2, 1, 4] }); await until(() => z.S.cur.dn && z.S.cur.dn.decode && !z.S.cur.dn.intercept, '先交的等另一队'); assert.equal(z.S.step, 'guess');
      at(T, 1).act({ t: 'guess', code: [3, 1, 4] }); await until(() => z.S.step === 'reveal', '到点自动交选好的答案', 5000);
      assert.equal(z.S.cur.dec.join(), '2,1,4', '交过以后不能再改'); assert.equal(z.S.cur.int.join(), '4,3,2'); const r = z.S.turn;
      await until(() => z.S.step === 'encrypt' && z.S.turn !== r, '没人点也自动进下一步', 5000); await until(() => z.S.step === 'reveal', '全程没人动也走得完', 9000);
      const t0 = Date.now(); t.forEach(x => x.act({ t: 'next' })); await until(() => z.S.step !== 'reveal' || z.S.stage === 'over', '都点了就提前'); assert(Date.now() - t0 < 600);
      pass('两队同时猜、共用答案、倒计时到点自动推进'); assert(!/\[room\]|\[出错\]|Error/.test(q.log()), q.log());
    } finally { q.stop(); }

    /* 3 单人 */
    const e = await new Bot(3121, '戊').open(); e.send({ t: 'solo', n: '<b>戊', opts: { size: 6, ai: 'quick', model: 'mock-2', max: 'x' } });
    await until(() => e.S && e.S.stage === 'pick', '选人'); assert.equal(e.S.opts.model, 'mock-2'); assert.equal(e.S.opts.max, 8); assert.equal(e.S.seats.R[0].n, 'b戊');
    e.cmd('cast', { T: 'R', i: 1, id: 'she' }); e.cmd('model', { m: 'mock', T: 'B', i: 0 }); e.cmd('model', { m: 'nope' });
    await until(() => e.S.seats.R[1].n === '海蛇' && e.S.seats.B[0].m === 'mock', '换特工和模型'); assert.equal(e.S.opts.model, 'mock-2');
    e.cmd('go'); await until(() => e.S.stage === 'deal', '发词'); e.cmd('dealt'); await until(() => e.S.stage === 'over', '单人局打完').catch(x => { console.log(e.key(), e.did, e.S.err, JSON.stringify(e.S.cur), e.toasts, s.log()); throw x; }); words[e.S.gid] = e.S.words;
    leaks([e], words); pass('单人局：选人、选模型、打完，无泄露');
    /* 4 看 AI 对战 */
    const w = await new Bot(3121, '己').open(); w.send({ t: 'solo', watch: true }); await until(() => w.S && w.S.stage === 'play', '开始'); assert(w.S.words.R.length && w.S.words.B.length);
    await until(() => { if (w.S.step === 'reveal' && w.k !== w.key()) { w.k = w.key(); w.cmd('next'); } return w.S.stage === 'over'; }, 'AI 对战打完', 40000); pass('AI 对战打完');
    /* 5 乱发消息 */
    for (const m of ['x', '{}', '[]', 'null', '{"t":"act"}', '{"t":"act","a":{"t":"leave"}}', '{"t":"cmd","a":"constructor","d":{"T":"__proto__"}}', '{"t":"cmd","a":"cast","d":{"T":"constructor","i":0}}', '{"t":"join","code":{}}']) w.w.send(m);
    await sleep(80); const r = await fetch('http://127.0.0.1:3121/health').then(x => x.json()); assert(r.ok);
    for (const p of ['/package.json', '/server/index.js', '/../package.json', '/.env']) assert.equal((await fetch('http://127.0.0.1:3121' + p)).status, 404); pass('乱发消息不崩，仓库文件拿不到');
    assert(!/\[room\]|Error/.test(s.log()), s.log());
  } finally { s.stop(); }

  /* 6 访问码；没有密钥 */
  const s2 = await serve(3122, { ACCESS_CODE: 'abc' });
  try { await assert.rejects(new Bot(3122, 'x').open('no'), /4001/); await new Bot(3122, 'x').open('abc'); pass('访问码不对进不来'); } finally { s2.stop(); }
  const s3 = await serve(3123, { AI_PROVIDER: '', ANTHROPIC_API_KEY: '', DASHSCOPE_API_KEY: '' });
  try { const x = await new Bot(3123, 'x').open(); assert(x.info.models.length >= 4 && x.info.models.every(m => !m.ok)); x.send({ t: 'solo' }); await until(() => x.toasts.length, '提示没配密钥'); pass('没配密钥时给出提示'); } finally { s3.stop(); }
  console.log('全部通过'); process.exit(0);
})().catch(e => { console.error('失败：', e); process.exit(1); });
