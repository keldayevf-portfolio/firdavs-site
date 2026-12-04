/* Firdavs.dev — PWA service worker.
   Sahifalar: internet bo‘lsa yangi nusxa, bo‘lmasa oxirgi saqlangan nusxa.
   Statik fayllar (CSS/JS/ikonka): avval keshandan.
   /admin va /api hech qachon keshlanmaydi. */
const VERSION = "v1";
const CACHE = `firdavs-${VERSION}`;
const PRECACHE = [
  "/",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
      .catch(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
      )
      .then(() => self.clients.claim())
  );
});

const isCacheable = (request) => {
  if (request.method !== "GET") return false;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return false;
  if (url.pathname.startsWith("/admin") || url.pathname.startsWith("/api/")) return false;
  return true;
};

const putInCache = (request, response) => {
  if (!response || !response.ok) return;
  const copy = response.clone();
  caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
};

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (!isCacheable(request)) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          putInCache(request, response);
          return response;
        })
        .catch(() =>
          caches
            .match(request)
            .then((hit) => hit || caches.match("/"))
            .then((hit) => hit || new Response("Offline", { status: 503 }))
        )
    );
    return;
  }

  const path = new URL(request.url).pathname;
  if (path.startsWith("/_next/static/") || path.startsWith("/icons/")) {
    event.respondWith(
      caches.match(request).then(
        (hit) =>
          hit ||
          fetch(request).then((response) => {
            putInCache(request, response);
            return response;
          })
      )
    );
  }
});
