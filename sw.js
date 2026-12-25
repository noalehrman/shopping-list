// Network first, saved copy when offline, so the list opens in a shop with no reception.
const G='https://www.gstatic.com/firebasejs/11.10.0/firebase-',C='shop-v11',F=['./','config.js','departments.js','icon.png',G+'app.js',G+'firestore.js'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>u.startsWith('http')?u:new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(r.url.startsWith(G)){e.respondWith(caches.match(r.url).then(x=>x||fetch(r)));return}
  if(new URL(r.url).origin!==location.origin)return;
  // ask the site every time: the browser may otherwise keep an old copy for ten minutes
  e.respondWith(fetch(r,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,y)))}return x}).catch(()=>caches.match(r,{ignoreSearch:true}).then(x=>x||Response.error())))});
