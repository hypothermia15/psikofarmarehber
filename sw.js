'use strict';
const CACHE = 'psikofarmarehber-v60';
const CORE = [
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
  './css/stil.css?v=38',
  './css/tasarim-bauhaus.css?v=37',
  './css/tasarim-isvicre.css?v=38',
  './css/tasarim-farmakope.css?v=38',
  './css/ek-klinik.css?v=55',
  './js/onyukleme.js?v=49',
  './js/veri-temel.js?v=37',
  './js/veri-antidepresan.js?v=37',
  './js/veri-dehb.js?v=37',
  './js/veri-antipsikotik.js?v=38',
  './js/veri-diger.js?v=37',
  './js/veri-yardimci.js?v=37',
  './js/veri-metabolizma.js?v=38',
  './js/veri-ek.js?v=37',
  './js/veri-depo.js?v=37',
  './js/veri-turkiye.js?v=38',
  './js/grafik.js?v=37',
  './js/degisim.js?v=37',
  './js/ilac-okumalari.js?v=1',
  './js/veri-calismalar.js?v=57',
  './js/ek-klinik.js?v=49',
  './js/ek-klinik-araclar.js?v=53',
  './js/app.js?v=54'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(c => Promise.allSettled(CORE.map(u => c.add(u))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('psikofarmarehber-') && k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.includes('/api/')) return;
  event.respondWith(
    fetch(event.request)
      .then(resp => {
        if (resp && resp.ok && resp.type === 'basic') {
          const copy = resp.clone();
          caches.open(CACHE).then(c => c.put(event.request, copy)).catch(() => {});
        }
        return resp;
      })
      .catch(() =>
        caches.match(event.request, { ignoreSearch: false })
          .then(hit => hit || caches.match(event.request, { ignoreSearch: true }))
          .then(cached => {
            if (cached) return cached;
            if (event.request.mode === 'navigate') {
              return caches.match('./index.html').then(idx => idx || Response.error());
            }
            return Response.error();
          })
      )
  );
});
