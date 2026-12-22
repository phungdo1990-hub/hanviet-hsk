const V='chuhan-pwa-v2';
const SHELL=['./','index.html','audio.js','manifest.json','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('chuhan-pwa-')&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
const keep=(q,r)=>{if(r.ok||r.type==='opaque'){const c=r.clone();caches.open(V).then(x=>x.put(q,c))}return r};
self.addEventListener('fetch',e=>{
  const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
  if(u.origin===location.origin)e.respondWith(fetch(q).then(r=>keep(q,r)).catch(()=>caches.match(q,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
  else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))e.respondWith(caches.match(q).then(r=>r||fetch(q).then(n=>keep(q,n))));
});
