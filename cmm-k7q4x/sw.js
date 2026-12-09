// Service worker toi thieu: chi de trinh duyet cho phep cai thanh app. Khong luu gi, khong chan gi.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function () {});
