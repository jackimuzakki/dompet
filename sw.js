// Utamakan jaringan supaya pembaruan langsung terpakai; simpanan dipakai saat offline.
const N='dompet-gaji-v1',CDN=['https://www.gstatic.com/firebasejs/','https://fonts.g'];
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const u=e.request.url;
  if(e.request.method!=='GET'||!(u.startsWith(self.registration.scope)||CDN.some(c=>u.startsWith(c))))return;
  e.respondWith(fetch(e.request).then(r=>{if(r.ok||r.type==='opaque'){const c=r.clone();e.waitUntil(caches.open(N).then(x=>x.put(e.request,c)))}return r})
    .catch(async()=>(await (await caches.open(N)).match(e.request,{ignoreSearch:true}))||Response.error()));
});
