// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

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
      filter: (page) => !page.includes('/manutenzione') && !page.includes('/404')
    })
  ]
});
