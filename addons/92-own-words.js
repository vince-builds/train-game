/* Vince's own extra lines, said at five moments:
   opens     the first time the main menu shows after Play
   hard      after a big finish: a puzzle world, a level, every place found, a new rescue rank, the top railway jobs, or a map on Hard or Expert
   wrong     now and then after a mistake, never twice within a minute
   bedtime   once an evening, on the main menu, from half past seven, after ten minutes of play
   birthday  in place of "opens" on Ray's birthday, once a grown-up has picked the day in Settings. The day stays on this device.
   The recordings are voice/vince/own-opens, own-hard, own-wrong, own-bedtime and own-birthday. A line without one is left out.
   To remove for good: delete this file, then build. */
{
 const KEY9='junction-own',can=w=>!!plus.narrator?.pieces(`Own ${w}.`),was=talk;
 let own={};try{own=JSON.parse(localStorage.getItem(KEY9))||{}}catch{}
 const keep=()=>{try{localStorage.setItem(KEY9,JSON.stringify(own))}catch{}},today=(d=new Date)=>`${d.getMonth()+1}-${d.getDate()}`;
 let opened=false,wrongAt=-1e9,since=0;
 const BIG=/^You finished |every place in the world|^Level complete|^You are now a|^You are a (Chief engineer|Railway boss) now/,WON=/^(You did it|Hooray|Great job|Every train went)/,OOPS=/^(Oops|Not that one|Try again)/;
 talk=function(t){
  if(typeof t==='string'){
   if(!opened&&/What shall we play\?$/.test(t)){opened=true;since=Date.now();const w=own.day===today()&&can('birthday')?'birthday':'opens';if(can(w))return was(`Own ${w}. What shall we play?`)}
   else if((BIG.test(t)||diff>1&&WON.test(t)&&!$('veil').hidden)&&can('hard')&&plus.narrator.pieces(t))return was(t+' Own hard.');
   else if(OOPS.test(t)&&can('wrong')&&plus.narrator.pieces(t)&&Date.now()-wrongAt>6e4){wrongAt=Date.now();return was(t+' Own wrong.')}
  }
  return was(t);
 };
 let tick=5;
 plus.after.push(dt=>{
  if((tick-=dt)>0)return;tick=5;if(!opened||$('nmenu').hidden||document.querySelector('#gift9')||plus.narrator?.playing||Date.now()-since<6e5)return;
  const d=new Date,m=d.getHours()*60+d.getMinutes(),k=today(d);if(m<1170||own.bed===k||!can('bedtime'))return;own.bed=k;keep();was('Own bedtime.');
 });
 // The birthday, in Settings.
 const box9=document.createElement('div');box9.className='slip';box9.id='bday9';box9.style.marginBottom='14px';
 const MON='January,February,March,April,May,June,July,August,September,October,November,December'.split(','),[a9,b9]=(own.day||'0-0').split('-').map(Number);
 box9.innerHTML=`<h3>Birthday</h3><p>On this day, your birthday line plays when the game opens. The date stays on this device.</p><div style="display:flex;gap:10px;margin-top:10px"><select aria-label="Month"><option value="0">Month</option>${MON.map((n,i)=>`<option value="${i+1}" ${i+1===a9?'selected':''}>${n}</option>`).join('')}</select><select aria-label="Day"><option value="0">Day</option>${Array.from({length:31},(_,i)=>`<option value="${i+1}" ${i+1===b9?'selected':''}>${i+1}</option>`).join('')}</select></div>`;
 for(const s of box9.querySelectorAll('select')){s.style.cssText='min-height:52px;flex:1;font:inherit;border-radius:14px;padding:0 12px;border:2px solid #d9c9cd;background:#fff;color:inherit';s.onchange=()=>{const[m,d]=[...box9.querySelectorAll('select')].map(e=>+e.value);if(m&&d)own.day=`${m}-${d}`;else delete own.day;keep()}}
 $('cols').after(box9);
 plus.own={can,get state(){return{opened,own}},late(){since=0}};
}
