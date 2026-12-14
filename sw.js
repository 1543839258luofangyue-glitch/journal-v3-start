
const VERSION='738968d72c5ee67fd4';
const PREFIX='journal-start-v3-shell-',CACHE=PREFIX+VERSION;
const BASE=new URL('./',self.location.href);
const LOCAL=['','index.html','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'].map(path=>new URL(path,BASE).href);
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const c=await caches.open(CACHE);
 await c.addAll(LOCAL.map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'error'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 for(const name of await caches.keys())if(name.startsWith(PREFIX)&&name!==CACHE)await caches.delete(name);
 await self.clients.claim()
})()));
self.addEventListener('fetch',event=>{
 const request=event.request;
 if(request.method!=='GET')return;
 const u=new URL(request.url);if(u.origin!==BASE.origin||!u.pathname.startsWith(BASE.pathname))return;
 u.search='';u.hash='';
 if(!LOCAL.includes(u.href))return;
 event.respondWith((async()=>{
  const c=await caches.open(CACHE),hit=await c.match(u.href);
  if(hit)return hit;
  const r=await fetch(new Request(u.href,{cache:'no-cache',credentials:'omit',redirect:'error'}));
  if(r.ok&&r.type==='basic')await c.put(u.href,r.clone());
  return r
 })())
});

