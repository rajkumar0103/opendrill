// Registers the offline service worker. Failure is silent: the site works identically without it.
if ('serviceWorker' in navigator) {
  const secure = location.protocol === 'https:' || ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);
  if (secure) addEventListener('load', () => { navigator.serviceWorker.register('./sw.js').catch(() => {}); }, {once: true});
}
