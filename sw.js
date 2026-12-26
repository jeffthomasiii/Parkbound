const cache='parkbound-v1',files=['./','index.html','style.css','app.js','data.js','manifest.webmanifest','icon192.png','icon512.png',...['park','scene','badge'].flatMap((p,i)=>Array.from({length:[4,9,6][i]},(_,j)=>p+j+'.webp'))]
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('parkbound-')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{if(e.request.method==='GET'&&e.request.url.startsWith(self.registration.scope))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))})
