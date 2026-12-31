'use strict';
/* 一个进程：发网页，也跑游戏（WebSocket）。对局都在内存里，重启就没了 */
const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), { WebSocketServer } = require('ws');
const ai = require('./ai'), { Room } = require('./room');
const E = process.env, PORT = +(E.PORT || 3000), ACCESS = String(E.ACCESS_CODE || '').trim(), MAX_ROOMS = +(E.MAX_ROOMS || 40), IDLE = +(E.ROOM_IDLE_MS || 30 * 60e3);
const VERSION = require('../package.json').version + '+' + String(E.RENDER_GIT_COMMIT || 'dev').slice(0, 7);
const page = fs.readFileSync(path.join(__dirname, '..', 'index.html'));
const etag = '"' + crypto.createHash('sha1').update(page).digest('hex') + '"';
const info = () => ({ game: 'jiema', v: VERSION, ...ai.info() });
const sessions = new Map(), rooms = new Map();

/* 只发这几样，别的路径一律 404，不会把仓库文件带出去 */
const server = http.createServer((q, s) => {
  const p = q.url.split('?')[0], json = o => { s.writeHead(200, { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }); s.end(JSON.stringify(o)); };
  if (q.method !== 'GET' && q.method !== 'HEAD') { s.writeHead(405); return s.end(); }
  if (p === '/' || p === '/index.html') {
    if (q.headers['if-none-match'] === etag) { s.writeHead(304); return s.end(); }
    s.writeHead(200, { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'no-cache', etag, 'x-content-type-options': 'nosniff', 'referrer-policy': 'same-origin', 'x-frame-options': 'SAMEORIGIN' });
    return s.end(q.method === 'HEAD' ? undefined : page);
  }
  if (p === '/health') return json({ ok: true });
  if (p === '/api/version') return json({ v: VERSION });
  if (p === '/api/info') return json(info());
  s.writeHead(404); s.end('404');
});

const wss = new WebSocketServer({ server, path: '/ws', maxPayload: 8192, verifyClient: ({ origin, req }) => { try { return !origin || new URL(origin).host === req.headers.host; } catch (e) { return false; } } });
/* 访问码连错太多次，先歇一会儿 */
const wrong = new Map();
const same = (a, b) => { const h = x => crypto.createHash('sha256').update(x).digest(); return crypto.timingSafeEqual(h(a), h(b)); };
const ipOf = q => String(q.headers['x-forwarded-for'] || q.socket.remoteAddress).split(',')[0].trim();

wss.on('connection', (ws, q) => {
  let me = null, quota = 30, last = Date.now(); const ip = ipOf(q);
  ws.alive = true; ws.on('pong', () => { ws.alive = true; }); ws.on('error', () => {});
  const late = setTimeout(() => { if (!me) ws.close(4002); }, 10e3);
  ws.on('message', raw => {
    const now = Date.now(); quota = Math.min(30, quota + (now - last) / 100); last = now; if (--quota < 0) return;
    let m; try { m = JSON.parse(raw); } catch (e) { return; }
    if (!m || typeof m !== 'object') return;
    if (!me) {
      if (m.t !== 'hello' || !/^[a-z0-9-]{20,60}$/.test(String(m.token))) return ws.close(4002);
      if (ACCESS) {
        const w = wrong.get(ip); if (w && w.n >= 10 && now - w.at < 10 * 60e3) return ws.close(4001);
        if (!same(String(m.code || ''), ACCESS)) { if (m.code) wrong.set(ip, { n: (w && now - w.at < 10 * 60e3 ? w.n : 0) + 1, at: now }); return ws.close(4001); }
      }
      clearTimeout(late);
      /* 口令只在本人手机上；别人看到的是它的摘要 */
      const uid = crypto.createHash('sha256').update('jiema:' + m.token).digest('hex').slice(0, 14);
      me = sessions.get(uid) || { uid, room: null }; if (me.ws && me.ws !== ws) me.ws.close(4000);
      me.ws = ws; me.seen = now; sessions.set(uid, me);
      ws.send(JSON.stringify({ t: 'welcome', now: Date.now(), uid, room: me.room ? me.room.id : null, info: info() }));
      if (me.room) me.room.back(uid);
      return;
    }
    if (me.ws !== ws) return;
    if (m.t === 'ping') return ws.send(`{"t":"pong","now":${now}}`);
    const say = t => ws.send(JSON.stringify({ t: 'toast', m: t }));
    if (m.t === 'act') return me.room && me.room.act(me.uid, m.a);
    if (m.t === 'cmd') return me.room && me.room.cmd(me.uid, m.a, m.d);
    if (m.t === 'leave') { const r = me.room; me.room = null; if (r) { r.leave(me.uid); if (r.dead) rooms.delete(r.id); } return; }
    if (m.t === 'join') {
      const r = rooms.get(String(m.code)); if (!r || !r.g.S.mp) return say(`没找到房间 ${String(m.code).replace(/\D/g, '').slice(0, 4)}`);
      if (r.members.size >= 24 && !r.members.has(me.uid)) return say('房间满了');
      if (me.room !== r) { quit(me); me.room = r; } return r.join(me.uid, m.n, m.lk);
    }
    if (m.t === 'solo' || m.t === 'create') {
      if (!ai.usable().length) return say('服务器还没有配置 AI 密钥');
      quit(me); if (rooms.size >= MAX_ROOMS) return say('现在人太多了，过一会儿再来');
      let id; do id = m.t === 'solo' ? 's' + crypto.randomBytes(6).toString('hex') : String(crypto.randomInt(1000, 10000)); while (rooms.has(id));
      const r = new Room(id, me.uid, sessions); rooms.set(id, r); me.room = r;
      return m.t === 'solo' ? r.openSolo(m) : r.openTable(m);
    }
  });
  ws.on('close', () => { clearTimeout(late); if (me && me.ws === ws) { me.ws = null; me.seen = Date.now(); if (me.room) me.room.presence(); } });
});
function quit(me) { const r = me.room; me.room = null; if (r) { r.leave(me.uid); if (r.dead) rooms.delete(r.id); } }

setInterval(() => { wss.clients.forEach(c => { if (!c.alive) return c.terminate(); c.alive = false; c.ping(); }); }, 20e3);
setInterval(() => {
  const now = Date.now();
  rooms.forEach((r, id) => { r.tick(now); if (r.dead || (r.empty && now - r.empty > IDLE)) { r.close(); rooms.delete(id); } });
  sessions.forEach((s, k) => { if (!s.ws && !s.room && now - s.seen > IDLE) sessions.delete(k); });
}, +(E.TICK_MS || 2000));
setInterval(() => { const s = ai.stats(); if (s.calls) console.log('[ai] 今日', JSON.stringify(s), '房间', rooms.size); }, 10 * 60e3);
/* 一桌出错只记下来，别把其他桌一起带倒 */
process.on('uncaughtException', e => { if (e && ['EADDRINUSE', 'EACCES'].includes(e.code)) { console.error(e); process.exit(1); } console.error('[出错]', e); });
process.on('unhandledRejection', e => console.error('[出错]', e));
process.on('SIGTERM', () => { console.log('[ai] 今日', JSON.stringify(ai.stats())); wss.clients.forEach(c => c.close(1012)); server.close(() => process.exit(0)); setTimeout(() => process.exit(0), 3000).unref(); });
server.listen(PORT, () => console.log(`截码对决 ${VERSION} 端口 ${PORT}，可用模型：${ai.usable().join('、') || '无（没有配置密钥）'}`));
