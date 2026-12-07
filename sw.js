const CACHE = "daftar-v1";
const SHELL = ["/daftar/","/daftar/index.html","/daftar/manifest.json","/daftar/icon.svg","/daftar/apple-touch-icon.png","/daftar/icon-192.png","/daftar/icon-512.png","/daftar/favicon-32.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const u = e.request.url;
  if (/googleapis\.com|gstatic\.com|firebaseapp\.com/.test(u)) return;
  if (e.request.mode === "navigate" || u.includes("/index.html")) {
    e.respondWith(fetch(e.request).then(r => { if (r && r.status === 200) { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); } return r; })
      .catch(() => caches.match(e.request).then(c => c || caches.match("/daftar/index.html"))));
    return;
  }
  e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => { if (r && r.status === 200) { const k = r.clone(); caches.open(CACHE).then(x => x.put(e.request, k)); } return r; })));
});
