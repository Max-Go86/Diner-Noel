/* Garde la liste de courses sur le téléphone pour l'ouvrir sans réseau. Ne concerne que courses.html */
const CACHE = 'courses-1';
const FICHIERS = ['courses.html', 'style.css', 'fonts/figtree.woff2', 'fonts/shrikhand.woff2'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS.map(f => new Request(f, {cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith((async () => {
    const cache = await caches.open(CACHE), garde = await cache.match(u.pathname);
    const reseau = fetch(u.pathname, {cache:'no-cache'}).then(async r => { if (r.ok) await cache.put(u.pathname, r.clone()); return r; });
    if (!garde) return reseau;
    e.waitUntil(reseau.catch(() => {}));
    // Réseau lent ou absent : au bout de 2 secondes, on prend la version du téléphone
    const attente = new Promise(ok => setTimeout(ok, 2000, garde.clone()));
    return Promise.race([reseau.then(r => r.ok ? r : garde.clone(), () => garde.clone()), attente]);
  })());
});
