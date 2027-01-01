// guarda o app no aparelho e procura versão nova quando há internet
const C='expert-steel',F=['./','manifest.webmanifest','icone-192.png','icone-512.png','privacidade.html'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
async function renova(){const c=await caches.open(C),n=await fetch('./',{cache:'no-cache'});if(!n.ok)return;const v=await c.match('./'),t=await n.clone().text();if(!t.includes('Expert Steel'))return;if(v&&await v.text()==t)return;await c.put('./',n);if(v)for(const k of await self.clients.matchAll())k.postMessage('nova')}
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!='GET'||u.origin!=location.origin||!u.href.startsWith(self.registration.scope))return;
if(u.pathname.endsWith('/privacidade.html')){e.respondWith(fetch(e.request).catch(()=>caches.match('privacidade.html')));return}
if(e.request.mode=='navigate'){e.respondWith(caches.match('./').then(r=>r||fetch(e.request)));e.waitUntil(new Promise(r=>setTimeout(r,2500)).then(renova).catch(()=>{}));return}
e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
