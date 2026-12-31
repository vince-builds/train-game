/* Narrator: plays a recording of the words when there is one, and otherwise reads with the device's voice as before.
   Recordings live in voice/michael (the computer voice) and voice/vince (used first), each named after its phrase.
   build.ps1 puts them at the end of the page. voice/PHRASES.md lists every phrase.
   To leave out Vince's recordings: move the files out of voice/vince, then build.
   To remove it all for good: delete this file and the voice folder, then build. */
{
 const device=talk,bad={},ready=new Map,KEEP=40;let clips=null,turn2=0,playing2=[];
 const id=t=>t.toLowerCase().replace(/['’]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
 // Where each recording is in the text at the end of the page. Nothing is decoded until it is wanted.
 function list2(){
  if(clips)return clips;if(document.readyState==='loading')return new Map;clips=new Map;add2($('voices')?.textContent||'');add2(window.VOICES2||'');
  return clips;
 }
 function add2(t){for(let i=t.indexOf('\n')+1;i>0&&i<t.length;){const s=t.indexOf(' ',i),e=t.indexOf('\n',s);if(s<0||e<0)break;const k=t.slice(i,s);if(!clips.has(k))clips.set(k,t.slice(s+1,e));i=e+1}}
 // The newer recordings are in a file beside the page, voices2.js, so that the page does not get too big. It is fetched once the page is up.
 const more2=(n=0)=>{const s=document.createElement('script');s.src='voices2.js';s.async=true;s.onload=()=>{if(clips)add2(window.VOICES2||'')};s.onerror=()=>{s.remove();if(n<3)setTimeout(more2,4000*(n+1),n+1)};document.head.append(s)};
 document.readyState==='complete'?more2():addEventListener('load',()=>more2());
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
  p=(async()=>{const b=await audio.decodeAudioData(Uint8Array.from(atob(clips.get(k)),c=>c.charCodeAt(0)).buffer),d=b.getChannelData(0),n=b.sampleRate/200|0;
   const loud=i=>{let m=0;for(let q=i;q<Math.min(d.length,i+n);q++)m=Math.max(m,Math.abs(d[q]));return m>.008};let a=0,z=d.length;while(a<z&&!loud(a))a+=n;while(z>a&&!loud(z-n<0?0:z-n))z-=n;
   if(z<=a){a=0;z=d.length}return{b,from:a/b.sampleRate,to:z/b.sampleRate}})().catch(e=>{bad[k]=1;ready.delete(k);throw e});
  ready.set(k,p);if(ready.size>KEEP)ready.delete(ready.keys().next().value);return p;
 }
 talk=function(t){
  quiet2();const l=plus.on('narrator')&&pieces(t);if(!l){device(t);return}
  tell2(l,()=>talk(t));
 };
 // Play some recordings in a row, or do something else if one of them cannot be read.
 function tell2(l,or){
  if(!voice||!sound||!sfx||!audio)return;try{speechSynthesis.cancel()}catch{}
  const me2=turn2;Promise.all(l.map(([k])=>unpack(k))).then(bufs=>{
   if(me2!==turn2||!voice||!sound||!sfx)return;const g=audio.createGain();g.gain.value=Math.min(1,sfx/80);g.connect(audio.destination);let at=audio.currentTime+.02;const began=at;
   const join=i=>l[i]?.[1]===.03;bufs.forEach(({b,from,to},i)=>{const a=Math.max(0,from-(join(i)?.02:.05)),z=Math.min(b.duration,to+(join(i+1)?.04:.1));if(i)at+=l[i][1];const s=audio.createBufferSource();s.buffer=b;s.connect(g);s.start(at,a,z-a);playing2.push(s);at+=z-a});
   const last=playing2.at(-1);last.onended=()=>{g.disconnect();if(me2===turn2)playing2=[]};hush(at-began);
  }).catch(()=>{if(me2===turn2)or()});
 };
 // Stop in the same places as the device's voice does.
 {const was=only;only=function(i){was(i);if(i)quiet2()}}
 {const was=speaker;speaker=function(){was();if(!sound||!sfx||!voice)quiet2()}}
 const count=w=>[...list2().keys()].filter(k=>k.startsWith(w)).length;
 plus.add({id:'narrator',name:'Recorded narrator',get about(){return list2().size?'Plays the recorded voices. Off: the device’s own voice reads':'No recordings yet, so the device’s own voice reads'},set:quiet2});
 plus.add({id:'family',name:'Family voice',get about(){const n=count('vince/');return n?`Your own recordings for ${n} lines. Off: the narrator says them`:'No family recordings yet'},set:quiet2});
 {const was=roster;roster=function(){was();if(count('michael/')&&!$('kokoro'))$('thanks').insertAdjacentHTML('beforeend','<span id="kokoro"> Narrator voice: Kokoro.</span>')}}
 plus.narrator={say:k=>{quiet2();if(plus.on('narrator')&&list2().has(k))tell2([[k,0]],()=>{})},pieces,id,list:list2,unpack,get playing(){return playing2.length}};
}
