// Mutaba'ah Yaumiyah Service Worker for reliable offline support
const CACHE_NAME = 'mutabaah-cache-v31';
const ASSETS_TO_CACHE = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './icon.svg',
  './og-image.png',
  './manifest.json',
  './icons/icon-192.svg',
  './icons/icon-512.svg',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './qris.jpeg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS_TO_CACHE))
  );
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      );
    })
  );
  self.clients.claim();
});

async function putInCache(request, response) {
  try {
    const cache = await caches.open(CACHE_NAME);
    await cache.put(request, response);
  } catch (e) {
    // Cache failures (quota, private mode) must never break the network path.
  }
}

// Navigation requests are network-first so a new deployment is picked up
// immediately when online; the cached shell keeps the app usable offline.
async function handleNavigation(request) {
  try {
    const response = await fetch(request);
    if (response && response.status === 200 && response.type === 'basic') {
      await putInCache('./index.html', response.clone());
    }
    return response;
  } catch (e) {
    const cached = await caches.match('./index.html', { ignoreSearch: true });
    return cached || new Response('Aplikasi sedang offline dan belum tersimpan di perangkat ini.', {
      status: 503,
      statusText: 'Service Unavailable',
      headers: { 'Content-Type': 'text/plain; charset=utf-8' }
    });
  }
}

// Static assets use stale-while-revalidate: fast offline response while a
// fresh copy is fetched in the background for the next visit.
async function handleAsset(request) {
  const cached = await caches.match(request, { ignoreSearch: true });

  const networkPromise = fetch(request).then(async (response) => {
    if (response && response.status === 200 && response.type === 'basic') {
      await putInCache(request, response.clone());
    }
    return response;
  }).catch(() => null);

  if (cached) {
    networkPromise.catch(() => {});
    return cached;
  }

  const networkResponse = await networkPromise;
  if (networkResponse) return networkResponse;

  return new Response('Sumber daya tidak tersedia saat offline.', {
    status: 503,
    statusText: 'Service Unavailable',
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}

self.addEventListener('fetch', (event) => {
  // Only intercept same-origin GET requests; external APIs (e.g. Google Drive) pass directly.
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.location.origin)) {
    return;
  }

  if (event.request.mode === 'navigate') {
    event.respondWith(handleNavigation(event.request));
    return;
  }

  event.respondWith(handleAsset(event.request));
});
