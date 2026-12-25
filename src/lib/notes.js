import { getCollection } from 'astro:content';
import { ROUTES } from './i18n.js';

export const NOTES_UI = {
  it: { nav: 'Note', eye: '// note', title: 'Note', lead: 'Appunti su progetti, reti e sicurezza: cosa ho costruito, cosa ho imparato e cosa non ha funzionato.', empty: 'Nessuna nota per ora: torna presto.', read: 'Leggi', back: 'Tutte le note', updated: 'aggiornato il', rss: 'Feed RSS', min: 'min di lettura', also: 'Disponibile anche in', metaTitle: 'Note — Luca Tessitore', metaDesc: 'Appunti di Luca Tessitore su cyber security, reti, dati e progetti personali.' },
  en: { nav: 'Notes', eye: '// notes', title: 'Notes', lead: 'Notes on projects, networks and security: what I built, what I learned and what didn’t work.', empty: 'No notes yet: check back soon.', read: 'Read', back: 'All notes', updated: 'updated', rss: 'RSS feed', min: 'min read', also: 'Also available in', metaTitle: 'Notes — Luca Tessitore', metaDesc: 'Notes by Luca Tessitore on cyber security, networking, data and personal projects.' },
  de: { nav: 'Notizen', eye: '// notizen', title: 'Notizen', lead: 'Notizen zu Projekten, Netzwerken und Sicherheit: was ich gebaut und gelernt habe und was nicht funktioniert hat.', empty: 'Noch keine Notizen: schau bald wieder vorbei.', read: 'Lesen', back: 'Alle Notizen', updated: 'aktualisiert am', rss: 'RSS-Feed', min: 'Min. Lesezeit', also: 'Auch verfügbar auf', metaTitle: 'Notizen — Luca Tessitore', metaDesc: 'Notizen von Luca Tessitore zu Cyber Security, Netzwerken, Daten und eigenen Projekten.' }
};
export const LANG_NAME = { it: 'Italiano', en: 'English', de: 'Deutsch' };
const LOCALE = { it: 'it-IT', en: 'en-GB', de: 'de-DE' };

export const noteLang = (entry) => entry.id.split('/')[0];
export const noteSlug = (entry) => entry.id.split('/').slice(1).join('/');
export const noteUrl = (lang, slug) => ROUTES.notes[lang] + slug + '/';
export const formatDate = (lang, d) => d.toLocaleDateString(LOCALE[lang], { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Rome' });
export const readingMinutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).filter(Boolean).length / 200));

let all = null;
export async function allNotes() {
  if (!all) {
    all = (await getCollection('notes', (e) => !e.data.draft))
      .sort((a, b) => b.data.date - a.data.date);
  }
  return all;
}
export async function notesFor(lang) {
  return (await allNotes()).filter((e) => noteLang(e) === lang);
}
// stesso articolo nelle altre lingue (con translationKey), altrimenti l'elenco note di quella lingua
export async function translationLinks(entry) {
  const key = entry.data.translationKey;
  const notes = await allNotes();
  const links = {};
  const found = {};
  for (const l of ['it', 'en', 'de']) {
    const t = key ? notes.find((e) => noteLang(e) === l && e.data.translationKey === key) : null;
    if (noteLang(entry) === l) { links[l] = noteUrl(l, noteSlug(entry)); found[l] = true; }
    else if (t) { links[l] = noteUrl(l, noteSlug(t)); found[l] = true; }
    else { links[l] = ROUTES.notes[l]; found[l] = false; }
  }
  return { links, found };
}
