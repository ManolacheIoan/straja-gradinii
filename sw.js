// Rețeaua întâi (ca să vină versiunea nouă), copia salvată când nu e semnal.
const C = 'straja';
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(['./', 'apple-touch-icon.png']))); });
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  const net = fetch(e.request).then((r) => { if (r.ok) { const k = r.clone(); e.waitUntil(caches.open(C).then((c) => c.put(e.request, k))); } return r; });
  const old = () => caches.match(e.request, { ignoreSearch: true });
  e.respondWith(Promise.race([net, new Promise((r) => setTimeout(r, 4000))]).catch(() => null).then((r) => r || old().then((o) => o || net)));
});
