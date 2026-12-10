/* LTF Startpage service worker */
const CACHE_NAME = 'ltf-startpage-v2.47.3';
const LEGACY_CACHE = 'ltf-v2.45';
const SCOPE = new URL(self.registration.scope);
const SHELL = ['./', './index.html', './CSS/style.css', './CSS/weather.css',
  './CSS/crypto.css', './JS/defaults.js', './JS/script.js', './JS/toggle.js',
  './JS/drawer.js', './JS/weather.js', './Resources/placeholders.js'];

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
    const refresh = () => fetch(request).then(async response => {
      if (response.ok && response.type === 'basic') {
        await cache.put(request, response.clone());
      }
      return response;
    });
    // A force reload bypasses the worker in most browsers; explicit reloads
    // that reach it must not be answered from the old cache.
    if (request.cache === 'reload' || request.cache === 'no-cache') {
      return { response: await refresh().catch(() => cache.match(request)) };
    }
    const cached = await cache.match(request);
    if (cached) {
      return {
        response: cached,
        update: request.mode === 'navigate' ? refresh().catch(() => {}) : null
      };
    }
    return { response: await refresh() };
  });
  event.respondWith(result.then(value => value.response));
  event.waitUntil(result.then(value => value.update).catch(() => {}));
});
