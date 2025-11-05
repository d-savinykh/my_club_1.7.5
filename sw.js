const CACHE_NAME = 'my-club-cache-v1';
const URLS_TO_CACHE = [
  '/',
  '/index.html',
  'https://cdn.tailwindcss.com',
  'https://unpkg.com/framer-motion@10/dist/framer-motion.js',
  'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;700;800&display=swap',
  // Note: Caching opaque, cross-origin resources from CDNs like this can be tricky
  // and might store non-200 responses. This is a basic implementation.
  'https://aistudiocdn.com/react@^19.2.0',
  'https://aistudiocdn.com/react-dom@^19.2.0/client',
  'https://aistudiocdn.com/framer-motion@^12.23.22',
  'https://aistudiocdn.com/@google/genai@^1.22.0'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => {
        console.log('Opened cache');
        const cachePromises = URLS_TO_CACHE.map(urlToCache => {
            return fetch(urlToCache)
                .then(response => {
                    if (response.ok) {
                        return cache.put(urlToCache, response);
                    }
                    console.warn(`Skipping caching for ${urlToCache}, status: ${response.status}`);
                })
                .catch(err => {
                    console.warn(`Failed to fetch and cache ${urlToCache}:`, err);
                });
        });
        return Promise.all(cachePromises);
      })
  );
});

self.addEventListener('activate', event => {
  const cacheWhitelist = [CACHE_NAME];
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.map(cacheName => {
          if (cacheWhitelist.indexOf(cacheName) === -1) {
            return caches.delete(cacheName);
          }
        })
      );
    })
  );
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
    );
});
