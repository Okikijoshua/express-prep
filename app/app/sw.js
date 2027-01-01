// Offline support: app files are cached; status.json always tries the network first.
const CACHE = "express-prep-app-v9";
const SHELL = ["./", "index.html", "app.js", "data/celpip.js", "data/french.js", "manifest.webmanifest",
  "icons/icon-192.png", "icons/icon-512.png", "icons/apple-touch-icon.png"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const target = new URL((e.notification.data && e.notification.data.url) || "./#today", self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) {
      if (c.url.startsWith(self.registration.scope) && "focus" in c) {
        c.navigate(target).catch(() => {});
        return c.focus();
      }
    }
    return self.clients.openWindow(target);
  }));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (url.pathname.endsWith("status.json")) {
    const key = new URL("../status.json", self.registration.scope).href;
    e.respondWith(fetch(e.request).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(key, copy)); }
      return res;
    }).catch(() => caches.match(key)));
    return;
  }
  // stale-while-revalidate for the app shell, normalized without query strings
  const cacheKey = url.origin + url.pathname;
  e.respondWith(caches.match(cacheKey).then(hit => {
    const net = fetch(e.request).then(res => {
      if (res.ok && url.pathname.startsWith(new URL("./", self.registration.scope).pathname)) caches.open(CACHE).then(c => c.put(cacheKey, res.clone()));
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
