// Service Worker - 提供離線支援
const CACHE_NAME = 'japan-trip-2026-v1';

// 要快取的核心檔案
const CORE_FILES = [
  './',
  './index.html',
  './app.js',
  './data.js',
  './manifest.json',
  './icon.svg',
];

// 安裝時：快取核心檔案
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(CORE_FILES);
    })
  );
  self.skipWaiting();
});

// 啟用時：清掉舊版快取
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((names) => {
      return Promise.all(
        names
          .filter((name) => name !== CACHE_NAME)
          .map((name) => caches.delete(name))
      );
    })
  );
  self.clients.claim();
});

// 攔截請求：先用快取，網路備案
self.addEventListener('fetch', (event) => {
  // 只處理 GET
  if (event.request.method !== 'GET') return;

  // Google Maps iframe / Google Fonts：直接走網路（不要快取，怕版本問題）
  const url = new URL(event.request.url);
  if (url.hostname.includes('google.com') || url.hostname.includes('gstatic.com') || url.hostname.includes('googleapis.com')) {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(event.request))
    );
    return;
  }

  // 其他資源：cache-first，網路 fallback
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        // 成功取得就加入快取
        if (response && response.status === 200 && response.type === 'basic') {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      });
    })
  );
});
