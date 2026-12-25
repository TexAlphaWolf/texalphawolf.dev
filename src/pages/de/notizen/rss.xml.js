import rss from '@astrojs/rss';
import { NOTES_UI, notesFor, noteSlug, noteUrl } from '../../../lib/notes.js';

export async function GET(context) {
  const ui = NOTES_UI['de'];
  const notes = await notesFor('de');
  return rss({
    title: ui.metaTitle,
    description: ui.metaDesc,
    site: context.site,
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
