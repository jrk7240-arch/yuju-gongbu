/*
  © 2026 SUNGSOO. All rights reserved. 무단 복제·배포·개작을 금합니다.
*/
// 유주 공부방 설치용 서비스워커: 새 화면을 먼저 받되, 인터넷이 3초 넘게 느리면 받아 둔 화면을 바로 보여 줌
const C='yuju-gongbu-v6';
const PRE=['./','app.css?v=6','app.js?v=6','gen.js?v=6','pic.js?v=6','data.js?v=6','img/home.jpg','img/done.jpg','img/board.jpg','img/cat.png','img/abacus.png','img/book.png','img/paw.png','img/card.png','img/note.png','img/dad.png','img/apple.png','img/speaker.png','img/ticket.png','img/snack.png','img/dadread.png','img/listen.jpg','img/s01a.jpg','img/s01b.jpg','img/s01c.jpg','img/s02a.jpg','img/s02b.jpg','img/s02c.jpg','img/s03a.jpg','img/s03b.jpg','img/s03c.jpg','img/s04a.jpg','img/s04b.jpg','img/s04c.jpg','img/s05a.jpg','img/s05b.jpg','img/s05c.jpg','img/s06a.jpg','img/s06b.jpg','img/s06c.jpg','img/s07a.jpg','img/s07b.jpg','img/s07c.jpg','img/s08a.jpg','img/s08b.jpg','img/s08c.jpg',
 'font/Pretendard-Regular.subset.woff2','font/Pretendard-SemiBold.subset.woff2','font/Pretendard-Bold.subset.woff2','font/Pretendard-ExtraBold.subset.woff2','icon-192.png','icon-512.png','manifest.webmanifest'];
const FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(FONT.test(r.url)){ // 제목 글꼴(Jua): 받아 둔 것이 있으면 그것부터
    e.respondWith(caches.match(r).then(v=>v||fetch(r).then(res=>{const c=res.clone();caches.open(C).then(x=>x.put(r,c));return res})));return;}
  if(new URL(r.url).origin!==location.origin)return;
  const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c));}return res});
  e.respondWith(new Promise(ok=>{let done=false;const give=v=>{if(!done&&v){done=true;ok(v)}};
    net.then(give).catch(()=>caches.match(r).then(v=>give(v||Response.error())));
    // 그림·글꼴·소리는 받아 둔 것을 바로 쓰고 새 것은 뒤에서 받음
    setTimeout(()=>caches.match(r).then(give),/\.(png|jpg|woff2|mp3)$/.test(new URL(r.url).pathname)?0:3000);}));
  e.waitUntil(net.catch(()=>{}));});
