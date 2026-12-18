/* OpenDrill service worker.
 * Strategy: network-first with cache fallback, so a visitor who is online always gets the newest
 * files, and a visitor who is offline (or on a poor connection) still gets the last version they
 * loaded. Everything the calculators need is precached; other pages are cached as they are visited.
 * Bump CACHE when the precache list changes shape. Only GET requests to this site and to the pinned
 * three.js CDN path are ever handled; nothing else is intercepted. */
const CACHE = 'opendrill-v1';
const PRECACHE = [
  './', './index.html', './workspace.css', './landing.css', './futuristic.css', './palette.css',
  './brand.svg', './fonts/space-grotesk-latin-wght-normal.woff2', './field-atlas-coast.webp',
  './calculators.mjs', './units.mjs', './report.mjs',
  './field-atlas.mjs', './field-motion.mjs', './field-experience.mjs', './field-model-data.mjs',
  './field-telemetry.mjs', './skill-roadmap.mjs', './landing-fx.mjs', './palette.mjs',
  './palette-data.mjs', './pwa.mjs', './search-index.json', './reference-library.json'
];
const THREE_PREFIX = 'https://cdn.jsdelivr.net/npm/three@0.160.1/';

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    // Best effort: one missing file must not block installation.
    await Promise.all(PRECACHE.map((url) => cache.add(new Request(url, {cache: 'reload'})).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) if (key.startsWith('opendrill-') && key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET' || req.headers.has('range')) return;
  const url = new URL(req.url);
  const ours = url.origin === self.location.origin;
  const three = req.url.startsWith(THREE_PREFIX);
  if (!ours && !three) return;
  event.respondWith(networkFirst(req));
});

async function networkFirst(req) {
  const cache = await caches.open(CACHE);
  try {
    const res = await fetch(req);
    if (res && res.ok && (res.type === 'basic' || res.type === 'cors')) cache.put(req, res.clone());
    return res;
  } catch (error) {
    const hit = await cache.match(req, {ignoreSearch: req.mode === 'navigate'});
    if (hit) return hit;
    if (req.mode === 'navigate') {
      const home = await cache.match('./index.html');
      if (home) return home;
    }
    throw error;
  }
}
