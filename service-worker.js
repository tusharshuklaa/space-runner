const cacheName = "space-runner-app-v2";
const appShell = [
  "./",
  "./manifest.webmanifest",
  "./register-service-worker.js",
  "./dist/styles/essential.css",
  "./dist/styles/style.css",
  "./dist/styles/motion.css",
  "./dist/assets/audio/bgMusic.mp3",
  "./dist/assets/audio/bgMusic.ogg",
  "./dist/assets/audio/fire.wav",
  "./dist/assets/audio/hit.mp3",
  "./dist/assets/fonts/PressStart2P-Regular.ttf",
  "./dist/assets/images/app-icon-192.png",
  "./dist/assets/images/app-icon-512.png",
  "./dist/assets/images/beam-tile.png",
  "./dist/assets/images/black-hole-vortex.png",
  "./dist/assets/images/close.png",
  "./dist/assets/images/debris-disintegrate.png",
  "./dist/assets/images/debris-drifter.png",
  "./dist/assets/images/debris-heavy.png",
  "./dist/assets/images/debris.png",
  "./dist/assets/images/event-horizon-rim.png",
  "./dist/assets/images/favicon.png",
  "./dist/assets/images/gap-cap.png",
  "./dist/assets/images/mute.png",
  "./dist/assets/images/settings.png",
  "./dist/assets/images/ship.png",
  "./dist/assets/images/sky-events.png",
  "./dist/assets/images/sound-on.png",
  "./dist/assets/images/thruster-puff.png",
];
const appPaths = new Set(appShell.map((path) => new URL(path, self.registration.scope).pathname));
const distPath = new URL("./dist/", self.registration.scope).pathname;

const cacheScriptGraph = async (cache) => {
  const pending = [new URL("./dist/game.js", self.registration.scope)];
  const seen = new Set();
  while (pending.length) {
    const url = pending.pop();
    if (seen.has(url.href)) continue;
    seen.add(url.href);

    const response = await fetch(url.href);
    if (!response.ok) throw new Error(`Cannot cache ${url.pathname}`);
    await cache.put(url.href, response.clone());
    const source = await response.text();
    for (const [, specifier] of source.matchAll(/(?:from|import)\s*\(?["']([^"']+\.js)["']/g)) {
      const dependency = new URL(specifier, url);
      if (dependency.origin === self.location.origin && dependency.pathname.startsWith(distPath)) {
        pending.push(dependency);
      }
    }
  }
};

self.addEventListener("install", (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(cacheName);
      await cache.addAll(appShell);
      await cacheScriptGraph(cache);
    })(),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith("space-runner-app-") && key !== cacheName)
            .map((key) => caches.delete(key)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  if (request.mode !== "navigate" && !appPaths.has(url.pathname) && !url.pathname.startsWith(distPath)) {
    return;
  }

  event.respondWith(
    (async () => {
      const cache = await caches.open(cacheName);
      try {
        const response = await fetch(request);
        if (response.ok) {
          await cache.put(request, response.clone());
          return response;
        }
      } catch {}
      const cached = await cache.match(request);
      if (cached) return cached;
      if (request.mode === "navigate") return (await cache.match("./")) ?? Response.error();
      return Response.error();
    })(),
  );
});
