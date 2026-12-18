const CACHE = "novena-v9";
const ARCHIVOS = ["./", "index.html", "estilos.css", "app.js", "datos/textos.js", "datos/turnos.js", "manifest.json", "icono.svg", "icono-192.png", "icono-512.png", "apple-touch-icon.png", "compartir/novenas-1200x630.png", "assets/fonts/newsreader/newsreader-latin.woff2", "assets/fonts/newsreader/newsreader-latin-ext.woff2", "assets/fonts/manrope/manrope-latin.woff2", "assets/fonts/manrope/manrope-latin-ext.woff2"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS))); });
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const key of await caches.keys()) if (key !== CACHE) await caches.delete(key);
    await self.clients.claim();
  })());
});
// Primero intenta la versión nueva; si no hay señal (o tarda), usa la guardada
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (e.request.mode === "navigate") {
      try {
        const r = await fetch(e.request);
        if (r.ok) await c.put("./", r.clone());
        return r;
      } catch {
        return (await c.match("./")) || (await c.match("index.html")) || Response.error();
      }
    }
    try {
      const r = await fetch(e.request, { signal: AbortSignal.timeout(2500) });
      if (r.ok) await c.put(e.request, r.clone());
      return r;
    } catch { return (await c.match(e.request, { ignoreSearch: true })) || Response.error(); }
  })());
});
