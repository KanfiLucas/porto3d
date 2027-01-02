const C='porto-3deebadd',A=['./','index.html','manifest.webmanifest','icone-v2.png','dados.js','estilos.css','ajustes.js','mapa.js','nucleo.js','baixar.js'];
// v106: nunca servir mistura de versoes. O GitHub Pages manda max-age=600 e as
// versoes saem a poucos minutos uma da outra: sem revalidar, o navegador pode
// juntar index novo com modulo antigo em cache HTTP (foi o canvas vazio pos-v104).
// Instalacao busca tudo com reload e o fetch da mesma origem revalida (no-cache);
// o cache so entra sem rede.
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>(n.startsWith('porto-')&&n!==C)||n==='sat').map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.url.startsWith('https://tiles.maps.eox.at/')){e.respondWith(caches.open('sat2').then(c=>c.match(e.request).then(h=>h||fetch(e.request).then(r=>{if(r.ok){const k=r.clone();c.put(e.request,k).then(()=>c.keys()).then(q=>{if(q.length>400)q.slice(0,q.length-400).forEach(x=>c.delete(x))}).catch(()=>{})}return r}))));return}if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(fetch(e.request,{cache:'no-cache'}).then(r=>{if(r.ok){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
