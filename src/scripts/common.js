// Ricorda la lingua scelta e gestisce la barra di avanzamento dove serve.
const store = (k, v) => { try { window.localStorage.setItem(k, v); } catch (e) { /* storage non disponibile */ } };

document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-setlang]');
  if (a) store('tex-lang', a.getAttribute('data-setlang'));
});

const bar = document.querySelector('.progress > div');
if (bar && !(window.CSS && CSS.supports('animation-timeline: scroll()'))) {
  let ticking = false;
  const update = () => {
    ticking = false;
    const d = document.documentElement;
    const max = Math.max(1, d.scrollHeight - window.innerHeight);
    bar.style.transform = 'scaleX(' + Math.min(1, window.scrollY / max) + ')';
  };
  window.addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}
