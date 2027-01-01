/* Build a track is now the new editor: draw curved wooden track with a finger, put toys down, and drive it.
   It is a file of its own beside index.html, builder.js, opened by 84-opener.js. Each player has twelve railways, kept in the
   save as `rugs`. The railways from the old builder stay where they were, as `lands`: the editor
   moves a copy of each into an empty place, once (`moved` remembers which). The old builder is gone.
   If the editor cannot open, a page says why, with a button to try again.
   To remove for good: delete this file and builder.js, then build. */
{
 const copy7=b=>JSON.parse(JSON.stringify(b));
 plus.css('#why7 p{margin:0;font-size:clamp(18px,3.4vmin,24px);font-weight:600;max-width:30em}#why7 small{font-size:15px;font-weight:600;max-width:40em;overflow-wrap:anywhere}#why7 div{display:flex;flex-wrap:wrap;gap:14px;justify-content:center}');
 // What the browser itself says about 3D, for a grown-up to read.
 const ask3=()=>{let said='';try{const c=document.createElement('canvas');c.addEventListener('webglcontextcreationerror',e=>said=e.statusMessage);const g=c.getContext('webgl2');if(g){g.getExtension('WEBGL_lose_context')?.loseContext();return'3D works here, but the builder could not use it'}
   return`No WebGL 2${document.createElement('canvas').getContext('webgl')?', only WebGL 1':''}. ${said}`}catch(e){return String(e)}};
 const WHY7={no3d:['3D is not working in this browser','Grown-ups: close the browser fully and open it again, or try another browser.'],lost:['The 3D stopped','Try again in a moment.'],gone:['The builder did not load','The internet may be slow. Try again in a moment.']};
 const sorry=(why,e)=>{
  $('why7')?.remove();const w=document.createElement('div'),from=document.activeElement,shut=()=>{w.remove();from?.focus?.({preventScroll:true})};w.id='why7';w.className='wait6';w.setAttribute('role','alertdialog');w.setAttribute('aria-label',WHY7[why][0]);
  w.innerHTML=`<svg viewBox="-33 -20 78 40" aria-hidden="true">${engine(COL[mine])}</svg><span>${WHY7[why][0]}</span><p>${WHY7[why][1]}</p><div><button>Try again</button><button>Back</button></div><small></small>`;
  w.querySelector('small').textContent=why==='gone'?String(e?.message||e||''):ask3();
  const[again,back]=w.querySelectorAll('button');again.onclick=()=>{plus.knock();shut();edit()};back.onclick=()=>{plus.knock();shut()};w.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape')shut()};
  document.body.append(w);again.focus({preventScroll:true})};
 const edit=plus.opener({id:'b',file:'builder.js',name:'RayBuilder',words:'Getting the rug ready',again:true,old:sorry,gone:e=>sorry('gone',e),
  more:(end,over)=>({
   chuff,diesel,electric,horn:(k,c)=>hoot({...look[c]||look[mine],kind:k}),cry:i=>ZOO[i]&&cry(ZOO[i][0]),meet,prize:plus.prize,air:plus.air,load:()=>copy7(rugs),save:o=>{if(over())return;rugs=readRugs(o);save()},
   old:lands.map((b,i)=>{const k=keepLand(b);return bare(k)?null:{...copy7(k),name:`Railway ${i+1}`}}).filter(Boolean),
   // Ray's own first.
   ready:READY.map((q,i)=>({...copy7(readyLand(i)),name:q.n})).sort((a,b)=>/^Ray/.test(b.name)-/^Ray/.test(a.name))})});
 build=function(){edit()};
 plus.add({id:'editor',name:'New track editor'});
}
