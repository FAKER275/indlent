const C='ka-v3';
self.addEventListener('install',e=>{self.skipWaiting();});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.match(r).then(hit=>{const f=fetch(r).then(res=>{const c=res.clone();caches.open(C).then(cc=>cc.put(r,c));return res;}).catch(()=>hit);
 return hit||f;}));});
