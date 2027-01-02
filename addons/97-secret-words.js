/* Secret words: type a word on big letters and get a train, gears or upgrades. Opened from the Trophies page of the sticker book.
   To change a word or what it gives, change the list below, then build. Small letters only, 2 to 12 of them.
     gears: how many gears      train: number of the train in KINDN      upgrade: fills all six upgrades of the train that is picked
     all: every train           parts: every train and every part in the workshop           also: other spellings that work too
   A word can be used again and again, and turned off again. What it gives is kept apart from what was won, in the save in `bank.free`:
   so it wins no trophies, a train can still be won properly while its word is on, and turning a word off never takes what was won.
   Gears from a word are spent first. Turning it off takes back those not spent yet; what they bought stays, and counts as bought.
   One train is always left for the player to upgrade with gears, or the two upgrade trophies could never be won.
   A word that a save is waiting under (saves/WORD.txt, see 40-carry.js) is for a grown-up in Settings, and this page says so.
   The hunt: each word is in pieces on small boards in Explore the world and Ray's big railway (BITS below), found on foot. Where
   the boards stand is in the 3D files, as SPOT. Found pieces are in the save as `bank.free.n`. They give no stars and no trophies.
   Changing a word's letters here changes its boards too, as long as the number of pieces stays the same.
   To remove for good: turn the words off first, delete this file, then build. */
{
 const WORDS={
  gears:{gears:100,also:['gear']},
  monster:{train:14,also:['monstertruck']},
  lightning:{train:11,also:['lightening','lighting']},
  crystal:{train:16,also:['cristal']},
  gold:{train:12,also:['golden']},
  rocket:{train:15},
  upgrade:{upgrade:1,also:['upgrades']},
  alltrains:{all:1,also:['alltrain']},
  workshop:{parts:1}
 };
 // The pieces of each word, easiest word first, its color, and where each piece is, for the clues. flip: a whole word that is back to front, or upside down.
 const BITS={
  gold:{c:'#a86400',b:['gold'],at:[2],flip:'back'},
  gears:{c:'#4a5568',b:['gears'],at:[14],flip:'over'},
  monster:{c:'#2f7d32',b:['mon','ster'],at:[7,7]},
  upgrade:{c:'#c2410c',b:['upg','ra','de'],at:[12,13,15]},
  crystal:{c:'#0e7490',b:['cry','st','al'],at:[3,8,9]},
  lightning:{c:'#6d28d9',b:['lig','htn','ing'],at:[4,10,6]},
  rocket:{c:'#c81e1e',b:[...'rocket'],at:[0,5,1,3,10,9]},
  workshop:{c:'#1d4ed8',b:[...'workshop'],at:[12,13,13,14,15,12,15,11]},
  alltrains:{c:'#be185d',b:[...'alltrains'],at:[0,1,2,4,6,7,8,9,10]}
 },SPOTS1=['in the Meadow','at the Seaside','in the Desert','in the Snow','in Night town','on the Moon','in the Jungle','in Dino valley','in Candy land','under the sea','in the Big city','by the big rug','in the living room','in the kitchen','in the basement','in the backyard'];
 const bits1=Object.keys(BITS).flatMap(w=>BITS[w].b.map((t,i)=>({id:w+i,w,i,t,c:BITS[w].c,flip:BITS[w].flip,at:BITS[w].at[i]}))),has1=b=>!!bank.free.n[b.id],found1=()=>bits1.filter(has1).length;
 const tiles1=w=>BITS[w].b.flatMap((t,i)=>[...t].map(c=>bank.free.n[w+i]?c:'')),some1=w=>BITS[w].b.some((_,i)=>bank.free.n[w+i]),whole1=w=>BITS[w].b.every((_,i)=>bank.free.n[w+i]);
 const row1=w=>`<span class="bits1 ${BITS[w].flip||''}" style="--c:${BITS[w].c}">${tiles1(w).map(c=>c?`<i class="y">${c.toUpperCase()}</i>`:'<i></i>').join('')}</span>`;
 const notes={list:()=>bits1.map(b=>({...b,got:has1(b)})),take(id){const b=bits1.find(b=>b.id===id);bank.free.n[id]=1;save();const whole=whole1(b.w),n=BITS[b.w].b.length;
  return{c:b.c,flip:b.flip,tiles:tiles1(b.w),whole,say:found1()===bits1.length?'You found every secret letter!':n<2?'You found a secret word! Can you read it?':whole?'You found the whole secret word!':b.t.length>1?'You found a piece of a secret word!':'You found a secret letter!'}}};
 // Words give gears only up to this many, so there is always room for the ones that are won (999 is the most).
 const PLENTY=500,MOSTL=12,EYE1=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 12C5 7 8.500 5 12 5S19 7 22 12C19 17 15.500 19 12 19S5 17 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>`,KEY1=`<svg viewBox="0 0 48 24" aria-hidden="true"><path d="M17 9H45V15H41V20H35V15H17Z" fill="#ffc933" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/><circle cx="11" cy="12" r="9" fill="#ffc933" stroke="${INK}" stroke-width="2"/><circle cx="9" cy="12" r="3" fill="#fff" stroke="${INK}" stroke-width="2"/></svg>`;
 const find1=t=>Object.keys(WORDS).find(w=>w===t||WORDS[w].also?.includes(t)),sp=plus.special,cog1=`<svg viewBox="-13 -13 26 26" aria-hidden="true">${COG}</svg>`;
 let host1=null,typed='',turn1=0;
 // What is on now. Trains and parts are worked out from the words that are on, so nothing is left behind by one that is off.
 const isOn=w=>WORDS[w].upgrade?Object.keys(bank.free.u).length>0:WORDS[w].gears?bank.free.g>0:bank.free.w[w]===2,gives=k=>Object.keys(WORDS).some(w=>{const o=WORDS[w];return(o.all||o.parts||o.train===k)&&isOn(w)});
 allOk=()=>Object.keys(WORDS).some(w=>WORDS[w].parts&&isOn(w));
 /* ---- what a word does. Gives back what to show: a title, pictures, what to say, and a train to drive. ---- */
 function use(w){
  const o=WORDS[w],free=bank.free,pic=sp.pic(look[mine].kind),was=gears;let r,had=o.train&&sp.has(o.train);free.w[w]=2;
  if(o.gears){const n=Math.min(o.gears,PLENTY-gears);if(n>0){plus.prize(n);free.g+=gears-was}r={h:n>0?`${n} gears!`:'You have plenty of gears!',p:[[cog1,`You have ${gears} now`]],t:n>0?'Look what you won!':'Super train!'}}
  else if(o.parts)r={h:'The whole workshop is open!',p:[[pic,'Every train and every part is yours to use']],t:'Look what you won!'};
  else if(o.all)r={h:'Every train is yours!',p:Object.keys(sp.TAKE).map(k=>[sp.pic(+k),KINDN[k]]),t:'Look what you won!'};
  else if(o.train)r={h:had?'You have this train!':'It is yours to drive!',p:[[sp.pic(o.train),KINDN[o.train]]],t:KINDN[o.train]+'!',k:o.train};
  else{
   const full=boosts[mine].every(n=>n>2),other=boosts.some((_,i)=>i!==mine&&!Object.keys(free.u).some(q=>q[0]===String(i)));
   if(full)r={h:'This train has every upgrade!',p:[[pic,'Pick another train to use this word again']],t:'Super train!'};
   else if(!other)r={h:'Keep this train to build yourself!',p:[[pic,'Win gears and buy its upgrades']],t:'Fix more things to win gears!'};
   else{boosts[mine].forEach((n,j)=>{if(n<3){const q=mine+'-'+j;free.u[q]=Math.min(3,(free.u[q]||0)+3-n);boosts[mine][j]=3}});r={h:'All six upgrades!',p:[[pic,'This train is as strong as can be']],t:'Super train!'}}
  }
  save();return r;
 }
 // Turn a word off. A train wearing something it only had from the word goes back to its plain one.
 function off(w){
  const o=WORDS[w],free=bank.free,now=mine,worn=look.map((s,i)=>{mine=i;return Object.keys(MOST).filter(p=>!cost(p,s[p]))});let t='Everything you won is still yours';
  if(o.gears){const n=Math.min(gears,free.g);gears-=n;free.g=0;t=`${n} gears went back. You have ${gears} now`}
  if(o.upgrade){for(const q in free.u){const[i,j]=q.split('-');boosts[i][j]=Math.max(0,boosts[i][j]-free.u[q])}free.u={};t='Every upgrade you bought is still yours'}
  free.w[w]=1;look.forEach((s,i)=>{mine=i;for(const p of worn[i])if(cost(p,s[p]))s[p]=PLAIN(i)[p]});mine=now;save();thumbs();return t;
 }
 /* ---- the page ---- */
 const slots=()=>{const b=host1.querySelector('#typ1');b.innerHTML=typed?[...typed].map(c=>`<i>${c.toUpperCase()}</i>`).join(''):'<span>Type a secret word</span>';b.style.setProperty('--n',Math.max(7,typed.length));b.setAttribute('aria-label',typed||'Nothing typed yet');host1.querySelector('#go1').setAttribute('aria-disabled',typed.length<2)},tell1=t=>{host1.querySelector('[role=status]').textContent=t};
 function pad(){
  const got=Object.keys(WORDS).filter(w=>bank.free.w[w]);typed='';
  host1.innerHTML=`<div class="pad1"><div class="top1"><button data-x1="shut" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5L7 12L14 19"/></svg></button><div id="typ1" role="img"></div><button id="go1" data-x1="go">Go!</button></div><p role="status"></p><div class="keys1">${[...'abcdefghijklmnopqrstuvwxyz'].map(c=>`<button data-l1="${c}">${c.toUpperCase()}</button>`).join('')}<button data-x1="rub" class="rub1" aria-label="Erase a letter"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5H21V19H8L2 12ZM11 9L17 15M17 9L11 15"/></svg></button></div><div class="clue1"><button data-x1="book">${EYE1}<b>Letters found</b> ${found1()} of ${bits1.length}</button>${Object.keys(BITS).filter(w=>some1(w)&&!bank.free.w[w]).map(row1).join('')}</div>${got.length?`<div class="got1"><b>Your words</b>${got.map(w=>`<button data-w1="${w}" class="${isOn(w)?'':'off1'}" aria-label="${w}, ${isOn(w)?'on':'off'}">${isOn(w)?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13L10 19L20 6"/></svg>':''}${w}</button>`).join('')}</div>`:''}</div>`;
  slots();
 }
 // The letters found so far, and a clue: only the place, never the spot. Each tap gives the next place, so nobody is stuck.
 let clue1=-1;
 function pages1(){
  const ws=Object.keys(BITS);host1.innerHTML=`<div class="pad1 bk1"><div class="top1"><button data-x1="more" aria-label="Back"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5L7 12L14 19"/></svg></button><h2>Secret letters: ${found1()} of ${bits1.length}</h2></div><p role="status">${found1()<bits1.length?'Get out of the train and look behind things!':'You found every secret letter!'}</p>${found1()<bits1.length?'<button id="clueb" data-x1="clue">Give me a clue</button>':''}<div class="all1">${ws.map(w=>`<div class="${some1(w)?'':'no1'}" role="img" aria-label="${some1(w)?tiles1(w).map(c=>c||'missing').join(' '):'A secret word'}">${some1(w)?row1(w):'<span class="bits1"><i>?</i></span>'}${bank.free.w[w]?'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 13L10 19L20 6"/></svg>':''}</div>`).join('')}</div></div>`;
 }
 function hint1(){
  const left=bits1.filter(b=>!has1(b)),near=left.filter(b=>b.at>10||b.at===0||expl.lands?.[b.at]),l=[...new Set((near.length?near:left).map(b=>b.at))];if(!l.length)return;
  clue1=l[(l.indexOf(clue1)+1)%l.length];const t=`Look ${SPOTS1[clue1]}!`;tell1(t);talk(t);host1.querySelector('#clueb').textContent='Another clue';
 }
 function show1(w){
  const r=use(w),many=r.p.length>6;turn1++;
  host1.innerHTML=`<div class="card9"><h2>${r.h}</h2><div class="got9 ${many?'many':''}">${r.p.map(([s,t])=>`<div class="${r.p.length>1?'':'big9'}">${s}<small>${t}</small></div>`).join('')}</div><div class="row9"><button data-x1="ride">${r.k?'Drive it':'Train workshop'}</button>${isOn(w)?'<button data-x1="off">Turn it off</button>':''}<button class="ok9" data-x1="more">Another word</button></div></div>`;
  host1.dataset.k=r.k||'';host1.dataset.w=w;plus.hooray();talk(r.t);host1.querySelector('.ok9').focus({preventScroll:true});
 }
 function off1(w){
  const t=off(w);turn1++;host1.innerHTML=`<div class="card9"><h2>${w} is off</h2><p>${t}.</p><div class="row9"><button data-x1="again">${WORDS[w].gears?'Get gears again':'Turn it on again'}</button><button class="ok9" data-x1="more">Another word</button></div></div>`;
  plus.knock();host1.querySelector('.ok9').focus({preventScroll:true});
 }
 function go1(){
  if(typed.length<2)return;const w=find1(typed);if(w)return show1(w);
  const t=typed,n=++turn1;typed='';slots();plus.no();tell1('That is not a secret word. Try another one!');talk('Try again!');
  // Perhaps it is the word of a save that is waiting on the website. Nothing waits for the answer.
  if(/^http/.test(location.protocol))fetch(`saves/${t}.txt`,{method:'HEAD',cache:'no-store',signal:AbortSignal.timeout(6e3)}).then(r=>{if(r.ok&&n===turn1&&host1&&/text\/plain/.test(r.headers.get('content-type')))tell1('That word is for a saved game. A grown-up can use it in Settings, under Move to another device.')}).catch(()=>{});
 }
 function letter(c){if(typed.length>=MOSTL)return;turn1++;typed+=c;plus.knock();tell1('');slots()}
 const rub=()=>{if(!typed)return;turn1++;typed=typed.slice(0,-1);plus.knock();slots()};
 const still1=v=>{for(const e of[document.querySelector('header'),$('yard')])e.inert=v};
 function shut1(){if(!host1)return;turn1++;host1.remove();host1=null;still1(false);if(!$('book').hidden){book();document.querySelector('#words1')?.focus({preventScroll:true})}}
 function open1(){if(host1)return;host1=document.createElement('div');host1.id='word1';host1.setAttribute('role','dialog');host1.setAttribute('aria-label','Secret words');document.body.append(host1);still1(true);pad();host1.querySelector('[data-l1]').focus({preventScroll:true});talk('It is a secret!');
  host1.onclick=e=>{const b=e.target.closest('button');if(!b)return;wake();const d=b.dataset;
   if(d.l1)letter(d.l1);else if(d.w1){plus.knock();show1(d.w1)}else if(d.x1==='off')off1(host1.dataset.w);else if(d.x1==='again')show1(host1.dataset.w);else if(d.x1==='book'){plus.knock();pages1();talk(host1.querySelector('[role=status]').textContent);host1.querySelector('#clueb,[data-x1=more]').focus({preventScroll:true})}else if(d.x1==='clue'){plus.knock();hint1()}else if(d.x1==='rub')rub();else if(d.x1==='go')go1();else if(d.x1==='shut'){plus.knock();shut1()}else if(d.x1==='more'){plus.knock();pad();host1.querySelector('[data-l1]').focus({preventScroll:true})}
   else if(d.x1==='ride'){plus.knock();const k=+host1.dataset.k;if(k){look[mine].kind=k;save()}shut1();part=PARTS.findIndex(x=>x[0]==='kind');plus.garage?plus.garage.open('dress','kind'):workshop()}}}
 // A real keyboard works too. The game's own keys rest while this is open.
 addEventListener('keydown',e=>{if(!host1)return;const on=!!host1.querySelector('.pad1');if(e.key==='Escape'){e.preventDefault();shut1()}else if(on&&!e.ctrlKey&&!e.metaKey&&!e.altKey){if(/^[a-z]$/i.test(e.key)){e.preventDefault();letter(e.key.toLowerCase())}else if(e.key==='Backspace'){e.preventDefault();rub()}else if(e.key==='Enter'&&typed&&!document.activeElement?.closest?.('[data-x1=shut],[data-x1=rub],[data-w1]')){e.preventDefault();go1()}}e.stopImmediatePropagation()},true);
 /* ---- the way in: the top of the Trophies page ---- */
 {const was=plus.rewards.page;plus.rewards.page=()=>`<button id="words1">${KEY1}<b>Secret words</b><small>${found1()} of ${bits1.length} letters</small></button>`+was()}
 {const was=plus.rewards.tap;plus.rewards.tap=e=>{if(!e.target.closest('#words1'))return was(e);wake();plus.knock();open1();return true}}
 plus.css(`#words1{display:flex;justify-content:center;gap:14px;width:min(560px,100%);min-height:68px;margin:0 auto 6px;border-radius:22px;background:#fff;color:var(--ink);font-size:clamp(22px,4vmin,28px)}#words1:hover{background:#fff3c4}#words1 svg{width:58px;height:30px;stroke:none;fill:initial}
#word1 button{-webkit-tap-highlight-color:transparent}#word1{position:fixed;inset:0;z-index:68;display:grid;place-items:safe center;padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));background:#d9a35a url(pics/floor.webp) center/cover;overflow:auto;color:var(--ink);touch-action:manipulation}#word1 .card9{box-shadow:0 8px 0 #0003}
.pad1{width:min(1000px,100%);display:grid;gap:clamp(6px,1.6vmin,16px)}.top1{display:flex;gap:clamp(6px,1.4vmin,14px)}.top1 button{flex:none;min-height:clamp(58px,11vmin,92px);border-radius:20px;box-shadow:0 4px 0 #0003}.top1 [data-x1=shut]{width:clamp(54px,11vmin,92px);padding:0;background:#fff;color:var(--ink)}.top1 svg{width:34px;height:34px}#go1{padding:0 clamp(14px,3vmin,38px);background:#5fdc78;color:var(--ink);font-size:clamp(25px,5vmin,40px)}#go1:hover{background:#4fcf69}#go1[aria-disabled=true]{background:#e6ddcf;color:#6b5a58}
#typ1{flex:1;min-width:0;display:flex;align-items:center;justify-content:center;gap:1.5%;padding:6px 8px;border:4px solid var(--ink);border-radius:20px;background:#fff;container-type:inline-size}#typ1 i{flex:0 1 calc(100%/var(--n) - 1.5%);max-width:62px;text-align:center;font-style:normal;font-weight:800;font-size:min(calc(110cqw/var(--n)),8vmin,50px);line-height:1.1;border-bottom:4px solid #e0b34a}#typ1 span{font-size:min(8.5cqw,32px);font-weight:800;color:#6b5a58;text-align:center;line-height:1}
#word1 [role=status]{margin:0;min-height:1.25em;text-align:center;font-size:clamp(18px,3.2vmin,25px);font-weight:800;line-height:1.2;text-shadow:0 0 6px #ffe9c4,0 0 6px #ffe9c4,0 0 3px #ffe9c4}
.keys1{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:clamp(6px,1.3vmin,12px)}.keys1 button{min-height:clamp(54px,13.5vmin,98px);padding:0;border-radius:18px;background:#fff;color:var(--ink);font-size:clamp(28px,6vmin,48px);font-weight:800;box-shadow:0 4px 0 #0003}.keys1 button:hover{background:#fff3c4}.keys1 button:active{background:var(--signal)}.keys1 .rub1{background:#f6cfc8}.keys1 svg{width:42px;height:42px}
.got1{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px}.got1 b{font-size:20px;text-shadow:0 0 6px #ffe9c4,0 0 3px #ffe9c4}.got1 button{min-height:52px;padding:0 16px;border-radius:16px;background:var(--signal);color:var(--ink);font-size:20px;box-shadow:0 3px 0 #0003}.got1 button:hover{background:#ffdc66}.got1 svg{width:22px;height:22px}.got1 .off1{background:#eee3d3;color:#5d4a48}
.clue1{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px}.clue1 button{min-height:52px;padding:0 16px;border-radius:16px;background:#fff;color:var(--ink);font-size:20px;box-shadow:0 3px 0 #0003}.clue1 button:hover{background:#fff3c4}.clue1 svg{width:28px;height:28px}
.bits1{display:inline-flex;gap:3px;padding:5px;border-radius:12px;background:#fff8e6}.bits1 i{display:grid;place-items:center;width:30px;height:38px;border-radius:7px;background:#e3d5ba;color:var(--ink);font-style:normal;font-weight:800;font-size:25px;line-height:1}.bits1 .y{background:var(--c);color:#fff}.bits1.back{scale:-1 1}.bits1.over{rotate:180deg}
.bk1 [role=status]{font-size:clamp(23px,4.4vmin,34px)!important}.bk1 h2{flex:1;align-self:center;margin:0;text-align:center;font-size:clamp(25px,5vmin,42px);line-height:1.1;text-shadow:0 0 6px #ffe9c4,0 0 3px #ffe9c4}#clueb{justify-self:center;min-height:64px;padding:0 30px;border-radius:20px;background:var(--signal);color:var(--ink);font-size:clamp(22px,4vmin,30px);box-shadow:0 4px 0 #0003}#clueb:hover{background:#ffdc66}.all1{display:flex;flex-wrap:wrap;justify-content:center;gap:clamp(8px,1.8vmin,16px)}.all1>div{display:flex;align-items:center;gap:8px;padding:6px;border-radius:18px;background:#fff8e6}.all1 .no1{opacity:.75}.all1 svg{width:30px;height:30px}.all1 .bits1 i{width:clamp(30px,min(6vmin,8vw),52px);height:clamp(40px,min(7.5vmin,10vw),64px);font-size:clamp(26px,min(5.2vmin,7vw),44px)}#words1 small{font-size:18px;font-weight:700}
@media(max-aspect-ratio:1/1){.keys1{grid-template-columns:repeat(6,minmax(0,1fr))}.keys1 .rub1{grid-column:span 4}}@media(max-height:460px){.clue1{flex-wrap:nowrap;justify-content:safe center;overflow-x:auto;padding-bottom:4px}.clue1>*{flex:none}#word1 [role=status]{font-size:17px}.got1{flex-wrap:nowrap;justify-content:safe center;overflow-x:auto;padding-bottom:4px}.got1>*{flex:none}}`);
 plus.words={list:WORDS,notes,bits:bits1,open:open1,gives,use,off,get on(){return!!host1}};
 plus.add({id:'words',name:'Secret words'});
}
