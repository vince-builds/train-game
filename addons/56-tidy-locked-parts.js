/* Tidy-up: tapping a train part that is still locked says how many more stars it needs.
   To remove for good: delete this file, then build. */
{
 const was=$('tiles').onclick;$('tiles').onclick=e=>{was(e);const b=e.target.closest('button');if(!b||!plus.on('locked'))return;
  const[p,,names]=PARTS[part],i=+b.dataset.n,n=cost(p,i)-earned();if(cost(p,i)&&(n>0||lockWords(p,i))){const t=lockWords(p,i)?lockWords(p,i)+'!':`Win ${n} more ${n===1?'star':'stars'} to get this one!`;$('next').textContent=t;talk(t);if(!calm.matches)$('next').animate([{scale:1},{scale:1.12},{scale:1}],{duration:300})}};
 plus.add({id:'locked',tidy:true,name:'Locked parts explain',about:'A locked train part says how many stars it needs'});
}
