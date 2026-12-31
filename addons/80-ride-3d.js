/* Drive it in 3D: a button in Build a track that opens the railway on the board as a toy railway to drive.
   The 3D part is a file of its own, ride3d.js beside index.html, fetched the first time the button is tapped.
   It gets a copy of the railway, so nothing in the ride can change it. The builder and its trains stand still meanwhile.
   To remove for good: delete this file and ride3d.js, then build. */
{
 let riding=false,script=null,pulse=0;
 plus.css(`#ride3{position:absolute;right:12px;bottom:84px;display:flex;align-items:center;gap:8px;height:74px;padding:0 16px 0 10px;border:5px solid var(--ink);border-radius:22px;background:var(--signal);color:var(--ink);font-size:21px;line-height:1;text-align:left}#ride3:hover{background:#ffdc66}#ride3 svg{width:74px;height:46px;stroke:none;fill:initial}#ride3.look{animation:nbeat .9s ease-in-out 6}
@media(max-width:640px){#ride3{right:8px;bottom:72px;height:60px;border-width:4px;font-size:18px;padding:0 12px 0 6px}#ride3 svg{width:56px;height:36px}#ride3 span i{display:none}#ride3 span b{font-size:25px}}@media(max-height:520px){#ride3{height:56px;border-width:4px;bottom:80px;font-size:18px;padding:0 12px 0 6px}#ride3 svg{width:56px;height:36px}#ride3 span i{display:none}#ride3 span b{font-size:25px}}#ride3 i{font-style:normal}
#host3{position:fixed;inset:0;z-index:60;background:#c99a68}#wait3{position:fixed;inset:0;z-index:61;display:grid;place-content:center;justify-items:center;gap:22px;padding:20px;background:#c99a68;color:#3a1f14;font-size:clamp(25px,5vmin,40px);font-weight:800;line-height:1.15;text-align:center}#wait3 svg{width:min(230px,50vw);height:auto;animation:rock3 .9s ease-in-out infinite alternate}@keyframes rock3{from{transform:rotate(-3deg)}to{transform:rotate(3deg)}}#wait3 button{min-height:60px;padding:0 28px;font-size:24px}`);
 const pic3=()=>`<svg viewBox="-33 -20 78 40" aria-hidden="true">${engine(COL[cars2[0]?.c??0])}</svg>`;
 const b=document.createElement('button');b.id='ride3';b.setAttribute('aria-label','Drive it in 3D');$('lens').before(b);
 const paint3=()=>{b.innerHTML=pic3()+'<span><i>Drive it<br>in </i><b>3D</b></span>'};paint3();
 {const was=tools;tools=function(){was();paint3()}}
 // The builder waits, just as it is, while the ride is open.
 {const was=buildStep;buildStep=function(dt){if(!riding)was(dt)}}
 addEventListener('keydown',e=>{if(riding&&e.key!=='Escape')e.stopImmediatePropagation()},true);
 // A few written words that are never read out by the device's own voice.
 const note3=t=>{$('note').textContent=t;$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),4200)};
 const load3=()=>script||=new Promise((ok,no)=>{if(window.RayRide3D)return ok();const s=document.createElement('script'),t=setTimeout(()=>fail(),30000),fail=()=>{clearTimeout(t);script=null;s.remove();no(Error('ride3d.js'))};s.src='ride3d.js';s.onload=()=>{clearTimeout(t);window.RayRide3D?ok():fail()};s.onerror=fail;document.head.append(s)});
 const still=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};
 b.onclick=()=>{
  if(riding||!B)return;wake();b.classList.remove('look');if(!Object.keys(B.cells).length){say('Draw a railway with your finger!');return}
  plus.knock();keepIt();const land=JSON.parse(JSON.stringify(B)),mood2=.4;riding=true;let over=false;
  $('note').classList.remove('on');try{speechSynthesis.cancel()}catch{}
  const wait=document.createElement('div'),host=document.createElement('div');wait.id='wait3';host.id='host3';wait.setAttribute('role','status');wait.innerHTML=pic3()+'<span>Getting the train ready…</span><button>Back</button>';document.body.append(wait);still(true);tune(0,B.map);
  const end=(words='')=>{if(over)return;over=true;riding=false;wait.remove();host.remove();still(false);tune(mood2,B.map);paint3();b.focus({preventScroll:true});if(words)note3(words)};
  wait.lastChild.onclick=()=>{plus.knock();end()};
  const api={look,toot,chuff,brakes,cry,strike:plus.strike,knock:plus.knock,clunk:plus.clunk,
   // Only lines with a recording are spoken.
   talk:t=>{if(plus.narrator?.pieces(t))talk(t)},
   done:why=>{try{talk2()}catch{}end(why==='no3d'?"This tablet can't show the 3D ride. You can still build!":'')}},talk2=()=>{speechSynthesis.cancel()};
  // Let the words be drawn first: making the railway takes a moment.
  load3().then(()=>new Promise(r=>requestAnimationFrame(()=>setTimeout(r,60)))).then(()=>{if(over)return;document.body.append(host);const r=window.RayRide3D.open(host,land,api);if(r)wait.remove();else end("This tablet can't show the 3D ride. You can still build!")}).catch(()=>end('The 3D ride is not here just now. Try again soon!'));
 };
 {const was=openReady;openReady=function(i){was(i);b.classList.remove('look');void b.offsetWidth;b.classList.add('look');clearTimeout(pulse);pulse=setTimeout(()=>b.classList.remove('look'),5600)}}
 plus.add({id:'ride3d',name:'Drive it in 3D'});
 plus.ride3={get open(){return riding}};
}