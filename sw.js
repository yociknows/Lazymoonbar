// 頁面：有網路時永遠拿最新版，離線才用快取。圖片：網址帶版本號，抓過一次就直接用快取
const C='lazymoon-0101n',F=['./','index.html','manifest.json','icon-192.png','icon-512.png','lib/supabase.js?v=0101n','img/bg.webp?v=0101n','img/talk_an.webp?v=0101n','img/talk_barista.webp?v=0101n','img/talk_claire.webp?v=0101n','img/talk_clerk.webp?v=0101n','img/talk_coco.webp?v=0101n','img/talk_dj.webp?v=0101n','img/talk_drunk.webp?v=0101n','img/talk_liuli.webp?v=0101n','img/talk_momo.webp?v=0101n','img/talk_nina.webp?v=0101n','img/talk_reader.webp?v=0101n','img/talk_sera.webp?v=0101n','img/talk_sleeper.webp?v=0101n','img/talk_tetsu.webp?v=0101n','img/talk_vanessa.webp?v=0101n','img/talk_xixi.webp?v=0101n','img/talk_yue.webp?v=0101n'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('lazymoon-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
  const net=()=>fetch(e.request).then(r=>{if(r.ok&&!(e.request.mode==='navigate'&&u.search)){const k=r.clone();e.waitUntil(caches.open(C).then(c=>c.put(e.request,k)))}return r});
  if(u.pathname.includes('/img/')){e.respondWith(caches.match(e.request).then(m=>m||net()));return}
  e.respondWith(net().catch(()=>caches.match(e.request).then(m=>m||(e.request.mode==='navigate'?caches.match('index.html'):Response.error()))))});
