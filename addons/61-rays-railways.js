/* Ray's railways: four ready-made railways for Build a track, laid out like the ones Ray made at home.
   They go after the others in the list, so the others stay exactly as they were. turn says which way some arrows
   point at first, so that the trains start on lines of their own. The toys come from 60-rays-toys.js; without it they are left out.
   Which ones have been opened before is kept in the browser as junction-rays.
   To remove for good: delete this file, then build. Railways already opened are ordinary saved ones, and stay. */
{
 const floor=[[[8,3],[18,3],[18,5],[23,5],[23,8]],[[10,3],[10,6],[12,6],[12,8],[23,8]],[[15,8],[15,11],[20,11],[20,13],[26,13],[26,8],[23,8]],[[8,3],[8,8],[10,8],[10,10],[8,10],[8,12],[6,12],[6,14],[2,14],[2,11],[4,11],[4,2],[2,2],[2,6],[6,6]],[[2,14],[1,14]]];
 const RAYS=[
  {n:"Ray's big railway",map:0,walks:[[[2,13],[2,2],[4,2],[4,7],[6,7]],[[6,7],[6,11],[8,11]],[[2,13],[18,13],[18,7]],[[8,13],[8,8],[12,8],[12,10],[10,10],[10,5],[15,5],[15,9],[18,9]],[[18,7],[23,7]],
    [[6,7],[6,3],[10,3],[10,2],[12,2],[12,3],[14,3],[14,2],[18,2],[18,7]],[[23,6],[23,8]],[[20,8],[26,8],[26,12],[20,12],[20,8]],[[21,6],[25,6],[25,2],[21,2],[21,6]]],over:{'10,8':1},tun:['13,5'],
   things:{'8,14':['turntable'],'7,14':['roundhouse'],'11,14':['blackbridge'],'1,6':['blackbridge'],'11,9':['peak'],'8,2':['crane'],'5,5':['rainbow'],'3,3':['helipad'],'3,5':['chopper'],'20,5':['logs'],'23,10':['dumper'],'4,14':['stop'],'16,1':['stop'],'22,11':['stop'],'23,4':['critter',2],'13,7':['critter',0],'0,14':['rug']},
   trains:[[0,'6,13',[1,2]],[1,'23,12',[0]],[4,'16,2',[6]]],mix:['tree','pine'],k:12,turn:{'6,7':0,'8,11':0,'8,13':1,'18,9':2,'18,7':1,'23,7':3,'23,6':2,'23,8':1}},
  {n:"Ray's floor railway",map:2,walks:floor,over:{'4,6':2},
   things:{'7,3':['turntable'],'7,2':['roundhouse'],'13,2':['blackbridge'],'17,7':['blackbridge'],'3,4':['peak'],'20,3':['dumper'],'22,11':['crane'],'24,10':['logs'],'16,4':['stop'],'5,13':['stop'],'23,14':['stop'],'13,10':['critter',1],'6,9':['critter',2]},
   trains:[[1,'12,3',[5,5]],[6,'22,13',[4,1]]],mix:['tree','flower','auto'],k:14,turn:{'10,3':3,'23,8':1,'15,8':1,'2,14':0}},
  {n:"Ray's train table",map:0,walks:[[[3,2],[24,2],[24,12],[3,12],[3,2]],[[3,9],[10,9],[10,5],[17,5],[17,9],[24,9]],[[14,2],[14,12]],[[10,9],[10,12]]],over:{'14,5':2},wet:[[[6,5],[8,5]],[[6,6],[8,6]]],
   things:{'8,10':['roundhouse'],'9,10':['turntable'],'20,4':['peak'],'6,3':['blackbridge'],'21,8':['helipad'],'19,8':['chopper'],'12,11':['stop'],'19,1':['stop'],'18,10':['stop'],'12,7':['rainbow'],'16,7':['logs'],'21,10':['dumper'],'5,7':['critter',0],'16,3':['critter',1]},
   trains:[[5,'7,12',[5,5]],[3,'19,2',[2,7]]],mix:['tree','pine','lamp','flower'],k:22,turn:{'14,2':2,'24,9':3,'14,12':0,'10,12':3,'3,9':2,'10,9':2}},
  {n:"Ray's black oval",map:0,walks:[[[4,3],[23,3],[23,12],[4,12],[4,3]]],
   things:{'13,2':['stop'],'13,13':['stop'],'9,7':['peak'],'13,8':['helipad'],'17,7':['castle'],'7,10':['critter',1],'20,5':['critter',2],'20,10':['logs'],'3,13':['rug'],'24,2':['blackrail']},
   trains:[[6,'18,3',[4,5,5]]],mix:['tree','pine'],k:8}];
 {const was=readyLand;readyLand=function(i){const b=was(i);for(const[k,s]of Object.entries(READY[i].turn||{}))if(b.cells[k]?.[0]>>s&1)b.cells[k][1]=s;return b}}
 let seen2=[];try{const k=JSON.parse(localStorage.getItem('junction-rays'));if(Array.isArray(k))seen2=k}catch{}
 {const was=openReady;openReady=function(i){
  const q=READY[i];was(i);if(!RAYS.includes(q))return;const first=!seen2.includes(q.n);
  if(first){seen2.push(q.n);try{localStorage.setItem('junction-rays',JSON.stringify(seen2))}catch{}}
  say(`This is ${q.n}!${first?' You built this one for real!':''}${visitor?' Just for playing, because all six of your places are full.':''}`)}}
 plus.add({id:'rays',name:"Ray's railways",about:'Four ready-made railways, like the ones Ray built at home',set:v=>{
  for(const q of RAYS){const i=READY.indexOf(q);if(v&&i<0)READY.push(q);if(!v&&i>=0)READY.splice(i,1)}}});
}
