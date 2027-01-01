/* What the additions share: extra screens, tiles for More games, a few sounds, and trains seen from the side.
   Nothing here changes the game by itself. There are no on/off switches any more: every addition is always on,
   also on a device where one had been switched off (the old list, junction-extras, is left alone and not read). */
const plus={list:[],screens:[],tiles:[],after:[]};
plus.on=()=>true;
plus.css=t=>{const s=document.createElement('style');s.textContent=t;document.head.append(s)};
// id, name: what it is. set: called once with true when it starts.
plus.add=a=>{plus.list.push(a);try{a.set?.(true)}catch(e){console.error(a.id,e)}};

plus.css(`.xscreen{position:absolute;inset:0;overflow:hidden}.xscreen>svg{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation;user-select:none;-webkit-user-select:none}.xscreen .tap{cursor:pointer;outline:none}.xscreen .tap:focus-visible .halo{stroke:#fff;stroke-width:9}.halo{animation:ghost .7s ease-in-out infinite alternate}
.xbar{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));translate:-50% 0;display:flex;gap:14px;width:min(560px,calc(100% - 24px))}.xbar button,.xask button{flex:1;min-height:84px;border:5px solid var(--ink);border-radius:26px;font-size:clamp(23px,5vw,34px);padding:0 8px;color:var(--ink);background:#fff}.xbar button:hover,.xask button:hover{background:#ffeaa3}.xbar .yes{background:#5fdc78}.xbar .yes:hover{background:#4fcf69}.xbar .hint{animation:beat .6s ease-in-out infinite;outline:6px solid #fff}
@media(max-height:520px){.xbar button{min-height:60px;font-size:24px;border-radius:20px}}
body.moretiles #games{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:900px){body.moretiles #games{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-width:640px){body.moretiles #games{grid-template-columns:repeat(2,minmax(0,1fr))}}`);
/* ---- Screens and tiles ---- */
// id, title, label, html, and open, close, step and tap to run it. tap gets the data-tap of whatever was touched.
plus.screen=s=>{
 const el=document.createElement('section');el.id=s.id;el.className='xscreen';el.hidden=true;el.setAttribute('aria-label',s.title);el.innerHTML=s.html;$('settings').after(el);s.el=el;SCREENS.push(s.id);plus.screens.push(s);
 const hit=e=>{const g=e.target.closest?.('[data-tap]');if(g&&el.contains(g)){wake();s.tap(g.dataset.tap,g)}};
 el.addEventListener('pointerdown',e=>{if(e.target.closest('svg [data-tap]')){e.preventDefault();hit(e)}});
 el.addEventListener('click',e=>{if(e.target.closest('button[data-tap]'))hit(e)});
 el.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('svg [data-tap]')){e.preventDefault();hit(e)}});
 new ResizeObserver(()=>{if(!el.hidden)s.size?.()}).observe(el);
 return el;
};
plus.show=s=>{visit(s.id,s.title);s.open()};
plus.now=()=>plus.screens.find(s=>!s.el.hidden);
{const was=$('back').onclick;$('back').onclick=()=>plus.now()?leave():was()}
{const was=only;only=function(id){const s=plus.now();if(s&&s.id!==id)s.close?.();was(id)}}
// A tile on the Maps page, and in More games.
plus.tile=t=>plus.tiles.push(t);
{const was=home;home=function(){
 was();const more=plus.tiles.filter(t=>plus.on(t.id));document.body.classList.toggle('moretiles',more.length>0);
 $('games').insertAdjacentHTML('beforeend',more.map(t=>`<button data-plus="${t.id}">${t.svg()}<span>${t.name}</span></button>`).join(''));
}}
$('leave').onclick=()=>home();
$('games').onclick=e=>{const b=e.target.closest('[data-plus]');if(!b)return open(e);wake();if(R)plus.tiles.find(t=>t.id===b.dataset.plus).go()};
{const was=frame;frame=t=>{const dt=Math.min(.05,(t-last)/1000);was(t);plus.now()?.step?.(dt);for(const f of plus.after)f(dt)}}
// A piece of the rules' memory.
plus.room=bytes=>{const p=R.blood_alloc(bytes,16)>>>0;if(!p)throw Error('no memory');return p};
plus.seed=()=>Math.random()*2**32>>>0;
// Wide, or tall: how much to draw so that it all fits.
plus.frame=(el,wide,high)=>{const b=el.getBoundingClientRect(),t=b.height>b.width*1.05,[W,H]=t?high:wide;return{W,H,tall:t,px:Math.min(b.width/W,b.height/H)||1}};

