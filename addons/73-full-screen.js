/* Full screen. On a tablet or phone, Play fills the whole screen. A button in the top bar of the main menu turns it on and off,
   and what was chosen is remembered on this device. Where the browser cannot do it (an iPhone, or a page inside another page that
   does not allow it) there is no button and nothing changes. To remove for good: delete this file, then build. */
{
 const D=document,E=D.documentElement,ask=E.requestFullscreen||E.webkitRequestFullscreen,stop=D.exitFullscreen||D.webkitExitFullscreen,can=!!(ask&&stop&&(D.fullscreenEnabled||D.webkitFullscreenEnabled));
 // Opened from the Home Screen it can fill the screen already. This is only true at the start if nobody has asked yet.
 if(can&&!matchMedia('(display-mode: fullscreen)').matches){
  const now=()=>D.fullscreenElement||D.webkitFullscreenElement,keep=v=>{try{localStorage.setItem('junction-full',v)}catch{}},want=()=>{try{const v=localStorage.getItem('junction-full');return v?v==='1':matchMedia('(pointer: coarse)').matches}catch{return matchMedia('(pointer: coarse)').matches}};
  const go=async()=>{try{await ask.call(E,{navigationUI:'hide'});return true}catch{return false}};
  const b=D.createElement('button');b.id='fullb';b.className='lobby';
  const draw=()=>{const on=!!now();b.setAttribute('aria-label',on?'Leave full screen':'Full screen');b.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${on?'M9 4V9H4M15 4V9H20M9 20V15H4M15 20V15H20':'M4 9V4H9M20 9V4H15M4 15V20H9M20 15V20H15'}"/></svg>`};
  plus.css('#fullb{flex:none;width:54px;padding:0}@media(max-width:640px){#fullb{width:48px}}');
  $('gear').before(b);draw();
  b.onclick=async()=>{wake();plus.knock();if(now()){keep('0');try{await stop.call(D)}catch{}}else if(await go())keep('1');else b.remove()};
  for(const e of['fullscreenchange','webkitfullscreenchange'])D.addEventListener(e,draw);
  // Asked before anything else, while the tap still counts. If it is refused, the game simply goes on.
  $('play').addEventListener('click',()=>{if(want()&&!now())go()},true);
 }
}
