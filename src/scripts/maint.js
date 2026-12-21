// Pagina di manutenzione: legge l'orario di ritorno da /maintenance-status e lo mostra nel fuso del visitatore.
const LOCALE = { it: 'it-IT', en: 'en-GB', de: 'de-DE' };

const render = (until) => {
  if (!until) return;
  const d = new Date(until);
  if (Number.isNaN(d.getTime())) return;
  const sameDay = d.toDateString() === new Date().toDateString();
  document.querySelectorAll('[data-eta]').forEach((el) => {
    const loc = LOCALE[el.dataset.locale] || 'it-IT';
    const time = d.toLocaleTimeString(loc, { hour: '2-digit', minute: '2-digit' });
    el.textContent = sameDay
      ? el.dataset.at + time
      : d.toLocaleDateString(loc, { weekday: 'short', day: 'numeric', month: 'short' }) + ', ' + time;
  });
};

const check = (first) => fetch('/maintenance-status', { cache: 'no-store' })
  .then((r) => (r.ok ? r.json() : null))
  .then((s) => {
    if (!s) return;
    // manutenzione finita: ricarica la pagina che il visitatore aveva chiesto (al massimo una volta al minuto)
    if (s.on === false && !first && window.location.pathname !== '/manutenzione/') { window.location.reload(); return; }
    render(s.until);
  })
  .catch(() => { /* nessuno stato disponibile: resta "a breve" */ });

check(true);
setInterval(() => check(false), 60000);
