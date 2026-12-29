// online: always the newest game. Offline or slow (4 s): the last one she had. Only one copy is ever kept.
const C = 'game', FILES = ['./', 'app.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
addEventListener('install', (e) => { skipWaiting(); e.waitUntil(caches.open(C).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))); });
addEventListener('activate', (e) => e.waitUntil(clients.claim()));
addEventListener('fetch', (e) => { const r = e.request; if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return; const key = r.mode === 'navigate' ? './' : r;
  const net = fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : r).then(async (x) => { if (x.ok) await (await caches.open(C)).put(key, x.clone()); return x; });
  e.waitUntil(net.catch(() => {})); const old = () => caches.match(key);
  e.respondWith(Promise.race([net, new Promise((f) => setTimeout(f, 4000))]).catch(() => null).then(async (x) => x || (await old()) || net)); });
