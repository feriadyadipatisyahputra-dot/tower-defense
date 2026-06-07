const CACHE_NAME = 'mega-td-v1';
const ASSETS = [
  'index.html',
  'manifest.json',
  'https://img.icons8.com/neon/192/castle.png',
  'https://img.icons8.com/neon/512/castle.png'
];

// Install Service Worker and Cache Assets
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Caching Game Assets...');
      return cache.addAll(ASSETS);
    })
  );
});

// Activate and Clean Old Caches
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
});

// Serve Cached Content while Offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});