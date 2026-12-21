// Home: ruoli che ruotano, codice che si scrive muovendo il mouse, filtri del portfolio, terminale.
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ruoli */
const roles = [...document.querySelectorAll('[data-role]')];
if (roles.length && !reduce) {
  let cur = 0;
  const n = roles.length;
  setInterval(() => {
    cur = (cur + 1) % n;
    roles.forEach((el, i) => {
      const d = (i - cur + n) % n;
      el.style.transform = 'translateY(' + (d === 0 ? '0%' : d === 1 ? '110%' : '-110%') + ')';
      el.style.opacity = d === 0 ? '1' : '0';
    });
  }, 2600);
}

/* codice che si scrive */
const hero = document.querySelector('[data-hero]');
const codeEl = document.querySelector('[data-code]');
const pctEl = document.querySelector('[data-code-pct]');
const barEl = document.querySelector('[data-code-bar]');
if (hero && codeEl && !reduce) {
  const CODE = codeEl.textContent;
  let typed = 0, acc = 0, last = null, raf = 0, mx = 70, my = 30;
  const draw = () => {
    raf = 0;
    const add = Math.floor(acc); acc -= add;
    typed = Math.min(CODE.length, typed + add);
    codeEl.textContent = CODE.slice(0, typed);
    const pct = Math.round((typed / CODE.length) * 100);
    pctEl.textContent = pct + '%';
    barEl.style.width = pct + '%';
    hero.style.setProperty('--mx', mx + '%');
    hero.style.setProperty('--my', my + '%');
  };
  acc = 0; draw();
  const touch = window.matchMedia('(hover: none)').matches;
  if (touch) {
    const auto = setInterval(() => { if (typed >= CODE.length) { clearInterval(auto); return; } acc += 2; draw(); }, 30);
  } else {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      if (last) acc += Math.hypot(e.clientX - last.x, e.clientY - last.y) / 3;
      last = { x: e.clientX, y: e.clientY };
      mx = Math.round(((e.clientX - r.left) / r.width) * 100);
      my = Math.round(((e.clientY - r.top) / r.height) * 100);
      if (!raf) raf = requestAnimationFrame(draw);
    });
    hero.addEventListener('mouseleave', () => { last = null; });
  }
}

/* portfolio */
const pf = document.querySelector('[data-portfolio]');
if (pf) {
  const tiles = [...pf.querySelectorAll('[data-repo]')];
  const buttons = [...pf.querySelectorAll('[data-filter]')];
  const search = pf.querySelector('[data-p-search]');
  const count = pf.querySelector('[data-p-count]');
  const none = pf.querySelector('[data-p-none]');
  const more = pf.querySelector('[data-p-more]');
  const LIMIT = 12;
  let area = 'all', all = false;
  const update = () => {
    const q = search.value.trim().toLowerCase();
    const matched = tiles.filter((el) => (area === 'all' || el.dataset.area === area) && (!q || el.dataset.text.includes(q)));
    const canMore = area === 'all' && !q && tiles.length > LIMIT;
    const visible = new Set(canMore && !all ? matched.slice(0, LIMIT) : matched);
    tiles.forEach((el) => { el.hidden = !visible.has(el); });
    none.hidden = matched.length > 0;
    more.hidden = !canMore;
    more.textContent = all ? more.dataset.less : more.dataset.more;
    more.setAttribute('aria-expanded', all ? 'true' : 'false');
    count.textContent = count.dataset.tpl.replace('{n}', q || area !== 'all' ? matched.length + ' / ' + tiles.length : String(tiles.length));
  };
  buttons.forEach((b) => b.addEventListener('click', () => {
    area = b.dataset.filter;
    buttons.forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
    update();
  }));
  search.addEventListener('input', update);
  more.addEventListener('click', () => { all = !all; update(); });
  update();
}

