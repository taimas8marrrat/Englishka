const VERSION = 'e73cba1e12';
const CACHE = 'englishka-' + VERSION;
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/style.css', 'css/intro.css', 'css/theme.css', 'js/native.js', 'js/core.js', 'js/i18n.js', 'js/speech.js', 'js/extras.js', 'js/packs.js', 'js/store.js', 'js/card.js', 'js/intro.js', 'js/helper.js', 'js/app.js',
  'data/lessons.json', 'data/words.json', 'data/dialogs.json', 'data/texts.json', 'data/test.json', 'data/listen.json', 'data/simple.json', 'data/why.json', 'data/guide.json', 'data/ielts.json', 'data/ielts_sets.json', 'data/audio.json', 'data/criteria.json', 'icons/icon-180.png', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('englishka-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  if (new URL(e.request.url).pathname.includes('/audio/')) {
    // recordings are cached the first time they play and survive app updates
    return e.respondWith(caches.open('audio-clips').then(c => c.match(e.request).then(hit => hit || fetch(e.request).then(r => { if (r.ok) c.put(e.request, r.clone()); return r; }))));
  }
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request)));
});
