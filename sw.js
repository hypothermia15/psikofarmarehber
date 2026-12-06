'use strict';
const CACHE = 'psikofarmarehber-v39';
const ASSETS = [
  './',
  './index.html',
  './favicon.svg',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './assets/img/psikofarma-plate.jpg',
  './assets/img/degisim-levha.jpg',
  './assets/img/cyp-levha.jpg',
  './assets/img/depo-levha.jpg',
  './assets/img/onay-levha.jpg',
  './assets/img/izlem-levha.jpg',
  './css/stil.css',
  './css/tasarim-bauhaus.css',
  './css/tasarim-isvicre.css',
  './css/tasarim-farmakope.css',
  './css/ek-klinik.css',
  './js/onyukleme.js',
  './js/veri-temel.js',
  './js/veri-antidepresan.js',
  './js/veri-dehb.js',
  './js/veri-antipsikotik.js',
  './js/veri-diger.js',
  './js/veri-yardimci.js',
  './js/veri-metabolizma.js',
  './js/veri-ek.js',
  './js/veri-depo.js',
  './js/veri-turkiye.js',
  './js/grafik.js',
  './js/degisim.js',
  './js/ek-klinik.js',
  './js/app.js'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Ağ öncelikli: çevrimiçiyken her zaman güncel içerik (klinik düzeltmeler hemen görünür);
// önbellek yalnızca bağlantı yokken kullanılır.
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(event.request)
      .then(resp => {
        if (resp && resp.ok) {
          const clone = resp.clone();
          caches.open(CACHE).then(c => c.put(event.request, clone));
        }
        return resp;
      })
      .catch(() => caches.match(event.request, { ignoreSearch: true })
        .then(cached => cached || (event.request.mode === 'navigate' ? caches.match('./index.html') : undefined)))
  );
});
