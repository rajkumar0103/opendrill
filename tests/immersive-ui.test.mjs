import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, readdirSync, existsSync} from 'node:fs';
import {pages} from '../tools/site.mjs';
import {buildSearchIndex} from '../tools/search-index.mjs';
import {pageItems, sectionItems, prepare, rankItems, normalize, chapterItems, calculatorItems, referenceItems} from '../docs/palette-data.mjs';

const doc = (n) => new URL('../docs/' + n, import.meta.url);
const read = (n) => readFileSync(doc(n), 'utf8');

test('command palette lists every site page exactly once', () => {
  const hrefs = pageItems.map((p) => p.href);
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate palette hrefs');
  for (const p of pages.filter((x) => x.file && x.file !== 'index.html')) {
    assert.ok(hrefs.includes('./' + p.file), p.file + ' missing from palette-data.mjs pageItems');
  }
  assert.ok(hrefs.includes('./'), 'home missing');
  for (const item of [...pageItems, ...sectionItems]) {
    assert.match(item.href, /^\.\/[A-Za-z0-9._-]*(#[\w-]+)?$/, 'only same-site relative links: ' + item.href);
  }
});

test('palette section anchors exist on the homepage', () => {
  const home = read('index.html');
  for (const item of sectionItems.filter((i) => i.href.startsWith('./#'))) {
    const id = item.href.slice(3);
    assert.ok(home.includes('id="' + id + '"'), '#' + id + ' not found in index.html');
  }
});

test('ranking requires every token, prefers title prefixes and is accent/case-insensitive', () => {
  const items = prepare([
    {type: 'Calculator', title: 'Hydraulic horsepower', keys: 'pump', rank: 0},
    {type: 'Calculator', title: 'Pump output', keys: 'hydraulic flow', rank: 0},
    {type: 'Chapter', title: 'Rock mechanics', keys: 'geology', rank: 0}
  ]);
  assert.deepEqual(rankItems(items, 'hydra').map((i) => i.title), ['Hydraulic horsepower', 'Pump output']);
  assert.deepEqual(rankItems(items, 'pump hydraulic').length, 2);
  assert.deepEqual(rankItems(items, 'pump geology'), [], 'all tokens must match');
  assert.equal(rankItems(items, 'RÖCK')[0].title, 'Rock mechanics');
  assert.equal(rankItems(items, '   ').length, 3, 'empty query lists items');
  assert.equal(normalize(null), '');
});

test('palette item builders tolerate missing data and never emit unsafe links', () => {
  assert.deepEqual(chapterItems(undefined), []);
  assert.deepEqual(calculatorItems(null), []);
  assert.deepEqual(referenceItems({not: 'an array'}), []);
  const refs = referenceItems([
    {title: 'OK', url: 'https://example.org/a'},
    {title: 'Bad script', url: 'javascript:alert(1)'},
    {title: 'Bad data', url: 'data:text/html,hi'},
    {title: 'No url'},
    null
  ]);
  assert.deepEqual(refs.map((r) => r.title), ['OK']);
  assert.ok(refs[0].external);
});

test('search index covers every academy chapter with working anchors', () => {
  const learn = read('learn.html');
  const idx = buildSearchIndex(learn);
  const ids = [...learn.matchAll(/id="chapter-(\d+)"/g)].map((m) => Number(m[1])).sort((a, b) => a - b);
  assert.deepEqual(idx.chapters.map((c) => c.n), ids);
  assert.ok(idx.chapters.length >= 31);
  for (const c of idx.chapters) {
    assert.ok(c.title.length > 3 && !/[<>]/.test(c.title), 'clean title for chapter ' + c.n);
    assert.equal(c.href, './learn.html#chapter-' + c.n);
  }
  assert.deepEqual(JSON.parse(read('search-index.json')), idx, 'docs/search-index.json is stale: run node tools/sync-site.mjs');
});

test('PWA manifest is valid, its icons exist and are the declared size', () => {
  const m = JSON.parse(read('manifest.webmanifest'));
  assert.equal(m.display, 'standalone');
  assert.ok(m.name && m.short_name && m.start_url && m.scope);
  assert.ok(m.icons.some((i) => i.purpose === 'maskable'));
  for (const i of m.icons) {
    const file = i.src.replace('./', '');
    assert.ok(existsSync(doc(file)), file + ' missing');
    const png = readFileSync(doc(file));
    assert.equal(png.readUInt32BE(16), Number(i.sizes.split('x')[0]), file + ' width');
    assert.equal(png.readUInt32BE(20), Number(i.sizes.split('x')[1]), file + ' height');
  }
});

test('every page links the manifest and loads the palette; service worker precache is real', () => {
  for (const f of readdirSync(doc('')).filter((x) => x.endsWith('.html') && x !== '404.html')) {
    const s = read(f);
    assert.ok(s.includes('rel="manifest"'), f + ' manifest');
    assert.equal((s.match(/palette\.mjs/g) || []).length, 1, f + ' loads palette exactly once');
    assert.equal((s.match(/rel="stylesheet" href="\.\/palette\.css"/g) || []).length, 1, f + ' palette css once');
  }
  const sw = read('sw.js');
  const list = sw.match(/const PRECACHE = \[([\s\S]*?)\];/)[1];
  const files = [...list.matchAll(/'\.\/([^']*)'/g)].map((m) => m[1]).filter(Boolean);
  for (const f of files) assert.ok(existsSync(doc(f)), 'sw.js precaches a file that does not exist: ' + f);
  for (const need of ['calculators.mjs', 'units.mjs', 'landing-fx.mjs', 'palette.mjs', 'futuristic.css']) assert.ok(files.includes(need), need);
});

test('homepage SEO: canonical, social card, structured data and no unsafe inline script', () => {
  const s = read('index.html');
  assert.match(s, /<link rel="canonical" href="https:\/\/rajkumar0103\.github\.io\/opendrill\/">/);
  assert.match(s, /property="og:image"/);
  assert.match(s, /name="twitter:card" content="summary_large_image"/);
  const ld = s.match(/<script type="application\/ld\+json">(.*?)<\/script>/s);
  assert.ok(ld, 'json-ld present');
  const data = JSON.parse(ld[1]);
  assert.ok(data['@graph'].some((n) => n['@type'] === 'SoftwareApplication' && n.isAccessibleForFree === true));
  const ogImage = s.match(/property="og:image" content="[^"]*\/([^/"]+)"/)[1];
  assert.ok(existsSync(doc(ogImage)), ogImage + ' referenced by og:image does not exist');
  assert.ok(readFileSync(doc(ogImage)).length < 400000, 'social image should stay small');
});

test('immersive layer degrades safely: reveal gating, reduced motion, print', () => {
  const css = read('futuristic.css');
  assert.match(css, /\.fx-ready \.fx-reveal\{opacity:0/, 'hidden state only applies once JS marked the page ready');
  assert.doesNotMatch(css.replace(/\.fx-ready \.fx-reveal[^}]*\}/g, ''), /\.fx-reveal\{[^}]*opacity:0/, 'no unconditional hidden state');
  assert.match(css, /@media \(prefers-reduced-motion:no-preference\)\{[\s\S]*\.fx-reveal/, 'reveal motion is opt-in');
  assert.match(css, /@media print/);
  const fx = read('landing-fx.mjs');
  assert.match(fx, /prefers-reduced-motion: reduce/);
  assert.doesNotMatch(fx, /innerHTML/, 'no innerHTML in effects');
  assert.doesNotMatch(read('palette.mjs'), /innerHTML|insertAdjacentHTML/, 'palette must render third-party reference text as text only');
});
