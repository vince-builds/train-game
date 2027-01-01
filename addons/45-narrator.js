/* Narrator: plays a recording of the words when there is one, and otherwise reads with the device's voice as before.
   Recordings live in voice/michael (the computer voice) and voice/vince (used first), each named after its phrase.
   voices.ps1 (run by build.ps1) joins them into a few files in voices/, beside the page, and lists them at the end of the page.
   The page opens without waiting for them: the first file comes at once, the others one by one after that, and one that is
   wanted sooner is fetched then. voice/PHRASES.md lists every phrase.
   To leave out Vince's recordings: move the files out of voice/vince, then build.
   To remove it all for good: delete this file and the voice folder, then build. */
{
 const device=talk,bad={},ready=new Map,given=new Map,KEEP=40;let clips=null,turn2=0,playing2=[];
 const id=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 // Which file each recording is in, and where. The list is at the end of the page: a line for each file, then its recordings in order.
 const parts2=[];
 function list2(){
  if(clips)return clips;if(document.readyState==='loading')return new Map;clips=new Map;let p=null,at=0;
  for(const l of($('voices')?.textContent||'').split('\n')){const i=l.lastIndexOf(' '),n=+l.slice(i+1);if(i<1||!n)continue;const k=l.slice(0,i);if(k[0]==='>'){parts2.push(p={f:k.slice(1),n,blob:null,busy:null});at=0}else if(p){clips.set(k,[p,at,at+n]);at+=n}}
  return clips;
 }
 // One of the files. The browser keeps it outside the game's own memory, and nothing is decoded until it is wanted.
 const part2=(p,soon)=>p.blob?Promise.resolve(p.blob):p.busy||=(async()=>{try{
  let b;if(typeof FILE==='function')b=await FILE.blob(p.f);else{const r=await fetch(p.f,{cache:'no-cache',priority:soon?'high':'low'});if(!r.ok)throw Error(p.f);b=await r.blob()}
  if(b.size!==p.n)throw Error(p.f+' is not whole');return p.blob=b}finally{p.busy=null}})();
 // All of them in turn, so that they are there when wanted, also if the internet goes away later.
 // (In the one-file version they are there already.)
 let coming=false;
 async function fill2(){if(coming||typeof FILE==='function')return;coming=true;list2();for(const p of parts2)for(let n=0;!p.blob&&n<4;n++){if(n)await new Promise(r=>setTimeout(r,4000*n));try{await part2(p,p===parts2[0])}catch{}}coming=false}
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',fill2):fill2();addEventListener('online',fill2);
 const raw2=async k=>{const[p,a,z]=clips.get(k);let b;try{b=await part2(p,true)}catch(e){e.net=true;throw e}return b.slice(a,z).arrayBuffer()};
 // The recording for some words: Vince's first, then the computer voice.
 function find(t){
  const k=id(t),l=list2();
  // A typed name can look like this one. It is only for a player called exactly Ray, when he is chosen.
  if(k==='hello-ray'&&(t!=='Hello, Ray!'||players[who].name!=='Ray'||$('settings').hidden))return null;
  for(const w of plus.on('family')?['vince/','michael/']:['michael/'])if(l.has(w+k)&&!bad[w+k])return w+k;return null;
 }
 // Some sentences are made of two parts, so that every animal need not be recorded with every place.
 const HALVES=[/^(Take the .+) (to the .+!)$/,/^(.+ is waiting) (at the .+!)$/,/^(The .+ has its) (.+!)$/,/^(Paused) (.+)$/];
 // The recordings that make up some words, each with the pause before it, or null if any part is missing.
 function pieces(t){
  const one=find(t);if(one)return[[one,0]];const l=[];
  for(const s of t.trim().split(/(?<=[.!?])(?<!\bT\.)\s+/)){const a=find(s);if(a){l.push([a,.16]);continue}
   const h=HALVES.map(r=>r.exec(s)).find(Boolean),b=h&&find(h[1]),c=h&&find(h[2]);if(!b||!c)return null;l.push([b,.16],[c,h[1]==='Paused'?.16:.03])}
  return l.length?l:null;
 }
 function quiet2(){turn2++;for(const s of playing2)try{s.stop()}catch{}playing2=[]}
 // Unpack one recording, and find where the voice starts and ends, so that two parts join without a gap.
 function unpack(k){
  let p=ready.get(k);if(p){ready.delete(k);ready.set(k,p);return p}
  p=(async()=>{const b=await audio.decodeAudioData(given.has(k)?given.get(k).slice().buffer:await raw2(k)),d=b.getChannelData(0),n=b.sampleRate/200|0;
   const loud=i=>{let m=0;for(let q=i;q<Math.min(d.length,i+n);q++)m=Math.max(m,Math.abs(d[q]));return m>.008};let a=0,z=d.length;while(a<z&&!loud(a))a+=n;while(z>a&&!loud(z-n<0?0:z-n))z-=n;
   if(z<=a){a=0;z=d.length}return{b,from:a/b.sampleRate,to:z/b.sampleRate}})().catch(e=>{if(!e?.net)bad[k]=1;ready.delete(k);throw e});
  ready.set(k,p);if(ready.size>KEEP)ready.delete(ready.keys().next().value);return p;
 }
 talk=function(t){
  quiet2();const l=plus.on('narrator')&&pieces(t);if(!l){device(t);return}
  // A recording that does not come in time is read by the device's voice, this once. Its own extra lines are only for the recordings.
  tell2(l,e=>{if(!e?.net)return talk(t);const s=t.replace(/\bOwn (opens|hard|wrong|bedtime|birthday)\.\s*/g,'').trim();if(s)device(s)});
 };
 // Play some recordings in a row, or do something else if one of them cannot be read.
 function tell2(l,or){
  if(!voice||!sound||!sfx||!audio)return;try{speechSynthesis.cancel()}catch{}
  const me2=turn2;let late;Promise.race([Promise.all(l.map(([k])=>unpack(k))),new Promise((_,no)=>{late=setTimeout(()=>no(Object.assign(Error('late'),{net:true})),6000)})]).finally(()=>clearTimeout(late)).then(bufs=>{
   if(me2!==turn2||!voice||!sound||!sfx)return;const g=audio.createGain();g.gain.value=Math.min(1,sfx/80);g.connect(audio.destination);let at=audio.currentTime+.02;const began=at;
   const join=i=>l[i]?.[1]===.03;bufs.forEach(({b,from,to},i)=>{const a=Math.max(0,from-(join(i)?.02:.05)),z=Math.min(b.duration,to+(join(i+1)?.04:.1));if(i)at+=l[i][1];const s=audio.createBufferSource();s.buffer=b;s.connect(g);s.start(at,a,z-a);playing2.push(s);at+=z-a});
   const last=playing2.at(-1);last.onended=()=>{g.disconnect();if(me2===turn2)playing2=[]};hush(at-began);
  }).catch(e=>{if(me2===turn2)or(e)});
 };
 // Stop in the same places as the device's voice does.
 {const was=only;only=function(i){was(i);if(i)quiet2()}}
 {const was=speaker;speaker=function(){was();if(!sound||!sfx||!voice)quiet2()}}
 const count=w=>[...list2().keys()].filter(k=>k.startsWith(w)).length;
 plus.add({id:'narrator',name:'Recorded narrator',get about(){return list2().size?'Plays the recorded voices. Off: the device’s own voice reads':'No recordings yet, so the device’s own voice reads'},set:quiet2});
 plus.add({id:'family',name:'Family voice',get about(){const n=count('vince/');return n?`Your own recordings for ${n} lines. Off: the narrator says them`:'No family recordings yet'},set:quiet2});
 {const was=roster;roster=function(){was();if(count('michael/')&&!$('kokoro'))$('thanks').insertAdjacentHTML('beforeend','<span id="kokoro"> Narrator voice: Kokoro.</span>')}}
 // Some lines come with the part that says them, as bytes, instead of from voices/.
 const bytes=(u,t)=>{quiet2();const k='+'+t;if(!plus.on('narrator')||!audio)return device(t);if(!ready.has(k)||bad[k])given.set(k,u);tell2([[k,0]],()=>device(t))};
 plus.narrator={bytes,say:k=>{quiet2();if(plus.on('narrator')&&list2().has(k))tell2([[k,0]],()=>{})},pieces,id,list:list2,unpack,parts:parts2,get playing(){return playing2.length}};
}
