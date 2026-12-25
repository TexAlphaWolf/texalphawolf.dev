# texalphawolf.dev

Source of my personal developer site: projects, case studies, my free computer science and cybersecurity handbook, CV and contact.
Built with [Astro](https://astro.build) as a fully static site and hosted on Cloudflare Pages.

## Highlights

- Three languages with their own URLs: Italian (`/`), English (`/en/`), German (`/de/`), with `hreflang` and a sitemap.
- No third-party requests: fonts are self-hosted, no trackers, no cookies (only Cloudflare Web Analytics, which is cookieless).
- Strict security headers (`public/_headers`): CSP without inline scripts, HSTS, COOP/CORP, no framing.
- Latest GitHub releases are fetched at build time, with a built-in fallback list.
- Hidden terminal on the home page: press `/`.
- Maintenance mode toggled from Cloudflare KV, without redeploying (`functions/_middleware.js`).

## Run locally

```bash
npm ci
npm run dev       # http://localhost:4321
npm run build     # output in dist/
npm run preview
npm run check:links   # internal links and anchors in dist/
```

Requires Node.js 22.23.4 or newer.

## Structure

| Path | What it holds |
| --- | --- |
| `src/pages/` | Routes: home, handbook, case studies (IT/EN/DE), 404, maintenance page |
| `src/components/` | Page sections, language switcher, terminal |
| `src/data/` | All texts and project data in JSON |
| `src/scripts/` | Client-side behaviour (no inline scripts) |
| `public/` | Static files: CVs, icons, `_headers`, `_redirects`, `robots.txt`, `security.txt` |
| `functions/_middleware.js` | Maintenance mode (Cloudflare Pages Functions) |

## Writing notes

```bash
npm run note -- it "Come ho costruito il mio homelab"
```

This creates a draft in `src/content/notes/it/`. Write it in Markdown, set `draft: false` when it is ready, check it with `npm run dev`, then commit and push. Translations of the same note share a `translationKey`. Images go in `public/note/`.

## Social preview images

Every page except the home page gets its own `og:image`, generated at build time in `dist/og/`. To add a new kind of page, add it to `ogPages()` in `src/lib/og.js`. Notes are picked up automatically.

## Search

`npm run build` runs `astro build` and then `scripts/search-index.mjs`, which creates the Pagefind index in `dist/pagefind/`. Only elements marked `data-pagefind-body` are indexed. Search does not work with `npm run dev`; use `npm run build && npm run preview`.

## External links

`npm run build && npm run check:external` checks every external link in `dist/`. GitHub runs it every Wednesday; if it fails, GitHub emails you. It can also be started from Actions → External links → Run workflow.

## Yearly maintenance

- `public/.well-known/security.txt`: move `Expires` forward (at most one year). CI fails 30 days before it expires.
- `src/lib/privacy.js`: update the text and `UPDATED` whenever the services used change.

## Continuous integration

Every push, pull request and Monday morning, GitHub Actions installs the dependencies, runs `npm audit`, builds the site, checks every internal link and anchor and runs Lighthouse on four pages. Dependabot opens weekly updates for npm packages and monthly ones for GitHub Actions.

## Deploy (Cloudflare Pages)

- Build command: `npm run build`
- Output directory: `dist`
- Node version: read from `.node-version`
- Optional environment variable `GITHUB_TOKEN` (read-only, public repositories) to raise the GitHub API limit during the build.

### Maintenance mode

Bindings in the Pages project settings:

- KV namespace bound as `MAINT`
- Secret `MAINT_BYPASS`: opening any page with `?bypass=<secret>` shows the real site for 8 hours

Turn it on by setting the KV key `state` to `{"on": true, "until": "2026-12-21T21:00:00+01:00"}` and off with `{"on": false}`. While it is on, every page answers `503` with a `Retry-After` header.

## License

Code, texts, images and CVs in this repository are © Luca Tessitore, all rights reserved.
The handbook has its own license (CC BY-NC-SA 4.0) in [its repository](https://github.com/TexAlphaWolf/Computer-Science-and-Cybersecurity).
