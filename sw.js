// Root page only: keeps the redirect page for offline visits to /Englishka/. The app itself has its own worker in app/ (scope app/).
const CACHE = 'root-page';
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'index.html'])).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin || e.request.mode !== 'navigate') return;
  const root = new URL('./', self.registration.scope).pathname;
  if (url.pathname !== root && url.pathname !== root + 'index.html') return;   // app/ and everything else: not ours
  // network first, so a changed root page is picked up; the cached copy when offline
  e.respondWith(fetch(e.request).then(r => { if (r.ok) caches.open(CACHE).then(c => c.put('./', r.clone())); return r; }).catch(() => caches.match('./').then(hit => hit || caches.match('index.html'))));
});
