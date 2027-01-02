// オフラインでも開けるようにする。更新したら V の数字を上げる
const V = 'obenkyo-v4';
const FILES = ['./', 'index.html', 'kana_strokes.js', 'ginga.js', 'pet.js', 'koe_usagi_1.bin', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k)))));
  self.clients.claim();
});
// ネット優先、つながらなければ保存分
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  // 声のファイルは大きいので、保存分があればそれを使う（中身を変えたらファイル名の番号を上げる）
  if (/koe_\w+\.bin/.test(e.request.url)) { e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request))); return; }
  e.respondWith(fetch(e.request).then(res => {
    if (res.ok) { const cl = res.clone(); caches.open(V).then(c => c.put(e.request, cl)); }
    return res;
  }).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
