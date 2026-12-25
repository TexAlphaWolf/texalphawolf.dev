// Ricerca con Pagefind: carica l'indice solo quando si apre la finestra.
const dlg = document.querySelector('.search-dlg');
if (dlg) {
  const input = dlg.querySelector('[data-search-input]');
  const list = dlg.querySelector('[data-search-results]');
  const status = dlg.querySelector('[data-search-status]');
  let pf = null;
  let seq = 0;
  let opener = null;

  // una sola inizializzazione, anche se si scrive mentre l'indice sta ancora caricando
  const load = () => {
    if (!pf) {
      const path = '/pagefind/pagefind.js';
      pf = import(/* @vite-ignore */ path).then(async (m) => {
        await m.options({ excerptLength: 18 });
        await m.init();
        return m;
      });
      pf.catch(() => { pf = null; });
    }
    return pf;
  };

  // l'estratto arriva come HTML con <mark>: tengo solo il testo e i <mark>
  const excerpt = (html) => {
    const out = document.createElement('span');
    html.split(/(<mark>.*?<\/mark>)/g).forEach((part) => {
      const m = part.match(/^<mark>(.*?)<\/mark>$/);
      const tmp = document.createElement('textarea');
      tmp.innerHTML = m ? m[1] : part;
      out.append(m ? Object.assign(document.createElement('mark'), { textContent: tmp.value }) : tmp.value);
    });
    return out;
  };

  const render = (items, q) => {
    list.replaceChildren();
    if (q && !items.length) {
      const li = document.createElement('li');
      li.className = 'search-empty';
      li.textContent = dlg.dataset.none + ' “' + q + '”';
      list.append(li);
    }
    for (const r of items) {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = r.url;
      a.className = 'search-hit';
      const title = document.createElement('span');
      title.className = 'search-title';
      title.textContent = r.meta.title || r.url;
      const url = document.createElement('span');
      url.className = 'mono search-url';
      url.textContent = r.url.replace(/\/$/, '') || '/';
      a.append(title, url, excerpt(r.excerpt || ''));
      li.append(a);
      list.append(li);
    }
    status.textContent = q ? items.length + ' ' + dlg.dataset.count : '';
  };

  const run = async () => {
    const q = input.value.trim();
    const my = ++seq;
    if (!q) { render([], ''); return; }
    try {
      const p = await load();
      const s = await p.debouncedSearch(q, {}, 150);
      if (s === null || my !== seq) return;
      const items = await Promise.all(s.results.slice(0, 8).map((r) => r.data()));
      if (my === seq) render(items, q);
    } catch (e) {
      list.replaceChildren(Object.assign(document.createElement('li'), { className: 'search-empty', textContent: dlg.dataset.err }));
    }
  };

  const open = () => {
    if (dlg.open) return;
    opener = document.activeElement;
    dlg.showModal();
    input.focus();
    input.select();
    load().catch(() => {});
  };

  document.querySelectorAll('[data-search-open]').forEach((b) => b.addEventListener('click', open));
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); dlg.open ? dlg.close() : open(); }
  });
  input.addEventListener('input', run);
  input.addEventListener('keydown', (e) => {
    // nei campi di ricerca Esc svuoterebbe solo il testo: chiudo subito
    if (e.key === 'Escape') { e.preventDefault(); dlg.close(); return; }
    if (e.key === 'Enter') {
      const first = list.querySelector('a');
      if (first) { e.preventDefault(); window.location.href = first.href; }
    } else if (e.key === 'ArrowDown') {
      const first = list.querySelector('a');
      if (first) { e.preventDefault(); first.focus(); }
    }
  });
  list.addEventListener('keydown', (e) => {
    const links = [...list.querySelectorAll('a')];
    const i = links.indexOf(document.activeElement);
    if (e.key === 'ArrowDown' && i < links.length - 1) { e.preventDefault(); links[i + 1].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); (i > 0 ? links[i - 1] : input).focus(); }
  });
  // al chiudere torno al pulsante che l'ha aperta
  dlg.addEventListener('close', () => { if (opener && opener.focus) opener.focus(); });
  // clic fuori dalla finestra = chiudi
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}
