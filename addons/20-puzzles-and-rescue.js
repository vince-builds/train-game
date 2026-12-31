/* Track puzzles and Rescue train, both in More games. Each is a file of its own beside index.html, puzzles.js and rescue.js,
   fetched the first time its tile is tapped. They draw their own screens; this opens them, gives them the game's sounds and
   voice, and keeps each player's progress with everything else in the save.
   To remove for good: delete this file, puzzles.js, rescue.js, and the four puzzles and rescue files in rules/, then build. */
{
 const GAMES={puzzles:{name:'Track puzzles',part:'RayPuzzles',get:()=>puzz,put:o=>{puzz={stars:{...o.stars}}}},rescue:{name:'Rescue train',part:'RayRescue',get:()=>resq,put:o=>{resq={points:o.points|0,done:o.done|0}}}},asked={};
 let now2=null;
 plus.css(`#hostp{position:fixed;inset:0;z-index:60;background:#d9a35a;--floor:url(${new URL('pics/floor.webp',document.baseURI).href})}#waitp{position:fixed;inset:0;z-index:61;display:grid;place-content:center;justify-items:center;gap:22px;padding:20px;background:#d9a35a;color:#3a1f14;font-size:clamp(25px,5vmin,40px);font-weight:800;line-height:1.15;text-align:center;animation:waitp .2s .25s backwards}@keyframes waitp{from{opacity:0}}#waitp button{min-height:60px;padding:0 28px;font-size:24px}`);
 // Their house and Back buttons look like the ones in the game's own bar, stand in the same places, and work also when a card is up.
 const LOOK=`header{position:relative;z-index:2;gap:14px;padding:8px 14px}header button{height:48px;border-radius:14px}header #home{order:-1;width:54px;min-width:54px;padding:0;background:#ffd23f;color:#2a1520}header #home:hover{background:#ffdc66}header #home svg{width:30px;height:30px}@media(max-width:640px){header{gap:8px;padding-inline:10px}header #home,header #back{width:48px;min-width:48px;padding:0}header #back b{display:none}}@media(max-width:420px){header h1{font-size:17px;line-height:1.05;white-space:normal}}
@media(max-height:430px){.card{gap:4px 20px;padding:8px 22px}.card h2{font-size:24px}#bd{width:92px}.card ul{gap:0;font-size:17px}.card li svg{width:28px;height:28px}.card button{min-height:50px}}@media(max-width:420px){.pack main{grid-template-rows:minmax(0,1.45fr) minmax(0,1fr)}.calls section{padding:4px 10px}.calls h2 button{height:44px}.calls div canvas{min-height:0;height:min(100%,110px)}.calls div p{font-size:15.5px;line-height:1.1}}`; // The last line gives small phones a little more room.
 const fetch2=k=>asked[k]||=new Promise((ok,no)=>{const w=GAMES[k].part;if(window[w])return ok();const s=document.createElement('script'),fail=()=>{clearTimeout(t);asked[k]=null;s.remove();no(Error(k+'.js'))},t=setTimeout(fail,30000);s.src=k+'.js';s.onload=()=>{clearTimeout(t);window[w]?ok():fail()};s.onerror=fail;document.head.append(s)});
 const still2=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};
 addEventListener('keydown',e=>{if(now2&&e.key!=='Escape')e.stopImmediatePropagation();else if(now2?.wait.isConnected){e.stopImmediatePropagation();now2.end()}},true);
 function open2(k){
  if(now2)return;const g=GAMES[k],was=[mood,air],from=document.activeElement,host=document.createElement('div'),wait=document.createElement('div');let over=false;
  $('note').classList.remove('on');plus.narrator?.say('');host.id='hostp';wait.id='waitp';wait.setAttribute('role','status');wait.innerHTML=`<span>Getting ${g.name} ready…</span><button>Back</button>`;
  const end=(words='')=>{if(over)return;over=true;now2=null;plus.narrator?.say('');wait.remove();host.remove();still2(false);tune(...was);const b=document.querySelector(`#nmoreg [data-plus=${k}]`)||from;b?.focus?.({preventScroll:true});if(words){$('note').textContent=words;$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),4200)}};
  now2={k,host,wait,end};document.body.append(wait);still2(true);tune(.3,-1);wait.lastChild.onclick=()=>{plus.knock();end()};host.addEventListener('pointerdown',wake,true);
  const me=()=>!over,api={load:()=>JSON.parse(JSON.stringify(g.get())),save:o=>{g.put(o);save()},
   // Only lines with a recording are spoken. No words means: be quiet.
   talk:t=>{if(!me())return;if(plus.narrator?.pieces(t))talk(t);else plus.narrator?.say('')},
   knock:plus.knock,clunk:plus.clunk,good:plus.good,hooray:plus.hooray,strike:plus.strike,air:plus.air,chuff,toot,kind:look[mine].kind,brakes,prize:plus.prize,meet,calm:calm.matches,
   done:()=>end(),home:()=>{end();plus.screens2.menu()}};
  fetch2(k).then(()=>{if(over)return;document.body.append(host);const w=window[g.part];if(!w.open(host,api)){end(`${g.name} can't open on this tablet.`);return}const s=document.createElement('style');s.textContent=LOOK;w.now.root.append(s);wait.remove();w.now.root.querySelector('#back')?.focus({preventScroll:true})}).catch(e=>{console.warn(e);end(`${g.name} is not here just now. Try again soon!`)});
 }
 for(const k in GAMES){plus.tile({id:k,name:GAMES[k].name,go:()=>open2(k),svg:()=>`<svg viewBox="0 0 100 80" aria-hidden="true"><image href="pics/g-${k}.webp" width="100" height="80"/></svg>`});plus.add({id:k,name:GAMES[k].name})}
 plus.parts={get now(){return now2}};
}
