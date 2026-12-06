// Service Worker — Fundación Chibuzú
// Estrategia: cache-first para assets estáticos, network-first para HTML
const CACHE = 'chibuzu-v1';
const SHELL = [
  './index.html',
  './index.html',
  './blog.html',
  './transparencia.html',
  './privacy.html',
  './gracias.html',
  './manifest.json',
  './photos/logo-chibuzu.png',
  './photos/hero-naciente.webp',
  './photos/icon-192.png',
  './photos/icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(SHELL)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // solo cacheo mismo origen
  if (url.origin !== self.location.origin) return;

  // HTML y manifest → network-first (siempre fresco)
  if (req.destination === 'document' || url.pathname.endsWith('.json')) {
    e.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('/')))
    );
    return;
  }
  // resto (imágenes, css, js) → cache-first
  e.respondWith(
    caches.match(req).then(cached => {
      return cached || fetch(req).then(res => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(req, copy)).catch(() => {});
        }
        return res;
      }).catch(() => cached);
    })
  );
});
