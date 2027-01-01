/* Build a track is now the new editor: draw curved wooden track with a finger, put toys down, and drive it.
   It is a file of its own beside index.html, builder.js, opened by 84-opener.js. Each player has twelve railways, kept in the
   save as `rugs`. The railways from the old builder stay where they were, as `lands`: the editor
   moves a copy of each into an empty place, once (`moved` remembers which). The old builder only opens where the new one cannot, and says why.
   To remove for good: delete this file and builder.js, then build. */
{
 const old7=build,copy7=b=>JSON.parse(JSON.stringify(b));
 plus.css('#note.why7{white-space:normal;width:max-content;max-width:calc(100% - 24px);box-sizing:border-box;text-align:center;line-height:1.25}');
 const WHY7={no3d:'3D is off in this browser, so this is the old builder.',lost:'3D stopped, so this is the old builder. Go back to try again.',gone:'The new builder did not load, so this is the old one. Go back to try again.'};
 const old87=why=>{old7();const n=$('note');n.textContent=WHY7[why];n.classList.add('on','why7');clearTimeout(noteT);noteT=setTimeout(()=>n.classList.remove('on','why7'),9000)};
 const edit=plus.opener({id:'b',file:'builder.js',name:'RayBuilder',words:'Getting the rug ready',again:true,old:old87,gone:()=>old87('gone'),
  more:(end,over)=>({
   chuff,diesel,electric,horn:(k,c)=>hoot({...look[c]||look[mine],kind:k}),cry:i=>ZOO[i]&&cry(ZOO[i][0]),meet,prize:plus.prize,air:plus.air,load:()=>copy7(rugs),save:o=>{if(over())return;rugs=readRugs(o);save()},
   old:lands.map((b,i)=>{const k=keepLand(b);return bare(k)?null:{...copy7(k),name:`Railway ${i+1}`}}).filter(Boolean),
   // Ray's own first.
   ready:READY.map((q,i)=>({...copy7(readyLand(i)),name:q.n})).sort((a,b)=>/^Ray/.test(b.name)-/^Ray/.test(a.name))})});
 build=function(){plus.can3()?edit():old87('no3d')};
 plus.add({id:'editor',name:'New track editor'});
}