/* ---- Sounds, made from struck metal and moving air, like the real things ---- */
// Something struck: a few pure tones that die away at different speeds. kind: bell or wood.
plus.strike=(f,vol=.05,life=.9,wait=0,kind='bell')=>{
 if(!sound||!audio)return;const t=audio.currentTime+wait;
 for(const[q,g,l]of kind==='bell'?[[1,1,1],[2.76,.45,.55],[5.4,.22,.3],[8.93,.1,.18]]:[[1,1,1],[2.6,.5,.5],[5.2,.2,.25]]){
  const o=audio.createOscillator(),v=audio.createGain(),d=life*l;o.frequency.value=f*q;if(f*q>12000)continue;
  v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(vol*g,t+.002);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(out);o.start(t);o.stop(t+d+.02);
 }
};
plus.knock=()=>{plus.strike(440,.07,.07,0,'wood')};
plus.good=()=>[523,659,784].forEach((f,i)=>plus.strike(f,.07,.55,i*.11,'wood'));
plus.hooray=()=>[523,659,784,1047].forEach((f,i)=>plus.strike(f,.05,1.1,.1+i*.12));
plus.no=()=>[196,175].forEach((f,i)=>plus.strike(f,.09,.12,i*.13,'wood'));
plus.air=(...a)=>{if(sound&&audio)gust(...a)};
// Two cars meeting, a hook taking hold.
plus.clunk=()=>{plus.air('lowpass',420,.8,.26,.003,.03,.16);plus.air('bandpass',1700,2,.08,.002,.01,.05,.02);plus.strike(310,.03,.3)};

