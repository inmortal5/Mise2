// coi-sw.js — Service worker que activa el "modo multinúcleo" (COOP/COEP)
// en sitios como GitHub Pages, donde no puedes configurar los headers.
// Ponlo en la MISMA carpeta que el HTML.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.cache === 'only-if-cached' && r.mode !== 'same-origin') return;
  // Solo tocamos los archivos de nuestro propio sitio
  if (new URL(r.url).origin !== self.location.origin) return;

  e.respondWith(
    fetch(r).then(res => {
      if (res.status === 0) return res;
      const h = new Headers(res.headers);
      h.set('Cross-Origin-Embedder-Policy', 'credentialless');
      h.set('Cross-Origin-Opener-Policy', 'same-origin');
      h.set('Cross-Origin-Resource-Policy', 'cross-origin');
      return new Response(res.body, { status: res.status, statusText: res.statusText, headers: h });
    })
  );
});
