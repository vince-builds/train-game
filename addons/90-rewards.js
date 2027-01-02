/* One set of rewards for the whole game. Every game's stars add up to one total, and the total wins train parts, railway jobs
   (twelve of them, from Engine cleaner to Railway boss) with a present for each, and gears. Each game also has three stickers
   of its own: a first one, a silver one and a gold one. The first one wins something for the roof of the trains.
   Nothing here keeps a second copy of the stars: the total is worked out from what each game already saves, so everything won
   before counts, and nothing can be lost. What it does keep is in each player's save as `bank`: which presents and stickers have
   been handed over, gears already paid, freight trains sent off, and the mechanic's stars.
   The sums are in rules/rewards.blood too, as a checked reference.
   To remove for good: delete this file and 91-garage.js, take the `bank` lines out of index.html and 40-carry.js, then build. */
{
 const cnt=o=>Object.values(o||{}).filter(Boolean).length,add9=o=>Object.values(o||{}).reduce((a,n)=>a+(n>0?+n:0),0),SMALL9=20;
 const st9=`stroke="${INK}" stroke-width="1.500" stroke-linejoin="round" stroke-linecap="round"`;
 // The whistles are kept by 71-hidden-whistles.js, for the whole tablet. There were 12 at first, and more later.
 let whist=()=>{if(plus.whistles?.list)return plus.whistles.list().length;try{const k=JSON.parse(localStorage.getItem('junction-whistles'));return Array.isArray(k)?k.length:cnt(k)}catch{return 0}};
 /* Letters, Numbers and Freight yard have more stops once the harder ones are in: scores.abc, scores.num and scores.freight, any length.
    The games, in the order of the sticker book. id, name, how many big stars it has given, how many of them each sticker takes,
    what goes on the roof, and its picture (about 22 across). Little stars picked up along a track count one for every twenty. */
 const GAMES9=[
  {id:'maps',n:'Train maps',s:()=>mapStars(),at:[3,30,90],top:'Green flag',a:`<path d="M-7 11V-10" stroke="#8a5a33" stroke-width="3" stroke-linecap="round"/><path d="M-6 -10H9L5 -5L9 0H-6Z" fill="#3fc27a" ${st9}/>`},
  {id:'world',n:'Explore the world',s:()=>cnt(expl.places)+cnt(expl.friends)+cnt(expl.happy)+(cnt(expl.stars)/SMALL9|0)+cnt(expl.gold)+cnt(expl.jobs),at:[5,20,45],top:'Globe',a:`<circle r="10" fill="#4aa3e0" ${st9}/><path d="M-7 -5Q-3 -9 1 -7Q2 -3 -2 -1Q-3 3 -6 2Q-9 -1 -7 -5ZM3 1Q8 -1 8 3Q6 8 2 8Q1 4 3 1Z" fill="#5fc46a"/>`},
  {id:'rail',n:'Ray’s big railway',s:()=>(bigr.rounds||0)*3+(cnt(bigr.got)/SMALL9|0)+cnt(bigr.gold)+cnt(bigr.jobs),at:[1,3,9],top:'Lantern',a:`<path d="M-5 -7Q0 -14 5 -7" fill="none" ${st9}/><path d="M-7 -6H7L5 -3V7H-5V-3Z" fill="#fff1a8" ${st9}/><path d="M-7 7H7V10H-7Z" fill="#d3203a" ${st9}/><circle cy="2" r="2.600" fill="#ff9d2e"/>`},
  {id:'build',n:'Build a track',s:()=>add9(rugs.lev?.stars),at:[3,15,45],top:'Little house',a:`<path d="M-7 0H7V10H-7Z" fill="#fff3d6" ${st9}/><path d="M-11 1L0 -10L11 1Z" fill="#d9432f" ${st9}/><path d="M-2 4H3V10H-2Z" fill="#6b3f1f"/>`},
  {id:'puzzles',n:'Track puzzles',s:()=>add9(puzz.stars),at:[3,40,150],top:'Puzzle piece',a:`<path d="M-9 -7H-3Q-5 -12 0 -12T3 -7H9V-1Q13 -3 13 1.500T9 4V10H-9V4Q-5 5 -5 1.500T-9 -1Z" fill="#a66bdb" ${st9}/>`},
  {id:'rescue',n:'Rescue train',s:()=>resq.points||0,at:[3,24,75],top:'Rescue light',a:`<path d="M-7 6V0A7 7 0 0 1 7 0V6Z" fill="#3aa0ff" ${st9}/><path d="M-10 6H10V10H-10Z" fill="#33373d" ${st9}/><path d="M-3 1A3.500 3.500 0 0 1 0 -3" stroke="#fff" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-10 -6L-13 -9M0 -10V-14M10 -6L13 -9" stroke="#3aa0ff" stroke-width="2.500" stroke-linecap="round"/>`},
  {id:'abc',n:'Letters',s:()=>add9(scores.abc),at:[3,15,45],top:'Letter block',a:`<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#ffd23f" ${st9}/><text y="1" style="font-size:15px" fill="#d3203a">A</text>`},
  {id:'num',n:'Numbers',s:()=>add9(scores.num),at:[3,15,45],top:'Number block',a:`<rect x="-9" y="-9" width="18" height="18" rx="3" fill="#8fd3f4" ${st9}/><text y="1" style="font-size:15px" fill="#1c4f8f">3</text>`},
  {id:'two',n:'Two players',s:()=>add9(scores.two),at:[2,9,18],top:'Two balloons',a:`<path d="M-4 0L0 11L5 -1" fill="none" ${st9}/><ellipse cx="-5" cy="-4" rx="5.500" ry="6.500" fill="#ff86bd" ${st9}/><ellipse cx="6" cy="-5" rx="5.500" ry="6.500" fill="#5cc8ff" ${st9}/>`},
  {id:'freight',n:'Freight yard',s:()=>Math.max(bank.freight,add9(scores.freight)),at:[2,10,30],top:'Crate',a:`<rect x="-10" y="-8" width="20" height="17" rx="2" fill="#d99a57" ${st9}/><path d="M-10 -3H10M-10 4H10M-8 9L8 -8" stroke="#8a5a33" stroke-width="2"/>`},
  {id:'mech',n:'Mechanic',s:()=>add9(bank.mech),at:[3,18,45],top:'Big cog',a:`<g>${COG}</g>`},
  {id:'whistle',n:'Golden whistles',s:()=>whist(),free:1,at:(plus.whistles?.total||12)>12?[1,20,60]:[1,6,12],top:'Golden bell',a:`<path d="M-9 7Q-6 4 -6 -2A6 6 0 0 1 6 -2Q6 4 9 7Z" fill="#ffc933" ${st9}/><circle cy="9" r="2.400" fill="#c98a12" ${st9}/><path d="M0 -8V-11" ${st9}/>`}];
 // The jobs: how many stars each takes. Each one after the first brings new pictures for the trains' sides, and gears.
 const JOBS9=[['Engine cleaner',0],['Coal helper',10],['Fireman',25],['Signal helper',50],['Train guard',80],['Train driver',120],['Express driver',170],['Mountain driver',230],['Station chief',300],['Railway builder',400],['Chief engineer',550],['Railway boss',750]];
 const jobOf=n=>{let r=0;JOBS9.forEach((j,i)=>{if(n>=j[1])r=i});return r},giftGears=i=>i?1+Math.ceil(i/2):0,PER=5;
 const badgeOf=(g,n=g.s())=>g.at.filter(a=>n>=a).length;
 const total9=()=>GAMES9.reduce((a,g)=>a+(g.free?0:g.s()),0);
 allStars=total9;
 // The roof is won by a sticker, and stays won. The sides are won by a job.
 roofOk=v=>!v||(bank.badge[GAMES9[v-1].id]||0)>0||badgeOf(GAMES9[v-1])>0;sideAt=v=>v<12?JOBS9[v]?.[1]||0:0;
 lockWords=(p,v)=>p==='top'&&v<13?`Win it in ${GAMES9[v-1].n}`:null;
 TOP9.push(...GAMES9.map(g=>[g.top,g.a]));TOP9.push(...TOPX);PARTS.find(p=>p[0]==='top')[2].push(...GAMES9.map(g=>g.top),...TOPX.map(t=>t[0]));

 /* ---- Handing things over. Looks once a second, and only on the menus, so nothing ever interrupts a game. ---- */
 const quiet9=['nmenu','nmore','nmaps','nland','ndrive','book'];let wait9=1,pop9=null;
 const free9=()=>!pop9&&!plus.parts?.now&&!plus.part6?.()&&!plus.explorer?.now&&$('veil').hidden&&quiet9.some(i=>$(i)&&!$(i).hidden);
 // What is owed: a present for each new job, the best new sticker of each game, and gears for stars.
 function owed(){
  const n=total9(),j=jobOf(n),out=[];
  const pay=Math.max(0,(n/PER|0)-bank.paid);
  const jobs=[];for(let i=bank.job+1;i<=j;i++)jobs.push(i);
  if(jobs.length)out.push({k:'job',jobs,pay});
  for(const g of GAMES9){const b=badgeOf(g);if(b>(bank.badge[g.id]||0))out.push({k:'badge',g,b,first:!bank.badge[g.id]})}
  out.push(...(plus.rewards?.more?.()||[]));
  return{out,pay};
 }
 function check9(){
  const{out,pay}=owed();
  if(!out.length){if(pay){bank.paid+=pay;plus.prize(pay);chip9();float9(pay)}return}
  // A lot at once, as on the very first day: one present with everything in it.
  if(out.length>2)return present({k:'all',out,pay});present({...out[0],pay:out[0].k==='job'?pay:0});
 }
 const cog9=(z=1)=>`<svg viewBox="-13 -13 26 26" aria-hidden="true" class="cog9">${COG}</svg>`,ring9=['#c98a4b','#cfd8de','#ffc933'],WORD=['Sticker','Silver sticker','Gold sticker'];
 // A sticker: the game's picture on a round of bronze, silver or gold.
 const sticker9=(g,b)=>`<svg viewBox="-24 -24 48 48" aria-hidden="true"><circle r="22" fill="#fff"/><circle r="19.500" fill="${b?ring9[b-1]:'#ddd3d6'}" ${b?`stroke="${INK}" stroke-width="1.200"`:''}/><circle r="15" fill="${b?'#fffbe9':'#eee6e8'}"/><g ${b?'':'style="filter:brightness(0);opacity:.2"'}>${g.a}</g>${b>1?`<path transform="translate(13 -13)" d="${starPath(6)}" fill="${b>2?'#ffd23f':'#fff'}" stroke="${INK}" stroke-width="1"/>`:''}</svg>`;
 const side9=v=>crop('-27 -18 56 36',coach(COL[mine],{...look[mine],car:0,lights:0,side:v})),roof9=v=>crop('-33 -20 78 40',engine(COL[mine],{...look[mine],top:v}));
 function float9(n){if(calm.matches)return;const e=document.createElement('div');e.className='float9';e.innerHTML=`+${n}${cog9()}`;$('yard').append(e);setTimeout(()=>e.remove(),2000);plus.strike(784,.04,.6);plus.strike(1047,.04,.8,.12)}
 const q9=o=>(o.k==='all'?o.out.find(q=>q.k==='train')||o.out[0]:o).k;
 function present(o){
  pop9=o;const host=document.createElement('div');host.id='gift9';host.setAttribute('role','dialog');host.setAttribute('aria-label','A present');
  const back=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};back(true);
  host.innerHTML=`<div class="card9"><h2>${o.k==='badge'?'A new sticker!':o.k==='train'?'A new train!':o.k==='cup'?'A trophy!':'A present for you!'}</h2><button class="box9" aria-label="Open the present"><svg viewBox="-60 -62 120 116"><g class="lid9"><path d="M0 -34C-10 -58 -34 -56 -30 -42Q-26 -34 0 -34C10 -58 34 -56 30 -42Q26 -34 0 -34Z" fill="#ffd23f" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="-50" y="-36" width="100" height="24" rx="6" fill="#e8433c" stroke="${INK}" stroke-width="4"/><rect x="-10" y="-36" width="20" height="24" fill="#ffd23f"/></g><rect x="-44" y="-12" width="88" height="60" rx="6" fill="#d3203a" stroke="${INK}" stroke-width="4"/><rect x="-10" y="-10" width="20" height="56" fill="#ffd23f"/></svg></button><p>Tap to open it!</p></div>`;
  document.body.append(host);talk(o.k==='badge'?'A new sticker!':o.k==='train'?'You won a new train!':o.k==='cup'?'You won a trophy!':'A present for you!');plus.good();host.querySelector('button').focus({preventScroll:true});
  host.querySelector('.box9').onclick=()=>{
   wake();let g=0;const show=[];
   for(const q of o.k==='all'?o.out:[o]){
    if(q.k==='job'){const top=q.jobs.at(-1);for(const i of q.jobs){g+=giftGears(i)}show.unshift(`<div class="wide9"><b>${JOBS9[top][0]}!</b><small>Your new railway job</small></div>`,...q.jobs.map(i=>`<div>${side9(i)}<small>${SIDE9[i][0]}</small></div>`));bank.job=Math.max(bank.job,top)}
    else if(q.k==='train'||q.k==='cup'){show.unshift(`<div class="big9">${q.pic()}<small>${q.n}</small></div>`);g+=q.g;bank.prize[q.id]=1}
    else{if(!q.first||o.k==='badge')show.push(`<div>${sticker9(q.g,q.b)}<small>${q.g.n}</small></div>`);if(q.first)show.push(`<div>${roof9(GAMES9.indexOf(q.g)+1)}<small>${q.g.top}</small></div>`);g+=q.b>1?q.b:0;bank.badge[q.g.id]=q.b}
   }
   bank.paid+=o.pay||0;g+=o.pay||0;if(g){show.push(`<div>${cog9()}<small>${g} ${g===1?'gear':'gears'}</small></div>`);plus.prize(g)}else save();chip9();
   const job=o.k!=='job'&&o.k!=='all'?'':JOBS9[bank.job][0],head=o.k==='badge'?`${WORD[o.b-1]}: ${o.g.n}`:job;
   host.querySelector('.card9').innerHTML=`<h2>${o.k==='badge'||o.k==='cup'?'Look what you won!':o.k==='train'?'It is yours to drive!':'Look what is inside!'}</h2><div class="got9 ${show.length>6?'many':''}">${show.join('')}</div><div class="row9"><button class="wear9">${q9(o)==='cup'?'See the show':q9(o)==='train'?'Drive it':'Put it on a train'}</button><button class="ok9">Thank you!</button></div>`;
   plus.hooray();talk(o.k==='train'?o.n+'!':o.k==='cup'?o.n+'!':o.k==='badge'||!o.out?.some(q=>q.k==='job')&&o.k==='all'?'Look what you won!':`You are ${/^[AEIO]/.test(job)?'an':'a'} ${job} now!`);void head;
   const end=()=>{host.remove();pop9=null;back(false);wait9=.6;if(!$('book').hidden)book();document.querySelector('#nmenu:not([hidden]) button')?.focus({preventScroll:true})};
   host.querySelector('.ok9').onclick=()=>{wake();plus.knock();end()};host.querySelector('.ok9').focus({preventScroll:true});
   const q=o.k==='all'?o.out.find(q=>q.k==='train')||o.out[0]:o,part9=q.k==='job'?'side':q.k==='train'?'kind':'top',v9=q.k==='job'?q.jobs.at(-1):q.k==='train'?q.v:GAMES9.indexOf(q.g)+1;
   host.querySelector('.wear9').onclick=()=>{wake();plus.knock();if(q.k==='cup'){end();plus.rewards.show(q.show||'fire');return}look[mine][part9]=v9;save();end();part=PARTS.findIndex(x=>x[0]===part9);plus.garage?plus.garage.open('dress',part9):workshop()};
  };
 }
 addEventListener('keydown',e=>{if(pop9&&e.key!=='Tab'&&e.key!=='Enter'&&e.key!==' ')e.stopImmediatePropagation()},true);
 plus.after.push(dt=>{if((wait9-=dt)<=0){wait9=1;if(free9()&&!plus.special?.on&&!plus.words?.on)try{check9()}catch(e){console.error('rewards',e)}}});

 /* ---- Counting the freight trains, which were not kept before ---- */
 {const was=plus.prize;plus.prize=n=>{if(plus.freight?.Y?.phase==='done'&&plus.freight.Y!==last9){last9=plus.freight.Y;bank.freight=Math.min(1e5,bank.freight+1)}was(n)}}
 let last9=null;

 /* ---- The star chip on the main menu, and the sticker book's second page ---- */
 const chipb=document.createElement('button');chipb.id='stars9';$('who').after(chipb);
 function chip9(){const n=total9();chipb.hidden=!$('nmenu')||$('nmenu').hidden;chipb.innerHTML=`<svg viewBox="-13 -13 26 26" aria-hidden="true">${plus.rewards?.crown?.()?`<path d="M-7 -6L-8 -13L-3 -9L0 -13L3 -9L8 -13L7 -6Z" fill="#ffc933" stroke="${INK}"/>`:''}<path d="${starPath(11)}" fill="#ffd23f" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/></svg><b>${n}</b><span>${JOBS9[jobOf(n)][0]}</span>`;chipb.setAttribute('aria-label',`${n} stars. ${JOBS9[jobOf(n)][0]}. See your rewards`)}
 {const was=only;only=function(id){was(id);chip9();wait9=Math.max(wait9,.7)}}
 let tab9=0;chipb.onclick=()=>{wake();plus.knock();tab9=1;book()};
 {const was=book;book=function(){
  was();const b=$('book'),n=total9(),j=jobOf(n),next=JOBS9[j+1],from=JOBS9[j][1];
  const nav=`<div id="tabs9" role="group" aria-label="Which stickers?"><button data-t9="0" aria-pressed="${!tab9}">Animals</button><button data-t9="1" aria-pressed="${tab9===1}">Games</button><button data-t9="2" aria-pressed="${tab9===2}">Trophies</button></div>`;
  if(!tab9){b.insertAdjacentHTML('afterbegin',nav)}
  else if(tab9===2)b.innerHTML=nav+plus.rewards.page();
  else b.innerHTML=nav+`<div id="job9"><div class="now9"><svg viewBox="-13 -13 26 26" aria-hidden="true"><path d="${starPath(11)}" fill="#ffd23f" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/></svg><b>${n}</b><span>${JOBS9[j][0]}</span><i>${cog9()}${gears}</i></div><div class="bar9" role="img" aria-label="${next?`${next[1]-n} more stars to ${next[0]}`:'Every job is done'}"><u style="width:${next?Math.max(4,(n-from)/(next[1]-from)*100):100}%"></u></div><p>${next?`${next[1]-n} more ${next[1]-n===1?'star':'stars'} and you are a ${next[0]}!`:'You run the whole railway!'}</p></div>
   <div id="games9">${GAMES9.map((g,i)=>{const s=g.s(),k=Math.max(badgeOf(g,s),bank.badge[g.id]||0),to=g.at[k];return`<button data-g9="${i}" aria-label="${g.n}: ${k} of 3 stickers"><b>${g.n}</b><div>${[1,2,3].map(q=>sticker9(g,k>=q?q:0)).join('')}</div><small>${k>2?'All three!':g.free?`${s} of ${to}`:`<svg viewBox="-13 -13 26 26" aria-hidden="true"><path d="${starPath(11)}" fill="#f0a800"/></svg>${s} of ${to}`}</small></button>`}).join('')}</div>`;
  b.scrollTop=0;
 }}
 {const was=$('book').onclick;$('book').onclick=e=>{const t=e.target.closest('[data-t9]'),g=e.target.closest('[data-g9]');
  if(t){wake();plus.knock();tab9=+t.dataset.t9;book();$('tabs9').children[tab9].focus({preventScroll:true});return}
  if(g){wake();const q=GAMES9[+g.dataset.g9];plus.knock();talk(q.n+'!');return}
  if(plus.rewards.tap?.(e))return;if(e.target.closest('[data-i]'))was(e)}}
 {const g=document.querySelector('#nmenu [data-g=pals]');g?.addEventListener('click',()=>{tab9=0},true)}

 plus.css(`#stars9{gap:7px;padding:0 14px 0 8px;font-size:21px;background:#fff;color:var(--ink);flex:0 1 auto;min-width:0;overflow:hidden;margin-right:auto}#stars9:hover{background:#fff3c4}#stars9 svg{width:32px;height:32px;stroke:none;fill:initial}#stars9 span{white-space:nowrap;font-size:18px;overflow:hidden;text-overflow:ellipsis}body:has(#stars9:not([hidden])) #who{margin-right:0}
@media(max-width:760px){#stars9 span{display:none}#stars9{padding:0 10px 0 6px;font-size:19px;flex:none}body:has(#stars9:not([hidden])) #who b{display:none}#stars9 svg{width:26px;height:26px}}
#gift9{position:fixed;inset:0;z-index:70;display:grid;place-items:safe center;padding:14px;background:#2a1520b8;overflow:auto}.card9{width:min(620px,100%);padding:clamp(14px,3.4vmin,28px);border-radius:28px;background:#fff6e4;color:var(--ink);text-align:center;display:grid;gap:clamp(8px,2vmin,16px);justify-items:center}.card9 h2{font-size:clamp(26px,5.6vmin,42px)}.card9 p{margin:0;font-size:clamp(19px,3.6vmin,26px);font-weight:800}
.box9{width:min(48vmin,260px);height:auto;padding:0;background:none;animation:beat .9s ease-in-out infinite}.box9:hover{background:none}.box9 svg{width:100%;height:auto;stroke:none;fill:initial}
.got9{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1.8vmin,14px);width:100%}.got9>div{width:clamp(92px,21vmin,132px);display:grid;justify-items:center;align-content:end;gap:2px;padding:8px 6px;border-radius:18px;background:#fff}.got9 svg{width:100%;height:clamp(48px,10.500vmin,76px)}.got9 small{font-size:clamp(15px,2.600vmin,18px);line-height:1.05;font-weight:800}.got9 .big9{width:clamp(150px,38vmin,240px)}.got9 .big9 svg{height:clamp(84px,20vmin,140px)}.got9.many .big9{width:clamp(120px,26vmin,170px)!important}.got9.many .big9 svg{height:clamp(64px,14vmin,96px)}.got9 .big9 small{font-size:clamp(19px,3.400vmin,25px)}.got9 .wide9{width:100%;background:var(--signal)}.wide9 b{font-size:clamp(25px,5vmin,36px);line-height:1.05}.got9.many>div:not(.wide9){width:clamp(76px,15.500vmin,104px)}.got9.many svg{height:clamp(34px,7.400vmin,54px)}.got9.many{max-height:46vh;overflow:auto}
.row9{display:flex;gap:12px;width:100%;position:sticky;bottom:0}.row9 button{flex:1;min-height:62px;font-size:clamp(18px,3.400vmin,24px);line-height:1.05;background:#fff;color:var(--ink);box-shadow:0 4px 0 #0002}.row9 .ok9{background:#5fdc78}.row9 .ok9:hover{background:#4fcf69}.row9 button:hover{background:#ffeaa3}
.float9{position:absolute;left:50%;top:16%;translate:-50% 0;display:flex;align-items:center;gap:8px;padding:8px 22px;border-radius:22px;background:#fff;color:var(--ink);font-size:34px;font-weight:800;pointer-events:none;animation:float9 2s ease-out forwards;z-index:3}.float9 svg{width:42px;height:42px}@keyframes float9{0%{scale:.5;opacity:0}15%{scale:1.1;opacity:1}75%{opacity:1}to{translate:-50% -50px;opacity:0}}
#tabs9{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:min(560px,100%);margin:0 auto 14px;padding:5px;border-radius:20px;background:#fff}#tabs9 button{background:none;color:var(--ink);font-size:21px;min-height:50px}#tabs9 button[aria-pressed=true]{background:var(--maroon);color:#fff}
#job9{max-width:760px;margin:0 auto 16px;padding:12px 18px 10px;border-radius:22px;background:#fff;color:var(--ink)}.now9{display:flex;align-items:center;gap:10px;font-size:clamp(20px,3.600vmin,28px);font-weight:800;line-height:1.1}.now9 svg{width:40px;height:40px}.now9 b{font-size:1.25em}.now9 i{margin-left:auto;display:flex;align-items:center;gap:6px;font-style:normal}.bar9{height:18px;margin:8px 0 6px;border-radius:9px;background:#eadfce;overflow:hidden}.bar9 u{display:block;height:100%;border-radius:9px;background:#ffc21a}#job9 p{margin:0;font-size:19px;font-weight:800}
#games9{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}#games9 button{flex-direction:column;gap:2px;padding:10px 8px;border-radius:20px;background:#fff;color:var(--ink);line-height:1.1}#games9 button:hover{background:#fff3c4}#games9 b{font-size:20px}#games9 div{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;width:100%;max-width:270px}#games9 div svg{width:100%;height:auto;stroke:none;fill:initial}#games9 small{display:flex;align-items:center;gap:4px;font-size:17px}#games9 small svg{width:20px;height:20px;stroke:none}
@media(max-width:760px){#games9{grid-template-columns:1fr 1fr;gap:9px}#games9 b{font-size:17px}}@media(prefers-reduced-motion:reduce){.box9{animation:none}}`);
 plus.rewards={GAMES:GAMES9,JOBS:JOBS9,total:total9,jobOf,badgeOf,owed,check:check9,sticker:sticker9,chip:chip9,PER,get open(){return pop9}};
 chip9();plus.add({id:'rewards',name:'Rewards'});
}