/* ---- Trains from the side. The rails are at y=0 and the train faces right. ---- */
const SIDE_ST=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`;
plus.wheels=(xs,r=15)=>xs.map(x=>`<g transform="translate(${x} ${-r})"><g class="hub"><circle r="${r}" fill="#33373d" stroke="${INK}" stroke-width="3"/><circle r="${r*.5}" fill="#9aa1a8"/><path d="M0 ${-r*.8}V${r*.8}M${-r*.8} 0H${r*.8}" stroke="#d5dade" stroke-width="3"/></g></g>`).join('');
// An engine, 190 long. flip: facing left, with its letter still the right way round.
plus.engine=(i,flip=false)=>{
 if(look[i].kind>1)return plus.engineK(i,flip,look[i].kind);
 const[l,c,k]=COL[i],s=look[i],t=TRIM[s.trim],west=s.kind===1;
 return`<g transform="${flip?'scale(-1 1)':''}"><rect x="-92" y="-40" width="178" height="13" rx="3" fill="#2b2e33" ${SIDE_ST}/><path d="M82 -38L104 -6H80Z" fill="${west?'#d3203a':t}" ${SIDE_ST}/>
 <path d="M56 -96L51 -128H79L74 -96Z" fill="#33373d" ${SIDE_ST}/>${west?`<path d="M57 -112L44 -136Q65 -148 86 -136L73 -112Z" fill="#33373d" ${SIDE_ST}/><path d="M45 -134H85" stroke="${t}" stroke-width="6" stroke-linecap="round"/>`:`<rect x="46" y="-136" width="38" height="11" rx="4" fill="${t}" ${SIDE_ST}/>`}<path d="M6 -92Q6 -112 20 -112T34 -92Z" fill="${s.trim?t:'#e2b548'}" ${SIDE_ST}/>
 <rect x="-22" y="-94" width="76" height="54" fill="${c}" ${SIDE_ST}/><rect x="-22" y="-94" width="76" height="54" fill="url(#tube)"/><rect x="0" y="-94" width="6" height="54" fill="${t}"/><rect x="36" y="-94" width="6" height="54" fill="${t}"/>
 <rect x="50" y="-98" width="36" height="60" rx="7" fill="#33373d" ${SIDE_ST}/><circle cx="92" cy="-80" r="8" fill="#fff6c9" ${SIDE_ST}/>
 <path d="M-90 -40V-118H-20V-40Z" fill="${west?'#a5623c':c}" ${SIDE_ST}/><path d="M-100 -114Q-55 -136 -10 -114V-108H-100Z" fill="#2b2e33" ${SIDE_ST}/><rect x="-76" y="-104" width="42" height="24" rx="4" fill="#bfe6f5" ${SIDE_ST}/>
 <circle cx="-55" cy="-59" r="16" fill="${c}" stroke="${k}" stroke-width="3"/><g transform="translate(-55 -58)${flip?'scale(-1 1)':''}"><text style="font-size:24px" fill="${k}">${l}</text></g>
 ${plus.wheels([-66,-22,22],20)}${plus.wheels([64],13)}</g>`};
// The body of every other kind of train from the side: above the frame, from x -92 to 86 and y -114 to -40.
plus.body=(n,c,t)=>{
 const st=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`,R2=(x,y,w,h,f,r=4,o=st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`,no='',p=c==='#ffffff'?'#d3203a':c,sky='#bfe6f5',grid=(xs,y=-88,h=34,w=8)=>xs.map(x=>R2(x,y,w,h,'#2b2e33',2,no)).join(''),panes=(xs,y,w,h,f=sky)=>xs.map(x=>R2(x,y,w,h,f,4,`stroke="${INK}" stroke-width="2.500"`)).join('');
 return{2:()=>R2(-90,-98,92,58,c)+R2(-90,-66,92,7,t,0,no)+grid([-24,-12])+R2(38,-90,46,50,c,9)+R2(40,-66,43,7,t,0,no)+R2(0,-112,42,72,c)+R2(-6,-118,52,10,'#2b2e33',5)+panes([20],-102,17,24)+R2(-70,-108,14,11,'#2b2e33',2)+R2(-46,-108,14,11,'#2b2e33',2),
 3:()=>`<path d="M-90 -40V-104Q-90 -112 -80 -112H30Q60 -110 76 -80Q88 -72 88 -40Z" fill="${c}" ${st}/><path d="M-88 -62H86" stroke="${t}" stroke-width="7"/><path d="M34 -102Q54 -100 66 -80H34Z" fill="${sky}" ${st}/>`+panes([-34,-10,14],-100,16,22)+R2(-72,-119,60,9,'#d7dde2',4),
 4:()=>`<path d="M-90 -40V-96Q-90 -106 -78 -106H8Q48 -104 98 -56Q104 -44 90 -40Z" fill="#f7f9fb" ${st}/><path d="M-88 -58H97Q104 -46 90 -42H-88Z" fill="${p}"/><path d="M26 -96Q48 -88 62 -76H26Z" fill="#25445c" ${st}/>`+panes([-36,-18,0],-94,11,16,'#25445c')+`<path d="M78 -66L90 -58" stroke="#ffe58a" stroke-width="6" stroke-linecap="round"/>`,
 5:()=>R2(-90,-108,176,68,c,8)+R2(-88,-66,172,8,t,0,no)+panes([56],-100,24,26)+grid([-22,-6,10,26],-100,28,9)+R2(-84,-115,150,9,'#d7dde2',4)+`<path d="M-6 -114L18 -128L-6 -142M-22 -142H14" fill="none" stroke="#3a3f46" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"/>`,
 6:()=>R2(-90,-114,178,74,CREAM2,14)+`<path d="M-90 -40V-74H88V-52Q88 -40 76 -40Z" fill="${c}" ${st}/><path d="M-88 -72H86" stroke="${t}" stroke-width="5"/>`+panes([-34,-8,18,44],-104,20,26)+R2(66,-104,16,26,sky,6)+R2(-86,-121,166,10,c,5)+`<path d="M0 -120L-52 -142" stroke="#3a3f46" stroke-width="4.500" stroke-linecap="round"/><circle cx="-52" cy="-142" r="5" fill="#e2b548"/>`,
 7:()=>R2(-90,-114,178,74,STEEL,6)+[-108,-52,-46].map(y=>R2(-88,y,174,2.5,'#8b959e',0,no)).join('')+R2(-88,-68,174,10,p,0,no)+panes([-12,62],-102,20,26,'#25445c')+[-34,20].map(x=>R2(x,-104,18,62,'#e9edf0',2,`stroke="${INK}" stroke-width="2.500"`)+R2(x+4,-98,10,22,'#25445c',2,no)).join(''),
 8:()=>R2(-20,-86,104,46,c,9)+grid([10,24,38],-78,26,8)+R2(-90,-116,72,76,c)+R2(-98,-122,88,11,'#2b2e33',5)+R2(-18,-60,100,6,t,0,no)+R2(56,-106,11,22,'#33373d',2)+`<circle cx="-54" cy="-128" r="7" fill="#ff9d2e" ${st}/>`+panes([-42],-106,18,26),
 9:()=>R2(-90,-102,96,62,c)+R2(-88,-66,92,7,t,0,no)+grid([-24,-12],-92)+R2(2,-114,48,74,'#f7f9fb')+R2(-4,-120,60,10,c,5)+panes([22],-104,22,26)+`<path d="M52 -84Q66 -40 108 -8H62L50 -40Z" fill="#ffb02e" ${st}/><path d="M62 -58Q72 -36 92 -18" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`}[n]()};
