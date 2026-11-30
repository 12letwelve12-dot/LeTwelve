const CACHE='letwelve-v5';
const ASSETS=[
  './css/styles.css',
  './js/app.js',
  './manifest.webmanifest',
  './assets/assetsletwelve-carwash-banner.jpg',
  './assets/logo-blanco.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('letwelve-') && key !== CACHE)
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

  // Always check the network for HTML so visitors receive the latest page.
  if (request.mode === 'navigate' || request.destination === 'document' ||
      /\\.html?(?:$|\\?)/i.test(new URL(request.url).pathname)) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request, { cache: 'no-store' });
        if (fresh.ok) {
          const cache = await caches.open(CACHE);
          cache.put(request, fresh.clone());
        }
        return fresh;
      } catch (error) {
        const cached = await caches.match(request);
        return cached || Response.error();
      }
    })());
    return;
  }

  // For static assets, prefer a fresh response and use cache only offline.
  event.respondWith((async () => {
    try {
      const fresh = await fetch(request, { cache: 'no-cache' });
      if (fresh.ok) {
        const cache = await caches.open(CACHE);
        cache.put(request, fresh.clone());
      }
      return fresh;
    } catch (error) {
      return await caches.match(request) || Response.error();
    }
  })());
});
