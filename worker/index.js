// Serves the static build and forwards contact form posts to the CRM webhook.
// The webhook address lives in the CONTACT_WEBHOOK_URL secret so it never reaches the browser.
import { parseLead } from './lead.js';

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
  });

async function handleContact(request, env) {
  if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405);

  // Browsers always send Origin on a cross-site POST, so this blocks other sites' forms.
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin) return json({ ok: false, error: 'origin' }, 403);
  if (!(request.headers.get('content-type') || '').includes('application/json')) {
    return json({ ok: false, error: 'type' }, 415);
  }

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'json' }, 400);
  }

  const result = parseLead(data);
  // Bots fill the hidden field. Answer as if it worked so they do not retry.
  if (result.spam) return json({ ok: true });
  if (result.errors) return json({ ok: false, error: 'invalid', fields: result.errors }, 422);

  // Never tell a visitor their message was sent when it had nowhere to go.
  if (!env.CONTACT_WEBHOOK_URL) {
    console.error('CONTACT_WEBHOOK_URL is not set');
    return json({ ok: false, error: 'unavailable' }, 503);
  }

  try {
    const response = await fetch(env.CONTACT_WEBHOOK_URL, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(result.lead),
      signal: AbortSignal.timeout(10_000),
    });
    if (!response.ok) throw new Error(`webhook answered ${response.status}`);
  } catch (error) {
    console.error('contact webhook failed:', error.message);
    return json({ ok: false, error: 'forward' }, 502);
  }
  return json({ ok: true });
}

export default {
  async fetch(request, env) {
    if (new URL(request.url).pathname === '/api/contact') return handleContact(request, env);
    return env.ASSETS.fetch(request);
  },
};
