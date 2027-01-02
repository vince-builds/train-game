/* The last surprise, for somebody who has won everything. The picture part is in night.js, a file of its own beside index.html,
   fetched the first time it is wanted. This opens it and keeps its prize in the save, in `bank.prize`, as t14.
   It is reached from the 3D games. Afterwards it can be seen again from the last trophy on the rewards page.
   To remove for good: delete this file and night.js, then build. */
{
 const INK4=INK;let fresh4=false,ride4=0;
 const left=()=>{const T=plus.special.TRO;let n=0;for(let i=0;i<13;i++)if(i!==11&&!bank.prize['t'+(i+1)]&&T[i].f()<T[i].at)n++;return n};
 const T4={n:'Moon trophy',secret:1,w:'',f:()=>0,at:1,go:()=>go(),hint:()=>left()?'':'Keep going up!',a:`<circle r="9.500" fill="#dfe2ec" stroke="${INK4}" stroke-width="1.300"/><g fill="#b3b7c6"><circle cx="-3.500" cy="-3" r="2.600"/><circle cx="4" cy="2.500" r="3"/><circle cx="-3" cy="5" r="1.500"/><circle cx="3.500" cy="-5.500" r="1.400"/></g>`};
 plus.special.TRO.push(T4);
 // The train that flew there is the one in the story.
 const go=i=>{ride4=look[i]?i:mine;open4()},open4=plus.opener({id:'n',file:'night.js',name:'RayNight',words:'Getting the stars ready',old:()=>plus.special.show('all'),gone:()=>plus.special.show('all'),
  more:(end,over)=>({look:JSON.parse(JSON.stringify(look[ride4])),mine:ride4,toot:()=>hoot(look[ride4]),words:plus.words?.all()||[],
   say:(b,t)=>{if(!over())plus.narrator?.bytes(b,t)},
   arrived:()=>{if(over()||bank.prize.t14)return;bank.prize.t14=1;fresh4=true;plus.prize(10);plus.rewards.chip()},
   won:()=>{if(!fresh4)return'';fresh4=false;return plus.special.cup(T4,1)}})});
 plus.moon={left,go,warm:()=>open4.warm()};
 plus.add({id:'night',name:'The last surprise'});
}
