// Primero la red, para recibir mejoras; sin internet, la copia guardada.
const C='mis-finanzas-v1',F=['./','index.html','local.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('mis-finanzas-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)))return;
 e.respondWith(fetch(r).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(async()=>await caches.match(r)||(r.mode==='navigate'?await caches.match('index.html'):null)||Response.error()))});
