// Keeps the whole game on the device so that it opens without internet.
// A new version is fetched quietly. A game being played carries on, and the new one appears the next time it is opened.
const VERSION='@@VERSION@@',MINE='ray-train-',CACHE=MINE+VERSION;
const FILES=['./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png',...'@@PICS@@'.split(' ').filter(Boolean)];
self.addEventListener('install',e=>e.waitUntil((async()=>{
  // Make sure it really is this version of the game, not a Wi-Fi sign-in page or half a download.
  const r=await fetch('./',{cache:'no-store'});if(!r.ok)throw Error('page '+r.status);
  const page=await r.text();if(!page.includes('ray-train-version '+VERSION)||!page.trimEnd().endsWith('</html>'))throw Error('not the page for '+VERSION);
  const c=await caches.open(CACHE);await c.addAll(FILES.map(f=>new Request(f,{cache:'no-store'})));
  await c.put('./',new Response(page,{headers:{'content-type':'text/html; charset=utf-8'}}));
  await self.skipWaiting();
})().catch(async err=>{await caches.delete(CACHE);throw err})));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith(MINE)&&k!==CACHE)await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),home=new URL('./',self.registration.scope);
  if(e.request.method!=='GET'||u.origin!==home.origin)return;
  const page=u.pathname===home.pathname||u.pathname===home.pathname+'index.html',file=FILES.some(f=>new URL(f,home).pathname===u.pathname);
  if(!page&&!file)return;
  e.respondWith((async()=>{const c=await caches.open(CACHE);const r=await c.match(page?'./':u.origin+u.pathname,{ignoreVary:true});if(!r)return fetch(e.request);
    // Some tablets only play a film that is handed over in the pieces they ask for.
    const m=/^bytes=(\d+)-(\d*)$/.exec(e.request.headers.get('range')||'');if(!m)return r;
    const b=await r.blob(),a=+m[1],z=Math.min(m[2]?+m[2]:b.size-1,b.size-1);if(a>z)return new Response(null,{status:416,headers:{'content-range':'bytes */'+b.size}});
    return new Response(b.slice(a,z+1),{status:206,headers:{'content-type':r.headers.get('content-type')||'','content-length':''+(z-a+1),'content-range':'bytes '+a+'-'+z+'/'+b.size,'accept-ranges':'bytes'}})})());
});
