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
 const[l,c,k]=COL[i],s=look[i],t=TRIM[s.trim];
 return`<g transform="${flip?'scale(-1 1)':''}"><rect x="-92" y="-40" width="178" height="13" rx="3" fill="#2b2e33" ${SIDE_ST}/><path d="M82 -38L104 -6H80Z" fill="${t}" ${SIDE_ST}/>
 <path d="M56 -96L51 -128H79L74 -96Z" fill="#33373d" ${SIDE_ST}/><rect x="46" y="-136" width="38" height="11" rx="4" fill="${t}" ${SIDE_ST}/><path d="M6 -92Q6 -112 20 -112T34 -92Z" fill="${s.trim?t:'#e2b548'}" ${SIDE_ST}/>
 <rect x="-22" y="-94" width="76" height="54" fill="${c}" ${SIDE_ST}/><rect x="-22" y="-94" width="76" height="54" fill="url(#tube)"/><rect x="0" y="-94" width="6" height="54" fill="${t}"/><rect x="36" y="-94" width="6" height="54" fill="${t}"/>
 <rect x="50" y="-98" width="36" height="60" rx="7" fill="#33373d" ${SIDE_ST}/><circle cx="92" cy="-80" r="8" fill="#fff6c9" ${SIDE_ST}/>
 <path d="M-90 -40V-118H-20V-40Z" fill="${c}" ${SIDE_ST}/><path d="M-100 -114Q-55 -136 -10 -114V-108H-100Z" fill="#2b2e33" ${SIDE_ST}/><rect x="-76" y="-104" width="42" height="24" rx="4" fill="#bfe6f5" ${SIDE_ST}/>
 <circle cx="-55" cy="-59" r="16" fill="${c}" stroke="${k}" stroke-width="3"/><g transform="translate(-55 -58)${flip?'scale(-1 1)':''}"><text style="font-size:24px" fill="${k}">${l}</text></g>
 ${plus.wheels([-66,-22,22],20)}${plus.wheels([64],13)}</g>`};
// What a car can carry, in the order of the workshop's loads.
plus.CARGO=['Coal','Logs','Presents','Ducks','Sweets','Gold','Pumpkins','Teddies'];
plus.load=(i,z=1)=>`<g transform="scale(${z})">${LOADS[i]}</g>`;
// The sky and hills behind a screen, big enough to fill any shape of window.
plus.vista=(m,y)=>{const t=MAPS[m],dark=m===4||m===5,sky=dark?'#22304d':m===9?'#1c5f86':'#bfe6fb';return`<rect x="-2000" y="-2000" width="5000" height="${2000+y}" fill="${sky}"/>${dark?Array.from({length:40},(_,i)=>`<circle cx="${i*173%2000-500}" cy="${i*97%Math.max(60,y-90)}" r="${1.5+i%3}" fill="#fff"/>`).join(''):[[120,60],[520,95],[880,45],[1300,80],[-260,70]].map(([x,b])=>`<g fill="#fff" opacity=".85"><ellipse cx="${x}" cy="${b}" rx="54" ry="17"/><ellipse cx="${x-14}" cy="${b-13}" rx="24" ry="17"/><ellipse cx="${x+18}" cy="${b-9}" rx="20" ry="14"/></g>`).join('')}<path d="M-2000 ${y+4}V${y-70}Q-900 ${y-150} -300 ${y-60}T300 ${y-80}T820 ${y-60}T1500 ${y-90}T3000 ${y-60}V${y+4}Z" fill="${t.hill[1]}" opacity=".75"/><rect x="-2000" y="${y}" width="5000" height="2400" fill="${t.g}"/>`};
plus.rail=y=>`<rect x="-2000" y="${y}" width="5000" height="22" fill="#d8c6a5"/>${Array.from({length:100},(_,i)=>`<rect x="${-1500+i*40}" y="${y+4}" width="22" height="9" rx="2" fill="#6a4630"/>`).join('')}<rect x="-2000" y="${y-1}" width="5000" height="6" fill="#6d757d"/>`;
plus.party=(host,x,y,l=110)=>{if(calm.matches)return;for(let i=0;i<18;i++){const g=document.createElementNS(NS,'g'),a=i*.7,r=l+i%4*30;g.setAttribute('transform',`translate(${x} ${y})`);g.setAttribute('pointer-events','none');g.innerHTML=`<path d="${starPath(12)}" fill="${HUE[i%5]}" stroke="#fff" stroke-width="1.500"/>`;host.append(g);g.firstChild.animate([{transform:'scale(.3)',opacity:1},{transform:`translate(${Math.cos(a)*r}px,${Math.sin(a)*r*.8-40}px) rotate(${i*40}deg)`,opacity:1,offset:.6},{transform:`translate(${Math.cos(a)*r*1.2}px,${Math.sin(a)*r+50}px) rotate(${i*70}deg)`,opacity:0}],{duration:1600,easing:'ease-out',fill:'forwards'}).onfinish=()=>g.remove()}};
plus.prize=n=>{gears=Math.min(999,gears+n);save()};
window.yard.plus=plus;
