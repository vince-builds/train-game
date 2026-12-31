/* Ray's railway comes alive: in Build a track, places near the line offer little jobs.
   The rules (what can be reached, which job, which way to turn) are in rules/alive.blood.
   To remove for good: delete this file, rules/alive.blood and rules/alive_tests.blood, then build. */
plus.css(`#jobcard{position:absolute;left:10px;bottom:10px;display:flex;align-items:stretch;gap:6px;max-width:min(430px,calc(100% - 226px))}#jobcard button{border:4px solid var(--ink);border-radius:18px;background:#fff;color:var(--ink)}#jobcard button:hover{background:#ffeaa3}#jobgo{flex-direction:column;gap:2px;min-height:92px;padding:6px 10px;font-size:18px;line-height:1.1}#jobgo.new{background:var(--signal);animation:beat 1s ease-in-out infinite}#jobgo svg{width:150px;height:52px;stroke:none;fill:initial}#jobnext{flex-direction:column;gap:0;width:62px;padding:0;font-size:14px;line-height:1.05}#jobnext svg{width:28px;height:28px}
@media(max-width:640px){#jobcard{left:8px;bottom:8px;max-width:calc(100% - 176px)}#jobgo{min-height:76px;font-size:15px;padding:4px 6px}#jobgo{min-width:0}#jobgo svg{width:104px;height:38px}#jobcard #jobnext{flex:none;width:48px}#jobnext span{display:none}}@media(max-height:520px){#jobgo{min-height:60px}#jobgo span{display:none}#jobnext span{display:none}}`);
{
 // What a place is called, and what can be fetched from it. A place with nothing to fetch has a visitor who wants to go somewhere.
 const PLACE={stop:'station',house:'house',shop:'shop',tower:'tower',barn:'barn',windmill:'windmill',lighthouse:'lighthouse',castle:'castle',fountain:'fountain',ferris:'big wheel',circus:'circus',balloon:'balloon',rocket:'rocket',dome:'space dome',snowman:'snowman',pond:'pond',volcano:'volcano'},NAMES=Object.keys(PLACE),
  GIVES={tree:1,pine:1,jungle:1,rock:0,volcano:0,shop:2,house:7,barn:6,pond:3,chest:5,cupcake:4,lolly:4,cane:4,gum:4},GUEST=50,ANIMAL=10,WISH=['castle','windmill','barn','shop','house','circus','ferris'];
 let mem2=0,job=null,home2=null,wish='',rest=3,check=0,told=0,steer='';
 const cellOf=k=>{const[c,r]=un(k);return r*GW+c},keyOf=i=>key(i%GW,i/GW|0),on=()=>plus.on('alive'),here=t=>t.y*GW+t.x;
 const card=document.createElement('div');card.id='jobcard';card.hidden=true;card.innerHTML='<button id="jobgo"></button><button id="jobnext" aria-label="A different job"><svg viewBox="0 0 24 24"><path d="M4 12A8 8 0 0 1 18 7M20 12A8 8 0 0 1 6 17M18 2V7H13M6 22V17H11"/></svg><span>Other job</span></button>';$('board').append(card);
 // The railway as the rules want it.
 function tell(){
  if(!mem2)mem2=plus.room(R.yard_land_size());R.yard_land_clear(mem2,plus.seed());
  for(const[k,e]of Object.entries(B.cells))R.yard_land_track(mem2,cellOf(k),e[0],isBridge(e)?1:0);
  for(const[k,[n,c]]of Object.entries(B.things)){const g=n==='critter'?ANIMAL+c:n in GIVES?GIVES[n]+1:PLACE[n]&&n!=='stop'?GUEST:n==='stop'?GUEST+1:0,t=NAMES.indexOf(n);R.yard_land_place(mem2,cellOf(k),g,t<0?0:t+100)}
 }
 const low=n=>n==='T. rex'?n:n.toLowerCase(),pic=j=>j.who===undefined?`<g transform="translate(0 2)">${plus.load(j.load,1.25)}</g>`:face(ZOO[j.who]);
 const placePic=n=>{const q=KIT.find(e=>e[0]===n);return`<g transform="translate(0 2)">${ART[n](17,q[2])}</g>`};
 const words=j=>j.stage==='build'?`Build a ${PLACE[j.kind]} next to the track!`:`Take the ${j.who===undefined?plus.CARGO[j.load].toLowerCase():low(ZOO[j.who][0])} to the ${PLACE[j.kind]}!`;
 function offer(){
  tell();for(const t of cars2)if(!(t.boom>0)){R.yard_land_train(mem2,here(t),t.to??t.from??0)}
  if(home2)R.yard_land_last(mem2,...home2);
  if(R.yard_land_offer(mem2)){
   const from=R.yard_land_from(mem2),to=R.yard_land_to(mem2),[n,c]=B.things[keyOf(from)],j={stage:'offer',from,to,src:n,kind:B.things[keyOf(to)][0],b:B,t:0};
   if(n==='critter')j.who=c;else if(n in GIVES)j.load=GIVES[n];else j.who=B.map*3+(Math.random()*3|0);
   home2=[from,to];return j;
  }
  // Nothing to do yet: something to build instead, once there is a train to visit it.
  if(!cars2.length||Object.keys(B.cells).length<4)return null;
  const has=Object.values(B.things).map(e=>e[0]),want=WISH.filter(n=>!has.includes(n)&&n!==wish);if(!want.length)return null;
  const kind=want[Math.random()*want.length|0];wish=kind;home2=null;return{stage:'build',kind,b:B,t:0};
 }
 function show2(){
  card.hidden=!job||!on()||!$('sheds').hidden;if(card.hidden)return;const g=$('jobgo'),j=job;g.classList.toggle('new',j.stage==='offer');
  const a=j.stage==='build'?'<path d="M-14 0H14M0 -14V14" stroke="#1c7a45" stroke-width="8" stroke-linecap="round"/>':pic(j),far=j.stage==='carry';
  g.innerHTML=`<svg viewBox="-76 -27 152 54" aria-hidden="true"><g transform="translate(-48 2)">${a}</g><path d="M-18 0H14M4 -10L16 0L4 10" fill="none" stroke="${far?'#1c7a45':INK}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><g transform="translate(50 2)">${placePic(j.kind)}</g></svg><span>${words(j)}</span>`;
  $('jobnext').hidden=false;
 }
 const drop2=(wait=4)=>{job=null;steer='';rest=wait;show2();draw2()};
 // Fetch it, or take it on: tell the rules where the trains are trying to get.
 function aim2(){tell();if(job.stage==='fetch')R.yard_land_goal(mem2,job.from);else for(const[k,[n]]of Object.entries(B.things))if(n===job.kind)R.yard_land_goal(mem2,cellOf(k));steer=JSON.stringify(B.cells)}
 // Bring a place into the middle. hidden: only if it is off the screen or behind a button.
 function lookAt(i,hidden){
  const k=keyOf(i);if(hidden){const m=$('plan').getScreenCTM(),p=new DOMPoint(...spot(k)).matrixTransform(m);if(document.elementFromPoint(p.x,p.y)?.closest('#plan'))return}
  const[x,y]=mid(...un(k),null);aim={x,y,z:aim.z};moveEye();
 }
 function take(){
  if(!job)return;wake();
  if(job.stage==='build'){tool=job.kind;shelfAt=KITS.findIndex(([,l])=>l.some(e=>e[0]===job.kind));tools();plus.knock();say(`${words(job)} Tap the grass.`);return}
  if(job.stage==='offer'){lookAt(job.from,true);job.stage='fetch';job.t=0;told=0;plus.good();if(!rolling){rolling=true;tools()}
   const at=B.things[keyOf(job.from)]?.[0];say(job.src==='critter'?`${ZOO[job.who][0]} is waiting for a train!`:job.who!==undefined?`${ZOO[job.who][0]} is waiting at the ${PLACE[at]}!`:`The ${plus.CARGO[job.load].toLowerCase()} ${/s$/.test(plus.CARGO[job.load])?'are':'is'} waiting for a train!`);show2();draw2();return}
  // Already under way: show where to look.
  lookAt(job.stage==='fetch'?job.from:job.to);say(words(job));
 }
 $('jobgo').onclick=take;$('jobnext').onclick=()=>{wake();plus.knock();job=null;job=offer();rest=0;show2();draw2();if(job)talk(words(job));else rest=2};
 /* The pictures on the land: a bubble over what is waiting, a ring where it is going, and a bubble on the train that has it. */
 function draw2(){
  const host=$('bsteam');if(!host)return;let g=$('bjobs');if(!g){g=document.createElementNS(NS,'g');g.id='bjobs';g.setAttribute('pointer-events','none');host.before(g)}
  if(!job||!on()||job.stage==='build'){g.innerHTML='';return}
  const ring=(k,c)=>{const[x,y]=spot(k);return`<circle class="ring" cx="${x}" cy="${y}" r="42" fill="none" stroke="${c}" stroke-width="8" stroke-dasharray="14 10"/>`},bubble=`<path d="M0 34L-10 20H10Z" fill="#fff" stroke="${INK}" stroke-width="3"/><circle r="27" fill="#fff" stroke="${INK}" stroke-width="3.500"/><path d="M-9 21H9L0 31Z" fill="#fff"/>${pic(job)}`;
  const[x,y]=spot(keyOf(job.from));
  g.innerHTML=(job.stage==='carry'?Object.entries(B.things).filter(([,e])=>e[0]===job.kind).map(([k])=>ring(k,'#5fdc78')).join(''):job.stage==='fetch'?ring(keyOf(job.from),'#ffd23f'):'')+(job.stage==='carry'?`<g id="bload"><g>${bubble}</g></g>`:`<g transform="translate(${x} ${y-54})"><g id="bsize"><g class="beast">${bubble}</g></g></g>`);
 }
 const big2=()=>Math.max(1,.75/eye.z);
 function arrive(t){
  const j=job,[x,y]=spot(keyOf(j.to)),[X,Y]=t.nose;t.wait=Math.max(t.wait,1.8);
  if(!calm.matches){bits(X,Y,pic(j),[{transform:'scale(1)'},{transform:`translate(${(x-X)/2}px,${(y-Y)/2-60}px) scale(1.5)`,offset:.5},{transform:`translate(${x-X}px,${y-Y}px) scale(1.2)`,offset:.85},{transform:`translate(${x-X}px,${y-Y}px) scale(.2)`,opacity:0}],1500);plus.party($('bsteam'),x,y)}
  const fresh=j.who!==undefined&&meet(j.who);plus.prize(1);plus.hooray();if(j.who!==undefined)setTimeout(()=>cry(ZOO[j.who][0]),500);
  say(j.who===undefined?`The ${PLACE[j.kind]} has its ${plus.CARGO[j.load].toLowerCase()}! You won a gear!`:fresh?`Hooray! New sticker: ${ZOO[j.who][0]}!`:`${ZOO[j.who][0]} is there! You won a gear!`);drop2(7);
 }
 function collect(t){
  job.stage='carry';job.train=t;job.t=0;told=0;t.wait=Math.max(t.wait,1.8);brakes();if(job.who!==undefined)setTimeout(()=>job&&cry(ZOO[job.who][0]),400);else plus.clunk();
  // The nearest place of that kind will do, wherever the train gets to first.
  say(`All aboard! Now to the ${PLACE[job.kind]}!`);show2();draw2();aim2();
 }
 // A job goes back to waiting if its train is rubbed out or crashes. Nothing is ever lost.
 function mind(dt){
  const j=job,at=B.things[keyOf(j.from)];
  if(j.b!==B||j.stage!=='build'&&!Object.values(B.things).some(e=>e[0]===j.kind)||j.stage!=='build'&&j.stage!=='carry'&&at?.[0]!==j.src){drop2(1.5);return}
  if(j.stage==='build'){if((check-=dt)<=0){check=.7;const k=Object.keys(B.things).find(k=>B.things[k][0]===j.kind&&Object.keys(B.cells).some(q=>R.yard_near(cellOf(q),cellOf(k))));if(k){plus.hooray();say(`What a lovely ${PLACE[j.kind]}!`);plus.party($('bsteam'),...spot(k));drop2(5)}}return}
  if(j.stage==='offer')return;
  if(j.stage==='carry'&&(!cars2.includes(j.train)||j.train.boom>0)){j.stage='fetch';j.t=0;j.train=null;say('Oh! Still waiting for a train.');show2();draw2()}
  // A train with a passenger never crashes, so a long wait is not wasted.
  if(j.stage==='carry')j.train.cool=Math.max(j.train.cool,.5);
  if(!cars2.length){if((check-=dt)<=0){check=14;say(B.off.length?'Tap a train to put it back on the track!':'Put a train on the track!')}return}
  if(!rolling){if((check-=dt)<=0){check=14;say('Press Go to start the trains!')}return}j.t+=dt;
  for(const t of cars2){if(t.boom>0||t.hid)continue;
   if(j.stage==='fetch'&&R.yard_near(here(t),j.from)){collect(t);return}
   if(j.stage==='carry'&&t===j.train&&j.t>1.5){const k=Object.keys(B.things).find(k=>B.things[k][0]===j.kind&&cellOf(k)!==j.from&&R.yard_near(here(t),cellOf(k)));if(k){j.to=cellOf(k);arrive(t);return}}}
  // Taking a while: turn the arrows to help, one junction at a time, just before the train gets there.
  if(j.t<R.yard_help_after(diff))return;
  if(steer!==JSON.stringify(B.cells))aim2();if(!told){told=1;say('I will turn the arrows to help!')}
  for(const t of j.stage==='carry'?[j.train]:cars2){
   if(t.to===null||t.boom>0||t.way2===`${here(t)},${t.to}`)continue;t.way2=`${here(t)},${t.to}`;
   const[a,b]=SIDE[t.to],k=key(t.x+a,t.y+b),e=B.cells[k];if(!e||isBridge(e)||sidesOf(e[0]).length<3)continue;
   const w=R.yard_land_way(mem2,cellOf(k),t.to+2&3);if(w<4&&w!==e[1]){e[1]=w;lay2();steer=JSON.stringify(B.cells)}}
  // Nowhere to go from here, after all: let it go and think of something else.
  if(j.t>R.yard_help_after(diff)+150)drop2(2);
 }
 const was=buildStep;buildStep=function(dt){
  was(dt);if(!on()){if(!card.hidden)show2();return}if(!$('sheds').hidden){card.hidden=true;return}
  if(job)mind(dt);else if((rest-=dt)<=0){rest=2;job=offer();if(job){show2();draw2();if(job.stage==='offer')plus.knock()}}
  if(card.hidden===!!job)show2();if(job&&job.stage!=='build'&&!$('bjobs'))draw2();
  $('bsize')?.setAttribute('transform',`scale(${big2().toFixed(2)})`);
  const g=$('bload');if(g&&job?.train?.nose){const[x,y]=job.train.nose,s=big2();g.setAttribute('transform',`translate(${x.toFixed(1)} ${(y-50*s).toFixed(1)})scale(${s.toFixed(2)})`)}
 };
 plus.add({id:'alive',name:'Railway jobs',about:'Places in Build a track ask for little deliveries',set:v=>{if(!v){job=null;steer='';if(!$('build').hidden)draw2();card.hidden=true}rest=2}});
 plus.jobs={get job(){return job},set rest(v){rest=v},offer,take};
}
