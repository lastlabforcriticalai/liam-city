/* Liam City: this identifier changes with EVERY published application bundle. */
const VERSION = '1.0.0-rc.22.2';
const REVISION = '949b3c86ba1a4f8e425a';
const PREFIX = 'liam-city:' + new URL(self.registration.scope).pathname + ':';
const CACHE = PREFIX + VERSION + ':' + REVISION;
const FILES = ['./index.html', './manifest.webmanifest', './icon-192.png',
  './icon-512.png', './pwa.js', './pwa.css'];
const absolute = path => new URL(path, self.registration.scope).href;
self.addEventListener('install', event => {
  // Download the complete bundle before replacing any working version.
  event.waitUntil((async () => {
    const responses = await Promise.all(FILES.map(async path => {
      const response = await fetch(new Request(absolute(path), {cache:'reload'}));
      if (!response.ok) throw new Error('Offline preparation failed: ' + path);
      // Consume each body immediately. Leaving several streaming responses unread
      // can stall the next fetch on browsers with a small connection pool.
      const body = await response.arrayBuffer();
      return [absolute(path), new Response(body, {status:response.status,
        headers:{'Content-Type':response.headers.get('Content-Type') || 'application/octet-stream'}})];
    }));
    const cache = await caches.open(CACHE);
    try {for (const [url, response] of responses) await cache.put(url, response);}
    catch (error) {await caches.delete(CACHE); throw error;}
  })());
  // Updates wait for consent, or until every older game tab is closed.
});
self.addEventListener('activate', event => {
  // Only this game's caches in this repository path are managed here.
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if (event.data?.type === 'ACTIVATE_UPDATE') self.skipWaiting();
  if (event.data?.type === 'VERSION') event.ports[0]?.postMessage({version:VERSION});
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  const url = new URL(request.url), root = new URL(self.registration.scope).pathname;
  const isGame = request.mode === 'navigate' &&
    (url.pathname === root || url.pathname === root + 'index.html');
  // One complete release stays active. Never mix old HTML with new assets.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(isGame ? absolute('./index.html') : request);
    return cached || fetch(request);
  })());
});
