const C="bonnetid-v1",A=["/","/times.json","/manifest.webmanifest","/icon-192.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)));self.skipWaiting()});
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener("fetch",e=>{
  const u=new URL(e.request.url);if(e.request.method!=="GET"||u.origin!==location.origin||u.pathname.startsWith("/api"))return;
  e.respondWith(caches.open(C).then(async c=>{const hit=await c.match(e.request);const net=fetch(e.request).then(r=>{c.put(e.request,r.clone());return r}).catch(()=>hit);return hit||net}));
});
self.addEventListener("push",e=>{
  let d={title:"Bønnetid",body:""};try{d=e.data.json()}catch(x){}
  e.waitUntil(self.registration.showNotification(d.title,{body:d.body,tag:d.tag,icon:"/icon-192.png",badge:"/icon-192.png",requireInteraction:true,vibrate:[200,100,200]}));
});
self.addEventListener("notificationclick",e=>{e.notification.close();e.waitUntil(clients.matchAll({type:"window"}).then(l=>l[0]?l[0].focus():clients.openWindow("/")))});
