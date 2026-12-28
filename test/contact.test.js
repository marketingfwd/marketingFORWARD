import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/index.js';

const valid = {
  company_name: 'Acme Decks', website: 'acme.example', first_name: 'Dana', last_name: 'Lee',
  email: 'dana@acme.example', phone: '(919) 555-0100', message: 'Hello', sms_consent: true,
  page: '/contact', attribution: { utm_source: 'google', junk: 'x' },
};
const post = (body, headers = {}) =>
  new Request('https://marketingfwd.com/api/contact', {
    method: 'POST',
    headers: { 'content-type': 'application/json', origin: 'https://marketingfwd.com', ...headers },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  });
const env = { CONTACT_WEBHOOK_URL: 'https://hook.example/abc' };

function mockFetch(t, impl) {
  const calls = [];
  t.mock.method(globalThis, 'fetch', async (url, init) => {
    calls.push({ url, body: JSON.parse(init.body) });
    return impl ? impl() : new Response('ok');
  });
  return calls;
}

test('forwards a valid lead to the webhook with flat keys', async (t) => {
  const calls = mockFetch(t);
  const res = await worker.fetch(post(valid), env);
  assert.equal(res.status, 200);
  assert.equal(calls[0].url, env.CONTACT_WEBHOOK_URL);
  assert.equal(calls[0].body.first_name, 'Dana');
  assert.equal(calls[0].body.last_name, 'Lee');
  assert.equal('name' in calls[0].body, false);
  assert.equal(calls[0].body.sms_consent, 'yes');
  assert.equal(calls[0].body.utm_source, 'google');
  assert.equal('junk' in calls[0].body, false);
});

test('reports missing and malformed fields without calling the webhook', async (t) => {
  const calls = mockFetch(t);
  const res = await worker.fetch(post({ ...valid, first_name: ' ', email: 'nope', phone: '123' }), env);
  assert.equal(res.status, 422);
  assert.deepEqual((await res.json()).fields, ['first_name', 'email', 'phone']);
  assert.equal(calls.length, 0);
});

test('drops bot posts quietly', async (t) => {
  const calls = mockFetch(t);
  const res = await worker.fetch(post({ ...valid, fax_number: '1' }), env);
  assert.equal(res.status, 200);
  assert.equal(calls.length, 0);
});

test('does not claim success when the webhook is unset or failing', async (t) => {
  t.mock.method(console, 'error', () => {});
  mockFetch(t, () => new Response('no', { status: 500 }));
  assert.equal((await worker.fetch(post(valid), {})).status, 503);
  assert.equal((await worker.fetch(post(valid), env)).status, 502);
});

test('rejects other origins, methods and bad bodies', async () => {
  assert.equal((await worker.fetch(post(valid, { origin: 'https://evil.example' }), env)).status, 403);
  assert.equal((await worker.fetch(new Request('https://marketingfwd.com/api/contact'), env)).status, 405);
  assert.equal((await worker.fetch(post('{'), env)).status, 400);
  assert.equal((await worker.fetch(post('null'), env)).status, 422);
});
