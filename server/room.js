'use strict';
/* 一桌游戏。规则直接用网页那份 src/game.js + src/room.js，每桌一个独立的运行环境，
   所以规则只写一遍，网页和服务器不会各说各话 */
const vm = require('vm'), fs = require('fs'), path = require('path');
const ai = require('./ai'), { viewFor } = require('./view');
const src = f => fs.readFileSync(path.join(__dirname, '..', 'src', f), 'utf8');
/* 规则代码里会顺手碰一下页面，服务器上没有页面，给几个空壳 */
const STUB = `
const document={querySelector:()=>NODE,getElementById:()=>null,querySelectorAll:()=>[]},NODE={textContent:'',scrollTop:0};
const render=()=>{},renderSheet=()=>{},stick=()=>{},toast=m=>SRV.toast(m),online=u=>SRV.online(u),pushState=s=>SRV.push(s),sendAct=()=>{};
const seatIdx=(T,who)=>Math.max(0,S.seats[T].findIndex(s=>String(who).replace('（AI）','')===s.n));
`;
const TAIL = `
({get S(){return S},set S(v){S=v},ai(f){sample=f;sampleState=f?'ok':'none'},stop(){S.gid='x';S.stage='setup'},
  command,remoteAct,watchdog,runAI,seatPlayer,unseat,uniqName,okLook,fresh,mkSeats,seatOf,okOpts(o){const x={...fresh(null,null).opts};for(const k in OPTV){const v=k==='max'||k==='size'?+(o||{})[k]:(o||{})[k];if(OPTV[k].includes(v))x[k]=v}return x},
  solo(a){const M=me();if(M)applyAct(M,a)}})`;
const code = new vm.Script(STUB + src('game.js') + '\n' + src('room.js') + '\n' + TAIL, { filename: 'jiema-rules.js' });
const PACE = process.env.PACE === undefined ? undefined : +process.env.PACE;
/* 不设就用规则里的默认时长（src/game.js 的 LIMIT） */
const LIMIT = { off: +process.env.OFFLINE_MS || 0, encrypt: +process.env.ENCRYPT_MS || 0, guess: +process.env.GUESS_MS || 0, reveal: +process.env.REVEAL_MS || 0 };
const HOST_MS = +(process.env.HOST_MS || 45e3);
/* 每个人最近玩过的题组，免得连着抽到同一组。只记在内存里 */
const memory = new Map();
const memOf = uid => { if (!memory.has(uid)) { if (memory.size > 2000) memory.delete(memory.keys().next().value); memory.set(uid, {}); } return memory.get(uid); };

class Room {
  constructor(id, owner, sessions) {
    this.id = id; this.owner = owner; this.sessions = sessions; this.members = new Set([owner]);
    this.sent = new Map(); this.timer = null; this.due = 0; this.dead = false; this.empty = 0; this.hostOff = 0; this.who = null;
    const mem = memOf(owner);
    this.g = code.runInNewContext({
      console, setTimeout, clearTimeout, setInterval, clearInterval,
      window: { JM_PACE: PACE },
      localStorage: { getItem: k => (k in mem ? mem[k] : null), setItem: (k, v) => { if (/^jiema4-(sets|n)$/.test(k)) mem[k] = String(v); }, removeItem: k => { delete mem[k]; } },
      SRV: {
        limit: LIMIT, models: () => ai.usable(), anyone: () => !this.dead && [...this.members].some(u => this.isOn(u)),
        online: u => this.isOn(u), push: slow => this.push(slow), toast: m => this.toast(this.who, m),
      },
    });
    if (ai.usable().length) this.g.ai((p, o) => ai.ask(p, { model: o.model, deep: o.modelTier === 'complex', onText: o.onText && (text => o.onText({ text })), alive: () => !this.dead }));
    else this.g.ai(null);
  }
  isOn(uid) { const s = this.sessions.get(uid); return !!s && s.room === this && !!s.ws && s.ws.readyState === 1; }
  send(uid, m) { if (this.isOn(uid)) this.sessions.get(uid).ws.send(JSON.stringify(m)); }
  toast(uid, m) { if (uid) this.send(uid, { t: 'toast', m }); else this.members.forEach(u => this.send(u, { t: 'toast', m })); }
  options(o) { const x = this.g.okOpts(o), m = o && o.model; if (ai.usable().includes(m)) x.model = m; return x; }

