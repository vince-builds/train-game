/* The Train workshop in 3D: turn your train round with a finger and dress it up, and a mechanic's garage with 24 jobs, from
   changing a wheel to building a whole engine. It is a file of its own beside index.html, garage.js, opened by 84-opener.js.
   Everything chosen, won and fitted is kept where it always was (look, gears, boosts); the mechanic's stars are in `bank.mech`.
   The flat workshop is still here, untouched, and opens where 3D cannot be shown.
   To go back to it for good: delete this file and garage.js, then build. */
{
 const flat9=workshop,can9=()=>plus.can3?.();let start9='dress',part10,off9,from9='home',lastSqueak=0;
 const snd=f=>(...a)=>{if(sound&&audio)f(...a)},wood=(f,v=.05,l=.35,w=0)=>plus.strike(f,v,l,w,'wood');
 // A picture is only drawn once for each train as it is now.
 const names9=(p,list)=>p==='load'&&SEATS(look[mine].kind)?['Seats',...list.slice(1)]:list;
 const lock9=(p,v)=>{const c=cost(p,v);if(!c)return{};const w=lockWords(p,v),n=c-earned();return{lock:w||`${c} ★`,say:w?w+'!':n>0?`Win ${n} more ${n===1?'star':'stars'} to get this!`:'Win more stars to get this!'}};
 const parts9=()=>PARTS.map(([id,name,list,pic])=>({id,name,opts:()=>names9(id,list).map((n,v)=>({n,pic:pic(v),...lock9(id,v)}))}));
 const leave9=()=>{thumbs();if(from9==='start'){menu();$('fix')?.focus?.({preventScroll:true})}else if(from9==='maps')home();else plus.screens2.menu()};
 const shut=plus.opener({id:'g',file:'garage.js',name:'RayGarage',words:'Opening the garage',old:()=>flat9(from9),gone:()=>flat9(from9),
  more:(end,over)=>({
   start:start9,part:part10,
   cols:COL.map(([l,c,k])=>[l,c,k]),star:`<path d="${starPath(11)}" fill="#ffd23f" stroke="${INK}" stroke-width="1.500" stroke-linejoin="round"/>`,starD:starPath(11),cog:COG,
   mine:()=>mine,pick:i=>{if(i>=0&&i<COL.length)mine=i},look:i=>look[i],parts:parts9,set:(p,v)=>{if(!cost(p,v)){if(p==='outfit')wearAll(look[mine],v,(q,w)=>!cost(q,w));else look[mine][p]=v;save()}},
   clear:()=>{off9=[look,mine,look[mine]];look[mine]={...PLAIN(mine),name:look[mine].name};save()},unclear:()=>{if(off9?.[0]===look){const n=look[off9[1]].name;look[off9[1]]={...off9[2],name:n};save()}off9=0},
   name:t=>{look[mine].name=String(t).trimStart().slice(0,12);save()},lucky:()=>{for(const p in MOST){const can=Array.from({length:MOST[p]},(_,v)=>v).filter(v=>!cost(p,v));look[mine][p]=can[Math.random()*can.length|0]}save()},
   sidePic:v=>SIDE9[v]?.[1]||'',puff:(v,i)=>PUFF(v,i),
   gears:()=>gears,stars:()=>earned(),ups:()=>UPS.map(([n,d,pic],i)=>({n,d,pic,v:boosts[mine][i],price:upPrice(boosts[mine][i])})),
   buy:i=>{const v=boosts[mine][i];if(v>2||gears<upPrice(v))return false;gears-=upPrice(v);boosts[mine][i]++;save();return true},
   prize:n=>{gears=Math.min(999,gears+n);save()},mech:()=>({...bank.mech}),win:(i,n)=>{bank.mech[i]=Math.max(bank.mech[i]||0,n);save()},
   done:()=>{end();leave9()},home:()=>{end();plus.screens2.menu()},
   // A drive goes out of the garage into the world, and comes back to the garage.
   drive:()=>{end();thumbs();plus.explorer.open();const t=setInterval(()=>{if(plus.explorer.now)return;clearInterval(t);if(!plus.part6()&&$('nmenu')?.hidden!==false)open9('dress')},300)},
   // Sounds: wood, iron and air, all soft. The whistle is the train's own.
   good:plus.good,good2:()=>{wood(659);wood(880,.05,.4,.09)},no:()=>{wood(196,.07,.25);wood(165,.06,.3,.11)},
   ratchet:snd(()=>{for(let i=0;i<4;i++)gust('bandpass',2600+i*120,5,.05,.001,.008,.02,i*.055);thud(500,.05,.06)}),
   scrub:snd(()=>gust('bandpass',1500+Math.random()*700,1.4,.05,.03,.07,.08)),
   drip:snd(()=>{gust('lowpass',900,3,.06,.004,.02,.06);wood(392,.03,.14,.05);wood(523,.025,.12,.11)}),
   hammer:snd(()=>{plus.strike(520,.06,.35);plus.strike(1310,.025,.22);thud(300,.12,.07)}),
   zap:snd(()=>{gust('highpass',4200,.8,.045,.002,.03,.05);gust('highpass',5200,.8,.03,.002,.02,.04,.07);plus.clunk()}),
   valve:snd(()=>{gust('bandpass',900,3,.05,.05,.12,.1);gust('highpass',3000,.6,.05,.1,.25,.3,.15)}),
   air:snd(()=>gust('highpass',2600,.6,.06,.03,.25,.35)),cogs:snd(()=>{for(let i=0;i<11;i++){thud(420+i%2*90,.05,.05,i*.13);gust('bandpass',1900,4,.022,.001,.008,.02,i*.13)}}),
   ding:()=>plus.strike(1047,.05,1.1),squeak:snd(()=>{for(let i=0;i<3;i++)gust('bandpass',2100+i*160,22,.09,.05,.07,.09,i*.27)}),
   roll:snd(()=>{for(let i=0;i<8;i++){thud(260,.09,.09,i*.27);thud(230,.07,.09,i*.27+.09)}}),
   stop:()=>lastSqueak=0})});
 function open9(start='dress',id,from){start9=start;part10=id;if(from)from9=from;shut()}
 workshop=function(from='home'){if(!can9()){flat9(from);return}const m=$('nmenu')&&!$('nmenu').hidden,onMaps=!$('home').hidden;from9=from==='start'?'start':onMaps&&!m?'maps':'menu';open9('dress',PARTS[part]?.[0]);talk('Train workshop!')};
 plus.css('#hostg{background:#d9b98f}#waitg{background:#a8713f}');
 plus.garage={open:(s,id)=>can9()?open9(s,id,'menu'):flat9(),flat:flat9};
 plus.add({id:'garage3',name:'3D workshop'});
}
