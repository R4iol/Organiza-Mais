const PREFIX='organiza-ifap-',CACHE=PREFIX+'v7';
const FILES=['./','./index.html','./style.css','./app.js','./config.js','./ranking.js','./extras.js','./manifest.json','./assets/axolote.jpeg','./assets/axolote-192.png','./assets/axolote-512.png','./assets/axolote-maskable-512.png','./assets/apple-touch-icon.png','./assets/favicon-32.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting())));
// apaga somente caches deste app (prefixo próprio); caches de outros projetos da mesma origem são preservados
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith(PREFIX)&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const offline=(t)=>new Response(t,{status:503,statusText:'Offline',headers:{'Content-Type':'text/plain; charset=utf-8'}});
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 e.respondWith(fetch(r).then(res=>{if(res.ok)caches.open(CACHE).then(c=>c.put(r,res.clone()));return res}).catch(async()=>{
  const hit=await caches.match(r,{ignoreSearch:true});if(hit)return hit;
  if(r.mode==='navigate'){const p=await caches.match('./index.html');return p||new Response('<meta charset="utf-8"><title>Offline</title><p>Sem conexão e a página ainda não foi salva no dispositivo. Conecte-se e abra o Organiza+ IFAP novamente.</p>',{status:503,headers:{'Content-Type':'text/html; charset=utf-8'}})}
  return offline('Recurso indisponível offline.')}))});
