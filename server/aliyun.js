'use strict';
/* 阿里云百炼：OpenAI 兼容接口，密钥读 DASHSCOPE_API_KEY。
   密钥和地域绑定：国际站的密钥要把 DASHSCOPE_BASE_URL 换成国际站地址 */
const BASE = (process.env.DASHSCOPE_BASE_URL || 'https://dashscope.aliyuncs.com/compatible-mode/v1').replace(/\/+$/, '');
const sleep = ms => new Promise(r => setTimeout(r, ms));

function fail(code, msg, cause) { return Object.assign(new Error(msg), { code, cause }); }

async function open(body) {
  for (let i = 0; ; i++) {
    let res, why;
    try {
      res = await fetch(BASE + '/chat/completions', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: 'Bearer ' + process.env.DASHSCOPE_API_KEY },
        body: JSON.stringify(body),
        signal: AbortSignal.timeout(180e3),
      });
      if (res.ok) return res;
      why = (await res.text()).slice(0, 300);
    } catch (e) { why = e; }
    const s = res ? res.status : 0;
    if ((s === 429 || s >= 500 || !s) && i < 3) { await sleep(800 * 2 ** i); continue; }
    if (s === 401 || s === 403) throw fail('auth', '阿里云密钥无效或没有权限', why);
    if (s === 429) throw fail('rate_limited', '调用太频繁', why);
    if (s === 404) throw fail('model', '这个阿里云模型用不了', why);
    throw fail(s ? 'api' : 'network', s ? '阿里云暂时出错' : '连不上阿里云', why);
  }
}

async function ask({ model, prompt, onText }) {
  const res = await open({ model, stream: true, stream_options: { include_usage: true }, messages: [{ role: 'user', content: prompt }] });
  let text = '', buf = '', usage = {};
  const dec = new TextDecoder();
  const line = l => {
    if (!l.startsWith('data:')) return;
    const d = l.slice(5).trim();
    if (!d || d === '[DONE]') return;
    let j; try { j = JSON.parse(d); } catch (e) { return; }
    if (j.error) throw fail('api', '阿里云暂时出错', j.error);
    if (j.usage) usage = j.usage;
    const t = j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content;
    if (t) { text += t; if (onText) onText(text); }
  };
  try {
    for await (const chunk of res.body) {
      buf += dec.decode(chunk, { stream: true });
      const ls = buf.split(/\r?\n/); buf = ls.pop(); ls.forEach(line);
    }
    line(buf);
  } catch (e) { throw e.code ? e : fail('network', '阿里云连接中断', e); }
  if (!text.trim()) throw fail('empty', 'AI 返回了空内容');
  return { text, in: usage.prompt_tokens || 0, out: usage.completion_tokens || 0 };
}

module.exports = { ask };
