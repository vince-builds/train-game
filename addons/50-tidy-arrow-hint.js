/* Tidy-up: on Easy, the arrow that needs a tap glows once the train is a third of the way to it.
   To remove for good: delete this file, rules/hint.blood and rules/hint_tests.blood, then build. */
{
 let shown=-1,for2=0;
 const off=()=>{$('nudge')?.remove();shown=-1;for2=0};
 plus.after.push(dt=>{
  if(!plus.on('arrows')||!G?.run||G.over||diff||!playing()){if(shown>=0)off();return}
  const n=R.yard_hint(mem),i=n===99?-1:G.sw.findIndex(s=>s.i===n);
  if(i<0||i!==shown&&shown>=0){off();if(i<0)return}
  if((for2+=dt)<.5||shown===i&&$('nudge'))return;
  shown=i;const g=document.createElementNS(NS,'g');g.id='nudge';g.setAttribute('pointer-events','none');g.innerHTML='<circle class="ring" r="50" fill="none" stroke="#ffd23f" stroke-width="10"/><circle class="ring" r="60" fill="none" stroke="#fff" stroke-width="5"/>';$('s'+i)?.append(g);
 });
 plus.add({id:'arrows',tidy:true,name:'Glowing arrow',about:'On Easy, the arrow to tap next glows'});
}
