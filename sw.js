const CACHE = 'phoneshop-v1';
const URLS = [
  '/phone-shop-inventory/',
  '/phone-shop-inventory/index.html',
  '/phone-shop-inventory/manifest.json'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(URLS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
  );
});

self.addEventListener('fetch', e => {
  if (e.request.url.startsWith('chrome-extension://')) return;
  e.respondWith(
    caches.match(e.request).then(r => r || fetch(e.request).then(res => {
      const cpy = res.clone();
      if (res.ok && e.request.method === 'GET') {
        caches.open(CACHE).then(c => c.put(e.request, cpy));
      }
      return res;
    }).catch(() => caches.match('/phone-shop-inventory/')))
  );
});
