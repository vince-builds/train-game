/* Drive the train is now the 3D explorer: eleven lands joined by one railway, with places and hidden friends to find.
   It is a file of its own beside index.html, explorer.js, fetched the first time it is wanted. This opens it, gives it the
   game's sounds and voice, and keeps what each player has found with everything else in the save, as `explorer`.
   The Drive the train from before is still here, untouched, and opens only where 3D cannot be shown.
   To go back to it for good: delete this file, explorer.js, rules/explorer.blood and rules/explorer_tests.blood, then build. */
{
 const flat=ride,PAINT=['#d3203a','#1765bd','#ffc814','#7a3aa3','#f26a1b','#f4f1ea','#33373f'];let now5=null,file=null,none=false;
 plus.css(`#hoste{position:fixed;inset:0;z-index:60;background:#3b9fd6}#waite{position:fixed;inset:0;z-index:61;display:grid;place-content:center;justify-items:center;gap:22px;padding:20px;background:#3b9fd6;color:#fff;font-size:clamp(25px,5vmin,40px);font-weight:800;line-height:1.15;text-align:center;text-shadow:0 2px 0 #0004}#waite svg{width:min(230px,50vw);height:auto}#waite button{min-height:60px;padding:0 28px;font-size:24px}`);
 // The house comes first, as everywhere else. On an upright tablet the words go under the map.
 const LOOK5='#nav #home{order:-1}@media(min-width:561px) and (max-width:900px) and (orientation:portrait){#say{top:238px;max-width:92vw;width:max-content}}';
 const fetch5=()=>file||=new Promise((ok,no)=>{if(window.RayExplorer)return ok();const s=document.createElement('script'),fail=()=>{clearTimeout(t);file=null;s.remove();no(Error('explorer.js'))},t=setTimeout(fail,30000);s.src='explorer.js';s.onload=()=>{clearTimeout(t);window.RayExplorer?ok():fail()};s.onerror=fail;document.head.append(s)});
 const still5=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};
 // The game's own keys rest while it is open. It hears keys first, so its own still work.
 document.addEventListener('keydown',e=>{if(!now5)return;if(now5.wait.isConnected&&e.key==='Escape')now5.end();if(!now5||!now5.host.contains(e.target))e.stopPropagation()},true);
 function explore(){
  if(now5)return;const was=[mood,air],from=document.activeElement,host=document.createElement('div'),wait=document.createElement('div');let over=false;
  $('note').classList.remove('on');plus.narrator?.say('');host.id='hoste';wait.id='waite';wait.setAttribute('role','status');wait.innerHTML=`<svg viewBox="-33 -20 78 40" aria-hidden="true">${engine(COL[mine])}</svg><span>Getting the train ready\u2026</span><button>Back</button>`;
  const end=()=>{if(over)return;over=true;now5=null;plus.narrator?.say('');wait.remove();host.remove();still5(false);tune(...was);from?.focus?.({preventScroll:true})};
  now5={host,wait,end};document.body.append(wait);still5(true);tune(0,-1);wait.lastChild.onclick=()=>{plus.knock();end()};host.addEventListener('pointerdown',wake,true);
  const old=()=>{if(over)return;end();flat()},api={
   load:()=>JSON.parse(JSON.stringify(expl)),save:o=>{if(over)return;expl=readExplorer(o);save()},
   // Only lines with a recording are spoken. No words means: be quiet.
   talk:t=>{if(over)return;if(plus.narrator?.pieces(t))talk(t);else plus.narrator?.say('')},
   // The whistle is the one this train has from the workshop.
   toot:()=>hoot(look[mine]),knock:plus.knock,clunk:plus.clunk,good:plus.good,hooray:plus.hooray,strike:plus.strike,air:plus.air,chuff:b=>roll(b,look[mine]),kind:look[mine].kind,kinds:look.map(s=>s.kind),brakes,cry,prize:plus.prize,meet,
   whistles:()=>plus.whistles?.far()||[],whistle:i=>plus.whistles?.takeFar(i),
   calm:calm.matches,color:PAINT[mine],
   // This train's upgrades from the workshop, each from 0 to 1. Three levels is the most.
   ups:boosts[mine].slice(),look:JSON.parse(JSON.stringify(look[mine])),mine,sidePic:v=>SIDE9[v]?.[1]||'',up:{engine:boosts[mine][0]/3,magnet:boosts[mine][1]/3,springs:boosts[mine][2]/3},done:why=>why==='no3d'?old():end(),notes:plus.words?.notes,moon:{left:()=>plus.moonLeft()},space:()=>{end();plus.moon?.go()},home:()=>{end();plus.screens2.menu()}};
  // Let the words be drawn first: making the world takes a moment.
  fetch5().then(()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60)))).then(()=>{
   if(over)return;document.body.append(host);if(!window.RayExplorer.open(host,api)){none=true;old();return}
   const s=document.createElement('style');s.textContent=LOOK5;window.RayExplorer.now.host.shadowRoot.append(s);wait.remove();
  }).catch(e=>{console.warn(e);old()});
 }
 ride=function(){none?flat():explore()};
 plus.add({id:'explorer',name:'Drive the train'});
 plus.explorer={get now(){return now5},flat,open:explore,get none(){return none}};
}
