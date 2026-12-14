const VERSION = 'f2d3a57d00';
const CACHE = 'englishka-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'js/core.js', 'js/i18n.js', 'js/speech.js', 'js/extras.js', 'js/packs.js', 'js/store.js', 'js/card.js', 'js/app.js',
  'data/lessons.json', 'data/words.json', 'data/dialogs.json', 'data/texts.json', 'data/test.json', 'data/listen.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('englishka-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
