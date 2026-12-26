const version = "jp-fukuoka-pages-v8";
const files = ["./","index.html","style.css","app.js","icons.js","trip.js","itoshima.webp","icon-192.png","icon-512.png","manifest.webmanifest"];
self.addEventListener("install", event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k.startsWith("jp-fukuoka-pages-") && k !== version).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", event => {
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || event.request.method !== "GET") return;
  const resource = event.request.mode === "navigate" ? "./" : event.request;
  event.respondWith(caches.open(version).then(async cache => (await cache.match(resource)) || fetch(event.request)));
});
