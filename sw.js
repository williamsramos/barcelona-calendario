const CACHE_NAME = "barcelona-calendario-v1";
const ASSETS = [
  "/barcelona-calendario/",
  "/barcelona-calendario/index.html",
  "/barcelona-calendario/manifest.json",
  "/barcelona-calendario/logo_barça.svg",
  "/barcelona-calendario/style.css",
  "/barcelona-calendario/utils.js",
  "/barcelona-calendario/campnou.png",
  "/barcelona-calendario/calendario.html",
  "/barcelona-calendario/elenco.html",
  "/barcelona-calendario/classificacao.html",
  "/barcelona-calendario/champions.html",
  "/barcelona-calendario/escalacao.html",
  "/barcelona-calendario/simulador.html"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (
            response &&
            response.status === 200 &&
            response.type === "basic"
          ) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match("/barcelona-calendario/index.html"));
    })
  );
});