/* Tidy-up: on the Maps page, the next stop to play glows. To remove for good: delete this file, then build. */
{
 plus.css('.stops .nextup{background:var(--signal);animation:beat 1.1s ease-in-out infinite;box-shadow:0 0 0 4px var(--ink)}');
 const was=home;home=function(){was();if(!plus.on('next'))return;for(let l=0;l<LEVELS;l++)if(l%4<3&&!won[diff][l]){const b=$('maps').querySelector(`[data-l="${l}"]`);if(b){b.classList.add('nextup');b.setAttribute('aria-label',`${b.getAttribute('aria-label')}. Play this one next`)}break}};
 plus.add({id:'next',tidy:true,name:'Next stop glows',about:'The Maps page shows which stop to play next',set:()=>{if(!$('home').hidden)home()}});
}