/* terminale */
const term = document.querySelector('[data-term]');
const dataEl = document.getElementById('term-data');
if (term && dataEl) {
  const D = JSON.parse(dataEl.textContent);
  const L = D.L;
  const out = term.querySelector('[data-term-out]');
  const input = term.querySelector('[data-term-in]');
  const hist = [];
  let hpos = -1, opener = null, greeted = false;

  const line = (text, cls) => {
    const div = document.createElement('div');
    div.className = 'tl' + (cls ? ' ' + cls : '');
    div.textContent = text;
    out.appendChild(div);
    while (out.childElementCount > 200) out.firstElementChild.remove();
  };
  const go = (url) => { window.open(url, '_blank', 'noopener'); };
  const open = () => {
    opener = document.activeElement;
    term.hidden = false;
    document.body.style.overflow = 'hidden';
    if (!greeted) { line(L.hello, 'dim'); greeted = true; }
    input.focus();
  };
  const close = () => {
    term.hidden = true;
    document.body.style.overflow = '';
    if (opener && opener.focus) opener.focus();
  };

  const run = (raw) => {
    const cmd = raw.trim();
    line('tex@dev:~$ ' + cmd, 'cmd');
    if (cmd) { hist.unshift(cmd); hist.length = Math.min(hist.length, 50); }
    hpos = -1;
    const parts = cmd.split(/\s+/);
    const c = (parts[0] || '').toLowerCase();
    const arg = parts.slice(1).join(' ');
    const argl = arg.toLowerCase().replace(/\/$/, '');
    if (!c) return;
    if (c === 'help') {
      L.help.forEach((h) => line((h[0] + ' '.repeat(16)).slice(0, 16) + h[1]));
    } else if (c === 'whoami') {
      line(L.who, 'acc');
    } else if (c === 'ls' && ['progetti', 'projects', 'projekte'].includes(argl)) {
      D.areas.forEach(([name, list]) => {
        line(name + ' (' + list.length + ')', 'acc');
        line('  ' + list.map((x) => x.replace(/-/g, '\u2011')).join('  '));
      });
      line(L.count.replace('{n}', D.repos.length), 'dim');
    } else if (c === 'ls') {
      line(L.sections, 'dim');
      line(D.dirList.join('   '), 'acc');
    } else if (c === 'cd') {
      const id = D.dirs[argl || '~'];
      if (!id) { line(L.nodir.replace('{c}', arg), 'err'); return; }
      close();
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
    } else if (c === 'open') {
      let name = D.repos.find((x) => x.toLowerCase() === argl);
      if (!name && (argl.startsWith('computer-science') || ['manuale', 'handbook', 'handbuch'].includes(argl))) name = 'Computer-Science-and-Cybersecurity';
      if (!name) { line(L.norepo.replace('{c}', arg), 'err'); return; }
      line(L.opening.replace('{c}', 'github.com/TexAlphaWolf/' + name), 'ok');
      go('https://github.com/TexAlphaWolf/' + name);
    } else if (c === 'cv' || c === 'lebenslauf') {
      line(L.opening.replace('{c}', D.cv), 'ok'); go(D.cv);
    } else if (['manuale', 'handbook', 'handbuch'].includes(c)) {
      line(L.opening.replace('{c}', D.book.split('/').pop()), 'ok'); go(D.book);
    } else if (['email', 'mail', 'contact', 'contatti', 'kontakt'].includes(c)) {
      line(L.opening.replace('{c}', D.email), 'ok');
      go('https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(D.email) + '&su=' + encodeURIComponent(D.subject));
    } else if (c === 'lang') {
      if (!D.homes[argl]) { line('lang: it | en | de', 'err'); return; }
      try { window.localStorage.setItem('tex-lang', argl); } catch (e) { /* storage non disponibile */ }
      line(D.langOk[argl].replace('{c}', argl.toUpperCase()), 'ok');
      if (argl !== D.lang) setTimeout(() => { window.location.href = D.homes[argl]; }, 350);
    } else if (c === 'sudo') {
      line(L.sudo, 'err');
    } else if (c === 'clear') {
      out.textContent = '';
    } else if (c === 'exit' || c === 'quit') {
      close();
    } else {
      line(L.nf.replace('{c}', c), 'err');
    }
  };

  document.querySelectorAll('[data-term-open]').forEach((b) => b.addEventListener('click', open));
  term.querySelectorAll('[data-term-close]').forEach((b) => b.addEventListener('click', close));
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); run(input.value); input.value = ''; }
    else if (e.key === 'Escape') { e.preventDefault(); close(); }
    else if (e.key === 'ArrowUp' && hist.length) { e.preventDefault(); hpos = Math.min(hist.length - 1, hpos + 1); input.value = hist[hpos]; }
    else if (e.key === 'ArrowDown' && hist.length) { e.preventDefault(); hpos = Math.max(-1, hpos - 1); input.value = hpos < 0 ? '' : hist[hpos]; }
  });
  // "/" apre il terminale, tranne quando si sta scrivendo in un campo
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/' || !term.hidden || e.ctrlKey || e.metaKey || e.altKey) return;
    const el = document.activeElement;
    if (el && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
    e.preventDefault();
    open();
  });
  // Tab resta dentro la finestra
  term.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const f = [...term.querySelectorAll('button, input')].filter((x) => !x.hidden);
    const first = f[0], lastEl = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); lastEl.focus(); }
    else if (!e.shiftKey && document.activeElement === lastEl) { e.preventDefault(); first.focus(); }
  });
}
