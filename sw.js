/* EnglishLab service worker: the app opens instantly and works offline; updates arrive on the next launch.
   Gemini, YouTube and other services are never cached — they always go straight to the network. */
const CACHE = 'englishlab-5.9.7-513c91a2';   /* set by tools/build_iphone.sh: version + hash of index.html */
const SHELL = ['./', './index.html', './manifest.webmanifest', './data/ipa-us.tsv', './data/nawl.txt', './icons/apple-touch-icon.png', './icons/icon-192.png', './icons/icon-512.png', './icons/maskable-512.png'];
const FONTS = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//;

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('englishlab-') && k !== CACHE && k !== 'englishlab-fonts').map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request; if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (FONTS.test(req.url)) {   /* fonts: cached once, so text looks the same offline */
    e.respondWith(caches.open('englishlab-fonts').then(async c => { const hit = await c.match(req); if (hit) return hit; const r = await fetch(req); if (r.ok || r.type === 'opaque') c.put(req, r.clone()); return r; }).catch(() => fetch(req)));
    return;
  }
  if (url.origin !== self.location.origin) return;
  if (req.mode === 'navigate' || url.pathname.endsWith('/index.html') || url.pathname === new URL('./', self.registration.scope).pathname) {
    /* the app page: try the network first (so a new version shows up), fall back to the saved copy when offline */
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const ac = new AbortController(); const t = setTimeout(() => ac.abort(), 4000);
        const r = await fetch(new Request('./index.html', { cache: 'no-store', signal: ac.signal })); clearTimeout(t);
        if (r.ok) { await cache.put('./index.html', r.clone()); return r; }
        throw new Error(String(r.status));
      } catch { return (await cache.match('./index.html')) || (await cache.match('./')) || Response.error(); }
    })());
    return;
  }
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(req, copy)); } return r; })));
});
