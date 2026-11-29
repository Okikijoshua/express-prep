// The study app used to live at the site root with its own offline cache.
// It now lives in /app/ with its own worker. This worker clears the old root
// cache, removes itself, and reloads open pages so they get the new site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => !k.startsWith("express-prep-app-")).map(k => caches.delete(k)));
    await self.registration.unregister();
    const pages = await self.clients.matchAll({ type: "window" });
    pages.forEach(p => p.navigate(p.url));
  })());
});
