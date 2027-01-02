/* Move progress between devices: a code with every player's stars, stickers, trains, gears and railways.
   Using a code never wipes anything quietly: it says what will happen, asks a grown-up's sum, and keeps the
   save from before under its own name (junction-before-code) so it can be put back, even another day.
   To remove for good: delete this file, then build. */
plus.css(`#carry h4{margin:18px 0 2px;font-size:20px}#carry p{margin:0 0 8px}#carry textarea{display:block;width:100%;height:110px;padding:10px 12px;border:3px solid #b8929c;border-radius:14px;font:600 15px/1.3 ui-monospace,Consolas,monospace;color:var(--ink);background:#fff;resize:vertical;overflow-wrap:anywhere}#carry textarea:focus-visible,#carry input:focus-visible{outline:4px solid var(--signal);border-color:var(--ink)}#carry .row{display:flex;flex-wrap:wrap;gap:10px;margin-top:8px}#carry .row button{flex:1 1 170px;min-height:52px;background:#f6e3e7;color:var(--ink);line-height:1.1}#carry .row button:hover{background:#ffeaa3}#carry .row .yes{background:#5fdc78}#carry .row button[disabled]{opacity:.45;cursor:default}#carry ul{margin:6px 0 10px;padding:0;list-style:none;display:grid;gap:6px}#carry li{display:flex;align-items:center;gap:10px;padding:6px 10px;border-radius:12px;background:#f6e3e7;font-weight:800;line-height:1.2}#carry li svg{width:44px;height:44px;flex:none}#carry input{width:110px;min-height:52px;padding:0 14px;border:3px solid #b8929c;border-radius:14px;font:inherit;font-weight:800;color:var(--ink);background:#fff}#carry [role=status]{margin-top:8px;font-weight:800}#carry [role=status]:empty{display:none}`);
{
 const BEFORE='junction-before-code',MARK='RAY1',MOST2=6,box2=document.createElement('div');box2.id='carry';$('adult').after(box2);
 let at='idle',code='',said='',plan=null,sum2=[7,8];
 const pstars=p=>Object.values(p.puzzles?.stars||{}).reduce((a,n)=>a+n,0);
 const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`,same=(a,b)=>(a||'').trim().toLowerCase()===(b||'').trim().toLowerCase();
 const crc=b=>{let c=-1;for(const x of b){c^=x;for(let i=0;i<8;i++)c=c>>>1^(c&1?0xEDB88320:0)}return((c^-1)>>>0).toString(16).padStart(8,'0')};
 const b64=b=>{let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return btoa(s).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'')},un64=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
 const through=async(b,t)=>{const r=new Blob([b]).stream().pipeThrough(t).getReader(),parts=[];let n=0;for(;;){const{done,value}=await r.read();if(done)break;n+=value.length;if(n>8e6)throw Error('too big');parts.push(value)}const o=new Uint8Array(n);let i=0;for(const p of parts){o.set(p,i);i+=p.length}return o};
 async function write(){
  save();const raw=new TextEncoder().encode(JSON.stringify({v:1,who,players}));let kind='p',b=raw;
  if(window.CompressionStream)try{b=await through(raw,new CompressionStream('deflate-raw'));kind='z'}catch{b=raw}
  return`${MARK}${kind}.${b64(b)}.${crc(b)}`;
 }
 // A short word instead of a code: a save that a grown-up had put on the website, in saves/WORD.txt. Anyone can read those, so nothing private goes in.
 const wordOf=t=>/RAY\d/i.test(t)||t.trim().length>24?'':t.toLowerCase().replace(/[^a-z0-9]/g,'');
 async function waiting(w){
  if(!/^http/.test(location.protocol))throw Error('A short word only works in the game on the website. Paste the whole code here instead.');
  let r;try{r=await fetch(`saves/${w}.txt`,{cache:'no-store',signal:AbortSignal.timeout(3e4)})}catch{throw Error('The website could not be reached. Check the internet and try again.')}
  if(r.status===404)throw Error('No save is waiting under that word. Check the spelling.');if(!r.ok)throw Error('The website could not be reached. Check the internet and try again.');
  return r.text();
 }
 async function read(text){
  const t=text.replace(/[\s\u200b\u00ad]+/g,''),m=/RAY(\d+)([zp])\.([\w-]+)\.([0-9a-f]{8})/i.exec(t);
  if(!m)throw Error(/RAY\d/i.test(t)?'Part of the code is missing. Go back and copy all of it.':'That is not a code from this game.');
  if(m[1]!=='1')throw Error('This code was made by a newer version of the game. Update the game here first.');
  let b;try{b=un64(m[3])}catch{throw Error('Part of the code is missing. Go back and copy all of it.')}
  if(crc(b)!==m[4].toLowerCase())throw Error('Part of the code is missing or changed. Go back and copy all of it.');
  if(m[2].toLowerCase()==='z'){if(!window.DecompressionStream)throw Error('This browser is too old to read the code.');b=await through(b,new DecompressionStream('deflate-raw'))}
  const d=JSON.parse(new TextDecoder().decode(b)),list=(Array.isArray(d.players)?d.players:[]).filter(p=>p&&typeof p==='object').slice(0,MOST2);if(!list.length)throw Error('There are no players in this code.');
  return{who:d.who>=0&&d.who<list.length?d.who|0:0,players:clean(list)};
 }
 // Every player goes through the same checks as a saved game, so a code can hold nothing that a save could not.
 function clean(list){
  save();try{return list.map(p=>{take(p);const name=typeof p.name==='string'?p.name.slice(0,12):'';return JSON.parse(JSON.stringify({name,pal:p.pal>=0&&p.pal<33?p.pal|0:1,won,diff,look,hour,met,scores,lands:lands.map(b=>{const k=keepLand(b);return bare(k)?null:k}),landAt,best,gears,boosts,puzzles:puzz,rescue:resq,explorer:expl,railway:bigr,rugs,bank,tales}))})}
  finally{take(players[who])}
 }
 const tracks=p=>(p.lands||[]).filter(b=>!bare(b)),built=b=>{const k=keepLand(b);const f=o=>JSON.stringify(Object.entries(o).sort((a,b)=>a[0]<b[0]?-1:1));return k&&[k.map,f(k.cells),f(k.things),f(k.water)].join()};
 // The same child on both devices: the best of each, and every railway there is room for. Nothing goes down.
 function together(a,b){
  const o=JSON.parse(JSON.stringify(a)),top=(x={},y={})=>{const r={...x};for(const k in y)r[k]=Math.max(+r[k]||0,+y[k]||0);return r};let left=0;
  o.won=[0,1,2,3].map(i=>top(a.won?.[i],b.won?.[i]));o.met=top(a.met,b.met);o.scores={};for(const[g,m]of[['abc',36],['num',36],['two',6],['freight',24]])o.scores[g]=Array.from({length:m},(_,i)=>Math.max(a.scores?.[g]?.[i]||0,b.scores?.[g]?.[i]||0));
  o.best=Math.max(a.best||0,b.best||0);o.gears=Math.max(a.gears||0,b.gears||0);o.boosts=COL.map((_,i)=>[0,1,2,3,4,5].map(j=>Math.max(a.boosts?.[i]?.[j]||0,b.boosts?.[i]?.[j]||0)));
  o.puzzles={stars:top(a.puzzles?.stars,b.puzzles?.stars)};o.rescue=top(a.rescue,b.rescue);o.explorer={bonus:Math.max(a.explorer?.bonus||0,b.explorer?.bonus||0)};for(const g of['places','friends','happy','lands','seen','edges','stars','gold','jobs'])o.explorer[g]=top(a.explorer?.[g],b.explorer?.[g]);o.explorer.off={...a.explorer?.off};for(const i in b.explorer?.off||{})if(!a.explorer?.friends?.[i])o.explorer.off[i]=b.explorer.off[i];o.railway={rounds:Math.max(a.railway?.rounds||0,b.railway?.rounds||0),got:top(a.railway?.got,b.railway?.got),parts:top(a.railway?.parts,b.railway?.parts),open:(a.railway?.open|0)|(b.railway?.open|0),pick:a.railway?.pick||b.railway?.pick||'',gold:top(a.railway?.gold,b.railway?.gold),jobs:top(a.railway?.jobs,b.railway?.jobs)};
  {const p=a.bank||{},q=b.bank||{},m=k=>Math.max(p[k]||0,q[k]||0);o.bank={job:m('job'),badge:top(p.badge,q.badge),paid:m('paid'),freight:m('freight'),mech:top(p.mech,q.mech),prize:top(p.prize,q.prize),free:{w:top(p.free?.w,q.free?.w),n:top(p.free?.n,q.free?.n),u:{},g:Math.max(0,o.gears-Math.max((a.gears||0)-(p.free?.g||0),(b.gears||0)-(q.free?.g||0)))},v:2,old:p.old||q.old||!p.v&&a.won||!q.v&&b.won?1:0};
   // An upgrade level counts as given by a secret word only if neither device had bought it.
   COL.forEach((_,i)=>{for(let j=0;j<6;j++){const own=(s,k)=>Math.max(0,(s.boosts?.[i]?.[j]||0)-(k.free?.u?.[i+'-'+j]||0)),n=o.boosts[i][j]-Math.max(own(a,p),own(b,q));if(n>0)o.bank.free.u[i+'-'+j]=n}})}
  // Story books: each page as it is on the device where it has the most stickers.
  {const p=a.tales||{},q=b.tales||{};o.tales={p:{...q.p,...p.p},read:top(p.read,q.read)};for(const i in q.p||{})if(q.p[i].length>(p.p?.[i]?.length||0))o.tales.p[i]=q.p[i]}
  o.look=COL.map((_,i)=>{const full=l=>({...PLAIN(i),...(l&&l.kind===undefined&&dressed(l,i)?{kind:0}:{}),...l}),mine2=full(a.look?.[i]),new2=full(b.look?.[i]),plain=Object.keys(MOST).every(k=>new2[k]===PLAIN(i)[k]);return{...(plain?mine2:new2),name:new2.name||mine2.name||''}});
  const have=tracks(a).map(built),list=Array.from({length:SHEDS},(_,i)=>a.lands?.[i]||null);
  for(const t of tracks(b)){if(have.includes(built(t)))continue;const i=list.findIndex(bare);if(i<0)left++;else list[i]=t}
  o.lands=list;
  // The new railways the same way: every one that is not there already goes into an empty place.
  const mine7=a.rugs?.slots||[],flat7=r=>JSON.stringify([r.lines,r.toys,r.water||[]]),got7=mine7.filter(Boolean).map(flat7),new7=Array.from({length:12},(_,i)=>mine7[i]||null);
  for(const r of drawn(b)){if(got7.includes(flat7(r)))continue;const i=new7.indexOf(null);if(i<0)left++;else new7[i]=r}
  o.rugs={at:a.rugs?.at||0,slots:new7,moved:[...new Set([...a.rugs?.moved||[],...b.rugs?.moved||[]])]};
  // Levels: the furthest and the most stars. The rugs come from whichever got further.
  {const p=a.rugs?.lev,q=b.rugs?.lev;if(p||q){const far=!p||q&&q.open>p.open?q:p;o.rugs.lev={...far,open:Math.max(p?.open||0,q?.open||0),stars:Array.from({length:Math.max(p?.stars?.length||0,q?.stars?.length||0)},(_,i)=>Math.max(p?.stars?.[i]||0,q?.stars?.[i]||0))}}}return{o,left};
 }
 function think(d){
  save();const list=JSON.parse(JSON.stringify(players)),notes=[];let left=0,fresh=0;
  // A brand-new device has one player who has not done anything: they make room.
  const idle=p=>!tally(p.won)&&!Object.keys(p.met||{}).length&&!p.gears&&!p.best&&!pstars(p)&&!p.rescue?.points&&!p.explorer?.lands&&!rstars(p)&&!drawn(p).length&&!p.bank?.freight&&!Object.keys(p.bank?.mech||{}).length&&!Object.keys(p.tales?.p||{}).length;
  for(const p of d.players){const i=list.findIndex(q=>same(q.name,p.name));if(i>=0){const r=together(list[i],p);list[i]=r.o;left+=r.left;notes.push(`${p.name||'Player'} is on both devices. The best of each is kept, and train outfits come from the code.`)}else{list.push(p);fresh++;notes.push(`${p.name||'Player'} is added as a new player.`)}}
  if(left)notes.push(`${plural(left,'railway')} will not fit, because all the places are full.`);
  return{d,list,notes,room:list.length<=MOST2,idle:players.length===1&&idle(players[0])};
 }
 const drawn=p=>(p.rugs?.slots||[]).filter(Boolean);
 const rstars=p=>Object.keys(p.railway?.got||{}).length;
 const about=p=>`<li>${mug(p.pal)}<span>${esc((p.name||'').trim()||'Player')}: ★ ${tally(p.won)}, ${plural(Object.keys(p.met||{}).length,'sticker')}, ${plural(tracks(p).length+drawn(p).length,'railway')}, ${plural(p.gears||0,'gear')}${pstars(p)?`, ${plural(pstars(p),'puzzle star')}`:''}${p.rescue?.points?`, ${plural(p.rescue.points,'rescue star')}`:''}${p.explorer?.places?`, ${plural(Object.keys(p.explorer.places).length,'place')} found`:''}${rstars(p)?`, ${plural(rstars(p),'big railway star')}`:''}</span></li>`;
 const before=()=>{try{const k=JSON.parse(localStorage.getItem(BEFORE));return k&&typeof k.save==='string'?k:null}catch{return null}};
 function show3(){
  const k=before(),when=k&&new Date(k.when).toLocaleString([],{day:'numeric',month:'short',hour:'numeric',minute:'2-digit'});
  box2.innerHTML=plus.on('carry')?`<h4>Move to another device</h4>${at==='idle'?`<p>Make a code here, send it to yourself, and use it on the other device.</p><div class="row"><button data-c="make">Make a code</button><button data-c="use">Use a code</button>${k?`<button data-c="undo">Put back how it was before ${when}</button>`:''}</div>`
   :at==='made'?`<p>This is everything: ${plural(players.length,'player')}, with stars, stickers, trains, gears and railways. It is ${code.length.toLocaleString()} letters long, so copy it into a message or an email to yourself. Nothing changes on this device.</p><textarea id="cout" readonly aria-label="The code"></textarea><div class="row"><button class="yes" data-c="copy">Copy the code</button><button data-c="stop">Done</button></div>`
   :at==='paste'?`<p>Paste the whole code here, or type the short word for a save that is waiting on the website. Nothing changes until you have seen what is in it.</p><textarea id="cin" aria-label="Paste the code, or type the short word" autocorrect="off" autocomplete="off" autocapitalize="off" spellcheck="false"></textarea><div class="row"><button class="yes" data-c="check">Look inside</button><button data-c="stop">Cancel</button></div>`
   :`<p><b>In this code</b></p><ul>${plan.d.players.map(about).join('')}</ul><p><b>On this device now</b></p><ul>${players.map(about).join('')}</ul><p><b>If you add it:</b> ${plan.room?esc(plan.notes.join(' ')):'there is no room, because a device can have six players. Remove a player first, or replace everything.'}</p><p><b>If you replace everything:</b> the players on this device now are swapped for the ones in the code.</p><p>Either way, you can put it back afterwards.</p><label for="csum">Grown-up check: what is ${sum2[0]} × ${sum2[1]}?</label><div class="row"><input id="csum" inputmode="numeric" maxlength="3" autocomplete="off"><button class="yes" data-c="add" ${plan.room?'':'disabled'}>Add to this device</button><button data-c="swap">Replace everything</button><button data-c="stop">Cancel</button></div>`}<p role="status"></p>`:'';
  const s=box2.querySelector('[role=status]');if(s)s.textContent=said;if($('cout'))$('cout').value=code;
 }
 const go=(to,tell='')=>{at=to;said=tell;show3()},tell=t=>{said=t;const s=box2.querySelector('[role=status]');if(s)s.textContent=t};
 // Put a list of players in place, but only once the old save is safely put by.
 function settle2(list,i,words){
  save();const old=localStorage.getItem('junction-save');
  try{localStorage.setItem(BEFORE,JSON.stringify({when:Date.now(),save:old}));if(before()?.save!==old)throw 0}catch{go('idle','There is not enough space in this browser to keep a copy of what is here, so nothing was changed.');return}
  players=list;who=Math.min(i,list.length-1);take(players[who]);spare=null;asking='';save();
  let ok=false;try{ok=JSON.parse(localStorage.getItem('junction-save')).players.length===list.length}catch{}
  if(!ok){back2(old);localStorage.removeItem(BEFORE);go('idle','That did not fit in this browser, so nothing was changed.');return}
  thumbs();roster();go('idle',words);box2.querySelector('[data-c=undo]')?.focus({preventScroll:true});
 }
 function back2(text){
  const s=JSON.parse(text);players=(s.players||[]).filter(Boolean);for(const p of players){p.name=typeof p.name==='string'?p.name.slice(0,12):'';p.pal=p.pal>=0&&p.pal<33?p.pal|0:1}
  if(!players.length)players=[{name:'Ray',pal:1}];who=s.who>=0&&s.who<players.length?s.who|0:0;take(players[who]);spare=null;asking='';save();
 }
 async function press2(c){
  if(c==='make'){try{code=await write();go('made')}catch(e){console.error(e);tell('The code could not be made in this browser.')}}
  else if(c==='use')go('paste'),$('cin').focus();
  else if(c==='stop'){plan=null;go('idle')}
  else if(c==='copy'){let ok=false;try{await navigator.clipboard.writeText(code);ok=true}catch{const t=$('cout');t.focus();t.select();try{ok=document.execCommand('copy')}catch{}}tell(ok?'Copied! Now paste it into a message to yourself.':'Press and hold the code, choose Select all, then Copy.')}
  else if(c==='check'){try{const t=$('cin').value,w=wordOf(t);if(w)tell('Looking…');const d=await read(w?await waiting(w):t);plan=think(d);sum2=[6+(Math.random()*4|0),4+(Math.random()*6|0)];go('look')}catch(e){tell(e instanceof SyntaxError||!/^[A-Z]/.test(e.message||'')||/^(TypeError|Failed)/.test(e.message)?'That code could not be read. Go back and copy all of it.':e.message)}}
  else if(c==='add'||c==='swap'){
   if(+$('csum').value!==sum2[0]*sum2[1]){tell('Not quite. Try the sum again.');$('csum').focus();return}
   // Things may have changed since the code was read.
   const p=think(plan.d);plan=null;
   if(c==='add'){if(!p.room)return go('idle');settle2(p.list,Math.max(0,p.list.findIndex(q=>same(q.name,players[who].name))),'Done! Everything from the code is here.')}
   else settle2(p.d.players,p.d.who,'Done! This device now has the players from the code.');
  }
  else if(c==='undo'){const k=before();if(!k)return go('idle');save();const now=localStorage.getItem('junction-save');try{localStorage.setItem(BEFORE,JSON.stringify({when:Date.now(),save:now}))}catch{return tell('There is not enough space in this browser to do that safely.')}back2(k.save);thumbs();roster();go('idle','It is back as it was. Press the button again to change your mind.')}
 }
 box2.addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(b&&!b.disabled)press2(b.dataset.c)});
 {const was=settings;settings=function(){at='idle';said='';plan=null;was();show3()}}
 plus.add({id:'carry',name:'Move to another device',about:'A code that carries everything to another tablet or phone',set:()=>{at='idle';said='';show3()}});
 plus.carry={write,read,think,together};
}
