'use strict';
/* AI 的统一入口：有哪些模型可选、排队、每日上限。密钥只在这台服务器上，网页拿不到 */
const E = process.env, MOCK = E.AI_PROVIDER === 'mock';
const list = (v, d) => String(v || d).split(',').map(x => x.trim()).filter(Boolean);
const NAMES = {
  'claude-opus-5-6': 'Claude Opus 5.6', 'claude-sonnet-5-6': 'Claude Sonnet 5.6', 'claude-haiku-5-5': 'Claude Haiku 5.5',
  'qwen-max': '通义千问 Max', 'qwen-plus': '通义千问 Plus', 'qwen-flash': '通义千问 Flash',
};
/* 每家第一个是默认；想增减模型改环境变量即可 */
const MODELS = MOCK
  ? [{ id: 'mock', n: '假 AI', by: 'mock', ok: true }, { id: 'mock-2', n: '假 AI 二号', by: 'mock', ok: true }]
  : list(E.CLAUDE_MODELS, 'claude-opus-5-6,claude-sonnet-5-6,claude-haiku-5-5').map(id => ({ id, n: NAMES[id] || id, by: 'claude', ok: !!E.ANTHROPIC_API_KEY }))
    .concat(list(E.ALIYUN_MODELS, 'qwen-plus,qwen-max').map(id => ({ id, n: NAMES[id] || id, by: 'aliyun', ok: !!E.DASHSCOPE_API_KEY })));
const DEF = (MODELS.find(m => m.ok) || MODELS[0]).id;
const BY = { mock: './mock', claude: './claude', aliyun: './aliyun' };

const MAX = +(E.AI_CONCURRENCY || 10), DAILY = +(E.AI_DAILY_CALLS || 1500);
let run = 0, day = '', stat = { calls: 0, in: 0, out: 0, err: 0 };
const queue = [];
const free = () => { run--; const f = queue.shift(); if (f) f(); };

async function ask(prompt, { model, deep, onText, alive }) {
  const today = new Date().toISOString().slice(0, 10);
  if (day !== today) { day = today; stat = { calls: 0, in: 0, out: 0, err: 0 }; }
  const m = MODELS.find(x => x.id === model && x.ok) || MODELS.find(x => x.id === DEF);
  if (!m.ok) throw new Error('服务器还没有配置 AI 密钥');
  if (stat.calls >= DAILY) throw new Error('今天的 AI 次数用完了，明天再来');
  if (run >= MAX) await new Promise(r => queue.push(r));
  run++;
  try {
    if (alive && !alive()) throw Object.assign(new Error('对局已经结束'), { code: 'gone' });
    stat.calls++;
    const r = await require(BY[m.by]).ask({ model: m.id, prompt, deep, onText });
    stat.in += r.in; stat.out += r.out;
    return r;
  } catch (e) {
    if (e.code !== 'gone') { stat.err++; console.error('[ai]', m.id, e.code || '', e.message, e.cause ? String(e.cause.message || e.cause).slice(0, 300) : ''); }
    throw e;
  } finally { free(); }
}

module.exports = {
  ask, stats: () => ({ day, ...stat, running: run }),
  info: () => ({ models: MODELS.map(({ id, n, ok }) => ({ id, n, ok })), def: DEF }),
  usable: () => MODELS.filter(m => m.ok).map(m => m.id),
};
