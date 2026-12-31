/* Home: one button, first in the top bar on every screen, that goes straight to the main menu. On the main menu it goes to the start page.
   It leaves a screen the same way as Back does, so the same things are saved. To remove for good: delete this file, then build. */
{
 const b=document.createElement('button');b.id='homeb';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11.500L12 4L21 11.500M6 10V20H18V10M10.500 20V14.500H13.500V20"/></svg>';
 plus.css(`#homeb{flex:none;width:54px;padding:0;background:var(--signal);color:var(--ink)}#homeb:hover{background:#ffdc66}#homeb svg{width:30px;height:30px}.menu #homeb{display:none}header button{flex:none}#steam{pointer-events:none}
@media(max-width:900px){#dusk span,#pause span,#sound span,#gear span{display:none}#name{font-size:25px}#trip{flex:1 1 90px}#rail{min-width:0}}
@media(max-width:640px){header{gap:8px;padding-inline:10px}#homeb,#back,#dusk,#pause,#sound,#gear{width:48px;padding:0}#name{font-size:20px}.n-play #name{display:none}.n-play #trip{flex:1 1 0;min-width:0;flex-direction:column;align-items:flex-start;gap:0;line-height:1.05}.n-play #trip:before{content:attr(data-n);font-size:13px;font-weight:700;white-space:normal}}`);
 document.querySelector('header').prepend(b);
 const name4=()=>b.setAttribute('aria-label',$('nmenu')&&!$('nmenu').hidden?'Start page':'Main menu');
 b.onclick=()=>{wake();plus.knock();if(!$('nmenu').hidden){menu();$('play').focus({preventScroll:true});return}if(!$('shop').hidden){$('shop').hidden=true;thumbs()}plus.screens2.menu()};
 // In a round on a phone, the name of the stop is above the count, to make room.
 {const was=play;play=function(...a){was(...a);$('trip').dataset.n=$('name').textContent;document.body.classList.add('n-play')}}
 {const was=only;only=function(id){document.body.classList.remove('n-play');was(id);name4()}}name4();
}