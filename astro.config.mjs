// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// lingue che hanno almeno una nota pubblicata: senza note la pagina elenco è noindex e non va nella sitemap
const NOTES_INDEX = { it: '/note/', en: '/en/notes/', de: '/de/notizen/' };
const hasNotes = (lang) => {
  const dir = `./src/content/notes/${lang}`;
  if (!existsSync(dir)) return false;
  return readdirSync(dir).some((f) => f.endsWith('.md') && !f.startsWith('_') && !/^draft:\s*true/m.test(readFileSync(`${dir}/${f}`, 'utf8')));
};
const emptyNotes = Object.entries(NOTES_INDEX).filter(([l]) => !hasNotes(l)).map(([, p]) => 'https://texalphawolf.dev' + p);

export default defineConfig({
  site: 'https://texalphawolf.dev',
  trailingSlash: 'ignore',
  build: {
    // fogli di stile sempre come file esterni: la Content-Security-Policy non permette script inline
    inlineStylesheets: 'never'
  },
  vite: {
    build: { assetsInlineLimit: 0 }
  },
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/manutenzione') && !page.includes('/404') && !emptyNotes.includes(page)
    })
  ]
});
