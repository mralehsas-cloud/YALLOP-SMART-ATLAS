/* Yallop Smart Atlas R3.0 — original TN 69 UI, offline update. */
const CACHE='yallop-r30-tn69-866ff870f374-'+self.registration.scope;
const INDEX=new URL('./index.html',self.registration.scope).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const cache=await caches.open(CACHE);
 await cache.add(new Request(INDEX,{cache:'reload'}));
 await Promise.all(['manifest.webmanifest','icon-192.png','icon-512.png'].map(async p=>{try{await cache.add(new Request(new URL(p,self.registration.scope),{cache:'reload'}));}catch(e){}}));
 await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const key of await caches.keys())if(key!==CACHE&&key.startsWith('yallop-r30-tn69-')&&key.endsWith('-'+self.registration.scope))await caches.delete(key);
 await self.clients.claim();
})()));
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);
 if(r.method!=='GET'||u.origin!==self.location.origin||!u.href.startsWith(self.registration.scope))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  if(r.mode==='navigate'){try{const response=await fetch(r,{cache:'no-cache'});if(response.ok){await cache.put(INDEX,response.clone());return response;}return response;}catch(e){return (await cache.match(INDEX))||Response.error();}}
  const hit=await cache.match(r);if(hit)return hit;
  const response=await fetch(r);if(response.ok)await cache.put(r,response.clone());return response;
 })());
});
