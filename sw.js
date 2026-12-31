// Red primero para recibir cambios; si no hay internet, usa la copia guardada. Sube VERSION al agregar archivos.
const VERSION = 'catch-8';
const ARCHIVOS = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'js/tipos.js', 'js/app.js', 'regiones/galar.js', 'mapas/galar.webp',
  'fuentes/rubik-latin-400-normal.woff2', 'fuentes/rubik-latin-600-normal.woff2', 'fuentes/rubik-latin-800-normal.woff2',
  'fuentes/sofia-sans-extra-condensed-latin-600-normal.woff2', 'iconos/icon-192.png', 'iconos/icon-512.png', 'iconos/apple-touch-icon.png'];
// Las imágenes de la API se guardan la primera vez que se ven y después salen de aquí, también sin internet
const IMAGENES = 'imagenes-2', HOST = 'cdn.jsdelivr.net';
self.addEventListener('install', e => e.waitUntil(caches.open(VERSION).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys()
  .then(ks => Promise.all(ks.filter(k => /^(catch|imagenes)-/.test(k) && k !== VERSION && k !== IMAGENES).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).host === HOST) {
    e.respondWith((async () => {
      const c = await caches.open(IMAGENES), ya = await c.match(e.request.url);
      if (ya) return ya;
      const r = await fetch(e.request.url, { mode: 'cors', credentials: 'omit' });
      if (r.ok) c.put(e.request.url, r.clone());
      return r;
    })().catch(() => Response.error()));
    return;
  }
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    try {
      const r = await fetch(e.request, { signal: AbortSignal.timeout(4000) });
      if (r.ok) c.put(e.request, r.clone());
      return r;
    } catch {
      return (await c.match(e.request, { ignoreSearch: true })) || (e.request.mode === 'navigate' ? c.match('index.html') : Response.error());
    }
  })());
});
