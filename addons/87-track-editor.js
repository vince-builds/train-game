/* Build a track is now the new editor: draw curved wooden track with a finger, put toys down, and drive it.
   It is a file of its own beside index.html, builder.js, opened by 84-opener.js. Each player has twelve railways, kept in the
   save as `rugs`. The railways from the old builder stay where they were, as `lands`: the editor
   moves a copy of each into an empty place, once (`moved` remembers which). The old builder only opens where 3D cannot be shown.
   To remove for good: delete this file and builder.js, then build. */
{
 const old7=build,copy7=b=>JSON.parse(JSON.stringify(b));
 const edit=plus.opener({id:'b',file:'builder.js',name:'RayBuilder',words:'Getting the rug ready',old:()=>old7(),gone:()=>old7(),
  more:(end,over)=>({
   chuff,diesel,electric,horn:(k,c)=>hoot({...look[c]||look[mine],kind:k}),cry:i=>ZOO[i]&&cry(ZOO[i][0]),meet,prize:plus.prize,air:plus.air,load:()=>copy7(rugs),save:o=>{if(over())return;rugs=readRugs(o);save()},
   old:lands.map((b,i)=>{const k=keepLand(b);return bare(k)?null:{...copy7(k),name:`Railway ${i+1}`}}).filter(Boolean),
   // Ray's own first.
   ready:READY.map((q,i)=>({...copy7(readyLand(i)),name:q.n})).sort((a,b)=>/^Ray/.test(b.name)-/^Ray/.test(a.name))})});
 build=function(){plus.can3()?edit():old7()};
 plus.add({id:'editor',name:'New track editor'});
}
