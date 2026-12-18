// Site-wide command palette: Ctrl/Cmd+K or "/" opens a searchable list of pages, sections,
// academy chapters, calculators and reference-library entries. Progressive enhancement only:
// every destination remains reachable through the normal navigation. All result text is
// inserted as plain text nodes (never parsed as HTML), because reference data is third-party text.
import {pageItems, sectionItems, prepare, rankItems, chapterItems, calculatorItems, referenceItems} from './palette-data.mjs';

const isMac = /Mac|iPhone|iPad/i.test(navigator.platform || navigator.userAgent || '');
let root, input, list, status, opener = null, prepared = prepare([...pageItems, ...sectionItems]);
let results = [], active = 0, isOpen = false, loadPromise = null;

const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };

function build() {
  root = el('div', 'fx-pal'); root.hidden = true;
  const backdrop = el('div', 'fx-pal-backdrop'); backdrop.addEventListener('click', close);
  const panel = el('div', 'fx-pal-panel'); panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-modal', 'true'); panel.setAttribute('aria-label', 'Search OpenDrill');
  const bar = el('div', 'fx-pal-bar');
  input = el('input', 'fx-pal-input'); input.type = 'text'; input.autocomplete = 'off'; input.spellcheck = false;
  input.setAttribute('role', 'combobox'); input.setAttribute('aria-expanded', 'true'); input.setAttribute('aria-controls', 'fx-pal-list');
  input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('aria-label', 'Search pages, chapters, calculators and references');
  input.placeholder = 'Search pages, chapters, calculators, references…';
  bar.append(input, el('kbd', '', 'Esc'));
  list = el('ul', 'fx-pal-list'); list.id = 'fx-pal-list'; list.setAttribute('role', 'listbox'); list.setAttribute('aria-label', 'Results');
  status = el('p', 'fx-pal-status'); status.setAttribute('role', 'status'); status.setAttribute('aria-live', 'polite');
  const foot = el('div', 'fx-pal-foot'); foot.append(el('span', '', '↑↓ move'), el('span', '', '↵ open'), el('span', '', 'Esc close'));
  panel.append(bar, list, status, foot);
  root.append(backdrop, panel);
  document.body.append(root);
  input.addEventListener('input', refresh);
  input.addEventListener('keydown', onKey);
  list.addEventListener('pointermove', (e) => { const li = e.target.closest('[role=option]'); if (li) setActive(Number(li.dataset.i), false); });
  list.addEventListener('click', (e) => { const li = e.target.closest('[role=option]'); if (li) choose(Number(li.dataset.i)); });
}

function highlight(text, query) {
  const frag = document.createDocumentFragment();
  const words = query.split(/\s+/).filter(Boolean).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
  if (!words.length) { frag.append(text); return frag; }
  const re = new RegExp('(' + words.join('|') + ')', 'ig');
  text.split(re).forEach((part, i) => { if (i % 2) frag.append(el('mark', '', part)); else if (part) frag.append(part); });
  return frag;
}

function refresh() {
  const q = input.value;
  results = rankItems(prepared, q);
  active = 0;
  list.replaceChildren(...results.map((item, i) => {
    const li = el('li', 'fx-pal-item'); li.setAttribute('role', 'option'); li.id = 'fx-opt-' + i; li.dataset.i = String(i);
    li.setAttribute('aria-selected', String(i === 0));
    const title = el('span', 'fx-pal-title'); title.append(highlight(item.title, q));
    li.append(el('span', 'fx-pal-type', item.type), title);
    if (item.meta) li.append(el('span', 'fx-pal-meta', item.meta));
    if (item.external) li.append(el('span', 'fx-pal-ext', '↗'));
    return li;
  }));
  input.setAttribute('aria-activedescendant', results.length ? 'fx-opt-0' : '');
  status.textContent = results.length ? results.length + (results.length === 1 ? ' result' : ' results') : 'No matches. Try a shorter word such as "hydraulics" or "survey".';
}

function setActive(i, scroll = true) {
  if (!results.length) return;
  active = (i + results.length) % results.length;
  for (const li of list.children) li.setAttribute('aria-selected', String(Number(li.dataset.i) === active));
  const cur = list.children[active];
  input.setAttribute('aria-activedescendant', cur.id);
  if (scroll) cur.scrollIntoView({block: 'nearest'});
}

