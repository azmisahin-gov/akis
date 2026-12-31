/**
 * AKİS service worker — çevrimdışı uygulama kabuğu.
 *
 * Strateji:
 *   • Gezinme ve `version.json` → AĞ ÖNCE. Çevrimdışıysa önbellekten.
 *   • Diğer aynı kaynak GET → ÖNBELLEK ÖNCE; yoksa ağdan al ve önbelleğe yaz.
 *
 * NEDEN: HTML ağdan geldiği için yeni sürüm (`?v=`) hemen görülür; eski HTML
 * önbellekte kalmaz. Statik varlıklar sürümlü URL taşıdığı için önbellek
 * güvenlidir. `version.json` ağ öncelikli olduğundan sürüm denetimi tazedir.
 *
 * SÜRÜM: `CACHE` ve `ASSETS` içindeki `?v=` her sürümde APP_VERSION ile
 * birlikte artırılır. `tools/surum-testi.mjs` bunu denetler.
 */
const VERSION = '2.981';
const CACHE = `akis-${VERSION}`;
const ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './version.json',
  './favicon.ico',
  './templates/BOS.udf',
  './assets/icon-192.png',
  './assets/icon-512.png',
  `./assets/tokens.css?v=${VERSION}`,
  `./assets/app.css?v=${VERSION}`,
  `./assets/shell.css?v=${VERSION}`,
  `./assets/reading-layer.css?v=${VERSION}`,
  `./assets/review-layer.css?v=${VERSION}`,
  `./assets/app.js?v=${VERSION}`,
  `./assets/spec-worker.js?v=${VERSION}`,
  `./assets/icons.js?v=${VERSION}`,
  `./assets/schema.js?v=${VERSION}`,
  `./assets/temel-rapor.js?v=${VERSION}`,
  `./assets/report-model.js?v=${VERSION}`,
  `./assets/help-content.js?v=${VERSION}`,
  `./assets/views.js?v=${VERSION}`,
  `./assets/commands.js?v=${VERSION}`,
  `./assets/privacy.js?v=${VERSION}`,
  `./assets/storage/index.js?v=${VERSION}`,
  `./assets/platform/index.js?v=${VERSION}`
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(ASSETS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      // Yalnız ESKİ AKİS kabuk önbelleklerini sil. Konuşma modeli ayrı
      // `transformers-cache` içinde tutulur; burada silinirse her sürüm
      // güncellemesinde model yeniden indirilir (v2.825).
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('akis-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

async function networkFirst(request, fallback) {
  try {
    const response = await fetch(request);
    if (response && response.ok) {
      const cache = await caches.open(CACHE);
      cache.put(request, response.clone());
    }
    return response;
  } catch (e) {
    const hit = await caches.match(request);
    if (hit) return hit;
    if (fallback) {
      const fallbackHit = await caches.match(fallback);
      if (fallbackHit) return fallbackHit;
    }
    return Response.error();
  }
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  const isNavigation =
    request.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isNavigation) {
    event.respondWith(networkFirst(request, './index.html'));
    return;
  }
  if (url.pathname.endsWith('/version.json')) {
    event.respondWith(networkFirst(request));
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request)
        .then((response) => {
          if (response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => Response.error());
    })
  );
});
