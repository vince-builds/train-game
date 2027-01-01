/* The land of a map reaches far past the edges of the screen, so that no shape of screen shows an end. All of it was drawn again in
   every frame, also the trees and waving animals nobody can see, and that made slow tablets stutter. Here the things that are off
   the screen are left out until the screen changes. What can be seen is the same.
   To remove for good: delete this file, then build. */
{
 const EDGE=60;let wait6=0;
 plus.css('#land>.far{display:none}');
 function trim6(){
  const all=[...$('land')?.children||[]].filter(e=>e.firstElementChild?.classList.contains('toy'));if(!all.length)return;
  for(const e of all)e.classList.remove('far');
  const box6=all.map(e=>e.getBoundingClientRect());all.forEach((e,i)=>{const b=box6[i];if(b.right<-EDGE||b.left>innerWidth+EDGE||b.bottom<-EDGE||b.top>innerHeight+EDGE)e.classList.add('far')});
 }
 {const was=draw;draw=function(){was();trim6()}}
 // Turned, or a different size. At once when it grows, so that there is never a bare edge.
 const again6=()=>{for(const e of document.querySelectorAll('#land>.far'))e.classList.remove('far');clearTimeout(wait6);wait6=setTimeout(()=>{if(G)trim6()},200)};
 addEventListener('resize',again6);new ResizeObserver(again6).observe($('yard'));
 plus.smooth={trim:trim6};
}