  openSolo(d) { this.g.S = this.g.fresh(null, this.options(d.opts)); this.run(this.owner, () => this.g.command(d.watch ? 'watch' : 'start', { n: name(d.n), lk: d.lk }, this.owner)); this.push(); }
  openTable(d) {
    const g = this.g, size = [4, 6, 8].includes(+d.size) ? +d.size : 4, o = { ...this.options(d.opts), size };
    const S = g.fresh(g.mkSeats(size, null, true), o);
    S.stage = 'lobby'; S.mp = { code: this.id, host: this.owner }; g.S = S;
    S.seats.R[0] = { n: g.uniqName(name(d.n), this.owner), ai: false, uid: this.owner, lk: g.okLook(d.lk) };
    this.push();
  }
  join(uid, n, lk) {
    this.members.add(uid);
    const had = this.g.seatOf(uid), play = this.g.S.stage !== 'lobby';
    if (!play || !had) this.run(uid, () => this.g.seatPlayer(uid, { n: name(n), lk }));
    if (play && !had) { const back = this.g.seatOf(uid); setTimeout(() => this.toast(uid, back ? '欢迎回来，还是原来的座位' : '对局已经开始，你先旁观'), 50); }
    this.push(); this.presence();
  }
  run(uid, f) { this.who = uid; try { f(); } catch (e) { console.error('[room]', this.id, e); } this.who = null; }
  act(uid, a) {
    if (!a || typeof a !== 'object' || !['next', 'encrypt', 'guess', 'say', 'ask', 'pick'].includes(a.t)) return;
    this.run(uid, () => (this.g.S.mp ? this.g.remoteAct(uid, a) : uid === this.owner && this.g.solo(a)));
  }
  cmd(uid, a, d) { if (!this.g.S.mp && uid !== this.owner) return; this.run(uid, () => this.g.command(String(a), d && typeof d === 'object' ? { ...d, ...(d.n !== undefined && typeof d.n !== 'number' ? { n: name(d.n) } : {}) } : {}, uid)); }
  leave(uid) {
    const seat = this.g.S.mp && this.g.seatOf(uid);
    this.members.delete(uid); this.sent.delete(uid);
    if (!this.g.S.mp || !this.members.size) return this.close();
    if (seat) this.run(uid, () => this.g.unseat(seat));
    if (this.g.S.mp.host === uid) this.passHost();
    this.push(); this.presence();
  }
  /* 房主走了或掉线太久，换一位在线的人当房主 */
  passHost() {
    const S = this.g.S, us = S.seats.R.concat(S.seats.B).filter(s => !s.ai).map(s => s.uid).concat([...this.members]);
    const n = us.find(u => u !== S.mp.host && this.isOn(u)); if (!n) return;
    S.mp.host = n; this.hostOff = 0; this.push(); this.toast(n, '你现在是房主');
  }
  back(uid) { this.sent.delete(uid); this.flushTo(uid); this.presence(); this.g.runAI(); }
  presence() { const on = [...this.members].filter(u => this.isOn(u)); this.members.forEach(u => this.send(u, { t: 'on', on })); }
  tick(now) {
    if (this.dead) return;
    if ([...this.members].some(u => this.isOn(u))) this.empty = 0; else if (!this.empty) this.empty = now;
    const mp = this.g.S.mp;
    if (mp) {
      if (this.isOn(mp.host)) this.hostOff = 0; else if (!this.hostOff) this.hostOff = now; else if (now - this.hostOff > HOST_MS) this.passHost();
      this.run(null, () => this.g.watchdog());
    }
  }
  /* 推送：把很近的几次改动并成一条；只发有变化的字段 */
  push(slow) {
    if (this.dead) return;
    const at = Date.now() + (slow ? 300 : 40);
    if (this.timer) { if (at >= this.due) return; clearTimeout(this.timer); }
    this.due = at; this.timer = setTimeout(() => { this.timer = null; this.members.forEach(u => this.flushTo(u)); }, at - Date.now());
  }
  flushTo(uid) {
    if (this.dead || !this.isOn(uid)) return;
    const v = viewFor(this.g.S, uid), old = this.sent.get(uid), now = {}, d = {};
    let n = 0, full = !old || old.gid !== JSON.stringify(v.gid);
    for (const k in v) { if (v[k] === undefined) continue; now[k] = JSON.stringify(v[k]); }
    if (old) for (const k in old) if (!(k in now)) full = true;
    for (const k in now) if (full || old[k] !== now[k]) { d[k] = v[k]; n++; }
    if (!n) return;
    this.sent.set(uid, now);
    this.send(uid, { t: 'up', code: this.id, now: Date.now(), full, d, ...(full ? { on: [...this.members].filter(u => this.isOn(u)) } : {}) });
  }
  close(msg) {
    if (this.dead) return;
    this.members.forEach(u => { this.send(u, { t: 'gone', m: msg || '' }); const s = this.sessions.get(u); if (s && s.room === this) s.room = null; });
    this.dead = true; clearTimeout(this.timer); this.g.stop();
  }
}
const name = n => String(n === undefined || n === null ? '' : n).replace(/[\u0000-\u001f<>]/g, '').trim().slice(0, 8);
module.exports = { Room };
