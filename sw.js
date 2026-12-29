/* 인터넷이 없을 때도 가계부가 열리게 한다. 늘 새 파일을 먼저 받고, 못 받을 때만 저장해 둔 것을 쓴다. 가계부 내용(서버 통신)은 건드리지 않는다. */
const C='gagyebu-web', FILES=['./','firebase-app-compat.js','firebase-auth-compat.js','firebase-firestore-compat.js','manifest.webmanifest','icon-192.png'];
self.addEventListener('install',e=>{ self.skipWaiting(); e.waitUntil(caches.open(C).then(c=>c.addAll(FILES))); });
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request, u=new URL(r.url); if(r.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)) return;
  const page=r.mode==='navigate', key=page?'./':r;
  e.respondWith(fetch(r).then(x=>{ if(x.ok&&!u.pathname.includes('/help/')&&(!page||/\/(index\.html)?$/.test(u.pathname))){ const y=x.clone(); e.waitUntil(caches.open(C).then(c=>c.put(key,y))); } return x; }).catch(async er=>{ const h=await caches.match(key,{ignoreSearch:true}); if(h) return h; throw er; }));
});
