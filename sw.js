/* Service worker de Petit Nom (version hébergée) : reçoit les notifications de match et de vote de la famille. */
importScripts('firebase-config.js');
try {
  importScripts('https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js');
  if (self.PN_FB) {
    firebase.initializeApp(self.PN_FB);
    firebase.messaging(); // affiche lui-même les notifications envoyées avec un titre et un texte
  }
} catch (e) { /* sans Firebase, le hors-ligne marche quand même */ }
/* v2.9 : ouverture sans réseau. Réseau d'abord (jamais de vieille version quand on est connecté), copie gardée en cache pour le hors-ligne. */
const CACHE = 'petit-nom-v2.9';
const CORE = ['./', 'index.html', 'names.json', 'manifest.webmanifest', 'icons/icon-192.png'];
self.addEventListener('install', e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {})); });
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('petit-nom-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
/* La page envoie la liste de ses fichiers (scripts versionnés ?v=…) pour qu'ils soient gardés dès la première visite. */
self.addEventListener('message', e => {
  const L = e.data && Array.isArray(e.data.cache) ? e.data.cache.filter(u => typeof u === 'string' && new URL(u, self.location).origin === self.location.origin) : [];
  if (L.length) e.waitUntil(caches.open(CACHE).then(c => Promise.all(L.map(u => c.match(u).then(h => h || c.add(u)).catch(() => {})))));
});
self.addEventListener('fetch', e => {
  const r = e.request, u = new URL(r.url);
  if (r.method !== 'GET') return;
  const same = u.origin === self.location.origin, font = /^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
  if (!same && !font) return; // Firebase et le reste : jamais en cache
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    const netP = fetch(r).then(net => { if (net && (net.ok || net.type === 'opaque')) c.put(r, net.clone()).catch(() => {}); return net; });
    try {
      return await Promise.race([netP, new Promise((_, ko) => setTimeout(() => ko(new Error('lent')), r.mode === 'navigate' ? 4000 : 8000))]);
    } catch (err) {
      const hit = await c.match(r) || await c.match(r, { ignoreSearch: true }) || (r.mode === 'navigate' && (await c.match('index.html') || await c.match('./')));
      return hit || netP; // rien en cache : on attend quand même le réseau
    }
  })());
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.FCM_MSG && e.notification.data.FCM_MSG.notification && e.notification.data.FCM_MSG.notification.click_action) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(cs => {
    for (const c of cs) if (c.url.startsWith(self.registration.scope) && 'focus' in c) return c.focus();
    return self.clients.openWindow(url);
  }));
});
