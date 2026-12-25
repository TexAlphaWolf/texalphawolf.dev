// Immagini di anteprima (Open Graph) generate in build, una per pagina.
// Ogni voce: route della pagina, testi e colore. La home usa public/og.png.
import cases from '../data/cases.json';
import { ROUTES } from './i18n.js';
import { BOOK_META } from './meta.js';
import { USES_UI } from './uses.js';
import { PRIVACY } from './privacy.js';
import { NOTES_UI, notesFor, noteSlug, noteUrl } from './notes.js';

const LANGS = ['it', 'en', 'de'];
const BOOK_SUB = {
  it: 'Manuale gratuito in PDF · 43 capitoli · CC BY-NC-SA 4.0',
  en: 'Free PDF handbook · 43 chapters · CC BY-NC-SA 4.0',
  de: 'Kostenloses PDF-Handbuch · 43 Kapitel · CC BY-NC-SA 4.0'
};

// percorso dell'immagine per una pagina: /progetti/axcrypt/ -> /og/progetti/axcrypt.png
export const ogPath = (route) => (route === '/' || /^\/(en|de)\/$/.test(route) ? '/og.png' : '/og' + route.replace(/\/$/, '') + '.png');

export async function ogPages() {
  const out = [];
  for (const lang of LANGS) {
    out.push({ route: ROUTES.book[lang], kicker: '$ open ' + ROUTES.book[lang].replace(/\/$/, ''), title: BOOK_META[lang].title.split(' — ')[0], sub: BOOK_SUB[lang], color: '#A78BFA' });
    for (const slug of cases.ORDER) {
      const b = cases.BASE[slug];
      const p = cases.P[slug][lang];
      out.push({ route: ROUTES.case(slug)[lang], kicker: '$ cat ' + ROUTES.case(slug)[lang].replace(/^\/(en|de)\//, '/').replace(/\/$/, '') + ' · ' + p.area, title: b.name, sub: p.tagline, color: b.color, tags: b.stack.slice(0, 5) });
    }
    out.push({ route: ROUTES.uses[lang], kicker: '$ ls ~/uses', title: USES_UI[lang].title, sub: USES_UI[lang].lead, color: '#7EE0A8' });
    out.push({ route: ROUTES.privacy[lang], kicker: '$ cat privacy.txt', title: PRIVACY[lang].title, sub: PRIVACY[lang].lead, color: '#6FD3F7' });
    out.push({ route: ROUTES.notes[lang], kicker: '$ ls ~/notes', title: NOTES_UI[lang].title, sub: NOTES_UI[lang].lead, color: '#A78BFA' });
    for (const n of await notesFor(lang)) {
      out.push({ route: noteUrl(lang, noteSlug(n)), kicker: '$ cat notes/' + noteSlug(n) + '.md', title: n.data.title, sub: n.data.description, color: '#6FD3F7', tags: n.data.tags.slice(0, 5).map((t) => '#' + t) });
    }
  }
  return out;
}
