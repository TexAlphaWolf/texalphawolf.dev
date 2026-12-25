// Crea l'indice di ricerca (Pagefind) dalle pagine in dist/.
// Nella copia usata per l'indice aggiunge uno spazio tra un tag e l'altro,
// così le parole di elementi vicini non restano attaccate ("07Network").
// Le pagine pubblicate non vengono toccate.
import { readdirSync, readFileSync, rmSync } from 'node:fs';
import { join, relative, sep } from 'node:path';
import * as pagefind from 'pagefind';

const DIST = process.argv[2] || 'dist';
const files = [];
(function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'pagefind') walk(p); }
    else if (e.name.endsWith('.html')) files.push(p);
  }
})(DIST);

const { index, errors } = await pagefind.createIndex({});
if (!index) { console.error(errors); process.exit(1); }
for (const f of files) {
  const rel = relative(DIST, f).split(sep).join('/');
  const url = '/' + rel.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
  const content = readFileSync(f, 'utf8').replace(/></g, '> <');
  const r = await index.addHTMLFile({ url, content });
  if (r.errors.length) { console.error(rel, r.errors); process.exit(1); }
}
rmSync(join(DIST, 'pagefind'), { recursive: true, force: true });
const w = await index.writeFiles({ outputPath: join(DIST, 'pagefind') });
if (w.errors.length) { console.error(w.errors); process.exit(1); }
await pagefind.close();
console.log(`✓ Indice di ricerca creato da ${files.length} file HTML in ${join(DIST, 'pagefind')}`);
