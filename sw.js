// 온라인이면 새 파일을 받고, 오프라인이면 저장해 둔 파일을 씁니다.
const C = 'dex-roll1', IMG = 'dex-pictures';
const FILES = ['./', 'index.html', 'logic.js', 'data.json', 'moves.json', 'img.json', 'lines.json', 'icon.png', 'manifest.webmanifest'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('dex-') && x !== C && x !== IMG).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && e.request.url.startsWith('https://raw.githubusercontent.com/PokeAPI/sprites/')) {
    e.respondWith(caches.open(IMG).then(c => c.match(e.request).then(h => h || fetch(e.request).then(r => { if (r.ok || r.type === 'opaque') c.put(e.request, r.clone()); return r; }))));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(C).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request, {ignoreSearch: true})));
});
