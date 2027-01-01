// A browser that opens a file from disk sometimes shows the page an empty memory, and the stars seem gone. So the save is also kept in
// the browser's other store, and put back when that copy is newer.
(()=>{if(/^https?:/.test(location.protocol))return;let L;try{L=localStorage;L.length}catch{return}
const SV='junction-save',N='junction-copy',T='ray-save:',set=Storage.prototype.setItem;let back=0,n=0,t=0,ready=0;
if(String(window.name).startsWith(T)){try{const q=JSON.parse(window.name.slice(T.length));for(const k in q)set.call(L,k,q[k]);back=1}catch{}window.name=''}
const db=new Promise((y,x)=>{const r=indexedDB.open('ray-train-copy',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>y(r.result);r.onerror=()=>x(r.error)});
const get=()=>db.then(d=>new Promise((y,x)=>{const q=d.transaction('k').objectStore('k').get('all');q.onsuccess=()=>y(q.result||null);q.onerror=()=>x(q.error)}));
const copy=()=>{clearTimeout(t);t=0;if(!ready)return;try{const c={};for(let i=0;i<L.length;i++){const k=L.key(i);if(k.startsWith('junction-'))c[k]=L.getItem(k)}if(!c[SV])return;c[N]=String(++n);set.call(L,N,c[N]);db.then(d=>d.transaction('k','readwrite').objectStore('k').put(c,'all')).catch(()=>{})}catch{}};
Storage.prototype.setItem=function(k,v){set.call(this,k,v);if(this===L&&k!==N&&String(k).startsWith('junction-')&&!t)t=setTimeout(copy,250)};
addEventListener('pagehide',()=>t&&copy());document.addEventListener('visibilitychange',()=>document.hidden&&t&&copy());
get().then(c=>{const here=+L.getItem(N)||0,there=c&&+c[N]||0;n=Math.max(here,there);if(c&&c[SV]&&there>here){if(back)return;if(window.RAYON){window.name=T+JSON.stringify(c);location.reload();return}for(const k in c)set.call(L,k,c[k])}ready=1;copy()}).catch(()=>{});
})();
