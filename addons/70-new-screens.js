/* The new screens: a start page with one Play button, a main menu, a screen of toy lands, a page for each land, and More games.
   The pictures are files in the pics folder beside index.html. The old start page and Maps page are still in the game,
   and come back when the switch is off. To remove for good: delete this file and the pics folder, then build. */
{
 const PIC='pics/',NAMES2=['Meadow','Seaside','Desert','Snow','Night town','Moon','Jungle','Dino valley','Candy land','Under the sea','Big city'],on=()=>plus.on('screens'),HUBS=['nmenu','nmaps','nland','nmore'],
  STAR2='<path d="M0 -11L3.200 -4L11 -3.400L5 2L7 9.600L0 5.500L-7 9.600L-5 2L-11 -3.400L-3.200 -4Z"/>',img=(n,o='')=>`<img src="${PIC}${n}.webp" alt="" draggable="false" ${o}>`;
 plus.css(`.n-on.menu header{display:none}body.n-lobby:not(.menu) .lobby{display:inline-flex}
.n-on #start{display:block;overflow:clip;background:#1d1c22}.n-on #start[hidden]{display:none}.n-on #start>:not(.n2){display:none}
#npic{position:absolute;left:0;top:0;transform-origin:0 0;pointer-events:none}#npic img,#npic video{position:absolute;display:block}#npic img{inset:0;width:100%;height:100%}
#npic video{-webkit-mask-image:linear-gradient(90deg,#0000,#000 4%,#000 96%,#0000),linear-gradient(#0000,#000 8%,#000 92%,#0000);-webkit-mask-composite:source-in;mask-image:linear-gradient(90deg,#0000,#000 4%,#000 96%,#0000),linear-gradient(#0000,#000 8%,#000 92%,#0000);mask-composite:intersect}
#start #ntitle{position:absolute;left:0;right:0;top:0;margin:0;display:grid;place-content:center;text-align:center;color:#fff;font-weight:800;line-height:.86;letter-spacing:-.01em;-webkit-text-stroke:.15em var(--ink);paint-order:stroke fill;stroke-linejoin:round;white-space:nowrap}#start #ntitle b{display:inline;font-size:1em}
.n-on #start>#play{position:absolute;translate:-50% -50%;display:flex;gap:.28em;min-height:46px;border:.11em solid var(--ink);border-radius:.62em;background:var(--signal);color:var(--ink);line-height:1;padding:.12em .55em .1em .5em;animation:nbeat 1.6s ease-in-out infinite}.n-on #start>#play:hover{background:#ffdc66}.n-on #start>#play svg{width:.62em;height:.7em;fill:var(--ink);stroke:none}@keyframes nbeat{50%{transform:scale(1.05)}}
.npage{position:absolute;inset:0;overflow:hidden;color:var(--ink);background:#d9a35a url(${PIC}floor.webp) center/cover;line-height:1.2}
.npage button{display:block;min-height:0;padding:0;border-radius:0;background:none;color:inherit;touch-action:manipulation}.npage button:active{translate:none}.npage button:focus-visible{outline:5px solid #fff;outline-offset:3px;box-shadow:0 0 0 4px var(--ink)}.npage img{user-select:none;-webkit-user-select:none}
.nmenu{display:grid;grid-template-rows:minmax(0,1fr) auto;gap:clamp(10px,2.2vmin,20px);width:min(1240px,100%);height:100%;max-height:760px;margin:auto;padding:clamp(12px,2.6vmin,28px) clamp(12px,2.4vmin,24px)}
.nbig{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(10px,2.2vmin,20px)}.nbig button{display:grid;grid-template-rows:minmax(0,1fr) auto;border-radius:28px;overflow:hidden;background:var(--c);box-shadow:0 7px 0 #0003;transition:translate .12s}.nbig button:hover{translate:0 -4px;background:var(--c)}.nbig button:active,.nlow button:active,.ntoy:active{translate:0 3px}
.nbig img{width:100%;height:100%;object-fit:contain;padding:4% 2% 0;transform:scale(var(--s,1))}.nbig span{position:relative;padding:.42em .3em .34em;background:#fff;font-size:clamp(18px,min(4.3vmin,2.7vw),33px);line-height:1}
.nlow{display:grid;grid-template-columns:1fr 1fr;gap:clamp(10px,2.2vmin,20px)}.nlow button{display:flex;gap:12px;height:clamp(60px,13vmin,104px);border-radius:24px;background:#fff;box-shadow:0 6px 0 #0003;font-size:clamp(17px,3.6vmin,28px);overflow:hidden}.nlow img{height:100%;width:auto;padding:4px 0}.nlow button:hover{background:#fff3c4}
.ntoys{display:grid;grid-template-columns:repeat(var(--n),minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:clamp(6px,1.4vmin,14px) clamp(8px,1.8vmin,20px);width:min(1280px,100%);height:100%;max-height:820px;margin:auto;padding:clamp(8px,1.8vmin,18px) clamp(10px,2vmin,22px) clamp(10px,2vmin,20px)}
.ntoys .ntoy{display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:0;transition:translate .12s}.ntoy img{flex:0 1 auto;min-height:0;max-width:100%;max-height:100%;object-fit:contain;filter:drop-shadow(0 5px 3px #0003)}.ntoys .ntoy:hover{translate:0 -4px;background:none}
.ntoy span{display:flex;align-items:center;justify-content:center;gap:.5em;max-width:100%;padding:.34em .8em .26em;border-radius:14px;background:#fff;font-size:clamp(15px,min(3.3vmin,2.1vw),24px);line-height:1;white-space:nowrap;box-shadow:0 3px 0 #0003;margin-top:2px;position:relative;flex:none}.ntoy small{display:inline-flex;align-items:center;gap:.15em;font-size:.86em;color:#8a5a00}.ntoy small svg{width:1.05em;height:1.05em;fill:#f0a800;stroke:none}
.nland{display:grid;grid-template-rows:minmax(0,1fr);grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);align-items:center;gap:clamp(10px,3vmin,40px);width:min(1200px,100%);height:100%;margin:auto;padding:clamp(8px,2vmin,24px) clamp(12px,3vmin,32px)}.nland>img{width:100%;height:100%;max-height:560px;object-fit:contain;filter:drop-shadow(0 10px 6px #0003)}.nside{display:grid;gap:clamp(12px,4vmin,38px)}
.nline{--r:clamp(62px,min(17vmin,10vw),124px);position:relative;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(6px,1.6vmin,16px)}.nline:before{content:"";position:absolute;left:-3%;right:-3%;top:calc(var(--r)/2 - 15px);height:30px;border-radius:9px;background:linear-gradient(#c99b5f 0 2px,#f0d3a0 2px 7px,#b98a4d 7px 11px,#f0d3a0 11px 19px,#b98a4d 19px 23px,#f0d3a0 23px 28px,#a87a40 28px);box-shadow:0 5px 5px #0003}
.nline button{position:relative;display:grid;justify-items:center;gap:8px}.nline button:hover{background:none}.nline b{display:grid;place-items:center;width:var(--r);height:var(--r);border-radius:50%;border:5px solid var(--ink);background:#fff;font-size:calc(var(--r)*.56);line-height:1;padding-top:.08em}.nline button:hover b{background:#fff3c4}.nline .next b{background:var(--signal);animation:nbeat 1.6s ease-in-out infinite}.nline b svg{width:66%;height:auto;fill:none;stroke:var(--ink);stroke-width:3;stroke-linecap:round;margin-top:-.08em}
.nstars{display:flex;gap:1px;padding:5px 9px;border-radius:12px;background:#fff;font-size:clamp(14px,2.6vmin,19px);line-height:1.1;white-space:nowrap}.nstars svg{width:clamp(16px,3vmin,24px);height:clamp(16px,3vmin,24px);stroke:none;fill:var(--signal)}.nstars .off{fill:#dccfd2}
.nhard{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:5px;border-radius:20px;background:#fff;width:min(420px,100%);justify-self:center;box-shadow:0 4px 0 #0003}.nhard button{min-height:clamp(46px,8vmin,60px);border-radius:16px;font-size:clamp(17px,3vmin,23px)}.nhard button:hover{background:#fff3c4}.nhard button[aria-pressed=true]{background:var(--maroon);color:#fff}
#nmoreg{display:flex;flex-wrap:wrap;justify-content:center;align-content:stretch}#nmoreg .ntoy{justify-content:center;flex:0 0 calc((100% - (var(--n) - 1)*clamp(8px,1.8vmin,20px))/var(--n));height:calc((100% - 14px)/var(--k,2))}
#adult~#thanks{margin:18px 0 0;padding:0;color:var(--ink);text-align:left;font-size:15px}#adult~#thanks a{color:var(--maroon)}#how2{margin:8px 0 0}
@media(max-aspect-ratio:1/1){.nbig{grid-template-columns:1fr 1fr;grid-auto-rows:minmax(0,1fr)}.nmenu{max-height:1000px}.nbig span{font-size:clamp(20px,5.2vw,34px)}.nlow button{font-size:clamp(17px,4.4vw,28px);flex-direction:column;gap:0;height:clamp(104px,16vh,160px);padding:4px 4px 8px}.nlow img{height:62%}#nlands{grid-auto-rows:auto;align-content:space-evenly;max-height:1180px}.ntoy span{font-size:clamp(14px,3.9vw,25px);padding-inline:.55em;gap:.35em}.nland{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto;padding-bottom:clamp(20px,5vh,60px)}.nline{--r:clamp(62px,19vw,124px)}}
@media(max-height:460px){.n-on header{padding-block:4px}.nbig button,.nlow button{border-radius:20px}.nlow button{height:58px}}
@media(max-width:640px){.n-maps #sound,.n-maps #total small{display:none}}
@media(prefers-reduced-motion:reduce){.n-on #start>#play,.nline .next b{animation:none}.npage button{transition:none}}`);
 // The four screens.
 const make=(id,label,html)=>{const s=document.createElement('section');s.id=id;s.className='npage';s.hidden=true;s.setAttribute('aria-label',label);s.innerHTML=html;$('home').after(s);SCREENS.push(id)};
 const big=(a,c,z,p,n)=>`<button ${a} style="--c:${c};--s:${z}">${img(p)}<span>${n}</span></button>`;
 make('nmore','More games','<div class="ntoys" id="nmoreg"></div>');make('nland','One place','<div class="nland"><img id="nlpic" alt="" draggable="false"><div class="nside"><div class="nline" id="nline"></div><div class="nhard" id="nhard" role="group" aria-label="How hard?"></div></div></div>');make('nmaps','Train maps','<div class="ntoys" id="nlands"></div>');
 make('nmenu','Main menu',`<div class="nmenu"><div class="nbig">${big('data-to="nmaps"','#8fd3f4',1.3,'land0','Train maps')}${big('data-g="drive"','#ffd23f',1.32,'g-drive','Drive the train')}${big('data-g="lay"','#a8dc7c',1.22,'g-build','Build a track')}${big('data-to="nmore"','#f9b3cc',1.08,'g-more','More games')}</div><div class="nlow"><button data-to="shop">${img('g-workshop')}Train workshop</button><button data-g="pals">${img('g-stickers')}Sticker book</button></div></div>`);
 /* ---- The start page: the picture, the title and one button. ---- */
 // Each picture: its size, where the oval is, and where its moving part sits.
 const PICS={L:{w:1920,h:1200,oval:[.2534,.6216,.7233,.8535],film:[446,684,982,380],top:.165},W:{w:1900,h:900,oval:[.2607,.6623,.717,.9156],film:[456,540,948,340],top:.18},P:{w:1240,h:1980,oval:[.1932,.8011,.8068,.9529],film:[200,1530,840,430],top:.195}};
 {const a=document.createElement('div'),b=document.createElement('h2');a.id='npic';b.id='ntitle';a.className=b.className='n2';b.innerHTML='<span><b>Ray’s</b></span> <span>Train Game</span>';$('start').prepend(a,b)}
 let pic='',filmT=0;
 const film=()=>{const v=$('npic').querySelector('video');if(v){if($('start').hidden)v.pause();else v.play().catch(()=>v.remove())}};
 function fit2(){
  const box2=$('yard').getBoundingClientRect(),W=box2.width,H=box2.height;if(!W||!H)return;const wide=W/H>1.95,t2=innerWidth/innerHeight;
  $('nlands').style.setProperty('--n',t2<1?3:wide?6:4);$('nmoreg').style.setProperty('--n',t2<1?2:3);$('nmoreg').style.setProperty('--k',t2<1?3.1:2);
  if($('start').hidden||!on())return;const k=W/H<1?'P':W/H>1.85?'W':'L',p=PICS[k],host=$('npic');
  if(k!==pic){
   pic=k;clearTimeout(filmT);host.innerHTML='';host.style.width=p.w+'px';host.style.height=p.h+'px';const i=new Image;i.alt='Ray’s wooden railway on a flowery rug, with a black train on a black oval track';
   // The still first. The moving part comes after, and is left out if it cannot play.
   i.onload=()=>{if(pic!==k||calm.matches)return;filmT=setTimeout(()=>{const v=document.createElement('video'),[x,y,w,h]=p.film;v.muted=v.loop=v.playsInline=true;v.setAttribute('muted','');v.setAttribute('playsinline','');v.setAttribute('aria-hidden','true');v.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;v.onerror=()=>v.remove();v.src=`${PIC}train-${k}.mp4`;host.append(v);film()},300)};
   i.src=`${PIC}start-${k}.webp`;host.append(i);
  }
  const s=Math.max(W/p.w,H/p.h),ex=p.w*s-W,ey=p.h*s-H,X=-ex*.5,Y=-ey*(k==='P'?1:.6);host.style.transform=`translate(${X}px,${Y}px) scale(${s})`;
  const[a,b,c,d]=p.oval,ow=(c-a)*p.w*s,oh=(d-b)*p.h*s,B2=$('play');B2.style.left=X+(a+c)/2*p.w*s+'px';B2.style.top=Y+(b+(d-b)*.43)*p.h*s+'px';B2.style.fontSize=Math.min(oh*.46,ow*.18,130)+'px';
  const t=$('ntitle'),room=Math.max(p.top*p.h*s+Y,H*.15);t.style.height=room+'px';t.style.paddingTop=room*.06+'px';t.style.fontSize=(k==='P'?Math.min(W*.172,room*.42):Math.min(W*.115,room*.8))+'px';t.style.gridAutoFlow=k==='P'?'row':'column';t.style.columnGap='.22em';
 }
 new ResizeObserver(fit2).observe($('yard'));
 /* ---- Getting about. hub is the last of the four screens that was open, so everything goes back to where it was opened from. ---- */
 let hub='nmenu',land2=0;const more2={};
 const count=l=>Math.min(3,won[diff][l]||0),sum=m=>count(m*4)+count(m*4+1)+count(m*4+2),star=(c='')=>`<svg class="${c}" viewBox="-13 -13 26 26" aria-hidden="true">${STAR2}</svg>`;
 const arrow=()=>{const b=$('back'),s=b.querySelector('svg');if(on()){s.innerHTML='<path d="M14 5L7 12L14 19"/>';if(!b.hidden)backTo('Back')}else s.innerHTML='<path d="M3 11L12 4L21 11M6 10V20H18V10"/>'};
 const DRAW={
  nmenu(){chip()},
  nmaps(){$('nlands').innerHTML=NAMES2.map((n,i)=>`<button class="ntoy" data-m="${i}" aria-label="${n}, ${sum(i)} of 9 stars">${img('land'+i)}<span>${n}${sum(i)?`<small>${star()}${sum(i)}</small>`:''}</span></button>`).join('')+`<button class="ntoy" data-m="any">${img('g-dice')}<span>Surprise me!</span></button>`;
   const all=NAMES2.reduce((s,_,i)=>s+sum(i),0);$('total').innerHTML=`<span class="star on" style="display:inline">★</span> ${all}<small>/${GAUGE}</small>`;$('total').setAttribute('aria-label',`${all} of ${GAUGE} stars on ${HARD[diff][0]}`);$('total').hidden=false},
  nland(){const m=land2,next=plus.on('next')?[0,1,2].find(s=>!count(m*4+s)):-1,best=won[diff][m*4+3]||0,src=`${PIC}land${m}.webp`;if($('nlpic').getAttribute('src')!==src)$('nlpic').src=src;
   $('nline').innerHTML=[0,1,2].map(s=>{const n=count(m*4+s);return`<button data-l="${m*4+s}" class="${s===next?'next':''}" aria-label="${stopName(m*4+s)}, ${n} of 3 stars"><b>${s+1}</b><span class="nstars">${[0,1,2].map(k=>star(k<n?'':'off')).join('')}</span></button>`}).join('')+`<button data-l="${m*4+3}" aria-label="${stopName(m*4+3)}, best ${best} trains"><b><svg viewBox="0 0 24 24"><path d="M12 12C9 7 3 7 3 12S9 17 12 12S21 7 21 12S15 17 12 12"/></svg></b><span class="nstars">${best?`Best ${best}`:'Forever'}</span></button>`;
   $('nhard').innerHTML=HARD.map(([n],i)=>`<button data-d="${i}" aria-pressed="${i===diff}">${n}</button>`).join('')},
  nmore(){$('nmoreg').innerHTML=[['abc','Letters'],['num','Numbers'],['two','Two players']].map(([k,n])=>`<button class="ntoy" data-g="${k}">${img('g-'+k)}<span>${n}</span></button>`).join('')+plus.tiles.filter(t=>plus.on(t.id)).map(t=>`<button class="ntoy" data-plus="${t.id}">${img('g-'+t.id)}<span>${t.name}</span></button>`).join('')}};
 function show3(id,words){
  hub=id;only(id);if(G)G.run=false;document.body.classList.toggle('n-lobby',id==='nmenu');document.body.classList.toggle('n-maps',id==='nmaps');
  for(const i of['pause','trip','total'])$(i).hidden=true;$('name').hidden=id==='nmenu';$('name').textContent=id==='nmaps'?'Where shall we go?':id==='nland'?NAMES2[land2]:more2[id]||'More games';backTo(id==='nmenu'?'':'Back');arrow();
  DRAW[id]?.();tune(1,-1);fit2();if(words)talk(words);
 }
 const hubNow=()=>HUBS.find(i=>!$(i).hidden),first=()=>$(hub).querySelector('button').focus({preventScroll:true});
 {const was=only;only=function(id){was(id);if(!HUBS.includes(id))document.body.classList.remove('n-lobby','n-maps');film()}}
 {const was=home;home=function(){if(on())show3(hub);else was()}}
 {const was=menu;menu=function(){
  if(!on())return was();only('start');if(G)G.run=false;document.body.classList.add('menu');for(const i of['pause','trip','total','name'])$(i).hidden=true;chip();backTo('');fit2();film();tune(1,-1)}}
 {const was=pass;pass=function(dt){if(!on())was(dt)}}
 {const was=play;play=function(l,from,m='',s=0){hub=m?'nmore':'nland';if(!m)land2=l>>2;was(l,from,m,s);arrow()}}
 {const was=visit;visit=function(id,title){was(id,title);arrow()}}
 {const was=workshop;workshop=function(from){was(from);arrow()}}
 {const was=card;card=function(...a){was(...a);$('leave').textContent=on()?mode?'More games':'Choose a stop':'Choose a map'}}
 // How hard: what it means, and who made the whistles, are both in Settings now.
 {const was=roster;roster=function(){was();$('how2')?.remove();if(on())$('level2').insertAdjacentHTML('afterend',`<p id="how2">${HARD[diff][1]}</p>`)}}
 {const was=$('back').onclick;$('back').onclick=()=>{const h=on()&&hubNow();if(!h)return was();wake();plus.knock();if(h==='nland'){show3('nmaps');$('nlands').children[land2].focus({preventScroll:true})}else{show3('nmenu');first()}}}
 {const was=$('play').onclick;$('play').onclick=()=>{if(!on())return was();wake();show3('nmenu',"Let's play trains! What shall we play?");first();if(!R&&/could not start/.test($('how').textContent))say($('how').textContent)}}
 const toLand=(m,w='')=>{land2=m;show3('nland',`${w}${NAMES2[m]}!`);($('nline').querySelector('.next')||$('nline').firstChild).focus({preventScroll:true})};
 for(const i of HUBS)$(i).addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const d=b.dataset;wake();
  if(d.g){open(e);return}
  if(d.plus){if(R)plus.tiles.find(t=>t.id===d.plus).go();return}
  if(d.l){if(R)play(+d.l);return}
  plus.knock();
  if(d.to==='shop')workshop();else if(d.to){show3(d.to,d.to==='nmaps'?'Where shall we go?':'More games!');first()}
  else if(d.m)d.m==='any'?toLand(Math.random()*NAMES2.length|0,'Surprise! '):toLand(+d.m);
  else if(d.d){diff=+d.d;save();DRAW.nland();$('nhard').children[diff].focus({preventScroll:true})}
 });
 const count2=GAMES.num[0];
 plus.add({id:'screens',name:'New start page and menus',about:'One Play button, big picture tiles and toy lands. Off: the start page and Maps page from before',set:v=>{
  document.body.classList.toggle('n-on',v);GAMES.num[0]=v?'Numbers':count2;const p=$('play');
  if(v){p.innerHTML='<svg viewBox="0 0 20 22" aria-hidden="true"><path d="M3 2.500Q3 0 5.200 1.300L18 9.300Q20 11 18 12.700L5.200 20.700Q3 22 3 19.500Z"/></svg>Play';p.classList.add('n2');$('start').append(p);($('carry')||$('adult')).after($('thanks'))}
  else{p.textContent='Play';p.classList.remove('n2');p.removeAttribute('style');$('begin').prepend(p);$('home').append($('thanks'));pic='';$('npic').innerHTML='';hub='nmenu'}
  arrow();if(!$('settings').hidden)roster()}});
 Object.assign(window.yard,{home:()=>home(),menu:()=>menu(),workshop:f=>workshop(f),only:i=>only(i),openReady:i=>openReady(i),readyLand:i=>readyLand(i),poke:e=>poke(e)});
 plus.screens2={get hub(){return hub},get land(){return land2},menu:()=>{show3('nmenu');first()},
  // One more screen of its own, opened from the main menu.
  add(id,name,html){make(id,name,html);HUBS.push(id);more2[id]=name},show(id,words){show3(id,words);first()}};
}
