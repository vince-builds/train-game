/* Quiet music while a game is being played: building, exploring, puzzles, letters, numbers, freight, rescues and the workshop.
   The menu song and the tunes of the maps are not touched. The menu song only waits, silent, while one of these games is open.
   The pieces are files beside index.html, in music/, fetched the first time they are wanted. A piece plays once, then there is a
   rest, then another one; coming back to a game goes on where its piece stopped. It steps back while anyone speaks or a whistle blows.
   A button with a note on it, beside the house, turns it off and on. That is kept on this device. The Music slider in Settings counts too.
   To remove for good: delete this file and music/, then build. */
{
 const REST=22,LISTS={rug:['rug-1','rug-2','rug-3'],sun:['world-sun','work'],night:['world-night','rug-3'],wild:['world-wild','rug-1'],town:['world-town','rug-2'],rail:['work','world-sun','world-town'],think:['think','rug-3'],work:['work','world-town','rug-2']},
  // Meadow, Seaside, Desert, Snow, Night town, Moon, Jungle, Dino valley, Candy land, Under the sea, Big city.
  LANDS=['sun','town','sun','night','night','night','wild','wild','town','night','town'],LEVEL={think:.15,rug:.19,night:.19},
  KEY='junction-game-music';
 let on=true;try{on=localStorage.getItem(KEY)!=='off'}catch{}
 let gate=null,gain=null,el=null,list='',want='',since=0,k='',until=0,low=0,bad=0,fade=0,busy=0;const turn={},left={},now=()=>performance.now()/1000;
 // Which game is open, or '' for the menus and maps, which have their own.
 const roots=()=>[window.RayExplorer?.now,window.RayBuilder?.now,window.RayRailway?.now,window.RayGarage?.now,window.RayNight?.now,window.RayPuzzles?.now,window.RayRescue?.now].map(w=>w&&(w.root||w.host?.shadowRoot)).filter(Boolean);
 const place=()=>{
  if(plus.explorer?.now){const w=window.RayExplorer?.now;return w&&!plus.explorer.now.wait.isConnected?LANDS[w.X?.st?.land]||'sun':''}
  const p=plus.part6?.();if(p)return p.wait.isConnected?'':{hostb:'rug',hostr:'rail',hostg:'work',hostn:'night'}[p.host.id]||'rail';
  const q=plus.parts?.now;if(q)return q.wait.isConnected?'':q.k==='puzzles'?'think':'work';
 
  const s=plus.now?.();return s?GAME[s.id]||'':'';
 };
 const GAME=plus.musicScreens={freight:'work',yardjobs:'work'};
 const ok=()=>on&&music&&sound&&vol>0&&!document.hidden&&bad<3;
 function ready(){
  if(!audio||gate)return!!gate;
  const real=tuneOut.in;gate=audio.createGain();gate.connect(real);tuneOut.in=gate;if(band){band.g.disconnect();band.g.connect(gate)}
  gain=audio.createGain();gain.gain.value=0;gain.connect(real);el=new Audio();el.preload='auto';audio.createMediaElementSource(el).connect(gain);
  el.onended=()=>{if(k)left[k]=0;k='';until=now()+REST};el.onerror=()=>{if(!k)return;bad++;k='';until=now()+REST};el.onplaying=()=>bad=0;
  return true;
 }
 const to=(g,v,s)=>{const t=audio.currentTime;g.gain.cancelScheduledValues(t);g.gain.setTargetAtTime(v,t,s)},level=()=>LEVEL[list]||.21;
 function stop(soft=.35){if(!k||fade)return;const was=k;k='';if(busy){busy=0;return}to(gain,0,soft);fade=setTimeout(()=>{fade=0;left[was]=el.currentTime;el.pause()},soft*4e3)}
 function play(){
  if(k||fade||now()<until)return;const l=LISTS[list];if(!l)return;turn[list]??=Math.random()*l.length|0;
  // One that was broken off goes on first.
  const i=l.findIndex(n=>left[n]>1),n=i<0?l[turn[list]++%l.length]:l[i];k=n;gain.gain.cancelScheduledValues(0);gain.gain.value=0;
  // The whole file first, so that it can also go on from the middle, and play again without the internet.
  busy=1;file(n).then(u=>{if(k!==n||!busy)return;busy=0;el.src=u;el.currentTime=left[n]||0;return el.play().then(()=>{if(k===n)to(gain,level(),left[n]>1?.8:.25)})}).catch(e=>{if(k!==n)return;k='';busy=0;if(e?.name!=='NotAllowedError'){bad++;until=now()+REST}});
 }
 const urls={},file=async n=>{const f='music/'+n+'.mp3';if(urls[n])return urls[n];if(typeof FILE==='function')return urls[n]=URL.createObjectURL(await FILE.blob(f));const r=await fetch(f);if(!r.ok)throw Error(f);return urls[n]=URL.createObjectURL(new Blob([await r.arrayBuffer()],{type:'audio/mpeg'}))};
 function look2(){
  buttons();const p=place();if(!ready())return;
  // While a game with music of its own is open, the menu song is silent even when this is turned off.
  if(look2.g!==!!p){look2.g=!!p;to(gate,p?0:1,.25)}
  // A train only passing through a corner of the next land does not change the music.
  if(p!==want){want=p;since=now()}
  if(p!==list&&(!p||!list||now()-since>5)){const same=p&&list&&k&&LISTS[p].includes(k);list=p;if(!same){stop(p?.7:.3);until=p?now()+1.2:0}}
  if(!ok()||!list){stop(.2);if(!list)until=0;return}
  if(k&&el.paused&&!fade&&!busy){el.play().catch(()=>{})}
  play();
  if(k&&!fade){const quiet=plus.narrator?.playing||now()<low;if(quiet!==look2.q){look2.q=quiet;to(gain,level()*(quiet?.35:1),quiet?.12:.6)}}
 }
 {const was=hush;hush=function(s){was(s);low=Math.max(low,now()+s);if(k&&gain&&!fade){look2.q=true;to(gain,level()*.35,.08)}}}
 // The button, beside the house in every one of these games.
 const NOTE=`<svg viewBox="0 0 24 24" aria-hidden="true" style="width:28px;height:28px;display:block;margin:auto;pointer-events:none"><path d="M9 17.500V5.500L19 3.500V15.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linejoin="round"/><ellipse cx="6.300" cy="17.800" rx="3.300" ry="2.700" fill="currentColor"/><ellipse cx="16.300" cy="15.800" rx="3.300" ry="2.700" fill="currentColor"/><path class="x" d="M3.500 3.500L20.500 20.500" stroke="#d3203a" stroke-width="3.200" stroke-linecap="round"/></svg>`;
 const draw2=b=>{const y=on&&music&&sound&&vol>0;if(b.y9===y)return;b.y9=y;b.setAttribute('aria-pressed',y);b.setAttribute('aria-label',y?'Music is on. Turn it off':'Music is off. Turn it on');b.querySelector('.x').style.display=y?'none':'';b.querySelector('svg').style.opacity=y?1:.6};
 function flip(){const y=on&&music&&sound&&vol>0;on=!y;if(on){if(!sound){sound=true;sfx=0}music=true;if(!vol)vol=80;until=0;bad=0;speaker();save();wake()}try{localStorage.setItem(KEY,on?'on':'off')}catch{}plus.knock();look2()}
 function buttons(){for(const r of roots()){const h=r.querySelector('#home')||r.querySelector('#q-back');if(!h)continue;let b=r.querySelector('#music9');if(!b){b=document.createElement('button');b.id='music9';b.type='button';b.className=h.className;b.innerHTML=NOTE;b.onclick=e=>{e.stopPropagation();flip()};h.after(b);
  // On a narrow phone the top row of the builder and the garage is full, so there it hangs just below the house.
  if(r.querySelector('#rugb,#q-home')){const c=document.createElement('style');c.textContent='@media(max-width:600px){#music9{position:fixed;left:10px;top:66px;z-index:5}}';r.append(c)}}draw2(b)}}
 setInterval(()=>{try{look2()}catch(e){if(!look2.e){look2.e=1;console.error('95-game-music',e)}}},400);
 // Turning the music up or on in Settings brings this back as well.
 for(const[i,e]of[['tunes','click'],['mute','click'],['vol','input']])$(i).addEventListener(e,()=>{if(music&&sound&&!on){on=true;try{localStorage.setItem(KEY,'on')}catch{}}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&el&&k&&!busy){left[k]=el.currentTime;el.pause()}});
 document.addEventListener('pointerdown',()=>{if(k&&el?.paused&&!busy&&!fade&&ok())el.play().catch(()=>{})},true);
 plus.gameMusic={LISTS,LANDS,place,get state(){return{on,list,k,at:el?.currentTime,paused:el?.paused,gain:gain?.gain.value,gate:gate?.gain.value,rest:until-now(),bad}},skip(s){if(el&&k&&!busy)el.currentTime=s},flip};
 plus.add({id:'gamemusic',name:'Quiet music in the games'});
}
