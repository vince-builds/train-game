/* Opens a 3D part that is a file of its own beside index.html, the first time it is wanted: a "getting ready" page with a way
   back, the game's sounds and voice, the menu song resting meanwhile, and everything put back afterwards.
   Used by 86-big-railway.js and 87-track-editor.js. Delete it only if both of those go too. */
{
 const PAINT6=['#d3203a','#1765bd','#ffc814','#7a3aa3','#f26a1b','#f4f1ea','#33373f'];let now6=null,can=null;
 plus.css(`.host6{position:fixed;inset:0;z-index:60;background:#d9a65c}.wait6{position:fixed;inset:0;z-index:61;display:grid;place-content:center;justify-items:center;gap:22px;padding:20px;background:#b9783c;color:#fff;font-size:clamp(25px,5vmin,40px);font-weight:800;line-height:1.15;text-align:center;text-shadow:0 2px 0 #0004}.wait6 svg{width:min(230px,50vw);height:auto}.wait6 button{min-height:60px;padding:0 28px;font-size:24px}`);
 // Can this device show 3D? A yes is remembered. After a no it is asked again each time, as 3D can come back.
 plus.can3=()=>{if(plus.explorer?.none)return false;if(!can)try{const c=document.createElement('canvas').getContext('webgl2');can=!!c;c?.getExtension('WEBGL_lose_context')?.loseContext()}catch{can=false}return can};
 const still6=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};
 // The game's own keys rest while a part is open. The part hears keys first, so its own still work.
 document.addEventListener('keydown',e=>{if(!now6)return;if(now6.wait.isConnected&&e.key==='Escape')now6.end();if(!now6||!now6.host.contains(e.target))e.stopPropagation()},true);
 /* file and name: what to fetch, and what it calls itself. words: while waiting. more(end): what else it
    may ask for. old: what to open where 3D cannot be shown ('no3d'), or where it stopped twice within a minute ('lost').
    gone: what to do when it cannot be fetched, after a second try, or does not start. again: open it once more when 3D stops. */
 plus.opener=({id,file,name,words,more,old,gone,again})=>{
  let load6=null,lost6=-1e9;
  const try6=file=>new Promise((ok,no)=>{if(window[name])return ok();const s=document.createElement('script'),fail=()=>{clearTimeout(t);s.remove();no(Error(file))},t=setTimeout(fail,120000);s.src=file;s.onload=()=>{clearTimeout(t);window[name]?ok():fail()};s.onerror=fail;document.head.append(s)}),
   // The second try asks the website itself, not the copy the browser kept.
   fetch6=()=>load6||=try6(file).catch(()=>try6(file+'?again='+Date.now())).catch(e=>{load6=null;throw e});
  const open6=rest=>{
   if(now6)return;const was=[mood,air],from=document.activeElement,host=document.createElement('div'),wait=document.createElement('div');let over=false,ran=false;
   $('note').classList.remove('on');host.id='host'+id;host.className='host6';wait.id='wait'+id;wait.className='wait6';wait.setAttribute('role','status');wait.innerHTML=`<svg viewBox="-33 -20 78 40" aria-hidden="true">${engine(COL[mine])}</svg><span>${words}\u2026</span><button>Back</button>`;
   const end=()=>{if(over)return;over=true;now6=null;plus.narrator?.say('');wait.remove();host.remove();still6(false);tune(...was);from?.focus?.({preventScroll:true})};
   now6={host,wait,end};document.body.append(wait);still6(true);tune(0,-1);wait.lastChild.onclick=()=>{plus.knock();end()};host.addEventListener('pointerdown',wake,true);
   const flat6=()=>{if(over)return;end();if(!ran)return old('no3d');
    // 3D stopped half way. A moment's rest, then once more.
    const now=performance.now();if(again&&now-lost6>6e4){lost6=now;open6(1500)}else old('lost')},api={
    // Only lines with a recording are spoken.
    talk:t=>{if(over)return;if(plus.narrator?.pieces(t))talk(t);else plus.narrator?.say('')},
    // The whistle is the one this train has from the workshop.
    toot:()=>hoot(look[mine]),knock:plus.knock,clunk:plus.clunk,hooray:plus.hooray,strike:plus.strike,chuff:b=>roll(b,look[mine]),kind:look[mine].kind,kinds:look.map(s=>s.kind),brakes,
    calm:calm.matches,color:PAINT6[mine],mine,boosts:JSON.parse(JSON.stringify(boosts)),air:plus.air,locked:KINDN.map((_,i)=>i).filter(i=>!kindOk(i)),done:(why,no)=>why==='no3d'||no==='no3d'?flat6():end(),moon:{left:()=>moon6()},space:i=>{end();plus.moon?.go(i)},home:()=>{end();plus.screens2.menu()},...more(end,()=>over)};
   // Let the words be drawn first: making the 3D takes a moment.
   fetch6().then(()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60+rest)))).then(()=>{
    if(over)return;document.body.append(host);if(!window[name].open(host,api)){can=false;flat6();return}
    ran=true;const s=document.createElement('style');s.textContent='#nav #home{order:-1}';window[name].now.host.shadowRoot.append(s);wait.remove();
   }).catch(e=>{console.warn(e);if(over)return;try{window[name]?.close()}catch{}end();gone(e)});
  };
  // warm() fetches the file early.
  const first6=()=>open6(0);first6.warm=()=>{fetch6().catch(()=>{})};return first6;
 };
 // How many trophies are still to win before the last surprise. It is fetched early once there are none.
 const moon6=plus.moonLeft=()=>{const n=plus.moon?plus.moon.left():99;if(!n)plus.moon.warm();return n};
 plus.part6=()=>now6;
}
