/* More Letters and Numbers: each has six groups of six stops. Group 1 is the game from before, with its stars where they were.
   The trains, tracks and stars are the old ones (rules.blood). What a train asks, and what the stations answer, is worked out in
   `maker` below. The same rules are in rules/learning.blood as a checked copy, like puzzles.js and rescue.js.
   Stars: scores.abc and scores.num grow from 6 entries to 36 (group * 6 + stop). Freight yard uses scores.freight (see 30-freight.js).
   To remove for good: delete this file, 76-yard-jobs.js, and learning, yardjobs and compare-learning in rules/, and put 30-freight.js back, then build. Old stars stay. */
{
 const PER=6,MOST3={abc:36,num:36,two:6,freight:24};
 /* ---- Pictures, about 30 across, middle at 0 0 ---- */
 const o3=`stroke="${INK}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`,P=(d,f='none',x=o3)=>`<path d="${d}" fill="${f}" ${x}/>`,C=(x,y,r,f,k=o3)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`,no3='',
  pal=n=>face([...ZOO,...PALS].find(a=>a[0]===n)),wh=(xs,y=9)=>xs.map(x=>C(x,y,3.6,'#33373d')+C(x,y,1.2,'#d5dade',no3)).join('');
 const PIC3={
  cat:()=>face(PALS[2]),dog:()=>face(PALS[3]),fox:()=>face(PALS[5]),bear:()=>face(PALS[1]),alligator:()=>face(PALS[0]),elephant:()=>face(PALS[4]),giraffe:()=>face(PALS[6]),
  ...Object.fromEntries(['Pig','Cow','Owl','Crab','Seal','Duck','Fish','Sheep','Camel','Mouse','Tiger','Robot','Alien','Lizard','Monkey','Parrot','Turtle','Penguin','Octopus','Unicorn','Reindeer','Raccoon'].map(n=>[n.toLowerCase(),()=>pal(n)])),
  frog:()=>face(['Frog','#5fbf4a','#d6f2a8','stalk','smile']),
  bee:()=>`<ellipse cx="-4" cy="-9" rx="5" ry="7" fill="#dff3fb" ${o3} transform="rotate(-20 -4 -9)"/><ellipse cx="5" cy="-9" rx="5" ry="7" fill="#dff3fb" ${o3} transform="rotate(20 5 -9)"/><ellipse cy="2" rx="13" ry="9" fill="#ffd23f" ${o3}/>`+P('M-3 -6.500V10.500M3 -6.500V10.500','none',`stroke="${INK}" stroke-width="3.600"`)+C(-8.5,0,1.5,INK,no3)+P('M13 2L17 3'),
  sun:()=>turn(8,()=>P('M-3 -10L0 -16L3 -10Z','#ff9d2e'))+C(0,0,9.5,'#ffd23f'),
  bus:()=>`<rect x="-16" y="-10" width="32" height="18" rx="4" fill="#ffb91f" ${o3}/>`+[-12,-4,4].map(x=>`<rect x="${x}" y="-7" width="6" height="6" rx="1" fill="#bfe6f5" ${o3}/>`).join('')+P('M-16 2H16')+wh([-8,8]),
  car:()=>P('M-16 7V0Q-16 -2 -13 -2L-9 -9H5L11 -2Q16 -1 16 3V7Z','#e8433c')+P('M-7 -2.500L-5 -6.500H-1V-2.500ZM2 -2.500V-6.500H4L7 -2.500Z','#bfe6f5')+wh([-8,8],7),
  truck:()=>`<rect x="-16" y="-10" width="19" height="17" rx="2" fill="#5cb8ff" ${o3}/>`+P('M3 7V-5H10L15 1V7Z','#ffd23f')+P('M6 0V-3H9.500L12 0Z','#bfe6f5')+wh([-9,8],8),
  hat:()=>P('M-9 6V-11H9V6Z','#33373d')+`<rect x="-9" y="0" width="18" height="5" fill="#e8433c" ${o3}/>`+`<ellipse cy="7" rx="16" ry="3.600" fill="#33373d" ${o3}/>`,
  bed:()=>P('M-16 -9V11M16 -1V11')+`<rect x="-16" y="1" width="32" height="6" fill="#a8703f" ${o3}/>`+P('M-4 1V-3Q-4 -5 -2 -5H13Q16 -5 16 -2V1Z','#5cb8ff')+`<rect x="-14" y="-4.500" width="10" height="5.500" rx="2" fill="#fff" ${o3}/>`,
  cup:()=>P('M-10 -9H8V4Q8 11 1 11H-3Q-10 11 -10 4Z','#ff86bd')+P('M8 -5H11Q15 -5 15 -1T11 4H8'),
  box:()=>P('M-13 -4H13V12H-13Z','#d9a860')+P('M-13 -4L-17 -10H-3L0 -4ZM13 -4L17 -10H3L0 -4Z','#efc98a')+P('M0 -4V3'),
  egg:()=>P('M0 -13C7 -13 11 -2 11 4A11 10 0 0 1 -11 4C-11 -2 -7 -13 0 -13Z','#fff8ea'),
  key:()=>C(-8,0,7,'#ffc21a')+C(-8,0,2.6,'#fff')+P('M-1 -2H16V7H12V2.500H9V6H5V2.500H-1Z','#ffc21a'),
  star:()=>`<path d="${starPath(15)}" fill="#ffd23f" ${o3}/>`,
  moon:()=>`<circle r="15" fill="#22304d" ${o3}/>`+P('M4 -11A11.500 11.500 0 1 0 10 7A9 9 0 0 1 4 -11Z','#ffe58a'),
  cake:()=>`<rect x="-14" y="-2" width="28" height="13" rx="3" fill="#ffc4dd" ${o3}/>`+P('M-14 2Q-10 7 -7 2T0 2T7 2T14 2V-1Q14 -4 11 -4H-11Q-14 -4 -14 -1Z','#fff')+P('M0 -4V-11')+C(0,-13,2.2,'#ff9d2e'),
  tree:()=>`<rect x="-3" y="3" width="6" height="12" fill="#8a5a33" ${o3}/>`+C(0,-4,11,'#4c9a4a'),
  boat:()=>P('M-15 5H15L10 13H-10Z','#c23b32')+P('M0 5V-14L12 3H0Z','#fff')+P('M-2 3V-9L-10 3Z','#ffe08a'),
  house:()=>`<rect x="-11" y="-2" width="22" height="15" fill="#ffe9b8" ${o3}/>`+P('M-15 -1L0 -14L15 -1Z','#d3483f')+P('M-3 13V4H3V13Z','#8a5a33'),
  bell:()=>P('M-13 8Q-9 5 -9 -3Q-9 -12 0 -12T9 -3Q9 5 13 8Z','#ffc21a')+C(0,11,3,'#c98a2b')+C(0,-13,2,'#ffc21a'),
  shell:()=>P('M0 11L-14 -3Q-14 -12 -6 -11Q0 -16 6 -11Q14 -12 14 -3Z','#ffb3c1')+P('M0 11L-7 -10M0 11V-13M0 11L7 -10'),
  snake:()=>P('M-14 9H4Q10 9 10 4T4 -1H-4Q-9 -1 -9 -6T-4 -11H8','none',`stroke="${INK}" stroke-width="8" stroke-linecap="round"`)+P('M-14 9H4Q10 9 10 4T4 -1H-4Q-9 -1 -9 -6T-4 -11H8','none','stroke="#5fbf4a" stroke-width="5" stroke-linecap="round"')+C(8,-12,1.4,INK,no3)+P('M13 -11H17','none','stroke="#e8332c" stroke-width="1.800"'),
  spoon:()=>`<g transform="rotate(35)"><ellipse cy="-9" rx="6" ry="8" fill="#d7dde2" ${o3}/><rect x="-1.700" y="-1.500" width="3.400" height="18" rx="1.700" fill="#d7dde2" ${o3}/></g>`,
  chair:()=>P('M-8 -14H-4V0H9V4H6V14H3V4H-5V14H-8Z','#c98a2b'),
  bun:()=>P('M-14 1Q-14 -11 0 -11T14 1Z','#e0a052')+`<rect x="-14" y="1" width="28" height="7" rx="3.500" fill="#c98343" ${o3}/>`+[[-6,-5],[0,-7],[6,-4]].map(([x,y])=>C(x,y,1.1,'#fff3d0',no3)).join(''),
  sock:()=>P('M-6 -14H5V3L12 7Q14 13 7 13H-1Q-6 12 -6 6Z','#5cb8ff')+P('M-6 -9H5','none','stroke="#fff" stroke-width="3"'),
  clock:()=>C(0,0,14,'#fff')+P('M0 -8V0L6 3','none',`stroke="${INK}" stroke-width="2.400" stroke-linecap="round"`)+turn(4,()=>P('M0 -11.500V-10')),
  rock:()=>P('M-15 9L-11 -4L-1 -10L11 -5L15 9Z','#9aa1a8')+P('M-11 -4L-1 -10L11 -5L1 -1Z','#c3c9ce'),
  flower:()=>P('M0 2V15','none','stroke="#3f9a4b" stroke-width="3"')+turn(6,()=>`<circle cy="-9" r="4.600" fill="#ff86bd" ${o3}/>`)+C(0,-0,4.6,'#ffd23f'),
  rocket:()=>P('M-5 5L-11 14H11L5 5Z','#d3203a')+P('M0 -16Q8 -7 6 10H-6Q-8 -7 0 -16Z','#fff')+C(0,-3,3,'#4aa3cf'),
  snowman:()=>C(0,6,9,'#fff')+C(0,-7,6.5,'#fff')+P('M0 -7L7 -5.500L0 -4.500Z','#f2801b')+C(-2.4,-9,1,INK,no3)+C(2.4,-9,1,INK,no3),
  pumpkin:()=>`<ellipse cy="3" rx="15" ry="11" fill="#f2801b" ${o3}/><ellipse cy="3" rx="6.500" ry="11" fill="#ff9d3b" ${o3}/>`+P('M0 -8Q0 -13 4 -14','none','stroke="#3f9a4b" stroke-width="3.400" stroke-linecap="round"')};
 /* ---- The rules: nothing here draws ---- */
 const W3=['cat','dog','pig','cow','fox','owl','sun','bus','hat','bed','cup','box','car','bee','key','egg'],W4=['crab','seal','duck','bear','fish','frog','star','moon','cake','boat','tree','bell'],W5=['sheep','camel','mouse','tiger','robot','house','snake','clock','spoon','chair','truck','shell'],
  W6=['lizard','monkey','parrot','turtle','rocket','flower','penguin','octopus','unicorn','pumpkin','snowman','giraffe','raccoon'],W8=['elephant','alligator','reindeer','unicorn','penguin','octopus','snowman','giraffe','raccoon','pumpkin'],
  RHYME=[['cat','hat'],['fox','box'],['car','star'],['bee','tree','key'],['mouse','house'],['bell','shell'],['cake','snake'],['moon','spoon'],['duck','truck'],['dog','frog'],['bear','chair'],['sun','bun'],['sock','clock','rock']],
  TWO3=[['sheep','sh'],['shell','sh'],['crab','cr'],['tree','tr'],['truck','tr'],['snake','sn'],['snowman','sn'],['star','st'],['spoon','sp'],['clock','cl'],['flower','fl'],['frog','fr']],
  PAIR3=[['sheep','ee'],['tree','ee'],['bee','ee'],['moon','oo'],['spoon','oo'],['house','ou'],['mouse','ou'],['boat','oa'],['chair','ai'],['bear','ea'],['seal','ea']],
  ALPHA='abcdefghijklmnopqrstuvwxyz',LOOKS=['bdpq','hnmur','iljt','ceoag','vwyxz','fkts'];
 // The first animal for each letter. Letters with none are left out of that stop.
 const FIRST3={a:'alligator',b:'bear',c:'cat',d:'dog',e:'elephant',f:'fox',g:'giraffe',h:'house',k:'key',l:'lizard',m:'monkey',o:'owl',p:'pig',r:'robot',s:'sun',t:'tiger',u:'unicorn'};
 const maker=rnd=>{
  const int=(a,b)=>a+Math.floor(rnd()*(b-a+1)),one=l=>l[int(0,l.length-1)],mix=l=>{l=[...l];for(let i=l.length;i>1;){const j=int(0,--i);[l[i],l[j]]=[l[j],l[i]]}return l},some=(l,n)=>mix([...new Set(l)]).slice(0,n);
  // n different numbers from a to b, near each other, from small to large.
  const near=(n,a,b,room=3)=>{const w=Math.min(b-a,n-1+room),from=int(a,b-w);return some(Array.from({length:w+1},(_,i)=>from+i),n).sort((x,y)=>x-y)};
  /* Every maker gives the answers for n stations, and ask(answer): one train's question.
     A question has say (read aloud), yes (when it is right), and one of: tens, sum, row, bags, big, pic or word. */
  const NUM={
   1:(n,i)=>{const[a,b]=[[4,10],[8,13],[10,16],[12,20],[15,30],[20,50]][i];return{answers:near(n,a,b,i>3?8:3),ask:v=>({tens:v,say:['How many apples?'],yes:[v,'apples!']})}},
   2:(n,i,hard)=>{const top=[5,7,10,12,15,20][i],a=[2,2,4,5,8,10][i];return{answers:near(n,a,top),ask:v=>{const x=int(Math.max(1,v-10),Math.min(v-1,10)),y=v-x;return{sum:[x,'+',y],dots:!hard,say:['What is',x,'plus',y],yes:[x,'plus',y,'is',v]}}}},
   3:(n,i,hard)=>{const top=[5,8,10,12,15,20][i],b=[3,5,7,9,10,12][i];return{answers:near(n,i<2?1:2,b),ask:v=>{const y=int(1,Math.max(1,Math.min(top-v,i>3?9:7))),x=v+y;return{sum:[x,'−',y],dots:!hard&&x<11,say:['What is',x,'take away',y],yes:[x,'take away',y,'is',v]}}}},
   4:(n,i)=>{const steps=[[1],[1,-1],[2],[10,5],[2,-2,3],[3,4,5,-3]][i],by=one(steps);
    // The answers of one round all lie on the same kind of row, and wrong ones are off by a little.
    const base=by===10?mix([4,5,6,7,8,9,10]).slice(0,n).map(k=>k*10):by===5?mix([4,5,6,7,8,9,10]).slice(0,n).map(k=>k*5):near(n,by>0?by*3+1:2,by>0?by*3+(i<2?8:14):12);
    return{answers:base.sort((x,y)=>x-y),ask:v=>{const hole=i>2&&by>0&&by<10&&rnd()<.4?2:3,r=[0,1,2,3].map(k=>v+(k-hole)*by);r[hole]='?';return{row:r,say:[hole===3?'What comes next?':'Which number is missing?'],yes:['Yes! It is',v]}}}},
   5:(n,i)=>{const more=v=>{const d=one([1,-1]),x=v-d;return{big:x,tag:d>0?'1 more':'1 less',say:[d>0?'What is one more than':'What is one less than',x],yes:['Yes! It is',v]}},dbl=v=>({sum:[v/2,'+',v/2],dots:v<13,say:['What is double',v/2],yes:['Double',v/2,'is',v]}),
     gap=top=>v=>{const x=int(1,Math.max(1,top-v));return{sum:[x,'+','?','=',x+v],say:[x,'plus what makes',x+v],yes:[x,'plus',v,'is',x+v]}},bag=v=>{const k=one([2,3,4,5].filter(k=>v%k===0&&v/k<=5&&v/k>1));return{bags:[k,v/k],say:['How many apples altogether?'],yes:[k,'bags of',v/k,'is',v]}},BAG=[4,6,8,9,10,12,15,16,20,25];
    if(i===0)return{answers:near(n,3,12),ask:more};if(i===1)return{answers:some([2,4,6,8,10,12,14,16,18,20].slice(0,8),n).sort((a,b)=>a-b),ask:dbl};if(i===2)return{answers:near(n,1,7),ask:gap(10)};if(i===3)return{answers:some(BAG.slice(0,7),n).sort((a,b)=>a-b),ask:bag};if(i===4)return{answers:near(n,2,12),ask:gap(20)};
    return{answers:some(BAG.slice(0,8),n).sort((a,b)=>a-b),ask:v=>one([more,gap(20),bag,...(v%2?[]:[dbl])])(v)}}};
  const spell=(w,at,len=1)=>w.slice(0,at)+'_'.repeat(len)+w.slice(at+len),up=c=>c.toUpperCase();
  const ABC={
   1:(n,i,hard)=>{
    if(i<1)return{kind:'pic',names:!hard,answers:some(Object.keys(FIRST3),n).map(c=>FIRST3[c]),ask:w=>({big:up(w[0]),say:['Who starts with',up(w[0])],yes:[up(w[0]),'is for',w]})};
    if(i<4){const look=i>1?LOOKS.filter(l=>l.length>=Math.min(n,4)):null,g=look&&one(look),l=look?[...some([...g],n),...some([...ALPHA].filter(c=>!g.includes(c)),n)].slice(0,n):some([...ALPHA],n),small=i!==3;return{kind:small?'let':'LET',answers:l,ask:c=>({big:small?up(c):c,say:[small?'Find the small':'Find the big',up(c)],yes:['Yes!',up(c)]})}}
    const hole=i===4?2:0;const from=int(2,ALPHA.length-n-5),l=some([...ALPHA.slice(from,from+n+2)],n).sort();
    return{kind:'LET',answers:l,ask:c=>{const k=ALPHA.indexOf(c),h=hole||one([1,0]),r=[0,1,2].map(j=>up(ALPHA[k-h+j]));r[h]='?';return{row:r,say:[h===2?'What letter comes next?':h?'What letter is missing?':'What letter comes first?'],yes:['Yes!',up(c)]}}}},
   2:(n,i)=>{
    if(i>3){const T=i===4?TWO3:PAIR3;return{kind:'let',answers:some(T.map(t=>t[1]),n),ask:s=>{const w=one(T.filter(t=>t[1]===s))[0];return{pic:w,word:spell(w,w.indexOf(s),2),note:'Which two letters are missing?',say:[w+'.','Which two letters are missing?'],yes:[w]}}}}
    // What is missing: the last letter, the first, the middle, or any.
    const vow=[...'aeiou'],where=i===3?one([0,-1]):[-1,0,1][i],pool=i===3?[...W4,...W5.filter(w=>w!=='mouse')]:W3.filter(w=>where!==1||vow.includes(w[1])),L=w=>w.at(where),l=some(pool.map(L),n);
    return{kind:'let',answers:l,ask:c=>{const w=one(pool.filter(w=>L(w)===c)),at=(where+w.length)%w.length;return{pic:w,word:spell(w,at),note:where===0?'What letter comes first?':where<0?'What letter comes last?':'What letter is missing?',say:[w+'.',where===0?'What letter comes first?':where<0?'What letter comes last?':'What letter is missing?'],yes:[w]}}}},
   3:(n,i)=>{const pool=[W3,W3,W4,W5,W6,[...W6,...W8]][i];let l=some(pool,n);
    // Harder: words that start the same way, so that the first letter is not enough.
    if(i===1||i>2){const by={};for(const w of new Set(pool))(by[w[0]]||=[]).push(w);const twins=mix(Object.values(by).filter(g=>g.length>1)).flatMap(g=>some(g,2)),k=[...new Set([...twins.slice(0,n-n%2),...l])];l=k.slice(0,n)}
    return{kind:'pic',answers:mix(l),ask:w=>({word:w,say:['Read the word!'],yes:[w]})}},
   4:(n,i)=>{const fam=some(RHYME,n).map(f=>some(f,2)),plain=i>2;return{kind:plain?'word':'both',answers:fam.map(f=>f[0]),ask:w=>{const f=fam.find(f=>f[0]===w);return{pic:f[1],word:i>3?'':f[1],say:['What rhymes with',f[1]],yes:[f[1],'and',w]}}}},
   5:(n,i)=>{const pool=[W3.filter(w=>w[1]!==w[2]),W3,W4,W4,W5,[...W5,...W6.filter(w=>w.length<7)]][i];return{kind:'pic',answers:some(pool,n),ask:w=>{let l,t=0;do{const mid=mix([...(i===0||i===2?w.slice(1):w)]).join('');l=(i===0||i===2?w[0]:'')+mid}while(l===w&&++t<60);return{word:l,jumble:1,say:['Unmix the letters!'],yes:[w]}}}}};
  return{num:(g,i,n,hard)=>({kind:'num',...NUM[g](n,i,hard)}),abc:(g,i,n,hard)=>ABC[g](n,i,hard)};
 };
 /* ---- Where each stop is ---- */
 const GROUPS={num:[['Count','1 2 3','Count the apples, then find that number'],['Big numbers','10+3','Count the big boxes of ten, then the rest'],['Adding','2+3','Put them together, then find that number'],['Taking away','5−2','Take some away. How many are left?'],['What comes next?','2 4 ?','Look at the row. Which number is missing?'],['Number detective','? + 3','Lots of number puzzles!']],
  abc:[['First letters','A','Match each letter to its animal'],['The alphabet','A a','Big letters and small letters'],['Missing letters','c_t','Which letter is missing?'],['Read the words','dog','Read the word, then find the picture'],['Rhymes','cat hat','Find the word that sounds the same at the end'],['Mixed-up words','tac','The letters are in the wrong order!']]};
 // Tracks for each stop: 3, 4, 4, 5, 5 and 6 stations. Words need more room, so theirs stay at 5.
 const TRK=[[1,4],[2,8],[5,2],[6,9],[10,12],[13,14]];
 for(const g of['abc','num'])for(let k=PER;k<36;k++){const q=k/PER|0,i=k%PER;GAMES[g][2][k]=[i===5&&(g==='abc'||q===1)?[12,6][q%2]:TRK[i][q%2],(q*2+i+(g==='abc'?5:0))%11]}
 const mine3=()=>(mode==='abc'||mode==='num')&&stage>=PER,grp=()=>stage/PER|0,at3=()=>Math.min(5,stage%PER+(diff>1?1:0));
 /* ---- Drawing questions and answers ---- */
 const txt=(t,s,x=0,y=2,f=INK)=>`<text x="${x}" y="${y}" style="font-size:${s}px" fill="${f}">${t}</text>`,wide=(t,s)=>[...t].reduce((a,c)=>a+(/[ilj1!.]/.test(c)?.34:/[mwMW]/.test(c)?.86:.6),0)*s,pic3=(w,z,x=0,y=0)=>`<g transform="translate(${x} ${y})scale(${z})">${PIC3[w]()}</g>`;
 const dotrow=(n,x,y,gone=0,f='#e8332c')=>{const c=n>5?5:n;return Array.from({length:n},(_,i)=>{const X=x+(i%5-(c-1)/2)*9,Y=y+(i/5|0)*9;return`<circle cx="${X}" cy="${Y}" r="3.600" fill="${i>=n-gone?'#d9cdd0':f}"/>`+(i>=n-gone?`<path d="M${X-3} ${Y-3}L${X+3} ${Y+3}" stroke="${INK}" stroke-width="1.800"/>`:'')}).join('')};
 // One question as a card: [width, height, what is on it].
 function card3(q){
  if(q.tens){const t=q.tens/10|0,r=q.tens%10,w=t*52+(r?Math.ceil(r/2)*17+10:0)+20;let x=-w/2+12,o='';for(let i=0;i<t;i++,x+=52)o+=`<rect x="${x}" y="-21" width="46" height="42" rx="6" fill="#8d5a34" stroke="${INK}" stroke-width="2.500"/><rect x="${x+4}" y="-17" width="38" height="34" rx="3" fill="#ffe9b8"/>`+(diff>1||t>2?txt(10,24,x+23,2):Array.from({length:10},(_,k)=>`<circle cx="${x+7.8+k%5*7.6}" cy="${k<5?-8:8}" r="3.500" fill="#e8332c"/>`).join(''));
   for(let k=0;k<r;k++)o+=`<g transform="translate(${x+12+(k>>1)*17} ${k%2?12:-9})scale(1.350)">${APPLE}</g>`;return[w,62,o]}
  if(q.bags){const[k,m]=q.bags,w=k*50+16;return[w,64,Array.from({length:k},(_,i)=>{const x=-w/2+33+i*50;return`<path d="M${x-15} -16Q${x-28} 26 ${x} 26T${x+15} -16Z" fill="#ffe9b8" stroke="${INK}" stroke-width="2.500"/><path d="M${x-15} -16Q${x} -8 ${x+15} -16Q${x} -28 ${x-15} -16Z" fill="#d9a860" stroke="${INK}" stroke-width="2.500"/>`+Array.from({length:m},(_,j)=>`<g transform="translate(${x+[-9,9,-9,9,0][j]+(m===1?9:0)} ${[0,0,15,15,7.5][j]+(m<3?6:0)})scale(1.100)">${APPLE}</g>`).join('')}).join('')]}
  if(q.sum){const s=q.sum.map(String),W=s.map(t=>/\d/.test(t)?t.length*25+8:t==='?'?38:32),w=W.reduce((a,b)=>a+b)+22,d=q.dots,y=d?-13:2,top=Math.max(...q.sum.filter(Number.isFinite));let x=-w/2+11;const o=s.map((t,i)=>{const X=x+W[i]/2;x+=W[i];return(t==='?'?`<rect x="${X-16}" y="${y-21}" width="32" height="38" rx="8" fill="#ffd23f" stroke="${INK}" stroke-width="2.500"/>`:'')+txt(t,t==='?'?32:40,X,y)+(d&&/\d/.test(t)&&!(s[1]==='−'&&i)?dotrow(+t,s[1]==='−'?0:X,s[1]==='−'||top>5?14:18,s[1]==='−'?+s[2]:0,i?'#1765bd':'#e8332c'):'')}).join('');return[Math.max(w,d?118:0),d?74:58,o]}
  if(q.row){const W=q.row.some(v=>String(v).length>2)?62:48,w=q.row.length*W+14;return[w,58,q.row.map((v,i)=>{const X=-w/2+7+W*(i+.5);return`<rect x="${X-W/2+3}" y="-21" width="${W-6}" height="42" rx="8" fill="${v==='?'?'#ffd23f':'#f6e3e7'}" stroke="${INK}" stroke-width="2.500"/>`+txt(v,30,X)}).join('')]}
  if(q.big!==undefined)return q.tag?[132,66,txt(q.big,40,-30)+`<rect x="4" y="-16" width="56" height="32" rx="9" fill="${/more/.test(q.tag)?'#cdf3d5':'#ffd9d2'}"/>`+txt(q.tag,17,32)]:[72,66,txt(q.big,52)];
  const word=q.word||'',s=q.jumble?32:34,ww=word?(q.jumble?word.length*36:wide(word,s)+(word.includes('_')?14:0)):0,pw=q.pic?54:0,w=ww+pw+24;let o=q.pic?pic3(q.pic,1.5,-w/2+38,0):'',x=-w/2+12+pw;
  if(q.jumble)o+=[...word].map((c,i)=>`<g transform="translate(${x+18+i*36} ${i%2?3:-3})rotate(${i%2?6:-6})"><rect x="-15.500" y="-19" width="31" height="38" rx="6" fill="#ffe9b8" stroke="${INK}" stroke-width="2.500"/>${txt(c,29)}</g>`).join('');
  else if(word)o+=`<text x="${x+ww/2}" y="2" style="font-size:${s}px;letter-spacing:${word.includes('_')?3:.5}px" fill="${INK}">${word.replace(/_+/g,m=>`<tspan fill="#c2185b">${m}</tspan>`)}</text>`;
  return[w,62,o];
 }
 // One answer on its station.
 function answer3(v,k){
  const cream='<rect x="-33" y="-30" width="66" height="58" rx="5" fill="#fff1bf"/>',tag=(t,y=34)=>{const w=Math.max(66,wide(t,20)+18);return`<rect x="${-w/2}" y="${y}" width="${w}" height="26" rx="8" fill="${INK}"/>`+txt(t,19,0,y+14,'#fff')};
  if(k.kind==='num')return cream+txt(v,String(v).length>2?34:42,0,1);
  if(k.kind==='let')return cream+txt(v,v.length>1?38:46,0,/[gjpqy]/.test(v)?-5:0);
  if(k.kind==='LET')return cream+txt(v.toUpperCase(),44,0,1);
  if(k.kind==='word'){const w=Math.max(80,wide(v,28)+22);return`<rect x="${-w/2}" y="-32" width="${w}" height="62" rx="8" fill="#fff1bf" stroke="${INK}" stroke-width="2"/>`+txt(v,28)}
  return cream+pic3(v,1.6,0,0)+(k.kind==='both'||k.names?tag(v):'');
 }
 /* ---- Saying it: a recording for each part when they are all there, and otherwise the device's voice ---- */
 let playing3=[],turn3=0;const hush3=()=>{turn3++;for(const s of playing3)try{s.stop()}catch{}playing3=[]};
 {const was=talk;talk=function(t){hush3();was(t)}}
 {const was=only;only=function(i){if(i)hush3();was(i)}}
 const words3=l=>{const t=l.join(' ');return t[0].toUpperCase()+t.slice(1)+(/[!?.]$/.test(t)?'':/^What|what|^Who/.test(t)&&!/[!?.] /.test(t)?'?':'!')},key3=p=>plus.narrator?.id(String(p));
 // Written on the screen as t, and read as the parts in l.
 function tell3(l,t=words3(l),note=true){
  if(note){$('note').textContent=t;$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),Math.max(3600,t.length*120))}
  const N=plus.narrator,have=N?.list(),keys=l.map(p=>['vince/','michael/'].map(w=>w+key3(p)).find(k=>have?.has(k)));
  if(!N||keys.some(k=>!k)){talk(t);return}
  N.say('');hush3();if(!voice||!sound||!sfx||!audio)return;try{speechSynthesis.cancel()}catch{}
  const me=turn3;Promise.all(keys.map(k=>N.unpack(k))).then(b=>{if(me!==turn3||!voice||!sound||!sfx)return;const g=audio.createGain();g.gain.value=Math.min(1,sfx/80);g.connect(audio.destination);let at=audio.currentTime+.03;const from=at;
   for(const{b:buf,from:a,to:z}of b){const s=audio.createBufferSource();s.buffer=buf;s.connect(g);const A=Math.max(0,a-.02),Z=Math.min(buf.duration,z+.05);s.start(at,A,Z-A);playing3.push(s);at+=Z-A+.03}
   playing3.at(-1).onended=()=>g.disconnect();hush(at-from)}).catch(()=>{if(me===turn3)talk(t)});
 }
 /* ---- In a round ---- */
 plus.css('.noglow #nudge{display:none}#ask3{pointer-events:none}');
 let muted=false,retry3=null,missed3=0;
 const prep=()=>{if(!G.q3){const m=maker(Math.random)[mode](grp(),at3(),G.st.length,diff>0);G.q3=m;G.aim3=G.st.map(n=>n.s);retry3=null;missed3=R.yard_mistakes(mem);document.body.classList.add('noglow')}return G.q3};
 {const was=plate;plate=function(n){if(!mine3())return was(n);const k=prep();return answer3(k.answers[G.st.findIndex(q=>q===n)],k)}}
 {const was=draw;draw=function(){if(mine3())prep();else document.body.classList.remove('noglow');was()}}
 {const was=show;show=function(i){was(i);if(!mine3()||!G.q3)return;const n=[],n0=G.sw[i],f=x=>x.k?x.k.forEach(f):n.push(G.q3.answers[G.st.indexOf(x)]);f(n0.k[n0.on]);$('s'+i).setAttribute('aria-label',`Switch ${i+1}, set to ${n.join(', ')}`)}}
 {const was=say;say=function(t){if(muted&&/^(How many apples\?|. Who starts|[A-G]\. Who starts|Hooray!|Oops!)/.test(t))return;was(t)}}
 const valOf=s=>G.q3.answers[G.st.findIndex(n=>n.s===s)];
 // Every train is Ray's own, so that its colour gives nothing away. Its question rides above it on a card.
 function dressUp(el){
  const old=G.asked3?.get(el.dataset.id),again=!old&&retry3&&retry3.c===el.c;el.q=old||(again?retry3.q:G.q3.ask(valOf(el.c)));(G.asked3||=new Map).set(el.dataset.id,el.q);el.again=again;if(again){retry3=null;document.body.classList.remove('noglow')}
  el.innerHTML=train(COL[mine]);el.sign?.remove();el.sign=null;el.rider?.remove();el.rider=null;
  const[w,h,o]=card3(el.q),g=document.createElementNS(NS,'g');g.innerHTML=`<path d="M-11 ${h/2-3}L0 ${h/2+15}L11 ${h/2-3}Z" fill="#fff" stroke="${INK}" stroke-width="4" stroke-linejoin="round"/><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/><path d="M-8 ${h/2-3}H8" stroke="#fff" stroke-width="5"/>${o}`;
  const z=Math.min(tall?1.4:1.3,560/w);g.firstElementChild&&(g.innerHTML=`<g transform="scale(${z})">${g.innerHTML}</g>`);$('ask3').append(g);el.ask={g,w:w*z,h:h*z};
 }
 {const was=place;place=function(smoke){
  if(!mine3()||!G.q3)return was(smoke);const had=new Set(G.els.keys());muted=true;try{was(smoke)}finally{muted=false}if(!$('ask3')){const g=document.createElementNS(NS,'g');g.id='ask3';$('tags').after(g)}
  for(const[id,el]of G.els){const fresh=!el.ask;if(fresh){dressUp(el);el.beat=el.beat||0;muted=true;try{was()}finally{muted=false}if(!had.has(id)&&smoke!==undefined)tell3(el.q.say,el.q.note)}
   const{g,w,h}=el.ask,nose=el.nose,W=tall?600:1000;g.style.display=el.home?'none':'';
   // Above the middle of the train, and never off the edge of the map.
   const t=/translate\(([-\d.]+) ([-\d.]+)\)/.exec(el.children[2].getAttribute('transform')||''),[x,y]=t?[+t[1],+t[2]]:pt(G.root);g.setAttribute('transform',`translate(${Math.min(W-w/2-6,Math.max(w/2+6,x-(tall?0:30))).toFixed(1)} ${Math.max(h/2+6,y-h/2-(tall?56:50)).toFixed(1)})`)}
  for(const g of[...$('ask3').children])if(![...G.els.values()].some(e=>e.ask?.g===g))g.remove();
 }}
 {const was=cheer;cheer=function(s){was(s);if(!mine3()||!G.q3)return;const e=[...G.els.values()].find(e=>e.c===s&&e.home&&!e.praised&&!e.missed);if(e?.q){e.praised=true;tell3(e.q.yes);if(![...G.els.values()].some(q=>q.again&&!q.home))document.body.classList.add('noglow')}}}
 // Time to think: these trains go more slowly. A miss brings the same question back, and on Easy the arrow then glows.
 {const was=step;step=function(dt){
  if(!mine3()||!G.q3)return was(dt);muted=true;try{was(dt*[.75,.7,.75,.85][diff])}finally{muted=false}const n=R.yard_mistakes(mem);
  if(n>missed3){missed3=n;const e=[...G.els.values()].find(e=>e.home&&!e.praised&&!e.missed);if(e){e.missed=true;retry3={c:e.c,q:e.q};tell3(['Oops! Try that one again'])}}}}
 $('map').addEventListener('pointerdown',e=>{if(!mine3()||!G?.run)return;const g=e.target.closest('[data-id]'),el=g&&G.els.get(+g.dataset.id);if(el?.q&&!el.home)setTimeout(()=>tell3(el.q.say,el.q.note),700)});
 {const was=play;play=function(l,from,m='',s=0){muted=!!m&&s>=PER;try{was(l,from,m,s)}finally{muted=false}
  if(m==='abc'||m==='num'){const g=GROUPS[m][s/PER|0];$('name').textContent=`${g[0]} ${s%PER+1}`;$('trip').dataset.n=$('name').textContent;if(s>=PER){if(!from){$('note').textContent=g[2];$('note').classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),3600)}}}}}
 /* ---- Stars: longer lists, read with the same care as before ---- */
 const read3=k=>{for(const g in MOST3){const l=scores[g]||=[];for(let i=0;i<MOST3[g];i++){const n=k?.scores?.[g]?.[i];if(n>0&&n<4)l[i]=n|0}}};
 {const was=take;take=function(k){was(k);read3(k)}}read3(players[who]);
 const starsOf=(g,q)=>Array.from({length:PER},(_,i)=>scores[g]?.[q*PER+i]||0).reduce((a,b)=>a+b,0);
 // A gear for the first time a new stop is finished, as in Freight yard.
 const win3=(g,k,n)=>{const l=scores[g]||=[],first=!l[k];if(n>(l[k]||0)){l[k]=n;save()}return first};
 {const was=finish;finish=function(n){
  was(n);if(!mine3())return;const last=stage%PER===5;$('go').textContent=last?'All done':'Next';
  if(G.first3){plus.prize(1);$('prize').hidden=false;$('prize').innerHTML='<p>You won a gear for the workshop!</p>'}
 }}
 {const was=reset;reset=function(){was();if(G)G.first3=mine3()&&!scores[mode]?.[stage]}}
 /* ---- Choosing: six groups, then six stops ---- */
 const S3=plus.screens2,TINT=['#ffd23f','#8fd3f4','#a8dc7c','#f9b3cc','#ffb07a','#c9b3f2'];let game3='num',group3=0;
 plus.css(`.g3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:minmax(0,1fr);gap:clamp(10px,2.2vmin,20px);width:min(1120px,100%);height:100%;max-height:720px;margin:auto;padding:clamp(12px,2.6vmin,28px)}.g3.four{grid-template-columns:1fr 1fr;max-width:900px}
