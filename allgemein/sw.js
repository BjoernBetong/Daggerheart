// Service Worker für den allgemeinen Charakterbogen – hält ihn offline verfügbar
const PREFIX = 'dh-allgemein-';
const CACHE = PREFIX + '8a5325b9d7';
const ASSETS = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "../fonts/barlow-latin-ext-400-normal.woff2", "../fonts/barlow-latin-400-normal.woff2", "../fonts/barlow-latin-ext-500-normal.woff2", "../fonts/barlow-latin-500-normal.woff2", "../fonts/barlow-latin-ext-600-normal.woff2", "../fonts/barlow-latin-600-normal.woff2", "../fonts/barlow-condensed-latin-ext-500-normal.woff2", "../fonts/barlow-condensed-latin-500-normal.woff2", "../fonts/barlow-condensed-latin-ext-600-normal.woff2", "../fonts/barlow-condensed-latin-600-normal.woff2", "../fonts/barlow-condensed-latin-ext-700-normal.woff2", "../fonts/barlow-condensed-latin-700-normal.woff2", "../fonts/barlow-condensed-latin-ext-800-normal.woff2", "../fonts/barlow-condensed-latin-800-normal.woff2"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith(PREFIX) && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(async cache => {
    const hit = await cache.match(req, { ignoreSearch: true });
    const net = fetch(req).then(res => { if (res && res.ok) cache.put(req, res.clone()); return res; }).catch(() => hit || cache.match('./index.html'));
    return hit || net;
  }));
});
