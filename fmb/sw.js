// FMB: uu tien mang, mat mang thi dung ban da luu (doc offline duoc tin lan truoc).
const C = 'fmb-v2';
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(C).then(c => c.addAll(['./', './index.html', './icon-192.png']))); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== C).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const isData = r.url.includes('raw.githubusercontent.com');
  const key = isData ? r.url.split('?')[0] : r;
  e.respondWith(fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(C).then(c => c.put(key, copy)); }
    return res;
  }).catch(() => caches.match(key).then(m => m || Response.error())));
});
