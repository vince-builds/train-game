/* Only in the Netlify version: keeps the game on this device, and says so under For grown-ups.
   Nothing here touches the saved game, and nothing ever reloads the page. */
{
 const box2=document.createElement('div');box2.id='offline';box2.innerHTML='<h4 style="margin:18px 0 2px;font-size:20px">Playing without internet</h4><p role="status" style="margin:0"></p>';$('adult').after(box2);
 const tell=t=>{box2.querySelector('p').textContent=t},can='serviceWorker'in navigator&&'caches'in window&&isSecureContext;let failed=false;
 // Ask the device itself whether the whole game is there, rather than trusting that it worked.
 const look2=async()=>{
  if(!can)return tell('This browser cannot save the game, so it needs the internet each time.');
  try{const reg=await navigator.serviceWorker.getRegistration('./'),kept=await caches.match('./',{ignoreVary:true});
   if(reg?.active&&kept)return tell('Saved on this device. The game can be played without internet.')}catch{}
  tell(failed?'Not saved on this device, so it needs the internet. Open the game again with internet to try again.':'Saving the game on this device. Stay online for a minute.');
 };
 if(can){
  const ask=()=>navigator.serviceWorker.getRegistration('./').then(r=>r?.update()).catch(()=>{});
  navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(r=>{
   const watch=w=>w?.addEventListener('statechange',()=>{if(w.state==='redundant'&&!r.active)failed=true;if(w.state==='activated')navigator.storage?.persist?.().catch(()=>{});look2()});
   watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));look2();
  }).catch(()=>{failed=true;look2()});
  // A tablet is often left open for days, so look for a new version when it wakes or gets online.
  addEventListener('online',ask);document.addEventListener('visibilitychange',()=>{if(!document.hidden)ask()});
 }
 {const was=settings;settings=function(){was();look2()}}look2();
}
