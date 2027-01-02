/* Drive the train asks where: Explore the world (85-explorer.js), or Ray's big railway, the one on the start page, in 3D.
   The railway is a file of its own beside index.html, railway.js, opened by 84-opener.js. Each player's stars are kept with
   everything else in the save, as `railway`.
   Where 3D cannot be shown there is nothing to choose, and the old Drive the train opens at once.
   To remove for good: delete this file, railway.js, rules/railway.blood and rules/railway_tests.blood, then build. */
{
 const S6=plus.screens2,X6=plus.explorer,can3=plus.can3;
 plus.css(`#ndrive .nmenu{grid-template-rows:minmax(0,1fr)}#ndrive .nbig{grid-template-columns:1fr 1fr}#ndrive .nbig span{font-size:clamp(20px,min(5vmin,3.4vw),38px)}#ndrive .nbig button{min-height:0;grid-template-columns:minmax(0,1fr)}#ndrive .nbig img{min-height:0}#ndrive .full{display:block;height:100%;background:url(pics/start-L.webp) 54% 26%/auto 134%}
@media(max-aspect-ratio:1/1){#ndrive .nbig{grid-template-columns:1fr;grid-template-rows:1fr 1fr}#ndrive .nbig span{font-size:clamp(22px,5.6vw,38px)}#ndrive .full{background:url(pics/start-P.webp) 50% 47%/cover}}`);
 S6.add('ndrive','Drive the train',`<div class="nmenu"><div class="nbig"><button data-go="world" style="--c:#ffd23f;--s:1.12"><img src="pics/g-drive.webp" alt="" draggable="false"><span>Explore the world</span></button><button data-go="rail" style="--c:#26272f"><i class="full"></i><span>Ray\u2019s big railway</span></button></div></div>`);
 const big=plus.opener({id:'r',file:'railway.js',name:'RayRailway',words:'Getting the train ready',old:()=>X6.flat(),
  more:(end,over)=>({notes:plus.words?.notes,chuff,diesel,electric,horn:(k,c)=>hoot({...look[c]||look[mine],kind:k}),mine,looks:JSON.parse(JSON.stringify(look)),boosts:JSON.parse(JSON.stringify(boosts)),sidePic:v=>SIDE9[v]?.[1]||'',
   // Trains that were made in Build a track: color, cars, kind.
   built:[...(rugs.slots||[]),...(rugs.lev?.rugs||[])].flatMap(g=>g?.trains||[]).map(t=>[t[0],[...(t[4]||[])],t[5]??look[t[0]]?.kind??0]),
   load:()=>JSON.parse(JSON.stringify(bigr)),save:o=>{if(over())return;bigr=readRailway(o);save()}}),
  gone(){$('note').textContent='Ray\u2019s big railway is not here just now. Try again soon!';$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),4200)}}); $('ndrive').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;wake();plus.knock();if(b.dataset.go==='world'){X6.open();talk('Explore the world!')}else{big();talk("Ray's big railway!")}});
 ride=function(){can3()?S6.show('ndrive','Where shall we go?'):X6.flat()};
 // A test drive goes straight to where the workshop's upgrades count, and comes back to the workshop.
 $('trial').onclick=()=>{wake();thumbs();can3()?X6.open():X6.flat()};
 plus.add({id:'bigrail',name:"Ray's big railway"});
}
