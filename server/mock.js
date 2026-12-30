'use strict';
/* 假 AI：开发和测试用，不联网、不花钱。认得几种提示，按要求的格式回话 */
const WAIT = +(process.env.MOCK_MS || 600);
const pick = a => a[Math.floor(Math.random() * a.length)];
const code = () => { const a = [1, 2, 3, 4]; for (let i = 3; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a.slice(0, 3); };
const A = ['外婆家', '周末的', '半夜里', '说好的', '排队等', '老板娘', '下雨天', '没想到'], B = ['谁都不服', '总爱迟到', '越看越亲', '脾气不小', '一年一次', '不许插嘴', '见人就笑', '省着点用'];
const line = () => pick(A) + pick(B), known = new Map();

function reply(p) {
  if (p.includes('{"g":[[')) { const n = +(p.match(/共 (\d+) 项/) || [])[1] || 1; return JSON.stringify({ g: Array.from({ length: n }, () => ['空气', '回忆', '周一']) }); }
  if (p.includes('准备话题库，对手看不到')) return JSON.stringify({ topics: Array.from({ length: 14 }, (_, i) => ({ t: '话题' + '甲乙丙丁戊己庚辛壬癸子丑寅卯'[i], a: Array.from({ length: 4 }, line) })) });
  if (p.includes('话题配对。') || p.includes('话题猜词。')) { const n = +(p.match(/共 (\d+) 项/) || [])[1] || 1; return JSON.stringify({ r: Array.from({ length: n }, () => p.includes('猜词') ? ['空气', '回忆', '周一', '袜子'] : { n: [1, 2, 3, 4], sure: true }) }); }
  if (p.includes('你是') && p.includes('的加密者。\n本队密词')) {
    const c = p.match(/本次密码：(\d)-(\d)-(\d)/).slice(1).map(Number);
    const sets = Array.from({ length: 4 }, () => ({ clues: c.map(k => { const t = line(); known.set(t, k); return t; }), idea: '假 AI 随手写的' }));
    return JSON.stringify({ oppView: ['看不出来'], sets });
  }
  if (p.includes('角色甲') || p.includes('角色乙')) return JSON.stringify({ a: '这也行？', b: '下次一定' });
  const cl = [...p.matchAll(/线索([ABC])：(.+)/g)].slice(-3).map(m => known.get(m[2].trim())), own = p.includes('本队密词');
  const c = cl.length === 3 && cl.every(Boolean) && Math.random() < (own ? .9 : .35) ? cl : code();
  if (p.includes('提议 312')) return `我看第一条像 ${c[0]} 号，后面两条反着读更顺，对面八成在演。\n\n提议：${c.join('')}`;
  return '逐条看过。\n' + JSON.stringify({ code: c, why: '感觉', words: ['甲', '乙', '丙', '丁'], known: [true, true, true], fun: [3, 4, 3] });
}

async function ask({ prompt, onText }) {
  await new Promise(r => setTimeout(r, WAIT));
  const text = reply(prompt);
  if (onText) for (let n = 8; n < text.length; n += 8) { onText(text.slice(0, n)); await new Promise(r => setTimeout(r, Math.min(40, WAIT / 10))); }
  return { text, in: prompt.length, out: text.length };
}

module.exports = { ask };
