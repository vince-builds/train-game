/* Tidy-up: "Start fresh" asks first, because one stray tap and one new line used to lose a whole railway.
   To remove for good: delete this file, then build. */
{
 plus.css('#sure2{position:absolute;inset:0;z-index:3;display:grid;place-items:center;padding:12px;background:#2a152088}#sure2>div{display:grid;gap:14px;width:min(560px,100%);padding:18px;border-radius:26px;background:#fff;color:var(--ink);text-align:center}#sure2 h2{font-size:clamp(25px,5vw,34px)}#sure2 .xask{display:flex;gap:12px}#sure2 .xask button{font-size:clamp(19px,4vw,25px);line-height:1.1}#sure2 .yes{background:#5fdc78}');
 const box2=document.createElement('div');box2.id='sure2';box2.hidden=true;box2.setAttribute('role','dialog');box2.setAttribute('aria-label','Start a new railway?');box2.innerHTML='<div><h2>Take this railway away?</h2><div class="xask"><button class="yes">Keep my railway</button><button>Start fresh</button></div></div>';$('build').append(box2);
 const[keep,clear2]=box2.querySelectorAll('button');
 keep.onclick=()=>{wake();plus.good();box2.hidden=true};clear2.onclick=()=>{box2.hidden=true;fresh()};
 $('fresh').onclick=()=>{if(!plus.on('keep')||undo||bare(B))return fresh();wake();box2.hidden=false;talk('Take this railway away?');keep.focus({preventScroll:true})};
 const was=only;only=function(id){box2.hidden=true;was(id)};
 plus.add({id:'keep',tidy:true,name:'Ask before Start fresh',about:'A railway is not cleared by one stray tap'});
}
