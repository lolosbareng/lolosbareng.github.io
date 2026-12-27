// Lolos Bareng: halaman tetap terbuka tanpa internet. Server (script.google.com) tidak pernah disimpan di sini.
const V='lolos-bareng-11',ISI=['./','ikon.svg','ikon-192.png','manifest.json'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(ISI.map(x=>new Request(x,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('lolos-bareng-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),font=/(^|\.)fonts\.(googleapis|gstatic)\.com$/.test(u.hostname);
 if(e.request.method!='GET'||(u.origin!=location.origin&&!font)||u.pathname.startsWith('/teman/'))return;
 const kunci=e.request.mode=='navigate'?'./':e.request;
 /* halaman selalu ditanyakan ulang ke GitHub, supaya pembaruan langsung muncul */
 const jaring=()=>(e.request.mode=='navigate'?fetch(e.request,{cache:'no-cache'}):fetch(e.request)).then(r=>{if(r.ok||r.type=='opaque'){const s=r.clone();e.waitUntil(caches.open(V).then(c=>c.put(kunci,s)))}return r});
 if(font)return e.respondWith(caches.match(e.request).then(r=>r||jaring()));
 e.respondWith(jaring().catch(()=>caches.match(kunci).then(r=>r||Response.error())))});
