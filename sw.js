// オフラインで開くための保存。内容が変わると V も変わり、端末側が自動で入れ替わる
const V='sap-kyozai-e405b0bc9f16';
const FILES=["./","full.html","manifest.webmanifest","manifest-full.webmanifest","icon-180.png","icon-192.png","icon-512.png","icon-maskable-512.png","icon-full-180.png","icon-full-192.png","icon-full-512.png"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('sap-kyozai-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{ const r=e.request; if(r.method!=='GET'||new URL(r.url).origin!==location.origin) return;
  e.respondWith(caches.open(V).then(c=>c.match(r.mode!=='navigate'?r:/\/full\.html$/.test(new URL(r.url).pathname)?'full.html':'./',{ignoreSearch:true})).then(x=>x||fetch(r))); });
