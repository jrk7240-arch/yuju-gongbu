/*
  © 2026 SUNGSOO. All rights reserved. 무단 복제·배포·개작을 금합니다.
*/
// 유주 공부방 설치용 서비스워커: 새 화면을 먼저 받되, 인터넷이 3초 넘게 느리면 받아 둔 화면을 바로 보여 줌
const C='yuju-gongbu-v13';
const PRE=['./','app.css?v=13','app.js?v=13','gen.js?v=13','pic.js?v=13','data.js?v=13','img/home.jpg','img/done.jpg','img/board.jpg','img/cat.png','img/abacus.png','img/book.png','img/paw.png','img/card.png','img/note.png','img/dad.png','img/apple.png','img/speaker.png','img/ticket.png','img/snack.png','img/dadread.png','img/listen.jpg','img/s01a.jpg','img/s01b.jpg','img/s01c.jpg','img/s02a.jpg','img/s02b.jpg','img/s02c.jpg','img/s03a.jpg','img/s03b.jpg','img/s03c.jpg','img/s04a.jpg','img/s04b.jpg','img/s04c.jpg','img/s05a.jpg','img/s05b.jpg','img/s05c.jpg','img/s06a.jpg','img/s06b.jpg','img/s06c.jpg','img/s07a.jpg','img/s07b.jpg','img/s07c.jpg','img/s08a.jpg','img/s08b.jpg','img/s08c.jpg',
 'img/s09a.jpg','img/s09b.jpg','img/s09c.jpg','img/s10a.jpg','img/s10b.jpg','img/s10c.jpg','img/s11a.jpg','img/s11b.jpg','img/s11c.jpg','img/s12a.jpg','img/s12b.jpg','img/s12c.jpg','img/s13a.jpg','img/s13b.jpg','img/s13c.jpg','img/s14a.jpg','img/s14b.jpg','img/s14c.jpg','img/s15a.jpg','img/s15b.jpg','img/s15c.jpg','img/s16a.jpg','img/s16b.jpg','img/s16c.jpg','img/s17a.jpg','img/s17b.jpg','img/s17c.jpg','img/s18a.jpg','img/s18b.jpg','img/s18c.jpg','img/s19a.jpg','img/s19b.jpg','img/s19c.jpg','img/s20a.jpg','img/s20b.jpg','img/s20c.jpg','img/s21a.jpg','img/s21b.jpg','img/s21c.jpg','img/s22a.jpg','img/s22b.jpg','img/s22c.jpg','img/s23a.jpg','img/s23b.jpg','img/s23c.jpg','img/s24a.jpg','img/s24b.jpg','img/s24c.jpg','img/s25a.jpg','img/s25b.jpg','img/s25c.jpg','img/s26a.jpg','img/s26b.jpg','img/s26c.jpg','img/s27a.jpg','img/s27b.jpg','img/s27c.jpg','img/s28a.jpg','img/s28b.jpg','img/s28c.jpg','img/s29a.jpg','img/s29b.jpg','img/s29c.jpg','img/s30a.jpg','img/s30b.jpg','img/s30c.jpg','img/s31a.jpg','img/s31b.jpg','img/s31c.jpg','img/s32a.jpg','img/s32b.jpg','img/s32c.jpg','img/s33a.jpg','img/s33b.jpg','img/s33c.jpg','img/s34a.jpg','img/s34b.jpg','img/s34c.jpg','img/s35a.jpg','img/s35b.jpg','img/s35c.jpg','img/s36a.jpg','img/s36b.jpg','img/s36c.jpg','img/s37a.jpg','img/s37b.jpg','img/s37c.jpg','img/s38a.jpg','img/s38b.jpg','img/s38c.jpg','img/s39a.jpg','img/s39b.jpg','img/s39c.jpg','img/s40a.jpg','img/s40b.jpg','img/s40c.jpg',
 'img/s41a.jpg','img/s41b.jpg','img/s41c.jpg','img/s42a.jpg','img/s42b.jpg','img/s42c.jpg','img/s43a.jpg','img/s43b.jpg','img/s43c.jpg','img/s44a.jpg','img/s44b.jpg','img/s44c.jpg','img/s46a.jpg','img/s46b.jpg','img/s46c.jpg','img/s47a.jpg','img/s47b.jpg','img/s47c.jpg','img/s48a.jpg','img/s48b.jpg','img/s48c.jpg','img/s50a.jpg','img/s50b.jpg','img/s50c.jpg','img/s52a.jpg','img/s52b.jpg','img/s52c.jpg','img/s56a.jpg','img/s56b.jpg','img/s56c.jpg',
 'font/Pretendard-Regular.subset.woff2','font/Pretendard-SemiBold.subset.woff2','font/Pretendard-Bold.subset.woff2','font/Pretendard-ExtraBold.subset.woff2','icon-192.png','icon-512.png','manifest.webmanifest'];
const FONT=/^https:\/\/fonts\.(googleapis|gstatic)\.com\//;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(PRE.map(u=>c.add(u).catch(()=>{})))));});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('yuju-gongbu-v')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
  if(FONT.test(r.url)){ // 제목 글꼴(Jua): 받아 둔 것이 있으면 그것부터
    e.respondWith(caches.match(r).then(v=>v||fetch(r).then(res=>{if(res.ok||res.type==='opaque'){const c=res.clone();caches.open(C).then(x=>x.put(r,c));}return res})));return;}
  if(new URL(r.url).origin!==location.origin)return;
  const net=fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(C).then(x=>x.put(r,c));}return res});
  e.respondWith(new Promise(ok=>{let done=false;const give=v=>{if(!done&&v){done=true;ok(v)}};
    // 서버가 잠깐 막히면(429·5xx) 받아 둔 화면을 먼저 준다
    net.then(res=>res.status===429||res.status>=500?caches.match(r).then(v=>give(v||res)):give(res)).catch(()=>caches.match(r).then(v=>give(v||Response.error())));
    // 그림·글꼴·소리는 받아 둔 것을 바로 쓰고 새 것은 뒤에서 받음
    setTimeout(()=>caches.match(r).then(give),/\.(png|jpg|woff2|mp3)$/.test(new URL(r.url).pathname)?0:3000);}));
  e.waitUntil(net.catch(()=>{}));});
