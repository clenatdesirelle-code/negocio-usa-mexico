const test = require('node:test');
const assert = require('node:assert/strict');
const assistant = require('../lib/assistant');

const originalFetch = global.fetch;
const originalEnv = { ...process.env };

function response() {
  return {
    headers: {},
    setHeader(name, value) { this.headers[name] = value; },
    status(code) { this.statusCode = code; return this; },
    json(body) { this.body = body; return this; }
  };
}

function request(overrides = {}) {
  return { method: 'POST', headers: { 'x-forwarded-for': '203.0.113.1' }, body: { question: 'Hello', language: 'en' }, ...overrides };
}

test.beforeEach(() => {
  process.env.AI_GATEWAY_API_KEY = 'test-key';
  delete process.env.AI_GATEWAY_MODEL;
  process.env.UPSTASH_REDIS_REST_URL = 'https://redis.example';
  process.env.UPSTASH_REDIS_REST_TOKEN = 'test-token';
});
test.afterEach(() => {
  global.fetch = originalFetch;
  process.env = { ...originalEnv };
});

test('validates input before contacting providers', async () => {
  global.fetch = () => { throw new Error('unexpected network request'); };
  for (const body of [{ question: ' ', language: 'en' }, { question: 'x'.repeat(1201), language: 'es' }, { question: 'hello', language: 'fr' }]) {
    const res = response();
    await assistant(request({ body }), res);
    assert.equal(res.statusCode, 400);
  }
  const res = response();
  await assistant(request({ method: 'GET' }), res);
  assert.equal(res.statusCode, 405);
});

test('rate limits before sending a question to AI Gateway', async () => {
  let calls = 0;
  global.fetch = async () => { calls++; return { ok: true, json: async () => ({ result: 0 }) }; };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 429);
  assert.equal(calls, 1);
});

test('fails closed when the limiter is unavailable or the IP is missing', async () => {
  let calls = 0;
  global.fetch = async () => { calls++; return { ok: false }; };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 503);
  assert.equal(calls, 1);
  const missingIp = response();
  await assistant(request({ headers: {} }), missingIp);
  assert.equal(missingIp.statusCode, 503);
  assert.equal(calls, 1);
});

test('fails closed for malformed limiter responses and missing credentials', async () => {
  let calls = 0;
  global.fetch = async () => { calls++; return { ok: true, json: async () => ({}) }; };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 503);
  assert.equal(calls, 1);
  delete process.env.AI_GATEWAY_API_KEY;
  const missingKey = response();
  await assistant(request(), missingKey);
  assert.equal(missingKey.statusCode, 503);
  assert.equal(calls, 1);
});

test('does not expose gateway errors to visitors', async () => {
  let calls = 0;
  global.fetch = async () => {
    calls++;
    return calls === 1 ? { ok: true, json: async () => ({ result: 1 }) } : { ok: false, status: 401 };
  };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 503);
  assert.deepEqual(res.body, { error: 'unavailable' });
});

test('sends Claude requests through AI Gateway and returns only text', async () => {
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options });
    return calls.length === 1
      ? { ok: true, json: async () => ({ result: 1 }) }
      : { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Here is how we can help.' }] }) };
  };
  const res = response();
  await assistant(request({ body: { question: '  Hola  ', language: 'es' } }), res);
  assert.equal(res.statusCode, 200);
  assert.equal(res.body.answer, 'Here is how we can help.');
  assert.equal(calls[1].url, 'https://ai-gateway.vercel.sh/v1/messages');
  assert.equal(calls[1].options.headers.Authorization, 'Bearer test-key');
  assert.equal(calls[1].options.headers['x-api-key'], undefined);
  assert.equal(calls[1].options.headers['anthropic-version'], '2023-06-01');
  const body = JSON.parse(calls[1].options.body);
  assert.equal(body.max_tokens, 2048);
  assert.equal(body.model, 'anthropic/claude-opus-5.5');
  assert.deepEqual(body.output_config, { effort: 'low' });
  assert.match(body.messages[0].content, /Spanish/);
  assert.match(body.messages[0].content, /Hola$/);
});

test('honors a gateway model override without applying default-model settings', async () => {
  process.env.AI_GATEWAY_MODEL = 'anthropic/claude-sonnet-5.5';
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options });
    return calls.length === 1
      ? { ok: true, json: async () => ({ result: 1 }) }
      : { ok: true, json: async () => ({ content: [{ type: 'text', text: 'Hello' }] }) };
  };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 200);
  const body = JSON.parse(calls[1].options.body);
  assert.equal(body.model, 'anthropic/claude-sonnet-5.5');
  assert.equal(body.output_config, undefined);
});
