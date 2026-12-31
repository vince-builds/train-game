/* Wooden track in Build a track: solid beech pieces with two grooves for the wheels, joined by a peg in a keyhole.
   Only the drawing is different. The squares, the way trains go and what is saved are the same as before.
   To see the old rails again: turn off "Wooden track" in Settings. To remove for good: delete this file, then build. */
{
 const on=()=>plus.on('wood'),
  BEECH={side:'#8f6636',edge:'#b98a50',lit:'#f3dcb0',top:'#e8c48e',shine:'#f7e4bf',groove:'#b5824a',grain:'#cf9f64',dark:'#6b4522',hole:'#7d5228',peg:'#f0d09c'},
  BLACK={side:'#9aa2aa',edge:'#23272c',lit:'#5c646c',top:'#40464d',shine:'#646c75',groove:'#1b1e22',grain:'#4c535b',dark:'#aab2ba',hole:'#121417',peg:'#5a626b'},
  line=(d,c,w,o='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="butt" ${o}/>`,n1=v=>+v.toFixed(1);
 // A plank along a path. The wheels run at 5 and a bit either side of the middle.
 const plank=(d,w=BEECH)=>line(d,w.side,28)+line(d,w.edge,26.500)+line(d,w.lit,24.500)+line(d,w.top,22.500)
  +line(d,w.grain,18.500,'opacity=".55"')+line(d,w.top,17.300)+line(d,w.shine,15.400)+line(d,w.groove,13.800)+line(d,w.top,7.400)
  +line(d,w.grain,1.100,'opacity=".7" stroke-dasharray="17 6 9 11 26 11"');
 const under=d=>`<g transform="translate(3 5)" opacity=".28">${line(d,S,27)}</g>`;
 // The peg: a neck and a knob, pointing along (u,v) from the end of a piece. The keyhole is the same shape, cut into the other piece.
 const knob=(x,y,u,v,big=0)=>{const a=2.3+big,r=4.4+big,p=(l,q)=>`${n1(x+u*l-v*q)} ${n1(y+v*l+u*q)}`;return`M${p(0,-a)}L${p(4.5,-a)}A${r} ${r} 0 1 1 ${p(4.5,a)}L${p(0,a)}Z`};
 const seam=(x,y,u,v)=>`M${n1(x-v*13)} ${n1(y+u*13)}L${n1(x+v*13)} ${n1(y-u*13)}`;
 const joints=(list,w)=>list.length?line(list.map(q=>seam(...q)).join(''),w.dark,1.500)+`<path d="${list.map(q=>knob(...q)).join('')}" fill="${w.peg}" stroke="${w.dark}" stroke-width="1.500" stroke-linejoin="round"/>`:'';
 const pegs=(list,w)=>list.length?`<path d="${list.map(q=>knob(...q)).join('')}" fill="${w.top}" stroke="${w.side}" stroke-width="1.800" stroke-linejoin="round"/>`:'';
 const holes=(list,w)=>list.length?`<path d="${list.map(q=>knob(...q)).join('')}" fill="${w.hole}" stroke="${w.dark}" stroke-width="1.200" stroke-linejoin="round"/>`:'';
 // Every end in a railway. A peg always points right or down, so a joint has just one.
 function ends(b){
  const join2=[],high=[],peg=[],hole=[];
  for(const[k,e]of Object.entries(b.cells)){const[c,r]=un(k),s4=sidesOf(e[0]);
   for(const s of s4){const[i,j]=SIDE[s],o=b.cells[key(c+i,r+j)],[x,y]=flat(...mid(c,r,s)),[u,v]=flat(i,j),out=s===1||s===2;
    if(o&&o[0]>>(s+2&3)&1){if(out){const q=[x,y,u,v];join2.push(q);const up=z=>isBridge(z)&&(z[2]===1?s===1:s===2);if(up(e)||up(o))high.push(q)}}
    else(out?peg:hole).push(out?[x,y,u,v]:[x,y,-u,-v])}
   // A line that stops has its open end in the middle of the square.
   if(s4.length===1){const s=s4[0]+2&3,[x,y]=flat(...mid(c,r,null)),[u,v]=flat(...SIDE[s]);(s===1||s===2?peg:hole).push(s===1||s===2?[x,y,u,v]:[x,y,-u,-v])}}
  return{join2,high,peg,hole};
 }
 // The top of a bridge: the same stone and railings as before, with a wooden piece across it.
 function deck2(c,r,e,w=BEECH){
  const across=e[2]===1,[x,y]=mid(c,r,null),p=(u,v)=>flat(...(across?[x+u,y+v]:[x+v,y+u])).join(' '),D=`M${p(-40,0)}L${p(40,0)}`;
  return`<g transform="translate(5 8)">${line(`M${p(-32,0)}L${p(32,0)}`,S,40,'opacity=".3"')}</g>${line(D,'#8f969e',40)}${plank(D,w)}${both(s=>line(`M${p(-40,s*18)}L${p(40,s*18)}`,INK,7.500)+line(`M${p(-40,s*18)}L${p(40,s*18)}`,'#e8433c',4)+[-34,0,34].map(u=>{const[a,b]=p(u,s*18).split(' ');return`<circle cx="${a}" cy="${b}" r="4.500" fill="#fff" stroke="${INK}" stroke-width="1.500"/>`}).join(''))}`;
 }
 {const was=layers;layers=function(b){
  const l=was(b);if(!on())return l;const all=Object.entries(b.cells);if(!all.length)return l;
  const w=Object.values(b.things).some(e=>e[0]==='blackrail')?BLACK:BEECH,at=q=>q.map(([k,e])=>lines(...un(k),e)).join(''),d=at(all),wet=at(all.filter(([k])=>b.water[k])),{join2,high,peg,hole}=ends(b),t=MAPS[b.map];
  l.track=(wet?line(wet,'#5d3a26',42)+line(wet,'#a8703f',37):'')+under(d)+pegs(peg,w)+plank(d,w)+holes(hole,w)+joints(join2,w);
  const up=all.filter(([,e])=>isBridge(e));
  l.deck=all.filter(([,e])=>e[2]===3).map(([k,e])=>burrow(...un(k),e,t)).join('')+up.map(([k,e])=>deck2(...un(k),e,w)).join('')+joints(high,w);
  return l}}
 // The buttons show the same pieces.
 {const was=tools;tools=function(){
  was();if(!on()||shelfAt)return;const put2=(t,v,s)=>{const e=$('tools').querySelector(`[data-t="${t}"] svg`);if(e){e.setAttribute('viewBox',v);e.innerHTML=s}},
   way=(d,h,p)=>under(d)+pegs([p],BEECH)+plank(d)+holes([h],BEECH);
  put2('track','0 0 100 66',way('M8 47Q50 47 82 20',[8,47,1,0],[82,20,.764,-.645]));
  const v=flat(1,0),low=tall?way('M-4 40H78',[-4,40,1,0],[78,40,1,0]):way('M40 -4V78',[40,-4,0,1],[40,78,0,1]);
  put2('bridge',tall?'-10 -14 104 108':'-14 -10 108 104',low+pegs([[...flat(80,40),...v]],BEECH)+deck2(0,0,[15,0,1])+holes([[...flat(0,40),...v]],BEECH));
  put2('tunnel','-16 -8 112 96',way('M-10 40H82',[-10,40,1,0],[82,40,1,0])+burrow(0,0,[10,1,3],MAPS[B.map]));
 }}
 // Drawing makes the soft wooden knock the game already has, in place of the beep.
 {const was=penMove;penMove=function(e){if(!on()||tool!=='track')return was(e);const b=beep;beep=()=>plus.knock();try{was(e)}finally{beep=b}}}
 plus.add({id:'wood',name:'Wooden track',about:'Build a track has wooden pieces with pegs and holes. Off: the rails from before',set:()=>{if(B&&!$('build').hidden){lay2();tools()}}});
 plus.wood={ends};
}
