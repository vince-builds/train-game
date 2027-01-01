/* The guitar tunes are worked out note by note when they are first wanted: the menu song as the game opens, and a map's own song when
   that map opens. That froze a slow tablet for a few seconds. Here a helper thread does the sums, so the screen and the taps never
   wait for it. It runs the very same code, taken from this page, so the tunes are the same to the last sample. Where helpers are not
   allowed, or one fails, the tune is written the old way.
   To remove for good: delete this file, then build. */
{
 const plain=compose;let code7='';
 const text7=()=>{if(code7)return code7;const s=[...document.scripts].map(e=>e.textContent).find(t=>t.includes('async function compose(rate'))||'',a=s.indexOf('/* The tune: an original'),z=s.indexOf('// How present the music is',a);if(a<0||z<0)throw Error('no tunes');
  return code7=`"use strict";const TAPE=${JSON.stringify(TAPE)},dice=${dice};let calls=[];\n${s.slice(a,z)}\nonmessage=async({data:{rate,k,tape}})=>{try{calls=tape.map(c=>c&&{...c,getChannelData:()=>c.d});const s=await compose(rate,null,k<0?null:TUNES[k]);postMessage({l:s[0],r:s[1],from:s.from},[s[0].buffer,s[1].buffer])}catch(e){postMessage({bad:String(e)})}}`};
 const away=(rate,k)=>new Promise((yes,no)=>{
  const url=URL.createObjectURL(new Blob([text7()],{type:'text/javascript'})),w=new Worker(url),end=f=>x=>{clearTimeout(late);w.terminate();URL.revokeObjectURL(url);f(x)},late=setTimeout(end(no),120000,Error('slow'));
  w.onerror=e=>{e.preventDefault?.();end(no)(Error(e.message||'no helper'))};
  w.onmessage=({data:m})=>m.bad?end(no)(Error(m.bad)):end(yes)(Object.assign([m.l,m.r],{from:m.from}));
  w.postMessage({rate,k,tape:k<0?calls.map(c=>c&&{d:c.getChannelData(0),sampleRate:c.sampleRate,duration:c.duration}):[]})});
 let off7=false;
 compose=async function(rate,levels,piece){
  const k=piece?TUNES.indexOf(piece):-1;
  if(!off7&&!levels&&typeof Worker==='function'&&!(piece&&k<0))try{const s=await away(rate,k);plus.tunes.away++;return s}catch(e){off7=true;plus.tunes.why=String(e)}
  plus.tunes.here++;return plain(rate,levels,piece);
 };
 plus.tunes={away:0,here:0,plain,get n(){return TUNES.length}};
}