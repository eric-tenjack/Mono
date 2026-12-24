const C='mono-v1',FILES=['./','index.html','upgrade.css','upgrade.js','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
// Network first, so updates arrive; cache is the offline fallback.
self.addEventListener('fetch',e=>{
  const r=e.request;
  if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copy=res.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,copy)));}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true})));
});