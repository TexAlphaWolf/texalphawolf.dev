// Controlla i link esterni (GitHub, LinkedIn, release, ecc.) delle pagine in dist/.
// Gira ogni settimana nella CI: i siti esterni cambiano anche se il sito no.
// Fallisce solo per link davvero rotti (404, 410, dominio inesistente); i siti che
// bloccano i controlli automatici (403, 429, 999 di LinkedIn) danno solo un avviso.
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = process.argv[2] || 'dist';
const SKIP = [/^https:\/\/texalphawolf\.dev\//, /^https:\/\/mail\.google\.com\//, /^https:\/\/static\.cloudflareinsights\.com\//];
const BLOCKING = new Set([401, 403, 405, 429, 999]);

const pages = [];
(function walk(d) {
  for (const e of readdirSync(d, { withFileTypes: true })) {
    const p = join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'pagefind' && e.name !== 'og') walk(p); }
    else if (e.name.endsWith('.html')) pages.push(p);
  }
})(ROOT);

const links = new Map(); // url -> prima pagina che lo usa
for (const page of pages) {
  for (const m of readFileSync(page, 'utf8').matchAll(/\shref="(https?:\/\/[^"#]+)/g)) {
    const url = m[1].replace(/&amp;/g, '&');
    if (!SKIP.some((r) => r.test(url)) && !links.has(url)) links.set(url, page.slice(ROOT.length) || '/');
  }
}

const UA = 'Mozilla/5.0 (compatible; texalphawolf-linkcheck/1.0; +https://texalphawolf.dev)';
async function probe(url) {
  for (const method of ['HEAD', 'GET']) {
    try {
      const r = await fetch(url, { method, redirect: 'follow', headers: { 'user-agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.ok) return { ok: true, status: r.status };
      if (method === 'HEAD' && (r.status === 405 || r.status === 404 || BLOCKING.has(r.status))) continue; // alcuni server non gestiscono HEAD
      return { ok: false, status: r.status };
    } catch (e) {
      if (method === 'GET') return { ok: false, status: e.cause?.code || e.name };
    }
  }
}

const results = [];
const queue = [...links.keys()];
await Promise.all(Array.from({ length: 6 }, async () => {
  while (queue.length) {
    const url = queue.shift();
    let r = await probe(url);
    if (!r.ok && !BLOCKING.has(r.status)) { await new Promise((res) => setTimeout(res, 3000)); r = await probe(url); } // un secondo tentativo
    results.push({ url, ...r });
  }
}));

const broken = results.filter((r) => !r.ok && !BLOCKING.has(r.status));
const blocked = results.filter((r) => !r.ok && BLOCKING.has(r.status));
blocked.forEach((r) => console.warn(`! ${r.url} → ${r.status} (il sito blocca i controlli automatici: verificalo a mano se serve)`));
if (broken.length) {
  console.error(`✗ ${broken.length} link esterni rotti su ${results.length}:`);
  broken.forEach((r) => console.error(`  ${r.url} → ${r.status} (in ${links.get(r.url)})`));
  process.exit(1);
}
console.log(`✓ ${results.length} link esterni controllati: ${results.length - blocked.length} raggiungibili, ${blocked.length} non verificabili.`);
