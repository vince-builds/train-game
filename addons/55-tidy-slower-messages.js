/* Tidy-up: messages stay long enough for a new reader. To remove for good: delete this file, then build. */
{
 const was=say;say=function(t){was(t);if(!plus.on('slow'))return;clearTimeout(noteT);noteT=setTimeout(()=>$('note').classList.remove('on'),Math.max(3600,t.length*120))};
 plus.add({id:'slow',tidy:true,name:'Messages stay longer',about:'More time to read what the game says'});
}
