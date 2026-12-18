// Homepage scroll and pointer effects: reading-progress bar, section reveals, count-up numbers,
// cursor-tracking glow, nav scroll-spy. Purely presentational: all content is in the HTML and
// stays visible if this module never runs (the `.fx-ready` gate is only added at the end of init),
// and everything animated is skipped when the visitor prefers reduced motion.
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

function progressAndNav() {
  const bar = document.createElement('div');
  bar.className = 'fx-progress'; bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  let ticking = false;
  const update = () => {
    ticking = false;
    const max = Math.max(1, root.scrollHeight - innerHeight);
    bar.style.setProperty('--p', Math.min(1, Math.max(0, scrollY / max)).toFixed(4));
    document.body.classList.toggle('fx-scrolled', scrollY > 24);
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, {passive: true});
  addEventListener('resize', update, {passive: true});
  update();
}

function scrollSpy() {
  const links = new Map($$('.app-sidebar nav a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
  if (!links.size || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      for (const a of links.values()) a.removeAttribute('data-spy');
      links.get(e.target.id)?.setAttribute('data-spy', 'true');
    }
  }, {rootMargin: '-40% 0px -55% 0px'});
  for (const id of links.keys()) { const target = document.getElementById(id); if (target) io.observe(target); }
}

function countUp(el) {
  const finalText = el.textContent.trim();
  const n = Number(finalText);
  if (!Number.isInteger(n) || n < 0 || reduce) return () => {};
  // Screen readers get the final value once; the animated digits are hidden from them.
  const sr = document.createElement('span'); sr.className = 'fx-sr'; sr.textContent = finalText;
  const visual = document.createElement('span'); visual.className = 'fx-count'; visual.setAttribute('aria-hidden', 'true'); visual.textContent = '0';
  el.replaceChildren(sr, visual);
  return () => {
    const start = performance.now(), dur = 1100;
    const step = (now) => {
      const t = Math.min(1, (now - start) / dur);
      visual.textContent = String(Math.round(n * (1 - Math.pow(1 - t, 3))));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
}

function reveals() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const targets = $$('.field-intro, .field-lab, .telemetry-panel, .landing-metrics, .warning, .section-heading, .skill-roadmap, .fx-feature, .module-link, .tools');
  const counters = new Map();
  for (const el of $$('.landing-metrics strong, .fx-feature-stat strong')) {
    const host = el.closest('.landing-metrics, .fx-feature') || el;
    counters.set(host, [...(counters.get(host) || []), countUp(el)]);
  }
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('fx-in');
      (counters.get(e.target) || []).forEach((run) => run());
      io.unobserve(e.target);
    }
  }, {threshold: 0.12, rootMargin: '0px 0px -6% 0px'});
  const grouped = new Map();
  targets.forEach((el) => {
    el.classList.add('fx-reveal');
    const parent = el.parentElement, i = grouped.get(parent) || 0; grouped.set(parent, i + 1);
    el.style.setProperty('--fx-d', Math.min(i % 3, 2) * 0.07 + 's');
    const r = el.getBoundingClientRect();
    if (r.top < innerHeight * 0.92 && r.bottom > 0) { el.classList.add('fx-in'); (counters.get(el) || []).forEach((run) => run()); }
    else io.observe(el);
  });
  for (const el of counters.keys()) if (!el.classList.contains('fx-reveal')) io.observe(el);
}

function pointerGlow() {
  if (!finePointer || reduce) return;
  const backdrop = document.querySelector('.fx-backdrop');
  let raf = 0, x = 0, y = 0, card = null;
  const paint = () => {
    raf = 0;
    backdrop?.style.setProperty('--gx', x + 'px'); backdrop?.style.setProperty('--gy', y + 'px');
    if (card) { const r = card.getBoundingClientRect(); card.style.setProperty('--mx', x - r.left + 'px'); card.style.setProperty('--my', y - r.top + 'px'); }
  };
  addEventListener('pointermove', (e) => {
    x = e.clientX; y = e.clientY;
    card = e.target.closest ? e.target.closest('.panel, .module-link, .card, .fx-feature') : null;
    if (!raf) raf = requestAnimationFrame(paint);
  }, {passive: true});
}

progressAndNav();
scrollSpy();
reveals();
pointerGlow();
root.classList.add('fx-ready');
