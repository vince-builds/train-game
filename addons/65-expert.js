/* Expert, the fourth choice next to Easy, Medium and Hard. This file draws it: padlocks on arrows that wait,
   and stations that blink and then swap colours. The rules are in rules/expert.blood, and the stars are the fourth
   list in each player's save, so the stars from before are never touched.
   Its button is in the HARD list near the top of index.html. Letters, Numbers and Two players use Hard instead. */
{
 const INTRO=['Here come lots of trains!','The arrows lock when a train goes over!','Watch out, stations can swap colours!','How many trains can you bring home?'],RING=2*Math.PI*46;
 plus.css(`.nhard{grid-template-columns:repeat(4,minmax(0,1fr))!important;width:min(520px,100%)!important}#level2{grid-template-columns:repeat(4,minmax(0,1fr))}
@media(max-width:640px){.nhard button{font-size:16px}#level2 button{font-size:15px;padding:0}}
.lk{display:none;pointer-events:none}.locked .lk{display:inline}.locked .arm{opacity:.4}.locked .plate{stroke:#c9bcc0}
.swp{transform-box:fill-box;transform-origin:center;animation:swpw .3s ease-in-out infinite alternate}.swp>rect:nth-child(2){animation:swpb .3s steps(1) infinite alternate}@keyframes swpw{from{transform:rotate(-6deg) scale(1.05)}to{transform:rotate(6deg) scale(1.05)}}@keyframes swpb{0%{fill:#fff}50%{fill:#ffd23f}}
#swap2{pointer-events:none;animation:ghost .4s ease-in-out infinite alternate}@media(prefers-reduced-motion:reduce){.swp{animation:none}.swp>rect:nth-child(2){animation-duration:.8s}}`);
 const on2=()=>diff===3&&!mode&&!!G;
 let locks=[],warned='',swaps=0,told=false;
 // Written always, and spoken only when there is a recording, never by the device's own voice.
 const tell=t=>{if(plus.narrator?.pieces(t))return say(t);$('note').textContent=t;$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),4200)};
 {const was=reset;reset=function(){was();told=false;swaps=0;if(on2())R.yard_expert(mem,lv%4)}}
 {const was=play;play=function(l,from,m='',s=0){was(l,from,m,s);if(on2()&&!from)tell(INTRO[l%4])}}
 {const was=draw;draw=function(){was();locks=[];warned='';if(!on2()||lv%4<1)return;
  G.sw.forEach((n,i)=>{const g=document.createElementNS(NS,'g');g.setAttribute('class','lk');
   g.innerHTML=`<circle r="46" fill="none" stroke="#2a1520" stroke-width="13"/><circle r="46" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="7"/><circle class="fil" r="46" fill="none" stroke="#5fdc78" stroke-width="7" stroke-dasharray="0 999" transform="rotate(-90)"/><g class="pad" transform="translate(31 -31)"><g><circle r="22" fill="#fff" stroke="#2a1520" stroke-width="4"/><path d="M-6 -2V-6A6 6 0 0 1 6 -6V-2" fill="none" stroke="#2a1520" stroke-width="4"/><rect x="-10" y="-3" width="20" height="15" rx="3.500" fill="#ffb91f" stroke="#2a1520" stroke-width="3"/><circle cy="4" r="2.400" fill="#2a1520"/></g></g>`;
   $('s'+i).append(g);locks[i]={el:$('s'+i),ring:g.querySelector('.fil'),pad:g.querySelector('.pad').firstChild,on:false}});guard()}}
 function guard(){
  G.sw.forEach((n,i)=>{const k=locks[i];if(!k)return;const v=R.yard_lock(mem,n.i);
   if(v>0!==k.on){k.on=v>0;k.el.classList.toggle('locked',k.on);if(k.on)plus.strike(700,.018,.05,0,'wood')}
   if(k.on)k.ring.setAttribute('stroke-dasharray',`${((1-v)*RING).toFixed(1)} 999`)});
 }
 /* ---- Two stations change places ---- */
 const spot2=c=>G.st.find(n=>n.s===c);
 function warn(){
  const a=R.yard_swap(mem,0),b=R.yard_swap(mem,1),k=a?`${a} ${b}`:'';if(k===warned)return;
  document.querySelectorAll('#map .swp').forEach(e=>e.classList.remove('swp'));$('swap2')?.remove();warned=k;if(!k)return;
  for(const c of[a-1,b-1])$('h'+c)?.classList.add('swp');
  // An arrow with two heads, on the side of the stations where there are no tracks.
  const[p,q]=[pt(spot2(a-1)),pt(spot2(b-1))].sort((u,v)=>tall?u[0]-v[0]:u[1]-v[1]),d=tall?`M${p[0]} ${p[1]+44}C${p[0]} ${p[1]+92} ${q[0]} ${q[1]+92} ${q[0]} ${q[1]+44}`:`M${p[0]+44} ${p[1]}C${p[0]+92} ${p[1]} ${q[0]+92} ${q[1]} ${q[0]+44} ${q[1]}`,
   head=([x,y])=>tall?`M${x-13} ${y+58}L${x} ${y+42}L${x+13} ${y+58}`:`M${x+58} ${y-13}L${x+42} ${y}L${x+58} ${y+13}`,g=document.createElementNS(NS,'g');
  g.id='swap2';g.innerHTML=[['#2a1520',17],['#ffd23f',9]].map(([c,w])=>`<path d="${d+head(p)+head(q)}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`).join('');$('party').before(g);
  [0,.7,1.4].forEach((t,i)=>plus.strike(i%2?784:988,.035,1.1,t));tell('Look, two stations are swapping!');
 }
 function change(){
  const n=R.yard_swaps(mem);if(n===swaps)return;swaps=n;const moved=G.st.filter(q=>R.yard_node_station(mem,q.i)!==q.s);if(moved.length!==2)return;
  const[a,b]=moved,els=moved.map(q=>$('h'+q.s).parentNode),f=G.folk[a.s];G.folk[a.s]=G.folk[b.s];G.folk[b.s]=f;[a.s,b.s]=[b.s,a.s];
  moved.forEach((q,i)=>{const t=document.createElementNS(NS,'g');t.innerHTML=station(q);const e=t.firstElementChild;els[i].replaceWith(e);if(!calm.matches)e.firstElementChild.animate([{transform:'scale(.6)'},{transform:'scale(1.25)'},{transform:'scale(1)'}],{duration:450,easing:'ease-out'})});
  G.sw.forEach((_,i)=>show(i));plus.knock();
 }
 {const was=step;step=function(dt){was(dt);if(!on2())return;guard();change();warn()}}
 {const was=flip;flip=function(i){
  if(on2()&&G.run&&G.sw[i]&&R.yard_lock(mem,G.sw[i].i)>0){plus.strike(260,.05,.08,0,'wood');if(!calm.matches)locks[i]?.pad.animate([0,-14,14,-8,0].map(r=>({transform:`rotate(${r}deg)`})),{duration:320});if(!told){told=true;tell('That arrow is locked for a moment.')}return}
  was(i)}}
 plus.add({id:'expert',name:'Expert'});
}
