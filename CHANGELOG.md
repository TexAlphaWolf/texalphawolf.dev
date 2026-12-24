# Changelog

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
