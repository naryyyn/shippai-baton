/* オフライン用：アプリのファイルを端末に置き、いつもそこから開く */
const PRE = 'shippai-baton-', NAME = PRE + 'bce3ea1a8f';
const FILES = ["./", "manifest.webmanifest", "apple-touch-icon.png", "icon-192.png", "icon-512.png"];
addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => c.addAll(FILES.map(f => new Request(f, {cache: 'reload'}))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(PRE) && n !== NAME).map(n => caches.delete(n)))).then(() => clients.claim())));
addEventListener('message', e => { if (e.data === 'go') skipWaiting(); });
addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  const key = e.request.mode === 'navigate' ? './' : e.request;
  e.respondWith(caches.open(NAME).then(c => c.match(key, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
