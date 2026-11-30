const C = 'bowltest-v2';
const FILES = ['./', './index.html', './data.js', './config.js', './manifest.json', './icon.svg', './apple-touch-icon.png'];
// 새 버전이 올라오면 기다리지 않고 바로 교체
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
// 네트워크 우선(브라우저 HTTP 캐시도 건너뜀), 실패(오프라인) 시에만 캐시
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request, { cache: 'no-store' }).then(r => { const cp = r.clone(); caches.open(C).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
});
