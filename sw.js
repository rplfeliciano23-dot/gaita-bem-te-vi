// Gaita Game | Bem-te-vi interativo v16
// Cache isolado para não apagar nem devolver arquivos de outros aplicativos no mesmo domínio.
const CACHE_PREFIX = 'gaita-bem-te-vi-';
const CACHE = CACHE_PREFIX + 'v25';
const FILES = [
  './', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './bem-te-vi-voando.gif',
  './assets/nav-flight/source-00.b64', './assets/nav-flight/source-01.b64', './assets/nav-flight/source-02.b64',
  './assets/nav-flight/source-03.b64', './assets/nav-flight/source-03b.b64', './assets/nav-flight/source-04.b64', './assets/nav-flight/source-05.b64',
  './fundo-natureza.webp', './mascote-bem-te-vi.png', './mascote-bem-te-vi-tocando.png',
  './textura-tronco.svg', './gaita-architecture.js', './gaita-audio.js', './cloud-config.example.js'
];
const APP_ASSETS = new Set(FILES.map(file => new URL(file, self.location.href).href));

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys
        .filter(key => key.startsWith(CACHE_PREFIX) && key !== CACHE)
        .map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  const isNavigation = request.mode === 'navigate';
  if (!isNavigation && !APP_ASSETS.has(url.href)) return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 4500);
    try {
      const response = await fetch(request, { cache: 'no-cache', signal: controller.signal });
      if (response && response.ok) {
        try { await cache.put(request, response.clone()); }
        catch (cacheError) { /* Uma falha de quota não deve descartar a resposta da rede. */ }
      }
      return response;
    } catch (error) {
      const cached = await cache.match(request);
      if (cached) return cached;
      if (isNavigation) {
        const appShell = await cache.match(new URL('./index.html', self.location.href).href);
        if (appShell) return appShell;
      }
      return new Response('Conteúdo indisponível offline.', {
        status: 503,
        statusText: 'Offline',
        headers: { 'Content-Type': 'text/plain; charset=utf-8' }
      });
    } finally {
      clearTimeout(timeout);
    }
  })());
});
