// Pagine con le tre lingue insieme (404 e manutenzione): mostra quella giusta.
// Ordine: scelta salvata dal visitatore, poi lingua del browser, poi italiano.
const LANGS = ['it', 'en', 'de'];
const HTML_LANG = { it: 'it-IT', en: 'en-US', de: 'de-DE' };

const pickInitial = () => {
  try {
    const saved = window.localStorage.getItem('tex-lang');
    if (LANGS.includes(saved)) return saved;
  } catch (e) { /* storage non disponibile */ }
  const nav = (navigator.languages || [navigator.language || 'it']).map((x) => String(x).slice(0, 2).toLowerCase());
  return nav.find((x) => LANGS.includes(x)) || 'it';
};

export const show = (lang, save) => {
  document.querySelectorAll('[data-l]').forEach((el) => {
    const on = el.dataset.l === lang;
    el.hidden = !on;
    if (el.tagName === 'MAIN') { if (on) el.id = 'main'; else el.removeAttribute('id'); }
  });
  document.querySelectorAll('[data-pick-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.pickLang === lang ? 'true' : 'false'));
  document.documentElement.lang = HTML_LANG[lang];
  if (save) { try { window.localStorage.setItem('tex-lang', lang); } catch (e) { /* storage non disponibile */ } }
  document.dispatchEvent(new CustomEvent('tex:lang', { detail: lang }));
};

document.querySelectorAll('[data-pick-lang]').forEach((b) => b.addEventListener('click', () => show(b.dataset.pickLang, true)));
show(pickInitial(), false);
