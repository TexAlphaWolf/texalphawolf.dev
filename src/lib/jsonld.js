// Dati strutturati (schema.org) per i motori di ricerca.
import home from '../data/home.json';
import { ROUTES, HTML_LANG } from './i18n.js';

const SITE = 'https://texalphawolf.dev';
const GH = 'https://github.com/TexAlphaWolf';
const PERSON_ID = SITE + '/#person';

const JOB = { it: 'Sviluppatore', en: 'Developer', de: 'Entwickler' };

export function person(lang) {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: 'Luca Tessitore',
    alternateName: 'TexAlphaWolf',
    url: SITE + ROUTES.home[lang],
    jobTitle: JOB[lang],
    address: { '@type': 'PostalAddress', addressLocality: 'Arona', addressRegion: 'NO', addressCountry: 'IT' },
    alumniOf: [{ '@type': 'CollegeOrUniversity', name: 'Conservatorio di Novara' }],
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Politecnico di Milano' },
    knowsLanguage: ['it', 'en', 'de', 'fr'],
    knowsAbout: ['Cyber Security', 'Network Management', 'Data Analytics', 'Data Center', 'Python', 'Rust', 'TypeScript', 'Linux'],
    sameAs: [GH, home.LINKEDIN]
  };
}

export function homeGraph(lang) {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': SITE + '/#website', url: SITE + '/', name: 'texalphawolf.dev', inLanguage: ['it-IT', 'en-US', 'de-DE'], publisher: { '@id': PERSON_ID } },
      { '@type': 'ProfilePage', url: SITE + ROUTES.home[lang], inLanguage: HTML_LANG[lang], isPartOf: { '@id': SITE + '/#website' }, mainEntity: { '@id': PERSON_ID } },
      person(lang)
    ]
  };
}

export function bookGraph(lang, title, description) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Book',
    name: title,
    description,
    url: SITE + ROUTES.book[lang],
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Luca Tessitore', url: SITE + '/' },
    bookFormat: 'https://schema.org/EBook',
    inLanguage: ['it', 'en'],
    numberOfPages: 1025,
    isAccessibleForFree: true,
    license: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    sameAs: GH + '/Computer-Science-and-Cybersecurity'
  };
}

export function caseGraph(lang, slug, name, description, repo, stack) {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareSourceCode',
    name,
    description,
    url: SITE + ROUTES.case(slug)[lang],
    codeRepository: GH + '/' + repo,
    programmingLanguage: stack.slice(0, 1),
    keywords: stack.join(', '),
    author: { '@type': 'Person', '@id': PERSON_ID, name: 'Luca Tessitore', url: SITE + '/' }
  };
}
