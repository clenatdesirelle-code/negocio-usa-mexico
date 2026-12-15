const { createHash } = require('node:crypto');
const { isIP } = require('node:net');

const LIMIT_SCRIPT = `
local count = tonumber(redis.call('GET', KEYS[1]) or '0')
local total = tonumber(redis.call('GET', KEYS[2]) or '0')
if count >= 10 or total >= 300 then return 0 end
if redis.call('INCR', KEYS[1]) == 1 then redis.call('EXPIRE', KEYS[1], 3600) end
if redis.call('INCR', KEYS[2]) == 1 then redis.call('EXPIRE', KEYS[2], 86400) end
return 1
`;

const SYSTEM = `You are the AI assistant for THE CORRIDOR BUILDER, a CAAFRAL LLC international market access and business development initiative. Be direct, helpful and concise. Answer in the language specified by the user interface. Ask at most one clarifying question when needed.
The business helps with business introductions, partner discovery, market research, commercial representation and market-entry projects. Its corridors include Mexico to the USA, USA to Mexico, UK and Europe venture, and the Middle East through contractual partner Mouj Solutions.
Introductions depend on relevance, availability, confirmation and mutual consent. Never guarantee financing, contracts, sales or results. Do not invent prices, specific contacts, availability, services or market facts; direct customers to the website's service pages or a human when uncertain. Prices starting from an amount require a confirmed scope and quotation before payment. Do not provide legal, tax or financial advice. Do not request sensitive personal or financial information. If the visitor needs a human, suggest the WhatsApp or email links in the interface.`;

module.exports = async function assistant(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  const { question, language } = req.body || {};
  if (typeof question !== 'string' || !question.trim() || question.length > 1200 ||
      !['en', 'es'].includes(language)) {
    return res.status(400).json({ error: 'invalid_request' });
  }

  const { AI_GATEWAY_API_KEY, UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN } = process.env;
  const ip = (req.headers['x-forwarded-for'] || '').split(',')[0].trim();
  if (!AI_GATEWAY_API_KEY || !UPSTASH_REDIS_REST_URL || !UPSTASH_REDIS_REST_TOKEN || !isIP(ip)) {
    const missing = [
      !AI_GATEWAY_API_KEY && 'AI_GATEWAY_API_KEY',
      !UPSTASH_REDIS_REST_URL && 'UPSTASH_REDIS_REST_URL',
      !UPSTASH_REDIS_REST_TOKEN && 'UPSTASH_REDIS_REST_TOKEN',
      !isIP(ip) && 'client IP'
    ].filter(Boolean);
    console.error(`Assistant unavailable: missing or invalid ${missing.join(', ')}`);
    return res.status(503).json({ error: 'unavailable' });
  }

  try {
    const ipHash = createHash('sha256').update(ip).digest('hex');
    const limitResponse = await fetch(UPSTASH_REDIS_REST_URL, {
      method: 'POST',
      headers: { Authorization: `Bearer ${UPSTASH_REDIS_REST_TOKEN}`, 'Content-Type': 'application/json' },
      body: JSON.stringify(['EVAL', LIMIT_SCRIPT, '2', `assistant:ip:${ipHash}`, 'assistant:global']),
      signal: AbortSignal.timeout(5000)
    });
    if (!limitResponse.ok) throw new Error('Rate limiter request failed');
    const limit = await limitResponse.json();
    if (limit.result === 0) return res.status(429).json({ error: 'rate_limited' });
    if (limit.result !== 1) throw new Error('Invalid rate limiter response');

    const model = process.env.AI_GATEWAY_MODEL || 'anthropic/claude-opus-5.5';
    const response = await fetch('https://ai-gateway.vercel.sh/v1/messages', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${AI_GATEWAY_API_KEY}`,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json'
      },
      body: JSON.stringify({
        model,
        max_tokens: 2048,
        ...(model === 'anthropic/claude-opus-5.5' ? { output_config: { effort: 'low' } } : {}),
        system: SYSTEM,
        messages: [{ role: 'user', content: `Interface language: ${language === 'en' ? 'English' : 'Spanish'}.\n\nQuestion: ${question.trim()}` }]
      }),
      signal: AbortSignal.timeout(25000)
    });
    if (!response.ok) throw new Error(`AI Gateway request failed (${response.status})`);
    const data = await response.json();
    const answer = Array.isArray(data.content)
      ? data.content.filter((block) => block.type === 'text' && typeof block.text === 'string').map((block) => block.text).join('\n').trim()
      : '';
    if (!answer) throw new Error(`AI Gateway returned no text (stop reason: ${data.stop_reason || 'unknown'})`);
    return res.status(200).json({ answer });
  } catch (error) {
    console.error('Assistant request failed:', error.message);
    return res.status(503).json({ error: 'unavailable' });
  }
};