.g3 button{display:grid;grid-template-columns:minmax(0,1fr);justify-items:stretch;grid-template-rows:minmax(0,1fr) auto;border-radius:28px;overflow:hidden;background:var(--c);box-shadow:0 7px 0 #0003;transition:translate .12s}.g3 button:hover{translate:0 -4px;background:var(--c)}.g3 button:active{translate:0 3px}.g3 button>svg{width:100%;height:100%;min-height:0;stroke:none}
.g3 span{display:flex;align-items:center;justify-content:center;gap:.5em;padding:.4em .3em .34em;background:#fff;font-size:clamp(17px,min(3.7vmin,2.5vw),29px);line-height:1.05}.g3 small,.s3 small{display:inline-flex;align-items:center;gap:.15em;font-size:.86em;color:#8a5a00}.g3 small svg{width:1.05em;height:1.05em;fill:#f0a800;stroke:none}
.s3 .nline{grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(8px,2.4vmin,24px) clamp(8px,2vmin,20px)}.s3 .nline:before{display:none}.s3 .nline button{gap:5px}.s3{height:100%}.s3 .nland>button{display:block;width:100%;height:100%;max-height:480px;border-radius:32px;background:var(--c);box-shadow:0 7px 0 #0003;overflow:hidden}.s3 .nland>button:hover{background:var(--c)}.s3 .nland>button svg{width:100%;height:100%;stroke:none}.s3 .nhard{width:min(520px,100%)}
@media(max-aspect-ratio:1/1){.g3,.g3.four{grid-template-columns:1fr 1fr;max-height:900px}.g3 span{font-size:clamp(17px,4.4vw,30px);flex-direction:column;gap:.1em}.s3 .nline{--r:clamp(66px,18vw,116px)}}
@media(max-height:460px){.g3 button{border-radius:18px}.g3{padding-block:10px}.s3 .nline{--r:clamp(56px,16vh,70px)}.s3 .nstars{padding:2px 7px}.s3 .nside{gap:9px}}`);
 const svg3=(s,z='-110 -62 220 124')=>`<svg viewBox="${z}" aria-hidden="true">${s}</svg>`,SAMPLE={num:[{tens:4},{tens:13},{sum:[2,'+',3],dots:1},{sum:[5,'−',2],dots:1},{row:[2,4,'?',8]},{sum:[3,'+','?','=',5]}],abc:[{big:'A'},{big:'Aa'},{pic:'cat',word:'c_t'},{word:'dog',pic:'dog'},{pic:'fox',word:'box'},{word:'tac',jumble:1}]};
 const pose=(g,q)=>{if(plus.yardjobs&&g==='freight')return plus.yardjobs.pose(q);const was=diff;diff=0;try{const[w,h,o]=card3(SAMPLE[g][q]),z=Math.min(1.7,196/w);return svg3(`<g transform="scale(${z})"><rect x="${-w/2}" y="${-h/2}" width="${w}" height="${h}" rx="14" fill="#fff" stroke="${INK}" stroke-width="4"/>${o}</g>`)}finally{diff=was}};
 const TITLE={abc:'Letters',num:'Numbers',freight:'Freight yard'},star3=(c='')=>`<svg class="${c}" viewBox="-13 -13 26 26" aria-hidden="true"><path d="M0 -11L3.200 -4L11 -3.400L5 2L7 9.600L0 5.500L-7 9.600L-5 2L-11 -3.400L-3.200 -4Z"/></svg>`;
 S3.add('ngroups','Letters','<div class="g3" id="ng3"></div>');S3.add('nstops','Stops','<div class="s3"><div class="nland"><button id="np3" aria-label="Read it to me"></button><div class="nside"><div class="nline" id="nl3"></div><div class="nhard" id="nh3" role="group" aria-label="How hard?"></div></div></div></div>');
 const groups=g=>GROUPS[g];
 function pickGroup(g=game3,quiet3){
  game3=g;$('ng3').classList.toggle('four',groups(g).length===4);
  $('ng3').innerHTML=groups(g).map(([n],q)=>{const s=starsOf(g,q);return`<button data-q="${q}" style="--c:${TINT[q]}" aria-label="${n}, ${s} of 18 stars">${pose(g,q)}<span>${n}<small>${star3()}${s}</small></span></button>`}).join('');
  S3.show('ngroups',quiet3?'':TITLE[g]+'!');$('name').textContent=TITLE[g];$('ng3').children[group3]?.focus({preventScroll:true});
 }
 function pickStop(q=group3,quiet3){
  group3=q;const g=game3,[n,,help]=groups(g)[q],got=i=>scores[g]?.[q*PER+i]||0,next=[0,1,2,3,4,5].find(i=>!got(i));
  $('np3').style.setProperty('--c',TINT[q]);$('np3').innerHTML=pose(g,q);
  $('nl3').innerHTML=[0,1,2,3,4,5].map(i=>`<button data-i="${i}" class="${i===next?'next':''}" aria-label="${n} ${i+1}, ${got(i)} of 3 stars"><b>${i+1}</b><span class="nstars">${[0,1,2].map(k=>star3(k<got(i)?'':'off')).join('')}</span></button>`).join('');
  $('nh3').innerHTML=HARD.map(([n],i)=>`<button data-d="${i}" aria-pressed="${i===diff}">${n}</button>`).join('');
  S3.show('nstops');$('name').textContent=n;if(!quiet3)tell3([help],help,false);($('nl3').querySelector('.next')||$('nl3').firstChild).focus({preventScroll:true});
 }
 const start3=i=>{const k=group3*PER+i;if(game3==='freight')plus.yardjobs.start(group3,i);else game(game3,k)};
 $('ng3').onclick=e=>{const b=e.target.closest('button');if(b){wake();plus.knock();pickStop(+b.dataset.q)}};
 $('np3').onclick=()=>{wake();const h=groups(game3)[group3][2];tell3([h],h)};
 $('nl3').onclick=e=>{const b=e.target.closest('button');if(b&&R){wake();start3(+b.dataset.i)}};
 $('nh3').onclick=e=>{const b=e.target.closest('button');if(!b)return;wake();plus.knock();diff=+b.dataset.d;save();pickStop(group3,true);$('nh3').children[diff].focus({preventScroll:true})};
 // Letters and Numbers in More games open the groups. Back goes one step at a time.
 $('nmoreg').addEventListener('click',e=>{const g=e.target.closest('[data-g]')?.dataset.g;if(g!=='abc'&&g!=='num')return;e.stopPropagation();wake();plus.knock();group3=0;pickGroup(g)});
 {const was=$('back').onclick;$('back').onclick=()=>{if(!$('nstops').hidden){wake();plus.knock();pickGroup(game3,true)}else if(!$('ngroups').hidden){wake();plus.knock();S3.show('nmore')}else was()}}
 {const was=home;home=function(){if(playing()&&(mode==='abc'||mode==='num')){game3=mode;group3=grp();pickStop(group3,true)}else if(['freight','yardjobs'].includes(plus.now()?.id)){game3='freight';pickStop(group3,true)}else was()}}
 {const was=$('go').onclick;$('go').onclick=()=>{if(G?.over&&(mode==='abc'||mode==='num')){wake();if(stage%PER===5){const g=mode;game3=g;group3=grp();pickGroup(g,true)}else game(mode,stage+1);return}was()}}
 {const was=card;card=function(...a){was(...a);if(mode==='abc'||mode==='num')$('leave').textContent='Choose a stop'}}
 plus.learn={maker,GROUPS,PIC3,RHYME,TWO3,card3,answer3,tell:tell3,win:win3,pickGroup,pickStop,start:(g,k)=>{game3=g;group3=k/PER|0;start3(k%PER)},star:star3,svg:svg3,stars:starsOf};
 plus.add({id:'learn',name:'More Letters and Numbers'});
}
