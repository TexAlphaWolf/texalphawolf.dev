# Changelog

## [1.0.0] - 2026-12-25

First stable release of texalphawolf.dev. It collects the work of betas 1 to 13; the details are in their sections below.

### Highlights
- Portfolio in Italian, English and German, with a CV for each language, the free Computer Science and Cybersecurity handbook, and an easter-egg terminal.
- Nine project case studies: AXCrypt, Mini-SIEM, TicketBot, WolfRadio, IPAM Planner, flowpipe, Bookmark Guard, Fenrir and Cruscotto.
- Notes section with RSS feeds, a "Uses" page and a privacy page.
- Site search with Pagefind (Ctrl+K), a social preview image for every page, a print stylesheet and structured data.
- Security: strict CSP without inline scripts, HSTS, DNSSEC, CAA, DMARC, `security.txt`, and a maintenance mode with bypass on Cloudflare Pages.
- Quality checks: CI with dependency audit, internal link and anchor check, Lighthouse, a `security.txt` expiry check and a weekly external link check, plus Dependabot.

## [1.0.0-beta.13] - 2026-12-25

### Added
- Fenrir and Cruscotto case studies in Italian, English and German, based on each project's README, changelog and tests. The images are the project banner and app icon from the repositories, adapted to 16:10.

## [1.0.0-beta.12] - 2026-12-25

### Added
- Bookmark Guard case study in Italian, English and German, based on the project README. The screenshot is the extension popup, rendered from its source. Its social preview image and search entries are created automatically.

## [1.0.0-beta.11] - 2026-12-25

### Added
- Weekly external link check (`.github/workflows/external-links.yml`, every Wednesday, can also be run by hand): `npm run check:external` fails on links that are really broken (404, 410, missing domain) and only warns about sites that block automated checks (403, 429, LinkedIn 999).

### Fixed
- The sitemap no longer lists the notes index of a language that has no published notes yet (those pages are noindex).

## [1.0.0-beta.10] - 2026-12-25

### Added
- A social preview image (Open Graph, 1200×630) for every page: handbook, projects, uses, privacy, the notes index and each note, in all three languages. They are generated during the build with satori and sharp (`src/pages/og/`, `src/lib/og.js`), using each project's colour and stack. The home page and noindex pages keep `og.png`.
- The link check also verifies that every page's `og:image` exists.

## [1.0.0-beta.9] - 2026-12-25

### Added
- Privacy page in Italian, English and German (`/privacy/`, `/en/privacy/`, `/de/datenschutz/`), linked from every footer. The text lives in `src/lib/privacy.js`.
- `npm run check:securitytxt`: fails when `security.txt` expires in less than 30 days. It runs in CI on every push and every Monday.

## [1.0.0-beta.8] - 2026-12-25

### Added
- Print stylesheet: pages printed with Ctrl+P come out on white with dark text, without menus, buttons, animations or the search and terminal windows. Links are written out in full, cards are not split across pages, and headings stay with their text.

## [1.0.0-beta.7] - 2026-12-25

### Added
- Site search with Pagefind 1.6.0: a search button in every header, also opened with Ctrl+K (Cmd+K on macOS). Results stay in the language of the page you are on, and keyboard navigation works with the arrow keys, Enter and Esc.
- `scripts/search-index.mjs` builds the index after `astro build`. It indexes only the main content (home, handbook, projects, uses and notes) and skips the 404 and maintenance pages.

### Changed
- The CSP now allows `'wasm-unsafe-eval'`, which the search engine needs to run its WebAssembly. Inline scripts are still blocked.

## [1.0.0-beta.6] - 2026-12-25

### Added
- "Uses" page in Italian, English and German (`/uses/`, `/en/uses/`, `/de/uses/`): hardware, system, editors, languages, tools and hosting. The data lives in `src/lib/uses.js`.
- Link to the page in the home footer.

### Fixed
- The RSS feeds now point their channel link to the notes page instead of the home page.

## [1.0.0-beta.5] - 2026-12-25

### Added
- Notes (blog) in Italian, English and German: `/note/`, `/en/notes/`, `/de/notizen/`, written in Markdown in `src/content/notes/<lang>/`.
- RSS feed for each language, reading time, tags, links between translations and BlogPosting structured data.
- `npm run note -- <it|en|de> "Title"` creates a draft from `src/content/notes/_template.md`.
- The "Notes" link appears in the home menu as soon as a language has at least one published note.

## [1.0.0-beta.4] - 2026-12-25

### Added
- Case studies for WolfRadio, IPAM Planner (net-ipam-planner) and flowpipe (ana-network-traffic-pipeline), in Italian, English and German.
- "Case study" link on the WolfRadio card on the home page.

### Changed
- Case-study screenshots that are not 16:10 are shown whole, centred on a background of their own colour.

## [1.0.0-beta.3] - 2026-12-25

### Added
- GitHub Actions CI: install, security audit, build, internal link check and security-headers check on every push, pull request and weekly.
- Lighthouse CI on the home, handbook and a case study (accessibility, best practices and SEO must stay at 90 or above).
- Dependabot for npm packages (weekly, Astro and fonts grouped) and GitHub Actions (monthly).
- `npm run check:links`: checks every internal link and anchor in the built site.

### Fixed
- Accessibility: the terminal button's accessible name now matches its label, and the e-mail link on the handbook page is underlined.

## [1.0.0-beta.2] - 2026-12-24

### Added
- Structured data (schema.org JSON-LD): person and profile on the home pages, book on the handbook pages, source code on the case studies.

### Changed
- Redirect rules reordered (exact paths before wildcards), as suggested by Cloudflare.
- Astro updated to 7.5.3.

### Security
- Build-time dependencies `css-select` and `domutils` forced to patched versions (GHSA-42h4-gpjh-8xhf and related advisories); `npm audit` reports 0 vulnerabilities.

## [1.0.0-beta.1] - 2026-12-21

### Added
- Home page in Italian, English and German: hero with typing code, featured projects, latest GitHub releases, portfolio by area with search, experience, education, CV and certifications, contact.
- Handbook page with download, SHA-256 checksums, searchable contents, license and error-report form.
- Case studies for AXCrypt, sec-mini-siem and TicketBot.
- Hidden terminal on the home page (`/`).
- 404 page and maintenance page in three languages.
- Maintenance mode with Cloudflare KV, 503 + Retry-After and bypass cookie.
- Security headers, `security.txt`, sitemap, `hreflang`, Open Graph image and icons.
