// Service worker thu-tien-v3: lưu sẵn giao diện để mở app tức thì (số liệu vẫn lấy từ máy chủ).
// Tạo tự động bởi tools/build-v3.js — đừng sửa tay.
const VERSION = 'thu-tien-v3-3.4.1';
const FILES = ["./","./index.html","./manifest.webmanifest","./icons/apple-touch-icon.png","./icons/favicon.png","./icons/icon-192.png","./icons/icon-256.png","./icons/icon-512.png","./icons/icon-maskable-512.png"];
// cache: 'reload' → luôn lấy bản mới nhất từ máy chủ (GitHub Pages cho trình duyệt giữ file 10 phút, không lấy kiểu này sẽ lưu nhầm bản cũ)
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf('thu-tien-v3-') === 0 && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return; // gọi máy chủ, ảnh QR… đi thẳng ra mạng
  if (req.mode === 'navigate') { e.respondWith(caches.match('./index.html').then((r) => r || fetch(req))); return; }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((r) => r || fetch(req)));
});
