/* Special trains to win, and trophies for the biggest things anybody can do in this game, each with a surprise show.
   The 3D pictures of the trains are in kinds.js (inside garage.js, explorer.js, railway.js and builder.js); the flat ones are beside the other trains in index.html.
   What was won is kept in the save, in `bank.prize`: k10 to k16 are trains, t1 to t13 trophies (t14 is in 94-night.js). Once won, always won.
   Players from before this was here (`bank.old`) keep every train that was free then. New players win three of those back early.
   Needs 90-rewards.js, which hands the prizes over. */
{
 const cnt3=o=>Object.values(o||{}).filter(Boolean).length;
 /* ---- what each train takes ---- */
 const rw=plus.rewards,gold9=()=>rw.GAMES.filter(g=>Math.max(rw.badgeOf(g),bank.badge[g.id]||0)>2).length,mech9=()=>Object.values(bank.mech).reduce((a,n)=>a+n,0),tot=()=>rw.total();
 // The levels of a train's upgrades that were bought with gears. Those from a secret word (97-secret-words.js) win nothing.
 const own9=i=>boosts[i].map((n,j)=>Math.max(0,n-(bank.free.u[i+'-'+j]||0))),best9=f=>Math.max(...boosts.map((_,i)=>f(own9(i)))),sum9=b=>b.reduce((a,n)=>a+n,0);
 // id: [words, how many now, how many it takes]
 const TAKE={6:['Win 5 stars',tot,5],8:['Win 15 stars',tot,15],9:['Win 30 stars',tot,30],
  10:['Buy Faster engine 3 times',()=>best9(b=>b[0]),3],13:['Win 50 stars',tot,50],14:['Win 15 Mechanic stars',mech9,15],11:['Win 120 stars',tot,120],16:['Visit all 11 lands',()=>cnt3(expl.lands),11],12:['Win 6 gold stickers',gold9,6],15:['Win 12 gold stickers',gold9,12]};
 // won9: won for good. has9: also one from a secret word, which can still be won properly later, with its present.
 const won9=k=>!TAKE[k]||k<10&&bank.old||bank.prize['k'+k],has9=k=>won9(k)||plus.words?.gives(+k);
 kindOk=v=>!!has9(v);
 {const was=lockWords;lockWords=(p,v)=>p==='kind'&&TAKE[v]?TAKE[v][0]:was(p,v)}
 const far9=([,f,n])=>`${Math.min(n,f())} of ${n}`;

 /* ---- the trophies. pic is about 22 across; show says which surprise it has ---- */
 const g9=`stroke="${INK}" stroke-width="1.300" stroke-linejoin="round" stroke-linecap="round"`,zooN=33;
 const TRO=[
  {n:'Map master',w:'3 stars at every stop',f:()=>Math.max(...won.map(w=>{let n=0;for(let l=0;l<LEVELS;l++)if(l%4<3&&w[l]>2)n++;return n})),at:33,show:'parade',a:`<path d="M-9 -6L-3 -8L3 -6L9 -8V6L3 8L-3 6L-9 8Z" fill="#8fe3a8" ${g9}/><path d="M-6 3Q-2 -5 1 0T7 -4" fill="none" stroke="#d3203a" stroke-width="2"/>`},
  {n:'World explorer',w:'Find all 22 places',f:()=>cnt3(expl.places),at:22,show:'fire',a:`<circle r="9" fill="#4aa3e0" ${g9}/><path d="M-6 -4Q-2 -8 1 -6Q2 -2 -2 -1Q-3 3 -6 1ZM3 1Q8 0 6 5Q3 8 2 6Z" fill="#5fc46a"/>`},
  {n:'Best friend',w:'Take all 11 friends home',f:()=>{let n=0;for(let i=0;i<11;i++)if(expl.happy?.[i])n++;return n},at:11,show:'zoo',a:`<path transform="scale(.8)" d="M0 11Q-14 1 -10 -6Q-5 -12 0 -5Q5 -12 10 -6Q14 1 0 11Z" fill="#ff5c8a" ${g9}/>`},
  {n:'Gold finder',w:'Find 33 bars of gold',f:()=>cnt3(expl.gold),at:33,show:'gold',a:`<path d="M-10 6L-7 -3H3L6 6Z" fill="#ffc933" ${g9}/><path d="M-3 -3L-1 -9H7L10 -3Z" fill="#ffd966" ${g9}/>`},
  {n:'Whistle finder',w:'Find every golden whistle',f:()=>plus.whistles?.count||0,at:plus.whistles?.total||78,show:'fire',a:`<path d="M-9 -4H9V0H3Q3 7 -3 7T-9 1Z" fill="#ffc933" ${g9}/><circle cx="-3" cy="1.500" r="2.200" fill="#a8741a"/>`},
  {n:'Animal friend',w:'Meet all 33 animals',f:()=>cnt3(met),at:zooN,show:'zoo',a:`<g fill="#8a5a33" ${g9}><ellipse cy="4" rx="6" ry="5"/><circle cx="-7" cy="-3" r="2.600"/><circle cx="-2.500" cy="-7" r="2.600"/><circle cx="3" cy="-7" r="2.600"/><circle cx="7.500" cy="-3" r="2.600"/></g>`},
  {n:'Master mechanic',w:'3 stars for all 24 jobs',f:()=>Object.entries(bank.mech).filter(([i,n])=>+i<24&&n>2).length,at:24,show:'parade',a:`<g transform="scale(.82)">${COG}</g>`},
  {n:'Super train',w:'Fill the first three upgrades',f:()=>best9(b=>b[0]+b[1]+b[2]),at:9,show:'fire',a:`<path d="M-9 4Q-4 -8 9 -8Q8 4 -4 9L-4 4Z" fill="#ff7a2e" ${g9}/><circle cx="2" cy="-2" r="2.500" fill="#fff"/>`},
  {n:'Track builder',w:'3 stars in all 11 levels',f:()=>(rugs.lev?.stars||[]).filter(n=>n>2).length,at:11,show:'parade',a:`<path d="M-9 -5Q0 -9 9 -5M-9 4Q0 0 9 4" fill="none" stroke="#a5713a" stroke-width="2.600"/><path d="M-6 -8V4M0 -9V3M6 -8V4" stroke="#6b431d" stroke-width="2"/>`},
  {n:'House driver',w:'Every star on the big railway',f:()=>Math.min(1,bigr.rounds||0),at:1,show:'gold',a:`<path d="M-10 0L0 -9L10 0H7V8H-7V0Z" fill="#ffd966" ${g9}/><path d="M-2 8V3H3V8Z" fill="#8a5a33"/>`},
  {n:'Railway boss',w:'Win 750 stars',f:tot,at:750,show:'fire',a:`<path d="${starPath(10)}" fill="#ffd23f" ${g9}/>`},
  {n:'Train legend',w:'Win all the other trophies',f:()=>{let n=0;for(let i=1;i<14;i++)if(i!==12&&bank.prize['t'+i])n++;return n},at:12,show:'all',a:`<path d="M-10 7L-11 -6L-4 0L0 -10L4 0L11 -6L10 7Z" fill="#ffc933" ${g9}/><circle cy="3" r="2.200" fill="#d3203a"/>`}];
 TRO.push({n:'Sky train',w:'Fill all six upgrades for one train',f:()=>best9(sum9),at:18,show:'fire',a:`<path d="M0 6Q-3 -9 -11 -7Q-10 0 -6 2Q-6 6 0 7Q6 6 6 2Q10 0 11 -7Q3 -9 0 6Z" fill="#8fd6ff" ${g9}/><circle cy="5" r="3" fill="#ffd23f"/>`});
 const cup=(t,ok)=>`<svg viewBox="-27 -30 54 60" aria-hidden="true" ${ok?'':'style="filter:grayscale(1) brightness(.72);opacity:.5"'}><path d="M-17 -22H-24Q-25 -6 -13 -3M17 -22H24Q25 -6 13 -3" fill="none" stroke="${INK}" stroke-width="6"/><path d="M-17 -22H-24Q-25 -6 -13 -3M17 -22H24Q25 -6 13 -3" fill="none" stroke="#ffc933" stroke-width="3"/><path d="M-18 -26H18Q18 4 4 7V16H-4V7Q-18 4 -18 -26Z" fill="#ffc933" stroke="${INK}" stroke-width="2"/><path d="M-13 -23Q-13 -8 -8 0" fill="none" stroke="#fff3b0" stroke-width="3" stroke-linecap="round"/><path d="M-12 16H12V25H-12Z" fill="#8a5a33" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><g transform="translate(0 -12)scale(.86)"><circle r="12.500" fill="#fffbe9" stroke="${INK}" stroke-width="1"/><g transform="scale(.88)">${t.a}</g></g></svg>`;

 /* ---- handing them over: 90-rewards.js asks what is due ---- */
 const trainPic=k=>crop('-46 -22 92 44',engine(COL[mine],{...look[mine],kind:k,chimney:0,top:0,front:0}));
 plus.rewards.more=()=>{const out=[];for(const k in TAKE)if(!won9(+k)&&TAKE[k][1]()>=TAKE[k][2])out.push({k:'train',v:+k,id:'k'+k,n:KINDN[k],pic:()=>trainPic(+k),g:0});
  TRO.forEach((t,i)=>{if(!t.secret&&!bank.prize['t'+(i+1)]&&t.f()>=t.at)out.push({k:'cup',id:'t'+(i+1),n:t.n,pic:()=>cup(t,1),g:10,show:t.show})});return out};

 /* ---- the third page of the sticker book ---- */
 plus.rewards.page=()=>`<div id="tro9"><h3>Trains to win</h3><div class="row3">${[6,8,9,10,13,14,11,16,12,15].filter(k=>k>9||!bank.old).map(k=>{const ok=has9(k);return`<button data-k9="${k}" class="${ok?'':'no9'}" aria-label="${KINDN[k]}. ${ok?'You have it':TAKE[k][0]}">${trainPic(k)}<b>${KINDN[k]}</b><small>${won9(k)?'You have it!':ok?'You have it! Win it too:<br>'+far9(TAKE[k]):TAKE[k][0]+'<br>'+far9(TAKE[k])}</small></button>`}).join('')}</div><h3>Trophies</h3><div class="row3">${TRO.map((t,i)=>{const ok=bank.prize['t'+(i+1)];if(t.secret&&!ok)return`<button data-u9="${i}" aria-label="A secret trophy">${cup({a:`<text y="6.500" text-anchor="middle" font-size="19" font-weight="900" fill="${INK}">?</text>`})}<b>???</b><small>It is a secret!</small></button>`;return`<button data-u9="${i}" aria-label="${t.n}. ${ok?'Won. Tap for the show':t.w}">${cup(t,ok)}<b>${t.n}</b><small>${ok?'Tap for a surprise!':t.w+'<br>'+far9(['',t.f,t.at])}</small></button>`}).join('')}</div></div>`;
 plus.rewards.tap=e=>{const a=e.target.closest('[data-k9]'),b=e.target.closest('[data-u9]');if(!a&&!b)return false;wake();plus.knock();
  if(a){const k=+a.dataset.k9;if(has9(k)){look[mine].kind=k;save();plus.garage?plus.garage.open('dress','kind'):workshop()}else talk(`${TAKE[k][0]}!`)}
  else{const i=+b.dataset.u9,t=TRO[i];if(t.secret)bank.prize['t'+(i+1)]?t.go():talk(t.hint()||'It is a secret!');else if(bank.prize['t'+(i+1)])show9(t.show);else talk(`${t.w}!`)}return true};

 /* ---- the shows: a parade of every train, the animals, fireworks, or golden rain. A tap ends them. ---- */
 let show3=null;
 function show9(kind){
  if(show3)return;const host=document.createElement('button');host.id='show9';if(kind==='fire'||kind==='gold')host.className='sky9';host.setAttribute('aria-label','The show. Tap to stop');host.innerHTML='<canvas></canvas><div></div>';document.body.append(host);const cv=host.firstChild,c=cv.getContext('2d'),dv=host.lastChild,dpr=Math.min(devicePixelRatio||1,1.5),from=document.activeElement;
  let W=0,H=0;const fit=()=>{W=innerWidth;H=innerHeight;cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0)};fit();addEventListener('resize',fit);
  const all=kind==='all',LONG=all?24:13,P=[],F=[],ROW=[],R=Math.random,HU=['#ff5c5c','#ffd23f','#5fdc78','#5cc8ff','#c58bff','#ff86bd','#fff'];let t=0,last=0,raf=0,nf=.3,ng=0;
  const u=Math.min(W,H)/600;
  if(kind==='parade'||all)[10,13,14,11,15,12,16,0,4].forEach((k,i)=>{const ci=i%7,l=look[ci],was=l.kind;let s;try{l.kind=k;s=k>1?plus.engineK(ci,false,k):null}finally{l.kind=was}const e=document.createElement('div');e.className='car9';e.innerHTML=s?`<svg viewBox="-130 -170 260 190">${s}</svg>`:`<svg viewBox="-36 -24 74 48">${engine(COL[ci],{...l,kind:k})}</svg>`;dv.append(e);ROW.push({e,w:260*u+60})});
  if(kind==='zoo'||all){const a=mixUp([...Array(zooN).keys()]).slice(0,11);a.forEach((i,j)=>{const e=document.createElement('div');e.className='car9 hop9';e.style.setProperty('--d',`-${(j*.13)%0.6}s`);e.innerHTML=`<svg viewBox="-20 -28 40 40">${critter(15,i)}</svg>`;dv.append(e);ROW.push({e,w:120*u+50})})}
  const boom=()=>{const x=W*(.15+R()*.7),y=H*(.12+R()*.38),h=HU[R()*HU.length|0],h2=HU[R()*HU.length|0],n=64,ty=R()*3|0;for(let i=0;i<n;i++){const a=i/n*6.283,s=(ty===1?(i%2?1:.55):ty===2?.5+.5*Math.abs(Math.sin(a*2.5)):.35+R()*.7)*330*u;P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1.5+R()*.5,m:2,c:i%3?h:h2,r:4*u+1.2})}if(sound&&audio){gust('lowpass',190+R()*90,.6,.17,.004,.05,.5);gust('highpass',3800,.5,.014,.1,.25,.6,.12)}};
  plus.hooray();
  const step=now=>{raf=requestAnimationFrame(step);const dt=Math.min(.05,(now-last)/1000||.016);last=now;if(document.hidden)return;t+=dt;c.clearRect(0,0,W,H);
   if((kind==='fire'||all)&&t<LONG-2.2&&(nf-=dt)<0){nf=calm.matches?1.6:.4+R()*.4;const x=W*(.2+R()*.6);if(F.length<9)F.push(x);boom()}
   if((kind==='gold'||all&&t>9)&&t<LONG-2&&(ng-=dt)<0){ng=.045;P.push({x:R()*W,y:-20,vx:(R()-.5)*40,vy:(120+R()*120)*u,l:5,m:5,c:R()<.75?'#ffc933':'#fff3b0',r:(7+R()*9)*u+2,s:1,a:R()*6,g:60});if(sound&&audio&&R()<.16)plus.strike([784,880,1047,1175,1319,1568][R()*6|0],.02,.5)}
   for(let i=P.length-1;i>=0;i--){const p=P[i];p.l-=dt;if(p.l<0||p.y>H+40){P.splice(i,1);continue}p.vy+=(p.g??90)*u*dt;if(!p.s){p.vx*=1-dt*1.3;p.vy*=1-dt*1.1}p.x+=p.vx*dt;p.y+=p.vy*dt;c.globalAlpha=Math.min(1,p.l/p.m*2);c.fillStyle=p.c;c.beginPath();if(p.s){p.a+=dt*3;for(let j=0;j<10;j++){const a=p.a+j*.628,q=j%2?p.r*.45:p.r;c.lineTo(p.x+Math.cos(a)*q*Math.abs(Math.cos(p.a*.7)),p.y+Math.sin(a)*q)}}else{c.arc(p.x,p.y,p.r,0,7);c.strokeStyle=p.c;c.lineWidth=p.r*1.1;c.lineCap='round';c.moveTo(p.x,p.y);c.lineTo(p.x-p.vx*.11,p.y-p.vy*.11);c.stroke()}c.fill()}c.globalAlpha=1;
   for(const q of ROW)q.e.style.transform=`translateX(${q.px=q.x0+t*sp9}px)`;
   if(ROW.length?t>3&&ROW.every(q=>q.px>W)&&t>(all?16:0):t>LONG)end()};
  // One behind another, all at the same speed, from off the left side.
  let at9=0;for(const q of ROW){q.e.style.width=q.w+'px';at9+=q.w*1.04;q.x0=-at9;q.px=q.x0;q.e.style.transform=`translateX(${q.x0}px)`}const sp9=(W+at9)/(all?22:12);
  if(kind!=='fire'&&kind!=='gold')[700,2600].forEach(d=>setTimeout(()=>{if(show3)hoot(look[mine])},d));
  const end=()=>{if(!show3)return;show3=null;cancelAnimationFrame(raf);removeEventListener('resize',fit);host.remove();from?.focus?.({preventScroll:true})};
  show3={host,end,kind};host.onclick=end;host.focus({preventScroll:true});raf=requestAnimationFrame(step)}
 addEventListener('keydown',e=>{if(show3&&(e.key==='Escape')){e.stopImmediatePropagation();show3.end()}},true);
 plus.rewards.show=show9;plus.special={TAKE,TRO,cup,has:has9,won:won9,own:own9,pic:trainPic,show:show9,get on(){return show3}};
 // The star chip wears a crown once every trophy is won.
 {const was=plus.rewards.chip;plus.rewards.crown=()=>!!bank.prize.t12}
 plus.css(`#show9{position:fixed;inset:0;z-index:80;padding:0;border-radius:0;background:radial-gradient(circle at 50% 110%,#3c3f86,#12143a 75%);overflow:hidden;display:block}#show9:hover{background:radial-gradient(circle at 50% 110%,#3c3f86,#12143a 75%)}#show9 canvas{position:absolute;inset:0;width:100%;height:100%}#show9>div{position:absolute;left:0;bottom:12%;width:100%;height:0}#show9 .car9:not(.hop9){bottom:-10px}#show9>div:after{content:"";position:absolute;left:0;right:0;top:0;height:14px;background:repeating-linear-gradient(90deg,#8a5a33 0 16px,transparent 16px 34px),linear-gradient(#c7ced5,#c7ced5) 0 0/100% 5px no-repeat}#show9.sky9>div:after{display:none}.car9{position:absolute;left:0;bottom:0;will-change:transform}.car9 svg{display:block;width:100%;height:auto;overflow:visible;stroke:none;fill:initial}.hop9 svg{animation:hop9 .6s var(--d) ease-in-out infinite}@keyframes hop9{50%{transform:translateY(-22%) rotate(5deg)}}@media(prefers-reduced-motion:reduce){.hop9 svg{animation:none}}
#tro9 h3{margin:14px 4px 8px;font-size:clamp(22px,4vmin,30px)}#tro9 .row3{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:11px}#tro9 button{flex-direction:column;justify-content:flex-start;gap:2px;padding:9px 7px 10px;border-radius:20px;background:#fff;color:var(--ink);line-height:1.1}#tro9 button:hover{background:#fff3c4}#tro9 svg{width:100%;height:82px;stroke:none;fill:initial}#tro9 b{font-size:19px}#tro9 small{font-size:16px;font-weight:700}#tro9 .no9{position:relative;background:#f3eadb}#tro9 .no9 svg{opacity:.72}#tro9 .no9:after{content:'';position:absolute;right:9px;top:9px;width:30px;height:30px;border-radius:50%;background:#2a1520 url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M8 11V8a4 4 0 0 1 8 0v3' fill='none' stroke='%23fff' stroke-width='2.400'/%3E%3Crect x='6' y='11' width='12' height='8' rx='2' fill='%23ffd23f'/%3E%3C/svg%3E")}@media(max-width:480px){#tro9 .row3{grid-template-columns:1fr 1fr}#tro9 svg{height:70px}}`);
 plus.rewards.chip();plus.add({id:'special',name:'Special trains'});
}
