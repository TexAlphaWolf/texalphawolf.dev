import rss from '@astrojs/rss';
import { NOTES_UI, notesFor, noteSlug, noteUrl } from '../../lib/notes.js';

export async function GET(context) {
  const ui = NOTES_UI['it'];
  const notes = await notesFor('it');
  return rss({
    title: ui.metaTitle,
    description: ui.metaDesc,
    site: context.site,
    items: notes.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: noteUrl('it', noteSlug(n)),
      categories: n.data.tags
    })),
    customData: '<language>it-it</language>'
  });
}
