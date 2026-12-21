// Modalità manutenzione per texalphawolf.dev (Cloudflare Pages Functions).
//
// Si accende e si spegne con una chiave nel KV "MAINT", senza rifare il deploy:
//   state = {"on": true, "until": "2026-12-21T21:00:00+01:00"}   → sito in manutenzione
//   state = {"on": false}  (o chiave assente)                     → sito normale
//
// Durante la manutenzione:
//   - ogni pagina risponde 503 con la pagina /manutenzione/ e l'header Retry-After;
//   - /maintenance-status restituisce lo stato in JSON (la pagina lo usa per l'orario di ritorno);
//   - chi apre una pagina con ?bypass=<MAINT_BYPASS> riceve un cookie e vede il sito vero per 8 ore.

const COOKIE = 'tex_bypass';
const COOKIE_MAX_AGE = 8 * 60 * 60;
const DEFAULT_RETRY = 3600;
// file statici che servono alla pagina di manutenzione
const PASS_PREFIXES = ['/_astro/', '/fonts/', '/img/', '/.well-known/'];
const PASS_FILES = new Set(['/manutenzione', '/manutenzione/', '/favicon.svg', '/favicon.ico', '/apple-touch-icon.png', '/robots.txt']);

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function readCookie(request, name) {
  const raw = request.headers.get('Cookie') || '';
  for (const part of raw.split(';')) {
    const i = part.indexOf('=');
    if (i > -1 && part.slice(0, i).trim() === name) return part.slice(i + 1).trim();
  }
  return null;
}

// confronto a tempo costante tra due stringhe della stessa lunghezza
function safeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string' || a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

async function readState(env) {
  if (!env.MAINT) return { on: false };
  try {
    // cacheTtl: lo stato viene riletto al massimo ogni 60 secondi (meno letture sul piano gratuito)
    const s = await env.MAINT.get('state', { type: 'json', cacheTtl: 60 });
    return s && typeof s === 'object' ? s : { on: false };
  } catch (e) {
    return { on: false }; // in caso di errore il sito resta aperto
  }
}

function retryAfter(state) {
  const t = state.until ? Date.parse(state.until) : NaN;
  if (Number.isNaN(t)) return DEFAULT_RETRY;
  return Math.max(60, Math.round((t - Date.now()) / 1000));
}

export async function onRequest(context) {
  const { request, env, next } = context;
  const url = new URL(request.url);
  const state = await readState(env);

  if (url.pathname === '/maintenance-status') {
    const body = JSON.stringify({ on: !!state.on, until: state.on ? state.until || null : null });
    return new Response(body, { headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } });
  }

  if (!state.on) return next();
  if (PASS_FILES.has(url.pathname) || PASS_PREFIXES.some((p) => url.pathname.startsWith(p))) return next();

  const secret = env.MAINT_BYPASS;
  if (secret) {
    const token = await sha256Hex('tex-bypass:' + secret);
    const given = url.searchParams.get('bypass');
    if (given !== null) {
      if (safeEqual(given, secret)) {
        url.searchParams.delete('bypass');
        return new Response(null, {
          status: 302,
          headers: {
            Location: url.pathname + url.search + url.hash,
            'Set-Cookie': `${COOKIE}=${token}; Max-Age=${COOKIE_MAX_AGE}; Path=/; HttpOnly; Secure; SameSite=Lax`,
            'Cache-Control': 'no-store'
          }
        });
      }
    } else if (safeEqual(readCookie(request, COOKIE), token)) {
      const res = await next();
      const out = new Response(res.body, res);
      out.headers.set('Cache-Control', 'no-store');
      out.headers.set('X-Maintenance-Bypass', '1');
      return out;
    }
  }

  const page = await env.ASSETS.fetch(new URL('/manutenzione/', url.origin));
  const headers = new Headers(page.headers);
  headers.set('Content-Type', 'text/html; charset=utf-8');
  headers.set('Retry-After', String(retryAfter(state)));
  headers.set('Cache-Control', 'no-store');
  headers.set('X-Robots-Tag', 'noindex');
  return new Response(request.method === 'HEAD' ? null : page.body, { status: 503, headers });
}
