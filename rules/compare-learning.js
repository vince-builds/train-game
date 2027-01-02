// Plays thousands of questions and puzzles from 75-learning.js and 76-yard-jobs.js through the Blood rules, and counts where they differ.
// Needs Node and a yard.wasm built from these rules:  node rules/compare-learning.js path/to/yard.wasm
// The game does not use this file.
const fs=require('fs'),path=require('path'),read=f=>fs.readFileSync(path.join(__dirname,'..','addons',f),'utf8').replace(/\r/g,'');
const cut=(t,a,b)=>{const i=t.indexOf(a),j=t.indexOf(b,i);if(i<0||j<0)throw Error('Could not find the rules in the addon');return t.slice(i,j)};
let seed=1;const rnd=()=>(seed=seed*48271%2147483647)/2147483647;
const {maker}=Function(cut(read('75-learning.js'),' const W3=',' /* ---- Where each stop')+';return{maker}')();
const r=Function(cut(read('76-yard-jobs.js'),' const rules4=',' /* ---- Drawing')+';return rules4')()(rnd);
WebAssembly.instantiate(fs.readFileSync(process.argv[2])).then(({instance:{exports:W}})=>{
 const at=W.memory.grow(1)*65536,bad=[],n={};const same=(what,a,b,more)=>{n[what]=(n[what]||0)+1;if(a!==b)bad.push([what,a,b,more])};
 const A=(...x)=>W.yard_learn_answer(...x);
 // What one number question looks like to the Blood rules.
 const sum=q=>{if(q.tens)return A(1,q.tens/10|0,q.tens%10,0,0);if(q.bags)return A(7,...q.bags,0,0);if(q.tag)return A(q.tag==='1 more'?5:6,q.big,0,0,0);
  if(q.sum){const[a,o,b,,t]=q.sum;return b==='?'?A(4,a,t,0,0):A(o==='+'?2:3,a,b,0,0)}return row(q.row)};
 const row=(l,f=x=>x)=>{const h=l.indexOf('?'),k=h<2?h+1:0;return k+1<l.length?A(8,f(l[k]),f(l[k+1]),h,k):-1};
 const code=c=>c.charCodeAt(0)-96,spell=(word,shown,said='')=>{W.yard_spell_new(at);[word,shown,said].forEach((t,p)=>[...t].forEach(c=>W.yard_spell_add(at,p,c==='_'?0:code(c))))};
 const size={num:[3,4,4,5,5,6],abc:[3,4,4,5,5,5]};
 for(const g of['num','abc'])for(let q=1;q<6;q++)for(let i=0;i<6;i++)for(const d of[0,1,2,3])for(let k=0;k<60;k++){
  const m=maker(rnd)[g](q,W.yard_learn_stop(i,d),size[g][i],d>0);
  for(const a of m.answers){const e=m.ask(a);
   if(g==='num')same('numbers '+q,sum(e),a,e);
   // Three letters with the first one missing still show two side by side; with the middle one missing they do not, so that row is checked from both ends.
   if(g==='abc'&&q===1&&e.row){const f=c=>c.charCodeAt(0)-65,h=e.row.indexOf('?'),v=row(e.row,f);same('alphabet',v<0?(f(e.row[0])+f(e.row[2]))/2:v,code(a)-1,e)}
   if(g==='abc'&&q===2)for(const s of m.answers){spell(e.pic,e.word,s);same('missing letters',W.yard_spell_fills(at),+(s===a),[e,s])}
   if(g==='abc'&&q===5)for(const s of m.answers){spell(s,e.word);same('mixed-up words',W.yard_spell_mixed(at),+(s===a),[e,s])}}}
 for(let i=0;i<6;i++)for(let d=0;d<4;d++){same('stop',W.yard_learn_stop(i,d),Math.min(5,i+(d>1?1:0)));same('pace',W.yard_learn_pace(d),[.75,.7,.75,.85][d])}
 const KIND=['first','last','next','ahead','apart','notfirst','notlast','between'],B=at+4096,C=at+8192;
 for(let i=0;i<6;i++)for(let k=0;k<60;k++){
  const c=r.clues(i);W.yard_clue_new(at,c.n);c.clues.forEach(([q,a,b=0,z=0])=>W.yard_clue_add(at,KIND.indexOf(q),a,b,z));same('clues: one order fits',W.yard_clue_orders(at),1,c);
  for(const o of[c.order,r.mix(c.order),r.mix(c.order)]){o.forEach((car,p)=>W.yard_clue_place(at,p,car));c.clues.forEach((q,j)=>same('clue',W.yard_clue_true(at,j),+r.true4(q,o),[q,o]))}
  const l=r.loads(i),sumOf=j=>l.crates.reduce((t,w,z)=>t+(where[z]===j?w:0),0),where=l.crates.map(()=>-1);W.yard_loads_new(B);l.full.forEach(f=>W.yard_loads_car(B,f));l.crates.forEach(w=>W.yard_loads_crate(B,w));
  for(let t=0;t<30;t++){const z=r.int(0,l.crates.length-1),j=r.int(0,l.full.length-1);if(where[z]>=0){where[z]=-1;W.yard_loads_take(B,z)}else{const ok=sumOf(j)+l.crates[z]<=l.full[j];if(ok)where[z]=j;same('loads: put',W.yard_loads_put(B,z,j),+ok,l)}same('loads: done',W.yard_loads_done(B),+l.full.every((f,j)=>sumOf(j)===f),l)}
  l.crates.forEach((_,z)=>W.yard_loads_take(B,z));l.fit.forEach((j,z)=>{if(j>=0)same('loads: answer',W.yard_loads_put(B,z,j),1,l)});same('loads: answer',W.yard_loads_done(B),1,l)}
 const same3=(T,why)=>same('shunting',[0,1,2].map(t=>T[t].map((_,j)=>W.yard_shunt_car(C,t,j)).join('')+(W.yard_shunt_car(C,t,T[t].length)===99||T[t].length>5?'':'+')).join('|'),r.key4(T),why);
 for(let i=0;i<6;i++)for(let k=0;k<(i>4?3:10);k++){const s=r.shunt(i);let T=s.tracks;W.yard_shunt_new(C);T.forEach((l,t)=>l.forEach(c=>W.yard_shunt_add(C,t,c)));same3(T,'start');
  const go=(a,b)=>{const ok=a!==b&&T[a].length>0;same('shunting: may move',W.yard_shunt_move(C,a,b),+ok);if(ok)T=r.go4(T,[a,b]);same3(T,[a,b]);same('shunting: done',W.yard_shunt_done(C),+(s.far.get(r.key4(T))===0))};
  for(let t=0;t<25;t++)go(r.int(0,2),r.int(0,2));while(s.far.get(r.key4(T)))go(...r.best(T,s.far))}
 for(let m=0;m<12;m++)same('stars',W.yard_job_stars(m),m?m<3?2:1:3);
 for(let i=0;i<6;i++)for(let over=0;over<12;over++)for(let h=0;h<5;h++)same('shunting stars',W.yard_shunt_stars(7+over,7,i,h),over<=(i>2?2:1)&&!h?3:over<=8&&h<3?2:1);
 console.log(JSON.stringify({checked:n,total:Object.values(n).reduce((a,b)=>a+b),different:bad.length,first:bad.slice(0,5)},null,1));process.exitCode=bad.length?1:0;
});
