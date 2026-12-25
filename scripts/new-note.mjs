// Crea una nuova nota (bozza) dal modello.
// Uso: npm run note -- it "Titolo della nota"     (lingua: it, en o de)
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs';

const [lang, ...words] = process.argv.slice(2);
const title = words.join(' ').trim();
if (!['it', 'en', 'de'].includes(lang) || !title) {
  console.error('Uso: npm run note -- <it|en|de> "Titolo della nota"');
  process.exit(2);
}
const slug = title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
const dir = `src/content/notes/${lang}`;
const file = `${dir}/${slug}.md`;
if (existsSync(file)) { console.error(`Esiste già: ${file}`); process.exit(1); }
mkdirSync(dir, { recursive: true });
const today = new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Rome' });
const body = readFileSync('src/content/notes/_template.md', 'utf8')
  .replace(/^# .*\n/gm, '')
  .replace(/^title: .*$/m, `title: ${JSON.stringify(title)}`)
  .replace(/^date: .*$/m, `date: ${today}`)
  .replace(/^draft: .*$/m, 'draft: true                  # metti false quando è pronta');
writeFileSync(file, body);
console.log(`Creata la bozza ${file}`);
console.log(`Quando è pronta: draft: false, poi npm run build e controlla su http://localhost:4321${lang === 'it' ? '/note/' : lang === 'en' ? '/en/notes/' : '/de/notizen/'}${slug}/ con npm run dev`);
