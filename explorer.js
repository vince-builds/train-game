(()=>{var qp=0,Ru=1,Zp=2;var Zr=1,Jp=2,to=3,Rr=0,Ri=1,Ei=2,ir=0,eo=1,Cu=2,Iu=3,Pu=4,Kp=5;var Jr=100,$p=101,jp=102,Qp=103,tm=104,em=200,nm=201,im=202,sm=203,Lu=204,Nu=205,rm=206,am=207,om=208,lm=209,cm=210,hm=211,fm=212,um=213,dm=214,zc=0,kc=1,Hc=2,Fa=3,Gc=4,Vc=5,Wc=6,Xc=7,yh=0,pm=1,mm=2,Os=0,Du=1,Uu=2,Fu=3,wl=4,Ou=5,Bu=6,zu=7;var ku=300,Kr=301,no=302,vh=303,Mh=304,Oa=1e3,Is=1001,Yc=1002,ni=1003,gm=1004;var Tl=1005;var zi=1006,bh=1007;var sr=1008;var Wi=1009,Hu=1010,Gu=1011,io=1012,Sh=1013,ys=1014,ls=1015,vs=1016,Eh=1017,wh=1018,$r=1020,Vu=35902,Wu=35899,Xu=1021,Yu=1022,Ms=1023,js=1026,rr=1027,Th=1028,Ah=1029,Cr=1030,Rh=1031;var Ch=1033,Al=33776,Rl=33777,Cl=33778,Il=33779,Ih=35840,Ph=35841,Lh=35842,Nh=35843,Dh=36196,Uh=37492,Fh=37496,Oh=37488,Bh=37489,Pl=37490,zh=37491,kh=37808,Hh=37809,Gh=37810,Vh=37811,Wh=37812,Xh=37813,Yh=37814,qh=37815,Zh=37816,Jh=37817,Kh=37818,$h=37819,jh=37820,Qh=37821,tf=36492,ef=36494,nf=36495,sf=36283,rf=36284,Ll=36285,af=36286;var qo=2300,qc=2301,Oc=2302,gu=2303,xu=2400,_u=2401,yu=2402;var xm=3200;var Nl=0,_m=1,ar="",bi="srgb",Zo="srgb-linear",Jo="linear",Un="srgb";var Bc=7680;var ym=519,vm=512,Mm=513,bm=514,qu=515,Sm=516,Em=517,Zu=518,Ju=519,Ku=35044;var $u="300 es",ss=2e3,Ba=2001;function Ag(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ko(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wm(){let i=Ko("canvas");return i.style.display="block",i}var dp={},za=null;function $o(...i){let t="THREE."+i.shift();za?za("log",t,...i):console.log(t,...i)}function Tm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $e(...i){i=Tm(i);let t="THREE."+i.shift();if(za)za("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function je(...i){i=Tm(i);let t="THREE."+i.shift();if(za)za("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Wr(...i){let t=i.join(" ");t in dp||(dp[t]=!0,$e(...i))}function Am(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Rm={[zc]:zc,[Hc]:Wc,[Gc]:Gc,[Fa]:Vc,[kc]:kc,[Wc]:Hc,[Xc]:Xc,[Vc]:Fa},Ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Pi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wf=Math.PI/180,Zc=180/Math.PI;function Ir(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Pi[i&255]+Pi[i>>8&255]+Pi[i>>16&255]+Pi[i>>24&255]+"-"+Pi[t&255]+Pi[t>>8&255]+"-"+Pi[t>>16&15|64]+Pi[t>>24&255]+"-"+Pi[e&63|128]+Pi[e>>8&255]+"-"+Pi[e>>16&255]+Pi[e>>24&255]+Pi[n&255]+Pi[n>>8&255]+Pi[n>>16&255]+Pi[n>>24&255]).toLowerCase()}function pn(i,t,e){return Math.max(t,Math.min(e,i))}function Cg(i,t){return(i%t+t)%t}function Xf(i,t,e){return(1-e)*i+e*t}function Cm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function of(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Im(i,t){if(t.constructor===Float32Array)return i;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Pm(i,t){if(t.constructor===Float32Array)return i;let e=of(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ni=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,c){let f=n[s+0],h=n[s+1],g=n[s+2],v=n[s+3],y=r[a+0],_=r[a+1],w=r[a+2],C=r[a+3];if(v!==C||f!==y||h!==_||g!==w){let b=f*y+h*_+g*w+v*C;b<0&&(y=-y,_=-_,w=-w,C=-C,b=-b);let M=1-c;if(b<.9995){let o=Math.acos(b),P=Math.sin(o);M=Math.sin(M*o)/P,c=Math.sin(c*o)/P,f=f*M+y*c,h=h*M+_*c,g=g*M+w*c,v=v*M+C*c}else{f=f*M+y*c,h=h*M+_*c,g=g*M+w*c,v=v*M+C*c;let o=1/Math.sqrt(f*f+h*h+g*g+v*v);f*=o,h*=o,g*=o,v*=o}}t[e]=f,t[e+1]=h,t[e+2]=g,t[e+3]=v}static multiplyQuaternionsFlat(t,e,n,s,r,a){let c=n[s],f=n[s+1],h=n[s+2],g=n[s+3],v=r[a],y=r[a+1],_=r[a+2],w=r[a+3];return t[e]=c*w+g*v+f*_-h*y,t[e+1]=f*w+g*y+h*v-c*_,t[e+2]=h*w+g*_+c*y-f*v,t[e+3]=g*w-c*v-f*y-h*_,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,c=Math.cos,f=Math.sin,h=c(n/2),g=c(s/2),v=c(r/2),y=f(n/2),_=f(s/2),w=f(r/2);switch(a){case"XYZ":this._x=y*g*v+h*_*w,this._y=h*_*v-y*g*w,this._z=h*g*w+y*_*v,this._w=h*g*v-y*_*w;break;case"YXZ":this._x=y*g*v+h*_*w,this._y=h*_*v-y*g*w,this._z=h*g*w-y*_*v,this._w=h*g*v+y*_*w;break;case"ZXY":this._x=y*g*v-h*_*w,this._y=h*_*v+y*g*w,this._z=h*g*w+y*_*v,this._w=h*g*v-y*_*w;break;case"ZYX":this._x=y*g*v-h*_*w,this._y=h*_*v+y*g*w,this._z=h*g*w-y*_*v,this._w=h*g*v+y*_*w;break;case"YZX":this._x=y*g*v+h*_*w,this._y=h*_*v+y*g*w,this._z=h*g*w-y*_*v,this._w=h*g*v-y*_*w;break;case"XZY":this._x=y*g*v-h*_*w,this._y=h*_*v-y*g*w,this._z=h*g*w+y*_*v,this._w=h*g*v+y*_*w;break;default:$e("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],c=e[5],f=e[9],h=e[2],g=e[6],v=e[10],y=n+c+v;if(y>0){let _=.5/Math.sqrt(y+1);this._w=.25/_,this._x=(g-f)*_,this._y=(r-h)*_,this._z=(a-s)*_}else if(n>c&&n>v){let _=2*Math.sqrt(1+n-c-v);this._w=(g-f)/_,this._x=.25*_,this._y=(s+a)/_,this._z=(r+h)/_}else if(c>v){let _=2*Math.sqrt(1+c-n-v);this._w=(r-h)/_,this._x=(s+a)/_,this._y=.25*_,this._z=(f+g)/_}else{let _=2*Math.sqrt(1+v-n-c);this._w=(a-s)/_,this._x=(r+h)/_,this._y=(f+g)/_,this._z=.25*_}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(pn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=e._x,f=e._y,h=e._z,g=e._w;return this._x=n*g+a*c+s*h-r*f,this._y=s*g+a*f+r*c-n*h,this._z=r*g+a*h+n*f-s*c,this._w=a*g-n*c-s*f-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,a=-a,c=-c);let f=1-e;if(c<.9995){let h=Math.acos(c),g=Math.sin(h);f=Math.sin(f*h)/g,e=Math.sin(e*h)/g,this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+r*e,this._w=this._w*f+a*e,this._onChangeCallback()}else this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+r*e,this._w=this._w*f+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,c=t.z,f=t.w,h=2*(a*s-c*n),g=2*(c*e-r*s),v=2*(r*n-a*e);return this.x=e+f*h+a*v-c*g,this.y=n+f*g+c*h-r*v,this.z=s+f*v+r*g-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,c=e.y,f=e.z;return this.x=s*f-r*c,this.y=r*a-n*f,this.z=n*c-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yf.copy(this).projectOnVector(t),this.sub(Yf)}reflect(t){return this.sub(Yf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(pn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yf=new K,pp=new Ni,tn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,c,f,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,f,h)}set(t,e,n,s,r,a,c,f,h){let g=this.elements;return g[0]=t,g[1]=s,g[2]=c,g[3]=e,g[4]=r,g[5]=f,g[6]=n,g[7]=a,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[3],f=n[6],h=n[1],g=n[4],v=n[7],y=n[2],_=n[5],w=n[8],C=s[0],b=s[3],M=s[6],o=s[1],P=s[4],x=s[7],E=s[2],T=s[5],m=s[8];return r[0]=a*C+c*o+f*E,r[3]=a*b+c*P+f*T,r[6]=a*M+c*x+f*m,r[1]=h*C+g*o+v*E,r[4]=h*b+g*P+v*T,r[7]=h*M+g*x+v*m,r[2]=y*C+_*o+w*E,r[5]=y*b+_*P+w*T,r[8]=y*M+_*x+w*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],f=t[6],h=t[7],g=t[8];return e*a*g-e*c*h-n*r*g+n*c*f+s*r*h-s*a*f}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],f=t[6],h=t[7],g=t[8],v=g*a-c*h,y=c*f-g*r,_=h*r-a*f,w=e*v+n*y+s*_;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/w;return t[0]=v*C,t[1]=(s*h-g*n)*C,t[2]=(c*n-s*a)*C,t[3]=y*C,t[4]=(g*e-s*f)*C,t[5]=(s*r-c*e)*C,t[6]=_*C,t[7]=(n*f-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,c){let f=Math.cos(r),h=Math.sin(r);return this.set(n*f,n*h,-n*(f*a+h*c)+a+t,-s*h,s*f,-s*(-h*a+f*c)+c+e,0,0,1),this}scale(t,e){return Wr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(qf.makeScale(t,e)),this}rotate(t){return Wr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(qf.makeRotation(-t)),this}translate(t,e){return Wr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(qf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},qf=new tn,mp=new tn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new tn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ig(){let i={enabled:!0,workingColorSpace:Zo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Un&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Un&&(s.r=Ua(s.r),s.g=Ua(s.g),s.b=Ua(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ar?Jo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zo]:{primaries:t,whitePoint:n,transfer:Jo,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:bi},outputColorSpaceConfig:{drawingBufferColorSpace:bi}},[bi]:{primaries:t,whitePoint:n,transfer:Un,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:bi}}}),i}var Sn=Ig();function $s(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ua(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var xa,Jc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{xa===void 0&&(xa=Ko("canvas")),xa.width=t.width,xa.height=t.height;let s=xa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=xa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ko("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$s(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($s(e[n]/255)*255):e[n]=$s(e[n]);return{data:e,width:t.width,height:t.height}}else return $e("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pg=0,ka=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pg++}),this.uuid=Ir(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,c=s.length;a<c;a++)s[a].isDataTexture?r.push(Zf(s[a].image)):r.push(Zf(s[a]))}else r=Zf(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Zf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($e("Texture: Unable to serialize Texture."),{})}var Lg=0,Jf=new K,ki=class i extends Ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Is,s=Is,r=zi,a=sr,c=Ms,f=Wi,h=i.DEFAULT_ANISOTROPY,g=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Lg++}),this.uuid=Ir(),this.name="",this.source=new ka(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=f,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Jf).x}get height(){return this.source.getSize(Jf).y}get depth(){return this.source.getSize(Jf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$e(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ku)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Oa:t.x=t.x-Math.floor(t.x);break;case Is:t.x=t.x<0?0:1;break;case Yc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Oa:t.y=t.y-Math.floor(t.y);break;case Is:t.y=t.y<0?0:1;break;case Yc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ki.DEFAULT_IMAGE=null;ki.DEFAULT_MAPPING=ku;ki.DEFAULT_ANISOTROPY=1;var Zn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,f=t.elements,h=f[0],g=f[4],v=f[8],y=f[1],_=f[5],w=f[9],C=f[2],b=f[6],M=f[10];if(Math.abs(g-y)<.01&&Math.abs(v-C)<.01&&Math.abs(w-b)<.01){if(Math.abs(g+y)<.1&&Math.abs(v+C)<.1&&Math.abs(w+b)<.1&&Math.abs(h+_+M-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,x=(_+1)/2,E=(M+1)/2,T=(g+y)/4,m=(v+C)/4,N=(w+b)/4;return P>x&&P>E?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=T/n,r=m/n):x>E?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=N/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=m/r,s=N/r),this.set(n,s,r,e),this}let o=Math.sqrt((b-w)*(b-w)+(v-C)*(v-C)+(y-g)*(y-g));return Math.abs(o)<.001&&(o=1),this.x=(b-w)/o,this.y=(v-C)/o,this.z=(y-g)/o,this.w=Math.acos((h+_+M-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=pn(this.x,t.x,e.x),this.y=pn(this.y,t.y,e.y),this.z=pn(this.z,t.z,e.z),this.w=pn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=pn(this.x,t,e),this.y=pn(this.y,t,e),this.z=pn(this.z,t,e),this.w=pn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(pn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kc=class extends Ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Zn(0,0,t,e),this.scissorTest=!1,this.viewport=new Zn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ki({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:zi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ka(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Di=class extends Kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jo=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var $c=class extends ki{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ni,this.minFilter=ni,this.wrapR=Is,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Cn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,c,f,h,g,v,y,_,w,C,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,c,f,h,g,v,y,_,w,C,b)}set(t,e,n,s,r,a,c,f,h,g,v,y,_,w,C,b){let M=this.elements;return M[0]=t,M[4]=e,M[8]=n,M[12]=s,M[1]=r,M[5]=a,M[9]=c,M[13]=f,M[2]=h,M[6]=g,M[10]=v,M[14]=y,M[3]=_,M[7]=w,M[11]=C,M[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/_a.setFromMatrixColumn(t,0).length(),r=1/_a.setFromMatrixColumn(t,1).length(),a=1/_a.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),c=Math.sin(n),f=Math.cos(s),h=Math.sin(s),g=Math.cos(r),v=Math.sin(r);if(t.order==="XYZ"){let y=a*g,_=a*v,w=c*g,C=c*v;e[0]=f*g,e[4]=-f*v,e[8]=h,e[1]=_+w*h,e[5]=y-C*h,e[9]=-c*f,e[2]=C-y*h,e[6]=w+_*h,e[10]=a*f}else if(t.order==="YXZ"){let y=f*g,_=f*v,w=h*g,C=h*v;e[0]=y+C*c,e[4]=w*c-_,e[8]=a*h,e[1]=a*v,e[5]=a*g,e[9]=-c,e[2]=_*c-w,e[6]=C+y*c,e[10]=a*f}else if(t.order==="ZXY"){let y=f*g,_=f*v,w=h*g,C=h*v;e[0]=y-C*c,e[4]=-a*v,e[8]=w+_*c,e[1]=_+w*c,e[5]=a*g,e[9]=C-y*c,e[2]=-a*h,e[6]=c,e[10]=a*f}else if(t.order==="ZYX"){let y=a*g,_=a*v,w=c*g,C=c*v;e[0]=f*g,e[4]=w*h-_,e[8]=y*h+C,e[1]=f*v,e[5]=C*h+y,e[9]=_*h-w,e[2]=-h,e[6]=c*f,e[10]=a*f}else if(t.order==="YZX"){let y=a*f,_=a*h,w=c*f,C=c*h;e[0]=f*g,e[4]=C-y*v,e[8]=w*v+_,e[1]=v,e[5]=a*g,e[9]=-c*g,e[2]=-h*g,e[6]=_*v+w,e[10]=y-C*v}else if(t.order==="XZY"){let y=a*f,_=a*h,w=c*f,C=c*h;e[0]=f*g,e[4]=-v,e[8]=h*g,e[1]=y*v+C,e[5]=a*g,e[9]=_*v-w,e[2]=w*v-_,e[6]=c*g,e[10]=C*v+y}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Ng,t,Dg)}lookAt(t,e,n){let s=this.elements;return Ji.subVectors(t,e),Ji.lengthSq()===0&&(Ji.z=1),Ji.normalize(),xr.crossVectors(n,Ji),xr.lengthSq()===0&&(Math.abs(n.z)===1?Ji.x+=1e-4:Ji.z+=1e-4,Ji.normalize(),xr.crossVectors(n,Ji)),xr.normalize(),fc.crossVectors(Ji,xr),s[0]=xr.x,s[4]=fc.x,s[8]=Ji.x,s[1]=xr.y,s[5]=fc.y,s[9]=Ji.y,s[2]=xr.z,s[6]=fc.z,s[10]=Ji.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],c=n[4],f=n[8],h=n[12],g=n[1],v=n[5],y=n[9],_=n[13],w=n[2],C=n[6],b=n[10],M=n[14],o=n[3],P=n[7],x=n[11],E=n[15],T=s[0],m=s[4],N=s[8],Q=s[12],V=s[1],Y=s[5],st=s[9],_t=s[13],q=s[2],ut=s[6],Mt=s[10],dt=s[14],Yt=s[3],yt=s[7],St=s[11],zt=s[15];return r[0]=a*T+c*V+f*q+h*Yt,r[4]=a*m+c*Y+f*ut+h*yt,r[8]=a*N+c*st+f*Mt+h*St,r[12]=a*Q+c*_t+f*dt+h*zt,r[1]=g*T+v*V+y*q+_*Yt,r[5]=g*m+v*Y+y*ut+_*yt,r[9]=g*N+v*st+y*Mt+_*St,r[13]=g*Q+v*_t+y*dt+_*zt,r[2]=w*T+C*V+b*q+M*Yt,r[6]=w*m+C*Y+b*ut+M*yt,r[10]=w*N+C*st+b*Mt+M*St,r[14]=w*Q+C*_t+b*dt+M*zt,r[3]=o*T+P*V+x*q+E*Yt,r[7]=o*m+P*Y+x*ut+E*yt,r[11]=o*N+P*st+x*Mt+E*St,r[15]=o*Q+P*_t+x*dt+E*zt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],c=t[5],f=t[9],h=t[13],g=t[2],v=t[6],y=t[10],_=t[14],w=t[3],C=t[7],b=t[11],M=t[15],o=f*_-h*y,P=c*_-h*v,x=c*y-f*v,E=a*_-h*g,T=a*y-f*g,m=a*v-c*g;return e*(C*o-b*P+M*x)-n*(w*o-b*E+M*T)+s*(w*P-C*E+M*m)-r*(w*x-C*T+b*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],c=t[9],f=t[2],h=t[6],g=t[10];return e*(a*g-c*h)-n*(r*g-c*f)+s*(r*h-a*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],c=t[5],f=t[6],h=t[7],g=t[8],v=t[9],y=t[10],_=t[11],w=t[12],C=t[13],b=t[14],M=t[15],o=e*c-n*a,P=e*f-s*a,x=e*h-r*a,E=n*f-s*c,T=n*h-r*c,m=s*h-r*f,N=g*C-v*w,Q=g*b-y*w,V=g*M-_*w,Y=v*b-y*C,st=v*M-_*C,_t=y*M-_*b,q=o*_t-P*st+x*Y+E*V-T*Q+m*N;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ut=1/q;return t[0]=(c*_t-f*st+h*Y)*ut,t[1]=(s*st-n*_t-r*Y)*ut,t[2]=(C*m-b*T+M*E)*ut,t[3]=(y*T-v*m-_*E)*ut,t[4]=(f*V-a*_t-h*Q)*ut,t[5]=(e*_t-s*V+r*Q)*ut,t[6]=(b*x-w*m-M*P)*ut,t[7]=(g*m-y*x+_*P)*ut,t[8]=(a*st-c*V+h*N)*ut,t[9]=(n*V-e*st-r*N)*ut,t[10]=(w*T-C*x+M*o)*ut,t[11]=(v*x-g*T-_*o)*ut,t[12]=(c*Q-a*Y-f*N)*ut,t[13]=(e*Y-n*Q+s*N)*ut,t[14]=(C*P-w*E-b*o)*ut,t[15]=(g*E-v*P+y*o)*ut,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,c=t.y,f=t.z,h=r*a,g=r*c;return this.set(h*a+n,h*c-s*f,h*f+s*c,0,h*c+s*f,g*c+n,g*f-s*a,0,h*f-s*c,g*f+s*a,r*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,c=e._z,f=e._w,h=r+r,g=a+a,v=c+c,y=r*h,_=r*g,w=r*v,C=a*g,b=a*v,M=c*v,o=f*h,P=f*g,x=f*v,E=n.x,T=n.y,m=n.z;return s[0]=(1-(C+M))*E,s[1]=(_+x)*E,s[2]=(w-P)*E,s[3]=0,s[4]=(_-x)*T,s[5]=(1-(y+M))*T,s[6]=(b+o)*T,s[7]=0,s[8]=(w+P)*m,s[9]=(b-o)*m,s[10]=(1-(y+C))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=_a.set(s[0],s[1],s[2]).length(),c=_a.set(s[4],s[5],s[6]).length(),f=_a.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ms.copy(this);let h=1/a,g=1/c,v=1/f;return ms.elements[0]*=h,ms.elements[1]*=h,ms.elements[2]*=h,ms.elements[4]*=g,ms.elements[5]*=g,ms.elements[6]*=g,ms.elements[8]*=v,ms.elements[9]*=v,ms.elements[10]*=v,e.setFromRotationMatrix(ms),n.x=a,n.y=c,n.z=f,this}makePerspective(t,e,n,s,r,a,c=ss,f=!1){let h=this.elements,g=2*r/(e-t),v=2*r/(n-s),y=(e+t)/(e-t),_=(n+s)/(n-s),w,C;if(f)w=r/(a-r),C=a*r/(a-r);else if(c===ss)w=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(c===Ba)w=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=y,h[12]=0,h[1]=0,h[5]=v,h[9]=_,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,c=ss,f=!1){let h=this.elements,g=2/(e-t),v=2/(n-s),y=-(e+t)/(e-t),_=-(n+s)/(n-s),w,C;if(f)w=1/(a-r),C=a/(a-r);else if(c===ss)w=-2/(a-r),C=-(a+r)/(a-r);else if(c===Ba)w=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=0,h[12]=y,h[1]=0,h[5]=v,h[9]=0,h[13]=_,h[2]=0,h[6]=0,h[10]=w,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},_a=new K,ms=new Cn,Ng=new K(0,0,0),Dg=new K(1,1,1),xr=new K,fc=new K,Ji=new K,xp=new Cn,_p=new Ni,rs=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],c=s[8],f=s[1],h=s[5],g=s[9],v=s[2],y=s[6],_=s[10];switch(e){case"XYZ":this._y=Math.asin(pn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,_),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(y,h),this._z=0);break;case"YXZ":this._x=Math.asin(-pn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(c,_),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-v,r),this._z=0);break;case"ZXY":this._x=Math.asin(pn(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-v,_),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-pn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(y,_),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(pn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-v,r)):(this._x=0,this._y=Math.atan2(c,_));break;case"XZY":this._z=Math.asin(-pn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(y,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-g,_),this._y=0);break;default:$e("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return _p.setFromEuler(this),this.setFromQuaternion(_p,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rs.DEFAULT_ORDER="XYZ";var Qo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ug=0,yp=new K,ya=new Ni,Xs=new Cn,uc=new K,Uo=new K,Fg=new K,Og=new Ni,vp=new K(1,0,0),Mp=new K(0,1,0),bp=new K(0,0,1),Sp={type:"added"},Bg={type:"removed"},va={type:"childadded",child:null},Kf={type:"childremoved",child:null},pi=class i extends Ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ug++}),this.uuid=Ir(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new rs,n=new Ni,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Cn},normalMatrix:{value:new tn}}),this.matrix=new Cn,this.matrixWorld=new Cn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.multiply(ya),this}rotateOnWorldAxis(t,e){return ya.setFromAxisAngle(t,e),this.quaternion.premultiply(ya),this}rotateX(t){return this.rotateOnAxis(vp,t)}rotateY(t){return this.rotateOnAxis(Mp,t)}rotateZ(t){return this.rotateOnAxis(bp,t)}translateOnAxis(t,e){return yp.copy(t).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vp,t)}translateY(t){return this.translateOnAxis(Mp,t)}translateZ(t){return this.translateOnAxis(bp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xs.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?uc.copy(t):uc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Uo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xs.lookAt(Uo,uc,this.up):Xs.lookAt(uc,Uo,this.up),this.quaternion.setFromRotationMatrix(Xs),s&&(Xs.extractRotation(s.matrixWorld),ya.setFromRotationMatrix(Xs),this.quaternion.premultiply(ya.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(je("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sp),va.child=t,this.dispatchEvent(va),va.child=null):je("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bg),Kf.child=t,this.dispatchEvent(Kf),Kf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xs.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xs.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xs),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sp),va.child=t,this.dispatchEvent(va),va.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,t,Fg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Uo,Og,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,c=r.length;a<c;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let f=c.shapes;if(Array.isArray(f))for(let h=0,g=f.length;h<g;h++){let v=f[h];r(t.shapes,v)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let f=0,h=this.material.length;f<h;f++)c.push(r(t.materials,this.material[f]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let f=this.animations[c];s.animations.push(r(t.animations,f))}}if(e){let c=a(t.geometries),f=a(t.materials),h=a(t.textures),g=a(t.images),v=a(t.shapes),y=a(t.skeletons),_=a(t.animations),w=a(t.nodes);c.length>0&&(n.geometries=c),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),g.length>0&&(n.images=g),v.length>0&&(n.shapes=v),y.length>0&&(n.skeletons=y),_.length>0&&(n.animations=_),w.length>0&&(n.nodes=w)}return n.object=s,n;function a(c){let f=[];for(let h in c){let g=c[h];delete g.metadata,f.push(g)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pi.DEFAULT_UP=new K(0,1,0);pi.DEFAULT_MATRIX_AUTO_UPDATE=!0;pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=class extends pi{constructor(){super(),this.isGroup=!0,this.type="Group"}},zg={type:"move"},Ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,c=this._targetRay,f=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let b=e.getJointPose(C,n),M=this._getHandJoint(h,C);b!==null&&(M.matrix.fromArray(b.transform.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale),M.matrixWorldNeedsUpdate=!0,M.jointRadius=b.radius),M.visible=b!==null}let g=h.joints["index-finger-tip"],v=h.joints["thumb-tip"],y=g.position.distanceTo(v.position),_=.02,w=.005;h.inputState.pinching&&y>_+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&y<=_-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(zg)))}return c!==null&&(c.visible=s!==null),f!==null&&(f.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},dc={h:0,s:0,l:0};function $f(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Oe=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Sn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Sn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Sn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Sn.workingColorSpace){if(t=Cg(t,1),e=pn(e,0,1),n=pn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=$f(a,r,t+1/3),this.g=$f(a,r,t),this.b=$f(a,r,t-1/3)}return Sn.colorSpaceToWorking(this,s),this}setStyle(t,e=bi){function n(r){r!==void 0&&parseFloat(r)<1&&$e("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],c=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$e("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$e("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=bi){let n=Lm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$e("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$s(t.r),this.g=$s(t.g),this.b=$s(t.b),this}copyLinearToSRGB(t){return this.r=Ua(t.r),this.g=Ua(t.g),this.b=Ua(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=bi){return Sn.workingToColorSpace(Li.copy(this),t),Math.round(pn(Li.r*255,0,255))*65536+Math.round(pn(Li.g*255,0,255))*256+Math.round(pn(Li.b*255,0,255))}getHexString(t=bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Sn.workingColorSpace){Sn.workingToColorSpace(Li.copy(this),e);let n=Li.r,s=Li.g,r=Li.b,a=Math.max(n,s,r),c=Math.min(n,s,r),f,h,g=(c+a)/2;if(c===a)f=0,h=0;else{let v=a-c;switch(h=g<=.5?v/(a+c):v/(2-a-c),a){case n:f=(s-r)/v+(s<r?6:0);break;case s:f=(r-n)/v+2;break;case r:f=(n-s)/v+4;break}f/=6}return t.h=f,t.s=h,t.l=g,t}getRGB(t,e=Sn.workingColorSpace){return Sn.workingToColorSpace(Li.copy(this),e),t.r=Li.r,t.g=Li.g,t.b=Li.b,t}getStyle(t=bi){Sn.workingToColorSpace(Li.copy(this),t);let e=Li.r,n=Li.g,s=Li.b;return t!==bi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_r),this.setHSL(_r.h+t,_r.s+e,_r.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_r),t.getHSL(dc);let n=Xf(_r.h,dc.h,e),s=Xf(_r.s,dc.s,e),r=Xf(_r.l,dc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Li=new Oe;Oe.NAMES=Lm;var tl=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Oe(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends pi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rs,this.environmentIntensity=1,this.environmentRotation=new rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},gs=new K,Ys=new K,jf=new K,qs=new K,Ma=new K,ba=new K,Ep=new K,Qf=new K,tu=new K,eu=new K,nu=new Zn,iu=new Zn,su=new Zn,Ks=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gs.subVectors(t,e),s.cross(gs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gs.subVectors(s,e),Ys.subVectors(n,e),jf.subVectors(t,e);let a=gs.dot(gs),c=gs.dot(Ys),f=gs.dot(jf),h=Ys.dot(Ys),g=Ys.dot(jf),v=a*h-c*c;if(v===0)return r.set(0,0,0),null;let y=1/v,_=(h*f-c*g)*y,w=(a*g-c*f)*y;return r.set(1-_-w,w,_)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qs)===null?!1:qs.x>=0&&qs.y>=0&&qs.x+qs.y<=1}static getInterpolation(t,e,n,s,r,a,c,f){return this.getBarycoord(t,e,n,s,qs)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,qs.x),f.addScaledVector(a,qs.y),f.addScaledVector(c,qs.z),f)}static getInterpolatedAttribute(t,e,n,s,r,a){return nu.setScalar(0),iu.setScalar(0),su.setScalar(0),nu.fromBufferAttribute(t,e),iu.fromBufferAttribute(t,n),su.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nu,r.x),a.addScaledVector(iu,r.y),a.addScaledVector(su,r.z),a}static isFrontFacing(t,e,n,s){return gs.subVectors(n,e),Ys.subVectors(t,e),gs.cross(Ys).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gs.subVectors(this.c,this.b),Ys.subVectors(this.a,this.b),gs.cross(Ys).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,c;Ma.subVectors(s,n),ba.subVectors(r,n),Qf.subVectors(t,n);let f=Ma.dot(Qf),h=ba.dot(Qf);if(f<=0&&h<=0)return e.copy(n);tu.subVectors(t,s);let g=Ma.dot(tu),v=ba.dot(tu);if(g>=0&&v<=g)return e.copy(s);let y=f*v-g*h;if(y<=0&&f>=0&&g<=0&&f-g>0)return a=f/(f-g),e.copy(n).addScaledVector(Ma,a);eu.subVectors(t,r);let _=Ma.dot(eu),w=ba.dot(eu);if(w>=0&&_<=w)return e.copy(r);let C=_*h-f*w;if(C<=0&&h>=0&&w<=0)return c=h/(h-w),e.copy(n).addScaledVector(ba,c);let b=g*w-_*v;if(b<=0&&v-g>=0&&_-w>=0)return Ep.subVectors(r,s),c=(v-g)/(v-g+(_-w)),e.copy(s).addScaledVector(Ep,c);let M=1/(b+C+y);return a=C*M,c=y*M,e.copy(n).addScaledVector(Ma,a).addScaledVector(ba,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},as=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(xs.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(xs.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=xs.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,c=r.count;a<c;a++)t.isMesh===!0?t.getVertexPosition(a,xs):xs.fromBufferAttribute(r,a),xs.applyMatrix4(t.matrixWorld),this.expandByPoint(xs);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),pc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pc.copy(n.boundingBox)),pc.applyMatrix4(t.matrixWorld),this.union(pc)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,xs),xs.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fo),mc.subVectors(this.max,Fo),Sa.subVectors(t.a,Fo),Ea.subVectors(t.b,Fo),wa.subVectors(t.c,Fo),yr.subVectors(Ea,Sa),vr.subVectors(wa,Ea),kr.subVectors(Sa,wa);let e=[0,-yr.z,yr.y,0,-vr.z,vr.y,0,-kr.z,kr.y,yr.z,0,-yr.x,vr.z,0,-vr.x,kr.z,0,-kr.x,-yr.y,yr.x,0,-vr.y,vr.x,0,-kr.y,kr.x,0];return!ru(e,Sa,Ea,wa,mc)||(e=[1,0,0,0,1,0,0,0,1],!ru(e,Sa,Ea,wa,mc))?!1:(gc.crossVectors(yr,vr),e=[gc.x,gc.y,gc.z],ru(e,Sa,Ea,wa,mc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,xs).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(xs).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Zs=[new K,new K,new K,new K,new K,new K,new K,new K],xs=new K,pc=new as,Sa=new K,Ea=new K,wa=new K,yr=new K,vr=new K,kr=new K,Fo=new K,mc=new K,gc=new K,Hr=new K;function ru(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Hr.fromArray(i,r);let c=s.x*Math.abs(Hr.x)+s.y*Math.abs(Hr.y)+s.z*Math.abs(Hr.z),f=t.dot(Hr),h=e.dot(Hr),g=n.dot(Hr);if(Math.max(-Math.max(f,h,g),Math.min(f,h,g))>c)return!1}return!0}var li=new K,xc=new Gt,kg=0,Si=class extends Ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ku,this.updateRanges=[],this.gpuType=ls,this.version=0,this._normalizationScale=t!==void 0?of(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)xc.fromBufferAttribute(this,e),xc.applyMatrix3(t),this.setXY(e,xc.x,xc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix3(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyMatrix4(t),this.setXYZ(e,li.x,li.y,li.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.applyNormalMatrix(t),this.setXYZ(e,li.x,li.y,li.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)li.fromBufferAttribute(this,e),li.transformDirection(t),this.setXYZ(e,li.x,li.y,li.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Im(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pm(t,this.array)}};var el=class extends Si{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var nl=class extends Si{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var fn=class extends Si{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hg=new as,Oo=new K,au=new K,Sr=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Oo.subVectors(t,this.center);let e=Oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(au.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Oo.copy(t.center).add(au)),this.expandByPoint(Oo.copy(t.center).sub(au))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Gg=0,is=new Cn,ou=new pi,Ta=new K,Ki=new as,Bo=new as,Mi=new K,Qn=class i extends Ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gg++}),this.uuid=Ir(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ag(t)?nl:el)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new tn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return is.makeRotationFromQuaternion(t),this.applyMatrix4(is),this}rotateX(t){return is.makeRotationX(t),this.applyMatrix4(is),this}rotateY(t){return is.makeRotationY(t),this.applyMatrix4(is),this}rotateZ(t){return is.makeRotationZ(t),this.applyMatrix4(is),this}translate(t,e,n){return is.makeTranslation(t,e,n),this.applyMatrix4(is),this}scale(t,e,n){return is.makeScale(t,e,n),this.applyMatrix4(is),this}lookAt(t){return ou.lookAt(t),ou.updateMatrix(),this.applyMatrix4(ou.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ta).negate(),this.translate(Ta.x,Ta.y,Ta.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$e("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ki.setFromBufferAttribute(r),this.morphTargetsRelative?(Mi.addVectors(this.boundingBox.min,Ki.min),this.boundingBox.expandByPoint(Mi),Mi.addVectors(this.boundingBox.max,Ki.max),this.boundingBox.expandByPoint(Mi)):(this.boundingBox.expandByPoint(Ki.min),this.boundingBox.expandByPoint(Ki.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Sr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(Ki.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let c=e[r];Bo.setFromBufferAttribute(c),this.morphTargetsRelative?(Mi.addVectors(Ki.min,Bo.min),Ki.expandByPoint(Mi),Mi.addVectors(Ki.max,Bo.max),Ki.expandByPoint(Mi)):(Ki.expandByPoint(Bo.min),Ki.expandByPoint(Bo.max))}Ki.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Mi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Mi));if(e)for(let r=0,a=e.length;r<a;r++){let c=e[r],f=this.morphTargetsRelative;for(let h=0,g=c.count;h<g;h++)Mi.fromBufferAttribute(c,h),f&&(Ta.fromBufferAttribute(t,h),Mi.add(Ta)),s=Math.max(s,n.distanceToSquared(Mi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Si(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let c=[],f=[],h=new Uint8Array(n.count);for(let Q=0;Q<n.count;Q++)c[Q]=new K,f[Q]=new K;let g=new K,v=new K,y=new K,_=new Gt,w=new Gt,C=new Gt,b=new K,M=new K;function o(Q,V,Y){h[Q]=h[V]=h[Y]=1,g.fromBufferAttribute(n,Q),v.fromBufferAttribute(n,V),y.fromBufferAttribute(n,Y),_.fromBufferAttribute(r,Q),w.fromBufferAttribute(r,V),C.fromBufferAttribute(r,Y),v.sub(g),y.sub(g),w.sub(_),C.sub(_);let st=1/(w.x*C.y-C.x*w.y);isFinite(st)&&(b.copy(v).multiplyScalar(C.y).addScaledVector(y,-w.y).multiplyScalar(st),M.copy(y).multiplyScalar(w.x).addScaledVector(v,-C.x).multiplyScalar(st),c[Q].add(b),c[V].add(b),c[Y].add(b),f[Q].add(M),f[V].add(M),f[Y].add(M))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let Q=0,V=P.length;Q<V;++Q){let Y=P[Q],st=Y.start,_t=Y.count;for(let q=st,ut=st+_t;q<ut;q+=3)o(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let x=new K,E=new K,T=new K,m=new K;function N(Q){T.fromBufferAttribute(s,Q),m.copy(T);let V=c[Q];x.copy(V),x.sub(T.multiplyScalar(T.dot(V))).normalize(),E.crossVectors(m,V);let st=E.dot(f[Q])<0?-1:1;a.setXYZW(Q,x.x,x.y,x.z,st)}for(let Q=0,V=n.count;Q<V;++Q)h[Q]&&N(Q);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Si(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let y=0,_=n.count;y<_;y++)n.setXYZ(y,0,0,0);let s=new K,r=new K,a=new K,c=new K,f=new K,h=new K,g=new K,v=new K;if(t)for(let y=0,_=t.count;y<_;y+=3){let w=t.getX(y+0),C=t.getX(y+1),b=t.getX(y+2);s.fromBufferAttribute(e,w),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,b),g.subVectors(a,r),v.subVectors(s,r),g.cross(v),c.fromBufferAttribute(n,w),f.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),c.add(g),f.add(g),h.add(g),n.setXYZ(w,c.x,c.y,c.z),n.setXYZ(C,f.x,f.y,f.z),n.setXYZ(b,h.x,h.y,h.z)}else for(let y=0,_=e.count;y<_;y+=3)s.fromBufferAttribute(e,y+0),r.fromBufferAttribute(e,y+1),a.fromBufferAttribute(e,y+2),g.subVectors(a,r),v.subVectors(s,r),g.cross(v),n.setXYZ(y+0,g.x,g.y,g.z),n.setXYZ(y+1,g.x,g.y,g.z),n.setXYZ(y+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Mi.fromBufferAttribute(t,e),Mi.normalize(),t.setXYZ(e,Mi.x,Mi.y,Mi.z)}toNonIndexed(){function t(c,f){let h=c.array,g=c.itemSize,v=c.normalized,y=new h.constructor(f.length*g),_=0,w=0;for(let C=0,b=f.length;C<b;C++){c.isInterleavedBufferAttribute?_=f[C]*c.data.stride+c.offset:_=f[C]*g;for(let M=0;M<g;M++)y[w++]=h[_++]}return new Si(y,g,v)}if(this.index===null)return $e("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let f=s[c],h=t(f,n);e.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let f=[],h=r[c];for(let g=0,v=h.length;g<v;g++){let y=h[g],_=t(y,n);f.push(_)}e.morphAttributes[c]=f}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let h in f)f[h]!==void 0&&(t[h]=f[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let h=n[f];t.data.attributes[f]=h.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let h=this.morphAttributes[f],g=[];for(let v=0,y=h.length;v<y;v++){let _=h[v];g.push(_.toJSON(t.data))}g.length>0&&(s[f]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let g=s[h];this.setAttribute(h,g.clone(e))}let r=t.morphAttributes;for(let h in r){let g=[],v=r[h];for(let y=0,_=v.length;y<_;y++)g.push(v[y].clone(e));this.morphAttributes[h]=g}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,g=a.length;h<g;h++){let v=a[h];this.addGroup(v.start,v.count,v.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},il=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ku,this.updateRanges=[],this.version=0,this.uuid=Ir()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=wp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function wp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ir()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Bi=new K,Ga=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?of(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Bi.fromBufferAttribute(this,e),Bi.applyMatrix4(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Bi.fromBufferAttribute(this,e),Bi.applyNormalMatrix(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Bi.fromBufferAttribute(this,e),Bi.transformDirection(t),this.setXYZ(e,Bi.x,Bi.y,Bi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){$o("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Si(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){$o("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Im(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Pm(t,this.data.array)}},lu=new K,Vg=new K,Wg=new tn,_s=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=lu.subVectors(n,e).cross(Vg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(lu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wg.getNormalMatrix(t),s=this.coplanarPoint(lu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xg=0,Ns=class extends Ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Ir(),this.name="",this.type="Material",this.blending=eo,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Lu,this.blendDst=Nu,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Fa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ym,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bc,this.stencilZFail=Bc,this.stencilZPass=Bc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$e(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$e(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let c in r){let f=r[c];delete f.metadata,a.push(f)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _s().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Va=class extends Ns{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Aa,zo=new K,Ra=new K,Ca=new K,Ia=new Gt,ko=new Gt,Nm=new Cn,_c=new K,Ho=new K,yc=new K,Tp=new Gt,cu=new Gt,Ap=new Gt,Wa=class extends pi{constructor(t=new Va){if(super(),this.isSprite=!0,this.type="Sprite",Aa===void 0){Aa=new Qn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new il(e,5);Aa.setIndex([0,1,2,0,2,3]),Aa.setAttribute("position",new Ga(n,3,0,!1)),Aa.setAttribute("uv",new Ga(n,2,3,!1))}this.geometry=Aa,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ra.setFromMatrixScale(this.matrixWorld),Nm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ca.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ra.multiplyScalar(-Ca.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;vc(_c.set(-.5,-.5,0),Ca,a,Ra,s,r),vc(Ho.set(.5,-.5,0),Ca,a,Ra,s,r),vc(yc.set(.5,.5,0),Ca,a,Ra,s,r),Tp.set(0,0),cu.set(1,0),Ap.set(1,1);let c=t.ray.intersectTriangle(_c,Ho,yc,!1,zo);if(c===null&&(vc(Ho.set(-.5,.5,0),Ca,a,Ra,s,r),cu.set(0,1),c=t.ray.intersectTriangle(_c,yc,Ho,!1,zo),c===null))return;let f=t.ray.origin.distanceTo(zo);f<t.near||f>t.far||e.push({distance:f,point:zo.clone(),uv:Ks.getInterpolation(zo,_c,Ho,yc,Tp,cu,Ap,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function vc(i,t,e,n,s,r){Ia.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ko.x=r*Ia.x-s*Ia.y,ko.y=s*Ia.x+r*Ia.y):ko.copy(Ia),i.copy(t),i.x+=ko.x,i.y+=ko.y,i.applyMatrix4(Nm)}var Js=new K,hu=new K,Mc=new K,bc=new K,jc=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Js)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Js.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Js.copy(this.origin).addScaledVector(this.direction,e),Js.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){hu.copy(t).add(e).multiplyScalar(.5),Mc.copy(e).sub(t).normalize(),bc.copy(this.origin).sub(hu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Mc),c=bc.dot(this.direction),f=-bc.dot(Mc),h=bc.lengthSq(),g=Math.abs(1-a*a),v,y,_,w;if(g>0)if(v=a*f-c,y=a*c-f,w=r*g,v>=0)if(y>=-w)if(y<=w){let C=1/g;v*=C,y*=C,_=v*(v+a*y+2*c)+y*(a*v+y+2*f)+h}else y=r,v=Math.max(0,-(a*y+c)),_=-v*v+y*(y+2*f)+h;else y=-r,v=Math.max(0,-(a*y+c)),_=-v*v+y*(y+2*f)+h;else y<=-w?(v=Math.max(0,-(-a*r+c)),y=v>0?-r:Math.min(Math.max(-r,-f),r),_=-v*v+y*(y+2*f)+h):y<=w?(v=0,y=Math.min(Math.max(-r,-f),r),_=y*(y+2*f)+h):(v=Math.max(0,-(a*r+c)),y=v>0?r:Math.min(Math.max(-r,-f),r),_=-v*v+y*(y+2*f)+h);else y=a>0?-r:r,v=Math.max(0,-(a*y+c)),_=-v*v+y*(y+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,v),s&&s.copy(hu).addScaledVector(Mc,y),_}intersectSphere(t,e){if(t.radius<0)return null;Js.subVectors(t.center,this.origin);let n=Js.dot(this.direction),s=Js.dot(Js)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),c=n-a,f=n+a;return f<0?null:c<0?this.at(f,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,c,f,h=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,y=this.origin;return h>=0?(n=(t.min.x-y.x)*h,s=(t.max.x-y.x)*h):(n=(t.max.x-y.x)*h,s=(t.min.x-y.x)*h),g>=0?(r=(t.min.y-y.y)*g,a=(t.max.y-y.y)*g):(r=(t.max.y-y.y)*g,a=(t.min.y-y.y)*g),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),v>=0?(c=(t.min.z-y.z)*v,f=(t.max.z-y.z)*v):(c=(t.max.z-y.z)*v,f=(t.min.z-y.z)*v),n>f||c>s)||((c>n||n!==n)&&(n=c),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Js)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,c=this.direction,f=c.x,h=c.y,g=c.z,v=t.x-a.x,y=t.y-a.y,_=t.z-a.z,w=e.x-a.x,C=e.y-a.y,b=e.z-a.z,M=n.x-a.x,o=n.y-a.y,P=n.z-a.z,x=Math.abs(f),E=Math.abs(h),T=Math.abs(g),m,N,Q,V,Y,st,_t,q,ut,Mt,dt,Yt;if(x>=E&&x>=T?(Q=f,st=v,ut=w,Yt=M,f>=0?(m=h,N=g,V=y,Y=_,_t=C,q=b,Mt=o,dt=P):(m=g,N=h,V=_,Y=y,_t=b,q=C,Mt=P,dt=o)):E>=T?(Q=h,st=y,ut=C,Yt=o,h>=0?(m=g,N=f,V=_,Y=v,_t=b,q=w,Mt=P,dt=M):(m=f,N=g,V=v,Y=_,_t=w,q=b,Mt=M,dt=P)):(Q=g,st=_,ut=b,Yt=P,g>=0?(m=f,N=h,V=v,Y=y,_t=w,q=C,Mt=M,dt=o):(m=h,N=f,V=y,Y=v,_t=C,q=w,Mt=o,dt=M)),Q===0)return null;let yt=m/Q,St=N/Q,zt=1/Q,Ee=V-yt*st,ze=Y-St*st,Ct=_t-yt*ut,he=q-St*ut,Ht=Mt-yt*Yt,Ge=dt-St*Yt,qt=Ht*he-Ge*Ct,Le=Ee*Ge-ze*Ht,Fn=Ct*ze-he*Ee;if(s){if(qt<0||Le<0||Fn<0)return null}else if((qt<0||Le<0||Fn<0)&&(qt>0||Le>0||Fn>0))return null;let Be=qt+Le+Fn;if(Be===0)return null;let un=zt*(qt*st+Le*ut+Fn*Yt);return(Be>0?un<0:un>0)?null:this.at(un/Be,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ds=class extends Ns{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=yh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Rp=new Cn,Gr=new jc,Sc=new Sr,Cp=new K,Ec=new K,wc=new K,Tc=new K,fu=new K,Ac=new K,Ip=new K,Rc=new K,En=class extends pi{constructor(t=new Qn,e=new Ds){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Ac.set(0,0,0);for(let f=0,h=r.length;f<h;f++){let g=c[f],v=r[f];g!==0&&(fu.fromBufferAttribute(v,t),a?Ac.addScaledVector(fu,g):Ac.addScaledVector(fu.sub(e),g))}e.add(Ac)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Gr.copy(t.ray).recast(t.near),!(Sc.containsPoint(Gr.origin)===!1&&(Gr.intersectSphere(Sc,Cp)===null||Gr.origin.distanceToSquared(Cp)>(t.far-t.near)**2))&&(Rp.copy(r).invert(),Gr.copy(t.ray).applyMatrix4(Rp),!(n.boundingBox!==null&&Gr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,c=r.index,f=r.attributes.position,h=r.attributes.uv,g=r.attributes.uv1,v=r.attributes.normal,y=r.groups,_=r.drawRange;if(c!==null)if(Array.isArray(a))for(let w=0,C=y.length;w<C;w++){let b=y[w],M=a[b.materialIndex],o=Math.max(b.start,_.start),P=Math.min(c.count,Math.min(b.start+b.count,_.start+_.count));for(let x=o,E=P;x<E;x+=3){let T=c.getX(x),m=c.getX(x+1),N=c.getX(x+2);s=Cc(this,M,t,n,h,g,v,T,m,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let w=Math.max(0,_.start),C=Math.min(c.count,_.start+_.count);for(let b=w,M=C;b<M;b+=3){let o=c.getX(b),P=c.getX(b+1),x=c.getX(b+2);s=Cc(this,a,t,n,h,g,v,o,P,x),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(a))for(let w=0,C=y.length;w<C;w++){let b=y[w],M=a[b.materialIndex],o=Math.max(b.start,_.start),P=Math.min(f.count,Math.min(b.start+b.count,_.start+_.count));for(let x=o,E=P;x<E;x+=3){let T=x,m=x+1,N=x+2;s=Cc(this,M,t,n,h,g,v,T,m,N),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=b.materialIndex,e.push(s))}}else{let w=Math.max(0,_.start),C=Math.min(f.count,_.start+_.count);for(let b=w,M=C;b<M;b+=3){let o=b,P=b+1,x=b+2;s=Cc(this,a,t,n,h,g,v,o,P,x),s&&(s.faceIndex=Math.floor(b/3),e.push(s))}}}};function Yg(i,t,e,n,s,r,a,c){let f;if(t.side===Ri?f=n.intersectTriangle(a,r,s,!0,c):f=n.intersectTriangle(s,r,a,t.side===Rr,c),f===null)return null;Rc.copy(c),Rc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Rc);return h<e.near||h>e.far?null:{distance:h,point:Rc.clone(),object:i}}function Cc(i,t,e,n,s,r,a,c,f,h){i.getVertexPosition(c,Ec),i.getVertexPosition(f,wc),i.getVertexPosition(h,Tc);let g=Yg(i,t,e,n,Ec,wc,Tc,Ip);if(g){let v=new K;Ks.getBarycoord(Ip,Ec,wc,Tc,v),s&&(g.uv=Ks.getInterpolatedAttribute(s,c,f,h,v,new Gt)),r&&(g.uv1=Ks.getInterpolatedAttribute(r,c,f,h,v,new Gt)),a&&(g.normal=Ks.getInterpolatedAttribute(a,c,f,h,v,new K),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let y={a:c,b:f,c:h,normal:new K,materialIndex:0};Ks.getNormal(Ec,wc,Tc,y.normal),g.face=y,g.barycoord=v}return g}var sl=class extends ki{constructor(t=null,e=1,n=1,s,r,a,c,f,h=ni,g=ni,v,y){super(null,a,c,f,h,g,s,r,v,y),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xa=class extends Si{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pa=new Cn,Pp=new Cn,Ic=[],Lp=new as,qg=new Cn,Go=new En,Vo=new Sr,Qs=class extends En{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xa(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new as),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pa),Lp.copy(t.boundingBox).applyMatrix4(Pa),this.boundingBox.union(Lp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Sr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pa),Vo.copy(t.boundingSphere).applyMatrix4(Pa),this.boundingSphere.union(Vo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[a+c]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Go.geometry=this.geometry,Go.material=this.material,Go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vo.copy(this.boundingSphere),Vo.applyMatrix4(n),t.ray.intersectsSphere(Vo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pa),Pp.multiplyMatrices(n,Pa),Go.matrixWorld=Pp,Go.raycast(t,Ic);for(let a=0,c=Ic.length;a<c;a++){let f=Ic[a];f.instanceId=r,f.object=this,e.push(f)}Ic.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xa(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new sl(new Float32Array(s*this.count),s,this.count,Th,ls));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let c=this.geometry.morphTargetsRelative?1:1-a,f=s*t;return r[f]=c,r.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Vr=new Sr,Zg=new Gt(.5,.5),Pc=new K,Er=class{constructor(t=new _s,e=new _s,n=new _s,s=new _s,r=new _s,a=new _s){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ss,n=!1){let s=this.planes,r=t.elements,a=r[0],c=r[1],f=r[2],h=r[3],g=r[4],v=r[5],y=r[6],_=r[7],w=r[8],C=r[9],b=r[10],M=r[11],o=r[12],P=r[13],x=r[14],E=r[15];if(s[0].setComponents(h-a,_-g,M-w,E-o).normalize(),s[1].setComponents(h+a,_+g,M+w,E+o).normalize(),s[2].setComponents(h+c,_+v,M+C,E+P).normalize(),s[3].setComponents(h-c,_-v,M-C,E-P).normalize(),n)s[4].setComponents(f,y,b,x).normalize(),s[5].setComponents(h-f,_-y,M-b,E-x).normalize();else if(s[4].setComponents(h-f,_-y,M-b,E-x).normalize(),e===ss)s[5].setComponents(h+f,_+y,M+b,E+x).normalize();else if(e===Ba)s[5].setComponents(f,y,b,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vr)}intersectsSprite(t){Vr.center.set(0,0,0);let e=Zg.distanceTo(t.center);return Vr.radius=.7071067811865476+e,Vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Pc.x=s.normal.x>0?t.max.x:t.min.x,Pc.y=s.normal.y>0?t.max.y:t.min.y,Pc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Pc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new Cn,Qc=class i{constructor(){this.coordinateSystem=ss,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Er),n[s].setFromProjectionMatrix(Np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Er),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var rl=class extends ki{constructor(t=[],e=Kr,n,s,r,a,c,f,h,g){super(t,e,n,s,r,a,c,f,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xr=class extends ki{constructor(t,e,n,s,r,a,c,f,h){super(t,e,n,s,r,a,c,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var tr=class extends ki{constructor(t,e,n=ys,s,r,a,c=ni,f=ni,h,g=js,v=1){if(g!==js&&g!==rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let y={width:t,height:e,depth:v};super(y,s,r,a,c,f,g,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ka(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},al=class extends tr{constructor(t,e=ys,n=Kr,s,r,a=ni,c=ni,f,h=js){let g={width:t,height:t,depth:1},v=[g,g,g,g,g,g];super(t,t,e,n,s,r,a,c,f,h),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ol=class extends ki{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Us=class i extends Qn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let c=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let f=[],h=[],g=[],v=[],y=0,_=0;w("z","y","x",-1,-1,n,e,t,a,r,0),w("z","y","x",1,-1,n,e,-t,a,r,1),w("x","z","y",1,1,t,n,e,s,a,2),w("x","z","y",1,-1,t,n,-e,s,a,3),w("x","y","z",1,-1,t,e,n,s,r,4),w("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(g,3)),this.setAttribute("uv",new fn(v,2));function w(C,b,M,o,P,x,E,T,m,N,Q){let V=x/m,Y=E/N,st=x/2,_t=E/2,q=T/2,ut=m+1,Mt=N+1,dt=0,Yt=0,yt=new K;for(let St=0;St<Mt;St++){let zt=St*Y-_t;for(let Ee=0;Ee<ut;Ee++){let ze=Ee*V-st;yt[C]=ze*o,yt[b]=zt*P,yt[M]=q,h.push(yt.x,yt.y,yt.z),yt[C]=0,yt[b]=0,yt[M]=T>0?1:-1,g.push(yt.x,yt.y,yt.z),v.push(Ee/m),v.push(1-St/N),dt+=1}}for(let St=0;St<N;St++)for(let zt=0;zt<m;zt++){let Ee=y+zt+ut*St,ze=y+zt+ut*(St+1),Ct=y+(zt+1)+ut*(St+1),he=y+(zt+1)+ut*St;f.push(Ee,ze,he),f.push(ze,Ct,he),Yt+=6}c.addGroup(_,Yt,Q),_+=Yt,y+=dt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var zn=class i extends Qn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,c=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:c,thetaLength:f};let h=this;s=Math.floor(s),r=Math.floor(r);let g=[],v=[],y=[],_=[],w=0,C=[],b=n/2,M=0;o(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(g),this.setAttribute("position",new fn(v,3)),this.setAttribute("normal",new fn(y,3)),this.setAttribute("uv",new fn(_,2));function o(){let x=new K,E=new K,T=0,m=(e-t)/n;for(let N=0;N<=r;N++){let Q=[],V=N/r,Y=V*(e-t)+t;for(let st=0;st<=s;st++){let _t=st/s,q=_t*f+c,ut=Math.sin(q),Mt=Math.cos(q);E.x=Y*ut,E.y=-V*n+b,E.z=Y*Mt,v.push(E.x,E.y,E.z),x.set(ut,m,Mt).normalize(),y.push(x.x,x.y,x.z),_.push(_t,1-V),Q.push(w++)}C.push(Q)}for(let N=0;N<s;N++)for(let Q=0;Q<r;Q++){let V=C[Q][N],Y=C[Q+1][N],st=C[Q+1][N+1],_t=C[Q][N+1];(t>0||Q!==0)&&(g.push(V,Y,_t),T+=3),(e>0||Q!==r-1)&&(g.push(Y,st,_t),T+=3)}h.addGroup(M,T,0),M+=T}function P(x){let E=w,T=new Gt,m=new K,N=0,Q=x===!0?t:e,V=x===!0?1:-1;for(let st=1;st<=s;st++)v.push(0,b*V,0),y.push(0,V,0),_.push(.5,.5),w++;let Y=w;for(let st=0;st<=s;st++){let q=st/s*f+c,ut=Math.cos(q),Mt=Math.sin(q);m.x=Q*Mt,m.y=b*V,m.z=Q*ut,v.push(m.x,m.y,m.z),y.push(0,V,0),T.x=ut*.5+.5,T.y=Mt*.5*V+.5,_.push(T.x,T.y),w++}for(let st=0;st<s;st++){let _t=E+st,q=Y+st;x===!0?g.push(q,q+1,_t):g.push(q+1,q,_t),N+=3}h.addGroup(M,N,x===!0?1:2),M+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},mi=class i extends zn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,c=Math.PI*2){super(0,t,e,n,s,r,a,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:c}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},th=class i extends Qn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];c(s),h(n),g(),this.setAttribute("position",new fn(r,3)),this.setAttribute("normal",new fn(r.slice(),3)),this.setAttribute("uv",new fn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(o){let P=new K,x=new K,E=new K;for(let T=0;T<e.length;T+=3)_(e[T+0],P),_(e[T+1],x),_(e[T+2],E),f(P,x,E,o)}function f(o,P,x,E){let T=E+1,m=[];for(let N=0;N<=T;N++){m[N]=[];let Q=o.clone().lerp(x,N/T),V=P.clone().lerp(x,N/T),Y=T-N;for(let st=0;st<=Y;st++)st===0&&N===T?m[N][st]=Q:m[N][st]=Q.clone().lerp(V,st/Y)}for(let N=0;N<T;N++)for(let Q=0;Q<2*(T-N)-1;Q++){let V=Math.floor(Q/2);Q%2===0?(y(m[N][V+1]),y(m[N+1][V]),y(m[N][V])):(y(m[N][V+1]),y(m[N+1][V+1]),y(m[N+1][V]))}}function h(o){let P=new K;for(let x=0;x<r.length;x+=3)P.x=r[x+0],P.y=r[x+1],P.z=r[x+2],P.normalize().multiplyScalar(o),r[x+0]=P.x,r[x+1]=P.y,r[x+2]=P.z}function g(){let o=new K;for(let P=0;P<r.length;P+=3){o.x=r[P+0],o.y=r[P+1],o.z=r[P+2];let x=b(o)/2/Math.PI+.5,E=M(o)/Math.PI+.5;a.push(x,1-E)}w(),v()}function v(){for(let o=0;o<a.length;o+=6){let P=a[o+0],x=a[o+2],E=a[o+4],T=Math.max(P,x,E),m=Math.min(P,x,E);T>.9&&m<.1&&(P<.2&&(a[o+0]+=1),x<.2&&(a[o+2]+=1),E<.2&&(a[o+4]+=1))}}function y(o){r.push(o.x,o.y,o.z)}function _(o,P){let x=o*3;P.x=t[x+0],P.y=t[x+1],P.z=t[x+2]}function w(){let o=new K,P=new K,x=new K,E=new K,T=new Gt,m=new Gt,N=new Gt;for(let Q=0,V=0;Q<r.length;Q+=9,V+=6){o.set(r[Q+0],r[Q+1],r[Q+2]),P.set(r[Q+3],r[Q+4],r[Q+5]),x.set(r[Q+6],r[Q+7],r[Q+8]),T.set(a[V+0],a[V+1]),m.set(a[V+2],a[V+3]),N.set(a[V+4],a[V+5]),E.copy(o).add(P).add(x).divideScalar(3);let Y=b(E);C(T,V+0,o,Y),C(m,V+2,P,Y),C(N,V+4,x,Y)}}function C(o,P,x,E){E<0&&o.x===1&&(a[P]=o.x-1),x.x===0&&x.z===0&&(a[P]=E/2/Math.PI+.5)}function b(o){return Math.atan2(o.z,-o.x)}function M(o){return Math.atan2(-o.y,Math.sqrt(o.x*o.x+o.z*o.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$e("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let c=0,f=r-1,h;for(;c<=f;)if(s=Math.floor(c+(f-c)/2),h=n[s]-a,h<0)c=s+1;else if(h>0)f=s-1;else{f=s;break}if(s=f,n[s]===a)return s/(r-1);let g=n[s],y=n[s+1]-g,_=(a-g)/y;return(s+_)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),c=this.getPoint(r),f=e||(a.isVector2?new Gt:new K);return f.copy(c).sub(a).normalize(),f}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],a=[],c=new K,f=new Cn;for(let _=0;_<=t;_++){let w=_/t;s[_]=this.getTangentAt(w,new K)}r[0]=new K,a[0]=new K;let h=Number.MAX_VALUE,g=Math.abs(s[0].x),v=Math.abs(s[0].y),y=Math.abs(s[0].z);g<=h&&(h=g,n.set(1,0,0)),v<=h&&(h=v,n.set(0,1,0)),y<=h&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),a[0].crossVectors(s[0],r[0]);for(let _=1;_<=t;_++){if(r[_]=r[_-1].clone(),a[_]=a[_-1].clone(),c.crossVectors(s[_-1],s[_]),c.length()>Number.EPSILON){c.normalize();let w=Math.acos(pn(s[_-1].dot(s[_]),-1,1));r[_].applyMatrix4(f.makeRotationAxis(c,w))}a[_].crossVectors(s[_],r[_])}if(e===!0){let _=Math.acos(pn(r[0].dot(r[t]),-1,1));_/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(_=-_);for(let w=1;w<=t;w++)r[w].applyMatrix4(f.makeRotationAxis(s[w],_*w)),a[w].crossVectors(s[w],r[w])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ya=class extends $i{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,c=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=c,this.aRotation=f}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,f=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let g=Math.cos(this.aRotation),v=Math.sin(this.aRotation),y=f-this.aX,_=h-this.aY;f=y*g-_*v+this.aX,h=y*v+_*g+this.aY}return n.set(f,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},eh=class extends Ya{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ju(){let i=0,t=0,e=0,n=0;function s(r,a,c,f){i=r,t=c,e=-3*r+3*a-2*c-f,n=2*r-2*a+c+f}return{initCatmullRom:function(r,a,c,f,h){s(a,c,h*(c-r),h*(f-a))},initNonuniformCatmullRom:function(r,a,c,f,h,g,v){let y=(a-r)/h-(c-r)/(h+g)+(c-a)/g,_=(c-a)/g-(f-a)/(g+v)+(f-c)/v;y*=g,_*=g,s(a,c,y,_)},calc:function(r){let a=r*r,c=a*r;return i+t*r+e*a+n*c}}}var Dp=new K,Up=new K,uu=new ju,du=new ju,pu=new ju,qa=class extends $i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,c=Math.floor(a),f=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:f===0&&c===r-1&&(c=r-2,f=1);let h,g;this.closed||c>0?h=s[(c-1)%r]:(Up.subVectors(s[0],s[1]).add(s[0]),h=Up);let v=s[c%r],y=s[(c+1)%r];if(this.closed||c+2<r?g=s[(c+2)%r]:(Dp.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=Dp),this.curveType==="centripetal"||this.curveType==="chordal"){let _=this.curveType==="chordal"?.5:.25,w=Math.pow(h.distanceToSquared(v),_),C=Math.pow(v.distanceToSquared(y),_),b=Math.pow(y.distanceToSquared(g),_);C<1e-4&&(C=1),w<1e-4&&(w=C),b<1e-4&&(b=C),uu.initNonuniformCatmullRom(h.x,v.x,y.x,g.x,w,C,b),du.initNonuniformCatmullRom(h.y,v.y,y.y,g.y,w,C,b),pu.initNonuniformCatmullRom(h.z,v.z,y.z,g.z,w,C,b)}else this.curveType==="catmullrom"&&(uu.initCatmullRom(h.x,v.x,y.x,g.x,this.tension),du.initCatmullRom(h.y,v.y,y.y,g.y,this.tension),pu.initCatmullRom(h.z,v.z,y.z,g.z,this.tension));return n.set(uu.calc(f),du.calc(f),pu.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Fp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,c=i*i,f=i*c;return(2*e-2*n+r+a)*f+(-3*e+3*n-2*r-a)*c+r*i+e}function Jg(i,t){let e=1-i;return e*e*t}function Kg(i,t){return 2*(1-i)*i*t}function $g(i,t){return i*i*t}function Xo(i,t,e,n){return Jg(i,t)+Kg(i,e)+$g(i,n)}function jg(i,t){let e=1-i;return e*e*e*t}function Qg(i,t){let e=1-i;return 3*e*e*i*t}function t1(i,t){return 3*(1-i)*i*i*t}function e1(i,t){return i*i*i*t}function Yo(i,t,e,n,s){return jg(i,t)+Qg(i,e)+t1(i,n)+e1(i,s)}var ll=class extends $i{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Yo(t,s.x,r.x,a.x,c.x),Yo(t,s.y,r.y,a.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends $i{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2,c=this.v3;return n.set(Yo(t,s.x,r.x,a.x,c.x),Yo(t,s.y,r.y,a.y,c.y),Yo(t,s.z,r.z,a.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},cl=class extends $i{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},nh=class extends $i{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},hl=class extends $i{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xo(t,s.x,r.x,a.x),Xo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ih=class extends $i{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xo(t,s.x,r.x,a.x),Xo(t,s.y,r.y,a.y),Xo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fl=class extends $i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),c=r-a,f=s[a===0?a:a-1],h=s[a],g=s[a>s.length-2?s.length-1:a+1],v=s[a>s.length-3?s.length-1:a+2];return n.set(Fp(c,f.x,h.x,g.x,v.x),Fp(c,f.y,h.y,g.y,v.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},vu=Object.freeze({__proto__:null,ArcCurve:eh,CatmullRomCurve3:qa,CubicBezierCurve:ll,CubicBezierCurve3:Za,EllipseCurve:Ya,LineCurve:cl,LineCurve3:nh,QuadraticBezierCurve:hl,QuadraticBezierCurve3:ih,SplineCurve:fl}),sh=class extends $i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,c=this.curves[r],f=c.getLength(),h=f===0?0:1-a/f;return c.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],c=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,f=a.getPoints(c);for(let h=0;h<f.length;h++){let g=f[h];n&&n.equals(g)||(e.push(g),n=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ul=class extends sh{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new cl(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new hl(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let c=new ll(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,a));return this.curves.push(c),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fl(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+c,e+f,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,c,f){let h=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+h,e+g,n,s,r,a,c,f),this}absellipse(t,e,n,s,r,a,c,f){let h=new Ya(t,e,n,s,r,a,c,f);if(this.curves.length>0){let v=h.getPoint(0);v.equals(this.currentPoint)||this.lineTo(v.x,v.y)}this.curves.push(h);let g=h.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Ai=class extends ul{constructor(t){super(t),this.uuid=Ir(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ul().fromJSON(s))}return this}};function n1(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Dm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let c,f,h;if(n&&(r=o1(i,t,r,e)),i.length>80*e){c=i[0],f=i[1];let g=c,v=f;for(let y=e;y<s;y+=e){let _=i[y],w=i[y+1];_<c&&(c=_),w<f&&(f=w),_>g&&(g=_),w>v&&(v=w)}h=Math.max(g-c,v-f),h=h!==0?32767/h:0}return dl(r,a,e,c,f,h,0),a}function Dm(i,t,e,n,s){let r;if(s===_1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Op(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Op(a/n|0,i[a],i[a+1],r);return r&&Ja(r,r.next)&&(ml(r),r=r.next),r}function Yr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ja(e,e.next)||jn(e.prev,e,e.next)===0)){if(ml(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function dl(i,t,e,n,s,r,a){if(!i)return;!a&&r&&u1(i,n,s,r);let c=i;for(;i.prev!==i.next;){let f=i.prev,h=i.next;if(r?s1(i,n,s,r):i1(i)){t.push(f.i,i.i,h.i),ml(i),i=h.next,c=h.next;continue}if(i=h,i===c){a?a===1?(i=r1(Yr(i),t),dl(i,t,e,n,s,r,2)):a===2&&a1(i,t,e,n,s,r):dl(Yr(i),t,e,n,s,r,1);break}}}function i1(i){let t=i.prev,e=i,n=i.next;if(jn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,c=t.y,f=e.y,h=n.y,g=Math.min(s,r,a),v=Math.min(c,f,h),y=Math.max(s,r,a),_=Math.max(c,f,h),w=n.next;for(;w!==t;){if(w.x>=g&&w.x<=y&&w.y>=v&&w.y<=_&&Wo(s,c,r,f,a,h,w.x,w.y)&&jn(w.prev,w,w.next)>=0)return!1;w=w.next}return!0}function s1(i,t,e,n){let s=i.prev,r=i,a=i.next;if(jn(s,r,a)>=0)return!1;let c=s.x,f=r.x,h=a.x,g=s.y,v=r.y,y=a.y,_=Math.min(c,f,h),w=Math.min(g,v,y),C=Math.max(c,f,h),b=Math.max(g,v,y),M=Mu(_,w,t,e,n),o=Mu(C,b,t,e,n),P=i.prevZ,x=i.nextZ;for(;P&&P.z>=M&&x&&x.z<=o;){if(P.x>=_&&P.x<=C&&P.y>=w&&P.y<=b&&P!==s&&P!==a&&Wo(c,g,f,v,h,y,P.x,P.y)&&jn(P.prev,P,P.next)>=0||(P=P.prevZ,x.x>=_&&x.x<=C&&x.y>=w&&x.y<=b&&x!==s&&x!==a&&Wo(c,g,f,v,h,y,x.x,x.y)&&jn(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;P&&P.z>=M;){if(P.x>=_&&P.x<=C&&P.y>=w&&P.y<=b&&P!==s&&P!==a&&Wo(c,g,f,v,h,y,P.x,P.y)&&jn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;x&&x.z<=o;){if(x.x>=_&&x.x<=C&&x.y>=w&&x.y<=b&&x!==s&&x!==a&&Wo(c,g,f,v,h,y,x.x,x.y)&&jn(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function r1(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ja(n,s)&&Fm(n,e,e.next,s)&&pl(n,s)&&pl(s,n)&&(t.push(n.i,e.i,s.i),ml(e),ml(e.next),e=i=s),e=e.next}while(e!==i);return Yr(e)}function a1(i,t,e,n,s,r){let a=i;do{let c=a.next.next;for(;c!==a.prev;){if(a.i!==c.i&&m1(a,c)){let f=Om(a,c);a=Yr(a,a.next),f=Yr(f,f.next),dl(a,t,e,n,s,r,0),dl(f,t,e,n,s,r,0);return}c=c.next}a=a.next}while(a!==i)}function o1(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let c=t[r]*n,f=r<a-1?t[r+1]*n:i.length,h=Dm(i,c,f,n,!1);h===h.next&&(h.steiner=!0),s.push(p1(h))}s.sort(l1);for(let r=0;r<s.length;r++)e=c1(s[r],e);return e}function l1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function c1(i,t){let e=h1(i,t);if(!e)return t;let n=Om(e,i);return Yr(n,n.next),Yr(e,e.next)}function h1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ja(i,e))return e;do{if(Ja(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let v=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(v<=n&&v>r&&(r=v,a=e.x<e.next.x?e:e.next,v===n))return a}e=e.next}while(e!==t);if(!a)return null;let c=a,f=a.x,h=a.y,g=1/0;e=a;do{if(n>=e.x&&e.x>=f&&n!==e.x&&Um(s<h?n:r,s,f,h,s<h?r:n,s,e.x,e.y)){let v=Math.abs(s-e.y)/(n-e.x);pl(e,i)&&(v<g||v===g&&(e.x>a.x||e.x===a.x&&f1(a,e)))&&(a=e,g=v)}e=e.next}while(e!==c);return a}function f1(i,t){return jn(i.prev,i,t.prev)<0&&jn(t.next,i,i.next)<0}function u1(i,t,e,n){let s=i;do s.z===0&&(s.z=Mu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,d1(s)}function d1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,c=0;for(let h=0;h<e&&(c++,a=a.nextZ,!!a);h++);let f=e;for(;c>0||f>0&&a;)c!==0&&(f===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,c--):(s=a,a=a.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Mu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function p1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Um(i,t,e,n,s,r,a,c){return(s-a)*(t-c)>=(i-a)*(r-c)&&(i-a)*(n-c)>=(e-a)*(t-c)&&(e-a)*(r-c)>=(s-a)*(n-c)}function Wo(i,t,e,n,s,r,a,c){return!(i===a&&t===c)&&Um(i,t,e,n,s,r,a,c)}function m1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!g1(i,t)&&(pl(i,t)&&pl(t,i)&&x1(i,t)&&(jn(i.prev,i,t.prev)||jn(i,t.prev,t))||Ja(i,t)&&jn(i.prev,i,i.next)>0&&jn(t.prev,t,t.next)>0)}function jn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ja(i,t){return i.x===t.x&&i.y===t.y}function Fm(i,t,e,n){let s=Nc(jn(i,t,e)),r=Nc(jn(i,t,n)),a=Nc(jn(e,n,i)),c=Nc(jn(e,n,t));return!!(s!==r&&a!==c||s===0&&Lc(i,e,t)||r===0&&Lc(i,n,t)||a===0&&Lc(e,i,n)||c===0&&Lc(e,t,n))}function Lc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Nc(i){return i>0?1:i<0?-1:0}function g1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Fm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function pl(i,t){return jn(i.prev,i,i.next)<0?jn(i,t,i.next)>=0&&jn(i,i.prev,t)>=0:jn(i,t,i.prev)<0||jn(i,i.next,t)<0}function x1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Om(i,t){let e=bu(i.i,i.x,i.y),n=bu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Op(i,t,e,n){let s=bu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ml(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function bu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Su=class{static triangulate(t,e,n=2){return n1(t,e,n)}},Ps=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Bp(t),zp(n,t);let a=t.length;e.forEach(Bp);for(let f=0;f<e.length;f++)s.push(a),a+=e[f].length,zp(n,e[f]);let c=Su.triangulate(n,s);for(let f=0;f<c.length;f+=3)r.push(c.slice(f,f+3));return r}};function Bp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Vi=class i extends Qn{constructor(t=new Ai([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let c=0,f=t.length;c<f;c++){let h=t[c];a(h)}this.setAttribute("position",new fn(s,3)),this.setAttribute("uv",new fn(r,2)),this.computeVertexNormals();function a(c){let f=[],h=e.curveSegments!==void 0?e.curveSegments:12,g=e.steps!==void 0?e.steps:1,v=e.depth!==void 0?e.depth:1,y=e.bevelEnabled!==void 0?e.bevelEnabled:!0,_=e.bevelThickness!==void 0?e.bevelThickness:.2,w=e.bevelSize!==void 0?e.bevelSize:_-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,b=e.bevelSegments!==void 0?e.bevelSegments:3,M=e.extrudePath,o=e.UVGenerator!==void 0?e.UVGenerator:y1,P,x=!1,E,T,m,N;if(M){P=M.getSpacedPoints(g),x=!0,y=!1;let Rt=M.isCatmullRomCurve3?M.closed:!1;E=M.computeFrenetFrames(g,Rt),T=new K,m=new K,N=new K}y||(b=0,_=0,w=0,C=0);let Q=c.extractPoints(h),V=Q.shape,Y=Q.holes;if(!Ps.isClockWise(V)){V=V.reverse();for(let Rt=0,ie=Y.length;Rt<ie;Rt++){let se=Y[Rt];Ps.isClockWise(se)&&(Y[Rt]=se.reverse())}}function _t(Rt){let se=10000000000000001e-36,te=Rt[0];for(let Vt=1;Vt<=Rt.length;Vt++){let Ye=Vt%Rt.length,Et=Rt[Ye],an=Et.x-te.x,on=Et.y-te.y,wn=an*an+on*on,Z=Math.max(Math.abs(Et.x),Math.abs(Et.y),Math.abs(te.x),Math.abs(te.y)),Vn=se*Z*Z;if(wn<=Vn){Rt.splice(Ye,1),Vt--;continue}te=Et}}_t(V),Y.forEach(_t);let q=Y.length,ut=V;for(let Rt=0;Rt<q;Rt++){let ie=Y[Rt];V=V.concat(ie)}function Mt(Rt,ie,se){return ie||je("ExtrudeGeometry: vec does not exist"),Rt.clone().addScaledVector(ie,se)}let dt=V.length;function Yt(Rt,ie,se){let te,Vt,Ye,Et=Rt.x-ie.x,an=Rt.y-ie.y,on=se.x-Rt.x,wn=se.y-Rt.y,Z=Et*Et+an*an,Vn=Et*wn-an*on;if(Math.abs(Vn)>Number.EPSILON){let hn=Math.sqrt(Z),Te=Math.sqrt(on*on+wn*wn),jt=ie.x-an/hn,Gn=ie.y+Et/hn,De=se.x-wn/Te,Ve=se.y+on/Te,D=((De-jt)*wn-(Ve-Gn)*on)/(Et*wn-an*on);te=jt+Et*D-Rt.x,Vt=Gn+an*D-Rt.y;let R=te*te+Vt*Vt;if(R<=2)return new Gt(te,Vt);Ye=Math.sqrt(R/2)}else{let hn=!1;Et>Number.EPSILON?on>Number.EPSILON&&(hn=!0):Et<-Number.EPSILON?on<-Number.EPSILON&&(hn=!0):Math.sign(an)===Math.sign(wn)&&(hn=!0),hn?(te=-an,Vt=Et,Ye=Math.sqrt(Z)):(te=Et,Vt=an,Ye=Math.sqrt(Z/2))}return new Gt(te/Ye,Vt/Ye)}let yt=[];for(let Rt=0,ie=ut.length,se=ie-1,te=Rt+1;Rt<ie;Rt++,se++,te++)se===ie&&(se=0),te===ie&&(te=0),yt[Rt]=Yt(ut[Rt],ut[se],ut[te]);let St=[],zt,Ee=yt.concat();for(let Rt=0,ie=q;Rt<ie;Rt++){let se=Y[Rt];zt=[];for(let te=0,Vt=se.length,Ye=Vt-1,Et=te+1;te<Vt;te++,Ye++,Et++)Ye===Vt&&(Ye=0),Et===Vt&&(Et=0),zt[te]=Yt(se[te],se[Ye],se[Et]);St.push(zt),Ee=Ee.concat(zt)}let ze;if(b===0)ze=Ps.triangulateShape(ut,Y);else{let Rt=[],ie=[];for(let se=0;se<b;se++){let te=se/b,Vt=_*Math.cos(te*Math.PI/2),Ye=w*Math.sin(te*Math.PI/2)+C;for(let Et=0,an=ut.length;Et<an;Et++){let on=Mt(ut[Et],yt[Et],Ye);Le(on.x,on.y,-Vt),te===0&&Rt.push(on)}for(let Et=0,an=q;Et<an;Et++){let on=Y[Et];zt=St[Et];let wn=[];for(let Z=0,Vn=on.length;Z<Vn;Z++){let hn=Mt(on[Z],zt[Z],Ye);Le(hn.x,hn.y,-Vt),te===0&&wn.push(hn)}te===0&&ie.push(wn)}}ze=Ps.triangulateShape(Rt,ie)}let Ct=ze.length,he=w+C;for(let Rt=0;Rt<dt;Rt++){let ie=y?Mt(V[Rt],Ee[Rt],he):V[Rt];x?(m.copy(E.normals[0]).multiplyScalar(ie.x),T.copy(E.binormals[0]).multiplyScalar(ie.y),N.copy(P[0]).add(m).add(T),Le(N.x,N.y,N.z)):Le(ie.x,ie.y,0)}for(let Rt=1;Rt<=g;Rt++)for(let ie=0;ie<dt;ie++){let se=y?Mt(V[ie],Ee[ie],he):V[ie];x?(m.copy(E.normals[Rt]).multiplyScalar(se.x),T.copy(E.binormals[Rt]).multiplyScalar(se.y),N.copy(P[Rt]).add(m).add(T),Le(N.x,N.y,N.z)):Le(se.x,se.y,v/g*Rt)}for(let Rt=b-1;Rt>=0;Rt--){let ie=Rt/b,se=_*Math.cos(ie*Math.PI/2),te=w*Math.sin(ie*Math.PI/2)+C;for(let Vt=0,Ye=ut.length;Vt<Ye;Vt++){let Et=Mt(ut[Vt],yt[Vt],te);Le(Et.x,Et.y,v+se)}for(let Vt=0,Ye=Y.length;Vt<Ye;Vt++){let Et=Y[Vt];zt=St[Vt];for(let an=0,on=Et.length;an<on;an++){let wn=Mt(Et[an],zt[an],te);x?Le(wn.x,wn.y+P[g-1].y,P[g-1].x+se):Le(wn.x,wn.y,v+se)}}}Ht(),Ge();function Ht(){let Rt=s.length/3;if(y){let ie=0,se=dt*ie;for(let te=0;te<Ct;te++){let Vt=ze[te];Fn(Vt[2]+se,Vt[1]+se,Vt[0]+se)}ie=g+b*2,se=dt*ie;for(let te=0;te<Ct;te++){let Vt=ze[te];Fn(Vt[0]+se,Vt[1]+se,Vt[2]+se)}}else{for(let ie=0;ie<Ct;ie++){let se=ze[ie];Fn(se[2],se[1],se[0])}for(let ie=0;ie<Ct;ie++){let se=ze[ie];Fn(se[0]+dt*g,se[1]+dt*g,se[2]+dt*g)}}n.addGroup(Rt,s.length/3-Rt,0)}function Ge(){let Rt=s.length/3,ie=0;qt(ut,ie),ie+=ut.length;for(let se=0,te=Y.length;se<te;se++){let Vt=Y[se];qt(Vt,ie),ie+=Vt.length}n.addGroup(Rt,s.length/3-Rt,1)}function qt(Rt,ie){let se=Rt.length;for(;--se>=0;){let te=se,Vt=se-1;Vt<0&&(Vt=Rt.length-1);for(let Ye=0,Et=g+b*2;Ye<Et;Ye++){let an=dt*Ye,on=dt*(Ye+1),wn=ie+te+an,Z=ie+Vt+an,Vn=ie+Vt+on,hn=ie+te+on;Be(wn,Z,Vn,hn)}}}function Le(Rt,ie,se){f.push(Rt),f.push(ie),f.push(se)}function Fn(Rt,ie,se){un(Rt),un(ie),un(se);let te=s.length/3,Vt=o.generateTopUV(n,s,te-3,te-2,te-1);mn(Vt[0]),mn(Vt[1]),mn(Vt[2])}function Be(Rt,ie,se,te){un(Rt),un(ie),un(te),un(ie),un(se),un(te);let Vt=s.length/3,Ye=o.generateSideWallUV(n,s,Vt-6,Vt-3,Vt-2,Vt-1);mn(Ye[0]),mn(Ye[1]),mn(Ye[3]),mn(Ye[1]),mn(Ye[2]),mn(Ye[3])}function un(Rt){s.push(f[Rt*3+0]),s.push(f[Rt*3+1]),s.push(f[Rt*3+2])}function mn(Rt){r.push(Rt.x),r.push(Rt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return v1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let c=e[t.shapes[r]];n.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vu[s.type]().fromJSON(s)),new i(n,t.options)}},y1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],c=t[n*3],f=t[n*3+1],h=t[s*3],g=t[s*3+1];return[new Gt(r,a),new Gt(c,f),new Gt(h,g)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],c=t[e*3+1],f=t[e*3+2],h=t[n*3],g=t[n*3+1],v=t[n*3+2],y=t[s*3],_=t[s*3+1],w=t[s*3+2],C=t[r*3],b=t[r*3+1],M=t[r*3+2];return Math.abs(c-g)<Math.abs(a-h)?[new Gt(a,1-f),new Gt(h,1-v),new Gt(y,1-w),new Gt(C,1-M)]:[new Gt(c,1-f),new Gt(g,1-v),new Gt(_,1-w),new Gt(b,1-M)]}};function v1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Fs=class i extends th{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},Ka=class i extends Qn{constructor(t=[new Gt(0,-.5),new Gt(.5,0),new Gt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=pn(s,0,Math.PI*2);let r=[],a=[],c=[],f=[],h=[],g=1/e,v=new K,y=new Gt,_=new K,w=new K,C=new K,b=0,M=0;for(let o=0;o<=t.length-1;o++)switch(o){case 0:b=t[o+1].x-t[o].x,M=t[o+1].y-t[o].y,_.x=M*1,_.y=-b,_.z=M*0,C.copy(_),_.normalize(),f.push(_.x,_.y,_.z);break;case t.length-1:C.normalize(),f.push(C.x,C.y,C.z);break;default:b=t[o+1].x-t[o].x,M=t[o+1].y-t[o].y,_.x=M*1,_.y=-b,_.z=M*0,w.copy(_),_.x+=C.x,_.y+=C.y,_.z+=C.z,_.normalize(),f.push(_.x,_.y,_.z),C.copy(w)}for(let o=0;o<=e;o++){let P=n+o*g*s,x=Math.sin(P),E=Math.cos(P);for(let T=0;T<=t.length-1;T++){v.x=t[T].x*x,v.y=t[T].y,v.z=t[T].x*E,a.push(v.x,v.y,v.z),y.x=o/e,y.y=T/(t.length-1),c.push(y.x,y.y);let m=f[3*T+0]*x,N=f[3*T+1],Q=f[3*T+0]*E;h.push(m,N,Q)}}for(let o=0;o<e;o++)for(let P=0;P<t.length-1;P++){let x=P+o*t.length,E=x,T=x+t.length,m=x+t.length+1,N=x+1;r.push(E,T,N),r.push(m,N,T)}this.setIndex(r),this.setAttribute("position",new fn(a,3)),this.setAttribute("uv",new fn(c,2)),this.setAttribute("normal",new fn(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var er=class i extends Qn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,c=Math.floor(n),f=Math.floor(s),h=c+1,g=f+1,v=t/c,y=e/f,_=[],w=[],C=[],b=[];for(let M=0;M<g;M++){let o=M*y-a;for(let P=0;P<h;P++){let x=P*v-r;w.push(x,-o,0),C.push(0,0,1),b.push(P/c),b.push(1-M/f)}}for(let M=0;M<f;M++)for(let o=0;o<c;o++){let P=o+h*M,x=o+h*(M+1),E=o+1+h*(M+1),T=o+1+h*M;_.push(P,x,T),_.push(x,E,T)}this.setIndex(_),this.setAttribute("position",new fn(w,3)),this.setAttribute("normal",new fn(C,3)),this.setAttribute("uv",new fn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},gl=class i extends Qn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let c=[],f=[],h=[],g=[],v=t,y=(e-t)/s,_=new K,w=new Gt;for(let C=0;C<=s;C++){for(let b=0;b<=n;b++){let M=r+b/n*a;_.x=v*Math.cos(M),_.y=v*Math.sin(M),f.push(_.x,_.y,_.z),h.push(0,0,1),w.x=(_.x/e+1)/2,w.y=(_.y/e+1)/2,g.push(w.x,w.y)}v+=y}for(let C=0;C<s;C++){let b=C*(n+1);for(let M=0;M<n;M++){let o=M+b,P=o,x=o+n+1,E=o+n+2,T=o+1;c.push(P,x,T),c.push(x,E,T)}}this.setIndex(c),this.setAttribute("position",new fn(f,3)),this.setAttribute("normal",new fn(h,3)),this.setAttribute("uv",new fn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xl=class i extends Qn{constructor(t=new Ai([new Gt(0,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],c=0,f=0;if(Array.isArray(t)===!1)h(t);else for(let g=0;g<t.length;g++)h(t[g]),this.addGroup(c,f,g),c+=f,f=0;this.setIndex(n),this.setAttribute("position",new fn(s,3)),this.setAttribute("normal",new fn(r,3)),this.setAttribute("uv",new fn(a,2));function h(g){let v=s.length/3,y=g.extractPoints(e),_=y.shape,w=y.holes;Ps.isClockWise(_)===!1&&(_=_.reverse());for(let b=0,M=w.length;b<M;b++){let o=w[b];Ps.isClockWise(o)===!0&&(w[b]=o.reverse())}let C=Ps.triangulateShape(_,w);for(let b=0,M=w.length;b<M;b++){let o=w[b];_=_.concat(o)}for(let b=0,M=_.length;b<M;b++){let o=_[b];s.push(o.x,o.y,0),r.push(0,0,1),a.push(o.x,o.y)}for(let b=0,M=C.length;b<M;b++){let o=C[b],P=o[0]+v,x=o[1]+v,E=o[2]+v;n.push(P,x,E),f+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return M1(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function M1(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var nr=class i extends Qn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(a+c,Math.PI),h=0,g=[],v=new K,y=new K,_=[],w=[],C=[],b=[];for(let M=0;M<=n;M++){let o=[],P=M/n,x=a+P*c,E=t*Math.cos(x),T=Math.sqrt(t*t-E*E),m=0;M===0&&a===0?m=.5/e:M===n&&f===Math.PI&&(m=-.5/e);for(let N=0;N<=e;N++){let Q=N/e,V=s+Q*r;v.x=-T*Math.cos(V),v.y=E,v.z=T*Math.sin(V),w.push(v.x,v.y,v.z),y.copy(v).normalize(),C.push(y.x,y.y,y.z),b.push(Q+m,1-P),o.push(h++)}g.push(o)}for(let M=0;M<n;M++)for(let o=0;o<e;o++){let P=g[M][o+1],x=g[M][o],E=g[M+1][o],T=g[M+1][o+1];(M!==0||a>0)&&_.push(P,x,T),(M!==n-1||f<Math.PI)&&_.push(x,E,T)}this.setIndex(_),this.setAttribute("position",new fn(w,3)),this.setAttribute("normal",new fn(C,3)),this.setAttribute("uv",new fn(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var An=class i extends Qn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:c},n=Math.floor(n),s=Math.floor(s);let f=[],h=[],g=[],v=[],y=new K,_=new K,w=new K;for(let C=0;C<=n;C++){let b=a+C/n*c;for(let M=0;M<=s;M++){let o=M/s*r;_.x=(t+e*Math.cos(b))*Math.cos(o),_.y=(t+e*Math.cos(b))*Math.sin(o),_.z=e*Math.sin(b),h.push(_.x,_.y,_.z),y.x=t*Math.cos(o),y.y=t*Math.sin(o),w.subVectors(_,y).normalize(),g.push(w.x,w.y,w.z),v.push(M/s),v.push(C/n)}}for(let C=1;C<=n;C++)for(let b=1;b<=s;b++){let M=(s+1)*C+b-1,o=(s+1)*(C-1)+b-1,P=(s+1)*(C-1)+b,x=(s+1)*C+b;f.push(M,o,x),f.push(o,P,x)}this.setIndex(f),this.setAttribute("position",new fn(h,3)),this.setAttribute("normal",new fn(g,3)),this.setAttribute("uv",new fn(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function jr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(kp(s))s.isRenderTargetTexture?($e("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(kp(s[0])){let r=[];for(let a=0,c=s.length;a<c;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Ui(i){let t={};for(let e=0;e<i.length;e++){let n=jr(i[e]);for(let s in n)t[s]=n[s]}return t}function kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function b1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Sn.workingColorSpace}var Bm={clone:jr,merge:Ui},S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,os=class extends Ns{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=E1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=jr(t.uniforms),this.uniformsGroups=b1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Oe().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Zn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new tn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Cn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},rh=class extends os{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Yn=class extends Ns{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},_l=class extends Yn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Gt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return pn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Oe(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Oe(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Oe(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Wr('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var yl=class extends Ns{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rs,this.combine=yh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ah=class extends Ns{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=xm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},oh=class extends Ns{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function La(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Dc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var wr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let c=n+a>>>1;t<e[c]?a=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},lh=class extends wr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,c=s[r],f=s[a];if(c===void 0)switch(this.getSettings_().endingStart){case _u:r=t,c=2*e-n;break;case yu:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(f===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,f=2*n-e;break;case yu:a=1,f=n+s[1]-s[0];break;default:a=t-1,f=e}let h=(n-e)*.5,g=this.valueSize;this._weightPrev=h/(e-c),this._weightNext=h/(f-n),this._offsetPrev=r*g,this._offsetNext=a*g}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=this._offsetPrev,v=this._offsetNext,y=this._weightPrev,_=this._weightNext,w=(n-e)/(s-e),C=w*w,b=C*w,M=-y*b+2*y*C-y*w,o=(1+y)*b+(-1.5-2*y)*C+(-.5+y)*w+1,P=(-1-_)*b+(1.5+_)*C+.5*w,x=_*b-_*C;for(let E=0;E!==c;++E)r[E]=M*a[g+E]+o*a[h+E]+P*a[f+E]+x*a[v+E];return r}},ch=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=(n-e)/(s-e),v=1-g;for(let y=0;y!==c;++y)r[y]=a[h+y]*v+a[f+y]*g;return r}},hh=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},fh=class extends wr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=this.inTangents,v=this.outTangents;if(!g||!v){let w=(n-e)/(s-e),C=1-w;for(let b=0;b!==c;++b)r[b]=a[h+b]*C+a[f+b]*w;return r}let y=c*2,_=t-1;for(let w=0;w!==c;++w){let C=a[h+w],b=a[f+w],M=_*y+w*2,o=v[M],P=v[M+1],x=t*y+w*2,E=g[x],T=g[x+1],m=T1(n,e,o,E,s);r[w]=zm(m,C,P,T,b)}return r}};function zm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function w1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function T1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let c=zm(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let f=w1(r,t,e,n,s);if(Math.abs(f)<1e-10)break;r=Math.max(0,Math.min(1,r-c/f))}return r}var ji=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=La(e,this.TimeBufferType),this.values=La(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:La(t.times,Array),values:La(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Dc(t.settings)&&(n.settings={inTangents:La(t.settings.inTangents,Array),outTangents:La(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ch(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new lh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new fh(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case qo:e=this.InterpolantFactoryMethodDiscrete;break;case qc:e=this.InterpolantFactoryMethodLinear;break;case Oc:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $e("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return qo;case this.InterpolantFactoryMethodLinear:return qc;case this.InterpolantFactoryMethodSmooth:return Oc;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Dc(this.settings)&&(Hp(this.settings.inTangents,t),Hp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Dc(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let c=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*c,a*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(je("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(je("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let c=0;c!==r;c++){let f=n[c];if(typeof f=="number"&&isNaN(f)){je("KeyframeTrack: Time is not a valid number.",this,c,f),t=!1;break}if(a!==null&&a>f){je("KeyframeTrack: Out of order keys.",this,c,f,a),t=!1;break}a=f}if(s!==void 0&&Rg(s))for(let c=0,f=s.length;c!==f;++c){let h=s[c];if(isNaN(h)){je("KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Oc,r=t.length-1,a=1;for(let c=1;c<r;++c){let f=!1,h=t[c],g=t[c+1];if(h!==g&&(c!==1||h!==t[0]))if(s)f=!0;else{let v=c*n,y=v-n,_=v+n;for(let w=0;w!==n;++w){let C=e[v+w];if(C!==e[y+w]||C!==e[_+w]){f=!0;break}}}if(f){if(c!==a){t[a]=t[c];let v=c*n,y=a*n;for(let _=0;_!==n;++_)e[y+_]=e[v+_]}++a}}if(r>0){t[a]=t[r];for(let c=r*n,f=a*n,h=0;h!==n;++h)e[f+h]=e[c+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Hp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ji.prototype.ValueTypeName="";ji.prototype.TimeBufferType=Float32Array;ji.prototype.ValueBufferType=Float32Array;ji.prototype.DefaultInterpolation=qc;var Tr=class extends ji{constructor(t,e,n){super(t,e,n)}};Tr.prototype.ValueTypeName="bool";Tr.prototype.ValueBufferType=Array;Tr.prototype.DefaultInterpolation=qo;Tr.prototype.InterpolantFactoryMethodLinear=void 0;Tr.prototype.InterpolantFactoryMethodSmooth=void 0;var uh=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};uh.prototype.ValueTypeName="color";var dh=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};dh.prototype.ValueTypeName="number";var ph=class extends wr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,c=this.valueSize,f=(n-e)/(s-e),h=t*c;for(let g=h+c;h!==g;h+=4)Ni.slerpFlat(r,0,a,h-c,a,h,f);return r}},vl=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ph(this.times,this.values,this.getValueSize(),t)}};vl.prototype.ValueTypeName="quaternion";vl.prototype.InterpolantFactoryMethodSmooth=void 0;var Ar=class extends ji{constructor(t,e,n){super(t,e,n)}};Ar.prototype.ValueTypeName="string";Ar.prototype.ValueBufferType=Array;Ar.prototype.DefaultInterpolation=qo;Ar.prototype.InterpolantFactoryMethodLinear=void 0;Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var mh=class extends ji{constructor(t,e,n,s){super(t,e,n,s)}};mh.prototype.ValueTypeName="vector";var gh=class{constructor(t,e,n){let s=this,r=!1,a=0,c=0,f,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(g){c++,r===!1&&s.onStart!==void 0&&s.onStart(g,a,c),r=!0},this.itemEnd=function(g){a++,s.onProgress!==void 0&&s.onProgress(g,a,c),a===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),f?f(g):g},this.setURLModifier=function(g){return f=g,this},this.addHandler=function(g,v){return h.push(g,v),this},this.removeHandler=function(g){let v=h.indexOf(g);return v!==-1&&h.splice(v,2),this},this.getHandler=function(g){for(let v=0,y=h.length;v<y;v+=2){let _=h[v],w=h[v+1];if(_.global&&(_.lastIndex=0),_.test(g))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},km=new gh,xh=class{constructor(t){this.manager=t!==void 0?t:km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};xh.DEFAULT_MATERIAL_NAME="__DEFAULT";var $a=class extends pi{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ml=class extends $a{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},mu=new Cn,Vp=new K,Wp=new K,bl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=Wi,this.map=null,this.mapPass=null,this.matrix=new Cn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Er,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new Zn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Vp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Vp),Wp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){mu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(mu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,c=s?s.w/r.y:1,f=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Ba||t.reversedDepth?e.set(.5*a,0,0,.5*a+f,0,.5*c,0,.5*c+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+f,0,.5*c,0,.5*c+h,0,0,.5,.5,0,0,0,1),e.multiply(mu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Uc=new K,Fc=new Ni,Cs=new K,Sl=class extends pi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Cn,this.projectionMatrix=new Cn,this.projectionMatrixInverse=new Cn,this.coordinateSystem=ss,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Uc,Fc,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Cs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Uc,Fc,Cs),Cs.x===1&&Cs.y===1&&Cs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,Fc,Cs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Mr=new K,Xp=new Gt,Yp=new Gt,Ti=class extends Sl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Zc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wf*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zc*2*Math.atan(Math.tan(Wf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mr.x,Mr.y).multiplyScalar(-t/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-t/Mr.z)}getViewSize(t,e){return this.getViewBounds(t,Xp,Yp),e.subVectors(Yp,Xp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wf*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let f=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/f,e-=a.offsetY*n/h,s*=a.width/f,n*=a.height/h}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Eu=class extends bl{constructor(){super(new Ti(90,1,.5,500)),this.isPointLightShadow=!0}},El=class extends $a{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Eu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},qr=class extends Sl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,c=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,c-=g*this.view.offsetY,f=c-g*this.view.height}this.projectionMatrix.makeOrthographic(r,a,c,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},wu=class extends bl{constructor(){super(new qr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ja=class extends $a{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new wu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Na=-90,Da=1,Qa=class extends pi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ti(Na,Da,t,e);s.layers=this.layers,this.add(s);let r=new Ti(Na,Da,t,e);r.layers=this.layers,this.add(r);let a=new Ti(Na,Da,t,e);a.layers=this.layers,this.add(a);let c=new Ti(Na,Da,t,e);c.layers=this.layers,this.add(c);let f=new Ti(Na,Da,t,e);f.layers=this.layers,this.add(f);let h=new Ti(Na,Da,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,c,f]=e;for(let h of e)this.remove(h);if(t===ss)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===Ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,c,f,h,g]=this.children,v=t.getRenderTarget(),y=t.getActiveCubeFace(),_=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(n,4,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),b&&t.autoClear===!1&&t.clearDepth(),t.render(e,g),t.setRenderTarget(v,y,_),t.xr.enabled=w,n.texture.needsPMREMUpdate=!0}},_h=class extends Ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var td="\\[\\]\\.:\\/",A1=new RegExp("["+td+"]","g"),ed="[^"+td+"]",R1="[^"+td.replace("\\.","")+"]",C1=/((?:WC+[\/:])*)/.source.replace("WC",ed),I1=/(WCOD+)?/.source.replace("WCOD",R1),P1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),L1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),N1=new RegExp("^"+C1+I1+P1+L1+"$"),D1=["material","materials","bones","map"],Tu=class{constructor(t,e,n){let s=n||Xn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(A1,"")}static parseTrackName(t){let e=N1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);D1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let c=r[a];if(c.name===e||c.uuid===e)return c;let f=n(c.children);if(f)return f}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$e("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){je("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){je("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===h){h=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){je("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){je("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){je("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){je("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;je("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){je("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(f=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xn.Composite=Tu;Xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xn.prototype.GetterByBindingType=[Xn.prototype._getValue_direct,Xn.prototype._getValue_array,Xn.prototype._getValue_arrayElement,Xn.prototype._getValue_toArray];Xn.prototype.SetterByBindingTypeAndVersioning=[[Xn.prototype._setValue_direct,Xn.prototype._setValue_direct_setNeedsUpdate,Xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xn.prototype._setValue_array,Xn.prototype._setValue_array_setNeedsUpdate,Xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xn.prototype._setValue_arrayElement,Xn.prototype._setValue_arrayElement_setNeedsUpdate,Xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xn.prototype._setValue_fromArray,Xn.prototype._setValue_fromArray_setNeedsUpdate,Xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Uv=new Float32Array(1);var Au=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function nd(i,t,e,n){let s=U1(n);switch(e){case Xu:return i*t;case Th:return i*t/s.components*s.byteLength;case Ah:return i*t/s.components*s.byteLength;case Cr:return i*t*2/s.components*s.byteLength;case Rh:return i*t*2/s.components*s.byteLength;case Yu:return i*t*3/s.components*s.byteLength;case Ms:return i*t*4/s.components*s.byteLength;case Ch:return i*t*4/s.components*s.byteLength;case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cl:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ph:case Nh:return Math.max(i,16)*Math.max(t,8)/4;case Ih:case Lh:return Math.max(i,8)*Math.max(t,8)/2;case Dh:case Uh:case Oh:case Bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fh:case Pl:case zh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Hh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Gh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Vh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Wh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Xh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Yh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Zh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Jh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Kh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $h:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case jh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Qh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case tf:case ef:case nf:return Math.ceil(i/4)*Math.ceil(t/4)*16;case sf:case rf:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ll:case af:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function U1(i){switch(i){case Wi:case Hu:return{byteLength:1,components:1};case io:case Gu:case vs:return{byteLength:2,components:1};case Eh:case wh:return{byteLength:2,components:4};case ys:case Sh:case ls:return{byteLength:4,components:1};case Vu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?$e("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function l0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function H1(i){let t=new WeakMap;function e(c,f){let h=c.array,g=c.usage,v=h.byteLength,y=i.createBuffer();i.bindBuffer(f,y),i.bufferData(f,h,g),c.onUploadCallback();let _;if(h instanceof Float32Array)_=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)_=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?_=i.HALF_FLOAT:_=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)_=i.SHORT;else if(h instanceof Uint32Array)_=i.UNSIGNED_INT;else if(h instanceof Int32Array)_=i.INT;else if(h instanceof Int8Array)_=i.BYTE;else if(h instanceof Uint8Array)_=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)_=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:y,type:_,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:v}}function n(c,f,h){let g=f.array,v=f.updateRanges;if(i.bindBuffer(h,c),v.length===0)i.bufferSubData(h,0,g);else{v.sort((_,w)=>_.start-w.start);let y=0;for(let _=1;_<v.length;_++){let w=v[y],C=v[_];C.start<=w.start+w.count+1?w.count=Math.max(w.count,C.start+C.count-w.start):(++y,v[y]=C)}v.length=y+1;for(let _=0,w=v.length;_<w;_++){let C=v[_];i.bufferSubData(h,C.start*g.BYTES_PER_ELEMENT,g,C.start,C.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=t.get(c);f&&(i.deleteBuffer(f.buffer),t.delete(c))}function a(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,f),h.version=c.version}}return{get:s,remove:r,update:a}}var G1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,W1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,X1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Y1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Z1=`#ifdef USE_AOMAP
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
#endif`,J1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,K1=`#ifdef USE_BATCHING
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
#endif`,$1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,j1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Q1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ex=`#ifdef USE_IRIDESCENCE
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
#endif`,nx=`#ifdef USE_BUMPMAP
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
#endif`,ix=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,fx=`#define PI 3.141592653589793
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
} // validated`,ux=`vec3 transformedNormal = objectNormal;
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
#endif`,dx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,px=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xx="gl_FragColor = linearToOutputTexel( gl_FragColor );",_x=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yx=`#ifdef USE_ENVMAP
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
#endif`,vx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,bx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Tx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ax=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rx=`#ifdef USE_GRADIENTMAP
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
}`,Cx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ix=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Px=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Nx=`#ifdef USE_ENVMAP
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
#endif`,Dx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ux=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bx=`PhysicalMaterial material;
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
#endif`,zx=`uniform sampler2D dfgLUT;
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
}`,kx=`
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
#endif`,Hx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$x=`#if defined( USE_POINTS_UV )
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
#endif`,jx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,t_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e_=`#if defined( USE_MORPHCOLORS )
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
#endif`,n_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,i_=`#ifdef USE_MORPHTARGETS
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
#endif`,s_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,a_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,o_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,c_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,h_=`#ifdef USE_NORMALMAP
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
#endif`,f_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,p_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,m_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,g_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,x_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,__=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,y_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,v_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,M_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,w_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,T_=`float getShadowMask() {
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
}`,A_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,R_=`#ifdef USE_SKINNING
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
#endif`,C_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,I_=`#ifdef USE_SKINNING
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
#endif`,P_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,N_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,U_=`#ifdef USE_TRANSMISSION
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
#endif`,F_=`#ifdef USE_TRANSMISSION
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
#endif`,O_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,B_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,z_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,G_=`uniform sampler2D t2D;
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
}`,V_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,W_=`uniform float backgroundBlurriness;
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
}`,X_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q_=`#include <common>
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
}`,Z_=`#if DEPTH_PACKING == 3200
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
}`,J_=`#define DISTANCE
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
}`,K_=`#define DISTANCE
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
}`,$_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Q_=`uniform float scale;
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
}`,t2=`uniform vec3 diffuse;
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
}`,e2=`#include <common>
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
}`,n2=`uniform vec3 diffuse;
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
}`,i2=`#define LAMBERT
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
}`,s2=`#define LAMBERT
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
}`,r2=`#define MATCAP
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
}`,a2=`#define MATCAP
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
}`,o2=`#define NORMAL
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
}`,l2=`#define NORMAL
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
}`,c2=`#define PHONG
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
}`,h2=`#define PHONG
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
}`,f2=`#define STANDARD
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
}`,u2=`#define STANDARD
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
}`,d2=`#define TOON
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
}`,p2=`#define TOON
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
}`,m2=`uniform float size;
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
}`,g2=`uniform vec3 diffuse;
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
}`,x2=`#include <common>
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
}`,_2=`uniform vec3 color;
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
}`,y2=`uniform float rotation;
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
}`,v2=`uniform vec3 diffuse;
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
}`,dn={alphahash_fragment:G1,alphahash_pars_fragment:V1,alphamap_fragment:W1,alphamap_pars_fragment:X1,alphatest_fragment:Y1,alphatest_pars_fragment:q1,aomap_fragment:Z1,aomap_pars_fragment:J1,batching_pars_vertex:K1,batching_vertex:$1,begin_vertex:j1,beginnormal_vertex:Q1,bsdfs:tx,iridescence_fragment:ex,bumpmap_pars_fragment:nx,clipping_planes_fragment:ix,clipping_planes_pars_fragment:sx,clipping_planes_pars_vertex:rx,clipping_planes_vertex:ax,color_fragment:ox,color_pars_fragment:lx,color_pars_vertex:cx,color_vertex:hx,common:fx,defaultnormal_vertex:ux,displacementmap_pars_vertex:dx,displacementmap_vertex:px,emissivemap_fragment:mx,emissivemap_pars_fragment:gx,colorspace_fragment:xx,colorspace_pars_fragment:_x,envmap_fragment:yx,envmap_common_pars_fragment:vx,envmap_pars_fragment:Mx,envmap_pars_vertex:bx,envmap_physical_pars_fragment:Nx,envmap_vertex:Sx,fog_vertex:Ex,fog_pars_vertex:wx,fog_fragment:Tx,fog_pars_fragment:Ax,gradientmap_pars_fragment:Rx,lightmap_pars_fragment:Cx,lights_lambert_fragment:Ix,lights_lambert_pars_fragment:Px,lights_pars_begin:Lx,lights_toon_fragment:Dx,lights_toon_pars_fragment:Ux,lights_phong_fragment:Fx,lights_phong_pars_fragment:Ox,lights_physical_fragment:Bx,lights_physical_pars_fragment:zx,lights_fragment_begin:kx,lights_fragment_maps:Hx,lights_fragment_end:Gx,lightprobes_pars_fragment:Vx,logdepthbuf_fragment:Wx,logdepthbuf_pars_fragment:Xx,logdepthbuf_pars_vertex:Yx,logdepthbuf_vertex:qx,map_fragment:Zx,map_pars_fragment:Jx,map_particle_fragment:Kx,map_particle_pars_fragment:$x,metalnessmap_fragment:jx,metalnessmap_pars_fragment:Qx,morphinstance_vertex:t_,morphcolor_vertex:e_,morphnormal_vertex:n_,morphtarget_pars_vertex:i_,morphtarget_vertex:s_,normal_fragment_begin:r_,normal_fragment_maps:a_,normal_pars_fragment:o_,normal_pars_vertex:l_,normal_vertex:c_,normalmap_pars_fragment:h_,clearcoat_normal_fragment_begin:f_,clearcoat_normal_fragment_maps:u_,clearcoat_pars_fragment:d_,iridescence_pars_fragment:p_,opaque_fragment:m_,packing:g_,premultiplied_alpha_fragment:x_,project_vertex:__,dithering_fragment:y_,dithering_pars_fragment:v_,roughnessmap_fragment:M_,roughnessmap_pars_fragment:b_,shadowmap_pars_fragment:S_,shadowmap_pars_vertex:E_,shadowmap_vertex:w_,shadowmask_pars_fragment:T_,skinbase_vertex:A_,skinning_pars_vertex:R_,skinning_vertex:C_,skinnormal_vertex:I_,specularmap_fragment:P_,specularmap_pars_fragment:L_,tonemapping_fragment:N_,tonemapping_pars_fragment:D_,transmission_fragment:U_,transmission_pars_fragment:F_,uv_pars_fragment:O_,uv_pars_vertex:B_,uv_vertex:z_,worldpos_vertex:k_,background_vert:H_,background_frag:G_,backgroundCube_vert:V_,backgroundCube_frag:W_,cube_vert:X_,cube_frag:Y_,depth_vert:q_,depth_frag:Z_,distance_vert:J_,distance_frag:K_,equirect_vert:$_,equirect_frag:j_,linedashed_vert:Q_,linedashed_frag:t2,meshbasic_vert:e2,meshbasic_frag:n2,meshlambert_vert:i2,meshlambert_frag:s2,meshmatcap_vert:r2,meshmatcap_frag:a2,meshnormal_vert:o2,meshnormal_frag:l2,meshphong_vert:c2,meshphong_frag:h2,meshphysical_vert:f2,meshphysical_frag:u2,meshtoon_vert:d2,meshtoon_frag:p2,points_vert:m2,points_frag:g2,shadow_vert:x2,shadow_frag:_2,sprite_vert:y2,sprite_frag:v2},Me={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tn}},envmap:{envMap:{value:null},envMapRotation:{value:new tn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tn},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0},uvTransform:{value:new tn}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tn},alphaMap:{value:null},alphaMapTransform:{value:new tn},alphaTest:{value:0}}},zs={basic:{uniforms:Ui([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:dn.meshbasic_vert,fragmentShader:dn.meshbasic_frag},lambert:{uniforms:Ui([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:dn.meshlambert_vert,fragmentShader:dn.meshlambert_frag},phong:{uniforms:Ui([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dn.meshphong_vert,fragmentShader:dn.meshphong_frag},standard:{uniforms:Ui([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag},toon:{uniforms:Ui([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Oe(0)}}]),vertexShader:dn.meshtoon_vert,fragmentShader:dn.meshtoon_frag},matcap:{uniforms:Ui([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:dn.meshmatcap_vert,fragmentShader:dn.meshmatcap_frag},points:{uniforms:Ui([Me.points,Me.fog]),vertexShader:dn.points_vert,fragmentShader:dn.points_frag},dashed:{uniforms:Ui([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dn.linedashed_vert,fragmentShader:dn.linedashed_frag},depth:{uniforms:Ui([Me.common,Me.displacementmap]),vertexShader:dn.depth_vert,fragmentShader:dn.depth_frag},normal:{uniforms:Ui([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:dn.meshnormal_vert,fragmentShader:dn.meshnormal_frag},sprite:{uniforms:Ui([Me.sprite,Me.fog]),vertexShader:dn.sprite_vert,fragmentShader:dn.sprite_frag},background:{uniforms:{uvTransform:{value:new tn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dn.background_vert,fragmentShader:dn.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tn}},vertexShader:dn.backgroundCube_vert,fragmentShader:dn.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dn.cube_vert,fragmentShader:dn.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dn.equirect_vert,fragmentShader:dn.equirect_frag},distance:{uniforms:Ui([Me.common,Me.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dn.distance_vert,fragmentShader:dn.distance_frag},shadow:{uniforms:Ui([Me.lights,Me.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:dn.shadow_vert,fragmentShader:dn.shadow_frag}};zs.physical={uniforms:Ui([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tn},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new tn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tn},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tn},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tn},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tn},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tn}}]),vertexShader:dn.meshphysical_vert,fragmentShader:dn.meshphysical_frag};var lf={r:0,b:0,g:0},M2=new Cn,c0=new tn;c0.set(-1,0,0,0,1,0,0,0,1);function b2(i,t,e,n,s,r){let a=new Oe(0),c=s===!0?0:1,f,h,g=null,v=0,y=null;function _(o){let P=o.isScene===!0?o.background:null;if(P&&P.isTexture){let x=o.backgroundBlurriness>0;P=t.get(P,x)}return P}function w(o){let P=!1,x=_(o);x===null?b(a,c):x&&x.isColor&&(b(x,1),P=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?e.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(o,P){let x=_(P);x&&x.isCubeTexture?(h===void 0&&(h=new En(new Us(1,1,1),new os({name:"BackgroundCubeMaterial",uniforms:jr(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,T,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(M2.makeRotationFromEuler(P.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(c0),h.material.toneMapped=Sn.getTransfer(x.colorSpace)!==Un,(g!==x||v!==x.version||y!==i.toneMapping)&&(h.material.needsUpdate=!0,g=x,v=x.version,y=i.toneMapping),h.layers.enableAll(),o.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(f===void 0&&(f=new En(new er(2,2),new os({name:"BackgroundMaterial",uniforms:jr(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=x,f.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,f.material.toneMapped=Sn.getTransfer(x.colorSpace)!==Un,x.matrixAutoUpdate===!0&&x.updateMatrix(),f.material.uniforms.uvTransform.value.copy(x.matrix),(g!==x||v!==x.version||y!==i.toneMapping)&&(f.material.needsUpdate=!0,g=x,v=x.version,y=i.toneMapping),f.layers.enableAll(),o.unshift(f,f.geometry,f.material,0,0,null))}function b(o,P){o.getRGB(lf,Qu(i)),e.buffers.color.setClear(lf.r,lf.g,lf.b,P,r)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return a},setClearColor:function(o,P=1){a.set(o),c=P,b(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(o){c=o,b(a,c)},render:w,addToRenderList:C,dispose:M}}function S2(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=y(null),r=s,a=!1;function c(Y,st,_t,q,ut){let Mt=!1,dt=v(Y,q,_t,st);r!==dt&&(r=dt,h(r.object)),Mt=_(Y,q,_t,ut),Mt&&w(Y,q,_t,ut),ut!==null&&t.update(ut,i.ELEMENT_ARRAY_BUFFER),(Mt||a)&&(a=!1,x(Y,st,_t,q),ut!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ut).buffer))}function f(){return i.createVertexArray()}function h(Y){return i.bindVertexArray(Y)}function g(Y){return i.deleteVertexArray(Y)}function v(Y,st,_t,q){let ut=q.wireframe===!0,Mt=n[st.id];Mt===void 0&&(Mt={},n[st.id]=Mt);let dt=Y.isInstancedMesh===!0?Y.id:0,Yt=Mt[dt];Yt===void 0&&(Yt={},Mt[dt]=Yt);let yt=Yt[_t.id];yt===void 0&&(yt={},Yt[_t.id]=yt);let St=yt[ut];return St===void 0&&(St=y(f()),yt[ut]=St),St}function y(Y){let st=[],_t=[],q=[];for(let ut=0;ut<e;ut++)st[ut]=0,_t[ut]=0,q[ut]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:st,enabledAttributes:_t,attributeDivisors:q,object:Y,attributes:{},index:null}}function _(Y,st,_t,q){let ut=r.attributes,Mt=st.attributes,dt=0,Yt=_t.getAttributes();for(let yt in Yt)if(Yt[yt].location>=0){let zt=ut[yt],Ee=Mt[yt];if(Ee===void 0&&(yt==="instanceMatrix"&&Y.instanceMatrix&&(Ee=Y.instanceMatrix),yt==="instanceColor"&&Y.instanceColor&&(Ee=Y.instanceColor)),zt===void 0||zt.attribute!==Ee||Ee&&zt.data!==Ee.data)return!0;dt++}return r.attributesNum!==dt||r.index!==q}function w(Y,st,_t,q){let ut={},Mt=st.attributes,dt=0,Yt=_t.getAttributes();for(let yt in Yt)if(Yt[yt].location>=0){let zt=Mt[yt];zt===void 0&&(yt==="instanceMatrix"&&Y.instanceMatrix&&(zt=Y.instanceMatrix),yt==="instanceColor"&&Y.instanceColor&&(zt=Y.instanceColor));let Ee={};Ee.attribute=zt,zt&&zt.data&&(Ee.data=zt.data),ut[yt]=Ee,dt++}r.attributes=ut,r.attributesNum=dt,r.index=q}function C(){let Y=r.newAttributes;for(let st=0,_t=Y.length;st<_t;st++)Y[st]=0}function b(Y){M(Y,0)}function M(Y,st){let _t=r.newAttributes,q=r.enabledAttributes,ut=r.attributeDivisors;_t[Y]=1,q[Y]===0&&(i.enableVertexAttribArray(Y),q[Y]=1),ut[Y]!==st&&(i.vertexAttribDivisor(Y,st),ut[Y]=st)}function o(){let Y=r.newAttributes,st=r.enabledAttributes;for(let _t=0,q=st.length;_t<q;_t++)st[_t]!==Y[_t]&&(i.disableVertexAttribArray(_t),st[_t]=0)}function P(Y,st,_t,q,ut,Mt,dt){dt===!0?i.vertexAttribIPointer(Y,st,_t,ut,Mt):i.vertexAttribPointer(Y,st,_t,q,ut,Mt)}function x(Y,st,_t,q){C();let ut=q.attributes,Mt=_t.getAttributes(),dt=st.defaultAttributeValues;for(let Yt in Mt){let yt=Mt[Yt];if(yt.location>=0){let St=ut[Yt];if(St===void 0&&(Yt==="instanceMatrix"&&Y.instanceMatrix&&(St=Y.instanceMatrix),Yt==="instanceColor"&&Y.instanceColor&&(St=Y.instanceColor)),St!==void 0){let zt=St.normalized,Ee=St.itemSize,ze=t.get(St);if(ze===void 0)continue;let Ct=ze.buffer,he=ze.type,Ht=ze.bytesPerElement,Ge=he===i.INT||he===i.UNSIGNED_INT||St.gpuType===Sh;if(St.isInterleavedBufferAttribute){let qt=St.data,Le=qt.isInterleavedBuffer===!0?qt.stride:qt.itemSize,Fn=St.offset;if(qt.isInstancedInterleavedBuffer||qt.isInstancedBufferAttribute){for(let Be=0;Be<yt.locationSize;Be++)M(yt.location+Be,qt.meshPerAttribute);Y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=qt.meshPerAttribute*qt.count)}else for(let Be=0;Be<yt.locationSize;Be++)b(yt.location+Be);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Be=0;Be<yt.locationSize;Be++)P(yt.location+Be,Ee/yt.locationSize,he,zt,Le*Ht,(Fn+Ee/yt.locationSize*Be)*Ht,Ge)}else{if(St.isInstancedBufferAttribute){for(let qt=0;qt<yt.locationSize;qt++)M(yt.location+qt,St.meshPerAttribute);Y.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let qt=0;qt<yt.locationSize;qt++)b(yt.location+qt);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let qt=0;qt<yt.locationSize;qt++)P(yt.location+qt,Ee/yt.locationSize,he,zt,Ee*Ht,Ee/yt.locationSize*qt*Ht,Ge)}}else if(dt!==void 0){let zt=dt[Yt];if(zt!==void 0)switch(zt.length){case 2:i.vertexAttrib2fv(yt.location,zt);break;case 3:i.vertexAttrib3fv(yt.location,zt);break;case 4:i.vertexAttrib4fv(yt.location,zt);break;default:i.vertexAttrib1fv(yt.location,zt)}}}}o()}function E(){Q();for(let Y in n){let st=n[Y];for(let _t in st){let q=st[_t];for(let ut in q){let Mt=q[ut];for(let dt in Mt)g(Mt[dt].object),delete Mt[dt];delete q[ut]}}delete n[Y]}}function T(Y){if(n[Y.id]===void 0)return;let st=n[Y.id];for(let _t in st){let q=st[_t];for(let ut in q){let Mt=q[ut];for(let dt in Mt)g(Mt[dt].object),delete Mt[dt];delete q[ut]}}delete n[Y.id]}function m(Y){for(let st in n){let _t=n[st];for(let q in _t){let ut=_t[q];if(ut[Y.id]===void 0)continue;let Mt=ut[Y.id];for(let dt in Mt)g(Mt[dt].object),delete Mt[dt];delete ut[Y.id]}}}function N(Y){for(let st in n){let _t=n[st],q=Y.isInstancedMesh===!0?Y.id:0,ut=_t[q];if(ut!==void 0){for(let Mt in ut){let dt=ut[Mt];for(let Yt in dt)g(dt[Yt].object),delete dt[Yt];delete ut[Mt]}delete _t[q],Object.keys(_t).length===0&&delete n[st]}}}function Q(){V(),a=!0,r!==s&&(r=s,h(r.object))}function V(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:Q,resetDefaultState:V,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:N,releaseStatesOfProgram:m,initAttributes:C,enableAttribute:b,disableUnusedAttributes:o}}function E2(i,t,e){let n;function s(f){n=f}function r(f,h){i.drawArrays(n,f,h),e.update(h,n,1)}function a(f,h,g){g!==0&&(i.drawArraysInstanced(n,f,h,g),e.update(h,n,g))}function c(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,h,0,g);let y=0;for(let _=0;_<g;_++)y+=h[_];e.update(y,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=c}function w2(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==Ms&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let N=m===vs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Wi&&m!==ls&&!N&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",g=f(h);g!==h&&($e("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);let v=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),y=e.logarithmicDepthBuffer===!0&&v===!1;e.reversedDepthBuffer===!0&&v===!1&&$e("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&v===!0&&$e("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let _=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),M=i.getParameter(i.MAX_VERTEX_ATTRIBS),o=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),T=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:a,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:y,reversedDepthBuffer:v,maxTextures:_,maxVertexTextures:w,maxTextureSize:C,maxCubemapSize:b,maxAttributes:M,maxVertexUniforms:o,maxVaryings:P,maxFragmentUniforms:x,maxSamples:E,samples:T}}function T2(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _s,c=new tn,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(v,y){let _=v.length!==0||y||n!==0||s;return s=y,n=v.length,_},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(v,y){e=g(v,y,0)},this.setState=function(v,y,_){let w=v.clippingPlanes,C=v.clipIntersection,b=v.clipShadows,M=i.get(v);if(!s||w===null||w.length===0||r&&!b)r?g(null):h();else{let o=r?0:n,P=o*4,x=M.clippingState||null;f.value=x,x=g(w,y,P,_);for(let E=0;E!==P;++E)x[E]=e[E];M.clippingState=x,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=o}};function h(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(v,y,_,w){let C=v!==null?v.length:0,b=null;if(C!==0){if(b=f.value,w!==!0||b===null){let M=_+C*4,o=y.matrixWorldInverse;c.getNormalMatrix(o),(b===null||b.length<M)&&(b=new Float32Array(M));for(let P=0,x=_;P!==C;++P,x+=4)a.copy(v[P]).applyMatrix4(o,c),a.normal.toArray(b,x),b[x+3]=a.constant}f.value=b,f.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,b}}var Fl=class extends Di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new rl(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Us(5,5,5),r=new os({name:"CubemapFromEquirect",uniforms:jr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ri,blending:ir});r.uniforms.tEquirect.value=e;let a=new En(s,r),c=e.minFilter;return e.minFilter===sr&&(e.minFilter=zi),new Qa(1,10,this).update(t,a),e.minFilter=c,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hm=256,A2=3,R2=20,h0=256,f0=16,C2=3,I2=new K,P2=new Oe,ro=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Qa(1,10,null),this._boxMesh=new En(new Us(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:c=I2}=r,f=this._renderer;this._setSize(a);let h=this._allocateTarget(),g=this._getSourceTarget(!0);e>0&&(g.texture.mipmapsAutoUpdate=!1);let v=f.autoClear,y=f.autoClearColor,_=f.autoClearDepth,w=f.autoClearStencil,C=t.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,C===null&&(t.background=f.getClearColor(P2));let b=new Qa(n,s,g);return b.position.copy(c),b.update(f,t),f.autoClear=v,f.autoClearColor=y,f.autoClearDepth=_,f.autoClearStencil=w,t.background=C,e>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hm,Cm(t))}_fromTexture(t,e){t.mapping===Kr||t.mapping===no?this._setSize(t.image.length===0?Hm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gm(t,!1,!1),n=Math.log2(t)-A2;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Kr||t.mapping===no?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Vm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L2(),this._integrationMaterial=N2());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/f0);for(let a=0;a<=n;a++){let c=i.lodToRoughness(a,n);if(a>n-C2)r.roughness.value=c,this._renderCube(t,a,this._integrationMaterial);else{let f=c>0?Math.log2(e)+.5*Math.log2(6/(h0*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=f,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=D2());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Gm(i,t,e){return new Fl(i,{minFilter:sr,generateMipmaps:t,type:vs,colorSpace:Zo,depthBuffer:e})}function Ol(i,t,e){return new os({name:i,uniforms:t,vertexShader:dn.cube_vert,fragmentShader:e,side:Ri,blending:ir,depthTest:!1,depthWrite:!1})}function L2(){return Ol("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h0}u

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
	`)}function N2(){return Ol("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:f0}},`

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
	`)}function D2(){return Ol("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R2}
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
	`)}function Vm(){return Ol("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Wm(){return Ol("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function U2(i){let t=new WeakMap,e=new WeakMap,n=null;function s(y,_=!1){return y==null?null:_?a(y):r(y)}function r(y){if(y&&y.isTexture){let _=y.mapping;if(_===vh||_===Mh)if(t.has(y)){let w=t.get(y).texture;return c(w,y.mapping)}else{let w=y.image;if(w&&w.height>0){let C=new Fl(w.height);return C.fromEquirectangularTexture(i,y),t.set(y,C),y.addEventListener("dispose",h),c(C.texture,y.mapping)}else return null}}return y}function a(y){if(y&&y.isTexture&&y.isPMREMTexture!==!0){let _=y.mapping,w=_===vh||_===Mh,C=_===Kr||_===no;if(w||C){let b=e.get(y),M=b!==void 0?b.texture.pmremVersion:0;if(y.isRenderTargetTexture&&y.pmremVersion!==M)return n===null&&(n=new ro(i)),b=w?n.fromEquirectangular(y,b):n.fromCubemap(y,b),b.texture.pmremVersion=y.pmremVersion,e.set(y,b),b.texture;if(b!==void 0)return b.texture;{let o=y.image;return w&&o&&o.height>0||C&&o&&f(o)?(n===null&&(n=new ro(i)),b=w?n.fromEquirectangular(y):n.fromCubemap(y),b.texture.pmremVersion=y.pmremVersion,e.set(y,b),y.addEventListener("dispose",g),b.texture):null}}}return y}function c(y,_){return _===vh?y.mapping=Kr:_===Mh&&(y.mapping=no),y}function f(y){let _=0,w=6;for(let C=0;C<w;C++)y[C]!==void 0&&_++;return _===w}function h(y){let _=y.target;_.removeEventListener("dispose",h);let w=t.get(_);w!==void 0&&(t.delete(_),w.dispose())}function g(y){let _=y.target;_.removeEventListener("dispose",g);let w=e.get(_);w!==void 0&&(e.delete(_),w.dispose())}function v(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:v}}function F2(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Wr("WebGLRenderer: "+n+" extension not supported."),s}}}function O2(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(w=>delete s[w]);function c(w){f(w.target)}function f(w){w.index!==null&&t.remove(w.index);for(let b in w.attributes)t.remove(w.attributes[b]);w.removeEventListener("dispose",c),delete s[w.id],a.unregister(w);let C=r.get(w);C&&(t.remove(C),r.delete(w)),n.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,e.memory.geometries--}function h(w,C){return s[C.id]!==void 0||(C.addEventListener("dispose",c),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function g(w){let C=w.attributes;for(let b in C)t.update(C[b],i.ARRAY_BUFFER)}function v(w){let C=w.index,b=w.attributes.position,M=0;if(b===void 0)return;let o=C!==null?C.array.length:b.array.length/3-1,P=b.count>=65535?nl:el,x=new P(Math.ceil(o/3)*6,1),E=x.array;if(C!==null){let m=C.array;M=C.version;for(let N=0,Q=0;N<o;N+=3){let V=m[N+0],Y=m[N+1],st=m[N+2];E[Q++]=V,E[Q++]=Y,E[Q++]=Y,E[Q++]=st,E[Q++]=st,E[Q++]=V}}else{M=b.version;for(let m=0,N=0;m<o;m+=3){let Q=m+0,V=m+1,Y=m+2;E[N++]=Q,E[N++]=V,E[N++]=V,E[N++]=Y,E[N++]=Y,E[N++]=Q}}x.version=M;let T=r.get(w);T&&t.remove(T),r.set(w,x)}function y(w){let C=r.get(w);if(C){let b=w.index;b!==null&&C.version<b.version&&v(w)}else v(w);return r.get(w)}function _(){for(let w in s){let C=s[w].deref();C!==void 0&&f(C)}}return{get:h,update:g,getWireframeAttribute:y,dispose:_}}function B2(i,t,e){let n;function s(v){n=v}let r,a;function c(v){r=v.type,a=v.bytesPerElement}function f(v,y){i.drawElements(n,y,r,v*a),e.update(y,n,1)}function h(v,y,_){_!==0&&(i.drawElementsInstanced(n,y,r,v*a,_),e.update(y,n,_))}function g(v,y,_){if(_===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,y,0,r,v,0,_);let C=0;for(let b=0;b<_;b++)C+=y[b];e.update(C,n,1)}this.setMode=s,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=g}function z2(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,c){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:je("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function k2(i,t,e){let n=new WeakMap,s=new Zn;function r(a,c,f){let h=a.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,v=g!==void 0?g.length:0,y=n.get(c);if(y===void 0||y.count!==v){let Q=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",Q)};y!==void 0&&y.texture.dispose();let _=c.morphAttributes.position!==void 0,w=c.morphAttributes.normal!==void 0,C=c.morphAttributes.color!==void 0,b=c.morphAttributes.position||[],M=c.morphAttributes.normal||[],o=c.morphAttributes.color||[],P=0;_===!0&&(P=1),w===!0&&(P=2),C===!0&&(P=3);let x=c.attributes.position.count*P,E=1;x>t.maxTextureSize&&(E=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*E*4*v),m=new jo(T,x,E,v);m.type=ls,m.needsUpdate=!0;let N=P*4;for(let V=0;V<v;V++){let Y=b[V],st=M[V],_t=o[V],q=x*E*4*V;for(let ut=0;ut<Y.count;ut++){let Mt=ut*N;_===!0&&(s.fromBufferAttribute(Y,ut),T[q+Mt+0]=s.x,T[q+Mt+1]=s.y,T[q+Mt+2]=s.z,T[q+Mt+3]=0),w===!0&&(s.fromBufferAttribute(st,ut),T[q+Mt+4]=s.x,T[q+Mt+5]=s.y,T[q+Mt+6]=s.z,T[q+Mt+7]=0),C===!0&&(s.fromBufferAttribute(_t,ut),T[q+Mt+8]=s.x,T[q+Mt+9]=s.y,T[q+Mt+10]=s.z,T[q+Mt+11]=_t.itemSize===4?s.w:1)}}y={count:v,texture:m,size:new Gt(x,E)},n.set(c,y),c.addEventListener("dispose",Q)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let _=0;for(let C=0;C<h.length;C++)_+=h[C];let w=c.morphTargetsRelative?1:1-_;f.getUniforms().setValue(i,"morphTargetBaseInfluence",w),f.getUniforms().setValue(i,"morphTargetInfluences",h)}f.getUniforms().setValue(i,"morphTargetsTexture",y.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",y.size)}return{update:r}}function H2(i,t,e,n,s){let r=new WeakMap;function a(h){let g=s.render.frame,v=h.geometry,y=t.get(h,v);if(r.get(y)!==g&&(t.update(y),r.set(y,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),r.get(h)!==g&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,g))),h.isSkinnedMesh){let _=h.skeleton;r.get(_)!==g&&(_.update(),r.set(_,g))}return y}function c(){r=new WeakMap}function f(h){let g=h.target;g.removeEventListener("dispose",f),n.releaseStatesOfObject(g),e.remove(g.instanceMatrix),g.instanceColor!==null&&e.remove(g.instanceColor)}return{update:a,dispose:c}}var G2={[Du]:"LINEAR_TONE_MAPPING",[Uu]:"REINHARD_TONE_MAPPING",[Fu]:"CINEON_TONE_MAPPING",[wl]:"ACES_FILMIC_TONE_MAPPING",[Bu]:"AGX_TONE_MAPPING",[zu]:"NEUTRAL_TONE_MAPPING",[Ou]:"CUSTOM_TONE_MAPPING"};function V2(i,t,e,n,s,r){let a=new Di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,f=null,h=null,g=new Qn;g.setAttribute("position",new fn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new fn([0,2,0,0,2,0],2));let v=new rh({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),y=new En(g,v),_=new qr(-1,1,1,-1,0,1),w=null,C=null,b=!1,M,o=null,P=[],x=!1;this.setSize=function(E,T){a.setSize(E,T),c!==null&&c.setSize(E,T),f!==null&&f.setSize(E,T);for(let m=0;m<P.length;m++){let N=P[m];N.setSize&&N.setSize(E,T)}},this.setEffects=function(E){P=E,x=P.length>0&&P[0].isRenderPass===!0;let T=a.width,m=a.height;P.length>0&&c===null&&(c=new Di(T,m,{type:vs,depthBuffer:!1,stencilBuffer:!1}),f=new Di(T,m,{type:vs,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&P.some(Q=>Q.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&h===null&&(h=new tr(T,m),r===!0&&(h.format=rr,h.type=$r)),a.dispose(),a.depthTexture=N?h:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let Q=0;Q<P.length;Q++){let V=P[Q];V.setSize&&V.setSize(T,m),N&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(h)}},this.begin=function(E,T){if(b||E.toneMapping===Os&&P.length===0)return!1;if(o=T,T!==null){let m=T.width,N=T.height;(a.width!==m||a.height!==N)&&this.setSize(m,N)}return x===!1&&E.setRenderTarget(a),M=E.toneMapping,E.toneMapping=Os,!0},this.hasRenderPass=function(){return x},this.end=function(E,T){E.toneMapping=M,b=!0;let m=a,N=c;for(let Q=0;Q<P.length;Q++){let V=P[Q];V.enabled!==!1&&(V.render(E,N,m,T),V.needsSwap!==!1&&(m=N,N=N===c?f:c))}if(w!==E.outputColorSpace||C!==E.toneMapping){w=E.outputColorSpace,C=E.toneMapping,v.defines={},Sn.getTransfer(w)===Un&&(v.defines.SRGB_TRANSFER="");let Q=G2[C];Q&&(v.defines[Q]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=m.texture,E.setRenderTarget(o),E.render(y,_),o=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){a.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),g.dispose(),v.dispose()}}var u0=new ki,d0=new tr(1,1),p0=new al(1),m0=new jo,g0=new $c,x0=new rl,Xm=[],Ym=[],qm=new Float32Array(16),Zm=new Float32Array(9),Jm=new Float32Array(4);function ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xm[s];if(r===void 0&&(r=new Float32Array(s),Xm[s]=r),t!==0){n.toArray(r,0);for(let a=1,c=0;a!==t;++a)c+=e,i[a].toArray(r,c)}return r}function gi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function xi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ff(i,t){let e=Ym[t];e===void 0&&(e=new Int32Array(t),Ym[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function W2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function X2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2fv(this.addr,t),xi(e,t)}}function Y2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(gi(e,t))return;i.uniform3fv(this.addr,t),xi(e,t)}}function q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4fv(this.addr,t),xi(e,t)}}function Z2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;Jm.set(n),i.uniformMatrix2fv(this.addr,!1,Jm),xi(e,n)}}function J2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;Zm.set(n),i.uniformMatrix3fv(this.addr,!1,Zm),xi(e,n)}}function K2(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(gi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),xi(e,t)}else{if(gi(e,n))return;qm.set(n),i.uniformMatrix4fv(this.addr,!1,qm),xi(e,n)}}function $2(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function j2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2iv(this.addr,t),xi(e,t)}}function Q2(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;i.uniform3iv(this.addr,t),xi(e,t)}}function ty(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4iv(this.addr,t),xi(e,t)}}function ey(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(gi(e,t))return;i.uniform2uiv(this.addr,t),xi(e,t)}}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(gi(e,t))return;i.uniform3uiv(this.addr,t),xi(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(gi(e,t))return;i.uniform4uiv(this.addr,t),xi(e,t)}}function uf(i){return i.version===0&&(i.compareFunction=Ju,i.needsUpdate=!0),i}function ry(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=uf(d0):r=u0,e.setTexture2D(t||r,s)}function ay(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||g0,s)}function oy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=uf(p0):r=x0,e.setTextureCube(t||r,s)}function ly(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||m0,s)}function cy(i){switch(i){case 5126:return W2;case 35664:return X2;case 35665:return Y2;case 35666:return q2;case 35674:return Z2;case 35675:return J2;case 35676:return K2;case 5124:case 35670:return $2;case 35667:case 35671:return j2;case 35668:case 35672:return Q2;case 35669:case 35673:return ty;case 5125:return ey;case 36294:return ny;case 36295:return iy;case 36296:return sy;case 35678:case 36198:case 36298:case 36306:case 35682:return ry;case 35679:case 36299:case 36307:return ay;case 35680:case 36300:case 36308:case 36293:return oy;case 36289:case 36303:case 36311:case 36292:return ly}}function hy(i,t){i.uniform1fv(this.addr,t)}function fy(i,t){let e=ao(t,this.size,2);i.uniform2fv(this.addr,e)}function uy(i,t){let e=ao(t,this.size,3);i.uniform3fv(this.addr,e)}function dy(i,t){let e=ao(t,this.size,4);i.uniform4fv(this.addr,e)}function py(i,t){let e=ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function my(i,t){let e=ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gy(i,t){let e=ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xy(i,t){i.uniform1iv(this.addr,t)}function _y(i,t){i.uniform2iv(this.addr,t)}function yy(i,t){i.uniform3iv(this.addr,t)}function vy(i,t){i.uniform4iv(this.addr,t)}function My(i,t){i.uniform1uiv(this.addr,t)}function by(i,t){i.uniform2uiv(this.addr,t)}function Sy(i,t){i.uniform3uiv(this.addr,t)}function Ey(i,t){i.uniform4uiv(this.addr,t)}function wy(i,t,e){let n=this.cache,s=t.length,r=ff(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=uf(d0):a=u0;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||a,r[c])}function Ty(i,t,e){let n=this.cache,s=t.length,r=ff(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||g0,r[a])}function Ay(i,t,e){let n=this.cache,s=t.length,r=ff(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=uf(p0):a=x0;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||a,r[c])}function Ry(i,t,e){let n=this.cache,s=t.length,r=ff(e,s);gi(n,r)||(i.uniform1iv(this.addr,r),xi(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||m0,r[a])}function Cy(i){switch(i){case 5126:return hy;case 35664:return fy;case 35665:return uy;case 35666:return dy;case 35674:return py;case 35675:return my;case 35676:return gy;case 5124:case 35670:return xy;case 35667:case 35671:return _y;case 35668:case 35672:return yy;case 35669:case 35673:return vy;case 5125:return My;case 36294:return by;case 36295:return Sy;case 36296:return Ey;case 35678:case 36198:case 36298:case 36306:case 35682:return wy;case 35679:case 36299:case 36307:return Ty;case 35680:case 36300:case 36308:case 36293:return Ay;case 36289:case 36303:case 36311:case 36292:return Ry}}var rd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=cy(e.type)}},ad=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Cy(e.type)}},od=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},id=/(\w+)(\])?(\[|\.)?/g;function Km(i,t){i.seq.push(t),i.map[t.id]=t}function Iy(i,t,e){let n=i.name,s=n.length;for(id.lastIndex=0;;){let r=id.exec(n),a=id.lastIndex,c=r[1],f=r[2]==="]",h=r[3];if(f&&(c=c|0),h===void 0||h==="["&&a+2===s){Km(e,h===void 0?new rd(c,i,t):new ad(c,i,t));break}else{let v=e.map[c];v===void 0&&(v=new od(c),Km(e,v)),e=v}}}var so=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let c=t.getActiveUniform(e,a),f=t.getUniformLocation(e,c.name);Iy(c,f,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let c=e[r],f=n[c.id];f.needsUpdate!==!1&&c.setValue(t,f.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $m(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Py=37297,Ly=0;function Ny(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let c=a+1;n.push(`${c===t?">":" "} ${c}: ${e[a]}`)}return n.join(`
`)}var jm=new tn;function Dy(i){Sn._getMatrix(jm,Sn.workingColorSpace,i);let t=`mat3( ${jm.elements.map(e=>e.toFixed(4))} )`;switch(Sn.getTransfer(i)){case Jo:return[t,"LinearTransferOETF"];case Un:return[t,"sRGBTransferOETF"];default:return $e("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Qm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let c=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ny(i.getShaderSource(t),c)}else return r}function Uy(i,t){let e=Dy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Fy={[Du]:"Linear",[Uu]:"Reinhard",[Fu]:"Cineon",[wl]:"ACESFilmic",[Bu]:"AgX",[zu]:"Neutral",[Ou]:"Custom"};function Oy(i,t){let e=Fy[t];return e===void 0?($e("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var cf=new K;function By(){Sn.getLuminanceCoefficients(cf);let i=cf.x.toFixed(4),t=cf.y.toFixed(4),e=cf.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ul).join(`
`)}function ky(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:c}}return e}function Ul(i){return i!==""}function t0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function e0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Gy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ld(i){return i.replace(Gy,Vy)}function Vy(i,t){let e=dn[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ld(e)}var Wy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function n0(i){return i.replace(Wy,Xy)}function Xy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function i0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Yy={[Zr]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function qy(i){return Yy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zy={[no]:"ENVMAP_MODE_REFRACTION"};function Jy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ky={[yh]:"ENVMAP_BLENDING_MULTIPLY",[pm]:"ENVMAP_BLENDING_MIX",[mm]:"ENVMAP_BLENDING_ADD"};function $y(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ky[i.combine]||"ENVMAP_BLENDING_NONE"}function jy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,c=e.fragmentShader,f=qy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Jy(e),v=$y(e),y=zy(e),_=ky(r),w=s.createProgram(),C,b,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ul).join(`
`),C.length>0&&(C+=`
`),b=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ul).join(`
`),b.length>0&&(b+=`
`)):(C=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ul).join(`
`),b=[i0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMap?"#define "+v:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Os?"#define TONE_MAPPING":"",e.toneMapping!==Os?dn.tonemapping_pars_fragment:"",e.toneMapping!==Os?Oy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",dn.colorspace_pars_fragment,Uy("linearToOutputTexel",e.outputColorSpace),By(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ul).join(`
`)),a=ld(a),a=t0(a,e),a=e0(a,e),c=ld(c),c=t0(c,e),c=e0(c,e),a=n0(a),c=n0(c),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,C=[y,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,b=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);let o=M+C+a,P=M+b+c,x=$m(s,s.VERTEX_SHADER,o),E=$m(s,s.FRAGMENT_SHADER,P);s.attachShader(w,x),s.attachShader(w,E),e.index0AttributeName!==void 0?s.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(w,0,"position"),s.linkProgram(w);function T(V){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(w)||"",st=s.getShaderInfoLog(x)||"",_t=s.getShaderInfoLog(E)||"",q=Y.trim(),ut=st.trim(),Mt=_t.trim(),dt=!0,Yt=!0;if(s.getProgramParameter(w,s.LINK_STATUS)===!1)if(dt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,w,x,E);else{let yt=Qm(s,x,"vertex"),St=Qm(s,E,"fragment");je("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(w,s.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+q+`
`+yt+`
`+St)}else q!==""?$e("WebGLProgram: Program Info Log:",q):(ut===""||Mt==="")&&(Yt=!1);Yt&&(V.diagnostics={runnable:dt,programLog:q,vertexShader:{log:ut,prefix:C},fragmentShader:{log:Mt,prefix:b}})}s.deleteShader(x),s.deleteShader(E),m=new so(s,w),N=Hy(s,w)}let m;this.getUniforms=function(){return m===void 0&&T(this),m};let N;this.getAttributes=function(){return N===void 0&&T(this),N};let Q=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return Q===!1&&(Q=s.getProgramParameter(w,Py)),Q},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ly++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=x,this.fragmentShader=E,this}var Qy=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new hd(t),e.set(t,n)),n}},hd=class{constructor(t){this.id=Qy++,this.code=t,this.usedTimes=0}};function tv(i){return i===Cr||i===Pl||i===Ll}function ev(i,t,e,n,s,r){let a=new Qo,c=new cd,f=new Set,h=[],g=new Map,v=n.logarithmicDepthBuffer,y={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(m){return f.add(m),m===0?"uv":`uv${m}`}function w(m,N,Q,V,Y,st){let _t=V.fog,q=Y.geometry,ut=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?V.environment:null,Mt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,dt=t.get(m.envMap||ut,Mt),Yt=y[m.type],yt=n.precision;m.precision!==null&&(yt=n.getMaxPrecision(m.precision),yt!==m.precision&&$e("WebGLProgram.getParameters:",m.precision,"not supported, using",yt,"instead."));let St=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,zt=St!==void 0?St.length:0,Ee=0;q.morphAttributes.position!==void 0&&(Ee=1),q.morphAttributes.normal!==void 0&&(Ee=2),q.morphAttributes.color!==void 0&&(Ee=3);let ze,Ct,he,Ht;if(Yt){let Xt=zs[Yt];ze=Xt.vertexShader,Ct=Xt.fragmentShader}else{ze=m.vertexShader,Ct=m.fragmentShader;let Xt=c.getVertexShaderStage(m),gn=c.getFragmentShaderStage(m);c.update(m,Xt,gn),he=Xt.id,Ht=gn.id}let Ge=i.getRenderTarget(),qt=i.state.buffers.depth.getReversed(),Le=Y.isInstancedMesh===!0,Fn=Y.isBatchedMesh===!0,Be=!!m.map,un=!!m.matcap,mn=!!dt,Rt=mn&&dt.isPMREMTexture===!0,ie=!!m.aoMap,se=!!m.lightMap,te=!!m.bumpMap&&m.wireframe===!1,Vt=!!m.normalMap,Ye=!!m.displacementMap,Et=!!m.emissiveMap,an=!!m.metalnessMap,on=!!m.roughnessMap,wn=m.anisotropy>0,Z=m.clearcoat>0,Vn=m.diffuseRoughness>0,hn=m.dispersion>0,Te=m.retroreflectivity>0,jt=m.iridescence>0,Gn=m.sheen>0,De=m.transmission>0,Ve=wn&&!!m.anisotropyMap,D=Z&&!!m.clearcoatMap,R=Z&&!!m.clearcoatNormalMap,ht=Z&&!!m.clearcoatRoughnessMap,Wt=Vn&&!!m.diffuseRoughnessMap,Dt=jt&&!!m.iridescenceMap,ee=jt&&!!m.iridescenceThicknessMap,Bt=Gn&&!!m.sheenColorMap,wt=Gn&&!!m.sheenRoughnessMap,Pt=!!m.specularMap,Kt=!!m.specularColorMap,W=!!m.specularIntensityMap,Lt=De&&!!m.transmissionMap,bt=De&&!!m.thicknessMap,ce=!!m.gradientMap,Qt=!!m.alphaMap,re=m.alphaTest>0,Ue=!!m.alphaHash,ln=!!m.extensions,Jt=Os;m.toneMapped&&(Ge===null||Ge.isXRRenderTarget===!0)&&(Jt=i.toneMapping);let We=Rt?dt.isCompressedCubeTexture?dt.image[0].mipmaps:dt.mipmaps:null,Ie={shaderID:Yt,shaderType:m.type,shaderName:m.name,vertexShader:ze,fragmentShader:Ct,defines:m.defines,customVertexShaderID:he,customFragmentShaderID:Ht,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:yt,batching:Fn,batchingColor:Fn&&Y._colorsTexture!==null,instancing:Le,instancingColor:Le&&Y.instanceColor!==null,instancingMorph:Le&&Y.morphTexture!==null,outputColorSpace:Ge===null?i.outputColorSpace:Ge.isXRRenderTarget===!0?Ge.texture.colorSpace:Sn.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Be,matcap:un,envMap:mn,envMapMode:mn&&dt.mapping,envMapPMREM:Rt,envMapMaxLod:Rt?We.length-1:null,envMapSize:Rt?We[0].width:null,aoMap:ie,lightMap:se,bumpMap:te,normalMap:Vt,displacementMap:Ye,emissiveMap:Et,normalMapObjectSpace:Vt&&m.normalMapType===_m,normalMapTangentSpace:Vt&&m.normalMapType===Nl,packedNormalMap:Vt&&m.normalMapType===Nl&&tv(m.normalMap.format),metalnessMap:an,roughnessMap:on,anisotropy:wn,anisotropyMap:Ve,clearcoat:Z,clearcoatMap:D,clearcoatNormalMap:R,clearcoatRoughnessMap:ht,diffuseRoughness:Vn,diffuseRoughnessMap:Wt,dispersion:hn,retroreflection:Te,iridescence:jt,iridescenceMap:Dt,iridescenceThicknessMap:ee,sheen:Gn,sheenColorMap:Bt,sheenRoughnessMap:wt,specularMap:Pt,specularColorMap:Kt,specularIntensityMap:W,transmission:De,transmissionMap:Lt,thicknessMap:bt,gradientMap:ce,opaque:m.transparent===!1&&m.blending===eo&&m.alphaToCoverage===!1,alphaMap:Qt,alphaTest:re,alphaHash:Ue,combine:m.combine,mapUv:Be&&_(m.map.channel),aoMapUv:ie&&_(m.aoMap.channel),lightMapUv:se&&_(m.lightMap.channel),bumpMapUv:te&&_(m.bumpMap.channel),normalMapUv:Vt&&_(m.normalMap.channel),displacementMapUv:Ye&&_(m.displacementMap.channel),emissiveMapUv:Et&&_(m.emissiveMap.channel),metalnessMapUv:an&&_(m.metalnessMap.channel),roughnessMapUv:on&&_(m.roughnessMap.channel),anisotropyMapUv:Ve&&_(m.anisotropyMap.channel),clearcoatMapUv:D&&_(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&_(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&_(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Wt&&_(m.diffuseRoughnessMap.channel),iridescenceMapUv:Dt&&_(m.iridescenceMap.channel),iridescenceThicknessMapUv:ee&&_(m.iridescenceThicknessMap.channel),sheenColorMapUv:Bt&&_(m.sheenColorMap.channel),sheenRoughnessMapUv:wt&&_(m.sheenRoughnessMap.channel),specularMapUv:Pt&&_(m.specularMap.channel),specularColorMapUv:Kt&&_(m.specularColorMap.channel),specularIntensityMapUv:W&&_(m.specularIntensityMap.channel),transmissionMapUv:Lt&&_(m.transmissionMap.channel),thicknessMapUv:bt&&_(m.thicknessMap.channel),alphaMapUv:Qt&&_(m.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Vt||wn),vertexNormals:!!q.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!q.attributes.uv&&(Be||Qt),fog:!!_t,useFog:m.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||q.attributes.normal===void 0&&Vt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:qt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:zt,morphTextureStride:Ee,numSunLights:N.sun.length,numDirLights:N.directional.length,numPointLights:N.point.length,numSpotLights:N.spot.length,numSpotLightMaps:N.spotLightMap.length,numRectAreaLights:N.rectArea.length,numHemiLights:N.hemi.length,numSunLightShadows:N.sunShadowMap.length,numDirLightShadows:N.directionalShadowMap.length,numPointLightShadows:N.pointShadowMap.length,numSpotLightShadows:N.spotShadowMap.length,numSpotLightShadowsWithMaps:N.numSpotLightShadowsWithMaps,numLightProbes:N.numLightProbes,numLightProbeGrids:st.filter(Xt=>Xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&Q.length>0,shadowMapType:i.shadowMap.type,toneMapping:Jt,decodeVideoTexture:Be&&m.map.isVideoTexture===!0&&Sn.getTransfer(m.map.colorSpace)===Un,decodeVideoTextureEmissive:Et&&m.emissiveMap.isVideoTexture===!0&&Sn.getTransfer(m.emissiveMap.colorSpace)===Un,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ei,flipSided:m.side===Ri,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:ln&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ln&&m.extensions.multiDraw===!0||Fn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ie.vertexUv1s=f.has(1),Ie.vertexUv2s=f.has(2),Ie.vertexUv3s=f.has(3),f.clear(),Ie}function C(m){let N=[];if(m.shaderID?N.push(m.shaderID):(N.push(m.customVertexShaderID),N.push(m.customFragmentShaderID)),m.defines!==void 0)for(let Q in m.defines)N.push(Q),N.push(m.defines[Q]);return m.isRawShaderMaterial===!1&&(b(N,m),M(N,m),N.push(i.outputColorSpace)),N.push(m.customProgramCacheKey),N.join()}function b(m,N){m.push(N.precision),m.push(N.outputColorSpace),m.push(N.envMapMode),m.push(N.envMapPMREM),m.push(N.envMapMaxLod),m.push(N.envMapSize),m.push(N.mapUv),m.push(N.alphaMapUv),m.push(N.lightMapUv),m.push(N.aoMapUv),m.push(N.bumpMapUv),m.push(N.normalMapUv),m.push(N.displacementMapUv),m.push(N.emissiveMapUv),m.push(N.metalnessMapUv),m.push(N.roughnessMapUv),m.push(N.anisotropyMapUv),m.push(N.clearcoatMapUv),m.push(N.clearcoatNormalMapUv),m.push(N.clearcoatRoughnessMapUv),m.push(N.diffuseRoughnessMapUv),m.push(N.iridescenceMapUv),m.push(N.iridescenceThicknessMapUv),m.push(N.sheenColorMapUv),m.push(N.sheenRoughnessMapUv),m.push(N.specularMapUv),m.push(N.specularColorMapUv),m.push(N.specularIntensityMapUv),m.push(N.transmissionMapUv),m.push(N.thicknessMapUv),m.push(N.combine),m.push(N.fogExp2),m.push(N.sizeAttenuation),m.push(N.morphTargetsCount),m.push(N.numSunLights),m.push(N.numDirLights),m.push(N.numPointLights),m.push(N.numSpotLights),m.push(N.numSpotLightMaps),m.push(N.numHemiLights),m.push(N.numRectAreaLights),m.push(N.numSunLightShadows),m.push(N.numDirLightShadows),m.push(N.numPointLightShadows),m.push(N.numSpotLightShadows),m.push(N.numSpotLightShadowsWithMaps),m.push(N.numLightProbes),m.push(N.numLightProbeGrids),m.push(N.shadowMapType),m.push(N.toneMapping),m.push(N.numClippingPlanes),m.push(N.numClipIntersection),m.push(N.depthPacking)}function M(m,N){a.disableAll(),N.instancing&&a.enable(0),N.instancingColor&&a.enable(1),N.instancingMorph&&a.enable(2),N.matcap&&a.enable(3),N.envMap&&a.enable(4),N.normalMapObjectSpace&&a.enable(5),N.normalMapTangentSpace&&a.enable(6),N.clearcoat&&a.enable(7),N.iridescence&&a.enable(8),N.alphaTest&&a.enable(9),N.vertexColors&&a.enable(10),N.vertexAlphas&&a.enable(11),N.vertexUv1s&&a.enable(12),N.vertexUv2s&&a.enable(13),N.vertexUv3s&&a.enable(14),N.vertexTangents&&a.enable(15),N.anisotropy&&a.enable(16),N.alphaHash&&a.enable(17),N.batching&&a.enable(18),N.dispersion&&a.enable(19),N.retroreflection&&a.enable(24),N.diffuseRoughness&&a.enable(25),N.batchingColor&&a.enable(20),N.gradientMap&&a.enable(21),N.packedNormalMap&&a.enable(22),N.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),N.fog&&a.enable(0),N.useFog&&a.enable(1),N.flatShading&&a.enable(2),N.logarithmicDepthBuffer&&a.enable(3),N.reversedDepthBuffer&&a.enable(4),N.skinning&&a.enable(5),N.morphTargets&&a.enable(6),N.morphNormals&&a.enable(7),N.morphColors&&a.enable(8),N.premultipliedAlpha&&a.enable(9),N.shadowMapEnabled&&a.enable(10),N.doubleSided&&a.enable(11),N.flipSided&&a.enable(12),N.useDepthPacking&&a.enable(13),N.dithering&&a.enable(14),N.transmission&&a.enable(15),N.sheen&&a.enable(16),N.opaque&&a.enable(17),N.pointsUvs&&a.enable(18),N.decodeVideoTexture&&a.enable(19),N.decodeVideoTextureEmissive&&a.enable(20),N.alphaToCoverage&&a.enable(21),N.numLightProbeGrids>0&&a.enable(22),N.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function o(m){let N=y[m.type],Q;if(N){let V=zs[N];Q=Bm.clone(V.uniforms)}else Q=m.uniforms;return Q}function P(m,N){let Q=g.get(N);return Q!==void 0?++Q.usedTimes:(Q=new jy(i,N,m,s),h.push(Q),g.set(N,Q)),Q}function x(m){if(--m.usedTimes===0){let N=h.indexOf(m);h[N]=h[h.length-1],h.pop(),g.delete(m.cacheKey),m.destroy()}}function E(m){c.remove(m)}function T(){c.dispose()}return{getParameters:w,getProgramCacheKey:C,getUniforms:o,acquireProgram:P,releaseProgram:x,releaseShaderCache:E,programs:h,dispose:T}}function nv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let c=i.get(a);return c===void 0&&(c={},i.set(a,c)),c}function n(a){i.delete(a)}function s(a,c,f){i.get(a)[c]=f}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function s0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function r0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(y){let _=0;return y.isInstancedMesh&&(_+=2),y.isSkinnedMesh&&(_+=1),_}function c(y,_,w,C,b,M){let o=i[t];return o===void 0?(o={id:y.id,object:y,geometry:_,material:w,materialVariant:a(y),groupOrder:C,renderOrder:y.renderOrder,z:b,group:M},i[t]=o):(o.id=y.id,o.object=y,o.geometry=_,o.material=w,o.materialVariant=a(y),o.groupOrder=C,o.renderOrder=y.renderOrder,o.z=b,o.group=M),t++,o}function f(y,_,w,C,b,M,o){o.reversedDepth===!0&&(b=-b);let P=c(y,_,w,C,b,M);w.transmission>0?n.push(P):w.transparent===!0?s.push(P):e.push(P)}function h(y,_,w,C,b,M){let o=c(y,_,w,C,b,M);w.transmission>0?n.unshift(o):w.transparent===!0?s.unshift(o):e.unshift(o)}function g(y,_){e.length>1&&e.sort(y||iv),n.length>1&&n.sort(_||s0),s.length>1&&s.sort(_||s0)}function v(){for(let y=t,_=i.length;y<_;y++){let w=i[y];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:f,unshift:h,finish:v,sort:g}}function sv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new r0,i.set(n,[a])):s>=r.length?(a=new r0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function rv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Oe};break;case"SpotLight":e={position:new K,direction:new K,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":e={color:new Oe,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function av(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var ov=0;function lv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function cv(i){let t=new rv,e=av(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new K);let s=new K,r=new Cn,a=new Cn;function c(h){let g=0,v=0,y=0;for(let st=0;st<9;st++)n.probe[st].set(0,0,0);let _=0,w=0,C=0,b=0,M=0,o=0,P=0,x=0,E=0,T=0,m=0,N=0,Q=0,V=0;h.sort(lv);for(let st=0,_t=h.length;st<_t;st++){let q=h[st],ut=q.color,Mt=q.intensity,dt=q.distance,Yt=null;if(q.shadow&&q.shadow.map&&(q.shadow.map.texture.format===Cr?Yt=q.shadow.map.texture:Yt=q.shadow.map.depthTexture||q.shadow.map.texture),q.isAmbientLight)g+=ut.r*Mt,v+=ut.g*Mt,y+=ut.b*Mt;else if(q.isLightProbe){for(let yt=0;yt<9;yt++)n.probe[yt].addScaledVector(q.sh.coefficients[yt],Mt);V++}else if(q.isSunLight){let yt=t.get(q);if(yt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let St=q.shadow,zt=e.get(q);zt.shadowIntensity=St.intensity,zt.shadowBias=St.bias,zt.shadowNormalBias=St.normalBias,zt.shadowRadius=St.radius,zt.shadowMapSize.copy(St.mapSize).multiply(St.getFrameExtents()),n.sunShadow[w]=zt,n.sunShadowMap[w]=Yt;let Ee=St.getViewportCount();for(let ze=0;ze<Ee;ze++)n.sunShadowMatrix[C+ze]=St.getMatrix(ze),n.sunShadowCascade[C+ze]=St._cascadeData[ze];C+=Ee,w++}n.sun[_]=yt,_++}else if(q.isDirectionalLight){let yt=t.get(q);if(yt.color.copy(q.color).multiplyScalar(q.intensity),q.castShadow){let St=q.shadow,zt=e.get(q);zt.shadowIntensity=St.intensity,zt.shadowBias=St.bias,zt.shadowNormalBias=St.normalBias,zt.shadowRadius=St.radius,zt.shadowMapSize=St.mapSize,n.directionalShadow[b]=zt,n.directionalShadowMap[b]=Yt,n.directionalShadowMatrix[b]=q.shadow.matrix,E++}n.directional[b]=yt,b++}else if(q.isSpotLight){let yt=t.get(q);yt.position.setFromMatrixPosition(q.matrixWorld),yt.color.copy(ut).multiplyScalar(Mt),yt.distance=dt,yt.coneCos=Math.cos(q.angle),yt.penumbraCos=Math.cos(q.angle*(1-q.penumbra)),yt.decay=q.decay,n.spot[o]=yt;let St=q.shadow;if(q.map&&(n.spotLightMap[N]=q.map,N++,St.updateMatrices(q),q.castShadow&&Q++),n.spotLightMatrix[o]=St.matrix,q.castShadow){let zt=e.get(q);zt.shadowIntensity=St.intensity,zt.shadowBias=St.bias,zt.shadowNormalBias=St.normalBias,zt.shadowRadius=St.radius,zt.shadowMapSize=St.mapSize,n.spotShadow[o]=zt,n.spotShadowMap[o]=Yt,m++}o++}else if(q.isRectAreaLight){let yt=t.get(q);yt.color.copy(ut).multiplyScalar(Mt),yt.halfWidth.set(q.width*.5,0,0),yt.halfHeight.set(0,q.height*.5,0),n.rectArea[P]=yt,P++}else if(q.isPointLight){let yt=t.get(q);if(yt.color.copy(q.color).multiplyScalar(q.intensity),yt.distance=q.distance,yt.decay=q.decay,q.castShadow){let St=q.shadow,zt=e.get(q);zt.shadowIntensity=St.intensity,zt.shadowBias=St.bias,zt.shadowNormalBias=St.normalBias,zt.shadowRadius=St.radius,zt.shadowMapSize=St.mapSize,zt.shadowCameraNear=St.camera.near,zt.shadowCameraFar=St.camera.far,n.pointShadow[M]=zt,n.pointShadowMap[M]=Yt,n.pointShadowMatrix[M]=q.shadow.matrix,T++}n.point[M]=yt,M++}else if(q.isHemisphereLight){let yt=t.get(q);yt.skyColor.copy(q.color).multiplyScalar(Mt),yt.groundColor.copy(q.groundColor).multiplyScalar(Mt),n.hemi[x]=yt,x++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=v,n.ambient[2]=y;let Y=n.hash;(Y.sunLength!==_||Y.directionalLength!==b||Y.pointLength!==M||Y.spotLength!==o||Y.rectAreaLength!==P||Y.hemiLength!==x||Y.numSunShadows!==w||Y.numDirectionalShadows!==E||Y.numPointShadows!==T||Y.numSpotShadows!==m||Y.numSpotMaps!==N||Y.numLightProbes!==V)&&(n.sun.length=_,n.directional.length=b,n.spot.length=o,n.rectArea.length=P,n.point.length=M,n.hemi.length=x,n.sunShadow.length=w,n.sunShadowMap.length=w,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=T,n.pointShadowMap.length=T,n.pointShadowMatrix.length=T,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+N-Q,n.spotLightMap.length=N,n.numSpotLightShadowsWithMaps=Q,n.numLightProbes=V,Y.sunLength=_,Y.directionalLength=b,Y.pointLength=M,Y.spotLength=o,Y.rectAreaLength=P,Y.hemiLength=x,Y.numSunShadows=w,Y.numDirectionalShadows=E,Y.numPointShadows=T,Y.numSpotShadows=m,Y.numSpotMaps=N,Y.numLightProbes=V,n.version=ov++)}function f(h,g){let v=0,y=0,_=0,w=0,C=0,b=0,M=g.matrixWorldInverse;for(let o=0,P=h.length;o<P;o++){let x=h[o];if(x.isSunLight){let E=n.sun[v];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(M),v++}else if(x.isDirectionalLight){let E=n.directional[y];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(M),y++}else if(x.isSpotLight){let E=n.spot[w];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(M),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(M),w++}else if(x.isRectAreaLight){let E=n.rectArea[C];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(M),a.identity(),r.copy(x.matrixWorld),r.premultiply(M),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),C++}else if(x.isPointLight){let E=n.point[_];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(M),_++}else if(x.isHemisphereLight){let E=n.hemi[b];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(M),b++}}}return{setup:c,setupView:f,state:n}}function a0(i){let t=new cv(i),e=[],n=[],s=[];function r(v){g.camera=v,e.length=0,n.length=0,s.length=0}function a(v){v.isLightProbeGrid?s.push(v):e.push(v)}function c(v){n.push(v)}function f(){t.setup(e),s.sort((v,y)=>v.priority-y.priority||v.id-y.id)}function h(v){t.setupView(e,v)}let g={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:f,setupLightsView:h,pushLight:a,pushShadow:c}}function hv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),c;return a===void 0?(c=new a0(i),t.set(s,[c])):r>=a.length?(c=new a0(i),a.push(c)):c=a[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var fv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,uv=`uniform sampler2D shadow_pass;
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
}`,dv=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],pv=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],o0=new Cn,Dl=new K,sd=new K;function mv(i,t,e){let n=new Er,s=new Gt,r=new Gt,a=new Zn,c=new ah,f=new oh,h={},g=e.maxTextureSize,v={[Rr]:Ri,[Ri]:Rr,[Ei]:Ei},y=new os({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:fv,fragmentShader:uv}),_=y.clone();_.defines.HORIZONTAL_PASS=1;let w=new Qn;w.setAttribute("position",new Si(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new En(w,y),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zr;let M=this.type;this.render=function(T,m,N){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||T.length===0)return;this.type===Jp&&($e("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Zr);let Q=i.getRenderTarget(),V=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),st=i.state;st.setBlending(ir),st.buffers.depth.getReversed()===!0?st.buffers.color.setClear(0,0,0,0):st.buffers.color.setClear(1,1,1,1),st.buffers.depth.setTest(!0),st.setScissorTest(!1);let _t=M!==this.type;_t&&m.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(ut=>ut.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,ut=T.length;q<ut;q++){let Mt=T[q],dt=Mt.shadow;if(dt===void 0){$e("WebGLShadowMap:",Mt,"has no shadow.");continue}if(dt.autoUpdate===!1&&dt.needsUpdate===!1)continue;s.copy(dt.mapSize);let Yt=dt.getFrameExtents();s.multiply(Yt),r.copy(dt.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/Yt.x),s.x=r.x*Yt.x,dt.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/Yt.y),s.y=r.y*Yt.y,dt.mapSize.y=r.y));let yt=i.state.buffers.depth.getReversed();if(dt.camera._reversedDepth=yt,dt.map===null||_t===!0){if(dt.map!==null&&(dt.map.depthTexture!==null&&(dt.map.depthTexture.dispose(),dt.map.depthTexture=null),dt.map.dispose()),this.type===to){if(Mt.isPointLight){$e("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}dt.map=new Di(s.x,s.y,{format:Cr,type:vs,minFilter:zi,magFilter:zi,generateMipmaps:!1}),dt.map.texture.name=Mt.name+".shadowMap",dt.map.depthTexture=new tr(s.x,s.y,ls),dt.map.depthTexture.name=Mt.name+".shadowMapDepth",dt.map.depthTexture.format=js,dt.map.depthTexture.compareFunction=null,dt.map.depthTexture.minFilter=ni,dt.map.depthTexture.magFilter=ni}else Mt.isPointLight?(dt.map=new Fl(s.x),dt.map.depthTexture=new al(s.x,ys)):(dt.map=new Di(s.x,s.y),dt.map.depthTexture=new tr(s.x,s.y,ys)),dt.map.depthTexture.name=Mt.name+".shadowMap",dt.map.depthTexture.format=js,this.type===Zr?(dt.map.depthTexture.compareFunction=yt?Zu:qu,dt.map.depthTexture.minFilter=zi,dt.map.depthTexture.magFilter=zi):(dt.map.depthTexture.compareFunction=null,dt.map.depthTexture.minFilter=ni,dt.map.depthTexture.magFilter=ni);dt.camera.updateProjectionMatrix()}dt.map.isWebGLCubeRenderTarget!==!0&&(dt.map.width!==s.x||dt.map.height!==s.y)&&dt.map.setSize(s.x,s.y);let St=dt.map.isWebGLCubeRenderTarget?6:dt.getViewportCount();Mt.isPointLight!==!0&&dt.updateMatrices(Mt,N);let zt=(dt.camera.layers.mask&4294967294)!==0?dt.camera.layers:N.layers;for(let Ee=0;Ee<St;Ee++){let ze=dt.getCamera(Ee);if(Mt.isPointLight){let Ct=dt.camera,he=dt.matrix,Ht=Mt.distance||Ct.far;Ht!==Ct.far&&(Ct.far=Ht,Ct.updateProjectionMatrix()),Dl.setFromMatrixPosition(Mt.matrixWorld),Ct.position.copy(Dl),sd.copy(Ct.position),sd.add(dv[Ee]),Ct.up.copy(pv[Ee]),Ct.lookAt(sd),Ct.updateMatrixWorld(),he.makeTranslation(-Dl.x,-Dl.y,-Dl.z),o0.multiplyMatrices(Ct.projectionMatrix,Ct.matrixWorldInverse),dt._frustum.setFromProjectionMatrix(o0,Ct.coordinateSystem,Ct.reversedDepth)}if(dt.map.isWebGLCubeRenderTarget)i.setRenderTarget(dt.map,Ee),i.clear();else{Ee===0&&(i.setRenderTarget(dt.map),i.clear());let Ct=dt.getViewport(Ee);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),st.viewport(a)}n=dt.getFrustum(Ee),x(m,N,ze,Mt,zt,this.type)}dt.isPointLightShadow!==!0&&this.type===to&&o(dt,N),dt.needsUpdate=!1}M=this.type,b.needsUpdate=!1,i.setRenderTarget(Q,V,Y)};function o(T,m){let N=t.update(C);y.defines.VSM_SAMPLES!==T.blurSamples&&(y.defines.VSM_SAMPLES=T.blurSamples,_.defines.VSM_SAMPLES=T.blurSamples,y.needsUpdate=!0,_.needsUpdate=!0),T.mapPass===null?T.mapPass=new Di(s.x,s.y,{format:Cr,type:vs}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),y.uniforms.shadow_pass.value=T.map.depthTexture,y.uniforms.resolution.value.set(T.map.width,T.map.height),y.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(m,null,N,y,C,null),_.uniforms.shadow_pass.value=T.mapPass.texture,_.uniforms.resolution.value.set(T.map.width,T.map.height),_.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(m,null,N,_,C,null)}function P(T,m,N,Q){let V=null,Y=N.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(Y!==void 0)V=Y;else if(V=N.isPointLight===!0?f:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let st=V.uuid,_t=m.uuid,q=h[st];q===void 0&&(q={},h[st]=q);let ut=q[_t];ut===void 0&&(ut=V.clone(),q[_t]=ut,m.addEventListener("dispose",E)),V=ut}if(V.visible=m.visible,V.wireframe=m.wireframe,Q===to?V.side=m.shadowSide!==null?m.shadowSide:m.side:V.side=m.shadowSide!==null?m.shadowSide:v[m.side],V.alphaMap=m.alphaMap,V.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,V.map=m.map,V.clipShadows=m.clipShadows,V.clippingPlanes=m.clippingPlanes,V.clipIntersection=m.clipIntersection,V.displacementMap=m.displacementMap,V.displacementScale=m.displacementScale,V.displacementBias=m.displacementBias,V.wireframeLinewidth=m.wireframeLinewidth,V.linewidth=m.linewidth,N.isPointLight===!0&&V.isMeshDistanceMaterial===!0){let st=i.properties.get(V);st.light=N}return V}function x(T,m,N,Q,V,Y){if(T.visible===!1)return;if(T.layers.test(V)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&Y===to)&&(!T.frustumCulled||T.intersectsFrustum(n))){T.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,T.matrixWorld);let q=t.update(T),ut=T.material;if(Array.isArray(ut)){let Mt=q.groups;for(let dt=0,Yt=Mt.length;dt<Yt;dt++){let yt=Mt[dt],St=ut[yt.materialIndex];if(St&&St.visible){let zt=P(T,St,Q,Y);T.onBeforeShadow(i,T,m,N,q,zt,yt),i.renderBufferDirect(N,null,q,zt,T,yt),T.onAfterShadow(i,T,m,N,q,zt,yt)}}}else if(ut.visible){let Mt=P(T,ut,Q,Y);T.onBeforeShadow(i,T,m,N,q,Mt,null),i.renderBufferDirect(N,null,q,Mt,T,null),T.onAfterShadow(i,T,m,N,q,Mt,null)}}let _t=T.children;for(let q=0,ut=_t.length;q<ut;q++)x(_t[q],m,N,Q,V,Y)}function E(T){T.target.removeEventListener("dispose",E);for(let N in h){let Q=h[N],V=T.target.uuid;V in Q&&(Q[V].dispose(),delete Q[V])}}}function gv(i,t){function e(){let W=!1,Lt=new Zn,bt=null,ce=new Zn(0,0,0,0);return{setMask:function(Qt){bt!==Qt&&!W&&(i.colorMask(Qt,Qt,Qt,Qt),bt=Qt)},setLocked:function(Qt){W=Qt},setClear:function(Qt,re,Ue,ln,Jt){Jt===!0&&(Qt*=ln,re*=ln,Ue*=ln),Lt.set(Qt,re,Ue,ln),ce.equals(Lt)===!1&&(i.clearColor(Qt,re,Ue,ln),ce.copy(Lt))},reset:function(){W=!1,bt=null,ce.set(-1,0,0,0)}}}function n(){let W=!1,Lt=!1,bt=null,ce=null,Qt=null;return{setReversed:function(re){if(Lt!==re){let Ue=t.get("EXT_clip_control");re?Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.ZERO_TO_ONE_EXT):Ue.clipControlEXT(Ue.LOWER_LEFT_EXT,Ue.NEGATIVE_ONE_TO_ONE_EXT),Lt=re;let ln=Qt;Qt=null,this.setClear(ln)}},getReversed:function(){return Lt},setTest:function(re){re?qt(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(re){bt!==re&&!W&&(i.depthMask(re),bt=re)},setFunc:function(re){if(Lt&&(re=Rm[re]),ce!==re){switch(re){case zc:i.depthFunc(i.NEVER);break;case kc:i.depthFunc(i.ALWAYS);break;case Hc:i.depthFunc(i.LESS);break;case Fa:i.depthFunc(i.LEQUAL);break;case Gc:i.depthFunc(i.EQUAL);break;case Vc:i.depthFunc(i.GEQUAL);break;case Wc:i.depthFunc(i.GREATER);break;case Xc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=re}},setLocked:function(re){W=re},setClear:function(re){Qt!==re&&(Qt=re,Lt&&(re=1-re),i.clearDepth(re))},reset:function(){W=!1,bt=null,ce=null,Qt=null,Lt=!1}}}function s(){let W=!1,Lt=null,bt=null,ce=null,Qt=null,re=null,Ue=null,ln=null,Jt=null;return{setTest:function(We){W||(We?qt(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(We){Lt!==We&&!W&&(i.stencilMask(We),Lt=We)},setFunc:function(We,Ie,Xt){(bt!==We||ce!==Ie||Qt!==Xt)&&(i.stencilFunc(We,Ie,Xt),bt=We,ce=Ie,Qt=Xt)},setOp:function(We,Ie,Xt){(re!==We||Ue!==Ie||ln!==Xt)&&(i.stencilOp(We,Ie,Xt),re=We,Ue=Ie,ln=Xt)},setLocked:function(We){W=We},setClear:function(We){Jt!==We&&(i.clearStencil(We),Jt=We)},reset:function(){W=!1,Lt=null,bt=null,ce=null,Qt=null,re=null,Ue=null,ln=null,Jt=null}}}let r=new e,a=new n,c=new s,f={},h=new WeakMap,g={},v={},y={},_=new WeakMap,w=[],C=null,b=!1,M=null,o=null,P=null,x=null,E=null,T=null,m=null,N=new Oe(0,0,0),Q=0,V=!1,Y=null,st=null,_t=null,q=null,ut=null,Mt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),dt=!1,Yt=0,yt=i.getParameter(i.VERSION);yt.indexOf("WebGL")!==-1?(Yt=parseFloat(/^WebGL (\d)/.exec(yt)[1]),dt=Yt>=1):yt.indexOf("OpenGL ES")!==-1&&(Yt=parseFloat(/^OpenGL ES (\d)/.exec(yt)[1]),dt=Yt>=2);let St=null,zt={},Ee=i.getParameter(i.SCISSOR_BOX),ze=i.getParameter(i.VIEWPORT),Ct=new Zn().fromArray(Ee),he=new Zn().fromArray(ze);function Ht(W,Lt,bt,ce){let Qt=new Uint8Array(4),re=i.createTexture();i.bindTexture(W,re),i.texParameteri(W,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(W,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ue=0;Ue<bt;Ue++)W===i.TEXTURE_3D||W===i.TEXTURE_2D_ARRAY?i.texImage3D(Lt,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,Qt):i.texImage2D(Lt+Ue,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Qt);return re}let Ge={};Ge[i.TEXTURE_2D]=Ht(i.TEXTURE_2D,i.TEXTURE_2D,1),Ge[i.TEXTURE_CUBE_MAP]=Ht(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ge[i.TEXTURE_2D_ARRAY]=Ht(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ge[i.TEXTURE_3D]=Ht(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),c.setClear(0),qt(i.DEPTH_TEST),a.setFunc(Fa),te(!1),Vt(Ru),qt(i.CULL_FACE),ie(ir);function qt(W){g[W]!==!0&&(i.enable(W),g[W]=!0)}function Le(W){g[W]!==!1&&(i.disable(W),g[W]=!1)}function Fn(W,Lt){return y[W]!==Lt?(i.bindFramebuffer(W,Lt),y[W]=Lt,W===i.DRAW_FRAMEBUFFER&&(y[i.FRAMEBUFFER]=Lt),W===i.FRAMEBUFFER&&(y[i.DRAW_FRAMEBUFFER]=Lt),!0):!1}function Be(W,Lt){let bt=w,ce=!1;if(W){bt=_.get(Lt),bt===void 0&&(bt=[],_.set(Lt,bt));let Qt=W.textures;if(bt.length!==Qt.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let re=0,Ue=Qt.length;re<Ue;re++)bt[re]=i.COLOR_ATTACHMENT0+re;bt.length=Qt.length,ce=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,ce=!0);ce&&i.drawBuffers(bt)}function un(W){return C!==W?(i.useProgram(W),C=W,!0):!1}let mn={[Jr]:i.FUNC_ADD,[$p]:i.FUNC_SUBTRACT,[jp]:i.FUNC_REVERSE_SUBTRACT};mn[Qp]=i.MIN,mn[tm]=i.MAX;let Rt={[em]:i.ZERO,[nm]:i.ONE,[im]:i.SRC_COLOR,[Lu]:i.SRC_ALPHA,[cm]:i.SRC_ALPHA_SATURATE,[om]:i.DST_COLOR,[rm]:i.DST_ALPHA,[sm]:i.ONE_MINUS_SRC_COLOR,[Nu]:i.ONE_MINUS_SRC_ALPHA,[lm]:i.ONE_MINUS_DST_COLOR,[am]:i.ONE_MINUS_DST_ALPHA,[hm]:i.CONSTANT_COLOR,[fm]:i.ONE_MINUS_CONSTANT_COLOR,[um]:i.CONSTANT_ALPHA,[dm]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(W,Lt,bt,ce,Qt,re,Ue,ln,Jt,We){if(W===ir){b===!0&&(Le(i.BLEND),b=!1);return}if(b===!1&&(qt(i.BLEND),b=!0),W!==Kp){if(W!==M||We!==V){if((o!==Jr||E!==Jr)&&(i.blendEquation(i.FUNC_ADD),o=Jr,E=Jr),We)switch(W){case eo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFunc(i.ONE,i.ONE);break;case Iu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Pu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:je("WebGLState: Invalid blending: ",W);break}else switch(W){case eo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Iu:je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pu:je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:je("WebGLState: Invalid blending: ",W);break}P=null,x=null,T=null,m=null,N.set(0,0,0),Q=0,M=W,V=We}return}Qt=Qt||Lt,re=re||bt,Ue=Ue||ce,(Lt!==o||Qt!==E)&&(i.blendEquationSeparate(mn[Lt],mn[Qt]),o=Lt,E=Qt),(bt!==P||ce!==x||re!==T||Ue!==m)&&(i.blendFuncSeparate(Rt[bt],Rt[ce],Rt[re],Rt[Ue]),P=bt,x=ce,T=re,m=Ue),(ln.equals(N)===!1||Jt!==Q)&&(i.blendColor(ln.r,ln.g,ln.b,Jt),N.copy(ln),Q=Jt),M=W,V=!1}function se(W,Lt){W.side===Ei?Le(i.CULL_FACE):qt(i.CULL_FACE);let bt=W.side===Ri;Lt&&(bt=!bt),te(bt),W.blending===eo&&W.transparent===!1?ie(ir):ie(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),a.setFunc(W.depthFunc),a.setTest(W.depthTest),a.setMask(W.depthWrite),r.setMask(W.colorWrite);let ce=W.stencilWrite;c.setTest(ce),ce&&(c.setMask(W.stencilWriteMask),c.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),c.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Et(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?qt(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function te(W){Y!==W&&(W?i.frontFace(i.CW):i.frontFace(i.CCW),Y=W)}function Vt(W){W!==qp?(qt(i.CULL_FACE),W!==st&&(W===Ru?i.cullFace(i.BACK):W===Zp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),st=W}function Ye(W){W!==_t&&(dt&&i.lineWidth(W),_t=W)}function Et(W,Lt,bt){W?(qt(i.POLYGON_OFFSET_FILL),(q!==Lt||ut!==bt)&&(q=Lt,ut=bt,a.getReversed()&&(Lt=-Lt,bt=-bt),i.polygonOffset(Lt,bt))):Le(i.POLYGON_OFFSET_FILL)}function an(W){W?qt(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function on(W){W===void 0&&(W=i.TEXTURE0+Mt-1),St!==W&&(i.activeTexture(W),St=W)}function wn(W,Lt,bt){bt===void 0&&(St===null?bt=i.TEXTURE0+Mt-1:bt=St);let ce=zt[bt];ce===void 0&&(ce={type:void 0,texture:void 0},zt[bt]=ce),(ce.type!==W||ce.texture!==Lt)&&(St!==bt&&(i.activeTexture(bt),St=bt),i.bindTexture(W,Lt||Ge[W]),ce.type=W,ce.texture=Lt)}function Z(){let W=zt[St];W!==void 0&&W.type!==void 0&&(i.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function Vn(){try{i.compressedTexImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function hn(){try{i.compressedTexImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function Te(){try{i.texSubImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function jt(){try{i.texSubImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function Gn(){try{i.compressedTexSubImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function De(){try{i.compressedTexSubImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function Ve(){try{i.texStorage2D(...arguments)}catch(W){je("WebGLState:",W)}}function D(){try{i.texStorage3D(...arguments)}catch(W){je("WebGLState:",W)}}function R(){try{i.texImage2D(...arguments)}catch(W){je("WebGLState:",W)}}function ht(){try{i.texImage3D(...arguments)}catch(W){je("WebGLState:",W)}}function Wt(W){return v[W]!==void 0?v[W]:i.getParameter(W)}function Dt(W,Lt){v[W]!==Lt&&(i.pixelStorei(W,Lt),v[W]=Lt)}function ee(W){Ct.equals(W)===!1&&(i.scissor(W.x,W.y,W.z,W.w),Ct.copy(W))}function Bt(W){he.equals(W)===!1&&(i.viewport(W.x,W.y,W.z,W.w),he.copy(W))}function wt(W,Lt){let bt=h.get(Lt);bt===void 0&&(bt=new WeakMap,h.set(Lt,bt));let ce=bt.get(W);ce===void 0&&(ce=i.getUniformBlockIndex(Lt,W.name),i.uniformBlockBinding(Lt,ce,ce),bt.set(W,ce))}function Pt(W,Lt,bt){let Qt=h.get(Lt).get(W);f[Qt]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Qt,bt),f[Qt]=bt)}function Kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),g={},v={},St=null,zt={},y={},f={},_=new WeakMap,w=[],C=null,b=!1,M=null,o=null,P=null,x=null,E=null,T=null,m=null,N=new Oe(0,0,0),Q=0,V=!1,Y=null,st=null,_t=null,q=null,ut=null,Ct.set(0,0,i.canvas.width,i.canvas.height),he.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),c.reset()}return{buffers:{color:r,depth:a,stencil:c},enable:qt,disable:Le,bindFramebuffer:Fn,drawBuffers:Be,useProgram:un,setBlending:ie,setMaterial:se,setFlipSided:te,setCullFace:Vt,setLineWidth:Ye,setPolygonOffset:Et,setScissorTest:an,activeTexture:on,bindTexture:wn,unbindTexture:Z,compressedTexImage2D:Vn,compressedTexImage3D:hn,texImage2D:R,texImage3D:ht,pixelStorei:Dt,getParameter:Wt,updateUBOMapping:wt,uniformBlockBinding:Pt,texStorage2D:Ve,texStorage3D:D,texSubImage2D:Te,texSubImage3D:jt,compressedTexSubImage2D:Gn,compressedTexSubImage3D:De,scissor:ee,viewport:Bt,reset:Kt}}function xv(i,t,e,n,s,r,a){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,g=new WeakMap,v=new Set,y,_=new WeakMap,w=new Set,C=new FinalizationRegistry(D=>w.delete(D)),b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function M(D,R){return b?new OffscreenCanvas(D,R):Ko("canvas")}function o(D,R,ht){let Wt=1,Dt=Ve(D);if((Dt.width>ht||Dt.height>ht)&&(Wt=ht/Math.max(Dt.width,Dt.height)),Wt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let ee=Math.floor(Wt*Dt.width),Bt=Math.floor(Wt*Dt.height);y===void 0&&(y=M(ee,Bt));let wt=R?M(ee,Bt):y;return wt.width=ee,wt.height=Bt,wt.getContext("2d").drawImage(D,0,0,ee,Bt),$e("WebGLRenderer: Texture has been resized from ("+Dt.width+"x"+Dt.height+") to ("+ee+"x"+Bt+")."),wt}else return"data"in D&&$e("WebGLRenderer: Image in DataTexture is too big ("+Dt.width+"x"+Dt.height+")."),D;return D}function P(D){return D.generateMipmaps}function x(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(D,R,ht,Wt,Dt,ee=!1){if(D!==null){if(i[D]!==void 0)return i[D];$e("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Bt;Wt&&(Bt=t.get("EXT_texture_norm16"),Bt||$e("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let wt=R;if(R===i.RED&&(ht===i.FLOAT&&(wt=i.R32F),ht===i.HALF_FLOAT&&(wt=i.R16F),ht===i.UNSIGNED_BYTE&&(wt=i.R8),ht===i.UNSIGNED_SHORT&&Bt&&(wt=Bt.R16_EXT),ht===i.SHORT&&Bt&&(wt=Bt.R16_SNORM_EXT)),R===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(wt=i.R8UI),ht===i.UNSIGNED_SHORT&&(wt=i.R16UI),ht===i.UNSIGNED_INT&&(wt=i.R32UI),ht===i.BYTE&&(wt=i.R8I),ht===i.SHORT&&(wt=i.R16I),ht===i.INT&&(wt=i.R32I)),R===i.RG&&(ht===i.FLOAT&&(wt=i.RG32F),ht===i.HALF_FLOAT&&(wt=i.RG16F),ht===i.UNSIGNED_BYTE&&(wt=i.RG8),ht===i.UNSIGNED_SHORT&&Bt&&(wt=Bt.RG16_EXT),ht===i.SHORT&&Bt&&(wt=Bt.RG16_SNORM_EXT)),R===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(wt=i.RG8UI),ht===i.UNSIGNED_SHORT&&(wt=i.RG16UI),ht===i.UNSIGNED_INT&&(wt=i.RG32UI),ht===i.BYTE&&(wt=i.RG8I),ht===i.SHORT&&(wt=i.RG16I),ht===i.INT&&(wt=i.RG32I)),R===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(wt=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(wt=i.RGB16UI),ht===i.UNSIGNED_INT&&(wt=i.RGB32UI),ht===i.BYTE&&(wt=i.RGB8I),ht===i.SHORT&&(wt=i.RGB16I),ht===i.INT&&(wt=i.RGB32I)),R===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(wt=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(wt=i.RGBA16UI),ht===i.UNSIGNED_INT&&(wt=i.RGBA32UI),ht===i.BYTE&&(wt=i.RGBA8I),ht===i.SHORT&&(wt=i.RGBA16I),ht===i.INT&&(wt=i.RGBA32I)),R===i.RGB&&(ht===i.UNSIGNED_SHORT&&Bt&&(wt=Bt.RGB16_EXT),ht===i.SHORT&&Bt&&(wt=Bt.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(wt=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(wt=i.R11F_G11F_B10F)),R===i.RGBA){let Pt=ee?Jo:Sn.getTransfer(Dt);ht===i.FLOAT&&(wt=i.RGBA32F),ht===i.HALF_FLOAT&&(wt=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(wt=Pt===Un?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&Bt&&(wt=Bt.RGBA16_EXT),ht===i.SHORT&&Bt&&(wt=Bt.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(wt=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(wt=i.RGB5_A1)}return(wt===i.R16F||wt===i.R32F||wt===i.RG16F||wt===i.RG32F||wt===i.RGBA16F||wt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),wt}function m(D,R){let ht;return D?R===null||R===ys||R===$r?ht=i.DEPTH24_STENCIL8:R===ls?ht=i.DEPTH32F_STENCIL8:R===io&&(ht=i.DEPTH24_STENCIL8,$e("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===ys||R===$r?ht=i.DEPTH_COMPONENT24:R===ls?ht=i.DEPTH_COMPONENT32F:R===io&&(ht=i.DEPTH_COMPONENT16),ht}function N(D,R){return P(D)===!0||D.isFramebufferTexture&&D.minFilter!==ni&&D.minFilter!==zi?Math.log2(Math.max(R.width,R.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?R.mipmaps.length:1}function Q(D){let R=new WeakRef(D);n.get(D).__ref=R,w.add(R),C.register(D,R,R)}function V(D){let R=n.get(D).__ref;R!==void 0&&(w.delete(R),C.unregister(R))}function Y(D){_t(D.target)}function st(D){q(D.target)}function _t(D){D.removeEventListener("dispose",Y),V(D),Mt(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&v.delete(D)}function q(D){D.removeEventListener("dispose",st),V(D),Yt(D)}function ut(){for(let D of w){let R=D.deref();R!==void 0&&(R.isRenderTarget===!0?q(R):_t(R))}w.clear(),v.clear()}function Mt(D){let R=n.get(D);if(R.__webglInit===void 0)return;let ht=D.source,Wt=_.get(ht);if(Wt){let Dt=Wt[R.__cacheKey];Dt.usedTimes--,Dt.usedTimes===0&&dt(D),Object.keys(Wt).length===0&&_.delete(ht)}n.remove(D)}function dt(D){let R=n.get(D);i.deleteTexture(R.__webglTexture);let ht=D.source,Wt=_.get(ht);delete Wt[R.__cacheKey],a.memory.textures--}function Yt(D){let R=n.get(D);R.__depthDisposeCallback&&R.__depthDisposeCallback();let ht=D.depthTexture;if(ht&&ht.renderTarget===D&&_t(ht),D.isWebGLCubeRenderTarget)for(let Dt=0;Dt<6;Dt++){if(Array.isArray(R.__webglFramebuffer[Dt]))for(let ee=0;ee<R.__webglFramebuffer[Dt].length;ee++)i.deleteFramebuffer(R.__webglFramebuffer[Dt][ee]);else i.deleteFramebuffer(R.__webglFramebuffer[Dt]);R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer[Dt])}else{if(Array.isArray(R.__webglFramebuffer))for(let Dt=0;Dt<R.__webglFramebuffer.length;Dt++)i.deleteFramebuffer(R.__webglFramebuffer[Dt]);else i.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&i.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&i.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let Dt=0;Dt<R.__webglColorRenderbuffer.length;Dt++)R.__webglColorRenderbuffer[Dt]&&i.deleteRenderbuffer(R.__webglColorRenderbuffer[Dt]);R.__webglDepthRenderbuffer&&i.deleteRenderbuffer(R.__webglDepthRenderbuffer)}let Wt=D.textures;for(let Dt=0,ee=Wt.length;Dt<ee;Dt++){let Bt=n.get(Wt[Dt]);Bt.__webglTexture&&(i.deleteTexture(Bt.__webglTexture),a.memory.textures--),n.remove(Wt[Dt])}n.remove(D)}let yt=0;function St(){yt=0}function zt(){return yt}function Ee(D){yt=D}function ze(){let D=yt;return D>=s.maxTextures&&$e("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),yt+=1,D}function Ct(D){let R=[];return R.push(D.wrapS),R.push(D.wrapT),R.push(D.wrapR||0),R.push(D.magFilter),R.push(D.minFilter),R.push(D.anisotropy),R.push(D.internalFormat),R.push(D.format),R.push(D.type),R.push(D.generateMipmaps),R.push(D.mipmapsAutoUpdate),R.push(D.premultiplyAlpha),R.push(D.flipY),R.push(D.unpackAlignment),R.push(D.colorSpace),R.join()}function he(D,R){let ht=n.get(D);if(D.isVideoTexture&&Gn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&ht.__version!==D.version){let Wt=D.image;if(Wt===null)$e("WebGLRenderer: Texture marked for update but no image data found.");else if(Wt.complete===!1)$e("WebGLRenderer: Texture marked for update but image is incomplete");else{se(ht,D,R);return}}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+R)}function Ht(D,R){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){se(ht,D,R);return}else D.isExternalTexture&&(ht.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+R)}function Ge(D,R){let ht=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&ht.__version!==D.version){se(ht,D,R);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+R)}function qt(D,R){let ht=n.get(D);if(D.version>0&&ht.__version!==D.version){te(ht,D,R);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+R)}let Le={[Oa]:i.REPEAT,[Is]:i.CLAMP_TO_EDGE,[Yc]:i.MIRRORED_REPEAT},Fn={[ni]:i.NEAREST,[gm]:i.NEAREST_MIPMAP_NEAREST,[Tl]:i.NEAREST_MIPMAP_LINEAR,[zi]:i.LINEAR,[bh]:i.LINEAR_MIPMAP_NEAREST,[sr]:i.LINEAR_MIPMAP_LINEAR},Be={[vm]:i.NEVER,[Ju]:i.ALWAYS,[Mm]:i.LESS,[qu]:i.LEQUAL,[bm]:i.EQUAL,[Zu]:i.GEQUAL,[Sm]:i.GREATER,[Em]:i.NOTEQUAL};function un(D,R){if(R.type===ls&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===zi||R.magFilter===bh||R.magFilter===Tl||R.magFilter===sr||R.minFilter===zi||R.minFilter===bh||R.minFilter===Tl||R.minFilter===sr)&&$e("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,Le[R.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Le[R.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Le[R.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Fn[R.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Fn[R.minFilter]),R.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,Be[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===ni||R.minFilter!==Tl&&R.minFilter!==sr||R.type===ls&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||n.get(R).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,s.getMaxAnisotropy())),n.get(R).__currentAnisotropy=R.anisotropy}}}function mn(D,R){let ht=!1;D.__webglInit===void 0&&(D.__webglInit=!0,R.addEventListener("dispose",Y),Q(R));let Wt=R.source,Dt=_.get(Wt);Dt===void 0&&(Dt={},_.set(Wt,Dt));let ee=Ct(R);if(ee!==D.__cacheKey){Dt[ee]===void 0&&(Dt[ee]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ht=!0),Dt[ee].usedTimes++;let Bt=Dt[D.__cacheKey];Bt!==void 0&&(Dt[D.__cacheKey].usedTimes--,Bt.usedTimes===0&&dt(R)),D.__cacheKey=ee,D.__webglTexture=Dt[ee].texture}return ht}function Rt(D,R,ht){return Math.floor(Math.floor(D/ht)/R)}function ie(D,R,ht,Wt){let ee=D.updateRanges;if(ee.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,R.width,R.height,ht,Wt,R.data);else{ee.sort((W,Lt)=>W.start-Lt.start);let Bt=0;for(let W=1;W<ee.length;W++){let Lt=ee[Bt],bt=ee[W],ce=Lt.start+Lt.count,Qt=Rt(bt.start,R.width,4),re=Rt(Lt.start,R.width,4);bt.start<=ce+1&&Qt===re&&Rt(bt.start+bt.count-1,R.width,4)===Qt?Lt.count=Math.max(Lt.count,bt.start+bt.count-Lt.start):(++Bt,ee[Bt]=bt)}ee.length=Bt+1;let wt=e.getParameter(i.UNPACK_ROW_LENGTH),Pt=e.getParameter(i.UNPACK_SKIP_PIXELS),Kt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,R.width);for(let W=0,Lt=ee.length;W<Lt;W++){let bt=ee[W],ce=Math.floor(bt.start/4),Qt=Math.ceil(bt.count/4),re=ce%R.width,Ue=Math.floor(ce/R.width),ln=Qt,Jt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,re),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ue),e.texSubImage2D(i.TEXTURE_2D,0,re,Ue,ln,Jt,ht,Wt,R.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,wt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Kt)}}function se(D,R,ht){let Wt=i.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Wt=i.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Wt=i.TEXTURE_3D);let Dt=mn(D,R),ee=R.source;e.bindTexture(Wt,D.__webglTexture,i.TEXTURE0+ht);let Bt=n.get(ee);if(ee.version!==Bt.__version||Dt===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){let Jt=Sn.getPrimaries(Sn.workingColorSpace),We=R.colorSpace===ar?null:Sn.getPrimaries(R.colorSpace),Ie=R.colorSpace===ar||Jt===We?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment);let Pt=o(R.image,!1,s.maxTextureSize);Pt=De(R,Pt);let Kt=r.convert(R.format,R.colorSpace),W=r.convert(R.type),Lt=T(R.internalFormat,Kt,W,R.normalized,R.colorSpace,R.isVideoTexture);un(Wt,R);let bt,ce=R.mipmaps,Qt=R.isVideoTexture!==!0,re=Bt.__version===void 0||Dt===!0,Ue=ee.dataReady,ln=N(R,Pt);if(R.isDepthTexture)Lt=m(R.format===rr,R.type),re&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Lt,Pt.width,Pt.height):e.texImage2D(i.TEXTURE_2D,0,Lt,Pt.width,Pt.height,0,Kt,W,null));else if(R.isDataTexture)if(ce.length>0){Qt&&re&&e.texStorage2D(i.TEXTURE_2D,ln,Lt,ce[0].width,ce[0].height);for(let Jt=0,We=ce.length;Jt<We;Jt++)bt=ce[Jt],Qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Jt,0,0,bt.width,bt.height,Kt,W,bt.data):e.texImage2D(i.TEXTURE_2D,Jt,Lt,bt.width,bt.height,0,Kt,W,bt.data);R.generateMipmaps=!1}else Qt?(re&&e.texStorage2D(i.TEXTURE_2D,ln,Lt,Pt.width,Pt.height),Ue&&ie(R,Pt,Kt,W)):e.texImage2D(i.TEXTURE_2D,0,Lt,Pt.width,Pt.height,0,Kt,W,Pt.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Qt&&re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ln,Lt,ce[0].width,ce[0].height,Pt.depth);for(let Jt=0,We=ce.length;Jt<We;Jt++)if(bt=ce[Jt],R.format!==Ms)if(Kt!==null)if(Qt){if(Ue)if(R.layerUpdates.size>0){let Ie=nd(bt.width,bt.height,R.format,R.type);for(let Xt of R.layerUpdates){let gn=bt.data.subarray(Xt*Ie/bt.data.BYTES_PER_ELEMENT,(Xt+1)*Ie/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Jt,0,0,Xt,bt.width,bt.height,1,Kt,gn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Jt,0,0,0,bt.width,bt.height,Pt.depth,Kt,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Jt,Lt,bt.width,bt.height,Pt.depth,0,bt.data,0,0);else $e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?Ue&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Jt,0,0,0,bt.width,bt.height,Pt.depth,Kt,W,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Jt,Lt,bt.width,bt.height,Pt.depth,0,Kt,W,bt.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Qt&&re&&e.texStorage2D(i.TEXTURE_2D,ln,Lt,ce[0].width,ce[0].height);for(let Jt=0,We=ce.length;Jt<We;Jt++)bt=ce[Jt],R.format!==Ms?Kt!==null?Qt?Ue&&e.compressedTexSubImage2D(i.TEXTURE_2D,Jt,0,0,bt.width,bt.height,Kt,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,Jt,Lt,bt.width,bt.height,0,bt.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Jt,0,0,bt.width,bt.height,Kt,W,bt.data):e.texImage2D(i.TEXTURE_2D,Jt,Lt,bt.width,bt.height,0,Kt,W,bt.data)}else if(R.isDataArrayTexture)if(Qt){if(re&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ln,Lt,Pt.width,Pt.height,Pt.depth),Ue)if(R.layerUpdates.size>0){let Jt=nd(Pt.width,Pt.height,R.format,R.type);for(let We of R.layerUpdates){let Ie=Pt.data.subarray(We*Jt/Pt.data.BYTES_PER_ELEMENT,(We+1)*Jt/Pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,We,Pt.width,Pt.height,1,Kt,W,Ie)}R.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,W,Pt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Lt,Pt.width,Pt.height,Pt.depth,0,Kt,W,Pt.data);else if(R.isData3DTexture)Qt?(re&&e.texStorage3D(i.TEXTURE_3D,ln,Lt,Pt.width,Pt.height,Pt.depth),Ue&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Pt.width,Pt.height,Pt.depth,Kt,W,Pt.data)):e.texImage3D(i.TEXTURE_3D,0,Lt,Pt.width,Pt.height,Pt.depth,0,Kt,W,Pt.data);else if(R.isFramebufferTexture){if(re)if(Qt)e.texStorage2D(i.TEXTURE_2D,ln,Lt,Pt.width,Pt.height);else{let Jt=Pt.width,We=Pt.height;for(let Ie=0;Ie<ln;Ie++)e.texImage2D(i.TEXTURE_2D,Ie,Lt,Jt,We,0,Kt,W,null),Jt>>=1,We>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in i){let Jt=i.canvas;if(Jt.hasAttribute("layoutsubtree")||Jt.setAttribute("layoutsubtree","true"),Pt.parentNode!==Jt){Jt.appendChild(Pt),v.add(R),Jt.onpaint=We=>{let Ie=We.changedElements;for(let Xt of v)Ie.includes(Xt.image)&&(Xt.needsUpdate=!0)},Jt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Pt);else{let Ie=i.RGBA,Xt=i.RGBA,gn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ie,Xt,gn,Pt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ce.length>0){if(Qt&&re){let Jt=Ve(ce[0]);e.texStorage2D(i.TEXTURE_2D,ln,Lt,Jt.width,Jt.height)}for(let Jt=0,We=ce.length;Jt<We;Jt++)bt=ce[Jt],Qt?Ue&&e.texSubImage2D(i.TEXTURE_2D,Jt,0,0,Kt,W,bt):e.texImage2D(i.TEXTURE_2D,Jt,Lt,Kt,W,bt);R.generateMipmaps=!1}else if(Qt){if(re){let Jt=Ve(Pt);e.texStorage2D(i.TEXTURE_2D,ln,Lt,Jt.width,Jt.height)}Ue&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Kt,W,Pt)}else e.texImage2D(i.TEXTURE_2D,0,Lt,Kt,W,Pt);P(R)&&R.mipmapsAutoUpdate===!0&&x(Wt),Bt.__version=ee.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function te(D,R,ht){if(R.image.length!==6)return;let Wt=mn(D,R),Dt=R.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+ht);let ee=n.get(Dt);if(Dt.version!==ee.__version||Wt===!0){e.activeTexture(i.TEXTURE0+ht);let Bt=Sn.getPrimaries(Sn.workingColorSpace),wt=R.colorSpace===ar?null:Sn.getPrimaries(R.colorSpace),Pt=R.colorSpace===ar||Bt===wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,R.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,R.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);let Kt=R.isCompressedTexture||R.image[0].isCompressedTexture,W=R.image[0]&&R.image[0].isDataTexture,Lt=[];for(let Xt=0;Xt<6;Xt++)!Kt&&!W?Lt[Xt]=o(R.image[Xt],!0,s.maxCubemapSize):Lt[Xt]=W?R.image[Xt].image:R.image[Xt],Lt[Xt]=De(R,Lt[Xt]);let bt=Lt[0],ce=r.convert(R.format,R.colorSpace),Qt=r.convert(R.type),re=T(R.internalFormat,ce,Qt,R.normalized,R.colorSpace),Ue=R.isVideoTexture!==!0,ln=ee.__version===void 0||Wt===!0,Jt=Dt.dataReady,We=N(R,bt);un(i.TEXTURE_CUBE_MAP,R);let Ie;if(R.isDepthTexture){if(re=m(R.format===rr,R.type),ln)if(Ue)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,re,bt.width,bt.height);else for(let Xt=0;Xt<6;Xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,re,bt.width,bt.height,0,ce,Qt,null)}else if(Kt){Ue&&ln&&e.texStorage2D(i.TEXTURE_CUBE_MAP,We,re,bt.width,bt.height);for(let Xt=0;Xt<6;Xt++){Ie=Lt[Xt].mipmaps;for(let gn=0;gn<Ie.length;gn++){let Dn=Ie[gn];R.format!==Ms?ce!==null?Ue?Jt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn,0,0,Dn.width,Dn.height,ce,Dn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn,re,Dn.width,Dn.height,0,Dn.data):$e("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?Jt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn,0,0,Dn.width,Dn.height,ce,Qt,Dn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn,re,Dn.width,Dn.height,0,ce,Qt,Dn.data)}}}else{if(Ie=R.mipmaps,Ue&&ln){Ie.length>0&&We++;let Xt=Ve(Lt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,We,re,Xt.width,Xt.height)}for(let Xt=0;Xt<6;Xt++)if(W){Ue?Jt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,Lt[Xt].width,Lt[Xt].height,ce,Qt,Lt[Xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,re,Lt[Xt].width,Lt[Xt].height,0,ce,Qt,Lt[Xt].data);for(let gn=0;gn<Ie.length;gn++){let hs=Ie[gn].image[Xt].image;Ue?Jt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn+1,0,0,hs.width,hs.height,ce,Qt,hs.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn+1,re,hs.width,hs.height,0,ce,Qt,hs.data)}}else{Ue?Jt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,0,0,ce,Qt,Lt[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,0,re,ce,Qt,Lt[Xt]);for(let gn=0;gn<Ie.length;gn++){let Dn=Ie[gn];Ue?Jt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn+1,0,0,ce,Qt,Dn.image[Xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Xt,gn+1,re,ce,Qt,Dn.image[Xt])}}}P(R)&&R.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),ee.__version=Dt.version,R.onUpdate&&R.onUpdate(R)}D.__version=R.version}function Vt(D,R,ht,Wt,Dt,ee){let Bt=r.convert(ht.format,ht.colorSpace),wt=r.convert(ht.type),Pt=T(ht.internalFormat,Bt,wt,ht.normalized,ht.colorSpace),Kt=n.get(R),W=n.get(ht);if(W.__renderTarget=R,!Kt.__hasExternalTextures){let Lt=Math.max(1,R.width>>ee),bt=Math.max(1,R.height>>ee);Dt===i.TEXTURE_3D||Dt===i.TEXTURE_2D_ARRAY?e.texImage3D(Dt,ee,Pt,Lt,bt,R.depth,0,Bt,wt,null):e.texImage2D(Dt,ee,Pt,Lt,bt,0,Bt,wt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),jt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Wt,Dt,W.__webglTexture,0,Te(R)):(Dt===i.TEXTURE_2D||Dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Wt,Dt,W.__webglTexture,ee),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ye(D,R,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,D),R.depthBuffer){let Wt=R.depthTexture,Dt=Wt&&Wt.isDepthTexture?Wt.type:null,ee=m(R.stencilBuffer,Dt),Bt=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;jt(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(R),ee,R.width,R.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(R),ee,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,ee,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,D)}else{let Wt=R.textures;for(let Dt=0;Dt<Wt.length;Dt++){let ee=Wt[Dt],Bt=r.convert(ee.format,ee.colorSpace),wt=r.convert(ee.type),Pt=T(ee.internalFormat,Bt,wt,ee.normalized,ee.colorSpace);jt(R)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Te(R),Pt,R.width,R.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Te(R),Pt,R.width,R.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,R.width,R.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Et(D,R,ht){let Wt=R.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Dt=n.get(R.depthTexture);Dt.__renderTarget=R;let ee=Wt?R.depthTexture.image[0]:R.depthTexture.image;(!Dt.__webglTexture||ee.width!==R.width||ee.height!==R.height)&&(ee.width=R.width,ee.height=R.height,R.depthTexture.needsUpdate=!0),Wt?qt(R.depthTexture,0):he(R.depthTexture,0);let Bt=Dt.__webglTexture,wt=Te(R),Pt=Wt?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,Kt=R.depthTexture.format===rr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(R.depthTexture.format===js)jt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,Bt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,Bt,0);else if(R.depthTexture.format===rr)jt(R)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Kt,Pt,Bt,0,wt):i.framebufferTexture2D(i.FRAMEBUFFER,Kt,Pt,Bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function an(D){let R=n.get(D),ht=D.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==D.depthTexture){let Wt=D.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Wt){let Dt=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Wt.removeEventListener("dispose",Dt)};Wt.addEventListener("dispose",Dt),R.__depthDisposeCallback=Dt}R.__boundDepthTexture=Wt}if(D.depthTexture&&!R.__autoAllocateDepthBuffer)if(ht)for(let Wt=0;Wt<6;Wt++)Et(R.__webglFramebuffer[Wt],D,Wt);else D.texture.mipmaps.length>0?Et(R.__webglFramebuffer[0],D,0):Et(R.__webglFramebuffer,D,0);else if(ht){R.__webglDepthbuffer=[];for(let Wt=0;Wt<6;Wt++)if(e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[Wt]),R.__webglDepthbuffer[Wt]===void 0)R.__webglDepthbuffer[Wt]=i.createRenderbuffer(),Ye(R.__webglDepthbuffer[Wt],D,!1);else{let Dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer[Wt];i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,ee)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=i.createRenderbuffer(),Ye(R.__webglDepthbuffer,D,!1);else{let Dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ee=R.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,ee)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function on(D,R,ht){let Wt=n.get(D);R!==void 0&&Vt(Wt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&an(D)}function wn(D){let R=D.texture,ht=n.get(D),Wt=n.get(R);D.addEventListener("dispose",st),Q(D);let Dt=D.textures,ee=D.isWebGLCubeRenderTarget===!0,Bt=Dt.length>1;if(Bt||(Wt.__webglTexture===void 0&&(Wt.__webglTexture=i.createTexture()),Wt.__version=R.version,a.memory.textures++),ee){ht.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(R.mipmaps.length>0){ht.__webglFramebuffer[wt]=[];for(let Pt=0;Pt<R.mipmaps.length;Pt++)ht.__webglFramebuffer[wt][Pt]=i.createFramebuffer()}else ht.__webglFramebuffer[wt]=i.createFramebuffer()}else{if(R.mipmaps.length>0){ht.__webglFramebuffer=[];for(let wt=0;wt<R.mipmaps.length;wt++)ht.__webglFramebuffer[wt]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(Bt)for(let wt=0,Pt=Dt.length;wt<Pt;wt++){let Kt=n.get(Dt[wt]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&jt(D)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let wt=0;wt<Dt.length;wt++){let Pt=Dt[wt];ht.__webglColorRenderbuffer[wt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[wt]);let Kt=r.convert(Pt.format,Pt.colorSpace),W=r.convert(Pt.type),Lt=T(Pt.internalFormat,Kt,W,Pt.normalized,Pt.colorSpace,D.isXRRenderTarget===!0),bt=Te(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Lt,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+wt,i.RENDERBUFFER,ht.__webglColorRenderbuffer[wt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),Ye(ht.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ee){e.bindTexture(i.TEXTURE_CUBE_MAP,Wt.__webglTexture),un(i.TEXTURE_CUBE_MAP,R);for(let wt=0;wt<6;wt++)if(R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Vt(ht.__webglFramebuffer[wt][Pt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Pt);else Vt(ht.__webglFramebuffer[wt],D,R,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);P(R)?x(i.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}else if(Bt){for(let wt=0,Pt=Dt.length;wt<Pt;wt++){let Kt=Dt[wt],W=n.get(Kt),Lt=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Lt,W.__webglTexture),un(Lt,Kt),Vt(ht.__webglFramebuffer,D,Kt,i.COLOR_ATTACHMENT0+wt,Lt,0),P(Kt)&&x(Lt)}e.unbindTexture()}else{let wt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(wt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(wt,Wt.__webglTexture),un(wt,R),R.mipmaps.length>0)for(let Pt=0;Pt<R.mipmaps.length;Pt++)Vt(ht.__webglFramebuffer[Pt],D,R,i.COLOR_ATTACHMENT0,wt,Pt);else Vt(ht.__webglFramebuffer,D,R,i.COLOR_ATTACHMENT0,wt,0);P(R)?x(wt):R.mipmaps.length>0&&i.texParameteri(wt,i.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&an(D)}function Z(D){let R=D.textures;for(let ht=0,Wt=R.length;ht<Wt;ht++){let Dt=R[ht];if(P(Dt)&&Dt.mipmapsAutoUpdate===!0){let ee=E(D),Bt=n.get(Dt).__webglTexture;e.bindTexture(ee,Bt),x(ee),e.unbindTexture()}}}let Vn=[];function hn(D){if(D.samples>0){if(jt(D)===!1){let R=D.textures,ht=D.width,Wt=D.height,Dt=i.COLOR_BUFFER_BIT,ee=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Bt=n.get(D),wt=R.length>1;if(wt)for(let Kt=0;Kt<R.length;Kt++)e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let Kt=0;Kt<R.length;Kt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Dt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Dt|=i.STENCIL_BUFFER_BIT)),wt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Kt]);let W=n.get(R[Kt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,W,0)}i.blitFramebuffer(0,0,ht,Wt,0,0,ht,Wt,Dt,i.NEAREST),f===!0&&(Vn.length=0,Vn.push(i.COLOR_ATTACHMENT0+Kt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Vn.push(ee),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),wt)for(let Kt=0;Kt<R.length;Kt++){e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.RENDERBUFFER,Bt.__webglColorRenderbuffer[Kt]);let W=n.get(R[Kt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Kt,i.TEXTURE_2D,W,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&f){let R=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[R])}}}function Te(D){return Math.min(s.maxSamples,D.samples)}function jt(D){let R=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Gn(D){let R=a.render.frame;g.get(D)!==R&&(g.set(D,R),D.update())}function De(D,R){let ht=D.colorSpace,Wt=D.format,Dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||ht!==Zo&&ht!==ar&&(Sn.getTransfer(ht)===Un?(Wt!==Ms||Dt!==Wi)&&$e("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):je("WebGLTextures: Unsupported texture color space:",ht)),R}function Ve(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=ze,this.resetTextureUnits=St,this.getTextureUnits=zt,this.setTextureUnits=Ee,this.setTexture2D=he,this.setTexture2DArray=Ht,this.setTexture3D=Ge,this.setTextureCube=qt,this.rebindTextures=on,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=hn,this.setupDepthRenderbuffer=an,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=jt,this.dispose=ut}function _v(i,t){function e(n,s=ar){let r,a=Sn.getTransfer(s);if(n===Wi)return i.UNSIGNED_BYTE;if(n===Eh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===wh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Vu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Hu)return i.BYTE;if(n===Gu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===Sh)return i.INT;if(n===ys)return i.UNSIGNED_INT;if(n===ls)return i.FLOAT;if(n===vs)return i.HALF_FLOAT;if(n===Xu)return i.ALPHA;if(n===Yu)return i.RGB;if(n===Ms)return i.RGBA;if(n===js)return i.DEPTH_COMPONENT;if(n===rr)return i.DEPTH_STENCIL;if(n===Th)return i.RED;if(n===Ah)return i.RED_INTEGER;if(n===Cr)return i.RG;if(n===Rh)return i.RG_INTEGER;if(n===Ch)return i.RGBA_INTEGER;if(n===Al||n===Rl||n===Cl||n===Il)if(a===Un)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Al)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Al)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Cl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Il)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ih||n===Ph||n===Lh||n===Nh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ih)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Nh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Dh||n===Uh||n===Fh||n===Oh||n===Bh||n===Pl||n===zh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Dh||n===Uh)return a===Un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Oh)return r.COMPRESSED_R11_EAC;if(n===Bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Pl)return r.COMPRESSED_RG11_EAC;if(n===zh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===kh||n===Hh||n===Gh||n===Vh||n===Wh||n===Xh||n===Yh||n===qh||n===Zh||n===Jh||n===Kh||n===$h||n===jh||n===Qh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===kh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Hh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Gh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Vh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Wh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Yh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Zh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Jh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Kh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$h)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===jh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Qh)return a===Un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===tf||n===ef||n===nf)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===tf)return a===Un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ef)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===nf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===sf||n===rf||n===Ll||n===af)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===sf)return r.COMPRESSED_RED_RGTC1_EXT;if(n===rf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===af)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$r?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ol(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new os({vertexShader:yv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new En(new er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ud=class extends Ls{constructor(t,e){super();let n=this,s=null,r=1,a=null,c="local-floor",f=1,h=null,g=null,v=null,y=null,_=null,w=null,C=typeof XRWebGLBinding<"u",b=new fd,M={},o=e.getContextAttributes(),P=null,x=null,E=[],T=[],m=new Gt,N=null,Q=null,V=new Ti;V.viewport=new Zn;let Y=new Ti;Y.viewport=new Zn;let st=[V,Y],_t=new _h,q=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Ct){let he=E[Ct];return he===void 0&&(he=new Ha,E[Ct]=he),he.getTargetRaySpace()},this.getControllerGrip=function(Ct){let he=E[Ct];return he===void 0&&(he=new Ha,E[Ct]=he),he.getGripSpace()},this.getHand=function(Ct){let he=E[Ct];return he===void 0&&(he=new Ha,E[Ct]=he),he.getHandSpace()};function Mt(Ct){let he=T.indexOf(Ct.inputSource);if(he===-1)return;let Ht=E[he];Ht!==void 0&&(Ht.update(Ct.inputSource,Ct.frame,h||a),Ht.dispatchEvent({type:Ct.type,data:Ct.inputSource}))}function dt(){s.removeEventListener("select",Mt),s.removeEventListener("selectstart",Mt),s.removeEventListener("selectend",Mt),s.removeEventListener("squeeze",Mt),s.removeEventListener("squeezestart",Mt),s.removeEventListener("squeezeend",Mt),s.removeEventListener("end",dt),s.removeEventListener("inputsourceschange",Yt);for(let Ct=0;Ct<E.length;Ct++){let he=T[Ct];he!==null&&(T[Ct]=null,E[Ct].disconnect(he))}q=null,ut=null,b.reset();for(let Ct in M)delete M[Ct];if(t.setRenderTarget(P),_=null,y=null,v=null,s=null,x=null,ze.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(m.width,m.height,!1),Q!==null){let Ct=Q.camera;Ct.fov=Q.fov,Ct.zoom=Q.zoom,Ct.updateProjectionMatrix(),Q=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Ct){r=Ct,n.isPresenting===!0&&$e("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Ct){c=Ct,n.isPresenting===!0&&$e("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Ct){h=Ct},this.getBaseLayer=function(){return y!==null?y:_},this.getBinding=function(){return v===null&&C&&(v=new XRWebGLBinding(s,e)),v},this.getFrame=function(){return w},this.getSession=function(){return s},this.setSession=async function(Ct){if(s=Ct,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",Mt),s.addEventListener("selectstart",Mt),s.addEventListener("selectend",Mt),s.addEventListener("squeeze",Mt),s.addEventListener("squeezestart",Mt),s.addEventListener("squeezeend",Mt),s.addEventListener("end",dt),s.addEventListener("inputsourceschange",Yt),o.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(m),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ht=null,Ge=null,qt=null;o.depth&&(qt=o.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ht=o.stencil?rr:js,Ge=o.stencil?$r:ys);let Le={colorFormat:e.RGBA8,depthFormat:qt,scaleFactor:r};v=this.getBinding(),y=v.createProjectionLayer(Le),s.updateRenderState({layers:[y]}),t.setPixelRatio(1),t.setSize(y.textureWidth,y.textureHeight,!1),x=new Di(y.textureWidth,y.textureHeight,{format:Ms,type:Wi,depthTexture:new tr(y.textureWidth,y.textureHeight,Ge,void 0,void 0,void 0,void 0,void 0,void 0,Ht),stencilBuffer:o.stencil,colorSpace:t.outputColorSpace,samples:o.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}else{let Ht={antialias:o.antialias,alpha:!0,depth:o.depth,stencil:o.stencil,framebufferScaleFactor:r};_=new XRWebGLLayer(s,e,Ht),s.updateRenderState({baseLayer:_}),t.setPixelRatio(1),t.setSize(_.framebufferWidth,_.framebufferHeight,!1),x=new Di(_.framebufferWidth,_.framebufferHeight,{format:Ms,type:Wi,colorSpace:t.outputColorSpace,stencilBuffer:o.stencil,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(f),h=null,a=await s.requestReferenceSpace(c),ze.setContext(s),ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function Yt(Ct){for(let he=0;he<Ct.removed.length;he++){let Ht=Ct.removed[he],Ge=T.indexOf(Ht);Ge>=0&&(T[Ge]=null,E[Ge].disconnect(Ht))}for(let he=0;he<Ct.added.length;he++){let Ht=Ct.added[he],Ge=T.indexOf(Ht);if(Ge===-1){for(let Le=0;Le<E.length;Le++)if(Le>=T.length){T.push(Ht),Ge=Le;break}else if(T[Le]===null){T[Le]=Ht,Ge=Le;break}if(Ge===-1)break}let qt=E[Ge];qt&&qt.connect(Ht)}}function yt(Ct,he){he===null?Ct.matrixWorld.copy(Ct.matrix):Ct.matrixWorld.multiplyMatrices(he.matrixWorld,Ct.matrix),Ct.matrixWorldInverse.copy(Ct.matrixWorld).invert()}this.updateCamera=function(Ct){if(s===null)return;let he=Ct.near,Ht=Ct.far;b.texture!==null&&(b.depthNear>0&&(he=b.depthNear),b.depthFar>0&&(Ht=b.depthFar)),_t.near=Y.near=V.near=he,_t.far=Y.far=V.far=Ht,(q!==_t.near||ut!==_t.far)&&(s.updateRenderState({depthNear:_t.near,depthFar:_t.far}),q=_t.near,ut=_t.far),_t.layers.mask=Ct.layers.mask|6,V.layers.mask=_t.layers.mask&-5,Y.layers.mask=_t.layers.mask&-3;let Ge=Ct.parent,qt=_t.cameras;yt(_t,Ge);for(let Le=0;Le<qt.length;Le++)yt(qt[Le],Ge);_t.projectionMatrix.copy(V.projectionMatrix),_t.projectionMatrixInverse.copy(V.projectionMatrixInverse),Q===null&&Ct.isPerspectiveCamera&&(Q={camera:Ct,fov:Ct.fov,zoom:Ct.zoom}),St(Ct,_t,Ge)};function St(Ct,he,Ht){Ht===null?Ct.matrix.copy(he.matrixWorld):(Ct.matrix.copy(Ht.matrixWorld),Ct.matrix.invert(),Ct.matrix.multiply(he.matrixWorld)),Ct.matrix.decompose(Ct.position,Ct.quaternion,Ct.scale),Ct.updateMatrixWorld(!0),Ct.projectionMatrix.copy(he.projectionMatrix),Ct.projectionMatrixInverse.copy(he.projectionMatrixInverse),Ct.isPerspectiveCamera&&(Ct.fov=Zc*2*Math.atan(1/Ct.projectionMatrix.elements[5]),Ct.zoom=1)}this.getCamera=function(){return _t},this.getFoveation=function(){if(!(y===null&&_===null))return f},this.setFoveation=function(Ct){f=Ct,y!==null&&(y.fixedFoveation=Ct),_!==null&&_.fixedFoveation!==void 0&&(_.fixedFoveation=Ct)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(_t)},this.getCameraTexture=function(Ct){return M[Ct]};let zt=null;function Ee(Ct,he){if(g=he.getViewerPose(h||a),w=he,g!==null){let Ht=g.views;_!==null&&(t.setRenderTargetFramebuffer(x,_.framebuffer),t.setRenderTarget(x));let Ge=!1;Ht.length!==_t.cameras.length&&(_t.cameras.length=0,Ge=!0);for(let Be=0;Be<Ht.length;Be++){let un=Ht[Be],mn=null;if(_!==null)mn=_.getViewport(un);else{let ie=v.getViewSubImage(y,un);mn=ie.viewport,Be===0&&(t.setRenderTargetTextures(x,ie.colorTexture,ie.depthStencilTexture),t.setRenderTarget(x))}let Rt=st[Be];Rt===void 0&&(Rt=new Ti,Rt.layers.enable(Be),Rt.viewport=new Zn,st[Be]=Rt),Rt.matrix.fromArray(un.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(un.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(mn.x,mn.y,mn.width,mn.height),Be===0&&(_t.matrix.copy(Rt.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale)),Ge===!0&&_t.cameras.push(Rt)}let qt=s.enabledFeatures;if(qt&&qt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){v=n.getBinding();let Be=v.getDepthInformation(Ht[0]);Be&&Be.isValid&&Be.texture&&b.init(Be,s.renderState)}if(qt&&qt.includes("camera-access")&&C){t.state.unbindTexture(),v=n.getBinding();for(let Be=0;Be<Ht.length;Be++){let un=Ht[Be].camera;if(un){let mn=M[un];mn||(mn=new ol,M[un]=mn);let Rt=v.getCameraImage(un);mn.sourceTexture=Rt}}}}for(let Ht=0;Ht<E.length;Ht++){let Ge=T[Ht],qt=E[Ht];Ge!==null&&qt!==void 0&&qt.update(Ge,he,h||a)}zt&&zt(Ct,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),w=null}let ze=new l0;ze.setAnimationLoop(Ee),this.setAnimationLoop=function(Ct){zt=Ct},this.dispose=function(){}}},Mv=new Cn,_0=new tn;_0.set(-1,0,0,0,1,0,0,0,1);function bv(i,t){function e(b,M){b.matrixAutoUpdate===!0&&b.updateMatrix(),M.value.copy(b.matrix)}function n(b,M){M.color.getRGB(b.fogColor.value,Qu(i)),M.isFog?(b.fogNear.value=M.near,b.fogFar.value=M.far):M.isFogExp2&&(b.fogDensity.value=M.density)}function s(b,M,o,P,x){M.isNodeMaterial?M.uniformsNeedUpdate=!1:M.isMeshBasicMaterial?r(b,M):M.isMeshLambertMaterial?(r(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshToonMaterial?(r(b,M),v(b,M)):M.isMeshPhongMaterial?(r(b,M),g(b,M),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)):M.isMeshStandardMaterial?(r(b,M),y(b,M),M.isMeshPhysicalMaterial&&_(b,M,x)):M.isMeshMatcapMaterial?(r(b,M),w(b,M)):M.isMeshDepthMaterial?r(b,M):M.isMeshDistanceMaterial?(r(b,M),C(b,M)):M.isMeshNormalMaterial?r(b,M):M.isLineBasicMaterial?(a(b,M),M.isLineDashedMaterial&&c(b,M)):M.isPointsMaterial?f(b,M,o,P):M.isSpriteMaterial?h(b,M):M.isShadowMaterial?(b.color.value.copy(M.color),b.opacity.value=M.opacity):M.isShaderMaterial&&(M.uniformsNeedUpdate=!1)}function r(b,M){b.opacity.value=M.opacity,M.color&&b.diffuse.value.copy(M.color),M.emissive&&b.emissive.value.copy(M.emissive).multiplyScalar(M.emissiveIntensity),M.map&&(b.map.value=M.map,e(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,e(M.alphaMap,b.alphaMapTransform)),M.bumpMap&&(b.bumpMap.value=M.bumpMap,e(M.bumpMap,b.bumpMapTransform),b.bumpScale.value=M.bumpScale,M.side===Ri&&(b.bumpScale.value*=-1)),M.normalMap&&(b.normalMap.value=M.normalMap,e(M.normalMap,b.normalMapTransform),b.normalScale.value.copy(M.normalScale),M.side===Ri&&b.normalScale.value.negate()),M.displacementMap&&(b.displacementMap.value=M.displacementMap,e(M.displacementMap,b.displacementMapTransform),b.displacementScale.value=M.displacementScale,b.displacementBias.value=M.displacementBias),M.emissiveMap&&(b.emissiveMap.value=M.emissiveMap,e(M.emissiveMap,b.emissiveMapTransform)),M.specularMap&&(b.specularMap.value=M.specularMap,e(M.specularMap,b.specularMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest);let o=t.get(M),P=o.envMap,x=o.envMapRotation;P&&(b.envMap.value=P,b.envMapRotation.value.setFromMatrix4(Mv.makeRotationFromEuler(x)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(_0),b.reflectivity.value=M.reflectivity,b.ior.value=M.ior,b.refractionRatio.value=M.refractionRatio),M.lightMap&&(b.lightMap.value=M.lightMap,b.lightMapIntensity.value=M.lightMapIntensity,e(M.lightMap,b.lightMapTransform)),M.aoMap&&(b.aoMap.value=M.aoMap,b.aoMapIntensity.value=M.aoMapIntensity,e(M.aoMap,b.aoMapTransform))}function a(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,M.map&&(b.map.value=M.map,e(M.map,b.mapTransform))}function c(b,M){b.dashSize.value=M.dashSize,b.totalSize.value=M.dashSize+M.gapSize,b.scale.value=M.scale}function f(b,M,o,P){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.size.value=M.size*o,b.scale.value=P*.5,M.map&&(b.map.value=M.map,e(M.map,b.uvTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,e(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function h(b,M){b.diffuse.value.copy(M.color),b.opacity.value=M.opacity,b.rotation.value=M.rotation,M.map&&(b.map.value=M.map,e(M.map,b.mapTransform)),M.alphaMap&&(b.alphaMap.value=M.alphaMap,e(M.alphaMap,b.alphaMapTransform)),M.alphaTest>0&&(b.alphaTest.value=M.alphaTest)}function g(b,M){b.specular.value.copy(M.specular),b.shininess.value=Math.max(M.shininess,1e-4)}function v(b,M){M.gradientMap&&(b.gradientMap.value=M.gradientMap)}function y(b,M){b.metalness.value=M.metalness,M.metalnessMap&&(b.metalnessMap.value=M.metalnessMap,e(M.metalnessMap,b.metalnessMapTransform)),b.roughness.value=M.roughness,M.roughnessMap&&(b.roughnessMap.value=M.roughnessMap,e(M.roughnessMap,b.roughnessMapTransform)),M.envMap&&(b.envMapIntensity.value=M.envMapIntensity)}function _(b,M,o){b.ior.value=M.ior,M.diffuseRoughness>0&&(b.diffuseRoughness.value=M.diffuseRoughness,M.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=M.diffuseRoughnessMap,e(M.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),M.sheen>0&&(b.sheenColor.value.copy(M.sheenColor).multiplyScalar(M.sheen),b.sheenRoughness.value=M.sheenRoughness,M.sheenColorMap&&(b.sheenColorMap.value=M.sheenColorMap,e(M.sheenColorMap,b.sheenColorMapTransform)),M.sheenRoughnessMap&&(b.sheenRoughnessMap.value=M.sheenRoughnessMap,e(M.sheenRoughnessMap,b.sheenRoughnessMapTransform))),M.clearcoat>0&&(b.clearcoat.value=M.clearcoat,b.clearcoatRoughness.value=M.clearcoatRoughness,M.clearcoatMap&&(b.clearcoatMap.value=M.clearcoatMap,e(M.clearcoatMap,b.clearcoatMapTransform)),M.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=M.clearcoatRoughnessMap,e(M.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),M.clearcoatNormalMap&&(b.clearcoatNormalMap.value=M.clearcoatNormalMap,e(M.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(M.clearcoatNormalScale),M.side===Ri&&b.clearcoatNormalScale.value.negate())),M.dispersion>0&&(b.dispersion.value=M.dispersion),M.retroreflectivity>0&&(b.retroreflectivity.value=M.retroreflectivity),M.iridescence>0&&(b.iridescence.value=M.iridescence,b.iridescenceIOR.value=M.iridescenceIOR,b.iridescenceThicknessMinimum.value=M.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=M.iridescenceThicknessMaximum,M.iridescenceMap&&(b.iridescenceMap.value=M.iridescenceMap,e(M.iridescenceMap,b.iridescenceMapTransform)),M.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=M.iridescenceThicknessMap,e(M.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),M.transmission>0&&(b.transmission.value=M.transmission,b.transmissionSamplerMap.value=o.texture,b.transmissionSamplerSize.value.set(o.width,o.height),M.transmissionMap&&(b.transmissionMap.value=M.transmissionMap,e(M.transmissionMap,b.transmissionMapTransform)),b.thickness.value=M.thickness,M.thicknessMap&&(b.thicknessMap.value=M.thicknessMap,e(M.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=M.attenuationDistance,b.attenuationColor.value.copy(M.attenuationColor)),M.anisotropy>0&&(b.anisotropyVector.value.set(M.anisotropy*Math.cos(M.anisotropyRotation),M.anisotropy*Math.sin(M.anisotropyRotation)),M.anisotropyMap&&(b.anisotropyMap.value=M.anisotropyMap,e(M.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=M.specularIntensity,b.specularColor.value.copy(M.specularColor),M.specularColorMap&&(b.specularColorMap.value=M.specularColorMap,e(M.specularColorMap,b.specularColorMapTransform)),M.specularIntensityMap&&(b.specularIntensityMap.value=M.specularIntensityMap,e(M.specularIntensityMap,b.specularIntensityMapTransform))}function w(b,M){M.matcap&&(b.matcap.value=M.matcap)}function C(b,M){let o=t.get(M).light;b.referencePosition.value.setFromMatrixPosition(o.matrixWorld),b.nearDistance.value=o.shadow.camera.near,b.farDistance.value=o.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sv(i,t,e,n){let s={},r={};function a(o,P){let x=P.program;n.uniformBlockBinding(o,x,s[o.id])}function c(o,P){let x=s[o.id];x===void 0&&(w(o),x=f(o),s[o.id]=x,o.addEventListener("dispose",b));let E=P.program;n.updateUBOMapping(o,E);let T=t.render.frame;r[o.id]!==T&&(h(o),r[o.id]=T)}function f(o){let P=i.createBuffer(),x=o.__size,E=o.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,x,E),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(o){let P=s[o.id],x=o.uniforms,E=o.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let T=0,m=x.length;T<m;T++){let N=x[T];if(Array.isArray(N))for(let Q=0,V=N.length;Q<V;Q++)g(N[Q],T,Q,E);else g(N,T,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(o,P,x,E){if(y(o,P,x,E)===!0){let T=o.__offset,m=o.value;if(Array.isArray(m)){let N=0;for(let Q=0;Q<m.length;Q++){let V=m[Q],Y=C(V,!0);v(V,o.__data,N),N+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else v(m,o.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,o.__data)}}function v(o,P,x){typeof o=="number"||typeof o=="boolean"?P[x]=o:o.isMatrix3?(P[x]=o.elements[0],P[x+1]=o.elements[1],P[x+2]=o.elements[2],P[x+3]=0,P[x+4]=o.elements[3],P[x+5]=o.elements[4],P[x+6]=o.elements[5],P[x+7]=0,P[x+8]=o.elements[6],P[x+9]=o.elements[7],P[x+10]=o.elements[8],P[x+11]=0):ArrayBuffer.isView(o)?P.set(o.subarray(0,P.length-x),x):o.toArray(P,x)}function y(o,P,x,E){let T=o.value,m=P+"_"+x;if(Array.isArray(T)){E[m]===void 0&&(E[m]=[]);let N=E[m],Q=!1;for(let V=0;V<T.length;V++)_(T[V],N,V)===!0&&(Q=!0);return Q}return _(T,E,m)}function _(o,P,x){if(P[x]===void 0)return typeof o=="number"||typeof o=="boolean"?P[x]=o:ArrayBuffer.isView(o)?P[x]=o.slice():P[x]=o.clone(),!0;{let E=P[x];if(typeof o=="number"||typeof o=="boolean"){if(E!==o)return P[x]=o,!0}else{if(ArrayBuffer.isView(o))return!0;if(E.equals(o)===!1)return E.copy(o),!0}}return!1}function w(o){let P=o.uniforms,x=0,E=16;for(let m=0,N=P.length;m<N;m++){let Q=Array.isArray(P[m])?P[m]:[P[m]];for(let V=0,Y=Q.length;V<Y;V++){let st=Q[V],_t=Array.isArray(st.value)?st.value:[st.value],q=Array.isArray(P[m])||Array.isArray(st.value),ut=x;for(let dt=0,Yt=_t.length;dt<Yt;dt++){let yt=_t[dt],St=C(yt,q),zt=x%E,Ee=zt%St.boundary,ze=zt+Ee;x+=Ee,ze!==0&&E-ze<St.storage&&(x+=E-ze),dt===0&&(ut=x),x+=St.storage}let Mt=st.type==="int"?Int32Array:st.type==="uint"?Uint32Array:Float32Array;st.__data=new Mt((x-ut)/Float32Array.BYTES_PER_ELEMENT),st.__offset=ut}}let T=x%E;return T>0&&(x+=E-T),o.__size=x,o.__cache={},this}function C(o,P){let x={boundary:0,storage:0};return typeof o=="number"||typeof o=="boolean"?(x.boundary=4,x.storage=4):o.isVector2?(x.boundary=8,x.storage=8):o.isVector3||o.isColor?(x.boundary=16,x.storage=12):o.isVector4?(x.boundary=16,x.storage=16):o.isMatrix3?(x.boundary=16,x.storage=48):o.isMatrix4?(x.boundary=16,x.storage=64):o.isTexture?$e("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(o)?(x.boundary=16,x.storage=o.byteLength):$e("WebGLRenderer: Unsupported uniform value type.",o),P===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function b(o){let P=o.target;P.removeEventListener("dispose",b),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function M(){for(let o in s)i.deleteBuffer(s[o]);s={},r={}}return{bind:a,update:c,dispose:M}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Bs=null;function wv(){return Bs===null&&(Bs=new sl(Ev,16,16,Cr,vs),Bs.name="DFG_LUT",Bs.minFilter=zi,Bs.magFilter=zi,Bs.wrapS=Is,Bs.wrapT=Is,Bs.generateMipmaps=!1,Bs.needsUpdate=!0),Bs}var hf=class{constructor(t={}){let{canvas:e=wm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:y=!1,outputBufferType:_=Wi}=t;this.isWebGLRenderer=!0;let w;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=n.getContextAttributes().alpha}else w=a;let C=_,b=new Set([Ch,Rh,Ah]),M=new Set([Wi,ys,io,$r,Eh,wh]),o=new Uint32Array(4),P=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},E=null,T=null,m=[],N=[],Q=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Os,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let V=this,Y=!1,st=null,_t=null,q=null,ut=null;this._outputColorSpace=bi;let Mt=0,dt=0,Yt=null,yt=-1,St=null,zt=new Zn,Ee=new Zn,ze=null,Ct=new Oe(0),he=0,Ht=e.width,Ge=e.height,qt=1,Le=null,Fn=null,Be=new Zn(0,0,Ht,Ge),un=new Zn(0,0,Ht,Ge),mn=!1,Rt=new Er,ie=new Qc,se=!1,te=!1,Vt=new Cn,Ye=new K,Et=new Zn,an={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},on=!1;function wn(){return Yt===null?qt:1}let Z=n;function Vn(I,J){return e.getContext(I,J)}let hn,Te,jt,Gn,De,Ve,D,R,ht,Wt,Dt,ee,Bt,wt,Pt,Kt,W,Lt,bt,ce,Qt,re,Ue;try{let I={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",We,!1),e.addEventListener("webglcontextrestored",Ie,!1),e.addEventListener("webglcontextcreationerror",Xt,!1),Z===null){let J="webgl2";if(Z=Vn(J,I),Z===null)throw Vn(J)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ln()}catch(I){throw e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),je("WebGLRenderer: "+I.message),I}function ln(){hn=new F2(Z),hn.init(),Qt=new _v(Z,hn),Te=new w2(Z,hn,t,Qt),jt=new gv(Z,hn),Te.reversedDepthBuffer&&y&&jt.buffers.depth.setReversed(!0),_t=Z.createFramebuffer(),q=Z.createFramebuffer(),ut=Z.createFramebuffer(),Gn=new z2(Z),De=new nv,Ve=new xv(Z,hn,jt,De,Te,Qt,Gn),D=new U2(V),R=new H1(Z),re=new S2(Z,R),ht=new O2(Z,R,Gn,re),Wt=new H2(Z,ht,R,re,Gn),Lt=new k2(Z,Te,Ve),Pt=new T2(De),Dt=new ev(V,D,hn,Te,re,Pt),ee=new bv(V,De),Bt=new sv,wt=new hv(hn),W=new b2(V,D,jt,Wt,w,f),Kt=new mv(V,Wt,Te),Ue=new Sv(Z,Gn,Te,jt),bt=new E2(Z,hn,Gn),ce=new B2(Z,hn,Gn),Gn.programs=Dt.programs,V.capabilities=Te,V.extensions=hn,V.properties=De,V.renderLists=Bt,V.shadowMap=Kt,V.state=jt,V.info=Gn}C!==Wi&&(Q=new V2(C,e.width,e.height,c,s,r));let Jt=new ud(V,Z);this.xr=Jt,this.getContext=function(){return Z},this.getContextAttributes=function(){return Z.getContextAttributes()},this.forceContextLoss=function(){let I=hn.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=hn.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return qt},this.setPixelRatio=function(I){I!==void 0&&(qt=I,this.setSize(Ht,Ge,!1))},this.getSize=function(I){return I.set(Ht,Ge)},this.setSize=function(I,J,pt=!0){if(Jt.isPresenting){$e("WebGLRenderer: Can't change size while VR device is presenting.");return}Ht=I,Ge=J,e.width=Math.floor(I*qt),e.height=Math.floor(J*qt),pt===!0&&(e.style.width=I+"px",e.style.height=J+"px"),Q!==null&&Q.setSize(e.width,e.height),this.setViewport(0,0,I,J)},this.getDrawingBufferSize=function(I){return I.set(Ht*qt,Ge*qt).floor()},this.setDrawingBufferSize=function(I,J,pt){Ht=I,Ge=J,qt=pt,e.width=Math.floor(I*pt),e.height=Math.floor(J*pt),this.setViewport(0,0,I,J)},this.setEffects=function(I){if(C===Wi){je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(I){for(let J=0;J<I.length;J++)if(I[J].isOutputPass===!0){$e("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}Q.setEffects(I||[])},this.getCurrentViewport=function(I){return I.copy(zt)},this.getViewport=function(I){return I.copy(Be)},this.setViewport=function(I,J,pt,ot){I.isVector4?Be.set(I.x,I.y,I.z,I.w):Be.set(I,J,pt,ot),jt.viewport(zt.copy(Be).multiplyScalar(wn()).round())},this.getScissor=function(I){return I.copy(un)},this.setScissor=function(I,J,pt,ot){I.isVector4?un.set(I.x,I.y,I.z,I.w):un.set(I,J,pt,ot),jt.scissor(Ee.copy(un).multiplyScalar(wn()).round())},this.getScissorTest=function(){return mn},this.setScissorTest=function(I){jt.setScissorTest(mn=I)},this.setOpaqueSort=function(I){Le=I},this.setTransparentSort=function(I){Fn=I},this.getClearColor=function(I){return I.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(I=!0,J=!0,pt=!0){let ot=0;if(I){let ft=!1;if(Yt!==null){let oe=Yt.texture.format;ft=b.has(oe)}if(ft){let oe=Yt.texture.type,Ae=M.has(oe),le=W.getClearColor(),me=W.getClearAlpha(),be=le.r,Qe=le.g,Ke=le.b;Ae?(o[0]=be,o[1]=Qe,o[2]=Ke,o[3]=me,Z.clearBufferuiv(Z.COLOR,0,o)):(P[0]=be,P[1]=Qe,P[2]=Ke,P[3]=me,Z.clearBufferiv(Z.COLOR,0,P))}else ot|=Z.COLOR_BUFFER_BIT}J&&(ot|=Z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ot|=Z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&Z.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(I){I.setRenderer(this),st=I},this.dispose=function(){e.removeEventListener("webglcontextlost",We,!1),e.removeEventListener("webglcontextrestored",Ie,!1),e.removeEventListener("webglcontextcreationerror",Xt,!1),W.dispose(),Bt.dispose(),wt.dispose(),Ve.dispose(),De.dispose(),D.dispose(),Wt.dispose(),ht.dispose(),re.dispose(),Ue.dispose(),Dt.dispose(),Jt.dispose(),Jt.removeEventListener("sessionstart",Xi),Jt.removeEventListener("sessionend",lo),bs.stop()};function We(I){I.preventDefault(),$o("WebGLRenderer: Context Lost."),Y=!0}function Ie(){$o("WebGLRenderer: Context Restored."),Y=!1;let I=Gn.autoReset,J=Kt.enabled,pt=Kt.autoUpdate,ot=Kt.needsUpdate,ft=Kt.type;ln(),Gn.autoReset=I,Kt.enabled=J,Kt.autoUpdate=pt,Kt.needsUpdate=ot,Kt.type=ft}function Xt(I){je("WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function gn(I){let J=I.target;J.removeEventListener("dispose",gn),Dn(J)}function Dn(I){hs(I),De.remove(I)}function hs(I){let J=De.get(I).programs;J!==void 0&&(J.forEach(function(pt){Dt.releaseProgram(pt)}),I.isShaderMaterial&&Dt.releaseShaderCache(I))}this.renderBufferDirect=function(I,J,pt,ot,ft,oe){J===null&&(J=an);let Ae=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,le=zl(I,J,pt,ot,ft);jt.setMaterial(ot,Ae);let me=pt.index,be=1;if(ot.wireframe===!0){if(me=ht.getWireframeAttribute(pt),me===void 0)return;be=2}let Qe=pt.drawRange,Ke=pt.attributes.position,Ot=Qe.start*be,xn=(Qe.start+Qe.count)*be;oe!==null&&(Ot=Math.max(Ot,oe.start*be),xn=Math.min(xn,(oe.start+oe.count)*be)),me!==null?(Ot=Math.max(Ot,0),xn=Math.min(xn,me.count)):Ke!=null&&(Ot=Math.max(Ot,0),xn=Math.min(xn,Ke.count));let ti=xn-Ot;if(ti<0||ti===1/0)return;re.setup(ft,ot,le,pt,me);let In,Ln=bt;if(me!==null&&(In=R.get(me),Ln=ce,Ln.setIndex(In)),ft.isMesh)ot.wireframe===!0?(jt.setLineWidth(ot.wireframeLinewidth*wn()),Ln.setMode(Z.LINES)):Ln.setMode(Z.TRIANGLES);else if(ft.isLine){let ii=ot.linewidth;ii===void 0&&(ii=1),jt.setLineWidth(ii*wn()),ft.isLineSegments?Ln.setMode(Z.LINES):ft.isLineLoop?Ln.setMode(Z.LINE_LOOP):Ln.setMode(Z.LINE_STRIP)}else ft.isPoints?Ln.setMode(Z.POINTS):ft.isSprite&&Ln.setMode(Z.TRIANGLES);if(ft.isBatchedMesh)if(hn.get("WEBGL_multi_draw"))Ln.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let ii=ft._multiDrawStarts,Re=ft._multiDrawCounts,si=ft._multiDrawCount,Rn=me?R.get(me).bytesPerElement:1,Hi=De.get(ot).currentProgram.getUniforms();for(let ci=0;ci<si;ci++)Hi.setValue(Z,"_gl_DrawID",ci),Ln.render(ii[ci]/Rn,Re[ci])}else if(ft.isInstancedMesh)Ln.renderInstances(Ot,ti,ft.count);else if(pt.isInstancedBufferGeometry){let ii=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,Re=Math.min(pt.instanceCount,ii);Ln.renderInstances(Ot,ti,Re)}else Ln.render(Ot,ti)};function Pn(I,J,pt,ot){st!==null&&I.isNodeMaterial&&st.setObject(ot,I),se===!0&&Pt.setState(I,pt,!1),I.transparent===!0&&I.side===Ei&&I.forceSinglePass===!1?(I.side=Ri,I.needsUpdate=!0,Dr(I,J,ot),I.side=Rr,I.needsUpdate=!0,Dr(I,J,ot),I.side=Ei):Dr(I,J,ot)}this.compile=function(I,J,pt=null){pt===null&&(pt=I),st!==null&&st.renderStart(I,J,pt),T=wt.get(pt),T.init(J),N.push(T),pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(J.layers)&&(T.pushLight(ft),ft.castShadow&&T.pushShadow(ft))}),I!==pt&&I.traverseVisible(function(ft){ft.isLight&&ft.layers.test(J.layers)&&(T.pushLight(ft),ft.castShadow&&T.pushShadow(ft))}),T.setupLights(),st!==null&&st.updateLights(T.state.lightsArray),te=this.localClippingEnabled,se=Pt.init(this.clippingPlanes,te),se===!0&&Pt.setGlobalState(this.clippingPlanes,J),st!==null&&Kt.render(T.state.shadowsArray,pt,J);let ot=new Set;return I.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let oe=ft.material;if(oe)if(Array.isArray(oe))for(let Ae=0;Ae<oe.length;Ae++){let le=oe[Ae];Pn(le,pt,J,ft),ot.add(le)}else Pn(oe,pt,J,ft),ot.add(oe)}),T=N.pop(),st!==null&&st.renderEnd(),ot},this.compileAsync=function(I,J,pt=null){let ot=this.compile(I,J,pt);return new Promise(ft=>{function oe(){if(ot.forEach(function(Ae){let me=De.get(Ae).currentProgram;(me===void 0||me.isReady())&&ot.delete(Ae)}),ot.size===0){ft(I);return}setTimeout(oe,10)}hn.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let fs=null;function Pe(I){fs&&fs(I)}function Xi(){bs.stop()}function lo(){bs.start()}let bs=new l0;bs.setAnimationLoop(Pe),typeof self<"u"&&bs.setContext(self),this.setAnimationLoop=function(I){fs=I,Jt.setAnimationLoop(I),I===null?bs.stop():bs.start()},Jt.addEventListener("sessionstart",Xi),Jt.addEventListener("sessionend",lo),this.render=function(I,J){if(J!==void 0&&J.isCamera!==!0){je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;st!==null&&st.renderStart(I,J);let pt=Jt.enabled===!0&&Jt.isPresenting===!0,ot=Q!==null&&(Yt===null||pt)&&Q.begin(V,Yt);if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),J.parent===null&&J.matrixWorldAutoUpdate===!0&&J.updateMatrixWorld(),Jt.enabled===!0&&Jt.isPresenting===!0&&(Q===null||Q.isCompositing()===!1)&&(Jt.cameraAutoUpdate===!0&&Jt.updateCamera(J),J=Jt.getCamera()),I.isScene===!0&&I.onBeforeRender(V,I,J,Yt),T=wt.get(I,N.length),T.init(J),T.state.textureUnits=Ve.getTextureUnits(),N.push(T),Vt.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),J.isArrayCamera?ie.setFromArrayCamera(J):Rt.setFromProjectionMatrix(Vt,ss,J.reversedDepth),te=this.localClippingEnabled,se=Pt.init(this.clippingPlanes,te),E=Bt.get(I,m.length),E.init(),m.push(E),this.info.render.frame++,Jt.enabled===!0&&Jt.isPresenting===!0){let Ae=V.xr.getDepthSensingMesh();Ae!==null&&Pr(Ae,J,-1/0,V.sortObjects)}Pr(I,J,0,V.sortObjects),E.finish(),st!==null&&st.updateLights(T.state.lightsArray),V.sortObjects===!0&&E.sort(Le,Fn),on=Jt.enabled===!1||Jt.isPresenting===!1||Jt.hasDepthSensing()===!1,on&&W.addToRenderList(E,I),this.info.autoReset===!0&&this.info.reset(),se===!0&&Pt.beginShadows();let ft=T.state.shadowsArray;if(Kt.render(ft,I,J),se===!0&&Pt.endShadows(),(ot&&Q.hasRenderPass())===!1){let Ae=E.opaque,le=E.transmissive;if(T.setupLights(),J.isArrayCamera){let me=J.cameras;if(le.length>0)for(let be=0,Qe=me.length;be<Qe;be++){let Ke=me[be];Lr(Ae,le,I,Ke)}on&&W.render(I);for(let be=0,Qe=me.length;be<Qe;be++){let Ke=me[be];cn(E,I,Ke,Ke.viewport)}}else le.length>0&&Lr(Ae,le,I,J),on&&W.render(I),cn(E,I,J)}Yt!==null&&dt===0&&(Ve.updateMultisampleRenderTarget(Yt),Ve.updateRenderTargetMipmap(Yt)),ot&&Q.end(V),I.isScene===!0&&I.onAfterRender(V,I,J),re.resetDefaultState(),yt=-1,St=null,N.pop(),N.length>0?(T=N[N.length-1],Ve.setTextureUnits(T.state.textureUnits),se===!0&&Pt.setGlobalState(V.clippingPlanes,T.state.camera)):T=null,m.pop(),m.length>0?E=m[m.length-1]:E=null,st!==null&&st.renderEnd()};function Pr(I,J,pt,ot){if(I.visible===!1)return;if(I.layers.test(J.layers)){if(I.isGroup)pt=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(J);else if(I.isLight)T.pushLight(I),I.castShadow&&T.pushShadow(I);else if(I.isSprite){let Ae=J.isArrayCamera?ie:Rt;if(!I.frustumCulled||I.intersectsFrustum(Ae)){ot&&Et.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Vt);let le=Wt.update(I),me=I.material;me.visible&&E.push(I,le,me,pt,Et.z,null,J)}}else if(I.isMesh||I.isLine||I.isPoints){let Ae=J.isArrayCamera?ie:Rt;if(!I.frustumCulled||I.intersectsFrustum(Ae)){let le=Wt.update(I),me=I.material;if(ot&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Et.copy(I.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),Et.copy(le.boundingSphere.center)),Et.applyMatrix4(I.matrixWorld).applyMatrix4(Vt)),Array.isArray(me)){let be=le.groups;for(let Qe=0,Ke=be.length;Qe<Ke;Qe++){let Ot=be[Qe],xn=me[Ot.materialIndex];xn&&xn.visible&&E.push(I,le,xn,pt,Et.z,Ot,J)}}else me.visible&&E.push(I,le,me,pt,Et.z,null,J)}}}let oe=I.children;for(let Ae=0,le=oe.length;Ae<le;Ae++)Pr(oe[Ae],J,pt,ot)}function cn(I,J,pt,ot){let{opaque:ft,transmissive:oe,transparent:Ae}=I;T.setupLightsView(pt),se===!0&&Pt.setGlobalState(V.clippingPlanes,pt),ot&&jt.viewport(zt.copy(ot)),ft.length>0&&nn(ft,J,pt),oe.length>0&&nn(oe,J,pt),Ae.length>0&&nn(Ae,J,pt),jt.buffers.depth.setTest(!0),jt.buffers.depth.setMask(!0),jt.buffers.color.setMask(!0),jt.setPolygonOffset(!1)}function Lr(I,J,pt,ot){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ot.id]===void 0){let Ot=hn.has("EXT_color_buffer_half_float")||hn.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ot.id]=new Di(1,1,{generateMipmaps:!0,type:Ot?vs:Wi,minFilter:sr,samples:Math.max(4,Te.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Sn.workingColorSpace})}let oe=T.state.transmissionRenderTarget[ot.id],Ae=ot.viewport||zt;oe.setSize(Ae.z*V.transmissionResolutionScale,Ae.w*V.transmissionResolutionScale);let le=V.getRenderTarget(),me=V.getActiveCubeFace(),be=V.getActiveMipmapLevel();V.setRenderTarget(oe),V.getClearColor(Ct),he=V.getClearAlpha(),he<1&&V.setClearColor(16777215,.5),V.clear(),on&&W.render(pt);let Qe=V.toneMapping;V.toneMapping=Os;let Ke=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),T.setupLightsView(ot),se===!0&&Pt.setGlobalState(V.clippingPlanes,ot),nn(I,pt,ot),Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe),hn.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let xn=0,ti=J.length;xn<ti;xn++){let In=J[xn],{object:Ln,geometry:ii,material:Re,group:si}=In;if(Re.side===Ei&&Ln.layers.test(ot.layers)){let Rn=Re.side;Re.side=Ri,Re.needsUpdate=!0,or(Ln,pt,ot,ii,Re,si),Re.side=Rn,Re.needsUpdate=!0,Ot=!0}}Ot===!0&&(Ve.updateMultisampleRenderTarget(oe),Ve.updateRenderTargetMipmap(oe))}V.setRenderTarget(le,me,be),V.setClearColor(Ct,he),Ke!==void 0&&(ot.viewport=Ke),V.toneMapping=Qe}function nn(I,J,pt){let ot=J.isScene===!0?J.overrideMaterial:null;for(let ft=0,oe=I.length;ft<oe;ft++){let Ae=I[ft],{object:le,geometry:me,group:be}=Ae,Qe=Ae.material;Qe.allowOverride===!0&&ot!==null&&(Qe=ot),le.layers.test(pt.layers)&&or(le,J,pt,me,Qe,be)}}function or(I,J,pt,ot,ft,oe){st!==null&&ft.isNodeMaterial&&st.setObject(I,ft),I.onBeforeRender(V,J,pt,ot,ft,oe),I.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),ft.onBeforeRender(V,J,pt,ot,I,oe),ft.transparent===!0&&ft.side===Ei&&ft.forceSinglePass===!1?(ft.side=Ri,ft.needsUpdate=!0,V.renderBufferDirect(pt,J,ot,ft,I,oe),ft.side=Rr,ft.needsUpdate=!0,V.renderBufferDirect(pt,J,ot,ft,I,oe),ft.side=Ei):V.renderBufferDirect(pt,J,ot,ft,I,oe),I.onAfterRender(V,J,pt,ot,ft,oe)}function Nr(I){let J=0;for(let pt of I)pt.texture!==null&&J++;return J}function Dr(I,J,pt){J.isScene!==!0&&(J=an);let ot=De.get(I),ft=T.state.lights,oe=T.state.shadowsArray,Ae=ft.state.version,le=Dt.getParameters(I,ft.state,oe,J,pt,T.state.lightProbeGridArray),me=Dt.getProgramCacheKey(le),be=ot.programs;ot.environment=I.isMeshStandardMaterial||I.isMeshLambertMaterial||I.isMeshPhongMaterial?J.environment:null,ot.fog=J.fog;let Qe=I.isMeshStandardMaterial||I.isMeshLambertMaterial&&!I.envMap||I.isMeshPhongMaterial&&!I.envMap;ot.envMap=D.get(I.envMap||ot.environment,Qe),ot.envMapRotation=ot.environment!==null&&I.envMap===null?J.environmentRotation:I.envMapRotation,be===void 0&&(I.addEventListener("dispose",gn),be=new Map,ot.programs=be,ot.programVariants=new Map);let Ke=be.get(me);if(Ke!==void 0){if(ot.currentProgram===Ke&&ot.lightsStateVersion===Ae)return mf(I,le),Ke}else le.uniforms=Dt.getUniforms(I),st!==null&&I.isNodeMaterial&&st.build(I,pt,le),I.onBeforeCompile(le,V),Ke=Dt.acquireProgram(le,me),be.set(me,Ke),ot.uniforms=le.uniforms;let Ot=ot.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ot.clippingPlanes=Pt.uniform),mf(I,le),ot.needsLights=xf(I),ot.lightsStateVersion=Ae,ot.needsLights&&(Ot.ambientLightColor.value=ft.state.ambient,Ot.lightProbe.value=ft.state.probe,Ot.sunLights.value=ft.state.sun,Ot.sunLightShadows.value=ft.state.sunShadow,Ot.directionalLights.value=ft.state.directional,Ot.directionalLightShadows.value=ft.state.directionalShadow,Ot.spotLights.value=ft.state.spot,Ot.spotLightShadows.value=ft.state.spotShadow,Ot.rectAreaLights.value=ft.state.rectArea,Ot.ltc_1.value=ft.state.rectAreaLTC1,Ot.ltc_2.value=ft.state.rectAreaLTC2,Ot.pointLights.value=ft.state.point,Ot.pointLightShadows.value=ft.state.pointShadow,Ot.hemisphereLights.value=ft.state.hemi,Ot.sunShadowMatrix.value=ft.state.sunShadowMatrix,Ot.sunShadowCascade.value=ft.state.sunShadowCascade,Ot.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Ot.spotLightMatrix.value=ft.state.spotLightMatrix,Ot.spotLightMap.value=ft.state.spotLightMap,Ot.pointShadowMatrix.value=ft.state.pointShadowMatrix),ot.numLightProbeGrids=Nr(T.state.lightProbeGridArray),ot.currentProgram=Ke,ot.uniformsList=null,Ke}function Ci(I,J,pt,ot,ft){let oe=De.get(I),Ae=oe.currentProgram.id+","+ot+","+ft,le=oe.programVariants.get(Ae);return le===void 0?(le=Dr(I,J,pt),oe.programVariants.set(Ae,le)):(oe.currentProgram=le,oe.uniformsList=null,oe.outputColorSpace=ot,oe.toneMapping=ft),le}function ea(I){if(I.uniformsList===null){let J=I.currentProgram.getUniforms();I.uniformsList=so.seqWithValue(J.seq,I.uniforms)}return I.uniformsList}function mf(I,J){let pt=De.get(I);pt.outputColorSpace=J.outputColorSpace,pt.batching=J.batching,pt.batchingColor=J.batchingColor,pt.instancing=J.instancing,pt.instancingColor=J.instancingColor,pt.instancingMorph=J.instancingMorph,pt.skinning=J.skinning,pt.morphTargets=J.morphTargets,pt.morphNormals=J.morphNormals,pt.morphColors=J.morphColors,pt.morphTargetsCount=J.morphTargetsCount,pt.numClippingPlanes=J.numClippingPlanes,pt.numIntersection=J.numClipIntersection,pt.vertexAlphas=J.vertexAlphas,pt.vertexTangents=J.vertexTangents,pt.toneMapping=J.toneMapping}function zl(I,J,pt,ot,ft){J.isScene!==!0&&(J=an),Ve.resetTextureUnits();let oe=J.fog,Ae=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?J.environment:null,le=Yt===null?V.outputColorSpace:Yt.isXRRenderTarget===!0?Yt.texture.colorSpace:Sn.workingColorSpace,me=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,be=D.get(ot.envMap||Ae,me),Qe=ot.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Ke=!!pt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),Ot=!!pt.morphAttributes.position,xn=!!pt.morphAttributes.normal,ti=!!pt.morphAttributes.color,In=Os;ot.toneMapped&&(Yt===null||Yt.isXRRenderTarget===!0)&&(In=V.toneMapping);let Ln=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,ii=Ln!==void 0?Ln.length:0,Re=De.get(ot),si=T.state.lights;if(se===!0&&(te===!0||I!==St)){let On=I===St&&ot.id===yt;Pt.setState(ot,I,On)}let Rn=!1,Hi=!1;ot.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==si.state.version||ft.isBatchedMesh&&Re.batching===!1||!ft.isBatchedMesh&&Re.batching===!0||ft.isBatchedMesh&&Re.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&Re.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&Re.instancing===!1||!ft.isInstancedMesh&&Re.instancing===!0||ft.isSkinnedMesh&&Re.skinning===!1||!ft.isSkinnedMesh&&Re.skinning===!0||ft.isInstancedMesh&&Re.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&Re.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&Re.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&Re.instancingMorph===!1&&ft.morphTexture!==null||Re.envMap!==be||ot.fog===!0&&Re.fog!==oe||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==Pt.numPlanes||Re.numIntersection!==Pt.numIntersection)||Re.vertexAlphas!==Qe||Re.vertexTangents!==Ke||Re.morphTargets!==Ot||Re.morphNormals!==xn||Re.morphColors!==ti||Re.morphTargetsCount!==ii||Re.numLightProbeGrids!==Nr(T.state.lightProbeGridArray)?Rn=!0:(Re.outputColorSpace!==le||Re.toneMapping!==In)&&(Hi=!0):(Rn=!0,Re.__version=ot.version);let ci=Re.currentProgram;(Rn===!0||Hi===!0)&&(ci=Hi===!0?Ci(ot,J,ft,le,In):Dr(ot,J,ft),st&&ot.isNodeMaterial&&st.onUpdateProgram(ot,ci,Re));let na=!1,Ss=!1,ks=!1,Mn=ci.getUniforms(),hi=Re.uniforms;if(jt.useProgram(ci.program)&&(na=!0,Ss=!0,ks=!0),ot.id!==yt&&(yt=ot.id,Ss=!0),na||St!==I){jt.buffers.depth.getReversed()&&I.reversedDepth!==!0&&(I._reversedDepth=!0,I.updateProjectionMatrix()),Mn.setValue(Z,"projectionMatrix",I.projectionMatrix),Mn.setValue(Z,"viewMatrix",I.matrixWorldInverse);let ri=Mn.map.cameraPosition;ri!==void 0&&ri.setValue(Z,Ye.setFromMatrixPosition(I.matrixWorld)),Te.logarithmicDepthBuffer&&Mn.setValue(Z,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Mn.setValue(Z,"isOrthographic",I.isOrthographicCamera===!0),St!==I&&(St=I,Ss=!0,ks=!0)}if(Re.needsLights&&(si.state.sunShadowMap.length>0&&Mn.setValue(Z,"sunShadowMap",si.state.sunShadowMap,Ve),si.state.directionalShadowMap.length>0&&Mn.setValue(Z,"directionalShadowMap",si.state.directionalShadowMap,Ve),si.state.spotShadowMap.length>0&&Mn.setValue(Z,"spotShadowMap",si.state.spotShadowMap,Ve),si.state.pointShadowMap.length>0&&Mn.setValue(Z,"pointShadowMap",si.state.pointShadowMap,Ve)),ft.isSkinnedMesh){Mn.setOptional(Z,ft,"bindMatrix"),Mn.setOptional(Z,ft,"bindMatrixInverse");let On=ft.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Mn.setValue(Z,"boneTexture",On.boneTexture,Ve))}ft.isBatchedMesh&&(Mn.setOptional(Z,ft,"batchingTexture"),Mn.setValue(Z,"batchingTexture",ft._matricesTexture,Ve),Mn.setOptional(Z,ft,"batchingIdTexture"),Mn.setValue(Z,"batchingIdTexture",ft._indirectTexture,Ve),Mn.setOptional(Z,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Mn.setValue(Z,"batchingColorTexture",ft._colorsTexture,Ve));let Yi=pt.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&Lt.update(ft,pt,ci),(Ss||Re.receiveShadow!==ft.receiveShadow)&&(Re.receiveShadow=ft.receiveShadow,Mn.setValue(Z,"receiveShadow",ft.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&J.environment!==null&&(hi.envMapIntensity.value=J.environmentIntensity),hi.dfgLUT!==void 0&&(hi.dfgLUT.value=wv()),Ss){if(Mn.setValue(Z,"toneMappingExposure",V.toneMappingExposure),Re.needsLights&&gf(hi,ks),oe&&ot.fog===!0&&ee.refreshFogUniforms(hi,oe),ee.refreshMaterialUniforms(hi,ot,qt,Ge,T.state.transmissionRenderTarget[I.id]),Re.needsLights&&Re.numLightProbeGrids>0){let On=x,ri=0;for(let Fi of T.state.lightProbeGridArray)Fi.texture!==null&&(On.textures[ri]=Fi.texture,On.min[ri]=Fi.boundingBox.min,On.max[ri]=Fi.boundingBox.max,On.resolution[ri]=Fi.resolution,ri++);for(let Fi in On)On[Fi].length=ri;hi.probesSH.value=On.textures,hi.probesMin.value=On.min,hi.probesMax.value=On.max,hi.probesResolution.value=On.resolution}so.upload(Z,ea(Re),hi,Ve)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(so.upload(Z,ea(Re),hi,Ve),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Mn.setValue(Z,"center",ft.center),Mn.setValue(Z,"modelViewMatrix",ft.modelViewMatrix),Mn.setValue(Z,"normalMatrix",ft.normalMatrix),Mn.setValue(Z,"modelMatrix",ft.matrixWorld),ot.uniformsGroups!==void 0){let On=ot.uniformsGroups;for(let ri=0,Fi=On.length;ri<Fi;ri++){let ia=On[ri];Ue.update(ia,ci),Ue.bind(ia,ci)}}return ci}function gf(I,J){I.ambientLightColor.needsUpdate=J,I.lightProbe.needsUpdate=J,I.sunLights.needsUpdate=J,I.sunLightShadows.needsUpdate=J,I.directionalLights.needsUpdate=J,I.directionalLightShadows.needsUpdate=J,I.pointLights.needsUpdate=J,I.pointLightShadows.needsUpdate=J,I.spotLights.needsUpdate=J,I.spotLightShadows.needsUpdate=J,I.rectAreaLights.needsUpdate=J,I.hemisphereLights.needsUpdate=J}function xf(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return Mt},this.getActiveMipmapLevel=function(){return dt},this.getRenderTarget=function(){return Yt},this.setRenderTargetTextures=function(I,J,pt){let ot=De.get(I);ot.__autoAllocateDepthBuffer=I.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),De.get(I.texture).__webglTexture=J,De.get(I.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:pt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(I,J){let pt=De.get(I);pt.__webglFramebuffer=J,pt.__useDefaultFramebuffer=J===void 0},this.setRenderTarget=function(I,J=0,pt=0){Yt=I,Mt=J,dt=pt;let ot=null,ft=!1,oe=!1;if(I){let le=De.get(I);if(le.__useDefaultFramebuffer!==void 0){jt.bindFramebuffer(Z.FRAMEBUFFER,le.__webglFramebuffer),zt.copy(I.viewport),Ee.copy(I.scissor),ze=I.scissorTest,jt.viewport(zt),jt.scissor(Ee),jt.setScissorTest(ze),yt=-1;return}else if(le.__webglFramebuffer===void 0)Ve.setupRenderTarget(I);else if(le.__hasExternalTextures)Ve.rebindTextures(I,De.get(I.texture).__webglTexture,De.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Qe=I.depthTexture;if(le.__boundDepthTexture!==Qe){if(Qe!==null&&De.has(Qe)&&(I.width!==Qe.image.width||I.height!==Qe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(I)}}let me=I.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(oe=!0);let be=De.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(be[J])?ot=be[J][pt]:ot=be[J],ft=!0):I.samples>0&&Ve.useMultisampledRTT(I)===!1?ot=De.get(I).__webglMultisampledFramebuffer:Array.isArray(be)?ot=be[pt]:ot=be,zt.copy(I.viewport),Ee.copy(I.scissor),ze=I.scissorTest}else zt.copy(Be).multiplyScalar(qt).floor(),Ee.copy(un).multiplyScalar(qt).floor(),ze=mn;if(pt!==0&&(ot=_t),jt.bindFramebuffer(Z.FRAMEBUFFER,ot)&&jt.drawBuffers(I,ot),jt.viewport(zt),jt.scissor(Ee),jt.setScissorTest(ze),ft){let le=De.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_CUBE_MAP_POSITIVE_X+J,le.__webglTexture,pt)}else if(oe){let le=J;for(let me=0;me<I.textures.length;me++){let be=De.get(I.textures[me]);Z.framebufferTextureLayer(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0+me,be.__webglTexture,pt,le)}}else if(I!==null&&pt!==0){let le=De.get(I.texture);Z.framebufferTexture2D(Z.FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,le.__webglTexture,pt)}yt=-1};function co(I){let J=De.get(I);return(J.__readFormat!==I.format||J.__readType!==I.type)&&(J.__readFormat=I.format,J.__readType=I.type,J.__formatReadable=Te.textureFormatReadable(I.format),J.__typeReadable=Te.textureTypeReadable(I.type)),J}this.readRenderTargetPixels=function(I,J,pt,ot,ft,oe,Ae,le=0){if(!(I&&I.isWebGLRenderTarget)){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=De.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ae!==void 0&&(me=me[Ae],Array.isArray(me)&&(me=me[0])),me){jt.bindFramebuffer(Z.FRAMEBUFFER,me);try{let be=I.textures[le],Qe=be.format,Ke=be.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+le);let Ot=co(be);if(Ot.__formatReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}J>=0&&J<=I.width-ot&&pt>=0&&pt<=I.height-ft&&Z.readPixels(J,pt,ot,ft,Qt.convert(Qe),Qt.convert(Ke),oe)}finally{let be=Yt!==null?De.get(Yt).__webglFramebuffer:null;jt.bindFramebuffer(Z.FRAMEBUFFER,be)}}},this.readRenderTargetPixelsAsync=async function(I,J,pt,ot,ft,oe,Ae,le=0){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=De.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&Ae!==void 0&&(me=me[Ae],Array.isArray(me)&&(me=me[0])),me)if(J>=0&&J<=I.width-ot&&pt>=0&&pt<=I.height-ft){jt.bindFramebuffer(Z.FRAMEBUFFER,me);let be=I.textures[le],Qe=be.format,Ke=be.type;I.textures.length>1&&Z.readBuffer(Z.COLOR_ATTACHMENT0+le);let Ot=co(be);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xn=Z.createBuffer();Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xn),Z.bufferData(Z.PIXEL_PACK_BUFFER,oe.byteLength,Z.STREAM_READ),Z.readPixels(J,pt,ot,ft,Qt.convert(Qe),Qt.convert(Ke),0),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null);let ti=Yt!==null?De.get(Yt).__webglFramebuffer:null;jt.bindFramebuffer(Z.FRAMEBUFFER,ti);let In=Z.fenceSync(Z.SYNC_GPU_COMMANDS_COMPLETE,0);return Z.flush(),await Am(Z,In,4),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,xn),Z.getBufferSubData(Z.PIXEL_PACK_BUFFER,0,oe),Z.bindBuffer(Z.PIXEL_PACK_BUFFER,null),Z.deleteBuffer(xn),Z.deleteSync(In),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(I,J=null,pt=0){let ot=Math.pow(2,-pt),ft=Math.floor(I.image.width*ot),oe=Math.floor(I.image.height*ot),Ae=J!==null?J.x:0,le=J!==null?J.y:0;Ve.setTexture2D(I,0),Z.copyTexSubImage2D(Z.TEXTURE_2D,pt,0,0,Ae,le,ft,oe),jt.unbindTexture()},this.copyTextureToTexture=function(I,J,pt=null,ot=null,ft=0,oe=0){let Ae,le,me,be,Qe,Ke,Ot,xn,ti,In=I.isCompressedTexture?I.mipmaps[oe]:I.image;if(pt!==null)Ae=pt.max.x-pt.min.x,le=pt.max.y-pt.min.y,me=pt.isBox3?pt.max.z-pt.min.z:1,be=pt.min.x,Qe=pt.min.y,Ke=pt.isBox3?pt.min.z:0;else{let Mn=Math.pow(2,-ft);Ae=Math.floor(In.width*Mn),le=Math.floor(In.height*Mn),I.isDataArrayTexture?me=In.depth:I.isData3DTexture?me=Math.floor(In.depth*Mn):me=1,be=0,Qe=0,Ke=0}ot!==null?(Ot=ot.x,xn=ot.y,ti=ot.z):(Ot=0,xn=0,ti=0);let Ln=Qt.convert(J.format),ii=Qt.convert(J.type),Re;J.isData3DTexture?(Ve.setTexture3D(J,0),Re=Z.TEXTURE_3D):J.isDataArrayTexture||J.isCompressedArrayTexture?(Ve.setTexture2DArray(J,0),Re=Z.TEXTURE_2D_ARRAY):(Ve.setTexture2D(J,0),Re=Z.TEXTURE_2D),jt.activeTexture(Z.TEXTURE0),jt.pixelStorei(Z.UNPACK_FLIP_Y_WEBGL,J.flipY),jt.pixelStorei(Z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),jt.pixelStorei(Z.UNPACK_ALIGNMENT,J.unpackAlignment);let si=jt.getParameter(Z.UNPACK_ROW_LENGTH),Rn=jt.getParameter(Z.UNPACK_IMAGE_HEIGHT),Hi=jt.getParameter(Z.UNPACK_SKIP_PIXELS),ci=jt.getParameter(Z.UNPACK_SKIP_ROWS),na=jt.getParameter(Z.UNPACK_SKIP_IMAGES);jt.pixelStorei(Z.UNPACK_ROW_LENGTH,In.width),jt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,In.height),jt.pixelStorei(Z.UNPACK_SKIP_PIXELS,be),jt.pixelStorei(Z.UNPACK_SKIP_ROWS,Qe),jt.pixelStorei(Z.UNPACK_SKIP_IMAGES,Ke);let Ss=I.isDataArrayTexture||I.isData3DTexture,ks=J.isDataArrayTexture||J.isData3DTexture;if(I.isDepthTexture){let Mn=De.get(I),hi=De.get(J),Yi=De.get(Mn.__renderTarget),On=De.get(hi.__renderTarget);jt.bindFramebuffer(Z.READ_FRAMEBUFFER,Yi.__webglFramebuffer),jt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let ri=0;ri<me;ri++)Ss&&(Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,De.get(I).__webglTexture,ft,Ke+ri),Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,De.get(J).__webglTexture,oe,ti+ri)),Z.blitFramebuffer(be,Qe,be+Ae,Qe+le,Ot,xn,Ot+Ae,xn+le,Z.DEPTH_BUFFER_BIT,Z.NEAREST);jt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),jt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else if(ft!==0||I.isRenderTargetTexture||De.has(I)){let Mn=De.get(I),hi=De.get(J);jt.bindFramebuffer(Z.READ_FRAMEBUFFER,q),jt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,ut);for(let Yi=0;Yi<me;Yi++)Ss?Z.framebufferTextureLayer(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Mn.__webglTexture,ft,Ke+Yi):Z.framebufferTexture2D(Z.READ_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,Mn.__webglTexture,ft),ks?Z.framebufferTextureLayer(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,hi.__webglTexture,oe,ti+Yi):Z.framebufferTexture2D(Z.DRAW_FRAMEBUFFER,Z.COLOR_ATTACHMENT0,Z.TEXTURE_2D,hi.__webglTexture,oe),ft!==0?Z.blitFramebuffer(be,Qe,be+Ae,Qe+le,Ot,xn,Ot+Ae,xn+le,Z.COLOR_BUFFER_BIT,Z.NEAREST):ks?Z.copyTexSubImage3D(Re,oe,Ot,xn,ti+Yi,be,Qe,Ae,le):Z.copyTexSubImage2D(Re,oe,Ot,xn,be,Qe,Ae,le);jt.bindFramebuffer(Z.READ_FRAMEBUFFER,null),jt.bindFramebuffer(Z.DRAW_FRAMEBUFFER,null)}else ks?I.isDataTexture||I.isData3DTexture?Z.texSubImage3D(Re,oe,Ot,xn,ti,Ae,le,me,Ln,ii,In.data):J.isCompressedArrayTexture?Z.compressedTexSubImage3D(Re,oe,Ot,xn,ti,Ae,le,me,Ln,In.data):Z.texSubImage3D(Re,oe,Ot,xn,ti,Ae,le,me,Ln,ii,In):I.isDataTexture?Z.texSubImage2D(Z.TEXTURE_2D,oe,Ot,xn,Ae,le,Ln,ii,In.data):I.isCompressedTexture?Z.compressedTexSubImage2D(Z.TEXTURE_2D,oe,Ot,xn,In.width,In.height,Ln,In.data):Z.texSubImage2D(Z.TEXTURE_2D,oe,Ot,xn,Ae,le,Ln,ii,In);jt.pixelStorei(Z.UNPACK_ROW_LENGTH,si),jt.pixelStorei(Z.UNPACK_IMAGE_HEIGHT,Rn),jt.pixelStorei(Z.UNPACK_SKIP_PIXELS,Hi),jt.pixelStorei(Z.UNPACK_SKIP_ROWS,ci),jt.pixelStorei(Z.UNPACK_SKIP_IMAGES,na),oe===0&&J.generateMipmaps===!0&&J.mipmapsAutoUpdate===!0&&Z.generateMipmap(Re),jt.unbindTexture()},this.initRenderTarget=function(I){De.get(I).__webglFramebuffer===void 0&&Ve.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?Ve.setTextureCube(I,0):I.isData3DTexture?Ve.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?Ve.setTexture2DArray(I,0):Ve.setTexture2D(I,0),jt.unbindTexture()},this.resetState=function(){Mt=0,dt=0,Yt=null,jt.reset(),re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ss}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Sn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Sn._getUnpackColorSpace()}};var Bl=new K;function cs(i,t,e,n,s,r){let a=2*Math.PI*s/4,c=Math.max(r-2*s,0),f=Math.PI/4;Bl.copy(t),Bl[n]=0,Bl.normalize();let h=.5*a/(a+c),g=1-Bl.angleTo(i)/f;return Math.sign(Bl[e])===1?g*h:c/(a+c)+h+h*(1-g)}var df=class i extends Us{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let f=new K,h=new K,g=new K(t,e,n).divideScalar(2).subScalar(r),v=this.attributes.position.array,y=this.attributes.normal.array,_=this.attributes.uv.array,w=v.length/6,C=new K,b=.5/a;for(let M=0,o=0;M<v.length;M+=3,o+=2)switch(f.fromArray(v,M),h.copy(f),h.x-=Math.sign(h.x)*b,h.y-=Math.sign(h.y)*b,h.z-=Math.sign(h.z)*b,h.normalize(),v[M+0]=g.x*Math.sign(f.x)+h.x*r,v[M+1]=g.y*Math.sign(f.y)+h.y*r,v[M+2]=g.z*Math.sign(f.z)+h.z*r,y[M+0]=h.x,y[M+1]=h.y,y[M+2]=h.z,Math.floor(M/w)){case 0:C.set(1,0,0),_[o+0]=cs(C,h,"z","y",r,n),_[o+1]=1-cs(C,h,"y","z",r,e);break;case 1:C.set(-1,0,0),_[o+0]=1-cs(C,h,"z","y",r,n),_[o+1]=1-cs(C,h,"y","z",r,e);break;case 2:C.set(0,1,0),_[o+0]=1-cs(C,h,"x","z",r,t),_[o+1]=cs(C,h,"z","x",r,n);break;case 3:C.set(0,-1,0),_[o+0]=1-cs(C,h,"x","z",r,t),_[o+1]=1-cs(C,h,"z","x",r,n);break;case 4:C.set(0,0,1),_[o+0]=1-cs(C,h,"x","y",r,t),_[o+1]=1-cs(C,h,"y","x",r,e);break;case 5:C.set(0,0,-1),_[o+0]=cs(C,h,"x","y",r,t),_[o+1]=1-cs(C,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var pf=class extends br{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Us;t.deleteAttribute("uv");let e=new Yn({side:Ri}),n=new Yn,s=new El(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new En(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Qs(t,n,6),c=new pi;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),a.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),a.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),a.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),a.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),a.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),a.setMatrixAt(5,c.matrix),this.add(a);let f=new En(t,oo(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let h=new En(t,oo(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let g=new En(t,oo(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let v=new En(t,oo(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);let y=new En(t,oo(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let _=new En(t,oo(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function oo(i){return new yl({color:0,emissive:16777215,emissiveIntensity:i})}function Qr(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},c=i[0].morphTargetsRelative,f=new Qn;f.morphTargetsRelative=c;let h=0;for(let g=0;g<i.length;++g){let v=i[g],y=0,_=0;if(e!==(v.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let w in v.attributes){if(!n.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+w+'" attribute exists among all geometries, or in none of them.'),null;r[w]===void 0&&(r[w]=[]),r[w].push(v.attributes[w]),y++}if(y!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(c!==v.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let w in v.morphAttributes){if(!s.has(w))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(v.morphAttributes[w].length!==i[0].morphAttributes[w].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+w+'" morph attribute.'),null;a[w]===void 0&&(a[w]=[]),a[w].push(v.morphAttributes[w]),_++}if(_!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(t){let w;if(e)w=v.index.count;else if(v.attributes.position!==void 0)w=v.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;f.addGroup(h,w,g),h+=w}}if(e){let g=0,v=[];for(let y=0;y<i.length;++y){let _=i[y].index;for(let w=0;w<_.count;++w)v.push(_.getX(w)+g);g+=i[y].attributes.position.count}f.setIndex(v)}for(let g in r){let v=y0(r[g]);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;f.setAttribute(g,v)}for(let g in a){let v=a[g][0].length;if(v!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[g]=[];for(let y=0;y<v;++y){let _=[];for(let C=0;C<a[g].length;++C)_.push(a[g][C][y]);let w=y0(_);if(!w)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;f.morphAttributes[g].push(w)}}}return f}function y0(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let g=i[h];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=g.itemSize),e!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=g.normalized),n!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=g.gpuType),s!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=g.count*e}let a=new t(r),c=new Si(a,e,n),f=0;for(let h=0;h<i.length;++h){let g=i[h];if(g.isInterleavedBufferAttribute){let v=f/e;for(let y=0,_=g.count;y<_;y++)for(let w=0;w<e;w++){let C=g.getComponent(y,w);c.setComponent(y+v,w,C)}}else a.set(g.array,f);f+=g.count*e}return s!==void 0&&(c.gpuType=s),c}var Av=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#3b9fd6;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#3b9fd6;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(72px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(18px,8vmin,90px)}@media (orientation:landscape){#fork{gap:26vw;bottom:clamp(96px,26vmin,230px)}}#fork button{width:clamp(118px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#who{position:fixed;left:50%;bottom:clamp(108px,23vmin,176px);translate:-50% 0;display:grid;gap:6px;justify-items:center;width:max-content;max-width:calc(100vw - 16px)}#who b{background:#fff;border-radius:16px;padding:6px 16px;font-size:clamp(18px,3.4vmin,28px);box-shadow:0 4px 0 #0003}#faces{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#faces button{position:relative;width:clamp(76px,15vmin,116px);aspect-ratio:1;padding:0;border-radius:24px;background:#fff;border:5px solid #fff;box-shadow:0 6px 0 #0004}#faces canvas{width:100%;height:100%}#faces svg{position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;padding:5px;border-radius:50%;background:#d8342b;color:#fff}#faces .on svg{background:#38a04e}#faces .wish{background:var(--signal);animation:h .5s infinite alternate}@media (orientation:landscape){#who{bottom:14px;max-width:calc(100vw - 2*clamp(100px,17vmin,150px) - clamp(90px,17vmin,150px))}#faces{gap:7px}#faces button{width:clamp(62px,12.500vmin,104px)}}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{z-index:3;position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#3b9fd6;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{z-index:1;position:fixed;inset:0;display:grid;place-items:center;background:#1d5d8a66;text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:206px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,#faces .wish,.hot,#tap,#flash{animation:none}}',Rv=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="row"><button id="mapb" aria-label="Open the map"><canvas id="mini" width="260" height="260"></canvas><span>Map</span></button><div id="col"><div class="pill" id="found"></div><div class="pill" id="pals"></div><div class="pill" id="stars"></div></div></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div><div id="flash" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<button id="tap" hidden></button><div id="who" hidden><b id="whot"></b><div id="faces"></div></div>
<div id="bot"><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="map" hidden><div><canvas id="big"></canvas><button id="mapx">Back to the train</button></div></div>
<div id="cover"><div><h1>Explore the world</h1><p>11 lands, one winding railway. Can you find every place and every hidden friend, and take them where they want to go?</p><button id="start">Play</button></div></div>
`,ta=null;function Cv(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+Av+"</style>"+Rv;let s={host:e},r=l=>n.getElementById(l),a=(l,d,u)=>new K(l,d,u),c=7,f=()=>(c=c*16807%2147483647)/2147483647,h=new br;function g(l,d,u,A){let S=document.createElement("canvas");S.width=l,S.height=d,u(S.getContext("2d"),l,d);let O=new Xr(S);return O.colorSpace=bi,O.anisotropy=4,A&&(O.wrapS=O.wrapT=Oa,O.repeat.set(...A)),O}let y=g(512,256,((l,d,u)=>(A,S,O)=>{A.fillStyle=l,A.fillRect(0,0,S,O);for(let z=0;z<u;z++){let H=f()*O,j=2+f()*7,et=f()*6;A.strokeStyle=d,A.globalAlpha=.05+f()*.17,A.lineWidth=.6+f()*2.2,A.beginPath();for(let gt=0;gt<=S;gt+=16)A.lineTo(gt,H+Math.sin(gt/S*Math.PI*2+et)*j);A.stroke()}A.globalAlpha=1})("#e8c08a","#8d5a28",150),[1,1]),_=new Yn({vertexColors:!0,roughness:.36,metalness:0}),w=new Yn({color:"#f2b632",roughness:.24,metalness:.75}),C=new Cn,b=new Ni,M=new rs;function o(l,d,u=0,A=0,S=0,O=0,z=0,H=0,j=1,et=j,gt=j){let $=l.index?l.toNonIndexed():l.clone();$.applyMatrix4(C.compose(a(u,A,S),b.setFromEuler(M.set(O,z,H)),a(j,et,gt)));let L=new Oe(d),X=$.attributes.position.count,U=new Float32Array(X*3);for(let rt=0;rt<X;rt++)L.toArray(U,rt*3);$.setAttribute("color",new Si(U,3));for(let rt in $.attributes)["position","normal","color"].includes(rt)||$.deleteAttribute(rt);return $}function P(l,d=_){let u=new En(Qr(l),d);return u.castShadow=u.receiveShadow=!0,u}let x=(l,d,u,A=.12)=>new df(l,d,u,1,Math.min(A,l/2.1,d/2.1,u/2.1)),E=(l,d,u,A=20)=>new zn(l,d,u,Math.min(A,18)),T=(l,d=16)=>(d=Math.min(d,11),new nr(l,d,Math.ceil(d*.7))),m=Math.PI/2,N=(l,d,u)=>{let A=new Ai([[-d/2,0],[d/2,0],[d/2,.18],[0,u],[-d/2,.18]].map(O=>new Gt(...O))),S=new Vi(A,{depth:l,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return S.translate(0,0,-l/2),S.rotateY(m),S},Q=(l,d,u=.24)=>[o(T(.085,10),"#1a1210",u,l,d),o(T(.085,10),"#1a1210",-u,l,d)],V=4.5,Y=.5,st=.78,_t=h,q=[[-1.3,.02],[-1.3,Y-.07],[-1.23,Y],[-st-.2,Y],[-st-.17,Y-.16],[-st+.17,Y-.16],[-st+.2,Y],[st-.2,Y],[st-.17,Y-.16],[st+.17,Y-.16],[st+.2,Y],[1.23,Y],[1.3,Y-.07],[1.3,.02]],ut=[[-1.3,.02],[-1.3,Y-.07],[-1.23,Y],[1.23,Y],[1.3,Y-.07],[1.3,.02]],Mt=new Yn({map:y,roughness:.5,side:Ei}),dt=new Yn({color:"#8a5c2c",roughness:.7,side:Ei}),Yt=new Yn({color:"#d9432f",roughness:.36,side:Ei});function yt(l,d,u=!0){let A=[],S=[],O=[],z=d.length,H=(et,gt)=>[et.p.x+et.s.x*gt[0],et.p.y+gt[1],et.p.z+et.s.z*gt[0]];for(let et=0;et<(u?z:z-1);et++){let gt=d[et],$=d[(et+1)%z],L=A.length/3;l.forEach(X=>{A.push(...H(X,gt),...H(X,$));let U=(Math.abs(X.t.x)>.7?X.p.x:X.p.z)/9;S.push(U,gt[0]*.22+gt[1]*.2,U,$[0]*.22+$[1]*.2)});for(let X=0;X<l.length-1;X++,L+=2)O.push(L,L+2,L+1,L+1,L+2,L+3)}let j=new Qn;return j.setAttribute("position",new fn(A,3)),j.setAttribute("uv",new fn(S,2)),j.setIndex(O),j.computeVertexNormals(),j}let St=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],zt=["red","blue","yellow","purple","orange","white","black"],Ee=(l,d,u,A=1)=>[o(E(.26*A,.34*A,1.5*A,10),"#9a6435",d,.75*A,u),o(T(1.35*A,12),l,d,2.5*A,u),o(T(.85*A,10),l,d+.75*A,2*A,u+.3*A),o(T(.8*A,10),l,d-.7*A,2.1*A,u-.2*A)],ze=(l,d,u,A=1)=>[o(E(.07*A,.07*A,1*A,6),"#3f8a3a",d,.5*A,u),...[0,1,2,3,4].map(S=>o(T(.24*A,8),l,d+Math.cos(S*1.257)*.3*A,1.05*A,u+Math.sin(S*1.257)*.3*A,0,0,0,1,.6,1)),o(T(.2*A,8),"#ffd23f",d,1.12*A,u)],Ct=(l,d,u,A)=>[o(E(.2,.32,u,8),"#a87442",l,u/2,d,0,0,.06),...[0,1,2,3,4,5].map(S=>o(T(1,8),S%2?A:"#4da24a",l+Math.cos(S*1.047)*1.15,u-.12,d+Math.sin(S*1.047)*1.15,0,-S*1.047,-.38,1.3,.16,.42)),o(T(.3,8),"#7a4a22",l,u-.25,d)],he=(l,d,u=3.6,A=2.6)=>[o(x(u,A,3),l,0,A/2,0),o(N(u+.7,3.9,1.7),d,0,A,0),o(x(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),o(x(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),o(x(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],Ht={tree:()=>[...Ee("#5ba33f",-1.1,.4,1.15),...Ee("#6fb04a",1.6,-1,.9),...Ee("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([l,d,u])=>[o(E(.28*u,.34*u,u,8),"#9a6435",l,.5*u,d),o(new mi(1.45*u,1.9*u,14),"#2f7a3f",l,1.7*u,d),o(new mi(1.1*u,1.7*u,14),"#3a8c4a",l,2.8*u,d)]),jungle:()=>[...Ct(-1.2,.2,4.4,"#2f8a3c"),...Ct(1.5,-1,3.4,"#3b9a45"),o(T(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...Ct(0,0,4.9,"#58b04a"),o(T(.26,8),"#8a5a2c",.35,4.5,.2),o(T(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([l,d,u])=>ze(u,l,d,1.15)),bloom:()=>[...ze("#ff5fa2",-1,.2,2.3),...ze("#f2902f",1.5,-.7,1.8),...ze("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([l,d,u])=>[o(E(.35*u,.5*u,1.4*u,12),"#f6ecd8",l,.7*u,d),o(new nr(1.15*u,16,8,0,Math.PI*2,0,m),"#d9322a",l,1.3*u,d),...[0,1,2,3].map(A=>o(T(.2*u,8),"#ffffff",l+Math.cos(A*1.57+.4)*.72*u,2.05*u,d+Math.sin(A*1.57+.4)*.72*u))]),house:()=>he("#f7e3b0","#c33a2a"),barn:()=>[...he("#c8372b","#7a4a35",4.6,3),o(x(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...he("#a9d3e8","#2f77b8"),o(x(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[o(E(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),o(new mi(2,1.9,8),"#d9432f",0,7.1,0),o(x(1.1,1.8,.3),"#2f77b8",0,.9,2),o(E(.5,.5,.4),"#f2b632",0,5.7,1.6,m)],boat:()=>[o(x(1.7,.7,3.4,.3),"#d9432f",0,.5,0),o(x(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),o(E(.08,.08,3.6,8),"#9a6435",0,2.5,.2),o(new mi(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[o(x(1.6,1.6,1.6),"#d9432f",-.9,.8,0),o(x(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),o(x(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),o(new mi(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Ge=Qr([o(E(.5,.5,.26,24),"#23262b",0,0,0,0,0,m),o(E(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,m),o(E(.13,.13,.36,12),"#23262b",0,0,0,0,0,m),o(x(.33,.65,.14,.02),"#23262b"),o(x(.33,.14,.65,.02),"#23262b")]),qt=l=>o(E(.2,.2,.3,10),"#c9ccd1",0,.62,l,m),Le=(l,d)=>[o(x(1.8,.36,d,.12),"#23262b",0,.75,0),o(x(1.95,.3,d,.1),l,0,1.05,0),o(x(.18,.75,d,.07),l,.9,1.45,0),o(x(.18,.75,d,.07),l,-.9,1.45,0),o(x(1.95,.75,.18,.07),l,0,1.45,d/2-.09),o(x(1.95,.75,.18,.07),l,0,1.45,-d/2+.09),qt(d/2+.05),qt(-d/2-.05)],Fn=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],Be=(l,d=11,u=.42)=>[...Array(d)].map((A,S)=>o(T(u,8),Array.isArray(l)?l[S%l.length]:l,Math.sin(S*2.4)*.5,1.45+S%3*.17,(S/(d-1)-.5)*2.5)),un={1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(l=>[o(E(.26,.26,2.9,14),"#9a6435",l[0],l[1],0,m),o(E(.21,.21,2.94,14),"#ecc78f",l[0],l[1],0,m)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([l,d,u,A])=>[o(x(.95,.95,.95),A,l,d,u,0,.2),o(x(1,.98,.22,.03),"#ffd23f",l,d,u,0,.2),o(T(.18,8),"#ffd23f",l+.12,d+.55,u),o(T(.18,8),"#ffd23f",l-.12,d+.55,u)]),3:()=>[0,1,2,3,4].flatMap(l=>[o(E(.025,.025,2,4),"#7a5a40",Math.sin(l*2.5)*.35,2.3,(l-2)*.5),o(T(.55,12),Fn[l],Math.sin(l*2.5)*.5,3.5+l%2*.55,(l-2)*.62,0,0,0,1,1.18,1)]),4:()=>Be("#22252b"),6:()=>[-.95,0,.95].flatMap(l=>[o(T(.42,10),"#ffd23f",0,1.6,l,0,0,0,1,.85,1.25),o(T(.3,10),"#ffd23f",0,2.12,l+.25),o(new mi(.13,.3,8),"#f2902f",0,2.08,l+.62,m),...Q(2.2,l+.5,.13)]),7:()=>Be(Fn,13,.36),8:()=>Be("#f2b632"),9:()=>[o(x(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),o(new An(.42,.17,8,18),"#e2382c",.1,1.88,.6,m),o(T(.35,10),"#ffd23f",-.25,1.95,-.75)]},mn=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function Rt(l,d){let u=new Nn,A=P(l);u.add(A),u.userData={body:A,half:d},u.wheels=[];for(let S of[d*.6,-d*.6])for(let O of[-st,st]){let z=new En(Ge,_);z.castShadow=!0,z.position.set(O,.4,S),u.add(z),u.wheels.push(z)}return _t.add(u),u}function ie(l){let d=l===St[6]?"#d3203a":"#23262b",u=Rt([o(x(1.75,.42,4.5,.14),d,0,.75,0),o(E(.86,.86,2.7,32),l,0,1.72,.55,m),o(E(.9,.9,.5,32),"#23262b",0,1.72,1.85,m),o(E(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,m),o(x(1.8,.32,.4,.1),l,0,.72,2.25),o(x(1.85,2,1.5,.14),l,0,1.9,-1.35),o(x(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),o(x(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),o(E(.36,.26,.95,22),"#23262b",0,2.85,1.55),o(T(.13,10),"#1a1210",.27,1.88,2.17),o(T(.13,10),"#1a1210",-.27,1.88,2.17),o(new An(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),qt(-2.35)],2.25),A=new En(Qr([o(new An(.87,.07,8,30),"#fff",0,1.72,1.55),o(new An(.87,.07,8,30),"#fff",0,1.72,-.3),o(new An(.7,.07,8,28),"#fff",0,1.72,2.12),o(T(.4),"#fff",0,2.55,.5),o(new An(.36,.06,8,22),"#fff",0,3.3,1.55,m)]),w);return A.castShadow=!0,u.add(A),u}let se=()=>[0,1,2,3].flatMap(l=>[o(x(.24,4,.16,.05),"#9a6435",Math.sin(l*m)*2,Math.cos(l*m)*2,0,0,0,-l*m),o(x(1,2.9,.08,.03),l%2?"#ffffff":"#f2b632",Math.sin(l*m)*2.35+Math.cos(l*m)*.52,Math.cos(l*m)*2.35-Math.sin(l*m)*.52,.02,0,0,-l*m)]).concat(o(T(.38),"#d9432f",0,0,.15)),te=(l,d,u=16)=>new mi(l,d,u),Vt=(l,d,u=Math.PI*2)=>new An(l,d,10,24,u),Ye=(l,d=0)=>new Fs(l,d),Et={lighthouse:()=>[o(E(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(l=>o(E(1.5-l*.14,1.64-l*.14,1.5,24),l%2?"#ffffff":"#d9322a",0,1.6+l*1.5,0)),o(E(1.35,1.35,.3,24),"#33373f",0,8.5,0),o(E(.75,.75,1.3,16),"#ffe27a",0,9.3,0),o(te(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(l=4)=>[o(E(.62,.7,l,14),"#3f9a4c",0,l/2,0),o(T(.62,12),"#3f9a4c",0,l,0),...[[1,.45],[-1,.62]].flatMap(([d,u])=>[o(E(.36,.36,1.3,10),"#3f9a4c",d*.95,l*u,0,0,0,m),o(E(.36,.36,1.6,10),"#46a854",d*1.5,l*u+.75,0),o(T(.36,10),"#46a854",d*1.5,l*u+1.55,0)]),o(T(.32,8),"#f06aa0",.1,l+.62,0)],snowman:()=>[o(T(1.5),"#ffffff",0,1.3,0),o(T(1.1),"#ffffff",0,3.2,0),o(T(.8),"#ffffff",0,4.7,0),o(te(.17,.8,10),"#f2802f",0,4.7,1.05,m),o(Vt(.78,.2),"#d9322a",0,4.02,0,m),o(x(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),o(E(.95,.95,.14,20),"#22262e",0,5.32,0),o(E(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(l=>o(T(.13,8),"#22262e",0,l,1.05)),...Q(4.95,.68,.27).map(l=>l)],rocket:()=>[o(E(1.35,1.1,5,24),"#ffffff",0,3.9,0),o(te(1.35,2.4,24),"#d9322a",0,7.6,0),o(Vt(.62,.16),"#2f77b8",0,4.8,1.28),o(T(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),o(E(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(l=>o(x(.3,2.4,1.7,.1),"#2f77b8",Math.sin(l*m+.78)*1.55,1.6,Math.cos(l*m+.78)*1.55,0,l*m+.78)),o(E(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(l=1.6)=>[o(Vt(l,.38),"#8f929c",0,.12,0,m),o(E(l,l,.1,24),"#72757f",0,.08,0)],volcano:()=>[o(new zn(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),o(E(1.15,1.3,.5,12),"#e2401f",0,5.6,0),o(T(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([l,d])=>o(x(.7,d*2.4,.4,.15),"#f0561f",Math.sin(l)*(1.6+d*.55),5-d*1.2,Math.cos(l)*(1.6+d*.55),-.5*Math.cos(l),0,.5*Math.sin(l))),...[0,1,2].map(l=>o(T(.8+l*.25,10),"#d8d3d0",.3+l*.6,7.2+l*1.1,-l*.3))],dino:(l="#55b04a",d="#f2d35a")=>[o(T(1.7),l,0,2.5,0,0,0,0,.95,1,1.5),o(E(.6,1,3.2,14),l,0,4.4,2.6,.5),o(T(1.05),l,0,6.1,3.5,0,0,0,.9,.85,1.25),o(te(.8,3.6,14),l,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(u=>o(E(.52,.6,1.9,12),l,u[0],.95,u[1])),...[-2.6,-1.5,-.4,.7,1.7].map((u,A)=>o(te(.5,1.1,4),d,0,[2.9,4.1,4.45,4.4,4.7][A],u)),...[.5,-.5].flatMap(u=>[o(T(.24,10),"#ffffff",u,6.5,4.1),o(T(.14,8),"#1a1210",u*1.05,6.52,4.3)]),o(Vt(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(l="#ff5f9e",d="#ffffff",u=4)=>[o(E(.17,.17,u,10),"#ffffff",0,u/2,0),o(E(1.5,1.5,.6,30),l,0,u+1.2,0,m),o(Vt(1.02,.17),d,0,u+1.2,.25),o(Vt(.48,.17),d,0,u+1.2,.28),o(Vt(1.02,.17),d,0,u+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(l=>o(E(.34,.34,.85,14),l%2?"#ffffff":"#e02f45",0,.42+l*.85,0)),...[0,1,2,3,4].map(l=>o(E(.34,.34,.72,14),l%2?"#e02f45":"#ffffff",.85-Math.cos(l*.7+.3)*.85,4.3+Math.sin(l*.7+.3)*.95,0,0,0,-(l*.7+.3)))],cupcake:()=>[o(E(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),o(T(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),o(T(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),o(T(.62),"#ffd0e2",0,3.35,0),o(T(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((l,d)=>o(T(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][d%3],Math.sin(d*2.4)*1.35,2.35+d%3*.12,Math.cos(d*2.4)*1.35))],coral:(l="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([d,u,A,S])=>[o(E(.24,.36,A,10),l,d-S*A*.4,A/2,u,0,0,S),o(T(.42,10),l,d-S*A*.95,A,u)]).concat(o(T(.9,10),l,0,.2,0,0,0,0,1.3,.5,1)),fish:(l="#ff9b2f",d="#ffffff")=>[o(T(1),l,0,0,0,0,0,0,.55,.9,1.35),o(T(.92),d,0,0,.25,0,0,0,.6,.97,.24),o(T(.8),d,0,0,-.62,0,0,0,.56,.85,.2),o(te(.8,1.1,4),l,0,0,-1.65,m,0,0,.35,1,1),o(te(.45,.8,4),l,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(u=>[o(T(.2,8),"#ffffff",u,.22,.92),o(T(.12,8),"#1a1210",u*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(l=>[0,1,2].map(d=>o(T(.42,8),l%2?"#2f9a5a":"#49b86c",Math.sin(l*1.9)*.8+Math.sin(d*1.6+l)*.25,.6+d*1.05,Math.cos(l*1.9)*.6,0,0,Math.sin(d*2+l)*.35,.55,1.7,.4))),tower:(l,d,u=2.6)=>[o(x(u,l,u,.12),d,0,l/2,0),o(x(u*.7,.5,u*.7,.1),"#5a6070",0,l+.2,0),...[...Array(Math.floor(l/1.25)-0)].flatMap((A,S)=>[-1,0,1].flatMap(O=>[o(x(.44,.6,.08,.02),(S*3+O*5+l|0)%4?"#ffe58a":"#9fdcf3",O*u*.29,.95+S*1.2,u/2+.01),o(x(.08,.6,.44,.02),(S+O+l|0)%3?"#ffe58a":"#9fdcf3",u/2+.01,.95+S*1.2,O*u*.29)])).filter((A,S)=>!0)],lamp:()=>[o(E(.13,.2,4.2,10),"#22262e",0,2.1,0),o(T(.55,12),"#fff0b0",0,4.5,0),o(te(.6,.45,12),"#22262e",0,5.05,0)],rock:(l="#c9773f")=>[o(Ye(1.5,1),l,0,.9,0,.3,.4,0,1.2,1,1),o(Ye(.9,1),l,1.6,.5,.7,.9,0,0)],mesa:()=>[o(E(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),o(E(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),o(E(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>Ht.palm(),boat:()=>Ht.boat(),moonball:()=>[o(T(1.5,20),"#fff3c2",0,0,0),o(T(.35,8),"#ead89a",.5,.5,1.2),o(T(.25,8),"#ead89a",-.5,-.2,1.35)],car:(l="#ffd23f")=>[o(x(1.7,.8,3.4,.25),l,0,.75,0),o(x(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),o(x(1.52,.2,1.6,.08),l,0,1.9,-.1),...[-1,1].flatMap(d=>[-.8,.8].map(u=>o(E(.42,.42,.3,14),"#1d1e22",u,.42,d*1.05,0,0,m)))]},an=(l,d,u,A,S)=>{let O=new Ai;O.absarc(0,0,d,u,A,!1),O.absarc(0,0,l,A,u,!0);let z=new Vi(O,{depth:S,bevelEnabled:!1,curveSegments:16});return z.rotateX(-m),z},on=(l,d,u)=>{let A=new Ai;A.absarc(0,0,d,0,Math.PI,!1),A.absarc(0,0,l,Math.PI,0,!0);let S=new Vi(A,{depth:u,bevelEnabled:!1,curveSegments:20});return S.translate(0,0,-u/2),S};Object.assign(Ht,{turntable:()=>[o(E(4,4.15,.45,36),"#7f858c",0,.22,0),o(E(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((l,d)=>o(x(.7,.14,.9,.04),"#686e75",Math.cos(d*.5236)*3.5,.46,Math.sin(d*.5236)*3.5,0,-d*.5236+m)),o(x(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-st,st].map(l=>o(x(.32,.03,6,.01),"#a8763c",l,.69,0)),o(E(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),o(T(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let l=m-.95,d=m+.95,u=5.4,A=[o(an(3.2,8.6,l,d,3.6),"#c5bfb5",0,0,u),o(an(2.9,5.1,l-.04,d+.04,.5),"#1f63c9",0,3.6,u),o(an(4.8,7,l-.04,d+.04,.5),"#2f77d8",0,4.1,u),o(an(6.7,8.9,l-.04,d+.04,.5),"#1f63c9",0,4.6,u)];for(let S of[-1,0,1]){let O=m+S*.6;A.push(o(x(.3,2.7,1.7,.05),"#c8202c",Math.cos(O)*3.15,1.4,u-Math.sin(O)*3.15,0,O),o(x(.36,.2,1.5,.03),"#f3e9dc",Math.cos(O)*3.1,1.5,u-Math.sin(O)*3.1,0,O))}return A.map(S=>(S.rotateY(Math.PI),S))},peak:()=>[o(new zn(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),o(new zn(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),o(te(1.62,3,10),"#ffffff",0,6.3,0),o(Ye(.8,0),"#8b9096",-2.6,1.6,2,.4),o(Ye(.6,0),"#8b9096",2.7,1.4,1.7,.9),o(te(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),o(te(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...Q(5.9,1.28,.32).slice(0,0)],crane:()=>[o(x(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(l=>[-1.7,1.7].map(d=>o(E(.34,.34,4.2,12),"#e3b57a",l,2.4,d))),o(x(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),o(x(2,2,2.2,.15),"#f5c518",0,5.9,0),o(x(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(l=>[o(x(.24,.24,7.4,.03),"#f5c518",l,7,3.4,-.22),o(x(.24,.24,7.4,.03),"#f5c518",l,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(l=>[-.5,.5].map(d=>o(x(.13,1.35,.13,.02),l%2?"#2b2c31":"#f5c518",d,6.9+l*.33,.7+l*1.4,l%2?.6:-.6))),o(E(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),o(T(.42,12),"#d9322a",0,3.1,6.6),o(Vt(.42,.12),"#2b2c31",0,2.4,6.6)].map(l=>l.translate(0,0,-1.6)),rainbow:()=>[o(on(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),o(on(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),o(on(2.25,2.85,1.8),"#ffd45e",0,1.2,0),o(on(1.7,2.3,1.85),"#5fc36b",0,1.2,0),o(on(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(l=>[o(x(2.9,1.3,1.9,.15),"#e8c08a",l*2.55,.6,0),o(T(.8,12),"#ffffff",l*3.4,1.5,.7),o(T(.95,12),"#eaf6fd",l*2.5,1.6,.8),o(T(.7,12),"#ffffff",l*1.7,1.4,.7)])],helipad:()=>[o(x(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(l=>o(E(.36,.36,2.4,12),"#e3b57a",l[0],1.2,l[1])),o(Vt(2.5,.16),"#ffffff",0,2.74,0,m,0,0,1,1,.35),...[-.8,.8].map(l=>o(x(.42,.06,2.6,.02),"#ffffff",l,2.78,0)),o(x(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(l=>[-3.4,3.4].map(d=>o(T(.2,8),"#ffd23f",l,2.95,d)))],chopper:()=>[o(T(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),o(T(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),o(E(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,m),o(x(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),o(x(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),o(E(.14,.14,.8,10),"#23262b",0,3.3,.2),o(x(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),o(x(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+m),o(T(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(l=>[o(E(.1,.1,3,8),"#c9ccd1",l,.2,.3,m),o(E(.08,.08,.8,8),"#c9ccd1",l*.9,.6,1),o(E(.08,.08,.8,8),"#c9ccd1",l*.9,.6,-.4)])],logs:()=>{let l=(d,u,A,S,O=.6,z=6)=>[o(E(O,O,z,14),S,d,u,A,m),o(E(O*.8,O*.8,z+.05,14),"#e6b98a",d,u,A,m)];return[o(x(4.6,.4,5,.1),"#efcb95",0,.2,0),...l(-1.3,1,0,"#b06a3a"),...l(0,1,0,"#9c4f28"),...l(1.3,1,0,"#a85c30"),...l(-.65,2.05,0,"#9c4f28"),...l(.65,2.05,0,"#b06a3a"),...l(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(d=>[-1.6,1.6].map(u=>o(E(.18,.18,2.6,8),"#e3b57a",d,1.3,u)))]},dumper:()=>[o(x(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),o(x(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),o(x(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),o(x(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),o(x(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),o(x(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),o(x(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((l,d)=>o(T(.55,8),d%2?"#9a7048":"#7a5636",Math.sin(d*2.4)*.7,1.85+d%3*.15,-1.1+Math.cos(d*2.4)*1)),...[-1.7,1.7].flatMap(l=>[-1.2,1.2].map(d=>o(E(.7,.7,.5,18),"#1d1e22",d,.7,l,0,0,m)))],blackbridge:()=>{let l=[o(x(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let d of[-1.5,1.5]){l.push(o(x(8.2,.4,.3,.03),"#202126",0,.8,d),o(x(5.4,.36,.3,.03),"#202126",0,4,d));for(let u of[-1,1])l.push(o(x(.3,3.6,.3,.03),"#202126",u*3.3,2.4,d,0,0,u*.42));for(let[u,A]of[[-1.8,.5],[0,-.5],[1.8,.5]])l.push(o(x(.2,3.7,.2,.02),"#202126",u,2.4,d,0,0,A))}for(let d of[-2.4,0,2.4])l.push(o(x(.25,.25,3.2,.03),"#202126",d,4,0));for(let d of[-3.4,3.4])l.push(o(x(.8,.9,3,.08),"#33353b",d,.45,0));return l},cactus:()=>[...Et.cactus(4)],pond:()=>[o(E(3.3,3.4,.16,30),"#e3c587",0,.08,0),o(E(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([l,d,u])=>[o(E(u,u,.06,14),"#3f9a4c",l,.24,d)]),o(T(.22,8),"#ff8fc0",1.2,.4,.8),o(Ye(.55),"#8f949c",2.6,.3,-1.5),o(Ye(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>Et.rock("#9aa0a8"),volcano:()=>Et.volcano(),coral:()=>[...Et.coral("#f0567a"),...Et.coral("#ff9b4f").map(l=>l.scale(.7,.7,.7).translate(2,0,1.2)),...Et.weed().map(l=>l.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>Et.tower(8.4,"#6f8fb5",3),lighthouse:()=>Et.lighthouse(),snowman:()=>Et.snowman(),rocket:()=>Et.rocket(),lolly:()=>[...Et.lolly(),...Et.lolly("#5cb8ff","#ffffff",2.4).map(l=>l.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...Et.cane(),...Et.cane().map(l=>l.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>Et.cupcake(),auto:()=>Et.car("#e8433c"),lamp:()=>Et.lamp(),castle:()=>[o(x(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(l=>[-1.7,1.7].flatMap(d=>[o(E(.85,.95,4.6,14),"#b7bbc8",l,2.3,d),o(te(1.15,1.9,14),"#7a3aa3",l,5.5,d)])),...[-1.6,-.55,.55,1.6].map(l=>o(x(.6,.6,3.7,.05),"#c9ccd6",l,3.2,0)),o(x(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),o(E(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),o(x(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[o(E(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),o(E(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),o(E(.35,.5,2,14),"#c5bfb5",0,1.6,0),o(E(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),o(te(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(l=>o(T(.17,8),"#cdeefa",Math.cos(l*1.05)*1.5,2+l%2*.4,Math.sin(l*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(l=>[o(Vt(3,.14),"#e2382c",0,4.1,l),o(x(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,l*1.7,0,0,-.5),o(x(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,l*1.7,0,0,.5),...[0,1,2,3].map(d=>o(x(.12,6,.12,.02),"#ffd23f",0,4.1,l,0,0,d*Math.PI/4))]),o(E(.35,.35,2.2,14),"#2f77b8",0,4.1,0,m),...[...Array(8)].map((l,d)=>o(x(.95,.8,1,.18),Fn[d%5],Math.cos(d*.785)*3,4.1+Math.sin(d*.785)*3-.35,0)),o(x(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[o(E(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((l,d)=>o(x(1.05,2.42,.12,.02),"#e2382c",Math.sin(d*.785)*2.86,1.2,Math.cos(d*.785)*2.86,0,d*.785)),o(te(3.4,2.3,16),"#e2382c",0,3.5,0),o(te(1.5,1.05,16),"#ffd23f",0,4.3,0),o(E(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),o(x(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),o(x(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[o(T(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),o(Vt(2.17,.16),"#ffd23f",0,6.4,0,m),o(Vt(1.8,.13),"#ffffff",0,7.7,0,m),o(Vt(1.8,.13),"#ffffff",0,5.1,0,m),o(x(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(l=>o(E(.035,.035,2.2,5),"#6b4a2a",l[0],3.4,l[1])),o(E(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[o(new nr(2.9,20,10,0,Math.PI*2,0,m),"#cfe9f7",0,.2,0),o(Vt(2.9,.24),"#8d99a5",0,.25,0,m),o(x(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),o(x(.9,1.1,.12,.04),"#23303b",0,.7,3.42),o(E(.05,.05,1.5,6),"#8d99a5",0,3.6,0),o(T(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[o(E(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),o(te(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),o(te(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),o(x(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),o(T(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[o(E(1.6,1.9,.5,14),"#a87442",0,.25,0),o(T(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((l,d)=>o(T(.26,8),d%2?"#5fc36b":"#ff9b2f",...l))],chest:()=>[o(x(3,1.4,2,.12),"#9a5a2a",0,.7,0),o(E(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,m),...[-1,1].map(l=>o(x(.28,1.5,2.1,.04),"#f2b632",l,.75,0)),o(x(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((l,d)=>o(T(.22,8),d%3?"#ffd23f":"#e2382c",-1.1+d*.27,1.55,.72))],rug:()=>[o(x(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),o(x(5.8,.13,5.8,.04),"#7d4137",0,.09,0),o(x(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([l,d,u])=>[...[0,1,2,3,4,5].map(A=>o(T(.4,8),u,l+Math.cos(A*1.05)*.5,.18,d+Math.sin(A*1.05)*.5,0,0,0,1,.12,1)),o(T(.25,8),"#b98a3c",l,.2,d,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(l=>[o(x(2.6,.4,6,.06),"#26272c",0,.22+l*.42,0,0,l*.5-.4),...[-st,st].map(d=>o(x(.18,.1,5.8,.02),"#8b9096",d*Math.cos(l*.5-.4),.46+l*.42,-d*Math.sin(l*.5-.4),0,l*.5-.4))])});let wn=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],Z=l=>{let[d,u,A]=wn[l]||wn[1],S=[],O=(...U)=>S.push(...U),z="#1a1210",H=(U,rt,lt,Tt,ae,Ut=1,kt=1,de=1,Se=12)=>O(o(T(U,Se),rt,lt,Tt,ae,0,0,0,Ut,kt,de)),j=(U,rt,lt,Tt,ae,Ut,kt=0,de=0,Se=10)=>O(o(te(U,rt,Se),lt,Tt,ae,Ut,kt,0,de)),et=U=>[1,-1].forEach(U),gt=(U=u)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(rt=>O(o(E(.18,.18,.55,10),U,rt[0],.27,rt[1]))),$=(U=1.98,rt=.95,lt=.24)=>O(...Q(U,rt,lt)),L=(U=u,rt=A)=>{H(.8,U,0,.95,0,1,1,1.2,14),H(.6,u,0,1.8,.45,1,1,1,14),H(.36,rt,0,1.62,.85,1.1,.8,.8),gt(),$()},X=(U=A,rt="#ffffff")=>{H(.68,u,0,.95,0,.95,1.15,1,14),H(.48,rt,0,.85,.28,.95,1.15,.9),H(.5,u,0,1.85,.1,1,1,1,14),j(.17,.42,U,0,1.82,.68,m),et(lt=>{H(.36,u,lt*.68,1,-.05,.35,1.3,1),H(.18,U,lt*.24,.08,.2,1,.5,1.4,8)}),$(2,.5,.19)};switch(d){case"Cow":L(),et(U=>{j(.11,.4,"#e8d2a4",U*.3,2.4,.4),H(.2,u,U*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(U=>H(.32,"#3a2b26",...U,1,1,1,8));break;case"Pig":L(),et(U=>j(.2,.36,A,U*.36,2.32,.4,0,-U*.4));break;case"Sheep":H(.8,"#ffffff",0,1,0,1,1,1.2);for(let U=0;U<10;U++)H(.42,"#ffffff",Math.cos(U*2.4)*.6,1.15+Math.sin(U*1.7)*.4,Math.sin(U*2.4)*.75,1,1,1,8);H(.52,u,0,1.8,.6),H(.42,"#ffffff",0,2.25,.4,1,.8,1,8),et(U=>H(.2,u,U*.55,1.9,.5,1.5,.6,.6,8)),gt(),$(1.95,1.06,.2);break;case"Crab":H(.95,u,0,.75,0,1.25,.7,.9,14),et(U=>{H(.12,u,U*.35,1.5,.35,1,2.4,1,8),H(.2,"#ffffff",U*.35,1.8,.4,1,1,1,8),H(.11,z,U*.36,1.82,.55,1,1,1,8),H(.42,u,U*1.5,1.05,.6,1,.8,.9),j(.2,.6,u,U*1.62,1.5,.65,.2,-U*.3),[-.5,0,.5].forEach(rt=>O(o(E(.09,.09,.9,6),u,U*1.15,.35,rt,0,0,U*.9)))}),O(o(Vt(.3,.05,Math.PI),z,0,.8,.86,0,0,Math.PI));break;case"Seal":H(.75,u,0,.7,-.3,1,.85,1.7,14),H(.6,u,0,1.4,.65,1,1.15,1,14),H(.3,A,0,1.3,1.12,1.2,.75,.7),H(.1,z,0,1.42,1.32),et(U=>{H(.4,u,U*.85,.25,.4,1.2,.25,.7),H(.35,u,U*.35,.35,-1.7,.8,.25,1.2)}),$(1.68,1.14,.22);break;case"Duck":X(A,u);break;case"Pigeon":X(A,"#c3cddd");break;case"Parrot":X(A,A),et(U=>H(.3,"#2f77b8",U*.78,.85,-.1,.35,1.3,1.1)),O(o(x(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":X(A);break;case"Owl":X(A,"#e9d2b0"),et(U=>{H(.24,"#fff3d6",U*.2,1.98,.42,1,1,.5),j(.13,.35,u,U*.3,2.4,.05)}),$(2,.58,.2);break;case"Camel":L(),H(.42,u,0,1.75,-.3,1,1,.9),H(.38,u,0,1.65,-.85,1,1,.9),et(U=>H(.14,u,U*.35,2.35,.35));break;case"Lizard":L(),j(.42,1.9,u,0,.75,-1.5,-m),[.1,-.4,-.9].forEach((U,rt)=>j(.18,.4,A,0,1.85-rt*.12,U,0,0,4));break;case"Desert fox":L(),et(U=>j(.24,.85,u,U*.36,2.55,.35,0,-U*.25)),H(.32,u,0,1.1,-1.3,.9,.9,1.7),H(.24,A,0,1.15,-1.8),H(.1,z,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":L(),et(U=>H(.22,u,U*.42,2.3,.35)),H(.1,d[0]==="P"?z:"#c93350",0,1.7,1.14);break;case"Reindeer":L(),et(U=>{O(o(E(.06,.07,.9,6),"#6b4526",U*.35,2.65,.3,0,0,-U*.3),o(E(.05,.05,.5,6),"#6b4526",U*.62,2.85,.3,0,0,-U*1)),H(.17,u,U*.6,2.05,.35,1.5,.7,.6,8)}),H(.14,"#e2382c",0,1.72,1.14);break;case"Cat":L(),et(U=>j(.2,.45,u,U*.36,2.38,.4,0,-U*.15,4)),O(o(E(.1,.12,1.3,8),u,0,1.6,-1.15,-.5)),H(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":L(),et(U=>{H(.4,u,U*.5,2.35,.3,1,1,.35),H(.27,A,U*.5,2.35,.4,1,1,.35)}),O(o(E(.05,.07,1.4,6),A,0,.9,-1.5,-1.2)),H(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":H(.7,u,0,.8,0,1,1.1,1,14),H(.75,u,0,1.9,.1,1.1,.9,1,14),et(U=>{O(o(E(.04,.04,.7,6),u,U*.35,2.75,.1,0,0,-U*.3)),H(.15,A,U*.46,3.1,.1,1,1,1,8),H(.25,"#ffffff",U*.3,2.02,.68,1,1.2,.6),H(.13,z,U*.3,2.02,.84,1,1.2,.6,8),H(.2,u,U*.3,.12,.15)});break;case"Robot":O(o(x(1.2,1.2,1,.15),u,0,.95,0),o(x(1.05,.85,.9,.15),u,0,2.05,0),o(x(.8,.4,.1,.04),"#23303b",0,2.1,.46),o(x(.6,.45,.1,.04),A,0,1,.52),o(E(.04,.04,.5,6),"#6b7680",0,2.7,0)),H(.14,"#e2382c",0,3,0),et(U=>{H(.09,A,U*.2,2.1,.52,1,1,1,8),O(o(x(.3,.9,.35,.08),"#8d99a5",U*.82,.95,0),o(x(.4,.4,.6,.08),"#8d99a5",U*.32,.2,.05))});break;case"Space dog":case"Puppy":L(),et(U=>H(.24,d==="Puppy"?A:"#8a5a3a",U*.6,1.85,.3,.5,1.5,.9)),H(.12,z,0,1.74,1.14),O(o(E(.08,.1,.7,8),u,0,1.5,-1,-.7)),d[0]==="S"?O(o(Vt(.55,.12),"#e6ecf1",0,1.42,.25,m+.2)):H(.3,A,.4,1.3,-.4);break;case"Monkey":L(),et(U=>H(.28,A,U*.62,1.9,.35,.5,1,1)),H(.42,A,0,1.9,.72,1,.9,.5),$(1.98,.97,.2),O(o(Vt(.4,.08,4),u,0,1.4,-1.2,0,m));break;case"Tiger":L(),et(U=>H(.2,u,U*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(U=>O(o(Vt(.79-Math.abs(U)*.16,.07),"#2a1a12",0,.97,U))),H(.1,z,0,1.72,1.13);break;case"T. rex":H(.8,u,0,1.3,0,.9,1.15,1,14),H(.5,A,0,1.2,.42,.9,1.3,.7),H(.7,u,0,2.45,.45,.95,.8,1.25,14),O(o(x(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),j(.45,1.9,u,0,.9,-1.4,-m-.2),et(U=>{O(o(E(.26,.3,.9,10),u,U*.42,.42,0)),O(o(E(.08,.08,.5,6),u,U*.62,1.6,.6,1))}),$(2.75,1.05,.32);break;case"Triceratops":L(),O(o(E(.95,.95,.16,18),A,0,2.05,.1,m-.2)),H(.62,u,0,1.8,.5),et(U=>j(.11,.7,"#fff6df",U*.3,2.4,.95,.9)),j(.1,.4,"#fff6df",0,1.85,1.3,.9),j(.35,1.1,u,0,.8,-1.3,-m),$(2,1.02,.26);break;case"Baby dino":L(),j(.4,1.4,u,0,.75,-1.3,-m),[.35,-.1,-.55].forEach((U,rt)=>j(.2,.45,"#ff6f9f",0,1.9-rt*.05,U-.1,0,0,4));break;case"Gingerbread":H(.7,u,0,1,0,1,1.15,.4,14),H(.6,u,0,2.05,0,1,1,.42,14),et(U=>{H(.28,u,U*.8,1.25,0,1.5,.8,.7),H(.3,u,U*.36,.3,0,.9,1.3,.8),H(.09,z,U*.22,2.15,.24,1,1,1,8),H(.12,A,U*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(U=>H(.1,A,0,U,.28,1,1,1,8)),O(o(Vt(.24,.045,Math.PI),A,0,2,.26,0,0,Math.PI));break;case"Unicorn":L(),j(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([U,rt],lt)=>H(.27,["#ff86bd","#c58bff","#5cc8ff"][lt],0,U,rt,.8,1,1)),et(U=>j(.13,.35,u,U*.3,2.42,.35)),H(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":H(.95,u,0,1.5,0,1,1.1,1,16);for(let U=0;U<8;U++){let rt=U*.785+.39;H(.26,U%2?u:A,Math.cos(rt)*.95,.24,Math.sin(rt)*.95,1.3,.9,1.3),H(.26,u,Math.cos(rt)*.65,.5,Math.sin(rt)*.65)}$(1.65,.9,.3),O(o(Vt(.24,.045,Math.PI),z,0,1.38,.94,0,0,Math.PI));break;case"Fish":O(...Et.fish(u,A).map(U=>U.translate(0,1.3,0)),o(E(.5,.6,.25,14),"#e8c08a",0,.12,0),o(E(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":H(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),O(o(Vt(.92,.12),A,0,.7,-.1,m,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(U=>H(.2,A,...U,1,.5,1,8)),H(.45,u,0,1.15,1.15),gt(),$(1.3,1.52,.17);break;case"Raccoon":L(),et(U=>{H(.2,u,U*.42,2.3,.35),H(.22,"#2f333b",U*.25,1.97,.85,1.2,.8,.5,8)}),$(1.98,1,.24),[0,1,2,3].forEach(U=>H(.27,U%2?"#2f333b":u,0,1+U*.2,-1.1-U*.22)),H(.1,z,0,1.68,1.15);break;default:L()}return S},Vn="Meadow,Seaside,Desert,Snow,Night town,Moon,Jungle,Dino valley,Candy land,Under the sea,Big city".split(","),hn=230,Te=[[0,0],[1,0],[1.5,-1],[-1,-2],[1,-2],[0,-2],[-1,0],[-.5,-1],[-1.5,-1],[.5,1],[.5,-1]].map(([l,d])=>[l*hn,d*hn*.866]),jt=[[0,6,"logs"],[0,1,"sheep"],[0,10,"rocks"],[0,7,"trex"],[1,9,"octopus"],[1,2,"bridge"],[2,4,"boulder"],[4,5,"ufo"],[10,5,"meteor"],[7,3,"snowball"],[3,5,"drift"],[6,8,"gumball"],[8,3,"canes"],[10,2,"jam"]],Gn=[["Windmill","Roundhouse"],["Lighthouse","Treasure ship"],["Red rocks","Oasis"],["Ice castle","Snowy mountain"],["Night circus","Balloon"],["Rocket","Space dome"],["Lost temple","Monkey trees"],["Volcano","Dino nest"],["Giant cupcake","Candy castle"],["Coral garden","Sunken ship"],["Big wheel","Tall towers"]],De=[1,4,6,9,13,15,18,23,26,27,32],Ve=["Pig","Seal","Camel","Penguin","Owl","Alien","Monkey","Baby dino","Unicorn","Octopus","Puppy"],D=Math.PI*2,R=8,ht=l=>{let d=(l*7919+13)%2147483647;for(let u=0;u<5;u++)d=d*16807%2147483647;return()=>(d=d*16807%2147483647)/2147483647},Wt=(l,d)=>[l+17*Math.sin(d/110+1.1)+7*Math.sin(l/75+d/140+.4),d+16*Math.sin(l/115+2.3)+7*Math.cos(d/80-l/150)];function Dt(){let l=97,d=()=>(l=l*16807%2147483647)/2147483647,u=[],A=[],S=($,L,X,U)=>(u.push({id:u.length,x:$,z:L,land:X,kind:U,legs:[]}),u[u.length-1]),O=($,L)=>($.legs.push({dx:Math.cos(L),dz:Math.sin(L),edge:-1}),$.legs.length-1),z=($,L,X,U,rt,lt={})=>{let Tt=$.legs[L],ae=X.legs[U],Ut=$.r??R,kt=X.r??R,de=[$.x+Tt.dx*Ut,$.z+Tt.dz*Ut],Se=[X.x+ae.dx*kt,X.z+ae.dz*kt],Fe=!rt.length&&Math.hypot(de[0]-Se[0],de[1]-Se[1])<11,He=Fe?[de,[(de[0]+Se[0])/2,(de[1]+Se[1])/2],Se]:[de,[$.x+Tt.dx*(Ut+3.5),$.z+Tt.dz*(Ut+3.5)],...rt,[X.x+ae.dx*(kt+3.5),X.z+ae.dz*(kt+3.5)],Se],fe={id:A.length,a:$.id,la:L,b:X.id,lb:U,pts:He,kind:"plain",...lt};return Tt.edge=ae.edge=fe.id,A.push(fe),fe},H=Te.map(()=>[]);jt.forEach(([$,L],X)=>{let U=Math.atan2(Te[L][1]-Te[$][1],Te[L][0]-Te[$][0]);H[$].push({t:U,link:X,end:0}),H[L].push({t:U+Math.PI,link:X,end:1})});let j=jt.map(()=>[]);Te.forEach(([$,L],X)=>{let U=ht(X+3),rt=H[X].map(Ut=>({...Ut,t:(Ut.t%D+D)%D,k:"exit"}));for(let Ut of["place0","place1","dead"]){rt.sort((Se,Fe)=>Se.t-Fe.t);let kt=-1,de=0;rt.forEach((Se,Fe)=>{let He=rt[(Fe+1)%rt.length],fe=((He.t-Se.t)%D+D)%D||D;fe>kt+.01&&(kt=fe,de=Se.t+fe/2)}),rt.push({t:(de%D+D)%D,k:Ut})}rt.sort((Ut,kt)=>Ut.t-kt.t);let lt=rt.map(Ut=>{d();let kt=34.5+U()*6,de=S($+Math.cos(Ut.t)*kt,L+Math.sin(Ut.t)*kt,X,"junction");return de.t=Ut.t,de.rr=kt,O(de,Ut.t),de}),Tt=lt.length,ae=Tt>=5?(X*2+1)%Tt:-1;lt.forEach((Ut,kt)=>{if(kt===ae)return;let de=lt[(kt+1)%Tt],Se=((de.t-Ut.t)%D+D)%D,Fe=O(Ut,Ut.t+Math.PI/2),He=O(de,de.t-Math.PI/2),fe=[],qe=Se>1?Math.round(Se/.5):1;for(let Ft=1;Ft<qe;Ft++){let pe=Ft/qe,we=Ut.t+Se*pe,Ce=Ut.rr+(de.rr-Ut.rr)*pe+(Se>1.2?Math.sin(pe*Math.PI)*-5:0);fe.push([$+Math.cos(we)*Ce,L+Math.sin(we)*Ce])}z(Ut,Fe,de,He,fe,{land:X,kind:"ring"})}),rt.forEach((Ut,kt)=>{let de=lt[kt],Se=Math.cos(Ut.t),Fe=Math.sin(Ut.t),He=-Fe,fe=Se;if(Ut.k==="exit"){j[Ut.link][Ut.end]=de;return}if(Ut.k==="dead"){let Ce=(d()<.5?-1:1)*8,xe=(it,_e)=>[$+Se*it+He*_e,L+Fe*it+fe*_e],Hn=xe(87,Ce),Nt=S(Hn[0],Hn[1],X,"dead");Nt.r=0,Nt.legs.push({dx:-Se,dz:-Fe,edge:-1}),z(de,0,Nt,0,[xe(57,Ce*.35),xe(66,Ce*.96),xe(71,Ce),xe(77,Ce)],{land:X,kind:"dead"});return}let qe=Math.max(de.rr+28,62+U()*9),Ft=S($+Se*qe,L+Fe*qe,X,"loop");Ft.place=X*2+(Ut.k==="place1"?1:0),O(Ft,Ut.t+Math.PI),O(Ft,Ut.t+.95),O(Ft,Ut.t-.95),z(de,0,Ft,0,[],{land:X,kind:"spoke",place:Ft.place}),Ft.cx=$+Se*(qe+18),Ft.cz=L+Fe*(qe+18);let pe=12.5,we=[];for(let Ce=-.68;Ce<=.681;Ce+=.17){let xe=Ut.t+Ce*Math.PI*-1;we.push([Ft.cx+Math.cos(xe)*pe,Ft.cz+Math.sin(xe)*pe])}z(Ft,1,Ft,2,[...we].sort((Ce,xe)=>0),{land:X,kind:"loop",place:Ft.place})})}),jt.forEach(([$,L,X],U)=>{let rt=j[U][0],lt=j[U][1],Tt=lt.x-rt.x,ae=lt.z-rt.z,Ut=Math.hypot(Tt,ae),kt=-ae/Ut,de=Tt/Ut,Se=(U%2?1:-1)*(12+d()*6),Fe=(He,fe)=>[rt.x+Tt*He+kt*fe,rt.z+ae*He+de*fe];z(rt,0,lt,0,[Fe(.24,Se),Fe(.4,Se*.45),Fe(.6,-Se*.45),Fe(.76,-Se)],{kind:"link",link:U,hazard:X})});let et=($,L,X)=>{let[rt,lt]=Wt($.x-L*.5,$.z-X*.5),[Tt,ae]=Wt($.x+L*.5,$.z+X*.5),Ut=Math.hypot(Tt-rt,ae-lt);return[(Tt-rt)/Ut,(ae-lt)/Ut]},gt=u.map($=>{let[L,X]=Wt($.x,$.z),U=$.legs[0],[rt,lt]=et($,U.dx,U.dz),Tt=Math.atan2(lt,rt)-Math.atan2(U.dz,U.dx),ae=Math.cos(Tt),Ut=Math.sin(Tt),kt=$.kind==="loop"||$.kind==="dead";return{x:L,z:X,rot:(Se,Fe)=>[L+(Se-$.x)*ae-(Fe-$.z)*Ut,X+(Se-$.x)*Ut+(Fe-$.z)*ae],legs:$.legs.map(Se=>kt?[Se.dx*ae-Se.dz*Ut,Se.dx*Ut+Se.dz*ae]:et($,Se.dx,Se.dz))}});for(let $ of A){let L=$.pts.map(([lt,Tt])=>$.kind==="loop"?gt[$.a].rot(lt,Tt):Wt(lt,Tt)),X=(lt,Tt,ae)=>{let Ut=gt[lt],kt=Ut.legs[Tt];return[Ut.x+kt[0]*ae,Ut.z+kt[1]*ae]},U=u[$.a].r??R,rt=u[$.b].r??R;if($.kind==="spoke"){let lt=X($.a,$.la,U),Tt=X($.b,$.lb,rt);L.splice(0,L.length,lt,[(lt[0]+Tt[0])/2,(lt[1]+Tt[1])/2],Tt)}else $.kind!=="loop"&&(L[0]=X($.a,$.la,U),L[L.length-1]=X($.b,$.lb,rt),L.length>3?(L[1]=X($.a,$.la,U+3.5),L[L.length-2]=X($.b,$.lb,rt+3.5)):L.length===3&&(L[1]=[(L[0][0]+L[2][0])/2,(L[0][1]+L[2][1])/2]));if($.kind==="ring"){let lt=X($.a,$.la,U),Tt=X($.b,$.lb,rt),ae=gt[$.a].legs[$.la],Ut=gt[$.b].legs[$.lb],kt=Math.hypot(lt[0]-Tt[0],lt[1]-Tt[1])*.38,de=[lt,[lt[0]+ae[0]*kt,lt[1]+ae[1]*kt],[Tt[0]+Ut[0]*kt,Tt[1]+Ut[1]*kt],Tt],Se=Math.max(3,Math.round(kt/2));L.length=0;for(let Fe=0;Fe<=Se;Fe++){let He=Fe/Se,fe=1-He;L.push([0,1].map(qe=>fe*fe*fe*de[0][qe]+3*fe*fe*He*de[1][qe]+3*fe*He*He*de[2][qe]+He*He*He*de[3][qe]))}}$.pts=L}return u.forEach(($,L)=>{$.cx!==void 0&&([$.cx,$.cz]=gt[L].rot($.cx,$.cz)),$.x=gt[L].x,$.z=gt[L].z,$.legs.forEach((X,U)=>[X.dx,X.dz]=gt[L].legs[U])}),Te.forEach($=>{[$[0],$[1]]=Wt($[0],$[1])}),u.forEach($=>{$.kind==="junction"&&$.legs.length===2&&($.kind="through")}),{N:u,E:A}}let ee=Dt(),Bt=180,wt=Te.map(([l,d],u)=>{let A=ht(u+41),S=[[1,10],[2,9],[3,7],[4,5],[5,4],[7,3],[9,2.4]].map(([j,et])=>[j,et*(.6+A()*.8),A()*D]),O=[[13,1.3],[19,1],[29,.7]].map(([j,et])=>[j,et,A()*D]),z=[],H=(j,et,gt)=>z.push([j-l,et-d,gt]);for(let j of ee.E){let et=j.kind==="link";if(!(!et&&j.land!==u||et&&!jt[j.link].includes(u)))for(let gt=1;gt<j.pts.length;gt++){let[$,L]=j.pts[gt-1],[X,U]=j.pts[gt];for(let rt=0;rt<1;rt+=.1){let lt=$+(X-$)*rt,Tt=L+(U-L)*rt;(!et||Math.hypot(lt-l,Tt-d)<61)&&H(lt,Tt,et?10:9.5)}}}for(let j of ee.N)j.land===u&&(j.kind==="loop"&&H(j.cx,j.cz,22),j.kind==="dead"&&H(j.x+j.legs[0].dx*6.5,j.z+j.legs[0].dz*6.5,14));return[...Array(Bt)].map((j,et)=>{let gt=et/Bt*D,$=Math.cos(gt),L=Math.sin(gt),X=Math.max(50,S.reduce((rt,[lt,Tt,ae])=>rt+Tt*Math.sin(lt*gt+ae),60)),U=0;for(let[rt,lt,Tt]of z){let ae=rt*$+lt*L,Ut=Math.abs(-rt*L+lt*$);ae>0&&Ut<Tt&&(U=Math.max(U,ae+Math.sqrt(Tt*Tt-Ut*Ut)))}return X=Math.log(Math.exp(X/5)+Math.exp(U/5))*5,X+O.reduce((rt,[lt,Tt,ae])=>rt+Tt*(1+Math.sin(lt*gt+ae)),0)})});{let l=[1,3,4,3,1];wt.forEach((d,u)=>{wt[u]=d.map((A,S)=>l.reduce((O,z,H)=>O+z*d[(S+H-2+Bt)%Bt],0)/12)})}let Pt=(l,d,u)=>{let A=(Math.atan2(u-Te[l][1],d-Te[l][0])/D+1)%1*Bt,S=A|0,O=A-S,z=wt[l];return z[S%Bt]*(1-O)+z[(S+1)%Bt]*O},Kt=(l,d,u)=>Pt(l,d,u)-Math.hypot(d-Te[l][0],u-Te[l][1]),W=(l,d,u=0)=>{let A=-1,S=1e9;Te.forEach((O,z)=>{let H=Math.hypot(O[0]-l,O[1]-d);H<S&&(S=H,A=z)});for(let O of[A,...Te.keys()])if(Math.hypot(Te[O][0]-l,Te[O][1]-d)<130&&Kt(O,l,d)>-u)return O;return-1};function Lt(l,d){let u=l.legs[d],A=-u.dx,S=-u.dz;return l.legs.map((O,z)=>({leg:z,a:Math.atan2(A*O.dz-S*O.dx,A*O.dx+S*O.dz)})).filter(O=>O.leg!==d).sort((O,z)=>O.a-z.a).map(({leg:O,a:z})=>({leg:O,a:z}))}let bt=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"],["Fire train",2,1.55,3.6,"steam"],["Lightning train",0,0,0,"electric"],["Golden train",2,1.55,3.6,"steam"],["Stars and Stripes",1,-1.2,3.2,"diesel"],["Monster truck",1,-.9,3.9,"diesel"],["Rocket train",0,0,0,"electric"],["Crystal train",0,0,0,"electric"]],ce=[0,4,1,2,1,3,0,2,4,2,0,1,2,1,4,5,3],{engineK:Qt,tenderK:re,upsK:Ue,liveK:ln,flame3:Jt,lick:We}=(()=>{let l="#25445c",d="#bfe9f7",u="#1a1210",A="#fff3d6",S=(Nt,it,_e,ne,It,Zt,vt,tt,$t=0,ye=0,Ne=0)=>o(x(Nt,it,_e,ne),It,Zt,vt,tt,$t,ye,Ne),O=Nt=>[-1,1].flatMap(it=>Nt(it)),z=(Nt,it,_e=.3,ne=.14)=>[...O(It=>[o(T(ne*1.75,14),"#ffffff",It*_e,Nt,it-.06),o(T(ne,10),u,It*_e,Nt-.01,it+.12)]),o(new An(.27,.05,8,16,Math.PI),u,0,Nt-.42,it+.05,0,0,Math.PI)],H=(Nt,it,_e=.62)=>O(ne=>[o(E(.12,.12,.12,14),"#fff6c9",ne*_e,Nt,it,m)]),j=(Nt="#23262b",it=4.4)=>S(1.75,.42,it,.14,Nt,0,.75,0),et=(Nt,it,_e,ne,It,Zt,vt=d,tt=1.9)=>[...Array(Nt)].map(($t,ye)=>S(tt,_e,Zt,.07,vt,0,it,ne+ye*It)),gt=(Nt,it,_e,ne,It,Zt,vt,tt=24,$t=0)=>o(E(Nt,it,_e,tt),ne,It,Zt,vt,0,$t),$=(Nt,it,_e,ne,It,Zt,vt,tt=28)=>{let $t=new nr(1,tt,18);return $t.scale(Nt,it,_e),o($t,ne,It,Zt,vt)},L=(Nt,it,_e=1.7,ne=6)=>[...Array(ne)].map((It,Zt)=>S(_e/ne*.98,.34,.12,.02,Zt%2?"#23262b":"#ffd23f",(Zt-(ne-1)/2)*_e/ne,Nt,it)),X=new Ds({vertexColors:!0,toneMapped:!1}),U=new Ds({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.5,depthWrite:!1}),rt=()=>{try{return Pn}catch{return!1}},lt=new _l({vertexColors:!0,roughness:.06,metalness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:620,envMapIntensity:1.5,emissive:"#5a3f9a",emissiveIntensity:.35}),Tt=(Nt,it)=>{let _e=P(Nt);return _e.material=it,_e.castShadow=it!==U&&it!==X,_e},ae=(Nt,it,_e=12)=>new Ka([[0,0],[.62,.05],[.96,.2],[1,.34],[.8,.54],[.45,.76],[.16,.93],[0,1]].map(([ne,It])=>new Gt(ne*Nt,It*it)),_e),Ut=(Nt,it,_e,ne,It,Zt=0,vt=0,tt=0,$t=["#ff5a1f","#ffd23f"])=>{let ye=new Nn;return ye.add(Tt([o(ae(Nt*.62,it*.7),$t[1],0,.02,0)],X),Tt([o(ae(Nt,it),$t[0],0,0,0)],U)),ye.position.set(_e,ne,It),ye.rotation.set(Zt,vt,tt),ye.ph=_e*3+It*5,ye},kt=(Nt,it,_e=1)=>Nt.forEach((ne,It)=>{let Zt=rt()?.1:Math.sin(it*17+ne.ph*7+It*1.7)*.16+Math.sin(it*29+It*2.3)*.1;ne.scale.set((1-Zt*.4)*Math.min(1.25,.85+_e*.15),(1+Zt)*_e,(1-Zt*.4)*Math.min(1.25,.85+_e*.15))}),de=(Nt,it,_e,ne,It,Zt)=>{let vt=new Ai;return vt.moveTo(0,-Zt),vt.lineTo(0,Zt),vt.quadraticCurveTo(It*.3,Zt*1.15,It*.72,Zt*.95),vt.quadraticCurveTo(It*.5,Zt*.72,It*.42,Zt*.5),vt.quadraticCurveTo(It*.7,Zt*.5,It,Zt*.12),vt.quadraticCurveTo(It*.68,Zt*.06,It*.5,-Zt*.14),vt.quadraticCurveTo(It*.66,-Zt*.3,It*.84,-Zt*.72),vt.quadraticCurveTo(It*.4,-Zt*.62,0,-Zt),O(tt=>{let $t=new Vi(vt,{depth:.04,bevelEnabled:!1,curveSegments:7});return $t.translate(0,0,-.02),$t.rotateY(m),o($t,Nt,tt*it,_e,ne)})},Se=(Nt,it,_e,ne,It,Zt)=>{let vt=[Nt];for(let tt=1;tt<_e;tt++){let $t=tt/_e;vt.push([0,1,2].map(ye=>Nt[ye]+(it[ye]-Nt[ye])*$t+(f()-.5)*It))}return vt.push(it),vt.slice(1).map((tt,$t)=>{let ye=vt[$t],Ne=new K(tt[0]-ye[0],tt[1]-ye[1],tt[2]-ye[2]),ve=Ne.length(),en=new zn(ne,ne,ve*1.06,5);return en.applyQuaternion(new Ni().setFromUnitVectors(new K(0,1,0),Ne.normalize())),o(en,Zt,(ye[0]+tt[0])/2,(ye[1]+tt[1])/2,(ye[2]+tt[2])/2)})},Fe=(Nt,it,_e=.5)=>[0,1,2].map(()=>{let ne=new Nn,It=6,Zt=Se(Nt,it,It,.035,_e,"#f2fdff");ne.add(Tt(Zt,X));let vt=Tt(Zt.map(tt=>tt.clone()),U);return ne.add(Tt(Se(Nt,it,It,.07,_e,"#58c8ff"),U)),vt.geometry.dispose(),ne}),He=(Nt,it)=>Nt.forEach((_e,ne)=>{let It=rt()?0:Math.floor(it*6+ne*.37)%4;_e.forEach((Zt,vt)=>{Zt.visible=It===vt||It===3&&vt===0&&ne%2===0})}),fe=(Nt,it,_e,ne,It,Zt=0,vt=0,tt=0,$t=.06)=>{let ye=new Ai;for(let ve=0;ve<10;ve++){let en=ve*Math.PI/5,Ze=ve%2?Nt*.42:Nt;ye[ve?"lineTo":"moveTo"](Math.sin(en)*Ze,Math.cos(en)*Ze)}ye.closePath();let Ne=new Vi(ye,{depth:$t,bevelEnabled:!1});return Ne.translate(0,0,-$t/2),o(Ne,it,_e,ne,It,Zt,vt,tt)},qe=(Nt=1.02,it=.62)=>P([o(E(Nt,Nt,it,26),"#1d1f23",0,0,0,0,0,m),...[...Array(14)].flatMap((_e,ne)=>[-.17,.17].map((It,Zt)=>{let vt=(ne+Zt*.5)*Math.PI/7;return o(x(it*.5,.14,.22,.02),"#2c2f35",It,Math.cos(vt)*Nt,Math.sin(vt)*Nt,vt)})),o(E(Nt*.58,Nt*.58,it+.06,20),"#e6ebef",0,0,0,0,0,m),o(E(Nt*.4,Nt*.4,it+.1,18),"#d3203a",0,0,0,0,0,m),o(E(Nt*.16,Nt*.16,it+.18,10),"#ffd23f",0,0,0,0,0,m)]);function Ft(Nt,it){let _e=it===St[6]?"#d3203a":"#23262b",ne=it===St[0]||it===St[4],It;if(Nt===10){It=Rt([j("#17181c"),o(E(.86,.86,2.7,32),it,0,1.72,.55,m),o(E(.9,.9,.5,32),"#17181c",0,1.72,1.85,m),o(E(.62,.62,.12,28),"#ff7a1f",0,1.72,2.12,m),o(E(.45,.45,.14,24),"#ffd23f",0,1.72,2.13,m),S(1.85,2,1.5,.14,it,0,1.9,-1.35),S(1.89,.75,.8,.08,"#ffe9a8",0,2.25,-1.35),S(2.2,.26,1.95,.12,"#17181c",0,3.02,-1.35),gt(.44,.28,.85,"#17181c",0,2.85,1.55),gt(.5,.5,.12,"#ff7a1f",0,3.28,1.55),...[1.45,.2,-.45].map(vt=>o(E(.89,.89,.1,32),"#ffb02e",0,1.72,vt,m)),...de("#ffb02e",.9,1.72,1.5,2.3,.42).flatMap(vt=>vt),...de("#ffb02e",.95,1.55,-.62,1.45,.5),...[-2,-1,0,1,2].map(vt=>o(ae(.15,.5+(vt%2?0:.14)),vt%2?"#ffd23f":"#ff7a1f",vt*.34,.72,2.4,.25)),S(1.9,.2,.3,.05,"#17181c",0,.78,2.25),...O(vt=>[o(E(.13,.13,2.5,14),"#c7ced5",vt*1,1.02,-.55,m),o(E(.2,.13,.3,14),"#c7ced5",vt*1,1.02,-1.9,m)]),...O(vt=>[o(T(.2,14),"#fff6c9",vt*.3,1.92,2.14),o(T(.1,10),u,vt*.28,1.92,2.3),S(.46,.1,.12,.03,"#17181c",vt*.3,2.14,2.24,0,0,vt*.42)]),o(new An(.27,.05,8,16,Math.PI),u,0,1.5,2.24,0,0,Math.PI),qt(-2.35)],2.25);let Zt=[Ut(.34,1.25,0,3.28,1.55),Ut(.22,.8,.16,3.26,1.5,-.35,0,-.3),Ut(.22,.8,-.16,3.26,1.5,-.35,0,.3),...[-1,1].map(vt=>Ut(.17,.95,vt*1,1.02,-2.02,-m-.05))];Zt.forEach(vt=>It.add(vt)),It.live=(vt,tt,$t)=>kt(Zt,vt,.8+Math.min(1,$t/26)*.9),It.live(0,0,0)}else if(Nt===11){It=Rt([j("#17181c"),S(1.86,1.6,2.6,.4,"#1c2a4a",0,1.7,-.85),$(.93,.9,2.1,"#1c2a4a",0,1.66,.25),$(.945,.26,2.12,it,0,1.25,.25),S(1.9,.26,2.5,.08,it,0,1.25,-.9),$(.66,.44,1,"#7fe3ff",0,2.12,.85),...et(3,2.05,.36,-1.85,.6,.4,"#7fe3ff"),S(1.5,.14,2.9,.06,"#3a3f46",0,2.55,-.75),...O(tt=>{let $t=new Ai([[-.9,.1],[-.1,.42],[-.16,.1],[.9,.02],[.02,-.42],[.1,-.08]].map(Ne=>new Gt(...Ne))),ye=new Vi($t,{depth:.05,bevelEnabled:!1});return ye.translate(0,0,-.025),ye.rotateY(m),[o(ye,"#ffe23f",tt*.96,1.78,-.85)]}),...[.35,-1.75].flatMap(tt=>[gt(.34,.42,.2,"#3a3f46",0,2.68,tt),...[0,1,2,3].map($t=>o(new An(.24,.07,8,18),$t%2?"#e08a3a":"#c8702a",0,2.84+$t*.15,tt,m)),gt(.09,.09,.75,"#aab3bb",0,3.1,tt),o(T(.3,18),"#dfe6ec",0,3.62,tt)]),...O(tt=>[$(.15,.09,.3,"#dff8ff",tt*.5,1.5,2,14)]),...z(1.5,2.24,.26,.11),qt(-2.35)],2.25);let Zt=[Fe([0,3.66,.1],[0,3.66,-1.5],.55),Fe([.15,3.5,.35],[.9,1.2,1.1],.35),Fe([-.15,3.5,-1.75],[-.95,1.15,-1.1],.35)];Zt.flat().forEach(tt=>It.add(tt));let vt=Tt([o(T(.34,16),"#8fe6ff",0,3.62,.35),o(T(.34,16),"#8fe6ff",0,3.62,-1.75)],U);It.add(vt),It.live=tt=>{He(Zt,tt),vt.visible=rt()||Math.sin(tt*5)>-.4},It.live(0)}else if(Nt===12){let Zt=ie(it),vt=Zt.userData.body;It=Zt;let tt=Tt([o(E(.87,.87,2.72,36),"#fff",0,1.72,.55,m),S(1.87,2.02,1.52,.14,"#fff",0,1.9,-1.35),S(2.24,.28,1.98,.12,"#fff",0,3.02,-1.35),S(1.82,.34,.42,.1,"#fff",0,.72,2.25),o(E(.37,.27,.97,24),"#fff",0,2.85,1.55),o(E(.3,.34,.2,24),"#fff",0,3.26,-1.35),...[...Array(8)].map((Ne,ve)=>o(new mi(.11,.5,8),"#fff",Math.cos(ve*.785)*.44,3.62,-1.35+Math.sin(ve*.785)*.44)),o(new zn(.5,.44,.3,24,1,!1),"#fff",0,3.36,-1.35),...[...Array(8)].map((Ne,ve)=>o(T(.07,8),"#fff",Math.cos(ve*.785)*.44,3.9,-1.35+Math.sin(ve*.785)*.44))],w),$t=P([S(1.9,.3,1.55,.05,it,0,1.25,-1.35),...[1.15,.2].map(Ne=>o(E(.89,.89,.2,36),it,0,1.72,Ne,m)),S(1.9,.7,.8,.08,"#bfe9f7",0,2.28,-1.35),...[...Array(8)].map((Ne,ve)=>o(T(.08,10),["#e2382c","#2f77b8","#3a9a4c","#b06fd0"][ve%4],Math.cos(ve*.785+.39)*.5,3.38,-1.35+Math.sin(ve*.785+.39)*.5))]);It.add(tt,$t);let ye=[[.7,2.6,1.2],[-.8,2.2,.3],[.95,2.9,-1],[-.95,1.9,-1.9],[.2,3.5,1.6],[-.5,3.9,-1.2]].map((Ne,ve)=>{let en=Tt([fe(.17,"#fffbe0",0,0,0,0,0,0,.02),fe(.17,"#fffbe0",0,0,0,0,m,0,.02)],X);return en.position.set(...Ne),en.ph=ve*1.1,It.add(en),en});It.live=Ne=>ye.forEach(ve=>{let en=rt()?.6:Math.max(0,Math.sin(Ne*2.6+ve.ph*2))**3;ve.scale.setScalar(.01+en*1.25),ve.rotation.y=Ne*1.5}),It.live(1)}else if(Nt===13){let Zt="#f7f5ef",vt="#c9252f",tt="#25408f";It=Rt([j("#23262b"),S(1.86,1.95,3.3,.42,Zt,0,1.85,-.5),$(.93,.98,1.35,tt,0,1.84,1),$(.8,.6,.95,tt,0,1.35,1.5),...[1.05,1.52,1.99,2.46].map(Ze=>S(1.9,.235,2.5,.04,vt,0,Ze,-.9)),S(1.91,1.1,1.5,.1,tt,0,2.2,.3),...O(Ze=>[[.72,2.5],[.2,2.5],[-.25,2.5],[.46,2.14],[-.05,2.14],[.72,1.8],[.2,1.8],[-.25,1.8]].map(([rn,Kn])=>fe(.15,"#ffffff",Ze*.96,Kn,rn,0,m))),S(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),S(1.3,.2,2.9,.08,vt,0,2.86,-.6),S(1.9,.16,3.4,.04,it,0,.98,-.5),fe(.34,"#ffffff",0,2.02,2.2,-.12),...[-1.4,-.7].map(Ze=>gt(.18,.18,.24,"#23262b",0,3,Ze)),...z(1.5,2.36,.32,.13),gt(.05,.05,1.5,"#e2b548",0,3.5,-1.95),o(T(.1,10),"#ffd23f",0,4.28,-1.95),qt(-2.35)],2.25);let $t=document.createElement("canvas");$t.width=128,$t.height=80;{let Ze=$t.getContext("2d");for(let rn=0;rn<7;rn++)Ze.fillStyle=rn%2?"#f7f5ef":"#c9252f",Ze.fillRect(0,rn*80/7,128,12);Ze.fillStyle="#25408f",Ze.fillRect(0,0,56,46),Ze.fillStyle="#fff";for(let rn=0;rn<4;rn++)for(let Kn=0;Kn<5-rn%2;Kn++)Ze.beginPath(),Ze.arc(7+Kn*10.5+rn%2*5,7+rn*10.5,2.4,0,7),Ze.fill()}let ye=new Xr($t);ye.colorSpace=bi;let Ne=new er(1.5,.94,8,1);{let Ze=Ne.attributes.uv;for(let rn=0;rn<Ze.count;rn++)Ze.setX(rn,1-Ze.getX(rn))}Ne.translate(-.75,0,0),Ne.rotateY(-m);let ve=new En(Ne,new Yn({map:ye,side:Ei,roughness:.8}));ve.position.set(0,3.78,-1.98),ve.castShadow=!0,It.add(ve);let en=Ne.attributes.position.array.slice();It.live=(Ze,rn,Kn)=>{let Gi=Ne.attributes.position,ps=rt()?0:1;for(let wi=0;wi<Gi.count;wi++){let es=en[wi*3+2];Gi.setX(wi,en[wi*3]+Math.sin(Ze*(5+Math.min(8,Kn*.3))+es*4.2)*.16*ps*Math.abs(es))}Gi.needsUpdate=!0},It.live(0,0,0)}else if(Nt===14){It=Rt([S(1.2,.3,4,.08,"#33373d",0,1.05,0),...[-1.35,1.35].map(tt=>o(E(.16,.16,2.2,12),"#8b9096",0,1.02,tt,0,0,m)),...O(tt=>[-1.35,1.35].flatMap($t=>[S(.12,.95,.12,.02,"#ffd23f",tt*.62,1.45,$t-.22,.35),S(.12,.95,.12,.02,"#ffd23f",tt*.62,1.45,$t+.22,-.35)])),S(1.8,.62,4.3,.16,it,0,2.02,0),S(1.72,.34,1.35,.12,it,0,2.42,1.3),S(1.66,.95,1.5,.22,it,0,2.75,-.1),S(1.7,.5,1.05,.08,d,0,2.85,-.1),S(1.4,.5,.1,.05,d,0,2.84,.66,-.18),...O(tt=>S(.16,.42,1.5,.05,it,tt*.8,2.46,-1.4)),S(1.7,.42,.16,.05,it,0,2.46,-2.08),S(1.76,.3,.24,.06,"#c7ced5",0,1.84,2.2),S(1.1,.3,.1,.03,"#23262b",0,2.18,2.16),...[-.36,-.12,.12,.36].map(tt=>S(.1,.24,.12,.02,"#c7ced5",tt,2.18,2.18)),...O(tt=>[o(E(.18,.18,.12,16),"#fff6c9",tt*.7,2.2,2.15,m)]),...[-.54,-.18,.18,.54].map(tt=>o(E(.13,.13,.14,12),"#fff3b0",tt,3.34,.42,m)),S(1.5,.1,.12,.03,"#33373d",0,3.22,.38),...O(tt=>[gt(.1,.1,1.5,"#c7ced5",tt*.62,3.05,-.98),gt(.13,.1,.2,"#c7ced5",tt*.62,3.8,-.98)]),...de(it===St[2]||it===St[4]?"#d3203a":"#ffb02e",.9,2.05,2,2.6,.26),...O(tt=>[o(T(.2,14),"#fff",tt*.34,2.72,1.98),o(T(.1,10),u,tt*.33,2.72,2.14)]),qt(-2.35)],2.25);let Zt=[];for(let tt of[-1.35,1.35])for(let $t of[-1,1]){let ye=qe();ye.position.set($t*1.2,1.02,tt),It.add(ye),Zt.push(ye)}let vt=[-1,1].map(tt=>Ut(.13,.55,tt*.62,3.88,-.98));vt.forEach(tt=>It.add(tt)),It.big=Zt,It.live=(tt,$t,ye)=>{Zt.forEach(ve=>ve.rotation.x+=$t*ye/1.02);let Ne=Math.max(0,Math.min(1.5,(ye-9)/14));vt.forEach(ve=>ve.visible=Ne>.05),kt(vt,tt,Math.max(.05,Ne))},It.live(0,0,0)}else if(Nt===15){It=Rt([j("#3a3f46"),o(E(.92,.92,2.9,32),"#f4f6f8",0,1.85,-.45,m),o(new Ka([[.92,0],[.86,.4],[.68,.85],[.4,1.25],[.14,1.5],[0,1.56]].map(tt=>new Gt(...tt)),32),it===St[5]?"#d3203a":it,0,1.85,1,m),o(E(.95,.95,.3,32),it===St[5]?"#d3203a":it,0,1.85,.75,m),o(E(.95,.95,.3,32),it===St[5]?"#d3203a":it,0,1.85,-1.55,m),o(E(.62,.8,.5,24),"#5b6068",0,1.85,-2.05,m),...O(tt=>[-.9,-.1,.5].slice(0,2).flatMap($t=>[o(new An(.3,.07,8,20),"#aab3bb",tt*.9,2.05,$t,0,m),o(E(.28,.28,.08,20),"#5cc8ff",tt*.9,2.05,$t,0,0,m)])),...[[0,1],[-1,0],[1,0]].map(([tt,$t])=>{let ye=new Ai([[0,0],[1.35,0],[1.7,.85],[1.15,.85]].map(ve=>new Gt(...ve))),Ne=new Vi(ye,{depth:.12,bevelEnabled:!1});return Ne.translate(0,0,-.06),Ne.rotateY(m),Ne.translate(0,.88,0),tt&&Ne.rotateZ(-tt*1.25),o(Ne,it===St[5]?"#d3203a":it,0,1.85,-.75)}),...O(tt=>[o(E(.24,.24,1.7,16),"#dfe6ec",tt*1.02,1,-.9,m),o(new mi(.24,.5,16),it===St[5]?"#d3203a":it,tt*1.02,1,.2,m),o(E(.17,.24,.2,14),"#5b6068",tt*1.02,1,-1.84,m)]),...z(1.85,2.28,.24,.11).slice(0,4),qt(-2.35)],2.25);let vt=[...[-1,1].map(tt=>Ut(.21,1.1,tt*1.02,1,-1.9,-m)),...[-1,1].map(tt=>Ut(.11,.7,tt*1.02,1,-1.9,-m,0,0,["#4aa8ff","#dff8ff"]))];vt.forEach(tt=>It.add(tt)),It.live=(tt,$t,ye)=>kt(vt,tt,.55+Math.min(1.6,ye/15)),It.live(0,0,0)}else{let Zt=lt||_,vt=(ve,en,Ze,rn,Kn,Gi,ps=0,wi=0,es=0)=>o(new zn(0,ve,en,6).toNonIndexed(),Ze,rn,Kn,Gi,ps,wi,es),tt=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];It=Rt([j("#4a3f78"),S(1.9,.26,4.2,.06,it,0,1.02,0),S(1.7,.5,2.9,.1,"#d9ccff",0,1.3,-.5),...z(1.5,2.12,.28,.12),qt(-2.35)],2.25);let $t=Tt([o(new zn(.92,.92,3.1,8).toNonIndexed(),"#cfe9ff",0,1.9,-.45,m,0,0),o(new zn(.3,.92,.95,8).toNonIndexed(),"#ffd0ea",0,1.9,1.57,m),vt(.4,1.5,tt[2],0,3.1,.6),vt(.3,1.1,tt[0],.42,2.9,-.1,0,0,-.4),vt(.3,1.1,tt[1],-.42,2.9,-.1,0,0,.4),vt(.36,1.3,tt[3],0,3.05,-.9,-.25),vt(.3,1,tt[4],.4,2.85,-1.6,-.2,0,-.35),vt(.3,1,tt[0],-.4,2.85,-1.6,-.2,0,.35)].map(ve=>(ve.computeVertexNormals(),ve)),Zt);$t.castShadow=!0,It.add($t);let ye=[[1,2.4,.9],[-1,2.1,.1],[1,1.8,-.9],[-.9,2.8,-1.7],[0,3.9,.6],[0,2.5,1.9]].map((ve,en)=>{let Ze=Tt([fe(.16,tt[en%5],0,0,0,0,0,0,.02),fe(.16,"#ffffff",0,0,0,0,m,0,.02)],X);return Ze.position.set(...ve),Ze.ph=en,It.add(Ze),Ze}),Ne=new Oe;It.live=ve=>{Zt!==_&&(Ne.setHSL((rt()?.1:ve*.09)%1,.55,.8),Zt.color.copy(Ne)),ye.forEach(en=>{let Ze=rt()?.6:Math.max(0,Math.sin(ve*2.3+en.ph*1.9))**3;en.scale.setScalar(.01+Ze*1.3),en.rotation.y=ve})},It.live(1)}return It}function pe(Nt,it){let _e=[qt(-1.4)],ne=(vt="#23262b")=>S(1.7,.36,2.5,.12,vt,0,.75,0),It;if(Nt===10){It=Rt([...Le(it,2.6),...de("#ffb02e",1,1.45,1.2,1.9,.3),...Be("#22252b",9,.4),...[0,1,2,3].map(tt=>o(T(.24,8),tt%2?"#ff7a1f":"#ffd23f",Math.sin(tt*2.4)*.4,1.82,(tt-1.5)*.55))],1.3);let vt=[-.7,0,.7].map((tt,$t)=>Ut(.2,.62,($t-1)*.3,1.85,tt));return vt.forEach(tt=>It.add(tt)),It.live=(tt,$t,ye)=>kt(vt,tt,.8+Math.min(.8,ye/30)),It.live(0,0,0),It}if(Nt===11){It=Rt([ne("#17181c"),S(1.84,.5,2.5,.12,"#1c2a4a",0,1.15,0),S(1.88,.16,2.45,.04,it,0,1.15,0),...[-.72,0,.72].flatMap(tt=>[o(E(.5,.5,1.1,22),"#3a3f46",0,1.9,tt),o(E(.52,.52,.5,22),"#ffe23f",0,1.9,tt),o(E(.16,.16,.26,12),"#dfe6ec",0,2.55,tt)]),..._e],1.3);let vt=[Fe([0,2.68,.72],[0,2.68,0],.35),Fe([0,2.68,0],[0,2.68,-.72],.35)];return vt.flat().forEach(tt=>It.add(tt)),It.live=tt=>He(vt,tt+.4),It.live(0),It}if(Nt===12)return It=Rt([...Le(it,2.6)],1.3),It.add(Tt([...Be("#fff",13,.34),...[-.5,.4].map(vt=>S(.9,.3,.45,.06,"#fff",vt>0?.2:-.2,2.02,vt,0,.4)),S(.24,.8,2.66,.07,"#fff",.9,1.45,0),S(.24,.8,2.66,.07,"#fff",-.9,1.45,0),...[-1.3,1.3].map(vt=>S(2,.8,.24,.07,"#fff",0,1.45,vt))],w),P([S(2.06,.26,2.4,.05,it,0,1.3,0)])),It;if(Nt===13)return Rt([ne(),S(1.84,1.85,2.5,.3,"#f7f5ef",0,1.8,0),...[1.05,1.52,1.99,2.46].map(vt=>S(1.88,.235,2.44,.04,"#c9252f",0,vt,0)),...et(3,2.2,.5,-.72,.72,.48),S(1.3,.18,2.2,.08,"#25408f",0,2.76,0),S(1.9,.14,2.4,.03,it,0,.98,0),..._e],1.3);if(Nt===14){It=Rt([S(1.2,.3,2.3,.08,"#33373d",0,1,0),S(1.8,.5,2.5,.14,it,0,1.75,0),...O(tt=>S(.16,.5,2.5,.05,it,tt*.82,2.15,0)),...[-1.17,1.17].map(tt=>S(1.8,.5,.16,.05,it,0,2.15,tt)),o(T(.42,14),"#ffd23f",.25,2.3,.5),o(T(.42,14),"#e2382c",-.3,2.3,-.1),o(T(.42,14),"#2f77b8",.25,2.3,-.6),..._e],1.3);let vt=[-1,1].map(tt=>{let $t=qe(.86,.56);return $t.position.set(tt*1.16,.86,0),It.add($t),$t});return It.live=(tt,$t,ye)=>vt.forEach(Ne=>Ne.rotation.x+=$t*ye/.86),It}if(Nt===15)return Rt([ne("#3a3f46"),...O(vt=>[o(E(.44,.44,2.1,22),vt>0?"#dfe6ec":"#f4f6f8",vt*.47,1.42,0,m),o(T(.44,18),vt>0?"#dfe6ec":"#f4f6f8",vt*.47,1.42,1.02),o(E(.46,.46,.2,22),it===St[5]?"#d3203a":it,vt*.47,1.42,-.3,m)]),o(E(.44,.44,2.1,22),it===St[5]?"#d3203a":it,0,2.15,0,m),o(T(.44,18),it===St[5]?"#d3203a":it,0,2.15,1.02),..._e],1.3);let Zt=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];return It=Rt([...Le(it,2.6)],1.3),It.add(Tt([...Array(8)].map((vt,tt)=>{let $t=o(new zn(0,.34,1.15-tt%3*.2,6).toNonIndexed(),Zt[tt%5],(tt%2-.5)*.75,1.85,(tt>>1)*.62-.93,(tt%3-1)*.25,0,(tt%2-.5)*-.5);return $t.computeVertexNormals(),$t}),lt||_)),It}function we(Nt,it,_e=0){Nt.ups?.removeFromParent();let ne=Nt.ups=new Nn;Nt.add(ne);let It=_e===14?.98:1.02,Zt=_e===14?2.55:_e===15?1.75:_e===10?1.5:.85,vt=_e===14?-1.6:-1.95,tt=[],$t=[];for(let ye=0;ye<it[0];ye++)for(let Ne of[-1,1]){let ve=P([o(E(.13,.17,.75,14),"#c3cbd2",0,0,0,m),o(new An(.16,.04,8,16),"#e2b548",0,0,-.36)]);ve.position.set(Ne*It,Zt+ye*.36,vt),ne.add(ve);let en=Ut(.13+it[0]*.012,.62+it[0]*.1,Ne*It,Zt+ye*.36,vt-.36,-m);tt.push(en),ne.add(en)}if(it[1]){let ye=.85+it[1]*.28,Ne=P([o(new An(.26,.1,10,18,Math.PI),"#e8433c",0,0,0,m,0,0),...O(ve=>[o(E(.1,.1,.22,12),"#e8433c",ve*.26,0,.1,m),o(E(.105,.105,.14,12),"#ffffff",ve*.26,0,.26,m)])]);Ne.scale.setScalar(ye),Ne.position.set(0,.58,2.62),ne.add(Ne);for(let ve=0;ve<it[1];ve++){let en=Tt([o(new An(.34,.035,6,20,Math.PI),"#7fd8ff",0,0,0,m)],U);en.position.set(0,.58,3),ne.add(en),$t.push(en)}}if(it[2])for(let ye of Nt.wheels||[]){let Ne=P([...Array(2+it[2])].map((ve,en)=>o(new An(.15+it[2]*.02,.045,6,14),"#3fc27a",0,en*.1,0,m)));Ne.position.set(ye.position.x*1.34,.74,ye.position.z),ne.add(Ne)}return ne.live=(ye,Ne,ve)=>{kt(tt,ye,.35+Math.min(1.5,ve/16)),$t.forEach((en,Ze)=>{let rn=rt()?.5:(ye*.9+Ze/$t.length)%1;en.scale.setScalar((.8+rn*1.5)*(1+it[1]*.12)),en.position.z=2.95+rn*1.5,en.visible=rn<.92})},ne.live(0,0,0),ne}let Ce=(Nt,it,_e,ne)=>{Nt.live?.(it,_e,ne),Nt.ups?.live?.(it,_e,ne)};function xe(Nt,it){if(!Nt)return ie(it);if(Nt>9)return Ft(Nt,it);let _e=it===St[5],ne=_e?"#d3203a":"#fff7e6",It=it===St[6]?"#d3203a":"#23262b",Zt;return Nt===1?Zt=[j(It),o(E(.8,.8,2.7,32),it,0,1.68,.55,m),o(E(.84,.84,.45,32),"#23262b",0,1.68,1.85,m),o(E(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,m),S(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),S(1.84,.7,.8,.08,d,0,2.2,-1.35),S(2.25,.2,2,.09,it,0,2.95,-1.35),S(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),gt(.24,.24,.55,"#23262b",0,2.6,1.5),gt(.62,.22,.62,"#23262b",0,3.15,1.5),gt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(tt=>o(E(.83,.83,.12,32),"#e2b548",0,1.68,tt,m)),o(T(.34,16),"#e2b548",0,2.5,.6),gt(.05,.05,.4,"#e2b548",0,2.6,-.2),o(T(.2,12),"#ffd23f",0,2.55,-.2),S(.5,.5,.42,.06,it,0,2.35,2.02),o(E(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,m),...[-3,-2,-1,0,1,2,3].map(tt=>S(.13,1.05,.13,.03,it,tt*.25,.52,2.42-Math.abs(tt)*.07,.62,0,tt*-.05)),S(1.75,.16,.2,.04,it,0,.95,2.2),...z(1.86,2.08,.24,.12),qt(-2.35)]:Nt===2?Zt=[j(It),S(1.52,1.2,1,.22,it,0,1.5,1.72),S(1.86,2.05,1.15,.16,it,0,1.95,.75),S(1.9,.62,.62,.06,l,0,2.42,.75),S(1.45,.62,.1,.05,l,0,2.42,1.32),S(1.95,.2,1.35,.08,It,0,3.02,.75),S(1.5,1.72,2.35,.14,it,0,1.78,-1.02),S(1.54,.26,2.3,.05,ne,0,1.42,-1.02),S(1.56,.26,.9,.05,ne,0,1.42,1.72),S(1.9,.26,1.17,.05,ne,0,1.42,.75),...[-.5,-1.05,-1.6].map(tt=>S(1.56,.5,.36,.04,"#3a3f46",0,2.1,tt)),S(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),gt(.16,.16,.3,"#23262b",0,2.85,-.4),...O(tt=>[S(.07,.07,4.3,.02,"#e6ebef",tt*.88,1.42,-.05),...[-1.9,-.9,1.4].map($t=>S(.06,.62,.06,.02,"#e6ebef",tt*.88,1.12,$t))]),...L(.72,2.24),o(E(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,m),...z(1.72,2.2,.3,.12),...O(tt=>o(E(.07,.13,.4,10),"#e2b548",tt*.3,3.2,1.05,m)),qt(-2.35)]:Nt===3?Zt=[j(It),S(1.86,1.95,3.3,.42,it,0,1.85,-.5),$(.93,.98,1.35,it,0,1.84,1),$(.8,.6,.95,it,0,1.35,1.5),S(1.89,.2,3.2,.05,ne,0,1.32,-.5),S(1.89,.1,3.2,.03,ne,0,1.6,-.5),S(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),...et(4,2.24,.52,-1.85,.72,.46),S(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(tt=>gt(.18,.18,.24,"#23262b",0,3,tt)),o(E(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,m),...z(1.6,2.36,.32,.13),qt(-2.35)]:Nt===4?Zt=[j("#5b6068",3.9),S(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),$(.93,.98,2.35,"#f7f9fb",0,1.72,.12),$(.945,.3,2.36,it,0,1.3,.12),S(1.9,.3,2.45,.1,it,0,1.3,-.95),$(.62,.46,1.05,l,0,2.2,.72),...et(4,2.1,.34,-1.95,.52,.34,l),S(1.1,.1,2.2,.05,it,0,2.72,-.95),...O(tt=>$(.16,.1,.3,"#fff6c9",tt*.5,1.55,1.98,14)),...z(1.5,2.32,.26,.11),qt(-2.35)]:Nt===5?Zt=[j(It),S(1.86,1.75,4.1,.2,it,0,1.82,0),S(1.7,.75,4.3,.22,it,0,1.4,0),S(1.89,.22,4.12,.05,ne,0,1.5,0),S(1.5,.6,.12,.06,l,0,2.3,2.05,-.08),S(1.9,.46,.5,.06,l,0,2.32,1.5),...[-1.5,-.75,0].map(tt=>S(1.9,.42,.5,.05,"#3a3f46",0,2.28,tt)),S(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...O(tt=>[gt(.13,.13,.3,"#a5623c",tt*.45,2.95,-.9),S(.08,1.15,.08,.02,"#3a3f46",tt*.42,3.2,-.55,.75),S(.08,1.15,.08,.02,"#3a3f46",tt*.42,3.9,-.55,-.75)]),S(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...H(1.32,2.18,.6),...z(1.78,2.12,.32,.13),qt(-2.35)]:Nt===6?Zt=[j(It,4),S(1.86,1,4.1,.3,it,0,1.35,0),S(1.89,.14,4,.04,"#e2b548",0,1.82,0),S(1.76,1.05,3.9,.22,A,0,2.3,0),...et(5,2.34,.66,-1.5,.75,.54,d,1.82),S(1.3,.68,.12,.06,d,0,2.36,1.95),S(1.98,.2,4.25,.09,it,0,2.94,0),S(1.2,.26,2.6,.1,A,0,3.12,0),S(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),o(T(.14,10),"#e2b548",0,4.42,-1.85),o(E(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,m),S(1.1,.28,.14,.04,u,0,3.12,1.35),...z(1.58,2.08,.32,.13),qt(-2.35)]:Nt===7?Zt=[j("#3a3f46"),S(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),S(1.9,.3,4.22,.04,it,0,1.42,0),...[.95,1.12,2.72].map(tt=>S(1.89,.05,4.2,.02,"#98a2ab",0,tt,0)),...et(3,2.22,.62,-1.5,1.05,.62,l),...[-.98,.07].map(tt=>S(1.91,1.35,.34,.03,"#e9edf0",0,1.85,tt)),S(1.72,.85,.12,.08,l,0,2.3,2.08),S(.95,.26,.1,.04,u,0,2.78,2.1),o(E(.14,.14,.12,18),it,-.28,2.78,2.13,m),S(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),S(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...H(1.1,2.14,.62),...z(1.62,2.12,.32,.13),qt(-2.35)]:Nt===8?Zt=[j(It,4.2),S(1.42,1.15,2.3,.2,it,0,1.52,.85),S(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),S(1.86,2.3,1.45,.15,it,0,2.05,-1.2),S(1.9,.72,.85,.07,d,0,2.6,-1.2),S(1.4,.6,.1,.05,d,0,2.62,-.46),S(2.1,.22,1.75,.1,It,0,3.26,-1.2),o(E(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),gt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(tt=>S(1.45,.5,.24,.03,"#3a3f46",0,1.6,tt)),...L(.74,2.16),...z(1.56,2.02,.26,.12),qt(-2.3)]:Zt=[j(It),S(1.8,1.75,2.4,.15,it,0,1.8,-1),S(1.86,2,1.2,.16,it,0,1.95,.65),S(1.9,.62,.7,.06,d,0,2.42,.65),S(1.45,.62,.1,.05,d,0,2.42,1.24),S(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),S(1.84,.24,2.4,.05,ne,0,1.45,-1),...[-.5,-1.1,-1.7].map(tt=>S(1.84,.5,.34,.04,"#3a3f46",0,2.1,tt)),S(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),gt(.16,.16,.3,"#23262b",0,2.9,-.5),o(E(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),o(E(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),o(E(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),o(E(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...O(tt=>[o(T(.3,10),"#ffffff",tt*1.15,.42,1.9),o(T(.22,10),"#eef6fb",tt*1.3,.62,1.5)]),...z(1.9,1.56,.34,.14),qt(-2.35)],Rt(Zt,2.25)}function Hn(Nt,it){if(Nt>9)return pe(Nt,it);let _e=it===St[5]?"#d3203a":"#fff7e6",ne=(vt=2.5)=>S(1.7,.36,vt,.12,"#23262b",0,.75,0),It=[qt(-1.4)],Zt;if(Nt===1)Zt=[...Le(it,2.6),...[-.45,0,.45].flatMap(vt=>[o(E(.22,.22,2.1,14),"#a5673f",vt,1.5,0,m),o(E(.17,.17,2.14,14),"#ecc899",vt,1.5,0,m)]),...[-.22,.22].map(vt=>o(E(.22,.22,2.1,14),"#8d5a34",vt,1.86,0,m))];else if(Nt===2||Nt===9)Zt=[ne(),o(E(.78,.78,2.3,30),Nt===9?"#f7f9fb":"#d7dde2",0,1.7,0,m),...[-.75,.75].map(vt=>o(E(.81,.81,.16,30),it,0,1.7,vt,m)),gt(.26,.26,.26,"#5b6068",0,2.5,0),...It];else if(Nt===3)Zt=[ne(),S(1.84,1.85,2.5,.3,it,0,1.8,0),S(1.88,.2,2.4,.05,_e,0,1.32,0),...et(3,2.15,.54,-.72,.72,.48),S(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...It];else if(Nt===4)Zt=[ne(2.3),S(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),S(1.9,.3,2.5,.08,it,0,1.3,0),...et(4,2.1,.34,-.8,.53,.34,l),S(1.1,.1,2.1,.05,it,0,2.72,0),...It];else if(Nt===5)Zt=[ne(),S(1.84,1.7,2.5,.14,it,0,1.8,0),S(1.88,.2,2.48,.04,_e,0,1.5,0),...[-.7,0,.7].map(vt=>S(1.88,.7,.4,.04,"#e9edf0",0,2,vt)),S(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...It];else if(Nt===6)Zt=[ne(),S(1.84,.8,2.5,.2,it,0,1.25,0),S(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...O(vt=>[-1.05,-.35,.35,1.05].map(tt=>S(.12,1.2,.12,.03,A,vt*.8,2.2,tt))),S(1.98,.2,2.65,.09,it,0,2.86,0),...O(vt=>[o(T(.4,14),vt>0?"#ffb3c1":"#ffe06b",0,1.95,vt*.62),o(T(.07,8),u,.14,2.02,vt*.62+.36),o(T(.07,8),u,-.14,2.02,vt*.62+.36)]),...It];else if(Nt===7)Zt=[ne(),S(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),S(1.9,.3,2.52,.04,it,0,1.42,0),...et(2,2.2,.6,-.72,1.44,.6,l),S(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),S(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...It];else if(Nt===8)Zt=[ne(),S(1.75,.24,2.5,.06,"#c98d5c",0,1,0),S(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),S(.8,.75,.8,.06,it,.35,1.5,-.6),S(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...It];else return Rt([...Le(it,2.6),...Be("#22252b",7,.4).map(vt=>vt.scale(1,1,.75))],1.3);return Rt(Zt,1.3)}return{engineK:xe,tenderK:Hn,upsK:we,liveK:Ce,flame3:Ut,lick:kt}})(),{N:Ie,E:Xt}=ee,gn=(l,d,u)=>Math.max(d,Math.min(u,l)),Dn=(l,d,u)=>l+(d-l)*u,hs=new URLSearchParams(t.test||""),Pn=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,fs=!1,Pe=(l,...d)=>{try{return t[l]?.(...d)}catch(u){console.warn("explorer",l,u)}},Xi=l=>Pe("talk",l),lo=0,bs=0,Pr=0,cn;try{cn=new hf({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}let Lr=Math.min(devicePixelRatio||1,1.5);cn.setPixelRatio(Lr),cn.shadowMap.enabled=!0,cn.shadowMap.type=Zr,cn.toneMapping=wl,cn.toneMappingExposure=.84;let nn=new Ti(58,1,.3,420);{let l=new ro(cn);h.environment=l.fromScene(new pf,.04).texture,h.environmentIntensity=.45,l.dispose()}let or=["#bfe6fb","#c6eefb","#ffe0ae","#e6f0f8","#232c5e","#12142c","#bfe6c0","#ffd9a8","#ffd8ea","#2f8fb8","#d3dee8"].map(l=>new Oe(l)),Nr=["#6fb04a","#ecd08c","#e3b062","#f4f8fc","#33456e","#a3a6b0","#3f8a3f","#8fae52","#f7b4cf","#e6cf94","#93a09a"],Dr=[1,1,1,1,.42,.6,.9,1,1,.8,1];h.background=or[0].clone(),h.fog=new tl(or[0].clone(),80,250);let Ci=new ja("#fff0d4",3);Ci.castShadow=!0,Ci.shadow.mapSize.set(1024,1024),Ci.shadow.bias=-6e-4,Ci.shadow.normalBias=.08,Object.assign(Ci.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:150});let ea=new Ml("#fff6e6","#7a6a50",.55);h.add(Ci,Ci.target,ea);let mf=(l,d={})=>new Yn({color:l,roughness:.95,...d}),zl=.5,gf=l=>{let d=new qa(l.map(S=>a(S[0],S[2]||0,S[1])),!1,"centripetal");d.arcLengthDivisions=l.length*24;let u=d.getLength(),A=Math.max(2,Math.round(u/zl));return{len:u,n:A,p:d.getSpacedPoints(A)}},xf=(l,d)=>W(l,d,-3)<0;for(let l of Xt)if(l.t=gf(l.pts),l.len=l.t.len,l.kind==="link"){let d=l.t.p.map(z=>xf(z.x,z.z)),u=d.indexOf(!0),A=d.lastIndexOf(!0);l.wet=[u,A];let S=(u+A)/2,O=(A-u)/2+34;l.t.p.forEach((z,H)=>{let j=(H-S)/O;Math.abs(j)<1&&(z.y=6*Math.cos(j*Math.PI/2)**2)})}let co={},I=(l,d,u)=>co[l.id+":"+d+":"+u]||(co[l.id+":"+d+":"+u]=(()=>{let A=l.legs[d],S=l.legs[u],O=R,z=O*.42,H=new Za(a(l.x+A.dx*O,0,l.z+A.dz*O),a(l.x+A.dx*z,0,l.z+A.dz*z),a(l.x+S.dx*z,0,l.z+S.dz*z),a(l.x+S.dx*O,0,l.z+S.dz*O)),j=H.getLength(),et=Math.max(4,Math.round(j/zl));return{len:j,n:et,p:H.getSpacedPoints(et)}})()),J=(l,d=1)=>{let u=[];for(let A=0;A<l.length;A+=d){let S=l[Math.max(0,A-1)],O=l[Math.min(l.length-1,A+1)],z=a(O.x-S.x,0,O.z-S.z).normalize();u.push({p:l[A],t:z,s:a(z.z,0,-z.x)}),A+d>=l.length&&A<l.length-1&&(A=l.length-1-d)}return u},pt=(l,d,u=2,A=0)=>{let S=new En(yt(J(l,u),q),Mt);return S.receiveShadow=!0,S.castShadow=A>0,S.position.y=A,d.add(S),S},ot=Te.map(()=>{let l=new Nn;return h.add(l),l}),ft=Xt.map(()=>null),oe=new En(new er(3e3,3e3),new Yn({color:"#3b9fd6",roughness:.35}));oe.rotation.x=-m,oe.position.y=-2.2,h.add(oe);let Ae=(l,d,u)=>{let A=1e9;for(let S of Xt)if(S.land===u||S.kind==="link"&&jt[S.link].includes(u))for(let O=0;O<S.t.p.length;O+=5){let z=S.t.p[O],H=(z.x-l)**2+(z.z-d)**2;H<A&&(A=H)}for(let S of Ie)if(S.land===u){let O=(S.x-l)**2+(S.z-d)**2;O<A&&(A=O)}return Math.sqrt(A)},le=l=>l.concat(o(x(.74,.74,.24,.04),"#ffe27a",-1.1,1.6,1.5),o(x(.74,.74,.24,.04),"#ffe27a",1.1,1.6,1.5)),me=()=>Ht.pine().concat([[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].map(([l,d,u])=>o(te(.75*u,1*u,10),"#ffffff",l,3.35*u,d))),be=l=>()=>Z(l),Qe=[[Ht.tree,Ht.tree,Ht.tree,Ht.flower,Ht.flower,Ht.house,Ht.barn,be(0),be(2)],[Ht.palm,Ht.palm,Ht.palm,Ht.parasol,Ht.boat,be(3),()=>Et.rock("#b9b2a4")],[()=>Et.cactus(4),()=>Et.cactus(3),()=>Et.rock(),()=>Et.mesa(),Ht.palm,be(8)],[me,me,me,()=>Et.snowman(),()=>Et.rock("#c3ccd6"),be(11)],[()=>Et.lamp(),()=>Et.lamp(),()=>le(Ht.house()),()=>le(he("#8fa3d8","#4a3b86")),Ht.tree,be(12)],[()=>Et.crater(1.6),()=>Et.crater(2.4),()=>Et.rock("#8f929c"),()=>Et.rock("#8f929c"),be(16)],[Ht.jungle,Ht.jungle,Ht.jungle,Ht.palm,Ht.mushroom,Ht.bloom,be(19)],[Ht.jungle,Ht.palm,()=>Et.rock("#9a8a72"),Ht.egg||(()=>Et.egg()),()=>Et.dino("#6f8fd0"),be(22)],[()=>Et.lolly(),()=>Et.lolly("#5cb8ff","#ffffff",4.6),()=>Et.cane(),()=>Et.cupcake(),Ht.lolly||(()=>Et.lolly()),be(24)],[()=>Et.coral(),()=>Et.coral("#ff9b4a"),()=>Et.coral("#b06fd0"),()=>Et.weed(),()=>Et.weed(),be(28),be(29)],[()=>Et.tower(10,"#4d7fc0"),()=>Et.tower(7.6,"#e0705a"),()=>Et.tower(5.4,"#f0c04a",2.4),()=>Et.lamp(),()=>Et.car(),Ht.tree]],Ke=l=>Ht[l]?Ht[l]():Et[l](),Ot=(l,d,u=0,A=0,S=0)=>l.map(O=>O.clone().scale(d,d,d).translate(u,A,S)),xn=[()=>Ot([...Ht.windmill(),...se().map(l=>l.clone().translate(0,5.7,2.05))],1.5),()=>Ot(Ke("roundhouse"),1),()=>Ot(Et.lighthouse(),1.35),()=>[...Ot(Ht.boat(),2.6),...Ot(Ke("chest"),.8,4.6,0,2)],()=>[...Ot(Et.mesa(),1.6,-1.5,0,0),...Ot(Et.mesa(),1,4,0,2)],()=>[...Ot(Ht.pond(),1.7),...Ot(Ht.palm(),1.3,-4.5,0,-3),...Ot(Ht.palm(),1.1,4.6,0,-3.4)],()=>Ot(Ke("castle"),1.5),()=>Ot(Ke("peak"),1.1),()=>Ot(Ke("circus"),1.7),()=>Ot(Ke("balloon"),1.5),()=>Ot(Et.rocket(),1.5),()=>[...Ot(Ke("dome"),1.7),...Ot(Et.crater(1.2),1,6,0,3)],()=>[...[0,1,2,3].map(l=>o(x(9-l*2.1,1.8,9-l*2.1,.12),l%2?"#c3b68e":"#a99c74",0,.9+l*1.8,0)),o(x(1.9,2.6,1.9,.1),"#7a6f50",0,8.4,0),o(x(2,7,1,.05),"#d8cca2",0,3,3.6,-.55),...Ot(Ht.jungle(),.9,6,0,-4)],()=>[...Ot(Ht.jungle(),1.9),...Ot(Z(18),1,3.4,0,3.6),...Ot(Z(18),.8,-3.6,0,3.4),...Ot(Z(20),.8,0,7.6,1)],()=>Ot(Et.volcano(),1.5),()=>[...Ot(Ke("egg"),1.5,-2,0,0),...Ot(Ke("egg"),1.1,2.6,0,1.6),...Ot(Et.dino(),.95,1.6,0,-4)],()=>Ot(Et.cupcake(),2.4),()=>[...Ot(Ke("castle").map(l=>{let d=l.attributes.color,u=d.array;for(let A=0;A<u.length;A+=3)u[A]=Math.min(1,u[A]*1.5+.25),u[A+1]*=.75,u[A+2]=Math.min(1,u[A+2]*1.05+.1);return l}),1.4),...Ot(Et.lolly(),1,-6,0,3),...Ot(Et.lolly("#5cb8ff"),1,6,0,3)],()=>[...Ot(Et.coral(),1.8,-2),...Ot(Et.coral("#ff9b4a"),1.5,3,0,-1.5),...Ot(Et.coral("#b06fd0"),1.2,1.5,0,3.8),...Ot(Et.fish(),1.2,0,7.5,1)],()=>[...Ot(Ht.boat(),2.7).map(l=>l.rotateZ(.35).translate(0,.4,0)),...Ot(Ke("chest"),1,5,0,2.5),...Ot(Et.weed(),1.3,-5,0,1)],()=>Ot(Ke("ferris"),1.5),()=>[...Ot(Et.tower(13,"#6f8fd0",3.4),1,-3),...Ot(Et.tower(9.6,"#e8a23c",3),1,2.6,0,-1),...Ot(Et.tower(6.6,"#5fb08a",2.6),1,1.4,0,3.4)]],ti=[],In=[],Ln=new Set,ii=["#efdca2","#f6e3ab","#e6c183","#e9f0f5","#59648f","#8d91a1","#e3cf94","#d2b87f","#fff1f6","#f2e4b8","#cfc7b3"],Re=["#8cc25c","#f0dba0","#c98d4c","#ffffff","#41567f","#b9bcc9","#57a24e","#a9b85e","#fbd0e1","#efd9a0","#a9b3a8"],si=[0,.13,.25,.36,.46,.56,.65,.73,.8,.86,.91,.95,.98,1,1.04,1.1],Rn=(l,d,u)=>{let A=l*1.7;return gn(.5+.34*Math.sin(d/13+A)*Math.cos(u/15-A)+.26*Math.sin((d+u)/9.5+A*2)+.14*Math.cos((d-u)/6.3+A),0,1)},Hi=(l,d,u)=>{let A=gn((l-d)/(u-d),0,1);return A*A*(3-2*A)},ci=[5,4.2,6,7,4.5,4,6.5,6.5,6,4,2.4];function na(l){let[d,u]=Te[l],A=[],S=[],O=[],z={mark(){for(let H of Xt)if(H.land===l||H.kind==="link"&&jt[H.link].includes(l))for(let j=0;j<H.t.p.length;j+=5){let et=H.t.p[j];Math.hypot(et.x-d,et.z-u)<135&&A.push([et.x,et.z,0])}for(let H of Ie)H.land===l&&(A.push([H.x,H.z,0]),H.kind==="loop"&&A.push([H.cx,H.cz,9]),H.kind==="dead"&&A.push([H.x+H.legs[0].dx*6.5,H.z+H.legs[0].dz*6.5,9],[H.x-H.legs[0].dx*4,H.z-H.legs[0].dz*4,6]))},near(H,j){let et=1e9;for(let gt of A){let $=Math.hypot(gt[0]-H,gt[1]-j)-gt[2];$<et&&(et=$)}return et},at(H,j,et=z.near(H,j)){let gt=Kt(l,H,j);return .02+Rn(l,H,j)*ci[l]*Hi(et,8.5,21)*Hi(gt,3,17)-(gt<5?1.3*Hi(5-gt,0,5)+(gt<0?-gt*.32:0):0)},high(H){for(let j=H*si.length/2;j<(H+1)*si.length/2;j++)for(let et=0;et<Bt;et++){let gt=et/Bt*D,$=wt[l][et],L=si[j],X=L>1?$+(L-1)*70:$*L,U=d+Math.cos(gt)*X,rt=u+Math.sin(gt)*X,lt=z.near(U,rt);O.push(lt),S.push([U,L>1?-1.3-(X-$)*.33:z.at(U,rt,lt),rt])}},mesh(){let H=si.length,j=new Float32Array(S.flat()),et=new Float32Array(j.length),gt=[],$=new Oe(Nr[l]),L=new Oe(Re[l]),X=new Oe(ii[l]),U=X.clone().multiplyScalar(.72),rt=new Oe;S.forEach(([He,fe,qe],Ft)=>{let pe=Kt(l,He,qe),we=Math.sin(He/7+qe/11)*1.3+Math.sin(He/3.1-qe/4.3)*.7;rt.copy($).lerp(L,gn(fe/ci[l]*.9+.28*Math.sin(He/17)*Math.sin(qe/14)+.12,0,1)),rt.lerp(X,Hi(pe,9.5+we,5+we)===0?0:1-Hi(pe,5+we,9.5+we)),fe<-1&&rt.lerp(U,Hi(-fe,1,2)),rt.toArray(et,Ft*3)});for(let He=0;He<H-1;He++)for(let fe=0;fe<Bt;fe++){let qe=He*Bt+fe,Ft=He*Bt+(fe+1)%Bt;He&&gt.push(qe,Ft,qe+Bt),gt.push(Ft,Ft+Bt,qe+Bt)}let lt=new Qn;lt.setAttribute("position",new Si(j,3)),lt.setAttribute("color",new Si(et,3)),lt.setIndex(gt),lt.computeVertexNormals();let Tt=new En(lt,Ss);Tt.receiveShadow=!0;let ae=[],Ut=[],kt=[],de=new Oe([4,5].includes(l)?"#5f8fd0":"#7fd8dc"),Se=new Oe("#3b9fd6");for(let[He,fe]of[[-1,0],[7,.35],[17,1]])for(let qe=0;qe<Bt;qe++){let Ft=qe/Bt*D,pe=wt[l][qe]+He;ae.push(d+Math.cos(Ft)*pe,He>16?-2.19:-2.12,u+Math.sin(Ft)*pe),rt.copy(de).lerp(Se,fe).toArray(Ut,Ut.length)}for(let He=0;He<2;He++)for(let fe=0;fe<Bt;fe++){let qe=He*Bt+fe,Ft=He*Bt+(fe+1)%Bt;kt.push(qe,Ft,qe+Bt,Ft,Ft+Bt,qe+Bt)}let Fe=new Qn;return Fe.setAttribute("position",new fn(ae,3)),Fe.setAttribute("color",new fn(Ut,3)),Fe.setIndex(kt),Fe.computeVertexNormals(),[Tt,new En(Fe,ks)]}};return z}let Ss=new Yn({vertexColors:!0,roughness:.95}),ks=new Yn({vertexColors:!0,roughness:.35});function Mn(l){let d=ot[l],[u,A]=Te[l];Ln.add(l),c=31+l*17;let S=[],O=na(l);S.push(()=>O.mark(),()=>O.high(0),()=>O.high(1),()=>{for(let L of O.mesh())d.add(L)}),S.push(()=>{for(let L of Xt)L.land===l&&pt(L.t.p,d)}),S.push(()=>{for(let L of Ie)if(L.land===l){if(L.kind==="dead")continue;for(let X=0;X<L.legs.length;X++)for(let U=X+1;U<L.legs.length;U++)pt(I(L,X,U).p,d,1,.012*(X+U))}});for(let L of Ie)L.land===l&&L.kind==="loop"&&S.push(()=>{let X=P(xn[L.place]());X.position.set(L.cx,0,L.cz),X.rotation.y=Math.atan2(L.x-L.cx,L.z-L.cz),d.add(X),ti[L.place]=X});for(let L of Ie)L.land===l&&L.kind==="dead"&&S.push(()=>{let X=L.legs[0],U=[o(E(8.2,8.4,.36,40),"#8a5a33",0,0,0),o(E(7.6,7.6,.4,40),"#d9b07a",0,.02,0)],rt=P(U);rt.position.set(L.x+X.dx*6.5,-.02,L.z+X.dz*6.5),d.add(rt);let lt=P([o(x(3.6,.5,.5,.1),"#d8342b",0,1.5,0),o(x(.4,1.6,.4,.05),"#f4f1ea",-1.2,.8,.1),o(x(.4,1.6,.4,.05),"#f4f1ea",1.2,.8,.1),o(T(.32),"#ffd23f",-1.7,2,0),o(T(.32),"#ffd23f",1.7,2,0)]);lt.position.set(L.x-X.dx*2.4,0,L.z-X.dz*2.4),lt.rotation.y=Math.atan2(X.dx,X.dz),d.add(lt);let Tt=P(Ot(Ke("chest"),.9)),ae=-X.dz,Ut=X.dx;Tt.position.set(L.x-X.dx*4+ae*6.5,0,L.z-X.dz*4+Ut*6.5),Tt.rotation.y=Math.atan2(X.dx,X.dz)-.4,d.add(Tt);let kt=P(Z(De[l]));kt.scale.setScalar(1.5),kt.position.set(L.x-X.dx*7,0,L.z-X.dz*7),kt.rotation.y=Math.atan2(X.dx,X.dz),d.add(kt),L.pal=kt,kt.visible=!ge.friends[l]});let z=ht(l+77),H=(L,X,U=6.2)=>O.near(L,X)>U&&!j.some(rt=>Math.hypot(rt.x-L,rt.z-X)<6.2),j=[],et=[],gt=[];S.push(()=>{let L=0;for(;j.length<46&&L++<900;){let X=z()*D,U=Math.sqrt(z())*112,rt=u+Math.cos(X)*U,lt=A+Math.sin(X)*U,Tt=z()*Qe[l].length|0;Kt(l,rt,lt)<8||!H(rt,lt)||j.push({x:rt,z:lt,y:O.at(rt,lt)-.12,k:Tt,r:z()*D,s:.95+z()*.7})}});let $={};for(let L=0;L<7;L++)S.push(()=>{let X=[];j.forEach(U=>{if(((Math.atan2(U.z-A,U.x-u)/D+1)%1*7|0)!==L)return;let rt=$[U.k]||($[U.k]=Qr(Qe[l][U.k]()));X.push(rt.clone().applyMatrix4(C.compose(a(U.x,U.y,U.z),b.setFromEuler(M.set(0,U.r,0)),a(U.s,U.s,U.s))))}),X.length&&d.add(P(X))});S.push(()=>{let L=[],X=[4,5].includes(l)?"#767c94":l===8?"#e9a6c4":l===2?"#b9743f":l===3?"#c3ccd6":"#a9a596";for(let U=0;U<12;U++){let rt=z()*D,lt=Pt(l,u+Math.cos(rt),A+Math.sin(rt))-1+z()*6,Tt=u+Math.cos(rt)*lt,ae=A+Math.sin(rt)*lt;if(!(O.near(Tt,ae)<7)){gt.push({x:Tt,z:ae,y:-2.4,s:.95});for(let Ut=0;Ut<2+z()*2;Ut++){let kt=.7+z()*1.5;L.push(o(Ye(kt,1),X,Tt+(z()-.5)*4,-2.2+kt*.25,ae+(z()-.5)*4,z()*3,z()*3,0,1,.8,1))}}}for(let U=0;U<40&&et.length<2;U++){let rt=z()*D,lt=3.4+z()*3.2,Tt=Pt(l,u+Math.cos(rt),A+Math.sin(rt))+lt+7+z()*9,ae=u+Math.cos(rt)*Tt,Ut=A+Math.sin(rt)*Tt;if(O.near(ae,Ut)<lt+7||W(ae,Ut,lt+5)>=0||et.some(He=>Math.hypot(He.x-ae,He.z-Ut)<24))continue;et.push({x:ae,z:Ut,q:lt});let kt=9,de=new zn(lt,lt*1.35,1.7,kt,1),Se=new zn(lt*1.3,lt*1.8,1,kt,1);for(let He of[de,Se]){let fe=He.attributes.position;for(let qe=0;qe<fe.count;qe++){let Ft=1+.17*Math.sin(Math.atan2(fe.getZ(qe),fe.getX(qe))*3+U);fe.setX(qe,fe.getX(qe)*Ft),fe.setZ(qe,fe.getZ(qe)*Ft)}He.computeVertexNormals()}L.push(o(de,Nr[l],ae,-1.35,Ut),o(Se,ii[l],ae,-2.05,Ut));let Fe=$.isle||($.isle=Qr(Qe[l][0]()));L.push(Fe.clone().applyMatrix4(C.compose(a(ae-lt*.3,-.55,Ut),b.setFromEuler(M.set(0,z()*D,0)),a(1,1,1))))}if(L.length){let U=P(L);U.castShadow=!1,d.add(U)}}),S.push(()=>E0(l,O,[...j,...gt],et)),S.push(()=>w0(l,O,[...j,...gt],et)),S.push(()=>I0(l,O,[...j,...gt])),In.push(...S)}function hi(l){let d=new Nn;ft[l.id]=d,h.add(d),pt(l.t.p,d);let u=[];for(let S=l.wet[0]-6;S<=l.wet[1]+6;S+=7){let O=l.t.p[S],z=l.t.p[S-1],H=l.t.p[S+1];if(!O)continue;let j=Math.atan2(H.x-z.x,H.z-z.z);if(u.push(o(x(3.6,.4,4.2,.05),"#c98a4e",O.x,O.y-.2,O.z,0,j)),(S-l.wet[0]+6)/7%3===0)for(let et of[-1.4,1.4])u.push(o(E(.28,.36,O.y+3,8),"#8a5a33",O.x+Math.cos(j)*et,(O.y-3)/2,O.z-Math.sin(j)*et));for(let et of[-1.75,1.75])u.push(o(x(.18,.9,.18,.02),"#d8342b",O.x+Math.cos(j)*et,O.y+.4,O.z-Math.sin(j)*et),o(x(.16,.16,3.9,.02),"#fff6e4",O.x+Math.cos(j)*et,O.y+.85,O.z-Math.sin(j)*et,0,j))}let A=[];l.t.p.forEach((S,O)=>{if(O%5||S.y<.25||O>l.wet[0]-3&&O<l.wet[1]+3)return;let z=W(S.x,S.z,4);A.push(o(new zn(1.9,2.4+S.y*.8,S.y+.1,10),Nr[Math.max(0,z)],S.x,(S.y-.1)/2-.03,S.z))}),u.length&&d.add(P(u)),A.length&&d.add(P(A))}let Yi=(()=>{let l=new Ai;for(let u=0;u<10;u++){let A=u*Math.PI/5-m,S=u%2?.42:.95;l[u?"lineTo":"moveTo"](Math.cos(A)*S,Math.sin(A)*S)}l.closePath();let d=new Vi(l,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return d.rotateZ(Math.PI),d})(),On=[],ri="111111051531111305305111111515311221150531222153052111115305111415153133331515211415153333330515222120505399999999999999";for(let l of Xt){let d=+ri[l.id];for(let u=0;u<d;u++){let A=l.t.p[Math.round((u+.6)/(d+.2)*l.t.n)];On.push({x:A.x,y:A.y+3.1,z:A.z,e:l.id,i:On.length})}}let Fi=new Qs(Yi,new Yn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.55,roughness:.35}),On.length);Fi.frustumCulled=!1,h.add(Fi);let ia=new Path2D("M-12 -7H4A8 8 0 1 1 -3.500 1.500L-4 0H-12Q-13 0 -13 -1V-6Q-13 -7 -12 -7Z"),sa=new Set(Pe("whistles")||[]),Ur=[],v0=new Yn({color:"#ffc21f",emissive:"#c98200",emissiveIntensity:.45,roughness:.22,metalness:.55}),M0=(()=>{let l=[E(.8,.8,.8,18).rotateX(m),x(1.7,.62,.8,.08).translate(-1.05,.49,0),new An(.3,.09,6,12).translate(.95,.62,0)].map(d=>{d=d.index?d.toNonIndexed():d;for(let u in d.attributes)["position","normal"].includes(u)||d.deleteAttribute(u);return d});return Qr(l)})(),b0=(()=>{let l=new Ai;for(let d=0;d<8;d++){let u=d*Math.PI/4,A=d%2?.2:1.05;l[d?"lineTo":"moveTo"](Math.cos(u)*A,Math.sin(u)*A)}return new xl(l)})(),S0=new Ds({color:"#fffbe0",transparent:!0,depthWrite:!1,side:Ei});function E0(l,d,u,A){let S=ht(l+131),O=[];for(let L of Xt)if(L.land===l||L.kind==="link"&&jt[L.link].includes(l))for(let X=0;X<L.t.p.length-1;X+=6){let U=L.t.p[X],rt=L.t.p[X+1],lt=Math.hypot(rt.x-U.x,rt.z-U.z)||1;O.push({x:U.x,z:U.z,dx:(rt.x-U.x)/lt,dz:(rt.z-U.z)/lt})}let z=(L,X)=>O.reduce((U,rt)=>{let lt=Math.hypot(rt.x-L,rt.z-X);return lt<U.d?{d:lt,p:rt}:U},{d:1e9}),H=(L,X,U,rt)=>{let lt=l*3+L,Tt=new En(M0,v0),ae=new En(b0,S0);Tt.position.set(X,U,rt),Tt.castShadow=!0,Tt.rotation.y=S()*D,ae.position.set(0,.9,0),Tt.add(ae),ot[l].add(Tt),Tt.visible=!sa.has(lt),Ur.push({i:lt,m:Tt,s:ae,L:l,y:U,t:0,near:0})},j=(L,X,U)=>{let rt=0;for(let lt of O){let Tt=Math.hypot(lt.x-L,lt.z-U);if(Tt>38||Math.abs((L-lt.x)*lt.dx+(U-lt.z)*lt.dz)<Tt*.72||u.some(kt=>{let de=gn(((kt.x-L)*(lt.x-L)+(kt.z-U)*(lt.z-U))/(Tt*Tt),0,1);return de>.02&&Math.hypot(L+(lt.x-L)*de-kt.x,U+(lt.z-U)*de-kt.z)<1.9*kt.s&&X+(8-X)*de<kt.y+4.2*kt.s}))continue;let Ut=!1;for(let kt=.12;kt<.9&&!Ut;kt+=.13)Ut=d.at(L+(lt.x-L)*kt,U+(lt.z-U)*kt)>X+(8-X)*kt;Ut||rt++}return rt},et=u.filter(L=>L.k!==void 0).map(L=>({o:L,...z(L.x,L.z)})).filter(L=>L.d>8.5&&L.d<21).map(L=>{let X=Math.atan2(L.o.z-L.p.z,L.o.x-L.p.x)+(S()<.5?-1:1)*1.02,U=2.1*L.o.s;return{x:L.o.x+Math.cos(X)*U,z:L.o.z+Math.sin(X)*U,w:S()}}).filter(L=>Kt(l,L.x,L.z)>5&&!u.some(X=>Math.hypot(X.x-L.x,X.z-L.z)<1.8)).map(L=>({...L,n:j(L.x,d.at(L.x,L.z)+.8,L.z)})).filter(L=>L.n>4).sort((L,X)=>L.w*8+Math.abs(L.n-7)-X.w*8-Math.abs(X.n-7))[0]||{x:Te[l][0],z:Te[l][1]};H(0,et.x,d.at(et.x,et.z)+.8,et.z);let gt=null;for(let L=0;L<Bt;L+=2){let X=L/Bt*D,U=wt[l][L]-2.6,rt=Te[l][0]+Math.cos(X)*U,lt=Te[l][1]+Math.sin(X)*U,Tt=z(rt,lt).d,ae=Math.abs(Tt-22)+S()*12+(u.some(Ut=>Math.hypot(Ut.x-rt,Ut.z-lt)<2.5)?20:0)+(Math.hypot(rt-et.x,lt-et.z)<34?40:0)+(j(rt,.9,lt)>7?0:80);(!gt||ae<gt.w)&&(gt={x:rt,z:lt,w:ae})}H(1,gt.x,d.at(gt.x,gt.z)+.85,gt.z);let $=A.map(L=>({...L,d:z(L.x,L.z).d})).filter(L=>L.d<40&&j(L.x+L.q*.5,.4,L.z)>7).sort((L,X)=>L.d-X.d)[0];if($)H(2,$.x+$.q*.5,.35,$.z);else{let L=null;for(let X=0;X<260;X++){let U=S()*D,rt=Math.sqrt(S())*100,lt=Te[l][0]+Math.cos(U)*rt,Tt=Te[l][1]+Math.sin(U)*rt;if(Kt(l,lt,Tt)<8||u.some(Ut=>Math.hypot(Ut.x-lt,Ut.z-Tt)<3)||Math.hypot(lt-et.x,Tt-et.z)<26||Math.hypot(lt-gt.x,Tt-gt.z)<26)continue;let ae=d.at(lt,Tt)-(j(lt,d.at(lt,Tt)+.9,Tt)>5?0:20);(!L||ae>L.y)&&(L={x:lt,y:ae,z:Tt})}L.y=d.at(L.x,L.z),H(2,L.x,L.y+.9,L.z)}}function w0(l,d,u,A){let S=ht(l+211),O=["chest","barrel","present","toolbox","cupboard","jar"],z=[],H=Ur.filter(et=>et.L===l).map(et=>et.m.position),j=(et,gt,$)=>!u.some(L=>Math.hypot(L.x-et,L.z-gt)<(L.k===void 0?3:4.2*(L.s||1)))&&!z.some(L=>Math.hypot(L[0]-et,L[1]-gt)<$)&&!H.some(L=>Math.hypot(L.x-et,L.z-gt)<5)&&!Ie.some(L=>L.land===l&&(L.kind==="loop"&&Math.hypot(L.cx-et,L.cz-gt)<15||L.kind==="dead"&&Math.hypot(L.x-et,L.z-gt)<17));for(let et=0;et<1600&&z.length<3;et++){let gt=S()*D,$=Math.sqrt(S())*112,L=Te[l][0]+Math.cos(gt)*$,X=Te[l][1]+Math.sin(gt)*$,U=d.near(L,X);if(U<7||U>(et<1e3?19:30)||Kt(l,L,X)<6||!j(L,X,et<1e3?42:20))continue;z.push([L,X]);let rt=z.length-1,lt=l*3+rt;yi.addBox(lt,O[(l*2+rt*5+(l>>1))%6],L,d.at(L,X)-.05,X,S()*D,1.15,!!ge.gold[lt],ot[l])}}let T0,_f=()=>T0??=Math.min(...[...Array(33).keys()].map(l=>ge.jobs[l]||0)),A0=[[2,2,.85,1.6,"Carry the lamb to its mom!"],[28,4,1,1.6,"Bring the fish to the seal!"],["bucket",6,1.15,1.6,"Bring water to the thirsty camel!"],[9,9,.8,1.7,"Carry the baby penguin to its mom!"],["cheese",14,1,1.7,"Bring the cheese to the mouse!"],["battery",16,1.15,1.6,"Bring the battery to the robot!"],["banana",18,1.25,1.6,"Bring the banana to the monkey!"],["egg",21,1.25,1.8,"Carry the egg to the dinosaur!"],["candy",24,1.15,1.6,"Bring the candy to the gingerbread man!"],[29,29,.75,1.8,"Carry the baby turtle to its mom!"],["bone",32,1.2,1.7,"Bring the bone to the puppy!"]],R0=[["carousel"],["bell"],["fountain","water"],["lamps"],["fireworks"],["rocket"],["cage"],["fountain","lava"],["fountain","choc"],["pinwheel"],["popcorn"]],C0=[["log"],["ball","net"],["rock"],["snow","snowman"],["box","pad","lamps"],["meteor"],["log"],["rock"],["gum","net"],["box","pad","fountain","bubble"],["ball","net"]];function I0(l,d,u){let A=ht(l+307),[S,O]=Te[l],z=[],H=Ur.filter(Ft=>Ft.L===l).map(Ft=>Ft.m.position),j=yi.BOX.filter(Ft=>Ft.g.parent===ot[l]).map(Ft=>Ft.g.position),et=Ie.filter(Ft=>Ft.land===l&&(Ft.kind==="loop"||Ft.kind==="dead")).map(Ft=>Ft.kind==="loop"?[Ft.cx,Ft.cz,17]:[Ft.x+Ft.legs[0].dx*3,Ft.z+Ft.legs[0].dz*3,18]),gt=(Ft,pe,we,Ce=0)=>Kt(l,Ft,pe)>6+we*.5&&d.near(Ft,pe)>we+4.2&&!u.some(xe=>Math.hypot(xe.x-Ft,xe.z-pe)<we+(xe.k===void 0?1.6:2.6*(xe.s||1)))&&!H.some(xe=>Math.hypot(xe.x-Ft,xe.z-pe)<we+2)&&!j.some(xe=>Math.hypot(xe.x-Ft,xe.z-pe)<we+2.4)&&!et.some(xe=>Math.hypot(xe[0]-Ft,xe[1]-pe)<we+xe[2])&&!z.some(xe=>Math.hypot(xe[0]-Ft,xe[1]-pe)<we+xe[2]+Ce),$=()=>{let Ft=A()*D,pe=Math.sqrt(A())*108;return[S+Math.cos(Ft)*pe,O+Math.sin(Ft)*pe]},L=(Ft,pe)=>[Ft,d.at(Ft,pe)-.05,pe],X=(Ft,pe,we)=>{let Ce=d.at(Ft,pe);for(let xe=0;xe<8;xe++)if(Math.abs(d.at(Ft+Math.cos(xe*.785)*we,pe+Math.sin(xe*.785)*we)-Ce)>we*.3)return!1;return!0},U=(Ft,pe)=>{let we=1e9,Ce=[0,1];for(let xe of Xt)if(xe.land===l)for(let Hn=0;Hn<xe.t.p.length;Hn+=4){let Nt=xe.t.p[Hn],it=Math.hypot(Nt.x-Ft,Nt.z-pe);it<we&&(we=it,Ce=[(Nt.x-Ft)/it,(Nt.z-pe)/it])}return Ce},rt=(Ft,pe,we)=>{let Ce=null;for(let xe=0;xe<=1.001;xe+=.1){let Hn=Dn(Ft[0],pe[0],xe),Nt=Dn(Ft[1],pe[1],xe),it=d.at(Hn,Nt);if(!gt(Hn,Nt,we)||Ce!==null&&Math.abs(it-Ce)>.75)return!1;Ce=it}return!0},[lt,Tt,ae,Ut]=C0[l];if(Tt)for(let Ft=0;Ft<5e3;Ft++){let pe=$(),we=A()*D,Ce=13+A()*5,xe=[pe[0]+Math.cos(we)*Ce,pe[1]+Math.sin(we)*Ce],Hn=d.near(pe[0],pe[1]),Nt=Ft>3e3?1.6:2.1;if(Hn>30||!gt(...xe,3.4)||!rt(pe,xe,Nt)||Math.abs(d.at(...pe)-d.at(...xe))>2.2||!X(...xe,2.6))continue;let it;if(ae){for(let It=0;It<24&&!it;It++){let Zt=A()*D,vt=[xe[0]+Math.cos(Zt)*9.5,xe[1]+Math.sin(Zt)*9.5];gt(...vt,ae==="lamps"?4.6:3.4)&&Math.hypot(vt[0]-pe[0],vt[1]-pe[1])>9&&(it=vt)}if(!it)continue;z.push([...it,4.5]);let[_e,ne]=[xe[0]-it[0],xe[1]-it[1]];it=[ae,L(...it),Math.atan2(_e,ne),1.15,Ut]}z.push([...pe,5],[...xe,5],[(pe[0]+xe[0])/2,(pe[1]+xe[1])/2,5]),yi.addPush(l*3+2,{what:lt,goal:Tt,r:lt==="ball"||lt==="gum"?1.7:1.6,p:L(...pe),to:L(...xe),m:it},ot[l]);break}else{let Ft=[];for(let tt of Xt)if(tt.land===l&&(tt.kind==="ring"||tt.kind==="dead")&&tt.len>18){let $t=tt.t.p,ye=tt.len/tt.t.n,Ne=Math.ceil(8.5/ye);for(let ve=Ne;ve<$t.length-Ne-(tt.kind==="dead"?Math.ceil(9/ye):0);ve+=2){if(l===la.land&&Math.hypot($t[ve].x-la.x,$t[ve].z-la.z)<52)continue;let en=0;for(let Ze of[1,-1]){let rn=$t[ve-1],Kn=$t[ve+1],Gi=Math.hypot(Kn.x-rn.x,Kn.z-rn.z),ps=-(Kn.z-rn.z)/Gi*Ze,wi=(Kn.x-rn.x)/Gi*Ze;!u.some(es=>Math.hypot(es.x-$t[ve].x-ps*6,es.z-$t[ve].z-wi*6)<4.4)&&d.near($t[ve].x+ps*6.6,$t[ve].z+wi*6.6)>5.4&&Math.abs(d.at($t[ve].x+ps*6,$t[ve].z+wi*6)-$t[ve].y)<1.2&&en++}Math.abs($t[ve].y)<.2&&en&&Ft.push([tt,ve,en,(tt.kind==="ring"?0:.8)+A()*.6-en])}}Ft.sort((tt,$t)=>tt[3]-$t[3]);let[pe,we]=Ft[0],Ce=pe.t.p,xe=[],Hn=pe.len/pe.t.n,Nt=Math.ceil(16/Hn);for(let tt=Math.max(1,we-Nt);tt<Math.min(Ce.length-1,we+Nt);tt+=2){let $t=Ce[tt-1],ye=Ce[tt+1],Ne=Math.hypot(ye.x-$t.x,ye.z-$t.z);xe.push([Ce[tt].x,Ce[tt].z,-(ye.z-$t.z)/Ne,(ye.x-$t.x)/Ne])}let it=Ce[we-1],_e=Ce[we+1],ne=Math.hypot(_e.x-it.x,_e.z-it.z),It=-(_e.z-it.z)/ne,Zt=(_e.x-it.x)/ne,vt=u.some(tt=>Math.hypot(tt.x-Ce[we].x-It*6,tt.z-Ce[we].z-Zt*6)<4.4)||d.near(Ce[we].x+It*6.6,Ce[we].z+Zt*6.6)<5.4?-1:1;z.push([Ce[we].x,Ce[we].z,9]),yi.addPush(l*3+2,{what:lt,r:lt==="log"?1.15:1.6,p:[Ce[we].x,Ce[we].y+.5,Ce[we].z],ry:Math.atan2(_e.x-it.x,_e.z-it.z)+.3,pts:xe,rest:L(Ce[we].x+It*vt*6.6,Ce[we].z+Zt*vt*6.6)},ot[l])}let[kt,de]=R0[l];for(let Ft=0;Ft<5e3;Ft++){let pe=$(),we=Ft<3e3?5:4,[Ce,xe]=U(...pe),Hn=[pe[0]+Ce*7.4,pe[1]+xe*7.4];if(!(d.near(...pe)>(Ft<2500?26:40)||!gt(...pe,we,6)||!gt(...Hn,1.6)||!X(...pe,3.4))){z.push([...pe,6],[...Hn,3]),yi.addLever(l*3+1,{p:L(Hn[0]+xe*2.4,Hn[1]-Ce*2.4),ry:Math.atan2(Ce,xe),m:[kt,L(...pe),Math.atan2(Ce,xe),1.25,de]},ot[l]);break}}let[Se,Fe,He,fe,qe]=A0[l];for(let Ft=0;Ft<6e3;Ft++){let pe=$(),we=$(),Ce=Math.hypot(pe[0]-we[0],pe[1]-we[1]),xe=Ft<4e3?0:14;if(!(Ce<24-xe||Ce>58+xe||d.near(...pe)>17+xe||d.near(...we)>24+xe||!gt(...pe,2.2,Ft<3e3?8:1)||!gt(...we,3.4,4))){yi.addCarry(l*3,{item:Se,who:Fe,s:He,gs:fe,say:qe,p:L(...pe),to:L(...we),at:(Hn,Nt)=>d.at(Hn,Nt)-.05},ot[l]);break}}}function dd(l,d){let u=null,A=innerWidth,S=innerHeight;for(let z of Ur){if(!z.m.visible||z.t||z.near<=0||(bn.copy(z.m.position).project(nn),bn.z>1))continue;let H=Math.hypot((bn.x+1)/2*A-l,(1-bn.y)/2*S-d);H<Math.max(44,1.6*S/z.near)&&(!u||H<u.d)&&(u={o:z,d:H})}if(!u)return!1;u.o.t=.001,sa.add(u.o.i),Pe("good"),ge.bonus=(ge.bonus||0)+10,fr(),us();let O=[0,1,2].filter(z=>sa.has(u.o.L*3+z)).length;return oi(O===3?"All 3 golden whistles! +10":"A golden whistle! "+O+" of 3 +10","big",3.4,!0),_o(u.o.m.position),Pe("whistle",u.o.i),lr=!0,!0}function pd(l){let d=nn.position;for(let u of Ur){if(!u.m.visible)continue;let A=u.m.position.distanceTo(d);if(u.near=A<62?A:0,u.t){u.t+=l,u.m.position.y=u.y+u.t*9,u.m.rotation.y+=l*14,u.m.scale.setScalar(Math.max(.01,1+u.t*1.4-Math.max(0,u.t-.55)*5)),u.t>1&&(u.m.visible=!1);continue}if(!u.near){u.s.visible=!1;continue}let S=(qn*.42+u.i*.37)%1,O=Pn?.5:S<.22?Math.sin(S/.22*Math.PI):0;u.s.visible=O>.02,u.m.rotation.z=Pn?0:S<.3?Math.sin(S*62)*.16:0,u.s.scale.setScalar(Math.max(.01,O*1.5)),u.s.quaternion.copy(u.m.quaternion).invert().multiply(nn.quaternion)}}let ge={places:{},friends:{},stars:{},edges:{},lands:{0:1},seen:{},off:{},happy:{},gold:{},jobs:{}},md=()=>yi.on?yi.p:fi[0][0].position,us=()=>Pe("save",JSON.parse(JSON.stringify(ge)));for(let[l,d]of Object.entries(Pe("load")||{}))l in ge&&d&&typeof d=="object"?ge[l]={...ge[l],...d}:l==="bonus"&&(ge.bonus=+d||0);let ra=l=>Object.keys(l).length;_t=h;let ho=bt[t.kind]?t.kind:0,Fr=bt[ho],fi=[[Qt(ho,t.color||St[0]),0],[re(ho,t.color||St[0]),4]],aa=[2.25,1.3],fo=3.9,P0=["#2f77b8","#ffc814","#3a9a4c","#f26a1b","#7a3aa3","#e8639a","#19a7a0","#d3203a","#8bbf3a","#5b6fd6","#c98a4e"],Es=11.45,ui=[],Hs=[2,18,20,17,10,6,0,7,12,3,5],L0=l=>Gn[l>>1][l%2],kl=()=>ui.filter(l=>l.L!==null&&!l.gone).map(l=>l.L),gd=l=>Object.keys(ge.off).filter(d=>ge.off[d]===l+1).map(Number),N0=l=>[-1,1].flatMap(d=>[-1.02,1.02].map(u=>Ge.clone().translate(u,.5,d*l*.62)));function uo(l,d){let A=ui.find(S=>S.L===null&&!S.gone);if(!A){let S=[0,1,2,3,4,5,6,7,8,9,10].find(O=>!ui.some(z=>z.k===O));A={k:S,v:P([...Le(P0[S],3.4),...N0(1.7)]),o:7.5+fo*ui.length,L:null,pop:d?1:0},h.add(A.v),ui.push(A)}return l!==null&&(A.L=l,A.m=P(Z(De[l])),A.m.scale.setScalar(1.05),A.m.position.set(0,1.02,0),A.v.add(A.m),d&&(A.hop=1)),yf(),A}let Hl=()=>ui.filter(l=>!l.gone),yf=()=>{Es=2.25+7.5+fo*(Math.max(1,Hl().length)-1)+1.7,sn.length&&Mf()},Bn=(()=>{let l=0,d=0,u=0,A=0,S=1,O=0,z=null,H=0,j=0,et=0,gt=0,$=[0,0,0],L=r("fast"),X=document.createElement("button"),U=document.createElement("div"),rt=document.createElement("style");rt.textContent="#fast{position:relative;overflow:visible;background:linear-gradient(to top,#ff6a1f var(--f,0%),var(--signal) var(--f,0%))!important}#fast i{position:absolute;left:50%;bottom:100%;translate:-50% 0;display:flex;gap:2px;padding-bottom:6px;pointer-events:none}#fast i b{box-sizing:border-box;width:13px;height:13px;border-radius:50%;background:#fff;border:2px solid #2a1520}#fast i b.on{background:#ff6a1f;box-shadow:0 0 0 1px #fff}#bot div:has(>#jump){position:relative}#jump{position:absolute;right:0;bottom:calc(100% + 16px);background:#5fdc78;color:#12351c}#spl{position:fixed;inset:-20%;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 0deg,#fff 0 .5deg,transparent .9deg 5deg,#fff 5.300deg 5.600deg,transparent 6deg 13deg);-webkit-mask:radial-gradient(closest-side,transparent 52%,#000 96%);mask:radial-gradient(closest-side,transparent 52%,#000 96%)}",X.className="rb",X.id="jump",X.hidden=!0,X.innerHTML='<svg viewBox="0 0 24 24"><path d="m12 2 8 9h-5v4H9v-4H4z"/><path d="M7 17h10v2H7zm1 3.500h8v2H8z"/></svg>Jump',L.before(X),n.append(rt),r("c").after(U),U.id="spl";let lt=document.createElement("i");L.append(lt);let Tt=()=>5+$[0],ae=()=>{lt.childElementCount!==Tt()&&(lt.innerHTML="<b></b>".repeat(Tt())),[...lt.children].forEach((kt,de)=>kt.classList.toggle("on",de<Math.ceil(l-.01))),L.style.setProperty("--f",Math.round(l/Tt()*100)+"%")};return{up:$,get n(){return l},set n(kt){l=kt},get lv(){return d},get air(){return O},most:Tt,set(kt){for(let de=0;de<3;de++)$[de]=Math.max(0,Math.min(3,Math.round(+kt?.[de]||0)));X.hidden=!$[2],l=Math.min(l,Tt()),ae()},tap(){return l=Math.min(Tt(),Math.floor(l+.999)+1),Pe("air","bandpass",320+l*70,.7,.035+l*.006,.04,.1,.3),ae(),3.2},boost(kt){return l=Math.max(l,kt),ae(),3.2},v(kt,de,Se,Fe,He){return!Se||de===0?l=0:de<0&&l>0&&(l=Math.max(0,l-kt*1.05)),Se?Fe*(1+.11*$[0])+l*He*(1+.07*$[0]):0},brake:kt=>13+Math.max(0,kt-12)*.75,pull:(kt,de,Se)=>{let Fe=Se+[0,1.45,2.6,4][$[1]]*Se;return kt*kt+de*de<Fe*Fe},lift:()=>$[1]*2.5,fly(kt,de){if($[1])for(let Se=0;Se<3;Se++){let Fe=.34+Se*.07;Ts(kt.x,kt.y,kt.z,(de.x-kt.x)/Fe,(de.y+2-kt.y)/Fe,(de.z-kt.z)/Fe,Se?"#7fd8ff":"#ffd23f",Fe,.8-Se*.15,0)}},jump(kt){return!$[2]||A>0?!1:(S=.75+$[2]*.16,A=S,O=1.1+$[2]*1.15,Pe("strike",220,.05,.3,0,"wood"),Pe("strike",330,.05,.3,.07,"wood"),!0)},get dy(){return gt},get up2(){return A>0},after(kt,de,Se,Fe=1){et+=kt,d+=(Math.max(0,Math.min(1,(Se-13*Fe**.5)/24))-d)*(1-Math.exp(-kt*4));let He=A;if(gt=0,A>0){A-=kt;let Ft=S-A;if(de.forEach((pe,we)=>{let Ce=(Ft-we*.05)/(S-de.length*.05);if(Ce>0&&Ce<1){let xe=Math.sin(Ce*Math.PI)*O*Fe;pe.position.y+=xe,we||(gt=xe),(pe.ups||we<1)&&pe.rotateX(-Math.cos(Ce*Math.PI)*.2)}}),A<=0&&He>0){Pe("clunk");let pe=de[0].position;for(let we=0;we<10;we++)Ts(pe.x+(f()-.5)*3,pe.y+.4,pe.z+(f()-.5)*3,(f()-.5)*7,1+f()*2,(f()-.5)*7,"#e9dcc4",.6,.55,3)}}for(let Ft of de)ln(Ft,et,kt,Se);z||(z=new Nn,z.F=[Jt(.42,2.3,-.5,1.1,0,-m),Jt(.42,2.3,.5,1.1,0,-m)],z.add(...z.F),h.add(z));let fe=Math.max(0,l-1.6)/Math.max(1,Tt()-1.6),qe=de.filter(Ft=>Ft.visible).at(-1);z.visible=fe>0&&!!qe&&Se>3,z.visible&&(z.position.copy(qe.position),z.quaternion.copy(qe.quaternion),z.scale.setScalar(Fe),z.translateZ(-((qe.userData.half||1.7)+.25)*Fe),We(z.F,et,.35+fe*.95),!Pn&&f()<fe*.5&&Ts(z.position.x,z.position.y+1.1*Fe,z.position.z,(f()-.5)*3,1+f()*2,(f()-.5)*3,f()<.5?"#ffb02e":"#ff6a1f",.5,.35,0)),(et*8|0)!==((et-kt)*8|0)&&ae(),U.style.opacity=Pn?0:(d*.42).toFixed(2),d>.02&&!Pn&&(et*14|0)!==((et-kt)*14|0)&&(U.style.transform=`rotate(${f()*360|0}deg)`)},cam(){let kt=nn.fov===j?nn.fov-H:nn.fov;H=Pn?0:d*15,nn.fov=j=kt+H,nn.updateProjectionMatrix()},btn:X}})();Bn.set([t.up?.engine*3,t.up?.magnet*3,t.up?.springs*3]),Ue(fi[0][0],Bn.up,ho),Bn.btn.onclick=()=>{ei==="ride"&&!_i&&Bn.jump()};let sn=[],_n=0,Tn=0,ai=0,oa=0,Oi=null,kn=null,ke=null,ei="ride",Ii=0,qn=0,po=0,yn=null,Iv=null,la=Ie.find(l=>l.land===0&&l.kind==="junction"),mo=(l,d)=>{let u=d?[...l.t.p].reverse():l.t.p;sn.push({p:u,len:l.len,n:l.t.n,e:l,dir:d}),sn.length>26&&sn.shift(),ge.edges[l.id]||(ge.edges[l.id]=1,lr=!0);let A=Ie[d?l.a:l.b];ge.seen[A.id]=1,O0(l,d),Oi=null,kn=null},xd=()=>{let l=sn[sn.length-1];return l.e?{n:Ie[l.dir?l.e.a:l.e.b],l:l.dir?l.e.la:l.e.lb}:null},lr=!0,ws=(l,d)=>{let u=sn.length-1;for(;l<0&&u>0;)u--,l+=sn[u].len;let A=sn[u],S=gn(l/A.len,0,1)*A.n,O=Math.min(A.n-1,Math.floor(S)),z=A.p[O],H=A.p[O+1];return d.lerpVectors(z,H,S-O)},bn=a(),Jn=a(),Qi=a(),Or=a(0,0,1);function _d(){D0(vf),Bn.after(vf,[fi[0][0],fi[1][0],...ui.map(l=>l.v)],Tn)}let vf=0;function Mf(){let l=_n;for(let d=0;d<sn.length-1;d++)l+=sn[d].len;for(let d=0;d<24&&l<Es+4;d++){let u=sn[0],A;if(u.e){let S=Ie[u.dir?u.e.b:u.e.a],O=u.dir?u.e.lb:u.e.la,z=S.kind==="dead"?[]:Lt(S,O).map(et=>et.leg),H=z.find(et=>Xt[S.legs[et].edge].kind==="ring")??z.find(et=>Xt[S.legs[et].edge].kind!=="dead")??z[0];if(H===void 0)break;let j=I(S,H,O);A={p:j.p,len:j.len,n:j.n,arc:1,next:u.e.id,from:S,o:O,in:H}}else{let S=Xt[u.from.legs[u.in].edge],O=S.b===u.from.id&&S.lb===u.in?0:1;A={p:O?[...S.t.p].reverse():S.t.p,len:S.len,n:S.t.n,e:S,dir:O}}sn.unshift(A),l+=A.len}}let Pv=a(),Lv=a(),Nv=new Ni,Dv=a(0,1,0);function D0(l){let d=[...fi.map(([S,O],z)=>({v:S,d:aa[0]+O,h:aa[z],fly:11-z})),...ui.map(S=>({v:S.v,d:aa[0]+S.o,h:1.7,c:S,fly:2.4}))],u=ke&&ke.long&&ke.f||0,A=0;for(let S of ui){if(S.gone)continue;let O=7.5+fo*A++;S.o+=(O-S.o)*Math.min(1,l*3)}if(d.forEach((S,O)=>{let z=S.d;if(u){let j=gn(u*1.25-(S.c?Math.min(O,8)*.03:0),0,1),et=j*j*(3-2*j);S.e=et,z=Dn(z,S.c?z-(aa[0]+7.5-1.7):Es-z,et)}if(ws(_n-z+S.h*.6,bn),ws(_n-z-S.h*.6,Jn),ke&&!ke.long)for(let j of[bn,Jn]){let et=ke.c,gt=j.x-et.x,$=j.z-et.z,L=ke.a;j.set(et.x+gt*Math.cos(L)+$*Math.sin(L),j.y,et.z-gt*Math.sin(L)+$*Math.cos(L))}let H=S.v;if(H.position.addVectors(bn,Jn).multiplyScalar(.5),H.position.y+=Y-.06,Qi.copy(bn),Qi.y=H.position.y+(bn.y-Jn.y)*.5,H.lookAt(Qi),O||Or.subVectors(bn,Jn).normalize(),u&&(H.position.y+=Math.sin(S.e*Math.PI)*S.fly,H.rotateY(S.e*Math.PI)),H.wheels)for(let j of H.wheels)j.rotation.x+=Tn*l*2;if(S.c){let j=S.c;j.pop>0&&(j.pop=Math.max(0,j.pop-l*1.6)),j.gone&&(j.gone+=l*2.2),H.scale.setScalar(Math.max(.01,j.gone?1-Math.min(1,j.gone-1):1-j.pop**2*(1+Math.sin(j.pop*9)*.2))),j.m&&(j.hop>0&&(j.hop=Math.max(0,j.hop-l*1.3)),j.m.position.y=1.02+(Pn?0:Math.sin(j.hop*Math.PI||0)*2.2+Math.abs(Math.sin(qn*3+j.k*1.7))*.1*Math.min(1,Tn/6)))}}),ui.some(S=>S.gone>=2)){for(let S of ui)S.gone>=2&&(h.remove(S.v),S.v.geometry.dispose());ui=ui.filter(S=>!(S.gone>=2)),yf()}}function U0(){let l=sn.length-1,d=_n-Es;for(;d<0&&l>0;)l--,d+=sn[l].len;d=Math.max(0,d),sn=sn.slice(l).reverse().map(u=>({...u,p:[...u.p].reverse(),...u.e?{dir:1-u.dir}:{in:u.o,o:u.in,next:u.from.legs[u.in].edge}})),_n=sn[sn.length-1].len-d,Hl().forEach((u,A,S)=>u.o=7.5+fo*(S.length-1-A)),ui.reverse(),Oi=null,kn=null,Mf()}let yd={logs:["stop","Logs on the track! Stop!","Tap the logs!",()=>Ot(Ht.logs?Ke("logs"):Et.rock(),1)],rocks:["stop","Rocks on the track! Stop!","Tap the rocks!",()=>[...Et.rock("#8f979f"),...Ot(Et.rock("#aab0b8"),.8,-1.6,0,1.4)]],drift:["stop","Deep snow ahead! Stop!","Tap the snow!",()=>[[-1.6,0,1.6],[.2,.6,2],[1.9,-.2,1.5],[.4,-1.4,1.5]].map(([l,d,u])=>o(T(u),"#ffffff",l,u*.55,d))],canes:["stop","Candy canes on the track! Stop!","Tap the candy!",()=>[...Et.cane().map(l=>l.clone().rotateZ(1.4).translate(2.6,.7,0)),...Et.cane().map(l=>l.clone().rotateZ(1.45).translate(2.4,1.5,1))]],bridge:["stop","The bridge is broken! Stop!","Tap to mend it!",()=>[o(x(4.4,.5,.5,.1),"#d8342b",0,1.6,0),o(x(4.4,.5,.52,.1),"#ffffff",0,2.3,0),o(x(.4,3,.4,.05),"#5a3a20",-1.9,1.5,0),o(x(.4,3,.4,.05),"#5a3a20",1.9,1.5,0),o(T(.4),"#ffb300",-1.9,3.2,0),o(T(.4),"#ffb300",1.9,3.2,0)]],meteor:["stop","Space rocks! Stop!","Tap the space rocks!",()=>[...Ot(Et.rock("#7a5fa8"),1.1),o(T(.5),"#ff8a2a",1,2.2,.4)]],jam:["stop","A car on the track! Stop!","Tap to push it!",()=>Ot(Et.car("#ffd23f"),1.25)],sheep:["toot","A sheep on the track! Blow the whistle!","",()=>Ot(Z(2),1.5)],trex:["toot","A dinosaur! Blow the whistle!","",()=>Et.dino("#e0633a","#ffd23f")],octopus:["toot","A giant octopus! Blow the whistle!","",()=>Ot(Z(27),2.6)],ufo:["toot","A flying saucer! Blow the whistle!","",()=>[o(T(1.5),"#9fdcf3",0,3.6,0),o(T(3),"#b8c4cf",0,3,0,0,0,0,1,.28,1),...[0,1,2,3,4,5].map(l=>o(T(.3),l%2?"#ffd23f":"#e2382c",Math.cos(l*1.047)*2.6,3,Math.sin(l*1.047)*2.6))]],boulder:["run","A giant boulder! Go fast!","",()=>[o(Ye(3,1),"#b9743f",0,0,0),o(Ye(2.6,1),"#a5632f",.7,.5,.3)]],snowball:["run","A giant snowball! Go fast!","",()=>[o(T(3.1),"#ffffff",0,0,0),o(T(.5),"#cfe0ea",2.6,1,1),o(T(.6),"#cfe0ea",-1,2.6,-1)]],gumball:["run","A giant gumball! Go fast!","",()=>[o(T(3),"#ff5f9e",0,0,0),o(Vt(2.7,.45),"#ffffff",0,0,0)]]},bf={},F0=l=>{if(!bf[l]){let d=P(yd[l][3]());d.visible=!1;let u=new Nn;u.add(d),u.m=d,h.add(u),bf[l]=u}return bf[l]};function O0(l,d){if(yn&&(yn.stage==="chase"&&ca("You got away!"),yn.g.m.visible=!1,yn=null,r("tap").hidden=!0),cr(),l.kind!=="link")return;let[u,...A]=yd[l.hazard];if(l.times=(l.times||0)+1,l.times>1&&f()<.35)return;let S=F0(l.hazard);yn={kind:u,name:l.hazard,g:S,stage:"wait",warn:A[0],tap:A[1],d:l.len*(u==="run"?.18:.62),hits:0,t:0,seg:sn[sn.length-1],brave:!0},S.scale.setScalar(1),S.rotation.set(0,0,0),S.m.rotation.set(0,0,0),u!=="run"&&(ws(yn.d,bn),ws(yn.d+1,Jn),S.position.copy(bn),S.position.y+=Y,S.lookAt(Jn.x,S.position.y,Jn.z),u==="toot"&&yn.name!=="ufo"&&S.rotateY(Math.PI),S.m.visible=!0)}function B0(l){let d=yn;if(!d)return;if(sn[sn.length-1]!==d.seg){d.stage==="chase"&&ca("You got away!"),d.g.m.visible=!1,yn=null,cr(),r("tap").hidden=!0;return}let u=d.d-_n;if(d.t+=l,d.kind==="run"){if(d.stage==="wait"&&_n>d.d&&(d.stage="chase",d.b=_n-Es-22.5,oi(d.warn,"danger",3),d.g.m.visible=!0,r("flash").hidden=!1,r("fast").classList.add("hot")),d.stage==="chase"){let A=Math.min(16.5,8+d.t*4);d.b+=(ei==="ride"?A:0)*l,ws(d.b,bn),d.g.position.copy(bn),d.g.position.y+=3.3,ws(d.b+1,Jn),d.g.lookAt(Jn.x,d.g.position.y,Jn.z),d.g.m.rotation.x+=A*l/3,(bs-=l)<0&&(bs=.45,Pe("air","lowpass",150,.6,.06,.12,.3,.25));let S=_n-Es-3;d.b>S?(d.brave=!1,d.stage="gone",d.g.m.visible=!1,Xl(bn,d.name==="snowball"?"#ffffff":d.name==="gumball"?"#ff8fc0":"#b9743f"),go=1.4,ai=1,Pe("clunk"),oi("Bump! What a push!","",2),cr()):(_n>d.seg.len-12||d.t>11&&d.d-d.b>30)&&(d.stage="gone",d.g.m.visible=!1,Xl(d.g.position,"#ffffff"),cr(),ca("You got away!"))}return}if(d.stage==="wait"&&!_i&&u<58+Tn*1.1&&u>0&&(d.stage="warn",Bn.up[2]<3&&(Bn.n=Math.min(Bn.n,1)),Bn.up[2]&&Bn.btn.classList.add("hot"),oi(d.warn,"danger",6),r("flash").hidden=!1,(d.kind==="toot"?r("toot"):r("go")).classList.add("hot")),d.again>0&&d.stage==="warn"&&(d.again-=l)<=0&&oi("Blow the whistle!","danger",5),d.stage==="warn"&&(!Pn&&d.kind==="toot"&&(d.g.m.position.y=Math.abs(Math.sin(qn*5))*.6),Bn.up[2]>2&&u<9+Tn*.22&&Tn>2&&!Bn.up2&&Bn.jump(1),u<aa[0]*.4+3.2&&Tn>.4&&Bn.up2?(d.stage="over",cr(),ca("Boing! Right over it!")):u<aa[0]*.4+3.2&&Tn>.4?z0(d):d.kind==="stop"&&Tn<.3&&u<57&&(d.stage="tap",cr(),vd(d.tap))),d.stage==="flee"){d.f+=l;let A=d.f;d.name==="ufo"?d.g.position.y+=l*(8+A*20):d.name==="octopus"?d.g.position.y-=l*5:(d.g.position.addScaledVector(d.away,l*11),d.g.position.y=Math.max(0,d.g.position.y-l*2)*1+(Pn?0:Math.abs(Math.sin(A*12))*.25)),A>2.4&&(d.g.m.visible=!1,d.stage="gone")}d.stage==="clear"&&(d.f+=l,d.g.scale.setScalar(Math.max(.01,1-d.f*2.2)),d.g.rotation.y+=l*6,d.f>.45&&(d.g.m.visible=!1,d.stage="gone"))}let Sf=l=>Math.max(0,Math.min(1,+t.up?.[l]||0)),Ef={engine:Sf("engine"),magnet:Sf("magnet"),springs:Sf("springs")},go=0,cr=()=>{r("flash").hidden=!0;for(let l of["toot","go","fast","jump"])r(l).classList.remove("hot")};function z0(l){l.brave=!1,Tn=-7+4.5*Ef.springs,Br=.9-.45*Ef.springs,ai=0,xo=.5*(1-.7*Ef.springs),Pe("clunk"),ws(l.d,bn),bn.y+=2,Xl(bn,"#ffd23f"),oi("Bonk! No harm done.","",2.2),l.kind==="stop"?(l.stage="tap",cr(),vd(l.tap)):l.again=2.3,ts()}let Br=0,xo=0;function vd(l){let d=r("tap");d.textContent=l,d.hidden=!1}function wf(){let l=yn;!l||l.stage!=="tap"||(l.hits++,Pe("knock"),Xl(l.g.position,"#d9c7a8"),l.g.scale.setScalar(1-l.hits*.2),l.hits>=3&&(l.stage="clear",l.f=0,r("tap").hidden=!0,ca("All clear! Press Go!"),r("go").classList.add("hot")))}function ca(l){Pe("good");let d=yn?.brave?5:2;ge.bonus=(ge.bonus||0)+d,oi(l+" +"+d,"big",2.4),fr(),us()}function Gl(){Pe("toot",2),Tf(6);let l=yn;if(l&&l.kind==="toot"&&l.stage==="warn"||l&&l.kind==="toot"&&l.stage==="wait"&&l.d-_n<70){l.stage="flee",l.f=0;let d=l.g.rotation;ws(l.d+1,bn),ws(l.d,Jn);let u=bn.x-Jn.x,A=bn.z-Jn.z;l.away=a(A,0,-u).normalize(),l.name!=="octopus"&&l.name!=="ufo"&&l.g.lookAt(l.g.position.x+l.away.x,l.g.position.y,l.g.position.z+l.away.z),Pe("cry",{sheep:"Sheep",trex:"T. rex",octopus:"Octopus",ufo:"Alien"}[l.name]),cr(),ca({sheep:"Thank you, sheep!",trex:"It ran away!",octopus:"Bye bye, octopus!",ufo:"Bye bye, aliens!"}[l.name])}}let Vl=90,hr=new Qs(T(.5,8),new Yn({roughness:1,transparent:!0,opacity:.9}),Vl),Md=[...Array(Vl)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),Wl=0;hr.frustumCulled=!1,h.add(hr);for(let l=0;l<Vl;l++)hr.setColorAt(l,new Oe("#fff"));let bd=new Oe,Ts=(l,d,u,A,S,O,z,H,j,et)=>{let gt=Md[Wl];Object.assign(gt,{x:l,y:d,z:u,vx:A,vy:S,vz:O,l:H,m:H,s:j,g:et}),hr.setColorAt(Wl,bd.set(z)),hr.instanceColor.needsUpdate=!0,Wl=(Wl+1)%Vl},Xl=(l,d)=>{for(let u=0;u<16;u++){let A=u*2.4;Ts(l.x,l.y+1,l.z,Math.cos(A)*(4+u%4),6+u%5,Math.sin(A)*(4+u%4),u%3?d:"#ffffff",1,.9,14)}},Tf=l=>{let d=fi[0][0];if(Fr[1]){Fr[1]===1&&(l=Math.ceil(l/3));for(let u=0;u<l;u++)bn.set(0,Fr[3],Fr[2]).applyMatrix4(d.matrixWorld),Ts(bn.x,bn.y,bn.z,(f()-.5)*1.5,3+f()*2,(f()-.5)*1.5,Fr[1]===1?"#c9ced4":"#ffffff",1.3,(Fr[1]===1?.45:.7)+f()*.5,-.5)}},_o=l=>{for(let d=0;d<44;d++)Ts(l.x+(f()-.5)*5,l.y+4,l.z+(f()-.5)*5,(f()-.5)*13,7+f()*8,(f()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][d%5],1.9,.62,11)},Af=0;function oi(l,d="",u=2.6,A){A||Xi(l.replace(/ \+\d+$/,""));let S=r("say");S.textContent=l,S.className=d,S.hidden=!1,Af=u}let k0='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',H0='<svg viewBox="0 0 24 24" style="fill:#d8342b;stroke:none"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/></svg>',G0='<svg viewBox="0 0 24 24" style="fill:#8a5a2b;stroke:none"><circle cx="6" cy="9" r="2.300"/><circle cx="10" cy="5.500" r="2.400"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="18.500" cy="9" r="2.300"/><path d="M12 10.500c-3 0-6 3.600-6 6.500 0 2 1.500 3 3.200 3 1 0 1.900-.5 2.800-.5s1.800.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.500-6-6.500z"/></svg>';function fr(){r("found").innerHTML=H0+ra(ge.places)+" of 22",r("pals").innerHTML=G0+ra(ge.friends)+" of 11",r("stars").innerHTML=k0+(ra(ge.stars)+(ge.bonus||0))}function ts(){let l=r("go");l.className="rb"+(ai?" stop":""),l.innerHTML=ai?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'}function V0(l,d){let u=Xt[l.legs[d].edge];if(u.kind==="link"){let A=jt[u.link],S=A[0]===l.land?A[1]:A[0];return ge.lands[S]?Vn[S]:"New land?"}return u.kind==="spoke"?ge.places[u.place]?Gn[l.land][u.place%2]:"???":u.kind==="dead"?ge.friends[l.land]?"Dead end":"???":ge.edges[u.id]?"":"New track"}let yo=["#2f74d0","#ff8a2a"].map(l=>{let d=new Ai([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(S=>new Gt(...S))),u=new En(new Vi(d,{depth:.3,bevelEnabled:!1}),new Yn({color:l,emissive:l,emissiveIntensity:.6}));u.geometry.rotateX(m);let A=new Nn;return A.add(u),A.visible=!1,h.add(A),A});function W0(){let l=r("fork");if(!kn||yn&&["warn","tap","clear","chase"].includes(yn.stage)){l.hidden=!0,yo.forEach(d=>d.visible=!1);return}(l.hidden||l.k!==kn.n.id+"/"+kn.l)&&(l.hidden=!1,l.k=kn.n.id+"/"+kn.l,["L","R"].forEach((d,u)=>{let A=V0(kn.n,kn.w[u].leg);r(d).lastElementChild.textContent=A,r(d).setAttribute("aria-label",(u?"Right":"Left")+(A?", "+A:""));let S=kn.n.legs[kn.w[u].leg],O=yo[u];O.position.set(kn.n.x+S.dx*9,1.1,kn.n.z+S.dz*9),O.rotation.y=Math.atan2(S.dx,S.dz),O.visible=!0})),r("L").className=Oi===null?"":Oi===0?"on":"off",r("R").className=Oi===null?"":Oi===1?"on":"off",yo.forEach((d,u)=>{let A=Oi===null?1+(Pn?0:Math.sin(qn*6)*.12):Oi===u?1.35:.55;d.scale.setScalar(A)})}let vo=l=>{kn&&(Oi=l,ei==="ride"&&!ai&&!yn&&(ai=1,ts()))},X0=wt.map((l,d)=>{let u=new Path2D;return l.forEach((A,S)=>{let O=S/Bt*D;u.lineTo(Te[d][0]+Math.cos(O)*A,Te[d][1]+Math.sin(O)*A)}),u.closePath(),u});function Sd(l,d){let u=l.getContext("2d"),A=-484,S=452,O=-526,z=306,H=l.width,j=l.height,et=d?Math.min(H/(S-A),j/(z-O)):H/250,gt=fi[0][0].position;u.setTransform(1,0,0,1,0,0),u.fillStyle="#3b9fd6",u.fillRect(0,0,H,j),d?u.setTransform(et,0,0,et,H/2-(A+S)/2*et,j/2-(O+z)/2*et):u.setTransform(et,0,0,et,H/2-gt.x*et,j/2-gt.z*et),Te.forEach(([L,X],U)=>{let rt=X0[U];ge.lands[U]&&(u.lineJoin="round",u.lineWidth=17,u.strokeStyle="#6cc3e2",u.stroke(rt),u.lineWidth=7,u.strokeStyle=ii[U],u.stroke(rt)),u.fillStyle=ge.lands[U]?Nr[U]:"#7fb9da",u.fill(rt),ge.lands[U]||(u.fillStyle="#ffffffcc",u.font='800 90px "Baloo 2","Trebuchet MS",sans-serif',u.textAlign="center",u.textBaseline="middle",u.fillText("?",L,X+6))}),u.lineCap="round",u.lineJoin="round";let $=(L,X,U,rt)=>{u.setLineDash(rt||[]),u.lineWidth=X,u.strokeStyle=U,u.beginPath(),L.forEach((lt,Tt)=>{Tt%6&&Tt<L.length-1||u.lineTo(lt.x,lt.z)}),u.stroke(),u.setLineDash([])};for(let L of Xt)if(ge.edges[L.id])$(L.t.p,9,"#6b431d"),$(L.t.p,5,"#f6dcae");else for(let[X,U,rt]of[[L.a,L.la,0],[L.b,L.lb,1]])if(ge.seen[X]&&Ie[X].kind!=="dead"){let lt=rt?[...L.t.p].reverse():L.t.p;$(lt.slice(0,Math.min(lt.length,L.kind==="link"?50:34)),6,"#fff",[1,11])}for(let L of Ie)ge.seen[L.id]&&L.kind!=="dead"&&(u.fillStyle="#6b431d",u.beginPath(),u.arc(L.x,L.z,7,0,7),u.fill(),u.fillStyle="#f6dcae",u.beginPath(),u.arc(L.x,L.z,4.5,0,7),u.fill());for(let L of Ie){let X=L.kind==="loop",U=X?ge.places[L.place]:L.kind==="dead"?ge.friends[L.land]:0;if(!X&&L.kind!=="dead"||!U)continue;let rt=X?L.cx:L.x,lt=X?L.cz:L.z;u.fillStyle=X?"#d8342b":"#8a5a2b",u.beginPath(),u.arc(rt,lt,15,0,7),u.fill(),u.strokeStyle="#fff",u.lineWidth=4,u.stroke(),u.beginPath(),u.moveTo(rt-7,lt),u.lineTo(rt-2,lt+5),u.lineTo(rt+7,lt-6),u.stroke()}for(let L of kl()){let X=Hs[L],U=Ie.find(lt=>lt.place===X);if(!ge.lands[X>>1])continue;let rt=d?46:36;u.fillStyle="#ffd23f",u.strokeStyle="#2a1520",u.lineWidth=4,u.beginPath(),u.arc(U.cx,U.cz,rt/2+3,0,7),u.fill(),u.stroke(),u.drawImage(Cd(L),U.cx-rt/2,U.cz-rt/2,rt,rt)}d&&(u.font='800 27px "Baloo 2","Trebuchet MS",sans-serif',u.textAlign="center",u.textBaseline="middle",Te.forEach(([L,X],U)=>{if(!ge.lands[U])return;let rt=[0,1].filter(lt=>ge.places[U*2+lt]).length+(ge.friends[U]?1:0);u.lineWidth=7,u.strokeStyle="#fff",u.fillStyle="#2a1520";for(let[lt,Tt]of[[Vn[U],-22],[rt+" of 3",6]])u.strokeText(lt,L,X+Tt),u.fillText(lt,L,X+Tt);for(let lt=0;lt<3;lt++)u.save(),u.translate(L+(lt-1)*31,X+34),u.scale(1.05,1.05),u.lineWidth=5,u.lineJoin="round",u.strokeStyle="#fff",u.stroke(ia),u.fillStyle=sa.has(U*3+lt)?"#ffb400":"#8a93a0",u.fill(ia),sa.has(U*3+lt)&&(u.lineWidth=1.6,u.strokeStyle="#6b3f0c",u.stroke(ia)),u.restore()})),u.save(),u.translate(gt.x,gt.z),u.rotate(Math.atan2(Or.z,Or.x)),u.scale(d?1.35:.8,d?1.35:.8),u.fillStyle="#fff",u.strokeStyle="#2a1520",u.lineWidth=4,u.beginPath(),u.moveTo(24,0),u.lineTo(-14,15),u.lineTo(-7,0),u.lineTo(-14,-15),u.closePath(),u.fillStyle="#ffd23f",u.fill(),u.stroke(),u.restore()}function Yl(){ei="map",r("map").hidden=!1;let l=Math.min(innerWidth-32,1100),d=Math.min(innerHeight-104,900),u=Math.min(l/936,d/832),A=r("big"),S=Math.min(devicePixelRatio||1,2);A.style.width=936*u+"px",A.style.height=832*u+"px",A.width=936*u*S,A.height=832*u*S,Sd(A,!0)}function Ed(l,d,u){if(l==="place"){if(ge.places[d])return;ge.places[d]=1,oi("You found the "+Gn[d>>1][d%2]+"!","big",4)}else{if(ge.friends[d])return;ge.friends[d]=1,oi(Ve[d]+" wants a ride! You found a friend!","big",4),uo(d,1),Pe("clunk")}Pe("hooray"),Pe("prize",2),l==="friend"&&(Pe("cry",Ve[d]),Pe("meet",De[d])),bn.copy(u),bn.y=1,_o(bn),ge.bonus=(ge.bonus||0)+10,fr(),us(),lr=!0,ra(ge.places)===22&&l==="place"&&setTimeout(()=>{fs||(oi("You found every place in the world!","big",9),_o(fi[0][0].position))},4200)}let wd=l=>oi(Ve[l]+" wants to go to the "+L0(Hs[l])+"!","",4),Y0=(l,d)=>{let u=Ie.find(S=>S.place===l),A=Math.atan2(u.cz-u.z,u.cx-u.x)+[0,.42,-.42,.84,-.84,1.26,-1.26,1.6,-1.6,1.9,-1.9][d%11];return a(u.cx+Math.cos(A)*16.4,0,u.cz+Math.sin(A)*16.4)},ds={};function Td(l,d){let u=ge.off[l]-1,A=Object.values(ds).filter(j=>j.i===u).map(j=>j.k),S=0;for(;A.includes(S);)S++;let O=P(Z(De[l])),z=Y0(u,S),H=Ie.find(j=>j.place===u);O.scale.setScalar(1.5),O.position.copy(z),O.rotation.y=Math.atan2(H.cx-z.x,H.cz-z.z),h.add(O),ds[l]={m:O,i:u,k:S,p:z,from:d,t:d?0:1}}let _i=null;function Ad(l){if(_i||ke||ei!=="ride")return;let d=ui.find(u=>u.L===l&&!u.gone);if(d){if(_i={L:l,c:d,t:0,off:1,i:Ie[sn[sn.length-1].e?.a]?.place},!(_i.i>=0)){_i=null;return}Pe("brakes"),r("who").hidden=!0}}function Rd(l){_i||ke||ei!=="ride"||!ds[l]||(_i={L:l,t:0,off:0,i:ds[l].i},Pe("brakes"),r("who").hidden=!0)}function q0(l){let d=_i;if(!(Tn>.05&&!d.go)){if(!d.go)if(d.go=1,Tn=0,d.off){let u=d.c;u.m.getWorldPosition(bn),ge.off[d.L]=d.i+1,Td(d.L,bn.clone()),u.v.remove(u.m),u.m.geometry.dispose(),u.m=null,u.L=null,Pe("cry",Ve[d.L])}else{let u=ds[d.L];u.back=1,u.t=0,Pe("cry",Ve[d.L])}if(d.t+=l,d.off&&d.t>1.1&&!d.said){d.said=1;let u=Hs[d.L]===d.i;Hl().length>1&&(d.c.gone=1),u&&!ge.happy[d.L]?(ge.happy[d.L]=1,ge.bonus=(ge.bonus||0)+20,Pe("hooray"),Pe("prize",2),oi("Just the right place! Thank you! +20","big",3.4),_o(ds[d.L].p)):(Pe("good"),oi("Bye bye, "+Ve[d.L]+"!","",2.6)),fr(),us(),lr=!0}if(!d.off&&d.t>1.1&&!d.said){d.said=1;let u=ds[d.L];h.remove(u.m),u.m.geometry.dispose(),delete ds[d.L],delete ge.off[d.L],uo(d.L,1),Pe("clunk"),oi("All aboard!","big",2.4),us(),lr=!0}if(d.t>(d.off?3.2:2.6)){let u=d.off&&ge.happy[d.L]&&ra(ge.happy)===11&&!ge.happy.all;_i=null,ai=1,ts(),u&&(ge.happy.all=1,oi("Every friend is in the right place!","big",7),Pe("hooray"),_o(fi[0][0].position),us())}}}function Z0(l){for(let d in ds){let u=ds[d];u.t<1&&!u.back?(u.t=Math.min(1,u.t+l*1.1),u.m.position.lerpVectors(u.from,u.p,u.t),u.m.position.y+=Math.sin(u.t*Math.PI)*5,u.m.scale.setScalar(Dn(1.05,1.5,u.t))):u.back?(u.t=Math.min(1,u.t+l*1.1),bn.copy(fi[0][0].position),u.m.position.lerpVectors(u.p,bn,u.t),u.m.position.y+=Math.sin(u.t*Math.PI)*5+u.t*2,u.m.scale.setScalar(Dn(1.5,.5,u.t))):u.m.position.y=Pn?0:Math.max(0,Math.sin(qn*4+u.k*2+u.i))*.35}}let Rf={};function Cd(l){if(Rf[l])return Rf[l];let d=112,u=new Di(d,d,{samples:4});u.texture.colorSpace=bi;let A=new br,S=new Ti(30,1,.5,60);A.environment=h.environment,A.environmentIntensity=.7;let O=new ja("#fff",2.4);O.position.set(-3,6,8);let z=P(Z(De[l]));z.rotation.y=-.35,A.add(O,z),z.updateMatrixWorld(!0);let H=new as().setFromObject(z),j=H.getCenter(a()),et=H.getSize(a()).length();S.position.set(j.x,j.y+et*.3,j.z+et*1.75),S.lookAt(j);let gt=new Uint8Array(d*d*4),$=document.createElement("canvas");$.width=$.height=d;let L=$.getContext("2d"),X=L.createImageData(d,d),U=cn.getClearColor(new Oe),rt=cn.getClearAlpha(),lt=cn.toneMappingExposure;cn.setClearColor("#000",0),cn.setRenderTarget(u),cn.clear(),cn.render(A,S),cn.readRenderTargetPixels(u,0,0,d,d,gt),cn.setRenderTarget(null),cn.setClearColor(U,rt);for(let Tt=0;Tt<d;Tt++)X.data.set(gt.subarray((d-1-Tt)*d*4,(d-Tt)*d*4),Tt*d*4);for(let Tt=0;Tt<X.data.length;Tt+=4){let ae=X.data[Tt+3]/255;if(ae>0)for(let Ut=0;Ut<3;Ut++)X.data[Tt+Ut]/=ae}return L.putImageData(X,0,0),z.geometry.dispose(),u.dispose(),Rf[l]=$}function J0(){let l=r("who"),d=sn[sn.length-1];if(!(ei==="ride"&&!_i&&!ke&&d.e&&d.e.kind==="loop"&&_n>6&&_n<d.len-9)){l.hidden||(l.hidden=!0),l.k="";return}let A=d.e.place,S=kl().sort((L,X)=>(Hs[X]===A)-(Hs[L]===A)),O=gd(A),z=6,H=O.slice(0,Math.max(1,z-S.length)),j=S.slice(0,z-H.length),et=A+":"+j+":"+H;if(!j.length&&!H.length){l.hidden=!0;return}if(l.k===et){l.hidden=!1;return}l.k=et,l.hidden=!1;let gt=r("faces");gt.innerHTML="";let $=(L,X)=>{let U=document.createElement("button"),rt=document.createElement("canvas"),lt=Cd(L);rt.width=rt.height=lt.width,rt.getContext("2d").drawImage(lt,0,0),U.append(rt),U.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24"><path d="'+(X?"M12 3 4 12h5v9h6v-9h5z":"M12 21l8-9h-5V3H9v9H4z")+'"/></svg>'),U.className=X?"on":Hs[L]===A?"wish":"",U.dataset.f=L,U.setAttribute("aria-label",X?Ve[L]+", get on":Ve[L]+", get off"),U.onclick=()=>X?Rd(L):Ad(L),gt.append(U)};j.forEach(L=>$(L,0)),H.forEach(L=>$(L,1)),r("whot").textContent=j.length?"Who gets off here?":"Who wants a ride?",ge.places[A]&&Xi(r("whot").textContent)}function K0(){let{n:l,l:d}=xd(),u=sn[sn.length-1],A=_n-u.len;if(l.kind==="dead"){_n=u.len,Tn=0;let H=l.legs[0];ke={c:a(l.x+H.dx*6.5,0,l.z+H.dz*6.5),a:0,t:0,n:l};return}let S,O=Lt(l,d);if(l.kind==="through")S=O[0].leg;else if(l.kind==="loop")S=d===0?(u.e.flip=!u.e.flip)?1:2:0;else{if(Oi===null)return!1;S=O[Oi].leg}let z=I(l,d,S);sn.push({p:z.p,len:z.len,n:z.n,arc:1,next:l.legs[S].edge,from:l,o:S,in:d}),_n=A,kn=null}function $0(){let l=sn[sn.length-1];_n-=l.len;let d=Xt[l.next];mo(d,d.a===l.from.id&&d.la===l.o?0:1)}let Cf=0,Mo,Id=a(),Pd=a(),ql=!0,If=0,bo=60,Zl=0,So=0;function Ld(l){qn+=l,vf=l;let d=sn[sn.length-1];if(ke){if(ke.t+=l,!(ke.t<.9)){!ke.cl&&ke.said&&ke.t>.9+ke.hold&&(ke.cl=1,Pe("clunk")),ke.said||(ke.said=1,!ge.friends[ke.n.land]?(Ed("friend",ke.n.land,ke.n.pal?ke.n.pal.position:ke.c),ke.n.pal&&(ke.n.pal.visible=!1),ke.hold=6.2,ke.wish=ke.n.land):(oi("Dead end! Turn around.","",2.4),ke.hold=.5)),ke.wish!==void 0&&ke.t>4.1&&(wd(ke.wish),ke.wish=void 0),ke.long=Hl().length>1;let z=gn((ke.t-.9-ke.hold)/(ke.long?3:2.6),0,1);if(ke.f=z,ke.a=Math.PI*(z*z*(3-2*z)),z>=1){let H=d.e,j=ke.long;ke=null,j?U0():(sn.length=0,mo(H,d.dir?0:1),_n=13.05),ai=1,ts()}}}else if(ei==="ride"){if(Br>0)Br-=l,Tn+=l*8,(Br<=0||Tn>0)&&(Tn=0,Br=0);else{let H=Bn.v(l,oa,ai,11,3.4);if(go>0&&(go-=l,H=24),oa>0&&(oa-=l),d.e){let j=xd(),et=d.len-_n;j.n.kind==="junction"&&(et<70+Tn*1.3&&!kn&&(kn={n:j.n,l:j.l,w:Lt(j.n,j.l)}),Oi===null&&et<34+Tn*1.2&&(H=Math.min(H,Math.max(0,(et-1.5)*.55)))),j.n.kind==="dead"&&(H=Math.min(H,Math.max(1.2,et*.5))),(j.n.kind==="loop"&&et<20+Tn||d.e.kind==="loop")&&(H=Math.min(H,d.e.kind==="loop"?ge.places[d.e.place]?14:9:Math.max(14,et*.7)))}yn&&yn.stage==="tap"&&yn.d-_n>13&&(H=Math.min(9,1+(yn.d-_n-13)*.5)),d.e&&d.e.kind==="loop"&&(kl().length||gd(d.e.place).length)&&(H=Math.min(H,6.5)),_i&&(H=0),Tn+=gn(H-Tn,-l*(H<Tn?Bn.brake(Tn):0),l*(8+Bn.n*1.6)),Tn<.02&&!H&&(Tn=0),kn&&Oi===null&&!yn&&Tn<.6&&Pr!==kn.n.id&&(Pr=kn.n.id,Xi("Which way?")),kn||(Pr=-1)}_i&&q0(l),_n+=Tn*l,_n<0&&(_n=Math.max(_n,-2));let z=sn[sn.length-1];z.e?(z.e.kind==="loop"&&_n>z.len*.3&&Ed("place",z.e.place,a(Ie[z.e.a].cx,0,Ie[z.e.a].cz)),_n>=z.len&&K0()===!1&&(_n=Math.min(_n,z.len-.01))):_n>=z.len&&$0(),B0(l)}_d(),Z0(l),J0();let u=fi[0][0].position;Tn>.6&&(If+=l*Tn,If>3.4&&(If=0,Pe("chuff",++lo),lo%2&&Tf(1))),yi.step(l);let A=md();for(let z of On)if(!ge.stars[z.i]){let H=Math.min((z.x-u.x)**2+(z.z-u.z)**2,yi.on&&Math.abs(z.y-A.y-2.4)<2.6?(z.x-A.x)**2+(z.z-A.z)**2+2:1e9);(yi.on?H<10:Bn.pull(z.x-u.x,z.z-u.z,3.2))&&(ge.stars[z.i]=1,yi.on||Bn.fly(z,u),Pe("strike",1047,.035,.7,0,"bell"),Bn.up[1]||Ts(z.x,z.y,z.z,0,6,0,"#ffd23f",.6,1.1,0),fr())}let S=0,O=1e9;if(Te.forEach((z,H)=>{let j=Math.hypot(z[0]-u.x,z[1]-u.z);j<O&&(O=j,S=H)}),S!==po&&Kt(S,u.x,u.z)>0){po=S;let z=!ge.lands[S];ge.lands[S]=1,lr=!0,oi(z?"New land! "+Vn[S]+"!":Vn[S]+"!",z?"big":"",3),z&&Pe("strike",690,.07,1.5),us(),Cf=2.6,Mo=kl().find(H=>Hs[H]>>1===S)}Cf>0&&!yn&&!ke&&!_i&&(Cf-=l)<=0&&Mo!==void 0&&po===Hs[Mo]>>1&&ui.some(z=>z.L===Mo)&&wd(Mo),Af>0&&(Af-=l)<=0&&(r("say").hidden=!0),W0()}function Nd(l){let d=md(),u=yi.on?bn.set(Math.sin(yi.w.yaw),0,Math.cos(yi.w.yaw)):bn.copy(Or).setY(0).normalize(),A=innerHeight>innerWidth;if(Ii===1)Jn.set(d.x+u.x*2.5,d.y+3,d.z+u.z*2.5),Qi.set(d.x+u.x*30,d.y+1.2+Or.y*22,d.z+u.z*30);else{let et=(Es-11.45)*.42,gt=(Ii===2?26:kn&&Oi===null?17:15)+et,$=(Ii===2?44:kn?12:8.2)+et*.72;Jn.set(d.x-u.x*(gt+(A?5:0)),d.y+$+(A?3:0),d.z-u.z*(gt+(A?5:0))),Qi.set(d.x+u.x*(Ii===2?8:11),d.y+1.5,d.z+u.z*(Ii===2?8:11));let L=sn[sn.length-1].e;if(yn&&yn.stage==="chase"&&Ii!==2)Jn.set(d.x+u.x*15+u.z*5,d.y+8+(Es-11.4)*.16,d.z+u.z*15-u.x*5),Qi.set(d.x-u.x*9,d.y+2,d.z-u.z*9);else if(L&&L.kind==="loop"&&Ii===0){let X=Ie[L.a],U=d.x-X.cx,rt=d.z-X.cz,lt=Math.hypot(U,rt)||1;Jn.set(X.cx+U/lt*(A?38:31),13,X.cz+rt/lt*(A?38:31)),Qi.set(Dn(X.cx,d.x,.35),4.5,Dn(X.cz,d.z,.35))}if(ei==="cover"&&(Jn.set(d.x+Math.cos(qn*.12)*22,10,d.z+Math.sin(qn*.12)*22),Qi.copy(d)),ke){let X=Es-11.45,U=ke.n.legs[0],rt=ke.long?Math.min(20,X*.42):0,lt=24+X*.55;Qi.set(ke.c.x+U.dx*rt,0,ke.c.z+U.dz*rt),Jn.set(Qi.x+Math.cos(ke.t*.25)*lt,13+X*.45,Qi.z+Math.sin(ke.t*.25)*lt)}}let S=ql?1:1-Math.exp(-l*(Ii===1?9:ke?2:3.6+Bn.lv*5));ql=!1,Id.lerp(Jn,S),Pd.lerp(Qi,1-Math.exp(-l*(Ii===1?9:5))*(S<1?1:0)),nn.position.copy(Id),xo>0&&!Pn&&(xo-=l,nn.position.x+=Math.sin(qn*70)*xo*.7,nn.position.y+=Math.cos(qn*60)*xo*.5),nn.lookAt(Pd);let O=0,z=h.background,H=bd.set(0,0,0),j=0;if(Te.forEach((et,gt)=>{let $=Math.hypot(et[0]-d.x,et[1]-d.z),L=Math.max(0,1-$/150)**3;O+=L,H.r+=or[gt].r*L,H.g+=or[gt].g*L,H.b+=or[gt].b*L,j+=Dr[gt]*L}),O){H.multiplyScalar(1/O),j/=O;let et=1-Math.exp(-l*1.6);z.lerp(H,et),h.fog.color.copy(z),Ci.intensity=Dn(Ci.intensity,3*j,et),ea.intensity=Dn(ea.intensity,.35+.3*j,et),h.environmentIntensity=Dn(h.environmentIntensity,.22+.24*j,et)}Ci.target.position.set(d.x+u.x*12,0,d.z+u.z*12),Ci.position.set(Ci.target.position.x-26,58,Ci.target.position.z+24),ot.forEach((et,gt)=>{et.visible=Math.hypot(Te[gt][0]-d.x,Te[gt][1]-d.z)<275}),ft.forEach((et,gt)=>{if(et){let $=Xt[gt].t.p[Xt[gt].t.p.length>>1];et.visible=Math.hypot($.x-d.x,$.z-d.z)<240}}),yi.camera(l)}let Jl=new Cn,Pf=new Ni,j0=a(0,1,0);function Dd(l){let d=fi[0][0].position;Pf.setFromAxisAngle(j0,Pn?.6:qn*2.2),On.forEach((u,A)=>{let S=!ge.stars[A]&&Math.abs(u.x-d.x)<170&&Math.abs(u.z-d.z)<170;Jl.compose(bn.set(u.x,u.y,u.z),Pf,Jn.setScalar(S?1:0)),Fi.setMatrixAt(A,Jl)}),Fi.instanceMatrix.needsUpdate=!0,Md.forEach((u,A)=>{u.l>0&&(u.l-=l,u.vy-=u.g*l,u.x+=u.vx*l,u.y+=u.vy*l,u.z+=u.vz*l);let S=u.l>0?u.s*(u.g<0?1.6-u.l/u.m*.8:Math.min(1,u.l*2.5)):0;Jl.compose(bn.set(u.x,u.y,u.z),Pf,Jn.setScalar(S)),hr.setMatrixAt(A,Jl)}),hr.instanceMatrix.needsUpdate=!0}function Kl(){if(In.length){In.shift()();return}let l=fi[0][0].position;for(let A of Xt)if(A.kind==="link"&&!ft[A.id]){let S=A.t.p[A.t.p.length>>1];if(Math.hypot(S.x-l.x,S.z-l.z)<300){hi(A);return}}let d=-1,u=330;Te.forEach((A,S)=>{let O=Math.hypot(A[0]-l.x,A[1]-l.z);!Ln.has(S)&&O<u&&(u=O,d=S)}),d>=0&&Mn(d)}let Eo=0,Ud=0;function Fd(l){if(fs)return;Ud=requestAnimationFrame(Fd);let d=Math.min(.05,(l-Eo)/1e3||.016);if(Eo){let A=(l-Eo)/1e3;A<.5&&ei==="ride"&&!In.length&&(bo=Dn(bo,1/Math.max(A,.001),.04),bo<27?(Zl+=A,Zl>2.5&&So<4&&!hs.has("hold")&&(Zl=0,So++,bo=45,So===1?Lr=1:So===2?(cn.shadowMap.enabled=!1,Ci.castShadow=!1,h.traverse(S=>{if(S.material)for(let O of[].concat(S.material))O.needsUpdate=!0})):Lr*=.75,cn.setPixelRatio(Lr),$l())):Zl=0)}if(Eo=l,ei==="map"){Kl();return}let u=+hs.get("sp")||1;for(let A=0;A<u;A++)Ld(d);Kl(),Nd(d*Math.min(u,3)),pd(d),Dd(d),Bn.cam(),cn.render(h,nn),(Od+=d)>.12&&(Od=0,Sd(r("mini")))}let Od=1,$l=()=>{cn.setSize(innerWidth,innerHeight,!1),nn.aspect=innerWidth/innerHeight,nn.fov=innerHeight>innerWidth?72:56,nn.updateProjectionMatrix(),ei==="map"&&Yl()};addEventListener("resize",$l),$l();let yi=(l=>{let d=Math.PI,u=(p,F,k)=>Math.max(F,Math.min(k,p)),A=(p,F,k)=>p+(F-p)*k,S=a(),O=a(),z=a(),H={},j=p=>Math.atan2(Math.sin(p),Math.cos(p)),et=document.createElement("style");et.textContent="#xout{position:fixed;right:10px;top:74px;z-index:2;min-height:50px;padding:0 15px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(17px,3vmin,24px);display:flex;align-items:center;gap:6px;touch-action:manipulation}#xout svg{width:1.4em;height:1.5em;fill:#2f74d0}#xwalk{position:fixed;inset:auto 0 0 0;height:0;z-index:3}#xstick{position:absolute;left:16px;bottom:16px;width:clamp(128px,30vmin,190px);aspect-ratio:1;border-radius:50%;background:#ffffffa8;border:5px solid #fff;box-shadow:0 5px 0 #0003;touch-action:none}#xstick svg{position:absolute;inset:0;width:100%;height:100%;fill:#2a152099;pointer-events:none}#xknob{position:absolute;left:50%;top:50%;width:44%;aspect-ratio:1;margin:-22% 0 0 -22%;border-radius:50%;background:var(--maroon,#7a1830);box-shadow:0 4px 0 #0004;pointer-events:none}#xright{position:absolute;right:14px;bottom:16px;display:flex;gap:12px;align-items:flex-end}#xright button{width:clamp(84px,18vmin,136px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(16px,3vmin,24px);background:#fff;box-shadow:0 6px 0 #0004;display:flex;align-items:center;justify-content:center;touch-action:manipulation}#xright svg{width:1.8em;height:1.8em;fill:currentColor}@media (max-width:600px){#xopen{position:absolute;right:0;bottom:calc(100% + 14px)}}:host(.xb) #fork{display:none!important}#xjobs{position:fixed;right:10px;top:12px;z-index:3;min-height:44px;padding:0 15px 0 11px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(17px,3vmin,24px);display:flex;align-items:center;gap:7px}#xjobs[hidden]{display:none}#xjobs svg{width:1.4em;height:1.4em;fill:#2a1520}#xout.hot{background:#ffd23f}@media (prefers-reduced-motion:no-preference){#xout.hot{animation:xhot .8s ease-in-out infinite alternate}}@keyframes xhot{to{transform:scale(1.13)}}#xin{background:#38a04e!important;color:#fff}#xopen{background:#ffd23f!important}:host(.xw) :is(#bot,#fork,#who,#trains,#view,#xout,#tap,#parts){display:none!important}:host(.xp) #xout{visibility:hidden}",et.textContent+=l.css||"",n.append(et);let gt=document.createElement("div");gt.innerHTML='<button id="xout" hidden><svg viewBox="0 0 24 26"><circle cx="12" cy="5" r="4.500"/><path d="M6 11h12v8h-2.500v7h-3v-6h-1v6h-3v-7H6z"/></svg>Get out</button><div id="xjobs" hidden aria-label="Jobs done"><svg viewBox="0 0 24 24"><path d="M9.500 16.500 4.800 11.800 2.700 14l6.800 6.700L21.500 8.600 19.400 6.400z"/></svg><span></span></div><div id="xwalk" hidden><div id="xstick" aria-label="Walk"><svg viewBox="0 0 100 100"><path d="m50 5 8 11H42zM50 95l8-11H42zM5 50l11-8v16zM95 50l-11-8v16z"/></svg><i id="xknob"></i></div><div id="xright"><button id="xopen" hidden><svg viewBox="0 0 24 24"><path d="M3 11h18v9H3zM3.500 9 20 3l1 2.800L8 9.500z"/></svg>Open</button><button id="xjump"><svg viewBox="0 0 24 24"><path d="m12 3 8 9h-5v8H9v-8H4z"/></svg>Jump</button><button id="xin"><svg viewBox="0 0 24 24"><path d="M4 5h7v6h6V7h3v9h1v2H3v-2h1zM6 7v3h3V7z"/><circle cx="8" cy="19" r="2.600"/><circle cx="16.500" cy="19" r="2.600"/></svg>Get in</button></div></div>',n.append(...gt.children);let $=0,L=0,X=0,U=null,rt=!1,lt=7,Tt=0,ae=r("c"),Ut=()=>l.ride();ae.addEventListener("contextmenu",p=>{Ut()&&p.preventDefault()});let kt=p=>{if(!(!Ut()||U)){U={id:p.pointerId,x:p.clientX,y:p.clientY,on:p.button===2,sx:p.clientX,sy:p.clientY};try{ae.setPointerCapture(p.pointerId)}catch{}(p.button===2||Ne(p.clientX,p.clientY)||gg(p.clientX,p.clientY)||xe(p.clientX,p.clientY))&&p.stopImmediatePropagation()}},de=p=>{if(!(!U||U.id!==p.pointerId)){if(!U.on&&Math.hypot(p.clientX-U.sx,p.clientY-U.sy)>9&&(U.on=!0),U.on){let F=4.2/Math.max(420,Math.min(innerWidth,innerHeight*1.3));Fe(-(p.clientX-U.x)*F,(p.clientY-U.y)*F*.8)}U.x=p.clientX,U.y=p.clientY}},Se=p=>{U&&U.id===p.pointerId&&(U=null,X=1.5)};ae.addEventListener("pointerdown",kt),ae.addEventListener("pointermove",de);for(let p of["pointerup","pointercancel","lostpointercapture"])ae.addEventListener(p,Se);function Fe(p,F){rt=!0,ct.on?(ct.yaw+=p,ct.pit=u(ct.pit+F,-.25,1.25),ct.hand=1.2):($=j($+p),L=u(L+F,-1.1,1.1))}let He=(p,F,k,G=.17)=>[o(E(G,G,.07,20),"#d6a83a",p,F,k,m),o(E(G*.8,G*.8,.02,20),"#fffdf2",p,F,k-.045,m),...[...Array(7)].map((nt,B)=>{let at=-2.1+B*.7;return o(x(.014,.035,.01,.002),B>4?"#d3203a":"#23262b",p-Math.sin(at)*G*.66,F+Math.cos(at)*G*.66,k-.058,0,0,at)})],fe=null,qe="",Ft=null;function pe(){let p=l.kind(),F=l.color(),k=p+F;if(k===qe&&fe)return;fe&&(h.remove(fe),fe.traverse(At=>At.geometry?.dispose())),qe=k,fe=new Nn;let G=l.steam(),nt=G?"#8a5a33":"#d5dade",B=[o(x(2.5,.14,2.7,.03),G?"#6b431d":"#5b6068",0,.95,-.75),o(x(2.7,.14,3,.06),F,0,4.02,-.75),o(x(2.5,.06,2.8,.02),G?"#f3e2bd":"#eef2f4",0,3.93,-.75)];for(let At of[-1,1]){B.push(o(x(.12,1.6,2.6,.03),nt,At*1.24,1.8,-.75),o(x(.13,.12,2.7,.03),F,At*1.24,2.62,-.75));for(let mt of[.5,-2])B.push(o(x(.14,1.5,.14,.03),F,At*1.24,3.3,mt))}B.push(o(x(2.5,1.6,.12,.03),nt,0,1.8,-2.02),o(x(2.5,.34,.14,.03),F,0,3.8,.5),o(x(2.5,.1,.16,.03),F,0,2.66,.5),o(x(2.4,1.75,.12,.03),nt,0,1.8,.5)),G?B.push(o(E(.72,.72,.16,28),"#33363c",0,1.95,.38,m),o(new An(.72,.05,8,30),"#d6a83a",0,1.95,.3),...He(-.34,2.36,.3),...He(.34,2.36,.3),...He(0,2.5,.3,.14),o(x(.7,.44,.06,.03),"#1b1c21",0,1.6,.29),o(E(.035,.035,1.9,8),"#c77b3a",-.9,2.1,.36),o(E(.035,.035,1.9,8),"#c77b3a",.9,2.1,.36),o(new An(.13,.03,6,16),"#d3203a",.9,2.3,.28),o(new An(.1,.03,6,16),"#2f74d0",-.9,2.25,.28),o(E(.66,.66,2.5,24),F,0,2.02,1.75,m),...[.75,1.7,2.7].map(At=>o(new An(.68,.045,6,26),"#d6a83a",0,2.02,At)),o(E(.3,.2,.95,16),"#23262b",0,3,2.55),o(E(.2,.24,.35,14),"#d6a83a",0,2.82,1.5)):B.push(o(x(2.2,.5,.55,.08),"#4a4f57",0,2.3,.2,-.42),o(x(2.1,.9,.3,.05),"#3d4249",0,1.7,.32),o(x(.62,.34,.03,.02),"#7fe0ff",-.02,2.47,-.06,-.42),...He(-.62,2.62,-.16,.18),...["#e2382c","#3fbf5a","#ffc814","#2f9bff"].map((At,mt)=>o(E(.06,.06,.07,12),At,.5+mt%2*.2,2.5-(mt>>1)*.15,-.05-(mt>>1)*.07,1.15)),o(x(1.9,.6,1.7,.25),F,0,2.15,1.5),o(T(.13),"#fff6cf",-.6,2.2,2.35),o(T(.13),"#fff6cf",.6,2.2,2.35));let at=P(B);at.castShadow=at.receiveShadow=!1,fe.add(at);let xt=(At,mt,ue,Je)=>{let Xe=new Nn,Wn=P(At);return Wn.castShadow=!1,Xe.add(Wn),Xe.position.set(mt,ue,Je),fe.add(Xe),Xe};Ft={needle:G?[xt([o(x(.02,.12,.02,.004),"#d3203a",0,.05,0)],-.34,2.36,.24),xt([o(x(.02,.12,.02,.004),"#d3203a",0,.05,0)],.34,2.36,.24)]:[xt([o(x(.022,.14,.02,.004),"#d3203a",0,.06,0)],-.62,2.62,-.23)],lever:xt([o(E(.035,.035,.75,8),"#cfd3d8",0,.37,0),o(T(.11),"#d3203a",0,.78,0)],-.72,2.02,G?.16:-.18),cord:xt([o(E(.014,.014,.4,6),"#e8dcc0",0,-.2,0),o(T(.075),"#ffc814",0,-.43,0)],.78,3.9,.34),fire:G?(()=>{let At=new En(new er(.5,.26),new Ds({color:"#ff8a2a"}));return At.rotation.y=d,At.position.set(0,1.6,.25),fe.add(At),At})():null},fe.visible=!1,h.add(fe)}let we=0,Ce=p=>(S.copy(p).project(nn),S.z>1||S.z<-1?null:[(S.x+1)/2*innerWidth,(1-S.y)/2*innerHeight]);function xe(p,F){if(!fe?.visible)return!1;let k=(G,nt)=>{z.set(0,nt,0),G.localToWorld(z);let B=Ce(z);return B&&Math.hypot(B[0]-p,B[1]-F)<Math.max(46,innerHeight*.09)};return k(Ft.cord,-.4)?(we=.5,l.horn(),!0):k(Ft.lever,.7)?(l.toggle(),!0):!1}let Hn=(()=>{let p=new Ai;p.moveTo(-.5,0),p.lineTo(.5,0),p.lineTo(.36,.42),p.lineTo(-.36,.42),p.closePath();let F=new Vi(p,{depth:1.5,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1});return F.translate(0,.05,-.75),F.rotateY(m),F})(),Nt=new Yn({color:"#ffc62e",emissive:"#c77e00",emissiveIntensity:.45,roughness:.22,metalness:.6}),it=(p,F,k,G,nt)=>[o(x(p,.2,k,.04),G,0,.1,0),o(x(.2,F,k,.04),G,-p/2+.1,F/2,0),o(x(.2,F,k,.04),G,p/2-.1,F/2,0),o(x(p,F,.2,.04),G,0,F/2,-k/2+.1),o(x(p-.3,.06,k-.3,.02),nt,0,.22,0)],_e={chest:()=>({b:[...it(2.8,1.3,1.8,"#9a5f2c","#4a2c14"),o(x(2.8,1.3,.2,.04),"#9a5f2c",0,.65,.8),...[-1,1].map(p=>o(x(.24,1.36,1.9,.03),"#d6a83a",p*.95,.68,0))],l:[o(new zn(.92,.92,2.8,18,1,!1,0,d).rotateZ(m).rotateX(-m).scale(1,.72,1),"#a86a34",0,0,.9),o(x(.5,.5,.16,.05),"#ffd23f",0,-.05,1.82)],h:[0,1.3,-.9],ax:"x",to:-1.9}),present:()=>({b:[...it(2.2,1.7,2.2,"#d9344a","#7a1830"),o(x(2.2,1.7,.2,.04),"#d9344a",0,.85,1),...[[0,.85,1.11,.4,1.7,.04],[0,.85,-1.11,.4,1.7,.04]].map(p=>o(x(p[3],p[4],p[5],.01),"#ffe27a",p[0],p[1],p[2]))],l:[o(x(2.4,.4,2.4,.08),"#e8495e",0,.2,1.1),o(x(.42,.43,2.44,.02),"#ffe27a",0,.2,1.1),o(x(2.44,.43,.42,.02),"#ffe27a",0,.2,1.1),...[-1,1].map(p=>o(new An(.34,.11,8,16),"#ffe27a",p*.36,.72,1.1,0,0,p*.5))],h:[0,1.7,-1.1],ax:"x",to:-2}),barrel:()=>({b:[o(new zn(1,1,.2,20),"#4a2c14",0,.14,0),...[...Array(14)].map((p,F)=>{let k=F/14*d*2;return o(x(.46,2,.14,.03),F%2?"#b97c3c":"#a86a34",Math.sin(k),1,Math.cos(k),0,k)}),...[.4,1.6].map(p=>o(new An(1.09,.07,6,24),"#5b6068",0,p,0,m))],l:[o(E(1.1,1.1,.2,22),"#c98a4e",0,.1,1.05),o(T(.2),"#5b6068",0,.3,1.05)],h:[0,2,-1.05],ax:"x",to:-2}),cupboard:()=>({b:[...it(2.6,3.2,1.6,"#5f8f84","#3f655c"),o(x(2.8,.2,1.8,.05),"#f1ece0",0,3.3,0),o(x(2.3,.1,1.3,.02),"#4f7c72",0,1.7,-.05)],l:[o(x(2.4,2.9,.16,.05),"#74a69a",1.2,1.5,.06),o(x(1.7,2.1,.06,.03),"#8fc0b4",1.2,1.5,.15),o(T(.15),"#e2b548",2.15,1.5,.26)],h:[-1.2,.15,.78],ax:"y",to:-2}),toolbox:()=>({b:[...it(3,1.1,1.5,"#2f74d0","#1c3f70"),o(x(3,1.1,.2,.04),"#2f74d0",0,.55,.65)],l:[o(x(3.05,.45,1.55,.1),"#3f86e6",0,.22,.75),o(x(1.3,.14,.16,.05),"#23262b",0,.72,.75),...[-1,1].map(p=>o(x(.14,.4,.16,.04),"#23262b",p*.6,.55,.75)),o(x(.4,.34,.1,.03),"#cfd3d8",0,0,1.56)],h:[0,1.1,-.75],ax:"x",to:-1.9}),jar:()=>({b:[o(new zn(1,1,.2,20),"#5a3a1c",0,.14,0),o(new zn(1.15,.95,1.9,24,1,!0),"#f4f1ea",0,1,0),o(new zn(1.02,.88,1.86,24,1,!0).scale(-1,1,1),"#cdbf9f",0,1,0),o(new An(1.1,.09,8,26),"#2f77b8",0,1.95,0,m),o(new An(1.06,.07,8,26),"#2f77b8",0,.9,0,m)],l:[o(E(.9,1.2,.3,24),"#2f77b8",0,.15,1.1),o(T(.26),"#ffd23f",0,.45,1.1)],h:[0,1.95,-1.1],ax:"x",to:-2})},ne=[];function It(p,F,k,G,nt,B,at=1,xt=!1,At=h){let mt=_e[F](),ue=new Nn,Je=new Nn,Xe=new En(Hn,Nt);ue.add(P(mt.b)),Je.add(P(mt.l)),Je.position.set(...mt.h),ue.add(Je,Xe),Xe.position.y=.3,Xe.castShadow=!0,Xe.visible=!xt,ue.position.set(k,G,nt),ue.rotation.y=B,ue.scale.setScalar(at),At.add(ue);let Wn={id:p,g:ue,l:Je,bar:Xe,ax:mt.ax,to:mt.to,got:xt,t:xt?1:0,s:at,sz:at*2.2,w:0,tw:p%5};return xt&&(Je.rotation[mt.ax]=mt.to),ne.push(Wn),Wn}function Zt(p,F,k,G,nt,B){let at={id:p,g:k,l:F,bar:k,ax:"y",to:G,got:B,t:B?1:0,s:1,sz:nt,w:0,tw:0,door:1};return B&&(F.rotation.y=G,k.visible=!1),ne.push(at),at}let vt=p=>{let F=p.g;for(;F;){if(F!==p.bar&&!F.visible)return!1;F=F.parent}return!0},tt=p=>(p.g.getWorldPosition(O),O.y+=p.door?1:p.sz*.45,O),$t=()=>ct.on?ct.p:l.cars()[0][0].position;function ye(p){if(p.got)return;p.got=!0,p.t=.001,Pe("clunk");let F=tt(p).clone();setTimeout(()=>{if(fs)return;for(let nt=0;nt<22;nt++)Ts(F.x+(f()-.5)*3,F.y+1,F.z+(f()-.5)*3,(f()-.5)*9,4+f()*7,(f()-.5)*9,nt%3?"#ffd23f":"#fff",1,.5,10);[1047,1319,1568].forEach((nt,B)=>Pe("strike",nt,.035,.8,B*.09,"bell"));let[k,G]=l.found(p.id);l.tell(k>=G?"You found all the gold!":"A gold bar! "+k+" of "+G,3),Xi(k>=G?"You found all the gold!":"You found a gold bar!"),k>=G&&Pe("hooray")},420)}function Ne(p,F){let k=null;for(let G of ne){if(G.got||!vt(G))continue;let nt=tt(G),B=nt.distanceTo(nn.position);if(B>Math.max(95,G.sz*6)||nt.distanceTo($t())>Math.max(80,G.sz*5))continue;let at=Ce(nt);if(!at)continue;let xt=Math.max(40,innerHeight*G.sz*.75/B),At=Math.hypot(at[0]-p,at[1]-F);At<xt&&(!k||At<k.e)&&(k={q:G,e:At})}return k&&ye(k.q),!!k}let ve=()=>{let p=null;for(let F of ne){if(F.got||!vt(F))continue;let k=tt(F),G=Math.hypot(k.x-ct.p.x,k.z-ct.p.z);G<Math.max(6,F.sz*(F.door?1.35:.8)+3.5)&&Math.abs(k.y-ct.p.y)<Math.max(7,F.sz)&&(!p||G<p.d)&&(p={q:F,d:G})}return p&&p.q};function en(p){let F=$t();for(let k of ne)if(k.t>0&&k.t<1){k.t=Math.min(1,k.t+p*1.25);let G=u(k.t*1.7,0,1),nt=G<1?1+2.2*(G-1)**3+1.2*(G-1)**2:1;if(k.l.rotation[k.ax]=k.to*nt,k.t>.32){let B=(k.t-.32)/.68,at=k.door?5:1;k.bar.position.y+=p*5*at*(1-B*.6),k.bar.rotation.y+=p*9,k.bar.scale.setScalar((k.door?6:1)*Math.max(.01,1+B*.7-Math.max(0,B-.75)*6.6)),k.t>=1&&(k.bar.visible=!1)}}else if(!k.got&&!k.door&&(k.g.getWorldPosition(O),O.distanceTo(F)<48&&vt(k)&&(k.tw-=p,k.tw<0&&(k.tw=3.2+k.id%3*.7,k.w=.7,Ts(O.x+(f()-.5)*2,O.y+k.sz,O.z+(f()-.5)*2,0,2.4,0,"#ffe27a",.9,.45,0))),k.w>0)){k.w-=p;let nt=Pn?0:Math.sin(k.w*34)*.07*Math.min(1,k.w*3);k.l.rotation[k.ax]=-Math.abs(nt)*Math.sign(-k.to)*1.5,k.w<=0&&(k.l.rotation[k.ax]=0)}}let Ze=(()=>{let p=new Nn,F="#eab88a",k=(xt,At,mt=0)=>{let ue=new Nn;return ue.add(P(xt)),ue.position.set(mt,At,0),p.add(ue),ue};k([o(x(.82,.95,.52,.16),"#2f6fc4",0,.32,0),o(x(.84,.42,.54,.14),"#e2382c",0,.72,0),...[-1,1].map(xt=>o(x(.13,.62,.56,.03),"#2f6fc4",xt*.24,.62,0)),...[-1,1].map(xt=>o(T(.06),"#ffd23f",xt*.24,.5,.29))],.75);let G=k([o(T(.47),F,0,.35,0),o(T(.07),"#23262b",-.16,.42,.43),o(T(.07),"#23262b",.16,.42,.43),o(T(.08),"#dc9a6c",0,.32,.48),o(new An(.14,.03,6,12,d),"#8a3b2c",0,.25,.43,0,0,d),o(E(.47,.49,.3,20),"#2f6fc4",0,.72,0),o(E(.56,.47,.16,20),"#3f86e6",0,.93,0),o(x(.6,.07,.36,.03),"#23262b",0,.6,.5)],1.55),nt=(xt,At,mt,ue,Je)=>k([o(x(.26,ue,.28,.09),mt,0,-ue/2+.05,0),o(T(.16),Je,0,-ue+.02,.03,0,0,0,1,.8,1.25)],At,xt),B=[nt(-.21,.72,"#2f6fc4",.68,"#3a2a20"),nt(.21,.72,"#2f6fc4",.68,"#3a2a20")],at=[nt(-.54,1.5,"#e2382c",.66,F),nt(.54,1.5,"#e2382c",.66,F)];return p.visible=!1,h.add(p),{g:p,legs:B,arms:at,head:G}})(),rn=96,Kn=26,Gi=44,ps=new Di(rn,rn,{magFilter:ni,minFilter:ni}),wi=new qr(-Kn/2,Kn/2,Kn/2,-Kn/2,0,Gi),es=new Uint8Array(rn*rn*4),Lf=new Float32Array(rn*rn),wo=0,To=0,Hd=0,Gd=0,Q0=!1;wi.up.set(0,0,-1);let Nf=new os({side:Ei,blending:ir,uniforms:{y0:{value:0}},vertexShader:`varying float vy; void main(){ vec4 p=vec4(position,1.); 
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; vy=p.y; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`varying float vy; uniform float y0; void main(){ float h=clamp((vy-y0)/${Gi}.,0.,1.)*255.; float a=floor(h); gl_FragColor=vec4(a/255.,h-a,gl_FrontFacing?1.:.5,1.); }`});function Ql(){let p=ct.p.y+2.9,F=[Ze.g,...Sg(),...l.hide?.()||[]].filter(At=>At&&At.visible);wo=ct.p.x,To=ct.p.z,Hd=ct.p.y,Gd=qn,Q0=!0,wi.position.set(wo,p,To),wi.lookAt(wo,p-10,To),wi.updateMatrixWorld(),Nf.uniforms.y0.value=p-Gi;for(let At of F)At.visible=!1;let k=h.background,G=h.overrideMaterial,nt=h.fog,B=cn.shadowMap.autoUpdate,at=cn.getClearColor(new Oe),xt=cn.getClearAlpha();h.background=null,h.fog=null,h.overrideMaterial=Nf,cn.shadowMap.autoUpdate=!1,cn.setClearColor("#000",0),cn.setRenderTarget(ps),cn.clear(),cn.render(h,wi),cn.readRenderTargetPixels(ps,0,0,rn,rn,es),cn.setRenderTarget(null),cn.setClearColor(at,xt),cn.shadowMap.autoUpdate=B,h.overrideMaterial=G,h.background=k,h.fog=nt;for(let At of F)At.visible=!0;for(let At=0,mt=0;At<Lf.length;At++,mt+=4)Lf[At]=es[mt+2]>200?p-Gi+(es[mt]+es[mt+1]/255)/255*Gi:NaN}let ur=(p,F)=>{let k=Math.floor((p-wo+Kn/2)/Kn*rn),G=Math.floor((To-F+Kn/2)/Kn*rn);return k<0||G<0||k>=rn||G>=rn?NaN:Lf[G*rn+k]},tg=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5],[.36,.36],[-.36,.36],[.36,-.36],[-.36,-.36]],Vd=1.05,ha=(p,F,k)=>{let G=-1e9;for(let[nt,B]of tg){let at=ur(p+nt,F+B);if(at!==at||at>k+Vd||at<(l.wet??-1e9))return null;at>G&&(G=at)}return G},Ao=(p,F,k,G,nt)=>{for(let B of l.walls||[]){if(nt>B.y+B.h||nt<B.y-4)continue;let at=Math.hypot(B.b[0]-B.a[0],B.b[1]-B.a[1]),xt=(B.b[0]-B.a[0])/at,At=(B.b[1]-B.a[1])/at,mt=(Wn,vi)=>(Wn-B.a[0])*-At+(vi-B.a[1])*xt,ue=mt(p,F),Je=mt(k,G),Xe=(k-B.a[0])*xt+(G-B.a[1])*At;if(!(Xe<-.7||Xe>at+.7||Math.abs(Je)>=.8&&ue*Je>0)&&!(Math.abs(Je)>Math.abs(ue)&&ue*Je>0)&&!B.holes.some(Wn=>!(Wn[3]>0)&&Xe>Wn[0]+.7&&Xe<Wn[1]-.7))return!0}return!1},ct={on:!1,p:a(),vy:0,face:0,yaw:0,pit:.42,hand:0,sx:0,sz:0,go:0,air:0,ph:0},ns=[],Ro=[],vn=null,Gs=null,fa=0,tc=4,ec=0,Co=0,Df="",eg=0,nc=96,dr=new Qs(new Fs(.5,1),new Yn({roughness:.5}),nc),Uf=[...Array(nc)].map(()=>({l:0})),Wd=new Cn,Xd=new Oe,ic=0,Io=1;dr.frustumCulled=!1,h.add(dr);for(let p=0;p<nc;p++)dr.setColorAt(p,Xd.set("#fff"));let ua=(p,F,k,G,nt,B,at,xt,At,mt=0)=>{Object.assign(Uf[ic],{x:p,y:F,z:k,vx:G,vy:nt,vz:B,l:xt,m:xt,s:At,g:mt}),dr.setColorAt(ic,Xd.set(at)),dr.instanceColor.needsUpdate=!0,ic=(ic+1)%nc,Io=1};function ng(p){Io&&(Io=0,Uf.forEach((F,k)=>{let G=0;F.l>0&&(Io=1,F.l-=p,F.vy-=F.g*p,F.x+=F.vx*p,F.y+=F.vy*p,F.z+=F.vz*p,G=F.s*u(F.l*4,0,1)*u((F.m-F.l)*12,.2,1)),Wd.makeScale(G,G,G).setPosition(F.x||0,F.y||0,F.z||0),dr.setMatrixAt(k,Wd)}),dr.instanceMatrix.needsUpdate=!0)}let Po=p=>p[Math.random()*p.length|0],Yd=["#ff5c7a","#ffd23f","#5cc8ff","#7be07a","#c58bff","#ffffff"],Ff=typeof ZOO4>"u"?Z:ZOO4,ig={pinwheel(p,F){F([o(E(1.2,1.3,.3,20),"#c9b38a",0,.15,0),o(E(.26,.42,6.4,14),"#fff6e4",0,3.3,0),o(T(.36),"#d3203a",0,6.6,0)]);let k=F([...[0,1,2,3].flatMap(nt=>{let B=nt*m;return[o(x(1.05,2.5,.1,.04),["#e2382c","#ffc814","#2f9bff","#3fbf5a"][nt],-Math.sin(B)*1.55+Math.cos(B)*.35,Math.cos(B)*1.55+Math.sin(B)*.35,0,0,0,B)]}),o(T(.34),"#fff",0,0,.1)],0,6.1,.5),G=0;p.tick=nt=>{G=A(G,p.on?6:0,1-Math.exp(-nt*1.2)),k.rotation.z-=G*nt}},bell(p,F){F([o(x(4.4,.3,1.8,.06),"#8a5a33",0,.15,0),...[-1,1].map(at=>o(x(.42,5.2,.5,.06),"#a86a34",at*1.7,2.8,0)),o(x(4.6,.4,1,.08),"#d3203a",0,5.5,0),o(x(3.4,.3,.8,.08),"#e8495e",0,5.8,0)]);let k=F([o(new zn(.42,1.15,1.6,22),"#f2b92c",0,-1.1,0),o(T(.44),"#f2b92c",0,-.35,0),o(new An(1.13,.13,8,24),"#d6992a",0,-1.9,0,m),o(T(.26),"#7a4f1c",0,-2.05,0)],0,5.3,0),G=0,nt=0,B=0;p.tick=at=>{nt=A(nt,p.on?.55:0,1-Math.exp(-at*1.6)),G+=at*3,k.rotation.z=Math.sin(G)*nt;let xt=Math.floor(G/d);xt!==B&&(B=xt,p.on&&p.t<9&&p.near<60&&Pe("strike",xt%2?392:523,.045,1.8,0,"bell"))}},fountain(p,F,k,G,nt){let B=nt||"water",at={water:["#bfe9ff","#7fd0f5","#ffffff"],choc:["#6b3a1e","#8a4a26","#a8623a"],lava:["#ff5a1e","#ffb02e","#ffe27a"],bubble:["#d9f6ff","#aee6ff","#ffffff"]}[B];F(B==="lava"?[o(new zn(.8,2.9,3,11),"#5b4a46",0,1.5,0),o(new zn(.62,.62,.2,14),"#ff6a1e",0,3,0)]:[o(E(2.5,2.7,.8,26),B==="choc"?"#ff9fc0":B==="bubble"?"#e9a6c4":"#b9b3a6",0,.4,0),o(E(2.2,2.2,.1,24),at[0],0,.8,0),o(E(.34,.5,2.2,14),B==="choc"?"#fff1d8":"#d8d2c4",0,1.7,0),o(E(1.1,.4,.4,18),B==="choc"?"#ffd1e0":"#d8d2c4",0,2.7,0)]);let xt=0;p.tick=At=>{if(!(!p.on||p.near>95))for(xt+=At*(Pn?9:24);xt>1;){xt--;let mt=k((Math.random()-.5)*.4,3,(Math.random()-.5)*.4),ue=Math.random()*6.28,Je=(B==="bubble"?.9:1.9)*G*(.4+Math.random()*.6);ua(mt.x,mt.y,mt.z,Math.cos(ue)*Je,B==="bubble"?2.6*G:7.4*Math.sqrt(G),Math.sin(ue)*Je,Po(at),B==="bubble"?2.2:1.15*Math.sqrt(G),(B==="bubble"?.5:.36)*G,B==="bubble"?-.3:13)}}},lamps(p,F){let k=[],G=[];for(let B=0;B<5;B++){let at=(B-2)*.42,xt=Math.sin(at)*5,At=-5+Math.cos(at)*5;k.push(o(E(.13,.2,3.6,10),"#3a3f46",xt,1.8,At),o(E(.5,.6,.25,14),"#3a3f46",xt,.12,At));let mt=new Yn({color:["#ff5c5c","#ffd23f","#6fe07a","#5cc8ff","#d08bff"][B],roughness:.3,emissive:["#ff3030","#ffb300","#30d050","#2fa0ff","#b050ff"][B],emissiveIntensity:0}),ue=new En(T(.62,14),mt);ue.position.set(xt,3.9,At),p.g.add(ue),G.push(mt)}F(k);let nt=0;p.tick=B=>{nt=A(nt,p.on?1:0,1-Math.exp(-B*5)),G.forEach((at,xt)=>{at.emissiveIntensity=nt*(Pn?1:.75+.6*Math.sin(p.t*4-xt*1.25))})}},fireworks(p,F,k,G){F([o(x(3.2,.9,1.7,.1),"#2f74d0",0,.45,0),o(x(3.3,.24,1.8,.04),"#ffd23f",0,.72,0),...[-1,0,1].map(at=>o(E(.32,.32,1.6,14),["#e2382c","#fff","#3fbf5a"][at+1],at*.95,1.4,0)),...[-1,0,1].map(at=>o(E(.25,.25,.05,12),"#1b1c21",at*.95,2.21,0))]);let nt=.1,B=[];p.tick=at=>{if(p.on&&p.near<130&&(nt-=at)<0){nt=p.t<9?.75:3.4;let xt=k((Math.random()*3|0)*.95-.95,2.2,0);B.push({x:xt.x,y:xt.y,z:xt.z,vx:(Math.random()-.5)*5,vz:(Math.random()-.5)*5,t:0,c:Po(Yd)}),p.t<12&&Pe("knock")}B=B.filter(xt=>{if(xt.t+=at,xt.y+=15*Math.sqrt(G)*(1-xt.t*.55)*at,xt.x+=xt.vx*at,xt.z+=xt.vz*at,xt.t<.95)return Math.random()<.6&&ua(xt.x,xt.y,xt.z,0,-1,0,"#ffe9a8",.35,.3*G),!0;for(let At=0;At<15;At++){let mt=At*2.4,ue=Math.acos(1-2*(At+.5)/15),Je=6.4*G;ua(xt.x,xt.y,xt.z,Math.sin(ue)*Math.cos(mt)*Je,Math.cos(ue)*Je,Math.sin(ue)*Math.sin(mt)*Je,At%4?xt.c:"#fff",1.1,.42*G,4)}return!1})}},rocket(p,F,k,G){F([o(E(2.4,2.7,.5,24),"#8b95a5",0,.25,0),o(new An(2.1,.14,8,30),"#ffd23f",0,.52,0,m),o(x(.5,6.4,.5,.05),"#d3203a",-2.5,3.2,0),...[1.6,3.2,4.8].map(at=>o(x(1.1,.16,.3,.03),"#d3203a",-1.9,at,0))]);let nt=F([o(E(.85,.95,3.2,20),"#fff",0,2.5,0),o(new mi(.86,1.7,20),"#e2382c",0,4.95,0),o(E(.98,.7,.5,18),"#5b6068",0,.7,0),o(T(.4),"#5cc8ff",0,3.1,.68,0,0,0,1,1,.5),o(new An(.42,.09,8,18),"#ffd23f",0,3.1,.8),...[0,1,2,3].map(at=>o(x(.14,1.5,1,.05),"#e2382c",Math.sin(at*m)*1.15,1.2,Math.cos(at*m)*1.15,0,at*m))],0,.4,0),B=0;p.tick=at=>{if(!p.on&&B===0)return;B+=at,B>7.5&&(B=(p.on,0));let At=B<.9?0:B<3.6?((B-.9)/2.7)**2:B<4.4?1:B<6.9?1-(B-4.4)/2.5*(2-(B-4.4)/2.5):0;if(nt.position.y=.4+At*19,B>.2&&B<6.9&&p.near<130&&Math.random()<at*34){let mt=k((Math.random()-.5)*.6,nt.position.y+.4,(Math.random()-.5)*.6);ua(mt.x,mt.y,mt.z,(Math.random()-.5)*3,-5*G,(Math.random()-.5)*3,Po(["#ffb02e","#ff6a1e","#fff1c0","#c9ced4"]),.55,.55*G)}B>.2&&B-at<=.2&&p.t<20&&p.near<90&&Pe("air")}},cage(p,F){F([o(E(1.9,2,.35,22),"#8a5a33",0,.17,0),...[...Array(12)].filter((at,xt)=>xt>1).map((at,xt)=>o(E(.06,.06,3.2,6),"#d6a83a",Math.sin((xt+2)*.5236-.26)*1.6,1.9,Math.cos((xt+2)*.5236-.26)*1.6)),o(new An(1.6,.1,8,26),"#d6a83a",0,3.5,0,m),o(new nr(1.62,16,6,0,6.3,0,m),"#3fbf5a",0,3.5,0),o(T(.25),"#ffd23f",0,5.2,0)]);let k=F([o(x(1.5,2.9,.1,.03),"#f1c95a",.75,0,0),o(x(1,2.2,.12,.03),"#fbe7b0",.75,0,0)],-.75,1.9,1.5),G=F(Ff(20).map(at=>at),0,.4,0);G.scale.setScalar(.62);let nt=0,B=0;p.tick=at=>{nt=u(nt+(p.on?at*.7:-at*.7),0,1),k.rotation.y=-2*Math.min(1,nt*2.5);let xt=u(nt*1.6-.6,0,1);xt>0?(B+=at*1.15,G.position.set(Math.sin(B)*5.4*xt,.4+(5+Math.sin(B*2.3)*.8)*xt,Math.cos(B)*5.4*xt),G.rotation.set(0,B+m,Pn?0:Math.sin(p.t*9)*.16)):(G.position.set(0,.4,0),G.rotation.set(0,0,0))}},carousel(p,F){F([o(E(3.2,3.4,.4,30),"#d3203a",0,.2,0)]);let k=F([o(E(3,3,.2,30),"#fff1d8",0,.1,0),o(E(.3,.3,4.4,14),"#ffd23f",0,2.3,0),o(new mi(3.5,1.5,16),"#e2382c",0,5.1,0),o(new mi(2.3,1.06,16),"#fff6e4",0,5.42,0),o(new mi(1.1,.6,14),"#e2382c",0,5.75,0),o(T(.3),"#ffd23f",0,6.1,0),o(new An(3.4,.14,8,30),"#ffd23f",0,4.35,0,m),...[0,1,2,3].map(B=>o(E(.07,.07,4,8),"#ffd23f",Math.sin(B*m)*2.1,2.2,Math.cos(B*m)*2.1))],0,.4,0),G=[26,11,3,10].map((B,at)=>{let xt=F(Ff(B),Math.sin(at*m)*2.1,.9,Math.cos(at*m)*2.1,k);return xt.scale.setScalar(.62),xt.rotation.y=at*m+m,xt}),nt=0;p.tick=B=>{nt=A(nt,p.on?1.1:0,1-Math.exp(-B*1.2)),k.rotation.y+=nt*B,G.forEach((at,xt)=>{at.position.y=.9+Math.sin(p.t*2.6+xt*m)*.45*Math.min(1,nt)})},p.song=1},popcorn(p,F,k,G){F([o(x(2.6,1.9,2,.1),"#d3203a",0,1.3,0),...[-.9,0,.9].map(B=>o(x(.42,1.92,2.04,.03),"#fff6e4",B,1.3,0)),o(x(2.9,.3,2.3,.08),"#ffd23f",0,2.35,0),...[-1,1].map(B=>o(new zn(.45,.45,.22,16),"#23262b",B*1.05,.42,1.05,m)),o(E(.95,.6,.9,18),"#aeb9c0",0,2.9,0)]);let nt=0;p.tick=B=>{if(!(!p.on||p.near>90)){for(nt+=B*(Pn?7:p.t<10?20:9);nt>1;){nt--;let at=k(0,3.3,0),xt=Math.random()*6.28,At=(1+Math.random()*2.6)*G;ua(at.x,at.y,at.z,Math.cos(xt)*At,(6+Math.random()*4)*Math.sqrt(G),Math.sin(xt)*At,Po(["#fff8e0","#ffffff","#ffe9a0"]),1.3*Math.sqrt(G),.5*G,15)}p.p=(p.p||0)-B,p.p<0&&p.t<8&&(p.p=.16+Math.random()*.2,Pe("knock"))}}},radio(p,F,k,G){F([o(x(3.6,2.2,1.1,.2),"#c9603a",0,1.3,0),o(x(3.2,.5,1.14,.06),"#fff1d8",0,1.95,.02),o(x(1,.3,1.18,.04),"#2b2c31",0,1.95,.02),o(E(.05,.05,2.2,6),"#cfd3d8",1.4,3.2,0,0,0,-.4),...[-1,1].map(at=>o(E(.14,.14,.2,12),"#ffd23f",at*1.2,1.95,.6,m))]);let nt=[-1,1].map(at=>F([o(E(.66,.66,.14,20),"#23262b",0,0,0,m),o(E(.34,.2,.18,16),"#8b95a5",0,0,.04,m)],at*.95,1.05,.58)),B=0;p.tick=at=>{if(nt.forEach((xt,At)=>xt.scale.setScalar(p.on&&!Pn?1+.13*Math.abs(Math.sin(p.t*5.2+At)):1)),p.on&&p.near<80&&(B-=at)<0){B=.55;let xt=k((Math.random()-.5)*2,2.8,0);ua(xt.x,xt.y,xt.z,(Math.random()-.5)*1.6,2.4*G,(Math.random()-.5)*1.6,Po(Yd),1.7,.55*G,.4)}},p.song=2}},sg=[null,[[392,0],[523,.3],[659,.6],[784,.9],[659,1.2],[523,1.5],[587,1.8],[698,2.1],[880,2.4],[784,3],[659,3.3],[523,3.9]],[[523,0],[523,.22],[659,.44],[784,.88],[880,1.1],[784,1.32],[659,1.76],[587,2.2],[587,2.42],[698,2.64],[880,3.08],[784,3.3],[659,3.52],[523,3.96]]],qd=([p,F,k=0,G=1,nt],B,at)=>{let xt=new Nn,At={g:xt,kind:p,on:0,t:0,near:1e9,tick(){},set(ue,Je){if(At.on=ue?1:0,At.t=Je?99:0,ue&&!Je&&At.song)for(let[Xe,Wn]of sg[At.song])Pe("strike",Xe,.035,.6,Wn,"bell")}};xt.position.set(...F),xt.rotation.y=k,xt.scale.setScalar(G),B.add(xt);let mt=(ue,Je=0,Xe=0,Wn=0,vi=xt)=>{let $n=new Nn;return $n.add(P(ue)),$n.position.set(Je,Xe,Wn),vi.add($n),$n};return ig[p](At,mt,(ue,Je,Xe)=>xt.localToWorld(z.set(ue,Je,Xe)),G,nt),at&&At.set(1,!0),Ro.push(At),At},Vs=(p,F,k=6.2832)=>new An(p,F,8,18,k),rg={banana:()=>[o(Vs(.95,.24,2.3),"#ffd23f",0,.2,0,0,0,.42),o(T(.2),"#6b431d",.87,.58,0),o(T(.16),"#6b431d",-.85,.55,0)],bucket:()=>[o(E(.8,.58,1.15,20),"#2f74d0",0,.58,0),o(Vs(.8,.07),"#8fbaf0",0,1.15,0,m),o(E(.72,.72,.06,18),"#8fdcff",0,1.08,0),o(Vs(.78,.06,d),"#cfd3d8",0,1.15,0)],cheese:()=>[o(new zn(1.2,1.2,.85,3),"#ffd23f",0,.43,0),...[[.2,.87,.3],[-.35,.87,-.1],[.1,.87,-.5]].map(p=>o(T(.16),"#e0a91c",...p,0,0,0,1,.3,1))],battery:()=>[o(E(.5,.5,1,18),"#23262b",0,.5,0),o(E(.5,.5,.5,18),"#d6883a",0,1.25,0),o(E(.2,.2,.16,12),"#cfd3d8",0,1.58,0),o(x(.3,.1,.06,.01),"#ffd23f",0,.6,.5),o(x(.1,.3,.06,.01),"#ffd23f",0,.6,.5)],egg:()=>[o(T(.72,14),"#fff3d6",0,.88,0,0,0,0,1,1.24,1),...[[.3,1.2,.52],[-.4,.8,.5],[.5,.6,.3],[-.2,1.4,-.4],[-.55,1,-.3],[.3,.7,-.58]].map(p=>o(T(.16),"#7fc46a",...p,0,0,0,1,1,.6))],candy:()=>[o(E(.17,.17,1.5,12),"#fff",0,.75,0),o(Vs(.4,.17,d),"#fff",.4,1.5,0),o(T(.17),"#e2382c",.8,1.48,0),...[.2,.6,1,1.4].map(p=>o(E(.185,.185,.17,12),"#e2382c",0,p,0,0,0,.35)),...[.7,1.6,2.4].map(p=>o(T(.2),"#e2382c",.4-Math.cos(p)*.4,1.5+Math.sin(p)*.4,0,0,0,0,.8,.9,1))],bone:()=>[o(E(.24,.24,1.5,12),"#fff6e6",0,.45,0,0,0,m),...[-1,1].flatMap(p=>[o(T(.33),"#fff6e6",p*.8,.45,.25),o(T(.33),"#fff6e6",p*.8,.45,-.25)])],sock:()=>[o(E(.42,.42,1.3,14),"#ffffff",0,1.1,0),o(T(.44),"#e2382c",0,.44,0),o(T(.44),"#ffffff",0,.42,.4),o(T(.45),"#e2382c",0,.4,.75),...[1.1,1.5].map(p=>o(E(.435,.435,.2,14),"#e2382c",0,p,0))]},Zd=p=>typeof p=="number"?Ff(p):rg[p](),sc=(p,F)=>{let k=document.createElement("canvas");k.width=k.height=128;let G=k.getContext("2d");G.fillStyle="#fff",G.beginPath(),G.arc(64,64,62,0,7),G.fill(),G.fillStyle=p,G.beginPath(),G.arc(64,64,52,0,7),G.fill(),G.fillStyle=G.strokeStyle="#2a1520",G.lineWidth=10,G.lineCap=G.lineJoin="round",F(G);let nt=new Xr(k);return nt.colorSpace=bi,new Va({map:nt,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,transparent:!0})},zr={carry:sc("#ffd23f",p=>{p.beginPath(),p.roundRect(42,62,42,36,14),p.fill();for(let F=0;F<4;F++)p.beginPath(),p.roundRect(42+F*11,[40,32,34,42][F],9.5,36,5),p.fill();p.save(),p.translate(40,82),p.rotate(-.75),p.beginPath(),p.roundRect(-6,-24,11,30,5),p.fill(),p.restore()}),lever:sc("#ffd23f",p=>{p.beginPath(),p.moveTo(58,88),p.lineTo(82,46),p.stroke(),p.fillStyle="#d3203a",p.beginPath(),p.arc(84,42,13,0,7),p.fill(),p.fillStyle="#2a1520",p.beginPath(),p.roundRect(34,84,58,14,6),p.fill()}),push:sc("#ffd23f",p=>{p.beginPath(),p.moveTo(32,64),p.lineTo(82,64),p.moveTo(64,42),p.lineTo(86,64),p.lineTo(64,86),p.stroke(),p.fillRect(93,42,7,44)}),goal:sc("#6fdc7c",p=>{p.fillStyle="#d3203a",p.beginPath(),p.moveTo(64,98),p.bezierCurveTo(14,62,34,28,64,50),p.bezierCurveTo(94,28,114,62,64,98),p.fill()})},Of=(p,F)=>{let k=new Wa(zr[p.k]);k.renderOrder=9,k.visible=!1,h.add(k),p.sg=k,p.sh=F},ag=new Ds({color:"#5df07a",transparent:!0,opacity:.8,depthWrite:!1,side:Ei,fog:!1}),da=new En(new gl(1.5,2,32).rotateX(-m),ag),pr=P([o(new mi(.55,1.15,3).rotateX(m),"#ffd23f",0,0,0,0,0,0,1,.3,1)]),mr=new Wa(zr.goal);pr.castShadow=!1,mr.renderOrder=9;for(let p of[da,pr,mr])p.visible=!1,h.add(p);function og(p,F,k=h){let G=l.isDone(p),nt=new Nn,B=a(...F.p),at=a(...F.to),xt=F.gs||1.5,At=Math.atan2(B.x-at.x,B.z-at.z),mt=F.inside?a(at.x,at.y+F.inside,at.z):a(at.x+Math.sin(At+.62)*xt*2.1,0,at.z+Math.cos(At+.62)*xt*2.1);F.inside||(mt.y=F.at?F.at(mt.x,mt.z):at.y),nt.add(P(Zd(F.item))),nt.scale.setScalar(F.s||1);let ue=null;F.who!==void 0&&(ue=P(Zd(F.who)),ue.scale.setScalar(xt),ue.position.copy(at),ue.rotation.y=At,k.add(ue)),nt.position.copy(G?mt:B),nt.rotation.y=G?At:At+d,k.add(nt);let Je={id:p,k:"carry",g:nt,goal:ue,home:B,to:at,end:mt,f:At,into:k,done:G,say:F.say,thx:"Thank you!",gr:F.gr||xt*1.1+2.7,hop:0,sz:F.s||1};return Of(Je,2.3*(F.s||1)+1.4),ns.push(Je),Je}function lg(p,F,k=h){let G=l.isDone(p),nt=new Nn,B=new Nn,at=F.s||1.15;nt.add(P([o(x(1.5,.5,2.1,.1),"#5b6068",0,.25,0),o(x(1.52,.2,2.12,.04),"#ffd23f",0,.12,0),o(x(.3,.12,1.5,.03),"#23262b",0,.5,0)])),B.add(P([o(E(.13,.16,2.3,12),"#cfd3d8",0,1.1,0),o(T(.42,14),"#d3203a",0,2.4,0)])),B.position.y=.45,B.rotation.x=G?.62:-.62,nt.add(B),nt.position.set(...F.p),nt.rotation.y=F.ry||0,nt.scale.setScalar(at),k.add(nt);let xt={id:p,k:"lever",g:nt,arm:B,done:G,on:G,a:G?.62:-.62,m:qd(F.m,k,G),into:k,thx:"Good job!",sz:at};return Of(xt,4.3*at),ns.push(xt),xt}let cg={ball:p=>[o(T(p,20),"#e2382c",0,0,0),o(Vs(p*.96,p*.17),"#ffffff",0,0,0),o(Vs(p*.97,p*.13),"#2f74d0",0,0,0,0,m)],rock:p=>[o(new Fs(p*1.04,1),"#8d877c",0,0,0),o(new Fs(p*.6,0),"#a49d90",p*.46,p*.3,p*.3),o(new Fs(p*.55,0),"#77716a",-p*.5,-p*.2,p*.35)],meteor:p=>[o(new Fs(p*1.04,1),"#5c6288",0,0,0),...[[.6,.6,.5],[-.7,.3,.6],[.1,-.8,.6],[-.3,.5,-.85],[.8,-.3,-.5]].map(F=>o(T(p*.3),"#3f4466",F[0]*p,F[1]*p,F[2]*p,0,0,0,1,1,.8))],snow:p=>[o(T(p,20),"#ffffff",0,0,0),...[[.7,.5,.4],[-.5,.6,.5],[.2,-.6,.7]].map(F=>o(T(p*.2),"#dcebf7",F[0]*p,F[1]*p,F[2]*p))],gum:p=>[o(T(p,20),"#ff7fb3",0,0,0),o(Vs(p*.97,p*.16),"#ffffff",0,0,0,.6),o(T(p*.3),"#ffd1e4",p*.5,p*.6,p*.45)],log:p=>[o(E(p,p,4.6,18),"#8a5a33",0,0,0,m),...[-1,1].flatMap(F=>[o(E(p*.86,p*.86,.06,18),"#e3b77c",0,0,F*2.31,m),o(Vs(p*.45,.05),"#b98648",0,0,F*2.35)]),o(E(.25,.3,.7,8),"#8a5a33",0,p*1.05,.7),o(T(.4),"#5b9c4a",0,p*1.4,.75)],box:p=>[o(x(p*1.7,p*1.7,p*1.7,.12),"#c98a4e",0,0,0),...[-1,1].flatMap(F=>[o(x(p*1.76,p*.3,p*1.76,.04),"#9a5f2c",0,F*p*.66,0)]),o(x(p*.3,p*1.5,p*1.78,.03),"#9a5f2c",0,0,0),o(x(p*1.78,p*1.5,p*.3,.03),"#9a5f2c",0,0,0)]},hg={net:()=>[...[-1,1].flatMap(p=>[o(E(.17,.17,3.6,10),"#fff",p*2.7,1.8,1),o(E(.1,.1,3.2,8),"#fff",p*2.7,1.3,-.4,-.75)]),o(E(.17,.17,5.6,10),"#fff",0,3.6,1,0,0,m),...[...Array(8)].map((p,F)=>o(x(.05,3.2,.05,.01),"#dfe8ef",-2.45+F*.7,1.7,-.35,.72)),...[0,1,2,3,4].map(p=>o(x(5.4,.05,.05,.01),"#dfe8ef",0,.5+p*.62,-1.35+p*.52))],pad:()=>[o(E(2.3,2.5,.24,28),"#5b6068",0,.12,0),o(Vs(2.1,.12),"#ffd23f",0,.25,0,m)],snowman:()=>[o(T(1.75,20),"#fff",0,1.45,0),...[1,1.6,2.2].map(p=>o(T(.14),"#23262b",0,p,1.68-Math.abs(p-1.5)*.25)),...[-1,1].map(p=>o(E(.08,.1,2,7),"#6b431d",p*2.2,2.2,0,0,0,-p*.95))]};function fg(p,F,k=h){let G=l.isDone(p),nt=new Nn,B=new Nn,at=F.r||1.6,xt=a(...F.p);B.add(P(cg[F.what](at))),B.position.y=F.what==="box"?at*.85:at,nt.add(B),k.add(nt),nt.rotation.y=F.ry||0;let At={id:p,k:"push",what:F.what,g:nt,b:B,r:at,home:xt,p:xt.clone(),to:F.to?a(...F.to):null,pts:F.pts||null,into:k,done:G,stuck:0,thx:F.pts?"The track is clear!":"Good job!",sz:at,ry:F.ry||0,grow:F.what==="snow"};if(At.to){let mt=Math.atan2(xt.x-At.to.x,xt.z-At.to.z);At.f=mt;let ue=new Nn;ue.add(P(hg[F.goal]())),ue.position.copy(At.to),ue.rotation.y=mt,ue.scale.setScalar(at/1.6),k.add(ue),At.goal=ue,At.gk=F.goal,F.goal==="pad"&&(At.cap=P([o(E(1.8,1.8,.4,24),"#e2382c",0,.36,0)]),ue.add(At.cap)),F.goal==="snowman"&&(At.hat=P([o(T(.13),"#23262b",-.36,.2,.92),o(T(.13),"#23262b",.36,.2,.92),o(new mi(.16,.9,10),"#f2801b",0,-.05,1.3,m),o(E(.95,.95,.12,20),"#23262b",0,.82,0),o(E(.62,.66,.95,20),"#23262b",0,1.3,0),o(E(.67,.68,.2,20),"#d3203a",0,.96,0)]),At.hat.visible=!1,ue.add(At.hat))}return F.m&&(At.m=qd(F.m,k,G)),At.end=ug(At,F.rest),G&&(At.p.copy(At.end),Jd(At)),At.on=!G&&rc(At),pa(At),Of(At,at*2+1.9),ns.push(At),At}let rc=p=>l.rail?l.rail(p.p.x,p.p.z,p.p.y)<2.2+p.r*.55:!1,ug=(p,F)=>F?a(...F):p.gk==="snowman"?a(p.to.x,p.to.y+2.35*p.r/1.6,p.to.z):p.gk==="net"?a(p.to.x-Math.sin(p.f)*.1,p.to.y,p.to.z-Math.cos(p.f)*.1):p.gk==="pad"?a(p.to.x,p.to.y+.42*p.r/1.6,p.to.z):p.home.clone(),Jd=p=>{p.gk==="pad"&&(p.cap.position.y=-.22),p.gk==="snowman"&&(p.hat.visible=!0,p.hat.position.y=3.35,p.b.rotation.set(0,0,0))},pa=p=>{if(p.g.position.copy(p.p),p.grow){let F=p.done?.62:u(.62+p.home.distanceTo(p.p)*.03,.62,1);p.b.scale.setScalar(F),p.b.position.y=p.r*F}},Lo=p=>{let F=p.into;for(;F;){if(!F.visible)return!1;F=F.parent}return!0},As=p=>p.k==="push"?p.p:p.g.position,Ws=(p,F)=>Math.hypot(p.x-F.x,p.z-F.z);function dg(p,F){for(let k=0;k<20;k++)Ts(p.x+(f()-.5)*3,p.y+1.5,p.z+(f()-.5)*3,(f()-.5)*10,4+f()*7,(f()-.5)*10,k%3?F:"#ffd23f",1,.55,10)}function Bf(p,F){p.done=!0;let[k,G]=l.done(p.id);dg(F,p.k==="carry"?"#ff7fa8":"#7be07a"),[659,784,1047,1319].forEach((B,at)=>Pe("strike",B,.035,.8,at*.1,"bell"));let nt=k>=G;l.tell(nt?"You did every job!":p.thx+" "+k+" of "+G,3.2),Xi(nt?"You did every job!":p.thx),nt&&Pe("hooray"),Kd()}let Kd=()=>{let p=l.jobsDone?.();r("xjobs").hidden=!p||!ct.on,p&&(r("xjobs").lastElementChild.textContent=p[0]+" of "+p[1])};function zf(p){vn||p.done||p.fly||(vn=p,p.g.removeFromParent(),h.add(p.g),Pe("clunk"),l.tell(p.say,3.6),Xi(p.say))}function $d(){let p=vn;if(!p)return;vn=null;let F=ct.p.x+Math.sin(ct.face)*2*Math.max(1,p.sz*.8),k=ct.p.z+Math.cos(ct.face)*2*Math.max(1,p.sz*.8),G=ha(F,k,ct.p.y+.4);(G===null||ct.p.y-G>3||Ao(ct.p.x,ct.p.z,F,k,ct.p.y))&&(F=ct.p.x,k=ct.p.z,G=ct.p.y),p.g.position.set(F,G,k),p.g.visible=!0,Pe("knock")}function pg(p){vn=null;let F=p.g.position.clone();p.fly={a:F,b:p.end,t:0,h:2.4,then(){p.g.removeFromParent(),p.into.add(p.g),p.g.rotation.y=p.f,Pe("good"),p.hop=1.6,Bf(p,p.end)}}}function kf(p){p.wait>0||(p.on=!p.on,p.wait=.7,Co=.5,Pe("clunk"),p.m.set(p.on),p.done||(p.done=!0,setTimeout(()=>{fs||Bf(p,As(p))},700)))}let jd=p=>Ws(As(p),ct.p)<(p.k==="lever"?3.9:3.4)+p.sz*.6&&Math.abs(As(p).y-ct.p.y)<4,mg={open:'<path d="M3 11h18v9H3zM3.500 9 20 3l1 2.800L8 9.500z"/>',grab:'<path d="M7 12V5.500a1.300 1.300 0 0 1 2.600 0V4a1.300 1.300 0 0 1 2.600 0v1a1.300 1.300 0 0 1 2.600 0v1.500a1.300 1.300 0 0 1 2.600 0V15c0 4-2 6.500-5.500 6.500S7 20 5.600 17.500L3.400 13.600a1.300 1.300 0 0 1 2.200-1.300z"/>',pull:'<path d="M3 17h15v4H3zM9.500 15.500 15 6.200l1.800 1L12 16.500z"/><circle cx="17" cy="5" r="3"/>',drop:'<path d="M9 3h6v8h4.500L12 18.500 4.500 11H9zM4 20h16v2H4z"/>'};function ac(){let p=null;for(let k of ns){if(k.fly||!Lo(k)||k===vn||!(k.k==="lever"||k.k==="carry"&&!k.done&&!vn)||!jd(k))continue;let nt=Ws(As(k),ct.p);(!p||nt<p.d)&&(p={d:nt,t:k.k==="lever"?"pull":"grab",n:k.k==="lever"?"Pull":"Grab",f:()=>k.k==="lever"?kf(k):zf(k)})}let F=ve();return F&&(!p||p.d>2.6)&&(p={t:"open",n:"Open",f:()=>ye(F)}),p||(vn?{t:"drop",n:"Put down",f:$d}:null)}function gg(p,F){let k=null;for(let nt of ns){if(nt.fly||nt===vn||!Lo(nt)||nt.done&&nt.k!=="lever")continue;let B=O.copy(As(nt));B.y+=nt.sz*1.1;let at=B.distanceTo(nn.position);if(at>70)continue;let xt=Ce(B);if(!xt)continue;let At=Math.hypot(xt[0]-p,xt[1]-F);At<Math.max(38,innerHeight*nt.sz*1.3/at)&&(!k||At<k.e)&&(k={q:nt,e:At})}if(!k)return!1;let G=k.q;return ct.on?G.k==="push"?l.tell("Walk into it to push it!",2.4):jd(G)?G.k==="lever"?kf(G):zf(G):l.tell("Walk closer!",1.8):(l.tell("Get out to reach it!",2.4),Hf(3)),!0}let ma=0,Hf=p=>{ma=Math.max(ma,p)},xg=(p,F,k)=>{if(Math.hypot(F-p.home.x,k-p.home.z)>(p.pts?15:38)||Ao(p.p.x,p.p.z,F,k,p.p.y+.5)||l.far&&!l.far(F,k))return!1;let G=p.r*.72;for(let nt=0;nt<9;nt++){let B=nt*.7854,at=nt<8?ur(F+Math.cos(B)*G,k+Math.sin(B)*G):ur(F,k);if(at!==at||at>p.p.y+(l.climb||1.25)||at<p.p.y-3||at<(l.wet??-1e9)+.3)return!1}return!0},Qd=(p,F,k,G)=>{if(p.what!=="box"){if(p.what==="log"){let nt=Math.sin(p.ry),B=Math.cos(p.ry);p.b.rotateZ((k*nt-F*B)*G/p.r);return}z.set(k,0,-F),p.b.quaternion.premultiply(new Ni().setFromAxisAngle(z,G/(p.r*p.b.scale.x)))}};function tp(p,F,k){let G=ct.p.x+p,nt=ct.p.z+F;for(let B of ns){if(B.k!=="push"||Math.abs(B.p.y-ct.p.y)>2.8||!Lo(B))continue;let at=B.p.x-G,xt=B.p.z-nt,At=Math.hypot(at,xt)||.01,mt=B.r*(B.grow?B.b.scale.x:1)+.55;if(At>=mt)continue;let ue=at/At,Je=xt/At,Xe=Math.hypot(p,F)||1e-6,Wn=p/Xe,vi=F/Xe;if(B.done||B.fly||ue*Wn+Je*vi<.3){G=B.p.x-ue*mt,nt=B.p.z-Je*mt;continue}{let di=B.p.x-ct.p.x,Zi=B.p.z-ct.p.z,Rs=Math.hypot(di,Zi);Rs>.3&&(ue=di/Rs,Je=Zi/Rs)}let $n=Wn*.55+ue*.45,qi=vi*.55+Je*.45,gr=0,hc=0;if(B.pts){let di=null,Zi=1e9;for(let Vf of B.pts){let up=Math.hypot(Vf[0]-B.p.x,Vf[1]-B.p.z);up<Zi&&(Zi=up,di=Vf)}let Rs=$n*di[2]+qi*di[3];Math.abs(Rs)>.25&&(gr=di[2]*Math.sign(Rs),hc=di[3]*Math.sign(Rs))}else if(B.to){let di=Ws(B.to,B.p)||1;gr=(B.to.x-B.p.x)/di,hc=(B.to.z-B.p.z)/di}$n*gr+qi*hc>.15&&($n+=gr*1.3,qi+=hc*1.3);let hp=Math.hypot($n,qi)||1;$n/=hp,qi/=hp;let Do=Xe*.6,fp=!1;for(let[di,Zi]of[[$n,qi],[Math.sign($n)*Math.min(1,Math.abs($n)*1.2),0],[0,Math.sign(qi)*Math.min(1,Math.abs(qi)*1.2)]])if(Math.abs(di)+Math.abs(Zi)>.3&&xg(B,B.p.x+di*Do,B.p.z+Zi*Do)){B.p.x+=di*Do,B.p.z+=Zi*Do,Qd(B,di,Zi,Do),fp=!0;break}if(ec=.18,!fp)B.stuck+=k,G=ct.p.x,nt=ct.p.z,Math.hypot(B.p.x-G,B.p.z-nt)<mt-.05&&(G=B.p.x-ue*mt,nt=B.p.z-Je*mt),B.stuck>1.1&&(B.stuck=0,yg(B));else{B.stuck=Math.max(0,B.stuck-k*2);let di=ue+($n-ue)*Math.min(1,k*5),Zi=Je+(qi-Je)*Math.min(1,k*5),Rs=Math.hypot(di,Zi)||1;G=B.p.x-di/Rs*mt,nt=B.p.z-Zi/Rs*mt,_g(B)}}return[G,nt]}function _g(p){let F=ur(p.p.x,p.p.z);F===F&&F<p.p.y+1.3&&(p.p.y=A(p.p.y,F,.3)),p.on=rc(p),p.rt=(p.rt||0)+1,p.rt%16===0&&Pe("knock"),pa(p);let k=null;if(p.pts){let G=1e9,nt;for(let B of p.pts){let at=Math.hypot(B[0]-p.p.x,B[1]-p.p.z);at<G&&(G=at,nt=B)}if(G>3.9+p.r*.3){let B=Math.sign((p.p.x-nt[0])*nt[2]+(p.p.z-nt[1])*nt[3]);k=a(p.p.x+nt[2]*B*1.6,p.p.y,p.p.z+nt[3]*B*1.6);let at=ur(k.x,k.z);at===at&&Math.abs(at-k.y)<1.5?k.y=at:k.copy(p.p)}}else p.to&&Ws(p.p,p.to)<(p.gk==="net"?2.9:p.gk==="snowman"?3.5:2)*p.r/1.6&&(k=p.end);k&&(p.fly={a:p.p.clone(),b:k,t:0,h:p.gk==="snowman"?4:p.gk?.7:0,roll:1,then(){Jd(p),p.m&&(p.m.set(1),Pe("clunk")),p.on=!1,Bf(p,p.p),pa(p)}})}let yg=p=>{l.tell("Oops! Try again!",2),p.fly={a:p.p.clone(),b:p.home,t:0,h:6,then(){p.p.copy(p.home),p.on=rc(p),pa(p),Pe("knock")}}};function vg(p){if(l.solid&&!l.solid())return;let[F]=l.cars()[0],k=l.k();S.set(0,0,1).applyQuaternion(F.quaternion);let G=null;for(let nt of ns){if(nt.k!=="push"||!nt.on||nt.done||nt.fly||!Lo(nt)||Math.abs(nt.p.y-F.position.y+Bn.dy)>3)continue;let B=nt.p.x-F.position.x,at=nt.p.z-F.position.z,xt=Math.hypot(B,at),At=B*S.x+at*S.z,mt=Math.abs(B*S.z-at*S.x);if(At<=0||xt>52||mt>2.6+At*.3)continue;let ue=xt-3.6*k-nt.r-1.6;(!G||ue<G.gap)&&(G={q:nt,gap:ue})}if(!G){Gs=null,fa=0;return}if(l.cap(G.gap<.5?0:G.gap*.95+.4),!(G.gap>=1.6)){if(Gs!==G.q){Gs=G.q,fa=0,l.halt(),Pe("brakes");let nt={log:"A log",rock:"A rock",meteor:"A rock",ball:"A ball",gum:"A gumball",snow:"A snowball",box:"A box"}[G.q.what];l.tell(nt+" is on the track! Get out and push it!",4.5),Xi("Something is on the track! Get out and push it away!")}fa+=p,Hf(.4),fa>16&&fa-p<=16&&l.tell("Get out and push it!",3.5),fa>60&&Gf(G.q)}}let Gf=p=>{let F=[p.p.x,p.p.z,1,0],k=1e9;for(let nt of p.pts||[]){let B=Math.hypot(nt[0]-p.p.x,nt[1]-p.p.z);B<k&&(k=B,F=nt)}let G=p.pts?p.end:p.home;p.done=!!p.pts,p.fly={a:p.p.clone(),b:G,t:0,h:2,roll:1,then(){p.p.copy(G),p.on=p.done?!1:rc(p),pa(p)}},Gs=null,l.start(),l.tell("It rolled away! Off we go!",3)};function Mg(p){let F=$t(),k=Ut();ng(p),Co>0&&(Co-=p),ec>0&&(ec-=p);for(let mt of Ro)mt.near=mt.g.position.distanceTo(F),mt.near<170&&(mt.t+=p,mt.tick(p));let G=null,nt=!!fe?.visible;for(let mt in zr)zr[mt].depthTest=nt;for(let mt of ns){if(mt.wait>0&&(mt.wait-=p),mt.k==="lever"&&(mt.a=A(mt.a,mt.on?.62:-.62,1-Math.exp(-p*11)),mt.arm.rotation.x=mt.a),mt.fly){let Xe=mt.fly;Xe.t=Math.min(1,Xe.t+p*1.7);let Wn=Xe.t*Xe.t*(3-2*Xe.t),vi=mt.k==="push"?mt.p:mt.g.position;Xe.roll&&mt.k==="push"&&mt.what!=="box"&&Qd(mt,(Xe.b.x-Xe.a.x)/(Ws(Xe.a,Xe.b)||1),(Xe.b.z-Xe.a.z)/(Ws(Xe.a,Xe.b)||1),p*3),vi.lerpVectors(Xe.a,Xe.b,Wn),vi.y+=Math.sin(Xe.t*d)*Xe.h,mt.k==="push"&&pa(mt),Xe.t>=1&&(mt.fly=null,Xe.then())}if(mt.goal&&mt.k==="carry"){mt.hop=Math.max(0,mt.hop-p);let Xe=Ws(mt.to,F);mt.goal.position.y=mt.to.y+(Pn?0:mt.hop>0?Math.abs(Math.sin(mt.hop*9))*1.2:!mt.done&&Xe<26?Math.abs(Math.sin(qn*4))*.35:0)}let ue=k&&!mt.done&&!mt.fly&&mt!==vn&&!l.busy?.()&&Lo(mt),Je=1e9;if(ue&&(Je=As(mt).distanceTo(F)),mt.sg.visible=ue&&Je<(ct.on?95:70)&&!(ct.on&&Je<2.5),mt.sg.visible){let Xe=As(mt),Wn=u(Xe.distanceTo(nn.position)*.062,1.3,5);mt.sg.position.set(Xe.x,Xe.y+mt.sh+(Pn?0:Math.sin(qn*3+mt.id)*.22),Xe.z),mt.sg.scale.setScalar(Wn)}ue&&Je<(l.reach||80)&&(!G||Je<G.d)&&!Ao(F.x,F.z,As(mt).x,As(mt).z,F.y+1)&&(G={q:mt,d:Je})}let B=ct.on?vn?vn.to:G&&G.q.k==="push"&&G.q.to&&G.d<7?G.q.to:G?As(G.q):null:null,at=ct.on?vn?vn.to:G&&G.q.k==="push"&&G.q.to&&G.d<16?G.q.to:null:vn?vn.to:null;if(pr.visible=!!B&&Ws(B,ct.p)>5,pr.visible){let mt=Math.atan2(B.x-ct.p.x,B.z-ct.p.z),ue=2.1+(Pn?0:Math.sin(qn*5)*.18);pr.position.set(ct.p.x+Math.sin(mt)*ue,ct.p.y+.55,ct.p.z+Math.cos(mt)*ue),pr.rotation.y=mt}if(da.visible=mr.visible=!!at&&k,at){let mt=vn?Math.max(1,vn.gr*.45):1.6;da.position.set(at.x,at.y+.35,at.z),da.scale.setScalar(mt*(Pn?1:1+Math.sin(qn*4)*.06)),mr.position.set(at.x,at.y+(vn?vn.gr*1.15+1.2:4.6),at.z),mr.scale.setScalar(u(mr.position.distanceTo(nn.position)*.066,1.5,5.5))}if(ct.on){if(ma=0,vn){let mt=vn.g,ue=vn.sz>1.3?2.75:2.62;mt.visible=!0,mt.position.set(Ze.g.position.x+Math.sin(ct.face)*.1,Ze.g.position.y+ue,Ze.g.position.z+Math.cos(ct.face)*.1),mt.rotation.y=ct.face+(Pn?0:Math.sin(qn*6)*.05*ct.go),Ws(vn.to,ct.p)<vn.gr&&Math.abs(vn.to.y-ct.p.y)<6&&pg(vn)}G&&G.q.k==="push"&&G.d<G.q.r+3.4&&!G.q.hi&&(G.q.hi=1,l.tell("Walk into it to push it!",2.6))}else if(k&&(vn&&(vn.g.visible=!1),vg(p),tc>0&&(tc-=p),G&&G.d<32&&l.can()&&l.speed()<40&&(Hf(.3),!G.q.nud&&tc<=0))){G.q.nud=1,tc=28;let mt={carry:"Somebody needs help! Get out!",lever:"Get out and pull the lever!",push:G.q.on?"":"Get out and push!"}[G.q.k];mt&&(l.tell(mt,3),eg++<4&&Xi(mt))}let xt=!!Gs&&!ct.on;r("xout").bl!==xt&&(r("xout").bl=xt,e.classList.toggle("xb",xt)),ma=Math.max(0,ma-p);let At=ma>0;r("xout").hot!==At&&(r("xout").hot=At,r("xout").classList.toggle("hot",At))}let bg=()=>{vn=null,Gs=null;for(let p of ns)for(let F of[p.g,p.goal,p.sg])F&&(F.removeFromParent(),F!==p.sg&&F.traverse(k=>k.geometry?.dispose()));for(let p of Ro)p.g.removeFromParent(),p.g.traverse(F=>{F.geometry?.dispose(),p.kind==="lamps"&&F.material?.emissiveIntensity!==void 0&&!F.geometry?.attributes.color&&F.material.dispose()});ns.length=Ro.length=0;for(let p of Uf)p.l=0;Io=1,da.visible=pr.visible=mr.visible=!1},Sg=()=>[dr,da,pr,mr,...ns.flatMap(p=>[p.sg,...p.k==="lever"||p.done&&!p.fly?[]:[p.g],...p.k==="push"&&p.goal&&(p.gk==="net"||!p.done)?[p.goal]:[]])];function ep(){if(ct.on||!l.can())return;Pe("brakes"),l.stop();let[p]=l.cars()[0],F=l.k(),k=a(0,0,1).applyQuaternion(p.quaternion);ct.on=!0,ct.p.copy(p.position),ct.yaw=Math.atan2(k.x,k.z),ct.face=ct.yaw,ct.pit=.42,ct.p.y+=1.2,Ql();let G=null;for(let nt of[3,3.8,5,6.5,8])for(let B of[0,2.5,-2.5,-5])for(let at of[1,-1]){if(G)break;let xt=p.position.x+(k.z*at*nt+k.x*B)*Math.sqrt(F),At=p.position.z+(-k.x*at*nt+k.z*B)*Math.sqrt(F),mt=ha(xt,At,ct.p.y);mt!==null&&ct.p.y-mt<12&&!Ao(p.position.x,p.position.z,xt,At,mt)&&(G=a(xt,mt,At))}if(!G){if(ct.on=!1,Gs){Gf(Gs);return}l.start(),l.tell("Not here! Drive on a little.",2.4);return}ct.p.copy(G),ct.p.y+=.8,ct.vy=3,ct.air=1,ct.face=Math.atan2(G.x-p.position.x,G.z-p.position.z),Ql();{let nt=p.position.x-G.x,B=p.position.z-G.z,at=Math.hypot(nt,B)||1;ct.yaw=Math.atan2(k.x*.75+nt/at*.66,k.z*.75+B/at*.66)}Ze.g.visible=!0,r("xwalk").hidden=!1,e.classList.add("xw"),l.on?.(),Pe("knock"),Xi("Let's go for a walk!"),l.tell(matchMedia("(pointer:coarse)").matches?"Push the circle to walk":"Walk with the arrow keys",3.4),cc=!0,Df="?",Kd()}function oc(p){if(ct.on){if(p&&vn){let F=vn;vn=null,F.g.removeFromParent(),F.into.add(F.g),F.g.position.copy(F.home),F.g.visible=!0}ct.on=!1,Ze.g.visible=!1,r("xwalk").hidden=!0,e.classList.remove("xw"),ct.sx=ct.sz=0;for(let F in H)delete H[F];ga=null,r("xknob").style.translate="",$=L=0,r("xjobs").hidden=!0,vn&&(vn.g.visible=!1,p||l.tell("It rides along with you!",2.4)),l.off?.(),p||(Pe("clunk"),l.start(),Xi("All aboard!"))}}r("xout").onclick=()=>ep(),r("xin").onclick=()=>oc();let np=()=>{ct.air||(ct.vy=12.4,ct.air=1,Pe("knock"))};r("xjump").onclick=np,r("xopen").onclick=()=>ac()?.f();let ga=null,No=r("xstick"),ip=p=>{let F=No.getBoundingClientRect(),k=F.width*.36,G=(p.clientX-F.x-F.width/2)/k,nt=(p.clientY-F.y-F.height/2)/k,B=Math.hypot(G,nt);B>1&&(G/=B,nt/=B),ct.sx=G,ct.sz=nt,r("xknob").style.translate=G*k+"px "+nt*k+"px"};No.addEventListener("pointerdown",p=>{ga=p.pointerId;try{No.setPointerCapture(ga)}catch{}ip(p),p.preventDefault()}),No.addEventListener("pointermove",p=>{p.pointerId===ga&&ip(p)});for(let p of["pointerup","pointercancel","lostpointercapture"])No.addEventListener(p,F=>{F.pointerId===ga&&(ga=null,ct.sx=ct.sz=0,r("xknob").style.translate="")});let sp={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"},lc=p=>{if(!ct.on)return;let F=sp[p.key]||sp[p.key.toLowerCase()];if(F)H[F]=p.type==="keydown";else if(p.type==="keydown"&&!p.repeat)if(p.key===" ")np();else if(p.key==="e"||p.key==="Enter"){if(n.activeElement?.tagName==="BUTTON"&&p.key==="Enter")return;let k=ac();k?k.f():oc()}else if(p.key==="Escape")oc();else return;else return;p.preventDefault(),p.stopImmediatePropagation()},rp=()=>{for(let p in H)delete H[p]};addEventListener("keydown",lc,!0),addEventListener("keyup",lc,!0),addEventListener("blur",rp);function Eg(p){let F=ct.sx+(H.r?1:0)-(H.l?1:0),k=ct.sz+(H.d?1:0)-(H.u?1:0),G=Math.min(1,Math.hypot(F,k));if(ct.hand>0&&(ct.hand-=p),ct.go=A(ct.go,G,1-Math.exp(-p*9)),G>.08){let At=Math.atan2(-F,-k)+ct.yaw,mt=(l.speed4||8.5)*G,ue=Math.sin(At)*mt*p,Je=Math.cos(At)*mt*p;ct.face+=j(At-ct.face)*(1-Math.exp(-p*12)),!U&&ct.hand<=0&&(ct.yaw+=j(At-ct.yaw)*(1-Math.exp(-p*(Math.abs(j(At-ct.yaw))>2.4?0:1.1))));let Xe=ha(ct.p.x,ct.p.z,ct.p.y),Wn=(vi,$n)=>Ao(ct.p.x,ct.p.z,vi,$n,ct.p.y)||l.far&&!l.far(vi,$n)?!1:Xe===null||ha(vi,$n,ct.p.y)!==null;for(let[vi,$n]of[[ue,Je],[ue,0],[0,Je]])if((vi||$n)&&Wn(ct.p.x+vi,ct.p.z+$n)){let[qi,gr]=tp(vi,$n,p);(qi===ct.p.x+vi&&gr===ct.p.z+$n||Wn(qi,gr))&&(ct.p.x=qi,ct.p.z=gr);break}}let nt=ha(ct.p.x,ct.p.z,ct.p.y);nt===null&&(nt=ur(ct.p.x,ct.p.z),nt<=ct.p.y+Vd||(nt=ct.p.y)),ct.vy-=30*p,ct.p.y+=ct.vy*p,ct.p.y<=nt||!ct.air&&ct.p.y-nt<1.1&&ct.vy<=0?(ct.air&&ct.vy<-9&&Pe("knock"),ct.p.y=ct.p.y<nt&&!ct.air?A(ct.p.y,nt,1-Math.exp(-p*22)):nt,nt-ct.p.y<.02&&(ct.p.y=nt),ct.vy=0,ct.air=0):ct.p.y-nt>1.1&&(ct.air=1),(Math.hypot(ct.p.x-wo,ct.p.z-To)>5||Math.abs(ct.p.y-Hd)>.7||qn-Gd>1.5)&&Ql(),ct.ph+=p*ct.go*(ct.air?4:15);let B=Math.sin(ct.ph)*ct.go*.95;Ze.g.position.copy(ct.p),Ze.g.rotation.y=ct.face,Ze.legs[0].rotation.x=B,Ze.legs[1].rotation.x=-B;{let At=vn?-2.95:ec>0?-1.5:ct.air?-2.5:null;Ze.arms[0].rotation.x=At??-B,Ze.arms[1].rotation.x=At??(Co>0?-1.9+Math.sin(Co*12)*.5:B)}Ze.g.position.y+=Math.abs(Math.cos(ct.ph))*.09*ct.go,Ze.head.rotation.z=Pn?0:Math.sin(qn*1.7)*.04;let at=ac(),xt=at?.t||"";xt!==Df&&(Df=xt,r("xopen").hidden=!at,at&&(r("xopen").innerHTML='<svg viewBox="0 0 24 24">'+mg[xt]+"</svg>"+at.n))}let cc=!1,ap=null,op=a(),lp=a();function wg(p){let F=innerHeight>innerWidth,k=Ut();if(U)X=1.5;else if(X>0)X-=p;else if(!ct.on){let B=Math.exp(-p*3.2);$*=B,L*=B}if(ct.on&&!l.busy?.()){let B=F?11:9.5,at=ct.p.y+2.1,xt=Math.cos(ct.pit),At=Math.sin(ct.pit);S.set(ct.p.x-Math.sin(ct.yaw)*B*xt,at+B*At,ct.p.z-Math.cos(ct.yaw)*B*xt);let mt=ur(S.x,S.z);mt===mt&&S.y<mt+.7&&(S.y=mt+.7),S.y<ct.p.y+.5&&(S.y=ct.p.y+.5),O.set(ct.p.x,at,ct.p.z);let ue=cc?1:1-Math.exp(-p*(U?16:7));op.lerp(S,ue),lp.lerp(O,cc?1:1-Math.exp(-p*12)),cc=!1,nn.position.copy(op),nn.lookAt(lp),cp(F?66:52);for(let Je of l.arrows())Je.visible=!1;return}let G=l.cabOn()&&k&&!l.busy?.();G&&pe(),fe&&(fe.visible=G);let[nt]=l.cars()[0];if(Tt!==+G&&(Tt=+G),nt.visible=!G,G){nt.updateMatrixWorld(),fe.position.copy(nt.position),fe.quaternion.copy(nt.quaternion),fe.scale.setScalar(nt.scale.x);let B=l.speed();Ft.needle.forEach((At,mt)=>{At.rotation.z=mt?-.5+Math.sin(qn*.7)*.12:2.1-u(B/22,0,1)*4.2}),Ft.lever.rotation.x=A(Ft.lever.rotation.x,l.going()?.45:-.45,1-Math.exp(-p*8)),we=Math.max(0,we-p),Ft.cord.position.y=3.9-Math.sin(Math.min(1,we*2)*d)*.16,Ft.cord.rotation.z=Pn?0:Math.sin(qn*3.1)*.03*Math.min(1,B/6),Ft.fire&&Ft.fire.material.color.setHSL(.07+Math.sin(qn*9)*.015,1,.55+Math.sin(qn*13)*.06),fe.updateMatrixWorld(),S.set(0,3.12,-1.05+Math.sin(u($,-m,m))*0).applyMatrix4(fe.matrixWorld),Pn||(S.y+=Math.sin(qn*11)*.008*Math.min(1,B/8)),nn.position.copy(S);let at=$,xt=-.1-L*.9;O.set(Math.sin(at)*Math.cos(xt),Math.sin(xt),Math.cos(at)*Math.cos(xt)).applyQuaternion(fe.quaternion),nn.up.set(0,1,0),nn.lookAt(O.add(S)),cp(F?78:64);return}if(k&&(Math.abs($)>.002||Math.abs(L)>.002)){O.copy(nt.position),O.y+=1.6,S.subVectors(nn.position,O);let B=S.length(),at=Math.atan2(S.x,S.z)+$,xt=u(Math.asin(u(S.y/B,-1,1))+L,.06,1.45);nn.getWorldDirection(z),z.multiplyScalar(B).add(nn.position),nn.position.set(O.x+Math.sin(at)*Math.cos(xt)*B,O.y+Math.sin(xt)*B,O.z+Math.cos(at)*Math.cos(xt)*B),nn.lookAt(z.lerp(O,Math.min(1,(Math.abs($)+Math.abs(L))*1.6)))}}let cp=p=>{nn.fov!==p&&(l.fov?.(p),nn.fov=p,nn.updateProjectionMatrix())};function Tg(p){en(p),ct.on&&Eg(p),Mg(p);let F=Ut(),k=F&&!ct.on;ap!==k&&(ap=k,r("xout").hidden=!k),k&&e.classList.toggle("xp",!l.can()),F&&!rt&&!ct.on&&lt>0&&(lt-=p)<=0&&l.tell(matchMedia("(pointer:coarse)").matches?"Slide your finger to look around":"Hold the right mouse button to look around",3.6)}return{JOBS:ns,MS:Ro,addCarry:og,addLever:lg,addPush:fg,act:ac,grab:zf,letGo:$d,pull:kf,shove:tp,get hold(){return vn},get blocked(){return Gs},clear4:Gf,barG:Hn,goldM:Nt,cam4:nn,step:Tg,camera:wg,addBox:It,addDoor:Zt,BOX:ne,openBox:ye,getOut:ep,getIn:oc,nearBox:ve,tapBox:Ne,scan:Ql,stand:ha,hAt:ur,w:ct,get on(){return ct.on},get p(){return ct.p},get cab(){return fe},look(p,F){$=p,L=F,X=9},get yaw(){return $},end(){removeEventListener("keydown",lc,!0),removeEventListener("keyup",lc,!0),removeEventListener("blur",rp),ps.dispose();for(let p in zr)zr[p].map.dispose(),zr[p].dispose();Hn.dispose(),Nf.dispose()},clear(){for(let p of ne)p.g.removeFromParent(),p.g.traverse(F=>F.geometry&&F.geometry!==Hn&&F.geometry.dispose());ne.length=0,bg()}}})({cars:()=>fi,k:()=>1,steam:()=>Fr[1]===2,kind:()=>ho,color:()=>t.color||St[0],speed:()=>Tn,going:()=>ai,toggle:()=>r("go").click(),horn:()=>Gl(),ride:()=>ei==="ride",can:()=>ei==="ride"&&!yn&&!ke&&!_i&&Br<=0&&go<=0&&Math.abs(fi[0][0].position.y)<1.2,busy:()=>!1,cabOn:()=>Ii===1&&!ke&&!(yn&&yn.stage==="chase"),hide:()=>[Fi,hr,...Ur.map(l=>l.m),...yo],wet:-1.9,speed4:10,far:(l,d)=>Math.hypot(l-fi[0][0].position.x,d-fi[0][0].position.z)<185,stop(){ai=0,Tn=0,oa=0,ts(),Ii&&(Ii=0,r("view").textContent="View")},start(){ai=1,ts()},on(){},off(){ql=!0,r("fork").k="",r("fork").hidden=!0},arrows:()=>Object.values(yo),fov:()=>{},tell:(l,d)=>oi(l,"big",d),found(l){return ge.gold[l]=1,ge.bonus=(ge.bonus||0)+5,fr(),us(),lr=!0,[ra(ge.gold),33]},cap(l){Tn>l&&(Tn=l)},halt(){ai=0,ts()},rail:(l,d)=>Ae(l,d,po),reach:85,climb:1.9,isDone:l=>(ge.jobs[l]||0)>_f(),jobsDone:()=>[[...Array(33).keys()].filter(l=>(ge.jobs[l]||0)>_f()).length,33],done(l){return ge.jobs[l]=_f()+1,ge.bonus=(ge.bonus||0)+5,fr(),us(),lr=!0,this.jobsDone()}});r("go").onclick=()=>{if(!_i){if(r("go").classList.remove("hot"),yn&&yn.stage==="tap"){oi(yn.tap,"",2);return}ai=ai?0:1,Pe(ai?"clunk":"brakes"),ts()}},r("fast").onclick=()=>{_i||(oa=Bn.tap(),yn&&yn.stage==="tap"||(ai=1,ts()),Tf(3))},r("toot").onclick=Gl,r("L").onclick=()=>vo(0),r("R").onclick=()=>vo(1),r("tap").onclick=wf,r("c").onpointerdown=l=>{dd(l.clientX,l.clientY)||wf()},r("view").onclick=()=>{Ii=(Ii+1)%3,r("view").textContent=["View","Driver","Sky"][Ii]},r("mapb").onclick=Yl,r("mapx").onclick=()=>{r("map").hidden=!0,ei="ride"},r("start").onclick=()=>{r("cover").hidden=!0,ei="ride",ai=1,ts(),oi("Explore! Find every place.","",4)};let Bd=l=>{let d=l.key,u=n.activeElement;if(d==="Escape"){l.stopPropagation(),ei==="map"?r("mapx").click():jl();return}if(d==="ArrowLeft")vo(0);else if(d==="ArrowRight")vo(1);else if(d===" ")u?.tagName!=="BUTTON"&&r("go").click();else if(d==="ArrowUp")r("fast").click();else if(d==="w")Gl();else if(d==="j")Bn.btn.hidden||Bn.btn.click();else if(d==="m")ei==="map"?r("mapx").click():Yl();else return;(d!==" "||u?.tagName!=="BUTTON")&&l.preventDefault()},zd=()=>{Eo=0};addEventListener("keydown",Bd,!0),document.addEventListener("visibilitychange",zd);let kd=()=>{if(!fs){fs=!0,yi.end(),cancelAnimationFrame(Ud),us(),removeEventListener("resize",$l),removeEventListener("keydown",Bd,!0),document.removeEventListener("visibilitychange",zd);try{h.traverse(l=>{l.geometry?.dispose();for(let d of[].concat(l.material||[]))d.map?.dispose(),d.dispose()}),h.environment?.dispose(),cn.dispose(),cn.forceContextLoss()}catch{}e.remove()}},jl=(l="done",d)=>{kd(),ta=null,Pe(l,d)};r("back").onclick=()=>{Pe("knock"),jl()},r("home").onclick=()=>{Pe("knock"),jl("home")},r("c").addEventListener("webglcontextlost",l=>{l.preventDefault(),fs||jl("done","no3d")});{let l=la.legs.findIndex(S=>Xt[S.edge].kind==="ring"),d=Xt[la.legs[l].edge],u=d.a===la.id&&d.la===l?1:0,A=u?d.a:d.b;if(mo(d,u?0:1),_n=13,_n>d.len*.9){sn.length=0;let S=Xt.find(O=>O.kind==="ring"&&O.land===0&&O.len>16)||d;mo(S,0),_n=Math.min(S.len*.6,13)}}{let l=Object.keys(ge.friends).filter(d=>!ge.off[d]);l.length||uo(null);for(let d of l)uo(+d);for(let d in ge.off)Td(+d);yf(),ui.forEach((d,u)=>d.o=7.5+fo*u)}ei="cover",fr(),ts(),_d(),Mn(0);for(let l=0;l<9;l++)Kl();return requestAnimationFrame(Fd),s.X={XTRA:yi,gl:cn,builtL:Ln,CEN:Te,ang:()=>Math.atan2(Or.x,Or.z),pos:()=>fi[0][0].position.clone(),get st(){return{state:ei,s:_n,sp:Tn,want:ai,ask:kn&&{n:kn.n.id,l:kn.l,w:kn.w},choice:Oi,turn:!!ke,haz:yn&&{k:yn.kind,n:yn.name,st:yn.stage,gap:yn.d-_n},land:po,e:sn.at(-1).e?.id,len:sn.at(-1).len,jobs:In.length,q3:So,fps:bo}},S:ge,N:Ie,E:Xt,LINKS:jt,step:l=>{for(let d=0;d<l;d++)Ld(1/30),d%6===0&&Kl()},pick:vo,whistle:Gl,tapHaz:wf,WH:Ur,heard:sa,takeAt:dd,cam:nn,draw(){cn.render(h,nn)},render(){Nd(.5),pd(.03),Dd(0),cn.render(h,nn)},info:()=>cn.info.render,view:l=>{Ii=l},go(l){ai=l,ts()},SPD:Bn,fast(){oa=Bn.tap()},openMap:Yl,hold(){ei="hold"},ride(){ei="ride",r("cover").hidden=!0},jump(l,d,u){sn.length=0,ke=null,Br=0,go=0,mo(Xt[l],d),_n=u,Tn=0,ql=!0,_i=null,Mf()},get TL(){return Es},get cars(){return ui.map(l=>l.L)},ends:()=>[fi[0][0].position.clone(),ui.at(-1).v.position.clone()],at:l=>ws(_n-l,a(0,0,0)).clone(),getOff:Ad,getOn:Rd,homes:ds,WISH:Hs,addCar(l){ge.friends[l]=1,uo(l),us()}},s.close=kd,s}window.RayExplorer={open(i,t={}){return ta?.close(),ta=Cv(i,t),!!ta},close(){ta?.close(),ta=null},get now(){return ta}};})();
