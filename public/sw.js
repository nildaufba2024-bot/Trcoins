const CACHE = "tr-coins-static-v10";
const OFFLINE = "/offline.html";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll([OFFLINE, "/assets/brand/tr-mark-192.webp"])).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(Promise.all([
    caches.keys().then((keys) => Promise.all(keys.filter((key) => key.startsWith("tr-coins-") && key !== CACHE).map((key) => caches.delete(key)))),
    self.clients.claim(),
  ]));
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  if (request.mode === "navigate") {
    event.respondWith(fetch(request).catch(async () => (await caches.match(OFFLINE)) || Response.error()));
    return;
  }

  if (url.search || url.pathname.startsWith("/assets/dmes/") || url.pathname.startsWith("/api/")) return;
  const staticResource = url.pathname.startsWith("/_next/static/") ||
    url.pathname.startsWith("/assets/brand/") ||
    url.pathname.startsWith("/assets/gtr/") ||
    url.pathname.startsWith("/assets/tr-visual-v2/") ||
    url.pathname.startsWith("/assets/hero/") ||
    url.pathname === "/assets/video/tr-coins-opening-poster.webp" ||
    url.pathname === "/assets/video/tr-coins-home-cover.webp" ||
    url.pathname.startsWith("/assets/services/") ||
    url.pathname.startsWith("/assets/fonts/") ||
    url.pathname === "/gtr.css";
  if (!staticResource) return;

  event.respondWith(caches.open(CACHE).then(async (cache) => {
    const cached = await cache.match(request);
    const fresh = fetch(request).then((response) => {
      if (response.ok && response.type === "basic") cache.put(request, response.clone());
      return response;
    });
    if (url.pathname.startsWith("/_next/static/") && cached) return cached;
    if (cached) {
      event.waitUntil(fresh.catch(() => undefined));
      return cached;
    }
    return fresh;
  }));
});
