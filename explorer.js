(()=>{var cf=0,ph=1,hf=2;var As=1,uf=2,vr=3,ps=0,An=1,zn=2,Rs=0,yr=1,mh=2,gh=3,xh=4,ff=5;var Cs=100,df=101,pf=102,mf=103,gf=104,xf=200,_f=201,vf=202,yf=203,_h=204,vh=205,Mf=206,Sf=207,bf=208,Ef=209,wf=210,Tf=211,Af=212,Rf=213,Cf=214,Oo=0,Bo=1,zo=2,sr=3,ko=4,Go=5,Ho=6,Vo=7,xl=0,If=1,Pf=2,Ii=0,yh=1,Mh=2,Sh=3,Da=4,bh=5,Eh=6,wh=7;var Th=300,Is=301,Mr=302,_l=303,vl=304,rr=1e3,wi=1001,Wo=1002,Sn=1003,Lf=1004;var Ua=1005;var Fn=1006,yl=1007;var Ji=1008;var Gn=1009,Ah=1010,Rh=1011,Sr=1012,Ml=1013,xi=1014,oi=1015,_i=1016,Sl=1017,bl=1018,Ps=1020,Ch=35902,Ih=35899,Ph=1021,Lh=1022,vi=1023,Xi=1026,$i=1027,El=1028,wl=1029,ms=1030,Tl=1031;var Al=1033,Fa=33776,Oa=33777,Ba=33778,za=33779,Rl=35840,Cl=35841,Il=35842,Pl=35843,Ll=36196,Nl=37492,Dl=37496,Ul=37488,Fl=37489,ka=37490,Ol=37491,Bl=37808,zl=37809,kl=37810,Gl=37811,Hl=37812,Vl=37813,Wl=37814,Xl=37815,ql=37816,Yl=37817,Zl=37818,Jl=37819,$l=37820,Kl=37821,Ql=36492,jl=36494,tc=36495,ec=36283,nc=36284,Ga=36285,ic=36286;var ia=2300,Xo=2301,Uo=2302,nh=2303,ih=2400,sh=2401,rh=2402;var Nf=3200;var Ha=0,Df=1,Ki="",Ln="srgb",sa="srgb-linear",ra="linear",Ye="srgb";var Fo=7680;var Uf=519,Ff=512,Of=513,Bf=514,Nh=515,zf=516,kf=517,Dh=518,Uh=519,Gf=35044;var Fh="300 es",ni=2e3,ar=2001;function rp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function aa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hf(){let i=aa("canvas");return i.style.display="block",i}var Pu={},or=null;function Oh(...i){let t="THREE."+i.shift();or?or("log",t,...i):console.log(t,...i)}function Vf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function pe(...i){i=Vf(i);let t="THREE."+i.shift();if(or)or("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=Vf(i);let t="THREE."+i.shift();if(or)or("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ta(...i){let t=i.join(" ");t in Pu||(Pu[t]=!0,pe(...i))}function Wf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Xf={[Oo]:Oo,[zo]:Ho,[ko]:ko,[sr]:Go,[Bo]:Bo,[Ho]:zo,[Vo]:Vo,[Go]:sr},Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pc=Math.PI/180,qo=180/Math.PI;function br(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]).toLowerCase()}function Ne(i,t,e){return Math.max(t,Math.min(e,i))}function op(i,t){return(i%t+t)%t}function Lc(i,t,e){return(1-e)*i+e*t}function qf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function lp(i,t){if(t.constructor===Float32Array)return i;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function cp(i,t){if(t.constructor===Float32Array)return i;let e=Bh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var zt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let u=n[s+0],h=n[s+1],p=n[s+2],x=n[s+3],m=r[a+0],g=r[a+1],S=r[a+2],C=r[a+3];if(x!==C||u!==m||h!==g||p!==S){let y=u*m+h*g+p*S+x*C;y<0&&(m=-m,g=-g,S=-S,C=-C,y=-y);let v=1-o;if(y<.9995){let c=Math.acos(y),P=Math.sin(c);v=Math.sin(v*c)/P,o=Math.sin(o*c)/P,u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,x=x*v+C*o}else{u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,x=x*v+C*o;let c=1/Math.sqrt(u*u+h*h+p*p+x*x);u*=c,h*=c,p*=c,x*=c}}t[e]=u,t[e+1]=h,t[e+2]=p,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],u=n[s+1],h=n[s+2],p=n[s+3],x=r[a],m=r[a+1],g=r[a+2],S=r[a+3];return t[e]=o*S+p*x+u*g-h*m,t[e+1]=u*S+p*m+h*x-o*g,t[e+2]=h*S+p*g+o*m-u*x,t[e+3]=p*S-o*x-u*m-h*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,u=Math.sin,h=o(n/2),p=o(s/2),x=o(r/2),m=u(n/2),g=u(s/2),S=u(r/2);switch(a){case"XYZ":this._x=m*p*x+h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x-m*g*S;break;case"YXZ":this._x=m*p*x+h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x+m*g*S;break;case"ZXY":this._x=m*p*x-h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x-m*g*S;break;case"ZYX":this._x=m*p*x-h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x+m*g*S;break;case"YZX":this._x=m*p*x+h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x-m*g*S;break;case"XZY":this._x=m*p*x-h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x+m*g*S;break;default:pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],u=e[9],h=e[2],p=e[6],x=e[10],m=n+o+x;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(p-u)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>x){let g=2*Math.sqrt(1+n-o-x);this._w=(p-u)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>x){let g=2*Math.sqrt(1+o-n-x);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(u+p)/g}else{let g=2*Math.sqrt(1+x-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(u+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,u=e._y,h=e._z,p=e._w;return this._x=n*p+a*o+s*h-r*u,this._y=s*p+a*u+r*o-n*h,this._z=r*p+a*h+n*u-s*o,this._w=a*p-n*o-s*u-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let u=1-e;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);u=Math.sin(u*h)/p,e=Math.sin(e*h)/p,this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this._onChangeCallback()}else this._x=this._x*u+n*e,this._y=this._y*u+s*e,this._z=this._z*u+r*e,this._w=this._w*u+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Lu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Lu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,u=t.w,h=2*(a*s-o*n),p=2*(o*e-r*s),x=2*(r*n-a*e);return this.x=e+u*h+a*x-o*p,this.y=n+u*p+o*h-r*x,this.z=s+u*x+r*p-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,u=e.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Nc.copy(this).projectOnVector(t),this.sub(Nc)}reflect(t){return this.sub(Nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Nc=new q,Lu=new kn,ve=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,u,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,u,h)}set(t,e,n,s,r,a,o,u,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],u=n[6],h=n[1],p=n[4],x=n[7],m=n[2],g=n[5],S=n[8],C=s[0],y=s[3],v=s[6],c=s[1],P=s[4],M=s[7],w=s[2],T=s[5],_=s[8];return r[0]=a*C+o*c+u*w,r[3]=a*y+o*P+u*T,r[6]=a*v+o*M+u*_,r[1]=h*C+p*c+x*w,r[4]=h*y+p*P+x*T,r[7]=h*v+p*M+x*_,r[2]=m*C+g*c+S*w,r[5]=m*y+g*P+S*T,r[8]=m*v+g*M+S*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],h=t[7],p=t[8];return e*a*p-e*o*h-n*r*p+n*o*u+s*r*h-s*a*u}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],h=t[7],p=t[8],x=p*a-o*h,m=o*u-p*r,g=h*r-a*u,S=e*x+n*m+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/S;return t[0]=x*C,t[1]=(s*h-p*n)*C,t[2]=(o*n-s*a)*C,t[3]=m*C,t[4]=(p*e-s*u)*C,t[5]=(s*r-o*e)*C,t[6]=g*C,t[7]=(n*u-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*o)+a+t,-s*h,s*u,-s*(-h*a+u*o)+o+e,0,0,1),this}scale(t,e){return ta("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dc.makeScale(t,e)),this}rotate(t){return ta("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dc.makeRotation(-t)),this}translate(t,e){return ta("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Dc=new ve,Nu=new ve().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Du=new ve().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hp(){let i={enabled:!0,workingColorSpace:sa,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ye&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ye&&(s.r=ir(s.r),s.g=ir(s.g),s.b=ir(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ki?ra:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[sa]:{primaries:t,whitePoint:n,transfer:ra,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:Ye,toXYZ:Nu,fromXYZ:Du,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var De=hp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Vs,Yo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Vs===void 0&&(Vs=aa("canvas")),Vs.width=t.width,Vs.height=t.height;let s=Vs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Vs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=aa("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Wi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},up=0,lr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=br(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Uc(s[a].image)):r.push(Uc(s[a]))}else r=Uc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Uc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Yo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(pe("Texture: Unable to serialize Texture."),{})}var fp=0,Fc=new q,On=class i extends Ai{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=Fn,a=Ji,o=vi,u=Gn,h=i.DEFAULT_ANISOTROPY,p=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fp++}),this.uuid=br(),this.name="",this.source=new lr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=u,this.offset=new zt(0,0),this.repeat=new zt(1,1),this.center=new zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ve,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Fc).x}get height(){return this.source.getSize(Fc).y}get depth(){return this.source.getSize(Fc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){pe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Th)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rr:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case Wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rr:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case Wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Th;On.DEFAULT_ANISOTROPY=1;var en=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,u=t.elements,h=u[0],p=u[4],x=u[8],m=u[1],g=u[5],S=u[9],C=u[2],y=u[6],v=u[10];if(Math.abs(p-m)<.01&&Math.abs(x-C)<.01&&Math.abs(S-y)<.01){if(Math.abs(p+m)<.1&&Math.abs(x+C)<.1&&Math.abs(S+y)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,M=(g+1)/2,w=(v+1)/2,T=(p+m)/4,_=(x+C)/4,I=(S+y)/4;return P>M&&P>w?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=_/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=T/s,r=I/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=_/r,s=I/r),this.set(n,s,r,e),this}let c=Math.sqrt((y-S)*(y-S)+(x-C)*(x-C)+(m-p)*(m-p));return Math.abs(c)<.001&&(c=1),this.x=(y-S)/c,this.y=(x-C)/c,this.z=(m-p)/c,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ne(this.x,t.x,e.x),this.y=Ne(this.y,t.y,e.y),this.z=Ne(this.z,t.z,e.z),this.w=Ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ne(this.x,t,e),this.y=Ne(this.y,t,e),this.z=Ne(this.z,t,e),this.w=Ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Zo=class extends Ai{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new en(0,0,t,e),this.scissorTest=!1,this.viewport=new en(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new On({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new lr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bn=class extends Zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},oa=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Jo=class extends On{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Sn,this.minFilter=Sn,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var We=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,u,h,p,x,m,g,S,C,y){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,u,h,p,x,m,g,S,C,y)}set(t,e,n,s,r,a,o,u,h,p,x,m,g,S,C,y){let v=this.elements;return v[0]=t,v[4]=e,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=u,v[2]=h,v[6]=p,v[10]=x,v[14]=m,v[3]=g,v[7]=S,v[11]=C,v[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ws.setFromMatrixColumn(t,0).length(),r=1/Ws.setFromMatrixColumn(t,1).length(),a=1/Ws.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let m=a*p,g=a*x,S=o*p,C=o*x;e[0]=u*p,e[4]=-u*x,e[8]=h,e[1]=g+S*h,e[5]=m-C*h,e[9]=-o*u,e[2]=C-m*h,e[6]=S+g*h,e[10]=a*u}else if(t.order==="YXZ"){let m=u*p,g=u*x,S=h*p,C=h*x;e[0]=m+C*o,e[4]=S*o-g,e[8]=a*h,e[1]=a*x,e[5]=a*p,e[9]=-o,e[2]=g*o-S,e[6]=C+m*o,e[10]=a*u}else if(t.order==="ZXY"){let m=u*p,g=u*x,S=h*p,C=h*x;e[0]=m-C*o,e[4]=-a*x,e[8]=S+g*o,e[1]=g+S*o,e[5]=a*p,e[9]=C-m*o,e[2]=-a*h,e[6]=o,e[10]=a*u}else if(t.order==="ZYX"){let m=a*p,g=a*x,S=o*p,C=o*x;e[0]=u*p,e[4]=S*h-g,e[8]=m*h+C,e[1]=u*x,e[5]=C*h+m,e[9]=g*h-S,e[2]=-h,e[6]=o*u,e[10]=a*u}else if(t.order==="YZX"){let m=a*u,g=a*h,S=o*u,C=o*h;e[0]=u*p,e[4]=C-m*x,e[8]=S*x+g,e[1]=x,e[5]=a*p,e[9]=-o*p,e[2]=-h*p,e[6]=g*x+S,e[10]=m-C*x}else if(t.order==="XZY"){let m=a*u,g=a*h,S=o*u,C=o*h;e[0]=u*p,e[4]=-x,e[8]=h*p,e[1]=m*x+C,e[5]=a*p,e[9]=g*x-S,e[2]=S*x-g,e[6]=o*p,e[10]=C*x+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(dp,t,pp)}lookAt(t,e,n){let s=this.elements;return Xn.subVectors(t,e),Xn.lengthSq()===0&&(Xn.z=1),Xn.normalize(),ts.crossVectors(n,Xn),ts.lengthSq()===0&&(Math.abs(n.z)===1?Xn.x+=1e-4:Xn.z+=1e-4,Xn.normalize(),ts.crossVectors(n,Xn)),ts.normalize(),uo.crossVectors(Xn,ts),s[0]=ts.x,s[4]=uo.x,s[8]=Xn.x,s[1]=ts.y,s[5]=uo.y,s[9]=Xn.y,s[2]=ts.z,s[6]=uo.z,s[10]=Xn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],u=n[8],h=n[12],p=n[1],x=n[5],m=n[9],g=n[13],S=n[2],C=n[6],y=n[10],v=n[14],c=n[3],P=n[7],M=n[11],w=n[15],T=s[0],_=s[4],I=s[8],X=s[12],F=s[1],B=s[5],J=s[9],rt=s[13],z=s[2],nt=s[6],ot=s[10],it=s[14],Rt=s[3],at=s[7],xt=s[11],St=s[15];return r[0]=a*T+o*F+u*z+h*Rt,r[4]=a*_+o*B+u*nt+h*at,r[8]=a*I+o*J+u*ot+h*xt,r[12]=a*X+o*rt+u*it+h*St,r[1]=p*T+x*F+m*z+g*Rt,r[5]=p*_+x*B+m*nt+g*at,r[9]=p*I+x*J+m*ot+g*xt,r[13]=p*X+x*rt+m*it+g*St,r[2]=S*T+C*F+y*z+v*Rt,r[6]=S*_+C*B+y*nt+v*at,r[10]=S*I+C*J+y*ot+v*xt,r[14]=S*X+C*rt+y*it+v*St,r[3]=c*T+P*F+M*z+w*Rt,r[7]=c*_+P*B+M*nt+w*at,r[11]=c*I+P*J+M*ot+w*xt,r[15]=c*X+P*rt+M*it+w*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],u=t[9],h=t[13],p=t[2],x=t[6],m=t[10],g=t[14],S=t[3],C=t[7],y=t[11],v=t[15],c=u*g-h*m,P=o*g-h*x,M=o*m-u*x,w=a*g-h*p,T=a*m-u*p,_=a*x-o*p;return e*(C*c-y*P+v*M)-n*(S*c-y*w+v*T)+s*(S*P-C*w+v*_)-r*(S*M-C*T+y*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],u=t[2],h=t[6],p=t[10];return e*(a*p-o*h)-n*(r*p-o*u)+s*(r*h-a*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],u=t[6],h=t[7],p=t[8],x=t[9],m=t[10],g=t[11],S=t[12],C=t[13],y=t[14],v=t[15],c=e*o-n*a,P=e*u-s*a,M=e*h-r*a,w=n*u-s*o,T=n*h-r*o,_=s*h-r*u,I=p*C-x*S,X=p*y-m*S,F=p*v-g*S,B=x*y-m*C,J=x*v-g*C,rt=m*v-g*y,z=c*rt-P*J+M*B+w*F-T*X+_*I;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let nt=1/z;return t[0]=(o*rt-u*J+h*B)*nt,t[1]=(s*J-n*rt-r*B)*nt,t[2]=(C*_-y*T+v*w)*nt,t[3]=(m*T-x*_-g*w)*nt,t[4]=(u*F-a*rt-h*X)*nt,t[5]=(e*rt-s*F+r*X)*nt,t[6]=(y*M-S*_-v*P)*nt,t[7]=(p*_-m*M+g*P)*nt,t[8]=(a*J-o*F+h*I)*nt,t[9]=(n*F-e*J-r*I)*nt,t[10]=(S*T-C*M+v*c)*nt,t[11]=(x*M-p*T-g*c)*nt,t[12]=(o*X-a*B-u*I)*nt,t[13]=(e*B-n*X+s*I)*nt,t[14]=(C*P-S*w-y*c)*nt,t[15]=(p*w-x*P+m*c)*nt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,u=t.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*u,h*u+s*o,0,h*o+s*u,p*o+n,p*u-s*a,0,h*u-s*o,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,u=e._w,h=r+r,p=a+a,x=o+o,m=r*h,g=r*p,S=r*x,C=a*p,y=a*x,v=o*x,c=u*h,P=u*p,M=u*x,w=n.x,T=n.y,_=n.z;return s[0]=(1-(C+v))*w,s[1]=(g+M)*w,s[2]=(S-P)*w,s[3]=0,s[4]=(g-M)*T,s[5]=(1-(m+v))*T,s[6]=(y+c)*T,s[7]=0,s[8]=(S+P)*_,s[9]=(y-c)*_,s[10]=(1-(m+C))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ws.set(s[0],s[1],s[2]).length(),o=Ws.set(s[4],s[5],s[6]).length(),u=Ws.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let h=1/a,p=1/o,x=1/u;return fi.elements[0]*=h,fi.elements[1]*=h,fi.elements[2]*=h,fi.elements[4]*=p,fi.elements[5]*=p,fi.elements[6]*=p,fi.elements[8]*=x,fi.elements[9]*=x,fi.elements[10]*=x,e.setFromRotationMatrix(fi),n.x=a,n.y=o,n.z=u,this}makePerspective(t,e,n,s,r,a,o=ni,u=!1){let h=this.elements,p=2*r/(e-t),x=2*r/(n-s),m=(e+t)/(e-t),g=(n+s)/(n-s),S,C;if(u)S=r/(a-r),C=a*r/(a-r);else if(o===ni)S=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(o===ar)S=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=ni,u=!1){let h=this.elements,p=2/(e-t),x=2/(n-s),m=-(e+t)/(e-t),g=-(n+s)/(n-s),S,C;if(u)S=1/(a-r),C=a/(a-r);else if(o===ni)S=-2/(a-r),C=-(a+r)/(a-r);else if(o===ar)S=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=S,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ws=new q,fi=new We,dp=new q(0,0,0),pp=new q(1,1,1),ts=new q,uo=new q,Xn=new q,Uu=new We,Fu=new kn,ii=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],u=s[1],h=s[5],p=s[9],x=s[2],m=s[6],g=s[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Ne(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Uu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Uu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fu.setFromEuler(this),this.setFromQuaternion(Fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ii.DEFAULT_ORDER="XYZ";var la=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},mp=0,Ou=new q,Xs=new kn,zi=new We,fo=new q,Yr=new q,gp=new q,xp=new kn,Bu=new q(1,0,0),zu=new q(0,1,0),ku=new q(0,0,1),Gu={type:"added"},_p={type:"removed"},qs={type:"childadded",child:null},Oc={type:"childremoved",child:null},bn=class i extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:mp++}),this.uuid=br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new q,e=new ii,n=new kn,s=new q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ve}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new la,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(Bu,t)}rotateY(t){return this.rotateOnAxis(zu,t)}rotateZ(t){return this.rotateOnAxis(ku,t)}translateOnAxis(t,e){return Ou.copy(t).applyQuaternion(this.quaternion),this.position.add(Ou.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bu,t)}translateY(t){return this.translateOnAxis(zu,t)}translateZ(t){return this.translateOnAxis(ku,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?fo.copy(t):fo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(Yr,fo,this.up):zi.lookAt(fo,Yr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(zi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),qs.child=t,this.dispatchEvent(qs),qs.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(_p),Oc.child=t,this.dispatchEvent(Oc),Oc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),qs.child=t,this.dispatchEvent(qs),qs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,t,gp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,xp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(t)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let x=u[h];r(t.shapes,x)}else r(t.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,h=this.material.length;u<h;u++)o.push(r(t.materials,this.material[u]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(t.animations,u))}}if(e){let o=a(t.geometries),u=a(t.materials),h=a(t.textures),p=a(t.images),x=a(t.shapes),m=a(t.skeletons),g=a(t.animations),S=a(t.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),x.length>0&&(n.shapes=x),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let u=[];for(let h in o){let p=o[h];delete p.metadata,u.push(p)}return u}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};bn.DEFAULT_UP=new q(0,1,0);bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},vp={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let y=e.getJointPose(C,n),v=this._getHandJoint(h,C);y!==null&&(v.matrix.fromArray(y.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=y.radius),v.visible=y!==null}let p=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],m=p.position.distanceTo(x.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else u!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vp)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Yf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},es={h:0,s:0,l:0},po={h:0,s:0,l:0};function Bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var de=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=op(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Bc(a,r,t+1/3),this.g=Bc(a,r,t),this.b=Bc(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&pe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:pe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);pe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=Yf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):pe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return De.workingToColorSpace(Pn.copy(this),t),Math.round(Ne(Pn.r*255,0,255))*65536+Math.round(Ne(Pn.g*255,0,255))*256+Math.round(Ne(Pn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(Pn.copy(this),e);let n=Pn.r,s=Pn.g,r=Pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,h,p=(o+a)/2;if(o===a)u=0,h=0;else{let x=a-o;switch(h=p<=.5?x/(a+o):x/(2-a-o),a){case n:u=(s-r)/x+(s<r?6:0);break;case s:u=(r-n)/x+2;break;case r:u=(n-s)/x+4;break}u/=6}return t.h=u,t.s=h,t.l=p,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(Pn.copy(this),e),t.r=Pn.r,t.g=Pn.g,t.b=Pn.b,t}getStyle(t=Ln){De.workingToColorSpace(Pn.copy(this),t);let e=Pn.r,n=Pn.g,s=Pn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(es),this.setHSL(es.h+t,es.s+e,es.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(es),t.getHSL(po);let n=Lc(es.h,po.h,e),s=Lc(es.s,po.s,e),r=Lc(es.l,po.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new de;de.NAMES=Yf;var ca=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new de(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},as=class extends bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ii,this.environmentIntensity=1,this.environmentRotation=new ii,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},di=new q,ki=new q,zc=new q,Gi=new q,Ys=new q,Zs=new q,Hu=new q,kc=new q,Gc=new q,Hc=new q,Vc=new en,Wc=new en,Xc=new en,rs=class i{constructor(t=new q,e=new q,n=new q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),di.subVectors(t,e),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){di.subVectors(s,e),ki.subVectors(n,e),zc.subVectors(t,e);let a=di.dot(di),o=di.dot(ki),u=di.dot(zc),h=ki.dot(ki),p=ki.dot(zc),x=a*h-o*o;if(x===0)return r.set(0,0,0),null;let m=1/x,g=(h*u-o*p)*m,S=(a*p-o*u)*m;return r.set(1-g-S,S,g)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,a,o,u){return this.getBarycoord(t,e,n,s,Gi)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Gi.x),u.addScaledVector(a,Gi.y),u.addScaledVector(o,Gi.z),u)}static getInterpolatedAttribute(t,e,n,s,r,a){return Vc.setScalar(0),Wc.setScalar(0),Xc.setScalar(0),Vc.fromBufferAttribute(t,e),Wc.fromBufferAttribute(t,n),Xc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Vc,r.x),a.addScaledVector(Wc,r.y),a.addScaledVector(Xc,r.z),a}static isFrontFacing(t,e,n,s){return di.subVectors(n,e),ki.subVectors(t,e),di.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),di.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),Zs.subVectors(r,n),kc.subVectors(t,n);let u=Ys.dot(kc),h=Zs.dot(kc);if(u<=0&&h<=0)return e.copy(n);Gc.subVectors(t,s);let p=Ys.dot(Gc),x=Zs.dot(Gc);if(p>=0&&x<=p)return e.copy(s);let m=u*x-p*h;if(m<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),e.copy(n).addScaledVector(Ys,a);Hc.subVectors(t,r);let g=Ys.dot(Hc),S=Zs.dot(Hc);if(S>=0&&g<=S)return e.copy(r);let C=g*h-u*S;if(C<=0&&h>=0&&S<=0)return o=h/(h-S),e.copy(n).addScaledVector(Zs,o);let y=p*S-g*x;if(y<=0&&x-p>=0&&g-S>=0)return Hu.subVectors(r,s),o=(x-p)/(x-p+(g-S)),e.copy(s).addScaledVector(Hu,o);let v=1/(y+C+m);return a=C*v,o=m*v,e.copy(n).addScaledVector(Ys,a).addScaledVector(Zs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},si=class{constructor(t=new q(1/0,1/0,1/0),e=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(t.matrixWorld),this.expandByPoint(pi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mo.copy(n.boundingBox)),mo.applyMatrix4(t.matrixWorld),this.union(mo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pi),pi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zr),go.subVectors(this.max,Zr),Js.subVectors(t.a,Zr),$s.subVectors(t.b,Zr),Ks.subVectors(t.c,Zr),ns.subVectors($s,Js),is.subVectors(Ks,$s),Ms.subVectors(Js,Ks);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ms.z,Ms.y,ns.z,0,-ns.x,is.z,0,-is.x,Ms.z,0,-Ms.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ms.y,Ms.x,0];return!qc(e,Js,$s,Ks,go)||(e=[1,0,0,0,1,0,0,0,1],!qc(e,Js,$s,Ks,go))?!1:(xo.crossVectors(ns,is),e=[xo.x,xo.y,xo.z],qc(e,Js,$s,Ks,go))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Hi=[new q,new q,new q,new q,new q,new q,new q,new q],pi=new q,mo=new si,Js=new q,$s=new q,Ks=new q,ns=new q,is=new q,Ms=new q,Zr=new q,go=new q,xo=new q,Ss=new q;function qc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),u=t.dot(Ss),h=e.dot(Ss),p=n.dot(Ss);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>o)return!1}return!0}var un=new q,_o=new zt,yp=0,Tn=class extends Ai{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gf,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Bh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_o.fromBufferAttribute(this,e),_o.applyMatrix3(t),this.setXY(e,_o.x,_o.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):lp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):cp(t,this.array)}};var ha=class extends Tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ua=class extends Tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends Tn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Mp=new si,Jr=new q,Yc=new q,os=class{constructor(t=new q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Mp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Jr.subVectors(t,this.center);let e=Jr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Jr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Jr.copy(t.center).add(Yc)),this.expandByPoint(Jr.copy(t.center).sub(Yc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Sp=0,ei=new We,Zc=new bn,Qs=new q,qn=new si,$r=new si,Mn=new q,fn=class i extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(rp(t)?ua:ha)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ve().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ei.makeRotationFromQuaternion(t),this.applyMatrix4(ei),this}rotateX(t){return ei.makeRotationX(t),this.applyMatrix4(ei),this}rotateY(t){return ei.makeRotationY(t),this.applyMatrix4(ei),this}rotateZ(t){return ei.makeRotationZ(t),this.applyMatrix4(ei),this}translate(t,e,n){return ei.makeTranslation(t,e,n),this.applyMatrix4(ei),this}scale(t,e,n){return ei.makeScale(t,e,n),this.applyMatrix4(ei),this}lookAt(t){return Zc.lookAt(t),Zc.updateMatrix(),this.applyMatrix4(Zc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];qn.setFromBufferAttribute(r),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,qn.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,qn.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(qn.min),this.boundingBox.expandByPoint(qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new os);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(t){let n=this.boundingSphere.center;if(qn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$r.setFromBufferAttribute(o),this.morphTargetsRelative?(Mn.addVectors(qn.min,$r.min),qn.expandByPoint(Mn),Mn.addVectors(qn.max,$r.max),qn.expandByPoint(Mn)):(qn.expandByPoint($r.min),qn.expandByPoint($r.max))}qn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],u=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Mn.fromBufferAttribute(o,h),u&&(Qs.fromBufferAttribute(t,h),Mn.add(Qs)),s=Math.max(s,n.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],u=[],h=new Uint8Array(n.count);for(let X=0;X<n.count;X++)o[X]=new q,u[X]=new q;let p=new q,x=new q,m=new q,g=new zt,S=new zt,C=new zt,y=new q,v=new q;function c(X,F,B){h[X]=h[F]=h[B]=1,p.fromBufferAttribute(n,X),x.fromBufferAttribute(n,F),m.fromBufferAttribute(n,B),g.fromBufferAttribute(r,X),S.fromBufferAttribute(r,F),C.fromBufferAttribute(r,B),x.sub(p),m.sub(p),S.sub(g),C.sub(g);let J=1/(S.x*C.y-C.x*S.y);isFinite(J)&&(y.copy(x).multiplyScalar(C.y).addScaledVector(m,-S.y).multiplyScalar(J),v.copy(m).multiplyScalar(S.x).addScaledVector(x,-C.x).multiplyScalar(J),o[X].add(y),o[F].add(y),o[B].add(y),u[X].add(v),u[F].add(v),u[B].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let X=0,F=P.length;X<F;++X){let B=P[X],J=B.start,rt=B.count;for(let z=J,nt=J+rt;z<nt;z+=3)c(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new q,w=new q,T=new q,_=new q;function I(X){T.fromBufferAttribute(s,X),_.copy(T);let F=o[X];M.copy(F),M.sub(T.multiplyScalar(T.dot(F))).normalize(),w.crossVectors(_,F);let J=w.dot(u[X])<0?-1:1;a.setXYZW(X,M.x,M.y,M.z,J)}for(let X=0,F=n.count;X<F;++X)h[X]&&I(X);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new q,r=new q,a=new q,o=new q,u=new q,h=new q,p=new q,x=new q;if(t)for(let m=0,g=t.count;m<g;m+=3){let S=t.getX(m+0),C=t.getX(m+1),y=t.getX(m+2);s.fromBufferAttribute(e,S),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,y),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),o.fromBufferAttribute(n,S),u.fromBufferAttribute(n,C),h.fromBufferAttribute(n,y),o.add(p),u.add(p),h.add(p),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(C,u.x,u.y,u.z),n.setXYZ(y,h.x,h.y,h.z)}else for(let m=0,g=e.count;m<g;m+=3)s.fromBufferAttribute(e,m+0),r.fromBufferAttribute(e,m+1),a.fromBufferAttribute(e,m+2),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mn.fromBufferAttribute(t,e),Mn.normalize(),t.setXYZ(e,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function t(o,u){let h=o.array,p=o.itemSize,x=o.normalized,m=new h.constructor(u.length*p),g=0,S=0;for(let C=0,y=u.length;C<y;C++){o.isInterleavedBufferAttribute?g=u[C]*o.data.stride+o.offset:g=u[C]*p;for(let v=0;v<p;v++)m[S++]=h[g++]}return new Tn(m,p,x)}if(this.index===null)return pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],h=t(u,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let u=[],h=r[o];for(let p=0,x=h.length;p<x;p++){let m=h[p],g=t(m,n);u.push(g)}e.morphAttributes[o]=u}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(t[h]=u[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let u in n){let h=n[u];t.data.attributes[u]=h.toJSON(t.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let x=0,m=h.length;x<m;x++){let g=h[x];p.push(g.toJSON(t.data))}p.length>0&&(s[u]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],x=r[h];for(let m=0,g=x.length;m<g;m++)p.push(x[m].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,p=a.length;h<p;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=t.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Jc=new q,bp=new q,Ep=new ve,mi=class{constructor(t=new q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Jc.subVectors(n,e).cross(bp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Jc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ep.getNormalMatrix(t),s=this.coplanarPoint(Jc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},wp=0,qi=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=br(),this.name="",this.type="Material",this.blending=yr,this.side=ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=_h,this.blendDst=vh,this.blendEquation=Cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new de(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fo,this.stencilZFail=Fo,this.stencilZPass=Fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){pe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){pe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new de().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new zt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new zt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Vi=new q,$c=new q,vo=new q,yo=new q,$o=class{constructor(t=new q,e=new q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vi.copy(this.origin).addScaledVector(this.direction,e),Vi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$c.copy(t).add(e).multiplyScalar(.5),vo.copy(e).sub(t).normalize(),yo.copy(this.origin).sub($c);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vo),o=yo.dot(this.direction),u=-yo.dot(vo),h=yo.lengthSq(),p=Math.abs(1-a*a),x,m,g,S;if(p>0)if(x=a*u-o,m=a*o-u,S=r*p,x>=0)if(m>=-S)if(m<=S){let C=1/p;x*=C,m*=C,g=x*(x+a*m+2*o)+m*(a*x+m+2*u)+h}else m=r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;else m=-r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;else m<=-S?(x=Math.max(0,-(-a*r+o)),m=x>0?-r:Math.min(Math.max(-r,-u),r),g=-x*x+m*(m+2*u)+h):m<=S?(x=0,m=Math.min(Math.max(-r,-u),r),g=m*(m+2*u)+h):(x=Math.max(0,-(a*r+o)),m=x>0?r:Math.min(Math.max(-r,-u),r),g=-x*x+m*(m+2*u)+h);else m=a>0?-r:r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy($c).addScaledVector(vo,m),g}intersectSphere(t,e){if(t.radius<0)return null;Vi.subVectors(t.center,this.origin);let n=Vi.dot(this.direction),s=Vi.dot(Vi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,u,h=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,m=this.origin;return h>=0?(n=(t.min.x-m.x)*h,s=(t.max.x-m.x)*h):(n=(t.max.x-m.x)*h,s=(t.min.x-m.x)*h),p>=0?(r=(t.min.y-m.y)*p,a=(t.max.y-m.y)*p):(r=(t.max.y-m.y)*p,a=(t.min.y-m.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(o=(t.min.z-m.z)*x,u=(t.max.z-m.z)*x):(o=(t.max.z-m.z)*x,u=(t.min.z-m.z)*x),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Vi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,u=o.x,h=o.y,p=o.z,x=t.x-a.x,m=t.y-a.y,g=t.z-a.z,S=e.x-a.x,C=e.y-a.y,y=e.z-a.z,v=n.x-a.x,c=n.y-a.y,P=n.z-a.z,M=Math.abs(u),w=Math.abs(h),T=Math.abs(p),_,I,X,F,B,J,rt,z,nt,ot,it,Rt;if(M>=w&&M>=T?(X=u,J=x,nt=S,Rt=v,u>=0?(_=h,I=p,F=m,B=g,rt=C,z=y,ot=c,it=P):(_=p,I=h,F=g,B=m,rt=y,z=C,ot=P,it=c)):w>=T?(X=h,J=m,nt=C,Rt=c,h>=0?(_=p,I=u,F=g,B=x,rt=y,z=S,ot=P,it=v):(_=u,I=p,F=x,B=g,rt=S,z=y,ot=v,it=P)):(X=p,J=g,nt=y,Rt=P,p>=0?(_=u,I=h,F=x,B=m,rt=S,z=C,ot=v,it=c):(_=h,I=u,F=m,B=x,rt=C,z=S,ot=c,it=v)),X===0)return null;let at=_/X,xt=I/X,St=1/X,Jt=F-at*J,re=B-xt*J,ut=rt-at*nt,Xt=z-xt*nt,bt=ot-at*Rt,oe=it-xt*Rt,Ut=bt*Xt-oe*ut,ae=Jt*oe-re*bt,Ze=ut*re-Xt*Jt;if(s){if(Ut<0||ae<0||Ze<0)return null}else if((Ut<0||ae<0||Ze<0)&&(Ut>0||ae>0||Ze>0))return null;let le=Ut+ae+Ze;if(le===0)return null;let Ae=St*(Ut*J+ae*nt+Ze*Rt);return(le>0?Ae<0:Ae>0)?null:this.at(Ae/le,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hr=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Vu=new We,bs=new $o,Mo=new os,Wu=new q,So=new q,bo=new q,Eo=new q,Kc=new q,wo=new q,Xu=new q,To=new q,Xe=class extends bn{constructor(t=new fn,e=new hr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){wo.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let p=o[u],x=r[u];p!==0&&(Kc.fromBufferAttribute(x,t),a?wo.addScaledVector(Kc,p):wo.addScaledVector(Kc.sub(e),p))}e.add(wo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mo.copy(n.boundingSphere),Mo.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(Mo.containsPoint(bs.origin)===!1&&(bs.intersectSphere(Mo,Wu)===null||bs.origin.distanceToSquared(Wu)>(t.far-t.near)**2))&&(Vu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(Vu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,x=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let y=m[S],v=a[y.materialIndex],c=Math.max(y.start,g.start),P=Math.min(o.count,Math.min(y.start+y.count,g.start+g.count));for(let M=c,w=P;M<w;M+=3){let T=o.getX(M),_=o.getX(M+1),I=o.getX(M+2);s=Ao(this,v,t,n,h,p,x,T,_,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(o.count,g.start+g.count);for(let y=S,v=C;y<v;y+=3){let c=o.getX(y),P=o.getX(y+1),M=o.getX(y+2);s=Ao(this,a,t,n,h,p,x,c,P,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let S=0,C=m.length;S<C;S++){let y=m[S],v=a[y.materialIndex],c=Math.max(y.start,g.start),P=Math.min(u.count,Math.min(y.start+y.count,g.start+g.count));for(let M=c,w=P;M<w;M+=3){let T=M,_=M+1,I=M+2;s=Ao(this,v,t,n,h,p,x,T,_,I),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=y.materialIndex,e.push(s))}}else{let S=Math.max(0,g.start),C=Math.min(u.count,g.start+g.count);for(let y=S,v=C;y<v;y+=3){let c=y,P=y+1,M=y+2;s=Ao(this,a,t,n,h,p,x,c,P,M),s&&(s.faceIndex=Math.floor(y/3),e.push(s))}}}};function Tp(i,t,e,n,s,r,a,o){let u;if(t.side===An?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,t.side===ps,o),u===null)return null;To.copy(o),To.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(To);return h<e.near||h>e.far?null:{distance:h,point:To.clone(),object:i}}function Ao(i,t,e,n,s,r,a,o,u,h){i.getVertexPosition(o,So),i.getVertexPosition(u,bo),i.getVertexPosition(h,Eo);let p=Tp(i,t,e,n,So,bo,Eo,Xu);if(p){let x=new q;rs.getBarycoord(Xu,So,bo,Eo,x),s&&(p.uv=rs.getInterpolatedAttribute(s,o,u,h,x,new zt)),r&&(p.uv1=rs.getInterpolatedAttribute(r,o,u,h,x,new zt)),a&&(p.normal=rs.getInterpolatedAttribute(a,o,u,h,x,new q),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:o,b:u,c:h,normal:new q,materialIndex:0};rs.getNormal(So,bo,Eo,m.normal),p.face=m,p.barycoord=x}return p}var fa=class extends On{constructor(t=null,e=1,n=1,s,r,a,o,u,h=Sn,p=Sn,x,m){super(null,a,o,u,h,p,s,r,x,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class extends Tn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},js=new We,qu=new We,Ro=[],Yu=new si,Ap=new We,Kr=new Xe,Qr=new os,ls=class extends Xe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ur(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Yu.copy(t.boundingBox).applyMatrix4(js),this.boundingBox.union(Yu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new os),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,js),Qr.copy(t.boundingSphere).applyMatrix4(js),this.boundingSphere.union(Qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Kr.geometry=this.geometry,Kr.material=this.material,Kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qr.copy(this.boundingSphere),Qr.applyMatrix4(n),t.ray.intersectsSphere(Qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,js),qu.multiplyMatrices(n,js),Kr.matrixWorld=qu,Kr.raycast(t,Ro);for(let a=0,o=Ro.length;a<o;a++){let u=Ro[a];u.instanceId=r,u.object=this,e.push(u)}Ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ur(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new fa(new Float32Array(s*this.count),s,this.count,El,oi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,u=s*t;return r[u]=o,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Es=new os,Rp=new zt(.5,.5),Co=new q,cs=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],u=r[2],h=r[3],p=r[4],x=r[5],m=r[6],g=r[7],S=r[8],C=r[9],y=r[10],v=r[11],c=r[12],P=r[13],M=r[14],w=r[15];if(s[0].setComponents(h-a,g-p,v-S,w-c).normalize(),s[1].setComponents(h+a,g+p,v+S,w+c).normalize(),s[2].setComponents(h+o,g+x,v+C,w+P).normalize(),s[3].setComponents(h-o,g-x,v-C,w-P).normalize(),n)s[4].setComponents(u,m,y,M).normalize(),s[5].setComponents(h-u,g-m,v-y,w-M).normalize();else if(s[4].setComponents(h-u,g-m,v-y,w-M).normalize(),e===ni)s[5].setComponents(h+u,g+m,v+y,w+M).normalize();else if(e===ar)s[5].setComponents(u,m,y,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Es)}intersectsSprite(t){Es.center.set(0,0,0);let e=Rp.distanceTo(t.center);return Es.radius=.7071067811865476+e,Es.applyMatrix4(t.matrixWorld),this.intersectsSphere(Es)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Co.x=s.normal.x>0?t.max.x:t.min.x,Co.y=s.normal.y>0?t.max.y:t.min.y,Co.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Co)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Zu=new We,Ko=class i{constructor(){this.coordinateSystem=ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Zu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Zu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var da=class extends On{constructor(t=[],e=Is,n,s,r,a,o,u,h,p){super(t,e,n,s,r,a,o,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pa=class extends On{constructor(t,e,n,s,r,a,o,u,h){super(t,e,n,s,r,a,o,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Yi=class extends On{constructor(t,e,n=xi,s,r,a,o=Sn,u=Sn,h,p=Xi,x=1){if(p!==Xi&&p!==$i)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:x};super(m,s,r,a,o,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new lr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ma=class extends Yi{constructor(t,e=xi,n=Is,s,r,a=Sn,o=Sn,u,h=Xi){let p={width:t,height:t,depth:1},x=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,u,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ga=class extends On{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends fn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],x=[],m=0,g=0;S("z","y","x",-1,-1,n,e,t,a,r,0),S("z","y","x",1,-1,n,e,-t,a,r,1),S("x","z","y",1,1,t,n,e,s,a,2),S("x","z","y",1,-1,t,n,-e,s,a,3),S("x","y","z",1,-1,t,e,n,s,r,4),S("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(x,2));function S(C,y,v,c,P,M,w,T,_,I,X){let F=M/_,B=w/I,J=M/2,rt=w/2,z=T/2,nt=_+1,ot=I+1,it=0,Rt=0,at=new q;for(let xt=0;xt<ot;xt++){let St=xt*B-rt;for(let Jt=0;Jt<nt;Jt++){let re=Jt*F-J;at[C]=re*c,at[y]=St*P,at[v]=z,h.push(at.x,at.y,at.z),at[C]=0,at[y]=0,at[v]=T>0?1:-1,p.push(at.x,at.y,at.z),x.push(Jt/_),x.push(1-xt/I),it+=1}}for(let xt=0;xt<I;xt++)for(let St=0;St<_;St++){let Jt=m+St+nt*xt,re=m+St+nt*(xt+1),ut=m+(St+1)+nt*(xt+1),Xt=m+(St+1)+nt*xt;u.push(Jt,re,Xt),u.push(re,ut,Xt),Rt+=6}o.addGroup(g,Rt,X),g+=Rt,m+=it}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ri=class i extends fn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],x=[],m=[],g=[],S=0,C=[],y=n/2,v=0;c(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(p),this.setAttribute("position",new ze(x,3)),this.setAttribute("normal",new ze(m,3)),this.setAttribute("uv",new ze(g,2));function c(){let M=new q,w=new q,T=0,_=(e-t)/n;for(let I=0;I<=r;I++){let X=[],F=I/r,B=F*(e-t)+t;for(let J=0;J<=s;J++){let rt=J/s,z=rt*u+o,nt=Math.sin(z),ot=Math.cos(z);w.x=B*nt,w.y=-F*n+y,w.z=B*ot,x.push(w.x,w.y,w.z),M.set(nt,_,ot).normalize(),m.push(M.x,M.y,M.z),g.push(rt,1-F),X.push(S++)}C.push(X)}for(let I=0;I<s;I++)for(let X=0;X<r;X++){let F=C[X][I],B=C[X+1][I],J=C[X+1][I+1],rt=C[X][I+1];(t>0||X!==0)&&(p.push(F,B,rt),T+=3),(e>0||X!==r-1)&&(p.push(B,J,rt),T+=3)}h.addGroup(v,T,0),v+=T}function P(M){let w=S,T=new zt,_=new q,I=0,X=M===!0?t:e,F=M===!0?1:-1;for(let J=1;J<=s;J++)x.push(0,y*F,0),m.push(0,F,0),g.push(.5,.5),S++;let B=S;for(let J=0;J<=s;J++){let z=J/s*u+o,nt=Math.cos(z),ot=Math.sin(z);_.x=X*ot,_.y=y*F,_.z=X*nt,x.push(_.x,_.y,_.z),m.push(0,F,0),T.x=nt*.5+.5,T.y=ot*.5*F+.5,g.push(T.x,T.y),S++}for(let J=0;J<s;J++){let rt=w+J,z=B+J;M===!0?p.push(z,z+1,rt):p.push(z+1,z,rt),I+=3}h.addGroup(v,I,M===!0?1:2),v+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},gi=class i extends ri{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qo=class i extends fn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),p(),this.setAttribute("position",new ze(r,3)),this.setAttribute("normal",new ze(r.slice(),3)),this.setAttribute("uv",new ze(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(c){let P=new q,M=new q,w=new q;for(let T=0;T<e.length;T+=3)g(e[T+0],P),g(e[T+1],M),g(e[T+2],w),u(P,M,w,c)}function u(c,P,M,w){let T=w+1,_=[];for(let I=0;I<=T;I++){_[I]=[];let X=c.clone().lerp(M,I/T),F=P.clone().lerp(M,I/T),B=T-I;for(let J=0;J<=B;J++)J===0&&I===T?_[I][J]=X:_[I][J]=X.clone().lerp(F,J/B)}for(let I=0;I<T;I++)for(let X=0;X<2*(T-I)-1;X++){let F=Math.floor(X/2);X%2===0?(m(_[I][F+1]),m(_[I+1][F]),m(_[I][F])):(m(_[I][F+1]),m(_[I+1][F+1]),m(_[I+1][F]))}}function h(c){let P=new q;for(let M=0;M<r.length;M+=3)P.x=r[M+0],P.y=r[M+1],P.z=r[M+2],P.normalize().multiplyScalar(c),r[M+0]=P.x,r[M+1]=P.y,r[M+2]=P.z}function p(){let c=new q;for(let P=0;P<r.length;P+=3){c.x=r[P+0],c.y=r[P+1],c.z=r[P+2];let M=y(c)/2/Math.PI+.5,w=v(c)/Math.PI+.5;a.push(M,1-w)}S(),x()}function x(){for(let c=0;c<a.length;c+=6){let P=a[c+0],M=a[c+2],w=a[c+4],T=Math.max(P,M,w),_=Math.min(P,M,w);T>.9&&_<.1&&(P<.2&&(a[c+0]+=1),M<.2&&(a[c+2]+=1),w<.2&&(a[c+4]+=1))}}function m(c){r.push(c.x,c.y,c.z)}function g(c,P){let M=c*3;P.x=t[M+0],P.y=t[M+1],P.z=t[M+2]}function S(){let c=new q,P=new q,M=new q,w=new q,T=new zt,_=new zt,I=new zt;for(let X=0,F=0;X<r.length;X+=9,F+=6){c.set(r[X+0],r[X+1],r[X+2]),P.set(r[X+3],r[X+4],r[X+5]),M.set(r[X+6],r[X+7],r[X+8]),T.set(a[F+0],a[F+1]),_.set(a[F+2],a[F+3]),I.set(a[F+4],a[F+5]),w.copy(c).add(P).add(M).divideScalar(3);let B=y(w);C(T,F+0,c,B),C(_,F+2,P,B),C(I,F+4,M,B)}}function C(c,P,M,w){w<0&&c.x===1&&(a[P]=c.x-1),M.x===0&&M.z===0&&(a[P]=w/2/Math.PI+.5)}function y(c){return Math.atan2(c.z,-c.x)}function v(c){return Math.atan2(-c.y,Math.sqrt(c.x*c.x+c.z*c.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){pe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,u=r-1,h;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let p=n[s],m=n[s+1]-p,g=(a-p)/m;return(s+g)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=e||(a.isVector2?new zt:new q);return u.copy(o).sub(a).normalize(),u}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new q,s=[],r=[],a=[],o=new q,u=new We;for(let g=0;g<=t;g++){let S=g/t;s[g]=this.getTangentAt(S,new q)}r[0]=new q,a[0]=new q;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),x=Math.abs(s[0].y),m=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=t;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Ne(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(e===!0){let g=Math.acos(Ne(r[0].dot(r[t]),-1,1));g/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(g=-g);for(let S=1;S<=t;S++)r[S].applyMatrix4(u.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fr=class extends Zn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(t,e=new zt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,u=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),x=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*p-g*x+this.aX,h=m*x+g*p+this.aY}return n.set(u,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},jo=class extends fr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function zh(){let i=0,t=0,e=0,n=0;function s(r,a,o,u){i=r,t=o,e=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,h){s(a,o,h*(o-r),h*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,h,p,x){let m=(a-r)/h-(o-r)/(h+p)+(o-a)/p,g=(o-a)/p-(u-a)/(p+x)+(u-o)/x;m*=p,g*=p,s(a,o,m,g)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Ju=new q,$u=new q,Qc=new zh,jc=new zh,th=new zh,dr=class extends Zn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let h,p;this.closed||o>0?h=s[(o-1)%r]:($u.subVectors(s[0],s[1]).add(s[0]),h=$u);let x=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Ju.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Ju),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(x),g),C=Math.pow(x.distanceToSquared(m),g),y=Math.pow(m.distanceToSquared(p),g);C<1e-4&&(C=1),S<1e-4&&(S=C),y<1e-4&&(y=C),Qc.initNonuniformCatmullRom(h.x,x.x,m.x,p.x,S,C,y),jc.initNonuniformCatmullRom(h.y,x.y,m.y,p.y,S,C,y),th.initNonuniformCatmullRom(h.z,x.z,m.z,p.z,S,C,y)}else this.curveType==="catmullrom"&&(Qc.initCatmullRom(h.x,x.x,m.x,p.x,this.tension),jc.initCatmullRom(h.y,x.y,m.y,p.y,this.tension),th.initCatmullRom(h.z,x.z,m.z,p.z,this.tension));return n.set(Qc.calc(u),jc.calc(u),th.calc(u)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Ku(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,u=i*o;return(2*e-2*n+r+a)*u+(-3*e+3*n-2*r-a)*o+r*i+e}function Cp(i,t){let e=1-i;return e*e*t}function Ip(i,t){return 2*(1-i)*i*t}function Pp(i,t){return i*i*t}function ea(i,t,e,n){return Cp(i,t)+Ip(i,e)+Pp(i,n)}function Lp(i,t){let e=1-i;return e*e*e*t}function Np(i,t){let e=1-i;return 3*e*e*i*t}function Dp(i,t){return 3*(1-i)*i*i*t}function Up(i,t){return i*i*i*t}function na(i,t,e,n,s){return Lp(i,t)+Np(i,e)+Dp(i,n)+Up(i,s)}var xa=class extends Zn{constructor(t=new zt,e=new zt,n=new zt,s=new zt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},pr=class extends Zn{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(na(t,s.x,r.x,a.x,o.x),na(t,s.y,r.y,a.y,o.y),na(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_a=class extends Zn{constructor(t=new zt,e=new zt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new zt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new zt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tl=class extends Zn{constructor(t=new q,e=new q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},va=class extends Zn{constructor(t=new zt,e=new zt,n=new zt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new zt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},el=class extends Zn{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ea(t,s.x,r.x,a.x),ea(t,s.y,r.y,a.y),ea(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ya=class extends Zn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new zt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(Ku(o,u.x,h.x,p.x,x.x),Ku(o,u.y,h.y,p.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new zt().fromArray(s))}return this}},ah=Object.freeze({__proto__:null,ArcCurve:jo,CatmullRomCurve3:dr,CubicBezierCurve:xa,CubicBezierCurve3:pr,EllipseCurve:fr,LineCurve:_a,LineCurve3:tl,QuadraticBezierCurve:va,QuadraticBezierCurve3:el,SplineCurve:ya}),nl=class extends Zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ah[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),h=u===0?0:1-a/u;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,u=a.getPoints(o);for(let h=0;h<u.length;h++){let p=u[h];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new ah[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends nl{constructor(t){super(),this.type="Path",this.currentPoint=new zt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _a(this.currentPoint.clone(),new zt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new va(this.currentPoint.clone(),new zt(t,e),new zt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xa(this.currentPoint.clone(),new zt(t,e),new zt(n,s),new zt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ya(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(t+o,e+u,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,u){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+h,e+p,n,s,r,a,o,u),this}absellipse(t,e,n,s,r,a,o,u){let h=new fr(t,e,n,s,r,a,o,u);if(this.curves.length>0){let x=h.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ai=class extends Ma{constructor(t){super(t),this.uuid=br(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ma().fromJSON(s))}return this}};function Fp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Zf(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,h;if(n&&(r=Gp(i,t,r,e)),i.length>80*e){o=i[0],u=i[1];let p=o,x=u;for(let m=e;m<s;m+=e){let g=i[m],S=i[m+1];g<o&&(o=g),S<u&&(u=S),g>p&&(p=g),S>x&&(x=S)}h=Math.max(p-o,x-u),h=h!==0?32767/h:0}return Sa(r,a,e,o,u,h,0),a}function Zf(i,t,e,n,s){let r;if(s===Qp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Qu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Qu(a/n|0,i[a],i[a+1],r);return r&&mr(r,r.next)&&(Ea(r),r=r.next),r}function ws(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(mr(e,e.next)||an(e.prev,e,e.next)===0)){if(Ea(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Sa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&qp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let u=i.prev,h=i.next;if(r?Bp(i,n,s,r):Op(i)){t.push(u.i,i.i,h.i),Ea(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=zp(ws(i),t),Sa(i,t,e,n,s,r,2)):a===2&&kp(i,t,e,n,s,r):Sa(ws(i),t,e,n,s,r,1);break}}}function Op(i){let t=i.prev,e=i,n=i.next;if(an(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,u=e.y,h=n.y,p=Math.min(s,r,a),x=Math.min(o,u,h),m=Math.max(s,r,a),g=Math.max(o,u,h),S=n.next;for(;S!==t;){if(S.x>=p&&S.x<=m&&S.y>=x&&S.y<=g&&jr(s,o,r,u,a,h,S.x,S.y)&&an(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function Bp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(an(s,r,a)>=0)return!1;let o=s.x,u=r.x,h=a.x,p=s.y,x=r.y,m=a.y,g=Math.min(o,u,h),S=Math.min(p,x,m),C=Math.max(o,u,h),y=Math.max(p,x,m),v=oh(g,S,t,e,n),c=oh(C,y,t,e,n),P=i.prevZ,M=i.nextZ;for(;P&&P.z>=v&&M&&M.z<=c;){if(P.x>=g&&P.x<=C&&P.y>=S&&P.y<=y&&P!==s&&P!==a&&jr(o,p,u,x,h,m,P.x,P.y)&&an(P.prev,P,P.next)>=0||(P=P.prevZ,M.x>=g&&M.x<=C&&M.y>=S&&M.y<=y&&M!==s&&M!==a&&jr(o,p,u,x,h,m,M.x,M.y)&&an(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;P&&P.z>=v;){if(P.x>=g&&P.x<=C&&P.y>=S&&P.y<=y&&P!==s&&P!==a&&jr(o,p,u,x,h,m,P.x,P.y)&&an(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;M&&M.z<=c;){if(M.x>=g&&M.x<=C&&M.y>=S&&M.y<=y&&M!==s&&M!==a&&jr(o,p,u,x,h,m,M.x,M.y)&&an(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function zp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!mr(n,s)&&$f(n,e,e.next,s)&&ba(n,s)&&ba(s,n)&&(t.push(n.i,e.i,s.i),Ea(e),Ea(e.next),e=i=s),e=e.next}while(e!==i);return ws(e)}function kp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Jp(a,o)){let u=Kf(a,o);a=ws(a,a.next),u=ws(u,u.next),Sa(a,t,e,n,s,r,0),Sa(u,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Gp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,u=r<a-1?t[r+1]*n:i.length,h=Zf(i,o,u,n,!1);h===h.next&&(h.steiner=!0),s.push(Zp(h))}s.sort(Hp);for(let r=0;r<s.length;r++)e=Vp(s[r],e);return e}function Hp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Vp(i,t){let e=Wp(i,t);if(!e)return t;let n=Kf(e,i);return ws(n,n.next),ws(e,e.next)}function Wp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(mr(i,e))return e;do{if(mr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,a=e.x<e.next.x?e:e.next,x===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,u=a.x,h=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=u&&n!==e.x&&Jf(s<h?n:r,s,u,h,s<h?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);ba(e,i)&&(x<p||x===p&&(e.x>a.x||e.x===a.x&&Xp(a,e)))&&(a=e,p=x)}e=e.next}while(e!==o);return a}function Xp(i,t){return an(i.prev,i,t.prev)<0&&an(t.next,i,i.next)<0}function qp(i,t,e,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Yp(s)}function Yp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let u=e;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Zp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Jf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function jr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Jf(i,t,e,n,s,r,a,o)}function Jp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!$p(i,t)&&(ba(i,t)&&ba(t,i)&&Kp(i,t)&&(an(i.prev,i,t.prev)||an(i,t.prev,t))||mr(i,t)&&an(i.prev,i,i.next)>0&&an(t.prev,t,t.next)>0)}function an(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function mr(i,t){return i.x===t.x&&i.y===t.y}function $f(i,t,e,n){let s=Po(an(i,t,e)),r=Po(an(i,t,n)),a=Po(an(e,n,i)),o=Po(an(e,n,t));return!!(s!==r&&a!==o||s===0&&Io(i,e,t)||r===0&&Io(i,n,t)||a===0&&Io(e,i,n)||o===0&&Io(e,t,n))}function Io(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Po(i){return i>0?1:i<0?-1:0}function $p(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&$f(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ba(i,t){return an(i.prev,i,i.next)<0?an(i,t,i.next)>=0&&an(i,i.prev,t)>=0:an(i,t,i.prev)<0||an(i,i.next,t)<0}function Kp(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Kf(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Qu(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ch=class{static triangulate(t,e,n=2){return Fp(t,e,n)}},Ti=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];ju(t),tf(n,t);let a=t.length;e.forEach(ju);for(let u=0;u<e.length;u++)s.push(a),a+=e[u].length,tf(n,e[u]);let o=ch.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function ju(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function tf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Zi=class i extends fn{constructor(t=new ai([new zt(.5,.5),new zt(-.5,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,u=t.length;o<u;o++){let h=t[o];a(h)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function a(o){let u=[],h=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,m=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,S=e.bevelSize!==void 0?e.bevelSize:g-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,y=e.bevelSegments!==void 0?e.bevelSegments:3,v=e.extrudePath,c=e.UVGenerator!==void 0?e.UVGenerator:jp,P,M=!1,w,T,_,I;if(v){P=v.getSpacedPoints(p),M=!0,m=!1;let _t=v.isCatmullRomCurve3?v.closed:!1;w=v.computeFrenetFrames(p,_t),T=new q,_=new q,I=new q}m||(y=0,g=0,S=0,C=0);let X=o.extractPoints(h),F=X.shape,B=X.holes;if(!Ti.isClockWise(F)){F=F.reverse();for(let _t=0,Ht=B.length;_t<Ht;_t++){let kt=B[_t];Ti.isClockWise(kt)&&(B[_t]=kt.reverse())}}function rt(_t){let kt=10000000000000001e-36,Ot=_t[0];for(let Et=1;Et<=_t.length;Et++){let fe=Et%_t.length,ct=_t[fe],be=ct.x-Ot.x,Ee=ct.y-Ot.y,Ue=be*be+Ee*Ee,H=Math.max(Math.abs(ct.x),Math.abs(ct.y),Math.abs(Ot.x),Math.abs(Ot.y)),je=kt*H*H;if(Ue<=je){_t.splice(fe,1),Et--;continue}Ot=ct}}rt(F),B.forEach(rt);let z=B.length,nt=F;for(let _t=0;_t<z;_t++){let Ht=B[_t];F=F.concat(Ht)}function ot(_t,Ht,kt){return Ht||ge("ExtrudeGeometry: vec does not exist"),_t.clone().addScaledVector(Ht,kt)}let it=F.length;function Rt(_t,Ht,kt){let Ot,Et,fe,ct=_t.x-Ht.x,be=_t.y-Ht.y,Ee=kt.x-_t.x,Ue=kt.y-_t.y,H=ct*ct+be*be,je=ct*Ue-be*Ee;if(Math.abs(je)>Number.EPSILON){let Te=Math.sqrt(H),ee=Math.sqrt(Ee*Ee+Ue*Ue),Nt=Ht.x-be/Te,Qe=Ht.y+ct/Te,se=kt.x-Ue/ee,ce=kt.y+Ee/ee,L=((se-Nt)*Ue-(ce-Qe)*Ee)/(ct*Ue-be*Ee);Ot=Nt+ct*L-_t.x,Et=Qe+be*L-_t.y;let E=Ot*Ot+Et*Et;if(E<=2)return new zt(Ot,Et);fe=Math.sqrt(E/2)}else{let Te=!1;ct>Number.EPSILON?Ee>Number.EPSILON&&(Te=!0):ct<-Number.EPSILON?Ee<-Number.EPSILON&&(Te=!0):Math.sign(be)===Math.sign(Ue)&&(Te=!0),Te?(Ot=-be,Et=ct,fe=Math.sqrt(H)):(Ot=ct,Et=be,fe=Math.sqrt(H/2))}return new zt(Ot/fe,Et/fe)}let at=[];for(let _t=0,Ht=nt.length,kt=Ht-1,Ot=_t+1;_t<Ht;_t++,kt++,Ot++)kt===Ht&&(kt=0),Ot===Ht&&(Ot=0),at[_t]=Rt(nt[_t],nt[kt],nt[Ot]);let xt=[],St,Jt=at.concat();for(let _t=0,Ht=z;_t<Ht;_t++){let kt=B[_t];St=[];for(let Ot=0,Et=kt.length,fe=Et-1,ct=Ot+1;Ot<Et;Ot++,fe++,ct++)fe===Et&&(fe=0),ct===Et&&(ct=0),St[Ot]=Rt(kt[Ot],kt[fe],kt[ct]);xt.push(St),Jt=Jt.concat(St)}let re;if(y===0)re=Ti.triangulateShape(nt,B);else{let _t=[],Ht=[];for(let kt=0;kt<y;kt++){let Ot=kt/y,Et=g*Math.cos(Ot*Math.PI/2),fe=S*Math.sin(Ot*Math.PI/2)+C;for(let ct=0,be=nt.length;ct<be;ct++){let Ee=ot(nt[ct],at[ct],fe);ae(Ee.x,Ee.y,-Et),Ot===0&&_t.push(Ee)}for(let ct=0,be=z;ct<be;ct++){let Ee=B[ct];St=xt[ct];let Ue=[];for(let H=0,je=Ee.length;H<je;H++){let Te=ot(Ee[H],St[H],fe);ae(Te.x,Te.y,-Et),Ot===0&&Ue.push(Te)}Ot===0&&Ht.push(Ue)}}re=Ti.triangulateShape(_t,Ht)}let ut=re.length,Xt=S+C;for(let _t=0;_t<it;_t++){let Ht=m?ot(F[_t],Jt[_t],Xt):F[_t];M?(_.copy(w.normals[0]).multiplyScalar(Ht.x),T.copy(w.binormals[0]).multiplyScalar(Ht.y),I.copy(P[0]).add(_).add(T),ae(I.x,I.y,I.z)):ae(Ht.x,Ht.y,0)}for(let _t=1;_t<=p;_t++)for(let Ht=0;Ht<it;Ht++){let kt=m?ot(F[Ht],Jt[Ht],Xt):F[Ht];M?(_.copy(w.normals[_t]).multiplyScalar(kt.x),T.copy(w.binormals[_t]).multiplyScalar(kt.y),I.copy(P[_t]).add(_).add(T),ae(I.x,I.y,I.z)):ae(kt.x,kt.y,x/p*_t)}for(let _t=y-1;_t>=0;_t--){let Ht=_t/y,kt=g*Math.cos(Ht*Math.PI/2),Ot=S*Math.sin(Ht*Math.PI/2)+C;for(let Et=0,fe=nt.length;Et<fe;Et++){let ct=ot(nt[Et],at[Et],Ot);ae(ct.x,ct.y,x+kt)}for(let Et=0,fe=B.length;Et<fe;Et++){let ct=B[Et];St=xt[Et];for(let be=0,Ee=ct.length;be<Ee;be++){let Ue=ot(ct[be],St[be],Ot);M?ae(Ue.x,Ue.y+P[p-1].y,P[p-1].x+kt):ae(Ue.x,Ue.y,x+kt)}}}bt(),oe();function bt(){let _t=s.length/3;if(m){let Ht=0,kt=it*Ht;for(let Ot=0;Ot<ut;Ot++){let Et=re[Ot];Ze(Et[2]+kt,Et[1]+kt,Et[0]+kt)}Ht=p+y*2,kt=it*Ht;for(let Ot=0;Ot<ut;Ot++){let Et=re[Ot];Ze(Et[0]+kt,Et[1]+kt,Et[2]+kt)}}else{for(let Ht=0;Ht<ut;Ht++){let kt=re[Ht];Ze(kt[2],kt[1],kt[0])}for(let Ht=0;Ht<ut;Ht++){let kt=re[Ht];Ze(kt[0]+it*p,kt[1]+it*p,kt[2]+it*p)}}n.addGroup(_t,s.length/3-_t,0)}function oe(){let _t=s.length/3,Ht=0;Ut(nt,Ht),Ht+=nt.length;for(let kt=0,Ot=B.length;kt<Ot;kt++){let Et=B[kt];Ut(Et,Ht),Ht+=Et.length}n.addGroup(_t,s.length/3-_t,1)}function Ut(_t,Ht){let kt=_t.length;for(;--kt>=0;){let Ot=kt,Et=kt-1;Et<0&&(Et=_t.length-1);for(let fe=0,ct=p+y*2;fe<ct;fe++){let be=it*fe,Ee=it*(fe+1),Ue=Ht+Ot+be,H=Ht+Et+be,je=Ht+Et+Ee,Te=Ht+Ot+Ee;le(Ue,H,je,Te)}}}function ae(_t,Ht,kt){u.push(_t),u.push(Ht),u.push(kt)}function Ze(_t,Ht,kt){Ae(_t),Ae(Ht),Ae(kt);let Ot=s.length/3,Et=c.generateTopUV(n,s,Ot-3,Ot-2,Ot-1);Pe(Et[0]),Pe(Et[1]),Pe(Et[2])}function le(_t,Ht,kt,Ot){Ae(_t),Ae(Ht),Ae(Ot),Ae(Ht),Ae(kt),Ae(Ot);let Et=s.length/3,fe=c.generateSideWallUV(n,s,Et-6,Et-3,Et-2,Et-1);Pe(fe[0]),Pe(fe[1]),Pe(fe[3]),Pe(fe[1]),Pe(fe[2]),Pe(fe[3])}function Ae(_t){s.push(u[_t*3+0]),s.push(u[_t*3+1]),s.push(u[_t*3+2])}function Pe(_t){r.push(_t.x),r.push(_t.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return tm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new ah[s.type]().fromJSON(s)),new i(n,t.options)}},jp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],u=t[n*3+1],h=t[s*3],p=t[s*3+1];return[new zt(r,a),new zt(o,u),new zt(h,p)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],u=t[e*3+2],h=t[n*3],p=t[n*3+1],x=t[n*3+2],m=t[s*3],g=t[s*3+1],S=t[s*3+2],C=t[r*3],y=t[r*3+1],v=t[r*3+2];return Math.abs(o-p)<Math.abs(a-h)?[new zt(a,1-u),new zt(h,1-x),new zt(m,1-S),new zt(C,1-v)]:[new zt(o,1-u),new zt(p,1-x),new zt(g,1-S),new zt(y,1-v)]}};function tm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var wa=class i extends Qo{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ts=class i extends fn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),u=Math.floor(s),h=o+1,p=u+1,x=t/o,m=e/u,g=[],S=[],C=[],y=[];for(let v=0;v<p;v++){let c=v*m-a;for(let P=0;P<h;P++){let M=P*x-r;S.push(M,-c,0),C.push(0,0,1),y.push(P/o),y.push(1-v/u)}}for(let v=0;v<u;v++)for(let c=0;c<o;c++){let P=c+h*v,M=c+h*(v+1),w=c+1+h*(v+1),T=c+1+h*v;g.push(P,M,T),g.push(M,w,T)}this.setIndex(g),this.setAttribute("position",new ze(S,3)),this.setAttribute("normal",new ze(C,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ta=class i extends fn{constructor(t=new ai([new zt(0,.5),new zt(-.5,-.5),new zt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,u=0;if(Array.isArray(t)===!1)h(t);else for(let p=0;p<t.length;p++)h(t[p]),this.addGroup(o,u,p),o+=u,u=0;this.setIndex(n),this.setAttribute("position",new ze(s,3)),this.setAttribute("normal",new ze(r,3)),this.setAttribute("uv",new ze(a,2));function h(p){let x=s.length/3,m=p.extractPoints(e),g=m.shape,S=m.holes;Ti.isClockWise(g)===!1&&(g=g.reverse());for(let y=0,v=S.length;y<v;y++){let c=S[y];Ti.isClockWise(c)===!0&&(S[y]=c.reverse())}let C=Ti.triangulateShape(g,S);for(let y=0,v=S.length;y<v;y++){let c=S[y];g=g.concat(c)}for(let y=0,v=g.length;y<v;y++){let c=g[y];s.push(c.x,c.y,0),r.push(0,0,1),a.push(c.x,c.y)}for(let y=0,v=C.length;y<v;y++){let c=C[y],P=c[0]+x,M=c[1]+x,w=c[2]+x;n.push(P,M,w),u+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return em(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var hs=class i extends fn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),h=0,p=[],x=new q,m=new q,g=[],S=[],C=[],y=[];for(let v=0;v<=n;v++){let c=[],P=v/n,M=a+P*o,w=t*Math.cos(M),T=Math.sqrt(t*t-w*w),_=0;v===0&&a===0?_=.5/e:v===n&&u===Math.PI&&(_=-.5/e);for(let I=0;I<=e;I++){let X=I/e,F=s+X*r;x.x=-T*Math.cos(F),x.y=w,x.z=T*Math.sin(F),S.push(x.x,x.y,x.z),m.copy(x).normalize(),C.push(m.x,m.y,m.z),y.push(X+_,1-P),c.push(h++)}p.push(c)}for(let v=0;v<n;v++)for(let c=0;c<e;c++){let P=p[v][c+1],M=p[v][c],w=p[v+1][c],T=p[v+1][c+1];(v!==0||a>0)&&g.push(P,M,T),(v!==n-1||u<Math.PI)&&g.push(M,w,T)}this.setIndex(g),this.setAttribute("position",new ze(S,3)),this.setAttribute("normal",new ze(C,3)),this.setAttribute("uv",new ze(y,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Jn=class i extends fn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],p=[],x=[],m=new q,g=new q,S=new q;for(let C=0;C<=n;C++){let y=a+C/n*o;for(let v=0;v<=s;v++){let c=v/s*r;g.x=(t+e*Math.cos(y))*Math.cos(c),g.y=(t+e*Math.cos(y))*Math.sin(c),g.z=e*Math.sin(y),h.push(g.x,g.y,g.z),m.x=t*Math.cos(c),m.y=t*Math.sin(c),S.subVectors(g,m).normalize(),p.push(S.x,S.y,S.z),x.push(v/s),x.push(C/n)}}for(let C=1;C<=n;C++)for(let y=1;y<=s;y++){let v=(s+1)*C+y-1,c=(s+1)*(C-1)+y-1,P=(s+1)*(C-1)+y,M=(s+1)*C+y;u.push(v,c,M),u.push(c,P,M)}this.setIndex(u),this.setAttribute("position",new ze(h,3)),this.setAttribute("normal",new ze(p,3)),this.setAttribute("uv",new ze(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ls(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ef(s))s.isRenderTargetTexture?(pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ef(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Nn(i){let t={};for(let e=0;e<i.length;e++){let n=Ls(i[e]);for(let s in n)t[s]=n[s]}return t}function ef(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function nm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function kh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Qf={clone:Ls,merge:Nn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ci=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new de().setHex(s.value);break;case"v2":this.uniforms[n].value=new zt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new en().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ve().fromArray(s.value);break;case"m4":this.uniforms[n].value=new We().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},il=class extends Ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends qi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new de(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Aa=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new de(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new de(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ha,this.normalScale=new zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ii,this.combine=xl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},sl=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rl=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function tr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Lo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var us=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},al=class extends us{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ih,endingEnd:ih}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case sh:r=t,o=2*e-n;break;case rh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case sh:a=t,u=2*n-e;break;case rh:a=1,u=n+s[1]-s[0];break;default:a=t-1,u=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=t*o,h=u-o,p=this._offsetPrev,x=this._offsetNext,m=this._weightPrev,g=this._weightNext,S=(n-e)/(s-e),C=S*S,y=C*S,v=-m*y+2*m*C-m*S,c=(1+m)*y+(-1.5-2*m)*C+(-.5+m)*S+1,P=(-1-g)*y+(1.5+g)*C+.5*S,M=g*y-g*C;for(let w=0;w!==o;++w)r[w]=v*a[p+w]+c*a[h+w]+P*a[u+w]+M*a[x+w];return r}},ol=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=t*o,h=u-o,p=(n-e)/(s-e),x=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[u+m]*p;return r}},ll=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},cl=class extends us{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=t*o,h=u-o,p=this.inTangents,x=this.outTangents;if(!p||!x){let S=(n-e)/(s-e),C=1-S;for(let y=0;y!==o;++y)r[y]=a[h+y]*C+a[u+y]*S;return r}let m=o*2,g=t-1;for(let S=0;S!==o;++S){let C=a[h+S],y=a[u+S],v=g*m+S*2,c=x[v],P=x[v+1],M=t*m+S*2,w=p[M],T=p[M+1],_=am(n,e,c,w,s);r[S]=jf(_,C,P,T,y)}return r}};function jf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function rm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function am(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let u=rm(r,t,e,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-o/u))}return r}var $n=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=tr(e,this.TimeBufferType),this.values=tr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:tr(t.times,Array),values:tr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Lo(t.settings)&&(n.settings={inTangents:tr(t.settings.inTangents,Array),outTangents:tr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ll(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ol(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new cl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ia:e=this.InterpolantFactoryMethodDiscrete;break;case Xo:e=this.InterpolantFactoryMethodLinear;break;case Uo:e=this.InterpolantFactoryMethodSmooth;break;case nh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return pe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return Xo;case this.InterpolantFactoryMethodSmooth:return Uo;case this.InterpolantFactoryMethodBezier:return nh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Lo(this.settings)&&(nf(this.settings.inTangents,t),nf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Lo(this.settings)&&(sf(this.settings.inTangents,t),sf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){ge("KeyframeTrack: Time is not a valid number.",this,o,u),t=!1;break}if(a!==null&&a>u){ge("KeyframeTrack: Out of order keys.",this,o,u,a),t=!1;break}a=u}if(s!==void 0&&ap(s))for(let o=0,u=s.length;o!==u;++o){let h=s[o];if(isNaN(h)){ge("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Uo,r=t.length-1,a=1;for(let o=1;o<r;++o){let u=!1,h=t[o],p=t[o+1];if(h!==p&&(o!==1||h!==t[0]))if(s)u=!0;else{let x=o*n,m=x-n,g=x+n;for(let S=0;S!==n;++S){let C=e[x+S];if(C!==e[m+S]||C!==e[g+S]){u=!0;break}}}if(u){if(o!==a){t[a]=t[o];let x=o*n,m=a*n;for(let g=0;g!==n;++g)e[m+g]=e[x+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,u=a*n,h=0;h!==n;++h)e[u+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Lo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function nf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Xo;var fs=class extends $n{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=ia;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var hl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};hl.prototype.ValueTypeName="color";var ul=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};ul.prototype.ValueTypeName="number";var fl=class extends us{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-e)/(s-e),h=t*o;for(let p=h+o;h!==p;h+=4)kn.slerpFlat(r,0,a,h-o,a,h,u);return r}},Ra=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new fl(this.times,this.values,this.getValueSize(),t)}};Ra.prototype.ValueTypeName="quaternion";Ra.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends $n{constructor(t,e,n){super(t,e,n)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=ia;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var dl=class extends $n{constructor(t,e,n,s){super(t,e,n,s)}};dl.prototype.ValueTypeName="vector";var pl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,u,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,x){return h.push(p,x),this},this.removeHandler=function(p){let x=h.indexOf(p);return x!==-1&&h.splice(x,2),this},this.getHandler=function(p){for(let x=0,m=h.length;x<m;x+=2){let g=h[x],S=h[x+1];if(g.global&&(g.lastIndex=0),g.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},td=new pl,ml=class{constructor(t){this.manager=t!==void 0?t:td,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var gr=class extends bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new de(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends gr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new de(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},eh=new We,rf=new q,af=new q,Ia=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new zt(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new zt(1,1),this._viewportCount=1,this._viewports=[new en(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;rf.setFromMatrixPosition(t.matrixWorld),e.position.copy(rf),af.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(af),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){eh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(eh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ar||t.reversedDepth?e.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(eh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},No=new q,Do=new kn,Ei=new q,Pa=class extends bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(No,Do,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,Ei.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(No,Do,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(No,Do,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ss=new q,of=new zt,lf=new zt,wn=class extends Pa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return qo*2*Math.atan(Math.tan(Pc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,of,lf),e.subVectors(lf,of)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,e-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var hh=class extends Ia{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0}},La=class extends gr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Na=class extends Pa{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,u=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends Ia{constructor(){super(new Na(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xr=class extends gr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new uh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var er=-90,nr=1,_r=class extends bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(er,nr,t,e);s.layers=this.layers,this.add(s);let r=new wn(er,nr,t,e);r.layers=this.layers,this.add(r);let a=new wn(er,nr,t,e);a.layers=this.layers,this.add(a);let o=new wn(er,nr,t,e);o.layers=this.layers,this.add(o);let u=new wn(er,nr,t,e);u.layers=this.layers,this.add(u);let h=new wn(er,nr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,u]=e;for(let h of e)this.remove(h);if(t===ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(t===ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,h,p]=this.children,x=t.getRenderTarget(),m=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),S=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let y=!1;t.isWebGLRenderer===!0?y=t.state.buffers.depth.getReversed():y=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(n,4,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),y&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(x,m,g),t.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},gl=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Gh="\\[\\]\\.:\\/",om=new RegExp("["+Gh+"]","g"),Hh="[^"+Gh+"]",lm="[^"+Gh.replace("\\.","")+"]",cm=/((?:WC+[\/:])*)/.source.replace("WC",Hh),hm=/(WCOD+)?/.source.replace("WCOD",lm),um=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hh),fm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hh),dm=new RegExp("^"+cm+hm+um+fm+"$"),pm=["material","materials","bones","map"],fh=class{constructor(t,e,n){let s=n||tn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},tn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(om,"")}static parseTrackName(t){let e=dm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let u=n(o.children);if(u)return u}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};tn.Composite=fh;tn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};tn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};tn.prototype.GetterByBindingType=[tn.prototype._getValue_direct,tn.prototype._getValue_array,tn.prototype._getValue_arrayElement,tn.prototype._getValue_toArray];tn.prototype.SetterByBindingTypeAndVersioning=[[tn.prototype._setValue_direct,tn.prototype._setValue_direct_setNeedsUpdate,tn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_array,tn.prototype._setValue_array_setNeedsUpdate,tn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_arrayElement,tn.prototype._setValue_arrayElement_setNeedsUpdate,tn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[tn.prototype._setValue_fromArray,tn.prototype._setValue_fromArray_setNeedsUpdate,tn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var x1=new Float32Array(1);var dh=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vh(i,t,e,n){let s=mm(n);switch(e){case Ph:return i*t;case El:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case ms:return i*t*2/s.components*s.byteLength;case Tl:return i*t*2/s.components*s.byteLength;case Lh:return i*t*3/s.components*s.byteLength;case vi:return i*t*4/s.components*s.byteLength;case Al:return i*t*4/s.components*s.byteLength;case Fa:case Oa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ba:case za:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:case Pl:return Math.max(i,16)*Math.max(t,8)/4;case Rl:case Il:return Math.max(i,8)*Math.max(t,8)/2;case Ll:case Nl:case Ul:case Fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:case ka:case Ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Xl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ql:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Zl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Jl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $l:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ql:case jl:case tc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ec:case nc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ga:case ic:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mm(i){switch(i){case Gn:case Ah:return{byteLength:1,components:1};case Sr:case Rh:case _i:return{byteLength:2,components:1};case Sl:case bl:return{byteLength:2,components:4};case xi:case Ml:case oi:return{byteLength:4,components:1};case Ch:case Ih:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Sd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function bm(i){let t=new WeakMap;function e(o,u){let h=o.array,p=o.usage,x=h.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,h,p),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:x}}function n(o,u,h){let p=u.array,x=u.updateRanges;if(i.bindBuffer(h,o),x.length===0)i.bufferSubData(h,0,p);else{x.sort((g,S)=>g.start-S.start);let m=0;for(let g=1;g<x.length;g++){let S=x[m],C=x[g];C.start<=S.start+S.count+1?S.count=Math.max(S.count,C.start+C.count-S.start):(++m,x[m]=C)}x.length=m+1;for(let g=0,S=x.length;g<S;g++){let C=x[g];i.bufferSubData(h,C.start*p.BYTES_PER_ELEMENT,p,C.start,C.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=t.get(o);u&&(i.deleteBuffer(u.buffer),t.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,u),h.version=o.version}}return{get:s,remove:r,update:a}}var Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Am=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Cm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Im=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Nm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Om=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Bm=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Qm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",t0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,i0=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,r0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,a0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,o0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,l0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,c0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,h0=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,u0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,f0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,d0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,p0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,m0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,g0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,x0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,v0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,M0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,E0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,A0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,C0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,I0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,N0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,D0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,U0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,F0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,O0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,B0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,z0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,k0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,G0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,H0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,X0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,q0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,J0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,K0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Q0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,j0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ng=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ig=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,ag=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,og=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lg=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,ug=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,fg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,dg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_g=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,bg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Eg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ag=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ig=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ug=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Fg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Og=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Bg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,zg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,kg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Hg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Xg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,$g=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,jg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tx=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ex=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,nx=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ce={alphahash_fragment:Em,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Am,alphatest_fragment:Rm,alphatest_pars_fragment:Cm,aomap_fragment:Im,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Nm,begin_vertex:Dm,beginnormal_vertex:Um,bsdfs:Fm,iridescence_fragment:Om,bumpmap_pars_fragment:Bm,clipping_planes_fragment:zm,clipping_planes_pars_fragment:km,clipping_planes_pars_vertex:Gm,clipping_planes_vertex:Hm,color_fragment:Vm,color_pars_fragment:Wm,color_pars_vertex:Xm,color_vertex:qm,common:Ym,defaultnormal_vertex:Zm,displacementmap_pars_vertex:Jm,displacementmap_vertex:$m,emissivemap_fragment:Km,emissivemap_pars_fragment:Qm,colorspace_fragment:jm,colorspace_pars_fragment:t0,envmap_fragment:e0,envmap_common_pars_fragment:n0,envmap_pars_fragment:i0,envmap_pars_vertex:s0,envmap_physical_pars_fragment:m0,envmap_vertex:r0,fog_vertex:a0,fog_pars_vertex:o0,fog_fragment:l0,fog_pars_fragment:c0,gradientmap_pars_fragment:h0,lightmap_pars_fragment:u0,lights_lambert_fragment:f0,lights_lambert_pars_fragment:d0,lights_pars_begin:p0,lights_toon_fragment:g0,lights_toon_pars_fragment:x0,lights_phong_fragment:_0,lights_phong_pars_fragment:v0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:b0,lights_fragment_end:E0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:A0,logdepthbuf_pars_vertex:R0,logdepthbuf_vertex:C0,map_fragment:I0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:N0,metalnessmap_fragment:D0,metalnessmap_pars_fragment:U0,morphinstance_vertex:F0,morphcolor_vertex:O0,morphnormal_vertex:B0,morphtarget_pars_vertex:z0,morphtarget_vertex:k0,normal_fragment_begin:G0,normal_fragment_maps:H0,normal_pars_fragment:V0,normal_pars_vertex:W0,normal_vertex:X0,normalmap_pars_fragment:q0,clearcoat_normal_fragment_begin:Y0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:J0,iridescence_pars_fragment:$0,opaque_fragment:K0,packing:Q0,premultiplied_alpha_fragment:j0,project_vertex:tg,dithering_fragment:eg,dithering_pars_fragment:ng,roughnessmap_fragment:ig,roughnessmap_pars_fragment:sg,shadowmap_pars_fragment:rg,shadowmap_pars_vertex:ag,shadowmap_vertex:og,shadowmask_pars_fragment:lg,skinbase_vertex:cg,skinning_pars_vertex:hg,skinning_vertex:ug,skinnormal_vertex:fg,specularmap_fragment:dg,specularmap_pars_fragment:pg,tonemapping_fragment:mg,tonemapping_pars_fragment:gg,transmission_fragment:xg,transmission_pars_fragment:_g,uv_pars_fragment:vg,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:bg,background_frag:Eg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Ag,cube_frag:Rg,depth_vert:Cg,depth_frag:Ig,distance_vert:Pg,distance_frag:Lg,equirect_vert:Ng,equirect_frag:Dg,linedashed_vert:Ug,linedashed_frag:Fg,meshbasic_vert:Og,meshbasic_frag:Bg,meshlambert_vert:zg,meshlambert_frag:kg,meshmatcap_vert:Gg,meshmatcap_frag:Hg,meshnormal_vert:Vg,meshnormal_frag:Wg,meshphong_vert:Xg,meshphong_frag:qg,meshphysical_vert:Yg,meshphysical_frag:Zg,meshtoon_vert:Jg,meshtoon_frag:$g,points_vert:Kg,points_frag:Qg,shadow_vert:jg,shadow_frag:tx,sprite_vert:ex,sprite_frag:nx},Zt={common:{diffuse:{value:new de(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ve}},envmap:{envMap:{value:null},envMapRotation:{value:new ve},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ve}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ve}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ve},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ve},normalScale:{value:new zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ve},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ve}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ve}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ve}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new de(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new de(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0},uvTransform:{value:new ve}},sprite:{diffuse:{value:new de(16777215)},opacity:{value:1},center:{value:new zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ve},alphaMap:{value:null},alphaMapTransform:{value:new ve},alphaTest:{value:0}}},Li={basic:{uniforms:Nn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.fog]),vertexShader:Ce.meshbasic_vert,fragmentShader:Ce.meshbasic_frag},lambert:{uniforms:Nn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)},envMapIntensity:{value:1}}]),vertexShader:Ce.meshlambert_vert,fragmentShader:Ce.meshlambert_frag},phong:{uniforms:Nn([Zt.common,Zt.specularmap,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)},specular:{value:new de(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphong_vert,fragmentShader:Ce.meshphong_frag},standard:{uniforms:Nn([Zt.common,Zt.envmap,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.roughnessmap,Zt.metalnessmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag},toon:{uniforms:Nn([Zt.common,Zt.aomap,Zt.lightmap,Zt.emissivemap,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.gradientmap,Zt.fog,Zt.lights,{emissive:{value:new de(0)}}]),vertexShader:Ce.meshtoon_vert,fragmentShader:Ce.meshtoon_frag},matcap:{uniforms:Nn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,Zt.fog,{matcap:{value:null}}]),vertexShader:Ce.meshmatcap_vert,fragmentShader:Ce.meshmatcap_frag},points:{uniforms:Nn([Zt.points,Zt.fog]),vertexShader:Ce.points_vert,fragmentShader:Ce.points_frag},dashed:{uniforms:Nn([Zt.common,Zt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ce.linedashed_vert,fragmentShader:Ce.linedashed_frag},depth:{uniforms:Nn([Zt.common,Zt.displacementmap]),vertexShader:Ce.depth_vert,fragmentShader:Ce.depth_frag},normal:{uniforms:Nn([Zt.common,Zt.bumpmap,Zt.normalmap,Zt.displacementmap,{opacity:{value:1}}]),vertexShader:Ce.meshnormal_vert,fragmentShader:Ce.meshnormal_frag},sprite:{uniforms:Nn([Zt.sprite,Zt.fog]),vertexShader:Ce.sprite_vert,fragmentShader:Ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ve},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ce.background_vert,fragmentShader:Ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ve}},vertexShader:Ce.backgroundCube_vert,fragmentShader:Ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ce.cube_vert,fragmentShader:Ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ce.equirect_vert,fragmentShader:Ce.equirect_frag},distance:{uniforms:Nn([Zt.common,Zt.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ce.distance_vert,fragmentShader:Ce.distance_frag},shadow:{uniforms:Nn([Zt.lights,Zt.fog,{color:{value:new de(0)},opacity:{value:1}}]),vertexShader:Ce.shadow_vert,fragmentShader:Ce.shadow_frag}};Li.physical={uniforms:Nn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ve},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ve},clearcoatNormalScale:{value:new zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ve},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ve},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ve},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ve},sheen:{value:0},sheenColor:{value:new de(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ve},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ve},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ve},transmissionSamplerSize:{value:new zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ve},attenuationDistance:{value:0},attenuationColor:{value:new de(0)},specularColor:{value:new de(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ve},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ve},anisotropyVector:{value:new zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ve}}]),vertexShader:Ce.meshphysical_vert,fragmentShader:Ce.meshphysical_frag};var sc={r:0,b:0,g:0},ix=new We,bd=new ve;bd.set(-1,0,0,0,1,0,0,0,1);function sx(i,t,e,n,s,r){let a=new de(0),o=s===!0?0:1,u,h,p=null,x=0,m=null;function g(c){let P=c.isScene===!0?c.background:null;if(P&&P.isTexture){let M=c.backgroundBlurriness>0;P=t.get(P,M)}return P}function S(c){let P=!1,M=g(c);M===null?y(a,o):M&&M.isColor&&(y(M,1),P=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(c,P){let M=g(P);M&&M.isCubeTexture?(h===void 0&&(h=new Xe(new Ri(1,1,1),new Ci({name:"BackgroundCubeMaterial",uniforms:Ls(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,T,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(ix.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(bd),h.material.toneMapped=De.getTransfer(M.colorSpace)!==Ye,(p!==M||x!==M.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=M,x=M.version,m=i.toneMapping),h.layers.enableAll(),c.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(u===void 0&&(u=new Xe(new Ts(2,2),new Ci({name:"BackgroundMaterial",uniforms:Ls(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=M,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.toneMapped=De.getTransfer(M.colorSpace)!==Ye,M.matrixAutoUpdate===!0&&M.updateMatrix(),u.material.uniforms.uvTransform.value.copy(M.matrix),(p!==M||x!==M.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=M,x=M.version,m=i.toneMapping),u.layers.enableAll(),c.unshift(u,u.geometry,u.material,0,0,null))}function y(c,P){c.getRGB(sc,kh(i)),e.buffers.color.setClear(sc.r,sc.g,sc.b,P,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(c,P=1){a.set(c),o=P,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(c){o=c,y(a,o)},render:S,addToRenderList:C,dispose:v}}function rx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(B,J,rt,z,nt){let ot=!1,it=x(B,z,rt,J);r!==it&&(r=it,h(r.object)),ot=g(B,z,rt,nt),ot&&S(B,z,rt,nt),nt!==null&&t.update(nt,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,M(B,J,rt,z),nt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(nt).buffer))}function u(){return i.createVertexArray()}function h(B){return i.bindVertexArray(B)}function p(B){return i.deleteVertexArray(B)}function x(B,J,rt,z){let nt=z.wireframe===!0,ot=n[J.id];ot===void 0&&(ot={},n[J.id]=ot);let it=B.isInstancedMesh===!0?B.id:0,Rt=ot[it];Rt===void 0&&(Rt={},ot[it]=Rt);let at=Rt[rt.id];at===void 0&&(at={},Rt[rt.id]=at);let xt=at[nt];return xt===void 0&&(xt=m(u()),at[nt]=xt),xt}function m(B){let J=[],rt=[],z=[];for(let nt=0;nt<e;nt++)J[nt]=0,rt[nt]=0,z[nt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:J,enabledAttributes:rt,attributeDivisors:z,object:B,attributes:{},index:null}}function g(B,J,rt,z){let nt=r.attributes,ot=J.attributes,it=0,Rt=rt.getAttributes();for(let at in Rt)if(Rt[at].location>=0){let St=nt[at],Jt=ot[at];if(Jt===void 0&&(at==="instanceMatrix"&&B.instanceMatrix&&(Jt=B.instanceMatrix),at==="instanceColor"&&B.instanceColor&&(Jt=B.instanceColor)),St===void 0||St.attribute!==Jt||Jt&&St.data!==Jt.data)return!0;it++}return r.attributesNum!==it||r.index!==z}function S(B,J,rt,z){let nt={},ot=J.attributes,it=0,Rt=rt.getAttributes();for(let at in Rt)if(Rt[at].location>=0){let St=ot[at];St===void 0&&(at==="instanceMatrix"&&B.instanceMatrix&&(St=B.instanceMatrix),at==="instanceColor"&&B.instanceColor&&(St=B.instanceColor));let Jt={};Jt.attribute=St,St&&St.data&&(Jt.data=St.data),nt[at]=Jt,it++}r.attributes=nt,r.attributesNum=it,r.index=z}function C(){let B=r.newAttributes;for(let J=0,rt=B.length;J<rt;J++)B[J]=0}function y(B){v(B,0)}function v(B,J){let rt=r.newAttributes,z=r.enabledAttributes,nt=r.attributeDivisors;rt[B]=1,z[B]===0&&(i.enableVertexAttribArray(B),z[B]=1),nt[B]!==J&&(i.vertexAttribDivisor(B,J),nt[B]=J)}function c(){let B=r.newAttributes,J=r.enabledAttributes;for(let rt=0,z=J.length;rt<z;rt++)J[rt]!==B[rt]&&(i.disableVertexAttribArray(rt),J[rt]=0)}function P(B,J,rt,z,nt,ot,it){it===!0?i.vertexAttribIPointer(B,J,rt,nt,ot):i.vertexAttribPointer(B,J,rt,z,nt,ot)}function M(B,J,rt,z){C();let nt=z.attributes,ot=rt.getAttributes(),it=J.defaultAttributeValues;for(let Rt in ot){let at=ot[Rt];if(at.location>=0){let xt=nt[Rt];if(xt===void 0&&(Rt==="instanceMatrix"&&B.instanceMatrix&&(xt=B.instanceMatrix),Rt==="instanceColor"&&B.instanceColor&&(xt=B.instanceColor)),xt!==void 0){let St=xt.normalized,Jt=xt.itemSize,re=t.get(xt);if(re===void 0)continue;let ut=re.buffer,Xt=re.type,bt=re.bytesPerElement,oe=Xt===i.INT||Xt===i.UNSIGNED_INT||xt.gpuType===Ml;if(xt.isInterleavedBufferAttribute){let Ut=xt.data,ae=Ut.isInterleavedBuffer===!0?Ut.stride:Ut.itemSize,Ze=xt.offset;if(Ut.isInstancedInterleavedBuffer||Ut.isInstancedBufferAttribute){for(let le=0;le<at.locationSize;le++)v(at.location+le,Ut.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let le=0;le<at.locationSize;le++)y(at.location+le);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let le=0;le<at.locationSize;le++)P(at.location+le,Jt/at.locationSize,Xt,St,ae*bt,(Ze+Jt/at.locationSize*le)*bt,oe)}else{if(xt.isInstancedBufferAttribute){for(let Ut=0;Ut<at.locationSize;Ut++)v(at.location+Ut,xt.meshPerAttribute);B.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=xt.meshPerAttribute*xt.count)}else for(let Ut=0;Ut<at.locationSize;Ut++)y(at.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,ut);for(let Ut=0;Ut<at.locationSize;Ut++)P(at.location+Ut,Jt/at.locationSize,Xt,St,Jt*bt,Jt/at.locationSize*Ut*bt,oe)}}else if(it!==void 0){let St=it[Rt];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(at.location,St);break;case 3:i.vertexAttrib3fv(at.location,St);break;case 4:i.vertexAttrib4fv(at.location,St);break;default:i.vertexAttrib1fv(at.location,St)}}}}c()}function w(){X();for(let B in n){let J=n[B];for(let rt in J){let z=J[rt];for(let nt in z){let ot=z[nt];for(let it in ot)p(ot[it].object),delete ot[it];delete z[nt]}}delete n[B]}}function T(B){if(n[B.id]===void 0)return;let J=n[B.id];for(let rt in J){let z=J[rt];for(let nt in z){let ot=z[nt];for(let it in ot)p(ot[it].object),delete ot[it];delete z[nt]}}delete n[B.id]}function _(B){for(let J in n){let rt=n[J];for(let z in rt){let nt=rt[z];if(nt[B.id]===void 0)continue;let ot=nt[B.id];for(let it in ot)p(ot[it].object),delete ot[it];delete nt[B.id]}}}function I(B){for(let J in n){let rt=n[J],z=B.isInstancedMesh===!0?B.id:0,nt=rt[z];if(nt!==void 0){for(let ot in nt){let it=nt[ot];for(let Rt in it)p(it[Rt].object),delete it[Rt];delete nt[ot]}delete rt[z],Object.keys(rt).length===0&&delete n[J]}}}function X(){F(),a=!0,r!==s&&(r=s,h(r.object))}function F(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:X,resetDefaultState:F,dispose:w,releaseStatesOfGeometry:T,releaseStatesOfObject:I,releaseStatesOfProgram:_,initAttributes:C,enableAttribute:y,disableUnusedAttributes:c}}function ax(i,t,e){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),e.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),e.update(h,n,p))}function o(u,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let m=0;for(let g=0;g<p;g++)m+=h[g];e.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ox(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==vi&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let I=_===_i&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Gn&&_!==oi&&!I&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=u(h);p!==h&&(pe("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),m=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),y=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),c=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:S,maxTextureSize:C,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:c,maxVaryings:P,maxFragmentUniforms:M,maxSamples:w,samples:T}}function lx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new ve,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,m){let g=x.length!==0||m||n!==0||s;return s=m,n=x.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,m){e=p(x,m,0)},this.setState=function(x,m,g){let S=x.clippingPlanes,C=x.clipIntersection,y=x.clipShadows,v=i.get(x);if(!s||S===null||S.length===0||r&&!y)r?p(null):h();else{let c=r?0:n,P=c*4,M=v.clippingState||null;u.value=M,M=p(S,m,P,g);for(let w=0;w!==P;++w)M[w]=e[w];v.clippingState=M,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=c}};function h(){u.value!==e&&(u.value=e,u.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(x,m,g,S){let C=x!==null?x.length:0,y=null;if(C!==0){if(y=u.value,S!==!0||y===null){let v=g+C*4,c=m.matrixWorldInverse;o.getNormalMatrix(c),(y===null||y.length<v)&&(y=new Float32Array(v));for(let P=0,M=g;P!==C;++P,M+=4)a.copy(x[P]).applyMatrix4(c,o),a.normal.toArray(y,M),y[M+3]=a.constant}u.value=y,u.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,y}}var Xa=class extends Bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new da(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Ri(5,5,5),r=new Ci({name:"CubemapFromEquirect",uniforms:Ls(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:An,blending:Rs});r.uniforms.tEquirect.value=e;let a=new Xe(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=Fn),new _r(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ed=256,cx=3,hx=20,Ed=256,wd=16,ux=3,fx=new q,dx=new de,wr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _r(1,10,null),this._boxMesh=new Xe(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fx}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let x=u.autoClear,m=u.autoClearColor,g=u.autoClearDepth,S=u.autoClearStencil,C=t.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,C===null&&(t.background=u.getClearColor(dx));let y=new _r(n,s,p);return y.position.copy(o),y.update(u,t),u.autoClear=x,u.autoClearColor=m,u.autoClearDepth=g,u.autoClearStencil=S,t.background=C,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=id(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ed,qf(t))}_fromTexture(t,e){t.mapping===Is||t.mapping===Mr?this._setSize(t.image.length===0?ed:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=nd(t,!1,!1),n=Math.log2(t)-cx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Is||t.mapping===Mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=sd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=id()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=px(),this._integrationMaterial=mx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-ux)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let u=o>0?Math.log2(e)+.5*Math.log2(6/(Ed*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=u,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function nd(i,t,e){return new Xa(i,{minFilter:Ji,generateMipmaps:t,type:_i,colorSpace:sa,depthBuffer:e})}function qa(i,t,e){return new Ci({name:i,uniforms:t,vertexShader:Ce.cube_vert,fragmentShader:e,side:An,blending:Rs,depthTest:!1,depthWrite:!1})}function px(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ed}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mx(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gx(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function id(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sd(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===_l||g===vl)if(t.has(m)){let S=t.get(m).texture;return o(S,m.mapping)}else{let S=m.image;if(S&&S.height>0){let C=new Xa(S.height);return C.fromEquirectangularTexture(i,m),t.set(m,C),m.addEventListener("dispose",h),o(C.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,S=g===_l||g===vl,C=g===Is||g===Mr;if(S||C){let y=e.get(m),v=y!==void 0?y.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return n===null&&(n=new wr(i)),y=S?n.fromEquirectangular(m,y):n.fromCubemap(m,y),y.texture.pmremVersion=m.pmremVersion,e.set(m,y),y.texture;if(y!==void 0)return y.texture;{let c=m.image;return S&&c&&c.height>0||C&&c&&u(c)?(n===null&&(n=new wr(i)),y=S?n.fromEquirectangular(m):n.fromCubemap(m),y.texture.pmremVersion=m.pmremVersion,e.set(m,y),m.addEventListener("dispose",p),y.texture):null}}}return m}function o(m,g){return g===_l?m.mapping=Is:g===vl&&(m.mapping=Mr),m}function u(m){let g=0,S=6;for(let C=0;C<S;C++)m[C]!==void 0&&g++;return g===S}function h(m){let g=m.target;g.removeEventListener("dispose",h);let S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function p(m){let g=m.target;g.removeEventListener("dispose",p);let S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function _x(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ta("WebGLRenderer: "+n+" extension not supported."),s}}}function vx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function o(S){u(S.target)}function u(S){S.index!==null&&t.remove(S.index);for(let y in S.attributes)t.remove(S.attributes[y]);S.removeEventListener("dispose",o),delete s[S.id],a.unregister(S);let C=r.get(S);C&&(t.remove(C),r.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,e.memory.geometries--}function h(S,C){return s[C.id]!==void 0||(C.addEventListener("dispose",o),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function p(S){let C=S.attributes;for(let y in C)t.update(C[y],i.ARRAY_BUFFER)}function x(S){let C=S.index,y=S.attributes.position,v=0;if(y===void 0)return;let c=C!==null?C.array.length:y.array.length/3-1,P=y.count>=65535?ua:ha,M=new P(Math.ceil(c/3)*6,1),w=M.array;if(C!==null){let _=C.array;v=C.version;for(let I=0,X=0;I<c;I+=3){let F=_[I+0],B=_[I+1],J=_[I+2];w[X++]=F,w[X++]=B,w[X++]=B,w[X++]=J,w[X++]=J,w[X++]=F}}else{v=y.version;for(let _=0,I=0;_<c;_+=3){let X=_+0,F=_+1,B=_+2;w[I++]=X,w[I++]=F,w[I++]=F,w[I++]=B,w[I++]=B,w[I++]=X}}M.version=v;let T=r.get(S);T&&t.remove(T),r.set(S,M)}function m(S){let C=r.get(S);if(C){let y=S.index;y!==null&&C.version<y.version&&x(S)}else x(S);return r.get(S)}function g(){for(let S in s){let C=s[S].deref();C!==void 0&&u(C)}}return{get:h,update:p,getWireframeAttribute:m,dispose:g}}function yx(i,t,e){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function u(x,m){i.drawElements(n,m,r,x*a),e.update(m,n,1)}function h(x,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,x*a,g),e.update(m,n,g))}function p(x,m,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,x,0,g);let C=0;for(let y=0;y<g;y++)C+=m[y];e.update(C,n,1)}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function Mx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Sx(i,t,e){let n=new WeakMap,s=new en;function r(a,o,u){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=p!==void 0?p.length:0,m=n.get(o);if(m===void 0||m.count!==x){let X=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",X)};m!==void 0&&m.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,y=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],c=o.morphAttributes.color||[],P=0;g===!0&&(P=1),S===!0&&(P=2),C===!0&&(P=3);let M=o.attributes.position.count*P,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*w*4*x),_=new oa(T,M,w,x);_.type=oi,_.needsUpdate=!0;let I=P*4;for(let F=0;F<x;F++){let B=y[F],J=v[F],rt=c[F],z=M*w*4*F;for(let nt=0;nt<B.count;nt++){let ot=nt*I;g===!0&&(s.fromBufferAttribute(B,nt),T[z+ot+0]=s.x,T[z+ot+1]=s.y,T[z+ot+2]=s.z,T[z+ot+3]=0),S===!0&&(s.fromBufferAttribute(J,nt),T[z+ot+4]=s.x,T[z+ot+5]=s.y,T[z+ot+6]=s.z,T[z+ot+7]=0),C===!0&&(s.fromBufferAttribute(rt,nt),T[z+ot+8]=s.x,T[z+ot+9]=s.y,T[z+ot+10]=s.z,T[z+ot+11]=rt.itemSize===4?s.w:1)}}m={count:x,texture:_,size:new zt(M,w)},n.set(o,m),o.addEventListener("dispose",X)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let C=0;C<h.length;C++)g+=h[C];let S=o.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function bx(i,t,e,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,x=h.geometry,m=t.get(h,x);if(r.get(m)!==p&&(t.update(m),r.set(m,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return m}function o(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var Ex={[yh]:"LINEAR_TONE_MAPPING",[Mh]:"REINHARD_TONE_MAPPING",[Sh]:"CINEON_TONE_MAPPING",[Da]:"ACES_FILMIC_TONE_MAPPING",[Eh]:"AGX_TONE_MAPPING",[wh]:"NEUTRAL_TONE_MAPPING",[bh]:"CUSTOM_TONE_MAPPING"};function wx(i,t,e,n,s,r){let a=new Bn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,u=null,h=null,p=new fn;p.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new ze([0,2,0,0,2,0],2));let x=new il({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),m=new Xe(p,x),g=new Na(-1,1,1,-1,0,1),S=null,C=null,y=!1,v,c=null,P=[],M=!1;this.setSize=function(w,T){a.setSize(w,T),o!==null&&o.setSize(w,T),u!==null&&u.setSize(w,T);for(let _=0;_<P.length;_++){let I=P[_];I.setSize&&I.setSize(w,T)}},this.setEffects=function(w){P=w,M=P.length>0&&P[0].isRenderPass===!0;let T=a.width,_=a.height;P.length>0&&o===null&&(o=new Bn(T,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}),u=new Bn(T,_,{type:_i,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&P.some(X=>X.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new Yi(T,_),r===!0&&(h.format=$i,h.type=Ps)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let X=0;X<P.length;X++){let F=P[X];F.setSize&&F.setSize(T,_),I&&F.needsDepthTexture===!0&&F.setDepthTexture&&F.setDepthTexture(h)}},this.begin=function(w,T){if(y||w.toneMapping===Ii&&P.length===0)return!1;if(c=T,T!==null){let _=T.width,I=T.height;(a.width!==_||a.height!==I)&&this.setSize(_,I)}return M===!1&&w.setRenderTarget(a),v=w.toneMapping,w.toneMapping=Ii,!0},this.hasRenderPass=function(){return M},this.end=function(w,T){w.toneMapping=v,y=!0;let _=a,I=o;for(let X=0;X<P.length;X++){let F=P[X];F.enabled!==!1&&(F.render(w,I,_,T),F.needsSwap!==!1&&(_=I,I=I===o?u:o))}if(S!==w.outputColorSpace||C!==w.toneMapping){S=w.outputColorSpace,C=w.toneMapping,x.defines={},De.getTransfer(S)===Ye&&(x.defines.SRGB_TRANSFER="");let X=Ex[C];X&&(x.defines[X]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(c),w.render(m,g),c=null,y=!1},this.isCompositing=function(){return y},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),p.dispose(),x.dispose()}}var Td=new On,Ad=new Yi(1,1),Rd=new ma(1),Cd=new oa,Id=new Jo,Pd=new da,rd=[],ad=[],od=new Float32Array(16),ld=new Float32Array(9),cd=new Float32Array(4);function Tr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=rd[s];if(r===void 0&&(r=new Float32Array(s),rd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function _n(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function vn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function oc(i,t){let e=ad[t];e===void 0&&(e=new Int32Array(t),ad[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2fv(this.addr,t),vn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(_n(e,t))return;i.uniform3fv(this.addr,t),vn(e,t)}}function Cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4fv(this.addr,t),vn(e,t)}}function Ix(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;cd.set(n),i.uniformMatrix2fv(this.addr,!1,cd),vn(e,n)}}function Px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;ld.set(n),i.uniformMatrix3fv(this.addr,!1,ld),vn(e,n)}}function Lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(_n(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),vn(e,t)}else{if(_n(e,n))return;od.set(n),i.uniformMatrix4fv(this.addr,!1,od),vn(e,n)}}function Nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2iv(this.addr,t),vn(e,t)}}function Ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3iv(this.addr,t),vn(e,t)}}function Fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4iv(this.addr,t),vn(e,t)}}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(_n(e,t))return;i.uniform2uiv(this.addr,t),vn(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(_n(e,t))return;i.uniform3uiv(this.addr,t),vn(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(_n(e,t))return;i.uniform4uiv(this.addr,t),vn(e,t)}}function lc(i){return i.version===0&&(i.compareFunction=Uh,i.needsUpdate=!0),i}function Gx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=lc(Ad):r=Td,e.setTexture2D(t||r,s)}function Hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Id,s)}function Vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=lc(Rd):r=Pd,e.setTextureCube(t||r,s)}function Wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Cd,s)}function Xx(i){switch(i){case 5126:return Tx;case 35664:return Ax;case 35665:return Rx;case 35666:return Cx;case 35674:return Ix;case 35675:return Px;case 35676:return Lx;case 5124:case 35670:return Nx;case 35667:case 35671:return Dx;case 35668:case 35672:return Ux;case 35669:case 35673:return Fx;case 5125:return Ox;case 36294:return Bx;case 36295:return zx;case 36296:return kx;case 35678:case 36198:case 36298:case 36306:case 35682:return Gx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return Vx;case 36289:case 36303:case 36311:case 36292:return Wx}}function qx(i,t){i.uniform1fv(this.addr,t)}function Yx(i,t){let e=Tr(t,this.size,2);i.uniform2fv(this.addr,e)}function Zx(i,t){let e=Tr(t,this.size,3);i.uniform3fv(this.addr,e)}function Jx(i,t){let e=Tr(t,this.size,4);i.uniform4fv(this.addr,e)}function $x(i,t){let e=Tr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kx(i,t){let e=Tr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Qx(i,t){let e=Tr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function jx(i,t){i.uniform1iv(this.addr,t)}function t_(i,t){i.uniform2iv(this.addr,t)}function e_(i,t){i.uniform3iv(this.addr,t)}function n_(i,t){i.uniform4iv(this.addr,t)}function i_(i,t){i.uniform1uiv(this.addr,t)}function s_(i,t){i.uniform2uiv(this.addr,t)}function r_(i,t){i.uniform3uiv(this.addr,t)}function a_(i,t){i.uniform4uiv(this.addr,t)}function o_(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=lc(Ad):a=Td;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function l_(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Id,r[a])}function c_(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=lc(Rd):a=Pd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function h_(i,t,e){let n=this.cache,s=t.length,r=oc(e,s);_n(n,r)||(i.uniform1iv(this.addr,r),vn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Cd,r[a])}function u_(i){switch(i){case 5126:return qx;case 35664:return Yx;case 35665:return Zx;case 35666:return Jx;case 35674:return $x;case 35675:return Kx;case 35676:return Qx;case 5124:case 35670:return jx;case 35667:case 35671:return t_;case 35668:case 35672:return e_;case 35669:case 35673:return n_;case 5125:return i_;case 36294:return s_;case 36295:return r_;case 36296:return a_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return l_;case 35680:case 36300:case 36308:case 36293:return c_;case 36289:case 36303:case 36311:case 36292:return h_}}var qh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xx(e.type)}},Yh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u_(e.type)}},Zh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Wh=/(\w+)(\])?(\[|\.)?/g;function hd(i,t){i.seq.push(t),i.map[t.id]=t}function f_(i,t,e){let n=i.name,s=n.length;for(Wh.lastIndex=0;;){let r=Wh.exec(n),a=Wh.lastIndex,o=r[1],u=r[2]==="]",h=r[3];if(u&&(o=o|0),h===void 0||h==="["&&a+2===s){hd(e,h===void 0?new qh(o,i,t):new Yh(o,i,t));break}else{let x=e.map[o];x===void 0&&(x=new Zh(o),hd(e,x)),e=x}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),u=t.getUniformLocation(e,o.name);f_(o,u,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(t,u.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ud(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d_=37297,p_=0;function m_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var fd=new ve;function g_(i){De._getMatrix(fd,De.workingColorSpace,i);let t=`mat3( ${fd.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case ra:return[t,"LinearTransferOETF"];case Ye:return[t,"sRGBTransferOETF"];default:return pe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function dd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+m_(i.getShaderSource(t),o)}else return r}function x_(i,t){let e=g_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var __={[yh]:"Linear",[Mh]:"Reinhard",[Sh]:"Cineon",[Da]:"ACESFilmic",[Eh]:"AgX",[wh]:"Neutral",[bh]:"Custom"};function v_(i,t){let e=__[t];return e===void 0?(pe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rc=new q;function y_(){De.getLuminanceCoefficients(rc);let i=rc.x.toFixed(4),t=rc.y.toFixed(4),e=rc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function M_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wa).join(`
`)}function S_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function b_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wa(i){return i!==""}function pd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function md(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var E_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Jh(i){return i.replace(E_,w_)}function w_(i,t){let e=Ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Jh(e)}var T_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gd(i){return i.replace(T_,A_)}function A_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xd(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var R_={[As]:"SHADOWMAP_TYPE_PCF",[vr]:"SHADOWMAP_TYPE_VSM"};function C_(i){return R_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var I_={[Mr]:"ENVMAP_MODE_REFRACTION"};function P_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":I_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var L_={[xl]:"ENVMAP_BLENDING_MULTIPLY",[If]:"ENVMAP_BLENDING_MIX",[Pf]:"ENVMAP_BLENDING_ADD"};function N_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":L_[i.combine]||"ENVMAP_BLENDING_NONE"}function D_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,u=C_(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=P_(e),x=N_(e),m=M_(e),g=S_(r),S=s.createProgram(),C,y,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),C.length>0&&(C+=`
`),y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Wa).join(`
`),y.length>0&&(y+=`
`)):(C=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wa).join(`
`),y=[xd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+u:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?Ce.tonemapping_pars_fragment:"",e.toneMapping!==Ii?v_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ce.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),y_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wa).join(`
`)),a=Jh(a),a=pd(a,e),a=md(a,e),o=Jh(o),o=pd(o,e),o=md(o,e),a=gd(a),o=gd(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,C=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,y=["#define varying in",e.glslVersion===Fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let c=v+C+a,P=v+y+o,M=ud(s,s.VERTEX_SHADER,c),w=ud(s,s.FRAGMENT_SHADER,P);s.attachShader(S,M),s.attachShader(S,w),e.index0AttributeName!==void 0?s.bindAttribLocation(S,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function T(F){if(i.debug.checkShaderErrors){let B=s.getProgramInfoLog(S)||"",J=s.getShaderInfoLog(M)||"",rt=s.getShaderInfoLog(w)||"",z=B.trim(),nt=J.trim(),ot=rt.trim(),it=!0,Rt=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(it=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,M,w);else{let at=dd(s,M,"vertex"),xt=dd(s,w,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+z+`
`+at+`
`+xt)}else z!==""?pe("WebGLProgram: Program Info Log:",z):(nt===""||ot==="")&&(Rt=!1);Rt&&(F.diagnostics={runnable:it,programLog:z,vertexShader:{log:nt,prefix:C},fragmentShader:{log:ot,prefix:y}})}s.deleteShader(M),s.deleteShader(w),_=new Er(s,S),I=b_(s,S)}let _;this.getUniforms=function(){return _===void 0&&T(this),_};let I;this.getAttributes=function(){return I===void 0&&T(this),I};let X=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=s.getProgramParameter(S,d_)),X},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p_++,this.cacheKey=t,this.usedTimes=1,this.program=S,this.vertexShader=M,this.fragmentShader=w,this}var U_=0,$h=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kh(t),e.set(t,n)),n}},Kh=class{constructor(t){this.id=U_++,this.code=t,this.usedTimes=0}};function F_(i){return i===ms||i===ka||i===Ga}function O_(i,t,e,n,s,r){let a=new la,o=new $h,u=new Set,h=[],p=new Map,x=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return u.add(_),_===0?"uv":`uv${_}`}function S(_,I,X,F,B,J){let rt=F.fog,z=B.geometry,nt=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?F.environment:null,ot=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,it=t.get(_.envMap||nt,ot),Rt=m[_.type],at=n.precision;_.precision!==null&&(at=n.getMaxPrecision(_.precision),at!==_.precision&&pe("WebGLProgram.getParameters:",_.precision,"not supported, using",at,"instead."));let xt=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,St=xt!==void 0?xt.length:0,Jt=0;z.morphAttributes.position!==void 0&&(Jt=1),z.morphAttributes.normal!==void 0&&(Jt=2),z.morphAttributes.color!==void 0&&(Jt=3);let re,ut,Xt,bt;if(Rt){let Vt=Li[Rt];re=Vt.vertexShader,ut=Vt.fragmentShader}else{re=_.vertexShader,ut=_.fragmentShader;let Vt=o.getVertexShaderStage(_),Fe=o.getFragmentShaderStage(_);o.update(_,Vt,Fe),Xt=Vt.id,bt=Fe.id}let oe=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),ae=B.isInstancedMesh===!0,Ze=B.isBatchedMesh===!0,le=!!_.map,Ae=!!_.matcap,Pe=!!it,_t=Pe&&it.isPMREMTexture===!0,Ht=!!_.aoMap,kt=!!_.lightMap,Ot=!!_.bumpMap&&_.wireframe===!1,Et=!!_.normalMap,fe=!!_.displacementMap,ct=!!_.emissiveMap,be=!!_.metalnessMap,Ee=!!_.roughnessMap,Ue=_.anisotropy>0,H=_.clearcoat>0,je=_.diffuseRoughness>0,Te=_.dispersion>0,ee=_.retroreflectivity>0,Nt=_.iridescence>0,Qe=_.sheen>0,se=_.transmission>0,ce=Ue&&!!_.anisotropyMap,L=H&&!!_.clearcoatMap,E=H&&!!_.clearcoatNormalMap,K=H&&!!_.clearcoatRoughnessMap,wt=je&&!!_.diffuseRoughnessMap,vt=Nt&&!!_.iridescenceMap,Bt=Nt&&!!_.iridescenceThicknessMap,yt=Qe&&!!_.sheenColorMap,ht=Qe&&!!_.sheenRoughnessMap,ft=!!_.specularMap,Dt=!!_.specularColorMap,O=!!_.specularIntensityMap,pt=se&&!!_.transmissionMap,lt=se&&!!_.thicknessMap,Wt=!!_.gradientMap,Ft=!!_.alphaMap,Gt=_.alphaTest>0,qt=!!_.alphaHash,ne=!!_.extensions,Tt=Ii;_.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(Tt=i.toneMapping);let te=_t?it.isCompressedCubeTexture?it.image[0].mipmaps:it.mipmaps:null,Me={shaderID:Rt,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:ut,defines:_.defines,customVertexShaderID:Xt,customFragmentShaderID:bt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:at,batching:Ze,batchingColor:Ze&&B._colorsTexture!==null,instancing:ae,instancingColor:ae&&B.instanceColor!==null,instancingMorph:ae&&B.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:le,matcap:Ae,envMap:Pe,envMapMode:Pe&&it.mapping,envMapPMREM:_t,envMapMaxLod:_t?te.length-1:null,envMapSize:_t?te[0].width:null,aoMap:Ht,lightMap:kt,bumpMap:Ot,normalMap:Et,displacementMap:fe,emissiveMap:ct,normalMapObjectSpace:Et&&_.normalMapType===Df,normalMapTangentSpace:Et&&_.normalMapType===Ha,packedNormalMap:Et&&_.normalMapType===Ha&&F_(_.normalMap.format),metalnessMap:be,roughnessMap:Ee,anisotropy:Ue,anisotropyMap:ce,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:E,clearcoatRoughnessMap:K,diffuseRoughness:je,diffuseRoughnessMap:wt,dispersion:Te,retroreflection:ee,iridescence:Nt,iridescenceMap:vt,iridescenceThicknessMap:Bt,sheen:Qe,sheenColorMap:yt,sheenRoughnessMap:ht,specularMap:ft,specularColorMap:Dt,specularIntensityMap:O,transmission:se,transmissionMap:pt,thicknessMap:lt,gradientMap:Wt,opaque:_.transparent===!1&&_.blending===yr&&_.alphaToCoverage===!1,alphaMap:Ft,alphaTest:Gt,alphaHash:qt,combine:_.combine,mapUv:le&&g(_.map.channel),aoMapUv:Ht&&g(_.aoMap.channel),lightMapUv:kt&&g(_.lightMap.channel),bumpMapUv:Ot&&g(_.bumpMap.channel),normalMapUv:Et&&g(_.normalMap.channel),displacementMapUv:fe&&g(_.displacementMap.channel),emissiveMapUv:ct&&g(_.emissiveMap.channel),metalnessMapUv:be&&g(_.metalnessMap.channel),roughnessMapUv:Ee&&g(_.roughnessMap.channel),anisotropyMapUv:ce&&g(_.anisotropyMap.channel),clearcoatMapUv:L&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:E&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:K&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:wt&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:yt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:ht&&g(_.sheenRoughnessMap.channel),specularMapUv:ft&&g(_.specularMap.channel),specularColorMapUv:Dt&&g(_.specularColorMap.channel),specularIntensityMapUv:O&&g(_.specularIntensityMap.channel),transmissionMapUv:pt&&g(_.transmissionMap.channel),thicknessMapUv:lt&&g(_.thicknessMap.channel),alphaMapUv:Ft&&g(_.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(Et||Ue),vertexNormals:!!z.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!z.attributes.uv&&(le||Ft),fog:!!rt,useFog:_.fog===!0,fogExp2:!!rt&&rt.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||z.attributes.normal===void 0&&Et===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Ut,skinning:B.isSkinnedMesh===!0,hasPositionAttribute:z.attributes.position!==void 0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Jt,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:J.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&X.length>0,shadowMapType:i.shadowMap.type,toneMapping:Tt,decodeVideoTexture:le&&_.map.isVideoTexture===!0&&De.getTransfer(_.map.colorSpace)===Ye,decodeVideoTextureEmissive:ct&&_.emissiveMap.isVideoTexture===!0&&De.getTransfer(_.emissiveMap.colorSpace)===Ye,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===zn,flipSided:_.side===An,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ne&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ne&&_.extensions.multiDraw===!0||Ze)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=u.has(1),Me.vertexUv2s=u.has(2),Me.vertexUv3s=u.has(3),u.clear(),Me}function C(_){let I=[];if(_.shaderID?I.push(_.shaderID):(I.push(_.customVertexShaderID),I.push(_.customFragmentShaderID)),_.defines!==void 0)for(let X in _.defines)I.push(X),I.push(_.defines[X]);return _.isRawShaderMaterial===!1&&(y(I,_),v(I,_),I.push(i.outputColorSpace)),I.push(_.customProgramCacheKey),I.join()}function y(_,I){_.push(I.precision),_.push(I.outputColorSpace),_.push(I.envMapMode),_.push(I.envMapPMREM),_.push(I.envMapMaxLod),_.push(I.envMapSize),_.push(I.mapUv),_.push(I.alphaMapUv),_.push(I.lightMapUv),_.push(I.aoMapUv),_.push(I.bumpMapUv),_.push(I.normalMapUv),_.push(I.displacementMapUv),_.push(I.emissiveMapUv),_.push(I.metalnessMapUv),_.push(I.roughnessMapUv),_.push(I.anisotropyMapUv),_.push(I.clearcoatMapUv),_.push(I.clearcoatNormalMapUv),_.push(I.clearcoatRoughnessMapUv),_.push(I.diffuseRoughnessMapUv),_.push(I.iridescenceMapUv),_.push(I.iridescenceThicknessMapUv),_.push(I.sheenColorMapUv),_.push(I.sheenRoughnessMapUv),_.push(I.specularMapUv),_.push(I.specularColorMapUv),_.push(I.specularIntensityMapUv),_.push(I.transmissionMapUv),_.push(I.thicknessMapUv),_.push(I.combine),_.push(I.fogExp2),_.push(I.sizeAttenuation),_.push(I.morphTargetsCount),_.push(I.numSunLights),_.push(I.numDirLights),_.push(I.numPointLights),_.push(I.numSpotLights),_.push(I.numSpotLightMaps),_.push(I.numHemiLights),_.push(I.numRectAreaLights),_.push(I.numSunLightShadows),_.push(I.numDirLightShadows),_.push(I.numPointLightShadows),_.push(I.numSpotLightShadows),_.push(I.numSpotLightShadowsWithMaps),_.push(I.numLightProbes),_.push(I.numLightProbeGrids),_.push(I.shadowMapType),_.push(I.toneMapping),_.push(I.numClippingPlanes),_.push(I.numClipIntersection),_.push(I.depthPacking)}function v(_,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function c(_){let I=m[_.type],X;if(I){let F=Li[I];X=Qf.clone(F.uniforms)}else X=_.uniforms;return X}function P(_,I){let X=p.get(I);return X!==void 0?++X.usedTimes:(X=new D_(i,I,_,s),h.push(X),p.set(I,X)),X}function M(_){if(--_.usedTimes===0){let I=h.indexOf(_);h[I]=h[h.length-1],h.pop(),p.delete(_.cacheKey),_.destroy()}}function w(_){o.remove(_)}function T(){o.dispose()}return{getParameters:S,getProgramCacheKey:C,getUniforms:c,acquireProgram:P,releaseProgram:M,releaseShaderCache:w,programs:h,dispose:T}}function B_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function z_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function _d(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function o(m,g,S,C,y,v){let c=i[t];return c===void 0?(c={id:m.id,object:m,geometry:g,material:S,materialVariant:a(m),groupOrder:C,renderOrder:m.renderOrder,z:y,group:v},i[t]=c):(c.id=m.id,c.object=m,c.geometry=g,c.material=S,c.materialVariant=a(m),c.groupOrder=C,c.renderOrder=m.renderOrder,c.z=y,c.group=v),t++,c}function u(m,g,S,C,y,v,c){c.reversedDepth===!0&&(y=-y);let P=o(m,g,S,C,y,v);S.transmission>0?n.push(P):S.transparent===!0?s.push(P):e.push(P)}function h(m,g,S,C,y,v){let c=o(m,g,S,C,y,v);S.transmission>0?n.unshift(c):S.transparent===!0?s.unshift(c):e.unshift(c)}function p(m,g){e.length>1&&e.sort(m||z_),n.length>1&&n.sort(g||_d),s.length>1&&s.sort(g||_d)}function x(){for(let m=t,g=i.length;m<g;m++){let S=i[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:x,sort:p}}function k_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vd,i.set(n,[a])):s>=r.length?(a=new vd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function G_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new q,color:new de};break;case"SpotLight":e={position:new q,direction:new q,color:new de,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new q,color:new de,distance:0,decay:0};break;case"HemisphereLight":e={direction:new q,skyColor:new de,groundColor:new de};break;case"RectAreaLight":e={color:new de,position:new q,halfWidth:new q,halfHeight:new q};break}return i[t.id]=e,e}}}function H_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V_=0;function W_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function X_(i){let t=new G_,e=H_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new q);let s=new q,r=new We,a=new We;function o(h){let p=0,x=0,m=0;for(let J=0;J<9;J++)n.probe[J].set(0,0,0);let g=0,S=0,C=0,y=0,v=0,c=0,P=0,M=0,w=0,T=0,_=0,I=0,X=0,F=0;h.sort(W_);for(let J=0,rt=h.length;J<rt;J++){let z=h[J],nt=z.color,ot=z.intensity,it=z.distance,Rt=null;if(z.shadow&&z.shadow.map&&(z.shadow.map.texture.format===ms?Rt=z.shadow.map.texture:Rt=z.shadow.map.depthTexture||z.shadow.map.texture),z.isAmbientLight)p+=nt.r*ot,x+=nt.g*ot,m+=nt.b*ot;else if(z.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(z.sh.coefficients[at],ot);F++}else if(z.isSunLight){let at=t.get(z);if(at.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let xt=z.shadow,St=e.get(z);St.shadowIntensity=xt.intensity,St.shadowBias=xt.bias,St.shadowNormalBias=xt.normalBias,St.shadowRadius=xt.radius,St.shadowMapSize.copy(xt.mapSize).multiply(xt.getFrameExtents()),n.sunShadow[S]=St,n.sunShadowMap[S]=Rt;let Jt=xt.getViewportCount();for(let re=0;re<Jt;re++)n.sunShadowMatrix[C+re]=xt.getMatrix(re),n.sunShadowCascade[C+re]=xt._cascadeData[re];C+=Jt,S++}n.sun[g]=at,g++}else if(z.isDirectionalLight){let at=t.get(z);if(at.color.copy(z.color).multiplyScalar(z.intensity),z.castShadow){let xt=z.shadow,St=e.get(z);St.shadowIntensity=xt.intensity,St.shadowBias=xt.bias,St.shadowNormalBias=xt.normalBias,St.shadowRadius=xt.radius,St.shadowMapSize=xt.mapSize,n.directionalShadow[y]=St,n.directionalShadowMap[y]=Rt,n.directionalShadowMatrix[y]=z.shadow.matrix,w++}n.directional[y]=at,y++}else if(z.isSpotLight){let at=t.get(z);at.position.setFromMatrixPosition(z.matrixWorld),at.color.copy(nt).multiplyScalar(ot),at.distance=it,at.coneCos=Math.cos(z.angle),at.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),at.decay=z.decay,n.spot[c]=at;let xt=z.shadow;if(z.map&&(n.spotLightMap[I]=z.map,I++,xt.updateMatrices(z),z.castShadow&&X++),n.spotLightMatrix[c]=xt.matrix,z.castShadow){let St=e.get(z);St.shadowIntensity=xt.intensity,St.shadowBias=xt.bias,St.shadowNormalBias=xt.normalBias,St.shadowRadius=xt.radius,St.shadowMapSize=xt.mapSize,n.spotShadow[c]=St,n.spotShadowMap[c]=Rt,_++}c++}else if(z.isRectAreaLight){let at=t.get(z);at.color.copy(nt).multiplyScalar(ot),at.halfWidth.set(z.width*.5,0,0),at.halfHeight.set(0,z.height*.5,0),n.rectArea[P]=at,P++}else if(z.isPointLight){let at=t.get(z);if(at.color.copy(z.color).multiplyScalar(z.intensity),at.distance=z.distance,at.decay=z.decay,z.castShadow){let xt=z.shadow,St=e.get(z);St.shadowIntensity=xt.intensity,St.shadowBias=xt.bias,St.shadowNormalBias=xt.normalBias,St.shadowRadius=xt.radius,St.shadowMapSize=xt.mapSize,St.shadowCameraNear=xt.camera.near,St.shadowCameraFar=xt.camera.far,n.pointShadow[v]=St,n.pointShadowMap[v]=Rt,n.pointShadowMatrix[v]=z.shadow.matrix,T++}n.point[v]=at,v++}else if(z.isHemisphereLight){let at=t.get(z);at.skyColor.copy(z.color).multiplyScalar(ot),at.groundColor.copy(z.groundColor).multiplyScalar(ot),n.hemi[M]=at,M++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Zt.LTC_FLOAT_1,n.rectAreaLTC2=Zt.LTC_FLOAT_2):(n.rectAreaLTC1=Zt.LTC_HALF_1,n.rectAreaLTC2=Zt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=x,n.ambient[2]=m;let B=n.hash;(B.sunLength!==g||B.directionalLength!==y||B.pointLength!==v||B.spotLength!==c||B.rectAreaLength!==P||B.hemiLength!==M||B.numSunShadows!==S||B.numDirectionalShadows!==w||B.numPointShadows!==T||B.numSpotShadows!==_||B.numSpotMaps!==I||B.numLightProbes!==F)&&(n.sun.length=g,n.directional.length=y,n.spot.length=c,n.rectArea.length=P,n.point.length=v,n.hemi.length=M,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+I-X,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=X,n.numLightProbes=F,B.sunLength=g,B.directionalLength=y,B.pointLength=v,B.spotLength=c,B.rectAreaLength=P,B.hemiLength=M,B.numSunShadows=S,B.numDirectionalShadows=w,B.numPointShadows=T,B.numSpotShadows=_,B.numSpotMaps=I,B.numLightProbes=F,n.version=V_++)}function u(h,p){let x=0,m=0,g=0,S=0,C=0,y=0,v=p.matrixWorldInverse;for(let c=0,P=h.length;c<P;c++){let M=h[c];if(M.isSunLight){let w=n.sun[x];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(v),x++}else if(M.isDirectionalLight){let w=n.directional[m];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),m++}else if(M.isSpotLight){let w=n.spot[S];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(v),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(v),S++}else if(M.isRectAreaLight){let w=n.rectArea[C];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(v),a.identity(),r.copy(M.matrixWorld),r.premultiply(v),a.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),C++}else if(M.isPointLight){let w=n.point[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(v),g++}else if(M.isHemisphereLight){let w=n.hemi[y];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(v),y++}}}return{setup:o,setupView:u,state:n}}function yd(i){let t=new X_(i),e=[],n=[],s=[];function r(x){p.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function o(x){n.push(x)}function u(){t.setup(e),s.sort((x,m)=>x.priority-m.priority||x.id-m.id)}function h(x){t.setupView(e,x)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:o}}function q_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new yd(i),t.set(s,[o])):r>=a.length?(o=new yd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Y_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,J_=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],$_=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],Md=new We,Va=new q,Xh=new q;function K_(i,t,e){let n=new cs,s=new zt,r=new zt,a=new en,o=new sl,u=new rl,h={},p=e.maxTextureSize,x={[ps]:An,[An]:ps,[zn]:zn},m=new Ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new zt},radius:{value:4}},vertexShader:Y_,fragmentShader:Z_}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let S=new fn;S.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new Xe(S,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=As;let v=this.type;this.render=function(T,_,I){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||T.length===0)return;this.type===uf&&(pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=As);let X=i.getRenderTarget(),F=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),J=i.state;J.setBlending(Rs),J.buffers.depth.getReversed()===!0?J.buffers.color.setClear(0,0,0,0):J.buffers.color.setClear(1,1,1,1),J.buffers.depth.setTest(!0),J.setScissorTest(!1);let rt=v!==this.type;rt&&_.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(nt=>nt.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,nt=T.length;z<nt;z++){let ot=T[z],it=ot.shadow;if(it===void 0){pe("WebGLShadowMap:",ot,"has no shadow.");continue}if(it.autoUpdate===!1&&it.needsUpdate===!1)continue;s.copy(it.mapSize);let Rt=it.getFrameExtents();s.multiply(Rt),r.copy(it.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Rt.x),s.x=r.x*Rt.x,it.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Rt.y),s.y=r.y*Rt.y,it.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(it.camera._reversedDepth=at,it.map===null||rt===!0){if(it.map!==null&&(it.map.depthTexture!==null&&(it.map.depthTexture.dispose(),it.map.depthTexture=null),it.map.dispose()),this.type===vr){if(ot.isPointLight){pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}it.map=new Bn(s.x,s.y,{format:ms,type:_i,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),it.map.texture.name=ot.name+".shadowMap",it.map.depthTexture=new Yi(s.x,s.y,oi),it.map.depthTexture.name=ot.name+".shadowMapDepth",it.map.depthTexture.format=Xi,it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=Sn,it.map.depthTexture.magFilter=Sn}else ot.isPointLight?(it.map=new Xa(s.x),it.map.depthTexture=new ma(s.x,xi)):(it.map=new Bn(s.x,s.y),it.map.depthTexture=new Yi(s.x,s.y,xi)),it.map.depthTexture.name=ot.name+".shadowMap",it.map.depthTexture.format=Xi,this.type===As?(it.map.depthTexture.compareFunction=at?Dh:Nh,it.map.depthTexture.minFilter=Fn,it.map.depthTexture.magFilter=Fn):(it.map.depthTexture.compareFunction=null,it.map.depthTexture.minFilter=Sn,it.map.depthTexture.magFilter=Sn);it.camera.updateProjectionMatrix()}it.map.isWebGLCubeRenderTarget!==!0&&(it.map.width!==s.x||it.map.height!==s.y)&&it.map.setSize(s.x,s.y);let xt=it.map.isWebGLCubeRenderTarget?6:it.getViewportCount();ot.isPointLight!==!0&&it.updateMatrices(ot,I);let St=(it.camera.layers.mask&4294967294)!==0?it.camera.layers:I.layers;for(let Jt=0;Jt<xt;Jt++){let re=it.getCamera(Jt);if(ot.isPointLight){let ut=it.camera,Xt=it.matrix,bt=ot.distance||ut.far;bt!==ut.far&&(ut.far=bt,ut.updateProjectionMatrix()),Va.setFromMatrixPosition(ot.matrixWorld),ut.position.copy(Va),Xh.copy(ut.position),Xh.add(J_[Jt]),ut.up.copy($_[Jt]),ut.lookAt(Xh),ut.updateMatrixWorld(),Xt.makeTranslation(-Va.x,-Va.y,-Va.z),Md.multiplyMatrices(ut.projectionMatrix,ut.matrixWorldInverse),it._frustum.setFromProjectionMatrix(Md,ut.coordinateSystem,ut.reversedDepth)}if(it.map.isWebGLCubeRenderTarget)i.setRenderTarget(it.map,Jt),i.clear();else{Jt===0&&(i.setRenderTarget(it.map),i.clear());let ut=it.getViewport(Jt);a.set(r.x*ut.x,r.y*ut.y,r.x*ut.z,r.y*ut.w),J.viewport(a)}n=it.getFrustum(Jt),M(_,I,re,ot,St,this.type)}it.isPointLightShadow!==!0&&this.type===vr&&c(it,I),it.needsUpdate=!1}v=this.type,y.needsUpdate=!1,i.setRenderTarget(X,F,B)};function c(T,_){let I=t.update(C);m.defines.VSM_SAMPLES!==T.blurSamples&&(m.defines.VSM_SAMPLES=T.blurSamples,g.defines.VSM_SAMPLES=T.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),T.mapPass===null?T.mapPass=new Bn(s.x,s.y,{format:ms,type:_i}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),m.uniforms.shadow_pass.value=T.map.depthTexture,m.uniforms.resolution.value.set(T.map.width,T.map.height),m.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(_,null,I,m,C,null),g.uniforms.shadow_pass.value=T.mapPass.texture,g.uniforms.resolution.value.set(T.map.width,T.map.height),g.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(_,null,I,g,C,null)}function P(T,_,I,X){let F=null,B=I.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)F=B;else if(F=I.isPointLight===!0?u:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let J=F.uuid,rt=_.uuid,z=h[J];z===void 0&&(z={},h[J]=z);let nt=z[rt];nt===void 0&&(nt=F.clone(),z[rt]=nt,_.addEventListener("dispose",w)),F=nt}if(F.visible=_.visible,F.wireframe=_.wireframe,X===vr?F.side=_.shadowSide!==null?_.shadowSide:_.side:F.side=_.shadowSide!==null?_.shadowSide:x[_.side],F.alphaMap=_.alphaMap,F.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,F.map=_.map,F.clipShadows=_.clipShadows,F.clippingPlanes=_.clippingPlanes,F.clipIntersection=_.clipIntersection,F.displacementMap=_.displacementMap,F.displacementScale=_.displacementScale,F.displacementBias=_.displacementBias,F.wireframeLinewidth=_.wireframeLinewidth,F.linewidth=_.linewidth,I.isPointLight===!0&&F.isMeshDistanceMaterial===!0){let J=i.properties.get(F);J.light=I}return F}function M(T,_,I,X,F,B){if(T.visible===!1)return;if(T.layers.test(F)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&B===vr)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,T.matrixWorld);let z=t.update(T),nt=T.material;if(Array.isArray(nt)){let ot=z.groups;for(let it=0,Rt=ot.length;it<Rt;it++){let at=ot[it],xt=nt[at.materialIndex];if(xt&&xt.visible){let St=P(T,xt,X,B);T.onBeforeShadow(i,T,_,I,z,St,at),i.renderBufferDirect(I,null,z,St,T,at),T.onAfterShadow(i,T,_,I,z,St,at)}}}else if(nt.visible){let ot=P(T,nt,X,B);T.onBeforeShadow(i,T,_,I,z,ot,null),i.renderBufferDirect(I,null,z,ot,T,null),T.onAfterShadow(i,T,_,I,z,ot,null)}}let rt=T.children;for(let z=0,nt=rt.length;z<nt;z++)M(rt[z],_,I,X,F,B)}function w(T){T.target.removeEventListener("dispose",w);for(let I in h){let X=h[I],F=T.target.uuid;F in X&&(X[F].dispose(),delete X[F])}}}function Q_(i,t){function e(){let O=!1,pt=new en,lt=null,Wt=new en(0,0,0,0);return{setMask:function(Ft){lt!==Ft&&!O&&(i.colorMask(Ft,Ft,Ft,Ft),lt=Ft)},setLocked:function(Ft){O=Ft},setClear:function(Ft,Gt,qt,ne,Tt){Tt===!0&&(Ft*=ne,Gt*=ne,qt*=ne),pt.set(Ft,Gt,qt,ne),Wt.equals(pt)===!1&&(i.clearColor(Ft,Gt,qt,ne),Wt.copy(pt))},reset:function(){O=!1,lt=null,Wt.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,lt=null,Wt=null,Ft=null;return{setReversed:function(Gt){if(pt!==Gt){let qt=t.get("EXT_clip_control");Gt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Gt;let ne=Ft;Ft=null,this.setClear(ne)}},getReversed:function(){return pt},setTest:function(Gt){Gt?Ut(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Gt){lt!==Gt&&!O&&(i.depthMask(Gt),lt=Gt)},setFunc:function(Gt){if(pt&&(Gt=Xf[Gt]),Wt!==Gt){switch(Gt){case Oo:i.depthFunc(i.NEVER);break;case Bo:i.depthFunc(i.ALWAYS);break;case zo:i.depthFunc(i.LESS);break;case sr:i.depthFunc(i.LEQUAL);break;case ko:i.depthFunc(i.EQUAL);break;case Go:i.depthFunc(i.GEQUAL);break;case Ho:i.depthFunc(i.GREATER);break;case Vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Wt=Gt}},setLocked:function(Gt){O=Gt},setClear:function(Gt){Ft!==Gt&&(Ft=Gt,pt&&(Gt=1-Gt),i.clearDepth(Gt))},reset:function(){O=!1,lt=null,Wt=null,Ft=null,pt=!1}}}function s(){let O=!1,pt=null,lt=null,Wt=null,Ft=null,Gt=null,qt=null,ne=null,Tt=null;return{setTest:function(te){O||(te?Ut(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(te){pt!==te&&!O&&(i.stencilMask(te),pt=te)},setFunc:function(te,Me,Vt){(lt!==te||Wt!==Me||Ft!==Vt)&&(i.stencilFunc(te,Me,Vt),lt=te,Wt=Me,Ft=Vt)},setOp:function(te,Me,Vt){(Gt!==te||qt!==Me||ne!==Vt)&&(i.stencilOp(te,Me,Vt),Gt=te,qt=Me,ne=Vt)},setLocked:function(te){O=te},setClear:function(te){Tt!==te&&(i.clearStencil(te),Tt=te)},reset:function(){O=!1,pt=null,lt=null,Wt=null,Ft=null,Gt=null,qt=null,ne=null,Tt=null}}}let r=new e,a=new n,o=new s,u={},h=new WeakMap,p={},x={},m={},g=new WeakMap,S=[],C=null,y=!1,v=null,c=null,P=null,M=null,w=null,T=null,_=null,I=new de(0,0,0),X=0,F=!1,B=null,J=null,rt=null,z=null,nt=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),it=!1,Rt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(Rt=parseFloat(/^WebGL (\d)/.exec(at)[1]),it=Rt>=1):at.indexOf("OpenGL ES")!==-1&&(Rt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),it=Rt>=2);let xt=null,St={},Jt=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),ut=new en().fromArray(Jt),Xt=new en().fromArray(re);function bt(O,pt,lt,Wt){let Ft=new Uint8Array(4),Gt=i.createTexture();i.bindTexture(O,Gt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<lt;qt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Wt,0,i.RGBA,i.UNSIGNED_BYTE,Ft):i.texImage2D(pt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ft);return Gt}let oe={};oe[i.TEXTURE_2D]=bt(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=bt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=bt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=bt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ut(i.DEPTH_TEST),a.setFunc(sr),Ot(!1),Et(ph),Ut(i.CULL_FACE),Ht(Rs);function Ut(O){p[O]!==!0&&(i.enable(O),p[O]=!0)}function ae(O){p[O]!==!1&&(i.disable(O),p[O]=!1)}function Ze(O,pt){return m[O]!==pt?(i.bindFramebuffer(O,pt),m[O]=pt,O===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function le(O,pt){let lt=S,Wt=!1;if(O){lt=g.get(pt),lt===void 0&&(lt=[],g.set(pt,lt));let Ft=O.textures;if(lt.length!==Ft.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Gt=0,qt=Ft.length;Gt<qt;Gt++)lt[Gt]=i.COLOR_ATTACHMENT0+Gt;lt.length=Ft.length,Wt=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,Wt=!0);Wt&&i.drawBuffers(lt)}function Ae(O){return C!==O?(i.useProgram(O),C=O,!0):!1}let Pe={[Cs]:i.FUNC_ADD,[df]:i.FUNC_SUBTRACT,[pf]:i.FUNC_REVERSE_SUBTRACT};Pe[mf]=i.MIN,Pe[gf]=i.MAX;let _t={[xf]:i.ZERO,[_f]:i.ONE,[vf]:i.SRC_COLOR,[_h]:i.SRC_ALPHA,[wf]:i.SRC_ALPHA_SATURATE,[bf]:i.DST_COLOR,[Mf]:i.DST_ALPHA,[yf]:i.ONE_MINUS_SRC_COLOR,[vh]:i.ONE_MINUS_SRC_ALPHA,[Ef]:i.ONE_MINUS_DST_COLOR,[Sf]:i.ONE_MINUS_DST_ALPHA,[Tf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[Rf]:i.CONSTANT_ALPHA,[Cf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(O,pt,lt,Wt,Ft,Gt,qt,ne,Tt,te){if(O===Rs){y===!0&&(ae(i.BLEND),y=!1);return}if(y===!1&&(Ut(i.BLEND),y=!0),O!==ff){if(O!==v||te!==F){if((c!==Cs||w!==Cs)&&(i.blendEquation(i.FUNC_ADD),c=Cs,w=Cs),te)switch(O){case yr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mh:i.blendFunc(i.ONE,i.ONE);break;case gh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case xh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",O);break}else switch(O){case yr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case mh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case gh:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",O);break}P=null,M=null,T=null,_=null,I.set(0,0,0),X=0,v=O,F=te}return}Ft=Ft||pt,Gt=Gt||lt,qt=qt||Wt,(pt!==c||Ft!==w)&&(i.blendEquationSeparate(Pe[pt],Pe[Ft]),c=pt,w=Ft),(lt!==P||Wt!==M||Gt!==T||qt!==_)&&(i.blendFuncSeparate(_t[lt],_t[Wt],_t[Gt],_t[qt]),P=lt,M=Wt,T=Gt,_=qt),(ne.equals(I)===!1||Tt!==X)&&(i.blendColor(ne.r,ne.g,ne.b,Tt),I.copy(ne),X=Tt),v=O,F=!1}function kt(O,pt){O.side===zn?ae(i.CULL_FACE):Ut(i.CULL_FACE);let lt=O.side===An;pt&&(lt=!lt),Ot(lt),O.blending===yr&&O.transparent===!1?Ht(Rs):Ht(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);let Wt=O.stencilWrite;o.setTest(Wt),Wt&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),ct(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Ut(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(O){B!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),B=O)}function Et(O){O!==cf?(Ut(i.CULL_FACE),O!==J&&(O===ph?i.cullFace(i.BACK):O===hf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),J=O}function fe(O){O!==rt&&(it&&i.lineWidth(O),rt=O)}function ct(O,pt,lt){O?(Ut(i.POLYGON_OFFSET_FILL),(z!==pt||nt!==lt)&&(z=pt,nt=lt,a.getReversed()&&(pt=-pt,lt=-lt),i.polygonOffset(pt,lt))):ae(i.POLYGON_OFFSET_FILL)}function be(O){O?Ut(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function Ee(O){O===void 0&&(O=i.TEXTURE0+ot-1),xt!==O&&(i.activeTexture(O),xt=O)}function Ue(O,pt,lt){lt===void 0&&(xt===null?lt=i.TEXTURE0+ot-1:lt=xt);let Wt=St[lt];Wt===void 0&&(Wt={type:void 0,texture:void 0},St[lt]=Wt),(Wt.type!==O||Wt.texture!==pt)&&(xt!==lt&&(i.activeTexture(lt),xt=lt),i.bindTexture(O,pt||oe[O]),Wt.type=O,Wt.texture=pt)}function H(){let O=St[xt];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(O){ge("WebGLState:",O)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(O){ge("WebGLState:",O)}}function ee(){try{i.texSubImage2D(...arguments)}catch(O){ge("WebGLState:",O)}}function Nt(){try{i.texSubImage3D(...arguments)}catch(O){ge("WebGLState:",O)}}function Qe(){try{i.compressedTexSubImage2D(...arguments)}catch(O){ge("WebGLState:",O)}}function se(){try{i.compressedTexSubImage3D(...arguments)}catch(O){ge("WebGLState:",O)}}function ce(){try{i.texStorage2D(...arguments)}catch(O){ge("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){ge("WebGLState:",O)}}function E(){try{i.texImage2D(...arguments)}catch(O){ge("WebGLState:",O)}}function K(){try{i.texImage3D(...arguments)}catch(O){ge("WebGLState:",O)}}function wt(O){return x[O]!==void 0?x[O]:i.getParameter(O)}function vt(O,pt){x[O]!==pt&&(i.pixelStorei(O,pt),x[O]=pt)}function Bt(O){ut.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),ut.copy(O))}function yt(O){Xt.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),Xt.copy(O))}function ht(O,pt){let lt=h.get(pt);lt===void 0&&(lt=new WeakMap,h.set(pt,lt));let Wt=lt.get(O);Wt===void 0&&(Wt=i.getUniformBlockIndex(pt,O.name),i.uniformBlockBinding(pt,Wt,Wt),lt.set(O,Wt))}function ft(O,pt,lt){let Ft=h.get(pt).get(O);u[Ft]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ft,lt),u[Ft]=lt)}function Dt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},x={},xt=null,St={},m={},u={},g=new WeakMap,S=[],C=null,y=!1,v=null,c=null,P=null,M=null,w=null,T=null,_=null,I=new de(0,0,0),X=0,F=!1,B=null,J=null,rt=null,z=null,nt=null,ut.set(0,0,i.canvas.width,i.canvas.height),Xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ut,disable:ae,bindFramebuffer:Ze,drawBuffers:le,useProgram:Ae,setBlending:Ht,setMaterial:kt,setFlipSided:Ot,setCullFace:Et,setLineWidth:fe,setPolygonOffset:ct,setScissorTest:be,activeTexture:Ee,bindTexture:Ue,unbindTexture:H,compressedTexImage2D:je,compressedTexImage3D:Te,texImage2D:E,texImage3D:K,pixelStorei:vt,getParameter:wt,updateUBOMapping:ht,uniformBlockBinding:ft,texStorage2D:ce,texStorage3D:L,texSubImage2D:ee,texSubImage3D:Nt,compressedTexSubImage2D:Qe,compressedTexSubImage3D:se,scissor:Bt,viewport:yt,reset:Dt}}function j_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new zt,p=new WeakMap,x=new Set,m,g=new WeakMap,S=new Set,C=new FinalizationRegistry(L=>S.delete(L)),y=!1;try{y=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,E){return y?new OffscreenCanvas(L,E):aa("canvas")}function c(L,E,K){let wt=1,vt=ce(L);if((vt.width>K||vt.height>K)&&(wt=K/Math.max(vt.width,vt.height)),wt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Bt=Math.floor(wt*vt.width),yt=Math.floor(wt*vt.height);m===void 0&&(m=v(Bt,yt));let ht=E?v(Bt,yt):m;return ht.width=Bt,ht.height=yt,ht.getContext("2d").drawImage(L,0,0,Bt,yt),pe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+Bt+"x"+yt+")."),ht}else return"data"in L&&pe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function P(L){return L.generateMipmaps}function M(L){i.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(L,E,K,wt,vt,Bt=!1){if(L!==null){if(i[L]!==void 0)return i[L];pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let yt;wt&&(yt=t.get("EXT_texture_norm16"),yt||pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=E;if(E===i.RED&&(K===i.FLOAT&&(ht=i.R32F),K===i.HALF_FLOAT&&(ht=i.R16F),K===i.UNSIGNED_BYTE&&(ht=i.R8),K===i.UNSIGNED_SHORT&&yt&&(ht=yt.R16_EXT),K===i.SHORT&&yt&&(ht=yt.R16_SNORM_EXT)),E===i.RED_INTEGER&&(K===i.UNSIGNED_BYTE&&(ht=i.R8UI),K===i.UNSIGNED_SHORT&&(ht=i.R16UI),K===i.UNSIGNED_INT&&(ht=i.R32UI),K===i.BYTE&&(ht=i.R8I),K===i.SHORT&&(ht=i.R16I),K===i.INT&&(ht=i.R32I)),E===i.RG&&(K===i.FLOAT&&(ht=i.RG32F),K===i.HALF_FLOAT&&(ht=i.RG16F),K===i.UNSIGNED_BYTE&&(ht=i.RG8),K===i.UNSIGNED_SHORT&&yt&&(ht=yt.RG16_EXT),K===i.SHORT&&yt&&(ht=yt.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(K===i.UNSIGNED_BYTE&&(ht=i.RG8UI),K===i.UNSIGNED_SHORT&&(ht=i.RG16UI),K===i.UNSIGNED_INT&&(ht=i.RG32UI),K===i.BYTE&&(ht=i.RG8I),K===i.SHORT&&(ht=i.RG16I),K===i.INT&&(ht=i.RG32I)),E===i.RGB_INTEGER&&(K===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),K===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),K===i.UNSIGNED_INT&&(ht=i.RGB32UI),K===i.BYTE&&(ht=i.RGB8I),K===i.SHORT&&(ht=i.RGB16I),K===i.INT&&(ht=i.RGB32I)),E===i.RGBA_INTEGER&&(K===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),K===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),K===i.UNSIGNED_INT&&(ht=i.RGBA32UI),K===i.BYTE&&(ht=i.RGBA8I),K===i.SHORT&&(ht=i.RGBA16I),K===i.INT&&(ht=i.RGBA32I)),E===i.RGB&&(K===i.UNSIGNED_SHORT&&yt&&(ht=yt.RGB16_EXT),K===i.SHORT&&yt&&(ht=yt.RGB16_SNORM_EXT),K===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),K===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),E===i.RGBA){let ft=Bt?ra:De.getTransfer(vt);K===i.FLOAT&&(ht=i.RGBA32F),K===i.HALF_FLOAT&&(ht=i.RGBA16F),K===i.UNSIGNED_BYTE&&(ht=ft===Ye?i.SRGB8_ALPHA8:i.RGBA8),K===i.UNSIGNED_SHORT&&yt&&(ht=yt.RGBA16_EXT),K===i.SHORT&&yt&&(ht=yt.RGBA16_SNORM_EXT),K===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),K===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function _(L,E){let K;return L?E===null||E===xi||E===Ps?K=i.DEPTH24_STENCIL8:E===oi?K=i.DEPTH32F_STENCIL8:E===Sr&&(K=i.DEPTH24_STENCIL8,pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===xi||E===Ps?K=i.DEPTH_COMPONENT24:E===oi?K=i.DEPTH_COMPONENT32F:E===Sr&&(K=i.DEPTH_COMPONENT16),K}function I(L,E){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==Sn&&L.minFilter!==Fn?Math.log2(Math.max(E.width,E.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?E.mipmaps.length:1}function X(L){let E=new WeakRef(L);n.get(L).__ref=E,S.add(E),C.register(L,E,E)}function F(L){let E=n.get(L).__ref;E!==void 0&&(S.delete(E),C.unregister(E))}function B(L){rt(L.target)}function J(L){z(L.target)}function rt(L){L.removeEventListener("dispose",B),F(L),ot(L),L.isVideoTexture&&p.delete(L),L.isHTMLTexture&&x.delete(L)}function z(L){L.removeEventListener("dispose",J),F(L),Rt(L)}function nt(){for(let L of S){let E=L.deref();E!==void 0&&(E.isRenderTarget===!0?z(E):rt(E))}S.clear(),x.clear()}function ot(L){let E=n.get(L);if(E.__webglInit===void 0)return;let K=L.source,wt=g.get(K);if(wt){let vt=wt[E.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&it(L),Object.keys(wt).length===0&&g.delete(K)}n.remove(L)}function it(L){let E=n.get(L);i.deleteTexture(E.__webglTexture);let K=L.source,wt=g.get(K);delete wt[E.__cacheKey],a.memory.textures--}function Rt(L){let E=n.get(L);E.__depthDisposeCallback&&E.__depthDisposeCallback();let K=L.depthTexture;if(K&&K.renderTarget===L&&rt(K),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(E.__webglFramebuffer[vt]))for(let Bt=0;Bt<E.__webglFramebuffer[vt].length;Bt++)i.deleteFramebuffer(E.__webglFramebuffer[vt][Bt]);else i.deleteFramebuffer(E.__webglFramebuffer[vt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[vt])}else{if(Array.isArray(E.__webglFramebuffer))for(let vt=0;vt<E.__webglFramebuffer.length;vt++)i.deleteFramebuffer(E.__webglFramebuffer[vt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let vt=0;vt<E.__webglColorRenderbuffer.length;vt++)E.__webglColorRenderbuffer[vt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[vt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let wt=L.textures;for(let vt=0,Bt=wt.length;vt<Bt;vt++){let yt=n.get(wt[vt]);yt.__webglTexture&&(i.deleteTexture(yt.__webglTexture),a.memory.textures--),n.remove(wt[vt])}n.remove(L)}let at=0;function xt(){at=0}function St(){return at}function Jt(L){at=L}function re(){let L=at;return L>=s.maxTextures&&pe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,L}function ut(L){let E=[];return E.push(L.wrapS),E.push(L.wrapT),E.push(L.wrapR||0),E.push(L.magFilter),E.push(L.minFilter),E.push(L.anisotropy),E.push(L.internalFormat),E.push(L.format),E.push(L.type),E.push(L.generateMipmaps),E.push(L.mipmapsAutoUpdate),E.push(L.premultiplyAlpha),E.push(L.flipY),E.push(L.unpackAlignment),E.push(L.colorSpace),E.join()}function Xt(L,E){let K=n.get(L);if(L.isVideoTexture&&Qe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&K.__version!==L.version){let wt=L.image;if(wt===null)pe("WebGLRenderer: Texture marked for update but no image data found.");else if(wt.complete===!1)pe("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(K,L,E);return}}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,K.__webglTexture,i.TEXTURE0+E)}function bt(L,E){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){kt(K,L,E);return}else L.isExternalTexture&&(K.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,K.__webglTexture,i.TEXTURE0+E)}function oe(L,E){let K=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&K.__version!==L.version){kt(K,L,E);return}e.bindTexture(i.TEXTURE_3D,K.__webglTexture,i.TEXTURE0+E)}function Ut(L,E){let K=n.get(L);if(L.version>0&&K.__version!==L.version){Ot(K,L,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture,i.TEXTURE0+E)}let ae={[rr]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[Wo]:i.MIRRORED_REPEAT},Ze={[Sn]:i.NEAREST,[Lf]:i.NEAREST_MIPMAP_NEAREST,[Ua]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[yl]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},le={[Ff]:i.NEVER,[Uh]:i.ALWAYS,[Of]:i.LESS,[Nh]:i.LEQUAL,[Bf]:i.EQUAL,[Dh]:i.GEQUAL,[zf]:i.GREATER,[kf]:i.NOTEQUAL};function Ae(L,E){if(E.type===oi&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fn||E.magFilter===yl||E.magFilter===Ua||E.magFilter===Ji||E.minFilter===Fn||E.minFilter===yl||E.minFilter===Ua||E.minFilter===Ji)&&pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ae[E.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ae[E.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ae[E.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ze[E.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ze[E.minFilter]),E.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,le[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Sn||E.minFilter!==Ua&&E.minFilter!==Ji||E.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let K=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Pe(L,E){let K=!1;L.__webglInit===void 0&&(L.__webglInit=!0,E.addEventListener("dispose",B),X(E));let wt=E.source,vt=g.get(wt);vt===void 0&&(vt={},g.set(wt,vt));let Bt=ut(E);if(Bt!==L.__cacheKey){vt[Bt]===void 0&&(vt[Bt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,K=!0),vt[Bt].usedTimes++;let yt=vt[L.__cacheKey];yt!==void 0&&(vt[L.__cacheKey].usedTimes--,yt.usedTimes===0&&it(E)),L.__cacheKey=Bt,L.__webglTexture=vt[Bt].texture}return K}function _t(L,E,K){return Math.floor(Math.floor(L/K)/E)}function Ht(L,E,K,wt){let Bt=L.updateRanges;if(Bt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,K,wt,E.data);else{Bt.sort((O,pt)=>O.start-pt.start);let yt=0;for(let O=1;O<Bt.length;O++){let pt=Bt[yt],lt=Bt[O],Wt=pt.start+pt.count,Ft=_t(lt.start,E.width,4),Gt=_t(pt.start,E.width,4);lt.start<=Wt+1&&Ft===Gt&&_t(lt.start+lt.count-1,E.width,4)===Ft?pt.count=Math.max(pt.count,lt.start+lt.count-pt.start):(++yt,Bt[yt]=lt)}Bt.length=yt+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ft=e.getParameter(i.UNPACK_SKIP_PIXELS),Dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let O=0,pt=Bt.length;O<pt;O++){let lt=Bt[O],Wt=Math.floor(lt.start/4),Ft=Math.ceil(lt.count/4),Gt=Wt%E.width,qt=Math.floor(Wt/E.width),ne=Ft,Tt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Gt),e.pixelStorei(i.UNPACK_SKIP_ROWS,qt),e.texSubImage2D(i.TEXTURE_2D,0,Gt,qt,ne,Tt,K,wt,E.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),e.pixelStorei(i.UNPACK_SKIP_ROWS,Dt)}}function kt(L,E,K){let wt=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(wt=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(wt=i.TEXTURE_3D);let vt=Pe(L,E),Bt=E.source;e.bindTexture(wt,L.__webglTexture,i.TEXTURE0+K);let yt=n.get(Bt);if(Bt.version!==yt.__version||vt===!0){if(e.activeTexture(i.TEXTURE0+K),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let Tt=De.getPrimaries(De.workingColorSpace),te=E.colorSpace===Ki?null:De.getPrimaries(E.colorSpace),Me=E.colorSpace===Ki||Tt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let ft=c(E.image,!1,s.maxTextureSize);ft=se(E,ft);let Dt=r.convert(E.format,E.colorSpace),O=r.convert(E.type),pt=T(E.internalFormat,Dt,O,E.normalized,E.colorSpace,E.isVideoTexture);Ae(wt,E);let lt,Wt=E.mipmaps,Ft=E.isVideoTexture!==!0,Gt=yt.__version===void 0||vt===!0,qt=Bt.dataReady,ne=I(E,ft);if(E.isDepthTexture)pt=_(E.format===$i,E.type),Gt&&(Ft?e.texStorage2D(i.TEXTURE_2D,1,pt,ft.width,ft.height):e.texImage2D(i.TEXTURE_2D,0,pt,ft.width,ft.height,0,Dt,O,null));else if(E.isDataTexture)if(Wt.length>0){Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,ne,pt,Wt[0].width,Wt[0].height);for(let Tt=0,te=Wt.length;Tt<te;Tt++)lt=Wt[Tt],Ft?qt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Dt,O,lt.data):e.texImage2D(i.TEXTURE_2D,Tt,pt,lt.width,lt.height,0,Dt,O,lt.data);E.generateMipmaps=!1}else Ft?(Gt&&e.texStorage2D(i.TEXTURE_2D,ne,pt,ft.width,ft.height),qt&&Ht(E,ft,Dt,O)):e.texImage2D(i.TEXTURE_2D,0,pt,ft.width,ft.height,0,Dt,O,ft.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Ft&&Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,pt,Wt[0].width,Wt[0].height,ft.depth);for(let Tt=0,te=Wt.length;Tt<te;Tt++)if(lt=Wt[Tt],E.format!==vi)if(Dt!==null)if(Ft){if(qt)if(E.layerUpdates.size>0){let Me=Vh(lt.width,lt.height,E.format,E.type);for(let Vt of E.layerUpdates){let Fe=lt.data.subarray(Vt*Me/lt.data.BYTES_PER_ELEMENT,(Vt+1)*Me/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,Vt,lt.width,lt.height,1,Dt,Fe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,lt.width,lt.height,ft.depth,Dt,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Tt,pt,lt.width,lt.height,ft.depth,0,lt.data,0,0);else pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Tt,0,0,0,lt.width,lt.height,ft.depth,Dt,O,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Tt,pt,lt.width,lt.height,ft.depth,0,Dt,O,lt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{Ft&&Gt&&e.texStorage2D(i.TEXTURE_2D,ne,pt,Wt[0].width,Wt[0].height);for(let Tt=0,te=Wt.length;Tt<te;Tt++)lt=Wt[Tt],E.format!==vi?Dt!==null?Ft?qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Dt,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,Tt,pt,lt.width,lt.height,0,lt.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?qt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,lt.width,lt.height,Dt,O,lt.data):e.texImage2D(i.TEXTURE_2D,Tt,pt,lt.width,lt.height,0,Dt,O,lt.data)}else if(E.isDataArrayTexture)if(Ft){if(Gt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ne,pt,ft.width,ft.height,ft.depth),qt)if(E.layerUpdates.size>0){let Tt=Vh(ft.width,ft.height,E.format,E.type);for(let te of E.layerUpdates){let Me=ft.data.subarray(te*Tt/ft.data.BYTES_PER_ELEMENT,(te+1)*Tt/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ft.width,ft.height,1,Dt,O,Me)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Dt,O,ft.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,ft.width,ft.height,ft.depth,0,Dt,O,ft.data);else if(E.isData3DTexture)Ft?(Gt&&e.texStorage3D(i.TEXTURE_3D,ne,pt,ft.width,ft.height,ft.depth),qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Dt,O,ft.data)):e.texImage3D(i.TEXTURE_3D,0,pt,ft.width,ft.height,ft.depth,0,Dt,O,ft.data);else if(E.isFramebufferTexture){if(Gt)if(Ft)e.texStorage2D(i.TEXTURE_2D,ne,pt,ft.width,ft.height);else{let Tt=ft.width,te=ft.height;for(let Me=0;Me<ne;Me++)e.texImage2D(i.TEXTURE_2D,Me,pt,Tt,te,0,Dt,O,null),Tt>>=1,te>>=1}}else if(E.isHTMLTexture){if("texElementImage2D"in i){let Tt=i.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),ft.parentNode!==Tt){Tt.appendChild(ft),x.add(E),Tt.onpaint=te=>{let Me=te.changedElements;for(let Vt of x)Me.includes(Vt.image)&&(Vt.needsUpdate=!0)},Tt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ft);else{let Me=i.RGBA,Vt=i.RGBA,Fe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,Vt,Fe,ft)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Wt.length>0){if(Ft&&Gt){let Tt=ce(Wt[0]);e.texStorage2D(i.TEXTURE_2D,ne,pt,Tt.width,Tt.height)}for(let Tt=0,te=Wt.length;Tt<te;Tt++)lt=Wt[Tt],Ft?qt&&e.texSubImage2D(i.TEXTURE_2D,Tt,0,0,Dt,O,lt):e.texImage2D(i.TEXTURE_2D,Tt,pt,Dt,O,lt);E.generateMipmaps=!1}else if(Ft){if(Gt){let Tt=ce(ft);e.texStorage2D(i.TEXTURE_2D,ne,pt,Tt.width,Tt.height)}qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Dt,O,ft)}else e.texImage2D(i.TEXTURE_2D,0,pt,Dt,O,ft);P(E)&&E.mipmapsAutoUpdate===!0&&M(wt),yt.__version=Bt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Ot(L,E,K){if(E.image.length!==6)return;let wt=Pe(L,E),vt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+K);let Bt=n.get(vt);if(vt.version!==Bt.__version||wt===!0){e.activeTexture(i.TEXTURE0+K);let yt=De.getPrimaries(De.workingColorSpace),ht=E.colorSpace===Ki?null:De.getPrimaries(E.colorSpace),ft=E.colorSpace===Ki||yt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Dt=E.isCompressedTexture||E.image[0].isCompressedTexture,O=E.image[0]&&E.image[0].isDataTexture,pt=[];for(let Vt=0;Vt<6;Vt++)!Dt&&!O?pt[Vt]=c(E.image[Vt],!0,s.maxCubemapSize):pt[Vt]=O?E.image[Vt].image:E.image[Vt],pt[Vt]=se(E,pt[Vt]);let lt=pt[0],Wt=r.convert(E.format,E.colorSpace),Ft=r.convert(E.type),Gt=T(E.internalFormat,Wt,Ft,E.normalized,E.colorSpace),qt=E.isVideoTexture!==!0,ne=Bt.__version===void 0||wt===!0,Tt=vt.dataReady,te=I(E,lt);Ae(i.TEXTURE_CUBE_MAP,E);let Me;if(E.isDepthTexture){if(Gt=_(E.format===$i,E.type),ne)if(qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Gt,lt.width,lt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Gt,lt.width,lt.height,0,Wt,Ft,null)}else if(Dt){qt&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Gt,lt.width,lt.height);for(let Vt=0;Vt<6;Vt++){Me=pt[Vt].mipmaps;for(let Fe=0;Fe<Me.length;Fe++){let ue=Me[Fe];E.format!==vi?Wt!==null?qt?Tt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,ue.width,ue.height,Wt,ue.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Gt,ue.width,ue.height,0,ue.data):pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,0,0,ue.width,ue.height,Wt,Ft,ue.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe,Gt,ue.width,ue.height,0,Wt,Ft,ue.data)}}}else{if(Me=E.mipmaps,qt&&ne){Me.length>0&&te++;let Vt=ce(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Gt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(O){qt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,pt[Vt].width,pt[Vt].height,Wt,Ft,pt[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Gt,pt[Vt].width,pt[Vt].height,0,Wt,Ft,pt[Vt].data);for(let Fe=0;Fe<Me.length;Fe++){let Kn=Me[Fe].image[Vt].image;qt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Kn.width,Kn.height,Wt,Ft,Kn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Gt,Kn.width,Kn.height,0,Wt,Ft,Kn.data)}}else{qt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Wt,Ft,pt[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,Gt,Wt,Ft,pt[Vt]);for(let Fe=0;Fe<Me.length;Fe++){let ue=Me[Fe];qt?Tt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,0,0,Wt,Ft,ue.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,Fe+1,Gt,Wt,Ft,ue.image[Vt])}}}P(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),Bt.__version=vt.version,E.onUpdate&&E.onUpdate(E)}L.__version=E.version}function Et(L,E,K,wt,vt,Bt){let yt=r.convert(K.format,K.colorSpace),ht=r.convert(K.type),ft=T(K.internalFormat,yt,ht,K.normalized,K.colorSpace),Dt=n.get(E),O=n.get(K);if(O.__renderTarget=E,!Dt.__hasExternalTextures){let pt=Math.max(1,E.width>>Bt),lt=Math.max(1,E.height>>Bt);vt===i.TEXTURE_3D||vt===i.TEXTURE_2D_ARRAY?e.texImage3D(vt,Bt,ft,pt,lt,E.depth,0,yt,ht,null):e.texImage2D(vt,Bt,ft,pt,lt,0,yt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),Nt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,wt,vt,O.__webglTexture,0,ee(E)):(vt===i.TEXTURE_2D||vt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,wt,vt,O.__webglTexture,Bt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(L,E,K){if(i.bindRenderbuffer(i.RENDERBUFFER,L),E.depthBuffer){let wt=E.depthTexture,vt=wt&&wt.isDepthTexture?wt.type:null,Bt=_(E.stencilBuffer,vt),yt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),Bt,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),Bt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,Bt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,L)}else{let wt=E.textures;for(let vt=0;vt<wt.length;vt++){let Bt=wt[vt],yt=r.convert(Bt.format,Bt.colorSpace),ht=r.convert(Bt.type),ft=T(Bt.internalFormat,yt,ht,Bt.normalized,Bt.colorSpace);Nt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ee(E),ft,E.width,E.height):K?i.renderbufferStorageMultisample(i.RENDERBUFFER,ee(E),ft,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,ft,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ct(L,E,K){let wt=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let vt=n.get(E.depthTexture);vt.__renderTarget=E;let Bt=wt?E.depthTexture.image[0]:E.depthTexture.image;(!vt.__webglTexture||Bt.width!==E.width||Bt.height!==E.height)&&(Bt.width=E.width,Bt.height=E.height,E.depthTexture.needsUpdate=!0),wt?Ut(E.depthTexture,0):Xt(E.depthTexture,0);let yt=vt.__webglTexture,ht=ee(E),ft=wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+K:i.TEXTURE_2D,Dt=E.depthTexture.format===$i?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Xi)Nt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ft,yt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ft,yt,0);else if(E.depthTexture.format===$i)Nt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,ft,yt,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Dt,ft,yt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function be(L){let E=n.get(L),K=L.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==L.depthTexture){let wt=L.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),wt){let vt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,wt.removeEventListener("dispose",vt)};wt.addEventListener("dispose",vt),E.__depthDisposeCallback=vt}E.__boundDepthTexture=wt}if(L.depthTexture&&!E.__autoAllocateDepthBuffer)if(K)for(let wt=0;wt<6;wt++)ct(E.__webglFramebuffer[wt],L,wt);else L.texture.mipmaps.length>0?ct(E.__webglFramebuffer[0],L,0):ct(E.__webglFramebuffer,L,0);else if(K){E.__webglDepthbuffer=[];for(let wt=0;wt<6;wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[wt]),E.__webglDepthbuffer[wt]===void 0)E.__webglDepthbuffer[wt]=i.createRenderbuffer(),fe(E.__webglDepthbuffer[wt],L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=E.__webglDepthbuffer[wt];i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Bt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),fe(E.__webglDepthbuffer,L,!1);else{let vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Bt),i.framebufferRenderbuffer(i.FRAMEBUFFER,vt,i.RENDERBUFFER,Bt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(L,E,K){let wt=n.get(L);E!==void 0&&Et(wt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),K!==void 0&&be(L)}function Ue(L){let E=L.texture,K=n.get(L),wt=n.get(E);L.addEventListener("dispose",J),X(L);let vt=L.textures,Bt=L.isWebGLCubeRenderTarget===!0,yt=vt.length>1;if(yt||(wt.__webglTexture===void 0&&(wt.__webglTexture=i.createTexture()),wt.__version=E.version,a.memory.textures++),Bt){K.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0){K.__webglFramebuffer[ht]=[];for(let ft=0;ft<E.mipmaps.length;ft++)K.__webglFramebuffer[ht][ft]=i.createFramebuffer()}else K.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(E.mipmaps.length>0){K.__webglFramebuffer=[];for(let ht=0;ht<E.mipmaps.length;ht++)K.__webglFramebuffer[ht]=i.createFramebuffer()}else K.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ht=0,ft=vt.length;ht<ft;ht++){let Dt=n.get(vt[ht]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Nt(L)===!1){K.__webglMultisampledFramebuffer=i.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let ht=0;ht<vt.length;ht++){let ft=vt[ht];K.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,K.__webglColorRenderbuffer[ht]);let Dt=r.convert(ft.format,ft.colorSpace),O=r.convert(ft.type),pt=T(ft.internalFormat,Dt,O,ft.normalized,ft.colorSpace,L.isXRRenderTarget===!0),lt=ee(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,pt,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,K.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(K.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(K.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Bt){e.bindTexture(i.TEXTURE_CUBE_MAP,wt.__webglTexture),Ae(i.TEXTURE_CUBE_MAP,E);for(let ht=0;ht<6;ht++)if(E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Et(K.__webglFramebuffer[ht][ft],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else Et(K.__webglFramebuffer[ht],L,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);P(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(yt){for(let ht=0,ft=vt.length;ht<ft;ht++){let Dt=vt[ht],O=n.get(Dt),pt=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,O.__webglTexture),Ae(pt,Dt),Et(K.__webglFramebuffer,L,Dt,i.COLOR_ATTACHMENT0+ht,pt,0),P(Dt)&&M(pt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ht=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,wt.__webglTexture),Ae(ht,E),E.mipmaps.length>0)for(let ft=0;ft<E.mipmaps.length;ft++)Et(K.__webglFramebuffer[ft],L,E,i.COLOR_ATTACHMENT0,ht,ft);else Et(K.__webglFramebuffer,L,E,i.COLOR_ATTACHMENT0,ht,0);P(E)?M(ht):E.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&be(L)}function H(L){let E=L.textures;for(let K=0,wt=E.length;K<wt;K++){let vt=E[K];if(P(vt)&&vt.mipmapsAutoUpdate===!0){let Bt=w(L),yt=n.get(vt).__webglTexture;e.bindTexture(Bt,yt),M(Bt),e.unbindTexture()}}}let je=[];function Te(L){if(L.samples>0){if(Nt(L)===!1){let E=L.textures,K=L.width,wt=L.height,vt=i.COLOR_BUFFER_BIT,Bt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(L),ht=E.length>1;if(ht)for(let Dt=0;Dt<E.length;Dt++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let Dt=0;Dt<E.length;Dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Dt]);let O=n.get(E[Dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,K,wt,0,0,K,wt,vt,i.NEAREST),u===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+Dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&je.push(Bt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Dt=0;Dt<E.length;Dt++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.RENDERBUFFER,yt.__webglColorRenderbuffer[Dt]);let O=n.get(E[Dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Dt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&u){let E=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function ee(L){return Math.min(s.maxSamples,L.samples)}function Nt(L){let E=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Qe(L){let E=a.render.frame;p.get(L)!==E&&(p.set(L,E),L.update())}function se(L,E){let K=L.colorSpace,wt=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||K!==sa&&K!==Ki&&(De.getTransfer(K)===Ye?(wt!==vi||vt!==Gn)&&pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",K)),E}function ce(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=re,this.resetTextureUnits=xt,this.getTextureUnits=St,this.setTextureUnits=Jt,this.setTexture2D=Xt,this.setTexture2DArray=bt,this.setTexture3D=oe,this.setTextureCube=Ut,this.rebindTextures=Ee,this.setupRenderTarget=Ue,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=Et,this.useMultisampledRTT=Nt,this.dispose=nt}function t1(i,t){function e(n,s=Ki){let r,a=De.getTransfer(s);if(n===Gn)return i.UNSIGNED_BYTE;if(n===Sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ch)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ih)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ah)return i.BYTE;if(n===Rh)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===Ml)return i.INT;if(n===xi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===_i)return i.HALF_FLOAT;if(n===Ph)return i.ALPHA;if(n===Lh)return i.RGB;if(n===vi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===$i)return i.DEPTH_STENCIL;if(n===El)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===ms)return i.RG;if(n===Tl)return i.RG_INTEGER;if(n===Al)return i.RGBA_INTEGER;if(n===Fa||n===Oa||n===Ba||n===za)if(a===Ye)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ba)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===za)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Rl||n===Cl||n===Il||n===Pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Il)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===ka||n===Ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ll||n===Nl)return a===Ye?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ul)return r.COMPRESSED_R11_EAC;if(n===Fl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ka)return r.COMPRESSED_RG11_EAC;if(n===Ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Bl||n===zl||n===kl||n===Gl||n===Hl||n===Vl||n===Wl||n===Xl||n===ql||n===Yl||n===Zl||n===Jl||n===$l||n===Kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Bl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ql)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Yl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Zl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Jl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$l)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Kl)return a===Ye?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ql||n===jl||n===tc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ql)return a===Ye?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===jl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===tc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ec||n===nc||n===Ga||n===ic)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===ec)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var e1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Qh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ga(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ci({vertexShader:e1,fragmentShader:n1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Xe(new Ts(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jh=class extends Ai{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,h=null,p=null,x=null,m=null,g=null,S=null,C=typeof XRWebGLBinding<"u",y=new Qh,v={},c=e.getContextAttributes(),P=null,M=null,w=[],T=[],_=new zt,I=null,X=null,F=new wn;F.viewport=new en;let B=new wn;B.viewport=new en;let J=[F,B],rt=new gl,z=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let Xt=w[ut];return Xt===void 0&&(Xt=new cr,w[ut]=Xt),Xt.getTargetRaySpace()},this.getControllerGrip=function(ut){let Xt=w[ut];return Xt===void 0&&(Xt=new cr,w[ut]=Xt),Xt.getGripSpace()},this.getHand=function(ut){let Xt=w[ut];return Xt===void 0&&(Xt=new cr,w[ut]=Xt),Xt.getHandSpace()};function ot(ut){let Xt=T.indexOf(ut.inputSource);if(Xt===-1)return;let bt=w[Xt];bt!==void 0&&(bt.update(ut.inputSource,ut.frame,h||a),bt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function it(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",it),s.removeEventListener("inputsourceschange",Rt);for(let ut=0;ut<w.length;ut++){let Xt=T[ut];Xt!==null&&(T[ut]=null,w[ut].disconnect(Xt))}z=null,nt=null,y.reset();for(let ut in v)delete v[ut];if(t.setRenderTarget(P),g=null,m=null,x=null,s=null,M=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(_.width,_.height,!1),X!==null){let ut=X.camera;ut.fov=X.fov,ut.zoom=X.zoom,ut.updateProjectionMatrix(),X=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,n.isPresenting===!0&&pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){o=ut,n.isPresenting===!0&&pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(ut){h=ut},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",it),s.addEventListener("inputsourceschange",Rt),c.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(_),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,oe=null,Ut=null;c.depth&&(Ut=c.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,bt=c.stencil?$i:Xi,oe=c.stencil?Ps:xi);let ae={colorFormat:e.RGBA8,depthFormat:Ut,scaleFactor:r};x=this.getBinding(),m=x.createProjectionLayer(ae),s.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),M=new Bn(m.textureWidth,m.textureHeight,{format:vi,type:Gn,depthTexture:new Yi(m.textureWidth,m.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:c.stencil,colorSpace:t.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let bt={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,e,bt),s.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new Bn(g.framebufferWidth,g.framebufferHeight,{format:vi,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return y.getDepthTexture()};function Rt(ut){for(let Xt=0;Xt<ut.removed.length;Xt++){let bt=ut.removed[Xt],oe=T.indexOf(bt);oe>=0&&(T[oe]=null,w[oe].disconnect(bt))}for(let Xt=0;Xt<ut.added.length;Xt++){let bt=ut.added[Xt],oe=T.indexOf(bt);if(oe===-1){for(let ae=0;ae<w.length;ae++)if(ae>=T.length){T.push(bt),oe=ae;break}else if(T[ae]===null){T[ae]=bt,oe=ae;break}if(oe===-1)break}let Ut=w[oe];Ut&&Ut.connect(bt)}}function at(ut,Xt){Xt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(Xt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let Xt=ut.near,bt=ut.far;y.texture!==null&&(y.depthNear>0&&(Xt=y.depthNear),y.depthFar>0&&(bt=y.depthFar)),rt.near=B.near=F.near=Xt,rt.far=B.far=F.far=bt,(z!==rt.near||nt!==rt.far)&&(s.updateRenderState({depthNear:rt.near,depthFar:rt.far}),z=rt.near,nt=rt.far),rt.layers.mask=ut.layers.mask|6,F.layers.mask=rt.layers.mask&-5,B.layers.mask=rt.layers.mask&-3;let oe=ut.parent,Ut=rt.cameras;at(rt,oe);for(let ae=0;ae<Ut.length;ae++)at(Ut[ae],oe);rt.projectionMatrix.copy(F.projectionMatrix),rt.projectionMatrixInverse.copy(F.projectionMatrixInverse),X===null&&ut.isPerspectiveCamera&&(X={camera:ut,fov:ut.fov,zoom:ut.zoom}),xt(ut,rt,oe)};function xt(ut,Xt,bt){bt===null?ut.matrix.copy(Xt.matrixWorld):(ut.matrix.copy(bt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(Xt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(Xt.projectionMatrix),ut.projectionMatrixInverse.copy(Xt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=qo*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return rt},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(ut){u=ut,m!==null&&(m.fixedFoveation=ut),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=ut)},this.hasDepthSensing=function(){return y.texture!==null},this.getDepthSensingMesh=function(){return y.getMesh(rt)},this.getCameraTexture=function(ut){return v[ut]};let St=null;function Jt(ut,Xt){if(p=Xt.getViewerPose(h||a),S=Xt,p!==null){let bt=p.views;g!==null&&(t.setRenderTargetFramebuffer(M,g.framebuffer),t.setRenderTarget(M));let oe=!1;bt.length!==rt.cameras.length&&(rt.cameras.length=0,oe=!0);for(let le=0;le<bt.length;le++){let Ae=bt[le],Pe=null;if(g!==null)Pe=g.getViewport(Ae);else{let Ht=x.getViewSubImage(m,Ae);Pe=Ht.viewport,le===0&&(t.setRenderTargetTextures(M,Ht.colorTexture,Ht.depthStencilTexture),t.setRenderTarget(M))}let _t=J[le];_t===void 0&&(_t=new wn,_t.layers.enable(le),_t.viewport=new en,J[le]=_t),_t.matrix.fromArray(Ae.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(Ae.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),le===0&&(rt.matrix.copy(_t.matrix),rt.matrix.decompose(rt.position,rt.quaternion,rt.scale)),oe===!0&&rt.cameras.push(_t)}let Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){x=n.getBinding();let le=x.getDepthInformation(bt[0]);le&&le.isValid&&le.texture&&y.init(le,s.renderState)}if(Ut&&Ut.includes("camera-access")&&C){t.state.unbindTexture(),x=n.getBinding();for(let le=0;le<bt.length;le++){let Ae=bt[le].camera;if(Ae){let Pe=v[Ae];Pe||(Pe=new ga,v[Ae]=Pe);let _t=x.getCameraImage(Ae);Pe.sourceTexture=_t}}}}for(let bt=0;bt<w.length;bt++){let oe=T[bt],Ut=w[bt];oe!==null&&Ut!==void 0&&Ut.update(oe,Xt,h||a)}St&&St(ut,Xt),Xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Xt}),S=null}let re=new Sd;re.setAnimationLoop(Jt),this.setAnimationLoop=function(ut){St=ut},this.dispose=function(){}}},i1=new We,Ld=new ve;Ld.set(-1,0,0,0,1,0,0,0,1);function s1(i,t){function e(y,v){y.matrixAutoUpdate===!0&&y.updateMatrix(),v.value.copy(y.matrix)}function n(y,v){v.color.getRGB(y.fogColor.value,kh(i)),v.isFog?(y.fogNear.value=v.near,y.fogFar.value=v.far):v.isFogExp2&&(y.fogDensity.value=v.density)}function s(y,v,c,P,M){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(y,v):v.isMeshLambertMaterial?(r(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(y,v),x(y,v)):v.isMeshPhongMaterial?(r(y,v),p(y,v),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(y,v),m(y,v),v.isMeshPhysicalMaterial&&g(y,v,M)):v.isMeshMatcapMaterial?(r(y,v),S(y,v)):v.isMeshDepthMaterial?r(y,v):v.isMeshDistanceMaterial?(r(y,v),C(y,v)):v.isMeshNormalMaterial?r(y,v):v.isLineBasicMaterial?(a(y,v),v.isLineDashedMaterial&&o(y,v)):v.isPointsMaterial?u(y,v,c,P):v.isSpriteMaterial?h(y,v):v.isShadowMaterial?(y.color.value.copy(v.color),y.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(y,v){y.opacity.value=v.opacity,v.color&&y.diffuse.value.copy(v.color),v.emissive&&y.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.bumpMap&&(y.bumpMap.value=v.bumpMap,e(v.bumpMap,y.bumpMapTransform),y.bumpScale.value=v.bumpScale,v.side===An&&(y.bumpScale.value*=-1)),v.normalMap&&(y.normalMap.value=v.normalMap,e(v.normalMap,y.normalMapTransform),y.normalScale.value.copy(v.normalScale),v.side===An&&y.normalScale.value.negate()),v.displacementMap&&(y.displacementMap.value=v.displacementMap,e(v.displacementMap,y.displacementMapTransform),y.displacementScale.value=v.displacementScale,y.displacementBias.value=v.displacementBias),v.emissiveMap&&(y.emissiveMap.value=v.emissiveMap,e(v.emissiveMap,y.emissiveMapTransform)),v.specularMap&&(y.specularMap.value=v.specularMap,e(v.specularMap,y.specularMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest);let c=t.get(v),P=c.envMap,M=c.envMapRotation;P&&(y.envMap.value=P,y.envMapRotation.value.setFromMatrix4(i1.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&y.envMapRotation.value.premultiply(Ld),y.reflectivity.value=v.reflectivity,y.ior.value=v.ior,y.refractionRatio.value=v.refractionRatio),v.lightMap&&(y.lightMap.value=v.lightMap,y.lightMapIntensity.value=v.lightMapIntensity,e(v.lightMap,y.lightMapTransform)),v.aoMap&&(y.aoMap.value=v.aoMap,y.aoMapIntensity.value=v.aoMapIntensity,e(v.aoMap,y.aoMapTransform))}function a(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform))}function o(y,v){y.dashSize.value=v.dashSize,y.totalSize.value=v.dashSize+v.gapSize,y.scale.value=v.scale}function u(y,v,c,P){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.size.value=v.size*c,y.scale.value=P*.5,v.map&&(y.map.value=v.map,e(v.map,y.uvTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function h(y,v){y.diffuse.value.copy(v.color),y.opacity.value=v.opacity,y.rotation.value=v.rotation,v.map&&(y.map.value=v.map,e(v.map,y.mapTransform)),v.alphaMap&&(y.alphaMap.value=v.alphaMap,e(v.alphaMap,y.alphaMapTransform)),v.alphaTest>0&&(y.alphaTest.value=v.alphaTest)}function p(y,v){y.specular.value.copy(v.specular),y.shininess.value=Math.max(v.shininess,1e-4)}function x(y,v){v.gradientMap&&(y.gradientMap.value=v.gradientMap)}function m(y,v){y.metalness.value=v.metalness,v.metalnessMap&&(y.metalnessMap.value=v.metalnessMap,e(v.metalnessMap,y.metalnessMapTransform)),y.roughness.value=v.roughness,v.roughnessMap&&(y.roughnessMap.value=v.roughnessMap,e(v.roughnessMap,y.roughnessMapTransform)),v.envMap&&(y.envMapIntensity.value=v.envMapIntensity)}function g(y,v,c){y.ior.value=v.ior,v.diffuseRoughness>0&&(y.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(y.diffuseRoughnessMap.value=v.diffuseRoughnessMap,e(v.diffuseRoughnessMap,y.diffuseRoughnessMapTransform))),v.sheen>0&&(y.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),y.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(y.sheenColorMap.value=v.sheenColorMap,e(v.sheenColorMap,y.sheenColorMapTransform)),v.sheenRoughnessMap&&(y.sheenRoughnessMap.value=v.sheenRoughnessMap,e(v.sheenRoughnessMap,y.sheenRoughnessMapTransform))),v.clearcoat>0&&(y.clearcoat.value=v.clearcoat,y.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(y.clearcoatMap.value=v.clearcoatMap,e(v.clearcoatMap,y.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,e(v.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(y.clearcoatNormalMap.value=v.clearcoatNormalMap,e(v.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===An&&y.clearcoatNormalScale.value.negate())),v.dispersion>0&&(y.dispersion.value=v.dispersion),v.retroreflectivity>0&&(y.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(y.iridescence.value=v.iridescence,y.iridescenceIOR.value=v.iridescenceIOR,y.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,y.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(y.iridescenceMap.value=v.iridescenceMap,e(v.iridescenceMap,y.iridescenceMapTransform)),v.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=v.iridescenceThicknessMap,e(v.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),v.transmission>0&&(y.transmission.value=v.transmission,y.transmissionSamplerMap.value=c.texture,y.transmissionSamplerSize.value.set(c.width,c.height),v.transmissionMap&&(y.transmissionMap.value=v.transmissionMap,e(v.transmissionMap,y.transmissionMapTransform)),y.thickness.value=v.thickness,v.thicknessMap&&(y.thicknessMap.value=v.thicknessMap,e(v.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=v.attenuationDistance,y.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(y.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(y.anisotropyMap.value=v.anisotropyMap,e(v.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=v.specularIntensity,y.specularColor.value.copy(v.specularColor),v.specularColorMap&&(y.specularColorMap.value=v.specularColorMap,e(v.specularColorMap,y.specularColorMapTransform)),v.specularIntensityMap&&(y.specularIntensityMap.value=v.specularIntensityMap,e(v.specularIntensityMap,y.specularIntensityMapTransform))}function S(y,v){v.matcap&&(y.matcap.value=v.matcap)}function C(y,v){let c=t.get(v).light;y.referencePosition.value.setFromMatrixPosition(c.matrixWorld),y.nearDistance.value=c.shadow.camera.near,y.farDistance.value=c.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r1(i,t,e,n){let s={},r={};function a(c,P){let M=P.program;n.uniformBlockBinding(c,M,s[c.id])}function o(c,P){let M=s[c.id];M===void 0&&(S(c),M=u(c),s[c.id]=M,c.addEventListener("dispose",y));let w=P.program;n.updateUBOMapping(c,w);let T=t.render.frame;r[c.id]!==T&&(h(c),r[c.id]=T)}function u(c){let P=i.createBuffer(),M=c.__size,w=c.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(c){let P=s[c.id],M=c.uniforms,w=c.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,_=M.length;T<_;T++){let I=M[T];if(Array.isArray(I))for(let X=0,F=I.length;X<F;X++)p(I[X],T,X,w);else p(I,T,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(c,P,M,w){if(m(c,P,M,w)===!0){let T=c.__offset,_=c.value;if(Array.isArray(_)){let I=0;for(let X=0;X<_.length;X++){let F=_[X],B=C(F,!0);x(F,c.__data,I),I+=B.storage/Float32Array.BYTES_PER_ELEMENT}}else x(_,c.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,c.__data)}}function x(c,P,M){typeof c=="number"||typeof c=="boolean"?P[M]=c:c.isMatrix3?(P[M]=c.elements[0],P[M+1]=c.elements[1],P[M+2]=c.elements[2],P[M+3]=0,P[M+4]=c.elements[3],P[M+5]=c.elements[4],P[M+6]=c.elements[5],P[M+7]=0,P[M+8]=c.elements[6],P[M+9]=c.elements[7],P[M+10]=c.elements[8],P[M+11]=0):ArrayBuffer.isView(c)?P.set(c.subarray(0,P.length-M),M):c.toArray(P,M)}function m(c,P,M,w){let T=c.value,_=P+"_"+M;if(Array.isArray(T)){w[_]===void 0&&(w[_]=[]);let I=w[_],X=!1;for(let F=0;F<T.length;F++)g(T[F],I,F)===!0&&(X=!0);return X}return g(T,w,_)}function g(c,P,M){if(P[M]===void 0)return typeof c=="number"||typeof c=="boolean"?P[M]=c:ArrayBuffer.isView(c)?P[M]=c.slice():P[M]=c.clone(),!0;{let w=P[M];if(typeof c=="number"||typeof c=="boolean"){if(w!==c)return P[M]=c,!0}else{if(ArrayBuffer.isView(c))return!0;if(w.equals(c)===!1)return w.copy(c),!0}}return!1}function S(c){let P=c.uniforms,M=0,w=16;for(let _=0,I=P.length;_<I;_++){let X=Array.isArray(P[_])?P[_]:[P[_]];for(let F=0,B=X.length;F<B;F++){let J=X[F],rt=Array.isArray(J.value)?J.value:[J.value],z=Array.isArray(P[_])||Array.isArray(J.value),nt=M;for(let it=0,Rt=rt.length;it<Rt;it++){let at=rt[it],xt=C(at,z),St=M%w,Jt=St%xt.boundary,re=St+Jt;M+=Jt,re!==0&&w-re<xt.storage&&(M+=w-re),it===0&&(nt=M),M+=xt.storage}let ot=J.type==="int"?Int32Array:J.type==="uint"?Uint32Array:Float32Array;J.__data=new ot((M-nt)/Float32Array.BYTES_PER_ELEMENT),J.__offset=nt}}let T=M%w;return T>0&&(M+=w-T),c.__size=M,c.__cache={},this}function C(c,P){let M={boundary:0,storage:0};return typeof c=="number"||typeof c=="boolean"?(M.boundary=4,M.storage=4):c.isVector2?(M.boundary=8,M.storage=8):c.isVector3||c.isColor?(M.boundary=16,M.storage=12):c.isVector4?(M.boundary=16,M.storage=16):c.isMatrix3?(M.boundary=16,M.storage=48):c.isMatrix4?(M.boundary=16,M.storage=64):c.isTexture?pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(c)?(M.boundary=16,M.storage=c.byteLength):pe("WebGLRenderer: Unsupported uniform value type.",c),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function y(c){let P=c.target;P.removeEventListener("dispose",y),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function v(){for(let c in s)i.deleteBuffer(s[c]);s={},r={}}return{bind:a,update:o,dispose:v}}var a1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Pi=null;function o1(){return Pi===null&&(Pi=new fa(a1,16,16,ms,_i),Pi.name="DFG_LUT",Pi.minFilter=Fn,Pi.magFilter=Fn,Pi.wrapS=wi,Pi.wrapT=wi,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}var ac=class{constructor(t={}){let{canvas:e=Hf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Gn}=t;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let C=g,y=new Set([Al,Tl,wl]),v=new Set([Gn,xi,Sr,Ps,Sl,bl]),c=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},w=null,T=null,_=[],I=[],X=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,B=!1,J=null,rt=null,z=null,nt=null;this._outputColorSpace=Ln;let ot=0,it=0,Rt=null,at=-1,xt=null,St=new en,Jt=new en,re=null,ut=new de(0),Xt=0,bt=e.width,oe=e.height,Ut=1,ae=null,Ze=null,le=new en(0,0,bt,oe),Ae=new en(0,0,bt,oe),Pe=!1,_t=new cs,Ht=new Ko,kt=!1,Ot=!1,Et=new We,fe=new q,ct=new en,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function Ue(){return Rt===null?Ut:1}let H=n;function je(R,V){return e.getContext(R,V)}let Te,ee,Nt,Qe,se,ce,L,E,K,wt,vt,Bt,yt,ht,ft,Dt,O,pt,lt,Wt,Ft,Gt,qt;try{let R={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),H===null){let V="webgl2";if(H=je(V,R),H===null)throw je(V)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ne()}catch(R){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),ge("WebGLRenderer: "+R.message),R}function ne(){Te=new _x(H),Te.init(),Ft=new t1(H,Te),ee=new ox(H,Te,t,Ft),Nt=new Q_(H,Te),ee.reversedDepthBuffer&&m&&Nt.buffers.depth.setReversed(!0),rt=H.createFramebuffer(),z=H.createFramebuffer(),nt=H.createFramebuffer(),Qe=new Mx(H),se=new B_,ce=new j_(H,Te,Nt,se,ee,Ft,Qe),L=new xx(F),E=new bm(H),Gt=new rx(H,E),K=new vx(H,E,Qe,Gt),wt=new bx(H,K,E,Gt,Qe),pt=new Sx(H,ee,ce),ft=new lx(se),vt=new O_(F,L,Te,ee,Gt,ft),Bt=new s1(F,se),yt=new k_,ht=new q_(Te),O=new sx(F,L,Nt,wt,S,u),Dt=new K_(F,wt,ee),qt=new r1(H,Qe,ee,Nt),lt=new ax(H,Te,Qe),Wt=new yx(H,Te,Qe),Qe.programs=vt.programs,F.capabilities=ee,F.extensions=Te,F.properties=se,F.renderLists=yt,F.shadowMap=Dt,F.state=Nt,F.info=Qe}C!==Gn&&(X=new wx(C,e.width,e.height,o,s,r));let Tt=new jh(F,H);this.xr=Tt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let R=Te.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){let R=Te.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Ut},this.setPixelRatio=function(R){R!==void 0&&(Ut=R,this.setSize(bt,oe,!1))},this.getSize=function(R){return R.set(bt,oe)},this.setSize=function(R,V,st=!0){if(Tt.isPresenting){pe("WebGLRenderer: Can't change size while VR device is presenting.");return}bt=R,oe=V,e.width=Math.floor(R*Ut),e.height=Math.floor(V*Ut),st===!0&&(e.style.width=R+"px",e.style.height=V+"px"),X!==null&&X.setSize(e.width,e.height),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(bt*Ut,oe*Ut).floor()},this.setDrawingBufferSize=function(R,V,st){bt=R,oe=V,Ut=st,e.width=Math.floor(R*st),e.height=Math.floor(V*st),this.setViewport(0,0,R,V)},this.setEffects=function(R){if(C===Gn){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let V=0;V<R.length;V++)if(R[V].isOutputPass===!0){pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(St)},this.getViewport=function(R){return R.copy(le)},this.setViewport=function(R,V,st,Q){R.isVector4?le.set(R.x,R.y,R.z,R.w):le.set(R,V,st,Q),Nt.viewport(St.copy(le).multiplyScalar(Ue()).round())},this.getScissor=function(R){return R.copy(Ae)},this.setScissor=function(R,V,st,Q){R.isVector4?Ae.set(R.x,R.y,R.z,R.w):Ae.set(R,V,st,Q),Nt.scissor(Jt.copy(Ae).multiplyScalar(Ue()).round())},this.getScissorTest=function(){return Pe},this.setScissorTest=function(R){Nt.setScissorTest(Pe=R)},this.setOpaqueSort=function(R){ae=R},this.setTransparentSort=function(R){Ze=R},this.getClearColor=function(R){return R.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(R=!0,V=!0,st=!0){let Q=0;if(R){let tt=!1;if(Rt!==null){let Pt=Rt.texture.format;tt=y.has(Pt)}if(tt){let Pt=Rt.texture.type,$t=v.has(Pt),Ct=O.getClearColor(),gt=O.getClearAlpha(),ie=Ct.r,_e=Ct.g,we=Ct.b;$t?(c[0]=ie,c[1]=_e,c[2]=we,c[3]=gt,H.clearBufferuiv(H.COLOR,0,c)):(P[0]=ie,P[1]=_e,P[2]=we,P[3]=gt,H.clearBufferiv(H.COLOR,0,P))}else Q|=H.COLOR_BUFFER_BIT}V&&(Q|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),st&&(Q|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q!==0&&H.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),J=R},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),O.dispose(),yt.dispose(),ht.dispose(),ce.dispose(),se.dispose(),L.dispose(),wt.dispose(),K.dispose(),Gt.dispose(),qt.dispose(),vt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",Je),Tt.removeEventListener("sessionend",gs),on.stop()};function te(R){R.preventDefault(),Oh("WebGLRenderer: Context Lost."),B=!0}function Me(){Oh("WebGLRenderer: Context Restored."),B=!1;let R=Qe.autoReset,V=Dt.enabled,st=Dt.autoUpdate,Q=Dt.needsUpdate,tt=Dt.type;ne(),Qe.autoReset=R,Dt.enabled=V,Dt.autoUpdate=st,Dt.needsUpdate=Q,Dt.type=tt}function Vt(R){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Fe(R){let V=R.target;V.removeEventListener("dispose",Fe),ue(V)}function ue(R){Kn(R),se.remove(R)}function Kn(R){let V=se.get(R).programs;V!==void 0&&(V.forEach(function(st){vt.releaseProgram(st)}),R.isShaderMaterial&&vt.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,st,Q,tt,Pt){V===null&&(V=be);let $t=tt.isMesh&&tt.matrixWorld.determinantAffine()<0,Ct=Pr(R,V,st,Q,tt);Nt.setMaterial(Q,$t);let gt=st.index,ie=1;if(Q.wireframe===!0){if(gt=K.getWireframeAttribute(st),gt===void 0)return;ie=2}let _e=st.drawRange,we=st.attributes.position,Kt=_e.start*ie,Re=(_e.start+_e.count)*ie;Pt!==null&&(Kt=Math.max(Kt,Pt.start*ie),Re=Math.min(Re,(Pt.start+Pt.count)*ie)),gt!==null?(Kt=Math.max(Kt,0),Re=Math.min(Re,gt.count)):we!=null&&(Kt=Math.max(Kt,0),Re=Math.min(Re,we.count));let ln=Re-Kt;if(ln<0||ln===1/0)return;Gt.setup(tt,Q,Ct,st,gt);let Ve,$e=lt;if(gt!==null&&(Ve=E.get(gt),$e=Wt,$e.setIndex(Ve)),tt.isMesh)Q.wireframe===!0?(Nt.setLineWidth(Q.wireframeLinewidth*Ue()),$e.setMode(H.LINES)):$e.setMode(H.TRIANGLES);else if(tt.isLine){let nn=Q.linewidth;nn===void 0&&(nn=1),Nt.setLineWidth(nn*Ue()),tt.isLineSegments?$e.setMode(H.LINES):tt.isLineLoop?$e.setMode(H.LINE_LOOP):$e.setMode(H.LINE_STRIP)}else tt.isPoints?$e.setMode(H.POINTS):tt.isSprite&&$e.setMode(H.TRIANGLES);if(tt.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))$e.renderMultiDraw(tt._multiDrawStarts,tt._multiDrawCounts,tt._multiDrawCount);else{let nn=tt._multiDrawStarts,Qt=tt._multiDrawCounts,En=tt._multiDrawCount,Ge=gt?E.get(gt).bytesPerElement:1,Di=se.get(Q).currentProgram.getUniforms();for(let mn=0;mn<En;mn++)Di.setValue(H,"_gl_DrawID",mn),$e.render(nn[mn]/Ge,Qt[mn])}else if(tt.isInstancedMesh)$e.renderInstances(Kt,ln,tt.count);else if(st.isInstancedBufferGeometry){let nn=st._maxInstanceCount!==void 0?st._maxInstanceCount:1/0,Qt=Math.min(st.instanceCount,nn);$e.renderInstances(Kt,ln,Qt)}else $e.render(Kt,ln)};function Rr(R,V,st,Q){J!==null&&R.isNodeMaterial&&J.setObject(Q,R),kt===!0&&ft.setState(R,st,!1),R.transparent===!0&&R.side===zn&&R.forceSinglePass===!1?(R.side=An,R.needsUpdate=!0,Qi(R,V,Q),R.side=ps,R.needsUpdate=!0,Qi(R,V,Q),R.side=zn):Qi(R,V,Q)}this.compile=function(R,V,st=null){st===null&&(st=R),J!==null&&J.renderStart(R,V,st),T=ht.get(st),T.init(V),I.push(T),st.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),R!==st&&R.traverseVisible(function(tt){tt.isLight&&tt.layers.test(V.layers)&&(T.pushLight(tt),tt.castShadow&&T.pushShadow(tt))}),T.setupLights(),J!==null&&J.updateLights(T.state.lightsArray),Ot=this.localClippingEnabled,kt=ft.init(this.clippingPlanes,Ot),kt===!0&&ft.setGlobalState(this.clippingPlanes,V),J!==null&&Dt.render(T.state.shadowsArray,st,V);let Q=new Set;return R.traverse(function(tt){if(!(tt.isMesh||tt.isPoints||tt.isLine||tt.isSprite))return;let Pt=tt.material;if(Pt)if(Array.isArray(Pt))for(let $t=0;$t<Pt.length;$t++){let Ct=Pt[$t];Rr(Ct,st,V,tt),Q.add(Ct)}else Rr(Pt,st,V,tt),Q.add(Pt)}),T=I.pop(),J!==null&&J.renderEnd(),Q},this.compileAsync=function(R,V,st=null){let Q=this.compile(R,V,st);return new Promise(tt=>{function Pt(){if(Q.forEach(function($t){let gt=se.get($t).currentProgram;(gt===void 0||gt.isReady())&&Q.delete($t)}),Q.size===0){tt(R);return}setTimeout(Pt,10)}Te.get("KHR_parallel_shader_compile")!==null?Pt():setTimeout(Pt,10)})};let Us=null;function Cr(R){Us&&Us(R)}function Je(){on.stop()}function gs(){on.start()}let on=new Sd;on.setAnimationLoop(Cr),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(R){Us=R,Tt.setAnimationLoop(R),R===null?on.stop():on.start()},Tt.addEventListener("sessionstart",Je),Tt.addEventListener("sessionend",gs),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(B===!0)return;J!==null&&J.renderStart(R,V);let st=Tt.enabled===!0&&Tt.isPresenting===!0,Q=X!==null&&(Rt===null||st)&&X.begin(F,Rt);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(V),V=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(F,R,V,Rt),T=ht.get(R,I.length),T.init(V),T.state.textureUnits=ce.getTextureUnits(),I.push(T),Et.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),V.isArrayCamera?Ht.setFromArrayCamera(V):_t.setFromProjectionMatrix(Et,ni,V.reversedDepth),Ot=this.localClippingEnabled,kt=ft.init(this.clippingPlanes,Ot),w=yt.get(R,_.length),w.init(),_.push(w),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){let $t=F.xr.getDepthSensingMesh();$t!==null&&Ni($t,V,-1/0,F.sortObjects)}Ni(R,V,0,F.sortObjects),w.finish(),J!==null&&J.updateLights(T.state.lightsArray),F.sortObjects===!0&&w.sort(ae,Ze),Ee=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Ee&&O.addToRenderList(w,R),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ft.beginShadows();let tt=T.state.shadowsArray;if(Dt.render(tt,R,V),kt===!0&&ft.endShadows(),(Q&&X.hasRenderPass())===!1){let $t=w.opaque,Ct=w.transmissive;if(T.setupLights(),V.isArrayCamera){let gt=V.cameras;if(Ct.length>0)for(let ie=0,_e=gt.length;ie<_e;ie++){let we=gt[ie];Za($t,Ct,R,we)}Ee&&O.render(R);for(let ie=0,_e=gt.length;ie<_e;ie++){let we=gt[ie];xs(w,R,we,we.viewport)}}else Ct.length>0&&Za($t,Ct,R,V),Ee&&O.render(R),xs(w,R,V)}Rt!==null&&it===0&&(ce.updateMultisampleRenderTarget(Rt),ce.updateRenderTargetMipmap(Rt)),Q&&X.end(F),R.isScene===!0&&R.onAfterRender(F,R,V),Gt.resetDefaultState(),at=-1,xt=null,I.pop(),I.length>0?(T=I[I.length-1],ce.setTextureUnits(T.state.textureUnits),kt===!0&&ft.setGlobalState(F.clippingPlanes,T.state.camera)):T=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,J!==null&&J.renderEnd()};function Ni(R,V,st,Q){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)st=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)T.pushLight(R),R.castShadow&&T.pushShadow(R);else if(R.isSprite){let $t=V.isArrayCamera?Ht:_t;if(!R.frustumCulled||R.intersectsFrustum($t)){Q&&ct.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Et);let Ct=wt.update(R),gt=R.material;gt.visible&&w.push(R,Ct,gt,st,ct.z,null,V)}}else if(R.isMesh||R.isLine||R.isPoints){let $t=V.isArrayCamera?Ht:_t;if(!R.frustumCulled||R.intersectsFrustum($t)){let Ct=wt.update(R),gt=R.material;if(Q&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),ct.copy(R.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),ct.copy(Ct.boundingSphere.center)),ct.applyMatrix4(R.matrixWorld).applyMatrix4(Et)),Array.isArray(gt)){let ie=Ct.groups;for(let _e=0,we=ie.length;_e<we;_e++){let Kt=ie[_e],Re=gt[Kt.materialIndex];Re&&Re.visible&&w.push(R,Ct,Re,st,ct.z,Kt,V)}}else gt.visible&&w.push(R,Ct,gt,st,ct.z,null,V)}}}let Pt=R.children;for(let $t=0,Ct=Pt.length;$t<Ct;$t++)Ni(Pt[$t],V,st,Q)}function xs(R,V,st,Q){let{opaque:tt,transmissive:Pt,transparent:$t}=R;T.setupLightsView(st),kt===!0&&ft.setGlobalState(F.clippingPlanes,st),Q&&Nt.viewport(St.copy(Q)),tt.length>0&&pn(tt,V,st),Pt.length>0&&pn(Pt,V,st),$t.length>0&&pn($t,V,st),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Za(R,V,st,Q){if((st.isScene===!0?st.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[Q.id]===void 0){let Kt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[Q.id]=new Bn(1,1,{generateMipmaps:!0,type:Kt?_i:Gn,minFilter:Ji,samples:Math.max(4,ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let Pt=T.state.transmissionRenderTarget[Q.id],$t=Q.viewport||St;Pt.setSize($t.z*F.transmissionResolutionScale,$t.w*F.transmissionResolutionScale);let Ct=F.getRenderTarget(),gt=F.getActiveCubeFace(),ie=F.getActiveMipmapLevel();F.setRenderTarget(Pt),F.getClearColor(ut),Xt=F.getClearAlpha(),Xt<1&&F.setClearColor(16777215,.5),F.clear(),Ee&&O.render(st);let _e=F.toneMapping;F.toneMapping=Ii;let we=Q.viewport;if(Q.viewport!==void 0&&(Q.viewport=void 0),T.setupLightsView(Q),kt===!0&&ft.setGlobalState(F.clippingPlanes,Q),pn(R,st,Q),ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Re=0,ln=V.length;Re<ln;Re++){let Ve=V[Re],{object:$e,geometry:nn,material:Qt,group:En}=Ve;if(Qt.side===zn&&$e.layers.test(Q.layers)){let Ge=Qt.side;Qt.side=An,Qt.needsUpdate=!0,Fs($e,st,Q,nn,Qt,En),Qt.side=Ge,Qt.needsUpdate=!0,Kt=!0}}Kt===!0&&(ce.updateMultisampleRenderTarget(Pt),ce.updateRenderTargetMipmap(Pt))}F.setRenderTarget(Ct,gt,ie),F.setClearColor(ut,Xt),we!==void 0&&(Q.viewport=we),F.toneMapping=_e}function pn(R,V,st){let Q=V.isScene===!0?V.overrideMaterial:null;for(let tt=0,Pt=R.length;tt<Pt;tt++){let $t=R[tt],{object:Ct,geometry:gt,group:ie}=$t,_e=$t.material;_e.allowOverride===!0&&Q!==null&&(_e=Q),Ct.layers.test(st.layers)&&Fs(Ct,V,st,gt,_e,ie)}}function Fs(R,V,st,Q,tt,Pt){J!==null&&tt.isNodeMaterial&&J.setObject(R,tt),R.onBeforeRender(F,V,st,Q,tt,Pt),R.modelViewMatrix.multiplyMatrices(st.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),tt.onBeforeRender(F,V,st,Q,R,Pt),tt.transparent===!0&&tt.side===zn&&tt.forceSinglePass===!1?(tt.side=An,tt.needsUpdate=!0,F.renderBufferDirect(st,V,Q,tt,R,Pt),tt.side=ps,tt.needsUpdate=!0,F.renderBufferDirect(st,V,Q,tt,R,Pt),tt.side=zn):F.renderBufferDirect(st,V,Q,tt,R,Pt),R.onAfterRender(F,V,st,Q,tt,Pt)}function uc(R){let V=0;for(let st of R)st.texture!==null&&V++;return V}function Qi(R,V,st){V.isScene!==!0&&(V=be);let Q=se.get(R),tt=T.state.lights,Pt=T.state.shadowsArray,$t=tt.state.version,Ct=vt.getParameters(R,tt.state,Pt,V,st,T.state.lightProbeGridArray),gt=vt.getProgramCacheKey(Ct),ie=Q.programs;Q.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?V.environment:null,Q.fog=V.fog;let _e=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;Q.envMap=L.get(R.envMap||Q.environment,_e),Q.envMapRotation=Q.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,ie===void 0&&(R.addEventListener("dispose",Fe),ie=new Map,Q.programs=ie,Q.programVariants=new Map);let we=ie.get(gt);if(we!==void 0){if(Q.currentProgram===we&&Q.lightsStateVersion===$t)return Ir(R,Ct),we}else Ct.uniforms=vt.getUniforms(R),J!==null&&R.isNodeMaterial&&J.build(R,st,Ct),R.onBeforeCompile(Ct,F),we=vt.acquireProgram(Ct,gt),ie.set(gt,we),Q.uniforms=Ct.uniforms;let Kt=Q.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Kt.clippingPlanes=ft.uniform),Ir(R,Ct),Q.needsLights=Lr(R),Q.lightsStateVersion=$t,Q.needsLights&&(Kt.ambientLightColor.value=tt.state.ambient,Kt.lightProbe.value=tt.state.probe,Kt.sunLights.value=tt.state.sun,Kt.sunLightShadows.value=tt.state.sunShadow,Kt.directionalLights.value=tt.state.directional,Kt.directionalLightShadows.value=tt.state.directionalShadow,Kt.spotLights.value=tt.state.spot,Kt.spotLightShadows.value=tt.state.spotShadow,Kt.rectAreaLights.value=tt.state.rectArea,Kt.ltc_1.value=tt.state.rectAreaLTC1,Kt.ltc_2.value=tt.state.rectAreaLTC2,Kt.pointLights.value=tt.state.point,Kt.pointLightShadows.value=tt.state.pointShadow,Kt.hemisphereLights.value=tt.state.hemi,Kt.sunShadowMatrix.value=tt.state.sunShadowMatrix,Kt.sunShadowCascade.value=tt.state.sunShadowCascade,Kt.directionalShadowMatrix.value=tt.state.directionalShadowMatrix,Kt.spotLightMatrix.value=tt.state.spotLightMatrix,Kt.spotLightMap.value=tt.state.spotLightMap,Kt.pointShadowMatrix.value=tt.state.pointShadowMatrix),Q.numLightProbeGrids=uc(T.state.lightProbeGridArray),Q.currentProgram=we,Q.uniformsList=null,we}function fc(R,V,st,Q,tt){let Pt=se.get(R),$t=Pt.currentProgram.id+","+Q+","+tt,Ct=Pt.programVariants.get($t);return Ct===void 0?(Ct=Qi(R,V,st),Pt.programVariants.set($t,Ct)):(Pt.currentProgram=Ct,Pt.uniformsList=null,Pt.outputColorSpace=Q,Pt.toneMapping=tt),Ct}function Ja(R){if(R.uniformsList===null){let V=R.currentProgram.getUniforms();R.uniformsList=Er.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Ir(R,V){let st=se.get(R);st.outputColorSpace=V.outputColorSpace,st.batching=V.batching,st.batchingColor=V.batchingColor,st.instancing=V.instancing,st.instancingColor=V.instancingColor,st.instancingMorph=V.instancingMorph,st.skinning=V.skinning,st.morphTargets=V.morphTargets,st.morphNormals=V.morphNormals,st.morphColors=V.morphColors,st.morphTargetsCount=V.morphTargetsCount,st.numClippingPlanes=V.numClippingPlanes,st.numIntersection=V.numClipIntersection,st.vertexAlphas=V.vertexAlphas,st.vertexTangents=V.vertexTangents,st.toneMapping=V.toneMapping}function Pr(R,V,st,Q,tt){V.isScene!==!0&&(V=be),ce.resetTextureUnits();let Pt=V.fog,$t=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial?V.environment:null,Ct=Rt===null?F.outputColorSpace:Rt.isXRRenderTarget===!0?Rt.texture.colorSpace:De.workingColorSpace,gt=Q.isMeshStandardMaterial||Q.isMeshLambertMaterial&&!Q.envMap||Q.isMeshPhongMaterial&&!Q.envMap,ie=L.get(Q.envMap||$t,gt),_e=Q.vertexColors===!0&&!!st.attributes.color&&st.attributes.color.itemSize===4,we=!!st.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Kt=!!st.morphAttributes.position,Re=!!st.morphAttributes.normal,ln=!!st.morphAttributes.color,Ve=Ii;Q.toneMapped&&(Rt===null||Rt.isXRRenderTarget===!0)&&(Ve=F.toneMapping);let $e=st.morphAttributes.position||st.morphAttributes.normal||st.morphAttributes.color,nn=$e!==void 0?$e.length:0,Qt=se.get(Q),En=T.state.lights;if(kt===!0&&(Ot===!0||R!==xt)){let qe=R===xt&&Q.id===at;ft.setState(Q,R,qe)}let Ge=!1,Di=!1;Q.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==En.state.version||tt.isBatchedMesh&&Qt.batching===!1||!tt.isBatchedMesh&&Qt.batching===!0||tt.isBatchedMesh&&Qt.batchingColor===!0&&tt._colorsTexture===null||tt.isBatchedMesh&&Qt.batchingColor===!1&&tt._colorsTexture!==null||tt.isInstancedMesh&&Qt.instancing===!1||!tt.isInstancedMesh&&Qt.instancing===!0||tt.isSkinnedMesh&&Qt.skinning===!1||!tt.isSkinnedMesh&&Qt.skinning===!0||tt.isInstancedMesh&&Qt.instancingColor===!0&&tt.instanceColor===null||tt.isInstancedMesh&&Qt.instancingColor===!1&&tt.instanceColor!==null||tt.isInstancedMesh&&Qt.instancingMorph===!0&&tt.morphTexture===null||tt.isInstancedMesh&&Qt.instancingMorph===!1&&tt.morphTexture!==null||Qt.envMap!==ie||Q.fog===!0&&Qt.fog!==Pt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ft.numPlanes||Qt.numIntersection!==ft.numIntersection)||Qt.vertexAlphas!==_e||Qt.vertexTangents!==we||Qt.morphTargets!==Kt||Qt.morphNormals!==Re||Qt.morphColors!==ln||Qt.morphTargetsCount!==nn||Qt.numLightProbeGrids!==uc(T.state.lightProbeGridArray)?Ge=!0:(Qt.outputColorSpace!==Ct||Qt.toneMapping!==Ve)&&(Di=!0):(Ge=!0,Qt.__version=Q.version);let mn=Qt.currentProgram;(Ge===!0||Di===!0)&&(mn=Di===!0?fc(Q,V,tt,Ct,Ve):Qi(Q,V,tt),J&&Q.isNodeMaterial&&J.onUpdateProgram(Q,mn,Qt));let Bs=!1,yi=!1,Hn=!1,Oe=mn.getUniforms(),cn=Qt.uniforms;if(Nt.useProgram(mn.program)&&(Bs=!0,yi=!0,Hn=!0),Q.id!==at&&(at=Q.id,yi=!0),Bs||xt!==R){Nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),Oe.setValue(H,"projectionMatrix",R.projectionMatrix),Oe.setValue(H,"viewMatrix",R.matrixWorldInverse);let sn=Oe.map.cameraPosition;sn!==void 0&&sn.setValue(H,fe.setFromMatrixPosition(R.matrixWorld)),ee.logarithmicDepthBuffer&&Oe.setValue(H,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&Oe.setValue(H,"isOrthographic",R.isOrthographicCamera===!0),xt!==R&&(xt=R,yi=!0,Hn=!0)}if(Qt.needsLights&&(En.state.sunShadowMap.length>0&&Oe.setValue(H,"sunShadowMap",En.state.sunShadowMap,ce),En.state.directionalShadowMap.length>0&&Oe.setValue(H,"directionalShadowMap",En.state.directionalShadowMap,ce),En.state.spotShadowMap.length>0&&Oe.setValue(H,"spotShadowMap",En.state.spotShadowMap,ce),En.state.pointShadowMap.length>0&&Oe.setValue(H,"pointShadowMap",En.state.pointShadowMap,ce)),tt.isSkinnedMesh){Oe.setOptional(H,tt,"bindMatrix"),Oe.setOptional(H,tt,"bindMatrixInverse");let qe=tt.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Oe.setValue(H,"boneTexture",qe.boneTexture,ce))}tt.isBatchedMesh&&(Oe.setOptional(H,tt,"batchingTexture"),Oe.setValue(H,"batchingTexture",tt._matricesTexture,ce),Oe.setOptional(H,tt,"batchingIdTexture"),Oe.setValue(H,"batchingIdTexture",tt._indirectTexture,ce),Oe.setOptional(H,tt,"batchingColorTexture"),tt._colorsTexture!==null&&Oe.setValue(H,"batchingColorTexture",tt._colorsTexture,ce));let Dn=st.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&pt.update(tt,st,mn),(yi||Qt.receiveShadow!==tt.receiveShadow)&&(Qt.receiveShadow=tt.receiveShadow,Oe.setValue(H,"receiveShadow",tt.receiveShadow)),(Q.isMeshStandardMaterial||Q.isMeshLambertMaterial||Q.isMeshPhongMaterial)&&Q.envMap===null&&V.environment!==null&&(cn.envMapIntensity.value=V.environmentIntensity),cn.dfgLUT!==void 0&&(cn.dfgLUT.value=o1()),yi){if(Oe.setValue(H,"toneMappingExposure",F.toneMappingExposure),Qt.needsLights&&dc(cn,Hn),Pt&&Q.fog===!0&&Bt.refreshFogUniforms(cn,Pt),Bt.refreshMaterialUniforms(cn,Q,Ut,oe,T.state.transmissionRenderTarget[R.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let qe=M,sn=0;for(let ci of T.state.lightProbeGridArray)ci.texture!==null&&(qe.textures[sn]=ci.texture,qe.min[sn]=ci.boundingBox.min,qe.max[sn]=ci.boundingBox.max,qe.resolution[sn]=ci.resolution,sn++);for(let ci in qe)qe[ci].length=sn;cn.probesSH.value=qe.textures,cn.probesMin.value=qe.min,cn.probesMax.value=qe.max,cn.probesResolution.value=qe.resolution}Er.upload(H,Ja(Qt),cn,ce)}if(Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Er.upload(H,Ja(Qt),cn,ce),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&Oe.setValue(H,"center",tt.center),Oe.setValue(H,"modelViewMatrix",tt.modelViewMatrix),Oe.setValue(H,"normalMatrix",tt.normalMatrix),Oe.setValue(H,"modelMatrix",tt.matrixWorld),Q.uniformsGroups!==void 0){let qe=Q.uniformsGroups;for(let sn=0,ci=qe.length;sn<ci;sn++){let $a=qe[sn];qt.update($a,mn),qt.bind($a,mn)}}return mn}function dc(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.sunLights.needsUpdate=V,R.sunLightShadows.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Lr(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return it},this.getRenderTarget=function(){return Rt},this.setRenderTargetTextures=function(R,V,st){let Q=se.get(R);Q.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,Q.__autoAllocateDepthBuffer===!1&&(Q.__useRenderToTexture=!1),se.get(R.texture).__webglTexture=V,se.get(R.depthTexture).__webglTexture=Q.__autoAllocateDepthBuffer?void 0:st,Q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,V){let st=se.get(R);st.__webglFramebuffer=V,st.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,st=0){Rt=R,ot=V,it=st;let Q=null,tt=!1,Pt=!1;if(R){let Ct=se.get(R);if(Ct.__useDefaultFramebuffer!==void 0){Nt.bindFramebuffer(H.FRAMEBUFFER,Ct.__webglFramebuffer),St.copy(R.viewport),Jt.copy(R.scissor),re=R.scissorTest,Nt.viewport(St),Nt.scissor(Jt),Nt.setScissorTest(re),at=-1;return}else if(Ct.__webglFramebuffer===void 0)ce.setupRenderTarget(R);else if(Ct.__hasExternalTextures)ce.rebindTextures(R,se.get(R.texture).__webglTexture,se.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){let _e=R.depthTexture;if(Ct.__boundDepthTexture!==_e){if(_e!==null&&se.has(_e)&&(R.width!==_e.image.width||R.height!==_e.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(R)}}let gt=R.texture;(gt.isData3DTexture||gt.isDataArrayTexture||gt.isCompressedArrayTexture)&&(Pt=!0);let ie=se.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(ie[V])?Q=ie[V][st]:Q=ie[V],tt=!0):R.samples>0&&ce.useMultisampledRTT(R)===!1?Q=se.get(R).__webglMultisampledFramebuffer:Array.isArray(ie)?Q=ie[st]:Q=ie,St.copy(R.viewport),Jt.copy(R.scissor),re=R.scissorTest}else St.copy(le).multiplyScalar(Ut).floor(),Jt.copy(Ae).multiplyScalar(Ut).floor(),re=Pe;if(st!==0&&(Q=rt),Nt.bindFramebuffer(H.FRAMEBUFFER,Q)&&Nt.drawBuffers(R,Q),Nt.viewport(St),Nt.scissor(Jt),Nt.setScissorTest(re),tt){let Ct=se.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+V,Ct.__webglTexture,st)}else if(Pt){let Ct=V;for(let gt=0;gt<R.textures.length;gt++){let ie=se.get(R.textures[gt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+gt,ie.__webglTexture,st,Ct)}}else if(R!==null&&st!==0){let Ct=se.get(R.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ct.__webglTexture,st)}at=-1};function Os(R){let V=se.get(R);return(V.__readFormat!==R.format||V.__readType!==R.type)&&(V.__readFormat=R.format,V.__readType=R.type,V.__formatReadable=ee.textureFormatReadable(R.format),V.__typeReadable=ee.textureTypeReadable(R.type)),V}this.readRenderTargetPixels=function(R,V,st,Q,tt,Pt,$t,Ct=0){if(!(R&&R.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let gt=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(gt=gt[$t],Array.isArray(gt)&&(gt=gt[0])),gt){Nt.bindFramebuffer(H.FRAMEBUFFER,gt);try{let ie=R.textures[Ct],_e=ie.format,we=ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ct);let Kt=Os(ie);if(Kt.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-Q&&st>=0&&st<=R.height-tt&&H.readPixels(V,st,Q,tt,Ft.convert(_e),Ft.convert(we),Pt)}finally{let ie=Rt!==null?se.get(Rt).__webglFramebuffer:null;Nt.bindFramebuffer(H.FRAMEBUFFER,ie)}}},this.readRenderTargetPixelsAsync=async function(R,V,st,Q,tt,Pt,$t,Ct=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let gt=se.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&$t!==void 0&&(gt=gt[$t],Array.isArray(gt)&&(gt=gt[0])),gt)if(V>=0&&V<=R.width-Q&&st>=0&&st<=R.height-tt){Nt.bindFramebuffer(H.FRAMEBUFFER,gt);let ie=R.textures[Ct],_e=ie.format,we=ie.type;R.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Ct);let Kt=Os(ie);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Re=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.bufferData(H.PIXEL_PACK_BUFFER,Pt.byteLength,H.STREAM_READ),H.readPixels(V,st,Q,tt,Ft.convert(_e),Ft.convert(we),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let ln=Rt!==null?se.get(Rt).__webglFramebuffer:null;Nt.bindFramebuffer(H.FRAMEBUFFER,ln);let Ve=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Wf(H,Ve,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,Re),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Pt),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(Re),H.deleteSync(Ve),Pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,V=null,st=0){let Q=Math.pow(2,-st),tt=Math.floor(R.image.width*Q),Pt=Math.floor(R.image.height*Q),$t=V!==null?V.x:0,Ct=V!==null?V.y:0;ce.setTexture2D(R,0),H.copyTexSubImage2D(H.TEXTURE_2D,st,0,0,$t,Ct,tt,Pt),Nt.unbindTexture()},this.copyTextureToTexture=function(R,V,st=null,Q=null,tt=0,Pt=0){let $t,Ct,gt,ie,_e,we,Kt,Re,ln,Ve=R.isCompressedTexture?R.mipmaps[Pt]:R.image;if(st!==null)$t=st.max.x-st.min.x,Ct=st.max.y-st.min.y,gt=st.isBox3?st.max.z-st.min.z:1,ie=st.min.x,_e=st.min.y,we=st.isBox3?st.min.z:0;else{let Oe=Math.pow(2,-tt);$t=Math.floor(Ve.width*Oe),Ct=Math.floor(Ve.height*Oe),R.isDataArrayTexture?gt=Ve.depth:R.isData3DTexture?gt=Math.floor(Ve.depth*Oe):gt=1,ie=0,_e=0,we=0}Q!==null?(Kt=Q.x,Re=Q.y,ln=Q.z):(Kt=0,Re=0,ln=0);let $e=Ft.convert(V.format),nn=Ft.convert(V.type),Qt;V.isData3DTexture?(ce.setTexture3D(V,0),Qt=H.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(ce.setTexture2DArray(V,0),Qt=H.TEXTURE_2D_ARRAY):(ce.setTexture2D(V,0),Qt=H.TEXTURE_2D),Nt.activeTexture(H.TEXTURE0),Nt.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,V.flipY),Nt.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Nt.pixelStorei(H.UNPACK_ALIGNMENT,V.unpackAlignment);let En=Nt.getParameter(H.UNPACK_ROW_LENGTH),Ge=Nt.getParameter(H.UNPACK_IMAGE_HEIGHT),Di=Nt.getParameter(H.UNPACK_SKIP_PIXELS),mn=Nt.getParameter(H.UNPACK_SKIP_ROWS),Bs=Nt.getParameter(H.UNPACK_SKIP_IMAGES);Nt.pixelStorei(H.UNPACK_ROW_LENGTH,Ve.width),Nt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ve.height),Nt.pixelStorei(H.UNPACK_SKIP_PIXELS,ie),Nt.pixelStorei(H.UNPACK_SKIP_ROWS,_e),Nt.pixelStorei(H.UNPACK_SKIP_IMAGES,we);let yi=R.isDataArrayTexture||R.isData3DTexture,Hn=V.isDataArrayTexture||V.isData3DTexture;if(R.isDepthTexture){let Oe=se.get(R),cn=se.get(V),Dn=se.get(Oe.__renderTarget),qe=se.get(cn.__renderTarget);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,Dn.__webglFramebuffer),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let sn=0;sn<gt;sn++)yi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(R).__webglTexture,tt,we+sn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,se.get(V).__webglTexture,Pt,ln+sn)),H.blitFramebuffer(ie,_e,ie+$t,_e+Ct,Kt,Re,Kt+$t,Re+Ct,H.DEPTH_BUFFER_BIT,H.NEAREST);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(tt!==0||R.isRenderTargetTexture||se.has(R)){let Oe=se.get(R),cn=se.get(V);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,z),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,nt);for(let Dn=0;Dn<gt;Dn++)yi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Oe.__webglTexture,tt,we+Dn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Oe.__webglTexture,tt),Hn?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,cn.__webglTexture,Pt,ln+Dn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,cn.__webglTexture,Pt),tt!==0?H.blitFramebuffer(ie,_e,ie+$t,_e+Ct,Kt,Re,Kt+$t,Re+Ct,H.COLOR_BUFFER_BIT,H.NEAREST):Hn?H.copyTexSubImage3D(Qt,Pt,Kt,Re,ln+Dn,ie,_e,$t,Ct):H.copyTexSubImage2D(Qt,Pt,Kt,Re,ie,_e,$t,Ct);Nt.bindFramebuffer(H.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else Hn?R.isDataTexture||R.isData3DTexture?H.texSubImage3D(Qt,Pt,Kt,Re,ln,$t,Ct,gt,$e,nn,Ve.data):V.isCompressedArrayTexture?H.compressedTexSubImage3D(Qt,Pt,Kt,Re,ln,$t,Ct,gt,$e,Ve.data):H.texSubImage3D(Qt,Pt,Kt,Re,ln,$t,Ct,gt,$e,nn,Ve):R.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Pt,Kt,Re,$t,Ct,$e,nn,Ve.data):R.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Pt,Kt,Re,Ve.width,Ve.height,$e,Ve.data):H.texSubImage2D(H.TEXTURE_2D,Pt,Kt,Re,$t,Ct,$e,nn,Ve);Nt.pixelStorei(H.UNPACK_ROW_LENGTH,En),Nt.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ge),Nt.pixelStorei(H.UNPACK_SKIP_PIXELS,Di),Nt.pixelStorei(H.UNPACK_SKIP_ROWS,mn),Nt.pixelStorei(H.UNPACK_SKIP_IMAGES,Bs),Pt===0&&V.generateMipmaps===!0&&V.mipmapsAutoUpdate===!0&&H.generateMipmap(Qt),Nt.unbindTexture()},this.initRenderTarget=function(R){se.get(R).__webglFramebuffer===void 0&&ce.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?ce.setTextureCube(R,0):R.isData3DTexture?ce.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?ce.setTexture2DArray(R,0):ce.setTexture2D(R,0),Nt.unbindTexture()},this.resetState=function(){ot=0,it=0,Rt=null,Nt.reset(),Gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var Ya=new q;function li(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),u=Math.PI/4;Ya.copy(t),Ya[n]=0,Ya.normalize();let h=.5*a/(a+o),p=1-Ya.angleTo(i)/u;return Math.sign(Ya[e])===1?p*h:o/(a+o)+h+h*(1-p)}var cc=class i extends Ri{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let u=new q,h=new q,p=new q(t,e,n).divideScalar(2).subScalar(r),x=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,S=x.length/6,C=new q,y=.5/a;for(let v=0,c=0;v<x.length;v+=3,c+=2)switch(u.fromArray(x,v),h.copy(u),h.x-=Math.sign(h.x)*y,h.y-=Math.sign(h.y)*y,h.z-=Math.sign(h.z)*y,h.normalize(),x[v+0]=p.x*Math.sign(u.x)+h.x*r,x[v+1]=p.y*Math.sign(u.y)+h.y*r,x[v+2]=p.z*Math.sign(u.z)+h.z*r,m[v+0]=h.x,m[v+1]=h.y,m[v+2]=h.z,Math.floor(v/S)){case 0:C.set(1,0,0),g[c+0]=li(C,h,"z","y",r,n),g[c+1]=1-li(C,h,"y","z",r,e);break;case 1:C.set(-1,0,0),g[c+0]=1-li(C,h,"z","y",r,n),g[c+1]=1-li(C,h,"y","z",r,e);break;case 2:C.set(0,1,0),g[c+0]=1-li(C,h,"x","z",r,t),g[c+1]=li(C,h,"z","x",r,n);break;case 3:C.set(0,-1,0),g[c+0]=1-li(C,h,"x","z",r,t),g[c+1]=1-li(C,h,"z","x",r,n);break;case 4:C.set(0,0,1),g[c+0]=1-li(C,h,"x","y",r,t),g[c+1]=1-li(C,h,"y","x",r,e);break;case 5:C.set(0,0,-1),g[c+0]=li(C,h,"x","y",r,t),g[c+1]=1-li(C,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var hc=class extends as{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ri;t.deleteAttribute("uv");let e=new dn({side:An}),n=new dn,s=new La(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Xe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ls(t,n,6),o=new bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let u=new Xe(t,Ar(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let h=new Xe(t,Ar(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let p=new Xe(t,Ar(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new Xe(t,Ar(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Xe(t,Ar(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new Xe(t,Ar(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ar(i){return new Aa({color:0,emissive:16777215,emissiveIntensity:i})}function Ns(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,u=new fn;u.morphTargetsRelative=o;let h=0;for(let p=0;p<i.length;++p){let x=i[p],m=0,g=0;if(e!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in x.attributes){if(!n.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;r[S]===void 0&&(r[S]=[]),r[S].push(x.attributes[S]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in x.morphAttributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[S].length!==i[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(x.morphAttributes[S]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let S;if(e)S=x.index.count;else if(x.attributes.position!==void 0)S=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,S,p),h+=S}}if(e){let p=0,x=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let S=0;S<g.count;++S)x.push(g.getX(S)+p);p+=i[m].attributes.position.count}u.setIndex(x)}for(let p in r){let x=Nd(r[p]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,x)}for(let p in a){let x=a[p][0].length;if(x!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let m=0;m<x;++m){let g=[];for(let C=0;C<a[p].length;++C)g.push(a[p][C][m]);let S=Nd(g);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(S)}}}return u}function Nd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let p=i[h];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let a=new t(r),o=new Tn(a,e,n),u=0;for(let h=0;h<i.length;++h){let p=i[h];if(p.isInterleavedBufferAttribute){let x=u/e;for(let m=0,g=p.count;m<g;m++)for(let S=0;S<e;S++){let C=p.getComponent(m,S);o.setComponent(m+x,S,C)}}else a.set(p.array,u);u+=p.count*e}return s!==void 0&&(o.gpuType=s),o}var c1=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#3b9fd6;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#3b9fd6;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(72px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(18px,8vmin,90px)}@media (orientation:landscape){#fork{gap:26vw;bottom:clamp(96px,26vmin,230px)}}#fork button{width:clamp(118px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#who{position:fixed;left:50%;bottom:clamp(108px,23vmin,176px);translate:-50% 0;display:grid;gap:6px;justify-items:center;width:max-content;max-width:calc(100vw - 16px)}#who b{background:#fff;border-radius:16px;padding:6px 16px;font-size:clamp(18px,3.4vmin,28px);box-shadow:0 4px 0 #0003}#faces{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#faces button{position:relative;width:clamp(76px,15vmin,116px);aspect-ratio:1;padding:0;border-radius:24px;background:#fff;border:5px solid #fff;box-shadow:0 6px 0 #0004}#faces canvas{width:100%;height:100%}#faces svg{position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;padding:5px;border-radius:50%;background:#d8342b;color:#fff}#faces .on svg{background:#38a04e}#faces .wish{background:var(--signal);animation:h .5s infinite alternate}@media (orientation:landscape){#who{bottom:14px;max-width:calc(100vw - 2*clamp(100px,17vmin,150px) - clamp(90px,17vmin,150px))}#faces{gap:7px}#faces button{width:clamp(62px,12.500vmin,104px)}}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{z-index:3;position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#3b9fd6;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{z-index:1;position:fixed;inset:0;display:grid;place-items:center;background:#1d5d8a66;text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:206px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,#faces .wish,.hot,#tap,#flash{animation:none}}',h1=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="row"><button id="mapb" aria-label="Open the map"><canvas id="mini" width="260" height="260"></canvas><span>Map</span></button><div id="col"><div class="pill" id="found"></div><div class="pill" id="pals"></div><div class="pill" id="stars"></div></div></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div><div id="flash" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<button id="tap" hidden></button><div id="who" hidden><b id="whot"></b><div id="faces"></div></div>
<div id="bot"><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="map" hidden><div><canvas id="big"></canvas><button id="mapx">Back to the train</button></div></div>
<div id="cover"><div><h1>Explore the world</h1><p>11 lands, one winding railway. Can you find every place and every hidden friend, and take them where they want to go?</p><button id="start">Play</button></div></div>
`,Ds=null;function u1(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+c1+"</style>"+h1;let s={host:e},r=l=>n.getElementById(l),a=(l,d,f)=>new q(l,d,f),o=7,u=()=>(o=o*16807%2147483647)/2147483647,h=new as;function p(l,d,f,A){let b=document.createElement("canvas");b.width=l,b.height=d,f(b.getContext("2d"),l,d);let U=new pa(b);return U.colorSpace=Ln,U.anisotropy=4,A&&(U.wrapS=U.wrapT=rr,U.repeat.set(...A)),U}let m=p(512,256,((l,d,f)=>(A,b,U)=>{A.fillStyle=l,A.fillRect(0,0,b,U);for(let Z=0;Z<f;Z++){let k=u()*U,$=2+u()*7,et=u()*6;A.strokeStyle=d,A.globalAlpha=.05+u()*.17,A.lineWidth=.6+u()*2.2,A.beginPath();for(let Mt=0;Mt<=b;Mt+=16)A.lineTo(Mt,k+Math.sin(Mt/b*Math.PI*2+et)*$);A.stroke()}A.globalAlpha=1})("#e8c08a","#8d5a28",150),[1,1]),g=new dn({vertexColors:!0,roughness:.36,metalness:0}),S=new dn({color:"#f2b632",roughness:.24,metalness:.75}),C=new We,y=new kn,v=new ii;function c(l,d,f=0,A=0,b=0,U=0,Z=0,k=0,$=1,et=$,Mt=$){let j=l.index?l.toNonIndexed():l.clone();j.applyMatrix4(C.compose(a(f,A,b),y.setFromEuler(v.set(U,Z,k)),a($,et,Mt)));let N=new de(d),Y=j.attributes.position.count,D=new Float32Array(Y*3);for(let W=0;W<Y;W++)N.toArray(D,W*3);j.setAttribute("color",new Tn(D,3));for(let W in j.attributes)["position","normal","color"].includes(W)||j.deleteAttribute(W);return j}function P(l,d=g){let f=new Xe(Ns(l),d);return f.castShadow=f.receiveShadow=!0,f}let M=(l,d,f,A=.12)=>new cc(l,d,f,1,Math.min(A,l/2.1,d/2.1,f/2.1)),w=(l,d,f,A=20)=>new ri(l,d,f,Math.min(A,18)),T=(l,d=16)=>(d=Math.min(d,11),new hs(l,d,Math.ceil(d*.7))),_=Math.PI/2,I=(l,d,f)=>{let A=new ai([[-d/2,0],[d/2,0],[d/2,.18],[0,f],[-d/2,.18]].map(U=>new zt(...U))),b=new Zi(A,{depth:l,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return b.translate(0,0,-l/2),b.rotateY(_),b},X=(l,d,f=.24)=>[c(T(.085,10),"#1a1210",f,l,d),c(T(.085,10),"#1a1210",-f,l,d)],F=4.5,B=.5,J=.78,rt=h,z=[[-1.3,.02],[-1.3,B-.07],[-1.23,B],[-J-.2,B],[-J-.17,B-.16],[-J+.17,B-.16],[-J+.2,B],[J-.2,B],[J-.17,B-.16],[J+.17,B-.16],[J+.2,B],[1.23,B],[1.3,B-.07],[1.3,.02]],nt=[[-1.3,.02],[-1.3,B-.07],[-1.23,B],[1.23,B],[1.3,B-.07],[1.3,.02]],ot=new dn({map:m,roughness:.5,side:zn}),it=new dn({color:"#8a5c2c",roughness:.7,side:zn}),Rt=new dn({color:"#d9432f",roughness:.36,side:zn});function at(l,d,f=!0){let A=[],b=[],U=[],Z=d.length,k=(et,Mt)=>[et.p.x+et.s.x*Mt[0],et.p.y+Mt[1],et.p.z+et.s.z*Mt[0]];for(let et=0;et<(f?Z:Z-1);et++){let Mt=d[et],j=d[(et+1)%Z],N=A.length/3;l.forEach(Y=>{A.push(...k(Y,Mt),...k(Y,j));let D=(Math.abs(Y.t.x)>.7?Y.p.x:Y.p.z)/9;b.push(D,Mt[0]*.22+Mt[1]*.2,D,j[0]*.22+j[1]*.2)});for(let Y=0;Y<l.length-1;Y++,N+=2)U.push(N,N+2,N+1,N+1,N+2,N+3)}let $=new fn;return $.setAttribute("position",new ze(A,3)),$.setAttribute("uv",new ze(b,2)),$.setIndex(U),$.computeVertexNormals(),$}let xt=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],St=["red","blue","yellow","purple","orange","white","black"],Jt=(l,d,f,A=1)=>[c(w(.26*A,.34*A,1.5*A,10),"#9a6435",d,.75*A,f),c(T(1.35*A,12),l,d,2.5*A,f),c(T(.85*A,10),l,d+.75*A,2*A,f+.3*A),c(T(.8*A,10),l,d-.7*A,2.1*A,f-.2*A)],re=(l,d,f,A=1)=>[c(w(.07*A,.07*A,1*A,6),"#3f8a3a",d,.5*A,f),...[0,1,2,3,4].map(b=>c(T(.24*A,8),l,d+Math.cos(b*1.257)*.3*A,1.05*A,f+Math.sin(b*1.257)*.3*A,0,0,0,1,.6,1)),c(T(.2*A,8),"#ffd23f",d,1.12*A,f)],ut=(l,d,f,A)=>[c(w(.2,.32,f,8),"#a87442",l,f/2,d,0,0,.06),...[0,1,2,3,4,5].map(b=>c(T(1,8),b%2?A:"#4da24a",l+Math.cos(b*1.047)*1.15,f-.12,d+Math.sin(b*1.047)*1.15,0,-b*1.047,-.38,1.3,.16,.42)),c(T(.3,8),"#7a4a22",l,f-.25,d)],Xt=(l,d,f=3.6,A=2.6)=>[c(M(f,A,3),l,0,A/2,0),c(I(f+.7,3.9,1.7),d,0,A,0),c(M(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),c(M(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),c(M(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],bt={tree:()=>[...Jt("#5ba33f",-1.1,.4,1.15),...Jt("#6fb04a",1.6,-1,.9),...Jt("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([l,d,f])=>[c(w(.28*f,.34*f,f,8),"#9a6435",l,.5*f,d),c(new gi(1.45*f,1.9*f,14),"#2f7a3f",l,1.7*f,d),c(new gi(1.1*f,1.7*f,14),"#3a8c4a",l,2.8*f,d)]),jungle:()=>[...ut(-1.2,.2,4.4,"#2f8a3c"),...ut(1.5,-1,3.4,"#3b9a45"),c(T(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...ut(0,0,4.9,"#58b04a"),c(T(.26,8),"#8a5a2c",.35,4.5,.2),c(T(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([l,d,f])=>re(f,l,d,1.15)),bloom:()=>[...re("#ff5fa2",-1,.2,2.3),...re("#f2902f",1.5,-.7,1.8),...re("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([l,d,f])=>[c(w(.35*f,.5*f,1.4*f,12),"#f6ecd8",l,.7*f,d),c(new hs(1.15*f,16,8,0,Math.PI*2,0,_),"#d9322a",l,1.3*f,d),...[0,1,2,3].map(A=>c(T(.2*f,8),"#ffffff",l+Math.cos(A*1.57+.4)*.72*f,2.05*f,d+Math.sin(A*1.57+.4)*.72*f))]),house:()=>Xt("#f7e3b0","#c33a2a"),barn:()=>[...Xt("#c8372b","#7a4a35",4.6,3),c(M(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...Xt("#a9d3e8","#2f77b8"),c(M(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[c(w(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),c(new gi(2,1.9,8),"#d9432f",0,7.1,0),c(M(1.1,1.8,.3),"#2f77b8",0,.9,2),c(w(.5,.5,.4),"#f2b632",0,5.7,1.6,_)],boat:()=>[c(M(1.7,.7,3.4,.3),"#d9432f",0,.5,0),c(M(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),c(w(.08,.08,3.6,8),"#9a6435",0,2.5,.2),c(new gi(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[c(M(1.6,1.6,1.6),"#d9432f",-.9,.8,0),c(M(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),c(M(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),c(new gi(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},oe=Ns([c(w(.5,.5,.26,24),"#23262b",0,0,0,0,0,_),c(w(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,_),c(w(.13,.13,.36,12),"#23262b",0,0,0,0,0,_),c(M(.33,.65,.14,.02),"#23262b"),c(M(.33,.14,.65,.02),"#23262b")]),Ut=l=>c(w(.2,.2,.3,10),"#c9ccd1",0,.62,l,_),ae=(l,d)=>[c(M(1.8,.36,d,.12),"#23262b",0,.75,0),c(M(1.95,.3,d,.1),l,0,1.05,0),c(M(.18,.75,d,.07),l,.9,1.45,0),c(M(.18,.75,d,.07),l,-.9,1.45,0),c(M(1.95,.75,.18,.07),l,0,1.45,d/2-.09),c(M(1.95,.75,.18,.07),l,0,1.45,-d/2+.09),Ut(d/2+.05),Ut(-d/2-.05)],Ze=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],le=(l,d=11,f=.42)=>[...Array(d)].map((A,b)=>c(T(f,8),Array.isArray(l)?l[b%l.length]:l,Math.sin(b*2.4)*.5,1.45+b%3*.17,(b/(d-1)-.5)*2.5)),Ae={1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(l=>[c(w(.26,.26,2.9,14),"#9a6435",l[0],l[1],0,_),c(w(.21,.21,2.94,14),"#ecc78f",l[0],l[1],0,_)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([l,d,f,A])=>[c(M(.95,.95,.95),A,l,d,f,0,.2),c(M(1,.98,.22,.03),"#ffd23f",l,d,f,0,.2),c(T(.18,8),"#ffd23f",l+.12,d+.55,f),c(T(.18,8),"#ffd23f",l-.12,d+.55,f)]),3:()=>[0,1,2,3,4].flatMap(l=>[c(w(.025,.025,2,4),"#7a5a40",Math.sin(l*2.5)*.35,2.3,(l-2)*.5),c(T(.55,12),Ze[l],Math.sin(l*2.5)*.5,3.5+l%2*.55,(l-2)*.62,0,0,0,1,1.18,1)]),4:()=>le("#22252b"),6:()=>[-.95,0,.95].flatMap(l=>[c(T(.42,10),"#ffd23f",0,1.6,l,0,0,0,1,.85,1.25),c(T(.3,10),"#ffd23f",0,2.12,l+.25),c(new gi(.13,.3,8),"#f2902f",0,2.08,l+.62,_),...X(2.2,l+.5,.13)]),7:()=>le(Ze,13,.36),8:()=>le("#f2b632"),9:()=>[c(M(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),c(new Jn(.42,.17,8,18),"#e2382c",.1,1.88,.6,_),c(T(.35,10),"#ffd23f",-.25,1.95,-.75)]},Pe=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function _t(l,d){let f=new Yn,A=P(l);f.add(A),f.userData={body:A,half:d},f.wheels=[];for(let b of[d*.6,-d*.6])for(let U of[-J,J]){let Z=new Xe(oe,g);Z.castShadow=!0,Z.position.set(U,.4,b),f.add(Z),f.wheels.push(Z)}return rt.add(f),f}function Ht(l){let d=l===xt[6]?"#d3203a":"#23262b",f=_t([c(M(1.75,.42,4.5,.14),d,0,.75,0),c(w(.86,.86,2.7,32),l,0,1.72,.55,_),c(w(.9,.9,.5,32),"#23262b",0,1.72,1.85,_),c(w(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,_),c(M(1.8,.32,.4,.1),l,0,.72,2.25),c(M(1.85,2,1.5,.14),l,0,1.9,-1.35),c(M(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),c(M(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),c(w(.36,.26,.95,22),"#23262b",0,2.85,1.55),c(T(.13,10),"#1a1210",.27,1.88,2.17),c(T(.13,10),"#1a1210",-.27,1.88,2.17),c(new Jn(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),Ut(-2.35)],2.25),A=new Xe(Ns([c(new Jn(.87,.07,8,30),"#fff",0,1.72,1.55),c(new Jn(.87,.07,8,30),"#fff",0,1.72,-.3),c(new Jn(.7,.07,8,28),"#fff",0,1.72,2.12),c(T(.4),"#fff",0,2.55,.5),c(new Jn(.36,.06,8,22),"#fff",0,3.3,1.55,_)]),S);return A.castShadow=!0,f.add(A),f}let kt=()=>[0,1,2,3].flatMap(l=>[c(M(.24,4,.16,.05),"#9a6435",Math.sin(l*_)*2,Math.cos(l*_)*2,0,0,0,-l*_),c(M(1,2.9,.08,.03),l%2?"#ffffff":"#f2b632",Math.sin(l*_)*2.35+Math.cos(l*_)*.52,Math.cos(l*_)*2.35-Math.sin(l*_)*.52,.02,0,0,-l*_)]).concat(c(T(.38),"#d9432f",0,0,.15)),Ot=(l,d,f=16)=>new gi(l,d,f),Et=(l,d,f=Math.PI*2)=>new Jn(l,d,10,24,f),fe=(l,d=0)=>new wa(l,d),ct={lighthouse:()=>[c(w(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(l=>c(w(1.5-l*.14,1.64-l*.14,1.5,24),l%2?"#ffffff":"#d9322a",0,1.6+l*1.5,0)),c(w(1.35,1.35,.3,24),"#33373f",0,8.5,0),c(w(.75,.75,1.3,16),"#ffe27a",0,9.3,0),c(Ot(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(l=4)=>[c(w(.62,.7,l,14),"#3f9a4c",0,l/2,0),c(T(.62,12),"#3f9a4c",0,l,0),...[[1,.45],[-1,.62]].flatMap(([d,f])=>[c(w(.36,.36,1.3,10),"#3f9a4c",d*.95,l*f,0,0,0,_),c(w(.36,.36,1.6,10),"#46a854",d*1.5,l*f+.75,0),c(T(.36,10),"#46a854",d*1.5,l*f+1.55,0)]),c(T(.32,8),"#f06aa0",.1,l+.62,0)],snowman:()=>[c(T(1.5),"#ffffff",0,1.3,0),c(T(1.1),"#ffffff",0,3.2,0),c(T(.8),"#ffffff",0,4.7,0),c(Ot(.17,.8,10),"#f2802f",0,4.7,1.05,_),c(Et(.78,.2),"#d9322a",0,4.02,0,_),c(M(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),c(w(.95,.95,.14,20),"#22262e",0,5.32,0),c(w(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(l=>c(T(.13,8),"#22262e",0,l,1.05)),...X(4.95,.68,.27).map(l=>l)],rocket:()=>[c(w(1.35,1.1,5,24),"#ffffff",0,3.9,0),c(Ot(1.35,2.4,24),"#d9322a",0,7.6,0),c(Et(.62,.16),"#2f77b8",0,4.8,1.28),c(T(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),c(w(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(l=>c(M(.3,2.4,1.7,.1),"#2f77b8",Math.sin(l*_+.78)*1.55,1.6,Math.cos(l*_+.78)*1.55,0,l*_+.78)),c(w(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(l=1.6)=>[c(Et(l,.38),"#8f929c",0,.12,0,_),c(w(l,l,.1,24),"#72757f",0,.08,0)],volcano:()=>[c(new ri(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),c(w(1.15,1.3,.5,12),"#e2401f",0,5.6,0),c(T(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([l,d])=>c(M(.7,d*2.4,.4,.15),"#f0561f",Math.sin(l)*(1.6+d*.55),5-d*1.2,Math.cos(l)*(1.6+d*.55),-.5*Math.cos(l),0,.5*Math.sin(l))),...[0,1,2].map(l=>c(T(.8+l*.25,10),"#d8d3d0",.3+l*.6,7.2+l*1.1,-l*.3))],dino:(l="#55b04a",d="#f2d35a")=>[c(T(1.7),l,0,2.5,0,0,0,0,.95,1,1.5),c(w(.6,1,3.2,14),l,0,4.4,2.6,.5),c(T(1.05),l,0,6.1,3.5,0,0,0,.9,.85,1.25),c(Ot(.8,3.6,14),l,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(f=>c(w(.52,.6,1.9,12),l,f[0],.95,f[1])),...[-2.6,-1.5,-.4,.7,1.7].map((f,A)=>c(Ot(.5,1.1,4),d,0,[2.9,4.1,4.45,4.4,4.7][A],f)),...[.5,-.5].flatMap(f=>[c(T(.24,10),"#ffffff",f,6.5,4.1),c(T(.14,8),"#1a1210",f*1.05,6.52,4.3)]),c(Et(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(l="#ff5f9e",d="#ffffff",f=4)=>[c(w(.17,.17,f,10),"#ffffff",0,f/2,0),c(w(1.5,1.5,.6,30),l,0,f+1.2,0,_),c(Et(1.02,.17),d,0,f+1.2,.25),c(Et(.48,.17),d,0,f+1.2,.28),c(Et(1.02,.17),d,0,f+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(l=>c(w(.34,.34,.85,14),l%2?"#ffffff":"#e02f45",0,.42+l*.85,0)),...[0,1,2,3,4].map(l=>c(w(.34,.34,.72,14),l%2?"#e02f45":"#ffffff",.85-Math.cos(l*.7+.3)*.85,4.3+Math.sin(l*.7+.3)*.95,0,0,0,-(l*.7+.3)))],cupcake:()=>[c(w(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),c(T(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),c(T(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),c(T(.62),"#ffd0e2",0,3.35,0),c(T(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((l,d)=>c(T(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][d%3],Math.sin(d*2.4)*1.35,2.35+d%3*.12,Math.cos(d*2.4)*1.35))],coral:(l="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([d,f,A,b])=>[c(w(.24,.36,A,10),l,d-b*A*.4,A/2,f,0,0,b),c(T(.42,10),l,d-b*A*.95,A,f)]).concat(c(T(.9,10),l,0,.2,0,0,0,0,1.3,.5,1)),fish:(l="#ff9b2f",d="#ffffff")=>[c(T(1),l,0,0,0,0,0,0,.55,.9,1.35),c(T(.92),d,0,0,.25,0,0,0,.6,.97,.24),c(T(.8),d,0,0,-.62,0,0,0,.56,.85,.2),c(Ot(.8,1.1,4),l,0,0,-1.65,_,0,0,.35,1,1),c(Ot(.45,.8,4),l,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(f=>[c(T(.2,8),"#ffffff",f,.22,.92),c(T(.12,8),"#1a1210",f*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(l=>[0,1,2].map(d=>c(T(.42,8),l%2?"#2f9a5a":"#49b86c",Math.sin(l*1.9)*.8+Math.sin(d*1.6+l)*.25,.6+d*1.05,Math.cos(l*1.9)*.6,0,0,Math.sin(d*2+l)*.35,.55,1.7,.4))),tower:(l,d,f=2.6)=>[c(M(f,l,f,.12),d,0,l/2,0),c(M(f*.7,.5,f*.7,.1),"#5a6070",0,l+.2,0),...[...Array(Math.floor(l/1.25)-0)].flatMap((A,b)=>[-1,0,1].flatMap(U=>[c(M(.44,.6,.08,.02),(b*3+U*5+l|0)%4?"#ffe58a":"#9fdcf3",U*f*.29,.95+b*1.2,f/2+.01),c(M(.08,.6,.44,.02),(b+U+l|0)%3?"#ffe58a":"#9fdcf3",f/2+.01,.95+b*1.2,U*f*.29)])).filter((A,b)=>!0)],lamp:()=>[c(w(.13,.2,4.2,10),"#22262e",0,2.1,0),c(T(.55,12),"#fff0b0",0,4.5,0),c(Ot(.6,.45,12),"#22262e",0,5.05,0)],rock:(l="#c9773f")=>[c(fe(1.5,1),l,0,.9,0,.3,.4,0,1.2,1,1),c(fe(.9,1),l,1.6,.5,.7,.9,0,0)],mesa:()=>[c(w(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),c(w(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),c(w(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>bt.palm(),boat:()=>bt.boat(),moonball:()=>[c(T(1.5,20),"#fff3c2",0,0,0),c(T(.35,8),"#ead89a",.5,.5,1.2),c(T(.25,8),"#ead89a",-.5,-.2,1.35)],car:(l="#ffd23f")=>[c(M(1.7,.8,3.4,.25),l,0,.75,0),c(M(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),c(M(1.52,.2,1.6,.08),l,0,1.9,-.1),...[-1,1].flatMap(d=>[-.8,.8].map(f=>c(w(.42,.42,.3,14),"#1d1e22",f,.42,d*1.05,0,0,_)))]},be=(l,d,f,A,b)=>{let U=new ai;U.absarc(0,0,d,f,A,!1),U.absarc(0,0,l,A,f,!0);let Z=new Zi(U,{depth:b,bevelEnabled:!1,curveSegments:16});return Z.rotateX(-_),Z},Ee=(l,d,f)=>{let A=new ai;A.absarc(0,0,d,0,Math.PI,!1),A.absarc(0,0,l,Math.PI,0,!0);let b=new Zi(A,{depth:f,bevelEnabled:!1,curveSegments:20});return b.translate(0,0,-f/2),b};Object.assign(bt,{turntable:()=>[c(w(4,4.15,.45,36),"#7f858c",0,.22,0),c(w(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((l,d)=>c(M(.7,.14,.9,.04),"#686e75",Math.cos(d*.5236)*3.5,.46,Math.sin(d*.5236)*3.5,0,-d*.5236+_)),c(M(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-J,J].map(l=>c(M(.32,.03,6,.01),"#a8763c",l,.69,0)),c(w(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),c(T(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let l=_-.95,d=_+.95,f=5.4,A=[c(be(3.2,8.6,l,d,3.6),"#c5bfb5",0,0,f),c(be(2.9,5.1,l-.04,d+.04,.5),"#1f63c9",0,3.6,f),c(be(4.8,7,l-.04,d+.04,.5),"#2f77d8",0,4.1,f),c(be(6.7,8.9,l-.04,d+.04,.5),"#1f63c9",0,4.6,f)];for(let b of[-1,0,1]){let U=_+b*.6;A.push(c(M(.3,2.7,1.7,.05),"#c8202c",Math.cos(U)*3.15,1.4,f-Math.sin(U)*3.15,0,U),c(M(.36,.2,1.5,.03),"#f3e9dc",Math.cos(U)*3.1,1.5,f-Math.sin(U)*3.1,0,U))}return A.map(b=>(b.rotateY(Math.PI),b))},peak:()=>[c(new ri(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),c(new ri(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),c(Ot(1.62,3,10),"#ffffff",0,6.3,0),c(fe(.8,0),"#8b9096",-2.6,1.6,2,.4),c(fe(.6,0),"#8b9096",2.7,1.4,1.7,.9),c(Ot(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),c(Ot(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...X(5.9,1.28,.32).slice(0,0)],crane:()=>[c(M(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(l=>[-1.7,1.7].map(d=>c(w(.34,.34,4.2,12),"#e3b57a",l,2.4,d))),c(M(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),c(M(2,2,2.2,.15),"#f5c518",0,5.9,0),c(M(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(l=>[c(M(.24,.24,7.4,.03),"#f5c518",l,7,3.4,-.22),c(M(.24,.24,7.4,.03),"#f5c518",l,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(l=>[-.5,.5].map(d=>c(M(.13,1.35,.13,.02),l%2?"#2b2c31":"#f5c518",d,6.9+l*.33,.7+l*1.4,l%2?.6:-.6))),c(w(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),c(T(.42,12),"#d9322a",0,3.1,6.6),c(Et(.42,.12),"#2b2c31",0,2.4,6.6)].map(l=>l.translate(0,0,-1.6)),rainbow:()=>[c(Ee(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),c(Ee(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),c(Ee(2.25,2.85,1.8),"#ffd45e",0,1.2,0),c(Ee(1.7,2.3,1.85),"#5fc36b",0,1.2,0),c(Ee(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(l=>[c(M(2.9,1.3,1.9,.15),"#e8c08a",l*2.55,.6,0),c(T(.8,12),"#ffffff",l*3.4,1.5,.7),c(T(.95,12),"#eaf6fd",l*2.5,1.6,.8),c(T(.7,12),"#ffffff",l*1.7,1.4,.7)])],helipad:()=>[c(M(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(l=>c(w(.36,.36,2.4,12),"#e3b57a",l[0],1.2,l[1])),c(Et(2.5,.16),"#ffffff",0,2.74,0,_,0,0,1,1,.35),...[-.8,.8].map(l=>c(M(.42,.06,2.6,.02),"#ffffff",l,2.78,0)),c(M(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(l=>[-3.4,3.4].map(d=>c(T(.2,8),"#ffd23f",l,2.95,d)))],chopper:()=>[c(T(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),c(T(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),c(w(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,_),c(M(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),c(M(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),c(w(.14,.14,.8,10),"#23262b",0,3.3,.2),c(M(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),c(M(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+_),c(T(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(l=>[c(w(.1,.1,3,8),"#c9ccd1",l,.2,.3,_),c(w(.08,.08,.8,8),"#c9ccd1",l*.9,.6,1),c(w(.08,.08,.8,8),"#c9ccd1",l*.9,.6,-.4)])],logs:()=>{let l=(d,f,A,b,U=.6,Z=6)=>[c(w(U,U,Z,14),b,d,f,A,_),c(w(U*.8,U*.8,Z+.05,14),"#e6b98a",d,f,A,_)];return[c(M(4.6,.4,5,.1),"#efcb95",0,.2,0),...l(-1.3,1,0,"#b06a3a"),...l(0,1,0,"#9c4f28"),...l(1.3,1,0,"#a85c30"),...l(-.65,2.05,0,"#9c4f28"),...l(.65,2.05,0,"#b06a3a"),...l(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(d=>[-1.6,1.6].map(f=>c(w(.18,.18,2.6,8),"#e3b57a",d,1.3,f)))]},dumper:()=>[c(M(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),c(M(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),c(M(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),c(M(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),c(M(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),c(M(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),c(M(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((l,d)=>c(T(.55,8),d%2?"#9a7048":"#7a5636",Math.sin(d*2.4)*.7,1.85+d%3*.15,-1.1+Math.cos(d*2.4)*1)),...[-1.7,1.7].flatMap(l=>[-1.2,1.2].map(d=>c(w(.7,.7,.5,18),"#1d1e22",d,.7,l,0,0,_)))],blackbridge:()=>{let l=[c(M(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let d of[-1.5,1.5]){l.push(c(M(8.2,.4,.3,.03),"#202126",0,.8,d),c(M(5.4,.36,.3,.03),"#202126",0,4,d));for(let f of[-1,1])l.push(c(M(.3,3.6,.3,.03),"#202126",f*3.3,2.4,d,0,0,f*.42));for(let[f,A]of[[-1.8,.5],[0,-.5],[1.8,.5]])l.push(c(M(.2,3.7,.2,.02),"#202126",f,2.4,d,0,0,A))}for(let d of[-2.4,0,2.4])l.push(c(M(.25,.25,3.2,.03),"#202126",d,4,0));for(let d of[-3.4,3.4])l.push(c(M(.8,.9,3,.08),"#33353b",d,.45,0));return l},cactus:()=>[...ct.cactus(4)],pond:()=>[c(w(3.3,3.4,.16,30),"#e3c587",0,.08,0),c(w(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([l,d,f])=>[c(w(f,f,.06,14),"#3f9a4c",l,.24,d)]),c(T(.22,8),"#ff8fc0",1.2,.4,.8),c(fe(.55),"#8f949c",2.6,.3,-1.5),c(fe(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>ct.rock("#9aa0a8"),volcano:()=>ct.volcano(),coral:()=>[...ct.coral("#f0567a"),...ct.coral("#ff9b4f").map(l=>l.scale(.7,.7,.7).translate(2,0,1.2)),...ct.weed().map(l=>l.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>ct.tower(8.4,"#6f8fb5",3),lighthouse:()=>ct.lighthouse(),snowman:()=>ct.snowman(),rocket:()=>ct.rocket(),lolly:()=>[...ct.lolly(),...ct.lolly("#5cb8ff","#ffffff",2.4).map(l=>l.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...ct.cane(),...ct.cane().map(l=>l.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>ct.cupcake(),auto:()=>ct.car("#e8433c"),lamp:()=>ct.lamp(),castle:()=>[c(M(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(l=>[-1.7,1.7].flatMap(d=>[c(w(.85,.95,4.6,14),"#b7bbc8",l,2.3,d),c(Ot(1.15,1.9,14),"#7a3aa3",l,5.5,d)])),...[-1.6,-.55,.55,1.6].map(l=>c(M(.6,.6,3.7,.05),"#c9ccd6",l,3.2,0)),c(M(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),c(w(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),c(M(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[c(w(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),c(w(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),c(w(.35,.5,2,14),"#c5bfb5",0,1.6,0),c(w(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),c(Ot(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(l=>c(T(.17,8),"#cdeefa",Math.cos(l*1.05)*1.5,2+l%2*.4,Math.sin(l*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(l=>[c(Et(3,.14),"#e2382c",0,4.1,l),c(M(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,l*1.7,0,0,-.5),c(M(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,l*1.7,0,0,.5),...[0,1,2,3].map(d=>c(M(.12,6,.12,.02),"#ffd23f",0,4.1,l,0,0,d*Math.PI/4))]),c(w(.35,.35,2.2,14),"#2f77b8",0,4.1,0,_),...[...Array(8)].map((l,d)=>c(M(.95,.8,1,.18),Ze[d%5],Math.cos(d*.785)*3,4.1+Math.sin(d*.785)*3-.35,0)),c(M(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[c(w(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((l,d)=>c(M(1.05,2.42,.12,.02),"#e2382c",Math.sin(d*.785)*2.86,1.2,Math.cos(d*.785)*2.86,0,d*.785)),c(Ot(3.4,2.3,16),"#e2382c",0,3.5,0),c(Ot(1.5,1.05,16),"#ffd23f",0,4.3,0),c(w(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),c(M(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),c(M(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[c(T(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),c(Et(2.17,.16),"#ffd23f",0,6.4,0,_),c(Et(1.8,.13),"#ffffff",0,7.7,0,_),c(Et(1.8,.13),"#ffffff",0,5.1,0,_),c(M(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(l=>c(w(.035,.035,2.2,5),"#6b4a2a",l[0],3.4,l[1])),c(w(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[c(new hs(2.9,20,10,0,Math.PI*2,0,_),"#cfe9f7",0,.2,0),c(Et(2.9,.24),"#8d99a5",0,.25,0,_),c(M(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),c(M(.9,1.1,.12,.04),"#23303b",0,.7,3.42),c(w(.05,.05,1.5,6),"#8d99a5",0,3.6,0),c(T(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[c(w(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),c(Ot(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),c(Ot(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),c(M(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),c(T(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[c(w(1.6,1.9,.5,14),"#a87442",0,.25,0),c(T(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((l,d)=>c(T(.26,8),d%2?"#5fc36b":"#ff9b2f",...l))],chest:()=>[c(M(3,1.4,2,.12),"#9a5a2a",0,.7,0),c(w(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,_),...[-1,1].map(l=>c(M(.28,1.5,2.1,.04),"#f2b632",l,.75,0)),c(M(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((l,d)=>c(T(.22,8),d%3?"#ffd23f":"#e2382c",-1.1+d*.27,1.55,.72))],rug:()=>[c(M(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),c(M(5.8,.13,5.8,.04),"#7d4137",0,.09,0),c(M(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([l,d,f])=>[...[0,1,2,3,4,5].map(A=>c(T(.4,8),f,l+Math.cos(A*1.05)*.5,.18,d+Math.sin(A*1.05)*.5,0,0,0,1,.12,1)),c(T(.25,8),"#b98a3c",l,.2,d,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(l=>[c(M(2.6,.4,6,.06),"#26272c",0,.22+l*.42,0,0,l*.5-.4),...[-J,J].map(d=>c(M(.18,.1,5.8,.02),"#8b9096",d*Math.cos(l*.5-.4),.46+l*.42,-d*Math.sin(l*.5-.4),0,l*.5-.4))])});let Ue=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],H=l=>{let[d,f,A]=Ue[l]||Ue[1],b=[],U=(...D)=>b.push(...D),Z="#1a1210",k=(D,W,G,dt,At,mt=1,It=1,Yt=1,Lt=12)=>U(c(T(D,Lt),W,G,dt,At,0,0,0,mt,It,Yt)),$=(D,W,G,dt,At,mt,It=0,Yt=0,Lt=10)=>U(c(Ot(D,W,Lt),G,dt,At,mt,It,0,Yt)),et=D=>[1,-1].forEach(D),Mt=(D=f)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(W=>U(c(w(.18,.18,.55,10),D,W[0],.27,W[1]))),j=(D=1.98,W=.95,G=.24)=>U(...X(D,W,G)),N=(D=f,W=A)=>{k(.8,D,0,.95,0,1,1,1.2,14),k(.6,f,0,1.8,.45,1,1,1,14),k(.36,W,0,1.62,.85,1.1,.8,.8),Mt(),j()},Y=(D=A,W="#ffffff")=>{k(.68,f,0,.95,0,.95,1.15,1,14),k(.48,W,0,.85,.28,.95,1.15,.9),k(.5,f,0,1.85,.1,1,1,1,14),$(.17,.42,D,0,1.82,.68,_),et(G=>{k(.36,f,G*.68,1,-.05,.35,1.3,1),k(.18,D,G*.24,.08,.2,1,.5,1.4,8)}),j(2,.5,.19)};switch(d){case"Cow":N(),et(D=>{$(.11,.4,"#e8d2a4",D*.3,2.4,.4),k(.2,f,D*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(D=>k(.32,"#3a2b26",...D,1,1,1,8));break;case"Pig":N(),et(D=>$(.2,.36,A,D*.36,2.32,.4,0,-D*.4));break;case"Sheep":k(.8,"#ffffff",0,1,0,1,1,1.2);for(let D=0;D<10;D++)k(.42,"#ffffff",Math.cos(D*2.4)*.6,1.15+Math.sin(D*1.7)*.4,Math.sin(D*2.4)*.75,1,1,1,8);k(.52,f,0,1.8,.6),k(.42,"#ffffff",0,2.25,.4,1,.8,1,8),et(D=>k(.2,f,D*.55,1.9,.5,1.5,.6,.6,8)),Mt(),j(1.95,1.06,.2);break;case"Crab":k(.95,f,0,.75,0,1.25,.7,.9,14),et(D=>{k(.12,f,D*.35,1.5,.35,1,2.4,1,8),k(.2,"#ffffff",D*.35,1.8,.4,1,1,1,8),k(.11,Z,D*.36,1.82,.55,1,1,1,8),k(.42,f,D*1.5,1.05,.6,1,.8,.9),$(.2,.6,f,D*1.62,1.5,.65,.2,-D*.3),[-.5,0,.5].forEach(W=>U(c(w(.09,.09,.9,6),f,D*1.15,.35,W,0,0,D*.9)))}),U(c(Et(.3,.05,Math.PI),Z,0,.8,.86,0,0,Math.PI));break;case"Seal":k(.75,f,0,.7,-.3,1,.85,1.7,14),k(.6,f,0,1.4,.65,1,1.15,1,14),k(.3,A,0,1.3,1.12,1.2,.75,.7),k(.1,Z,0,1.42,1.32),et(D=>{k(.4,f,D*.85,.25,.4,1.2,.25,.7),k(.35,f,D*.35,.35,-1.7,.8,.25,1.2)}),j(1.68,1.14,.22);break;case"Duck":Y(A,f);break;case"Pigeon":Y(A,"#c3cddd");break;case"Parrot":Y(A,A),et(D=>k(.3,"#2f77b8",D*.78,.85,-.1,.35,1.3,1.1)),U(c(M(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Y(A);break;case"Owl":Y(A,"#e9d2b0"),et(D=>{k(.24,"#fff3d6",D*.2,1.98,.42,1,1,.5),$(.13,.35,f,D*.3,2.4,.05)}),j(2,.58,.2);break;case"Camel":N(),k(.42,f,0,1.75,-.3,1,1,.9),k(.38,f,0,1.65,-.85,1,1,.9),et(D=>k(.14,f,D*.35,2.35,.35));break;case"Lizard":N(),$(.42,1.9,f,0,.75,-1.5,-_),[.1,-.4,-.9].forEach((D,W)=>$(.18,.4,A,0,1.85-W*.12,D,0,0,4));break;case"Desert fox":N(),et(D=>$(.24,.85,f,D*.36,2.55,.35,0,-D*.25)),k(.32,f,0,1.1,-1.3,.9,.9,1.7),k(.24,A,0,1.15,-1.8),k(.1,Z,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":N(),et(D=>k(.22,f,D*.42,2.3,.35)),k(.1,d[0]==="P"?Z:"#c93350",0,1.7,1.14);break;case"Reindeer":N(),et(D=>{U(c(w(.06,.07,.9,6),"#6b4526",D*.35,2.65,.3,0,0,-D*.3),c(w(.05,.05,.5,6),"#6b4526",D*.62,2.85,.3,0,0,-D*1)),k(.17,f,D*.6,2.05,.35,1.5,.7,.6,8)}),k(.14,"#e2382c",0,1.72,1.14);break;case"Cat":N(),et(D=>$(.2,.45,f,D*.36,2.38,.4,0,-D*.15,4)),U(c(w(.1,.12,1.3,8),f,0,1.6,-1.15,-.5)),k(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":N(),et(D=>{k(.4,f,D*.5,2.35,.3,1,1,.35),k(.27,A,D*.5,2.35,.4,1,1,.35)}),U(c(w(.05,.07,1.4,6),A,0,.9,-1.5,-1.2)),k(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":k(.7,f,0,.8,0,1,1.1,1,14),k(.75,f,0,1.9,.1,1.1,.9,1,14),et(D=>{U(c(w(.04,.04,.7,6),f,D*.35,2.75,.1,0,0,-D*.3)),k(.15,A,D*.46,3.1,.1,1,1,1,8),k(.25,"#ffffff",D*.3,2.02,.68,1,1.2,.6),k(.13,Z,D*.3,2.02,.84,1,1.2,.6,8),k(.2,f,D*.3,.12,.15)});break;case"Robot":U(c(M(1.2,1.2,1,.15),f,0,.95,0),c(M(1.05,.85,.9,.15),f,0,2.05,0),c(M(.8,.4,.1,.04),"#23303b",0,2.1,.46),c(M(.6,.45,.1,.04),A,0,1,.52),c(w(.04,.04,.5,6),"#6b7680",0,2.7,0)),k(.14,"#e2382c",0,3,0),et(D=>{k(.09,A,D*.2,2.1,.52,1,1,1,8),U(c(M(.3,.9,.35,.08),"#8d99a5",D*.82,.95,0),c(M(.4,.4,.6,.08),"#8d99a5",D*.32,.2,.05))});break;case"Space dog":case"Puppy":N(),et(D=>k(.24,d==="Puppy"?A:"#8a5a3a",D*.6,1.85,.3,.5,1.5,.9)),k(.12,Z,0,1.74,1.14),U(c(w(.08,.1,.7,8),f,0,1.5,-1,-.7)),d[0]==="S"?U(c(Et(.55,.12),"#e6ecf1",0,1.42,.25,_+.2)):k(.3,A,.4,1.3,-.4);break;case"Monkey":N(),et(D=>k(.28,A,D*.62,1.9,.35,.5,1,1)),k(.42,A,0,1.9,.72,1,.9,.5),j(1.98,.97,.2),U(c(Et(.4,.08,4),f,0,1.4,-1.2,0,_));break;case"Tiger":N(),et(D=>k(.2,f,D*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(D=>U(c(Et(.79-Math.abs(D)*.16,.07),"#2a1a12",0,.97,D))),k(.1,Z,0,1.72,1.13);break;case"T. rex":k(.8,f,0,1.3,0,.9,1.15,1,14),k(.5,A,0,1.2,.42,.9,1.3,.7),k(.7,f,0,2.45,.45,.95,.8,1.25,14),U(c(M(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),$(.45,1.9,f,0,.9,-1.4,-_-.2),et(D=>{U(c(w(.26,.3,.9,10),f,D*.42,.42,0)),U(c(w(.08,.08,.5,6),f,D*.62,1.6,.6,1))}),j(2.75,1.05,.32);break;case"Triceratops":N(),U(c(w(.95,.95,.16,18),A,0,2.05,.1,_-.2)),k(.62,f,0,1.8,.5),et(D=>$(.11,.7,"#fff6df",D*.3,2.4,.95,.9)),$(.1,.4,"#fff6df",0,1.85,1.3,.9),$(.35,1.1,f,0,.8,-1.3,-_),j(2,1.02,.26);break;case"Baby dino":N(),$(.4,1.4,f,0,.75,-1.3,-_),[.35,-.1,-.55].forEach((D,W)=>$(.2,.45,"#ff6f9f",0,1.9-W*.05,D-.1,0,0,4));break;case"Gingerbread":k(.7,f,0,1,0,1,1.15,.4,14),k(.6,f,0,2.05,0,1,1,.42,14),et(D=>{k(.28,f,D*.8,1.25,0,1.5,.8,.7),k(.3,f,D*.36,.3,0,.9,1.3,.8),k(.09,Z,D*.22,2.15,.24,1,1,1,8),k(.12,A,D*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(D=>k(.1,A,0,D,.28,1,1,1,8)),U(c(Et(.24,.045,Math.PI),A,0,2,.26,0,0,Math.PI));break;case"Unicorn":N(),$(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([D,W],G)=>k(.27,["#ff86bd","#c58bff","#5cc8ff"][G],0,D,W,.8,1,1)),et(D=>$(.13,.35,f,D*.3,2.42,.35)),k(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":k(.95,f,0,1.5,0,1,1.1,1,16);for(let D=0;D<8;D++){let W=D*.785+.39;k(.26,D%2?f:A,Math.cos(W)*.95,.24,Math.sin(W)*.95,1.3,.9,1.3),k(.26,f,Math.cos(W)*.65,.5,Math.sin(W)*.65)}j(1.65,.9,.3),U(c(Et(.24,.045,Math.PI),Z,0,1.38,.94,0,0,Math.PI));break;case"Fish":U(...ct.fish(f,A).map(D=>D.translate(0,1.3,0)),c(w(.5,.6,.25,14),"#e8c08a",0,.12,0),c(w(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":k(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),U(c(Et(.92,.12),A,0,.7,-.1,_,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(D=>k(.2,A,...D,1,.5,1,8)),k(.45,f,0,1.15,1.15),Mt(),j(1.3,1.52,.17);break;case"Raccoon":N(),et(D=>{k(.2,f,D*.42,2.3,.35),k(.22,"#2f333b",D*.25,1.97,.85,1.2,.8,.5,8)}),j(1.98,1,.24),[0,1,2,3].forEach(D=>k(.27,D%2?"#2f333b":f,0,1+D*.2,-1.1-D*.22)),k(.1,Z,0,1.68,1.15);break;default:N()}return b},je="Meadow,Seaside,Desert,Snow,Night town,Moon,Jungle,Dino valley,Candy land,Under the sea,Big city".split(","),Te=230,ee=[[0,0],[1,0],[1.5,-1],[-1,-2],[1,-2],[0,-2],[-1,0],[-.5,-1],[-1.5,-1],[.5,1],[.5,-1]].map(([l,d])=>[l*Te,d*Te*.866]),Nt=[[0,6,"logs"],[0,1,"sheep"],[0,10,"rocks"],[0,7,"trex"],[1,9,"octopus"],[1,2,"bridge"],[2,4,"boulder"],[4,5,"ufo"],[10,5,"meteor"],[7,3,"snowball"],[3,5,"drift"],[6,8,"gumball"],[8,3,"canes"],[10,2,"jam"]],Qe=[["Windmill","Roundhouse"],["Lighthouse","Treasure ship"],["Red rocks","Oasis"],["Ice castle","Snowy mountain"],["Night circus","Balloon"],["Rocket","Space dome"],["Lost temple","Monkey trees"],["Volcano","Dino nest"],["Giant cupcake","Candy castle"],["Coral garden","Sunken ship"],["Big wheel","Tall towers"]],se=[1,4,6,9,13,15,18,23,26,27,32],ce=["Pig","Seal","Camel","Penguin","Owl","Alien","Monkey","Baby dino","Unicorn","Octopus","Puppy"],L=Math.PI*2,E=8,K=l=>{let d=(l*7919+13)%2147483647;for(let f=0;f<5;f++)d=d*16807%2147483647;return()=>(d=d*16807%2147483647)/2147483647},wt=(l,d)=>[l+17*Math.sin(d/110+1.1)+7*Math.sin(l/75+d/140+.4),d+16*Math.sin(l/115+2.3)+7*Math.cos(d/80-l/150)];function vt(){let l=97,d=()=>(l=l*16807%2147483647)/2147483647,f=[],A=[],b=(j,N,Y,D)=>(f.push({id:f.length,x:j,z:N,land:Y,kind:D,legs:[]}),f[f.length-1]),U=(j,N)=>(j.legs.push({dx:Math.cos(N),dz:Math.sin(N),edge:-1}),j.legs.length-1),Z=(j,N,Y,D,W,G={})=>{let dt=j.legs[N],At=Y.legs[D],mt=j.r??E,It=Y.r??E,Yt=[j.x+dt.dx*mt,j.z+dt.dz*mt],Lt=[Y.x+At.dx*It,Y.z+At.dz*It],ye=!W.length&&Math.hypot(Yt[0]-Lt[0],Yt[1]-Lt[1])<11,xe=ye?[Yt,[(Yt[0]+Lt[0])/2,(Yt[1]+Lt[1])/2],Lt]:[Yt,[j.x+dt.dx*(mt+3.5),j.z+dt.dz*(mt+3.5)],...W,[Y.x+At.dx*(It+3.5),Y.z+At.dz*(It+3.5)],Lt],me={id:A.length,a:j.id,la:N,b:Y.id,lb:D,pts:xe,kind:"plain",...G};return dt.edge=At.edge=me.id,A.push(me),me},k=ee.map(()=>[]);Nt.forEach(([j,N],Y)=>{let D=Math.atan2(ee[N][1]-ee[j][1],ee[N][0]-ee[j][0]);k[j].push({t:D,link:Y,end:0}),k[N].push({t:D+Math.PI,link:Y,end:1})});let $=Nt.map(()=>[]);ee.forEach(([j,N],Y)=>{let D=K(Y+3),W=k[Y].map(mt=>({...mt,t:(mt.t%L+L)%L,k:"exit"}));for(let mt of["place0","place1","dead"]){W.sort((Lt,ye)=>Lt.t-ye.t);let It=-1,Yt=0;W.forEach((Lt,ye)=>{let xe=W[(ye+1)%W.length],me=((xe.t-Lt.t)%L+L)%L||L;me>It+.01&&(It=me,Yt=Lt.t+me/2)}),W.push({t:(Yt%L+L)%L,k:mt})}W.sort((mt,It)=>mt.t-It.t);let G=W.map(mt=>{d();let It=34.5+D()*6,Yt=b(j+Math.cos(mt.t)*It,N+Math.sin(mt.t)*It,Y,"junction");return Yt.t=mt.t,Yt.rr=It,U(Yt,mt.t),Yt}),dt=G.length,At=dt>=5?(Y*2+1)%dt:-1;G.forEach((mt,It)=>{if(It===At)return;let Yt=G[(It+1)%dt],Lt=((Yt.t-mt.t)%L+L)%L,ye=U(mt,mt.t+Math.PI/2),xe=U(Yt,Yt.t-Math.PI/2),me=[],Ie=Lt>1?Math.round(Lt/.5):1;for(let He=1;He<Ie;He++){let ti=He/Ie,bi=mt.t+Lt*ti,Wn=mt.rr+(Yt.rr-mt.rr)*ti+(Lt>1.2?Math.sin(ti*Math.PI)*-5:0);me.push([j+Math.cos(bi)*Wn,N+Math.sin(bi)*Wn])}Z(mt,ye,Yt,xe,me,{land:Y,kind:"ring"})}),W.forEach((mt,It)=>{let Yt=G[It],Lt=Math.cos(mt.t),ye=Math.sin(mt.t),xe=-ye,me=Lt;if(mt.k==="exit"){$[mt.link][mt.end]=Yt;return}if(mt.k==="dead"){let Wn=(d()<.5?-1:1)*8,Bi=(Cu,Iu)=>[j+Lt*Cu+xe*Iu,N+ye*Cu+me*Iu],Ru=Bi(87,Wn),Ic=b(Ru[0],Ru[1],Y,"dead");Ic.r=0,Ic.legs.push({dx:-Lt,dz:-ye,edge:-1}),Z(Yt,0,Ic,0,[Bi(57,Wn*.35),Bi(66,Wn*.96),Bi(71,Wn),Bi(77,Wn)],{land:Y,kind:"dead"});return}let Ie=Math.max(Yt.rr+28,62+D()*9),He=b(j+Lt*Ie,N+ye*Ie,Y,"loop");He.place=Y*2+(mt.k==="place1"?1:0),U(He,mt.t+Math.PI),U(He,mt.t+.95),U(He,mt.t-.95),Z(Yt,0,He,0,[],{land:Y,kind:"spoke",place:He.place}),He.cx=j+Lt*(Ie+18),He.cz=N+ye*(Ie+18);let ti=12.5,bi=[];for(let Wn=-.68;Wn<=.681;Wn+=.17){let Bi=mt.t+Wn*Math.PI*-1;bi.push([He.cx+Math.cos(Bi)*ti,He.cz+Math.sin(Bi)*ti])}Z(He,1,He,2,[...bi].sort((Wn,Bi)=>0),{land:Y,kind:"loop",place:He.place})})}),Nt.forEach(([j,N,Y],D)=>{let W=$[D][0],G=$[D][1],dt=G.x-W.x,At=G.z-W.z,mt=Math.hypot(dt,At),It=-At/mt,Yt=dt/mt,Lt=(D%2?1:-1)*(12+d()*6),ye=(xe,me)=>[W.x+dt*xe+It*me,W.z+At*xe+Yt*me];Z(W,0,G,0,[ye(.24,Lt),ye(.4,Lt*.45),ye(.6,-Lt*.45),ye(.76,-Lt)],{kind:"link",link:D,hazard:Y})});let et=(j,N,Y)=>{let[W,G]=wt(j.x-N*.5,j.z-Y*.5),[dt,At]=wt(j.x+N*.5,j.z+Y*.5),mt=Math.hypot(dt-W,At-G);return[(dt-W)/mt,(At-G)/mt]},Mt=f.map(j=>{let[N,Y]=wt(j.x,j.z),D=j.legs[0],[W,G]=et(j,D.dx,D.dz),dt=Math.atan2(G,W)-Math.atan2(D.dz,D.dx),At=Math.cos(dt),mt=Math.sin(dt),It=j.kind==="loop"||j.kind==="dead";return{x:N,z:Y,rot:(Lt,ye)=>[N+(Lt-j.x)*At-(ye-j.z)*mt,Y+(Lt-j.x)*mt+(ye-j.z)*At],legs:j.legs.map(Lt=>It?[Lt.dx*At-Lt.dz*mt,Lt.dx*mt+Lt.dz*At]:et(j,Lt.dx,Lt.dz))}});for(let j of A){let N=j.pts.map(([G,dt])=>j.kind==="loop"?Mt[j.a].rot(G,dt):wt(G,dt)),Y=(G,dt,At)=>{let mt=Mt[G],It=mt.legs[dt];return[mt.x+It[0]*At,mt.z+It[1]*At]},D=f[j.a].r??E,W=f[j.b].r??E;if(j.kind==="spoke"){let G=Y(j.a,j.la,D),dt=Y(j.b,j.lb,W);N.splice(0,N.length,G,[(G[0]+dt[0])/2,(G[1]+dt[1])/2],dt)}else j.kind!=="loop"&&(N[0]=Y(j.a,j.la,D),N[N.length-1]=Y(j.b,j.lb,W),N.length>3?(N[1]=Y(j.a,j.la,D+3.5),N[N.length-2]=Y(j.b,j.lb,W+3.5)):N.length===3&&(N[1]=[(N[0][0]+N[2][0])/2,(N[0][1]+N[2][1])/2]));if(j.kind==="ring"){let G=Y(j.a,j.la,D),dt=Y(j.b,j.lb,W),At=Mt[j.a].legs[j.la],mt=Mt[j.b].legs[j.lb],It=Math.hypot(G[0]-dt[0],G[1]-dt[1])*.38,Yt=[G,[G[0]+At[0]*It,G[1]+At[1]*It],[dt[0]+mt[0]*It,dt[1]+mt[1]*It],dt],Lt=Math.max(3,Math.round(It/2));N.length=0;for(let ye=0;ye<=Lt;ye++){let xe=ye/Lt,me=1-xe;N.push([0,1].map(Ie=>me*me*me*Yt[0][Ie]+3*me*me*xe*Yt[1][Ie]+3*me*xe*xe*Yt[2][Ie]+xe*xe*xe*Yt[3][Ie]))}}j.pts=N}return f.forEach((j,N)=>{j.cx!==void 0&&([j.cx,j.cz]=Mt[N].rot(j.cx,j.cz)),j.x=Mt[N].x,j.z=Mt[N].z,j.legs.forEach((Y,D)=>[Y.dx,Y.dz]=Mt[N].legs[D])}),ee.forEach(j=>{[j[0],j[1]]=wt(j[0],j[1])}),f.forEach(j=>{j.kind==="junction"&&j.legs.length===2&&(j.kind="through")}),{N:f,E:A}}let Bt=vt(),yt=180,ht=ee.map(([l,d],f)=>{let A=K(f+41),b=[[1,10],[2,9],[3,7],[4,5],[5,4],[7,3],[9,2.4]].map(([$,et])=>[$,et*(.6+A()*.8),A()*L]),U=[[13,1.3],[19,1],[29,.7]].map(([$,et])=>[$,et,A()*L]),Z=[],k=($,et,Mt)=>Z.push([$-l,et-d,Mt]);for(let $ of Bt.E){let et=$.kind==="link";if(!(!et&&$.land!==f||et&&!Nt[$.link].includes(f)))for(let Mt=1;Mt<$.pts.length;Mt++){let[j,N]=$.pts[Mt-1],[Y,D]=$.pts[Mt];for(let W=0;W<1;W+=.1){let G=j+(Y-j)*W,dt=N+(D-N)*W;(!et||Math.hypot(G-l,dt-d)<61)&&k(G,dt,et?10:9.5)}}}for(let $ of Bt.N)$.land===f&&($.kind==="loop"&&k($.cx,$.cz,22),$.kind==="dead"&&k($.x+$.legs[0].dx*6.5,$.z+$.legs[0].dz*6.5,14));return[...Array(yt)].map(($,et)=>{let Mt=et/yt*L,j=Math.cos(Mt),N=Math.sin(Mt),Y=Math.max(50,b.reduce((W,[G,dt,At])=>W+dt*Math.sin(G*Mt+At),60)),D=0;for(let[W,G,dt]of Z){let At=W*j+G*N,mt=Math.abs(-W*N+G*j);At>0&&mt<dt&&(D=Math.max(D,At+Math.sqrt(dt*dt-mt*mt)))}return Y=Math.log(Math.exp(Y/5)+Math.exp(D/5))*5,Y+U.reduce((W,[G,dt,At])=>W+dt*(1+Math.sin(G*Mt+At)),0)})});{let l=[1,3,4,3,1];ht.forEach((d,f)=>{ht[f]=d.map((A,b)=>l.reduce((U,Z,k)=>U+Z*d[(b+k-2+yt)%yt],0)/12)})}let ft=(l,d,f)=>{let A=(Math.atan2(f-ee[l][1],d-ee[l][0])/L+1)%1*yt,b=A|0,U=A-b,Z=ht[l];return Z[b%yt]*(1-U)+Z[(b+1)%yt]*U},Dt=(l,d,f)=>ft(l,d,f)-Math.hypot(d-ee[l][0],f-ee[l][1]),O=(l,d,f=0)=>{let A=-1,b=1e9;ee.forEach((U,Z)=>{let k=Math.hypot(U[0]-l,U[1]-d);k<b&&(b=k,A=Z)});for(let U of[A,...ee.keys()])if(Math.hypot(ee[U][0]-l,ee[U][1]-d)<130&&Dt(U,l,d)>-f)return U;return-1};function pt(l,d){let f=l.legs[d],A=-f.dx,b=-f.dz;return l.legs.map((U,Z)=>({leg:Z,a:Math.atan2(A*U.dz-b*U.dx,A*U.dx+b*U.dz)})).filter(U=>U.leg!==d).sort((U,Z)=>U.a-Z.a).map(({leg:U,a:Z})=>({leg:U,a:Z}))}let lt=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],Wt=[0,4,1,2,1,3,0,2,4,2],{engineK:Ft,tenderK:Gt}=(()=>{let l="#25445c",d="#bfe9f7",f="#1a1210",A="#fff3d6",b=(W,G,dt,At,mt,It,Yt,Lt,ye=0,xe=0,me=0)=>c(M(W,G,dt,At),mt,It,Yt,Lt,ye,xe,me),U=W=>[-1,1].flatMap(G=>W(G)),Z=(W,G,dt=.3,At=.14)=>[...U(mt=>[c(T(At*1.75,14),"#ffffff",mt*dt,W,G-.06),c(T(At,10),f,mt*dt,W-.01,G+.12)]),c(new Jn(.27,.05,8,16,Math.PI),f,0,W-.42,G+.05,0,0,Math.PI)],k=(W,G,dt=.62)=>U(At=>[c(w(.12,.12,.12,14),"#fff6c9",At*dt,W,G,_)]),$=(W="#23262b",G=4.4)=>b(1.75,.42,G,.14,W,0,.75,0),et=(W,G,dt,At,mt,It,Yt=d,Lt=1.9)=>[...Array(W)].map((ye,xe)=>b(Lt,dt,It,.07,Yt,0,G,At+xe*mt)),Mt=(W,G,dt,At,mt,It,Yt,Lt=24,ye=0)=>c(w(W,G,dt,Lt),At,mt,It,Yt,0,ye),j=(W,G,dt,At,mt,It,Yt,Lt=28)=>{let ye=c(new hs(1,Lt,18),At);return ye.scale(W,G,dt),ye.translate(mt,It,Yt),ye.computeVertexNormals(),ye},N=(W,G,dt=1.7,At=6)=>[...Array(At)].map((mt,It)=>b(dt/At*.98,.34,.12,.02,It%2?"#23262b":"#ffd23f",(It-(At-1)/2)*dt/At,W,G));function Y(W,G){if(!W)return Ht(G);let dt=G===xt[5],At=dt?"#d3203a":"#fff7e6",mt=G===xt[6]?"#d3203a":"#23262b",It;return W===1?It=[$(mt),c(w(.8,.8,2.7,32),G,0,1.68,.55,_),c(w(.84,.84,.45,32),"#23262b",0,1.68,1.85,_),c(w(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,_),b(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),b(1.84,.7,.8,.08,d,0,2.2,-1.35),b(2.25,.2,2,.09,G,0,2.95,-1.35),b(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),Mt(.24,.24,.55,"#23262b",0,2.6,1.5),Mt(.62,.22,.62,"#23262b",0,3.15,1.5),Mt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Lt=>c(w(.83,.83,.12,32),"#e2b548",0,1.68,Lt,_)),c(T(.34,16),"#e2b548",0,2.5,.6),Mt(.05,.05,.4,"#e2b548",0,2.6,-.2),c(T(.2,12),"#ffd23f",0,2.55,-.2),b(.5,.5,.42,.06,G,0,2.35,2.02),c(w(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,_),...[-3,-2,-1,0,1,2,3].map(Lt=>b(.13,1.05,.13,.03,G,Lt*.25,.52,2.42-Math.abs(Lt)*.07,.62,0,Lt*-.05)),b(1.75,.16,.2,.04,G,0,.95,2.2),...Z(1.86,2.08,.24,.12),Ut(-2.35)]:W===2?It=[$(mt),b(1.52,1.2,1,.22,G,0,1.5,1.72),b(1.86,2.05,1.15,.16,G,0,1.95,.75),b(1.9,.62,.62,.06,l,0,2.42,.75),b(1.45,.62,.1,.05,l,0,2.42,1.32),b(1.95,.2,1.35,.08,mt,0,3.02,.75),b(1.5,1.72,2.35,.14,G,0,1.78,-1.02),b(1.54,.26,2.3,.05,At,0,1.42,-1.02),b(1.56,.26,.9,.05,At,0,1.42,1.72),b(1.9,.26,1.17,.05,At,0,1.42,.75),...[-.5,-1.05,-1.6].map(Lt=>b(1.56,.5,.36,.04,"#3a3f46",0,2.1,Lt)),b(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),Mt(.16,.16,.3,"#23262b",0,2.85,-.4),...U(Lt=>[b(.07,.07,4.3,.02,"#e6ebef",Lt*.88,1.42,-.05),...[-1.9,-.9,1.4].map(ye=>b(.06,.62,.06,.02,"#e6ebef",Lt*.88,1.12,ye))]),...N(.72,2.24),c(w(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,_),...Z(1.72,2.2,.3,.12),...U(Lt=>c(w(.07,.13,.4,10),"#e2b548",Lt*.3,3.2,1.05,_)),Ut(-2.35)]:W===3?It=[$(mt),b(1.86,1.95,3.3,.42,G,0,1.85,-.5),j(.93,.98,1.35,G,0,1.84,1),j(.8,.6,.95,G,0,1.35,1.5),b(1.89,.2,3.2,.05,At,0,1.32,-.5),b(1.89,.1,3.2,.03,At,0,1.6,-.5),b(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),...et(4,2.24,.52,-1.85,.72,.46),b(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Lt=>Mt(.18,.18,.24,"#23262b",0,3,Lt)),c(w(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,_),...Z(1.6,2.36,.32,.13),Ut(-2.35)]:W===4?It=[$("#5b6068",3.9),b(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),j(.93,.98,2.35,"#f7f9fb",0,1.72,.12),j(.945,.3,2.36,G,0,1.3,.12),b(1.9,.3,2.45,.1,G,0,1.3,-.95),j(.62,.46,1.05,l,0,2.2,.72),...et(4,2.1,.34,-1.95,.52,.34,l),b(1.1,.1,2.2,.05,G,0,2.72,-.95),...U(Lt=>j(.16,.1,.3,"#fff6c9",Lt*.5,1.55,1.98,14)),...Z(1.5,2.32,.26,.11),Ut(-2.35)]:W===5?It=[$(mt),b(1.86,1.75,4.1,.2,G,0,1.82,0),b(1.7,.75,4.3,.22,G,0,1.4,0),b(1.89,.22,4.12,.05,At,0,1.5,0),b(1.5,.6,.12,.06,l,0,2.3,2.05,-.08),b(1.9,.46,.5,.06,l,0,2.32,1.5),...[-1.5,-.75,0].map(Lt=>b(1.9,.42,.5,.05,"#3a3f46",0,2.28,Lt)),b(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...U(Lt=>[Mt(.13,.13,.3,"#a5623c",Lt*.45,2.95,-.9),b(.08,1.15,.08,.02,"#3a3f46",Lt*.42,3.2,-.55,.75),b(.08,1.15,.08,.02,"#3a3f46",Lt*.42,3.9,-.55,-.75)]),b(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...k(1.32,2.18,.6),...Z(1.78,2.12,.32,.13),Ut(-2.35)]:W===6?It=[$(mt,4),b(1.86,1,4.1,.3,G,0,1.35,0),b(1.89,.14,4,.04,"#e2b548",0,1.82,0),b(1.76,1.05,3.9,.22,A,0,2.3,0),...et(5,2.34,.66,-1.5,.75,.54,d,1.82),b(1.3,.68,.12,.06,d,0,2.36,1.95),b(1.98,.2,4.25,.09,G,0,2.94,0),b(1.2,.26,2.6,.1,A,0,3.12,0),b(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),c(T(.14,10),"#e2b548",0,4.42,-1.85),c(w(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,_),b(1.1,.28,.14,.04,f,0,3.12,1.35),...Z(1.58,2.08,.32,.13),Ut(-2.35)]:W===7?It=[$("#3a3f46"),b(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),b(1.9,.3,4.22,.04,G,0,1.42,0),...[.95,1.12,2.72].map(Lt=>b(1.89,.05,4.2,.02,"#98a2ab",0,Lt,0)),...et(3,2.22,.62,-1.5,1.05,.62,l),...[-.98,.07].map(Lt=>b(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Lt)),b(1.72,.85,.12,.08,l,0,2.3,2.08),b(.95,.26,.1,.04,f,0,2.78,2.1),c(w(.14,.14,.12,18),G,-.28,2.78,2.13,_),b(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),b(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...k(1.1,2.14,.62),...Z(1.62,2.12,.32,.13),Ut(-2.35)]:W===8?It=[$(mt,4.2),b(1.42,1.15,2.3,.2,G,0,1.52,.85),b(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),b(1.86,2.3,1.45,.15,G,0,2.05,-1.2),b(1.9,.72,.85,.07,d,0,2.6,-1.2),b(1.4,.6,.1,.05,d,0,2.62,-.46),b(2.1,.22,1.75,.1,mt,0,3.26,-1.2),c(w(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),Mt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Lt=>b(1.45,.5,.24,.03,"#3a3f46",0,1.6,Lt)),...N(.74,2.16),...Z(1.56,2.02,.26,.12),Ut(-2.3)]:It=[$(mt),b(1.8,1.75,2.4,.15,G,0,1.8,-1),b(1.86,2,1.2,.16,G,0,1.95,.65),b(1.9,.62,.7,.06,d,0,2.42,.65),b(1.45,.62,.1,.05,d,0,2.42,1.24),b(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),b(1.84,.24,2.4,.05,At,0,1.45,-1),...[-.5,-1.1,-1.7].map(Lt=>b(1.84,.5,.34,.04,"#3a3f46",0,2.1,Lt)),b(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),Mt(.16,.16,.3,"#23262b",0,2.9,-.5),c(w(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),c(w(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),c(w(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),c(w(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...U(Lt=>[c(T(.3,10),"#ffffff",Lt*1.15,.42,1.9),c(T(.22,10),"#eef6fb",Lt*1.3,.62,1.5)]),...Z(1.9,1.56,.34,.14),Ut(-2.35)],_t(It,2.25)}function D(W,G){let dt=G===xt[5]?"#d3203a":"#fff7e6",At=(Yt=2.5)=>b(1.7,.36,Yt,.12,"#23262b",0,.75,0),mt=[Ut(-1.4)],It;if(W===1)It=[...ae(G,2.6),...[-.45,0,.45].flatMap(Yt=>[c(w(.22,.22,2.1,14),"#a5673f",Yt,1.5,0,_),c(w(.17,.17,2.14,14),"#ecc899",Yt,1.5,0,_)]),...[-.22,.22].map(Yt=>c(w(.22,.22,2.1,14),"#8d5a34",Yt,1.86,0,_))];else if(W===2||W===9)It=[At(),c(w(.78,.78,2.3,30),W===9?"#f7f9fb":"#d7dde2",0,1.7,0,_),...[-.75,.75].map(Yt=>c(w(.81,.81,.16,30),G,0,1.7,Yt,_)),Mt(.26,.26,.26,"#5b6068",0,2.5,0),...mt];else if(W===3)It=[At(),b(1.84,1.85,2.5,.3,G,0,1.8,0),b(1.88,.2,2.4,.05,dt,0,1.32,0),...et(3,2.15,.54,-.72,.72,.48),b(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...mt];else if(W===4)It=[At(2.3),b(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),b(1.9,.3,2.5,.08,G,0,1.3,0),...et(4,2.1,.34,-.8,.53,.34,l),b(1.1,.1,2.1,.05,G,0,2.72,0),...mt];else if(W===5)It=[At(),b(1.84,1.7,2.5,.14,G,0,1.8,0),b(1.88,.2,2.48,.04,dt,0,1.5,0),...[-.7,0,.7].map(Yt=>b(1.88,.7,.4,.04,"#e9edf0",0,2,Yt)),b(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...mt];else if(W===6)It=[At(),b(1.84,.8,2.5,.2,G,0,1.25,0),b(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...U(Yt=>[-1.05,-.35,.35,1.05].map(Lt=>b(.12,1.2,.12,.03,A,Yt*.8,2.2,Lt))),b(1.98,.2,2.65,.09,G,0,2.86,0),...U(Yt=>[c(T(.4,14),Yt>0?"#ffb3c1":"#ffe06b",0,1.95,Yt*.62),c(T(.07,8),f,.14,2.02,Yt*.62+.36),c(T(.07,8),f,-.14,2.02,Yt*.62+.36)]),...mt];else if(W===7)It=[At(),b(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),b(1.9,.3,2.52,.04,G,0,1.42,0),...et(2,2.2,.6,-.72,1.44,.6,l),b(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),b(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...mt];else if(W===8)It=[At(),b(1.75,.24,2.5,.06,"#c98d5c",0,1,0),b(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),b(.8,.75,.8,.06,G,.35,1.5,-.6),b(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...mt];else return _t([...ae(G,2.6),...le("#22252b",7,.4).map(Yt=>Yt.scale(1,1,.75))],1.3);return _t(It,1.3)}return{engineK:Y,tenderK:D}})(),{N:qt,E:ne}=Bt,Tt=(l,d,f)=>Math.max(d,Math.min(f,l)),te=(l,d,f)=>l+(d-l)*f,Me=new URLSearchParams(t.test||""),Vt=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,Fe=!1,ue=(l,...d)=>{try{return t[l]?.(...d)}catch(f){console.warn("explorer",l,f)}},Kn=l=>ue("talk",l),Rr=0,Us=0,Cr=0,Je;try{Je=new ac({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}let gs=Math.min(devicePixelRatio||1,1.5);Je.setPixelRatio(gs),Je.shadowMap.enabled=!0,Je.shadowMap.type=As,Je.toneMapping=Da,Je.toneMappingExposure=.84;let on=new wn(58,1,.3,420);{let l=new wr(Je);h.environment=l.fromScene(new hc,.04).texture,h.environmentIntensity=.45,l.dispose()}let Ni=["#bfe6fb","#c6eefb","#ffe0ae","#e6f0f8","#232c5e","#12142c","#bfe6c0","#ffd9a8","#ffd8ea","#2f8fb8","#d3dee8"].map(l=>new de(l)),xs=["#6fb04a","#ecd08c","#e3b062","#f4f8fc","#33456e","#a3a6b0","#3f8a3f","#8fae52","#f7b4cf","#e6cf94","#93a09a"],Za=[1,1,1,1,.42,.6,.9,1,1,.8,1];h.background=Ni[0].clone(),h.fog=new ca(Ni[0].clone(),80,250);let pn=new xr("#fff0d4",3);pn.castShadow=!0,pn.shadow.mapSize.set(1024,1024),pn.shadow.bias=-6e-4,pn.shadow.normalBias=.08,Object.assign(pn.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:150});let Fs=new Ca("#fff6e6","#7a6a50",.55);h.add(pn,pn.target,Fs);let uc=(l,d={})=>new dn({color:l,roughness:.95,...d}),Qi=.5,fc=l=>{let d=new dr(l.map(b=>a(b[0],b[2]||0,b[1])),!1,"centripetal");d.arcLengthDivisions=l.length*24;let f=d.getLength(),A=Math.max(2,Math.round(f/Qi));return{len:f,n:A,p:d.getSpacedPoints(A)}},Ja=(l,d)=>O(l,d,-3)<0;for(let l of ne)if(l.t=fc(l.pts),l.len=l.t.len,l.kind==="link"){let d=l.t.p.map(Z=>Ja(Z.x,Z.z)),f=d.indexOf(!0),A=d.lastIndexOf(!0);l.wet=[f,A];let b=(f+A)/2,U=(A-f)/2+34;l.t.p.forEach((Z,k)=>{let $=(k-b)/U;Math.abs($)<1&&(Z.y=6*Math.cos($*Math.PI/2)**2)})}let Ir={},Pr=(l,d,f)=>Ir[l.id+":"+d+":"+f]||(Ir[l.id+":"+d+":"+f]=(()=>{let A=l.legs[d],b=l.legs[f],U=E,Z=U*.42,k=new pr(a(l.x+A.dx*U,0,l.z+A.dz*U),a(l.x+A.dx*Z,0,l.z+A.dz*Z),a(l.x+b.dx*Z,0,l.z+b.dz*Z),a(l.x+b.dx*U,0,l.z+b.dz*U)),$=k.getLength(),et=Math.max(4,Math.round($/Qi));return{len:$,n:et,p:k.getSpacedPoints(et)}})()),dc=(l,d=1)=>{let f=[];for(let A=0;A<l.length;A+=d){let b=l[Math.max(0,A-1)],U=l[Math.min(l.length-1,A+1)],Z=a(U.x-b.x,0,U.z-b.z).normalize();f.push({p:l[A],t:Z,s:a(Z.z,0,-Z.x)}),A+d>=l.length&&A<l.length-1&&(A=l.length-1-d)}return f},Lr=(l,d,f=2,A=0)=>{let b=new Xe(at(dc(l,f),z),ot);return b.receiveShadow=!0,b.castShadow=A>0,b.position.y=A,d.add(b),b},Os=ee.map(()=>{let l=new Yn;return h.add(l),l}),R=ne.map(()=>null),V=new Xe(new Ts(3e3,3e3),new dn({color:"#3b9fd6",roughness:.35}));V.rotation.x=-_,V.position.y=-2.2,h.add(V);let st=(l,d,f)=>{let A=1e9;for(let b of ne)if(b.land===f||b.kind==="link"&&Nt[b.link].includes(f))for(let U=0;U<b.t.p.length;U+=5){let Z=b.t.p[U],k=(Z.x-l)**2+(Z.z-d)**2;k<A&&(A=k)}for(let b of qt)if(b.land===f){let U=(b.x-l)**2+(b.z-d)**2;U<A&&(A=U)}return Math.sqrt(A)},Q=l=>l.concat(c(M(.74,.74,.24,.04),"#ffe27a",-1.1,1.6,1.5),c(M(.74,.74,.24,.04),"#ffe27a",1.1,1.6,1.5)),tt=()=>bt.pine().concat([[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].map(([l,d,f])=>c(Ot(.75*f,1*f,10),"#ffffff",l,3.35*f,d))),Pt=l=>()=>H(l),$t=[[bt.tree,bt.tree,bt.tree,bt.flower,bt.flower,bt.house,bt.barn,Pt(0),Pt(2)],[bt.palm,bt.palm,bt.palm,bt.parasol,bt.boat,Pt(3),()=>ct.rock("#b9b2a4")],[()=>ct.cactus(4),()=>ct.cactus(3),()=>ct.rock(),()=>ct.mesa(),bt.palm,Pt(8)],[tt,tt,tt,()=>ct.snowman(),()=>ct.rock("#c3ccd6"),Pt(11)],[()=>ct.lamp(),()=>ct.lamp(),()=>Q(bt.house()),()=>Q(Xt("#8fa3d8","#4a3b86")),bt.tree,Pt(12)],[()=>ct.crater(1.6),()=>ct.crater(2.4),()=>ct.rock("#8f929c"),()=>ct.rock("#8f929c"),Pt(16)],[bt.jungle,bt.jungle,bt.jungle,bt.palm,bt.mushroom,bt.bloom,Pt(19)],[bt.jungle,bt.palm,()=>ct.rock("#9a8a72"),bt.egg||(()=>ct.egg()),()=>ct.dino("#6f8fd0"),Pt(22)],[()=>ct.lolly(),()=>ct.lolly("#5cb8ff","#ffffff",4.6),()=>ct.cane(),()=>ct.cupcake(),bt.lolly||(()=>ct.lolly()),Pt(24)],[()=>ct.coral(),()=>ct.coral("#ff9b4a"),()=>ct.coral("#b06fd0"),()=>ct.weed(),()=>ct.weed(),Pt(28),Pt(29)],[()=>ct.tower(10,"#4d7fc0"),()=>ct.tower(7.6,"#e0705a"),()=>ct.tower(5.4,"#f0c04a",2.4),()=>ct.lamp(),()=>ct.car(),bt.tree]],Ct=l=>bt[l]?bt[l]():ct[l](),gt=(l,d,f=0,A=0,b=0)=>l.map(U=>U.clone().scale(d,d,d).translate(f,A,b)),ie=[()=>gt([...bt.windmill(),...kt().map(l=>l.clone().translate(0,5.7,2.05))],1.5),()=>gt(Ct("roundhouse"),1),()=>gt(ct.lighthouse(),1.35),()=>[...gt(bt.boat(),2.6),...gt(Ct("chest"),.8,4.6,0,2)],()=>[...gt(ct.mesa(),1.6,-1.5,0,0),...gt(ct.mesa(),1,4,0,2)],()=>[...gt(bt.pond(),1.7),...gt(bt.palm(),1.3,-4.5,0,-3),...gt(bt.palm(),1.1,4.6,0,-3.4)],()=>gt(Ct("castle"),1.5),()=>gt(Ct("peak"),1.1),()=>gt(Ct("circus"),1.7),()=>gt(Ct("balloon"),1.5),()=>gt(ct.rocket(),1.5),()=>[...gt(Ct("dome"),1.7),...gt(ct.crater(1.2),1,6,0,3)],()=>[...[0,1,2,3].map(l=>c(M(9-l*2.1,1.8,9-l*2.1,.12),l%2?"#c3b68e":"#a99c74",0,.9+l*1.8,0)),c(M(1.9,2.6,1.9,.1),"#7a6f50",0,8.4,0),c(M(2,7,1,.05),"#d8cca2",0,3,3.6,-.55),...gt(bt.jungle(),.9,6,0,-4)],()=>[...gt(bt.jungle(),1.9),...gt(H(18),1,3.4,0,3.6),...gt(H(18),.8,-3.6,0,3.4),...gt(H(20),.8,0,7.6,1)],()=>gt(ct.volcano(),1.5),()=>[...gt(Ct("egg"),1.5,-2,0,0),...gt(Ct("egg"),1.1,2.6,0,1.6),...gt(ct.dino(),.95,1.6,0,-4)],()=>gt(ct.cupcake(),2.4),()=>[...gt(Ct("castle").map(l=>{let d=l.attributes.color,f=d.array;for(let A=0;A<f.length;A+=3)f[A]=Math.min(1,f[A]*1.5+.25),f[A+1]*=.75,f[A+2]=Math.min(1,f[A+2]*1.05+.1);return l}),1.4),...gt(ct.lolly(),1,-6,0,3),...gt(ct.lolly("#5cb8ff"),1,6,0,3)],()=>[...gt(ct.coral(),1.8,-2),...gt(ct.coral("#ff9b4a"),1.5,3,0,-1.5),...gt(ct.coral("#b06fd0"),1.2,1.5,0,3.8),...gt(ct.fish(),1.2,0,7.5,1)],()=>[...gt(bt.boat(),2.7).map(l=>l.rotateZ(.35).translate(0,.4,0)),...gt(Ct("chest"),1,5,0,2.5),...gt(ct.weed(),1.3,-5,0,1)],()=>gt(Ct("ferris"),1.5),()=>[...gt(ct.tower(13,"#6f8fd0",3.4),1,-3),...gt(ct.tower(9.6,"#e8a23c",3),1,2.6,0,-1),...gt(ct.tower(6.6,"#5fb08a",2.6),1,1.4,0,3.4)]],_e=[],we=[],Kt=new Set,Re=["#efdca2","#f6e3ab","#e6c183","#e9f0f5","#59648f","#8d91a1","#e3cf94","#d2b87f","#fff1f6","#f2e4b8","#cfc7b3"],ln=["#8cc25c","#f0dba0","#c98d4c","#ffffff","#41567f","#b9bcc9","#57a24e","#a9b85e","#fbd0e1","#efd9a0","#a9b3a8"],Ve=[0,.13,.25,.36,.46,.56,.65,.73,.8,.86,.91,.95,.98,1,1.04,1.1],$e=(l,d,f)=>{let A=l*1.7;return Tt(.5+.34*Math.sin(d/13+A)*Math.cos(f/15-A)+.26*Math.sin((d+f)/9.5+A*2)+.14*Math.cos((d-f)/6.3+A),0,1)},nn=(l,d,f)=>{let A=Tt((l-d)/(f-d),0,1);return A*A*(3-2*A)},Qt=[5,4.2,6,7,4.5,4,6.5,6.5,6,4,2.4];function En(l){let[d,f]=ee[l],A=[],b=[],U=[],Z={mark(){for(let k of ne)if(k.land===l||k.kind==="link"&&Nt[k.link].includes(l))for(let $=0;$<k.t.p.length;$+=5){let et=k.t.p[$];Math.hypot(et.x-d,et.z-f)<135&&A.push([et.x,et.z,0])}for(let k of qt)k.land===l&&(A.push([k.x,k.z,0]),k.kind==="loop"&&A.push([k.cx,k.cz,9]),k.kind==="dead"&&A.push([k.x+k.legs[0].dx*6.5,k.z+k.legs[0].dz*6.5,9],[k.x-k.legs[0].dx*4,k.z-k.legs[0].dz*4,6]))},near(k,$){let et=1e9;for(let Mt of A){let j=Math.hypot(Mt[0]-k,Mt[1]-$)-Mt[2];j<et&&(et=j)}return et},at(k,$,et=Z.near(k,$)){let Mt=Dt(l,k,$);return .02+$e(l,k,$)*Qt[l]*nn(et,8.5,21)*nn(Mt,3,17)-(Mt<5?1.3*nn(5-Mt,0,5)+(Mt<0?-Mt*.32:0):0)},high(k){for(let $=k*Ve.length/2;$<(k+1)*Ve.length/2;$++)for(let et=0;et<yt;et++){let Mt=et/yt*L,j=ht[l][et],N=Ve[$],Y=N>1?j+(N-1)*70:j*N,D=d+Math.cos(Mt)*Y,W=f+Math.sin(Mt)*Y,G=Z.near(D,W);U.push(G),b.push([D,N>1?-1.3-(Y-j)*.33:Z.at(D,W,G),W])}},mesh(){let k=Ve.length,$=new Float32Array(b.flat()),et=new Float32Array($.length),Mt=[],j=new de(xs[l]),N=new de(ln[l]),Y=new de(Re[l]),D=Y.clone().multiplyScalar(.72),W=new de;b.forEach(([xe,me,Ie],He)=>{let ti=Dt(l,xe,Ie),bi=Math.sin(xe/7+Ie/11)*1.3+Math.sin(xe/3.1-Ie/4.3)*.7;W.copy(j).lerp(N,Tt(me/Qt[l]*.9+.28*Math.sin(xe/17)*Math.sin(Ie/14)+.12,0,1)),W.lerp(Y,nn(ti,9.5+bi,5+bi)===0?0:1-nn(ti,5+bi,9.5+bi)),me<-1&&W.lerp(D,nn(-me,1,2)),W.toArray(et,He*3)});for(let xe=0;xe<k-1;xe++)for(let me=0;me<yt;me++){let Ie=xe*yt+me,He=xe*yt+(me+1)%yt;xe&&Mt.push(Ie,He,Ie+yt),Mt.push(He,He+yt,Ie+yt)}let G=new fn;G.setAttribute("position",new Tn($,3)),G.setAttribute("color",new Tn(et,3)),G.setIndex(Mt),G.computeVertexNormals();let dt=new Xe(G,Ge);dt.receiveShadow=!0;let At=[],mt=[],It=[],Yt=new de([4,5].includes(l)?"#5f8fd0":"#7fd8dc"),Lt=new de("#3b9fd6");for(let[xe,me]of[[-1,0],[7,.35],[17,1]])for(let Ie=0;Ie<yt;Ie++){let He=Ie/yt*L,ti=ht[l][Ie]+xe;At.push(d+Math.cos(He)*ti,xe>16?-2.19:-2.12,f+Math.sin(He)*ti),W.copy(Yt).lerp(Lt,me).toArray(mt,mt.length)}for(let xe=0;xe<2;xe++)for(let me=0;me<yt;me++){let Ie=xe*yt+me,He=xe*yt+(me+1)%yt;It.push(Ie,He,Ie+yt,He,He+yt,Ie+yt)}let ye=new fn;return ye.setAttribute("position",new ze(At,3)),ye.setAttribute("color",new ze(mt,3)),ye.setIndex(It),ye.computeVertexNormals(),[dt,new Xe(ye,Di)]}};return Z}let Ge=new dn({vertexColors:!0,roughness:.95}),Di=new dn({vertexColors:!0,roughness:.35});function mn(l){let d=Os[l],[f,A]=ee[l];Kt.add(l),o=31+l*17;let b=[],U=En(l);b.push(()=>U.mark(),()=>U.high(0),()=>U.high(1),()=>{for(let N of U.mesh())d.add(N)}),b.push(()=>{for(let N of ne)N.land===l&&Lr(N.t.p,d)}),b.push(()=>{for(let N of qt)if(N.land===l){if(N.kind==="dead")continue;for(let Y=0;Y<N.legs.length;Y++)for(let D=Y+1;D<N.legs.length;D++)Lr(Pr(N,Y,D).p,d,1,.012*(Y+D))}});for(let N of qt)N.land===l&&N.kind==="loop"&&b.push(()=>{let Y=P(ie[N.place]());Y.position.set(N.cx,0,N.cz),Y.rotation.y=Math.atan2(N.x-N.cx,N.z-N.cz),d.add(Y),_e[N.place]=Y});for(let N of qt)N.land===l&&N.kind==="dead"&&b.push(()=>{let Y=N.legs[0],D=[c(w(8.2,8.4,.36,40),"#8a5a33",0,0,0),c(w(7.6,7.6,.4,40),"#d9b07a",0,.02,0)],W=P(D);W.position.set(N.x+Y.dx*6.5,-.02,N.z+Y.dz*6.5),d.add(W);let G=P([c(M(3.6,.5,.5,.1),"#d8342b",0,1.5,0),c(M(.4,1.6,.4,.05),"#f4f1ea",-1.2,.8,.1),c(M(.4,1.6,.4,.05),"#f4f1ea",1.2,.8,.1),c(T(.32),"#ffd23f",-1.7,2,0),c(T(.32),"#ffd23f",1.7,2,0)]);G.position.set(N.x-Y.dx*2.4,0,N.z-Y.dz*2.4),G.rotation.y=Math.atan2(Y.dx,Y.dz),d.add(G);let dt=P(gt(Ct("chest"),.9)),At=-Y.dz,mt=Y.dx;dt.position.set(N.x-Y.dx*4+At*6.5,0,N.z-Y.dz*4+mt*6.5),dt.rotation.y=Math.atan2(Y.dx,Y.dz)-.4,d.add(dt);let It=P(H(se[l]));It.scale.setScalar(1.5),It.position.set(N.x-Y.dx*7,0,N.z-Y.dz*7),It.rotation.y=Math.atan2(Y.dx,Y.dz),d.add(It),N.pal=It,It.visible=!jt.friends[l]});let Z=K(l+77),k=(N,Y,D=6.2)=>U.near(N,Y)>D&&!$.some(W=>Math.hypot(W.x-N,W.z-Y)<6.2),$=[],et=[],Mt=[];b.push(()=>{let N=0;for(;$.length<46&&N++<900;){let Y=Z()*L,D=Math.sqrt(Z())*112,W=f+Math.cos(Y)*D,G=A+Math.sin(Y)*D,dt=Z()*$t[l].length|0;Dt(l,W,G)<8||!k(W,G)||$.push({x:W,z:G,y:U.at(W,G)-.12,k:dt,r:Z()*L,s:.95+Z()*.7})}});let j={};for(let N=0;N<7;N++)b.push(()=>{let Y=[];$.forEach(D=>{if(((Math.atan2(D.z-A,D.x-f)/L+1)%1*7|0)!==N)return;let W=j[D.k]||(j[D.k]=Ns($t[l][D.k]()));Y.push(W.clone().applyMatrix4(C.compose(a(D.x,D.y,D.z),y.setFromEuler(v.set(0,D.r,0)),a(D.s,D.s,D.s))))}),Y.length&&d.add(P(Y))});b.push(()=>{let N=[],Y=[4,5].includes(l)?"#767c94":l===8?"#e9a6c4":l===2?"#b9743f":l===3?"#c3ccd6":"#a9a596";for(let D=0;D<12;D++){let W=Z()*L,G=ft(l,f+Math.cos(W),A+Math.sin(W))-1+Z()*6,dt=f+Math.cos(W)*G,At=A+Math.sin(W)*G;if(!(U.near(dt,At)<7)){Mt.push({x:dt,z:At,y:-2.4,s:.95});for(let mt=0;mt<2+Z()*2;mt++){let It=.7+Z()*1.5;N.push(c(fe(It,1),Y,dt+(Z()-.5)*4,-2.2+It*.25,At+(Z()-.5)*4,Z()*3,Z()*3,0,1,.8,1))}}}for(let D=0;D<40&&et.length<2;D++){let W=Z()*L,G=3.4+Z()*3.2,dt=ft(l,f+Math.cos(W),A+Math.sin(W))+G+7+Z()*9,At=f+Math.cos(W)*dt,mt=A+Math.sin(W)*dt;if(U.near(At,mt)<G+7||O(At,mt,G+5)>=0||et.some(xe=>Math.hypot(xe.x-At,xe.z-mt)<24))continue;et.push({x:At,z:mt,q:G});let It=9,Yt=new ri(G,G*1.35,1.7,It,1),Lt=new ri(G*1.3,G*1.8,1,It,1);for(let xe of[Yt,Lt]){let me=xe.attributes.position;for(let Ie=0;Ie<me.count;Ie++){let He=1+.17*Math.sin(Math.atan2(me.getZ(Ie),me.getX(Ie))*3+D);me.setX(Ie,me.getX(Ie)*He),me.setZ(Ie,me.getZ(Ie)*He)}xe.computeVertexNormals()}N.push(c(Yt,xs[l],At,-1.35,mt),c(Lt,Re[l],At,-2.05,mt));let ye=j.isle||(j.isle=Ns($t[l][0]()));N.push(ye.clone().applyMatrix4(C.compose(a(At-G*.3,-.55,mt),y.setFromEuler(v.set(0,Z()*L,0)),a(1,1,1))))}if(N.length){let D=P(N);D.castShadow=!1,d.add(D)}}),b.push(()=>Fd(l,U,[...$,...Mt],et)),we.push(...b)}function Bs(l){let d=new Yn;R[l.id]=d,h.add(d),Lr(l.t.p,d);let f=[];for(let b=l.wet[0]-6;b<=l.wet[1]+6;b+=7){let U=l.t.p[b],Z=l.t.p[b-1],k=l.t.p[b+1];if(!U)continue;let $=Math.atan2(k.x-Z.x,k.z-Z.z);if(f.push(c(M(3.6,.4,4.2,.05),"#c98a4e",U.x,U.y-.2,U.z,0,$)),(b-l.wet[0]+6)/7%3===0)for(let et of[-1.4,1.4])f.push(c(w(.28,.36,U.y+3,8),"#8a5a33",U.x+Math.cos($)*et,(U.y-3)/2,U.z-Math.sin($)*et));for(let et of[-1.75,1.75])f.push(c(M(.18,.9,.18,.02),"#d8342b",U.x+Math.cos($)*et,U.y+.4,U.z-Math.sin($)*et),c(M(.16,.16,3.9,.02),"#fff6e4",U.x+Math.cos($)*et,U.y+.85,U.z-Math.sin($)*et,0,$))}let A=[];l.t.p.forEach((b,U)=>{if(U%5||b.y<.25||U>l.wet[0]-3&&U<l.wet[1]+3)return;let Z=O(b.x,b.z,4);A.push(c(new ri(1.9,2.4+b.y*.8,b.y+.1,10),xs[Math.max(0,Z)],b.x,(b.y-.1)/2-.03,b.z))}),f.length&&d.add(P(f)),A.length&&d.add(P(A))}let yi=(()=>{let l=new ai;for(let f=0;f<10;f++){let A=f*Math.PI/5-_,b=f%2?.42:.95;l[f?"lineTo":"moveTo"](Math.cos(A)*b,Math.sin(A)*b)}l.closePath();let d=new Zi(l,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return d.rotateZ(Math.PI),d})(),Hn=[],Oe="111111051531111305305111111515311221150531222153052111115305111415153133331515211415153333330515222120505399999999999999";for(let l of ne){let d=+Oe[l.id];for(let f=0;f<d;f++){let A=l.t.p[Math.round((f+.6)/(d+.2)*l.t.n)];Hn.push({x:A.x,y:A.y+3.1,z:A.z,e:l.id,i:Hn.length})}}let cn=new ls(yi,new dn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.55,roughness:.35}),Hn.length);cn.frustumCulled=!1,h.add(cn);let Dn=new Path2D("M-12 -7H4A8 8 0 1 1 -3.500 1.500L-4 0H-12Q-13 0 -13 -1V-6Q-13 -7 -12 -7Z"),qe=new Set(ue("whistles")||[]),sn=[],ci=new dn({color:"#ffc21f",emissive:"#c98200",emissiveIntensity:.45,roughness:.22,metalness:.55}),$a=(()=>{let l=[w(.8,.8,.8,18).rotateX(_),M(1.7,.62,.8,.08).translate(-1.05,.49,0),new Jn(.3,.09,6,12).translate(.95,.62,0)].map(d=>{d=d.index?d.toNonIndexed():d;for(let f in d.attributes)["position","normal"].includes(f)||d.deleteAttribute(f);return d});return Ns(l)})(),Dd=(()=>{let l=new ai;for(let d=0;d<8;d++){let f=d*Math.PI/4,A=d%2?.2:1.05;l[d?"lineTo":"moveTo"](Math.cos(f)*A,Math.sin(f)*A)}return new Ta(l)})(),Ud=new hr({color:"#fffbe0",transparent:!0,depthWrite:!1,side:zn});function Fd(l,d,f,A){let b=K(l+131),U=[];for(let N of ne)if(N.land===l||N.kind==="link"&&Nt[N.link].includes(l))for(let Y=0;Y<N.t.p.length-1;Y+=6){let D=N.t.p[Y],W=N.t.p[Y+1],G=Math.hypot(W.x-D.x,W.z-D.z)||1;U.push({x:D.x,z:D.z,dx:(W.x-D.x)/G,dz:(W.z-D.z)/G})}let Z=(N,Y)=>U.reduce((D,W)=>{let G=Math.hypot(W.x-N,W.z-Y);return G<D.d?{d:G,p:W}:D},{d:1e9}),k=(N,Y,D,W)=>{let G=l*3+N,dt=new Xe($a,ci),At=new Xe(Dd,Ud);dt.position.set(Y,D,W),dt.castShadow=!0,dt.rotation.y=b()*L,At.position.set(0,.9,0),dt.add(At),Os[l].add(dt),dt.visible=!qe.has(G),sn.push({i:G,m:dt,s:At,L:l,y:D,t:0,near:0})},$=(N,Y,D)=>{let W=0;for(let G of U){let dt=Math.hypot(G.x-N,G.z-D);if(dt>38||Math.abs((N-G.x)*G.dx+(D-G.z)*G.dz)<dt*.72||f.some(It=>{let Yt=Tt(((It.x-N)*(G.x-N)+(It.z-D)*(G.z-D))/(dt*dt),0,1);return Yt>.02&&Math.hypot(N+(G.x-N)*Yt-It.x,D+(G.z-D)*Yt-It.z)<1.9*It.s&&Y+(8-Y)*Yt<It.y+4.2*It.s}))continue;let mt=!1;for(let It=.12;It<.9&&!mt;It+=.13)mt=d.at(N+(G.x-N)*It,D+(G.z-D)*It)>Y+(8-Y)*It;mt||W++}return W},et=f.filter(N=>N.k!==void 0).map(N=>({o:N,...Z(N.x,N.z)})).filter(N=>N.d>8.5&&N.d<21).map(N=>{let Y=Math.atan2(N.o.z-N.p.z,N.o.x-N.p.x)+(b()<.5?-1:1)*1.02,D=2.1*N.o.s;return{x:N.o.x+Math.cos(Y)*D,z:N.o.z+Math.sin(Y)*D,w:b()}}).filter(N=>Dt(l,N.x,N.z)>5&&!f.some(Y=>Math.hypot(Y.x-N.x,Y.z-N.z)<1.8)).map(N=>({...N,n:$(N.x,d.at(N.x,N.z)+.8,N.z)})).filter(N=>N.n>4).sort((N,Y)=>N.w*8+Math.abs(N.n-7)-Y.w*8-Math.abs(Y.n-7))[0]||{x:ee[l][0],z:ee[l][1]};k(0,et.x,d.at(et.x,et.z)+.8,et.z);let Mt=null;for(let N=0;N<yt;N+=2){let Y=N/yt*L,D=ht[l][N]-2.6,W=ee[l][0]+Math.cos(Y)*D,G=ee[l][1]+Math.sin(Y)*D,dt=Z(W,G).d,At=Math.abs(dt-22)+b()*12+(f.some(mt=>Math.hypot(mt.x-W,mt.z-G)<2.5)?20:0)+(Math.hypot(W-et.x,G-et.z)<34?40:0)+($(W,.9,G)>7?0:80);(!Mt||At<Mt.w)&&(Mt={x:W,z:G,w:At})}k(1,Mt.x,d.at(Mt.x,Mt.z)+.85,Mt.z);let j=A.map(N=>({...N,d:Z(N.x,N.z).d})).filter(N=>N.d<40&&$(N.x+N.q*.5,.4,N.z)>7).sort((N,Y)=>N.d-Y.d)[0];if(j)k(2,j.x+j.q*.5,.35,j.z);else{let N=null;for(let Y=0;Y<260;Y++){let D=b()*L,W=Math.sqrt(b())*100,G=ee[l][0]+Math.cos(D)*W,dt=ee[l][1]+Math.sin(D)*W;if(Dt(l,G,dt)<8||f.some(mt=>Math.hypot(mt.x-G,mt.z-dt)<3)||Math.hypot(G-et.x,dt-et.z)<26||Math.hypot(G-Mt.x,dt-Mt.z)<26)continue;let At=d.at(G,dt)-($(G,d.at(G,dt)+.9,dt)>5?0:20);(!N||At>N.y)&&(N={x:G,y:At,z:dt})}N.y=d.at(N.x,N.z),k(2,N.x,N.y+.9,N.z)}}function tu(l,d){let f=null,A=innerWidth,b=innerHeight;for(let Z of sn){if(!Z.m.visible||Z.t||Z.near<=0||(Be.copy(Z.m.position).project(on),Be.z>1))continue;let k=Math.hypot((Be.x+1)/2*A-l,(1-Be.y)/2*b-d);k<Math.max(44,1.6*b/Z.near)&&(!f||k<f.d)&&(f={o:Z,d:k})}if(!f)return!1;f.o.t=.001,qe.add(f.o.i),ue("good"),jt.bonus=(jt.bonus||0)+10,Hs(),Ui();let U=[0,1,2].filter(Z=>qe.has(f.o.L*3+Z)).length;return xn(U===3?"All 3 golden whistles! +10":"A golden whistle! "+U+" of 3 +10","big",3.4,!0),Gr(f.o.m.position),ue("whistle",f.o.i),ks=!0,!0}function eu(l){let d=on.position;for(let f of sn){if(!f.m.visible)continue;let A=f.m.position.distanceTo(d);if(f.near=A<62?A:0,f.t){f.t+=l,f.m.position.y=f.y+f.t*9,f.m.rotation.y+=l*14,f.m.scale.setScalar(Math.max(.01,1+f.t*1.4-Math.max(0,f.t-.55)*5)),f.t>1&&(f.m.visible=!1);continue}if(!f.near){f.s.visible=!1;continue}let b=(hi*.42+f.i*.37)%1,U=Vt?.5:b<.22?Math.sin(b/.22*Math.PI):0;f.s.visible=U>.02,f.m.rotation.z=Vt?0:b<.3?Math.sin(b*62)*.16:0,f.s.scale.setScalar(Math.max(.01,U*1.5)),f.s.quaternion.copy(f.m.quaternion).invert().multiply(on.quaternion)}}let jt={places:{},friends:{},stars:{},edges:{},lands:{0:1},seen:{},off:{},happy:{}},Ui=()=>ue("save",JSON.parse(JSON.stringify(jt)));for(let[l,d]of Object.entries(ue("load")||{}))l in jt&&d&&typeof d=="object"?jt[l]={...jt[l],...d}:l==="bonus"&&(jt.bonus=+d||0);let Nr=l=>Object.keys(l).length;rt=h;let pc=lt[t.kind]?t.kind:0,zs=lt[pc],Qn=[[Ft(pc,t.color||xt[0]),0],[Gt(pc,t.color||xt[0]),4]],Dr=[2.25,1.3],Ur=3.9,Od=["#2f77b8","#ffc814","#3a9a4c","#f26a1b","#7a3aa3","#e8639a","#19a7a0","#d3203a","#8bbf3a","#5b6fd6","#c98a4e"],Mi=11.45,yn=[],Fi=[2,18,20,17,10,6,0,7,12,3,5],Bd=l=>Qe[l>>1][l%2],Ka=()=>yn.filter(l=>l.L!==null&&!l.gone).map(l=>l.L),nu=l=>Object.keys(jt.off).filter(d=>jt.off[d]===l+1).map(Number),zd=l=>[-1,1].flatMap(d=>[-1.02,1.02].map(f=>oe.clone().translate(f,.5,d*l*.62)));function Fr(l,d){let A=yn.find(b=>b.L===null&&!b.gone);if(!A){let b=[0,1,2,3,4,5,6,7,8,9,10].find(U=>!yn.some(Z=>Z.k===U));A={k:b,v:P([...ae(Od[b],3.4),...zd(1.7)]),o:7.5+Ur*yn.length,L:null,pop:d?1:0},h.add(A.v),yn.push(A)}return l!==null&&(A.L=l,A.m=P(H(se[l])),A.m.scale.setScalar(1.05),A.m.position.set(0,1.02,0),A.v.add(A.m),d&&(A.hop=1)),mc(),A}let Qa=()=>yn.filter(l=>!l.gone),mc=()=>{Mi=2.25+7.5+Ur*(Math.max(1,Qa().length)-1)+1.7,Se.length&&xc()},Se=[],Le=0,hn=0,Rn=0,Or=0,Un=null,Ke=null,he=null,gn="ride",Vn=0,hi=0,ja=0,ke=null,f1=null,gc=qt.find(l=>l.land===0&&l.kind==="junction"),Br=(l,d)=>{let f=d?[...l.t.p].reverse():l.t.p;Se.push({p:f,len:l.len,n:l.t.n,e:l,dir:d}),Se.length>26&&Se.shift(),jt.edges[l.id]||(jt.edges[l.id]=1,ks=!0);let A=qt[d?l.a:l.b];jt.seen[A.id]=1,Vd(l,d),Un=null,Ke=null},iu=()=>{let l=Se[Se.length-1];return l.e?{n:qt[l.dir?l.e.a:l.e.b],l:l.dir?l.e.la:l.e.lb}:null},ks=!0,Si=(l,d)=>{let f=Se.length-1;for(;l<0&&f>0;)f--,l+=Se[f].len;let A=Se[f],b=Tt(l/A.len,0,1)*A.n,U=Math.min(A.n-1,Math.floor(b)),Z=A.p[U],k=A.p[U+1];return d.lerpVectors(Z,k,b-U)},Be=a(),rn=a(),jn=a(),_s=a(0,0,1);function su(){kd(ru)}let ru=0;function xc(){let l=Le;for(let d=0;d<Se.length-1;d++)l+=Se[d].len;for(let d=0;d<24&&l<Mi+4;d++){let f=Se[0],A;if(f.e){let b=qt[f.dir?f.e.b:f.e.a],U=f.dir?f.e.lb:f.e.la,Z=b.kind==="dead"?[]:pt(b,U).map(et=>et.leg),k=Z.find(et=>ne[b.legs[et].edge].kind==="ring")??Z.find(et=>ne[b.legs[et].edge].kind!=="dead")??Z[0];if(k===void 0)break;let $=Pr(b,k,U);A={p:$.p,len:$.len,n:$.n,arc:1,next:f.e.id,from:b,o:U,in:k}}else{let b=ne[f.from.legs[f.in].edge],U=b.b===f.from.id&&b.lb===f.in?0:1;A={p:U?[...b.t.p].reverse():b.t.p,len:b.len,n:b.t.n,e:b,dir:U}}Se.unshift(A),l+=A.len}}let d1=a(),p1=a(),m1=new kn,g1=a(0,1,0);function kd(l){let d=[...Qn.map(([b,U],Z)=>({v:b,d:Dr[0]+U,h:Dr[Z],fly:11-Z})),...yn.map(b=>({v:b.v,d:Dr[0]+b.o,h:1.7,c:b,fly:2.4}))],f=he&&he.long&&he.f||0,A=0;for(let b of yn){if(b.gone)continue;let U=7.5+Ur*A++;b.o+=(U-b.o)*Math.min(1,l*3)}if(d.forEach((b,U)=>{let Z=b.d;if(f){let $=Tt(f*1.25-(b.c?Math.min(U,8)*.03:0),0,1),et=$*$*(3-2*$);b.e=et,Z=te(Z,b.c?Z-(Dr[0]+7.5-1.7):Mi-Z,et)}if(Si(Le-Z+b.h*.6,Be),Si(Le-Z-b.h*.6,rn),he&&!he.long)for(let $ of[Be,rn]){let et=he.c,Mt=$.x-et.x,j=$.z-et.z,N=he.a;$.set(et.x+Mt*Math.cos(N)+j*Math.sin(N),$.y,et.z-Mt*Math.sin(N)+j*Math.cos(N))}let k=b.v;if(k.position.addVectors(Be,rn).multiplyScalar(.5),k.position.y+=B-.06,jn.copy(Be),jn.y=k.position.y+(Be.y-rn.y)*.5,k.lookAt(jn),U||_s.subVectors(Be,rn).normalize(),f&&(k.position.y+=Math.sin(b.e*Math.PI)*b.fly,k.rotateY(b.e*Math.PI)),k.wheels)for(let $ of k.wheels)$.rotation.x+=hn*l*2;if(b.c){let $=b.c;$.pop>0&&($.pop=Math.max(0,$.pop-l*1.6)),$.gone&&($.gone+=l*2.2),k.scale.setScalar(Math.max(.01,$.gone?1-Math.min(1,$.gone-1):1-$.pop**2*(1+Math.sin($.pop*9)*.2))),$.m&&($.hop>0&&($.hop=Math.max(0,$.hop-l*1.3)),$.m.position.y=1.02+(Vt?0:Math.sin($.hop*Math.PI||0)*2.2+Math.abs(Math.sin(hi*3+$.k*1.7))*.1*Math.min(1,hn/6)))}}),yn.some(b=>b.gone>=2)){for(let b of yn)b.gone>=2&&(h.remove(b.v),b.v.geometry.dispose());yn=yn.filter(b=>!(b.gone>=2)),mc()}}function Gd(){let l=Se.length-1,d=Le-Mi;for(;d<0&&l>0;)l--,d+=Se[l].len;d=Math.max(0,d),Se=Se.slice(l).reverse().map(f=>({...f,p:[...f.p].reverse(),...f.e?{dir:1-f.dir}:{in:f.o,o:f.in,next:f.from.legs[f.in].edge}})),Le=Se[Se.length-1].len-d,Qa().forEach((f,A,b)=>f.o=7.5+Ur*(b.length-1-A)),yn.reverse(),Un=null,Ke=null,xc()}let au={logs:["stop","Logs on the track! Stop!","Tap the logs!",()=>gt(bt.logs?Ct("logs"):ct.rock(),1)],rocks:["stop","Rocks on the track! Stop!","Tap the rocks!",()=>[...ct.rock("#8f979f"),...gt(ct.rock("#aab0b8"),.8,-1.6,0,1.4)]],drift:["stop","Deep snow ahead! Stop!","Tap the snow!",()=>[[-1.6,0,1.6],[.2,.6,2],[1.9,-.2,1.5],[.4,-1.4,1.5]].map(([l,d,f])=>c(T(f),"#ffffff",l,f*.55,d))],canes:["stop","Candy canes on the track! Stop!","Tap the candy!",()=>[...ct.cane().map(l=>l.clone().rotateZ(1.4).translate(2.6,.7,0)),...ct.cane().map(l=>l.clone().rotateZ(1.45).translate(2.4,1.5,1))]],bridge:["stop","The bridge is broken! Stop!","Tap to mend it!",()=>[c(M(4.4,.5,.5,.1),"#d8342b",0,1.6,0),c(M(4.4,.5,.52,.1),"#ffffff",0,2.3,0),c(M(.4,3,.4,.05),"#5a3a20",-1.9,1.5,0),c(M(.4,3,.4,.05),"#5a3a20",1.9,1.5,0),c(T(.4),"#ffb300",-1.9,3.2,0),c(T(.4),"#ffb300",1.9,3.2,0)]],meteor:["stop","Space rocks! Stop!","Tap the space rocks!",()=>[...gt(ct.rock("#7a5fa8"),1.1),c(T(.5),"#ff8a2a",1,2.2,.4)]],jam:["stop","A car on the track! Stop!","Tap to push it!",()=>gt(ct.car("#ffd23f"),1.25)],sheep:["toot","A sheep on the track! Blow the whistle!","",()=>gt(H(2),1.5)],trex:["toot","A dinosaur! Blow the whistle!","",()=>ct.dino("#e0633a","#ffd23f")],octopus:["toot","A giant octopus! Blow the whistle!","",()=>gt(H(27),2.6)],ufo:["toot","A flying saucer! Blow the whistle!","",()=>[c(T(1.5),"#9fdcf3",0,3.6,0),c(T(3),"#b8c4cf",0,3,0,0,0,0,1,.28,1),...[0,1,2,3,4,5].map(l=>c(T(.3),l%2?"#ffd23f":"#e2382c",Math.cos(l*1.047)*2.6,3,Math.sin(l*1.047)*2.6))]],boulder:["run","A giant boulder! Go fast!","",()=>[c(fe(3,1),"#b9743f",0,0,0),c(fe(2.6,1),"#a5632f",.7,.5,.3)]],snowball:["run","A giant snowball! Go fast!","",()=>[c(T(3.1),"#ffffff",0,0,0),c(T(.5),"#cfe0ea",2.6,1,1),c(T(.6),"#cfe0ea",-1,2.6,-1)]],gumball:["run","A giant gumball! Go fast!","",()=>[c(T(3),"#ff5f9e",0,0,0),c(Et(2.7,.45),"#ffffff",0,0,0)]]},_c={},Hd=l=>{if(!_c[l]){let d=P(au[l][3]());d.visible=!1;let f=new Yn;f.add(d),f.m=d,h.add(f),_c[l]=f}return _c[l]};function Vd(l,d){if(ke&&(ke.stage==="chase"&&kr("You got away!"),ke.g.m.visible=!1,ke=null,r("tap").hidden=!0),vs(),l.kind!=="link")return;let[f,...A]=au[l.hazard];if(l.times=(l.times||0)+1,l.times>1&&u()<.35)return;let b=Hd(l.hazard);ke={kind:f,name:l.hazard,g:b,stage:"wait",warn:A[0],tap:A[1],d:l.len*(f==="run"?.18:.62),hits:0,t:0,seg:Se[Se.length-1],brave:!0},b.scale.setScalar(1),b.rotation.set(0,0,0),b.m.rotation.set(0,0,0),f!=="run"&&(Si(ke.d,Be),Si(ke.d+1,rn),b.position.copy(Be),b.position.y+=B,b.lookAt(rn.x,b.position.y,rn.z),f==="toot"&&ke.name!=="ufo"&&b.rotateY(Math.PI),b.m.visible=!0)}function Wd(l){let d=ke;if(!d)return;if(Se[Se.length-1]!==d.seg){d.stage==="chase"&&kr("You got away!"),d.g.m.visible=!1,ke=null,vs(),r("tap").hidden=!0;return}let f=d.d-Le;if(d.t+=l,d.kind==="run"){if(d.stage==="wait"&&Le>d.d&&(d.stage="chase",d.b=Le-Mi-22.5,xn(d.warn,"danger",3),d.g.m.visible=!0,r("flash").hidden=!1,r("fast").classList.add("hot")),d.stage==="chase"){let A=Math.min(16.5,8+d.t*4);d.b+=(gn==="ride"?A:0)*l,Si(d.b,Be),d.g.position.copy(Be),d.g.position.y+=3.3,Si(d.b+1,rn),d.g.lookAt(rn.x,d.g.position.y,rn.z),d.g.m.rotation.x+=A*l/3,(Us-=l)<0&&(Us=.45,ue("air","lowpass",150,.6,.06,.12,.3,.25));let b=Le-Mi-3;d.b>b?(d.brave=!1,d.stage="gone",d.g.m.visible=!1,so(Be,d.name==="snowball"?"#ffffff":d.name==="gumball"?"#ff8fc0":"#b9743f"),to=1.4,Rn=1,ue("clunk"),xn("Bump! What a push!","",2),vs()):(Le>d.seg.len-12||d.t>11&&d.d-d.b>30)&&(d.stage="gone",d.g.m.visible=!1,so(d.g.position,"#ffffff"),vs(),kr("You got away!"))}return}if(d.stage==="wait"&&!Cn&&f<58&&f>0&&(d.stage="warn",xn(d.warn,"danger",6),r("flash").hidden=!1,(d.kind==="toot"?r("toot"):r("go")).classList.add("hot")),d.again>0&&d.stage==="warn"&&(d.again-=l)<=0&&xn("Blow the whistle!","danger",5),d.stage==="warn"&&(!Vt&&d.kind==="toot"&&(d.g.m.position.y=Math.abs(Math.sin(hi*5))*.6),f<Dr[0]*.4+3.2&&hn>.4?Xd(d):d.kind==="stop"&&hn<.3&&f<57&&(d.stage="tap",vs(),ou(d.tap))),d.stage==="flee"){d.f+=l;let A=d.f;d.name==="ufo"?d.g.position.y+=l*(8+A*20):d.name==="octopus"?d.g.position.y-=l*5:(d.g.position.addScaledVector(d.away,l*11),d.g.position.y=Math.max(0,d.g.position.y-l*2)*1+(Vt?0:Math.abs(Math.sin(A*12))*.25)),A>2.4&&(d.g.m.visible=!1,d.stage="gone")}d.stage==="clear"&&(d.f+=l,d.g.scale.setScalar(Math.max(.01,1-d.f*2.2)),d.g.rotation.y+=l*6,d.f>.45&&(d.g.m.visible=!1,d.stage="gone"))}let vc=l=>Math.max(0,Math.min(1,+t.up?.[l]||0)),ji={engine:vc("engine"),magnet:vc("magnet"),springs:vc("springs")},to=0,vs=()=>{r("flash").hidden=!0;for(let l of["toot","go","fast"])r(l).classList.remove("hot")};function Xd(l){l.brave=!1,hn=-7+4.5*ji.springs,Gs=.9-.45*ji.springs,Rn=0,zr=.5*(1-.7*ji.springs),ue("clunk"),Si(l.d,Be),Be.y+=2,so(Be,"#ffd23f"),xn("Bonk! No harm done.","",2.2),l.kind==="stop"?(l.stage="tap",vs(),ou(l.tap)):l.again=2.3,Oi()}let Gs=0,zr=0;function ou(l){let d=r("tap");d.textContent=l,d.hidden=!1}function yc(){let l=ke;!l||l.stage!=="tap"||(l.hits++,ue("knock"),so(l.g.position,"#d9c7a8"),l.g.scale.setScalar(1-l.hits*.2),l.hits>=3&&(l.stage="clear",l.f=0,r("tap").hidden=!0,kr("All clear! Press Go!"),r("go").classList.add("hot")))}function kr(l){ue("good");let d=ke?.brave?5:2;jt.bonus=(jt.bonus||0)+d,xn(l+" +"+d,"big",2.4),Hs(),Ui()}function Mc(){ue("toot",2),Sc(6);let l=ke;if(l&&l.kind==="toot"&&l.stage==="warn"||l&&l.kind==="toot"&&l.stage==="wait"&&l.d-Le<70){l.stage="flee",l.f=0;let d=l.g.rotation;Si(l.d+1,Be),Si(l.d,rn);let f=Be.x-rn.x,A=Be.z-rn.z;l.away=a(A,0,-f).normalize(),l.name!=="octopus"&&l.name!=="ufo"&&l.g.lookAt(l.g.position.x+l.away.x,l.g.position.y,l.g.position.z+l.away.z),ue("cry",{sheep:"Sheep",trex:"T. rex",octopus:"Octopus",ufo:"Alien"}[l.name]),vs(),kr({sheep:"Thank you, sheep!",trex:"It ran away!",octopus:"Bye bye, octopus!",ufo:"Bye bye, aliens!"}[l.name])}}let eo=90,ys=new ls(T(.5,8),new dn({roughness:1,transparent:!0,opacity:.9}),eo),lu=[...Array(eo)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),no=0;ys.frustumCulled=!1,h.add(ys);for(let l=0;l<eo;l++)ys.setColorAt(l,new de("#fff"));let cu=new de,io=(l,d,f,A,b,U,Z,k,$,et)=>{let Mt=lu[no];Object.assign(Mt,{x:l,y:d,z:f,vx:A,vy:b,vz:U,l:k,m:k,s:$,g:et}),ys.setColorAt(no,cu.set(Z)),ys.instanceColor.needsUpdate=!0,no=(no+1)%eo},so=(l,d)=>{for(let f=0;f<16;f++){let A=f*2.4;io(l.x,l.y+1,l.z,Math.cos(A)*(4+f%4),6+f%5,Math.sin(A)*(4+f%4),f%3?d:"#ffffff",1,.9,14)}},Sc=l=>{let d=Qn[0][0];if(zs[1]){zs[1]===1&&(l=Math.ceil(l/3));for(let f=0;f<l;f++)Be.set(0,zs[3],zs[2]).applyMatrix4(d.matrixWorld),io(Be.x,Be.y,Be.z,(u()-.5)*1.5,3+u()*2,(u()-.5)*1.5,zs[1]===1?"#c9ced4":"#ffffff",1.3,(zs[1]===1?.45:.7)+u()*.5,-.5)}},Gr=l=>{for(let d=0;d<44;d++)io(l.x+(u()-.5)*5,l.y+4,l.z+(u()-.5)*5,(u()-.5)*13,7+u()*8,(u()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][d%5],1.9,.62,11)},bc=0;function xn(l,d="",f=2.6,A){A||Kn(l.replace(/ \+\d+$/,""));let b=r("say");b.textContent=l,b.className=d,b.hidden=!1,bc=f}let qd='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',Yd='<svg viewBox="0 0 24 24" style="fill:#d8342b;stroke:none"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/></svg>',Zd='<svg viewBox="0 0 24 24" style="fill:#8a5a2b;stroke:none"><circle cx="6" cy="9" r="2.300"/><circle cx="10" cy="5.500" r="2.400"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="18.500" cy="9" r="2.300"/><path d="M12 10.500c-3 0-6 3.600-6 6.500 0 2 1.500 3 3.200 3 1 0 1.900-.5 2.800-.5s1.800.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.500-6-6.500z"/></svg>';function Hs(){r("found").innerHTML=Yd+Nr(jt.places)+" of 22",r("pals").innerHTML=Zd+Nr(jt.friends)+" of 11",r("stars").innerHTML=qd+(Nr(jt.stars)+(jt.bonus||0))}function Oi(){let l=r("go");l.className="rb"+(Rn?" stop":""),l.innerHTML=Rn?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'}function Jd(l,d){let f=ne[l.legs[d].edge];if(f.kind==="link"){let A=Nt[f.link],b=A[0]===l.land?A[1]:A[0];return jt.lands[b]?je[b]:"New land?"}return f.kind==="spoke"?jt.places[f.place]?Qe[l.land][f.place%2]:"???":f.kind==="dead"?jt.friends[l.land]?"Dead end":"???":jt.edges[f.id]?"":"New track"}let Ec=["#2f74d0","#ff8a2a"].map(l=>{let d=new ai([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(b=>new zt(...b))),f=new Xe(new Zi(d,{depth:.3,bevelEnabled:!1}),new dn({color:l,emissive:l,emissiveIntensity:.6}));f.geometry.rotateX(_);let A=new Yn;return A.add(f),A.visible=!1,h.add(A),A});function $d(){let l=r("fork");if(!Ke||ke&&["warn","tap","clear","chase"].includes(ke.stage)){l.hidden=!0,Ec.forEach(d=>d.visible=!1);return}(l.hidden||l.k!==Ke.n.id+"/"+Ke.l)&&(l.hidden=!1,l.k=Ke.n.id+"/"+Ke.l,["L","R"].forEach((d,f)=>{let A=Jd(Ke.n,Ke.w[f].leg);r(d).lastElementChild.textContent=A,r(d).setAttribute("aria-label",(f?"Right":"Left")+(A?", "+A:""));let b=Ke.n.legs[Ke.w[f].leg],U=Ec[f];U.position.set(Ke.n.x+b.dx*9,1.1,Ke.n.z+b.dz*9),U.rotation.y=Math.atan2(b.dx,b.dz),U.visible=!0})),r("L").className=Un===null?"":Un===0?"on":"off",r("R").className=Un===null?"":Un===1?"on":"off",Ec.forEach((d,f)=>{let A=Un===null?1+(Vt?0:Math.sin(hi*6)*.12):Un===f?1.35:.55;d.scale.setScalar(A)})}let Hr=l=>{Ke&&(Un=l,gn==="ride"&&!Rn&&!ke&&(Rn=1,Oi()))},Kd=ht.map((l,d)=>{let f=new Path2D;return l.forEach((A,b)=>{let U=b/yt*L;f.lineTo(ee[d][0]+Math.cos(U)*A,ee[d][1]+Math.sin(U)*A)}),f.closePath(),f});function hu(l,d){let f=l.getContext("2d"),A=-484,b=452,U=-526,Z=306,k=l.width,$=l.height,et=d?Math.min(k/(b-A),$/(Z-U)):k/250,Mt=Qn[0][0].position;f.setTransform(1,0,0,1,0,0),f.fillStyle="#3b9fd6",f.fillRect(0,0,k,$),d?f.setTransform(et,0,0,et,k/2-(A+b)/2*et,$/2-(U+Z)/2*et):f.setTransform(et,0,0,et,k/2-Mt.x*et,$/2-Mt.z*et),ee.forEach(([N,Y],D)=>{let W=Kd[D];jt.lands[D]&&(f.lineJoin="round",f.lineWidth=17,f.strokeStyle="#6cc3e2",f.stroke(W),f.lineWidth=7,f.strokeStyle=Re[D],f.stroke(W)),f.fillStyle=jt.lands[D]?xs[D]:"#7fb9da",f.fill(W),jt.lands[D]||(f.fillStyle="#ffffffcc",f.font='800 90px "Baloo 2","Trebuchet MS",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText("?",N,Y+6))}),f.lineCap="round",f.lineJoin="round";let j=(N,Y,D,W)=>{f.setLineDash(W||[]),f.lineWidth=Y,f.strokeStyle=D,f.beginPath(),N.forEach((G,dt)=>{dt%6&&dt<N.length-1||f.lineTo(G.x,G.z)}),f.stroke(),f.setLineDash([])};for(let N of ne)if(jt.edges[N.id])j(N.t.p,9,"#6b431d"),j(N.t.p,5,"#f6dcae");else for(let[Y,D,W]of[[N.a,N.la,0],[N.b,N.lb,1]])if(jt.seen[Y]&&qt[Y].kind!=="dead"){let G=W?[...N.t.p].reverse():N.t.p;j(G.slice(0,Math.min(G.length,N.kind==="link"?50:34)),6,"#fff",[1,11])}for(let N of qt)jt.seen[N.id]&&N.kind!=="dead"&&(f.fillStyle="#6b431d",f.beginPath(),f.arc(N.x,N.z,7,0,7),f.fill(),f.fillStyle="#f6dcae",f.beginPath(),f.arc(N.x,N.z,4.5,0,7),f.fill());for(let N of qt){let Y=N.kind==="loop",D=Y?jt.places[N.place]:N.kind==="dead"?jt.friends[N.land]:0;if(!Y&&N.kind!=="dead"||!D)continue;let W=Y?N.cx:N.x,G=Y?N.cz:N.z;f.fillStyle=Y?"#d8342b":"#8a5a2b",f.beginPath(),f.arc(W,G,15,0,7),f.fill(),f.strokeStyle="#fff",f.lineWidth=4,f.stroke(),f.beginPath(),f.moveTo(W-7,G),f.lineTo(W-2,G+5),f.lineTo(W+7,G-6),f.stroke()}for(let N of Ka()){let Y=Fi[N],D=qt.find(G=>G.place===Y);if(!jt.lands[Y>>1])continue;let W=d?46:36;f.fillStyle="#ffd23f",f.strokeStyle="#2a1520",f.lineWidth=4,f.beginPath(),f.arc(D.cx,D.cz,W/2+3,0,7),f.fill(),f.stroke(),f.drawImage(gu(N),D.cx-W/2,D.cz-W/2,W,W)}d&&(f.font='800 27px "Baloo 2","Trebuchet MS",sans-serif',f.textAlign="center",f.textBaseline="middle",ee.forEach(([N,Y],D)=>{if(!jt.lands[D])return;let W=[0,1].filter(G=>jt.places[D*2+G]).length+(jt.friends[D]?1:0);f.lineWidth=7,f.strokeStyle="#fff",f.fillStyle="#2a1520";for(let[G,dt]of[[je[D],-22],[W+" of 3",6]])f.strokeText(G,N,Y+dt),f.fillText(G,N,Y+dt);for(let G=0;G<3;G++)f.save(),f.translate(N+(G-1)*31,Y+34),f.scale(1.05,1.05),f.lineWidth=5,f.lineJoin="round",f.strokeStyle="#fff",f.stroke(Dn),f.fillStyle=qe.has(D*3+G)?"#ffb400":"#8a93a0",f.fill(Dn),qe.has(D*3+G)&&(f.lineWidth=1.6,f.strokeStyle="#6b3f0c",f.stroke(Dn)),f.restore()})),f.save(),f.translate(Mt.x,Mt.z),f.rotate(Math.atan2(_s.z,_s.x)),f.scale(d?1.35:.8,d?1.35:.8),f.fillStyle="#fff",f.strokeStyle="#2a1520",f.lineWidth=4,f.beginPath(),f.moveTo(24,0),f.lineTo(-14,15),f.lineTo(-7,0),f.lineTo(-14,-15),f.closePath(),f.fillStyle="#ffd23f",f.fill(),f.stroke(),f.restore()}function ro(){gn="map",r("map").hidden=!1;let l=Math.min(innerWidth-32,1100),d=Math.min(innerHeight-104,900),f=Math.min(l/936,d/832),A=r("big"),b=Math.min(devicePixelRatio||1,2);A.style.width=936*f+"px",A.style.height=832*f+"px",A.width=936*f*b,A.height=832*f*b,hu(A,!0)}function uu(l,d,f){if(l==="place"){if(jt.places[d])return;jt.places[d]=1,xn("You found the "+Qe[d>>1][d%2]+"!","big",4)}else{if(jt.friends[d])return;jt.friends[d]=1,xn(ce[d]+" wants a ride! You found a friend!","big",4),Fr(d,1),ue("clunk")}ue("hooray"),ue("prize",2),l==="friend"&&(ue("cry",ce[d]),ue("meet",se[d])),Be.copy(f),Be.y=1,Gr(Be),jt.bonus=(jt.bonus||0)+10,Hs(),Ui(),ks=!0,Nr(jt.places)===22&&l==="place"&&setTimeout(()=>{Fe||(xn("You found every place in the world!","big",9),Gr(Qn[0][0].position))},4200)}let fu=l=>xn(ce[l]+" wants to go to the "+Bd(Fi[l])+"!","",4),Qd=(l,d)=>{let f=qt.find(b=>b.place===l),A=Math.atan2(f.cz-f.z,f.cx-f.x)+[0,.42,-.42,.84,-.84,1.26,-1.26,1.6,-1.6,1.9,-1.9][d%11];return a(f.cx+Math.cos(A)*16.4,0,f.cz+Math.sin(A)*16.4)},ui={};function du(l,d){let f=jt.off[l]-1,A=Object.values(ui).filter($=>$.i===f).map($=>$.k),b=0;for(;A.includes(b);)b++;let U=P(H(se[l])),Z=Qd(f,b),k=qt.find($=>$.place===f);U.scale.setScalar(1.5),U.position.copy(Z),U.rotation.y=Math.atan2(k.cx-Z.x,k.cz-Z.z),h.add(U),ui[l]={m:U,i:f,k:b,p:Z,from:d,t:d?0:1}}let Cn=null;function pu(l){if(Cn||he||gn!=="ride")return;let d=yn.find(f=>f.L===l&&!f.gone);if(d){if(Cn={L:l,c:d,t:0,off:1,i:qt[Se[Se.length-1].e?.a]?.place},!(Cn.i>=0)){Cn=null;return}ue("brakes"),r("who").hidden=!0}}function mu(l){Cn||he||gn!=="ride"||!ui[l]||(Cn={L:l,t:0,off:0,i:ui[l].i},ue("brakes"),r("who").hidden=!0)}function jd(l){let d=Cn;if(!(hn>.05&&!d.go)){if(!d.go)if(d.go=1,hn=0,d.off){let f=d.c;f.m.getWorldPosition(Be),jt.off[d.L]=d.i+1,du(d.L,Be.clone()),f.v.remove(f.m),f.m.geometry.dispose(),f.m=null,f.L=null,ue("cry",ce[d.L])}else{let f=ui[d.L];f.back=1,f.t=0,ue("cry",ce[d.L])}if(d.t+=l,d.off&&d.t>1.1&&!d.said){d.said=1;let f=Fi[d.L]===d.i;Qa().length>1&&(d.c.gone=1),f&&!jt.happy[d.L]?(jt.happy[d.L]=1,jt.bonus=(jt.bonus||0)+20,ue("hooray"),ue("prize",2),xn("Just the right place! Thank you! +20","big",3.4),Gr(ui[d.L].p)):(ue("good"),xn("Bye bye, "+ce[d.L]+"!","",2.6)),Hs(),Ui(),ks=!0}if(!d.off&&d.t>1.1&&!d.said){d.said=1;let f=ui[d.L];h.remove(f.m),f.m.geometry.dispose(),delete ui[d.L],delete jt.off[d.L],Fr(d.L,1),ue("clunk"),xn("All aboard!","big",2.4),Ui(),ks=!0}if(d.t>(d.off?3.2:2.6)){let f=d.off&&jt.happy[d.L]&&Nr(jt.happy)===11&&!jt.happy.all;Cn=null,Rn=1,Oi(),f&&(jt.happy.all=1,xn("Every friend is in the right place!","big",7),ue("hooray"),Gr(Qn[0][0].position),Ui())}}}function tp(l){for(let d in ui){let f=ui[d];f.t<1&&!f.back?(f.t=Math.min(1,f.t+l*1.1),f.m.position.lerpVectors(f.from,f.p,f.t),f.m.position.y+=Math.sin(f.t*Math.PI)*5,f.m.scale.setScalar(te(1.05,1.5,f.t))):f.back?(f.t=Math.min(1,f.t+l*1.1),Be.copy(Qn[0][0].position),f.m.position.lerpVectors(f.p,Be,f.t),f.m.position.y+=Math.sin(f.t*Math.PI)*5+f.t*2,f.m.scale.setScalar(te(1.5,.5,f.t))):f.m.position.y=Vt?0:Math.max(0,Math.sin(hi*4+f.k*2+f.i))*.35}}let wc={};function gu(l){if(wc[l])return wc[l];let d=112,f=new Bn(d,d,{samples:4});f.texture.colorSpace=Ln;let A=new as,b=new wn(30,1,.5,60);A.environment=h.environment,A.environmentIntensity=.7;let U=new xr("#fff",2.4);U.position.set(-3,6,8);let Z=P(H(se[l]));Z.rotation.y=-.35,A.add(U,Z),Z.updateMatrixWorld(!0);let k=new si().setFromObject(Z),$=k.getCenter(a()),et=k.getSize(a()).length();b.position.set($.x,$.y+et*.3,$.z+et*1.75),b.lookAt($);let Mt=new Uint8Array(d*d*4),j=document.createElement("canvas");j.width=j.height=d;let N=j.getContext("2d"),Y=N.createImageData(d,d),D=Je.getClearColor(new de),W=Je.getClearAlpha(),G=Je.toneMappingExposure;Je.setClearColor("#000",0),Je.setRenderTarget(f),Je.clear(),Je.render(A,b),Je.readRenderTargetPixels(f,0,0,d,d,Mt),Je.setRenderTarget(null),Je.setClearColor(D,W);for(let dt=0;dt<d;dt++)Y.data.set(Mt.subarray((d-1-dt)*d*4,(d-dt)*d*4),dt*d*4);for(let dt=0;dt<Y.data.length;dt+=4){let At=Y.data[dt+3]/255;if(At>0)for(let mt=0;mt<3;mt++)Y.data[dt+mt]/=At}return N.putImageData(Y,0,0),Z.geometry.dispose(),f.dispose(),wc[l]=j}function ep(){let l=r("who"),d=Se[Se.length-1];if(!(gn==="ride"&&!Cn&&!he&&d.e&&d.e.kind==="loop"&&Le>6&&Le<d.len-9)){l.hidden||(l.hidden=!0),l.k="";return}let A=d.e.place,b=Ka().sort((N,Y)=>(Fi[Y]===A)-(Fi[N]===A)),U=nu(A),Z=6,k=U.slice(0,Math.max(1,Z-b.length)),$=b.slice(0,Z-k.length),et=A+":"+$+":"+k;if(!$.length&&!k.length){l.hidden=!0;return}if(l.k===et){l.hidden=!1;return}l.k=et,l.hidden=!1;let Mt=r("faces");Mt.innerHTML="";let j=(N,Y)=>{let D=document.createElement("button"),W=document.createElement("canvas"),G=gu(N);W.width=W.height=G.width,W.getContext("2d").drawImage(G,0,0),D.append(W),D.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24"><path d="'+(Y?"M12 3 4 12h5v9h6v-9h5z":"M12 21l8-9h-5V3H9v9H4z")+'"/></svg>'),D.className=Y?"on":Fi[N]===A?"wish":"",D.dataset.f=N,D.setAttribute("aria-label",Y?ce[N]+", get on":ce[N]+", get off"),D.onclick=()=>Y?mu(N):pu(N),Mt.append(D)};$.forEach(N=>j(N,0)),k.forEach(N=>j(N,1)),r("whot").textContent=$.length?"Who gets off here?":"Who wants a ride?",jt.places[A]&&Kn(r("whot").textContent)}function np(){let{n:l,l:d}=iu(),f=Se[Se.length-1],A=Le-f.len;if(l.kind==="dead"){Le=f.len,hn=0;let k=l.legs[0];he={c:a(l.x+k.dx*6.5,0,l.z+k.dz*6.5),a:0,t:0,n:l};return}let b,U=pt(l,d);if(l.kind==="through")b=U[0].leg;else if(l.kind==="loop")b=d===0?(f.e.flip=!f.e.flip)?1:2:0;else{if(Un===null)return!1;b=U[Un].leg}let Z=Pr(l,d,b);Se.push({p:Z.p,len:Z.len,n:Z.n,arc:1,next:l.legs[b].edge,from:l,o:b,in:d}),Le=A,Ke=null}function ip(){let l=Se[Se.length-1];Le-=l.len;let d=ne[l.next];Br(d,d.a===l.from.id&&d.la===l.o?0:1)}let Tc=0,Vr,xu=a(),_u=a(),Ac=!0,Rc=0,Wr=60,ao=0,Xr=0;function vu(l){hi+=l,ru=l;let d=Se[Se.length-1];if(he){if(he.t+=l,!(he.t<.9)){!he.cl&&he.said&&he.t>.9+he.hold&&(he.cl=1,ue("clunk")),he.said||(he.said=1,!jt.friends[he.n.land]?(uu("friend",he.n.land,he.n.pal?he.n.pal.position:he.c),he.n.pal&&(he.n.pal.visible=!1),he.hold=6.2,he.wish=he.n.land):(xn("Dead end! Turn around.","",2.4),he.hold=.5)),he.wish!==void 0&&he.t>4.1&&(fu(he.wish),he.wish=void 0),he.long=Qa().length>1;let U=Tt((he.t-.9-he.hold)/(he.long?3:2.6),0,1);if(he.f=U,he.a=Math.PI*(U*U*(3-2*U)),U>=1){let Z=d.e,k=he.long;he=null,k?Gd():(Se.length=0,Br(Z,d.dir?0:1),Le=13.05),Rn=1,Oi()}}}else if(gn==="ride"){if(Gs>0)Gs-=l,hn+=l*8,(Gs<=0||hn>0)&&(hn=0,Gs=0);else{let Z=Rn?Or>0?19+4*ji.engine:11+4*ji.engine:0;if(to>0&&(to-=l,Z=24),Or>0&&(Or-=l),d.e){let k=iu(),$=d.len-Le;k.n.kind==="junction"&&($<70&&!Ke&&(Ke={n:k.n,l:k.l,w:pt(k.n,k.l)}),Un===null&&$<34&&(Z=Math.min(Z,Math.max(0,($-1.5)*.55)))),k.n.kind==="dead"&&(Z=Math.min(Z,Math.max(1.2,$*.5))),(k.n.kind==="loop"&&$<20||d.e.kind==="loop")&&(Z=Math.min(Z,d.e.kind==="loop"&&!jt.places[d.e.place]?7.5:12))}ke&&ke.stage==="tap"&&ke.d-Le>13&&(Z=Math.min(9,1+(ke.d-Le-13)*.5)),d.e&&d.e.kind==="loop"&&(Ka().length||nu(d.e.place).length)&&(Z=Math.min(Z,6.5)),Cn&&(Z=0),hn+=Tt(Z-hn,-l*(Z<hn?13:0),l*7),hn<.02&&!Z&&(hn=0),Ke&&Un===null&&!ke&&hn<.6&&Cr!==Ke.n.id&&(Cr=Ke.n.id,Kn("Which way?")),Ke||(Cr=-1)}Cn&&jd(l),Le+=hn*l,Le<0&&(Le=Math.max(Le,-2));let U=Se[Se.length-1];U.e?(U.e.kind==="loop"&&Le>U.len*.3&&uu("place",U.e.place,a(qt[U.e.a].cx,0,qt[U.e.a].cz)),Le>=U.len&&np()===!1&&(Le=Math.min(Le,U.len-.01))):Le>=U.len&&ip(),Wd(l)}su(),tp(l),ep();let f=Qn[0][0].position;hn>.6&&(Rc+=l*hn,Rc>3.4&&(Rc=0,ue("chuff",++Rr),Rr%2&&Sc(1)));for(let U of Hn)jt.stars[U.i]||(U.x-f.x)**2+(U.z-f.z)**2<(3+7*ji.magnet)**2&&(jt.stars[U.i]=1,ue("strike",1047,.035,.7,0,"bell"),io(U.x,U.y,U.z,(f.x-U.x)*1.6*ji.magnet,6,(f.z-U.z)*1.6*ji.magnet,"#ffd23f",.6,1.1,0),Hs());let A=0,b=1e9;if(ee.forEach((U,Z)=>{let k=Math.hypot(U[0]-f.x,U[1]-f.z);k<b&&(b=k,A=Z)}),A!==ja&&Dt(A,f.x,f.z)>0){ja=A;let U=!jt.lands[A];jt.lands[A]=1,ks=!0,xn(U?"New land! "+je[A]+"!":je[A]+"!",U?"big":"",3),U&&ue("strike",690,.07,1.5),Ui(),Tc=2.6,Vr=Ka().find(Z=>Fi[Z]>>1===A)}Tc>0&&!ke&&!he&&!Cn&&(Tc-=l)<=0&&Vr!==void 0&&ja===Fi[Vr]>>1&&yn.some(U=>U.L===Vr)&&fu(Vr),bc>0&&(bc-=l)<=0&&(r("say").hidden=!0),$d()}function yu(l){let d=Qn[0][0].position,f=Be.copy(_s).setY(0).normalize(),A=innerHeight>innerWidth;if(Vn===1)rn.set(d.x+f.x*2.5,d.y+3,d.z+f.z*2.5),jn.set(d.x+f.x*30,d.y+1.2+_s.y*22,d.z+f.z*30);else{let et=(Mi-11.45)*.42,Mt=(Vn===2?26:Ke&&Un===null?17:15)+et,j=(Vn===2?44:Ke?12:8.2)+et*.72;rn.set(d.x-f.x*(Mt+(A?5:0)),d.y+j+(A?3:0),d.z-f.z*(Mt+(A?5:0))),jn.set(d.x+f.x*(Vn===2?8:11),d.y+1.5,d.z+f.z*(Vn===2?8:11));let N=Se[Se.length-1].e;if(ke&&ke.stage==="chase"&&Vn!==2)rn.set(d.x+f.x*15+f.z*5,d.y+8+(Mi-11.4)*.16,d.z+f.z*15-f.x*5),jn.set(d.x-f.x*9,d.y+2,d.z-f.z*9);else if(N&&N.kind==="loop"&&Vn===0){let Y=qt[N.a],D=d.x-Y.cx,W=d.z-Y.cz,G=Math.hypot(D,W)||1;rn.set(Y.cx+D/G*(A?38:31),13,Y.cz+W/G*(A?38:31)),jn.set(te(Y.cx,d.x,.35),4.5,te(Y.cz,d.z,.35))}if(gn==="cover"&&(rn.set(d.x+Math.cos(hi*.12)*22,10,d.z+Math.sin(hi*.12)*22),jn.copy(d)),he){let Y=Mi-11.45,D=he.n.legs[0],W=he.long?Math.min(20,Y*.42):0,G=24+Y*.55;jn.set(he.c.x+D.dx*W,0,he.c.z+D.dz*W),rn.set(jn.x+Math.cos(he.t*.25)*G,13+Y*.45,jn.z+Math.sin(he.t*.25)*G)}}let b=Ac?1:1-Math.exp(-l*(Vn===1?9:he?2:3.6));Ac=!1,xu.lerp(rn,b),_u.lerp(jn,1-Math.exp(-l*(Vn===1?9:5))*(b<1?1:0)),on.position.copy(xu),zr>0&&!Vt&&(zr-=l,on.position.x+=Math.sin(hi*70)*zr*.7,on.position.y+=Math.cos(hi*60)*zr*.5),on.lookAt(_u);let U=0,Z=h.background,k=cu.set(0,0,0),$=0;if(ee.forEach((et,Mt)=>{let j=Math.hypot(et[0]-d.x,et[1]-d.z),N=Math.max(0,1-j/150)**3;U+=N,k.r+=Ni[Mt].r*N,k.g+=Ni[Mt].g*N,k.b+=Ni[Mt].b*N,$+=Za[Mt]*N}),U){k.multiplyScalar(1/U),$/=U;let et=1-Math.exp(-l*1.6);Z.lerp(k,et),h.fog.color.copy(Z),pn.intensity=te(pn.intensity,3*$,et),Fs.intensity=te(Fs.intensity,.35+.3*$,et),h.environmentIntensity=te(h.environmentIntensity,.22+.24*$,et)}pn.target.position.set(d.x+f.x*12,0,d.z+f.z*12),pn.position.set(pn.target.position.x-26,58,pn.target.position.z+24),Os.forEach((et,Mt)=>{et.visible=Math.hypot(ee[Mt][0]-d.x,ee[Mt][1]-d.z)<275}),R.forEach((et,Mt)=>{if(et){let j=ne[Mt].t.p[ne[Mt].t.p.length>>1];et.visible=Math.hypot(j.x-d.x,j.z-d.z)<240}})}let oo=new We,Cc=new kn,sp=a(0,1,0);function Mu(l){let d=Qn[0][0].position;Cc.setFromAxisAngle(sp,Vt?.6:hi*2.2),Hn.forEach((f,A)=>{let b=!jt.stars[A]&&Math.abs(f.x-d.x)<170&&Math.abs(f.z-d.z)<170;oo.compose(Be.set(f.x,f.y,f.z),Cc,rn.setScalar(b?1:0)),cn.setMatrixAt(A,oo)}),cn.instanceMatrix.needsUpdate=!0,lu.forEach((f,A)=>{f.l>0&&(f.l-=l,f.vy-=f.g*l,f.x+=f.vx*l,f.y+=f.vy*l,f.z+=f.vz*l);let b=f.l>0?f.s*(f.g<0?1.6-f.l/f.m*.8:Math.min(1,f.l*2.5)):0;oo.compose(Be.set(f.x,f.y,f.z),Cc,rn.setScalar(b)),ys.setMatrixAt(A,oo)}),ys.instanceMatrix.needsUpdate=!0}function lo(){if(we.length){we.shift()();return}let l=Qn[0][0].position;for(let A of ne)if(A.kind==="link"&&!R[A.id]){let b=A.t.p[A.t.p.length>>1];if(Math.hypot(b.x-l.x,b.z-l.z)<300){Bs(A);return}}let d=-1,f=330;ee.forEach((A,b)=>{let U=Math.hypot(A[0]-l.x,A[1]-l.z);!Kt.has(b)&&U<f&&(f=U,d=b)}),d>=0&&mn(d)}let qr=0,Su=0;function bu(l){if(Fe)return;Su=requestAnimationFrame(bu);let d=Math.min(.05,(l-qr)/1e3||.016);if(qr){let A=(l-qr)/1e3;A<.5&&gn==="ride"&&!we.length&&(Wr=te(Wr,1/Math.max(A,.001),.04),Wr<27?(ao+=A,ao>2.5&&Xr<4&&!Me.has("hold")&&(ao=0,Xr++,Wr=45,Xr===1?gs=1:Xr===2?(Je.shadowMap.enabled=!1,pn.castShadow=!1,h.traverse(b=>{if(b.material)for(let U of[].concat(b.material))U.needsUpdate=!0})):gs*=.75,Je.setPixelRatio(gs),co())):ao=0)}if(qr=l,gn==="map"){lo();return}let f=+Me.get("sp")||1;for(let A=0;A<f;A++)vu(d);lo(),yu(d*Math.min(f,3)),eu(d),Mu(d),Je.render(h,on),(Eu+=d)>.12&&(Eu=0,hu(r("mini")))}let Eu=1,co=()=>{Je.setSize(innerWidth,innerHeight,!1),on.aspect=innerWidth/innerHeight,on.fov=innerHeight>innerWidth?72:56,on.updateProjectionMatrix(),gn==="map"&&ro()};addEventListener("resize",co),co(),r("go").onclick=()=>{if(!Cn){if(r("go").classList.remove("hot"),ke&&ke.stage==="tap"){xn(ke.tap,"",2);return}Rn=Rn?0:1,ue(Rn?"clunk":"brakes"),Oi()}},r("fast").onclick=()=>{Cn||(Or=4,ke&&ke.stage==="tap"||(Rn=1,Oi()),Sc(3))},r("toot").onclick=Mc,r("L").onclick=()=>Hr(0),r("R").onclick=()=>Hr(1),r("tap").onclick=yc,r("c").onpointerdown=l=>{tu(l.clientX,l.clientY)||yc()},r("view").onclick=()=>{Vn=(Vn+1)%3,r("view").textContent=["View","Driver","Sky"][Vn]},r("mapb").onclick=ro,r("mapx").onclick=()=>{r("map").hidden=!0,gn="ride"},r("start").onclick=()=>{r("cover").hidden=!0,gn="ride",Rn=1,Oi(),xn("Explore! Find every place.","",4)};let wu=l=>{let d=l.key,f=n.activeElement;if(d==="Escape"){l.stopPropagation(),gn==="map"?r("mapx").click():ho();return}if(d==="ArrowLeft")Hr(0);else if(d==="ArrowRight")Hr(1);else if(d===" ")f?.tagName!=="BUTTON"&&r("go").click();else if(d==="ArrowUp")r("fast").click();else if(d==="w")Mc();else if(d==="m")gn==="map"?r("mapx").click():ro();else return;(d!==" "||f?.tagName!=="BUTTON")&&l.preventDefault()},Tu=()=>{qr=0};addEventListener("keydown",wu,!0),document.addEventListener("visibilitychange",Tu);let Au=()=>{if(!Fe){Fe=!0,cancelAnimationFrame(Su),Ui(),removeEventListener("resize",co),removeEventListener("keydown",wu,!0),document.removeEventListener("visibilitychange",Tu);try{h.traverse(l=>{l.geometry?.dispose();for(let d of[].concat(l.material||[]))d.map?.dispose(),d.dispose()}),h.environment?.dispose(),Je.dispose(),Je.forceContextLoss()}catch{}e.remove()}},ho=(l="done",d)=>{Au(),Ds=null,ue(l,d)};r("back").onclick=()=>{ue("knock"),ho()},r("home").onclick=()=>{ue("knock"),ho("home")},r("c").addEventListener("webglcontextlost",l=>{l.preventDefault(),Fe||ho("done","no3d")});{let l=gc.legs.findIndex(b=>ne[b.edge].kind==="ring"),d=ne[gc.legs[l].edge],f=d.a===gc.id&&d.la===l?1:0,A=f?d.a:d.b;if(Br(d,f?0:1),Le=13,Le>d.len*.9){Se.length=0;let b=ne.find(U=>U.kind==="ring"&&U.land===0&&U.len>16)||d;Br(b,0),Le=Math.min(b.len*.6,13)}}{let l=Object.keys(jt.friends).filter(d=>!jt.off[d]);l.length||Fr(null);for(let d of l)Fr(+d);for(let d in jt.off)du(+d);mc(),yn.forEach((d,f)=>d.o=7.5+Ur*f)}gn="cover",Hs(),Oi(),su(),mn(0);for(let l=0;l<9;l++)lo();return requestAnimationFrame(bu),s.X={ang:()=>Math.atan2(_s.x,_s.z),pos:()=>Qn[0][0].position.clone(),get st(){return{state:gn,s:Le,sp:hn,want:Rn,ask:Ke&&{n:Ke.n.id,l:Ke.l,w:Ke.w},choice:Un,turn:!!he,haz:ke&&{k:ke.kind,n:ke.name,st:ke.stage,gap:ke.d-Le},land:ja,e:Se.at(-1).e?.id,len:Se.at(-1).len,jobs:we.length,q3:Xr,fps:Wr}},S:jt,N:qt,E:ne,LINKS:Nt,step:l=>{for(let d=0;d<l;d++)vu(1/30),d%6===0&&lo()},pick:Hr,whistle:Mc,tapHaz:yc,WH:sn,heard:qe,takeAt:tu,cam:on,draw(){Je.render(h,on)},render(){yu(.5),eu(.03),Mu(0),Je.render(h,on)},info:()=>Je.info.render,view:l=>{Vn=l},go(l){Rn=l,Oi()},fast(){Or=4},openMap:ro,hold(){gn="hold"},ride(){gn="ride",r("cover").hidden=!0},jump(l,d,f){Se.length=0,he=null,Gs=0,to=0,Br(ne[l],d),Le=f,hn=0,Ac=!0,Cn=null,xc()},get TL(){return Mi},get cars(){return yn.map(l=>l.L)},ends:()=>[Qn[0][0].position.clone(),yn.at(-1).v.position.clone()],at:l=>Si(Le-l,a(0,0,0)).clone(),getOff:pu,getOn:mu,homes:ui,WISH:Fi,addCar(l){jt.friends[l]=1,Fr(l),Ui()}},s.close=Au,s}window.RayExplorer={open(i,t={}){return Ds?.close(),Ds=u1(i,t),!!Ds},close(){Ds?.close(),Ds=null},get now(){return Ds}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
