const CACHE = 'flappy-v1';
const FILES = [
  '/Pho-lap-bi-bot/',
  '/Pho-lap-bi-bot/index.html',
  '/Pho-lap-bi-bot/manifest.json',
  '/Pho-lap-bi-bot/icon-192.png',
  '/Pho-lap-bi-bot/icon-512.png'
];

// Cài đặt: cache tất cả file
self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

// Kích hoạt: xoá cache cũ
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys =>
      Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// Fetch: trả cache trước, fallback mạng
self.addEventListener('fetch', e => {
  e.respondWith(
    caches.match(e.request).then(cached => cached || fetch(e.request))
  );
});
