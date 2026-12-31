/* Freight yard: load the cars with the crane, then hook them up in the order shown in the picture.
   This is the first of the four freight games. 76-yard-jobs.js has the other three, and the page to choose from.
   Each stop keeps 1 to 3 stars in scores.freight. In stops 5 and 6 the picture turns over once the cars are loaded.
   The rules (the order, what goes where, when to point) are in rules/freight.blood.
   To remove for good: delete this file, rules/freight.blood and rules/freight_tests.blood, then build. */
{
 plus.css('body.notelow #note{top:auto;bottom:10px}');
 let mem2=0,Y=null; // Y: the order being filled. phase: load, hook, off or done.
 const st=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`,PAINT=['#3d6ea8','#3f9a5b','#c2433c','#8a5aa8','#c98a2b','#3b8f97','#a8573b','#5b66b0'],
  order=i=>R.yard_freight_order(mem2,i),dock=i=>R.yard_freight_dock(mem2,i),siding=i=>R.yard_freight_siding(mem2,i),loaded=i=>R.yard_freight_loaded(mem2,i),hooked=()=>R.yard_freight_hooked(mem2),each=f=>Array.from({length:Y.n},(_,i)=>f(i)).join('');
 // A crate with its cargo showing, and a car with a sign for what it wants. Both are about 120 across.
 const crate2=k=>`<path d="M-50 -4L-44 -50H44L50 -4Z" fill="#8d5a34" ${st}/><rect x="-44" y="-58" width="88" height="44" rx="6" fill="#ffe9b8" ${st}/><g transform="translate(0 -36)">${plus.load(k,2.35)}</g><path d="M-50 -14H50V4H-50Z" fill="#a8703f" ${st}/>`;
 const car2=(k,full)=>`${full?`<g transform="translate(0 -70)">${plus.load(k,2.9)}</g>`:''}<rect x="-58" y="-62" width="116" height="38" rx="5" fill="${PAINT[k]}" ${st}/><rect x="-62" y="-28" width="124" height="10" rx="3" fill="#2b2e33" ${st}/><rect x="-34" y="-58" width="68" height="29" rx="5" fill="#fff" ${st}/><g transform="translate(0 -43.500)">${plus.load(k,1.5)}</g>${plus.wheels([-36,36],13)}<path d="M-70 -22H-60M60 -22H70" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`;
 const s={id:'freight',title:'Freight yard',html:'<svg id="fy-svg" role="group" aria-label="The freight yard"></svg><div class="xbar" id="fy-bar"></div>',
  open(){if(!mem2)mem2=plus.room(1024);begin(0)},close(){Y=null;document.body.classList.remove('notelow')},size(){if(Y)paint()},step:dt=>Y&&move(dt),
  tap(a){if(a==='peek'){if(Y.memo&&Y.phase==='hook'&&!Y.peek){Y.peek=3.2;plus.knock();paint()}return}if(a==='next'){plus.yardjobs?plus.yardjobs.next(0,Y.stop):begin(Y.round+1);return}if(a==='enough'){leave();return}if(a==='off'){setOff2();return}const i=+a.slice(1);if(a[0]==='d')take(i);if(a[0]==='c')Y.phase==='load'?put2(i):join2(i)}};
 function begin(stop){
  const at=Math.min(5,stop+(diff>1?1:0)),want=[2,3,4,5,4,5][at],round=want-2;R.yard_freight_new(mem2,round,Math.max(Math.min(diff,2),want-3),plus.seed());Y={round,stop,memo:at>3,peek:0,miss:0,n:R.yard_freight_cars(mem2),phase:'load',pick:-1,jobs:[],hook:null,cars:[],out:0,t:0};paint();say('Load the cars! Tap something on the dock.');
 }
 let F;
 function paint(){
  F=plus.frame(s.el,[1000,560],[600,900]);const{W,H,tall:t}=F,n=Y.n,gap=Math.min(t?(W-16)/n:190,190),x0=W/2-gap*(n-1)/2,z=Math.min(1,gap/(t?134:140));
  Object.assign(F,{gap,x0,z,beam:t?270:166,dock:t?500:330,low:t?740:478,up:t?450:304,xs:i=>x0+gap*i});
  const v=$('fy-svg'),pw=78,w=pw*n+116,hot=hooked();v.setAttribute('viewBox',`0 0 ${W} ${H}`);
  // The picture at the top: an engine, and the cars behind it, from left to right.
  const pz=t?Math.min(1.25,(W-30)/w):Math.min(1.3,(W-260)/w),hid=i=>Y.memo&&Y.phase==='hook'&&!Y.peek&&i>=hot,card2=`<g ${Y.memo?'class="tap" data-tap="peek" tabindex="0" role="button" aria-label="Look at the picture again"':''} transform="translate(${W/2} ${t?112:78})scale(${pz})"><rect x="${-w/2}" y="-46" width="${w}" height="92" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/><g transform="translate(${-w/2+58} 34)scale(.46)">${plus.engine(mine,true)}</g>${each(i=>`<g transform="translate(${-w/2+116+pw*i+pw/2-4} 0)"><rect x="-35" y="-32" width="70" height="64" rx="10" fill="${Y.phase!=='load'&&i<hot?'#cdf3d5':'#f6e3e7'}" stroke="${Y.phase==='hook'&&i===hot?'#ffb300':INK}" stroke-width="${Y.phase==='hook'&&i===hot?7:2.5}"/>${hid(i)?`<text y="4" style="font-size:42px" fill="#b8929c">?</text>`:`<g transform="translate(0 2)">${plus.load(order(i),2)}</g>`}${Y.phase!=='load'&&i<hot?`<g transform="translate(26 -26)"><circle r="12" fill="#1c7a45"/><path d="M-5 0L-1 5L6 -5" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}</g>`)}</g>`;
  const yard=Y.phase==='load'?`<g><rect x="${x0-gap/2-30}" y="${F.dock}" width="${gap*n+60}" height="30" rx="5" fill="#b9bdc1" ${st}/><path d="M${x0-gap/2-24} ${F.dock+7}H${x0+gap*(n-.5)+24}" stroke="#ffd23f" stroke-width="7"/></g>
   <g><path d="M${W/2-gap*n/2-44} ${F.beam-8}V${F.low+20}M${W/2+gap*n/2+44} ${F.beam-8}V${F.low+20}" stroke="${INK}" stroke-width="24"/><path d="M${W/2-gap*n/2-44} ${F.beam-8}V${F.low+20}M${W/2+gap*n/2+44} ${F.beam-8}V${F.low+20}" stroke="#ffc21a" stroke-width="16"/><rect x="${W/2-gap*n/2-66}" y="${F.beam-16}" width="${gap*n+132}" height="24" rx="6" fill="#ffc21a" ${st}/></g>`:'';
  v.innerHTML=`${plus.vista(4===Y.round%5?3:[0,2,0,8][Y.round%5]??0,t?330:230)}<rect x="-2000" y="${t?420:290}" width="5000" height="3000" fill="#b7a98f"/>${Y.phase==='load'?'':plus.rail(F.up)}${plus.rail(F.low)}${card2}${yard}
  <g id="fy-train"></g><g id="fy-cars"></g><g id="fy-dock"></g><g id="fy-crane" pointer-events="none"></g><g id="fy-fx" pointer-events="none"></g>`;
  if(!Y.hook)Y.hook={x:W/2,y:F.beam+46};else{Y.hook={x:W/2,y:F.beam+46};Y.jobs=[]}
  if(Y.phase==='load')$('fy-dock').innerHTML=each(i=>`<g class="tap" data-tap="d${i}" id="fy-d${i}" tabindex="0" role="button" aria-label="${plus.CARGO[dock(i)]}"><rect x="-66" y="-84" width="132" height="100" fill="transparent"/><g class="mark"></g>${crate2(dock(i))}</g>`);
  $('fy-cars').innerHTML=each(i=>`<g class="tap" data-tap="c${i}" id="fy-c${i}" tabindex="0" role="button" aria-label="Car for ${plus.CARGO[siding(i)]}"><rect x="-70" y="-110" width="140" height="126" fill="transparent"/><g class="mark"></g><g class="car">${car2(siding(i),loaded(i))}</g></g>`);
  if(Y.phase!=='load')$('fy-train').innerHTML=`<g>${plus.engine(mine,true)}</g>`;
  Y.cars=Array.from({length:Y.n},(_,i)=>{const k=Y.cars[i]?.slot;return k===undefined||Y.phase==='load'?{x:F.xs(i),y:F.low}:{slot:k,...home3(k)}});marks();place3();bar();
 }
 // Where a hooked-up car belongs, behind an engine that faces left.
 const long=()=>{const z=Math.min(F.z,(F.W-(F.tall?16:60))/(210+Y.n*136));return{z,x:Math.max(F.tall?8:30,F.W/2-(210+Y.n*136)*z/2)}},home3=k=>{const l=long();return{x:l.x+(196+72+k*136)*l.z,y:F.up}};
 function marks(){
  const point=R.yard_freight_point(mem2),ring=(x=62)=>`<rect class="halo" x="${-x}" y="-88" width="${x*2}" height="104" rx="16" fill="#fff" fill-opacity=".25" stroke="#ffd23f" stroke-width="8" stroke-dasharray="16 11"/>`,busy2=Y.jobs.length>0;
  for(let i=0;i<Y.n;i++){
   const c=$('fy-c'+i),d=$('fy-d'+i);if(d)d.querySelector('.mark').innerHTML=Y.phase==='load'&&Y.pick<0&&!busy2?ring():'';
   if(d)d.style.display=Array.from({length:Y.n},(_,q)=>q).some(q=>loaded(q)&&siding(q)===dock(i))?'none':'';
   c.querySelector('.mark').innerHTML=Y.phase==='load'?Y.pick>=0&&!busy2&&!loaded(i)&&(!point||siding(i)===dock(Y.pick))?ring():'':Y.phase==='hook'&&Y.cars[i].slot===undefined&&point&&siding(i)===order(hooked())?ring():'';
  }
 }
 function place3(){
  const l=long();for(let i=0;i<Y.n;i++){const c=Y.cars[i],z=c.slot===undefined?F.z:l.z;$('fy-c'+i).setAttribute('transform',`translate(${(c.x-(c.slot===undefined?0:Y.out)).toFixed(1)} ${c.y.toFixed(1)})scale(${z})`)}
  $('fy-train').setAttribute('transform',`translate(${(l.x+104*l.z-Y.out).toFixed(1)} ${F.up})scale(${l.z})`);
  if(Y.phase==='load'){const h=Y.hook;for(let i=0;i<Y.n;i++)$('fy-d'+i)?.setAttribute('transform',Y.held===i?`translate(${h.x.toFixed(1)} ${(h.y+74*F.z).toFixed(1)})scale(${F.z})`:`translate(${F.xs(i)} ${F.dock-6})scale(${F.z})`);
   $('fy-crane').innerHTML=`<path d="M${h.x} ${F.beam}V${h.y-12}" stroke="${INK}" stroke-width="5"/><rect x="${h.x-30}" y="${F.beam-22}" width="60" height="32" rx="7" fill="#e8433c" ${st}/><rect x="${h.x-24}" y="${h.y-14}" width="48" height="16" rx="5" fill="#8d969e" ${st}/><path d="M${h.x-18} ${h.y+2}L${h.x-26} ${h.y+16}M${h.x+18} ${h.y+2}L${h.x+26} ${h.y+16}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`}else $('fy-crane').innerHTML='';
 }
 const go=(x,y,more={})=>Y.jobs.push({x,y,...more}),hum=()=>plus.air('lowpass',200,1,.14,.12,.8,.25);
 // Pick something up from the dock. Tapping something else swaps over.
 function take(i){
  if(Y.phase!=='load'||Y.jobs.length||Y.held===i)return;const up=F.beam+46;
  if(Y.held!==undefined){go(F.xs(Y.held),up);go(F.xs(Y.held),F.dock-6-74*F.z,{drop:1});go(F.xs(Y.held),up)}
  Y.pick=i;go(F.xs(i),up);go(F.xs(i),F.dock-6-74*F.z,{grab:i});go(F.xs(i),up,{ask:1});hum();marks();talk(plus.CARGO[dock(i)]);
 }
 function put2(i){
  // A miss costs a star at most.
  if(Y.jobs.length||loaded(i))return;if(Y.pick<0){plus.no();say('First tap something on the dock!');return}
  const k=dock(Y.pick);if(!R.yard_freight_load(mem2,Y.pick,i)){Y.miss++;plus.no();say(`This car is for ${plus.CARGO[siding(i)].toLowerCase()}. Look at the sign!`);shake2(i);marks();return}
  const up=F.beam+46;go(F.xs(i),up);go(F.xs(i),F.low-(140)*F.z,{fill:i});go(F.xs(i),up,{more:1});hum();marks();
 }
 const shake2=i=>{if(!calm.matches)$('fy-c'+i).querySelector('.car').animate([0,-7,7,-4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:300})};
 function join2(i){
  if(Y.phase!=='hook'||Y.moving!==undefined||Y.cars[i].slot!==undefined)return;const k=hooked();
  if(!R.yard_freight_hook(mem2,i)){Y.miss++;plus.no();say(Y.memo?'Not that one. Tap the picture to look again!':`Look at the picture. Next is ${plus.CARGO[order(k)].toLowerCase()}!`);shake2(i);marks();return}
  Y.cars[i].slot=k;Y.moving=i;plus.air('lowpass',300,.8,.12,.1,.7,.3);marks();
 }
 function bar(){document.body.classList.toggle('notelow',Y.phase==='load'||Y.phase==='hook');$('fy-bar').innerHTML=Y.phase==='ready'?'<button data-tap="off" class="yes hint">Go!</button>':Y.phase==='done'?'<button data-tap="enough">All done</button><button data-tap="next" class="yes">Next train</button>':''}
 function setOff2(){if(Y.phase!=='ready')return;Y.phase='off';Y.t=0;hoot(look[mine]);bar()}
 function move(dt){
  if(Y.peek>0&&(Y.peek-=dt)<=0){Y.peek=0;if(Y.moving===undefined&&Y.phase==='hook')paint();else Y.peek=.2}
  const fast=calm.matches?1e6:1;
  if(Y.jobs.length){
   const j=Y.jobs[0],h=Y.hook,d=Math.hypot(j.x-h.x,j.y-h.y),step=430*dt*fast;if(d<=step){h.x=j.x;h.y=j.y}else{h.x+=(j.x-h.x)/d*step;h.y+=(j.y-h.y)/d*step}
   if(d<=step){Y.jobs.shift();
    if(j.grab!==undefined){Y.held=j.grab;plus.clunk()}if(j.drop){Y.held=undefined;plus.clunk()}
    if(j.ask){say(`Now tap the car for ${plus.CARGO[dock(Y.pick)].toLowerCase()}!`);marks()}
    if(j.fill!==undefined){Y.held=undefined;Y.pick=-1;$('fy-c'+j.fill).querySelector('.car').innerHTML=car2(siding(j.fill),1);plus.clunk();plus.air('lowpass',900,.5,.12,.01,.12,.25);marks()}
    if(j.more){marks();if(R.yard_freight_all_loaded(mem2)){plus.good();Y.phase='hook';paint();say(Y.memo?'Do you remember the picture? Hook them up!':'All loaded! Now hook them up like the picture.')}else talk('What goes next?')}}
   place3();return;
  }
  if(Y.moving!==undefined){
   const c=Y.cars[Y.moving],to=home3(c.slot),d=Math.hypot(to.x-c.x,to.y-c.y),step=430*dt*fast;if(d<=step){Object.assign(c,to);const last=R.yard_freight_done(mem2);Y.moving=undefined;plus.clunk();plus.strike(523+hooked()*90,.05,.5,.1,'wood');Y.phase=last?'ready':'hook';paint();if(last)say('Just like the picture! Press Go!');else talk('Now the next one!')}else{c.x+=(to.x-c.x)/d*step;c.y+=(to.y-c.y)/d*step;place3()}return;
  }
  if(Y.phase==='off'){
   Y.t+=dt;$('fy-train').classList.add('run');$('fy-cars').classList.add('run');Y.v=Math.min(420,(Y.v||0)+120*dt);Y.out+=Y.v*dt;const b=Y.out/46|0;if(b!==Y.beat){Y.beat=b;roll(b,look[mine])}
   if((puff-=dt)<=0){puff=.4;const l=long();if(!calm.matches)steam(l.x+40*l.z-Y.out,F.up-140*l.z,smokes(look[mine]),$('fy-fx'))}place3();
   if(Y.out>F.W+300){Y.phase='done';const got=Y.miss?Y.miss<3?2:1:3;plus.learn?.win('freight',Y.stop,got);plus.prize(Y.n>3?2:1);plus.hooray();const q=$('fy-fx');q.innerHTML=`<g transform="translate(${F.W/2} ${F.up+30})"><rect x="-190" y="-60" width="380" height="104" rx="26" fill="#fff" stroke="${INK}" stroke-width="4"/>${[0,1,2].map(i=>`<path d="${starPath(17)}" transform="translate(${i*42-42} -30)" fill="${i<got?'#ffd23f':'#e5d9dc'}" stroke="${INK}" stroke-width="2.500"/>`).join('')}<g transform="translate(-36 14)scale(1.7)">${COG}</g><text x="26" y="16" style="font-size:30px" fill="${INK}">+ ${Y.n>3?2:1}</text></g>`;plus.party(q,F.W/2,F.up-40,170);say(`Great job! You won ${Y.n>3?'2 gears':'a gear'}!`);bar();$('fy-bar').lastChild.focus({preventScroll:true})}
  }
 }
 plus.screen(s);
 plus.tile({id:'freight',name:'Freight yard',go:()=>plus.show(s),svg:()=>`<svg viewBox="-78 -96 156 112" aria-hidden="true">${car2(2,1)}</svg>`});
 plus.add({id:'freight',name:'Freight yard',about:'Load cars with a crane and hook them up in order',set:v=>{if(!$('home').hidden)home()}});
 plus.freight={get Y(){return Y},begin,order,dock,siding,loaded,hooked};
}
