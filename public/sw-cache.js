const CACHE_NAME = "berbagi-cerita-v3";
const APP_SHELL = [
  "/",
  "/index.html",
  "/style.css",
  "/manifest.json",
  "/icon-152.png",
  "/icon-192.png",
  "/icon-512.png",
  "/src/main.js"
];

// ✅ Install → cache app shell
self.addEventListener("install", (event) => {
  console.log("📥 SW: Installing...");
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.all(
        APP_SHELL.map((path) =>
          cache.add(new Request(path, { cache: "reload" }))
        )
      );
    })
  );
  self.skipWaiting();
});

// ✅ Activate → hapus cache lama
self.addEventListener("activate", (event) => {
  console.log("🔄 SW: Activating...");
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

// ✅ Fetch handler
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // ❌ Abaikan tile map OpenStreetMap (nggak bisa offline)
  if (url.hostname.includes("tile.openstreetmap.org")) {
    return;
  }

  // 🔹 API stories (list & detail) → network first + cache
  if (url.pathname.startsWith("/v1/stories")) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
          return res;
        })
        .catch(() => {
          return caches.match(event.request).then((cached) => {
            if (cached) {
              console.log("📦 Cache HIT (API):", url.pathname);
              return cached;
            }
            return new Response(
              JSON.stringify({ error: true, message: "Offline mode" }),
              { headers: { "Content-Type": "application/json" } }
            );
          });
        })
    );
    return;
  }

  // 🔹 Assets (css, js, images) → cache first
  if (
    url.pathname.startsWith("/assets/") ||
    url.pathname.endsWith(".css") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".png") ||
    url.pathname.endsWith(".jpg") ||
    url.pathname.endsWith(".jpeg") ||
    url.pathname.endsWith(".svg")
  ) {
    event.respondWith(
      caches.match(event.request, { ignoreSearch: true }).then((cached) => {
        if (cached) {
          console.log("📦 Cache HIT (assets):", url.pathname);
          return cached;
        }
        return fetch(event.request).then((res) => {
          const resClone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
          return res;
        });
      })
    );
    return;
  }

  // 🔹 Navigasi SPA → fallback ke index.html
  if (event.request.mode === "navigate") {
    event.respondWith(fetch(event.request).catch(() => caches.match("/index.html")));
    return;
  }

  // 🔹 Default → network first + fallback
  event.respondWith(
    fetch(event.request)
      .then((res) => {
        const resClone = res.clone();
        caches.open(CACHE_NAME).then((cache) => cache.put(event.request, resClone));
        return res;
      })
      .catch(() => {
        if (event.request.destination === "image") {
          return caches.match("/icon-152.png");
        }
        return new Response("Offline", { status: 503, statusText: "Offline" });
      })
  );
});
