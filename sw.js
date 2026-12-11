const CACHE='ma-sante-cache-v0216140';
const CORE=['./index.html','./analyses-biologiques.html','./styles.css','./app-0279.js','./reports-profile-3d.png','./reports-medical-3d.png','./reports-analyses-3d.png','./reports-monthly-3d.png','./treatments-medicines.svg','./treatments-measures.svg','./treatments-followup.svg','./manifest.webmanifest','./icon-192.png','./icon-512.png','./mon-ressenti-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ma-sante-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 const u=new URL(e.request.url);
 const coreDynamic=u.pathname.endsWith('/index.html')||(u.pathname.endsWith('/app.js')||/\/app-[^/]+\.js$/.test(u.pathname))||u.pathname.endsWith('/styles.css')||u.pathname.endsWith('/');
 if(coreDynamic){
   e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(CACHE).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request)));
   return;
 }
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
});
self.addEventListener('notificationclick',event=>{
 event.notification.close();
 event.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(list=>{
   for(const c of list){if('focus'in c)return c.focus()}
   if(clients.openWindow)return clients.openWindow('./');
 }));
});
