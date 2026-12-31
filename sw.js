// Lets the site open without a connection: always the newest version when online, the last one seen when not.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET" || new URL(request.url).origin !== location.origin) return;
  if (request.cache === "no-store") return; // only looks whether there is a new version
  event.respondWith((async () => {
    const cache = await caches.open("crochet");
    // A picture never changes under its name.
    const picture = request.url.includes("/pictures/") && await cache.match(request);
    if (picture) return picture;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch (error) {
      const saved = await cache.match(request, { ignoreSearch: request.mode === "navigate" });
      if (saved) return saved;
      throw error;
    }
  })());
});
