// Pagina del manuale: copia degli hash, ricerca nell'indice, modulo per le segnalazioni.
document.querySelectorAll('[data-copy]').forEach((b) => {
  const label = b.textContent;
  b.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch (e) { return; }
    const D = JSON.parse(document.getElementById('report-data').textContent);
    b.textContent = D.copied;
    setTimeout(() => { b.textContent = label; }, 1600);
  });
});

/* indice */
const idx = document.querySelector('[data-index]');
if (idx) {
  const rows = [...idx.querySelectorAll('[data-ch]')];
  const search = idx.querySelector('[data-i-search]');
  const none = idx.querySelector('[data-i-none]');
  const more = idx.querySelector('[data-i-more]');
  const LIMIT = 10;
  let all = false;
  const update = () => {
    const q = search.value.trim().toLowerCase();
    const found = rows.filter((r) => !q || r.dataset.text.includes(q) || r.dataset.ch === q.replace(/^0/, ''));
    const visible = new Set(q || all ? found : found.slice(0, LIMIT));
    rows.forEach((r) => { r.hidden = !visible.has(r); });
    none.hidden = found.length > 0;
    more.hidden = !!q || rows.length <= LIMIT;
    more.textContent = all ? more.dataset.less : more.dataset.more;
    more.setAttribute('aria-expanded', all ? 'true' : 'false');
  };
  search.addEventListener('input', update);
  more.addEventListener('click', () => { all = !all; update(); });
  update();
}

/* segnalazioni: prepara un'email su Gmail con i dati del modulo */
const form = document.querySelector('[data-report]');
const dataEl = document.getElementById('report-data');
if (form && dataEl) {
  const D = JSON.parse(dataEl.textContent);
  const pick = (sel) => {
    const btns = [...form.querySelectorAll(sel)];
    btns.forEach((b) => b.addEventListener('click', () => btns.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'))));
    return () => btns.find((b) => b.getAttribute('aria-pressed') === 'true');
  };
  const type = pick('[data-type]');
  const edition = pick('[data-edition]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(form);
    const desc = String(f.get('desc') || '').trim();
    if (!desc) { form.querySelector('[name="desc"]').focus(); return; }
    const chap = String(f.get('chap') || '').trim(), page = String(f.get('page') || '').trim(), who = String(f.get('who') || '').trim();
    const m = D.mail, ty = D.types[Number(type().dataset.type)], ed = edition().dataset.edition;
    const where = (chap ? m.ch + ' ' + chap : '') + (chap && page ? ', ' : '') + (page ? m.p + ' ' + page : '');
    const subject = m.pre + ' ' + ty + ' (' + ed + ')' + (where ? ' – ' + where : '');
    const body = m.type + ': ' + ty + '\n' + m.ed + ': ' + ed + '\n' + m.chap + ': ' + (chap || '-') + '\n' + m.page + ': ' + (page || '-') + '\n' + m.ver + ': ' + D.version + '\n\n' + desc + '\n\n' + (who ? '— ' + who : '');
    const url = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(D.to) + '&su=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    window.open(url, '_blank', 'noopener');
  });
}
