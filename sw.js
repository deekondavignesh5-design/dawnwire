const V = 'dawnwire-v3', SHELL = ['/', '/index.html', '/manifest.json', '/icon.svg'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== V).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (u.pathname.startsWith('/api/') || r.destination === 'document') { // network first, cache fallback
    e.respondWith(fetch(r).then(x => { const c = x.clone(); caches.open(V).then(ca => ca.put(r, c)); return x; }).catch(() => caches.match(r).then(m => m || caches.match('/index.html'))));
  } else { // images & static: stale-while-revalidate
    e.respondWith(caches.match(r).then(m => { const f = fetch(r).then(x => { if (x.ok || x.type === 'opaque') caches.open(V).then(ca => ca.put(r, x.clone())); return x; }).catch(() => m); return m || f; }));
  }
});
self.addEventListener('push', e => { let d = {}; try { d = e.data.json(); } catch {} e.waitUntil(self.registration.showNotification(d.title || 'Dawnwire', { body: d.body || '', icon: '/icon.svg', badge: '/icon.svg', data: { url: d.url || '/' } })); });
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow((e.notification.data && e.notification.data.url) || '/')); });
