export const LANGS = ['it', 'en', 'de'];
export const HTML_LANG = { it: 'it-IT', en: 'en-US', de: 'de-DE' };
export const OG_LOCALE = { it: 'it_IT', en: 'en_US', de: 'de_DE' };

export const ROUTES = {
  home: { it: '/', en: '/en/', de: '/de/' },
  book: { it: '/manuale/', en: '/en/handbook/', de: '/de/handbuch/' },
  case: (slug) => ({ it: `/progetti/${slug}/`, en: `/en/projects/${slug}/`, de: `/de/projekte/${slug}/` }),
  notes: { it: '/note/', en: '/en/notes/', de: '/de/notizen/' },
  uses: { it: '/uses/', en: '/en/uses/', de: '/de/uses/' },
  privacy: { it: '/privacy/', en: '/en/privacy/', de: '/de/datenschutz/' }
};

export const CV_FILES = {
  it: '/cv/CV_Luca_Tessitore_IT.pdf',
  en: '/cv/CV_Luca_Tessitore_EN.pdf',
  de: '/cv/Lebenslauf_Luca_Tessitore_DE.pdf'
};

export const BOOK_DL = 'https://github.com/TexAlphaWolf/Computer-Science-and-Cybersecurity/releases/latest/download/';
export const bookFile = (lang) => BOOK_DL + (lang === 'it' ? 'Informatica-e-Cybersecurity.pdf' : 'Computer-Science-and-Cybersecurity.pdf');

export const gmailUrl = (to, subject, body) =>
  'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(to) +
  (subject ? '&su=' + encodeURIComponent(subject) : '') +
  (body ? '&body=' + encodeURIComponent(body) : '');

// JSON sicuro da mettere dentro <script type="application/json">
export const safeJson = (data) => JSON.stringify(data).replace(/</g, '\\u003c');
