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
  return { method: 'POST', headers: {}, body: { question: 'Hello', language: 'en' }, ...overrides };
}

test.beforeEach(() => {
  process.env.ANTHROPIC_API_KEY = 'test-key';
  delete process.env.AI_GATEWAY_API_KEY;
  delete process.env.UPSTASH_REDIS_REST_URL;
  delete process.env.UPSTASH_REDIS_REST_TOKEN;
});
test.afterEach(() => {
  global.fetch = originalFetch;
  process.env = { ...originalEnv };
});

test('validates input before contacting Anthropic', async () => {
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

test('fails closed without an Anthropic key', async () => {
  delete process.env.ANTHROPIC_API_KEY;
  global.fetch = () => { throw new Error('unexpected network request'); };
  const res = response();
  await assistant(request(), res);
  assert.equal(res.statusCode, 503);
  assert.deepEqual(res.body, { error: 'unavailable' });
});

test('calls Anthropic directly without gateway, Redis, or a client IP', async () => {
  const calls = [];
  global.fetch = async (url, options) => {
    calls.push({ url, options });
    return { ok: true, json: async () => ({ content: [{ type: 'thinking' }, { type: 'text', text: 'Here is how we can help.' }] }) };
  };
  for (const [language, expected] of [['es', 'Spanish'], ['en', 'English']]) {
    const res = response();
    await assistant(request({ body: { question: '  Hello  ', language } }), res);
    assert.equal(res.statusCode, 200);
    assert.deepEqual(res.body, { answer: 'Here is how we can help.' });
    const { url, options } = calls.at(-1);
    assert.equal(url, 'https://api.anthropic.com/v1/messages');
    assert.equal(options.headers['x-api-key'], 'test-key');
    assert.equal(options.headers['anthropic-version'], '2023-06-01');
    const body = JSON.parse(options.body);
    assert.equal(body.model, 'claude-opus-5-5');
    assert.match(body.messages[0].content, new RegExp(expected));
    assert.match(body.messages[0].content, /Hello$/);
  }
  assert.equal(calls.length, 2);
});

test('does not expose Anthropic errors or empty responses to visitors', async () => {
  for (const providerResponse of [
    { ok: false, status: 401 },
    { ok: true, json: async () => ({ content: [] }) }
  ]) {
    global.fetch = async () => providerResponse;
    const res = response();
    await assistant(request(), res);
    assert.equal(res.statusCode, 503);
    assert.deepEqual(res.body, { error: 'unavailable' });
  }
});
