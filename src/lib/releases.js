// Ultime release dai repository pubblici di GitHub, lette durante il build.
// Con la variabile d'ambiente GITHUB_TOKEN (facoltativa, solo lettura) il limite di richieste è più alto.
import home from '../data/home.json';

const OWNER = 'TexAlphaWolf';
const API = 'https://api.github.com';
const HOW_MANY = 5;
const REPOS_TO_SCAN = 12;

// Descrizioni scritte a mano per release specifiche: [repo, tag, data, pre, it, en, de]
const CURATED = new Map(home.RELEASES.map((r) => [r[0].toLowerCase() + '@' + r[1], r]));
const REPO_DESC = new Map(home.REPOS.map((r) => [r[1].toLowerCase(), r]));

const FALLBACK = home.RELEASES.map((r) => ({
  repo: r[0], tag: r[1], date: r[2] ? `${r[2][0]}-${String(r[2][1]).padStart(2, '0')}-01` : null, pre: r[3],
  desc: { it: r[4], en: r[5], de: r[6] }
}));

async function gh(path) {
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'texalphawolf.dev-build' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = 'Bearer ' + process.env.GITHUB_TOKEN;
  const res = await fetch(API + path, { headers, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`GitHub ${res.status} su ${path}`);
  return res.json();
}

function describe(repo, tag, name) {
  const c = CURATED.get(repo.toLowerCase() + '@' + tag);
  if (c) return { it: c[4], en: c[5], de: c[6] };
  const r = REPO_DESC.get(repo.toLowerCase());
  if (r) return { it: r[3], en: r[4], de: r[5] };
  return { it: name || tag, en: name || tag, de: name || tag };
}

let cache = null;
export async function getReleases() {
  if (cache) return cache;
  try {
    const repos = (await gh(`/users/${OWNER}/repos?per_page=100&sort=pushed&type=owner`))
      .filter((r) => !r.private && !r.fork && !r.archived)
      .slice(0, REPOS_TO_SCAN);
    const lists = await Promise.all(repos.map((r) => gh(`/repos/${OWNER}/${r.name}/releases?per_page=3`).then((rel) => rel.map((x) => ({ ...x, repo: r.name }))).catch(() => [])));
    const all = lists.flat().filter((x) => !x.draft && x.published_at)
      .sort((a, b) => b.published_at.localeCompare(a.published_at))
      .slice(0, HOW_MANY)
      .map((x) => ({ repo: x.repo, tag: x.tag_name, date: x.published_at.slice(0, 10), pre: !!x.prerelease, desc: describe(x.repo, x.tag_name, x.name) }));
    cache = all.length ? all : FALLBACK;
  } catch (e) {
    console.warn('[releases] uso la lista di riserva:', e.message);
    cache = FALLBACK;
  }
  return cache;
}