function onKey(e) {
  if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
  else if (e.key === 'Home' && !input.value) { e.preventDefault(); setActive(0); }
  else if (e.key === 'End' && !input.value) { e.preventDefault(); setActive(results.length - 1); }
  else if (e.key === 'Enter') { e.preventDefault(); choose(active); }
  else if (e.key === 'Escape') { e.preventDefault(); close(); }
  else if (e.key === 'Tab') { e.preventDefault(); }
}

function choose(i) {
  const item = results[i];
  if (!item) return;
  close(false);
  if (item.external) { if (/^https?:\/\//i.test(item.href)) window.open(item.href, '_blank', 'noopener,noreferrer'); return; }
  const onHome = document.body.classList.contains('landing-home');
  if (onHome && item.href.startsWith('./#')) { location.hash = item.href.slice(3); return; }
  location.assign(item.href);
}

function loadExtras() {
  if (loadPromise) return loadPromise;
  const json = (url) => fetch(url).then((r) => (r.ok ? r.json() : Promise.reject(new Error(url))));
  loadPromise = Promise.allSettled([json('./search-index.json'), import('./calculators.mjs'), json('./reference-library.json')]).then(([idx, calc, refs]) => {
    const extra = [];
    if (idx.status === 'fulfilled') extra.push(...chapterItems(idx.value));
    if (calc.status === 'fulfilled') extra.push(...calculatorItems(calc.value.calculators));
    if (refs.status === 'fulfilled') extra.push(...referenceItems(refs.value));
    prepared = prepare([...pageItems, ...sectionItems, ...extra]);
    if (isOpen) refresh();
  });
  return loadPromise;
}

export function open() {
  if (isOpen) return;
  if (!root) build();
  opener = document.activeElement;
  isOpen = true; root.hidden = false; document.documentElement.classList.add('fx-pal-open');
  input.value = ''; refresh(); input.focus();
  loadExtras();
}

export function close(restore = true) {
  if (!isOpen) return;
  isOpen = false; root.hidden = true; document.documentElement.classList.remove('fx-pal-open');
  if (restore && opener && typeof opener.focus === 'function') opener.focus();
  opener = null;
}

function mountTrigger() {
  const btn = el('button', 'fx-search-btn'); btn.type = 'button';
  btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-keyshortcuts', 'Control+K Meta+K');
  const ico = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  ico.setAttribute('viewBox', '0 0 20 20'); ico.setAttribute('width', '15'); ico.setAttribute('height', '15'); ico.setAttribute('aria-hidden', 'true'); ico.setAttribute('class', 'fx-search-ico');
  const c = document.createElementNS('http://www.w3.org/2000/svg', 'circle'); c.setAttribute('cx', '8.5'); c.setAttribute('cy', '8.5'); c.setAttribute('r', '5.5');
  const l = document.createElementNS('http://www.w3.org/2000/svg', 'path'); l.setAttribute('d', 'M13 13l4.5 4.5');
  for (const n of [c, l]) { n.setAttribute('fill', 'none'); n.setAttribute('stroke', 'currentColor'); n.setAttribute('stroke-width', '2'); n.setAttribute('stroke-linecap', 'round'); }
  ico.append(c, l);
  const hint = el('kbd', 'fx-search-kbd', isMac ? '⌘K' : 'Ctrl K'); hint.setAttribute('aria-hidden', 'true');
  btn.append(ico, el('span', 'fx-search-label', 'Search'), hint);
  btn.addEventListener('click', open);
  const home = document.body.classList.contains('landing-home');
  const host = document.querySelector(home ? '.app-sidebar' : '.app-topbar');
  if (!host) return;
  const status = host.querySelector('.top-status');
  if (status) host.insertBefore(btn, status); else host.append(btn);
}

const typing = (t) => t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && !e.altKey && e.key.toLowerCase() === 'k') { e.preventDefault(); isOpen ? close() : open(); }
  else if (e.key === '/' && !e.ctrlKey && !e.metaKey && !e.altKey && !typing(e.target) && !isOpen) { e.preventDefault(); open(); }
});
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mountTrigger, {once: true}); else mountTrigger();
