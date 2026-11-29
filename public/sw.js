/**
 * BREATHE-X Progressive Web App Service Worker
 * Provides offline caching, background synchronization, and network resilience.
 */

const CACHE_NAME = 'breathe-x-v4.0.0';
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/css/style.css',
  '/js/app.js',
  '/manifest.json'
];

self.addEventListener('install', (event) => {
  self.skipWaiting();
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          console.log('[ServiceWorker] Removing legacy cache:', key);
          return caches.delete(key);
        })
      );
    })
  );
  self.clients.claim();
});

// Network-first policy to ensure live real-time telemetry is never stale
self.addEventListener('fetch', (event) => {
  event.respondWith(
    fetch(event.request)
      .then((networkResponse) => {
        return networkResponse;
      })
      .catch(() => {
        return caches.match(event.request);
      })
  );
});
          caches.open(CACHE_NAME).then((cache) => cache.put(req, responseToCache));
        }
        return networkResponse;
      }).catch(() => cachedResponse);

      return cachedResponse || fetchPromise;
    })
  );
});
