'use strict';
/* Claude：官方 SDK，密钥读 ANTHROPIC_API_KEY */
const Anthropic = require('@anthropic-ai/sdk');
let client = null;

/* 小模型没有服务端的备用模型，带上这个参数会报错 */
const hasFallback = model => !/haiku/.test(model);

async function ask({ model, prompt, deep, onText }) {
  client = client || new Anthropic({ maxRetries: 3, timeout: 180e3 });
  const stream = client.beta.messages.stream({
    model,
    max_tokens: 16000,
    output_config: { effort: deep ? 'medium' : 'low' },
    messages: [{ role: 'user', content: prompt }],
    /* 万一被安全规则误拦，同一次调用里自动换备用模型回答 */
    ...(hasFallback(model) ? { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' } : {}),
  });
  if (onText) stream.on('text', (_, all) => onText(all));
  let m;
  try {
    m = await stream.finalMessage();
  } catch (e) {
    throw friendly(e);
  }
  if (m.stop_reason === 'refusal') throw fail('refusal', 'AI 这次没有回答');
  const text = m.content.filter(b => b.type === 'text').map(b => b.text).join('');
  if (!text.trim()) throw fail('empty', 'AI 返回了空内容');
  return { text, in: m.usage.input_tokens, out: m.usage.output_tokens };
}

function fail(code, msg, cause) { return Object.assign(new Error(msg), { code, cause }); }

function friendly(e) {
  if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return fail('auth', 'Claude 密钥无效或没有权限', e);
  if (e instanceof Anthropic.PaymentRequiredError) return fail('billing', 'Claude 账户余额不足', e);
  if (e instanceof Anthropic.RateLimitError) return fail('rate_limited', '调用太频繁', e);
  if (e instanceof Anthropic.NotFoundError) return fail('model', '这个 Claude 模型用不了', e);
  if (e instanceof Anthropic.APIConnectionError) return fail('network', '连不上 Claude', e);
  if (e instanceof Anthropic.APIError) return fail('api', /credit balance/i.test(e.message) ? 'Claude 账户余额不足' : 'Claude 暂时出错', e);
  return e;
}

module.exports = { ask };
