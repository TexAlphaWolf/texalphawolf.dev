// Controlla i link interni del sito costruito (dist/): pagine, file e ancore (#id).
// I link esterni non vengono controllati qui. Uso: node scripts/check-links.mjs [cartella]
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve, sep } from 'node:path';

const ROOT = resolve(process.argv[2] || 'dist');
if (!existsSync(ROOT)) { console.error(`Cartella non trovata: ${ROOT} (esegui prima npm run build)`); process.exit(2); }

const walk = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? walk(p) : [p]; });
const pages = walk(ROOT).filter((f) => f.endsWith('.html'));
const idsCache = new Map();
const idsOf = (file) => {
  if (!idsCache.has(file)) {
    const html = readFileSync(file, 'utf8');
    idsCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idsCache.get(file);
};

// da un percorso del sito al file servito (come fa Cloudflare Pages)
const toFile = (urlPath) => {
  const p = decodeURIComponent(urlPath);
  const base = join(ROOT, p);
  if (!resolve(base).startsWith(ROOT)) return null;
  const candidates = p.endsWith('/') ? [join(base, 'index.html')] : [base, base + '.html', join(base, 'index.html')];
  return candidates.find((c) => existsSync(c) && statSync(c).isFile()) || null;
};

// percorsi gestiti da _redirects o dalla funzione di manutenzione
const VIRTUAL = new Set(['/maintenance-status']);
const redirects = existsSync(join(ROOT, '_redirects'))
  ? readFileSync(join(ROOT, '_redirects'), 'utf8').split('\n').map((l) => l.trim()).filter((l) => l && !l.startsWith('#')).map((l) => l.split(/\s+/)[0])
  : [];
const isRedirect = (p) => redirects.some((r) => (r.endsWith('/*') ? p.startsWith(r.slice(0, -1)) : p === r || p === r + '/'));

const errors = [];
let checked = 0;
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const pageUrl = '/' + relative(ROOT, page).split(sep).join('/').replace(/index\.html$/, '');
  // l'immagine di anteprima per i social deve esistere davvero
  const og = html.match(/property="og:image" content="https:\/\/texalphawolf\.dev(\/[^"]*)"/);
  if (og) { checked++; if (!toFile(og[1])) errors.push(`${pageUrl} → og:image ${og[1]} (file inesistente)`); }
  for (const m of html.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const raw = m[1].replace(/&amp;/g, '&');
    if (/^(?:[a-z]+:|\/\/|#$)/i.test(raw)) continue; // esterni, mailto:, data:, ecc.
    checked++;
    const url = new URL(raw, 'https://x' + pageUrl);
    const path = url.pathname;
    if (VIRTUAL.has(path) || isRedirect(path)) continue;
    const target = raw.startsWith('#') ? page : toFile(path);
    if (!target) { errors.push(`${pageUrl} → ${raw} (pagina o file inesistente)`); continue; }
    const hash = url.hash.slice(1);
    if (hash && target.endsWith('.html') && !idsOf(target).has(decodeURIComponent(hash))) {
      errors.push(`${pageUrl} → ${raw} (ancora #${hash} inesistente)`);
    }
  }
}

if (errors.length) {
  console.error(`✗ ${errors.length} link interni rotti su ${checked} controllati:`);
  errors.forEach((e) => console.error('  ' + e));
  process.exit(1);
}
console.log(`✓ ${checked} link interni controllati in ${pages.length} pagine: nessun problema.`);
