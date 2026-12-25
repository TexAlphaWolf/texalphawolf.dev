import rss from '@astrojs/rss';
import { ROUTES } from '../../../lib/i18n.js';
import { NOTES_UI, notesFor, noteSlug, noteUrl } from '../../../lib/notes.js';

export async function GET(context) {
  const ui = NOTES_UI['en'];
  const notes = await notesFor('en');
  return rss({
    title: ui.metaTitle,
    description: ui.metaDesc,
    site: new URL(ROUTES.notes['en'], context.site).href,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: noteUrl('en', noteSlug(n)),
      categories: n.data.tags
    })),
    customData: '<language>en-gb</language>'
  });
}
