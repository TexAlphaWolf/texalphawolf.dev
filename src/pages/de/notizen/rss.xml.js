import rss from '@astrojs/rss';
import { ROUTES } from '../../../lib/i18n.js';
import { NOTES_UI, notesFor, noteSlug, noteUrl } from '../../../lib/notes.js';

export async function GET(context) {
  const ui = NOTES_UI['de'];
  const notes = await notesFor('de');
  return rss({
    title: ui.metaTitle,
    description: ui.metaDesc,
    site: new URL(ROUTES.notes['de'], context.site).href,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: noteUrl('de', noteSlug(n)),
      categories: n.data.tags
    })),
    customData: '<language>de-de</language>'
  });
}
