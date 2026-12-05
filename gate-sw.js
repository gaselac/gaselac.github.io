const CACHE = "group-gate-v1";
const ASSETS = ["./", "./index.html", "./logo.png", "./logo-192.png", "./logo-512.png", "./manifest.json", "./ziama-gaz/logo.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())); });
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Only the gate page itself is cached; company apps manage their own data/SW.
  if (url.pathname === "/" || url.pathname.endsWith("/index.html") && url.pathname.split("/").length <= 2) {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request)));
  }
});
