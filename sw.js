const CACHE = 'lems-18fddd55d3', FILES = ["./","assets/index-ElVfCd_Z.css","ball-gruen.png","ball-weiss.png","icon.png","index.html","manifest.webmanifest","models/frau.glb","models/mann.glb","spiel.bin"];
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => skipWaiting())));
// nur eigene alte Speicher löschen: unter derselben Adresse github.io liegen auch andere Seiten
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('lems-') && k !== CACHE).map(k => caches.delete(k)))).then(() => clients.claim())));
addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(registration.scope)) return;
  const net = fetch(e.request);
  // ohne Netz, bei Fehlerseite oder nach 4 s hängendem WLAN: die gespeicherte Fassung
  e.respondWith(caches.open(CACHE).then(async c => {
    const hit = await c.match(e.request, { ignoreSearch: true });
    if (!hit) return net;
    return Promise.race([net.then(r => (r.ok ? r : hit)), new Promise(done => setTimeout(done, 4000, hit))]).catch(() => hit);
  }));
});
