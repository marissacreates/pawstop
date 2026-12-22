const CACHE='pawstop-preview-v0110';
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll([
'./','./index.html','./app.js','./stations.js','./manifest.json','./icon-192.png','./icon-512.png','./icon-180.png','./icon-32.png',
'./WH-001.webp','./WH-002.webp','./WH-003.webp','./WH-004.webp','./WH-005.webp','./WH-006.webp',
'./WH-007.webp','./WH-008.webp','./WH-009.webp','./WH-010.webp','./WH-011.webp','./WH-012.webp','./WH-013.webp'
]))));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('pawstop-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
self.addEventListener('message',e=>{if(e.data?.type==='SKIP_WAITING')self.skipWaiting()});
