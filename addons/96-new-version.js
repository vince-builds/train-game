/* New versions by themselves. When the main menu or the start page comes up, this asks the website whether a newer game has been
   put there. If so it is fetched quietly, and then the page opens again with it, so nobody has to refresh.
   Only ever on those two pages, with nothing open on top and nobody tapping: never in a game. Saves are not touched.
   It does nothing in the one-file tablet game, or where the game is shown inside another page, such as claude.ai.
   To remove for good: delete this file, then build. */
if(self===top&&/^http/.test(location.protocol)){
 const KEY='junction-new',HERE=location.href.split('#')[0],MINUTE=6e4,stamp=r=>Date.parse(r.headers.get('last-modified')||'')||0,
  // When the page that is open now was put on the website, and the newest one already tried. One try each, so it can never go round and round.
  mine96=Date.parse(document.lastModified)||Infinity,tried=()=>{try{return+sessionStorage.getItem(KEY)||0}catch{return Infinity}};
 let asked=-1e9,tapped=performance.now(),there=false,busy=false,ready=null,going=false;
 const get=async(u,o)=>{const r=await fetch(u,{signal:AbortSignal.timeout(MINUTE),...o});if(!r.ok)throw Error(u+' '+r.status);return r};
 // On the main menu or the start page, with nothing on top of it.
 const onMenu=()=>{if(document.hidden||$('nmenu').hidden&&$('start').hidden||plus.part6?.()||plus.explorer?.now||plus.parts?.now)return false;
  return!!document.elementFromPoint(innerWidth/2,innerHeight/2)?.closest('#nmenu,#start')};
 async function look96(){
  busy=true;asked=performance.now();
  try{
   const at=stamp(await get(HERE,{method:'HEAD',cache:'no-store'}));
   if(at<=mine96||at<=tried()){ready=null;return}
   // The whole page first, then any big game this device opened a moment ago, so that old and new parts are never mixed.
   const r=await get(HERE,{cache:'reload'}),page=await r.text();if(stamp(r)<at||!page.includes('ADDONS '+'END')||!page.trimEnd().endsWith('</'+'html>'))return;
   for(const s of document.scripts)if(s.src.startsWith(location.origin+'/'))await(await get(s.src,{cache:'reload'})).arrayBuffer();
   ready={at,when:performance.now()};
  }catch{/* No internet, or it went away half way: the game that is here carries on, and it asks again later. */}
  finally{busy=false}
 }
 function open96(){
  try{sessionStorage.setItem(KEY,ready.at);if(tried()!==ready.at)return}catch{return}
  going=true;const w=document.createElement('div');w.className='wait6';w.id='new96';w.setAttribute('role','status');w.style.zIndex=90;
  w.innerHTML=`<svg viewBox="-33 -20 78 40" aria-hidden="true">${engine(COL[mine])}</svg><span>Getting the newest trains…</span>`;document.body.append(w);
  // It was fetched just now, so this opens even if the internet has gone again.
  setTimeout(()=>location.replace(HERE),1200);
 }
 for(const e of['pointerdown','keydown'])addEventListener(e,()=>{tapped=performance.now()},true);
 setInterval(()=>{
  if(going)return;const now=performance.now(),was=there;there=onMenu();if(!there||busy)return;
  // What was fetched a while ago is asked for again first.
  if(ready&&now-ready.when>5*MINUTE){ready=null;asked=-1e9}
  if(ready){if(now-tapped>3000&&!plus.narrator?.playing)open96()}
  else if(now-asked>(was?5:1)*MINUTE)look96();
 },1000);
 plus.newest={get state(){return{mine:mine96,tried:tried(),there,busy,ready}},ask(){asked=-1e9}};
}
