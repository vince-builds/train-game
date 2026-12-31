/* Tidy-up: two buttons shared one name, so "Start again" on the pause card did nothing, and "More repairs"
   in the garage jumped into a map. Each now does what it says. To remove for good: delete this file, then build. */
{
 const card2=document.querySelector('#card #again'),fix2=document.querySelector('#afters #again'),was=[card2.onclick,fix2.onclick];
 const restart=()=>{wake();mode?game(mode,stage):play(lv)},repair=()=>{wake();const had=fixList().map(j=>j.k);repairs[mine]=mixUp(Object.keys(JOBS).filter(k=>!had.includes(k))).slice(0,3).map(start2);garage();$('shop').scrollTop=innerHeight<520?$('garage').offsetTop-8:0;talk(JOBS[jobNow().k].say[0])};
 plus.add({id:'again',tidy:true,name:'Start again works',about:'Start again and More repairs do what they say',set:on=>{card2.onclick=on?restart:was[0];fix2.onclick=on?repair:was[1]}});
}