plus.engineK=(i,flip,n)=>{const[l,c,k]=COL[i],s=look[i],t=TRIM[s.trim];
 return`<g transform="${flip?'scale(-1 1)':''}"><rect x="-92" y="-42" width="178" height="15" rx="3" fill="#2b2e33" ${SIDE_ST}/>${plus.body(n,c,t)}<circle cx="-60" cy="-76" r="17" fill="${c}" stroke="${k}" stroke-width="3"/><g transform="translate(-60 -75)${flip?'scale(-1 1)':''}"><text style="font-size:24px" fill="${k}">${l}</text></g>${n===4||n===9?'':`<circle cx="87" cy="-54" r="6.500" fill="#fff6c9" ${SIDE_ST}/>`}${plus.wheels([-70,-38,34,64],14)}</g>`};
{
 // The monster truck has its own wheels, so the little ones go.
 {const was=plus.engineK;plus.engineK=(i,flip,n)=>{const s=was(i,flip,n);return n===14?s.replace(plus.wheels([-70,-38,34,64],14),''):s}}
 const wasBody=plus.body;plus.body=(n,c,t)=>{if(n<10)return wasBody(n,c,t);
  const st=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`,s2=`stroke="${INK}" stroke-width="2.500" stroke-linejoin="round"`,R2=(x,y,w,h,f,r=4,o=st)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${o}/>`,p=pale(c),up=(x,y,k=1,q=0)=>`<g transform="translate(${x} ${y})rotate(90)scale(${k})">${fireX(0,0,30,9,q)}</g>`,
   loco=(b,band)=>R2(-24,-96,100,56,b,16)+R2(64,-100,20,60,'#17181c',6)+[-12,14,40].map(x=>R2(x,-97,8,57,band,0,s2)).join('')+R2(-92,-108,68,68,b)+R2(-98,-118,80,13,'#17181c',5)+R2(-78,-100,32,26,'#bfe6f5',4,s2)+`<path d="M44 -96V-118L38 -126H66L60 -118V-96Z" fill="${band}" ${st}/>`;
  return{10:()=>loco(c,'#17181c').replaceAll('#bfe6f5','#ffe9a8')+`<path d="M62 -52Q20 -48 8 -84Q0 -60 -18 -76Q-22 -56 -60 -66Q-40 -44 0 -44H62Z" fill="#ffb02e" ${s2}/>`+up(52,-124,1.25,.1)+R2(-96,-44,120,7,'#c7ced5',3,s2)+fireX(-96,-40,30,7,.4),
  11:()=>`<path d="M-90 -40V-96Q-90 -106 -78 -106H8Q48 -104 98 -56Q104 -44 90 -40Z" fill="#1c2a4a" ${st}/><path d="M-88 -56H97Q104 -46 90 -42H-88Z" fill="${p}"/><path d="M26 -96Q48 -88 62 -76H26Z" fill="#7fe3ff" ${s2}/><path d="M-4 -98L-34 -72H-14L-26 -54L10 -80H-10Z" fill="#ffe23f" ${s2}/>${[-66,0].map(x=>R2(x-9,-122,18,18,'#c8702a',4,s2)+`<circle cx="${x}" cy="-130" r="11" fill="#e8eef2" ${s2}/>`).join('')}${zapX('M-56 -132L-44 -122L-38 -140L-26 -124L-20 -138L-10 -130',4)}`,
  12:()=>loco('#f2b632',p).replaceAll('#17181c','#d99a1c')+`<path d="M-76 -118L-80 -144L-68 -132L-58 -150L-48 -132L-36 -144L-40 -118Z" fill="#ffd23f" ${s2}/><circle cx="-58" cy="-126" r="4" fill="#d3203a"/>${twink(-34,-104,14,.2)}${twink(30,-92,12,1)}${twink(72,-96,12,1.6)}`,
  13:()=>`<path d="M-90 -40V-104Q-90 -112 -80 -112H30Q60 -110 76 -80Q88 -72 88 -40Z" fill="#f7f5ef" ${st}/>${[-104,-88,-72,-56].map(y=>`<rect x="-88" y="${y}" width="98" height="8" fill="#c9252f"/>`).join('')}<path d="M10 -110.500H30Q59 -108 74.500 -79Q86 -71 86 -42H10Z" fill="#25408f"/>${[[22,-98],[22,-76],[22,-54],[42,-64],[62,-54]].map(([x,y])=>star9(x,y,8)).join('')}<path d="M36 -102Q54 -100 66 -80H36Z" fill="#bfe6f5" ${s2}/><path d="M-80 -112V-150" stroke="#8a5a33" stroke-width="5" stroke-linecap="round"/><path d="M-80 -150H-36V-122H-80Z" fill="#f7f5ef" ${s2}/><path d="M-79 -146H-37M-79 -136H-37M-79 -126H-37" stroke="#c9252f" stroke-width="4.500"/><rect x="-79" y="-149" width="18" height="15" fill="#25408f"/><path d="M-88 -43H84" stroke="${p}" stroke-width="5"/>`,
  14:()=>R2(-88,-92,176,30,c,8)+R2(-30,-126,62,38,c,10)+R2(-20,-120,24,22,'#bfe6f5',4,s2)+R2(8,-120,18,22,'#bfe6f5',4,s2)+R2(-88,-104,58,16,c,4)+`<path d="M86 -84Q50 -92 14 -74Q40 -74 52 -66H86Z" fill="#ffb02e" ${s2}/>`+[-36].map(x=>R2(x-5,-146,10,44,'#c7ced5',3,s2)).join('')+up(-36,-144,.8,.3)+[-14,2,18].map(x=>`<circle cx="${x}" cy="-131" r="5.500" fill="#fff6c9" ${s2}/>`).join('')+R2(-60,-62,120,12,'#33373d',4)+[-54,54].map(x=>`<circle cx="${x}" cy="-36" r="35" fill="#1d1f23" ${st}/><circle cx="${x}" cy="-36" r="35" fill="none" stroke="#5b6068" stroke-width="6" stroke-dasharray="6 7"/><circle cx="${x}" cy="-36" r="19" fill="#e6ebef" ${s2}/><circle cx="${x}" cy="-36" r="11" fill="#d3203a"/><circle cx="${x}" cy="-36" r="4.500" fill="#ffd23f"/>`).join(''),
  15:()=>fireX(-88,-76,38,15,.2)+`<path d="M-88 -102H26Q74 -100 100 -74Q74 -48 26 -46H-88Z" fill="#f4f6f8" ${st}/><path d="M34 -101Q76 -98 99 -74Q76 -50 34 -47Q46 -74 34 -101Z" fill="${p}" ${s2}/><path d="M-84 -102L-98 -138H-66L-36 -102Z" fill="${p}" ${st}/><rect x="-84" y="-101" width="14" height="54" fill="${p}"/>${[-34,2].map(x=>`<circle cx="${x}" cy="-78" r="13" fill="#5cc8ff" stroke="#8b959e" stroke-width="5"/>`).join('')}`+R2(-70,-58,70,17,'#dfe6ec',8,s2)+fireX(-70,-49,24,6,.5),
  16:()=>R2(-90,-62,176,22,p,5)+`<path d="M-84 -62L-74 -104H30L72 -62Z" fill="#dff0ff" ${st}/><path d="M-74 -104L-48 -62L-20 -104Z" fill="#ffc2dd"/><path d="M-20 -104L-48 -62H10Z" fill="#fff"/><path d="M-20 -104L10 -62L30 -104Z" fill="#d9c8ff"/><path d="M30 -104L10 -62H70Z" fill="#c9f5d8"/>${[['#ff86bd',-58,26],['#5cc8ff',-26,38],['#4fdc84',4,28],['#ffe06b',28,20]].map(([f,x,h])=>`<path d="M${x-10} -104L${x} ${-104-h}L${x+10} -104Z" fill="${f}" ${s2}/>`).join('')}${twink(-52,-92,14,.1,'#fff')}${twink(20,-88,12,.9,'#fff')}`}[n]()};
}
// What a car can carry, in the order of the workshop's loads.
plus.CARGO=['Coal','Logs','Presents','Ducks','Sweets','Gold','Pumpkins','Teddies'];
plus.load=(i,z=1)=>`<g transform="scale(${z})">${LOADS[i]}</g>`;
// The sky and hills behind a screen, big enough to fill any shape of window.
plus.vista=(m,y)=>{const t=MAPS[m],dark=m===4||m===5,sky=dark?'#22304d':m===9?'#1c5f86':'#bfe6fb';return`<rect x="-2000" y="-2000" width="5000" height="${2000+y}" fill="${sky}"/>${dark?Array.from({length:40},(_,i)=>`<circle cx="${i*173%2000-500}" cy="${i*97%Math.max(60,y-90)}" r="${1.5+i%3}" fill="#fff"/>`).join(''):[[120,60],[520,95],[880,45],[1300,80],[-260,70]].map(([x,b])=>`<g fill="#fff" opacity=".85"><ellipse cx="${x}" cy="${b}" rx="54" ry="17"/><ellipse cx="${x-14}" cy="${b-13}" rx="24" ry="17"/><ellipse cx="${x+18}" cy="${b-9}" rx="20" ry="14"/></g>`).join('')}<path d="M-2000 ${y+4}V${y-70}Q-900 ${y-150} -300 ${y-60}T300 ${y-80}T820 ${y-60}T1500 ${y-90}T3000 ${y-60}V${y+4}Z" fill="${t.hill[1]}" opacity=".75"/><rect x="-2000" y="${y}" width="5000" height="2400" fill="${t.g}"/>`};
plus.rail=y=>`<rect x="-2000" y="${y}" width="5000" height="22" fill="#d8c6a5"/>${Array.from({length:100},(_,i)=>`<rect x="${-1500+i*40}" y="${y+4}" width="22" height="9" rx="2" fill="#6a4630"/>`).join('')}<rect x="-2000" y="${y-1}" width="5000" height="6" fill="#6d757d"/>`;
plus.party=(host,x,y,l=110)=>{if(calm.matches)return;for(let i=0;i<18;i++){const g=document.createElementNS(NS,'g'),a=i*.7,r=l+i%4*30;g.setAttribute('transform',`translate(${x} ${y})`);g.setAttribute('pointer-events','none');g.innerHTML=`<path d="${starPath(12)}" fill="${HUE[i%5]}" stroke="#fff" stroke-width="1.500"/>`;host.append(g);g.firstChild.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r*.8-40}px) rotate(${i*40}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r+50}px) rotate(${i*70}deg)`,opacity:0}],{duration:1600,easing:'ease-out',fill:'forwards'}).onfinish=()=>g.remove()}};
plus.prize=n=>{gears=Math.min(999,gears+n);save()};
window.yard.plus=plus;
