/* More Freight yard: three new games beside the one with the crane, each with six stops that get harder.
   Clue train: put the cars in order from clues. Heavy loads: fill each car to exactly its number. Shunting: sort the cars on three tracks.
   The rules are in `rules4` below, and in rules/yardjobs.blood as a checked copy. Every puzzle made here can be solved, and nobody can lose:
   Help always shows the next step, for a star at most.
   To remove for good: delete this file and its rules (yardjobs and compare-learning in rules/), and put 30-freight.js back, then build. */
{
 const L=plus.learn;
 L.GROUPS.freight=[['Load the train','','Load the cars, then hook them up like the picture'],['Clue train','','Read the clues. Put the cars in the right order!'],['Heavy loads','','Fill each car to exactly its number'],['Shunting','','Move the cars from track to track to make the train']];
 /* ---- The rules: nothing here draws ---- */
 const rules4=rnd=>{
  const int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),mix=l=>{l=[...l];for(let i=l.length;i>1;){const j=int(0,--i);[l[i],l[j]]=[l[j],l[i]]}return l};
  const perms=n=>n<2?[[0]]:perms(n-1).flatMap(p=>Array.from({length:n},(_,i)=>[...p.slice(0,i),n-1,...p.slice(i)]));
  // A clue is [kind, a, b, c]. o is the order: o[0] is the car right behind the engine.
  const true4=([k,a,b,c],o)=>{const A=o.indexOf(a),B=o.indexOf(b),C=o.indexOf(c);return{first:A===0,last:A===o.length-1,next:A===B+1,ahead:A<B,apart:Math.abs(A-B)>1,notfirst:A!==0,notlast:A!==o.length-1,between:A>B&&A<C||A<B&&A>C}[k]};
  // Clues for one order and no other. Later stops use fewer of the easy kinds.
  function clues(i){
   const n=[3,3,4,4,5,6][i],all=perms(n),ks=[['first','last','next'],['first','last','next','ahead'],['first','next','ahead','notlast'],['next','ahead','apart','notfirst','last'],['next','ahead','apart','between','notfirst'],['next','ahead','apart','between','notlast','notfirst']][i];
   for(;;){const o=mix(Array.from({length:n},(_,k)=>k)),pool=[];
    for(const k of ks)for(let a=0;a<n;a++){if(/first|last/.test(k)){pool.push([k,a]);continue}for(let b=0;b<n;b++)if(b!==a){if(k!=='between')pool.push([k,a,b]);else for(let c=b+1;c<n;c++)if(c!==a)pool.push([k,a,b,c])}}
    const good=mix(pool.filter(q=>true4(q,o))),list=[];let left=all;const kinds={};
    for(const q of good){if(left.length===1)break;if((kinds[q[0]]||0)>=(i<2?1:2))continue;const now=left.filter(p=>true4(q,p));if(now.length<left.length){left=now;list.push(q);kinds[q[0]]=(kinds[q[0]]||0)+1}}
    if(left.length>1)continue;for(let k=list.length-1;k>=0;k--){const less=list.filter((_,j)=>j!==k);if(all.filter(p=>less.every(q=>true4(q,p))).length===1)list.splice(k,1)}
    if(list.length>1&&list.length<=[3,3,4,4,5,6][i])return{n,order:o,clues:mix(list)}}
  }
  // Crates and cars: fit[k] is a car that crate k can go in, or -1 for one that is left over.
  function loads(i){
   const cars=[1,1,2,2,3,3][i],per=[2,3,2,3,2,3][i],most=[4,6,6,7,9,9][i],spare=[1,2,1,1,1,0][i];
   for(;;){const crates=[],full=[];for(let c=0;c<cars;c++){let sum=0;for(let k=0;k<per-(c===2&&i===5?1:0);k++){const w=int(1,most);crates.push([w,c]);sum+=w}full.push(sum)}
    for(let k=0;k<spare;k++)crates.push([int(2,most),-1]);const top=[6,10,10,15,15,20][i];
    if(full.some(f=>f>top||f<4)||new Set(full).size<full.length||crates.some(([w])=>full.includes(w))||new Set(crates.map(c=>c[0])).size<Math.min(crates.length-1,5))continue;
    const l=mix(crates);return{full,crates:l.map(c=>c[0]),fit:l.map(c=>c[1])}}
  }
  // Shunting. A state is three tracks, each a list of cars from the open end inwards. far: how many moves each state is from done.
  const key4=t=>t.map(a=>a.join('')).join('|'),moves4=t=>[0,1,2].flatMap(a=>t[a].length?[0,1,2].filter(b=>b!==a).map(b=>[a,b]):[]),go4=(t,[a,b])=>{const r=t.map(q=>[...q]);r[b].unshift(r[a].shift());return r};
  function far4(n){const goal=[Array.from({length:n},(_,k)=>k),[],[]],far=new Map([[key4(goal),0]]);let edge=[goal];for(let d=1;edge.length;d++){const next=[];for(const t of edge)for(const m of moves4(t)){const r=go4(t,m),k=key4(r);if(!far.has(k)){far.set(k,d);next.push(r)}}edge=next}return far}
  function shunt(i){
   const n=[2,3,3,4,5,6][i],[lo,hi]=[[2,4],[3,5],[5,8],[7,10],[9,13],[12,18]][i],far=far4(n);
   for(let k=0;;k++){const l=mix(Array.from({length:n},(_,k)=>k)),cut=int(1,n-1),t=[[],l.slice(0,cut),l.slice(cut)],par=far.get(key4(t));if(par>=lo&&par<=hi||k>400&&par>1)return{n,tracks:t,par,far}}
  }
  const best=(t,far)=>{const d=far.get(key4(t));return moves4(t).find(m=>far.get(key4(go4(t,m)))===d-1)};
  return{clues,loads,shunt,true4,perms,best,go4,key4,mix,int};
 };
 /* ---- Drawing ---- */
 const st4=`stroke="${INK}" stroke-width="3.500" stroke-linejoin="round"`,PAINT4=['#3d6ea8','#3f9a5b','#c2433c','#8a5aa8','#c98a2b','#3b8f97','#a8573b','#5b66b0'],CARS4=['coal car','log car','present car','duck car','sweets car','gold car','pumpkin car','teddy car'],
  car4=k=>`<g transform="translate(0 -70)">${plus.load(k,2.9)}</g><rect x="-58" y="-62" width="116" height="38" rx="5" fill="${PAINT4[k]}" ${st4}/><rect x="-62" y="-28" width="124" height="10" rx="3" fill="#2b2e33" ${st4}/><rect x="-34" y="-58" width="68" height="29" rx="5" fill="#fff" ${st4}/><g transform="translate(0 -43.500)">${plus.load(k,1.5)}</g>${plus.wheels([-36,36],13)}<path d="M-70 -22H-60M60 -22H70" stroke="${INK}" stroke-width="6" stroke-linecap="round"/>`,
  t4=(t,s,x=0,y=0,f=INK,o='')=>`<text x="${x}" y="${y}" style="font-size:${s}px" fill="${f}" ${o}>${t}</text>`,TINT4=['#ffd23f','#8fd3f4','#a8dc7c','#f9b3cc','#ffb07a','#c9b3f2','#f2e08a','#9fe0c8','#ff9f9f'],
  crate4=(w,k)=>`<rect x="-42" y="-76" width="84" height="76" rx="8" fill="${TINT4[k%9]}" ${st4}/><path d="M-42 -62H42M-42 -14H42" stroke="${INK}" stroke-width="2.500" opacity=".45"/>${t4(w,46,0,-36)}`,
  hop4=(x,y,z,tap,label,inner,id='')=>`<g class="tap" ${tap?`data-tap="${tap}" tabindex="0" role="button" aria-label="${label}"`:''} ${id?`id="${id}"`:''} transform="translate(${x} ${y})scale(${z})">${inner}</g>`,halo=(x,y,w,h,r=16)=>`<rect class="halo" x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="#fff" fill-opacity=".25" stroke="#ffd23f" stroke-width="8" stroke-dasharray="16 11"/>`;
 plus.css('#yj-svg{bottom:112px;height:calc(100% - 112px)}#yj-bar button[disabled]{opacity:.45;cursor:default}#yardjobs{background:#b7a98f}@media(max-height:520px){#yj-svg{bottom:76px;height:calc(100% - 76px)}#yj-bar{bottom:8px}}@media(min-aspect-ratio:1/1) and (min-width:700px){body.yj #note{position:fixed;top:8px;left:auto;right:150px;translate:none;transform:none;max-width:calc(100% - 500px);font-size:17px;line-height:1.1;z-index:5}}@media(min-aspect-ratio:1/1) and (min-width:700px) and (max-width:900px){body.yj #note{right:72px;max-width:calc(100% - 420px)}}');
 let Y=null,F;const rl=rules4(Math.random),say4=(l,t)=>L.tell(l,t),shake4=e=>{if(!calm.matches)e?.firstElementChild?.animate([0,-7,7,-4,0].map(x=>({transform:`translateX(${x}px)`})),{duration:300})};
 const s4={id:'yardjobs',title:'Freight yard',html:'<svg id="yj-svg" role="group" aria-label="The freight yard"></svg><div class="xbar" id="yj-bar"></div>',open(){document.body.classList.add('yj')},close(){Y=null;document.body.classList.remove('yj')},size(){if(Y)paint4()},step:dt=>Y&&move4(dt),
  tap(a){if(!Y)return;if(a==='next'){next4(Y.kind,Y.i);return}if(a==='enough'){leave();return}if(Y.phase!=='play'||Y.anim)return;const i=+a.slice(1);
   if(a==='help'){Y.miss++;Y.helped=(Y.helped||0)+1;KIND[Y.kind].help();return}if(a==='go'){KIND[Y.kind].check();return}if(a==='undo'){KIND[Y.kind].undo();return}KIND[Y.kind].tap(a[0],i)}};
 plus.screen(s4);
 function start4(kind,i){
  if(!kind){Y=null;plus.show(plus.screens.find(s=>s.id==='freight'));plus.freight.begin(i);$('name').textContent=`Load the train ${i+1}`;return}
  if(s4.el.hidden)plus.show(s4);const at=Math.min(5,i+(diff>1?1:0));Y={kind,i,at,phase:'play',miss:0,out:0,v:0,cargo:rl.mix([0,1,2,3,4,5,6,7])};KIND[kind].make(at);$('name').textContent=`${L.GROUPS.freight[kind][0]} ${i+1}`;paint4();const h=L.GROUPS.freight[kind][2];say4([h],h);
 }
 const next4=(kind,i)=>{if(i<5)start4(kind,i+1);else L.pickGroup('freight',true)};
 function paint4(){
  const b=$('yj-svg').getBoundingClientRect(),t=b.height>b.width*1.05,[W,H]=t?[600,760]:[1000,460];F={W,H,tall:t};const v=$('yj-svg');v.setAttribute('viewBox',`0 0 ${W} ${H}`);
  v.innerHTML=`<rect x="-2000" y="-2000" width="5000" height="5000" fill="#b7a98f"/><path d="M-2000 -2000H3000V${t?60:40}H-2000Z" fill="#cfe9f7"/><path d="M-2000 ${t?62:42}V${t?30:12}Q200 ${t?-30:-46} 500 ${t?26:10}T3000 ${t?20:6}V${t?62:42}Z" fill="#8fbf6a"/><g id="yj-in"></g><g id="yj-fx" pointer-events="none"></g>`;
  KIND[Y.kind].draw();bar4();
 }
 const redraw=()=>{const at=document.activeElement?.closest?.('#yj-in [data-tap]')?.dataset.tap;KIND[Y.kind].draw();bar4();if(at)$('yj-in').querySelector(`[data-tap="${at}"]`)?.focus({preventScroll:true})};
 function bar4(){
  const b=$('yj-bar');if(Y.phase==='done'){b.innerHTML='<button data-tap="enough">All done</button><button data-tap="next" class="yes">Next</button>';return}
  if(Y.phase!=='play'){b.innerHTML='';return}const K=KIND[Y.kind],r=K.ready?.();
  b.innerHTML=`<button data-tap="help">Help</button>${K.undo?`<button data-tap="undo" ${Y.past?.length?'':'disabled'}>Undo</button>`:''}${K.check?`<button data-tap="go" class="yes ${r?'hint':''}" ${r?'':'disabled'}>Go!</button>`:''}`;
 }
 function win4(){Y.phase='off';Y.t=0;hoot(look[mine]);bar4();say4(['You did it! Off they go!'])}
 const eng=(x,y,z)=>`<g transform="translate(${x} ${y})scale(${z})">${plus.engine(mine,true)}</g>`,rail4=(y,a=-600,b=1600)=>`<rect x="${a}" y="${y}" width="${b-a}" height="16" fill="#d8c6a5"/>${Array.from({length:Math.ceil((b-a)/34)},(_,i)=>a+i*34<b-10?`<rect x="${a+i*34+5}" y="${y+3}" width="18" height="8" rx="2" fill="#6a4630"/>`:'').join('')}<rect x="${a}" y="${y-1}" width="${b-a}" height="5" fill="#6d757d"/>`;
 function done4(){
  Y.phase='done';const K=KIND[Y.kind],n=K.stars?.()??(Y.miss?Y.miss<3?2:1:3),g=Y.at>2?2:1;L.win('freight',Y.kind*6+Y.i,n);plus.prize(g);plus.hooray();const q=$('yj-fx'),x=F.W/2,y=F.H/2;
  q.innerHTML=`<g transform="translate(${x} ${y})"><rect x="-190" y="-90" width="380" height="180" rx="28" fill="#fff" stroke="${INK}" stroke-width="4"/>${[0,1,2].map(i=>`<path d="${starPath(34)}" transform="translate(${i*84-84} -30)" fill="${i<n?'#ffd23f':'#e5d9dc'}" stroke="${INK}" stroke-width="3"/>`).join('')}<g transform="translate(-34 50)scale(1.8)">${COG}</g>${t4('+ '+g,32,30,52)}</g>`;plus.party(q,x,y,180);say4(['Great job!']);bar4();$('yj-bar').lastChild.focus({preventScroll:true});
 }
 function move4(dt){
  if(Y.anim){const a=Y.anim;a.t+=dt*(calm.matches?50:1);if(a.t>=a.len){Y.anim=null;a.end()}else a.draw(a.t/a.len);return}
  if(Y.phase==='off'){Y.v=Math.min(520,Y.v+190*dt);Y.out+=Y.v*dt;const g=$('yj-go');g?.setAttribute('transform',`translate(${-Y.out} 0)`);const b=Y.out/46|0;if(b!==Y.beat){Y.beat=b;roll(b,look[mine])}if(Y.out>F.W+120)done4()}
 }
 /* ---- The three games ---- */
 const KIND={
  1:{ // Clue train
   make(i){Object.assign(Y,rl.clues(i),{put:[],pick:-1,bad:[]});Y.put=Array(Y.n).fill(-1);Y.row=rl.mix(Array.from({length:Y.n},(_,k)=>k))},
   words:([k,a,b,c])=>{const n=x=>CARS4[Y.cargo[x]];return[`The ${n(a)}`,{first:'is first',last:'is last',next:'is right behind',ahead:'is somewhere in front of',apart:'is not next to',notfirst:'is not first',notlast:'is not last',between:'is between'}[k],...(b===undefined?[]:[`the ${n(b)}`]),...(c===undefined?[]:['and',`the ${n(c)}`])]},
   draw(){
    const{W,H,tall:t}=F,n=Y.n,cl=Y.clues,cols=t?1:2,rows=Math.ceil(cl.length/cols),cw=t?560:484,ch=t?64:Math.min(70,190/rows),z0=(t?8:10);let o='';
    o+=cl.map((q,i)=>{const[k,a,b,c]=q,x=t?20:12+(i%2)*492,y=z0+(t?i:i>>1)*(ch+5),ic=x2=>(p=>`<g transform="translate(${x2} 0)"><rect x="-27" y="-26" width="54" height="52" rx="10" fill="#f6e3e7" stroke="${INK}" stroke-width="2.500"/><g transform="translate(0 2)">${plus.load(Y.cargo[p],1.75)}</g></g>`),
      W5={first:'is first',last:'is last',next:'is right behind',ahead:'is somewhere in front of',apart:'is not next to',notfirst:'is not first',notlast:'is not last',between:'is between'}[k],w5=W5.length*11.6+20,bad=Y.bad.includes(i),ok=Y.bad.ok&&!bad;let at=44;
      const parts=ic(at)(a);at+=36;const tx=t4(W5,26,at+w5/2,2);at+=w5+36;const p2=b===undefined?'':ic(at)(b),p3=c===undefined?'':t4('and',24,at+58,2)+ic(at+116)(c);
      return hop4(x,y,1,'c'+i,this.words(q).join(' '),`<g><rect width="${cw}" height="${ch}" rx="16" fill="${bad?'#ffd9d2':'#fff'}" stroke="${bad?'#d3203a':INK}" stroke-width="${bad?6:3.5}"/><g transform="translate(0 ${ch/2})">${parts+tx+p2+p3}<g transform="translate(${cw-24} 0)" fill="none" stroke="#b8929c" stroke-width="3" stroke-linecap="round"><path d="M-9 -4H-5L1 -9V9L-5 4H-9Z" fill="#b8929c"/><path d="M6 -5Q9 0 6 5"/></g></g></g>`)}).join('');
    const y1=t?560:328,y2=t?726:446,z=t?Math.min(.8,(W-140)/(n*136)):Math.min(.85,(W-190)/(n*140)),pit=136*z,ez=t?.52:.72,len=190*ez+20+pit*n,x0=(W-len)/2+100*ez,xs=k=>x0+92*ez+14+pit*(k+.5);
    o+=rail4(y1);let tr=eng(x0,y1,ez);for(let k=0;k<n;k++){const p=Y.put[k];tr+=hop4(xs(k),y1,z,'s'+k,p<0?`Place ${k+1}`:CARS4[Y.cargo[p]],`<g><rect x="-66" y="-112" width="132" height="118" fill="transparent"/>${p<0?`<rect x="-58" y="-98" width="116" height="92" rx="14" fill="#fff" fill-opacity=".55" stroke="${INK}" stroke-width="4" stroke-dasharray="12 9"/>${t4(k+1,46,0,-50,'#8b7a66')}`:car4(Y.cargo[p])}${Y.pick>=0&&p<0?halo(-62,-104,124,104):''}</g>`)}
    o+=`<g id="yj-go">${tr}</g>`;
    const z2=t?Math.min(.8,(W-20)/(n*136)):.85,gap=Math.min((W-20)/n,150);if(Y.phase==='play')o+=Y.row.map((c,i)=>Y.put.includes(c)?'':hop4(W/2+(i-(n-1)/2)*gap,y2,z2,'k'+c,CARS4[Y.cargo[c]],`<g><rect x="-68" y="-114" width="136" height="122" fill="transparent"/>${Y.pick===c?halo(-68,-112,136,118):''}${car4(Y.cargo[c])}</g>`)).join('');
    $('yj-in').innerHTML=o;
   },
   tap(k,i){
    if(k==='c'){plus.knock();say4(this.words(Y.clues[i]));return}Y.bad=[];
    if(k==='k'){Y.pick=Y.pick===i?-1:i;plus.knock();redraw();return}
    if(k==='s'){const was=Y.put[i];if(Y.pick>=0){Y.put[i]=Y.pick;Y.pick=-1;plus.clunk()}else if(was>=0){Y.put[i]=-1;Y.pick=was;plus.knock()}else{say4(['First tap a car!']);return}redraw()}},
   ready:()=>Y.put.every(p=>p>=0),
   check(){Y.bad=Y.clues.map((q,i)=>rl.true4(q,Y.put)?-1:i).filter(i=>i>=0);if(!Y.bad.length){win4();return}Y.miss++;plus.no();redraw();say4(['Look at the red clue. Try again!'])},
   help(){Y.bad=[];Y.pick=-1;const k=Y.order.findIndex((c,i)=>Y.put[i]!==c);if(k<0)return;const c=Y.order[k],was=Y.put.indexOf(c);if(was>=0)Y.put[was]=-1;Y.put[k]=c;plus.good();redraw();say4([`The ${CARS4[Y.cargo[c]]}`,'goes here'])}},
  2:{ // Heavy loads
   make(i){Object.assign(Y,rl.loads(i),{pick:-1});Y.at2=Y.crates.map(()=>-1)},
   sum:c=>Y.crates.reduce((a,w,k)=>a+(Y.at2[k]===c?w:0),0),
   draw(){
    const{W,H,tall:t}=F,m=Y.full.length,y1=t?390:262,ez=t?.5:.72,room=W-190*ez-(t?16:40),cw=Math.min(room/m,t?210:250),x0=t?6:16,z=cw/250,first=x0+190*ez+8,low=t?4:Y.crates.length,off=(W-(first+cw*m))/2;let o=rail4(y1),tr=eng(off+x0+100*ez,y1,ez);
    Y.full.forEach((f,c)=>{const x=off+first+cw*(c+.5),s=this.sum(c),ok=s===f;tr+=hop4(x,y1,z,'c'+c,`Car for ${f}, ${s} so far`,`<g><rect x="-122" y="-250" width="244" height="262" fill="transparent"/>${Y.pick>=0&&!ok?halo(-116,-236,232,236):''}<rect x="-110" y="-84" width="220" height="60" rx="8" fill="${PAINT4[c*2]}" ${st4}/><rect x="-116" y="-30" width="232" height="12" rx="3" fill="#2b2e33" ${st4}/>${plus.wheels([-80,-48,48,80],14)}<path d="M-124 -24H-114M114 -24H124" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><rect x="-48" y="-80" width="96" height="50" rx="10" fill="${ok?'#5fdc78':'#fff'}" ${st4}/>${t4(f,42,0,-53)}${diff<3&&s&&!ok?`<circle cx="84" cy="-55" r="22" fill="#fff" ${st4}/>`+t4(s,26,84,-53):''}${ok?`<g transform="translate(84 -55)"><circle r="21" fill="#1c7a45" ${st4}/><path d="M-9 0L-2 8L10 -9" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`:''}</g>`);
     Y.crates.map((w,k)=>k).filter(k=>Y.at2[k]===c).forEach((k,j)=>{tr+=hop4(x+((j%3)-1)*72*z,y1-(88+(j/3|0)*66)*z,z*.8,Y.phase==='play'?'b'+k:'',`Crate ${Y.crates[k]}, take it out`,`<g>${crate4(Y.crates[k],k)}</g>`)})});
    o+=`<g id="yj-go">${tr}</g>`;if(Y.phase==='play'){const gap=Math.min(W/low,t?146:122),rows=Math.ceil(Y.crates.length/low);o+=`<rect x="-600" y="${t?470:330}" width="2200" height="900" fill="#c9ccd0"/><path d="M-600 ${t?474:334}H1600" stroke="#ffd23f" stroke-width="8"/>`+Y.crates.map((w,k)=>{if(Y.at2[k]>=0)return'';const r=k/low|0,cnt=Math.min(low,Y.crates.length-r*low);return hop4(W/2+(k%low-(cnt-1)/2)*gap,t?600+r*128:436,t?1.25:1.12,'b'+k,`Crate ${w}`,`<g><rect x="-52" y="-84" width="104" height="92" fill="transparent"/>${Y.pick===k?halo(-50,-84,100,92):''}${crate4(w,k)}</g>`)}).join('')}
    $('yj-in').innerHTML=o;
   },
   tap(k,i){
    // Tapping a crate that is in a car takes it out, or, with another crate picked up, means that car.
    if(k==='b'&&Y.pick>=0&&Y.at2[i]>=0){k='c';i=Y.at2[i]}
    if(k==='b'){if(Y.at2[i]>=0){Y.at2[i]=-1;Y.pick=-1;plus.clunk();redraw();return}Y.pick=Y.pick===i?-1:i;if(Y.pick>=0)L.tell([Y.crates[i]],'',false);if(Y.pick>=0&&Y.full.length===1){this.load(0);return}plus.knock();redraw();return}
    if(k==='c'){if(Y.pick<0){say4(['First tap a crate!']);return}this.load(i)}},
   load(c){
    const w=Y.crates[Y.pick],s=this.sum(c);if(s+w>Y.full[c]){Y.miss++;Y.pick=-1;plus.no();redraw();shake4($('yj-in').querySelector(`[data-tap=c${c}]`));say4(['Too heavy!','Try another crate, or take one out.']);return}
    Y.at2[Y.pick]=c;Y.pick=-1;plus.clunk();plus.air('lowpass',900,.5,.12,.01,.12,.25);if(s+w===Y.full[c])plus.good();redraw();this.over()},
   over(){if(Y.full.every((f,c)=>this.sum(c)===f)){win4();redraw();return true}},
   help(){Y.pick=-1;const k=Y.crates.findIndex((_,k)=>Y.fit[k]!==Y.at2[k]);if(k<0)return;const c=Y.fit[k];if(c<0)Y.at2[k]=-1;else{Y.crates.forEach((_,j)=>{if(Y.at2[j]===c&&Y.fit[j]!==c)Y.at2[j]=-1});Y.at2[k]=c}plus.good();redraw();if(!this.over())say4(['Like this!'])}},
  3:{ // Shunting
   make(i){Object.assign(Y,rl.shunt(i),{pick:-1,past:[],used:0,more:0});Y.show=null},
   geo(){const{W,tall:t}=F,n=Y.n,z=t?Math.min(.62,(W-150)/(n*138)):.68,pit=138*z,ez=t?.44:.6,right=W-(t?14:34),ys=t?[300,460,620]:[200,315,430];return{z,pit,ez,right,ys,mouth:t?56:150,at:(tr,k,len)=>[right-pit*(len-k-.5),ys[tr]]}},
   draw(){
    const{W,tall:t}=F,g=this.geo(),n=Y.n,pw=66,w=pw*n+104,pz=Math.min(t?1.3:1.02,(W-30)/w);let o=`<g transform="translate(${W/2} ${t?84:46})scale(${pz})"><rect x="${-w/2}" y="-42" width="${w}" height="84" rx="16" fill="#fff" stroke="${INK}" stroke-width="4"/><g transform="translate(${-w/2+52} 31)scale(.42)">${plus.engine(mine,true)}</g>${Array.from({length:n},(_,i)=>`<g transform="translate(${-w/2+102+pw*(i+.5)-4} 0)"><rect x="-30" y="-30" width="60" height="60" rx="10" fill="#f6e3e7" stroke="${INK}" stroke-width="2.500"/><g transform="translate(0 2)">${plus.load(Y.cargo[i],1.85)}</g></g>`).join('')}</g>`;
    // The tracks: the top one is where the train is made. They meet at the left.
    const mx=g.mouth+(t?30:60),join=g.ys.map((y,i)=>i?`<path d="M${mx-(t?60:110)} ${g.ys[0]+8}C${mx+10} ${g.ys[0]+8} ${mx-20} ${y+8} ${mx+(t?50:80)} ${y+8}" fill="none" stroke="#d8c6a5" stroke-width="16"/><path d="M${mx-(t?60:110)} ${g.ys[0]+3}C${mx+10} ${g.ys[0]+3} ${mx-20} ${y+3} ${mx+(t?50:80)} ${y+3}" fill="none" stroke="#6d757d" stroke-width="5"/>`:'').join('');
    o+=join+rail4(g.ys[0],-600,W-6)+rail4(g.ys[1],mx+(t?46:76),W-6)+rail4(g.ys[2],mx+(t?46:76),W-6)+g.ys.map(y=>`<rect x="${W-10}" y="${y-36*g.z-8}" width="14" height="${36*g.z+26}" rx="3" fill="#d3203a" ${st4}/>`).join('');
    const free=Y.phase==='play'&&!Y.anim;let tr='';
    g.ys.forEach((y,i)=>{const l=Y.tracks[i],h=t?140:104;if(Y.phase==='play')o+=hop4(0,y,1,'t'+i,i?`Side track ${i}`:'The train track',`<g><rect x="${mx+(t?30:50)}" y="${-h+24}" width="${W-mx-(t?34:54)}" height="${h}" rx="18" fill="${i?'#fff':'#5fdc78'}" fill-opacity="${i?.14:.3}"/>${free&&Y.pick>=0&&Y.pick!==i?halo(mx+(t?34:54),-h+28,W-mx-(t?42:62),h-8):''}</g>`);
     l.forEach((c,k)=>{const[x,yy]=g.at(i,k,l.length),up=free&&Y.pick===i&&k===0;tr+=`<g pointer-events="none" id="yj-k${c}" transform="translate(${x} ${yy-(up?12:0)})scale(${g.z})">${up?`<rect x="-70" y="-112" width="140" height="118" rx="16" fill="#ffd23f" fill-opacity=".7"/>`:''}${car4(Y.cargo[c])}</g>`})});
    const home=g.mouth-(t?10:60);tr+=`<g pointer-events="none" id="yj-e" transform="translate(${Y.phase==='play'?home:g.at(0,0,n)[0]-g.pit/2-98*g.ez} ${g.ys[0]})scale(${g.ez})">${plus.engine(mine,true)}</g>`;
    o+=`<g id="yj-go">${tr}</g>`;$('yj-in').innerHTML=o;
   },
   tap(k,i){
    if(k!=='t')return;if(Y.pick<0){if(!Y.tracks[i].length){say4(['That track is empty.']);return}Y.pick=i;plus.knock();redraw();return}
    if(Y.pick===i){Y.pick=-1;plus.knock();redraw();return}const a=Y.pick;Y.pick=-1;this.run(a,i)},
   // The engine backs in, hooks the first car, pulls it out and pushes it into the other track.
   run(a,b,back){
    const g=this.geo(),l=Y.tracks[a],c=l[0],[x1,y1]=g.at(a,0,l.length),[x2,y2]=g.at(b,0,Y.tracks[b].length+1),reach=g.pit/2+98*g.ez,home=g.mouth-(F.tall?10:60),out=home,bend=(x,y)=>{const m=g.mouth+(F.tall?80:140),q=Math.max(0,Math.min(1,(x-(m-90))/90));return g.ys[0]+(y-g.ys[0])*q*q*(3-2*q)};
    redraw();const e=()=>$('yj-e'),car=()=>$('yj-k'+c),set=(x,y,held,hx)=>{e().setAttribute('transform',`translate(${x} ${bend(x,y)})scale(${g.ez})`);if(held)car().setAttribute('transform',`translate(${x+reach} ${bend(x+reach,y)})scale(${g.z})`)};
    const legs=[[home,x1-reach,y1,0],[x1-reach,out,y1,1],[out,x2-reach,y2,1],[x2-reach,home,y2,0]],sp=F.tall?620:900,len=legs.map(([p,q])=>Math.max(.12,Math.abs(q-p)/sp)),tot=len.reduce((p,q)=>p+q,0);let was=-1;
    Y.anim={t:0,len:tot,draw:u=>{let t=u*tot,k=0;while(k<3&&t>len[k])t-=len[k++];if(k!==was){if(was===0||was===2)plus.clunk();else plus.air('lowpass',300,.8,.1,.08,.5,.25);was=k}const[p,q,y,h]=legs[k],r=Math.min(1,t/len[k]),ez=r*r*(3-2*r);set(p+(q-p)*ez,y,h);if(k===3)car().setAttribute('transform',`translate(${x2} ${y2})scale(${g.z})`)},
     end:()=>{Y.tracks=rl.go4(Y.tracks,[a,b]);if(back)Y.used--;else{Y.past.push([b,a]);Y.used++}if(!Y.far.get(rl.key4(Y.tracks))){win4()}redraw()}};bar4()},
   undo(){const m=Y.past.pop();if(m){Y.pick=-1;this.run(m[0],m[1],true)}},
   help(){const m=rl.best(Y.tracks,Y.far);if(m){Y.pick=-1;say4(['Like this!']);this.run(...m)}},
   stars(){const over=Y.used-Y.par,h=Y.helped||0;return over<=(Y.at>2?2:1)&&!h?3:over<=8&&h<3?2:1}}};
 /* ---- Choosing ---- */
 const pose4=q=>L.svg(q===0?`<g transform="translate(0 48)scale(.92)">${car4(2)}</g>`:q===1?`<g transform="translate(0 -4)scale(1.7)"><rect x="-58" y="-20" width="116" height="40" rx="9" fill="#fff" stroke="${INK}" stroke-width="3"/><g transform="translate(-36 1)">${plus.load(5,1.25)}</g>${t4('1st',18,0,1)}<g transform="translate(36 1)">${plus.load(3,1.25)}</g></g>`:q===2?`<g transform="translate(-52 36)scale(.95)">${crate4(4,1)}</g><g transform="translate(46 36)scale(.95)">${crate4(6,3)}</g>`:`<g transform="translate(-6 -2)scale(.4)">${car4(6)}</g><g transform="translate(-6 50)scale(.4)">${car4(1)}</g><g transform="translate(-62 50)scale(.4)">${car4(4)}</g><path d="M-100 -1H100M-100 51H100" stroke="#6d757d" stroke-width="5"/><g transform="translate(70 -2)"><path d="M-34 -22H4M-8 -34L6 -22L-8 -10" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/></g>`);
 plus.yardjobs={pose:pose4,start:start4,next:next4,rules4,get Y(){return Y}};
 plus.tiles.find(t=>t.id==='freight').go=()=>L.pickGroup('freight');
 plus.add({id:'yardjobs',name:'More Freight yard'});
}
