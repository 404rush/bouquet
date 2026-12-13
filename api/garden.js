/* ﹏𓊝﹏  The shared garden's backend: one small Vercel function plus a free Upstash Redis database.
   © 2026 Arush Giri (rush) · https://github.com/404rush
   One Web-standard fetch handler (the form Vercel recommends for projects without a framework):
   GET     /api/garden            -> { items: [...] }  newest first, up to MAX
   POST    /api/garden            -> { item }          body: { k, c, n, l, website }
   DELETE  /api/garden?id=...     -> { ok: true }      header x-admin-key: ADMIN_KEY
   Env: UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN (or KV_REST_API_URL + KV_REST_API_TOKEN),
        ADMIN_KEY (to remove flowers), SALT (optional, any random text). */

const LIST = 'garden:v1', MAX = 500, PER_DAY = 3, LINES = 12;
const KINDS = { peony: 2, rose: 2, sunflower: 1, marigold: 2, orchid: 1, glad: 2, bells: 1, tulip: 4, lavender: 1, carnation: 4, lily: 1, lotus: 1, daisy: 1, breath: 1, euc: 1 };
const NAME_RE = /^[\p{L}\p{M}]+(?:[ '’\-][\p{L}\p{M}]+)*$/u;

const env = () => ({
  url: process.env.UPSTASH_REDIS_REST_URL || process.env.KV_REST_API_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN || process.env.KV_REST_API_TOKEN,
});
const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store', 'x-made-by': 'Arush Giri (rush), github.com/404rush', ...headers },
});

// runs several Redis commands in one request (Upstash REST pipeline)
async function redis(...cmds) {
  const { url, token } = env();
  const r = await fetch(`${url}/pipeline`, { method: 'POST', headers: { authorization: `Bearer ${token}`, 'content-type': 'application/json' }, body: JSON.stringify(cmds) });
  if (!r.ok) throw new Error(`redis ${r.status}`);
  return (await r.json()).map(x => { if (x.error) throw new Error(x.error); return x.result; });
}
const parse = s => { try { return JSON.parse(s); } catch (e) { return null; } };
async function sha256(s) {
  const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let d = 0; for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i); return d === 0;
}
const ready = () => { const { url, token } = env(); return !!(url && token); };

async function GET(request) {
  if (request && new URL(request.url).searchParams.has('hello'))      // a small hello for the curious
    return json({ hello: 'You found the gardener’s door.', made_by: 'Arush Giri', aka: 'rush', mark: '﹏𓊝﹏', more: 'https://github.com/404rush' });
  if (!ready()) return json({ error: 'The garden is not connected yet.' }, 503);
  try {
    const [list] = await redis(['LRANGE', LIST, 0, MAX - 1]);
    return json({ items: list.map(parse).filter(Boolean) }, 200, { 'cache-control': 'public, s-maxage=5, stale-while-revalidate=30' });
  } catch (e) { return json({ error: 'The garden is resting. Try again soon.' }, 502); }
}

async function POST(request) {
  if (!ready()) return json({ error: 'The garden is not connected yet.' }, 503);
  const text = await request.text();
  if (text.length > 2000) return json({ error: 'Too much text.' }, 413);
  const b = parse(text) || {};
  if (b.website) return json({ item: { id: 'x', k: 'daisy', c: 0, n: '', l: -1, t: Date.now() } }, 201);   // honeypot: quietly ignore bots

  const k = String(b.k || ''), c = Number.isInteger(b.c) ? b.c : 0, l = Number.isInteger(b.l) ? b.l : -1;
  const n = String(b.n || '').trim().replace(/\s+/g, ' ');
  if (!(k in KINDS)) return json({ error: 'Unknown flower.' }, 400);
  if (c < 0 || c >= KINDS[k]) return json({ error: 'Unknown colour.' }, 400);
  if (l < -1 || l >= LINES) return json({ error: 'Unknown line.' }, 400);
  if (n && (n.length > 20 || !NAME_RE.test(n))) return json({ error: 'Use letters only for your name (up to 20).' }, 400);

  // a few flowers per visitor per day; the address is hashed with the day and never stored as-is
  const ip = (request.headers.get('x-forwarded-for') || '').split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
  const day = new Date().toISOString().slice(0, 10);
  const key = 'garden:rl:' + (await sha256(`${ip}|${day}|${process.env.SALT || 'garden'}`)).slice(0, 32);
  try {
    const [, used] = await redis(['SET', key, 0, 'EX', 86400, 'NX'], ['INCR', key]);
    if (used > PER_DAY) return json({ error: 'You’ve planted a few already today. Come back tomorrow.' }, 429);
    const item = { id: crypto.randomUUID().replace(/-/g, '').slice(0, 14), k, c, n, l, t: Date.now() };
    await redis(['LPUSH', LIST, JSON.stringify(item)], ['LTRIM', LIST, 0, MAX - 1]);
    return json({ item }, 201);
  } catch (e) { return json({ error: 'Couldn’t plant it just now. Try again in a moment.' }, 502); }
}

async function DELETE(request) {
  if (!ready()) return json({ error: 'The garden is not connected yet.' }, 503);
  if (!process.env.ADMIN_KEY || !safeEqual(request.headers.get('x-admin-key') || '', process.env.ADMIN_KEY)) return json({ error: 'Not allowed.' }, 401);
  const id = new URL(request.url).searchParams.get('id');
  if (!id) return json({ error: 'Missing id.' }, 400);
  try {
    const [list] = await redis(['LRANGE', LIST, 0, -1]);
    const raw = list.find(s => (parse(s) || {}).id === id);
    if (!raw) return json({ error: 'Not found.' }, 404);
    await redis(['LREM', LIST, 1, raw]);
    return json({ ok: true });
  } catch (e) { return json({ error: 'Couldn’t remove it.' }, 502); }
}

// Vercel calls this for every request to /api/garden
export default {
  async fetch(request) {
    if (request.method === 'GET' || request.method === 'HEAD') return GET(request);
    if (request.method === 'POST') return POST(request);
    if (request.method === 'DELETE') return DELETE(request);
    return json({ error: 'Method not allowed.' }, 405, { allow: 'GET, POST, DELETE' });
  },
};
