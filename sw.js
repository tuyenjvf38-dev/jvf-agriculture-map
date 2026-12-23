const CACHE_NAME = 'jvf-agri-map-v2';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png'];
const EXTERNAL_ASSETS = [
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css',
  'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js',
  'https://raw.githubusercontent.com/truongdinh018/GeoVN/main/data/provinces.geojson'
];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await cache.addAll(APP_SHELL);
    // Pre-cache the map library and province boundaries while the phone is online.
    for (const url of EXTERNAL_ASSETS) {
      try {
        const response = await fetch(url, { mode: 'cors', cache: 'reload' });
        if (response && (response.ok || response.type === 'opaque')) {
          await cache.put(url, response.clone());
        }
      } catch (_) {
        // A later online app launch can populate the runtime cache.
      }
    }
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // Cache-first for app files and the external Leaflet/GeoJSON resources.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    const cached = await cache.match(req, { ignoreSearch: false }) || await cache.match(req.url);
    if (cached) return cached;
    try {
      const response = await fetch(req);
      if (response && (response.ok || response.type === 'opaque')) {
        try { await cache.put(req, response.clone()); } catch (_) {}
      }
      return response;
    } catch (err) {
      if (url.origin === self.location.origin) {
        return new Response('Tài nguyên chưa được lưu offline. Hãy kết nối Internet và mở ứng dụng lại một lần.', {
          status: 503, headers: {'Content-Type':'text/plain; charset=utf-8'}
        });
      }
      throw err;
    }
  })());
});
