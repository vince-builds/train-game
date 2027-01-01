/* Hidden whistles: 78 golden whistles. Every map has one at each stop, hidden a little better each time: half behind something
   at the first, inside something that rustles at the second, and at the third it peeps out here and there and ducks away again.
   In Forever it does the same, once the round has been going for a while. Explore the world has three in every land, and there
   is one on the main menu. Tapping one plays a hidden recording and counts it in the Sticker book.
   The recordings are the files in voice/hidden, in order of name: the first is for Meadow, the second for Seaside and so on,
   and they are used again when there are fewer than whistles. While that folder is empty there are no whistles anywhere.
   Which ones have been found is kept in the browser as junction-whistles: 0 to 10 for the first stop in each land, 11 for the main menu,
   12 to 22 for the second stop, 23 to 33 for the third, 34 to 44 for Forever, 100 to 132 for Explore the world.
   To remove for good: delete this file, then build. */
{
 const KEY2='junction-whistles',MENU=11,ALL=78,FAR=100,DRAWN=42,TAP=48,real=i=>Number.isInteger(i)&&(i>=0&&i<45||i>=FAR&&i<FAR+33),numOf=l=>[0,12,23,34][l%4]+(l>>2);
 let found=[];try{const k=JSON.parse(localStorage.getItem(KEY2));if(Array.isArray(k))found=[...new Set(k.filter(real))]}catch{}
 const clips2=()=>[...plus.narrator?.list().keys()||[]].filter(k=>k.startsWith('hidden/')),live=()=>plus.on('whistles')&&clips2().length>0;
 const BODY='M-12 -7H4A8 8 0 1 1 -3.500 1.500L-4 0H-12Q-13 0 -13 -1V-6Q-13 -7 -12 -7Z',
  PIC2=`<path d="${BODY}" fill="#fffbe6" stroke="#fffbe6" stroke-width="5.500" stroke-linejoin="round"/><path d="${BODY}" fill="#ffc933" stroke="#6b3f0c" stroke-width="1.800" stroke-linejoin="round"/><path d="M-11 -5H3" stroke="#fff3c0" stroke-width="1.600" stroke-linecap="round"/><path d="M-4 -7V-3.500H0V-7Z" fill="#6b3f0c"/><circle cx="4.500" cy="1.500" r="2.600" fill="#6b3f0c"/><path class="glint" d="M8 -14L9.800 -9.800L14 -8L9.800 -6.200L8 -2L6.200 -6.200L2 -8L6.200 -9.800Z" fill="#fff" stroke="#d99a00" stroke-width=".5"/>`;
 plus.css(`#nwhistle,#mwhistle{cursor:pointer;outline:none}.wig{transform-box:fill-box;transform-origin:50% 60%;animation:nwig 3s ease-in-out infinite}@keyframes nwig{0%,76%,100%{transform:rotate(0)}80%,88%{transform:rotate(-13deg)}84%,92%{transform:rotate(13deg)}}
.rustle{transform-box:fill-box;transform-origin:50% 96%;animation:nrus 3.4s ease-in-out infinite}@keyframes nrus{0%,62%,100%{transform:rotate(0)}68%,80%,92%{transform:rotate(-5deg) scale(1.03)}74%,86%{transform:rotate(5deg) scale(1.03)}}
.peep{transform-box:fill-box;transform-origin:50% 100%;animation:npeep .5s ease-out}@keyframes npeep{from{transform:translateY(14px) scale(.2)}}
.glint{transform-box:fill-box;transform-origin:50% 50%;animation:nglint 3s ease-in-out infinite}@keyframes nglint{0%,70%,100%{transform:scale(0) rotate(0);opacity:0}84%{transform:scale(1.35) rotate(45deg);opacity:1}}
#nwhistle:focus-visible circle,#mwhistle:focus-visible{stroke:#fff;stroke-width:4;outline:4px solid #fff}
.nlow #mwhistle{position:relative;width:52px;padding:0;background:none;box-shadow:none;border-radius:16px;display:grid;place-items:center;overflow:visible;justify-self:center}.nlow #mwhistle:hover{background:none}.nlow #mwhistle svg{width:${DRAWN}px;height:36px;stroke:none;overflow:visible;fill:initial;padding:0}
#mwhistle i{position:absolute;left:50%;top:50%;width:14px;height:14px;margin:-7px;pointer-events:none;background:#ffd23f;clip-path:polygon(50% 0,62% 38%,100% 50%,62% 62%,50% 100%,38% 62%,0 50%,38% 38%)}
.nlow.w0{grid-template-columns:52px 1fr 1fr}.nlow.w1{grid-template-columns:1fr 52px 1fr}.nlow.w2{grid-template-columns:1fr 1fr 52px}.nlow.w0,.nlow.w1,.nlow.w2{column-gap:clamp(6px,1.4vmin,14px)}
#book #dads{margin:-6px 0 14px;font-size:20px}@media(prefers-reduced-motion:reduce){.glint{opacity:.9}.rustle,.peep{animation:none}}`);
 /* ---- Playing the hidden recording. It waits for a spoken line to end, and a line that comes meanwhile waits for it. ---- */
 let src=null,later=null,due=0;
 const busy2=()=>{try{if(speechSynthesis.speaking)return true}catch{}return!!plus.narrator?.playing};
 const speak3=talk;talk=function(t){if(src){later=t;return}speak3(t)};
 function drop3(){clearTimeout(due);later=null;const s=src;src=null;try{s?.stop()}catch{}}
 function clip(m){
  const all=clips2();if(!all.length)return;drop3();let calmFor=0,left=80;
  const wait=()=>{calmFor=busy2()?0:calmFor+1;if(calmFor<2&&left-->0){due=setTimeout(wait,110);return}
   if(!sound||!sfx||!audio)return;const mine2=due={};plus.narrator.unpack(all[m%all.length]).then(({b,from,to})=>{
    if(due!==mine2||!sound||!sfx)return;const g=audio.createGain(),s=audio.createBufferSource(),a=Math.max(0,from-.05),z=Math.min(b.duration,to+.1);g.gain.value=Math.min(1,sfx/80);s.buffer=b;s.connect(g).connect(audio.destination);
    src=s;s.onended=()=>{g.disconnect();if(src!==s)return;src=null;const t=later;later=null;if(t)speak3(t)};s.start(audio.currentTime+.02,a,z-a);hush(z-a)}).catch(()=>{})};wait();
 }
 {const was=speaker;speaker=function(){was();if(!sound||!sfx)drop3()}}
 function keep3(m){if(!found.includes(m)){found.push(m);try{localStorage.setItem(KEY2,JSON.stringify(found))}catch{}}plus.good();clip(m)}
 /* ---- In the map games ---- */
 let got=false,spot3=null,last3={};
 // Good places in this round: beside something in the scenery, and clear of the tracks, trains, arrows, stations, animals and edges.
 function spots(){
  const b=map.getBoundingClientRect(),W=tall?600:1000,H=tall?1000:600,s=Math.min(b.width/W,b.height/H);if(!s)return[];
  const ox=b.left+(b.width-W*s)/2,oy=b.top+(b.height-H*s)/2,r=TAP/2/s,rect=e=>{const q=e.getBoundingClientRect();return{l:(q.left-ox)/s,t:(q.top-oy)/s,r:(q.right-ox)/s,b:(q.bottom-oy)/s,e}},away=(q,x,y)=>Math.hypot(Math.max(q.l-x,0,x-q.r),Math.max(q.t-y,0,y-q.b));
  const x0=-(b.width/s-W)/2,y0=-(b.height/s-H)/2,pad=r+6/s,dots=[],t=theme();for(const e of G.nodes)e.p?.forEach((q,i)=>{if(i%4===0)dots.push(q)});
  const toys=[...$('land').querySelectorAll(':scope>g:not(.far) .toy')].map(e=>({...rect(e),n:e.dataset.n})).filter(q=>q.r>x0&&q.l<W-x0&&q.b>y0&&q.t<H-y0),pets=toys.filter(q=>q.n==='critter'),things=toys.filter(q=>q.n!=='critter'),hump=$('hump')&&rect($('hump'));
  const free=(x,y)=>{
   if(x<x0+pad||x>W-x0-pad||y<y0+pad||y>H-y0-pad)return false;
   if(y<y0+58/s+r&&Math.abs(x-W/2)<250/s)return false;// where the words come up
   const[a,c]=tall?[y,x]:[x,y];
   if(a<78+r&&c>170-r&&c<430+r||Math.hypot((a-385)/1.8,c-560)<62+r||t.sea&&c<coast(a)+r+14||lv%4===2&&Math.abs(a-RIVER)<40+r||Math.hypot(a-COW,c-300)<60+r)return false;
   if(dots.some(q=>Math.hypot(q[0]-x,q[1]-y)<r+36)||G.sw.some(n=>{const[X,Y]=pt(n);return Math.hypot(X-x,Y-y)<r+62}))return false;
   if(G.st.some(n=>{const[X,Y]=pt(n),[fx,fy]=tall?[X,Y+58]:[X+64,Y-2];return away({l:X-40,r:X+46,t:Y-37,b:Y+40},x,y)<r+4||Math.hypot(fx-x,fy-y)<r+34}))return false;
   return!(hump&&away(hump,x,y)<r+4)&&!pets.some(q=>away(q,x,y)<r+2)};
  const list=[],add=(x,y,own,cost)=>{if(!free(x,y))return;const under=things.filter(q=>q!==own&&away(q,x,y)<r);list.push({x,y,own,under:under.map(q=>q.e),cost:cost+under.reduce((n,q)=>n+(q.n==='flower'?.5:2),0)})};
  for(const q of things){if(['flower','boat'].includes(q.n))continue;for(const w of[1,-1])for(const up of[.8,1.4])add(w>0?q.r+r+1:q.l-r-1,q.b-r*up,q,up>1?.3:0)}
  if(list.length<3)for(let x=x0+pad;x<W-x0;x+=14)for(let y=y0+pad;y<H-y0;y+=14)add(x,y,null,3+Math.min(5,...things.map(q=>away(q,x,y)/r)));
  // The best four, well apart from each other.
  list.sort((p,q)=>p.cost-q.cost);const best=[];for(const gap2 of[200,120])for(const c of list)if(best.length<4&&best.every(q=>Math.hypot(q.x-c.x,q.y-c.y)>gap2))best.push(c);
  return best.map(c=>{const q=c.own,cx=q&&(q.l+q.r)/2,cy=q&&(q.t+q.b)/2;return{...c,z:DRAWN/28/s,r,mid:q&&free(cx,cy)&&q.r-q.l<190/s?{x:cx,y:cy,r:Math.max(r,Math.min(60/s,(q.r-q.l)/2)),top:q.t}:null}});
 }
 let peep3=0;const clear3=()=>{clearTimeout(peep3);$('nwhistle')?.remove();$('nwpic')?.remove();for(const e of map.querySelectorAll('.rustle'))e.classList.remove('rustle')};
 function hang(){
  clear3();if(got||mode||!G||!live())return;const all=spots();if(!all.length)return;const l=lv,m=numOf(l),how=l%4,old=spot3||last3[m],far=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y);
  const fit3=how===1?all.filter(c=>c.mid):how===0?all.filter(c=>c.own&&!c.under.length):[],use=fit3.length?fit3:all;
  // The same place when the screen is only turned or made bigger, and another place in a new round.
  const c=spot3?use.reduce((p,q)=>far(q,spot3)<far(p,spot3)?q:p):(()=>{const o=old?use.filter(q=>(q.x-old.x)**2+(q.y-old.y)**2>8100):use,l=o.length?o:use;return l[Math.random()*l.length|0]})();
  spot3=last3[m]=c;
  const make3=(x,y,r2,pic)=>{
   const g=document.createElementNS(NS,'g');g.id='nwhistle';g.setAttribute('role','button');g.setAttribute('tabindex',0);g.setAttribute('aria-label','A hidden whistle');g.setAttribute('transform',`translate(${x.toFixed(1)} ${y.toFixed(1)})`);g.innerHTML=`<circle r="${r2.toFixed(1)}" fill="transparent"/>${pic}`;
   const take=e=>{e.preventDefault();e.stopPropagation();wake();if(got)return;got=true;clear3();keep3(m);
    if(calm.matches)return;const up=document.createElementNS(NS,'g');up.innerHTML=PIC2;$('party').append(up);up.animate([{transform:`translate(${x}px,${y}px) scale(${c.z})`,opacity:1},{transform:`translate(${x}px,${y-46*c.z}px) scale(${c.z*2})`,opacity:1,offset:.7},{transform:`translate(${x}px,${y-60*c.z}px) scale(${c.z*2})`,opacity:0}],{duration:1300,easing:'ease-out',fill:'forwards'}).onfinish=()=>up.remove();
    for(let i=0;i<12;i++){const q=document.createElementNS(NS,'path'),a=i*.524,l=(34+i%3*14)*c.r/24;q.setAttribute('d',starPath(12));q.setAttribute('fill',i%2?'#ffd23f':'#fff');$('party').append(q);q.animate([{transform:`translate(${x}px,${y}px) scale(.3)`,opacity:1},{transform:`translate(${x+Math.cos(a)*l}px,${y+Math.sin(a)*l}px) scale(1.4) rotate(90deg)`,opacity:0}],{duration:1000,easing:'ease-out',fill:'forwards'}).onfinish=()=>q.remove()}};
   g.addEventListener('pointerdown',take);g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' ')take(e)});$('party').before(g);return g};
  const whole=(k='')=>`<g transform="scale(${c.z.toFixed(3)})translate(1 -1)"><g class="${k}"><g class="wig">${PIC2}</g></g></g>`,open3=c=>{for(const e of c.under)e.parentNode.style.display='none'};
  if(how===1&&c.mid){
   // Inside it: only the thing itself gives a rustle and a glint. A tap on it shakes the whistle out.
   const q=c.mid;c.own.e.classList.add('rustle');make3(q.x,q.y,q.r,`<g transform="translate(0 ${(q.top-q.y+8).toFixed(1)})scale(${(c.z*.9).toFixed(3)})translate(-8 8)"><path class="glint" d="M8 -14L9.800 -9.800L14 -8L9.800 -6.200L8 -2L6.200 -6.200L2 -8L6.200 -9.800Z" fill="#fff" stroke="#d99a00" stroke-width=".5"/></g>`);return}
  if(how===0&&c.own&&!c.under.length){
   // Half behind it: the picture goes under the thing, the place to tap stays on top.
   const side=c.x>(c.own.l+c.own.r)/2?-1:1,x=c.x+side*c.r*.95,p=document.createElementNS(NS,'g');p.id='nwpic';p.setAttribute('pointer-events','none');p.setAttribute('transform',`translate(${x.toFixed(1)} ${c.y.toFixed(1)})scale(${(side<0?1:-1)*1} 1)`);p.innerHTML=`<g transform="scale(${(c.z*1.05).toFixed(3)})">${PIC2}</g>`;
   const t=c.own.e.parentNode;t.before(p);make3(c.x+side*c.r*.45,c.y,c.r,'');return}
  if(how>1){
   // Here and there: it peeps out for a while, ducks away, and peeps out somewhere else.
   let k=use.indexOf(c);const show3=()=>{if(got||!G||lv!==l)return;const q=use[k%use.length];spot3=q;open3(q);$('nwhistle')?.remove();c.z=q.z;c.r=q.r;make3(q.x,q.y,q.r,whole('peep'));peep3=setTimeout(()=>{$('nwhistle')?.remove();k++;peep3=setTimeout(show3,1600)},use.length>1?6500:9000)};
   how===3&&!began3?(peep3=setTimeout(()=>{began3=true;show3()},20000)):show3();return}
  open3(c);make3(c.x,c.y,c.r,whole());
 }
 let began3=false;
 {const was=reset;reset=function(){got=began3=false;spot3=null;clear3();was()}}
 {const was=draw;draw=function(){was();hang()}}
 let wait3=0;new ResizeObserver(()=>{clearTimeout(wait3);wait3=setTimeout(()=>{if(G&&!mode&&playing()&&!got)hang()},120)}).observe($('yard'));
 /* ---- On the main menu: a little space of its own beside the workshop or the sticker book, never on a button. ---- */
 const low=document.querySelector('.nlow');let got2=false,at2=Math.random()*3|0,shown2=false;
 function menu3(){
  if(!low)return;$('mwhistle')?.remove();low.classList.remove('w0','w1','w2');if(got2||!live())return;shown2=true;
  const b=document.createElement('button');b.id='mwhistle';b.setAttribute('aria-label','A hidden whistle');b.innerHTML=`<svg viewBox="-14 -12 28 24" aria-hidden="true"><g class="wig">${PIC2}</g></svg>`;low.classList.add('w'+at2);low.insertBefore(b,low.children[at2]||null);
  b.onclick=e=>{e.stopPropagation();wake();if(got2)return;got2=true;b.firstChild.style.visibility='hidden';keep3(MENU);
   if(!calm.matches)for(let i=0;i<9;i++){const s=document.createElement('i'),a=i*.698,r=38+i%3*14;b.append(s);s.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r}px) scale(1.3) rotate(90deg)`,opacity:0}],{duration:900,easing:'ease-out',fill:'forwards'}).onfinish=()=>s.remove()}};
 }
 {const was=only;only=function(id){was(id);if(id){drop3();clearTimeout(peep3)}if(id==='start'){if(shown2)at2=(at2+1+(Math.random()*2|0))%3;shown2=got2=false}if(id==='nmenu')menu3()}}
 {const was=book;book=function(){was();if(live()&&found.length)$('book').firstElementChild.insertAdjacentHTML('afterend',`<p id="dads">Dad’s whistles: ${found.length} of ${ALL}</p>`)}}
 plus.add({id:'whistles',name:'Hidden whistles'});
 // For the other parts of the game: how many, which ones, and one more found somewhere else.
 plus.whistles={spots,total:ALL,get count(){return found.length},has:i=>found.includes(i),list:()=>[...found],far:()=>live()?found.filter(i=>i>=FAR).map(i=>i-FAR):[],takeFar:i=>{if(real(FAR+i))keep3(FAR+i)}};
}
