/* SaleEarn install shell: network-first navigation; no marketplace/API caching. */
const CACHE_NAME = 'saleearn-shell-v22';
const SHELL_ASSETS = ['/', '/manifest.webmanifest', '/updates.json', '/icon-192.png', '/icon-512.png', '/saleearn-logo.png', '/assets/js/saleearn-enhancements.js?v=20261214-mobile-chat2', '/assets/js/saleearn-routes.js?v=20261213-names1'];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(SHELL_ASSETS.map(asset => cache.add(asset)));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('saleearn-shell-') && key !== CACHE_NAME).map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;
  const url = new URL(request.url);
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put('/', response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        return (await caches.match('/')) || Response.error();
      }
    })());
    return;
  }
  if (['/manifest.webmanifest', '/updates.json', '/icon-192.png', '/icon-512.png', '/saleearn-logo.png', '/assets/js/saleearn-enhancements.js', '/assets/js/saleearn-routes.js'].includes(url.pathname)) {
    event.respondWith((async () => {
      try {
        const response = await fetch(request);
        if (response && response.ok) {
          const cache = await caches.open(CACHE_NAME);
          cache.put(request, response.clone()).catch(() => {});
        }
        return response;
      } catch (_) {
        return (await caches.match(request)) || Response.error();
      }
    })());
  }
});
