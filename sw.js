/* LTF Startpage service worker */
const CACHE_NAME = 'ltf-startpage-v2.47.7';
const LEGACY_CACHE = 'ltf-v2.45';
const SCOPE = new URL(self.registration.scope);
const SHELL = ['./', './index.html', './CSS/style.css?v=2.47.7', './CSS/weather.css?v=2.47.7',
  './CSS/crypto.css?v=2.47.7', './JS/defaults.js?v=2.47.7', './JS/script.js?v=2.47.7',
  './JS/toggle.js?v=2.47.7', './JS/drawer.js?v=2.47.7', './JS/weather.js?v=2.47.7',
  './Resources/placeholders.js?v=2.47.7'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME)
    .then(cache => cache.addAll(SHELL.map(url => new Request(url, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name === LEGACY_CACHE ||
      (name.startsWith('ltf-startpage-') && name !== CACHE_NAME))
    .map(name => caches.delete(name))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== SCOPE.origin ||
      !url.pathname.startsWith(SCOPE.pathname)) return;

  const result = caches.open(CACHE_NAME).then(async cache => {
    const refresh = () => fetch(request).then(response => {
      const update = response.ok && response.type === 'basic'
        ? cache.put(request, response.clone()).catch(() => {}) : null;
      return { response, update };
    });
    // A force reload bypasses the worker in most browsers; explicit reloads
    // that reach it must not be answered from the old cache.
    if (request.cache === 'reload' || request.cache === 'no-cache') {
      return refresh().catch(async () => ({ response: await cache.match(request) }));
    }
    const cached = await cache.match(request);
    if (cached) {
      return {
        response: cached,
        update: request.mode === 'navigate' ? refresh().then(value => value.update).catch(() => {}) : null
      };
    }
    return refresh();
  });
  event.respondWith(result.then(value => value.response));
  event.waitUntil(result.then(value => value.update).catch(() => {}));
});
