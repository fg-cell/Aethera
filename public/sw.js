// AETHERIA service worker — makes abdulinspace.com playable fully offline after the first visit.
const VERSION = "aetheria-v3";
const SHELL = [
  "./", "./index.html", "./main.js", "./styles.css", "./theme.css", "./manifest.webmanifest",
  "./engine/audio.js", "./engine/input.js", "./engine/look.js", "./engine/loop.js", "./engine/particles.js",
  "./engine/renderer.js", "./engine/settings.js",
  "./game/camera.js", "./game/custom.js", "./game/hud.js", "./game/level.js", "./game/pieces.js",
  "./game/player.js", "./game/scenery.js", "./game/world.js",
  "./vendor/three.module.min.js", "./vendor/addons/geometries/RoundedBoxGeometry.js", "./vendor/addons/utils/BufferGeometryUtils.js",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(VERSION).then((cache) => cache.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // only our own files; everything else goes to the network

  // Pages: network-first so online players get updates, cached shell when offline.
  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put("./index.html", copy)); return res; })
        .catch(() => caches.match("./index.html").then((r) => r || caches.match("./")))
    );
    return;
  }

  // Assets: cache-first for instant offline startup, refresh the cache in the background when online.
  event.respondWith(
    caches.match(req).then((cached) => {
      const fresh = fetch(req)
        .then((res) => {
          if (res && res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
          return res;
        })
        .catch(() => cached);
      return cached || fresh;
    })
  );
});
