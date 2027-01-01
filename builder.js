(()=>{var nm=0,Of=1,im=2;var Ur=1,sm=2,ka=3,lr=0,ii=1,Kn=2,Fr=0,za=1,Bf=2,kf=3,zf=4,rm=5;var Or=100,am=101,om=102,lm=103,cm=104,hm=200,um=201,fm=202,dm=203,Hf=204,Gf=205,pm=206,mm=207,gm=208,xm=209,_m=210,vm=211,ym=212,bm=213,Mm=214,Rc=0,Cc=1,Pc=2,Sa=3,Ic=4,Lc=5,Dc=6,Nc=7,lh=0,Sm=1,wm=2,fs=0,Vf=1,Wf=2,Xf=3,cl=4,qf=5,Yf=6,Zf=7;var Jf=300,Br=301,Ha=302,Ga=303,ch=304,Lr=1e3,as=1001,Uc=1002,$n=1003,Em=1004;var hl=1005;var ui=1006,hh=1007;var Us=1008;var vi=1009,$f=1010,Kf=1011,Va=1012,uh=1013,Yi=1014,Oi=1015,Zi=1016,fh=1017,dh=1018,kr=1020,jf=35902,Qf=35899,td=1021,ed=1022,Ji=1023,Is=1026,Fs=1027,ph=1028,mh=1029,cr=1030,gh=1031;var xh=1033,ul=33776,fl=33777,dl=33778,pl=33779,_h=35840,vh=35841,yh=35842,bh=35843,Mh=36196,Sh=37492,wh=37496,Eh=37488,Th=37489,ml=37490,Ah=37491,Rh=37808,Ch=37809,Ph=37810,Ih=37811,Lh=37812,Dh=37813,Nh=37814,Uh=37815,Fh=37816,Oh=37817,Bh=37818,kh=37819,zh=37820,Hh=37821,Gh=36492,Vh=36494,Wh=36495,Xh=36283,qh=36284,gl=36285,Yh=36286;var Co=2300,Fc=2301,Tc=2302,wf=2303,Ef=2400,Tf=2401,Af=2402;var Tm=3200;var xl=0,Am=1,Os="",ti="srgb",Po="srgb-linear",Io="linear",pn="srgb";var Ac=7680;var Rm=519,Cm=512,Pm=513,Im=514,nd=515,Lm=516,Dm=517,id=518,sd=519,rd=35044;var ad="300 es",Ui=2e3,wa=2001;function vg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nm(){let i=Lo("canvas");return i.style.display="block",i}var yp={},Ea=null;function Do(...i){let t="THREE."+i.shift();Ea?Ea("log",t,...i):console.log(t,...i)}function Um(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Um(i);let t="THREE."+i.shift();if(Ea)Ea("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=Um(i);let t="THREE."+i.shift();if(Ea)Ea("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function To(...i){let t=i.join(" ");t in yp||(yp[t]=!0,Ue(...i))}function Fm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Om={[Rc]:Rc,[Pc]:Dc,[Ic]:Ic,[Sa]:Lc,[Cc]:Cc,[Dc]:Pc,[Nc]:Nc,[Lc]:Sa},os=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ku=Math.PI/180,Oc=180/Math.PI;function hr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function bg(i,t){return(i%t+t)%t}function ju(i,t,e){return(1-e)*i+e*t}function Bm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Zh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function km(i,t){if(t.constructor===Float32Array)return i;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function zm(i,t){if(t.constructor===Float32Array)return i;let e=Zh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Gt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,l){let c=n[s+0],h=n[s+1],p=n[s+2],x=n[s+3],g=r[a+0],d=r[a+1],y=r[a+2],C=r[a+3];if(x!==C||c!==g||h!==d||p!==y){let v=c*g+h*d+p*y+x*C;v<0&&(g=-g,d=-d,y=-y,C=-C,v=-v);let _=1-l;if(v<.9995){let T=Math.acos(v),N=Math.sin(T);_=Math.sin(_*T)/N,l=Math.sin(l*T)/N,c=c*_+g*l,h=h*_+d*l,p=p*_+y*l,x=x*_+C*l}else{c=c*_+g*l,h=h*_+d*l,p=p*_+y*l,x=x*_+C*l;let T=1/Math.sqrt(c*c+h*h+p*p+x*x);c*=T,h*=T,p*=T,x*=T}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let l=n[s],c=n[s+1],h=n[s+2],p=n[s+3],x=r[a],g=r[a+1],d=r[a+2],y=r[a+3];return t[e]=l*y+p*x+c*d-h*g,t[e+1]=c*y+p*g+h*x-l*d,t[e+2]=h*y+p*d+l*g-c*x,t[e+3]=p*y-l*x-c*g-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(n/2),p=l(s/2),x=l(r/2),g=c(n/2),d=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=g*p*x+h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x-g*d*y;break;case"YXZ":this._x=g*p*x+h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x+g*d*y;break;case"ZXY":this._x=g*p*x-h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x-g*d*y;break;case"ZYX":this._x=g*p*x-h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x+g*d*y;break;case"YZX":this._x=g*p*x+h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x-g*d*y;break;case"XZY":this._x=g*p*x-h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x+g*d*y;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],l=e[5],c=e[9],h=e[2],p=e[6],x=e[10],g=n+l+x;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(p-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>l&&n>x){let d=2*Math.sqrt(1+n-l-x);this._w=(p-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(l>x){let d=2*Math.sqrt(1+l-n-x);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+p)/d}else{let d=2*Math.sqrt(1+x-n-l);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+a*l+s*h-r*c,this._y=s*p+a*c+r*l-n*h,this._z=r*p+a*h+n*c-s*l,this._w=a*p-n*l-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),p=Math.sin(h);c=Math.sin(c*h)/p,e=Math.sin(e*h)/p,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},it=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(bp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(bp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*s-l*n),p=2*(l*e-r*s),x=2*(r*n-a*e);return this.x=e+c*h+a*x-l*p,this.y=n+c*p+l*h-r*x,this.z=s+c*x+r*p-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*a-n*c,this.z=n*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Qu.copy(this).projectOnVector(t),this.sub(Qu)}reflect(t){return this.sub(Qu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Qu=new it,bp=new Ti,ze=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h)}set(t,e,n,s,r,a,l,c,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=l,p[3]=e,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[3],c=n[6],h=n[1],p=n[4],x=n[7],g=n[2],d=n[5],y=n[8],C=s[0],v=s[3],_=s[6],T=s[1],N=s[4],I=s[7],X=s[2],B=s[5],S=s[8];return r[0]=a*C+l*T+c*X,r[3]=a*v+l*N+c*B,r[6]=a*_+l*I+c*S,r[1]=h*C+p*T+x*X,r[4]=h*v+p*N+x*B,r[7]=h*_+p*I+x*S,r[2]=g*C+d*T+y*X,r[5]=g*v+d*N+y*B,r[8]=g*_+d*I+y*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8];return e*a*p-e*l*h-n*r*p+n*l*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8],x=p*a-l*h,g=l*c-p*r,d=h*r-a*c,y=e*x+n*g+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/y;return t[0]=x*C,t[1]=(s*h-p*n)*C,t[2]=(l*n-s*a)*C,t[3]=g*C,t[4]=(p*e-s*c)*C,t[5]=(s*r-l*e)*C,t[6]=d*C,t[7]=(n*c-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,l){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*l)+a+t,-s*h,s*c,-s*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return To("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(tf.makeScale(t,e)),this}rotate(t){return To("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(tf.makeRotation(-t)),this}translate(t,e){return To("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(tf.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},tf=new ze,Mp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Mg(){let i={enabled:!0,workingColorSpace:Po,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pn&&(s.r=Ps(s.r),s.g=Ps(s.g),s.b=Ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pn&&(s.r=Ma(s.r),s.g=Ma(s.g),s.b=Ma(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Os?Io:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Po]:{primaries:t,whitePoint:n,transfer:Io,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:t,whitePoint:n,transfer:pn,toXYZ:Mp,fromXYZ:Sp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),i}var rn=Mg();function Ps(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ma(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var sa,Bc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{sa===void 0&&(sa=Lo("canvas")),sa.width=t.width,sa.height=t.height;let s=sa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=sa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Lo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ps(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ps(e[n]/255)*255):e[n]=Ps(e[n]);return{data:e,width:t.width,height:t.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Sg=0,Ta=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sg++}),this.uuid=hr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(ef(s[a].image)):r.push(ef(s[a]))}else r=ef(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ef(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var wg=0,nf=new it,fi=class i extends os{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=as,s=as,r=ui,a=Us,l=Ji,c=vi,h=i.DEFAULT_ANISOTROPY,p=Os){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wg++}),this.uuid=hr(),this.name="",this.source=new Ta(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Gt(0,0),this.repeat=new Gt(1,1),this.center=new Gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(nf).x}get height(){return this.source.getSize(nf).y}get depth(){return this.source.getSize(nf).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Jf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Lr:t.x=t.x-Math.floor(t.x);break;case as:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Lr:t.y=t.y-Math.floor(t.y);break;case as:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Jf;fi.DEFAULT_ANISOTROPY=1;var yn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],p=c[4],x=c[8],g=c[1],d=c[5],y=c[9],C=c[2],v=c[6],_=c[10];if(Math.abs(p-g)<.01&&Math.abs(x-C)<.01&&Math.abs(y-v)<.01){if(Math.abs(p+g)<.1&&Math.abs(x+C)<.1&&Math.abs(y+v)<.1&&Math.abs(h+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(h+1)/2,I=(d+1)/2,X=(_+1)/2,B=(p+g)/4,S=(x+C)/4,D=(y+v)/4;return N>I&&N>X?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=B/n,r=S/n):I>X?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=B/s,r=D/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=S/r,s=D/r),this.set(n,s,r,e),this}let T=Math.sqrt((v-y)*(v-y)+(x-C)*(x-C)+(g-p)*(g-p));return Math.abs(T)<.001&&(T=1),this.x=(v-y)/T,this.y=(x-C)/T,this.z=(g-p)/T,this.w=Math.acos((h+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this.w=nn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this.w=nn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},kc=class extends os{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new yn(0,0,t,e),this.scissorTest=!1,this.viewport=new yn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ta(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends kc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},No=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var zc=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=$n,this.minFilter=$n,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var un=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,l,c,h,p,x,g,d,y,C,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,l,c,h,p,x,g,d,y,C,v)}set(t,e,n,s,r,a,l,c,h,p,x,g,d,y,C,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=l,_[13]=c,_[2]=h,_[6]=p,_[10]=x,_[14]=g,_[3]=d,_[7]=y,_[11]=C,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ra.setFromMatrixColumn(t,0).length(),r=1/ra.setFromMatrixColumn(t,1).length(),a=1/ra.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),l=Math.sin(n),c=Math.cos(s),h=Math.sin(s),p=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let g=a*p,d=a*x,y=l*p,C=l*x;e[0]=c*p,e[4]=-c*x,e[8]=h,e[1]=d+y*h,e[5]=g-C*h,e[9]=-l*c,e[2]=C-g*h,e[6]=y+d*h,e[10]=a*c}else if(t.order==="YXZ"){let g=c*p,d=c*x,y=h*p,C=h*x;e[0]=g+C*l,e[4]=y*l-d,e[8]=a*h,e[1]=a*x,e[5]=a*p,e[9]=-l,e[2]=d*l-y,e[6]=C+g*l,e[10]=a*c}else if(t.order==="ZXY"){let g=c*p,d=c*x,y=h*p,C=h*x;e[0]=g-C*l,e[4]=-a*x,e[8]=y+d*l,e[1]=d+y*l,e[5]=a*p,e[9]=C-g*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let g=a*p,d=a*x,y=l*p,C=l*x;e[0]=c*p,e[4]=y*h-d,e[8]=g*h+C,e[1]=c*x,e[5]=C*h+g,e[9]=d*h-y,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let g=a*c,d=a*h,y=l*c,C=l*h;e[0]=c*p,e[4]=C-g*x,e[8]=y*x+d,e[1]=x,e[5]=a*p,e[9]=-l*p,e[2]=-h*p,e[6]=d*x+y,e[10]=g-C*x}else if(t.order==="XZY"){let g=a*c,d=a*h,y=l*c,C=l*h;e[0]=c*p,e[4]=-x,e[8]=h*p,e[1]=g*x+C,e[5]=a*p,e[9]=d*x-y,e[2]=y*x-d,e[6]=l*p,e[10]=C*x+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Eg,t,Tg)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),$s.crossVectors(n,wi),$s.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),$s.crossVectors(n,wi)),$s.normalize(),tc.crossVectors(wi,$s),s[0]=$s.x,s[4]=tc.x,s[8]=wi.x,s[1]=$s.y,s[5]=tc.y,s[9]=wi.y,s[2]=$s.z,s[6]=tc.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],l=n[4],c=n[8],h=n[12],p=n[1],x=n[5],g=n[9],d=n[13],y=n[2],C=n[6],v=n[10],_=n[14],T=n[3],N=n[7],I=n[11],X=n[15],B=s[0],S=s[4],D=s[8],at=s[12],J=s[1],st=s[5],u=s[9],_t=s[13],R=s[2],U=s[6],Z=s[10],q=s[14],Bt=s[3],yt=s[7],Mt=s[11],At=s[15];return r[0]=a*B+l*J+c*R+h*Bt,r[4]=a*S+l*st+c*U+h*yt,r[8]=a*D+l*u+c*Z+h*Mt,r[12]=a*at+l*_t+c*q+h*At,r[1]=p*B+x*J+g*R+d*Bt,r[5]=p*S+x*st+g*U+d*yt,r[9]=p*D+x*u+g*Z+d*Mt,r[13]=p*at+x*_t+g*q+d*At,r[2]=y*B+C*J+v*R+_*Bt,r[6]=y*S+C*st+v*U+_*yt,r[10]=y*D+C*u+v*Z+_*Mt,r[14]=y*at+C*_t+v*q+_*At,r[3]=T*B+N*J+I*R+X*Bt,r[7]=T*S+N*st+I*U+X*yt,r[11]=T*D+N*u+I*Z+X*Mt,r[15]=T*at+N*_t+I*q+X*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],l=t[5],c=t[9],h=t[13],p=t[2],x=t[6],g=t[10],d=t[14],y=t[3],C=t[7],v=t[11],_=t[15],T=c*d-h*g,N=l*d-h*x,I=l*g-c*x,X=a*d-h*p,B=a*g-c*p,S=a*x-l*p;return e*(C*T-v*N+_*I)-n*(y*T-v*X+_*B)+s*(y*N-C*X+_*S)-r*(y*I-C*B+v*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],l=t[9],c=t[2],h=t[6],p=t[10];return e*(a*p-l*h)-n*(r*p-l*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],l=t[5],c=t[6],h=t[7],p=t[8],x=t[9],g=t[10],d=t[11],y=t[12],C=t[13],v=t[14],_=t[15],T=e*l-n*a,N=e*c-s*a,I=e*h-r*a,X=n*c-s*l,B=n*h-r*l,S=s*h-r*c,D=p*C-x*y,at=p*v-g*y,J=p*_-d*y,st=x*v-g*C,u=x*_-d*C,_t=g*_-d*v,R=T*_t-N*u+I*st+X*J-B*at+S*D;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(l*_t-c*u+h*st)*U,t[1]=(s*u-n*_t-r*st)*U,t[2]=(C*S-v*B+_*X)*U,t[3]=(g*B-x*S-d*X)*U,t[4]=(c*J-a*_t-h*at)*U,t[5]=(e*_t-s*J+r*at)*U,t[6]=(v*I-y*S-_*N)*U,t[7]=(p*S-g*I+d*N)*U,t[8]=(a*u-l*J+h*D)*U,t[9]=(n*J-e*u-r*D)*U,t[10]=(y*B-C*I+_*T)*U,t[11]=(x*I-p*B-d*T)*U,t[12]=(l*at-a*st-c*D)*U,t[13]=(e*st-n*at+s*D)*U,t[14]=(C*N-y*X-v*T)*U,t[15]=(p*X-x*N+g*T)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,l=t.y,c=t.z,h=r*a,p=r*l;return this.set(h*a+n,h*l-s*c,h*c+s*l,0,h*l+s*c,p*l+n,p*c-s*a,0,h*c-s*l,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,l=e._z,c=e._w,h=r+r,p=a+a,x=l+l,g=r*h,d=r*p,y=r*x,C=a*p,v=a*x,_=l*x,T=c*h,N=c*p,I=c*x,X=n.x,B=n.y,S=n.z;return s[0]=(1-(C+_))*X,s[1]=(d+I)*X,s[2]=(y-N)*X,s[3]=0,s[4]=(d-I)*B,s[5]=(1-(g+_))*B,s[6]=(v+T)*B,s[7]=0,s[8]=(y+N)*S,s[9]=(v-T)*S,s[10]=(1-(g+C))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ra.set(s[0],s[1],s[2]).length(),l=ra.set(s[4],s[5],s[6]).length(),c=ra.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Vi.copy(this);let h=1/a,p=1/l,x=1/c;return Vi.elements[0]*=h,Vi.elements[1]*=h,Vi.elements[2]*=h,Vi.elements[4]*=p,Vi.elements[5]*=p,Vi.elements[6]*=p,Vi.elements[8]*=x,Vi.elements[9]*=x,Vi.elements[10]*=x,e.setFromRotationMatrix(Vi),n.x=a,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,a,l=Ui,c=!1){let h=this.elements,p=2*r/(e-t),x=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),y,C;if(c)y=r/(a-r),C=a*r/(a-r);else if(l===Ui)y=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(l===wa)y=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,l=Ui,c=!1){let h=this.elements,p=2/(e-t),x=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),y,C;if(c)y=1/(a-r),C=a/(a-r);else if(l===Ui)y=-2/(a-r),C=-(a+r)/(a-r);else if(l===wa)y=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=x,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=y,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ra=new it,Vi=new un,Eg=new it(0,0,0),Tg=new it(1,1,1),$s=new it,tc=new it,wi=new it,wp=new un,Ep=new Ti,Fi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],c=s[1],h=s[5],p=s[9],x=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return wp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(wp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ag=0,Tp=new it,aa=new Ti,ws=new un,ec=new it,go=new it,Rg=new it,Cg=new Ti,Ap=new it(1,0,0),Rp=new it(0,1,0),Cp=new it(0,0,1),Pp={type:"added"},Pg={type:"removed"},oa={type:"childadded",child:null},sf={type:"childremoved",child:null},On=class i extends os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ag++}),this.uuid=hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new it,e=new Fi,n=new Ti,s=new it(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new ze}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.multiply(aa),this}rotateOnWorldAxis(t,e){return aa.setFromAxisAngle(t,e),this.quaternion.premultiply(aa),this}rotateX(t){return this.rotateOnAxis(Ap,t)}rotateY(t){return this.rotateOnAxis(Rp,t)}rotateZ(t){return this.rotateOnAxis(Cp,t)}translateOnAxis(t,e){return Tp.copy(t).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ap,t)}translateY(t){return this.translateOnAxis(Rp,t)}translateZ(t){return this.translateOnAxis(Cp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ws.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ec.copy(t):ec.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),go.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ws.lookAt(go,ec,this.up):ws.lookAt(ec,go,this.up),this.quaternion.setFromRotationMatrix(ws),s&&(ws.extractRotation(s.matrixWorld),aa.setFromRotationMatrix(ws),this.quaternion.premultiply(aa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pp),oa.child=t,this.dispatchEvent(oa),oa.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Pg),sf.child=t,this.dispatchEvent(sf),sf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ws.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ws.multiply(t.parent.matrixWorld)),t.applyMatrix4(ws),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pp),oa.child=t,this.dispatchEvent(oa),oa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,t,Rg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(go,Cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let x=c[h];r(t.shapes,x)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),p=a(t.images),x=a(t.shapes),g=a(t.skeletons),d=a(t.animations),y=a(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(l){let c=[];for(let h in l){let p=l[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};On.DEFAULT_UP=new it(0,1,0);On.DEFAULT_MATRIX_AUTO_UPDATE=!0;On.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ig={type:"move"},Ra=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new it,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new it),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new it,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new it,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let v=e.getJointPose(C,n),_=this._getHandJoint(h,C);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let p=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],g=p.position.distanceTo(x.position),d=.02,y=.005;h.inputState.pinching&&g>d+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=d-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ig)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ks={h:0,s:0,l:0},nc={h:0,s:0,l:0};function rf(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ke=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ti){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=rn.workingColorSpace){return this.r=t,this.g=e,this.b=n,rn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=rn.workingColorSpace){if(t=bg(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=rf(a,r,t+1/3),this.g=rf(a,r,t),this.b=rf(a,r,t-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(t,e=ti){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ti){let n=Hm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ps(t.r),this.g=Ps(t.g),this.b=Ps(t.b),this}copyLinearToSRGB(t){return this.r=Ma(t.r),this.g=Ma(t.g),this.b=Ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ti){return rn.workingToColorSpace(ri.copy(this),t),Math.round(nn(ri.r*255,0,255))*65536+Math.round(nn(ri.g*255,0,255))*256+Math.round(nn(ri.b*255,0,255))}getHexString(t=ti){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(ri.copy(this),e);let n=ri.r,s=ri.g,r=ri.b,a=Math.max(n,s,r),l=Math.min(n,s,r),c,h,p=(l+a)/2;if(l===a)c=0,h=0;else{let x=a-l;switch(h=p<=.5?x/(a+l):x/(2-a-l),a){case n:c=(s-r)/x+(s<r?6:0);break;case s:c=(r-n)/x+2;break;case r:c=(n-s)/x+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=ti){rn.workingToColorSpace(ri.copy(this),t);let e=ri.r,n=ri.g,s=ri.b;return t!==ti?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ks),this.setHSL(Ks.h+t,Ks.s+e,Ks.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ks),t.getHSL(nc);let n=ju(Ks.h,nc.h,e),s=ju(Ks.s,nc.s,e),r=ju(Ks.l,nc.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new ke;ke.NAMES=Hm;var Uo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},er=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Wi=new it,Es=new it,af=new it,Ts=new it,la=new it,ca=new it,Ip=new it,of=new it,lf=new it,cf=new it,hf=new yn,uf=new yn,ff=new yn,Cs=class i{constructor(t=new it,e=new it,n=new it){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Wi.subVectors(t,e),s.cross(Wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Wi.subVectors(s,e),Es.subVectors(n,e),af.subVectors(t,e);let a=Wi.dot(Wi),l=Wi.dot(Es),c=Wi.dot(af),h=Es.dot(Es),p=Es.dot(af),x=a*h-l*l;if(x===0)return r.set(0,0,0),null;let g=1/x,d=(h*c-l*p)*g,y=(a*p-l*c)*g;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ts)===null?!1:Ts.x>=0&&Ts.y>=0&&Ts.x+Ts.y<=1}static getInterpolation(t,e,n,s,r,a,l,c){return this.getBarycoord(t,e,n,s,Ts)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ts.x),c.addScaledVector(a,Ts.y),c.addScaledVector(l,Ts.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return hf.setScalar(0),uf.setScalar(0),ff.setScalar(0),hf.fromBufferAttribute(t,e),uf.fromBufferAttribute(t,n),ff.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(hf,r.x),a.addScaledVector(uf,r.y),a.addScaledVector(ff,r.z),a}static isFrontFacing(t,e,n,s){return Wi.subVectors(n,e),Es.subVectors(t,e),Wi.cross(Es).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wi.subVectors(this.c,this.b),Es.subVectors(this.a,this.b),Wi.cross(Es).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,l;la.subVectors(s,n),ca.subVectors(r,n),of.subVectors(t,n);let c=la.dot(of),h=ca.dot(of);if(c<=0&&h<=0)return e.copy(n);lf.subVectors(t,s);let p=la.dot(lf),x=ca.dot(lf);if(p>=0&&x<=p)return e.copy(s);let g=c*x-p*h;if(g<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(la,a);cf.subVectors(t,r);let d=la.dot(cf),y=ca.dot(cf);if(y>=0&&d<=y)return e.copy(r);let C=d*h-c*y;if(C<=0&&h>=0&&y<=0)return l=h/(h-y),e.copy(n).addScaledVector(ca,l);let v=p*y-d*x;if(v<=0&&x-p>=0&&d-y>=0)return Ip.subVectors(r,s),l=(x-p)/(x-p+(d-y)),e.copy(s).addScaledVector(Ip,l);let _=1/(v+C+g);return a=C*_,l=g*_,e.copy(n).addScaledVector(la,a).addScaledVector(ca,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new it(1/0,1/0,1/0),e=new it(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Xi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Xi):Xi.fromBufferAttribute(r,a),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ic.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ic.copy(n.boundingBox)),ic.applyMatrix4(t.matrixWorld),this.union(ic)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(xo),sc.subVectors(this.max,xo),ha.subVectors(t.a,xo),ua.subVectors(t.b,xo),fa.subVectors(t.c,xo),js.subVectors(ua,ha),Qs.subVectors(fa,ua),Ar.subVectors(ha,fa);let e=[0,-js.z,js.y,0,-Qs.z,Qs.y,0,-Ar.z,Ar.y,js.z,0,-js.x,Qs.z,0,-Qs.x,Ar.z,0,-Ar.x,-js.y,js.x,0,-Qs.y,Qs.x,0,-Ar.y,Ar.x,0];return!df(e,ha,ua,fa,sc)||(e=[1,0,0,0,1,0,0,0,1],!df(e,ha,ua,fa,sc))?!1:(rc.crossVectors(js,Qs),e=[rc.x,rc.y,rc.z],df(e,ha,ua,fa,sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(As[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),As[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),As[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),As[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),As[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),As[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),As[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),As[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(As),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},As=[new it,new it,new it,new it,new it,new it,new it,new it],Xi=new it,ic=new Ai,ha=new it,ua=new it,fa=new it,js=new it,Qs=new it,Ar=new it,xo=new it,sc=new it,rc=new it,Rr=new it;function df(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Rr.fromArray(i,r);let l=s.x*Math.abs(Rr.x)+s.y*Math.abs(Rr.y)+s.z*Math.abs(Rr.z),c=t.dot(Rr),h=e.dot(Rr),p=n.dot(Rr);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>l)return!1}return!0}var Ln=new it,ac=new Gt,Lg=0,Jn=class extends os{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=rd,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?Zh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix3(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyMatrix4(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.applyNormalMatrix(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ln.fromBufferAttribute(this,e),Ln.transformDirection(t),this.setXYZ(e,Ln.x,Ln.y,Ln.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):km(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zm(t,this.array)}};var Fo=class extends Jn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Oo=class extends Jn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends Jn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Dg=new Ai,_o=new it,pf=new it,nr=class{constructor(t=new it,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);let e=_o.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_o,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(pf)),this.expandByPoint(_o.copy(t.center).sub(pf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Ng=0,Ni=new un,mf=new On,da=new it,Ei=new Ai,vo=new Ai,Zn=new it,Dn=class i extends os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ng++}),this.uuid=hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(vg(t)?Oo:Fo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ni.makeRotationFromQuaternion(t),this.applyMatrix4(Ni),this}rotateX(t){return Ni.makeRotationX(t),this.applyMatrix4(Ni),this}rotateY(t){return Ni.makeRotationY(t),this.applyMatrix4(Ni),this}rotateZ(t){return Ni.makeRotationZ(t),this.applyMatrix4(Ni),this}translate(t,e,n){return Ni.makeTranslation(t,e,n),this.applyMatrix4(Ni),this}scale(t,e,n){return Ni.makeScale(t,e,n),this.applyMatrix4(Ni),this}lookAt(t){return mf.lookAt(t),mf.updateMatrix(),this.applyMatrix4(mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(da).negate(),this.translate(da.x,da.y,da.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new it(-1/0,-1/0,-1/0),new it(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new it,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];vo.setFromBufferAttribute(l),this.morphTargetsRelative?(Zn.addVectors(Ei.min,vo.min),Ei.expandByPoint(Zn),Zn.addVectors(Ei.max,vo.max),Ei.expandByPoint(Zn)):(Ei.expandByPoint(vo.min),Ei.expandByPoint(vo.max))}Ei.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],c=this.morphTargetsRelative;for(let h=0,p=l.count;h<p;h++)Zn.fromBufferAttribute(l,h),c&&(da.fromBufferAttribute(t,h),Zn.add(da)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(n.count);for(let at=0;at<n.count;at++)l[at]=new it,c[at]=new it;let p=new it,x=new it,g=new it,d=new Gt,y=new Gt,C=new Gt,v=new it,_=new it;function T(at,J,st){h[at]=h[J]=h[st]=1,p.fromBufferAttribute(n,at),x.fromBufferAttribute(n,J),g.fromBufferAttribute(n,st),d.fromBufferAttribute(r,at),y.fromBufferAttribute(r,J),C.fromBufferAttribute(r,st),x.sub(p),g.sub(p),y.sub(d),C.sub(d);let u=1/(y.x*C.y-C.x*y.y);isFinite(u)&&(v.copy(x).multiplyScalar(C.y).addScaledVector(g,-y.y).multiplyScalar(u),_.copy(g).multiplyScalar(y.x).addScaledVector(x,-C.x).multiplyScalar(u),l[at].add(v),l[J].add(v),l[st].add(v),c[at].add(_),c[J].add(_),c[st].add(_))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let at=0,J=N.length;at<J;++at){let st=N[at],u=st.start,_t=st.count;for(let R=u,U=u+_t;R<U;R+=3)T(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let I=new it,X=new it,B=new it,S=new it;function D(at){B.fromBufferAttribute(s,at),S.copy(B);let J=l[at];I.copy(J),I.sub(B.multiplyScalar(B.dot(J))).normalize(),X.crossVectors(S,J);let u=X.dot(c[at])<0?-1:1;a.setXYZW(at,I.x,I.y,I.z,u)}for(let at=0,J=n.count;at<J;++at)h[at]&&D(at);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Jn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new it,r=new it,a=new it,l=new it,c=new it,h=new it,p=new it,x=new it;if(t)for(let g=0,d=t.count;g<d;g+=3){let y=t.getX(g+0),C=t.getX(g+1),v=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,v),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),l.add(p),c.add(p),h.add(p),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(l,c){let h=l.array,p=l.itemSize,x=l.normalized,g=new h.constructor(c.length*p),d=0,y=0;for(let C=0,v=c.length;C<v;C++){l.isInterleavedBufferAttribute?d=c[C]*l.data.stride+l.offset:d=c[C]*p;for(let _=0;_<p;_++)g[y++]=h[d++]}return new Jn(g,p,x)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],h=t(c,n);e.setAttribute(l,h)}let r=this.morphAttributes;for(let l in r){let c=[],h=r[l];for(let p=0,x=h.length;p<x;p++){let g=h[p],d=t(g,n);c.push(d)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let x=0,g=h.length;x<g;x++){let d=h[x];p.push(d.toJSON(t.data))}p.length>0&&(s[c]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],x=r[h];for(let g=0,d=x.length;g<d;g++)p.push(x[g].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,p=a.length;h<p;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rd,this.updateRanges=[],this.version=0,this.uuid=hr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Lp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hi=new it,Ca=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Zh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Do("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Jn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Do("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):km(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):zm(t,this.data.array)}},gf=new it,Ug=new it,Fg=new ze,xi=class{constructor(t=new it(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=gf.subVectors(n,e).cross(Ug.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(gf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Fg.getNormalMatrix(t),s=this.coplanarPoint(gf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Og=0,ls=class extends os{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=hr(),this.name="",this.type="Material",this.blending=za,this.side=lr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hf,this.blendDst=Gf,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=Sa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ac,this.stencilZFail=Ac,this.stencilZPass=Ac,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let l in r){let c=r[l];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Gt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Pa=class extends ls{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},pa,yo=new it,ma=new it,ga=new it,xa=new Gt,bo=new Gt,Gm=new un,oc=new it,Mo=new it,lc=new it,Dp=new Gt,xf=new Gt,Np=new Gt,ko=class extends On{constructor(t=new Pa){if(super(),this.isSprite=!0,this.type="Sprite",pa===void 0){pa=new Dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Bo(e,5);pa.setIndex([0,1,2,0,2,3]),pa.setAttribute("position",new Ca(n,3,0,!1)),pa.setAttribute("uv",new Ca(n,2,3,!1))}this.geometry=pa,this.material=t,this.center=new Gt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ma.setFromMatrixScale(this.matrixWorld),Gm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ga.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ma.multiplyScalar(-ga.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;cc(oc.set(-.5,-.5,0),ga,a,ma,s,r),cc(Mo.set(.5,-.5,0),ga,a,ma,s,r),cc(lc.set(.5,.5,0),ga,a,ma,s,r),Dp.set(0,0),xf.set(1,0),Np.set(1,1);let l=t.ray.intersectTriangle(oc,Mo,lc,!1,yo);if(l===null&&(cc(Mo.set(-.5,.5,0),ga,a,ma,s,r),xf.set(0,1),l=t.ray.intersectTriangle(oc,lc,Mo,!1,yo),l===null))return;let c=t.ray.origin.distanceTo(yo);c<t.near||c>t.far||e.push({distance:c,point:yo.clone(),uv:Cs.getInterpolation(yo,oc,Mo,lc,Dp,xf,Np,new Gt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function cc(i,t,e,n,s,r){xa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*xa.x-s*xa.y,bo.y=s*xa.x+r*xa.y):bo.copy(xa),i.copy(t),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Gm)}var Rs=new it,_f=new it,hc=new it,uc=new it,zo=class{constructor(t=new it,e=new it(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Rs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Rs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Rs.copy(this.origin).addScaledVector(this.direction,e),Rs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_f.copy(t).add(e).multiplyScalar(.5),hc.copy(e).sub(t).normalize(),uc.copy(this.origin).sub(_f);let r=t.distanceTo(e)*.5,a=-this.direction.dot(hc),l=uc.dot(this.direction),c=-uc.dot(hc),h=uc.lengthSq(),p=Math.abs(1-a*a),x,g,d,y;if(p>0)if(x=a*c-l,g=a*l-c,y=r*p,x>=0)if(g>=-y)if(g<=y){let C=1/p;x*=C,g*=C,d=x*(x+a*g+2*l)+g*(a*x+g+2*c)+h}else g=r,x=Math.max(0,-(a*g+l)),d=-x*x+g*(g+2*c)+h;else g=-r,x=Math.max(0,-(a*g+l)),d=-x*x+g*(g+2*c)+h;else g<=-y?(x=Math.max(0,-(-a*r+l)),g=x>0?-r:Math.min(Math.max(-r,-c),r),d=-x*x+g*(g+2*c)+h):g<=y?(x=0,g=Math.min(Math.max(-r,-c),r),d=g*(g+2*c)+h):(x=Math.max(0,-(a*r+l)),g=x>0?r:Math.min(Math.max(-r,-c),r),d=-x*x+g*(g+2*c)+h);else g=a>0?-r:r,x=Math.max(0,-(a*g+l)),d=-x*x+g*(g+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(_f).addScaledVector(hc,g),d}intersectSphere(t,e){if(t.radius<0)return null;Rs.subVectors(t.center,this.origin);let n=Rs.dot(this.direction),s=Rs.dot(Rs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=n-a,c=n+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,l,c,h=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,g=this.origin;return h>=0?(n=(t.min.x-g.x)*h,s=(t.max.x-g.x)*h):(n=(t.max.x-g.x)*h,s=(t.min.x-g.x)*h),p>=0?(r=(t.min.y-g.y)*p,a=(t.max.y-g.y)*p):(r=(t.max.y-g.y)*p,a=(t.min.y-g.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(l=(t.min.z-g.z)*x,c=(t.max.z-g.z)*x):(l=(t.max.z-g.z)*x,c=(t.min.z-g.z)*x),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Rs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,l=this.direction,c=l.x,h=l.y,p=l.z,x=t.x-a.x,g=t.y-a.y,d=t.z-a.z,y=e.x-a.x,C=e.y-a.y,v=e.z-a.z,_=n.x-a.x,T=n.y-a.y,N=n.z-a.z,I=Math.abs(c),X=Math.abs(h),B=Math.abs(p),S,D,at,J,st,u,_t,R,U,Z,q,Bt;if(I>=X&&I>=B?(at=c,u=x,U=y,Bt=_,c>=0?(S=h,D=p,J=g,st=d,_t=C,R=v,Z=T,q=N):(S=p,D=h,J=d,st=g,_t=v,R=C,Z=N,q=T)):X>=B?(at=h,u=g,U=C,Bt=T,h>=0?(S=p,D=c,J=d,st=x,_t=v,R=y,Z=N,q=_):(S=c,D=p,J=x,st=d,_t=y,R=v,Z=_,q=N)):(at=p,u=d,U=v,Bt=N,p>=0?(S=c,D=h,J=x,st=g,_t=y,R=C,Z=_,q=T):(S=h,D=c,J=g,st=x,_t=C,R=y,Z=T,q=_)),at===0)return null;let yt=S/at,Mt=D/at,At=1/at,me=J-yt*u,Ce=st-Mt*u,Et=_t-yt*U,ae=R-Mt*U,ge=Z-yt*Bt,Le=q-Mt*Bt,oe=ge*ae-Le*Et,fe=me*Le-Ce*ge,xn=Et*Ce-ae*me;if(s){if(oe<0||fe<0||xn<0)return null}else if((oe<0||fe<0||xn<0)&&(oe>0||fe>0||xn>0))return null;let Ie=oe+fe+xn;if(Ie===0)return null;let Ve=At*(oe*u+fe*U+xn*Bt);return(Ie>0?Ve<0:Ve>0)?null:this.at(Ve/Ie,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Dr=class extends ls{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=lh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Up=new un,Cr=new zo,fc=new nr,Fp=new it,dc=new it,pc=new it,mc=new it,vf=new it,gc=new it,Op=new it,xc=new it,sn=class extends On{constructor(t=new Dn,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){gc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let p=l[c],x=r[c];p!==0&&(vf.fromBufferAttribute(x,t),a?gc.addScaledVector(vf,p):gc.addScaledVector(vf.sub(e),p))}e.add(gc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),fc.copy(n.boundingSphere),fc.applyMatrix4(r),Cr.copy(t.ray).recast(t.near),!(fc.containsPoint(Cr.origin)===!1&&(Cr.intersectSphere(fc,Fp)===null||Cr.origin.distanceToSquared(Fp)>(t.far-t.near)**2))&&(Up.copy(r).invert(),Cr.copy(t.ray).applyMatrix4(Up),!(n.boundingBox!==null&&Cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,l=r.index,c=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,x=r.attributes.normal,g=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let y=0,C=g.length;y<C;y++){let v=g[y],_=a[v.materialIndex],T=Math.max(v.start,d.start),N=Math.min(l.count,Math.min(v.start+v.count,d.start+d.count));for(let I=T,X=N;I<X;I+=3){let B=l.getX(I),S=l.getX(I+1),D=l.getX(I+2);s=_c(this,_,t,n,h,p,x,B,S,D),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),C=Math.min(l.count,d.start+d.count);for(let v=y,_=C;v<_;v+=3){let T=l.getX(v),N=l.getX(v+1),I=l.getX(v+2);s=_c(this,a,t,n,h,p,x,T,N,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,C=g.length;y<C;y++){let v=g[y],_=a[v.materialIndex],T=Math.max(v.start,d.start),N=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let I=T,X=N;I<X;I+=3){let B=I,S=I+1,D=I+2;s=_c(this,_,t,n,h,p,x,B,S,D),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),C=Math.min(c.count,d.start+d.count);for(let v=y,_=C;v<_;v+=3){let T=v,N=v+1,I=v+2;s=_c(this,a,t,n,h,p,x,T,N,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Bg(i,t,e,n,s,r,a,l){let c;if(t.side===ii?c=n.intersectTriangle(a,r,s,!0,l):c=n.intersectTriangle(s,r,a,t.side===lr,l),c===null)return null;xc.copy(l),xc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(xc);return h<e.near||h>e.far?null:{distance:h,point:xc.clone(),object:i}}function _c(i,t,e,n,s,r,a,l,c,h){i.getVertexPosition(l,dc),i.getVertexPosition(c,pc),i.getVertexPosition(h,mc);let p=Bg(i,t,e,n,dc,pc,mc,Op);if(p){let x=new it;Cs.getBarycoord(Op,dc,pc,mc,x),s&&(p.uv=Cs.getInterpolatedAttribute(s,l,c,h,x,new Gt)),r&&(p.uv1=Cs.getInterpolatedAttribute(r,l,c,h,x,new Gt)),a&&(p.normal=Cs.getInterpolatedAttribute(a,l,c,h,x,new it),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:l,b:c,c:h,normal:new it,materialIndex:0};Cs.getNormal(dc,pc,mc,g.normal),p.face=g,p.barycoord=x}return p}var Ho=class extends fi{constructor(t=null,e=1,n=1,s,r,a,l,c,h=$n,p=$n,x,g){super(null,a,l,c,h,p,s,r,x,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ia=class extends Jn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_a=new un,Bp=new un,vc=[],kp=new Ai,kg=new un,So=new sn,wo=new nr,ir=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ia(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,kg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_a),kp.copy(t.boundingBox).applyMatrix4(_a),this.boundingBox.union(kp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_a),wo.copy(t.boundingSphere).applyMatrix4(_a),this.boundingSphere.union(wo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[a+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(So.geometry=this.geometry,So.material=this.material,So.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),wo.copy(this.boundingSphere),wo.applyMatrix4(n),t.ray.intersectsSphere(wo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_a),Bp.multiplyMatrices(n,_a),So.matrixWorld=Bp,So.raycast(t,vc);for(let a=0,l=vc.length;a<l;a++){let c=vc[a];c.instanceId=r,c.object=this,e.push(c)}vc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ia(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ho(new Float32Array(s*this.count),s,this.count,ph,Oi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Pr=new nr,zg=new Gt(.5,.5),yc=new it,sr=class{constructor(t=new xi,e=new xi,n=new xi,s=new xi,r=new xi,a=new xi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ui,n=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],c=r[2],h=r[3],p=r[4],x=r[5],g=r[6],d=r[7],y=r[8],C=r[9],v=r[10],_=r[11],T=r[12],N=r[13],I=r[14],X=r[15];if(s[0].setComponents(h-a,d-p,_-y,X-T).normalize(),s[1].setComponents(h+a,d+p,_+y,X+T).normalize(),s[2].setComponents(h+l,d+x,_+C,X+N).normalize(),s[3].setComponents(h-l,d-x,_-C,X-N).normalize(),n)s[4].setComponents(c,g,v,I).normalize(),s[5].setComponents(h-c,d-g,_-v,X-I).normalize();else if(s[4].setComponents(h-c,d-g,_-v,X-I).normalize(),e===Ui)s[5].setComponents(h+c,d+g,_+v,X+I).normalize();else if(e===wa)s[5].setComponents(c,g,v,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=zg.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yc.x=s.normal.x>0?t.max.x:t.min.x,yc.y=s.normal.y>0?t.max.y:t.min.y,yc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zp=new un,Hc=class i{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new sr),n[s].setFromProjectionMatrix(zp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new sr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Go=class extends fi{constructor(t=[],e=Br,n,s,r,a,l,c,h,p){super(t,e,n,s,r,a,l,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},La=class extends fi{constructor(t,e,n,s,r,a,l,c,h){super(t,e,n,s,r,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ls=class extends fi{constructor(t,e,n=Yi,s,r,a,l=$n,c=$n,h,p=Is,x=1){if(p!==Is&&p!==Fs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:x};super(g,s,r,a,l,c,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ta(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Vo=class extends Ls{constructor(t,e=Yi,n=Br,s,r,a=$n,l=$n,c,h=Is){let p={width:t,height:t,depth:1},x=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,l,c,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Wo=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends Dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],p=[],x=[],g=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(p,3)),this.setAttribute("uv",new on(x,2));function y(C,v,_,T,N,I,X,B,S,D,at){let J=I/S,st=X/D,u=I/2,_t=X/2,R=B/2,U=S+1,Z=D+1,q=0,Bt=0,yt=new it;for(let Mt=0;Mt<Z;Mt++){let At=Mt*st-_t;for(let me=0;me<U;me++){let Ce=me*J-u;yt[C]=Ce*T,yt[v]=At*N,yt[_]=R,h.push(yt.x,yt.y,yt.z),yt[C]=0,yt[v]=0,yt[_]=B>0?1:-1,p.push(yt.x,yt.y,yt.z),x.push(me/S),x.push(1-Mt/D),q+=1}}for(let Mt=0;Mt<D;Mt++)for(let At=0;At<S;At++){let me=g+At+U*Mt,Ce=g+At+U*(Mt+1),Et=g+(At+1)+U*(Mt+1),ae=g+(At+1)+U*Mt;c.push(me,Ce,ae),c.push(Ce,Et,ae),Bt+=6}l.addGroup(d,Bt,at),d+=Bt,g+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Xo=class i extends Dn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],c=[],h=new it,p=new Gt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let x=0,g=3;x<=e;x++,g+=3){let d=n+x/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),l.push(0,0,1),p.x=(a[g]/t+1)/2,p.y=(a[g+1]/t+1)/2,c.push(p.x,p.y)}for(let x=1;x<=e;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new on(a,3)),this.setAttribute("normal",new on(l,3)),this.setAttribute("uv",new on(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cs=class i extends Dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],x=[],g=[],d=[],y=0,C=[],v=n/2,_=0;T(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new on(x,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(d,2));function T(){let I=new it,X=new it,B=0,S=(e-t)/n;for(let D=0;D<=r;D++){let at=[],J=D/r,st=J*(e-t)+t;for(let u=0;u<=s;u++){let _t=u/s,R=_t*c+l,U=Math.sin(R),Z=Math.cos(R);X.x=st*U,X.y=-J*n+v,X.z=st*Z,x.push(X.x,X.y,X.z),I.set(U,S,Z).normalize(),g.push(I.x,I.y,I.z),d.push(_t,1-J),at.push(y++)}C.push(at)}for(let D=0;D<s;D++)for(let at=0;at<r;at++){let J=C[at][D],st=C[at+1][D],u=C[at+1][D+1],_t=C[at][D+1];(t>0||at!==0)&&(p.push(J,st,_t),B+=3),(e>0||at!==r-1)&&(p.push(st,u,_t),B+=3)}h.addGroup(_,B,0),_+=B}function N(I){let X=y,B=new Gt,S=new it,D=0,at=I===!0?t:e,J=I===!0?1:-1;for(let u=1;u<=s;u++)x.push(0,v*J,0),g.push(0,J,0),d.push(.5,.5),y++;let st=y;for(let u=0;u<=s;u++){let R=u/s*c+l,U=Math.cos(R),Z=Math.sin(R);S.x=at*Z,S.y=v*J,S.z=at*U,x.push(S.x,S.y,S.z),g.push(0,J,0),B.x=U*.5+.5,B.y=Z*.5*J+.5,d.push(B.x,B.y),y++}for(let u=0;u<s;u++){let _t=X+u,R=st+u;I===!0?p.push(R,R+1,_t):p.push(R+1,R,_t),D+=3}h.addGroup(_,D,I===!0?1:2),_+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ci=class i extends cs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,n,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Gc=class i extends Dn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];l(s),h(n),p(),this.setAttribute("position",new on(r,3)),this.setAttribute("normal",new on(r.slice(),3)),this.setAttribute("uv",new on(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(T){let N=new it,I=new it,X=new it;for(let B=0;B<e.length;B+=3)d(e[B+0],N),d(e[B+1],I),d(e[B+2],X),c(N,I,X,T)}function c(T,N,I,X){let B=X+1,S=[];for(let D=0;D<=B;D++){S[D]=[];let at=T.clone().lerp(I,D/B),J=N.clone().lerp(I,D/B),st=B-D;for(let u=0;u<=st;u++)u===0&&D===B?S[D][u]=at:S[D][u]=at.clone().lerp(J,u/st)}for(let D=0;D<B;D++)for(let at=0;at<2*(B-D)-1;at++){let J=Math.floor(at/2);at%2===0?(g(S[D][J+1]),g(S[D+1][J]),g(S[D][J])):(g(S[D][J+1]),g(S[D+1][J+1]),g(S[D+1][J]))}}function h(T){let N=new it;for(let I=0;I<r.length;I+=3)N.x=r[I+0],N.y=r[I+1],N.z=r[I+2],N.normalize().multiplyScalar(T),r[I+0]=N.x,r[I+1]=N.y,r[I+2]=N.z}function p(){let T=new it;for(let N=0;N<r.length;N+=3){T.x=r[N+0],T.y=r[N+1],T.z=r[N+2];let I=v(T)/2/Math.PI+.5,X=_(T)/Math.PI+.5;a.push(I,1-X)}y(),x()}function x(){for(let T=0;T<a.length;T+=6){let N=a[T+0],I=a[T+2],X=a[T+4],B=Math.max(N,I,X),S=Math.min(N,I,X);B>.9&&S<.1&&(N<.2&&(a[T+0]+=1),I<.2&&(a[T+2]+=1),X<.2&&(a[T+4]+=1))}}function g(T){r.push(T.x,T.y,T.z)}function d(T,N){let I=T*3;N.x=t[I+0],N.y=t[I+1],N.z=t[I+2]}function y(){let T=new it,N=new it,I=new it,X=new it,B=new Gt,S=new Gt,D=new Gt;for(let at=0,J=0;at<r.length;at+=9,J+=6){T.set(r[at+0],r[at+1],r[at+2]),N.set(r[at+3],r[at+4],r[at+5]),I.set(r[at+6],r[at+7],r[at+8]),B.set(a[J+0],a[J+1]),S.set(a[J+2],a[J+3]),D.set(a[J+4],a[J+5]),X.copy(T).add(N).add(I).divideScalar(3);let st=v(X);C(B,J+0,T,st),C(S,J+2,N,st),C(D,J+4,I,st)}}function C(T,N,I,X){X<0&&T.x===1&&(a[N]=T.x-1),I.x===0&&I.z===0&&(a[N]=X/2/Math.PI+.5)}function v(T){return Math.atan2(T.z,-T.x)}function _(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let l=0,c=r-1,h;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),h=n[s]-a,h<0)l=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let p=n[s],g=n[s+1]-p,d=(a-p)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),c=e||(a.isVector2?new Gt:new it);return c.copy(l).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new it,s=[],r=[],a=[],l=new it,c=new un;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new it)}r[0]=new it,a[0]=new it;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),x=Math.abs(s[0].y),g=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),g<=h&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let y=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(l,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Da=class extends Pi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new Gt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),h=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let p=Math.cos(this.aRotation),x=Math.sin(this.aRotation),g=c-this.aX,d=h-this.aY;c=g*p-d*x+this.aX,h=g*x+d*p+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Vc=class extends Da{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function od(){let i=0,t=0,e=0,n=0;function s(r,a,l,c){i=r,t=l,e=-3*r+3*a-2*l-c,n=2*r-2*a+l+c}return{initCatmullRom:function(r,a,l,c,h){s(a,l,h*(l-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,l,c,h,p,x){let g=(a-r)/h-(l-r)/(h+p)+(l-a)/p,d=(l-a)/p-(c-a)/(p+x)+(c-l)/x;g*=p,d*=p,s(a,l,g,d)},calc:function(r){let a=r*r,l=a*r;return i+t*r+e*a+n*l}}}var Hp=new it,Gp=new it,yf=new od,bf=new od,Mf=new od,Na=class extends Pi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new it){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let h,p;this.closed||l>0?h=s[(l-1)%r]:(Gp.subVectors(s[0],s[1]).add(s[0]),h=Gp);let x=s[l%r],g=s[(l+1)%r];if(this.closed||l+2<r?p=s[(l+2)%r]:(Hp.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Hp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(x),d),C=Math.pow(x.distanceToSquared(g),d),v=Math.pow(g.distanceToSquared(p),d);C<1e-4&&(C=1),y<1e-4&&(y=C),v<1e-4&&(v=C),yf.initNonuniformCatmullRom(h.x,x.x,g.x,p.x,y,C,v),bf.initNonuniformCatmullRom(h.y,x.y,g.y,p.y,y,C,v),Mf.initNonuniformCatmullRom(h.z,x.z,g.z,p.z,y,C,v)}else this.curveType==="catmullrom"&&(yf.initCatmullRom(h.x,x.x,g.x,p.x,this.tension),bf.initCatmullRom(h.y,x.y,g.y,p.y,this.tension),Mf.initCatmullRom(h.z,x.z,g.z,p.z,this.tension));return n.set(yf.calc(c),bf.calc(c),Mf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*l+r*i+e}function Hg(i,t){let e=1-i;return e*e*t}function Gg(i,t){return 2*(1-i)*i*t}function Vg(i,t){return i*i*t}function Ao(i,t,e,n){return Hg(i,t)+Gg(i,e)+Vg(i,n)}function Wg(i,t){let e=1-i;return e*e*e*t}function Xg(i,t){let e=1-i;return 3*e*e*i*t}function qg(i,t){return 3*(1-i)*i*i*t}function Yg(i,t){return i*i*i*t}function Ro(i,t,e,n,s){return Wg(i,t)+Xg(i,e)+qg(i,n)+Yg(i,s)}var qo=class extends Pi{constructor(t=new Gt,e=new Gt,n=new Gt,s=new Gt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ro(t,s.x,r.x,a.x,l.x),Ro(t,s.y,r.y,a.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wc=class extends Pi{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return n.set(Ro(t,s.x,r.x,a.x,l.x),Ro(t,s.y,r.y,a.y,l.y),Ro(t,s.z,r.z,a.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Yo=class extends Pi{constructor(t=new Gt,e=new Gt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Gt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Gt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xc=class extends Pi{constructor(t=new it,e=new it){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zo=class extends Pi{constructor(t=new Gt,e=new Gt,n=new Gt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Gt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(t,s.x,r.x,a.x),Ao(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qc=class extends Pi{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ao(t,s.x,r.x,a.x),Ao(t,s.y,r.y,a.y),Ao(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Gt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,c=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(Vp(l,c.x,h.x,p.x,x.x),Vp(l,c.y,h.y,p.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Gt().fromArray(s))}return this}},Rf=Object.freeze({__proto__:null,ArcCurve:Vc,CatmullRomCurve3:Na,CubicBezierCurve:qo,CubicBezierCurve3:Wc,EllipseCurve:Da,LineCurve:Yo,LineCurve3:Xc,QuadraticBezierCurve:Zo,QuadraticBezierCurve3:qc,SplineCurve:Jo}),Yc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,l=this.curves[r],c=l.getLength(),h=c===0?0:1-a/c;return l.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(l);for(let h=0;h<c.length;h++){let p=c[h];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Rf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},$o=class extends Yc{constructor(t){super(),this.type="Path",this.currentPoint=new Gt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Yo(this.currentPoint.clone(),new Gt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zo(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let l=new qo(this.currentPoint.clone(),new Gt(t,e),new Gt(n,s),new Gt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Jo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+l,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,l,c){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+h,e+p,n,s,r,a,l,c),this}absellipse(t,e,n,s,r,a,l,c){let h=new Da(t,e,n,s,r,a,l,c);if(this.curves.length>0){let x=h.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},qi=class extends $o{constructor(t){super(t),this.uuid=hr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new $o().fromJSON(s))}return this}};function Zg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Vm(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,c,h;if(n&&(r=Qg(i,t,r,e)),i.length>80*e){l=i[0],c=i[1];let p=l,x=c;for(let g=e;g<s;g+=e){let d=i[g],y=i[g+1];d<l&&(l=d),y<c&&(c=y),d>p&&(p=d),y>x&&(x=y)}h=Math.max(p-l,x-c),h=h!==0?32767/h:0}return Ko(r,a,e,l,c,h,0),a}function Vm(i,t,e,n,s){let r;if(s===h1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Wp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Wp(a/n|0,i[a],i[a+1],r);return r&&Ua(r,r.next)&&(Qo(r),r=r.next),r}function Nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Ua(e,e.next)||Mn(e.prev,e,e.next)===0)){if(Qo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ko(i,t,e,n,s,r,a){if(!i)return;!a&&r&&s1(i,n,s,r);let l=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?$g(i,n,s,r):Jg(i)){t.push(c.i,i.i,h.i),Qo(i),i=h.next,l=h.next;continue}if(i=h,i===l){a?a===1?(i=Kg(Nr(i),t),Ko(i,t,e,n,s,r,2)):a===2&&jg(i,t,e,n,s,r):Ko(Nr(i),t,e,n,s,r,1);break}}}function Jg(i){let t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,l=t.y,c=e.y,h=n.y,p=Math.min(s,r,a),x=Math.min(l,c,h),g=Math.max(s,r,a),d=Math.max(l,c,h),y=n.next;for(;y!==t;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=d&&Eo(s,l,r,c,a,h,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function $g(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Mn(s,r,a)>=0)return!1;let l=s.x,c=r.x,h=a.x,p=s.y,x=r.y,g=a.y,d=Math.min(l,c,h),y=Math.min(p,x,g),C=Math.max(l,c,h),v=Math.max(p,x,g),_=Cf(d,y,t,e,n),T=Cf(C,v,t,e,n),N=i.prevZ,I=i.nextZ;for(;N&&N.z>=_&&I&&I.z<=T;){if(N.x>=d&&N.x<=C&&N.y>=y&&N.y<=v&&N!==s&&N!==a&&Eo(l,p,c,x,h,g,N.x,N.y)&&Mn(N.prev,N,N.next)>=0||(N=N.prevZ,I.x>=d&&I.x<=C&&I.y>=y&&I.y<=v&&I!==s&&I!==a&&Eo(l,p,c,x,h,g,I.x,I.y)&&Mn(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;N&&N.z>=_;){if(N.x>=d&&N.x<=C&&N.y>=y&&N.y<=v&&N!==s&&N!==a&&Eo(l,p,c,x,h,g,N.x,N.y)&&Mn(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;I&&I.z<=T;){if(I.x>=d&&I.x<=C&&I.y>=y&&I.y<=v&&I!==s&&I!==a&&Eo(l,p,c,x,h,g,I.x,I.y)&&Mn(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Kg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Ua(n,s)&&Xm(n,e,e.next,s)&&jo(n,s)&&jo(s,n)&&(t.push(n.i,e.i,s.i),Qo(e),Qo(e.next),e=i=s),e=e.next}while(e!==i);return Nr(e)}function jg(i,t,e,n,s,r){let a=i;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&o1(a,l)){let c=qm(a,l);a=Nr(a,a.next),c=Nr(c,c.next),Ko(a,t,e,n,s,r,0),Ko(c,t,e,n,s,r,0);return}l=l.next}a=a.next}while(a!==i)}function Qg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Vm(i,l,c,n,!1);h===h.next&&(h.steiner=!0),s.push(a1(h))}s.sort(t1);for(let r=0;r<s.length;r++)e=e1(s[r],e);return e}function t1(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function e1(i,t){let e=n1(i,t);if(!e)return t;let n=qm(e,i);return Nr(n,n.next),Nr(e,e.next)}function n1(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Ua(i,e))return e;do{if(Ua(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,a=e.x<e.next.x?e:e.next,x===n))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,c=a.x,h=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Wm(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);jo(e,i)&&(x<p||x===p&&(e.x>a.x||e.x===a.x&&i1(a,e)))&&(a=e,p=x)}e=e.next}while(e!==l);return a}function i1(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function s1(i,t,e,n){let s=i;do s.z===0&&(s.z=Cf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,r1(s)}function r1(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,l=0;for(let h=0;h<e&&(l++,a=a.nextZ,!!a);h++);let c=e;for(;l>0||c>0&&a;)l!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,l--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Cf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function a1(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Wm(i,t,e,n,s,r,a,l){return(s-a)*(t-l)>=(i-a)*(r-l)&&(i-a)*(n-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(n-l)}function Eo(i,t,e,n,s,r,a,l){return!(i===a&&t===l)&&Wm(i,t,e,n,s,r,a,l)}function o1(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!l1(i,t)&&(jo(i,t)&&jo(t,i)&&c1(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||Ua(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Ua(i,t){return i.x===t.x&&i.y===t.y}function Xm(i,t,e,n){let s=Mc(Mn(i,t,e)),r=Mc(Mn(i,t,n)),a=Mc(Mn(e,n,i)),l=Mc(Mn(e,n,t));return!!(s!==r&&a!==l||s===0&&bc(i,e,t)||r===0&&bc(i,n,t)||a===0&&bc(e,i,n)||l===0&&bc(e,t,n))}function bc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Mc(i){return i>0?1:i<0?-1:0}function l1(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Xm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function jo(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function c1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function qm(i,t){let e=Pf(i.i,i.x,i.y),n=Pf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wp(i,t,e,n){let s=Pf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function h1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var If=class{static triangulate(t,e,n=2){return Zg(t,e,n)}},Ir=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Xp(t),qp(n,t);let a=t.length;e.forEach(Xp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,qp(n,e[c]);let l=If.triangulate(n,s);for(let c=0;c<l.length;c+=3)r.push(l.slice(c,c+3));return r}};function Xp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function qp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var hs=class i extends Dn{constructor(t=new qi([new Gt(.5,.5),new Gt(-.5,.5),new Gt(-.5,-.5),new Gt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let l=0,c=t.length;l<c;l++){let h=t[l];a(h)}this.setAttribute("position",new on(s,3)),this.setAttribute("uv",new on(r,2)),this.computeVertexNormals();function a(l){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:u1,N,I=!1,X,B,S,D;if(_){N=_.getSpacedPoints(p),I=!0,g=!1;let It=_.isCatmullRomCurve3?_.closed:!1;X=_.computeFrenetFrames(p,It),B=new it,S=new it,D=new it}g||(v=0,d=0,y=0,C=0);let at=l.extractPoints(h),J=at.shape,st=at.holes;if(!Ir.isClockWise(J)){J=J.reverse();for(let It=0,Wt=st.length;It<Wt;It++){let Jt=st[It];Ir.isClockWise(Jt)&&(st[It]=Jt.reverse())}}function _t(It){let Jt=10000000000000001e-36,se=It[0];for(let ne=1;ne<=It.length;ne++){let Oe=ne%It.length,ve=It[Oe],We=ve.x-se.x,Ke=ve.y-se.y,je=We*We+Ke*Ke,et=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(se.x),Math.abs(se.y)),En=Jt*et*et;if(je<=En){It.splice(Oe,1),ne--;continue}se=ve}}_t(J),st.forEach(_t);let R=st.length,U=J;for(let It=0;It<R;It++){let Wt=st[It];J=J.concat(Wt)}function Z(It,Wt,Jt){return Wt||Ne("ExtrudeGeometry: vec does not exist"),It.clone().addScaledVector(Wt,Jt)}let q=J.length;function Bt(It,Wt,Jt){let se,ne,Oe,ve=It.x-Wt.x,We=It.y-Wt.y,Ke=Jt.x-It.x,je=Jt.y-It.y,et=ve*ve+We*We,En=ve*je-We*Ke;if(Math.abs(En)>Number.EPSILON){let Ee=Math.sqrt(et),Fe=Math.sqrt(Ke*Ke+je*je),Yt=Wt.x-We/Ee,He=Wt.y+ve/Ee,Te=Jt.x-je/Fe,De=Jt.y+Ke/Fe,H=((Te-Yt)*je-(De-He)*Ke)/(ve*je-We*Ke);se=Yt+ve*H-It.x,ne=He+We*H-It.y;let A=se*se+ne*ne;if(A<=2)return new Gt(se,ne);Oe=Math.sqrt(A/2)}else{let Ee=!1;ve>Number.EPSILON?Ke>Number.EPSILON&&(Ee=!0):ve<-Number.EPSILON?Ke<-Number.EPSILON&&(Ee=!0):Math.sign(We)===Math.sign(je)&&(Ee=!0),Ee?(se=-We,ne=ve,Oe=Math.sqrt(et)):(se=ve,ne=We,Oe=Math.sqrt(et/2))}return new Gt(se/Oe,ne/Oe)}let yt=[];for(let It=0,Wt=U.length,Jt=Wt-1,se=It+1;It<Wt;It++,Jt++,se++)Jt===Wt&&(Jt=0),se===Wt&&(se=0),yt[It]=Bt(U[It],U[Jt],U[se]);let Mt=[],At,me=yt.concat();for(let It=0,Wt=R;It<Wt;It++){let Jt=st[It];At=[];for(let se=0,ne=Jt.length,Oe=ne-1,ve=se+1;se<ne;se++,Oe++,ve++)Oe===ne&&(Oe=0),ve===ne&&(ve=0),At[se]=Bt(Jt[se],Jt[Oe],Jt[ve]);Mt.push(At),me=me.concat(At)}let Ce;if(v===0)Ce=Ir.triangulateShape(U,st);else{let It=[],Wt=[];for(let Jt=0;Jt<v;Jt++){let se=Jt/v,ne=d*Math.cos(se*Math.PI/2),Oe=y*Math.sin(se*Math.PI/2)+C;for(let ve=0,We=U.length;ve<We;ve++){let Ke=Z(U[ve],yt[ve],Oe);fe(Ke.x,Ke.y,-ne),se===0&&It.push(Ke)}for(let ve=0,We=R;ve<We;ve++){let Ke=st[ve];At=Mt[ve];let je=[];for(let et=0,En=Ke.length;et<En;et++){let Ee=Z(Ke[et],At[et],Oe);fe(Ee.x,Ee.y,-ne),se===0&&je.push(Ee)}se===0&&Wt.push(je)}}Ce=Ir.triangulateShape(It,Wt)}let Et=Ce.length,ae=y+C;for(let It=0;It<q;It++){let Wt=g?Z(J[It],me[It],ae):J[It];I?(S.copy(X.normals[0]).multiplyScalar(Wt.x),B.copy(X.binormals[0]).multiplyScalar(Wt.y),D.copy(N[0]).add(S).add(B),fe(D.x,D.y,D.z)):fe(Wt.x,Wt.y,0)}for(let It=1;It<=p;It++)for(let Wt=0;Wt<q;Wt++){let Jt=g?Z(J[Wt],me[Wt],ae):J[Wt];I?(S.copy(X.normals[It]).multiplyScalar(Jt.x),B.copy(X.binormals[It]).multiplyScalar(Jt.y),D.copy(N[It]).add(S).add(B),fe(D.x,D.y,D.z)):fe(Jt.x,Jt.y,x/p*It)}for(let It=v-1;It>=0;It--){let Wt=It/v,Jt=d*Math.cos(Wt*Math.PI/2),se=y*Math.sin(Wt*Math.PI/2)+C;for(let ne=0,Oe=U.length;ne<Oe;ne++){let ve=Z(U[ne],yt[ne],se);fe(ve.x,ve.y,x+Jt)}for(let ne=0,Oe=st.length;ne<Oe;ne++){let ve=st[ne];At=Mt[ne];for(let We=0,Ke=ve.length;We<Ke;We++){let je=Z(ve[We],At[We],se);I?fe(je.x,je.y+N[p-1].y,N[p-1].x+Jt):fe(je.x,je.y,x+Jt)}}}ge(),Le();function ge(){let It=s.length/3;if(g){let Wt=0,Jt=q*Wt;for(let se=0;se<Et;se++){let ne=Ce[se];xn(ne[2]+Jt,ne[1]+Jt,ne[0]+Jt)}Wt=p+v*2,Jt=q*Wt;for(let se=0;se<Et;se++){let ne=Ce[se];xn(ne[0]+Jt,ne[1]+Jt,ne[2]+Jt)}}else{for(let Wt=0;Wt<Et;Wt++){let Jt=Ce[Wt];xn(Jt[2],Jt[1],Jt[0])}for(let Wt=0;Wt<Et;Wt++){let Jt=Ce[Wt];xn(Jt[0]+q*p,Jt[1]+q*p,Jt[2]+q*p)}}n.addGroup(It,s.length/3-It,0)}function Le(){let It=s.length/3,Wt=0;oe(U,Wt),Wt+=U.length;for(let Jt=0,se=st.length;Jt<se;Jt++){let ne=st[Jt];oe(ne,Wt),Wt+=ne.length}n.addGroup(It,s.length/3-It,1)}function oe(It,Wt){let Jt=It.length;for(;--Jt>=0;){let se=Jt,ne=Jt-1;ne<0&&(ne=It.length-1);for(let Oe=0,ve=p+v*2;Oe<ve;Oe++){let We=q*Oe,Ke=q*(Oe+1),je=Wt+se+We,et=Wt+ne+We,En=Wt+ne+Ke,Ee=Wt+se+Ke;Ie(je,et,En,Ee)}}}function fe(It,Wt,Jt){c.push(It),c.push(Wt),c.push(Jt)}function xn(It,Wt,Jt){Ve(It),Ve(Wt),Ve(Jt);let se=s.length/3,ne=T.generateTopUV(n,s,se-3,se-2,se-1);qe(ne[0]),qe(ne[1]),qe(ne[2])}function Ie(It,Wt,Jt,se){Ve(It),Ve(Wt),Ve(se),Ve(Wt),Ve(Jt),Ve(se);let ne=s.length/3,Oe=T.generateSideWallUV(n,s,ne-6,ne-3,ne-2,ne-1);qe(Oe[0]),qe(Oe[1]),qe(Oe[3]),qe(Oe[1]),qe(Oe[2]),qe(Oe[3])}function Ve(It){s.push(c[It*3+0]),s.push(c[It*3+1]),s.push(c[It*3+2])}function qe(It){r.push(It.x),r.push(It.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return f1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];n.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Rf[s.type]().fromJSON(s)),new i(n,t.options)}},u1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],l=t[n*3],c=t[n*3+1],h=t[s*3],p=t[s*3+1];return[new Gt(r,a),new Gt(l,c),new Gt(h,p)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],l=t[e*3+1],c=t[e*3+2],h=t[n*3],p=t[n*3+1],x=t[n*3+2],g=t[s*3],d=t[s*3+1],y=t[s*3+2],C=t[r*3],v=t[r*3+1],_=t[r*3+2];return Math.abs(l-p)<Math.abs(a-h)?[new Gt(a,1-c),new Gt(h,1-x),new Gt(g,1-y),new Gt(C,1-_)]:[new Gt(l,1-c),new Gt(p,1-x),new Gt(d,1-y),new Gt(v,1-_)]}};function f1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var tl=class i extends Gc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ds=class i extends Dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(n),c=Math.floor(s),h=l+1,p=c+1,x=t/l,g=e/c,d=[],y=[],C=[],v=[];for(let _=0;_<p;_++){let T=_*g-a;for(let N=0;N<h;N++){let I=N*x-r;y.push(I,-T,0),C.push(0,0,1),v.push(N/l),v.push(1-_/c)}}for(let _=0;_<c;_++)for(let T=0;T<l;T++){let N=T+h*_,I=T+h*(_+1),X=T+1+h*(_+1),B=T+1+h*_;d.push(N,I,B),d.push(I,X,B)}this.setIndex(d),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(C,3)),this.setAttribute("uv",new on(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ns=class i extends Dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+l,Math.PI),h=0,p=[],x=new it,g=new it,d=[],y=[],C=[],v=[];for(let _=0;_<=n;_++){let T=[],N=_/n,I=a+N*l,X=t*Math.cos(I),B=Math.sqrt(t*t-X*X),S=0;_===0&&a===0?S=.5/e:_===n&&c===Math.PI&&(S=-.5/e);for(let D=0;D<=e;D++){let at=D/e,J=s+at*r;x.x=-B*Math.cos(J),x.y=X,x.z=B*Math.sin(J),y.push(x.x,x.y,x.z),g.copy(x).normalize(),C.push(g.x,g.y,g.z),v.push(at+S,1-N),T.push(h++)}p.push(T)}for(let _=0;_<n;_++)for(let T=0;T<e;T++){let N=p[_][T+1],I=p[_][T],X=p[_+1][T],B=p[_+1][T+1];(_!==0||a>0)&&d.push(N,I,B),(_!==n-1||c<Math.PI)&&d.push(I,X,B)}this.setIndex(d),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(C,3)),this.setAttribute("uv",new on(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _i=class i extends Dn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],p=[],x=[],g=new it,d=new it,y=new it;for(let C=0;C<=n;C++){let v=a+C/n*l;for(let _=0;_<=s;_++){let T=_/s*r;d.x=(t+e*Math.cos(v))*Math.cos(T),d.y=(t+e*Math.cos(v))*Math.sin(T),d.z=e*Math.sin(v),h.push(d.x,d.y,d.z),g.x=t*Math.cos(T),g.y=t*Math.sin(T),y.subVectors(d,g).normalize(),p.push(y.x,y.y,y.z),x.push(_/s),x.push(C/n)}}for(let C=1;C<=n;C++)for(let v=1;v<=s;v++){let _=(s+1)*C+v-1,T=(s+1)*(C-1)+v-1,N=(s+1)*(C-1)+v,I=(s+1)*C+v;c.push(_,T,I),c.push(T,N,I)}this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(p,3)),this.setAttribute("uv",new on(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function zr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Yp(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Yp(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=zr(i[e]);for(let s in n)t[s]=n[s]}return t}function Yp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function d1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ld(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rn.workingColorSpace}var Ym={clone:zr,merge:ai},p1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,us=class extends ls{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p1,this.fragmentShader=m1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zr(t.uniforms),this.uniformsGroups=d1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new Gt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new it().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new un().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Zc=class extends us{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends ls{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var el=class extends ls{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Gt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=lh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Jc=class extends ls{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$c=class extends ls{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function va(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Sc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var rr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let l=n+a>>>1;t<e[l]?a=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Kc=class extends rr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ef,endingEnd:Ef}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],c=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case Tf:r=t,l=2*e-n;break;case Af:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Tf:a=t,c=2*n-e;break;case Af:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),C=y*y,v=C*y,_=-g*v+2*g*C-g*y,T=(1+g)*v+(-1.5-2*g)*C+(-.5+g)*y+1,N=(-1-d)*v+(1.5+d)*C+.5*y,I=d*v-d*C;for(let X=0;X!==l;++X)r[X]=_*a[p+X]+T*a[h+X]+N*a[c+X]+I*a[x+X];return r}},jc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=(n-e)/(s-e),x=1-p;for(let g=0;g!==l;++g)r[g]=a[h+g]*x+a[c+g]*p;return r}},Qc=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},th=class extends rr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,p=this.inTangents,x=this.outTangents;if(!p||!x){let y=(n-e)/(s-e),C=1-y;for(let v=0;v!==l;++v)r[v]=a[h+v]*C+a[c+v]*y;return r}let g=l*2,d=t-1;for(let y=0;y!==l;++y){let C=a[h+y],v=a[c+y],_=d*g+y*2,T=x[_],N=x[_+1],I=t*g+y*2,X=p[I],B=p[I+1],S=x1(n,e,T,X,s);r[y]=Zm(S,C,N,B,v)}return r}};function Zm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function g1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function x1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let l=Zm(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=g1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Ii=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=va(e,this.TimeBufferType),this.values=va(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:va(t.times,Array),values:va(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Sc(t.settings)&&(n.settings={inTangents:va(t.settings.inTangents,Array),outTangents:va(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new th(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Co:e=this.InterpolantFactoryMethodDiscrete;break;case Fc:e=this.InterpolantFactoryMethodLinear;break;case Tc:e=this.InterpolantFactoryMethodSmooth;break;case wf:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Co;case this.InterpolantFactoryMethodLinear:return Fc;case this.InterpolantFactoryMethodSmooth:return Tc;case this.InterpolantFactoryMethodBezier:return wf}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Sc(this.settings)&&(Zp(this.settings.inTangents,t),Zp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Sc(this.settings)&&(Jp(this.settings.inTangents,t),Jp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Ne("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(s!==void 0&&yg(s))for(let l=0,c=s.length;l!==c;++l){let h=s[l];if(isNaN(h)){Ne("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Tc,r=t.length-1,a=1;for(let l=1;l<r;++l){let c=!1,h=t[l],p=t[l+1];if(h!==p&&(l!==1||h!==t[0]))if(s)c=!0;else{let x=l*n,g=x-n,d=x+n;for(let y=0;y!==n;++y){let C=e[x+y];if(C!==e[g+y]||C!==e[d+y]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let x=l*n,g=a*n;for(let d=0;d!==n;++d)e[g+d]=e[x+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Sc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Ii.prototype.ValueTypeName="";Ii.prototype.TimeBufferType=Float32Array;Ii.prototype.ValueBufferType=Float32Array;Ii.prototype.DefaultInterpolation=Fc;var ar=class extends Ii{constructor(t,e,n){super(t,e,n)}};ar.prototype.ValueTypeName="bool";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=Co;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};eh.prototype.ValueTypeName="color";var nh=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};nh.prototype.ValueTypeName="number";var ih=class extends rr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),h=t*l;for(let p=h+l;h!==p;h+=4)Ti.slerpFlat(r,0,a,h-l,a,h,c);return r}},nl=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ih(this.times,this.values,this.getValueSize(),t)}};nl.prototype.ValueTypeName="quaternion";nl.prototype.InterpolantFactoryMethodSmooth=void 0;var or=class extends Ii{constructor(t,e,n){super(t,e,n)}};or.prototype.ValueTypeName="string";or.prototype.ValueBufferType=Array;or.prototype.DefaultInterpolation=Co;or.prototype.InterpolantFactoryMethodLinear=void 0;or.prototype.InterpolantFactoryMethodSmooth=void 0;var sh=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}};sh.prototype.ValueTypeName="vector";var rh=class{constructor(t,e,n){let s=this,r=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){l++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,l),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,x){return h.push(p,x),this},this.removeHandler=function(p){let x=h.indexOf(p);return x!==-1&&h.splice(x,2),this},this.getHandler=function(p){for(let x=0,g=h.length;x<g;x+=2){let d=h[x],y=h[x+1];if(d.global&&(d.lastIndex=0),d.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Jm=new rh,ah=class{constructor(t){this.manager=t!==void 0?t:Jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ah.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fa=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},il=class extends Fa{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Sf=new un,$p=new it,Kp=new it,sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Gt(512,512),this.mapType=vi,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new Gt(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;$p.setFromMatrixPosition(t.matrixWorld),e.position.copy($p),Kp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Sf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Sf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===wa||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(Sf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wc=new it,Ec=new Ti,rs=new it,rl=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wc,Ec,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,rs.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(wc,Ec,rs),rs.x===1&&rs.y===1&&rs.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wc,Ec,rs.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},tr=new it,jp=new Gt,Qp=new Gt,ei=class extends rl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ku*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oc*2*Math.atan(Math.tan(Ku*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){tr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(tr.x,tr.y).multiplyScalar(-t/tr.z),tr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(tr.x,tr.y).multiplyScalar(-t/tr.z)}getViewSize(t,e){return this.getViewBounds(t,jp,Qp),e.subVectors(Qp,jp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ku*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lf=class extends sl{constructor(){super(new ei(90,1,.5,500)),this.isPointLightShadow=!0}},al=class extends Fa{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Lf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ol=class extends rl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,l-=p*this.view.offsetY,c=l-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Df=class extends sl{constructor(){super(new ol(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Oa=class extends Fa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Df}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ya=-90,ba=1,Ba=class extends On{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ei(ya,ba,t,e);s.layers=this.layers,this.add(s);let r=new ei(ya,ba,t,e);r.layers=this.layers,this.add(r);let a=new ei(ya,ba,t,e);a.layers=this.layers,this.add(a);let l=new ei(ya,ba,t,e);l.layers=this.layers,this.add(l);let c=new ei(ya,ba,t,e);c.layers=this.layers,this.add(c);let h=new ei(ya,ba,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,l,c]=e;for(let h of e)this.remove(h);if(t===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,c,h,p]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(x,g,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},oh=class extends ei{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var cd="\\[\\]\\.:\\/",_1=new RegExp("["+cd+"]","g"),hd="[^"+cd+"]",v1="[^"+cd.replace("\\.","")+"]",y1=/((?:WC+[\/:])*)/.source.replace("WC",hd),b1=/(WCOD+)?/.source.replace("WCOD",v1),M1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),S1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),w1=new RegExp("^"+y1+b1+M1+S1+"$"),E1=["material","materials","bones","map"],Nf=class{constructor(t,e,n){let s=n||_n.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},_n=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(_1,"")}static parseTrackName(t){let e=w1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);E1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Ne("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};_n.Composite=Nf;_n.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};_n.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};_n.prototype.GetterByBindingType=[_n.prototype._getValue_direct,_n.prototype._getValue_array,_n.prototype._getValue_arrayElement,_n.prototype._getValue_toArray];_n.prototype.SetterByBindingTypeAndVersioning=[[_n.prototype._setValue_direct,_n.prototype._setValue_direct_setNeedsUpdate,_n.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_array,_n.prototype._setValue_array_setNeedsUpdate,_n.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_arrayElement,_n.prototype._setValue_arrayElement_setNeedsUpdate,_n.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_n.prototype._setValue_fromArray,_n.prototype._setValue_fromArray_setNeedsUpdate,_n.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S2=new Float32Array(1);var tm=new un,ll=class{constructor(t,e,n=0,s=1/0){this.ray=new zo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return tm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(t,e=!0,n=[]){return Uf(t,this,n,e),n.sort(em),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Uf(t[s],this,n,e);return n.sort(em),n}};function em(i,t){return i.distance-t.distance}function Uf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,l=r.length;a<l;a++)Uf(r[a],t,e,!0)}}var Ff=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ud(i,t,e,n){let s=T1(n);switch(e){case td:return i*t;case ph:return i*t/s.components*s.byteLength;case mh:return i*t/s.components*s.byteLength;case cr:return i*t*2/s.components*s.byteLength;case gh:return i*t*2/s.components*s.byteLength;case ed:return i*t*3/s.components*s.byteLength;case Ji:return i*t*4/s.components*s.byteLength;case xh:return i*t*4/s.components*s.byteLength;case ul:case fl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vh:case bh:return Math.max(i,16)*Math.max(t,8)/4;case _h:case yh:return Math.max(i,8)*Math.max(t,8)/2;case Mh:case Sh:case Eh:case Th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wh:case ml:case Ah:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ch:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ph:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Uh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Fh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case kh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Hh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gh:case Vh:case Wh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Xh:case qh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case gl:case Yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function T1(i){switch(i){case vi:case $f:return{byteLength:1,components:1};case Va:case Kf:case Zi:return{byteLength:2,components:1};case fh:case dh:return{byteLength:2,components:4};case Yi:case uh:case Oi:return{byteLength:4,components:1};case jf:case Qf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function x0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function L1(i){let t=new WeakMap;function e(l,c){let h=l.array,p=l.usage,x=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),l.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:x}}function n(l,c,h){let p=c.array,x=c.updateRanges;if(i.bindBuffer(h,l),x.length===0)i.bufferSubData(h,0,p);else{x.sort((d,y)=>d.start-y.start);let g=0;for(let d=1;d<x.length;d++){let y=x[g],C=x[d];C.start<=y.start+y.count+1?y.count=Math.max(y.count,C.start+C.count-y.start):(++g,x[g]=C)}x.length=g+1;for(let d=0,y=x.length;d<y;d++){let C=x[d];i.bufferSubData(h,C.start*p.BYTES_PER_ELEMENT,p,C.start,C.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let p=t.get(l);(!p||p.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:s,remove:r,update:a}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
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
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,B1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,k1=`#ifdef USE_AOMAP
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
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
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
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,X1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,q1=`#ifdef USE_IRIDESCENCE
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
#endif`,Y1=`#ifdef USE_BUMPMAP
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
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,j1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,tx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ex=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,nx=`#define PI 3.141592653589793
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
} // validated`,ix=`vec3 transformedNormal = objectNormal;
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
#endif`,sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ox=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lx="gl_FragColor = linearToOutputTexel( gl_FragColor );",cx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,px=`#ifdef USE_ENVMAP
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
#endif`,mx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_x=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vx=`#ifdef USE_GRADIENTMAP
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
}`,yx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,wx=`#ifdef USE_ENVMAP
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
#endif`,Ex=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ax=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cx=`PhysicalMaterial material;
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
#endif`,Px=`uniform sampler2D dfgLUT;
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
}`,Ix=`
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
#endif`,Lx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Nx=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ux=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ox=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gx=`#if defined( USE_POINTS_UV )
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
#endif`,Vx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qx=`#if defined( USE_MORPHCOLORS )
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
#endif`,Yx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zx=`#ifdef USE_MORPHTARGETS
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
#endif`,Jx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$x=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,t_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,e_=`#ifdef USE_NORMALMAP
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
#endif`,n_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,a_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,o_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,h_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,u_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,f_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,d_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,x_=`float getShadowMask() {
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
}`,__=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,v_=`#ifdef USE_SKINNING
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
#endif`,y_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,b_=`#ifdef USE_SKINNING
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
#endif`,M_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,w_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,E_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,T_=`#ifdef USE_TRANSMISSION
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
#endif`,A_=`#ifdef USE_TRANSMISSION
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
#endif`,R_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D_=`uniform sampler2D t2D;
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
}`,N_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U_=`uniform float backgroundBlurriness;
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
}`,F_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B_=`#include <common>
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
}`,k_=`#if DEPTH_PACKING == 3200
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
}`,z_=`#define DISTANCE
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
}`,H_=`#define DISTANCE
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
}`,G_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,V_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W_=`uniform float scale;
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
}`,X_=`uniform vec3 diffuse;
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
}`,q_=`#include <common>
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
}`,Y_=`uniform vec3 diffuse;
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
}`,Z_=`#define LAMBERT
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
}`,J_=`#define LAMBERT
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
}`,$_=`#define MATCAP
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
}`,K_=`#define MATCAP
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
}`,j_=`#define NORMAL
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
}`,Q_=`#define NORMAL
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
}`,tv=`#define PHONG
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
}`,ev=`#define PHONG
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
}`,av=`uniform float size;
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
}`,ov=`uniform vec3 diffuse;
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
}`,lv=`#include <common>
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
}`,cv=`uniform vec3 color;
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
}`,hv=`uniform float rotation;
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
}`,uv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:D1,alphahash_pars_fragment:N1,alphamap_fragment:U1,alphamap_pars_fragment:F1,alphatest_fragment:O1,alphatest_pars_fragment:B1,aomap_fragment:k1,aomap_pars_fragment:z1,batching_pars_vertex:H1,batching_vertex:G1,begin_vertex:V1,beginnormal_vertex:W1,bsdfs:X1,iridescence_fragment:q1,bumpmap_pars_fragment:Y1,clipping_planes_fragment:Z1,clipping_planes_pars_fragment:J1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:K1,color_fragment:j1,color_pars_fragment:Q1,color_pars_vertex:tx,color_vertex:ex,common:nx,defaultnormal_vertex:ix,displacementmap_pars_vertex:sx,displacementmap_vertex:rx,emissivemap_fragment:ax,emissivemap_pars_fragment:ox,colorspace_fragment:lx,colorspace_pars_fragment:cx,envmap_fragment:hx,envmap_common_pars_fragment:ux,envmap_pars_fragment:fx,envmap_pars_vertex:dx,envmap_physical_pars_fragment:wx,envmap_vertex:px,fog_vertex:mx,fog_pars_vertex:gx,fog_fragment:xx,fog_pars_fragment:_x,gradientmap_pars_fragment:vx,lightmap_pars_fragment:yx,lights_lambert_fragment:bx,lights_lambert_pars_fragment:Mx,lights_pars_begin:Sx,lights_toon_fragment:Ex,lights_toon_pars_fragment:Tx,lights_phong_fragment:Ax,lights_phong_pars_fragment:Rx,lights_physical_fragment:Cx,lights_physical_pars_fragment:Px,lights_fragment_begin:Ix,lights_fragment_maps:Lx,lights_fragment_end:Dx,lightprobes_pars_fragment:Nx,logdepthbuf_fragment:Ux,logdepthbuf_pars_fragment:Fx,logdepthbuf_pars_vertex:Ox,logdepthbuf_vertex:Bx,map_fragment:kx,map_pars_fragment:zx,map_particle_fragment:Hx,map_particle_pars_fragment:Gx,metalnessmap_fragment:Vx,metalnessmap_pars_fragment:Wx,morphinstance_vertex:Xx,morphcolor_vertex:qx,morphnormal_vertex:Yx,morphtarget_pars_vertex:Zx,morphtarget_vertex:Jx,normal_fragment_begin:$x,normal_fragment_maps:Kx,normal_pars_fragment:jx,normal_pars_vertex:Qx,normal_vertex:t_,normalmap_pars_fragment:e_,clearcoat_normal_fragment_begin:n_,clearcoat_normal_fragment_maps:i_,clearcoat_pars_fragment:s_,iridescence_pars_fragment:r_,opaque_fragment:a_,packing:o_,premultiplied_alpha_fragment:l_,project_vertex:c_,dithering_fragment:h_,dithering_pars_fragment:u_,roughnessmap_fragment:f_,roughnessmap_pars_fragment:d_,shadowmap_pars_fragment:p_,shadowmap_pars_vertex:m_,shadowmap_vertex:g_,shadowmask_pars_fragment:x_,skinbase_vertex:__,skinning_pars_vertex:v_,skinning_vertex:y_,skinnormal_vertex:b_,specularmap_fragment:M_,specularmap_pars_fragment:S_,tonemapping_fragment:w_,tonemapping_pars_fragment:E_,transmission_fragment:T_,transmission_pars_fragment:A_,uv_pars_fragment:R_,uv_pars_vertex:C_,uv_vertex:P_,worldpos_vertex:I_,background_vert:L_,background_frag:D_,backgroundCube_vert:N_,backgroundCube_frag:U_,cube_vert:F_,cube_frag:O_,depth_vert:B_,depth_frag:k_,distance_vert:z_,distance_frag:H_,equirect_vert:G_,equirect_frag:V_,linedashed_vert:W_,linedashed_frag:X_,meshbasic_vert:q_,meshbasic_frag:Y_,meshlambert_vert:Z_,meshlambert_frag:J_,meshmatcap_vert:$_,meshmatcap_frag:K_,meshnormal_vert:j_,meshnormal_frag:Q_,meshphong_vert:tv,meshphong_frag:ev,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:av,points_frag:ov,shadow_vert:lv,shadow_frag:cv,sprite_vert:hv,sprite_frag:uv},he={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ps={basic:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ai([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ai([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ai([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ai([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ai([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ai([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ai([he.common,he.displacementmap,{referencePosition:{value:new it},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ai([he.lights,he.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ps.physical={uniforms:ai([ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Jh={r:0,b:0,g:0},fv=new un,_0=new ze;_0.set(-1,0,0,0,1,0,0,0,1);function dv(i,t,e,n,s,r){let a=new ke(0),l=s===!0?0:1,c,h,p=null,x=0,g=null;function d(T){let N=T.isScene===!0?T.background:null;if(N&&N.isTexture){let I=T.backgroundBlurriness>0;N=t.get(N,I)}return N}function y(T){let N=!1,I=d(T);I===null?v(a,l):I&&I.isColor&&(v(I,1),N=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?e.buffers.color.setClear(0,0,0,1,r):X==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(T,N){let I=d(N);I&&I.isCubeTexture?(h===void 0&&(h=new sn(new Ri(1,1,1),new us({name:"BackgroundCubeMaterial",uniforms:zr(ps.backgroundCube.uniforms),vertexShader:ps.backgroundCube.vertexShader,fragmentShader:ps.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(X,B,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=I,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(fv.makeRotationFromEuler(N.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(_0),h.material.toneMapped=rn.getTransfer(I.colorSpace)!==pn,(p!==I||x!==I.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=I,x=I.version,g=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new sn(new Ds(2,2),new us({name:"BackgroundMaterial",uniforms:zr(ps.background.uniforms),vertexShader:ps.background.vertexShader,fragmentShader:ps.background.fragmentShader,side:lr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.toneMapped=rn.getTransfer(I.colorSpace)!==pn,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||x!==I.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,p=I,x=I.version,g=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function v(T,N){T.getRGB(Jh,ld(i)),e.buffers.color.setClear(Jh.r,Jh.g,Jh.b,N,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,N=1){a.set(T),l=N,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,v(a,l)},render:y,addToRenderList:C,dispose:_}}function pv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function l(st,u,_t,R,U){let Z=!1,q=x(st,R,_t,u);r!==q&&(r=q,h(r.object)),Z=d(st,R,_t,U),Z&&y(st,R,_t,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,I(st,u,_t,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(st){return i.bindVertexArray(st)}function p(st){return i.deleteVertexArray(st)}function x(st,u,_t,R){let U=R.wireframe===!0,Z=n[u.id];Z===void 0&&(Z={},n[u.id]=Z);let q=st.isInstancedMesh===!0?st.id:0,Bt=Z[q];Bt===void 0&&(Bt={},Z[q]=Bt);let yt=Bt[_t.id];yt===void 0&&(yt={},Bt[_t.id]=yt);let Mt=yt[U];return Mt===void 0&&(Mt=g(c()),yt[U]=Mt),Mt}function g(st){let u=[],_t=[],R=[];for(let U=0;U<e;U++)u[U]=0,_t[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:_t,attributeDivisors:R,object:st,attributes:{},index:null}}function d(st,u,_t,R){let U=r.attributes,Z=u.attributes,q=0,Bt=_t.getAttributes();for(let yt in Bt)if(Bt[yt].location>=0){let At=U[yt],me=Z[yt];if(me===void 0&&(yt==="instanceMatrix"&&st.instanceMatrix&&(me=st.instanceMatrix),yt==="instanceColor"&&st.instanceColor&&(me=st.instanceColor)),At===void 0||At.attribute!==me||me&&At.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==R}function y(st,u,_t,R){let U={},Z=u.attributes,q=0,Bt=_t.getAttributes();for(let yt in Bt)if(Bt[yt].location>=0){let At=Z[yt];At===void 0&&(yt==="instanceMatrix"&&st.instanceMatrix&&(At=st.instanceMatrix),yt==="instanceColor"&&st.instanceColor&&(At=st.instanceColor));let me={};me.attribute=At,At&&At.data&&(me.data=At.data),U[yt]=me,q++}r.attributes=U,r.attributesNum=q,r.index=R}function C(){let st=r.newAttributes;for(let u=0,_t=st.length;u<_t;u++)st[u]=0}function v(st){_(st,0)}function _(st,u){let _t=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;_t[st]=1,R[st]===0&&(i.enableVertexAttribArray(st),R[st]=1),U[st]!==u&&(i.vertexAttribDivisor(st,u),U[st]=u)}function T(){let st=r.newAttributes,u=r.enabledAttributes;for(let _t=0,R=u.length;_t<R;_t++)u[_t]!==st[_t]&&(i.disableVertexAttribArray(_t),u[_t]=0)}function N(st,u,_t,R,U,Z,q){q===!0?i.vertexAttribIPointer(st,u,_t,U,Z):i.vertexAttribPointer(st,u,_t,R,U,Z)}function I(st,u,_t,R){C();let U=R.attributes,Z=_t.getAttributes(),q=u.defaultAttributeValues;for(let Bt in Z){let yt=Z[Bt];if(yt.location>=0){let Mt=U[Bt];if(Mt===void 0&&(Bt==="instanceMatrix"&&st.instanceMatrix&&(Mt=st.instanceMatrix),Bt==="instanceColor"&&st.instanceColor&&(Mt=st.instanceColor)),Mt!==void 0){let At=Mt.normalized,me=Mt.itemSize,Ce=t.get(Mt);if(Ce===void 0)continue;let Et=Ce.buffer,ae=Ce.type,ge=Ce.bytesPerElement,Le=ae===i.INT||ae===i.UNSIGNED_INT||Mt.gpuType===uh;if(Mt.isInterleavedBufferAttribute){let oe=Mt.data,fe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,xn=Mt.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ie=0;Ie<yt.locationSize;Ie++)_(yt.location+Ie,oe.meshPerAttribute);st.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ie=0;Ie<yt.locationSize;Ie++)v(yt.location+Ie);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let Ie=0;Ie<yt.locationSize;Ie++)N(yt.location+Ie,me/yt.locationSize,ae,At,fe*ge,(xn+me/yt.locationSize*Ie)*ge,Le)}else{if(Mt.isInstancedBufferAttribute){for(let oe=0;oe<yt.locationSize;oe++)_(yt.location+oe,Mt.meshPerAttribute);st.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let oe=0;oe<yt.locationSize;oe++)v(yt.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Et);for(let oe=0;oe<yt.locationSize;oe++)N(yt.location+oe,me/yt.locationSize,ae,At,me*ge,me/yt.locationSize*oe*ge,Le)}}else if(q!==void 0){let At=q[Bt];if(At!==void 0)switch(At.length){case 2:i.vertexAttrib2fv(yt.location,At);break;case 3:i.vertexAttrib3fv(yt.location,At);break;case 4:i.vertexAttrib4fv(yt.location,At);break;default:i.vertexAttrib1fv(yt.location,At)}}}}T()}function X(){at();for(let st in n){let u=n[st];for(let _t in u){let R=u[_t];for(let U in R){let Z=R[U];for(let q in Z)p(Z[q].object),delete Z[q];delete R[U]}}delete n[st]}}function B(st){if(n[st.id]===void 0)return;let u=n[st.id];for(let _t in u){let R=u[_t];for(let U in R){let Z=R[U];for(let q in Z)p(Z[q].object),delete Z[q];delete R[U]}}delete n[st.id]}function S(st){for(let u in n){let _t=n[u];for(let R in _t){let U=_t[R];if(U[st.id]===void 0)continue;let Z=U[st.id];for(let q in Z)p(Z[q].object),delete Z[q];delete U[st.id]}}}function D(st){for(let u in n){let _t=n[u],R=st.isInstancedMesh===!0?st.id:0,U=_t[R];if(U!==void 0){for(let Z in U){let q=U[Z];for(let Bt in q)p(q[Bt].object),delete q[Bt];delete U[Z]}delete _t[R],Object.keys(_t).length===0&&delete n[u]}}}function at(){J(),a=!0,r!==s&&(r=s,h(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:at,resetDefaultState:J,dispose:X,releaseStatesOfGeometry:B,releaseStatesOfObject:D,releaseStatesOfProgram:S,initAttributes:C,enableAttribute:v,disableUnusedAttributes:T}}function mv(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function l(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function gv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==Ji&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(S){let D=S===Zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==vi&&S!==Oi&&!D&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=c(h);p!==h&&(Ue("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:d,maxVertexTextures:y,maxTextureSize:C,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:T,maxVaryings:N,maxFragmentUniforms:I,maxSamples:X,samples:B}}function xv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xi,l=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let d=x.length!==0||g||n!==0||s;return s=g,n=x.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,g){e=p(x,g,0)},this.setState=function(x,g,d){let y=x.clippingPlanes,C=x.clipIntersection,v=x.clipShadows,_=i.get(x);if(!s||y===null||y.length===0||r&&!v)r?p(null):h();else{let T=r?0:n,N=T*4,I=_.clippingState||null;c.value=I,I=p(y,g,N,d);for(let X=0;X!==N;++X)I[X]=e[X];_.clippingState=I,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=T}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(x,g,d,y){let C=x!==null?x.length:0,v=null;if(C!==0){if(v=c.value,y!==!0||v===null){let _=d+C*4,T=g.matrixWorldInverse;l.getNormalMatrix(T),(v===null||v.length<_)&&(v=new Float32Array(_));for(let N=0,I=d;N!==C;++N,I+=4)a.copy(x[N]).applyMatrix4(T,l),a.normal.toArray(v,I),v[I+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,v}}var yl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Go(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new us({name:"CubemapFromEquirect",uniforms:zr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:Fr});r.uniforms.tEquirect.value=e;let a=new sn(s,r),l=e.minFilter;return e.minFilter===Us&&(e.minFilter=ui),new Ba(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},$m=256,_v=3,vv=20,v0=256,y0=16,yv=3,bv=new it,Mv=new ke,Xa=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ba(1,10,null),this._boxMesh=new sn(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:l=bv}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let x=c.autoClear,g=c.autoClearColor,d=c.autoClearDepth,y=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(Mv));let v=new Ba(n,s,p);return v.position.copy(l),v.update(c,t),c.autoClear=x,c.autoClearColor=g,c.autoClearDepth=d,c.autoClearStencil=y,t.background=C,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max($m,Bm(t))}_fromTexture(t,e){t.mapping===Br||t.mapping===Ha?this._setSize(t.image.length===0?$m:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Km(t,!1,!1),n=Math.log2(t)-_v;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Km(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Br||t.mapping===Ha?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=jm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Sv(),this._integrationMaterial=wv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/y0);for(let a=0;a<=n;a++){let l=i.lodToRoughness(a,n);if(a>n-yv)r.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(v0*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Ev());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Km(i,t,e){return new yl(i,{minFilter:Us,generateMipmaps:t,type:Zi,colorSpace:Po,depthBuffer:e})}function bl(i,t,e){return new us({name:i,uniforms:t,vertexShader:Je.cube_vert,fragmentShader:e,side:ii,blending:Fr,depthTest:!1,depthWrite:!1})}function Sv(){return bl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${v0}u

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
	`)}function wv(){return bl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:y0}},`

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
	`)}function Ev(){return bl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vv}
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
	`)}function jm(){return bl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Qm(){return bl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Tv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?a(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===Ga||d===ch)if(t.has(g)){let y=t.get(g).texture;return l(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let C=new yl(y.height);return C.fromEquirectangularTexture(i,g),t.set(g,C),g.addEventListener("dispose",h),l(C.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,y=d===Ga||d===ch,C=d===Br||d===Ha;if(y||C){let v=e.get(g),_=v!==void 0?v.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==_)return n===null&&(n=new Xa(i)),v=y?n.fromEquirectangular(g,v):n.fromCubemap(g,v),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),v.texture;if(v!==void 0)return v.texture;{let T=g.image;return y&&T&&T.height>0||C&&T&&c(T)?(n===null&&(n=new Xa(i)),v=y?n.fromEquirectangular(g):n.fromCubemap(g),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),g.addEventListener("dispose",p),v.texture):null}}}return g}function l(g,d){return d===Ga?g.mapping=Br:d===ch&&(g.mapping=Ha),g}function c(g){let d=0,y=6;for(let C=0;C<y;C++)g[C]!==void 0&&d++;return d===y}function h(g){let d=g.target;d.removeEventListener("dispose",h);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function p(g){let d=g.target;d.removeEventListener("dispose",p);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function Av(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&To("WebGLRenderer: "+n+" extension not supported."),s}}}function Rv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function l(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let v in y.attributes)t.remove(y.attributes[v]);y.removeEventListener("dispose",l),delete s[y.id],a.unregister(y);let C=r.get(y);C&&(t.remove(C),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,C){return s[C.id]!==void 0||(C.addEventListener("dispose",l),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function p(y){let C=y.attributes;for(let v in C)t.update(C[v],i.ARRAY_BUFFER)}function x(y){let C=y.index,v=y.attributes.position,_=0;if(v===void 0)return;let T=C!==null?C.array.length:v.array.length/3-1,N=v.count>=65535?Oo:Fo,I=new N(Math.ceil(T/3)*6,1),X=I.array;if(C!==null){let S=C.array;_=C.version;for(let D=0,at=0;D<T;D+=3){let J=S[D+0],st=S[D+1],u=S[D+2];X[at++]=J,X[at++]=st,X[at++]=st,X[at++]=u,X[at++]=u,X[at++]=J}}else{_=v.version;for(let S=0,D=0;S<T;S+=3){let at=S+0,J=S+1,st=S+2;X[D++]=at,X[D++]=J,X[D++]=J,X[D++]=st,X[D++]=st,X[D++]=at}}I.version=_;let B=r.get(y);B&&t.remove(B),r.set(y,I)}function g(y){let C=r.get(y);if(C){let v=y.index;v!==null&&C.version<v.version&&x(y)}else x(y);return r.get(y)}function d(){for(let y in s){let C=s[y].deref();C!==void 0&&c(C)}}return{get:h,update:p,getWireframeAttribute:g,dispose:d}}function Cv(i,t,e){let n;function s(x){n=x}let r,a;function l(x){r=x.type,a=x.bytesPerElement}function c(x,g){i.drawElements(n,g,r,x*a),e.update(g,n,1)}function h(x,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,x*a,d),e.update(g,n,d))}function p(x,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,x,0,d);let C=0;for(let v=0;v<d;v++)C+=g[v];e.update(C,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function Pv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,l){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Iv(i,t,e){let n=new WeakMap,s=new yn;function r(a,l,c){let h=a.morphTargetInfluences,p=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,x=p!==void 0?p.length:0,g=n.get(l);if(g===void 0||g.count!==x){let at=function(){S.dispose(),n.delete(l),l.removeEventListener("dispose",at)};g!==void 0&&g.texture.dispose();let d=l.morphAttributes.position!==void 0,y=l.morphAttributes.normal!==void 0,C=l.morphAttributes.color!==void 0,v=l.morphAttributes.position||[],_=l.morphAttributes.normal||[],T=l.morphAttributes.color||[],N=0;d===!0&&(N=1),y===!0&&(N=2),C===!0&&(N=3);let I=l.attributes.position.count*N,X=1;I>t.maxTextureSize&&(X=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let B=new Float32Array(I*X*4*x),S=new No(B,I,X,x);S.type=Oi,S.needsUpdate=!0;let D=N*4;for(let J=0;J<x;J++){let st=v[J],u=_[J],_t=T[J],R=I*X*4*J;for(let U=0;U<st.count;U++){let Z=U*D;d===!0&&(s.fromBufferAttribute(st,U),B[R+Z+0]=s.x,B[R+Z+1]=s.y,B[R+Z+2]=s.z,B[R+Z+3]=0),y===!0&&(s.fromBufferAttribute(u,U),B[R+Z+4]=s.x,B[R+Z+5]=s.y,B[R+Z+6]=s.z,B[R+Z+7]=0),C===!0&&(s.fromBufferAttribute(_t,U),B[R+Z+8]=s.x,B[R+Z+9]=s.y,B[R+Z+10]=s.z,B[R+Z+11]=_t.itemSize===4?s.w:1)}}g={count:x,texture:S,size:new Gt(I,X)},n.set(l,g),l.addEventListener("dispose",at)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let C=0;C<h.length;C++)d+=h[C];let y=l.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Lv(i,t,e,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,x=h.geometry,g=t.get(h,x);if(r.get(g)!==p&&(t.update(g),r.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==p&&(d.update(),r.set(d,p))}return g}function l(){r=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:l}}var Dv={[Vf]:"LINEAR_TONE_MAPPING",[Wf]:"REINHARD_TONE_MAPPING",[Xf]:"CINEON_TONE_MAPPING",[cl]:"ACES_FILMIC_TONE_MAPPING",[Yf]:"AGX_TONE_MAPPING",[Zf]:"NEUTRAL_TONE_MAPPING",[qf]:"CUSTOM_TONE_MAPPING"};function Nv(i,t,e,n,s,r){let a=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,p=new Dn;p.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new on([0,2,0,0,2,0],2));let x=new Zc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new sn(p,x),d=new ol(-1,1,1,-1,0,1),y=null,C=null,v=!1,_,T=null,N=[],I=!1;this.setSize=function(X,B){a.setSize(X,B),l!==null&&l.setSize(X,B),c!==null&&c.setSize(X,B);for(let S=0;S<N.length;S++){let D=N[S];D.setSize&&D.setSize(X,B)}},this.setEffects=function(X){N=X,I=N.length>0&&N[0].isRenderPass===!0;let B=a.width,S=a.height;N.length>0&&l===null&&(l=new di(B,S,{type:Zi,depthBuffer:!1,stencilBuffer:!1}),c=new di(B,S,{type:Zi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&N.some(at=>at.needsDepthTexture===!0);D!==(a.depthTexture!==null)&&(D===!0&&h===null&&(h=new Ls(B,S),r===!0&&(h.format=Fs,h.type=kr)),a.dispose(),a.depthTexture=D?h:null,a.resolveDepthBuffer=D,a.storeMultisampledDepthBuffer=D);for(let at=0;at<N.length;at++){let J=N[at];J.setSize&&J.setSize(B,S),D&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(h)}},this.begin=function(X,B){if(v||X.toneMapping===fs&&N.length===0)return!1;if(T=B,B!==null){let S=B.width,D=B.height;(a.width!==S||a.height!==D)&&this.setSize(S,D)}return I===!1&&X.setRenderTarget(a),_=X.toneMapping,X.toneMapping=fs,!0},this.hasRenderPass=function(){return I},this.end=function(X,B){X.toneMapping=_,v=!0;let S=a,D=l;for(let at=0;at<N.length;at++){let J=N[at];J.enabled!==!1&&(J.render(X,D,S,B),J.needsSwap!==!1&&(S=D,D=D===l?c:l))}if(y!==X.outputColorSpace||C!==X.toneMapping){y=X.outputColorSpace,C=X.toneMapping,x.defines={},rn.getTransfer(y)===pn&&(x.defines.SRGB_TRANSFER="");let at=Dv[C];at&&(x.defines[at]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=S.texture,X.setRenderTarget(T),X.render(g,d),T=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),p.dispose(),x.dispose()}}var b0=new fi,M0=new Ls(1,1),S0=new Vo(1),w0=new No,E0=new zc,T0=new Go,t0=[],e0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function qa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=t0[s];if(r===void 0&&(r=new Float32Array(s),t0[s]=r),t!==0){n.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,i[a].toArray(r,l)}return r}function Bn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function kn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jh(i,t){let e=e0[t];e===void 0&&(e=new Int32Array(t),e0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Uv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2fv(this.addr,t),kn(e,t)}}function Ov(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Bn(e,t))return;i.uniform3fv(this.addr,t),kn(e,t)}}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4fv(this.addr,t),kn(e,t)}}function kv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,n))return;s0.set(n),i.uniformMatrix2fv(this.addr,!1,s0),kn(e,n)}}function zv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,n))return;i0.set(n),i.uniformMatrix3fv(this.addr,!1,i0),kn(e,n)}}function Hv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Bn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),kn(e,t)}else{if(Bn(e,n))return;n0.set(n),i.uniformMatrix4fv(this.addr,!1,n0),kn(e,n)}}function Gv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2iv(this.addr,t),kn(e,t)}}function Wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3iv(this.addr,t),kn(e,t)}}function Xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4iv(this.addr,t),kn(e,t)}}function qv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Yv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Bn(e,t))return;i.uniform2uiv(this.addr,t),kn(e,t)}}function Zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Bn(e,t))return;i.uniform3uiv(this.addr,t),kn(e,t)}}function Jv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Bn(e,t))return;i.uniform4uiv(this.addr,t),kn(e,t)}}function Qh(i){return i.version===0&&(i.compareFunction=sd,i.needsUpdate=!0),i}function $v(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Qh(M0):r=b0,e.setTexture2D(t||r,s)}function Kv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||E0,s)}function jv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Qh(S0):r=T0,e.setTextureCube(t||r,s)}function Qv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||w0,s)}function ty(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return kv;case 35675:return zv;case 35676:return Hv;case 5124:case 35670:return Gv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return Zv;case 36296:return Jv;case 35678:case 36198:case 36298:case 36306:case 35682:return $v;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}function ey(i,t){i.uniform1fv(this.addr,t)}function ny(i,t){let e=qa(t,this.size,2);i.uniform2fv(this.addr,e)}function iy(i,t){let e=qa(t,this.size,3);i.uniform3fv(this.addr,e)}function sy(i,t){let e=qa(t,this.size,4);i.uniform4fv(this.addr,e)}function ry(i,t){let e=qa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function ay(i,t){let e=qa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function oy(i,t){let e=qa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ly(i,t){i.uniform1iv(this.addr,t)}function cy(i,t){i.uniform2iv(this.addr,t)}function hy(i,t){i.uniform3iv(this.addr,t)}function uy(i,t){i.uniform4iv(this.addr,t)}function fy(i,t){i.uniform1uiv(this.addr,t)}function dy(i,t){i.uniform2uiv(this.addr,t)}function py(i,t){i.uniform3uiv(this.addr,t)}function my(i,t){i.uniform4uiv(this.addr,t)}function gy(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Qh(M0):a=b0;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function xy(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||E0,r[a])}function _y(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Qh(S0):a=T0;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function vy(i,t,e){let n=this.cache,s=t.length,r=jh(e,s);Bn(n,r)||(i.uniform1iv(this.addr,r),kn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||w0,r[a])}function yy(i){switch(i){case 5126:return ey;case 35664:return ny;case 35665:return iy;case 35666:return sy;case 35674:return ry;case 35675:return ay;case 35676:return oy;case 5124:case 35670:return ly;case 35667:case 35671:return cy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return fy;case 36294:return dy;case 36295:return py;case 36296:return my;case 35678:case 36198:case 36298:case 36306:case 35682:return gy;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return _y;case 36289:case 36303:case 36311:case 36292:return vy}}var pd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ty(e.type)}},md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=yy(e.type)}},gd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},fd=/(\w+)(\])?(\[|\.)?/g;function r0(i,t){i.seq.push(t),i.map[t.id]=t}function by(i,t,e){let n=i.name,s=n.length;for(fd.lastIndex=0;;){let r=fd.exec(n),a=fd.lastIndex,l=r[1],c=r[2]==="]",h=r[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===s){r0(e,h===void 0?new pd(l,i,t):new md(l,i,t));break}else{let x=e.map[l];x===void 0&&(x=new gd(l),r0(e,x)),e=x}}}var Wa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);by(l,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function a0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var My=37297,Sy=0;function wy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;n.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return n.join(`
`)}var o0=new ze;function Ey(i){rn._getMatrix(o0,rn.workingColorSpace,i);let t=`mat3( ${o0.elements.map(e=>e.toFixed(4))} )`;switch(rn.getTransfer(i)){case Io:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function l0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+wy(i.getShaderSource(t),l)}else return r}function Ty(i,t){let e=Ey(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Ay={[Vf]:"Linear",[Wf]:"Reinhard",[Xf]:"Cineon",[cl]:"ACESFilmic",[Yf]:"AgX",[Zf]:"Neutral",[qf]:"Custom"};function Ry(i,t){let e=Ay[t];return e===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var $h=new it;function Cy(){rn.getLuminanceCoefficients($h);let i=$h.x.toFixed(4),t=$h.y.toFixed(4),e=$h.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Py(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vl).join(`
`)}function Iy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ly(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:l}}return e}function vl(i){return i!==""}function c0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function h0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function xd(i){return i.replace(Dy,Ny)}function Ny(i,t){let e=Je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return xd(e)}var Uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(Uy,Fy)}function Fy(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Oy={[Ur]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function By(i){return Oy[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ky={[Ha]:"ENVMAP_MODE_REFRACTION"};function zy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ky[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Hy={[lh]:"ENVMAP_BLENDING_MULTIPLY",[Sm]:"ENVMAP_BLENDING_MIX",[wm]:"ENVMAP_BLENDING_ADD"};function Gy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Hy[i.combine]||"ENVMAP_BLENDING_NONE"}function Vy(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,c=By(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=zy(e),x=Gy(e),g=Py(e),d=Iy(r),y=s.createProgram(),C,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vl).join(`
`),C.length>0&&(C+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(vl).join(`
`),v.length>0&&(v+=`
`)):(C=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vl).join(`
`),v=[f0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==fs?"#define TONE_MAPPING":"",e.toneMapping!==fs?Je.tonemapping_pars_fragment:"",e.toneMapping!==fs?Ry("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,Ty("linearToOutputTexel",e.outputColorSpace),Cy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(vl).join(`
`)),a=xd(a),a=c0(a,e),a=h0(a,e),l=xd(l),l=c0(l,e),l=h0(l,e),a=u0(a),l=u0(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,C=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,v=["#define varying in",e.glslVersion===ad?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ad?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let T=_+C+a,N=_+v+l,I=a0(s,s.VERTEX_SHADER,T),X=a0(s,s.FRAGMENT_SHADER,N);s.attachShader(y,I),s.attachShader(y,X),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function B(J){if(i.debug.checkShaderErrors){let st=s.getProgramInfoLog(y)||"",u=s.getShaderInfoLog(I)||"",_t=s.getShaderInfoLog(X)||"",R=st.trim(),U=u.trim(),Z=_t.trim(),q=!0,Bt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,X);else{let yt=l0(s,I,"vertex"),Mt=l0(s,X,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+R+`
`+yt+`
`+Mt)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(U===""||Z==="")&&(Bt=!1);Bt&&(J.diagnostics={runnable:q,programLog:R,vertexShader:{log:U,prefix:C},fragmentShader:{log:Z,prefix:v}})}s.deleteShader(I),s.deleteShader(X),S=new Wa(s,y),D=Ly(s,y)}let S;this.getUniforms=function(){return S===void 0&&B(this),S};let D;this.getAttributes=function(){return D===void 0&&B(this),D};let at=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return at===!1&&(at=s.getProgramParameter(y,My)),at},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sy++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=X,this}var Wy=0,_d=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vd(t),e.set(t,n)),n}},vd=class{constructor(t){this.id=Wy++,this.code=t,this.usedTimes=0}};function Xy(i){return i===cr||i===ml||i===gl}function qy(i,t,e,n,s,r){let a=new Aa,l=new _d,c=new Set,h=[],p=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(S){return c.add(S),S===0?"uv":`uv${S}`}function y(S,D,at,J,st,u){let _t=J.fog,R=st.geometry,U=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?J.environment:null,Z=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,q=t.get(S.envMap||U,Z),Bt=g[S.type],yt=n.precision;S.precision!==null&&(yt=n.getMaxPrecision(S.precision),yt!==S.precision&&Ue("WebGLProgram.getParameters:",S.precision,"not supported, using",yt,"instead."));let Mt=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,At=Mt!==void 0?Mt.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Ce,Et,ae,ge;if(Bt){let Rt=ps[Bt];Ce=Rt.vertexShader,Et=Rt.fragmentShader}else{Ce=S.vertexShader,Et=S.fragmentShader;let Rt=l.getVertexShaderStage(S),Se=l.getFragmentShaderStage(S);l.update(S,Rt,Se),ae=Rt.id,ge=Se.id}let Le=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),fe=st.isInstancedMesh===!0,xn=st.isBatchedMesh===!0,Ie=!!S.map,Ve=!!S.matcap,qe=!!q,It=qe&&q.isPMREMTexture===!0,Wt=!!S.aoMap,Jt=!!S.lightMap,se=!!S.bumpMap&&S.wireframe===!1,ne=!!S.normalMap,Oe=!!S.displacementMap,ve=!!S.emissiveMap,We=!!S.metalnessMap,Ke=!!S.roughnessMap,je=S.anisotropy>0,et=S.clearcoat>0,En=S.diffuseRoughness>0,Ee=S.dispersion>0,Fe=S.retroreflectivity>0,Yt=S.iridescence>0,He=S.sheen>0,Te=S.transmission>0,De=je&&!!S.anisotropyMap,H=et&&!!S.clearcoatMap,A=et&&!!S.clearcoatNormalMap,ht=et&&!!S.clearcoatRoughnessMap,Ft=En&&!!S.diffuseRoughnessMap,b=Yt&&!!S.iridescenceMap,z=Yt&&!!S.iridescenceThicknessMap,F=He&&!!S.sheenColorMap,W=He&&!!S.sheenRoughnessMap,lt=!!S.specularMap,gt=!!S.specularColorMap,V=!!S.specularIntensityMap,j=Te&&!!S.transmissionMap,ot=Te&&!!S.thicknessMap,Tt=!!S.gradientMap,Dt=!!S.alphaMap,Lt=S.alphaTest>0,$t=!!S.alphaHash,Me=!!S.extensions,$=fs;S.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&($=i.toneMapping);let Xt=It?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,pe={shaderID:Bt,shaderType:S.type,shaderName:S.name,vertexShader:Ce,fragmentShader:Et,defines:S.defines,customVertexShaderID:ae,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:yt,batching:xn,batchingColor:xn&&st._colorsTexture!==null,instancing:fe,instancingColor:fe&&st.instanceColor!==null,instancingMorph:fe&&st.morphTexture!==null,outputColorSpace:Le===null?i.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:Ie,matcap:Ve,envMap:qe,envMapMode:qe&&q.mapping,envMapPMREM:It,envMapMaxLod:It?Xt.length-1:null,envMapSize:It?Xt[0].width:null,aoMap:Wt,lightMap:Jt,bumpMap:se,normalMap:ne,displacementMap:Oe,emissiveMap:ve,normalMapObjectSpace:ne&&S.normalMapType===Am,normalMapTangentSpace:ne&&S.normalMapType===xl,packedNormalMap:ne&&S.normalMapType===xl&&Xy(S.normalMap.format),metalnessMap:We,roughnessMap:Ke,anisotropy:je,anisotropyMap:De,clearcoat:et,clearcoatMap:H,clearcoatNormalMap:A,clearcoatRoughnessMap:ht,diffuseRoughness:En,diffuseRoughnessMap:Ft,dispersion:Ee,retroreflection:Fe,iridescence:Yt,iridescenceMap:b,iridescenceThicknessMap:z,sheen:He,sheenColorMap:F,sheenRoughnessMap:W,specularMap:lt,specularColorMap:gt,specularIntensityMap:V,transmission:Te,transmissionMap:j,thicknessMap:ot,gradientMap:Tt,opaque:S.transparent===!1&&S.blending===za&&S.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Lt,alphaHash:$t,combine:S.combine,mapUv:Ie&&d(S.map.channel),aoMapUv:Wt&&d(S.aoMap.channel),lightMapUv:Jt&&d(S.lightMap.channel),bumpMapUv:se&&d(S.bumpMap.channel),normalMapUv:ne&&d(S.normalMap.channel),displacementMapUv:Oe&&d(S.displacementMap.channel),emissiveMapUv:ve&&d(S.emissiveMap.channel),metalnessMapUv:We&&d(S.metalnessMap.channel),roughnessMapUv:Ke&&d(S.roughnessMap.channel),anisotropyMapUv:De&&d(S.anisotropyMap.channel),clearcoatMapUv:H&&d(S.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&d(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ft&&d(S.diffuseRoughnessMap.channel),iridescenceMapUv:b&&d(S.iridescenceMap.channel),iridescenceThicknessMapUv:z&&d(S.iridescenceThicknessMap.channel),sheenColorMapUv:F&&d(S.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(S.sheenRoughnessMap.channel),specularMapUv:lt&&d(S.specularMap.channel),specularColorMapUv:gt&&d(S.specularColorMap.channel),specularIntensityMapUv:V&&d(S.specularIntensityMap.channel),transmissionMapUv:j&&d(S.transmissionMap.channel),thicknessMapUv:ot&&d(S.thicknessMap.channel),alphaMapUv:Dt&&d(S.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ne||je),vertexNormals:!!R.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!R.attributes.uv&&(Ie||Dt),fog:!!_t,useFog:S.fog===!0,fogExp2:!!_t&&_t.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||R.attributes.normal===void 0&&ne===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:oe,skinning:st.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:me,numSunLights:D.sun.length,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numSunLightShadows:D.sunShadowMap.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numLightProbeGrids:u.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&at.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:Ie&&S.map.isVideoTexture===!0&&rn.getTransfer(S.map.colorSpace)===pn,decodeVideoTextureEmissive:ve&&S.emissiveMap.isVideoTexture===!0&&rn.getTransfer(S.emissiveMap.colorSpace)===pn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kn,flipSided:S.side===ii,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Me&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&S.extensions.multiDraw===!0||xn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function C(S){let D=[];if(S.shaderID?D.push(S.shaderID):(D.push(S.customVertexShaderID),D.push(S.customFragmentShaderID)),S.defines!==void 0)for(let at in S.defines)D.push(at),D.push(S.defines[at]);return S.isRawShaderMaterial===!1&&(v(D,S),_(D,S),D.push(i.outputColorSpace)),D.push(S.customProgramCacheKey),D.join()}function v(S,D){S.push(D.precision),S.push(D.outputColorSpace),S.push(D.envMapMode),S.push(D.envMapPMREM),S.push(D.envMapMaxLod),S.push(D.envMapSize),S.push(D.mapUv),S.push(D.alphaMapUv),S.push(D.lightMapUv),S.push(D.aoMapUv),S.push(D.bumpMapUv),S.push(D.normalMapUv),S.push(D.displacementMapUv),S.push(D.emissiveMapUv),S.push(D.metalnessMapUv),S.push(D.roughnessMapUv),S.push(D.anisotropyMapUv),S.push(D.clearcoatMapUv),S.push(D.clearcoatNormalMapUv),S.push(D.clearcoatRoughnessMapUv),S.push(D.diffuseRoughnessMapUv),S.push(D.iridescenceMapUv),S.push(D.iridescenceThicknessMapUv),S.push(D.sheenColorMapUv),S.push(D.sheenRoughnessMapUv),S.push(D.specularMapUv),S.push(D.specularColorMapUv),S.push(D.specularIntensityMapUv),S.push(D.transmissionMapUv),S.push(D.thicknessMapUv),S.push(D.combine),S.push(D.fogExp2),S.push(D.sizeAttenuation),S.push(D.morphTargetsCount),S.push(D.numSunLights),S.push(D.numDirLights),S.push(D.numPointLights),S.push(D.numSpotLights),S.push(D.numSpotLightMaps),S.push(D.numHemiLights),S.push(D.numRectAreaLights),S.push(D.numSunLightShadows),S.push(D.numDirLightShadows),S.push(D.numPointLightShadows),S.push(D.numSpotLightShadows),S.push(D.numSpotLightShadowsWithMaps),S.push(D.numLightProbes),S.push(D.numLightProbeGrids),S.push(D.shadowMapType),S.push(D.toneMapping),S.push(D.numClippingPlanes),S.push(D.numClipIntersection),S.push(D.depthPacking)}function _(S,D){a.disableAll(),D.instancing&&a.enable(0),D.instancingColor&&a.enable(1),D.instancingMorph&&a.enable(2),D.matcap&&a.enable(3),D.envMap&&a.enable(4),D.normalMapObjectSpace&&a.enable(5),D.normalMapTangentSpace&&a.enable(6),D.clearcoat&&a.enable(7),D.iridescence&&a.enable(8),D.alphaTest&&a.enable(9),D.vertexColors&&a.enable(10),D.vertexAlphas&&a.enable(11),D.vertexUv1s&&a.enable(12),D.vertexUv2s&&a.enable(13),D.vertexUv3s&&a.enable(14),D.vertexTangents&&a.enable(15),D.anisotropy&&a.enable(16),D.alphaHash&&a.enable(17),D.batching&&a.enable(18),D.dispersion&&a.enable(19),D.retroreflection&&a.enable(24),D.diffuseRoughness&&a.enable(25),D.batchingColor&&a.enable(20),D.gradientMap&&a.enable(21),D.packedNormalMap&&a.enable(22),D.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),D.fog&&a.enable(0),D.useFog&&a.enable(1),D.flatShading&&a.enable(2),D.logarithmicDepthBuffer&&a.enable(3),D.reversedDepthBuffer&&a.enable(4),D.skinning&&a.enable(5),D.morphTargets&&a.enable(6),D.morphNormals&&a.enable(7),D.morphColors&&a.enable(8),D.premultipliedAlpha&&a.enable(9),D.shadowMapEnabled&&a.enable(10),D.doubleSided&&a.enable(11),D.flipSided&&a.enable(12),D.useDepthPacking&&a.enable(13),D.dithering&&a.enable(14),D.transmission&&a.enable(15),D.sheen&&a.enable(16),D.opaque&&a.enable(17),D.pointsUvs&&a.enable(18),D.decodeVideoTexture&&a.enable(19),D.decodeVideoTextureEmissive&&a.enable(20),D.alphaToCoverage&&a.enable(21),D.numLightProbeGrids>0&&a.enable(22),D.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function T(S){let D=g[S.type],at;if(D){let J=ps[D];at=Ym.clone(J.uniforms)}else at=S.uniforms;return at}function N(S,D){let at=p.get(D);return at!==void 0?++at.usedTimes:(at=new Vy(i,D,S,s),h.push(at),p.set(D,at)),at}function I(S){if(--S.usedTimes===0){let D=h.indexOf(S);h[D]=h[h.length-1],h.pop(),p.delete(S.cacheKey),S.destroy()}}function X(S){l.remove(S)}function B(){l.dispose()}return{getParameters:y,getProgramCacheKey:C,getUniforms:T,acquireProgram:N,releaseProgram:I,releaseShaderCache:X,programs:h,dispose:B}}function Yy(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let l=i.get(a);return l===void 0&&(l={},i.set(a,l)),l}function n(a){i.delete(a)}function s(a,l,c){i.get(a)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Zy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function d0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function p0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function l(g,d,y,C,v,_){let T=i[t];return T===void 0?(T={id:g.id,object:g,geometry:d,material:y,materialVariant:a(g),groupOrder:C,renderOrder:g.renderOrder,z:v,group:_},i[t]=T):(T.id=g.id,T.object=g,T.geometry=d,T.material=y,T.materialVariant=a(g),T.groupOrder=C,T.renderOrder=g.renderOrder,T.z=v,T.group=_),t++,T}function c(g,d,y,C,v,_,T){T.reversedDepth===!0&&(v=-v);let N=l(g,d,y,C,v,_);y.transmission>0?n.push(N):y.transparent===!0?s.push(N):e.push(N)}function h(g,d,y,C,v,_){let T=l(g,d,y,C,v,_);y.transmission>0?n.unshift(T):y.transparent===!0?s.unshift(T):e.unshift(T)}function p(g,d){e.length>1&&e.sort(g||Zy),n.length>1&&n.sort(d||d0),s.length>1&&s.sort(d||d0)}function x(){for(let g=t,d=i.length;g<d;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:x,sort:p}}function Jy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new p0,i.set(n,[a])):s>=r.length?(a=new p0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function $y(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new it,color:new ke};break;case"SpotLight":e={position:new it,direction:new it,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new it,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new it,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new it,halfWidth:new it,halfHeight:new it};break}return i[t.id]=e,e}}}function Ky(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var jy=0;function Qy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function t2(i){let t=new $y,e=Ky(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new it);let s=new it,r=new un,a=new un;function l(h){let p=0,x=0,g=0;for(let u=0;u<9;u++)n.probe[u].set(0,0,0);let d=0,y=0,C=0,v=0,_=0,T=0,N=0,I=0,X=0,B=0,S=0,D=0,at=0,J=0;h.sort(Qy);for(let u=0,_t=h.length;u<_t;u++){let R=h[u],U=R.color,Z=R.intensity,q=R.distance,Bt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===cr?Bt=R.shadow.map.texture:Bt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)p+=U.r*Z,x+=U.g*Z,g+=U.b*Z;else if(R.isLightProbe){for(let yt=0;yt<9;yt++)n.probe[yt].addScaledVector(R.sh.coefficients[yt],Z);J++}else if(R.isSunLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Mt=R.shadow,At=e.get(R);At.shadowIntensity=Mt.intensity,At.shadowBias=Mt.bias,At.shadowNormalBias=Mt.normalBias,At.shadowRadius=Mt.radius,At.shadowMapSize.copy(Mt.mapSize).multiply(Mt.getFrameExtents()),n.sunShadow[y]=At,n.sunShadowMap[y]=Bt;let me=Mt.getViewportCount();for(let Ce=0;Ce<me;Ce++)n.sunShadowMatrix[C+Ce]=Mt.getMatrix(Ce),n.sunShadowCascade[C+Ce]=Mt._cascadeData[Ce];C+=me,y++}n.sun[d]=yt,d++}else if(R.isDirectionalLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Mt=R.shadow,At=e.get(R);At.shadowIntensity=Mt.intensity,At.shadowBias=Mt.bias,At.shadowNormalBias=Mt.normalBias,At.shadowRadius=Mt.radius,At.shadowMapSize=Mt.mapSize,n.directionalShadow[v]=At,n.directionalShadowMap[v]=Bt,n.directionalShadowMatrix[v]=R.shadow.matrix,X++}n.directional[v]=yt,v++}else if(R.isSpotLight){let yt=t.get(R);yt.position.setFromMatrixPosition(R.matrixWorld),yt.color.copy(U).multiplyScalar(Z),yt.distance=q,yt.coneCos=Math.cos(R.angle),yt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),yt.decay=R.decay,n.spot[T]=yt;let Mt=R.shadow;if(R.map&&(n.spotLightMap[D]=R.map,D++,Mt.updateMatrices(R),R.castShadow&&at++),n.spotLightMatrix[T]=Mt.matrix,R.castShadow){let At=e.get(R);At.shadowIntensity=Mt.intensity,At.shadowBias=Mt.bias,At.shadowNormalBias=Mt.normalBias,At.shadowRadius=Mt.radius,At.shadowMapSize=Mt.mapSize,n.spotShadow[T]=At,n.spotShadowMap[T]=Bt,S++}T++}else if(R.isRectAreaLight){let yt=t.get(R);yt.color.copy(U).multiplyScalar(Z),yt.halfWidth.set(R.width*.5,0,0),yt.halfHeight.set(0,R.height*.5,0),n.rectArea[N]=yt,N++}else if(R.isPointLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),yt.distance=R.distance,yt.decay=R.decay,R.castShadow){let Mt=R.shadow,At=e.get(R);At.shadowIntensity=Mt.intensity,At.shadowBias=Mt.bias,At.shadowNormalBias=Mt.normalBias,At.shadowRadius=Mt.radius,At.shadowMapSize=Mt.mapSize,At.shadowCameraNear=Mt.camera.near,At.shadowCameraFar=Mt.camera.far,n.pointShadow[_]=At,n.pointShadowMap[_]=Bt,n.pointShadowMatrix[_]=R.shadow.matrix,B++}n.point[_]=yt,_++}else if(R.isHemisphereLight){let yt=t.get(R);yt.skyColor.copy(R.color).multiplyScalar(Z),yt.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[I]=yt,I++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=x,n.ambient[2]=g;let st=n.hash;(st.sunLength!==d||st.directionalLength!==v||st.pointLength!==_||st.spotLength!==T||st.rectAreaLength!==N||st.hemiLength!==I||st.numSunShadows!==y||st.numDirectionalShadows!==X||st.numPointShadows!==B||st.numSpotShadows!==S||st.numSpotMaps!==D||st.numLightProbes!==J)&&(n.sun.length=d,n.directional.length=v,n.spot.length=T,n.rectArea.length=N,n.point.length=_,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=X,n.directionalShadowMap.length=X,n.directionalShadowMatrix.length=X,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+D-at,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=at,n.numLightProbes=J,st.sunLength=d,st.directionalLength=v,st.pointLength=_,st.spotLength=T,st.rectAreaLength=N,st.hemiLength=I,st.numSunShadows=y,st.numDirectionalShadows=X,st.numPointShadows=B,st.numSpotShadows=S,st.numSpotMaps=D,st.numLightProbes=J,n.version=jy++)}function c(h,p){let x=0,g=0,d=0,y=0,C=0,v=0,_=p.matrixWorldInverse;for(let T=0,N=h.length;T<N;T++){let I=h[T];if(I.isSunLight){let X=n.sun[x];X.direction.setFromMatrixPosition(I.matrixWorld),X.direction.transformDirection(_),x++}else if(I.isDirectionalLight){let X=n.directional[g];X.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),X.direction.sub(s),X.direction.transformDirection(_),g++}else if(I.isSpotLight){let X=n.spot[y];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),X.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),X.direction.sub(s),X.direction.transformDirection(_),y++}else if(I.isRectAreaLight){let X=n.rectArea[C];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),a.identity(),r.copy(I.matrixWorld),r.premultiply(_),a.extractRotation(r),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),X.halfWidth.applyMatrix4(a),X.halfHeight.applyMatrix4(a),C++}else if(I.isPointLight){let X=n.point[d];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),d++}else if(I.isHemisphereLight){let X=n.hemi[v];X.direction.setFromMatrixPosition(I.matrixWorld),X.direction.transformDirection(_),v++}}}return{setup:l,setupView:c,state:n}}function m0(i){let t=new t2(i),e=[],n=[],s=[];function r(x){p.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function l(x){n.push(x)}function c(){t.setup(e),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function h(x){t.setupView(e,x)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function e2(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new m0(i),t.set(s,[l])):r>=a.length?(l=new m0(i),a.push(l)):l=a[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var n2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,i2=`uniform sampler2D shadow_pass;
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
}`,s2=[new it(1,0,0),new it(-1,0,0),new it(0,1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1)],r2=[new it(0,-1,0),new it(0,-1,0),new it(0,0,1),new it(0,0,-1),new it(0,-1,0),new it(0,-1,0)],g0=new un,_l=new it,dd=new it;function a2(i,t,e){let n=new sr,s=new Gt,r=new Gt,a=new yn,l=new Jc,c=new $c,h={},p=e.maxTextureSize,x={[lr]:ii,[ii]:lr,[Kn]:Kn},g=new us({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Gt},radius:{value:4}},vertexShader:n2,fragmentShader:i2}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let y=new Dn;y.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new sn(y,g),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let _=this.type;this.render=function(B,S,D){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||B.length===0)return;this.type===sm&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let at=i.getRenderTarget(),J=i.getActiveCubeFace(),st=i.getActiveMipmapLevel(),u=i.state;u.setBlending(Fr),u.buffers.depth.getReversed()===!0?u.buffers.color.setClear(0,0,0,0):u.buffers.color.setClear(1,1,1,1),u.buffers.depth.setTest(!0),u.setScissorTest(!1);let _t=_!==this.type;_t&&S.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=B.length;R<U;R++){let Z=B[R],q=Z.shadow;if(q===void 0){Ue("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Bt=q.getFrameExtents();s.multiply(Bt),r.copy(q.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Bt.x),s.x=r.x*Bt.x,q.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Bt.y),s.y=r.y*Bt.y,q.mapSize.y=r.y));let yt=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=yt,q.map===null||_t===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===ka){if(Z.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new di(s.x,s.y,{format:cr,type:Zi,minFilter:ui,magFilter:ui,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Ls(s.x,s.y,Oi),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Is,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$n,q.map.depthTexture.magFilter=$n}else Z.isPointLight?(q.map=new yl(s.x),q.map.depthTexture=new Vo(s.x,Yi)):(q.map=new di(s.x,s.y),q.map.depthTexture=new Ls(s.x,s.y,Yi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Is,this.type===Ur?(q.map.depthTexture.compareFunction=yt?id:nd,q.map.depthTexture.minFilter=ui,q.map.depthTexture.magFilter=ui):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$n,q.map.depthTexture.magFilter=$n);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let Mt=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,D);let At=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:D.layers;for(let me=0;me<Mt;me++){let Ce=q.getCamera(me);if(Z.isPointLight){let Et=q.camera,ae=q.matrix,ge=Z.distance||Et.far;ge!==Et.far&&(Et.far=ge,Et.updateProjectionMatrix()),_l.setFromMatrixPosition(Z.matrixWorld),Et.position.copy(_l),dd.copy(Et.position),dd.add(s2[me]),Et.up.copy(r2[me]),Et.lookAt(dd),Et.updateMatrixWorld(),ae.makeTranslation(-_l.x,-_l.y,-_l.z),g0.multiplyMatrices(Et.projectionMatrix,Et.matrixWorldInverse),q._frustum.setFromProjectionMatrix(g0,Et.coordinateSystem,Et.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,me),i.clear();else{me===0&&(i.setRenderTarget(q.map),i.clear());let Et=q.getViewport(me);a.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),u.viewport(a)}n=q.getFrustum(me),I(S,D,Ce,Z,At,this.type)}q.isPointLightShadow!==!0&&this.type===ka&&T(q,D),q.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(at,J,st)};function T(B,S){let D=t.update(C);g.defines.VSM_SAMPLES!==B.blurSamples&&(g.defines.VSM_SAMPLES=B.blurSamples,d.defines.VSM_SAMPLES=B.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),B.mapPass===null?B.mapPass=new di(s.x,s.y,{format:cr,type:Zi}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),g.uniforms.shadow_pass.value=B.map.depthTexture,g.uniforms.resolution.value.set(B.map.width,B.map.height),g.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(S,null,D,g,C,null),d.uniforms.shadow_pass.value=B.mapPass.texture,d.uniforms.resolution.value.set(B.map.width,B.map.height),d.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(S,null,D,d,C,null)}function N(B,S,D,at){let J=null,st=D.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(st!==void 0)J=st;else if(J=D.isPointLight===!0?c:l,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let u=J.uuid,_t=S.uuid,R=h[u];R===void 0&&(R={},h[u]=R);let U=R[_t];U===void 0&&(U=J.clone(),R[_t]=U,S.addEventListener("dispose",X)),J=U}if(J.visible=S.visible,J.wireframe=S.wireframe,at===ka?J.side=S.shadowSide!==null?S.shadowSide:S.side:J.side=S.shadowSide!==null?S.shadowSide:x[S.side],J.alphaMap=S.alphaMap,J.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,J.map=S.map,J.clipShadows=S.clipShadows,J.clippingPlanes=S.clippingPlanes,J.clipIntersection=S.clipIntersection,J.displacementMap=S.displacementMap,J.displacementScale=S.displacementScale,J.displacementBias=S.displacementBias,J.wireframeLinewidth=S.wireframeLinewidth,J.linewidth=S.linewidth,D.isPointLight===!0&&J.isMeshDistanceMaterial===!0){let u=i.properties.get(J);u.light=D}return J}function I(B,S,D,at,J,st){if(B.visible===!1)return;if(B.layers.test(J)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&st===ka)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,B.matrixWorld);let R=t.update(B),U=B.material;if(Array.isArray(U)){let Z=R.groups;for(let q=0,Bt=Z.length;q<Bt;q++){let yt=Z[q],Mt=U[yt.materialIndex];if(Mt&&Mt.visible){let At=N(B,Mt,at,st);B.onBeforeShadow(i,B,S,D,R,At,yt),i.renderBufferDirect(D,null,R,At,B,yt),B.onAfterShadow(i,B,S,D,R,At,yt)}}}else if(U.visible){let Z=N(B,U,at,st);B.onBeforeShadow(i,B,S,D,R,Z,null),i.renderBufferDirect(D,null,R,Z,B,null),B.onAfterShadow(i,B,S,D,R,Z,null)}}let _t=B.children;for(let R=0,U=_t.length;R<U;R++)I(_t[R],S,D,at,J,st)}function X(B){B.target.removeEventListener("dispose",X);for(let D in h){let at=h[D],J=B.target.uuid;J in at&&(at[J].dispose(),delete at[J])}}}function o2(i,t){function e(){let V=!1,j=new yn,ot=null,Tt=new yn(0,0,0,0);return{setMask:function(Dt){ot!==Dt&&!V&&(i.colorMask(Dt,Dt,Dt,Dt),ot=Dt)},setLocked:function(Dt){V=Dt},setClear:function(Dt,Lt,$t,Me,$){$===!0&&(Dt*=Me,Lt*=Me,$t*=Me),j.set(Dt,Lt,$t,Me),Tt.equals(j)===!1&&(i.clearColor(Dt,Lt,$t,Me),Tt.copy(j))},reset:function(){V=!1,ot=null,Tt.set(-1,0,0,0)}}}function n(){let V=!1,j=!1,ot=null,Tt=null,Dt=null;return{setReversed:function(Lt){if(j!==Lt){let $t=t.get("EXT_clip_control");Lt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),j=Lt;let Me=Dt;Dt=null,this.setClear(Me)}},getReversed:function(){return j},setTest:function(Lt){Lt?oe(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Lt){ot!==Lt&&!V&&(i.depthMask(Lt),ot=Lt)},setFunc:function(Lt){if(j&&(Lt=Om[Lt]),Tt!==Lt){switch(Lt){case Rc:i.depthFunc(i.NEVER);break;case Cc:i.depthFunc(i.ALWAYS);break;case Pc:i.depthFunc(i.LESS);break;case Sa:i.depthFunc(i.LEQUAL);break;case Ic:i.depthFunc(i.EQUAL);break;case Lc:i.depthFunc(i.GEQUAL);break;case Dc:i.depthFunc(i.GREATER);break;case Nc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Tt=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Dt!==Lt&&(Dt=Lt,j&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){V=!1,ot=null,Tt=null,Dt=null,j=!1}}}function s(){let V=!1,j=null,ot=null,Tt=null,Dt=null,Lt=null,$t=null,Me=null,$=null;return{setTest:function(Xt){V||(Xt?oe(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Xt){j!==Xt&&!V&&(i.stencilMask(Xt),j=Xt)},setFunc:function(Xt,pe,Rt){(ot!==Xt||Tt!==pe||Dt!==Rt)&&(i.stencilFunc(Xt,pe,Rt),ot=Xt,Tt=pe,Dt=Rt)},setOp:function(Xt,pe,Rt){(Lt!==Xt||$t!==pe||Me!==Rt)&&(i.stencilOp(Xt,pe,Rt),Lt=Xt,$t=pe,Me=Rt)},setLocked:function(Xt){V=Xt},setClear:function(Xt){$!==Xt&&(i.clearStencil(Xt),$=Xt)},reset:function(){V=!1,j=null,ot=null,Tt=null,Dt=null,Lt=null,$t=null,Me=null,$=null}}}let r=new e,a=new n,l=new s,c={},h=new WeakMap,p={},x={},g={},d=new WeakMap,y=[],C=null,v=!1,_=null,T=null,N=null,I=null,X=null,B=null,S=null,D=new ke(0,0,0),at=0,J=!1,st=null,u=null,_t=null,R=null,U=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Bt=0,yt=i.getParameter(i.VERSION);yt.indexOf("WebGL")!==-1?(Bt=parseFloat(/^WebGL (\d)/.exec(yt)[1]),q=Bt>=1):yt.indexOf("OpenGL ES")!==-1&&(Bt=parseFloat(/^OpenGL ES (\d)/.exec(yt)[1]),q=Bt>=2);let Mt=null,At={},me=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Et=new yn().fromArray(me),ae=new yn().fromArray(Ce);function ge(V,j,ot,Tt){let Dt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<ot;$t++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,Tt,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(j+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Lt}let Le={};Le[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Le[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Le[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),oe(i.DEPTH_TEST),a.setFunc(Sa),se(!1),ne(Of),oe(i.CULL_FACE),Wt(Fr);function oe(V){p[V]!==!0&&(i.enable(V),p[V]=!0)}function fe(V){p[V]!==!1&&(i.disable(V),p[V]=!1)}function xn(V,j){return g[V]!==j?(i.bindFramebuffer(V,j),g[V]=j,V===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=j),V===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=j),!0):!1}function Ie(V,j){let ot=y,Tt=!1;if(V){ot=d.get(j),ot===void 0&&(ot=[],d.set(j,ot));let Dt=V.textures;if(ot.length!==Dt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,$t=Dt.length;Lt<$t;Lt++)ot[Lt]=i.COLOR_ATTACHMENT0+Lt;ot.length=Dt.length,Tt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,Tt=!0);Tt&&i.drawBuffers(ot)}function Ve(V){return C!==V?(i.useProgram(V),C=V,!0):!1}let qe={[Or]:i.FUNC_ADD,[am]:i.FUNC_SUBTRACT,[om]:i.FUNC_REVERSE_SUBTRACT};qe[lm]=i.MIN,qe[cm]=i.MAX;let It={[hm]:i.ZERO,[um]:i.ONE,[fm]:i.SRC_COLOR,[Hf]:i.SRC_ALPHA,[_m]:i.SRC_ALPHA_SATURATE,[gm]:i.DST_COLOR,[pm]:i.DST_ALPHA,[dm]:i.ONE_MINUS_SRC_COLOR,[Gf]:i.ONE_MINUS_SRC_ALPHA,[xm]:i.ONE_MINUS_DST_COLOR,[mm]:i.ONE_MINUS_DST_ALPHA,[vm]:i.CONSTANT_COLOR,[ym]:i.ONE_MINUS_CONSTANT_COLOR,[bm]:i.CONSTANT_ALPHA,[Mm]:i.ONE_MINUS_CONSTANT_ALPHA};function Wt(V,j,ot,Tt,Dt,Lt,$t,Me,$,Xt){if(V===Fr){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),V!==rm){if(V!==_||Xt!==J){if((T!==Or||X!==Or)&&(i.blendEquation(i.FUNC_ADD),T=Or,X=Or),Xt)switch(V){case za:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFunc(i.ONE,i.ONE);break;case kf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",V);break}else switch(V){case za:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case kf:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case zf:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",V);break}N=null,I=null,B=null,S=null,D.set(0,0,0),at=0,_=V,J=Xt}return}Dt=Dt||j,Lt=Lt||ot,$t=$t||Tt,(j!==T||Dt!==X)&&(i.blendEquationSeparate(qe[j],qe[Dt]),T=j,X=Dt),(ot!==N||Tt!==I||Lt!==B||$t!==S)&&(i.blendFuncSeparate(It[ot],It[Tt],It[Lt],It[$t]),N=ot,I=Tt,B=Lt,S=$t),(Me.equals(D)===!1||$!==at)&&(i.blendColor(Me.r,Me.g,Me.b,$),D.copy(Me),at=$),_=V,J=!1}function Jt(V,j){V.side===Kn?fe(i.CULL_FACE):oe(i.CULL_FACE);let ot=V.side===ii;j&&(ot=!ot),se(ot),V.blending===za&&V.transparent===!1?Wt(Fr):Wt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Tt=V.stencilWrite;l.setTest(Tt),Tt&&(l.setMask(V.stencilWriteMask),l.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),l.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function se(V){st!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),st=V)}function ne(V){V!==nm?(oe(i.CULL_FACE),V!==u&&(V===Of?i.cullFace(i.BACK):V===im?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),u=V}function Oe(V){V!==_t&&(q&&i.lineWidth(V),_t=V)}function ve(V,j,ot){V?(oe(i.POLYGON_OFFSET_FILL),(R!==j||U!==ot)&&(R=j,U=ot,a.getReversed()&&(j=-j,ot=-ot),i.polygonOffset(j,ot))):fe(i.POLYGON_OFFSET_FILL)}function We(V){V?oe(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=i.TEXTURE0+Z-1),Mt!==V&&(i.activeTexture(V),Mt=V)}function je(V,j,ot){ot===void 0&&(Mt===null?ot=i.TEXTURE0+Z-1:ot=Mt);let Tt=At[ot];Tt===void 0&&(Tt={type:void 0,texture:void 0},At[ot]=Tt),(Tt.type!==V||Tt.texture!==j)&&(Mt!==ot&&(i.activeTexture(ot),Mt=ot),i.bindTexture(V,j||Le[V]),Tt.type=V,Tt.texture=j)}function et(){let V=At[Mt];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function En(){try{i.compressedTexImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Yt(){try{i.texSubImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Te(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function De(){try{i.texStorage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function H(){try{i.texStorage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function A(){try{i.texImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function ht(){try{i.texImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Ft(V){return x[V]!==void 0?x[V]:i.getParameter(V)}function b(V,j){x[V]!==j&&(i.pixelStorei(V,j),x[V]=j)}function z(V){Et.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Et.copy(V))}function F(V){ae.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),ae.copy(V))}function W(V,j){let ot=h.get(j);ot===void 0&&(ot=new WeakMap,h.set(j,ot));let Tt=ot.get(V);Tt===void 0&&(Tt=i.getUniformBlockIndex(j,V.name),i.uniformBlockBinding(j,Tt,Tt),ot.set(V,Tt))}function lt(V,j,ot){let Dt=h.get(j).get(V);c[Dt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,ot),c[Dt]=ot)}function gt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},x={},Mt=null,At={},g={},c={},d=new WeakMap,y=[],C=null,v=!1,_=null,T=null,N=null,I=null,X=null,B=null,S=null,D=new ke(0,0,0),at=0,J=!1,st=null,u=null,_t=null,R=null,U=null,Et.set(0,0,i.canvas.width,i.canvas.height),ae.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:oe,disable:fe,bindFramebuffer:xn,drawBuffers:Ie,useProgram:Ve,setBlending:Wt,setMaterial:Jt,setFlipSided:se,setCullFace:ne,setLineWidth:Oe,setPolygonOffset:ve,setScissorTest:We,activeTexture:Ke,bindTexture:je,unbindTexture:et,compressedTexImage2D:En,compressedTexImage3D:Ee,texImage2D:A,texImage3D:ht,pixelStorei:b,getParameter:Ft,updateUBOMapping:W,uniformBlockBinding:lt,texStorage2D:De,texStorage3D:H,texSubImage2D:Fe,texSubImage3D:Yt,compressedTexSubImage2D:He,compressedTexSubImage3D:Te,scissor:z,viewport:F,reset:gt}}function l2(i,t,e,n,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Gt,p=new WeakMap,x=new Set,g,d=new WeakMap,y=new Set,C=new FinalizationRegistry(H=>y.delete(H)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(H,A){return v?new OffscreenCanvas(H,A):Lo("canvas")}function T(H,A,ht){let Ft=1,b=De(H);if((b.width>ht||b.height>ht)&&(Ft=ht/Math.max(b.width,b.height)),Ft<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let z=Math.floor(Ft*b.width),F=Math.floor(Ft*b.height);g===void 0&&(g=_(z,F));let W=A?_(z,F):g;return W.width=z,W.height=F,W.getContext("2d").drawImage(H,0,0,z,F),Ue("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+z+"x"+F+")."),W}else return"data"in H&&Ue("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),H;return H}function N(H){return H.generateMipmaps}function I(H){i.generateMipmap(H)}function X(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(H,A,ht,Ft,b,z=!1){if(H!==null){if(i[H]!==void 0)return i[H];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let F;Ft&&(F=t.get("EXT_texture_norm16"),F||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=A;if(A===i.RED&&(ht===i.FLOAT&&(W=i.R32F),ht===i.HALF_FLOAT&&(W=i.R16F),ht===i.UNSIGNED_BYTE&&(W=i.R8),ht===i.UNSIGNED_SHORT&&F&&(W=F.R16_EXT),ht===i.SHORT&&F&&(W=F.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.R8UI),ht===i.UNSIGNED_SHORT&&(W=i.R16UI),ht===i.UNSIGNED_INT&&(W=i.R32UI),ht===i.BYTE&&(W=i.R8I),ht===i.SHORT&&(W=i.R16I),ht===i.INT&&(W=i.R32I)),A===i.RG&&(ht===i.FLOAT&&(W=i.RG32F),ht===i.HALF_FLOAT&&(W=i.RG16F),ht===i.UNSIGNED_BYTE&&(W=i.RG8),ht===i.UNSIGNED_SHORT&&F&&(W=F.RG16_EXT),ht===i.SHORT&&F&&(W=F.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RG8UI),ht===i.UNSIGNED_SHORT&&(W=i.RG16UI),ht===i.UNSIGNED_INT&&(W=i.RG32UI),ht===i.BYTE&&(W=i.RG8I),ht===i.SHORT&&(W=i.RG16I),ht===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(W=i.RGB16UI),ht===i.UNSIGNED_INT&&(W=i.RGB32UI),ht===i.BYTE&&(W=i.RGB8I),ht===i.SHORT&&(W=i.RGB16I),ht===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),ht===i.UNSIGNED_INT&&(W=i.RGBA32UI),ht===i.BYTE&&(W=i.RGBA8I),ht===i.SHORT&&(W=i.RGBA16I),ht===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(ht===i.UNSIGNED_SHORT&&F&&(W=F.RGB16_EXT),ht===i.SHORT&&F&&(W=F.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){let lt=z?Io:rn.getTransfer(b);ht===i.FLOAT&&(W=i.RGBA32F),ht===i.HALF_FLOAT&&(W=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(W=lt===pn?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&F&&(W=F.RGBA16_EXT),ht===i.SHORT&&F&&(W=F.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function S(H,A){let ht;return H?A===null||A===Yi||A===kr?ht=i.DEPTH24_STENCIL8:A===Oi?ht=i.DEPTH32F_STENCIL8:A===Va&&(ht=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Yi||A===kr?ht=i.DEPTH_COMPONENT24:A===Oi?ht=i.DEPTH_COMPONENT32F:A===Va&&(ht=i.DEPTH_COMPONENT16),ht}function D(H,A){return N(H)===!0||H.isFramebufferTexture&&H.minFilter!==$n&&H.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?A.mipmaps.length:1}function at(H){let A=new WeakRef(H);n.get(H).__ref=A,y.add(A),C.register(H,A,A)}function J(H){let A=n.get(H).__ref;A!==void 0&&(y.delete(A),C.unregister(A))}function st(H){_t(H.target)}function u(H){R(H.target)}function _t(H){H.removeEventListener("dispose",st),J(H),Z(H),H.isVideoTexture&&p.delete(H),H.isHTMLTexture&&x.delete(H)}function R(H){H.removeEventListener("dispose",u),J(H),Bt(H)}function U(){for(let H of y){let A=H.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):_t(A))}y.clear(),x.clear()}function Z(H){let A=n.get(H);if(A.__webglInit===void 0)return;let ht=H.source,Ft=d.get(ht);if(Ft){let b=Ft[A.__cacheKey];b.usedTimes--,b.usedTimes===0&&q(H),Object.keys(Ft).length===0&&d.delete(ht)}n.remove(H)}function q(H){let A=n.get(H);i.deleteTexture(A.__webglTexture);let ht=H.source,Ft=d.get(ht);delete Ft[A.__cacheKey],a.memory.textures--}function Bt(H){let A=n.get(H);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ht=H.depthTexture;if(ht&&ht.renderTarget===H&&_t(ht),H.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(A.__webglFramebuffer[b]))for(let z=0;z<A.__webglFramebuffer[b].length;z++)i.deleteFramebuffer(A.__webglFramebuffer[b][z]);else i.deleteFramebuffer(A.__webglFramebuffer[b]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[b])}else{if(Array.isArray(A.__webglFramebuffer))for(let b=0;b<A.__webglFramebuffer.length;b++)i.deleteFramebuffer(A.__webglFramebuffer[b]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let b=0;b<A.__webglColorRenderbuffer.length;b++)A.__webglColorRenderbuffer[b]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[b]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ft=H.textures;for(let b=0,z=Ft.length;b<z;b++){let F=n.get(Ft[b]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(Ft[b])}n.remove(H)}let yt=0;function Mt(){yt=0}function At(){return yt}function me(H){yt=H}function Ce(){let H=yt;return H>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),yt+=1,H}function Et(H){let A=[];return A.push(H.wrapS),A.push(H.wrapT),A.push(H.wrapR||0),A.push(H.magFilter),A.push(H.minFilter),A.push(H.anisotropy),A.push(H.internalFormat),A.push(H.format),A.push(H.type),A.push(H.generateMipmaps),A.push(H.mipmapsAutoUpdate),A.push(H.premultiplyAlpha),A.push(H.flipY),A.push(H.unpackAlignment),A.push(H.colorSpace),A.join()}function ae(H,A){let ht=n.get(H);if(H.isVideoTexture&&He(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ht.__version!==H.version){let Ft=H.image;if(Ft===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Ft.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Jt(ht,H,A);return}}else H.isExternalTexture&&(ht.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+A)}function ge(H,A){let ht=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ht.__version!==H.version){Jt(ht,H,A);return}else H.isExternalTexture&&(ht.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+A)}function Le(H,A){let ht=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ht.__version!==H.version){Jt(ht,H,A);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+A)}function oe(H,A){let ht=n.get(H);if(H.version>0&&ht.__version!==H.version){se(ht,H,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+A)}let fe={[Lr]:i.REPEAT,[as]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},xn={[$n]:i.NEAREST,[Em]:i.NEAREST_MIPMAP_NEAREST,[hl]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[hh]:i.LINEAR_MIPMAP_NEAREST,[Us]:i.LINEAR_MIPMAP_LINEAR},Ie={[Cm]:i.NEVER,[sd]:i.ALWAYS,[Pm]:i.LESS,[nd]:i.LEQUAL,[Im]:i.EQUAL,[id]:i.GEQUAL,[Lm]:i.GREATER,[Dm]:i.NOTEQUAL};function Ve(H,A){if(A.type===Oi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ui||A.magFilter===hh||A.magFilter===hl||A.magFilter===Us||A.minFilter===ui||A.minFilter===hh||A.minFilter===hl||A.minFilter===Us)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,fe[A.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,xn[A.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,xn[A.minFilter]),A.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,Ie[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===$n||A.minFilter!==hl&&A.minFilter!==Us||A.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qe(H,A){let ht=!1;H.__webglInit===void 0&&(H.__webglInit=!0,A.addEventListener("dispose",st),at(A));let Ft=A.source,b=d.get(Ft);b===void 0&&(b={},d.set(Ft,b));let z=Et(A);if(z!==H.__cacheKey){b[z]===void 0&&(b[z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ht=!0),b[z].usedTimes++;let F=b[H.__cacheKey];F!==void 0&&(b[H.__cacheKey].usedTimes--,F.usedTimes===0&&q(A)),H.__cacheKey=z,H.__webglTexture=b[z].texture}return ht}function It(H,A,ht){return Math.floor(Math.floor(H/ht)/A)}function Wt(H,A,ht,Ft){let z=H.updateRanges;if(z.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ht,Ft,A.data);else{z.sort((V,j)=>V.start-j.start);let F=0;for(let V=1;V<z.length;V++){let j=z[F],ot=z[V],Tt=j.start+j.count,Dt=It(ot.start,A.width,4),Lt=It(j.start,A.width,4);ot.start<=Tt+1&&Dt===Lt&&It(ot.start+ot.count-1,A.width,4)===Dt?j.count=Math.max(j.count,ot.start+ot.count-j.start):(++F,z[F]=ot)}z.length=F+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),gt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let V=0,j=z.length;V<j;V++){let ot=z[V],Tt=Math.floor(ot.start/4),Dt=Math.ceil(ot.count/4),Lt=Tt%A.width,$t=Math.floor(Tt/A.width),Me=Dt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,$t),e.texSubImage2D(i.TEXTURE_2D,0,Lt,$t,Me,$,ht,Ft,A.data)}H.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,gt)}}function Jt(H,A,ht){let Ft=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ft=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ft=i.TEXTURE_3D);let b=qe(H,A),z=A.source;e.bindTexture(Ft,H.__webglTexture,i.TEXTURE0+ht);let F=n.get(z);if(z.version!==F.__version||b===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let $=rn.getPrimaries(rn.workingColorSpace),Xt=A.colorSpace===Os?null:rn.getPrimaries(A.colorSpace),pe=A.colorSpace===Os||$===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let lt=T(A.image,!1,s.maxTextureSize);lt=Te(A,lt);let gt=r.convert(A.format,A.colorSpace),V=r.convert(A.type),j=B(A.internalFormat,gt,V,A.normalized,A.colorSpace,A.isVideoTexture);Ve(Ft,A);let ot,Tt=A.mipmaps,Dt=A.isVideoTexture!==!0,Lt=F.__version===void 0||b===!0,$t=z.dataReady,Me=D(A,lt);if(A.isDepthTexture)j=S(A.format===Fs,A.type),Lt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,j,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,j,lt.width,lt.height,0,gt,V,null));else if(A.isDataTexture)if(Tt.length>0){Dt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,j,Tt[0].width,Tt[0].height);for(let $=0,Xt=Tt.length;$<Xt;$++)ot=Tt[$],Dt?$t&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ot.width,ot.height,gt,V,ot.data):e.texImage2D(i.TEXTURE_2D,$,j,ot.width,ot.height,0,gt,V,ot.data);A.generateMipmaps=!1}else Dt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Me,j,lt.width,lt.height),$t&&Wt(A,lt,gt,V)):e.texImage2D(i.TEXTURE_2D,0,j,lt.width,lt.height,0,gt,V,lt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Dt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,j,Tt[0].width,Tt[0].height,lt.depth);for(let $=0,Xt=Tt.length;$<Xt;$++)if(ot=Tt[$],A.format!==Ji)if(gt!==null)if(Dt){if($t)if(A.layerUpdates.size>0){let pe=ud(ot.width,ot.height,A.format,A.type);for(let Rt of A.layerUpdates){let Se=ot.data.subarray(Rt*pe/ot.data.BYTES_PER_ELEMENT,(Rt+1)*pe/ot.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,Rt,ot.width,ot.height,1,gt,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ot.width,ot.height,lt.depth,gt,ot.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,j,ot.width,ot.height,lt.depth,0,ot.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?$t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,ot.width,ot.height,lt.depth,gt,V,ot.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,j,ot.width,ot.height,lt.depth,0,gt,V,ot.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Dt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,j,Tt[0].width,Tt[0].height);for(let $=0,Xt=Tt.length;$<Xt;$++)ot=Tt[$],A.format!==Ji?gt!==null?Dt?$t&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,ot.width,ot.height,gt,ot.data):e.compressedTexImage2D(i.TEXTURE_2D,$,j,ot.width,ot.height,0,ot.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?$t&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,ot.width,ot.height,gt,V,ot.data):e.texImage2D(i.TEXTURE_2D,$,j,ot.width,ot.height,0,gt,V,ot.data)}else if(A.isDataArrayTexture)if(Dt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,j,lt.width,lt.height,lt.depth),$t)if(A.layerUpdates.size>0){let $=ud(lt.width,lt.height,A.format,A.type);for(let Xt of A.layerUpdates){let pe=lt.data.subarray(Xt*$/lt.data.BYTES_PER_ELEMENT,(Xt+1)*$/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,lt.width,lt.height,1,gt,V,pe)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,gt,V,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,j,lt.width,lt.height,lt.depth,0,gt,V,lt.data);else if(A.isData3DTexture)Dt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Me,j,lt.width,lt.height,lt.depth),$t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,gt,V,lt.data)):e.texImage3D(i.TEXTURE_3D,0,j,lt.width,lt.height,lt.depth,0,gt,V,lt.data);else if(A.isFramebufferTexture){if(Lt)if(Dt)e.texStorage2D(i.TEXTURE_2D,Me,j,lt.width,lt.height);else{let $=lt.width,Xt=lt.height;for(let pe=0;pe<Me;pe++)e.texImage2D(i.TEXTURE_2D,pe,j,$,Xt,0,gt,V,null),$>>=1,Xt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),lt.parentNode!==$){$.appendChild(lt),x.add(A),$.onpaint=Xt=>{let pe=Xt.changedElements;for(let Rt of x)pe.includes(Rt.image)&&(Rt.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let pe=i.RGBA,Rt=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,Rt,Se,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Dt&&Lt){let $=De(Tt[0]);e.texStorage2D(i.TEXTURE_2D,Me,j,$.width,$.height)}for(let $=0,Xt=Tt.length;$<Xt;$++)ot=Tt[$],Dt?$t&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,gt,V,ot):e.texImage2D(i.TEXTURE_2D,$,j,gt,V,ot);A.generateMipmaps=!1}else if(Dt){if(Lt){let $=De(lt);e.texStorage2D(i.TEXTURE_2D,Me,j,$.width,$.height)}$t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,gt,V,lt)}else e.texImage2D(i.TEXTURE_2D,0,j,gt,V,lt);N(A)&&A.mipmapsAutoUpdate===!0&&I(Ft),F.__version=z.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function se(H,A,ht){if(A.image.length!==6)return;let Ft=qe(H,A),b=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+ht);let z=n.get(b);if(b.version!==z.__version||Ft===!0){e.activeTexture(i.TEXTURE0+ht);let F=rn.getPrimaries(rn.workingColorSpace),W=A.colorSpace===Os?null:rn.getPrimaries(A.colorSpace),lt=A.colorSpace===Os||F===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let gt=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,j=[];for(let Rt=0;Rt<6;Rt++)!gt&&!V?j[Rt]=T(A.image[Rt],!0,s.maxCubemapSize):j[Rt]=V?A.image[Rt].image:A.image[Rt],j[Rt]=Te(A,j[Rt]);let ot=j[0],Tt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),Lt=B(A.internalFormat,Tt,Dt,A.normalized,A.colorSpace),$t=A.isVideoTexture!==!0,Me=z.__version===void 0||Ft===!0,$=b.dataReady,Xt=D(A,ot);Ve(i.TEXTURE_CUBE_MAP,A);let pe;if(A.isDepthTexture){if(Lt=S(A.format===Fs,A.type),Me)if($t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,ot.width,ot.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Lt,ot.width,ot.height,0,Tt,Dt,null)}else if(gt){$t&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Lt,ot.width,ot.height);for(let Rt=0;Rt<6;Rt++){pe=j[Rt].mipmaps;for(let Se=0;Se<pe.length;Se++){let gn=pe[Se];A.format!==Ji?Tt!==null?$t?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,0,0,gn.width,gn.height,Tt,gn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,Lt,gn.width,gn.height,0,gn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,0,0,gn.width,gn.height,Tt,Dt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se,Lt,gn.width,gn.height,0,Tt,Dt,gn.data)}}}else{if(pe=A.mipmaps,$t&&Me){pe.length>0&&Xt++;let Rt=De(j[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,Lt,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(V){$t?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,j[Rt].width,j[Rt].height,Tt,Dt,j[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Lt,j[Rt].width,j[Rt].height,0,Tt,Dt,j[Rt].data);for(let Se=0;Se<pe.length;Se++){let pi=pe[Se].image[Rt].image;$t?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,0,0,pi.width,pi.height,Tt,Dt,pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,Lt,pi.width,pi.height,0,Tt,Dt,pi.data)}}else{$t?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,Tt,Dt,j[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,Lt,Tt,Dt,j[Rt]);for(let Se=0;Se<pe.length;Se++){let gn=pe[Se];$t?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,0,0,Tt,Dt,gn.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,Se+1,Lt,Tt,Dt,gn.image[Rt])}}}N(A)&&A.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),z.__version=b.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function ne(H,A,ht,Ft,b,z){let F=r.convert(ht.format,ht.colorSpace),W=r.convert(ht.type),lt=B(ht.internalFormat,F,W,ht.normalized,ht.colorSpace),gt=n.get(A),V=n.get(ht);if(V.__renderTarget=A,!gt.__hasExternalTextures){let j=Math.max(1,A.width>>z),ot=Math.max(1,A.height>>z);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,z,lt,j,ot,A.depth,0,F,W,null):e.texImage2D(b,z,lt,j,ot,0,F,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),Yt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ft,b,V.__webglTexture,0,Fe(A)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ft,b,V.__webglTexture,z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(H,A,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,H),A.depthBuffer){let Ft=A.depthTexture,b=Ft&&Ft.isDepthTexture?Ft.type:null,z=S(A.stencilBuffer,b),F=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Yt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),z,A.width,A.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),z,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,z,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,H)}else{let Ft=A.textures;for(let b=0;b<Ft.length;b++){let z=Ft[b],F=r.convert(z.format,z.colorSpace),W=r.convert(z.type),lt=B(z.internalFormat,F,W,z.normalized,z.colorSpace);Yt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),lt,A.width,A.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),lt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,lt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(H,A,ht){let Ft=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let b=n.get(A.depthTexture);b.__renderTarget=A;let z=Ft?A.depthTexture.image[0]:A.depthTexture.image;(!b.__webglTexture||z.width!==A.width||z.height!==A.height)&&(z.width=A.width,z.height=A.height,A.depthTexture.needsUpdate=!0),Ft?oe(A.depthTexture,0):ae(A.depthTexture,0);let F=b.__webglTexture,W=Fe(A),lt=Ft?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,gt=A.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Is)Yt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,lt,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,gt,lt,F,0);else if(A.depthTexture.format===Fs)Yt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,gt,lt,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,gt,lt,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(H){let A=n.get(H),ht=H.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==H.depthTexture){let Ft=H.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ft){let b=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ft.removeEventListener("dispose",b)};Ft.addEventListener("dispose",b),A.__depthDisposeCallback=b}A.__boundDepthTexture=Ft}if(H.depthTexture&&!A.__autoAllocateDepthBuffer)if(ht)for(let Ft=0;Ft<6;Ft++)ve(A.__webglFramebuffer[Ft],H,Ft);else H.texture.mipmaps.length>0?ve(A.__webglFramebuffer[0],H,0):ve(A.__webglFramebuffer,H,0);else if(ht){A.__webglDepthbuffer=[];for(let Ft=0;Ft<6;Ft++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ft]),A.__webglDepthbuffer[Ft]===void 0)A.__webglDepthbuffer[Ft]=i.createRenderbuffer(),Oe(A.__webglDepthbuffer[Ft],H,!1);else{let b=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=A.__webglDepthbuffer[Ft];i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,z)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Oe(A.__webglDepthbuffer,H,!1);else{let b=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,z=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,z),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,z)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(H,A,ht){let Ft=n.get(H);A!==void 0&&ne(Ft.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&We(H)}function je(H){let A=H.texture,ht=n.get(H),Ft=n.get(A);H.addEventListener("dispose",u),at(H);let b=H.textures,z=H.isWebGLCubeRenderTarget===!0,F=b.length>1;if(F||(Ft.__webglTexture===void 0&&(Ft.__webglTexture=i.createTexture()),Ft.__version=A.version,a.memory.textures++),z){ht.__webglFramebuffer=[];for(let W=0;W<6;W++)if(A.mipmaps.length>0){ht.__webglFramebuffer[W]=[];for(let lt=0;lt<A.mipmaps.length;lt++)ht.__webglFramebuffer[W][lt]=i.createFramebuffer()}else ht.__webglFramebuffer[W]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ht.__webglFramebuffer=[];for(let W=0;W<A.mipmaps.length;W++)ht.__webglFramebuffer[W]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(F)for(let W=0,lt=b.length;W<lt;W++){let gt=n.get(b[W]);gt.__webglTexture===void 0&&(gt.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&Yt(H)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let W=0;W<b.length;W++){let lt=b[W];ht.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[W]);let gt=r.convert(lt.format,lt.colorSpace),V=r.convert(lt.type),j=B(lt.internalFormat,gt,V,lt.normalized,lt.colorSpace,H.isXRRenderTarget===!0),ot=Fe(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,j,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,ht.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(ht.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(z){e.bindTexture(i.TEXTURE_CUBE_MAP,Ft.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,A);for(let W=0;W<6;W++)if(A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ne(ht.__webglFramebuffer[W][lt],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,lt);else ne(ht.__webglFramebuffer[W],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);N(A)?I(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(F){for(let W=0,lt=b.length;W<lt;W++){let gt=b[W],V=n.get(gt),j=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(j=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(j,V.__webglTexture),Ve(j,gt),ne(ht.__webglFramebuffer,H,gt,i.COLOR_ATTACHMENT0+W,j,0),N(gt)&&I(j)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(W=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Ft.__webglTexture),Ve(W,A),A.mipmaps.length>0)for(let lt=0;lt<A.mipmaps.length;lt++)ne(ht.__webglFramebuffer[lt],H,A,i.COLOR_ATTACHMENT0,W,lt);else ne(ht.__webglFramebuffer,H,A,i.COLOR_ATTACHMENT0,W,0);N(A)?I(W):A.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&We(H)}function et(H){let A=H.textures;for(let ht=0,Ft=A.length;ht<Ft;ht++){let b=A[ht];if(N(b)&&b.mipmapsAutoUpdate===!0){let z=X(H),F=n.get(b).__webglTexture;e.bindTexture(z,F),I(z),e.unbindTexture()}}}let En=[];function Ee(H){if(H.samples>0){if(Yt(H)===!1){let A=H.textures,ht=H.width,Ft=H.height,b=i.COLOR_BUFFER_BIT,z=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(H),W=A.length>1;if(W)for(let gt=0;gt<A.length;gt++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let gt=0;gt<A.length;gt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[gt]);let V=n.get(A[gt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,ht,Ft,0,0,ht,Ft,b,i.NEAREST),c===!0&&(En.length=0,En.push(i.COLOR_ATTACHMENT0+gt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&En.push(z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,En))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let gt=0;gt<A.length;gt++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.RENDERBUFFER,F.__webglColorRenderbuffer[gt]);let V=n.get(A[gt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+gt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let A=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(H){return Math.min(s.maxSamples,H.samples)}function Yt(H){let A=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(H){let A=a.render.frame;p.get(H)!==A&&(p.set(H,A),H.update())}function Te(H,A){let ht=H.colorSpace,Ft=H.format,b=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ht!==Po&&ht!==Os&&(rn.getTransfer(ht)===pn?(Ft!==Ji||b!==vi)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",ht)),A}function De(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(h.width=H.naturalWidth||H.width,h.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(h.width=H.displayWidth,h.height=H.displayHeight):(h.width=H.width,h.height=H.height),h}this.allocateTextureUnit=Ce,this.resetTextureUnits=Mt,this.getTextureUnits=At,this.setTextureUnits=me,this.setTexture2D=ae,this.setTexture2DArray=ge,this.setTexture3D=Le,this.setTextureCube=oe,this.rebindTextures=Ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ne,this.useMultisampledRTT=Yt,this.dispose=U}function c2(i,t){function e(n,s=Os){let r,a=rn.getTransfer(s);if(n===vi)return i.UNSIGNED_BYTE;if(n===fh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===jf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Qf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$f)return i.BYTE;if(n===Kf)return i.SHORT;if(n===Va)return i.UNSIGNED_SHORT;if(n===uh)return i.INT;if(n===Yi)return i.UNSIGNED_INT;if(n===Oi)return i.FLOAT;if(n===Zi)return i.HALF_FLOAT;if(n===td)return i.ALPHA;if(n===ed)return i.RGB;if(n===Ji)return i.RGBA;if(n===Is)return i.DEPTH_COMPONENT;if(n===Fs)return i.DEPTH_STENCIL;if(n===ph)return i.RED;if(n===mh)return i.RED_INTEGER;if(n===cr)return i.RG;if(n===gh)return i.RG_INTEGER;if(n===xh)return i.RGBA_INTEGER;if(n===ul||n===fl||n===dl||n===pl)if(a===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ul)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===dl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_h||n===vh||n===yh||n===bh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_h)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vh)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Mh||n===Sh||n===wh||n===Eh||n===Th||n===ml||n===Ah)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Mh||n===Sh)return a===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Eh)return r.COMPRESSED_R11_EAC;if(n===Th)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ml)return r.COMPRESSED_RG11_EAC;if(n===Ah)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh||n===Oh||n===Bh||n===kh||n===zh||n===Hh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ch)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ph)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ih)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Lh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Dh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Uh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Fh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Oh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===kh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Hh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gh||n===Vh||n===Wh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gh)return a===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Vh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Wh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Xh||n===qh||n===gl||n===Yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===kr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var h2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u2=`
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

}`,yd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new us({vertexShader:h2,fragmentShader:u2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends os{constructor(t,e){super();let n=this,s=null,r=1,a=null,l="local-floor",c=1,h=null,p=null,x=null,g=null,d=null,y=null,C=typeof XRWebGLBinding<"u",v=new yd,_={},T=e.getContextAttributes(),N=null,I=null,X=[],B=[],S=new Gt,D=null,at=null,J=new ei;J.viewport=new yn;let st=new ei;st.viewport=new yn;let u=[J,st],_t=new oh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Et){let ae=X[Et];return ae===void 0&&(ae=new Ra,X[Et]=ae),ae.getTargetRaySpace()},this.getControllerGrip=function(Et){let ae=X[Et];return ae===void 0&&(ae=new Ra,X[Et]=ae),ae.getGripSpace()},this.getHand=function(Et){let ae=X[Et];return ae===void 0&&(ae=new Ra,X[Et]=ae),ae.getHandSpace()};function Z(Et){let ae=B.indexOf(Et.inputSource);if(ae===-1)return;let ge=X[ae];ge!==void 0&&(ge.update(Et.inputSource,Et.frame,h||a),ge.dispatchEvent({type:Et.type,data:Et.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Bt);for(let Et=0;Et<X.length;Et++){let ae=B[Et];ae!==null&&(B[Et]=null,X[Et].disconnect(ae))}R=null,U=null,v.reset();for(let Et in _)delete _[Et];if(t.setRenderTarget(N),d=null,g=null,x=null,s=null,I=null,Ce.stop(),n.isPresenting=!1,t.setPixelRatio(D),t.setSize(S.width,S.height,!1),at!==null){let Et=at.camera;Et.fov=at.fov,Et.zoom=at.zoom,Et.updateProjectionMatrix(),at=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Et){r=Et,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Et){l=Et,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Et){h=Et},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Et){if(s=Et,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Bt),T.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(S),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Le=null,oe=null;T.depth&&(oe=T.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ge=T.stencil?Fs:Is,Le=T.stencil?kr:Yi);let fe={colorFormat:e.RGBA8,depthFormat:oe,scaleFactor:r};x=this.getBinding(),g=x.createProjectionLayer(fe),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new di(g.textureWidth,g.textureHeight,{format:Ji,type:vi,depthTexture:new Ls(g.textureWidth,g.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:T.stencil,colorSpace:t.outputColorSpace,samples:T.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ge={antialias:T.antialias,alpha:!0,depth:T.depth,stencil:T.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ge),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),I=new di(d.framebufferWidth,d.framebufferHeight,{format:Ji,type:vi,colorSpace:t.outputColorSpace,stencilBuffer:T.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(l),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Bt(Et){for(let ae=0;ae<Et.removed.length;ae++){let ge=Et.removed[ae],Le=B.indexOf(ge);Le>=0&&(B[Le]=null,X[Le].disconnect(ge))}for(let ae=0;ae<Et.added.length;ae++){let ge=Et.added[ae],Le=B.indexOf(ge);if(Le===-1){for(let fe=0;fe<X.length;fe++)if(fe>=B.length){B.push(ge),Le=fe;break}else if(B[fe]===null){B[fe]=ge,Le=fe;break}if(Le===-1)break}let oe=X[Le];oe&&oe.connect(ge)}}function yt(Et,ae){ae===null?Et.matrixWorld.copy(Et.matrix):Et.matrixWorld.multiplyMatrices(ae.matrixWorld,Et.matrix),Et.matrixWorldInverse.copy(Et.matrixWorld).invert()}this.updateCamera=function(Et){if(s===null)return;let ae=Et.near,ge=Et.far;v.texture!==null&&(v.depthNear>0&&(ae=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),_t.near=st.near=J.near=ae,_t.far=st.far=J.far=ge,(R!==_t.near||U!==_t.far)&&(s.updateRenderState({depthNear:_t.near,depthFar:_t.far}),R=_t.near,U=_t.far),_t.layers.mask=Et.layers.mask|6,J.layers.mask=_t.layers.mask&-5,st.layers.mask=_t.layers.mask&-3;let Le=Et.parent,oe=_t.cameras;yt(_t,Le);for(let fe=0;fe<oe.length;fe++)yt(oe[fe],Le);_t.projectionMatrix.copy(J.projectionMatrix),_t.projectionMatrixInverse.copy(J.projectionMatrixInverse),at===null&&Et.isPerspectiveCamera&&(at={camera:Et,fov:Et.fov,zoom:Et.zoom}),Mt(Et,_t,Le)};function Mt(Et,ae,ge){ge===null?Et.matrix.copy(ae.matrixWorld):(Et.matrix.copy(ge.matrixWorld),Et.matrix.invert(),Et.matrix.multiply(ae.matrixWorld)),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.updateMatrixWorld(!0),Et.projectionMatrix.copy(ae.projectionMatrix),Et.projectionMatrixInverse.copy(ae.projectionMatrixInverse),Et.isPerspectiveCamera&&(Et.fov=Oc*2*Math.atan(1/Et.projectionMatrix.elements[5]),Et.zoom=1)}this.getCamera=function(){return _t},this.getFoveation=function(){if(!(g===null&&d===null))return c},this.setFoveation=function(Et){c=Et,g!==null&&(g.fixedFoveation=Et),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Et)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(_t)},this.getCameraTexture=function(Et){return _[Et]};let At=null;function me(Et,ae){if(p=ae.getViewerPose(h||a),y=ae,p!==null){let ge=p.views;d!==null&&(t.setRenderTargetFramebuffer(I,d.framebuffer),t.setRenderTarget(I));let Le=!1;ge.length!==_t.cameras.length&&(_t.cameras.length=0,Le=!0);for(let Ie=0;Ie<ge.length;Ie++){let Ve=ge[Ie],qe=null;if(d!==null)qe=d.getViewport(Ve);else{let Wt=x.getViewSubImage(g,Ve);qe=Wt.viewport,Ie===0&&(t.setRenderTargetTextures(I,Wt.colorTexture,Wt.depthStencilTexture),t.setRenderTarget(I))}let It=u[Ie];It===void 0&&(It=new ei,It.layers.enable(Ie),It.viewport=new yn,u[Ie]=It),It.matrix.fromArray(Ve.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(Ve.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(qe.x,qe.y,qe.width,qe.height),Ie===0&&(_t.matrix.copy(It.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale)),Le===!0&&_t.cameras.push(It)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){x=n.getBinding();let Ie=x.getDepthInformation(ge[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(Ie,s.renderState)}if(oe&&oe.includes("camera-access")&&C){t.state.unbindTexture(),x=n.getBinding();for(let Ie=0;Ie<ge.length;Ie++){let Ve=ge[Ie].camera;if(Ve){let qe=_[Ve];qe||(qe=new Wo,_[Ve]=qe);let It=x.getCameraImage(Ve);qe.sourceTexture=It}}}}for(let ge=0;ge<X.length;ge++){let Le=B[ge],oe=X[ge];Le!==null&&oe!==void 0&&oe.update(Le,ae,h||a)}At&&At(Et,ae),ae.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ae}),y=null}let Ce=new x0;Ce.setAnimationLoop(me),this.setAnimationLoop=function(Et){At=Et},this.dispose=function(){}}},f2=new un,A0=new ze;A0.set(-1,0,0,0,1,0,0,0,1);function d2(i,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,ld(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,T,N,I){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),x(v,_)):_.isMeshPhongMaterial?(r(v,_),p(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),g(v,_),_.isMeshPhysicalMaterial&&d(v,_,I)):_.isMeshMatcapMaterial?(r(v,_),y(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),C(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(a(v,_),_.isLineDashedMaterial&&l(v,_)):_.isPointsMaterial?c(v,_,T,N):_.isSpriteMaterial?h(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===ii&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===ii&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let T=t.get(_),N=T.envMap,I=T.envMapRotation;N&&(v.envMap.value=N,v.envMapRotation.value.setFromMatrix4(f2.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(A0),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function a(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function l(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function c(v,_,T,N){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*T,v.scale.value=N*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function h(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function p(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function x(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function g(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function d(v,_,T){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ii&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=T.texture,v.transmissionSamplerSize.value.set(T.width,T.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function C(v,_){let T=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(T.matrixWorld),v.nearDistance.value=T.shadow.camera.near,v.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function p2(i,t,e,n){let s={},r={};function a(T,N){let I=N.program;n.uniformBlockBinding(T,I,s[T.id])}function l(T,N){let I=s[T.id];I===void 0&&(y(T),I=c(T),s[T.id]=I,T.addEventListener("dispose",v));let X=N.program;n.updateUBOMapping(T,X);let B=t.render.frame;r[T.id]!==B&&(h(T),r[T.id]=B)}function c(T){let N=i.createBuffer(),I=T.__size,X=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,I,X),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function h(T){let N=s[T.id],I=T.uniforms,X=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let B=0,S=I.length;B<S;B++){let D=I[B];if(Array.isArray(D))for(let at=0,J=D.length;at<J;at++)p(D[at],B,at,X);else p(D,B,0,X)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,N,I,X){if(g(T,N,I,X)===!0){let B=T.__offset,S=T.value;if(Array.isArray(S)){let D=0;for(let at=0;at<S.length;at++){let J=S[at],st=C(J,!0);x(J,T.__data,D),D+=st.storage/Float32Array.BYTES_PER_ELEMENT}}else x(S,T.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,T.__data)}}function x(T,N,I){typeof T=="number"||typeof T=="boolean"?N[I]=T:T.isMatrix3?(N[I]=T.elements[0],N[I+1]=T.elements[1],N[I+2]=T.elements[2],N[I+3]=0,N[I+4]=T.elements[3],N[I+5]=T.elements[4],N[I+6]=T.elements[5],N[I+7]=0,N[I+8]=T.elements[6],N[I+9]=T.elements[7],N[I+10]=T.elements[8],N[I+11]=0):ArrayBuffer.isView(T)?N.set(T.subarray(0,N.length-I),I):T.toArray(N,I)}function g(T,N,I,X){let B=T.value,S=N+"_"+I;if(Array.isArray(B)){X[S]===void 0&&(X[S]=[]);let D=X[S],at=!1;for(let J=0;J<B.length;J++)d(B[J],D,J)===!0&&(at=!0);return at}return d(B,X,S)}function d(T,N,I){if(N[I]===void 0)return typeof T=="number"||typeof T=="boolean"?N[I]=T:ArrayBuffer.isView(T)?N[I]=T.slice():N[I]=T.clone(),!0;{let X=N[I];if(typeof T=="number"||typeof T=="boolean"){if(X!==T)return N[I]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(X.equals(T)===!1)return X.copy(T),!0}}return!1}function y(T){let N=T.uniforms,I=0,X=16;for(let S=0,D=N.length;S<D;S++){let at=Array.isArray(N[S])?N[S]:[N[S]];for(let J=0,st=at.length;J<st;J++){let u=at[J],_t=Array.isArray(u.value)?u.value:[u.value],R=Array.isArray(N[S])||Array.isArray(u.value),U=I;for(let q=0,Bt=_t.length;q<Bt;q++){let yt=_t[q],Mt=C(yt,R),At=I%X,me=At%Mt.boundary,Ce=At+me;I+=me,Ce!==0&&X-Ce<Mt.storage&&(I+=X-Ce),q===0&&(U=I),I+=Mt.storage}let Z=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new Z((I-U)/Float32Array.BYTES_PER_ELEMENT),u.__offset=U}}let B=I%X;return B>0&&(I+=X-B),T.__size=I,T.__cache={},this}function C(T,N){let I={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(I.boundary=4,I.storage=4):T.isVector2?(I.boundary=8,I.storage=8):T.isVector3||T.isColor?(I.boundary=16,I.storage=12):T.isVector4?(I.boundary=16,I.storage=16):T.isMatrix3?(I.boundary=16,I.storage=48):T.isMatrix4?(I.boundary=16,I.storage=64):T.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(T)?(I.boundary=16,I.storage=T.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",T),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function v(T){let N=T.target;N.removeEventListener("dispose",v),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function _(){for(let T in s)i.deleteBuffer(s[T]);s={},r={}}return{bind:a,update:l,dispose:_}}var m2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ds=null;function g2(){return ds===null&&(ds=new Ho(m2,16,16,cr,Zi),ds.name="DFG_LUT",ds.minFilter=ui,ds.magFilter=ui,ds.wrapS=as,ds.wrapT=as,ds.generateMipmaps=!1,ds.needsUpdate=!0),ds}var Kh=class{constructor(t={}){let{canvas:e=Nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:d=vi}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let C=d,v=new Set([xh,gh,mh]),_=new Set([vi,Yi,Va,kr,fh,dh]),T=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},X=null,B=null,S=[],D=[],at=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let J=this,st=!1,u=null,_t=null,R=null,U=null;this._outputColorSpace=ti;let Z=0,q=0,Bt=null,yt=-1,Mt=null,At=new yn,me=new yn,Ce=null,Et=new ke(0),ae=0,ge=e.width,Le=e.height,oe=1,fe=null,xn=null,Ie=new yn(0,0,ge,Le),Ve=new yn(0,0,ge,Le),qe=!1,It=new sr,Wt=new Hc,Jt=!1,se=!1,ne=new un,Oe=new it,ve=new yn,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function je(){return Bt===null?oe:1}let et=n;function En(P,tt){return e.getContext(P,tt)}let Ee,Fe,Yt,He,Te,De,H,A,ht,Ft,b,z,F,W,lt,gt,V,j,ot,Tt,Dt,Lt,$t;try{let P={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),et===null){let tt="webgl2";if(et=En(tt,P),et===null)throw En(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(P){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Ne("WebGLRenderer: "+P.message),P}function Me(){Ee=new Av(et),Ee.init(),Dt=new c2(et,Ee),Fe=new gv(et,Ee,t,Dt),Yt=new o2(et,Ee),Fe.reversedDepthBuffer&&g&&Yt.buffers.depth.setReversed(!0),_t=et.createFramebuffer(),R=et.createFramebuffer(),U=et.createFramebuffer(),He=new Pv(et),Te=new Yy,De=new l2(et,Ee,Yt,Te,Fe,Dt,He),H=new Tv(J),A=new L1(et),Lt=new pv(et,A),ht=new Rv(et,A,He,Lt),Ft=new Lv(et,ht,A,Lt,He),j=new Iv(et,Fe,De),lt=new xv(Te),b=new qy(J,H,Ee,Fe,Lt,lt),z=new d2(J,Te),F=new Jy,W=new e2(Ee),V=new dv(J,H,Yt,Ft,y,c),gt=new a2(J,Ft,Fe),$t=new p2(et,He,Fe,Yt),ot=new mv(et,Ee,He),Tt=new Cv(et,Ee,He),He.programs=b.programs,J.capabilities=Fe,J.extensions=Ee,J.properties=Te,J.renderLists=F,J.shadowMap=gt,J.state=Yt,J.info=He}C!==vi&&(at=new Nv(C,e.width,e.height,l,s,r));let $=new bd(J,et);this.xr=$,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let P=Ee.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Ee.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(P){P!==void 0&&(oe=P,this.setSize(ge,Le,!1))},this.getSize=function(P){return P.set(ge,Le)},this.setSize=function(P,tt,mt=!0){if($.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=P,Le=tt,e.width=Math.floor(P*oe),e.height=Math.floor(tt*oe),mt===!0&&(e.style.width=P+"px",e.style.height=tt+"px"),at!==null&&at.setSize(e.width,e.height),this.setViewport(0,0,P,tt)},this.getDrawingBufferSize=function(P){return P.set(ge*oe,Le*oe).floor()},this.setDrawingBufferSize=function(P,tt,mt){ge=P,Le=tt,oe=mt,e.width=Math.floor(P*mt),e.height=Math.floor(tt*mt),this.setViewport(0,0,P,tt)},this.setEffects=function(P){if(C===vi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let tt=0;tt<P.length;tt++)if(P[tt].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}at.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(At)},this.getViewport=function(P){return P.copy(Ie)},this.setViewport=function(P,tt,mt,ut){P.isVector4?Ie.set(P.x,P.y,P.z,P.w):Ie.set(P,tt,mt,ut),Yt.viewport(At.copy(Ie).multiplyScalar(je()).round())},this.getScissor=function(P){return P.copy(Ve)},this.setScissor=function(P,tt,mt,ut){P.isVector4?Ve.set(P.x,P.y,P.z,P.w):Ve.set(P,tt,mt,ut),Yt.scissor(me.copy(Ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(P){Yt.setScissorTest(qe=P)},this.setOpaqueSort=function(P){fe=P},this.setTransparentSort=function(P){xn=P},this.getClearColor=function(P){return P.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(P=!0,tt=!0,mt=!0){let ut=0;if(P){let dt=!1;if(Bt!==null){let Kt=Bt.texture.format;dt=v.has(Kt)}if(dt){let Kt=Bt.texture.type,_e=_.has(Kt),ee=V.getClearColor(),le=V.getClearAlpha(),ye=ee.r,Be=ee.g,Ye=ee.b;_e?(T[0]=ye,T[1]=Be,T[2]=Ye,T[3]=le,et.clearBufferuiv(et.COLOR,0,T)):(N[0]=ye,N[1]=Be,N[2]=Ye,N[3]=le,et.clearBufferiv(et.COLOR,0,N))}else ut|=et.COLOR_BUFFER_BIT}tt&&(ut|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),mt&&(ut|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&et.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),u=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),V.dispose(),F.dispose(),W.dispose(),De.dispose(),Te.dispose(),H.dispose(),Ft.dispose(),ht.dispose(),Lt.dispose(),$t.dispose(),b.dispose(),$.dispose(),$.removeEventListener("sessionstart",gs),$.removeEventListener("sessionend",Sl),oi.stop()};function Xt(P){P.preventDefault(),Do("WebGLRenderer: Context Lost."),st=!0}function pe(){Do("WebGLRenderer: Context Restored."),st=!1;let P=He.autoReset,tt=gt.enabled,mt=gt.autoUpdate,ut=gt.needsUpdate,dt=gt.type;Me(),He.autoReset=P,gt.enabled=tt,gt.autoUpdate=mt,gt.needsUpdate=ut,gt.type=dt}function Rt(P){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Se(P){let tt=P.target;tt.removeEventListener("dispose",Se),gn(tt)}function gn(P){pi(P),Te.remove(P)}function pi(P){let tt=Te.get(P).programs;tt!==void 0&&(tt.forEach(function(mt){b.releaseProgram(mt)}),P.isShaderMaterial&&b.releaseShaderCache(P))}this.renderBufferDirect=function(P,tt,mt,ut,dt,Kt){tt===null&&(tt=We);let _e=dt.isMesh&&dt.matrixWorld.determinantAffine()<0,ee=Ki(P,tt,mt,ut,dt);Yt.setMaterial(ut,_e);let le=mt.index,ye=1;if(ut.wireframe===!0){if(le=ht.getWireframeAttribute(mt),le===void 0)return;ye=2}let Be=mt.drawRange,Ye=mt.attributes.position,xe=Be.start*ye,tn=(Be.start+Be.count)*ye;Kt!==null&&(xe=Math.max(xe,Kt.start*ye),tn=Math.min(tn,(Kt.start+Kt.count)*ye)),le!==null?(xe=Math.max(xe,0),tn=Math.min(tn,le.count)):Ye!=null&&(xe=Math.max(xe,0),tn=Math.min(tn,Ye.count));let Qe=tn-xe;if(Qe<0||Qe===1/0)return;Lt.setup(dt,ut,ee,mt,le);let ln,fn=ot;if(le!==null&&(ln=A.get(le),fn=Tt,fn.setIndex(ln)),dt.isMesh)ut.wireframe===!0?(Yt.setLineWidth(ut.wireframeLinewidth*je()),fn.setMode(et.LINES)):fn.setMode(et.TRIANGLES);else if(dt.isLine){let zn=ut.linewidth;zn===void 0&&(zn=1),Yt.setLineWidth(zn*je()),dt.isLineSegments?fn.setMode(et.LINES):dt.isLineLoop?fn.setMode(et.LINE_LOOP):fn.setMode(et.LINE_STRIP)}else dt.isPoints?fn.setMode(et.POINTS):dt.isSprite&&fn.setMode(et.TRIANGLES);if(dt.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))fn.renderMultiDraw(dt._multiDrawStarts,dt._multiDrawCounts,dt._multiDrawCount);else{let zn=dt._multiDrawStarts,de=dt._multiDrawCounts,Hn=dt._multiDrawCount,$e=le?A.get(le).bytesPerElement:1,Gn=Te.get(ut).currentProgram.getUniforms();for(let Pn=0;Pn<Hn;Pn++)Gn.setValue(et,"_gl_DrawID",Pn),fn.render(zn[Pn]/$e,de[Pn])}else if(dt.isInstancedMesh)fn.renderInstances(xe,Qe,dt.count);else if(mt.isInstancedBufferGeometry){let zn=mt._maxInstanceCount!==void 0?mt._maxInstanceCount:1/0,de=Math.min(mt.instanceCount,zn);fn.renderInstances(xe,Qe,de)}else fn.render(xe,Qe)};function ms(P,tt,mt,ut){u!==null&&P.isNodeMaterial&&u.setObject(ut,P),Jt===!0&&lt.setState(P,mt,!1),P.transparent===!0&&P.side===Kn&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,$i(P,tt,ut),P.side=lr,P.needsUpdate=!0,$i(P,tt,ut),P.side=Kn):$i(P,tt,ut)}this.compile=function(P,tt,mt=null){mt===null&&(mt=P),u!==null&&u.renderStart(P,tt,mt),B=W.get(mt),B.init(tt),D.push(B),mt.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(B.pushLight(dt),dt.castShadow&&B.pushShadow(dt))}),P!==mt&&P.traverseVisible(function(dt){dt.isLight&&dt.layers.test(tt.layers)&&(B.pushLight(dt),dt.castShadow&&B.pushShadow(dt))}),B.setupLights(),u!==null&&u.updateLights(B.state.lightsArray),se=this.localClippingEnabled,Jt=lt.init(this.clippingPlanes,se),Jt===!0&&lt.setGlobalState(this.clippingPlanes,tt),u!==null&&gt.render(B.state.shadowsArray,mt,tt);let ut=new Set;return P.traverse(function(dt){if(!(dt.isMesh||dt.isPoints||dt.isLine||dt.isSprite))return;let Kt=dt.material;if(Kt)if(Array.isArray(Kt))for(let _e=0;_e<Kt.length;_e++){let ee=Kt[_e];ms(ee,mt,tt,dt),ut.add(ee)}else ms(Kt,mt,tt,dt),ut.add(Kt)}),B=D.pop(),u!==null&&u.renderEnd(),ut},this.compileAsync=function(P,tt,mt=null){let ut=this.compile(P,tt,mt);return new Promise(dt=>{function Kt(){if(ut.forEach(function(_e){let le=Te.get(_e).currentProgram;(le===void 0||le.isReady())&&ut.delete(_e)}),ut.size===0){dt(P);return}setTimeout(Kt,10)}Ee.get("KHR_parallel_shader_compile")!==null?Kt():setTimeout(Kt,10)})};let mi=null;function Gr(P){mi&&mi(P)}function gs(){oi.stop()}function Sl(){oi.start()}let oi=new x0;oi.setAnimationLoop(Gr),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(P){mi=P,$.setAnimationLoop(P),P===null?oi.stop():oi.start()},$.addEventListener("sessionstart",gs),$.addEventListener("sessionend",Sl),this.render=function(P,tt){if(tt!==void 0&&tt.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(st===!0)return;u!==null&&u.renderStart(P,tt);let mt=$.enabled===!0&&$.isPresenting===!0,ut=at!==null&&(Bt===null||mt)&&at.begin(J,Bt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(at===null||at.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(tt),tt=$.getCamera()),P.isScene===!0&&P.onBeforeRender(J,P,tt,Bt),B=W.get(P,D.length),B.init(tt),B.state.textureUnits=De.getTextureUnits(),D.push(B),ne.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Wt.setFromArrayCamera(tt):It.setFromProjectionMatrix(ne,Ui,tt.reversedDepth),se=this.localClippingEnabled,Jt=lt.init(this.clippingPlanes,se),X=F.get(P,S.length),X.init(),S.push(X),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let _e=J.xr.getDepthSensingMesh();_e!==null&&wl(_e,tt,-1/0,J.sortObjects)}wl(P,tt,0,J.sortObjects),X.finish(),u!==null&&u.updateLights(B.state.lightsArray),J.sortObjects===!0&&X.sort(fe,xn),Ke=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ke&&V.addToRenderList(X,P),this.info.autoReset===!0&&this.info.reset(),Jt===!0&&lt.beginShadows();let dt=B.state.shadowsArray;if(gt.render(dt,P,tt),Jt===!0&&lt.endShadows(),(ut&&at.hasRenderPass())===!1){let _e=X.opaque,ee=X.transmissive;if(B.setupLights(),tt.isArrayCamera){let le=tt.cameras;if(ee.length>0)for(let ye=0,Be=le.length;ye<Be;ye++){let Ye=le[ye];An(_e,ee,P,Ye)}Ke&&V.render(P);for(let ye=0,Be=le.length;ye<Be;ye++){let Ye=le[ye];Tn(X,P,Ye,Ye.viewport)}}else ee.length>0&&An(_e,ee,P,tt),Ke&&V.render(P),Tn(X,P,tt)}Bt!==null&&q===0&&(De.updateMultisampleRenderTarget(Bt),De.updateRenderTargetMipmap(Bt)),ut&&at.end(J),P.isScene===!0&&P.onAfterRender(J,P,tt),Lt.resetDefaultState(),yt=-1,Mt=null,D.pop(),D.length>0?(B=D[D.length-1],De.setTextureUnits(B.state.textureUnits),Jt===!0&&lt.setGlobalState(J.clippingPlanes,B.state.camera)):B=null,S.pop(),S.length>0?X=S[S.length-1]:X=null,u!==null&&u.renderEnd()};function wl(P,tt,mt,ut){if(P.visible===!1)return;if(P.layers.test(tt.layers)){if(P.isGroup)mt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(tt);else if(P.isLight)B.pushLight(P),P.castShadow&&B.pushShadow(P);else if(P.isSprite){let _e=tt.isArrayCamera?Wt:It;if(!P.frustumCulled||P.intersectsFrustum(_e)){ut&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ne);let ee=Ft.update(P),le=P.material;le.visible&&X.push(P,ee,le,mt,ve.z,null,tt)}}else if(P.isMesh||P.isLine||P.isPoints){let _e=tt.isArrayCamera?Wt:It;if(!P.frustumCulled||P.intersectsFrustum(_e)){let ee=Ft.update(P),le=P.material;if(ut&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(ee.boundingSphere===null&&ee.computeBoundingSphere(),ve.copy(ee.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(ne)),Array.isArray(le)){let ye=ee.groups;for(let Be=0,Ye=ye.length;Be<Ye;Be++){let xe=ye[Be],tn=le[xe.materialIndex];tn&&tn.visible&&X.push(P,ee,tn,mt,ve.z,xe,tt)}}else le.visible&&X.push(P,ee,le,mt,ve.z,null,tt)}}}let Kt=P.children;for(let _e=0,ee=Kt.length;_e<ee;_e++)wl(Kt[_e],tt,mt,ut)}function Tn(P,tt,mt,ut){let{opaque:dt,transmissive:Kt,transparent:_e}=P;B.setupLightsView(mt),Jt===!0&&lt.setGlobalState(J.clippingPlanes,mt),ut&&Yt.viewport(At.copy(ut)),dt.length>0&&Vr(dt,tt,mt),Kt.length>0&&Vr(Kt,tt,mt),_e.length>0&&Vr(_e,tt,mt),Yt.buffers.depth.setTest(!0),Yt.buffers.depth.setMask(!0),Yt.buffers.color.setMask(!0),Yt.setPolygonOffset(!1)}function An(P,tt,mt,ut){if((mt.isScene===!0?mt.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[ut.id]===void 0){let xe=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[ut.id]=new di(1,1,{generateMipmaps:!0,type:xe?Zi:vi,minFilter:Us,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let Kt=B.state.transmissionRenderTarget[ut.id],_e=ut.viewport||At;Kt.setSize(_e.z*J.transmissionResolutionScale,_e.w*J.transmissionResolutionScale);let ee=J.getRenderTarget(),le=J.getActiveCubeFace(),ye=J.getActiveMipmapLevel();J.setRenderTarget(Kt),J.getClearColor(Et),ae=J.getClearAlpha(),ae<1&&J.setClearColor(16777215,.5),J.clear(),Ke&&V.render(mt);let Be=J.toneMapping;J.toneMapping=fs;let Ye=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),B.setupLightsView(ut),Jt===!0&&lt.setGlobalState(J.clippingPlanes,ut),Vr(P,mt,ut),De.updateMultisampleRenderTarget(Kt),De.updateRenderTargetMipmap(Kt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let tn=0,Qe=tt.length;tn<Qe;tn++){let ln=tt[tn],{object:fn,geometry:zn,material:de,group:Hn}=ln;if(de.side===Kn&&fn.layers.test(ut.layers)){let $e=de.side;de.side=ii,de.needsUpdate=!0,Wr(fn,mt,ut,zn,de,Hn),de.side=$e,de.needsUpdate=!0,xe=!0}}xe===!0&&(De.updateMultisampleRenderTarget(Kt),De.updateRenderTargetMipmap(Kt))}J.setRenderTarget(ee,le,ye),J.setClearColor(Et,ae),Ye!==void 0&&(ut.viewport=Ye),J.toneMapping=Be}function Vr(P,tt,mt){let ut=tt.isScene===!0?tt.overrideMaterial:null;for(let dt=0,Kt=P.length;dt<Kt;dt++){let _e=P[dt],{object:ee,geometry:le,group:ye}=_e,Be=_e.material;Be.allowOverride===!0&&ut!==null&&(Be=ut),ee.layers.test(mt.layers)&&Wr(ee,tt,mt,le,Be,ye)}}function Wr(P,tt,mt,ut,dt,Kt){u!==null&&dt.isNodeMaterial&&u.setObject(P,dt),P.onBeforeRender(J,tt,mt,ut,dt,Kt),P.modelViewMatrix.multiplyMatrices(mt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),dt.onBeforeRender(J,tt,mt,ut,P,Kt),dt.transparent===!0&&dt.side===Kn&&dt.forceSinglePass===!1?(dt.side=ii,dt.needsUpdate=!0,J.renderBufferDirect(mt,tt,ut,dt,P,Kt),dt.side=lr,dt.needsUpdate=!0,J.renderBufferDirect(mt,tt,ut,dt,P,Kt),dt.side=Kn):J.renderBufferDirect(mt,tt,ut,dt,P,Kt),P.onAfterRender(J,tt,mt,ut,dt,Kt)}function ur(P){let tt=0;for(let mt of P)mt.texture!==null&&tt++;return tt}function $i(P,tt,mt){tt.isScene!==!0&&(tt=We);let ut=Te.get(P),dt=B.state.lights,Kt=B.state.shadowsArray,_e=dt.state.version,ee=b.getParameters(P,dt.state,Kt,tt,mt,B.state.lightProbeGridArray),le=b.getProgramCacheKey(ee),ye=ut.programs;ut.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?tt.environment:null,ut.fog=tt.fog;let Be=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ut.envMap=H.get(P.envMap||ut.environment,Be),ut.envMapRotation=ut.environment!==null&&P.envMap===null?tt.environmentRotation:P.envMapRotation,ye===void 0&&(P.addEventListener("dispose",Se),ye=new Map,ut.programs=ye,ut.programVariants=new Map);let Ye=ye.get(le);if(Ye!==void 0){if(ut.currentProgram===Ye&&ut.lightsStateVersion===_e)return fr(P,ee),Ye}else ee.uniforms=b.getUniforms(P),u!==null&&P.isNodeMaterial&&u.build(P,mt,ee),P.onBeforeCompile(ee,J),Ye=b.acquireProgram(ee,le),ye.set(le,Ye),ut.uniforms=ee.uniforms;let xe=ut.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(xe.clippingPlanes=lt.uniform),fr(P,ee),ut.needsLights=dr(P),ut.lightsStateVersion=_e,ut.needsLights&&(xe.ambientLightColor.value=dt.state.ambient,xe.lightProbe.value=dt.state.probe,xe.sunLights.value=dt.state.sun,xe.sunLightShadows.value=dt.state.sunShadow,xe.directionalLights.value=dt.state.directional,xe.directionalLightShadows.value=dt.state.directionalShadow,xe.spotLights.value=dt.state.spot,xe.spotLightShadows.value=dt.state.spotShadow,xe.rectAreaLights.value=dt.state.rectArea,xe.ltc_1.value=dt.state.rectAreaLTC1,xe.ltc_2.value=dt.state.rectAreaLTC2,xe.pointLights.value=dt.state.point,xe.pointLightShadows.value=dt.state.pointShadow,xe.hemisphereLights.value=dt.state.hemi,xe.sunShadowMatrix.value=dt.state.sunShadowMatrix,xe.sunShadowCascade.value=dt.state.sunShadowCascade,xe.directionalShadowMatrix.value=dt.state.directionalShadowMatrix,xe.spotLightMatrix.value=dt.state.spotLightMatrix,xe.spotLightMap.value=dt.state.spotLightMap,xe.pointShadowMatrix.value=dt.state.pointShadowMatrix),ut.numLightProbeGrids=ur(B.state.lightProbeGridArray),ut.currentProgram=Ye,ut.uniformsList=null,Ye}function El(P,tt,mt,ut,dt){let Kt=Te.get(P),_e=Kt.currentProgram.id+","+ut+","+dt,ee=Kt.programVariants.get(_e);return ee===void 0?(ee=$i(P,tt,mt),Kt.programVariants.set(_e,ee)):(Kt.currentProgram=ee,Kt.uniformsList=null,Kt.outputColorSpace=ut,Kt.toneMapping=dt),ee}function Tl(P){if(P.uniformsList===null){let tt=P.currentProgram.getUniforms();P.uniformsList=Wa.seqWithValue(tt.seq,P.uniforms)}return P.uniformsList}function fr(P,tt){let mt=Te.get(P);mt.outputColorSpace=tt.outputColorSpace,mt.batching=tt.batching,mt.batchingColor=tt.batchingColor,mt.instancing=tt.instancing,mt.instancingColor=tt.instancingColor,mt.instancingMorph=tt.instancingMorph,mt.skinning=tt.skinning,mt.morphTargets=tt.morphTargets,mt.morphNormals=tt.morphNormals,mt.morphColors=tt.morphColors,mt.morphTargetsCount=tt.morphTargetsCount,mt.numClippingPlanes=tt.numClippingPlanes,mt.numIntersection=tt.numClipIntersection,mt.vertexAlphas=tt.vertexAlphas,mt.vertexTangents=tt.vertexTangents,mt.toneMapping=tt.toneMapping}function Ki(P,tt,mt,ut,dt){tt.isScene!==!0&&(tt=We),De.resetTextureUnits();let Kt=tt.fog,_e=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?tt.environment:null,ee=Bt===null?J.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:rn.workingColorSpace,le=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,ye=H.get(ut.envMap||_e,le),Be=ut.vertexColors===!0&&!!mt.attributes.color&&mt.attributes.color.itemSize===4,Ye=!!mt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),xe=!!mt.morphAttributes.position,tn=!!mt.morphAttributes.normal,Qe=!!mt.morphAttributes.color,ln=fs;ut.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ln=J.toneMapping);let fn=mt.morphAttributes.position||mt.morphAttributes.normal||mt.morphAttributes.color,zn=fn!==void 0?fn.length:0,de=Te.get(ut),Hn=B.state.lights;if(Jt===!0&&(se===!0||P!==Mt)){let mn=P===Mt&&ut.id===yt;lt.setState(ut,P,mn)}let $e=!1,Gn=!1;ut.version===de.__version?de.needsLights&&de.lightsStateVersion!==Hn.state.version||dt.isBatchedMesh&&de.batching===!1||!dt.isBatchedMesh&&de.batching===!0||dt.isBatchedMesh&&de.batchingColor===!0&&dt._colorsTexture===null||dt.isBatchedMesh&&de.batchingColor===!1&&dt._colorsTexture!==null||dt.isInstancedMesh&&de.instancing===!1||!dt.isInstancedMesh&&de.instancing===!0||dt.isSkinnedMesh&&de.skinning===!1||!dt.isSkinnedMesh&&de.skinning===!0||dt.isInstancedMesh&&de.instancingColor===!0&&dt.instanceColor===null||dt.isInstancedMesh&&de.instancingColor===!1&&dt.instanceColor!==null||dt.isInstancedMesh&&de.instancingMorph===!0&&dt.morphTexture===null||dt.isInstancedMesh&&de.instancingMorph===!1&&dt.morphTexture!==null||de.envMap!==ye||ut.fog===!0&&de.fog!==Kt||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==lt.numPlanes||de.numIntersection!==lt.numIntersection)||de.vertexAlphas!==Be||de.vertexTangents!==Ye||de.morphTargets!==xe||de.morphNormals!==tn||de.morphColors!==Qe||de.morphTargetsCount!==zn||de.numLightProbeGrids!==ur(B.state.lightProbeGridArray)?$e=!0:(de.outputColorSpace!==ee||de.toneMapping!==ln)&&(Gn=!0):($e=!0,de.__version=ut.version);let Pn=de.currentProgram;($e===!0||Gn===!0)&&(Pn=Gn===!0?El(ut,tt,dt,ee,ln):$i(ut,tt,dt),u&&ut.isNodeMaterial&&u.onUpdateProgram(ut,Pn,de));let Xr=!1,an=!1,jn=!1,Ge=Pn.getUniforms(),Vn=de.uniforms;if(Yt.useProgram(Pn.program)&&(Xr=!0,an=!0,jn=!0),ut.id!==yt&&(yt=ut.id,an=!0),Xr||Mt!==P){Yt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ge.setValue(et,"projectionMatrix",P.projectionMatrix),Ge.setValue(et,"viewMatrix",P.matrixWorldInverse);let wn=Ge.map.cameraPosition;wn!==void 0&&wn.setValue(et,Oe.setFromMatrixPosition(P.matrixWorld)),Fe.logarithmicDepthBuffer&&Ge.setValue(et,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ge.setValue(et,"isOrthographic",P.isOrthographicCamera===!0),Mt!==P&&(Mt=P,an=!0,jn=!0)}if(de.needsLights&&(Hn.state.sunShadowMap.length>0&&Ge.setValue(et,"sunShadowMap",Hn.state.sunShadowMap,De),Hn.state.directionalShadowMap.length>0&&Ge.setValue(et,"directionalShadowMap",Hn.state.directionalShadowMap,De),Hn.state.spotShadowMap.length>0&&Ge.setValue(et,"spotShadowMap",Hn.state.spotShadowMap,De),Hn.state.pointShadowMap.length>0&&Ge.setValue(et,"pointShadowMap",Hn.state.pointShadowMap,De)),dt.isSkinnedMesh){Ge.setOptional(et,dt,"bindMatrix"),Ge.setOptional(et,dt,"bindMatrixInverse");let mn=dt.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ge.setValue(et,"boneTexture",mn.boneTexture,De))}dt.isBatchedMesh&&(Ge.setOptional(et,dt,"batchingTexture"),Ge.setValue(et,"batchingTexture",dt._matricesTexture,De),Ge.setOptional(et,dt,"batchingIdTexture"),Ge.setValue(et,"batchingIdTexture",dt._indirectTexture,De),Ge.setOptional(et,dt,"batchingColorTexture"),dt._colorsTexture!==null&&Ge.setValue(et,"batchingColorTexture",dt._colorsTexture,De));let gi=mt.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&j.update(dt,mt,Pn),(an||de.receiveShadow!==dt.receiveShadow)&&(de.receiveShadow=dt.receiveShadow,Ge.setValue(et,"receiveShadow",dt.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&tt.environment!==null&&(Vn.envMapIntensity.value=tt.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=g2()),an){if(Ge.setValue(et,"toneMappingExposure",J.toneMappingExposure),de.needsLights&&Ja(Vn,jn),Kt&&ut.fog===!0&&z.refreshFogUniforms(Vn,Kt),z.refreshMaterialUniforms(Vn,ut,oe,Le,B.state.transmissionRenderTarget[P.id]),de.needsLights&&de.numLightProbeGrids>0){let mn=I,wn=0;for(let li of B.state.lightProbeGridArray)li.texture!==null&&(mn.textures[wn]=li.texture,mn.min[wn]=li.boundingBox.min,mn.max[wn]=li.boundingBox.max,mn.resolution[wn]=li.resolution,wn++);for(let li in mn)mn[li].length=wn;Vn.probesSH.value=mn.textures,Vn.probesMin.value=mn.min,Vn.probesMax.value=mn.max,Vn.probesResolution.value=mn.resolution}Wa.upload(et,Tl(de),Vn,De)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Wa.upload(et,Tl(de),Vn,De),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ge.setValue(et,"center",dt.center),Ge.setValue(et,"modelViewMatrix",dt.modelViewMatrix),Ge.setValue(et,"normalMatrix",dt.normalMatrix),Ge.setValue(et,"modelMatrix",dt.matrixWorld),ut.uniformsGroups!==void 0){let mn=ut.uniformsGroups;for(let wn=0,li=mn.length;wn<li;wn++){let pr=mn[wn];$t.update(pr,Pn),$t.bind(pr,Pn)}}return Pn}function Ja(P,tt){P.ambientLightColor.needsUpdate=tt,P.lightProbe.needsUpdate=tt,P.sunLights.needsUpdate=tt,P.sunLightShadows.needsUpdate=tt,P.directionalLights.needsUpdate=tt,P.directionalLightShadows.needsUpdate=tt,P.pointLights.needsUpdate=tt,P.pointLightShadows.needsUpdate=tt,P.spotLights.needsUpdate=tt,P.spotLightShadows.needsUpdate=tt,P.rectAreaLights.needsUpdate=tt,P.hemisphereLights.needsUpdate=tt}function dr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return Bt},this.setRenderTargetTextures=function(P,tt,mt){let ut=Te.get(P);ut.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Te.get(P.texture).__webglTexture=tt,Te.get(P.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:mt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,tt){let mt=Te.get(P);mt.__webglFramebuffer=tt,mt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(P,tt=0,mt=0){Bt=P,Z=tt,q=mt;let ut=null,dt=!1,Kt=!1;if(P){let ee=Te.get(P);if(ee.__useDefaultFramebuffer!==void 0){Yt.bindFramebuffer(et.FRAMEBUFFER,ee.__webglFramebuffer),At.copy(P.viewport),me.copy(P.scissor),Ce=P.scissorTest,Yt.viewport(At),Yt.scissor(me),Yt.setScissorTest(Ce),yt=-1;return}else if(ee.__webglFramebuffer===void 0)De.setupRenderTarget(P);else if(ee.__hasExternalTextures)De.rebindTextures(P,Te.get(P.texture).__webglTexture,Te.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Be=P.depthTexture;if(ee.__boundDepthTexture!==Be){if(Be!==null&&Te.has(Be)&&(P.width!==Be.image.width||P.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(P)}}let le=P.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Kt=!0);let ye=Te.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ye[tt])?ut=ye[tt][mt]:ut=ye[tt],dt=!0):P.samples>0&&De.useMultisampledRTT(P)===!1?ut=Te.get(P).__webglMultisampledFramebuffer:Array.isArray(ye)?ut=ye[mt]:ut=ye,At.copy(P.viewport),me.copy(P.scissor),Ce=P.scissorTest}else At.copy(Ie).multiplyScalar(oe).floor(),me.copy(Ve).multiplyScalar(oe).floor(),Ce=qe;if(mt!==0&&(ut=_t),Yt.bindFramebuffer(et.FRAMEBUFFER,ut)&&Yt.drawBuffers(P,ut),Yt.viewport(At),Yt.scissor(me),Yt.setScissorTest(Ce),dt){let ee=Te.get(P.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+tt,ee.__webglTexture,mt)}else if(Kt){let ee=tt;for(let le=0;le<P.textures.length;le++){let ye=Te.get(P.textures[le]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+le,ye.__webglTexture,mt,ee)}}else if(P!==null&&mt!==0){let ee=Te.get(P.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,ee.__webglTexture,mt)}yt=-1};function ji(P){let tt=Te.get(P);return(tt.__readFormat!==P.format||tt.__readType!==P.type)&&(tt.__readFormat=P.format,tt.__readType=P.type,tt.__formatReadable=Fe.textureFormatReadable(P.format),tt.__typeReadable=Fe.textureTypeReadable(P.type)),tt}this.readRenderTargetPixels=function(P,tt,mt,ut,dt,Kt,_e,ee=0){if(!(P&&P.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(le=le[_e],Array.isArray(le)&&(le=le[0])),le){Yt.bindFramebuffer(et.FRAMEBUFFER,le);try{let ye=P.textures[ee],Be=ye.format,Ye=ye.type;P.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let xe=ji(ye);if(xe.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=P.width-ut&&mt>=0&&mt<=P.height-dt&&et.readPixels(tt,mt,ut,dt,Dt.convert(Be),Dt.convert(Ye),Kt)}finally{let ye=Bt!==null?Te.get(Bt).__webglFramebuffer:null;Yt.bindFramebuffer(et.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(P,tt,mt,ut,dt,Kt,_e,ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=Te.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(le=le[_e],Array.isArray(le)&&(le=le[0])),le)if(tt>=0&&tt<=P.width-ut&&mt>=0&&mt<=P.height-dt){Yt.bindFramebuffer(et.FRAMEBUFFER,le);let ye=P.textures[ee],Be=ye.format,Ye=ye.type;P.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+ee);let xe=ji(ye);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,tn),et.bufferData(et.PIXEL_PACK_BUFFER,Kt.byteLength,et.STREAM_READ),et.readPixels(tt,mt,ut,dt,Dt.convert(Be),Dt.convert(Ye),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Qe=Bt!==null?Te.get(Bt).__webglFramebuffer:null;Yt.bindFramebuffer(et.FRAMEBUFFER,Qe);let ln=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Fm(et,ln,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,tn),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,Kt),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(tn),et.deleteSync(ln),Kt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,tt=null,mt=0){let ut=Math.pow(2,-mt),dt=Math.floor(P.image.width*ut),Kt=Math.floor(P.image.height*ut),_e=tt!==null?tt.x:0,ee=tt!==null?tt.y:0;De.setTexture2D(P,0),et.copyTexSubImage2D(et.TEXTURE_2D,mt,0,0,_e,ee,dt,Kt),Yt.unbindTexture()},this.copyTextureToTexture=function(P,tt,mt=null,ut=null,dt=0,Kt=0){let _e,ee,le,ye,Be,Ye,xe,tn,Qe,ln=P.isCompressedTexture?P.mipmaps[Kt]:P.image;if(mt!==null)_e=mt.max.x-mt.min.x,ee=mt.max.y-mt.min.y,le=mt.isBox3?mt.max.z-mt.min.z:1,ye=mt.min.x,Be=mt.min.y,Ye=mt.isBox3?mt.min.z:0;else{let Ge=Math.pow(2,-dt);_e=Math.floor(ln.width*Ge),ee=Math.floor(ln.height*Ge),P.isDataArrayTexture?le=ln.depth:P.isData3DTexture?le=Math.floor(ln.depth*Ge):le=1,ye=0,Be=0,Ye=0}ut!==null?(xe=ut.x,tn=ut.y,Qe=ut.z):(xe=0,tn=0,Qe=0);let fn=Dt.convert(tt.format),zn=Dt.convert(tt.type),de;tt.isData3DTexture?(De.setTexture3D(tt,0),de=et.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(De.setTexture2DArray(tt,0),de=et.TEXTURE_2D_ARRAY):(De.setTexture2D(tt,0),de=et.TEXTURE_2D),Yt.activeTexture(et.TEXTURE0),Yt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,tt.flipY),Yt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),Yt.pixelStorei(et.UNPACK_ALIGNMENT,tt.unpackAlignment);let Hn=Yt.getParameter(et.UNPACK_ROW_LENGTH),$e=Yt.getParameter(et.UNPACK_IMAGE_HEIGHT),Gn=Yt.getParameter(et.UNPACK_SKIP_PIXELS),Pn=Yt.getParameter(et.UNPACK_SKIP_ROWS),Xr=Yt.getParameter(et.UNPACK_SKIP_IMAGES);Yt.pixelStorei(et.UNPACK_ROW_LENGTH,ln.width),Yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ln.height),Yt.pixelStorei(et.UNPACK_SKIP_PIXELS,ye),Yt.pixelStorei(et.UNPACK_SKIP_ROWS,Be),Yt.pixelStorei(et.UNPACK_SKIP_IMAGES,Ye);let an=P.isDataArrayTexture||P.isData3DTexture,jn=tt.isDataArrayTexture||tt.isData3DTexture;if(P.isDepthTexture){let Ge=Te.get(P),Vn=Te.get(tt),gi=Te.get(Ge.__renderTarget),mn=Te.get(Vn.__renderTarget);Yt.bindFramebuffer(et.READ_FRAMEBUFFER,gi.__webglFramebuffer),Yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let wn=0;wn<le;wn++)an&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Te.get(P).__webglTexture,dt,Ye+wn),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Te.get(tt).__webglTexture,Kt,Qe+wn)),et.blitFramebuffer(ye,Be,ye+_e,Be+ee,xe,tn,xe+_e,tn+ee,et.DEPTH_BUFFER_BIT,et.NEAREST);Yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(dt!==0||P.isRenderTargetTexture||Te.has(P)){let Ge=Te.get(P),Vn=Te.get(tt);Yt.bindFramebuffer(et.READ_FRAMEBUFFER,R),Yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let gi=0;gi<le;gi++)an?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.__webglTexture,dt,Ye+gi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ge.__webglTexture,dt),jn?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Vn.__webglTexture,Kt,Qe+gi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Vn.__webglTexture,Kt),dt!==0?et.blitFramebuffer(ye,Be,ye+_e,Be+ee,xe,tn,xe+_e,tn+ee,et.COLOR_BUFFER_BIT,et.NEAREST):jn?et.copyTexSubImage3D(de,Kt,xe,tn,Qe+gi,ye,Be,_e,ee):et.copyTexSubImage2D(de,Kt,xe,tn,ye,Be,_e,ee);Yt.bindFramebuffer(et.READ_FRAMEBUFFER,null),Yt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else jn?P.isDataTexture||P.isData3DTexture?et.texSubImage3D(de,Kt,xe,tn,Qe,_e,ee,le,fn,zn,ln.data):tt.isCompressedArrayTexture?et.compressedTexSubImage3D(de,Kt,xe,tn,Qe,_e,ee,le,fn,ln.data):et.texSubImage3D(de,Kt,xe,tn,Qe,_e,ee,le,fn,zn,ln):P.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,Kt,xe,tn,_e,ee,fn,zn,ln.data):P.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,Kt,xe,tn,ln.width,ln.height,fn,ln.data):et.texSubImage2D(et.TEXTURE_2D,Kt,xe,tn,_e,ee,fn,zn,ln);Yt.pixelStorei(et.UNPACK_ROW_LENGTH,Hn),Yt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,$e),Yt.pixelStorei(et.UNPACK_SKIP_PIXELS,Gn),Yt.pixelStorei(et.UNPACK_SKIP_ROWS,Pn),Yt.pixelStorei(et.UNPACK_SKIP_IMAGES,Xr),Kt===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&et.generateMipmap(de),Yt.unbindTexture()},this.initRenderTarget=function(P){Te.get(P).__webglFramebuffer===void 0&&De.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?De.setTextureCube(P,0):P.isData3DTexture?De.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?De.setTexture2DArray(P,0):De.setTexture2D(P,0),Yt.unbindTexture()},this.resetState=function(){Z=0,q=0,Bt=null,Yt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=rn._getUnpackColorSpace()}};var Ml=new it;function Bi(i,t,e,n,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),c=Math.PI/4;Ml.copy(t),Ml[n]=0,Ml.normalize();let h=.5*a/(a+l),p=1-Ml.angleTo(i)/c;return Math.sign(Ml[e])===1?p*h:l/(a+l)+h+h*(1-p)}var tu=class i extends Ri{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new it,h=new it,p=new it(t,e,n).divideScalar(2).subScalar(r),x=this.attributes.position.array,g=this.attributes.normal.array,d=this.attributes.uv.array,y=x.length/6,C=new it,v=.5/a;for(let _=0,T=0;_<x.length;_+=3,T+=2)switch(c.fromArray(x,_),h.copy(c),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),x[_+0]=p.x*Math.sign(c.x)+h.x*r,x[_+1]=p.y*Math.sign(c.y)+h.y*r,x[_+2]=p.z*Math.sign(c.z)+h.z*r,g[_+0]=h.x,g[_+1]=h.y,g[_+2]=h.z,Math.floor(_/y)){case 0:C.set(1,0,0),d[T+0]=Bi(C,h,"z","y",r,n),d[T+1]=1-Bi(C,h,"y","z",r,e);break;case 1:C.set(-1,0,0),d[T+0]=1-Bi(C,h,"z","y",r,n),d[T+1]=1-Bi(C,h,"y","z",r,e);break;case 2:C.set(0,1,0),d[T+0]=1-Bi(C,h,"x","z",r,t),d[T+1]=Bi(C,h,"z","x",r,n);break;case 3:C.set(0,-1,0),d[T+0]=1-Bi(C,h,"x","z",r,t),d[T+1]=1-Bi(C,h,"z","x",r,n);break;case 4:C.set(0,0,1),d[T+0]=1-Bi(C,h,"x","y",r,t),d[T+1]=1-Bi(C,h,"y","x",r,e);break;case 5:C.set(0,0,-1),d[T+0]=Bi(C,h,"x","y",r,t),d[T+1]=1-Bi(C,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var eu=class extends er{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ri;t.deleteAttribute("uv");let e=new Sn({side:ii}),n=new Sn,s=new al(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new sn(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new ir(t,n,6),l=new On;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new sn(t,Ya(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new sn(t,Ya(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let p=new sn(t,Ya(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new sn(t,Ya(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new sn(t,Ya(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let d=new sn(t,Ya(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ya(i){return new el({color:0,emissive:16777215,emissiveIntensity:i})}function Za(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},l=i[0].morphTargetsRelative,c=new Dn;c.morphTargetsRelative=l;let h=0;for(let p=0;p<i.length;++p){let x=i[p],g=0,d=0;if(e!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in x.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;r[y]===void 0&&(r[y]=[]),r[y].push(x.attributes[y]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(l!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in x.morphAttributes){if(!s.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[y].length!==i[0].morphAttributes[y].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+y+'" morph attribute.'),null;a[y]===void 0&&(a[y]=[]),a[y].push(x.morphAttributes[y]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let y;if(e)y=x.index.count;else if(x.attributes.position!==void 0)y=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,y,p),h+=y}}if(e){let p=0,x=[];for(let g=0;g<i.length;++g){let d=i[g].index;for(let y=0;y<d.count;++y)x.push(d.getX(y)+p);p+=i[g].attributes.position.count}c.setIndex(x)}for(let p in r){let x=R0(r[p]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,x)}for(let p in a){let x=a[p][0].length;if(x!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let g=0;g<x;++g){let d=[];for(let C=0;C<a[p].length;++C)d.push(a[p][C][g]);let y=R0(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(y)}}}return c}function R0(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let p=i[h];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let a=new t(r),l=new Jn(a,e,n),c=0;for(let h=0;h<i.length;++h){let p=i[h];if(p.isInterleavedBufferAttribute){let x=c/e;for(let g=0,d=p.count;g<d;g++)for(let y=0;y<e;y++){let C=p.getComponent(g,y);l.setComponent(g+x,y,C)}}else a.set(p.array,c);c+=p.count*e}return s!==void 0&&(l.gpuType=s),l}var _2=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#d9a65c;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#d9a65c;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(68px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(8px,4vmin,40px)}@media (orientation:landscape){#fork{gap:clamp(8px,1.4vw,22px);bottom:14px}#fork button{width:clamp(104px,14vw,176px)!important}}#fork button{width:clamp(108px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#M{background:#2f8f4a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#d9a65c;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}@media (max-width:560px){#say{top:auto;top:118px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,.hot,#tap,#flash{animation:none}}[hidden]{display:none!important}#over{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#top{align-items:center}#nav{flex:none}#top #tip{pointer-events:none;margin:0 auto;padding:9px 16px;border-radius:16px;background:#2a1520d9;text-align:center;color:#fff;font-size:clamp(16px,3.2vmin,26px);line-height:1.05}#top .tb{min-height:50px;padding:0 14px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(16px,2.9vmin,22px)}#ride #view{position:fixed;right:10px;top:10px}#ride #stars{position:fixed;left:10px;top:68px}#ride #stars svg{fill:var(--signal)}#tools{position:fixed;left:0;right:0;bottom:0;padding:8px 10px 10px;background:#2a1520e6;display:grid;gap:8px}#bar{display:flex;gap:8px;justify-content:center}#bar button{flex:1 1 0;max-width:200px;min-height:clamp(62px,11vmin,92px);border-radius:20px;background:#fff;box-shadow:0 5px 0 #0004;flex-direction:column;gap:1px;font-size:clamp(14px,2.7vmin,22px);line-height:1;padding:4px}#bar svg{width:clamp(26px,5vmin,42px);height:clamp(26px,5vmin,42px)}#bar .on{background:var(--signal);outline:5px solid #fff}#bar #drive{background:#38a04e;color:#fff;flex-grow:1.5;max-width:270px}.dim{opacity:.45}#tray{display:flex;gap:8px;justify-content:center;align-items:stretch}#tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:none}#tabs button{min-height:46px;padding:0 12px;border-radius:14px;background:#6b4a5c;color:#fff;font-size:clamp(15px,2.5vmin,20px)}#tabs .on{background:var(--signal);color:var(--ink)}#picks{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;flex:1;max-width:900px}#picks button{flex-direction:column;gap:0;background:#f7ead6;border-radius:14px;min-height:88px;min-width:0;font-size:clamp(12px,2vmin,17px);line-height:1;padding:2px 1px 5px}#picks img{width:min(100%,74px);height:auto;pointer-events:none}#picks .on{background:var(--signal);outline:4px solid #fff}#hint{position:fixed;left:50%;top:38%;translate:-50% -50%;pointer-events:none;text-align:center;color:#fff;font-size:clamp(24px,6vmin,48px);text-shadow:0 3px 8px #000}#list{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:center;overflow:auto}#list>div{display:grid;gap:10px;padding:12px;width:min(100%,1080px)}#list h2{margin:0;font-size:clamp(20px,4vmin,32px)}.rows{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.rows button{flex-direction:column;gap:2px;background:#f7ead6;color:var(--ink);border-radius:16px;padding:6px 4px;font-size:clamp(14px,2.4vmin,20px);line-height:1.05;min-width:0}.rows canvas{width:100%;border-radius:10px}.rows .on{outline:5px solid var(--signal)}#lb{display:flex;gap:10px;justify-content:center}#lb button{min-height:56px;padding:0 24px;border-radius:18px;background:var(--signal);font-size:22px}#lb #fresh{background:#fff}@media (max-width:620px){#picks{grid-template-columns:repeat(4,1fr)}#tray{flex-direction:column}#tabs{grid-template-columns:repeat(4,1fr)}#tabs button{padding:0 4px}#picks button{min-height:74px}#picks img{width:54px}.rows{grid-template-columns:repeat(3,1fr)}#bar{gap:6px}#bar button{border-radius:16px}}@media (max-height:480px){#tray{gap:6px}#picks button{min-height:62px}#picks img{width:42px}#tabs button{min-height:46px}#bar button{flex-direction:row;min-height:50px;gap:5px}#tools{padding:5px 8px 6px;gap:5px}#bar svg{width:24px;height:24px}#list>div{gap:6px;padding:8px}.rows canvas{max-width:92px}#lb button{min-height:46px}}#list{place-items:safe center}#lb{flex-wrap:wrap;position:sticky;bottom:0;padding:8px 0;margin:0 -12px;background:#2a1520}#list{overscroll-behavior:contain}#lb #older{background:#fff}#picks button{font-size:clamp(12px,1.7vw,17px)}#list #lb button{color:var(--ink)}#side{display:flex;gap:7px;margin-left:auto}#top #side .tb{width:clamp(50px,9vmin,74px);min-height:50px;padding:3px 2px;flex-direction:column;gap:0;font-size:clamp(12px,2vmin,16px);line-height:1}#side .tb svg{width:24px;height:24px}#side #roll{background:#ffb3a6}#side #roll.go{background:#8fe0a0}#top #tip.gone{visibility:hidden}#top #tip{margin:0 auto}#job{position:fixed;left:10px;top:70px;z-index:2;min-height:56px;padding:3px 8px;border-radius:18px;background:#fff6d2;border:4px solid var(--ink);gap:3px}#job.carry{background:#d9f7dd}#job img{width:46px;height:46px}#job b{font-size:34px;width:34px;text-align:center;color:#2f8f4a}#job svg{width:22px;height:22px;fill:#2f8f4a}#job.low{top:122px}#rugs{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:safe center;overflow:auto;overscroll-behavior:contain}#rugs>div{display:grid;gap:12px;padding:12px;width:min(100%,900px)}#rugs h2{margin:0;font-size:clamp(20px,4vmin,32px)}#lb2{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}#lb2 button{min-height:56px;padding:0 22px;border-radius:18px;background:#fff;color:var(--ink);font-size:20px}#lb2 #rshut{background:var(--signal)}#tabs .more{background:#38a04e}#tabs i{font-style:normal;opacity:.8;font-size:.8em}#fork .way{box-shadow:0 0 0 7px var(--signal),0 7px 0 #0004;animation:h2 .6s infinite alternate}@keyframes h2{to{scale:1.08}}#list h2{color:#fff}@media (max-width:620px){#top #tip{position:fixed;left:50%;translate:-50% 0;top:70px;width:max-content;max-width:88vw}#top #side{gap:5px}#side .tb{width:50px}#tabs{grid-template-columns:repeat(3,1fr)}#tray[data-n="2"] #tabs{grid-template-columns:repeat(3,1fr)}#bar button{font-size:12.5px;padding:3px 0}#rugs .rows{grid-template-columns:repeat(3,1fr)}}@media (min-width:621px){#tabs{grid-template-columns:1fr 1fr;align-content:center}}@media (max-height:480px){#bar button{font-size:14px}#side .tb{min-height:46px}#job{top:64px;min-height:48px}#job img{width:36px;height:36px}#lb2 button{min-height:46px}#rugs>div{gap:6px;padding:6px}#rugs .rows canvas{max-width:76px;height:34px}#rugs .rows button{padding:4px}}#top #side #lands{width:clamp(60px,10.5vmin,86px)}@media (max-width:620px){#job,#job.low{top:122px}}@media (max-height:480px) and (min-width:621px){#tray{flex-direction:column;gap:5px}#tabs,#tray[data-n="2"] #tabs{display:flex;justify-content:center}#tabs button{flex:0 1 128px}#picks{width:100%;margin:0 auto;flex:none}#picks button{min-height:52px;flex-direction:row;gap:4px;padding:2px 4px;font-size:12px}#picks img{width:32px;height:32px}#picks button{gap:2px;padding:2px}}@media (min-width:561px){#say{top:72px;bottom:auto}}@media (prefers-reduced-motion:reduce){#fork .way{animation:none}}#goals{position:fixed;left:50%;top:9px;translate:-50% 0;z-index:3;display:flex;gap:6px;pointer-events:none}#goals[hidden]{display:none}#goals div{box-sizing:border-box;height:clamp(50px,9vmin,72px);padding:2px 6px;border-radius:15px;background:#fff6e4e8;border:3px solid #2a152055;display:flex;align-items:center;gap:4px}#goals .on{border-color:var(--signal);background:#fff}#goals .ok{background:#c9f2ce;border-color:#38a04e}#goals img{width:clamp(36px,6.6vmin,56px);aspect-ratio:1}#goals i{display:grid;grid-template-columns:1fr 1fr;gap:3px}#goals b{width:9px;height:9px;border-radius:5px;background:#2a152033}#goals b.y{background:#38a04e}#top.lv #tip{visibility:hidden}#pickp,#levels,#won,#again{position:fixed;inset:0;z-index:5;display:grid;overflow:auto;background:#d9a35a;overscroll-behavior:contain}#pickp[hidden],#levels[hidden],#won[hidden],#again[hidden]{display:none}#pickp{grid-template-rows:auto 1fr;background:#e0ab63}.ph{display:flex;gap:9px;align-items:center;padding:10px}.ph h2{margin:0 0 0 8px;color:#2a1520;font-size:clamp(24px,5vmin,40px)}.ph button{width:52px;height:52px;border-radius:16px;background:var(--signal);display:grid;place-content:center;box-shadow:0 4px 0 #0003}#pback{background:#7a1830;color:#fff}.ph svg{width:30px;height:30px}.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,3vmin,28px);padding:6px clamp(12px,4vmin,40px) clamp(16px,4vmin,40px);max-width:1180px;width:100%;margin:auto;box-sizing:border-box}.two button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:14px;min-height:min(62vh,460px);border-radius:30px;background:#fff6e4;box-shadow:0 7px 0 #0003;color:#2a1520}.two b{font-size:clamp(24px,5.4vmin,44px);line-height:1.05}.two small{font-size:clamp(16px,2.8vmin,22px);font-weight:600}#pl{background:#ffd23f}#pl div{display:flex;align-items:end;justify-content:center;width:100%}#pl img{width:min(48%,34vh)}#pf canvas{width:min(78%,46vh);border-radius:18px}#levels,#again{background:#2a1520ee;place-items:safe center}#levels>div{width:min(1100px,100%);box-sizing:border-box;padding:12px}#levels h2,#again h2{color:#fff;margin:2px 0 10px;font-size:clamp(24px,4.6vmin,36px)}#lrow button{position:relative;overflow:hidden}#lrow canvas{width:100%;height:clamp(54px,11vmin,84px)}#lrow img{position:absolute;left:50%;top:2px;translate:-50% 0;height:clamp(56px,11.5vmin,88px)}#lrow i{display:flex;gap:2px;height:20px}#lrow svg{width:20px;height:20px;fill:#2a152030}#lrow .y svg{fill:#f2a900}#lrow u{text-decoration:none}#lrow .shut canvas,#lrow .shut img{filter:grayscale(1) opacity(.45)}#lrow .shut svg{fill:#2a1520}#lrow .no{animation:nope .4s}@keyframes nope{25%{translate:-7px 0}75%{translate:7px 0}}.lb{display:flex;gap:10px;justify-content:center;padding:12px 0 4px;position:sticky;bottom:0}.lb button{min-height:54px;padding:0 26px;border-radius:18px;background:#fff;color:#2a1520;font-size:clamp(17px,3vmin,24px);box-shadow:0 4px 0 #0003}#lshut{background:var(--signal)}#won{background:#2a1520b0;place-items:safe center}#won>div,#again>div{background:#fff6e4;border-radius:30px;padding:clamp(14px,3vmin,28px);display:grid;gap:10px;justify-items:stretch;width:min(460px,92vw);box-sizing:border-box;text-align:center}#won h2,#again h2{color:#2a1520;margin:0;font-size:clamp(24px,5vmin,36px);line-height:1.1}#ws{list-style:none;margin:0;padding:0;display:grid;gap:5px;text-align:left}#ws li{display:flex;align-items:center;gap:10px;font-size:clamp(17px,3vmin,22px);color:#2a152099}#ws .yes{color:#2a1520}#ws svg{width:34px;height:34px;fill:#2a152026;flex:none}#ws .yes svg{fill:#f2a900}#won button,#again button{min-height:56px;border-radius:18px;background:#fff;color:#2a1520;font-size:clamp(18px,3.2vmin,24px);box-shadow:0 4px 0 #0003;display:flex;align-items:center;justify-content:center;gap:12px;padding:6px 14px}#wn,#again #avisit{background:#38a04e!important;color:#fff!important}#wn canvas{width:86px;height:44px;border-radius:10px}#won [hidden]{display:none!important}@media (max-width:620px){#goals{top:68px;left:auto;right:8px;translate:0;gap:4px}#goals div{height:46px;padding:1px 3px;border-width:2px;gap:2px}#goals img{width:32px}#goals b{width:6px;height:6px}#goals i{gap:2px;grid-template-columns:1fr}#top.lv~#job{top:68px;min-height:46px;padding:1px 4px;border-width:3px;gap:1px}#top.lv~#job img{width:36px;height:36px}#top.lv~#job svg{width:16px}}@media (orientation:portrait){.two{grid-template-columns:1fr;grid-template-rows:1fr 1fr}.two button{min-height:220px}#pl img{width:min(44%,24vh)}#pf canvas{width:min(66%,34vh)}}@media (max-height:480px){#goals div{height:46px}#goals img{width:34px}.two button{min-height:0}.ph{padding:6px 10px}#won h2{font-size:22px}#ws li{font-size:16px}#ws svg{width:26px;height:26px}#won button{min-height:48px}}@media (prefers-reduced-motion:reduce){#lrow .no{animation:none}}',v2='<canvas id="c" aria-label="The rug to build on"></canvas><canvas id="over"></canvas><div id="top"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="tip"></div><div id="side"><button class="tb" id="roll"></button><button class="tb dim" id="undo"><svg viewBox="0 0 24 24" ><path d="M8 4 2 10l6 6v-4h6a4 4 0 0 1 0 8H9v3h5a7 7 0 0 0 0-14H8z"/></svg>Undo</button><button class="tb" id="rugb"><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm3 3v8h12V8zm6 1.500 1 1.800 2 .2-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L9 11.500l2-.2z"/></svg>Rug</button><button class="tb" id="lands"><svg viewBox="0 0 24 24" ><path d="M3 4h8v7H3zM13 4h8v7h-8zM3 13h8v7H3zM13 13h8v7h-8z"/></svg>Railways</button></div></div><button id="job" hidden><img id="jf" alt=""><b id="jp">+</b><svg viewBox="0 0 24 24"><path d="M3 9.500h10V4l8 8-8 8v-5.500H3z"/></svg><img id="jt" alt=""></button><div id="edit"><div id="hint" hidden>Draw a track!</div><div id="tools"><div id="tray" hidden><div id="tabs"></div><div id="picks"></div></div><div id="bar"><button id="draw"><svg viewBox="0 0 24 24" ><path d="M3 21c5-1 3-7 7-8s4 5 8 2" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="m14 9 6-6 2 2-6 6-3 1z"/></svg>Track</button><button id="river"><svg viewBox="0 0 24 24"><path d="M2 8c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 14c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 20c3-3 5 0 7 0s4-3 7 0 4 1 6 0" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>River</button><button id="trains"><svg viewBox="0 0 24 24"><path d="M3 4h8v5h5V5h3v4a3 3 0 0 1 3 3v4H3zM5 6v3h4V6z"/><circle cx="7" cy="18.500" r="2.500"/><circle cx="17" cy="18.500" r="2.500"/></svg>Trains</button><button id="toys"><svg viewBox="0 0 24 24" ><path d="M4 20V11l5-4 5 4v9zM16 20v-6h2.500v6zM17.200 5a4 4 0 0 1 3.300 6.500 4 4 0 0 1-6-1.500z"/></svg>Toys</button><button id="rub"><svg viewBox="0 0 24 24" ><path d="m9 20-6-6L14 3l7 7-10 10zM8 11l6 6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/></svg>Rub out</button><button id="drive"><svg viewBox="0 0 24 24" ><path d="M7 4v16l13-8z"/></svg>Drive it!</button></div></div></div><div id="ride" hidden><div class="pill" id="stars"><svg viewBox="0 0 24 24" ><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg><span></span></div><button class="pill" id="view"></button><div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="M"><svg viewBox="0 0 24 24"><path d="m12 2 8 8h-5v12H9V10H4z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div><div id="bot"><div><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><button class="rb" id="turn"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.700 5.800l-2.900.8A5 5 0 0 0 8.300 8.700L11 11.500H3V3.500l3.200 3.200A8 8 0 0 1 12 4zM4.300 14.200l2.900-.8a5 5 0 0 0 8.500 1.900L13 12.500h8v8l-3.200-3.200A8 8 0 0 1 4.300 14.200z"/></svg>Turn</button></div><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div></div><div id="say" role="status" hidden></div><div id="list" hidden><div><h2>My railways</h2><div class="rows" id="mine"></div><h2>Ready-made</h2><div class="rows" id="ready"></div><h2 id="oldh">More of my railways</h2><div class="rows" id="olds"></div><div id="lb"><button id="fresh">Start fresh</button><button id="shut">Close</button></div></div></div><div id="rugs" hidden><div><h2>Pick a rug</h2><div class="rows" id="rugrow"></div><div id="lb2"><button id="wide"></button><button id="black"></button><button id="rshut">Close</button></div></div></div><div id="goals" hidden></div><div id="pickp" hidden><div class="ph"><button id="pback" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="phome" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button><h2>Build a track</h2></div><div class="two"><button id="pl"></button><button id="pf"></button></div></div><div id="levels" hidden><div><h2>Levels</h2><div class="rows" id="lrow"></div><div class="lb"><button id="lfree">Build anything</button><button id="lshut">Close</button></div></div></div><div id="won" hidden><div><h2 id="wh"></h2><ul id="ws"></ul><button id="wn"></button><button id="wstay">Stay on this rug</button></div></div><div id="again" hidden><div><h2 id="ah"></h2><button id="avisit">Visit</button><button id="anew">Play it again</button><button id="ano">Close</button></div></div>',Hr=null;function y2(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+_2+"</style>"+v2;let s={host:e},r=b=>n.getElementById(b),a=(b=0,z=0,F=0)=>new it(b,z,F),l=7,c=()=>(l=l*16807%2147483647)/2147483647,h=new URLSearchParams(t.test||""),p=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,x=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,g=!1,d=(b,...z)=>{try{return t[b]?.(...z)}catch(F){console.warn("builder",b,F)}},y=b=>d("talk",b),C;try{C=new Kh({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}C.shadowMap.enabled=!0,C.shadowMap.type=Ur,C.toneMapping=cl,C.toneMappingExposure=.86;let v=Math.min(devicePixelRatio||1,x?1.25:1.75);h.has("lo")&&(v=.3),C.setPixelRatio(v);let _=new er,T=new ei(42,1,.4,1500);{let b=new Xa(C);_.environment=b.fromScene(new eu,.04).texture,_.environmentIntensity=.5,b.dispose()}function N(b,z,F,W){let lt=document.createElement("canvas");lt.width=b,lt.height=z,F(lt.getContext("2d"),b,z);let gt=new La(lt);return gt.colorSpace=ti,gt.anisotropy=4,W&&(gt.wrapS=gt.wrapT=Lr,gt.repeat.set(...W)),gt}let I=(b,z,F)=>(W,lt,gt)=>{W.fillStyle=b,W.fillRect(0,0,lt,gt);for(let V=0;V<F;V++){let j=c()*gt,ot=2+c()*7,Tt=c()*6;W.strokeStyle=z,W.globalAlpha=.05+c()*.17,W.lineWidth=.6+c()*2.2,W.beginPath();for(let Dt=0;Dt<=lt;Dt+=16)W.lineTo(Dt,j+Math.sin(Dt/lt*Math.PI*2+Tt)*ot);W.stroke()}W.globalAlpha=1},X=N(512,256,I("#e8c08a","#8d5a28",150),[1,1]);_.background=N(1024,512,(b,z,F)=>{let W=b.createLinearGradient(0,0,0,F);W.addColorStop(0,"#fff0d6"),W.addColorStop(.5,"#eebf8c"),W.addColorStop(1,"#96603a"),b.fillStyle=W,b.fillRect(0,0,z,F),b.filter="blur(16px)";for(let[lt,gt,V,j,ot]of[[120,70,130,150,"#fffbe9"],[270,70,130,150,"#fffbe9"],[470,130,90,170,"#c4653f"],[570,90,120,210,"#7d9fae"],[720,60,150,170,"#fffbe9"],[900,120,80,190,"#d9a441"]])b.fillStyle=ot,b.fillRect(lt,gt,V,j)}),_.background.mapping=Ga,_.backgroundBlurriness=.12,_.fog=new Uo("#e9bd8c",90,330);let B=new Oa("#ffe9c4",3.3);B.castShadow=!0,B.shadow.mapSize.set(2048,2048),B.shadow.bias=-4e-4,B.shadow.normalBias=.05,Object.assign(B.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:140}),_.add(B,B.target,new il("#fff6e6","#8d6a44",.3)),B.intensity=3.2,B.shadow.mapSize.set(x?1536:2560,x?1536:2560),B.shadow.normalBias=.09;let S=new Sn({vertexColors:!0,roughness:.36,metalness:0}),D=new Sn({color:"#f2b632",roughness:.24,metalness:.75}),at=new un,J=new Ti,st=new Fi;function u(b,z,F=0,W=0,lt=0,gt=0,V=0,j=0,ot=1,Tt=ot,Dt=ot){let Lt=b.index?b.toNonIndexed():b.clone();Lt.applyMatrix4(at.compose(a(F,W,lt),J.setFromEuler(st.set(gt,V,j)),a(ot,Tt,Dt)));let $t=new ke(z),Me=Lt.attributes.position.count,$=new Float32Array(Me*3);for(let Xt=0;Xt<Me;Xt++)$t.toArray($,Xt*3);Lt.setAttribute("color",new Jn($,3));for(let Xt in Lt.attributes)["position","normal","color"].includes(Xt)||Lt.deleteAttribute(Xt);return Lt}function _t(b,z=S){let F=new sn(Za(b),z);return F.castShadow=F.receiveShadow=!0,F}let R=(b,z,F,W=.12)=>new tu(b,z,F,1,Math.min(W,b/2.1,z/2.1,F/2.1)),U=(b,z,F,W=20)=>new cs(b,z,F,W),Z=(b,z=16)=>(x&&(z=Math.min(z,12)),new Ns(b,z,Math.ceil(z*.7))),q=Math.PI/2,Bt=(b,z,F)=>{let W=new qi([[-z/2,0],[z/2,0],[z/2,.18],[0,F],[-z/2,.18]].map(gt=>new Gt(...gt))),lt=new hs(W,{depth:b,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return lt.translate(0,0,-b/2),lt.rotateY(q),lt},yt=(b,z,F=.24)=>[u(Z(.085,10),"#1a1210",F,b,z),u(Z(.085,10),"#1a1210",-F,b,z)],Mt=.5,At=.78,me=_,Ce=[[-1.3,.02],[-1.3,Mt-.07],[-1.23,Mt],[-At-.2,Mt],[-At-.17,Mt-.16],[-At+.17,Mt-.16],[-At+.2,Mt],[At-.2,Mt],[At-.17,Mt-.16],[At+.17,Mt-.16],[At+.2,Mt],[1.23,Mt],[1.3,Mt-.07],[1.3,.02]],Et=[[-1.3,.02],[-1.3,Mt-.07],[-1.23,Mt],[1.23,Mt],[1.3,Mt-.07],[1.3,.02]],ae=new Sn({map:X,roughness:.5,side:Kn}),ge=new Sn({color:"#8a5c2c",roughness:.7,side:Kn}),Le=new Sn({color:"#d9432f",roughness:.36,side:Kn});function oe(b,z,F=!0){let W=[],lt=[],gt=[],V=z.length,j=(Tt,Dt)=>[Tt.p.x+Tt.s.x*Dt[0],Tt.p.y+Dt[1],Tt.p.z+Tt.s.z*Dt[0]];for(let Tt=0;Tt<(F?V:V-1);Tt++){let Dt=z[Tt],Lt=z[(Tt+1)%V],$t=W.length/3;b.forEach(Me=>{W.push(...j(Me,Dt),...j(Me,Lt));let $=(Math.abs(Me.t.x)>.7?Me.p.x:Me.p.z)/9;lt.push($,Dt[0]*.22+Dt[1]*.2,$,Lt[0]*.22+Lt[1]*.2)});for(let Me=0;Me<b.length-1;Me++,$t+=2)gt.push($t,$t+2,$t+1,$t+1,$t+2,$t+3)}let ot=new Dn;return ot.setAttribute("position",new on(W,3)),ot.setAttribute("uv",new on(lt,2)),ot.setIndex(gt),ot.computeVertexNormals(),ot}let fe=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],xn=["red","blue","yellow","purple","orange","white","black"],Ie=(b,z,F,W=1)=>[u(U(.26*W,.34*W,1.5*W,10),"#9a6435",z,.75*W,F),u(Z(1.35*W,12),b,z,2.5*W,F),u(Z(.85*W,10),b,z+.75*W,2*W,F+.3*W),u(Z(.8*W,10),b,z-.7*W,2.1*W,F-.2*W)],Ve=(b,z,F,W=1)=>[u(U(.07*W,.07*W,1*W,6),"#3f8a3a",z,.5*W,F),...[0,1,2,3,4].map(lt=>u(Z(.24*W,8),b,z+Math.cos(lt*1.257)*.3*W,1.05*W,F+Math.sin(lt*1.257)*.3*W,0,0,0,1,.6,1)),u(Z(.2*W,8),"#ffd23f",z,1.12*W,F)],qe=(b,z,F,W)=>[u(U(.2,.32,F,8),"#a87442",b,F/2,z,0,0,.06),...[0,1,2,3,4,5].map(lt=>u(Z(1,8),lt%2?W:"#4da24a",b+Math.cos(lt*1.047)*1.15,F-.12,z+Math.sin(lt*1.047)*1.15,0,-lt*1.047,-.38,1.3,.16,.42)),u(Z(.3,8),"#7a4a22",b,F-.25,z)],It=(b,z,F=3.6,W=2.6)=>[u(R(F,W,3),b,0,W/2,0),u(Bt(F+.7,3.9,1.7),z,0,W,0),u(R(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),u(R(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),u(R(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],Wt={tree:()=>[...Ie("#5ba33f",-1.1,.4,1.15),...Ie("#6fb04a",1.6,-1,.9),...Ie("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([b,z,F])=>[u(U(.28*F,.34*F,F,8),"#9a6435",b,.5*F,z),u(new Ci(1.45*F,1.9*F,14),"#2f7a3f",b,1.7*F,z),u(new Ci(1.1*F,1.7*F,14),"#3a8c4a",b,2.8*F,z)]),jungle:()=>[...qe(-1.2,.2,4.4,"#2f8a3c"),...qe(1.5,-1,3.4,"#3b9a45"),u(Z(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...qe(0,0,4.9,"#58b04a"),u(Z(.26,8),"#8a5a2c",.35,4.5,.2),u(Z(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([b,z,F])=>Ve(F,b,z,1.15)),bloom:()=>[...Ve("#ff5fa2",-1,.2,2.3),...Ve("#f2902f",1.5,-.7,1.8),...Ve("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([b,z,F])=>[u(U(.35*F,.5*F,1.4*F,12),"#f6ecd8",b,.7*F,z),u(new Ns(1.15*F,16,8,0,Math.PI*2,0,q),"#d9322a",b,1.3*F,z),...[0,1,2,3].map(W=>u(Z(.2*F,8),"#ffffff",b+Math.cos(W*1.57+.4)*.72*F,2.05*F,z+Math.sin(W*1.57+.4)*.72*F))]),house:()=>It("#f7e3b0","#c33a2a"),barn:()=>[...It("#c8372b","#7a4a35",4.6,3),u(R(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...It("#a9d3e8","#2f77b8"),u(R(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[u(U(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),u(new Ci(2,1.9,8),"#d9432f",0,7.1,0),u(R(1.1,1.8,.3),"#2f77b8",0,.9,2),u(U(.5,.5,.4),"#f2b632",0,5.7,1.6,q)],boat:()=>[u(R(1.7,.7,3.4,.3),"#d9432f",0,.5,0),u(R(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),u(U(.08,.08,3.6,8),"#9a6435",0,2.5,.2),u(new Ci(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[u(R(1.6,1.6,1.6),"#d9432f",-.9,.8,0),u(R(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),u(R(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),u(new Ci(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Jt=Za([u(U(.5,.5,.26,24),"#23262b",0,0,0,0,0,q),u(U(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,q),u(U(.13,.13,.36,12),"#23262b",0,0,0,0,0,q),u(R(.33,.65,.14,.02),"#23262b"),u(R(.33,.14,.65,.02),"#23262b")]),se=b=>u(U(.2,.2,.3,10),"#c9ccd1",0,.62,b,q),ne=(b,z)=>[u(R(1.8,.36,z,.12),"#23262b",0,.75,0),u(R(1.95,.3,z,.1),b,0,1.05,0),u(R(.18,.75,z,.07),b,.9,1.45,0),u(R(.18,.75,z,.07),b,-.9,1.45,0),u(R(1.95,.75,.18,.07),b,0,1.45,z/2-.09),u(R(1.95,.75,.18,.07),b,0,1.45,-z/2+.09),se(z/2+.05),se(-z/2-.05)],Oe=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],ve=(b,z=11,F=.42)=>[...Array(z)].map((W,lt)=>u(Z(F,8),Array.isArray(b)?b[lt%b.length]:b,Math.sin(lt*2.4)*.5,1.45+lt%3*.17,(lt/(z-1)-.5)*2.5)),We={0:b=>[...Ft(1).map(z=>z.clone().translate(0,.95,.75)),...Ft(2).map(z=>z.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(b=>[u(U(.26,.26,2.9,14),"#9a6435",b[0],b[1],0,q),u(U(.21,.21,2.94,14),"#ecc78f",b[0],b[1],0,q)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([b,z,F,W])=>[u(R(.95,.95,.95),W,b,z,F,0,.2),u(R(1,.98,.22,.03),"#ffd23f",b,z,F,0,.2),u(Z(.18,8),"#ffd23f",b+.12,z+.55,F),u(Z(.18,8),"#ffd23f",b-.12,z+.55,F)]),3:()=>[0,1,2,3,4].flatMap(b=>[u(U(.025,.025,2,4),"#7a5a40",Math.sin(b*2.5)*.35,2.3,(b-2)*.5),u(Z(.55,12),Oe[b],Math.sin(b*2.5)*.5,3.5+b%2*.55,(b-2)*.62,0,0,0,1,1.18,1)]),4:()=>ve("#22252b"),6:()=>[-.95,0,.95].flatMap(b=>[u(Z(.42,10),"#ffd23f",0,1.6,b,0,0,0,1,.85,1.25),u(Z(.3,10),"#ffd23f",0,2.12,b+.25),u(new Ci(.13,.3,8),"#f2902f",0,2.08,b+.62,q),...yt(2.2,b+.5,.13)]),7:()=>ve(Oe,13,.36),8:()=>ve("#f2b632"),9:()=>[u(R(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),u(new _i(.42,.17,8,18),"#e2382c",.1,1.88,.6,q),u(Z(.35,10),"#ffd23f",-.25,1.95,-.75)]},Ke=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function je(b,z){let F=new ni,W=_t(b);F.add(W),F.userData={body:W,half:z},F.wheels=[];for(let lt of[z*.6,-z*.6])for(let gt of[-At,At]){let V=new sn(Jt,S);V.castShadow=!0,V.position.set(gt,.4,lt),F.add(V),F.wheels.push(V)}return me.add(F),F}function et(b){let z=b===fe[6]?"#d3203a":"#23262b",F=je([u(R(1.75,.42,4.5,.14),z,0,.75,0),u(U(.86,.86,2.7,32),b,0,1.72,.55,q),u(U(.9,.9,.5,32),"#23262b",0,1.72,1.85,q),u(U(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,q),u(R(1.8,.32,.4,.1),b,0,.72,2.25),u(R(1.85,2,1.5,.14),b,0,1.9,-1.35),u(R(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),u(R(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),u(U(.36,.26,.95,22),"#23262b",0,2.85,1.55),u(Z(.13,10),"#1a1210",.27,1.88,2.17),u(Z(.13,10),"#1a1210",-.27,1.88,2.17),u(new _i(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),se(-2.35)],2.25),W=new sn(Za([u(new _i(.87,.07,8,30),"#fff",0,1.72,1.55),u(new _i(.87,.07,8,30),"#fff",0,1.72,-.3),u(new _i(.7,.07,8,28),"#fff",0,1.72,2.12),u(Z(.4),"#fff",0,2.55,.5),u(new _i(.36,.06,8,22),"#fff",0,3.3,1.55,q)]),D);return W.castShadow=!0,F.add(W),F}let En=()=>[0,1,2,3].flatMap(b=>[u(R(.24,4,.16,.05),"#9a6435",Math.sin(b*q)*2,Math.cos(b*q)*2,0,0,0,-b*q),u(R(1,2.9,.08,.03),b%2?"#ffffff":"#f2b632",Math.sin(b*q)*2.35+Math.cos(b*q)*.52,Math.cos(b*q)*2.35-Math.sin(b*q)*.52,.02,0,0,-b*q)]).concat(u(Z(.38),"#d9432f",0,0,.15)),Ee=(b,z,F=16)=>new Ci(b,z,F),Fe=(b,z,F=Math.PI*2)=>new _i(b,z,10,24,F),Yt=(b,z=0)=>new tl(b,z),He={lighthouse:()=>[u(U(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(b=>u(U(1.5-b*.14,1.64-b*.14,1.5,24),b%2?"#ffffff":"#d9322a",0,1.6+b*1.5,0)),u(U(1.35,1.35,.3,24),"#33373f",0,8.5,0),u(U(.75,.75,1.3,16),"#ffe27a",0,9.3,0),u(Ee(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(b=4)=>[u(U(.62,.7,b,14),"#3f9a4c",0,b/2,0),u(Z(.62,12),"#3f9a4c",0,b,0),...[[1,.45],[-1,.62]].flatMap(([z,F])=>[u(U(.36,.36,1.3,10),"#3f9a4c",z*.95,b*F,0,0,0,q),u(U(.36,.36,1.6,10),"#46a854",z*1.5,b*F+.75,0),u(Z(.36,10),"#46a854",z*1.5,b*F+1.55,0)]),u(Z(.32,8),"#f06aa0",.1,b+.62,0)],snowman:()=>[u(Z(1.5),"#ffffff",0,1.3,0),u(Z(1.1),"#ffffff",0,3.2,0),u(Z(.8),"#ffffff",0,4.7,0),u(Ee(.17,.8,10),"#f2802f",0,4.7,1.05,q),u(Fe(.78,.2),"#d9322a",0,4.02,0,q),u(R(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),u(U(.95,.95,.14,20),"#22262e",0,5.32,0),u(U(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(b=>u(Z(.13,8),"#22262e",0,b,1.05)),...yt(4.95,.68,.27).map(b=>b)],rocket:()=>[u(U(1.35,1.1,5,24),"#ffffff",0,3.9,0),u(Ee(1.35,2.4,24),"#d9322a",0,7.6,0),u(Fe(.62,.16),"#2f77b8",0,4.8,1.28),u(Z(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),u(U(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(b=>u(R(.3,2.4,1.7,.1),"#2f77b8",Math.sin(b*q+.78)*1.55,1.6,Math.cos(b*q+.78)*1.55,0,b*q+.78)),u(U(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(b=1.6)=>[u(Fe(b,.38),"#8f929c",0,.12,0,q),u(U(b,b,.1,24),"#72757f",0,.08,0)],volcano:()=>[u(new cs(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),u(U(1.15,1.3,.5,12),"#e2401f",0,5.6,0),u(Z(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([b,z])=>u(R(.7,z*2.4,.4,.15),"#f0561f",Math.sin(b)*(1.6+z*.55),5-z*1.2,Math.cos(b)*(1.6+z*.55),-.5*Math.cos(b),0,.5*Math.sin(b))),...[0,1,2].map(b=>u(Z(.8+b*.25,10),"#d8d3d0",.3+b*.6,7.2+b*1.1,-b*.3))],dino:(b="#55b04a",z="#f2d35a")=>[u(Z(1.7),b,0,2.5,0,0,0,0,.95,1,1.5),u(U(.6,1,3.2,14),b,0,4.4,2.6,.5),u(Z(1.05),b,0,6.1,3.5,0,0,0,.9,.85,1.25),u(Ee(.8,3.6,14),b,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(F=>u(U(.52,.6,1.9,12),b,F[0],.95,F[1])),...[-2.6,-1.5,-.4,.7,1.7].map((F,W)=>u(Ee(.5,1.1,4),z,0,[2.9,4.1,4.45,4.4,4.7][W],F)),...[.5,-.5].flatMap(F=>[u(Z(.24,10),"#ffffff",F,6.5,4.1),u(Z(.14,8),"#1a1210",F*1.05,6.52,4.3)]),u(Fe(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(b="#ff5f9e",z="#ffffff",F=4)=>[u(U(.17,.17,F,10),"#ffffff",0,F/2,0),u(U(1.5,1.5,.6,30),b,0,F+1.2,0,q),u(Fe(1.02,.17),z,0,F+1.2,.25),u(Fe(.48,.17),z,0,F+1.2,.28),u(Fe(1.02,.17),z,0,F+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(b=>u(U(.34,.34,.85,14),b%2?"#ffffff":"#e02f45",0,.42+b*.85,0)),...[0,1,2,3,4].map(b=>u(U(.34,.34,.72,14),b%2?"#e02f45":"#ffffff",.85-Math.cos(b*.7+.3)*.85,4.3+Math.sin(b*.7+.3)*.95,0,0,0,-(b*.7+.3)))],cupcake:()=>[u(U(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),u(Z(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),u(Z(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),u(Z(.62),"#ffd0e2",0,3.35,0),u(Z(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((b,z)=>u(Z(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][z%3],Math.sin(z*2.4)*1.35,2.35+z%3*.12,Math.cos(z*2.4)*1.35))],coral:(b="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([z,F,W,lt])=>[u(U(.24,.36,W,10),b,z-lt*W*.4,W/2,F,0,0,lt),u(Z(.42,10),b,z-lt*W*.95,W,F)]).concat(u(Z(.9,10),b,0,.2,0,0,0,0,1.3,.5,1)),fish:(b="#ff9b2f",z="#ffffff")=>[u(Z(1),b,0,0,0,0,0,0,.55,.9,1.35),u(Z(.92),z,0,0,.25,0,0,0,.6,.97,.24),u(Z(.8),z,0,0,-.62,0,0,0,.56,.85,.2),u(Ee(.8,1.1,4),b,0,0,-1.65,q,0,0,.35,1,1),u(Ee(.45,.8,4),b,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(F=>[u(Z(.2,8),"#ffffff",F,.22,.92),u(Z(.12,8),"#1a1210",F*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(b=>[0,1,2].map(z=>u(Z(.42,8),b%2?"#2f9a5a":"#49b86c",Math.sin(b*1.9)*.8+Math.sin(z*1.6+b)*.25,.6+z*1.05,Math.cos(b*1.9)*.6,0,0,Math.sin(z*2+b)*.35,.55,1.7,.4))),tower:(b,z,F=2.6)=>[u(R(F,b,F,.12),z,0,b/2,0),u(R(F*.7,.5,F*.7,.1),"#5a6070",0,b+.2,0),...[...Array(Math.floor(b/1.25)-0)].flatMap((W,lt)=>[-1,0,1].flatMap(gt=>[u(R(.44,.6,.08,.02),(lt*3+gt*5+b|0)%4?"#ffe58a":"#9fdcf3",gt*F*.29,.95+lt*1.2,F/2+.01),u(R(.08,.6,.44,.02),(lt+gt+b|0)%3?"#ffe58a":"#9fdcf3",F/2+.01,.95+lt*1.2,gt*F*.29)])).filter((W,lt)=>!0)],lamp:()=>[u(U(.13,.2,4.2,10),"#22262e",0,2.1,0),u(Z(.55,12),"#fff0b0",0,4.5,0),u(Ee(.6,.45,12),"#22262e",0,5.05,0)],rock:(b="#c9773f")=>[u(Yt(1.5,1),b,0,.9,0,.3,.4,0,1.2,1,1),u(Yt(.9,1),b,1.6,.5,.7,.9,0,0)],mesa:()=>[u(U(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),u(U(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),u(U(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>Wt.palm(),boat:()=>Wt.boat(),moonball:()=>[u(Z(1.5,20),"#fff3c2",0,0,0),u(Z(.35,8),"#ead89a",.5,.5,1.2),u(Z(.25,8),"#ead89a",-.5,-.2,1.35)],car:(b="#ffd23f")=>[u(R(1.7,.8,3.4,.25),b,0,.75,0),u(R(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),u(R(1.52,.2,1.6,.08),b,0,1.9,-.1),...[-1,1].flatMap(z=>[-.8,.8].map(F=>u(U(.42,.42,.3,14),"#1d1e22",F,.42,z*1.05,0,0,q)))]},Te=(b,z,F,W,lt)=>{let gt=new qi;gt.absarc(0,0,z,F,W,!1),gt.absarc(0,0,b,W,F,!0);let V=new hs(gt,{depth:lt,bevelEnabled:!1,curveSegments:16});return V.rotateX(-q),V},De=(b,z,F)=>{let W=new qi;W.absarc(0,0,z,0,Math.PI,!1),W.absarc(0,0,b,Math.PI,0,!0);let lt=new hs(W,{depth:F,bevelEnabled:!1,curveSegments:20});return lt.translate(0,0,-F/2),lt};Object.assign(Wt,{turntable:()=>[u(U(4,4.15,.45,36),"#7f858c",0,.22,0),u(U(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((b,z)=>u(R(.7,.14,.9,.04),"#686e75",Math.cos(z*.5236)*3.5,.46,Math.sin(z*.5236)*3.5,0,-z*.5236+q)),u(R(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-At,At].map(b=>u(R(.32,.03,6,.01),"#a8763c",b,.69,0)),u(U(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),u(Z(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let b=q-.95,z=q+.95,F=5.4,W=[u(Te(3.2,8.6,b,z,3.6),"#c5bfb5",0,0,F),u(Te(2.9,5.1,b-.04,z+.04,.5),"#1f63c9",0,3.6,F),u(Te(4.8,7,b-.04,z+.04,.5),"#2f77d8",0,4.1,F),u(Te(6.7,8.9,b-.04,z+.04,.5),"#1f63c9",0,4.6,F)];for(let lt of[-1,0,1]){let gt=q+lt*.6;W.push(u(R(.3,2.7,1.7,.05),"#c8202c",Math.cos(gt)*3.15,1.4,F-Math.sin(gt)*3.15,0,gt),u(R(.36,.2,1.5,.03),"#f3e9dc",Math.cos(gt)*3.1,1.5,F-Math.sin(gt)*3.1,0,gt))}return W.map(lt=>(lt.rotateY(Math.PI),lt))},peak:()=>[u(new cs(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),u(new cs(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),u(Ee(1.62,3,10),"#ffffff",0,6.3,0),u(Yt(.8,0),"#8b9096",-2.6,1.6,2,.4),u(Yt(.6,0),"#8b9096",2.7,1.4,1.7,.9),u(Ee(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),u(Ee(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...yt(5.9,1.28,.32).slice(0,0)],crane:()=>[u(R(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(b=>[-1.7,1.7].map(z=>u(U(.34,.34,4.2,12),"#e3b57a",b,2.4,z))),u(R(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),u(R(2,2,2.2,.15),"#f5c518",0,5.9,0),u(R(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(b=>[u(R(.24,.24,7.4,.03),"#f5c518",b,7,3.4,-.22),u(R(.24,.24,7.4,.03),"#f5c518",b,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(b=>[-.5,.5].map(z=>u(R(.13,1.35,.13,.02),b%2?"#2b2c31":"#f5c518",z,6.9+b*.33,.7+b*1.4,b%2?.6:-.6))),u(U(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),u(Z(.42,12),"#d9322a",0,3.1,6.6),u(Fe(.42,.12),"#2b2c31",0,2.4,6.6)].map(b=>b.translate(0,0,-1.6)),rainbow:()=>[u(De(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),u(De(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),u(De(2.25,2.85,1.8),"#ffd45e",0,1.2,0),u(De(1.7,2.3,1.85),"#5fc36b",0,1.2,0),u(De(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(b=>[u(R(2.9,1.3,1.9,.15),"#e8c08a",b*2.55,.6,0),u(Z(.8,12),"#ffffff",b*3.4,1.5,.7),u(Z(.95,12),"#eaf6fd",b*2.5,1.6,.8),u(Z(.7,12),"#ffffff",b*1.7,1.4,.7)])],helipad:()=>[u(R(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(b=>u(U(.36,.36,2.4,12),"#e3b57a",b[0],1.2,b[1])),u(Fe(2.5,.16),"#ffffff",0,2.74,0,q,0,0,1,1,.35),...[-.8,.8].map(b=>u(R(.42,.06,2.6,.02),"#ffffff",b,2.78,0)),u(R(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(b=>[-3.4,3.4].map(z=>u(Z(.2,8),"#ffd23f",b,2.95,z)))],chopper:()=>[u(Z(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),u(Z(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),u(U(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,q),u(R(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),u(R(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),u(U(.14,.14,.8,10),"#23262b",0,3.3,.2),u(R(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),u(R(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+q),u(Z(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(b=>[u(U(.1,.1,3,8),"#c9ccd1",b,.2,.3,q),u(U(.08,.08,.8,8),"#c9ccd1",b*.9,.6,1),u(U(.08,.08,.8,8),"#c9ccd1",b*.9,.6,-.4)])],logs:()=>{let b=(z,F,W,lt,gt=.6,V=6)=>[u(U(gt,gt,V,14),lt,z,F,W,q),u(U(gt*.8,gt*.8,V+.05,14),"#e6b98a",z,F,W,q)];return[u(R(4.6,.4,5,.1),"#efcb95",0,.2,0),...b(-1.3,1,0,"#b06a3a"),...b(0,1,0,"#9c4f28"),...b(1.3,1,0,"#a85c30"),...b(-.65,2.05,0,"#9c4f28"),...b(.65,2.05,0,"#b06a3a"),...b(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(z=>[-1.6,1.6].map(F=>u(U(.18,.18,2.6,8),"#e3b57a",z,1.3,F)))]},dumper:()=>[u(R(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),u(R(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),u(R(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),u(R(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),u(R(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),u(R(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),u(R(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((b,z)=>u(Z(.55,8),z%2?"#9a7048":"#7a5636",Math.sin(z*2.4)*.7,1.85+z%3*.15,-1.1+Math.cos(z*2.4)*1)),...[-1.7,1.7].flatMap(b=>[-1.2,1.2].map(z=>u(U(.7,.7,.5,18),"#1d1e22",z,.7,b,0,0,q)))],blackbridge:()=>{let b=[u(R(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let z of[-1.5,1.5]){b.push(u(R(8.2,.4,.3,.03),"#202126",0,.8,z),u(R(5.4,.36,.3,.03),"#202126",0,4,z));for(let F of[-1,1])b.push(u(R(.3,3.6,.3,.03),"#202126",F*3.3,2.4,z,0,0,F*.42));for(let[F,W]of[[-1.8,.5],[0,-.5],[1.8,.5]])b.push(u(R(.2,3.7,.2,.02),"#202126",F,2.4,z,0,0,W))}for(let z of[-2.4,0,2.4])b.push(u(R(.25,.25,3.2,.03),"#202126",z,4,0));for(let z of[-3.4,3.4])b.push(u(R(.8,.9,3,.08),"#33353b",z,.45,0));return b},cactus:()=>[...He.cactus(4)],pond:()=>[u(U(3.3,3.4,.16,30),"#e3c587",0,.08,0),u(U(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([b,z,F])=>[u(U(F,F,.06,14),"#3f9a4c",b,.24,z)]),u(Z(.22,8),"#ff8fc0",1.2,.4,.8),u(Yt(.55),"#8f949c",2.6,.3,-1.5),u(Yt(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>He.rock("#9aa0a8"),volcano:()=>He.volcano(),coral:()=>[...He.coral("#f0567a"),...He.coral("#ff9b4f").map(b=>b.scale(.7,.7,.7).translate(2,0,1.2)),...He.weed().map(b=>b.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>He.tower(8.4,"#6f8fb5",3),lighthouse:()=>He.lighthouse(),snowman:()=>He.snowman(),rocket:()=>He.rocket(),lolly:()=>[...He.lolly(),...He.lolly("#5cb8ff","#ffffff",2.4).map(b=>b.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...He.cane(),...He.cane().map(b=>b.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>He.cupcake(),auto:()=>He.car("#e8433c"),lamp:()=>He.lamp(),castle:()=>[u(R(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(b=>[-1.7,1.7].flatMap(z=>[u(U(.85,.95,4.6,14),"#b7bbc8",b,2.3,z),u(Ee(1.15,1.9,14),"#7a3aa3",b,5.5,z)])),...[-1.6,-.55,.55,1.6].map(b=>u(R(.6,.6,3.7,.05),"#c9ccd6",b,3.2,0)),u(R(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),u(U(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),u(R(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[u(U(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),u(U(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),u(U(.35,.5,2,14),"#c5bfb5",0,1.6,0),u(U(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),u(Ee(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(b=>u(Z(.17,8),"#cdeefa",Math.cos(b*1.05)*1.5,2+b%2*.4,Math.sin(b*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(b=>[u(Fe(3,.14),"#e2382c",0,4.1,b),u(R(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,b*1.7,0,0,-.5),u(R(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,b*1.7,0,0,.5),...[0,1,2,3].map(z=>u(R(.12,6,.12,.02),"#ffd23f",0,4.1,b,0,0,z*Math.PI/4))]),u(U(.35,.35,2.2,14),"#2f77b8",0,4.1,0,q),...[...Array(8)].map((b,z)=>u(R(.95,.8,1,.18),Oe[z%5],Math.cos(z*.785)*3,4.1+Math.sin(z*.785)*3-.35,0)),u(R(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[u(U(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((b,z)=>u(R(1.05,2.42,.12,.02),"#e2382c",Math.sin(z*.785)*2.86,1.2,Math.cos(z*.785)*2.86,0,z*.785)),u(Ee(3.4,2.3,16),"#e2382c",0,3.5,0),u(Ee(1.5,1.05,16),"#ffd23f",0,4.3,0),u(U(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),u(R(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),u(R(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[u(Z(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),u(Fe(2.17,.16),"#ffd23f",0,6.4,0,q),u(Fe(1.8,.13),"#ffffff",0,7.7,0,q),u(Fe(1.8,.13),"#ffffff",0,5.1,0,q),u(R(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(b=>u(U(.035,.035,2.2,5),"#6b4a2a",b[0],3.4,b[1])),u(U(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[u(new Ns(2.9,20,10,0,Math.PI*2,0,q),"#cfe9f7",0,.2,0),u(Fe(2.9,.24),"#8d99a5",0,.25,0,q),u(R(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),u(R(.9,1.1,.12,.04),"#23303b",0,.7,3.42),u(U(.05,.05,1.5,6),"#8d99a5",0,3.6,0),u(Z(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[u(U(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),u(Ee(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),u(Ee(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),u(R(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),u(Z(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[u(U(1.6,1.9,.5,14),"#a87442",0,.25,0),u(Z(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((b,z)=>u(Z(.26,8),z%2?"#5fc36b":"#ff9b2f",...b))],chest:()=>[u(R(3,1.4,2,.12),"#9a5a2a",0,.7,0),u(U(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,q),...[-1,1].map(b=>u(R(.28,1.5,2.1,.04),"#f2b632",b,.75,0)),u(R(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((b,z)=>u(Z(.22,8),z%3?"#ffd23f":"#e2382c",-1.1+z*.27,1.55,.72))],rug:()=>[u(R(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),u(R(5.8,.13,5.8,.04),"#7d4137",0,.09,0),u(R(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([b,z,F])=>[...[0,1,2,3,4,5].map(W=>u(Z(.4,8),F,b+Math.cos(W*1.05)*.5,.18,z+Math.sin(W*1.05)*.5,0,0,0,1,.12,1)),u(Z(.25,8),"#b98a3c",b,.2,z,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(b=>[u(R(2.6,.4,6,.06),"#26272c",0,.22+b*.42,0,0,b*.5-.4),...[-At,At].map(z=>u(R(.18,.1,5.8,.02),"#8b9096",z*Math.cos(b*.5-.4),.46+b*.42,-z*Math.sin(b*.5-.4),0,b*.5-.4))])}),Object.assign(We,{5:b=>[u(R(1.9,1.35,3.3,.12),"#fff2c2",0,1.85,0),u(R(2.1,.3,3.6,.12),b,0,2.65,0),...[-1,1].flatMap(z=>[-1,0,1].map(F=>u(R(.08,.6,.65,.03),"#9fdcf3",z*.95,1.95,F)))],10:()=>[u(U(.5,.5,2,16),"#ffffff",0,1.9,-.2,q),u(Ee(.5,.9,16),"#e2382c",0,1.9,1.25,q),...[0,1,2,3].map(b=>u(R(.12,.6,.6,.03),"#2f77b8",Math.sin(b*q)*.55,1.9+Math.cos(b*q)*.55,-1,0,0,-b*q)),u(Z(.2,8),"#5cc8ff",0,2.38,.3)],11:()=>He.dino().map(b=>b.scale(.33,.33,.33).translate(0,1.2,-.1)),12:()=>[u(U(.75,.75,.6,20),"#ffd0e2",0,1.65,0),u(U(.55,.55,.5,20),"#ffffff",0,2.15,0),u(U(.05,.05,.45,6),"#5cb8ff",0,2.6,0),u(Z(.11,8),"#ff9b2f",0,2.88,0),...[0,1,2,3,4,5].map(b=>u(Z(.1,8),"#e2382c",Math.cos(b*1.05)*.62,2,Math.sin(b*1.05)*.62))],pumpkins:()=>ve("#f2801b",7,.45),teddies:()=>[-.6,.5].flatMap(b=>[u(Z(.4,10),"#a8703f",0,1.6,b),u(Z(.32,10),"#b98050",0,2.15,b+.05),...[-1,1].map(z=>u(Z(.13,8),"#a8703f",z*.25,2.42,b)),...yt(2.2,b+.34,.11)])});let H=[4,1,2,6,7,8,"pumpkins","teddies"],A=["#e2b548","#e6ecf1","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff7a3c"],ht=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],Ft=b=>{let[z,F,W]=ht[b]||ht[1],lt=[],gt=(...$)=>lt.push(...$),V="#1a1210",j=($,Xt,pe,Rt,Se,gn=1,pi=1,ms=1,mi=12)=>gt(u(Z($,mi),Xt,pe,Rt,Se,0,0,0,gn,pi,ms)),ot=($,Xt,pe,Rt,Se,gn,pi=0,ms=0,mi=10)=>gt(u(Ee($,Xt,mi),pe,Rt,Se,gn,pi,0,ms)),Tt=$=>[1,-1].forEach($),Dt=($=F)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(Xt=>gt(u(U(.18,.18,.55,10),$,Xt[0],.27,Xt[1]))),Lt=($=1.98,Xt=.95,pe=.24)=>gt(...yt($,Xt,pe)),$t=($=F,Xt=W)=>{j(.8,$,0,.95,0,1,1,1.2,14),j(.6,F,0,1.8,.45,1,1,1,14),j(.36,Xt,0,1.62,.85,1.1,.8,.8),Dt(),Lt()},Me=($=W,Xt="#ffffff")=>{j(.68,F,0,.95,0,.95,1.15,1,14),j(.48,Xt,0,.85,.28,.95,1.15,.9),j(.5,F,0,1.85,.1,1,1,1,14),ot(.17,.42,$,0,1.82,.68,q),Tt(pe=>{j(.36,F,pe*.68,1,-.05,.35,1.3,1),j(.18,$,pe*.24,.08,.2,1,.5,1.4,8)}),Lt(2,.5,.19)};switch(z){case"Cow":$t(),Tt($=>{ot(.11,.4,"#e8d2a4",$*.3,2.4,.4),j(.2,F,$*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach($=>j(.32,"#3a2b26",...$,1,1,1,8));break;case"Pig":$t(),Tt($=>ot(.2,.36,W,$*.36,2.32,.4,0,-$*.4));break;case"Sheep":j(.8,"#ffffff",0,1,0,1,1,1.2);for(let $=0;$<10;$++)j(.42,"#ffffff",Math.cos($*2.4)*.6,1.15+Math.sin($*1.7)*.4,Math.sin($*2.4)*.75,1,1,1,8);j(.52,F,0,1.8,.6),j(.42,"#ffffff",0,2.25,.4,1,.8,1,8),Tt($=>j(.2,F,$*.55,1.9,.5,1.5,.6,.6,8)),Dt(),Lt(1.95,1.06,.2);break;case"Crab":j(.95,F,0,.75,0,1.25,.7,.9,14),Tt($=>{j(.12,F,$*.35,1.5,.35,1,2.4,1,8),j(.2,"#ffffff",$*.35,1.8,.4,1,1,1,8),j(.11,V,$*.36,1.82,.55,1,1,1,8),j(.42,F,$*1.5,1.05,.6,1,.8,.9),ot(.2,.6,F,$*1.62,1.5,.65,.2,-$*.3),[-.5,0,.5].forEach(Xt=>gt(u(U(.09,.09,.9,6),F,$*1.15,.35,Xt,0,0,$*.9)))}),gt(u(Fe(.3,.05,Math.PI),V,0,.8,.86,0,0,Math.PI));break;case"Seal":j(.75,F,0,.7,-.3,1,.85,1.7,14),j(.6,F,0,1.4,.65,1,1.15,1,14),j(.3,W,0,1.3,1.12,1.2,.75,.7),j(.1,V,0,1.42,1.32),Tt($=>{j(.4,F,$*.85,.25,.4,1.2,.25,.7),j(.35,F,$*.35,.35,-1.7,.8,.25,1.2)}),Lt(1.68,1.14,.22);break;case"Duck":Me(W,F);break;case"Pigeon":Me(W,"#c3cddd");break;case"Parrot":Me(W,W),Tt($=>j(.3,"#2f77b8",$*.78,.85,-.1,.35,1.3,1.1)),gt(u(R(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Me(W);break;case"Owl":Me(W,"#e9d2b0"),Tt($=>{j(.24,"#fff3d6",$*.2,1.98,.42,1,1,.5),ot(.13,.35,F,$*.3,2.4,.05)}),Lt(2,.58,.2);break;case"Camel":$t(),j(.42,F,0,1.75,-.3,1,1,.9),j(.38,F,0,1.65,-.85,1,1,.9),Tt($=>j(.14,F,$*.35,2.35,.35));break;case"Lizard":$t(),ot(.42,1.9,F,0,.75,-1.5,-q),[.1,-.4,-.9].forEach(($,Xt)=>ot(.18,.4,W,0,1.85-Xt*.12,$,0,0,4));break;case"Desert fox":$t(),Tt($=>ot(.24,.85,F,$*.36,2.55,.35,0,-$*.25)),j(.32,F,0,1.1,-1.3,.9,.9,1.7),j(.24,W,0,1.15,-1.8),j(.1,V,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":$t(),Tt($=>j(.22,F,$*.42,2.3,.35)),j(.1,z[0]==="P"?V:"#c93350",0,1.7,1.14);break;case"Reindeer":$t(),Tt($=>{gt(u(U(.06,.07,.9,6),"#6b4526",$*.35,2.65,.3,0,0,-$*.3),u(U(.05,.05,.5,6),"#6b4526",$*.62,2.85,.3,0,0,-$*1)),j(.17,F,$*.6,2.05,.35,1.5,.7,.6,8)}),j(.14,"#e2382c",0,1.72,1.14);break;case"Cat":$t(),Tt($=>ot(.2,.45,F,$*.36,2.38,.4,0,-$*.15,4)),gt(u(U(.1,.12,1.3,8),F,0,1.6,-1.15,-.5)),j(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":$t(),Tt($=>{j(.4,F,$*.5,2.35,.3,1,1,.35),j(.27,W,$*.5,2.35,.4,1,1,.35)}),gt(u(U(.05,.07,1.4,6),W,0,.9,-1.5,-1.2)),j(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":j(.7,F,0,.8,0,1,1.1,1,14),j(.75,F,0,1.9,.1,1.1,.9,1,14),Tt($=>{gt(u(U(.04,.04,.7,6),F,$*.35,2.75,.1,0,0,-$*.3)),j(.15,W,$*.46,3.1,.1,1,1,1,8),j(.25,"#ffffff",$*.3,2.02,.68,1,1.2,.6),j(.13,V,$*.3,2.02,.84,1,1.2,.6,8),j(.2,F,$*.3,.12,.15)});break;case"Robot":gt(u(R(1.2,1.2,1,.15),F,0,.95,0),u(R(1.05,.85,.9,.15),F,0,2.05,0),u(R(.8,.4,.1,.04),"#23303b",0,2.1,.46),u(R(.6,.45,.1,.04),W,0,1,.52),u(U(.04,.04,.5,6),"#6b7680",0,2.7,0)),j(.14,"#e2382c",0,3,0),Tt($=>{j(.09,W,$*.2,2.1,.52,1,1,1,8),gt(u(R(.3,.9,.35,.08),"#8d99a5",$*.82,.95,0),u(R(.4,.4,.6,.08),"#8d99a5",$*.32,.2,.05))});break;case"Space dog":case"Puppy":$t(),Tt($=>j(.24,z==="Puppy"?W:"#8a5a3a",$*.6,1.85,.3,.5,1.5,.9)),j(.12,V,0,1.74,1.14),gt(u(U(.08,.1,.7,8),F,0,1.5,-1,-.7)),z[0]==="S"?gt(u(Fe(.55,.12),"#e6ecf1",0,1.42,.25,q+.2)):j(.3,W,.4,1.3,-.4);break;case"Monkey":$t(),Tt($=>j(.28,W,$*.62,1.9,.35,.5,1,1)),j(.42,W,0,1.9,.72,1,.9,.5),Lt(1.98,.97,.2),gt(u(Fe(.4,.08,4),F,0,1.4,-1.2,0,q));break;case"Tiger":$t(),Tt($=>j(.2,F,$*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach($=>gt(u(Fe(.79-Math.abs($)*.16,.07),"#2a1a12",0,.97,$))),j(.1,V,0,1.72,1.13);break;case"T. rex":j(.8,F,0,1.3,0,.9,1.15,1,14),j(.5,W,0,1.2,.42,.9,1.3,.7),j(.7,F,0,2.45,.45,.95,.8,1.25,14),gt(u(R(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),ot(.45,1.9,F,0,.9,-1.4,-q-.2),Tt($=>{gt(u(U(.26,.3,.9,10),F,$*.42,.42,0)),gt(u(U(.08,.08,.5,6),F,$*.62,1.6,.6,1))}),Lt(2.75,1.05,.32);break;case"Triceratops":$t(),gt(u(U(.95,.95,.16,18),W,0,2.05,.1,q-.2)),j(.62,F,0,1.8,.5),Tt($=>ot(.11,.7,"#fff6df",$*.3,2.4,.95,.9)),ot(.1,.4,"#fff6df",0,1.85,1.3,.9),ot(.35,1.1,F,0,.8,-1.3,-q),Lt(2,1.02,.26);break;case"Baby dino":$t(),ot(.4,1.4,F,0,.75,-1.3,-q),[.35,-.1,-.55].forEach(($,Xt)=>ot(.2,.45,"#ff6f9f",0,1.9-Xt*.05,$-.1,0,0,4));break;case"Gingerbread":j(.7,F,0,1,0,1,1.15,.4,14),j(.6,F,0,2.05,0,1,1,.42,14),Tt($=>{j(.28,F,$*.8,1.25,0,1.5,.8,.7),j(.3,F,$*.36,.3,0,.9,1.3,.8),j(.09,V,$*.22,2.15,.24,1,1,1,8),j(.12,W,$*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach($=>j(.1,W,0,$,.28,1,1,1,8)),gt(u(Fe(.24,.045,Math.PI),W,0,2,.26,0,0,Math.PI));break;case"Unicorn":$t(),ot(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([$,Xt],pe)=>j(.27,["#ff86bd","#c58bff","#5cc8ff"][pe],0,$,Xt,.8,1,1)),Tt($=>ot(.13,.35,F,$*.3,2.42,.35)),j(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":j(.95,F,0,1.5,0,1,1.1,1,16);for(let $=0;$<8;$++){let Xt=$*.785+.39;j(.26,$%2?F:W,Math.cos(Xt)*.95,.24,Math.sin(Xt)*.95,1.3,.9,1.3),j(.26,F,Math.cos(Xt)*.65,.5,Math.sin(Xt)*.65)}Lt(1.65,.9,.3),gt(u(Fe(.24,.045,Math.PI),V,0,1.38,.94,0,0,Math.PI));break;case"Fish":gt(...He.fish(F,W).map($=>$.translate(0,1.3,0)),u(U(.5,.6,.25,14),"#e8c08a",0,.12,0),u(U(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":j(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),gt(u(Fe(.92,.12),W,0,.7,-.1,q,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach($=>j(.2,W,...$,1,.5,1,8)),j(.45,F,0,1.15,1.15),Dt(),Lt(1.3,1.52,.17);break;case"Raccoon":$t(),Tt($=>{j(.2,F,$*.42,2.3,.35),j(.22,"#2f333b",$*.25,1.97,.85,1.2,.8,.5,8)}),Lt(1.98,1,.24),[0,1,2,3].forEach($=>j(.27,$%2?"#2f333b":F,0,1+$*.2,-1.1-$*.22)),j(.1,V,0,1.68,1.15);break;default:$t()}return lt};{let pe=function(w,O,G=6.5){let rt=Lt((O?[...w,w[0]]:w).map(Me),1).p,Y=rt.length,wt=rt[0],Ht=rt[Y-1];if(O)rt.pop();else{let bt=wt.distanceTo(Ht),vt=0;for(let xt of rt)vt=Math.max(vt,Math.abs((xt.x-wt.x)*(Ht.z-wt.z)-(xt.z-wt.z)*(Ht.x-wt.x))/(bt||1));bt>Y*.8&&vt<Math.max(1.3,bt*.035)&&(rt=Lt([wt,Ht],1).p)}for(let bt=0;bt<400;bt++){if(bt>14&&bt%6===0){let ct=0;for(let pt=0;pt<rt.length;pt++)ct=Math.max(ct,Xt(rt,pt,O));if(ct<1/G)break}let vt=rt,xt=vt.length;if(rt=vt.map((ct,pt)=>!O&&(pt===0||pt===xt-1)?ct:a((vt[(pt+xt-1)%xt].x+2*ct.x+vt[(pt+1)%xt].x)/4,0,(vt[(pt+xt-1)%xt].z+2*ct.z+vt[(pt+1)%xt].z)/4)),bt%20===19){let ct=Lt(O?[...rt,rt[0]]:rt,1).p;O&&ct.pop(),rt=ct}}if(O){let bt=rt.reduce((vt,xt)=>vt.add(xt),a()).multiplyScalar(1/rt.length);rt=rt.map(vt=>vt.clone().sub(bt).multiplyScalar(1.03).add(bt))}let Nt=[],Q=O?rt.length/Math.round(rt.length/3):3;for(let bt=0;bt<rt.length-(O?Q*.5:1);bt+=Q)Nt.push(rt[Math.round(bt)]);return O||Nt.push(rt.at(-1)),Nt.map(bt=>[+bt.x.toFixed(2),+bt.z.toFixed(2)])},pi=function(w){Rt=[],Se=[],gn=[];let O=w.lines.map(Q=>({c:!!Q.c,p:$(Q.p,Q.c),cut:[]})),G=[],rt=Q=>{let bt=G.find(vt=>vt.p.distanceTo(Q)<2.2);return bt||(bt={p:Q.clone(),i:G.length},G.push(bt)),bt};O.forEach((Q,bt)=>{if(!Q.c)for(let vt of[0,Q.p.length-1]){let xt=Q.p[vt],ct=null;if(O.forEach((pt,Ot)=>{pt.p.forEach((Vt,Pt)=>{if(Ot===bt&&Math.abs(Pt-vt)<24)return;let qt=Vt.distanceTo(xt);qt>=1.7||(!pt.c&&(Pt<7||Pt>pt.p.length-8)&&(qt+=1.7),(!ct||qt<ct.d)&&(ct={d:qt,mi:Ot,i:Pt}))})}),ct){let pt=O[ct.mi],Ot=pt.p.length;(pt.c||ct.i>6&&ct.i<Ot-7)&&pt.cut.push(ct.i),rt(pt.p[pt.c||ct.i>6&&ct.i<Ot-7?ct.i:ct.i<=6?0:Ot-1])}else rt(xt)}}),O.forEach((Q,bt)=>{let vt=[...new Set(Q.cut)].sort((ct,pt)=>ct-pt).filter((ct,pt,Ot)=>!pt||ct-Ot[pt-1]>5),xt=Q.p;if(Q.c){if(!vt.length){let pt=xt.length-1,Ot=[];for(let qt=0;qt<pt;qt+=3)O.some((ce,be)=>ce.p.some((jt,Zt)=>Zt%3||be===bt&&Math.min(Math.abs(qt-Zt),pt-Math.abs(qt-Zt))<40?!1:(jt.x-xt[qt].x)**2+(jt.z-xt[qt].z)**2<9))&&Ot.push(qt);let Vt=0,Pt=-1;if(Ot.length)for(let qt=0;qt<pt;qt+=4){let ce=1e9;for(let be of Ot)ce=Math.min(ce,Math.abs(qt-be),pt-Math.abs(qt-be));ce>Pt&&(Pt=ce,Vt=qt)}vt=[Vt]}let ct=vt[0];xt=[...xt.slice(ct,-1),...xt.slice(0,ct+1)],vt=[0,...vt.slice(1).map(pt=>pt-ct),xt.length-1]}else vt=[0,...vt.filter(ct=>ct>6&&ct<xt.length-7),xt.length-1];for(let ct=0;ct<vt.length-1;ct++){let pt=xt.slice(vt[ct],vt[ct+1]+1);if(pt.length<4)continue;let Ot=rt(pt[0]),Vt=rt(pt.at(-1));Rt.push({q:pt,line:bt,at:[Ot.i,Vt.i],ends:[null,null]})}}),Se=G.map((Q,bt)=>({p:Q.p,i:bt,legs:[],ways:[],arcs:{}})),Rt.forEach((Q,bt)=>{Q.i=bt,Q.at.forEach((vt,xt)=>Se[vt].legs.push({e:bt,k:xt}))}),Se.forEach(Q=>{Q.deg=Q.legs.length});for(let Q of Rt){let bt=Q.q.length,vt=Q.at.map(xt=>{let ct=Se[xt].deg;return ct<2?0:Math.round(Math.min(ct>2?9.5:5,(bt-1)*lt*.4)/lt)});Q.q[0]=Se[Q.at[0]].deg>1?Se[Q.at[0]].p.clone():Q.q[0],Object.assign(Q,Lt(Q.q.slice(vt[0],bt-vt[1]))),delete Q.q}for(let Q of Se){Q.legs.forEach((vt,xt)=>{let ct=Rt[vt.e].p,pt=vt.k?ct.at(-1):ct[0],Ot=vt.k?ct.at(-3):ct[2];vt.p=pt,vt.out=Ot.clone().sub(pt).normalize(),Rt[vt.e].ends[vt.k]=[Q.i,xt]});let bt=[];for(let vt=0;vt<Q.legs.length;vt++)for(let xt=vt+1;xt<Q.legs.length;xt++)bt.push([vt,xt,Math.acos(ot(-Q.legs[vt].out.dot(Q.legs[xt].out),-1,1))]);Q.ways=bt.filter(vt=>vt[2]<1.92),Q.legs.forEach((vt,xt)=>{Q.deg>1&&!Q.ways.some(ct=>ct[0]===xt||ct[1]===xt)&&Q.ways.push(bt.filter(ct=>ct[0]===xt||ct[1]===xt).sort((ct,pt)=>ct[2]-pt[2])[0])});for(let[vt,xt]of Q.ways){let ct=Q.legs[vt],pt=Q.legs[xt],Ot=Lt($t(ct.p,ct.out.clone().negate(),pt.p,pt.out));Q.arcs[vt+"-"+xt]=Ot,Q.arcs[xt+"-"+vt]={p:[...Ot.p].reverse(),len:Ot.len,n:Ot.n}}}let Y=[],wt=Rt.map(Q=>{let bt=[];for(let vt=0;vt<Q.p.length-1;vt+=4)bt.push([vt,Q.p[vt],Q.p[Math.min(Q.p.length-1,vt+4)]]);return bt});for(let Q=0;Q<Rt.length;Q++)for(let bt=Q;bt<Rt.length;bt++)for(let[vt,xt,ct]of wt[Q])for(let[pt,Ot,Vt]of wt[bt]){if(Q===bt&&pt<vt+16||Math.abs(xt.x-Ot.x)>5||Math.abs(xt.z-Ot.z)>5)continue;let Pt=ct.x-xt.x,qt=ct.z-xt.z,ce=Vt.x-Ot.x,be=Vt.z-Ot.z,jt=Pt*be-qt*ce;if(Math.abs(jt)<1e-6)continue;let Zt=((Ot.x-xt.x)*be-(Ot.z-xt.z)*ce)/jt,we=((Ot.x-xt.x)*qt-(Ot.z-xt.z)*Pt)/jt;Zt<0||Zt>=1||we<0||we>=1||Y.push({a:Q,b:bt,da:(vt+Zt*4)*lt,db:(pt+we*4)*lt,x:xt.x+Pt*Zt,z:xt.z+qt*Zt})}Rt.forEach(Q=>{Q.low=[],Q.h=new Float32Array(Q.p.length)});let Ht=w.over||[],Nt=(Q,bt)=>{let vt=pt=>Se[Q.at[pt]].deg===1?1e3:0,xt=bt+vt(0),ct=Q.len-bt+vt(1);for(let pt of Q.low)pt<bt?xt=Math.min(xt,bt-pt-j):ct=Math.min(ct,pt-bt-j);return[Math.min(V,xt),Math.min(V,ct)]};for(let Q of Y){let bt=[[Q.b,Q.db,Q.a,Q.da],[Q.a,Q.da,Q.b,Q.db]],vt=Ht.find(ct=>Math.hypot(ct[0]-Q.x,ct[1]-Q.z)<4);if(vt){let ct=Rt[Q.a],pt=ot(Math.round(Q.da/lt),1,ct.p.length-2),Ot=ct.p[pt+1].clone().sub(ct.p[pt-1]);(Math.abs(Ot.x)>Math.abs(Ot.z)?1:2)===vt[2]&&bt.reverse()}else Rt[Q.a].line>Rt[Q.b].line&&bt.reverse();let xt=!1;for(let[ct,pt,Ot,Vt]of bt){let Pt=Rt[ct],qt=Rt[Ot],[ce,be]=Nt(Pt,pt);if(!(Math.min(ce,be)<11||qt.h[ot(Math.round(Vt/lt),0,qt.p.length-1)]>.4||Pt.low.some(jt=>Math.abs(jt-pt)<j))){Pt.p.forEach((jt,Zt)=>{let we=Zt*lt-pt,In=we<0?1-Dt(j,ce,-we):1-Dt(j,be,we);Pt.h[Zt]=Math.max(Pt.h[Zt],gt*In)}),qt.low.push(Vt),xt=!0;break}}xt||gn.push([Q.x,Q.z])}Rt.forEach(Q=>{Q.p.forEach((bt,vt)=>{bt.y=Q.h[vt]})}),Se.forEach(Q=>{if(Q.deg===1){let bt=Q.legs[0];bt.p=bt.k?Rt[bt.e].p.at(-1):Rt[bt.e].p[0]}}),Se.forEach(Q=>{let bt=Q.legs.map((ct,pt)=>Q.ways.filter(Ot=>Ot[0]===pt||Ot[1]===pt));if(Q.turns=Q.deg<3?[]:Q.legs.map((ct,pt)=>pt).filter(ct=>bt[ct].some(pt=>bt[pt[0]===ct?pt[1]:pt[0]].length>1)),!Q.turns.length)return;let vt=(w.pts||[]).find(ct=>Math.hypot(ct[0]-Q.p.x,ct[1]-Q.p.z)<4),xt=ct=>Math.cos(Math.atan2(Q.legs[ct].out.z,Q.legs[ct].out.x)-vt[2]);Q.sw=vt?[...Q.turns].sort((ct,pt)=>xt(pt)-xt(ct))[0]:Q.turns[(Q.i+1)%Q.turns.length]}),mi=null},Gr=function(w){mi||(mi=Rt.flatMap(Y=>[0,1].map(wt=>{let[Ht,Nt]=Y.ends[wt?0:1],Q=Se[Ht],bt=Q.ways.filter(vt=>vt[0]===Nt||vt[1]===Nt).map(vt=>Q.legs[vt[0]===Nt?vt[1]:vt[0]]).map(vt=>vt.e*2+vt.k);return bt.length?bt:[Y.i*2+1-wt]})));let O=mi.map(()=>[]),G=mi.map(()=>1e9);mi.forEach((Y,wt)=>Y.forEach(Ht=>O[Ht].push(wt)));let rt=[];for(let Y of w)for(let wt of[0,1])G[Y*2+wt]=0,rt.push(Y*2+wt);for(;rt.length;){let Y=0;for(let Ht=1;Ht<rt.length;Ht++)G[rt[Ht]]<G[rt[Y]]&&(Y=Ht);let wt=rt.splice(Y,1)[0];for(let Ht of O[wt]){let Nt=G[wt]+Rt[Ht>>1].len+6+((wt^1)===Ht&&Rt[Ht>>1].len<16?90:0);Nt<G[Ht]&&(G[Ht]=Nt,rt.push(Ht))}}return G},Sl=function(w){let O=[[0,-1],[1,0],[0,1],[-1,0]],G=9,rt=w.cells||{},Y=(Qt,te)=>Qt+","+te,wt=Qt=>(Qt+.5)*G,Ht=Qt=>rt[Qt],Nt=Qt=>[0,1,2,3].filter(te=>Qt[0]>>te&1),Q=Qt=>Qt[2]===1||Qt[2]===2,bt=[],vt=[],xt=new Set,ct=!w.big,pt=ct?7:0,Ot=ct?4:0,Vt=(Qt,te,Ae)=>{let en=rt[Y(Qt+O[Ae][0],te+O[Ae][1])];return en&&en[0]>>(Ae+2&3)&1},Pt=Qt=>!Q(Qt)&&Nt(Qt).length!==2,qt=(Qt,te,Ae,en)=>{let bn=[en];for(let vn=0;vn<999;vn++){let Un=Y(Qt,te)+":"+Ae;if(xt.has(Un))return null;if(xt.add(Un),bn.push([wt(Qt)+O[Ae][0]*G/2,wt(te)+O[Ae][1]*G/2]),!Vt(Qt,te,Ae))return{pts:bn};Qt+=O[Ae][0],te+=O[Ae][1];let yi=Ae+2&3,Bs=rt[Y(Qt,te)];if(xt.add(Y(Qt,te)+":"+yi),Pt(Bs))return bn.push([wt(Qt),wt(te)]),{pts:bn};let Yr=Q(Bs)?Ae:Nt(Bs).find(Ll=>Ll!==yi);if(xt.has(Y(Qt,te)+":"+Yr))return{pts:bn,c:1};Ae=Yr}return{pts:bn}},ce=(Qt,te)=>{if(!Qt||Qt.pts.length<2)return;let Ae=Qt.pts;te&&(Ae=Ae.slice(1)),Ae.length>1&&bt.push({p:pe(Ae.map(([en,bn])=>[en+pt*G,bn+Ot*G]),!!te,3.9),...te?{c:1}:{}})};for(let Qt in rt){let[te,Ae]=Qt.split(",").map(Number),en=rt[Qt];if(Q(en)&&vt.push([wt(te)+pt*G,wt(Ae)+Ot*G,en[2]]),Pt(en))for(let bn of Nt(en))ce(qt(te,Ae,bn,[wt(te),wt(Ae)]))}for(let Qt in rt){let[te,Ae]=Qt.split(",").map(Number),en=rt[Qt];for(let bn of Nt(en))if(!xt.has(Qt+":"+bn)){let vn=qt(te,Ae,bn,[wt(te),wt(Ae)]);vn&&ce(vn,vn.c&&vn.pts.length>4)}}let be=[];for(let Qt in w.things||{}){let[te,Ae]=Qt.split(",").map(Number),en=w.things[Qt];en[0]==="rug"||en[0]==="blackrail"||be.push([en[0]==="critter"?"critter"+en[1]:en[0],wt(te)+pt*G,wt(Ae)+Ot*G,0])}let jt=w.water||{},Zt=[],we=new Set,In=(Qt,te)=>jt[Y(Qt,te)],Nn=(Qt,te)=>[wt(Qt)+pt*G,wt(te)+Ot*G],xr=(Qt,te)=>Qt+pt<0||te+Ot<0||Qt+pt>27||te+Ot>15,qr=(Qt,te)=>[0,1,2,3].filter(Ae=>In(Qt+O[Ae][0],te+O[Ae][1])),$a=Object.keys(jt).filter(Qt=>jt[Qt]).map(Qt=>Qt.split(",").map(Number)),iu=(Qt,te,Ae)=>{let en=[Nn(Qt,te)],bn=(vn,Un,yi)=>{xr(vn+O[yi][0],Un+O[yi][1])&&en.push([Nn(vn,Un)[0]+O[yi][0]*G/2,Nn(vn,Un)[1]+O[yi][1]*G/2])};for(let vn=0;vn<600;vn++){let Un=Y(Qt,te)+":"+Ae,yi=[Qt+O[Ae][0],te+O[Ae][1]];if(we.has(Un))break;we.add(Un),we.add(Y(...yi)+":"+(Ae+2&3)),[Qt,te]=yi,en.push(Nn(Qt,te));let Bs=qr(Qt,te).filter(Yr=>!we.has(Y(Qt,te)+":"+Yr));if(qr(Qt,te).length!==2||!Bs.length){qr(Qt,te).length===1&&bn(Qt,te,Ae);break}Ae=Bs[0]}return en};for(let Qt of[1,0])for(let[te,Ae]of $a){let en=qr(te,Ae);if(!(Qt&&en.length===2)){for(let bn of en)if(!we.has(Y(te,Ae)+":"+bn)){let vn=iu(te,Ae,bn);if(en.length===1){let Un=bn+2&3;xr(te+O[Un][0],Ae+O[Un][1])&&vn.unshift([Nn(te,Ae)[0]+O[Un][0]*G/2,Nn(te,Ae)[1]+O[Un][1]*G/2])}vn.length>1&&Zt.push({p:vn.length>2?pe(vn,!1,3.9):vn})}en.length||Zt.push({p:[[Nn(te,Ae)[0]-1,Nn(te,Ae)[1]],[Nn(te,Ae)[0]+1,Nn(te,Ae)[1]]],w:8})}}for(let[Qt,te]of $a)if(In(Qt+1,te)&&In(Qt,te+1)&&In(Qt+1,te+1)){let[Ae,en]=Nn(Qt,te);Zt.push({p:[[Ae+3,en+4.5],[Ae+6,en+4.5]],w:13})}let su=[...(w.trains||[]).map(Qt=>[Qt[0],...Qt[1].split(",").map(Number),Qt[2]||[]]),...(w.off||[]).map(Qt=>{let te=Object.keys(rt)[0];return te?[Qt[0],...te.split(",").map(Number),Qt[1]||[]]:null}).filter(Boolean)].slice(0,6).map(([Qt,te,Ae,en])=>[Qt,...Nn(te,Ae),0,en.slice(0,57)]),Pl=[];for(let Qt in rt){let te=rt[Qt];if(!Q(te)&&Nt(te).length>2&&O[te[1]]){let[Ae,en]=Qt.split(",").map(Number);Pl.push([...Nn(Ae,en),+Math.atan2(O[te[1]][1],O[te[1]][0]).toFixed(2)])}}let Il=Object.values(w.things||{}).map(Qt=>Qt[0]),_r={big:1,lines:bt,toys:be,over:vt,water:Zt,trains:su,pts:Pl,name:w.name||"Old railway"};return Il.includes("rug")||(_r.land=w.map|0),Il.includes("blackrail")&&(_r.dark=1),_r},Kt=function(w,O){Tn=w?266:130,An=w?158:90;let G=w?14:9;Ki.scale.set((Tn+G*2)/150,1,(An+G*2)/108),Ki.position.set(Tn/2,0,An/2),Ja.map.repeat.set(w?48:26,w?30:18),Ja.map.needsUpdate=!0,dr.position.set(Tn/2,-.56,An/2);let rt=ji[O]?O:-1;rt>=0&&rt!==ut&&(mt?.material.map.dispose(),mt||(mt=new sn(Ki.children[1].geometry,new Sn({roughness:1})),mt.rotation.x=-q,mt.position.y=-.02,mt.receiveShadow=!0,Ki.add(mt)),mt.material.map=tt(rt),mt.material.needsUpdate=!0,ut=rt),Ki.children[1].visible=rt<0,mt&&(mt.visible=rt>=0),B.intensity=rt===4?2:3.2,B.color.copy(dt),rt===4&&B.color.set("#c9d6ff"),_.environmentIntensity=rt===4?.36:.5},Pn=function(w){if(ln[w])return ln[w]();if(/^eng/.test(w))return ye(z[+w.slice(3)],+w.slice(3));if(/^pnt/.test(w)){let Y=fe[+w.slice(3)];return Qe([u(U(1.5,1.5,2.4,26),"#dfe5ea",0,1.2,0),u(U(1.6,1.6,.2,26),"#aeb8c0",0,2.4,0),u(U(1.36,1.36,.12,26),Y,0,2.5,0),u(U(1.53,1.53,1.1,26),Y,0,1.15,0),u(U(.14,.14,3.6,10),"#c98d5c",.5,3.7,0,0,0,-.35),u(R(.75,.5,.4,.08),"#aeb8c0",-.12,2.95,0,0,0,-.35)])}if(/^wag/.test(w))return Ye(isNaN(w.slice(3))?w.slice(3):+w.slice(3),0);let O=zn[w]||(w.startsWith("critter")?1.5:1.2),G;try{G=w.startsWith("critter")?Ft(+w.slice(7)):w==="auto"?He.car("#e2382c"):xe(w)}catch{G=xe("tree")}let rt=Qe(G);if(rt.children[0].scale.setScalar(O),w==="helipad"){let Y=Qe(xe("chopper"));Y.position.y=1.2,rt.add(Y),rt.wake=(wt,Ht)=>{Y.position.set(Math.sin(Ht*1.3)*5*wt,1.2+wt*9,Math.cos(Ht*1.3)*5*wt),Y.rotation.y=wt*(Ht*1.3+q)},rt.takeoff=1}return rt},b=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],z=[0,4,1,2,1,3,0,2,4,2],{engineK:F,tenderK:W}=(()=>{let w="#25445c",O="#bfe9f7",G="#1a1210",rt="#fff3d6",Y=(Vt,Pt,qt,ce,be,jt,Zt,we,In=0,Nn=0,xr=0)=>u(R(Vt,Pt,qt,ce),be,jt,Zt,we,In,Nn,xr),wt=Vt=>[-1,1].flatMap(Pt=>Vt(Pt)),Ht=(Vt,Pt,qt=.3,ce=.14)=>[...wt(be=>[u(Z(ce*1.75,14),"#ffffff",be*qt,Vt,Pt-.06),u(Z(ce,10),G,be*qt,Vt-.01,Pt+.12)]),u(new _i(.27,.05,8,16,Math.PI),G,0,Vt-.42,Pt+.05,0,0,Math.PI)],Nt=(Vt,Pt,qt=.62)=>wt(ce=>[u(U(.12,.12,.12,14),"#fff6c9",ce*qt,Vt,Pt,q)]),Q=(Vt="#23262b",Pt=4.4)=>Y(1.75,.42,Pt,.14,Vt,0,.75,0),bt=(Vt,Pt,qt,ce,be,jt,Zt=O,we=1.9)=>[...Array(Vt)].map((In,Nn)=>Y(we,qt,jt,.07,Zt,0,Pt,ce+Nn*be)),vt=(Vt,Pt,qt,ce,be,jt,Zt,we=24,In=0)=>u(U(Vt,Pt,qt,we),ce,be,jt,Zt,0,In),xt=(Vt,Pt,qt,ce,be,jt,Zt,we=28)=>{let In=u(new Ns(1,we,18),ce);return In.scale(Vt,Pt,qt),In.translate(be,jt,Zt),In.computeVertexNormals(),In},ct=(Vt,Pt,qt=1.7,ce=6)=>[...Array(ce)].map((be,jt)=>Y(qt/ce*.98,.34,.12,.02,jt%2?"#23262b":"#ffd23f",(jt-(ce-1)/2)*qt/ce,Vt,Pt));function pt(Vt,Pt){if(!Vt)return et(Pt);let qt=Pt===fe[5],ce=qt?"#d3203a":"#fff7e6",be=Pt===fe[6]?"#d3203a":"#23262b",jt;return Vt===1?jt=[Q(be),u(U(.8,.8,2.7,32),Pt,0,1.68,.55,q),u(U(.84,.84,.45,32),"#23262b",0,1.68,1.85,q),u(U(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,q),Y(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),Y(1.84,.7,.8,.08,O,0,2.2,-1.35),Y(2.25,.2,2,.09,Pt,0,2.95,-1.35),Y(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),vt(.24,.24,.55,"#23262b",0,2.6,1.5),vt(.62,.22,.62,"#23262b",0,3.15,1.5),vt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(we=>u(U(.83,.83,.12,32),"#e2b548",0,1.68,we,q)),u(Z(.34,16),"#e2b548",0,2.5,.6),vt(.05,.05,.4,"#e2b548",0,2.6,-.2),u(Z(.2,12),"#ffd23f",0,2.55,-.2),Y(.5,.5,.42,.06,Pt,0,2.35,2.02),u(U(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,q),...[-3,-2,-1,0,1,2,3].map(we=>Y(.13,1.05,.13,.03,Pt,we*.25,.52,2.42-Math.abs(we)*.07,.62,0,we*-.05)),Y(1.75,.16,.2,.04,Pt,0,.95,2.2),...Ht(1.86,2.08,.24,.12),se(-2.35)]:Vt===2?jt=[Q(be),Y(1.52,1.2,1,.22,Pt,0,1.5,1.72),Y(1.86,2.05,1.15,.16,Pt,0,1.95,.75),Y(1.9,.62,.62,.06,w,0,2.42,.75),Y(1.45,.62,.1,.05,w,0,2.42,1.32),Y(1.95,.2,1.35,.08,be,0,3.02,.75),Y(1.5,1.72,2.35,.14,Pt,0,1.78,-1.02),Y(1.54,.26,2.3,.05,ce,0,1.42,-1.02),Y(1.56,.26,.9,.05,ce,0,1.42,1.72),Y(1.9,.26,1.17,.05,ce,0,1.42,.75),...[-.5,-1.05,-1.6].map(we=>Y(1.56,.5,.36,.04,"#3a3f46",0,2.1,we)),Y(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),vt(.16,.16,.3,"#23262b",0,2.85,-.4),...wt(we=>[Y(.07,.07,4.3,.02,"#e6ebef",we*.88,1.42,-.05),...[-1.9,-.9,1.4].map(In=>Y(.06,.62,.06,.02,"#e6ebef",we*.88,1.12,In))]),...ct(.72,2.24),u(U(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,q),...Ht(1.72,2.2,.3,.12),...wt(we=>u(U(.07,.13,.4,10),"#e2b548",we*.3,3.2,1.05,q)),se(-2.35)]:Vt===3?jt=[Q(be),Y(1.86,1.95,3.3,.42,Pt,0,1.85,-.5),xt(.93,.98,1.35,Pt,0,1.84,1),xt(.8,.6,.95,Pt,0,1.35,1.5),Y(1.89,.2,3.2,.05,ce,0,1.32,-.5),Y(1.89,.1,3.2,.03,ce,0,1.6,-.5),Y(1.2,.5,.75,.1,w,0,2.38,1.12,-.5),...bt(4,2.24,.52,-1.85,.72,.46),Y(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(we=>vt(.18,.18,.24,"#23262b",0,3,we)),u(U(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,q),...Ht(1.6,2.36,.32,.13),se(-2.35)]:Vt===4?jt=[Q("#5b6068",3.9),Y(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),xt(.93,.98,2.35,"#f7f9fb",0,1.72,.12),xt(.945,.3,2.36,Pt,0,1.3,.12),Y(1.9,.3,2.45,.1,Pt,0,1.3,-.95),xt(.62,.46,1.05,w,0,2.2,.72),...bt(4,2.1,.34,-1.95,.52,.34,w),Y(1.1,.1,2.2,.05,Pt,0,2.72,-.95),...wt(we=>xt(.16,.1,.3,"#fff6c9",we*.5,1.55,1.98,14)),...Ht(1.5,2.32,.26,.11),se(-2.35)]:Vt===5?jt=[Q(be),Y(1.86,1.75,4.1,.2,Pt,0,1.82,0),Y(1.7,.75,4.3,.22,Pt,0,1.4,0),Y(1.89,.22,4.12,.05,ce,0,1.5,0),Y(1.5,.6,.12,.06,w,0,2.3,2.05,-.08),Y(1.9,.46,.5,.06,w,0,2.32,1.5),...[-1.5,-.75,0].map(we=>Y(1.9,.42,.5,.05,"#3a3f46",0,2.28,we)),Y(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...wt(we=>[vt(.13,.13,.3,"#a5623c",we*.45,2.95,-.9),Y(.08,1.15,.08,.02,"#3a3f46",we*.42,3.2,-.55,.75),Y(.08,1.15,.08,.02,"#3a3f46",we*.42,3.9,-.55,-.75)]),Y(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...Nt(1.32,2.18,.6),...Ht(1.78,2.12,.32,.13),se(-2.35)]:Vt===6?jt=[Q(be,4),Y(1.86,1,4.1,.3,Pt,0,1.35,0),Y(1.89,.14,4,.04,"#e2b548",0,1.82,0),Y(1.76,1.05,3.9,.22,rt,0,2.3,0),...bt(5,2.34,.66,-1.5,.75,.54,O,1.82),Y(1.3,.68,.12,.06,O,0,2.36,1.95),Y(1.98,.2,4.25,.09,Pt,0,2.94,0),Y(1.2,.26,2.6,.1,rt,0,3.12,0),Y(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),u(Z(.14,10),"#e2b548",0,4.42,-1.85),u(U(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,q),Y(1.1,.28,.14,.04,G,0,3.12,1.35),...Ht(1.58,2.08,.32,.13),se(-2.35)]:Vt===7?jt=[Q("#3a3f46"),Y(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),Y(1.9,.3,4.22,.04,Pt,0,1.42,0),...[.95,1.12,2.72].map(we=>Y(1.89,.05,4.2,.02,"#98a2ab",0,we,0)),...bt(3,2.22,.62,-1.5,1.05,.62,w),...[-.98,.07].map(we=>Y(1.91,1.35,.34,.03,"#e9edf0",0,1.85,we)),Y(1.72,.85,.12,.08,w,0,2.3,2.08),Y(.95,.26,.1,.04,G,0,2.78,2.1),u(U(.14,.14,.12,18),Pt,-.28,2.78,2.13,q),Y(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),Y(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...Nt(1.1,2.14,.62),...Ht(1.62,2.12,.32,.13),se(-2.35)]:Vt===8?jt=[Q(be,4.2),Y(1.42,1.15,2.3,.2,Pt,0,1.52,.85),Y(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),Y(1.86,2.3,1.45,.15,Pt,0,2.05,-1.2),Y(1.9,.72,.85,.07,O,0,2.6,-1.2),Y(1.4,.6,.1,.05,O,0,2.62,-.46),Y(2.1,.22,1.75,.1,be,0,3.26,-1.2),u(U(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),vt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(we=>Y(1.45,.5,.24,.03,"#3a3f46",0,1.6,we)),...ct(.74,2.16),...Ht(1.56,2.02,.26,.12),se(-2.3)]:jt=[Q(be),Y(1.8,1.75,2.4,.15,Pt,0,1.8,-1),Y(1.86,2,1.2,.16,Pt,0,1.95,.65),Y(1.9,.62,.7,.06,O,0,2.42,.65),Y(1.45,.62,.1,.05,O,0,2.42,1.24),Y(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),Y(1.84,.24,2.4,.05,ce,0,1.45,-1),...[-.5,-1.1,-1.7].map(we=>Y(1.84,.5,.34,.04,"#3a3f46",0,2.1,we)),Y(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),vt(.16,.16,.3,"#23262b",0,2.9,-.5),u(U(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),u(U(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),u(U(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),u(U(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...wt(we=>[u(Z(.3,10),"#ffffff",we*1.15,.42,1.9),u(Z(.22,10),"#eef6fb",we*1.3,.62,1.5)]),...Ht(1.9,1.56,.34,.14),se(-2.35)],je(jt,2.25)}function Ot(Vt,Pt){let qt=Pt===fe[5]?"#d3203a":"#fff7e6",ce=(Zt=2.5)=>Y(1.7,.36,Zt,.12,"#23262b",0,.75,0),be=[se(-1.4)],jt;if(Vt===1)jt=[...ne(Pt,2.6),...[-.45,0,.45].flatMap(Zt=>[u(U(.22,.22,2.1,14),"#a5673f",Zt,1.5,0,q),u(U(.17,.17,2.14,14),"#ecc899",Zt,1.5,0,q)]),...[-.22,.22].map(Zt=>u(U(.22,.22,2.1,14),"#8d5a34",Zt,1.86,0,q))];else if(Vt===2||Vt===9)jt=[ce(),u(U(.78,.78,2.3,30),Vt===9?"#f7f9fb":"#d7dde2",0,1.7,0,q),...[-.75,.75].map(Zt=>u(U(.81,.81,.16,30),Pt,0,1.7,Zt,q)),vt(.26,.26,.26,"#5b6068",0,2.5,0),...be];else if(Vt===3)jt=[ce(),Y(1.84,1.85,2.5,.3,Pt,0,1.8,0),Y(1.88,.2,2.4,.05,qt,0,1.32,0),...bt(3,2.15,.54,-.72,.72,.48),Y(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...be];else if(Vt===4)jt=[ce(2.3),Y(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),Y(1.9,.3,2.5,.08,Pt,0,1.3,0),...bt(4,2.1,.34,-.8,.53,.34,w),Y(1.1,.1,2.1,.05,Pt,0,2.72,0),...be];else if(Vt===5)jt=[ce(),Y(1.84,1.7,2.5,.14,Pt,0,1.8,0),Y(1.88,.2,2.48,.04,qt,0,1.5,0),...[-.7,0,.7].map(Zt=>Y(1.88,.7,.4,.04,"#e9edf0",0,2,Zt)),Y(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...be];else if(Vt===6)jt=[ce(),Y(1.84,.8,2.5,.2,Pt,0,1.25,0),Y(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...wt(Zt=>[-1.05,-.35,.35,1.05].map(we=>Y(.12,1.2,.12,.03,rt,Zt*.8,2.2,we))),Y(1.98,.2,2.65,.09,Pt,0,2.86,0),...wt(Zt=>[u(Z(.4,14),Zt>0?"#ffb3c1":"#ffe06b",0,1.95,Zt*.62),u(Z(.07,8),G,.14,2.02,Zt*.62+.36),u(Z(.07,8),G,-.14,2.02,Zt*.62+.36)]),...be];else if(Vt===7)jt=[ce(),Y(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),Y(1.9,.3,2.52,.04,Pt,0,1.42,0),...bt(2,2.2,.6,-.72,1.44,.6,w),Y(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),Y(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...be];else if(Vt===8)jt=[ce(),Y(1.75,.24,2.5,.06,"#c98d5c",0,1,0),Y(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),Y(.8,.75,.8,.06,Pt,.35,1.5,-.6),Y(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...be];else return je([...ne(Pt,2.6),...ve("#22252b",7,.4).map(Zt=>Zt.scale(1,1,.75))],1.3);return je(jt,1.3)}return{engineK:pt,tenderK:Ot}})(),lt=.5,gt=5,V=30,j=3.2,ot=(w,O,G)=>Math.max(O,Math.min(G,w)),Tt=(w,O,G)=>w+(O-w)*G,Dt=(w,O,G)=>{let rt=ot((G-w)/(O-w),0,1);return rt*rt*(3-2*rt)},Lt=(w,O=lt)=>{let G=[0];for(let Nt=1;Nt<w.length;Nt++)G.push(G[Nt-1]+w[Nt].distanceTo(w[Nt-1]));let rt=G.at(-1),Y=Math.max(2,Math.round(rt/O)),wt=[],Ht=0;for(let Nt=0;Nt<=Y;Nt++){let Q=rt*Nt/Y;for(;Ht<w.length-2&&G[Ht+1]<Q;)Ht++;wt.push(a().lerpVectors(w[Ht],w[Ht+1],ot((Q-G[Ht])/(G[Ht+1]-G[Ht]||1),0,1)))}return{p:wt,len:rt,n:wt.length-1}},$t=(w,O,G,rt)=>{let Y=Math.max(.05,Math.acos(ot(O.dot(rt),-1,1))),wt=Math.min(1.1,4/3*Math.tan(Y/4)/(2*Math.sin(Y/2))),Ht=w.distanceTo(G)*wt,Nt=w.clone().addScaledVector(O,Ht),Q=G.clone().addScaledVector(rt,-Ht),bt=[];for(let vt=0;vt<=30;vt++){let xt=vt/30,ct=1-xt;bt.push(a().addScaledVector(w,ct*ct*ct).addScaledVector(Nt,3*ct*ct*xt).addScaledVector(Q,3*ct*xt*xt).addScaledVector(G,xt*xt*xt))}return bt},Me=w=>a(w[0],0,w[1]),$=(w,O)=>{if(w.length<3)return Lt(w.map(Me)).p;let G=new Na(w.map(Me),!!O,"centripetal");return Lt(G.getPoints(w.length*8)).p},Xt=(w,O,G)=>{let rt=w.length,Y=w[G?(O+rt-3)%rt:Math.max(0,O-3)],wt=w[O],Ht=w[G?(O+3)%rt:Math.min(rt-1,O+3)],Nt=wt.x-Y.x,Q=wt.z-Y.z,bt=Ht.x-wt.x,vt=Ht.z-wt.z,xt=Math.hypot(Nt,Q),ct=Math.hypot(bt,vt);return xt<.1||ct<.1?0:Math.abs(Math.atan2(Nt*vt-Q*bt,Nt*bt+Q*vt))/((xt+ct)/2)},Rt=[],Se=[],gn=[],ms=(w,O)=>{let G=w.ways.filter(rt=>rt[0]===O||rt[1]===O).sort((rt,Y)=>rt[2]-Y[2]).map(rt=>rt[0]===O?rt[1]:rt[0]);return G.length?w.sw!==void 0&&G.includes(w.sw)?w.sw:G[0]:null},mi=null,gs=(w,O,G=1e9)=>{let rt=null,Y=G;for(let wt of Rt)wt.p.forEach((Ht,Nt)=>{let Q=Math.hypot(Ht.x-w,Ht.z-O);Q<Y&&(Y=Q,rt={e:wt,i:Nt,p:Ht,d:Q})});for(let wt of Se)for(let[Ht,Nt]of wt.ways)wt.arcs[Ht+"-"+Nt].p.forEach((Q,bt)=>{let vt=Math.hypot(Q.x-w,Q.z-O);vt<Y&&(Y=vt,rt={n:wt,w:Ht+"-"+Nt,i:bt,p:Q,d:vt})});return rt},oi=(w,O=.42,G={})=>new Sn({color:w,roughness:O,side:Kn,...G}),wl=(w,O)=>{let G=new sn(w,O);return G.castShadow=G.receiveShadow=!0,_.add(G),G},Tn=130,An=90,Vr=new ni;_.add(Vr),_.fog=null;let Wr=(w,O,G)=>{let rt=N(w,O,G);return rt.anisotropy=8,rt},ur=150,$i=108,El=x?10:14,Tl=Wr(ur*El,$i*El,(w,O,G)=>{let rt=(()=>{let pt=23;return()=>(pt=pt*16807%2147483647)/2147483647})();w.fillStyle="#1d1e27",w.fillRect(0,0,O,G);let Y=(pt,Ot,Vt,Pt,qt)=>{w.save(),w.translate(pt,Ot),w.rotate(Vt),w.scale(Pt,Pt),qt(),w.restore()},wt=(pt,Ot,Vt,Pt,qt=0)=>{w.fillStyle=Pt;for(let ce=0;ce<pt;ce++)w.save(),w.rotate(ce*2*Math.PI/pt),w.beginPath(),w.ellipse(0,-Ot/2-qt,Vt/2,Ot/2,0,0,7),w.fill(),w.restore()},Ht=(pt,Ot,Vt,Pt)=>{w.fillStyle=Pt,w.beginPath(),w.arc(pt,Ot,Vt,0,7),w.fill()},Nt=(pt,Ot,Vt,Pt)=>{w.fillStyle=Vt,w.beginPath(),w.moveTo(0,0),w.quadraticCurveTo(Ot,-pt*.45,0,-pt),w.quadraticCurveTo(-Ot,-pt*.45,0,0),w.fill(),w.strokeStyle=Pt,w.lineWidth=2.5,w.beginPath(),w.moveTo(0,0),w.lineTo(0,-pt*.85);for(let qt=1;qt<4;qt++)w.moveTo(0,-pt*qt*.2),w.lineTo(Ot*.32,-pt*(qt*.2+.13)),w.moveTo(0,-pt*qt*.2),w.lineTo(-Ot*.32,-pt*(qt*.2+.13));w.stroke()},Q={daisy(){wt(10,46,22,"#a86a80",6),wt(10,26,15,"#552a42",6),Ht(0,0,13,"#b98a3c"),Ht(0,0,6,"#6d4520")},blue(){wt(5,24,17,"#bcc2d2",2),wt(5,13,6,"#51609a",3),Ht(0,0,5,"#c09a4a")},tulip(){w.fillStyle="#934a62",w.beginPath(),w.moveTo(0,8),w.bezierCurveTo(-34,-6,-24,-44,-34,-60),w.quadraticCurveTo(-12,-46,-9,-34),w.quadraticCurveTo(-6,-58,0,-68),w.quadraticCurveTo(6,-58,9,-34),w.quadraticCurveTo(12,-46,34,-60),w.bezierCurveTo(24,-44,34,-6,0,8),w.fill(),w.strokeStyle="#6e3049",w.lineWidth=4,w.beginPath(),w.moveTo(0,0),w.lineTo(0,-40),w.stroke()},bud(){Ht(0,-18,22,"#7d4137"),w.fillStyle="#7d4137",w.beginPath(),w.moveTo(-14,-32),w.lineTo(-8,-56),w.lineTo(0,-40),w.lineTo(8,-56),w.lineTo(14,-32),w.fill(),w.strokeStyle="#a06a54",w.lineWidth=3;for(let pt of[-9,0,9])w.beginPath(),w.moveTo(pt*.4,0),w.quadraticCurveTo(pt*1.4,-18,pt*.5,-36),w.stroke()},olive(){for(let pt of[-.7,0,.7])Y(0,0,pt,1,()=>Nt(74-Math.abs(pt)*22,30,"#59624a","#3f4836"))},gold(){for(let pt of[-1,-.35,.35,1])Y(0,0,pt,1,()=>Nt(62-Math.abs(pt)*14,22,"#8d632c","#65431e"))},heart(){w.fillStyle="#525c44",w.beginPath(),w.moveTo(0,10),w.bezierCurveTo(-52,-14,-34,-60,0,-36),w.bezierCurveTo(34,-60,52,-14,0,10),w.fill(),w.strokeStyle="#39432f",w.lineWidth=3,w.beginPath(),w.moveTo(0,8),w.lineTo(0,-34),w.moveTo(0,-6),w.lineTo(18,-26),w.moveTo(0,-6),w.lineTo(-18,-26),w.stroke()}};w.lineCap="round";for(let pt=0;pt<170;pt++){w.strokeStyle=pt%3?"#4f463c":"#48513f",w.lineWidth=5+rt()*6;let Ot=rt()*O,Vt=rt()*G,Pt=rt()*7;w.beginPath(),w.moveTo(Ot,Vt);for(let qt=0;qt<4;qt++){let ce=[Ot+Math.cos(Pt)*90,Vt+Math.sin(Pt)*90];Pt+=(rt()-.5)*2.2,Ot=ce[0]+Math.cos(Pt)*90,Vt=ce[1]+Math.sin(Pt)*90,w.quadraticCurveTo(...ce,Ot,Vt)}w.stroke()}let bt=[],vt=(pt,Ot,Vt,Pt)=>{for(let qt=0,ce=0;qt<Vt*9&&ce<Vt*.42;qt++){let be=rt()*O,jt=rt()*G;bt.some(Zt=>Math.hypot(Zt[0]-be,Zt[1]-jt)<Zt[2]+Ot)||(bt.push([be,jt,Ot]),ce++,Y(be,jt,rt()*6.28,Pt*(.85+rt()*.3),Q[pt]))}};vt("daisy",62,95,1.25),vt("tulip",56,110,1.1),vt("olive",46,190,1.15),vt("gold",44,130,1.1),vt("heart",40,130,1),vt("bud",36,100,1),vt("blue",24,620,1.05);for(let pt=0;pt<1500;pt++)Ht(rt()*O,rt()*G,3+rt()*3.5,"#a9a08e");let xt=150;for(let[pt,Ot,Vt,Pt]of[[0,0,O,xt],[0,G-xt,O,xt],[0,0,xt,G],[O-xt,0,xt,G]])w.fillStyle="#191a22",w.fillRect(pt,Ot,Vt,Pt);w.strokeStyle="#4a3d33",w.lineWidth=86,w.strokeRect(82,82,O-164,G-164),w.strokeStyle="#82765f",w.lineWidth=5,w.strokeRect(34,34,O-68,G-68),w.strokeRect(130,130,O-260,G-260);let ct=(pt,Ot,Vt,Pt,qt)=>{let ce=Math.round(Math.hypot(Vt-pt,Pt-Ot)/78);for(let be=0;be<=ce;be++){let jt=pt+(Vt-pt)*be/ce,Zt=Ot+(Pt-Ot)*be/ce;be%2?Y(jt,Zt,0,1,()=>{wt(6,24,14,"#b8b0a0",2),Ht(0,0,5,"#b98a3c")}):Y(jt,Zt,qt,1,()=>{for(let we of[-1,1])Y(0,0,we*1.9,1,()=>Nt(38,17,"#8d8b78","#66655a"))})}};ct(82,82,O-82,82,q),ct(82,G-82,O-82,G-82,q),ct(82,82,82,G-82,0),ct(O-82,82,O-82,G-82,0);for(let pt=0;pt<9e4;pt++)w.globalAlpha=.07,w.fillStyle=pt%2?"#fff":"#000",w.fillRect(rt()*O,rt()*G,3,3);w.globalAlpha=1}),fr=Wr(2048,2048,(w,O,G)=>{for(let rt=0;rt<16;rt++){let Y=-c()*500;for(;Y<O;){let wt=420+c()*620;w.save(),w.beginPath(),w.rect(Y,rt*G/16,wt,G/16),w.clip(),w.translate(Y,rt*G/16),I(["#c98a3e","#bf7f34","#d0924a","#b9782f"][c()*4|0],"#7a4715",12)(w,wt,G/16),w.fillStyle="#7a4a1a",w.globalAlpha=.55,w.fillRect(0,0,wt,2.5),w.fillRect(0,0,2.5,G/16),w.restore(),Y+=wt}}});fr.wrapS=fr.wrapT=Lr,fr.repeat.set(9,9);let Ki=new ni;{let w=new sn(R(ur,.5,$i,.2),oi("#191a22",1));w.position.y=-.3,w.receiveShadow=!0;let O=new sn(new Ds(ur,$i),new Sn({map:Tl,roughness:1,color:"#b9b2ad"}));O.rotation.x=-q,O.position.y=-.02,O.receiveShadow=!0,Ki.add(w,O),_.add(Ki)}let Ja=new Sn({map:N(256,256,(w,O,G)=>{w.clearRect(0,0,O,G);for(let rt=0;rt<5200;rt++){w.globalAlpha=.1+c()*.16,w.strokeStyle=rt%2?"#fff":"#000",w.lineWidth=1;let Y=c()*O,wt=c()*G,Ht=c()*7;w.beginPath(),w.moveTo(Y,wt),w.lineTo(Y+Math.cos(Ht)*4,wt+Math.sin(Ht)*4),w.stroke()}},[26,18]),transparent:!0,roughness:1,depthWrite:!1,opacity:.55});{let w=new sn(new Ds(ur,$i),Ja);w.rotation.x=-q,w.position.y=.005,w.receiveShadow=!0,Ki.add(w)}let dr=new sn(new Ds(1300,1300),new Sn({map:fr,roughness:.3}));dr.rotation.x=-q,dr.rotation.z=.1,dr.receiveShadow=!0,_.add(dr);let ji=[["Meadow","#7fb45a","#6aa04a","#94c56a"],["Seaside","#f3dca2","#e3c884","#f9e9bd"],["Desert","#e8ae6b","#dc9a55","#f0bf80"],["Snow","#dfeaf1","#c6d9e5","#f7fbfd"],["Night town","#35506b","#2b435c","#3d5a76"],["Moon","#a5a3bd","#8f8da9","#b6b4cb"],["Jungle","#4f9a4a","#3d853f","#62ab55"],["Dino valley","#b9b06a","#a39a55","#c9c07c"],["Candy land","#ffd3e6","#ffbfdb","#ffe9f3"],["Under the sea","#2f8fb8","#23799f","#3a9fc6"],["Big city","#a9b6bd","#96a4ac","#b8c4ca"]],P=[["#fff","#ffe27a","#ff9ac0"],["#e9cb86","#fff"],["#c8803f"],["#fff"],["#ffe27a","#fff"],null,["#2f7a38","#ffb0d0"],["#8f8a4e"],["#ff86bd","#9edcf5","#fff","#ffe27a"],["#bfe9f7"],["#d3dce1"]],tt=w=>Wr(x?900:1400,x?648:1008,(O,G,rt)=>{let[,Y,wt,Ht]=ji[w],Nt=G/1400,Q=w*977+13,bt=()=>(Q=Q*16807%2147483647)/2147483647;O.fillStyle=Y,O.fillRect(0,0,G,rt);for(let xt=0;xt<46;xt++)O.globalAlpha=.42,O.fillStyle=xt%2?wt:Ht,O.beginPath(),O.ellipse(bt()*G,bt()*rt,(60+bt()*120)*Nt,(40+bt()*70)*Nt,bt()*3,0,7),O.fill();if(O.globalAlpha=1,w===5)for(let xt=0;xt<26;xt++){let ct=bt()*G,pt=bt()*rt,Ot=(10+bt()*34)*Nt;O.fillStyle=Ht,O.beginPath(),O.arc(ct,pt,Ot,0,7),O.fill(),O.fillStyle=wt,O.beginPath(),O.arc(ct+Ot*.12,pt+Ot*.12,Ot*.78,0,7),O.fill()}if(w===10){O.strokeStyle="#c4ced4",O.lineWidth=5*Nt;for(let xt=100;xt<1300;xt+=150)for(let ct=70;ct<900;ct+=145)O.strokeRect(xt*Nt,ct*Nt,96*Nt,90*Nt)}if(w===9||w===1){O.strokeStyle=w===9?"#8fd0e6":"#e0c37c",O.lineWidth=4*Nt,O.lineCap="round";for(let xt=0;xt<70;xt++){let ct=bt()*G,pt=bt()*rt;O.beginPath(),O.moveTo(ct-24*Nt,pt),O.quadraticCurveTo(ct-12*Nt,pt+13*Nt,ct,pt),O.quadraticCurveTo(ct+12*Nt,pt-13*Nt,ct+24*Nt,pt),O.stroke()}}if(w===2||w===7){O.strokeStyle=wt,O.lineWidth=6*Nt;for(let xt=0;xt<34;xt++){let ct=bt()*G,pt=bt()*rt;O.beginPath(),O.moveTo(ct-50*Nt,pt),O.quadraticCurveTo(ct,pt-20*Nt,ct+50*Nt,pt),O.stroke()}}let vt=P[w];if(vt)for(let xt=0;xt<230;xt++)O.fillStyle=vt[xt%vt.length],w===8?(O.save(),O.translate(bt()*G,bt()*rt),O.rotate(bt()*6),O.fillRect(-9*Nt,-2.5*Nt,18*Nt,5*Nt),O.restore()):(O.beginPath(),O.arc(bt()*G,bt()*rt,(w===4?2:2.6+bt()*2.6)*Nt,0,7),O.fill());O.strokeStyle=wt,O.lineWidth=34*Nt,O.strokeRect(0,0,G,rt),O.setLineDash([16*Nt,12*Nt]),O.strokeStyle="#ffffffb0",O.lineWidth=4*Nt,O.strokeRect(17*Nt,17*Nt,G-34*Nt,rt-34*Nt)}),mt=null,ut=-1,dt=B.color.clone(),_e=["Animals","Logs","Presents","Balloons","Coal","Coach","Ducks","Sweets","Gold","Pool","Rocket","Dinosaur","Cake"],ee={},le=(w,O)=>{let G=ee[w]||=(()=>{let Y=O();return Y.removeFromParent(),Y.userData={},Y})(),rt=G.clone();return rt.wheels=rt.children.filter(Y=>Y.geometry===Jt),rt},ye=(w,O=0)=>le("e"+w+"-"+O,()=>F(O,fe[w])),Be=(w,O=0)=>le("t"+w+"-"+O,()=>W(O,fe[w])),Ye=(w,O)=>le("w"+w+(w===5?"-"+O:""),()=>je([...ne(w===5?fe[O]:Ke[w]||"#8a4fb5",3.4),...We[w](fe[O])],1.7)),xe=w=>Wt[w]?Wt[w]():He[w](),tn=oi("#26272c",.45),Qe=(...w)=>{let O=new ni;return w.forEach(G=>{G.isObject3D||(G=_t(G)),O.add(G)}),O.traverse(G=>{G.isMesh&&(G.castShadow=G.receiveShadow=!0)}),O},ln={tunnel(){let w=(O,G,rt,Y,wt,Ht,Nt,Q,bt)=>{let vt=new cs(G,O,Y-rt,wt,Ht,!0).toNonIndexed(),xt=vt.attributes.position;for(let qt=0;qt<xt.count;qt++){let ce=xt.getX(qt),be=xt.getY(qt),jt=xt.getZ(qt),Zt=1+Math.sin(Math.round(Math.atan2(jt,ce)*wt/6.283)*2.7+Math.round(be*2)*1.9)*bt;xt.setXYZ(qt,ce*Zt,be,jt*Zt)}vt.computeVertexNormals(),vt.deleteAttribute("uv");let ct=new Float32Array(xt.count*3),pt=new ke(Nt),Ot=new ke(Q),Vt=new ke;for(let qt=0;qt<xt.count;qt+=3){Vt.lerpColors(pt,Ot,Dt(.15,.85,(xt.getY(qt)+xt.getY(qt+1)+xt.getY(qt+2))/3/(Y-rt)+.5));for(let ce=0;ce<3;ce++)Vt.toArray(ct,(qt+ce)*3)}vt.setAttribute("color",new Jn(ct,3));let Pt=new sn(vt,new Sn({vertexColors:!0,roughness:.5,flatShading:!0,side:Kn}));return Pt.position.y=(rt+Y)/2,Pt};return Qe(w(9.6,7.2,0,6.4,20,3,"#a5623c","#2c9a4a",.035),w(7.3,4,6.2,10.6,15,3,"#238a40","#45b562",.06),w(4.1,.02,10.4,15.4,12,3,"#b9d8c0","#ffffff",.09))},crane(){let w=[];for(let Y of[-2.5,2.5])for(let wt of[-2.5,2.5])w.push(u(U(.5,.5,6.4,14),"#e3b57a",Y,3.4,wt));for(let Y of[-2.9,2.9])w.push(u(R(1.8,.45,7.6,.12),"#5b6068",Y,.2,0));w.push(u(R(6.2,.7,6.2,.15),"#f5c518",0,6.6,0));for(let Y of[-2.4,2.4])for(let wt of[-2.4,2.4])w.push(u(R(.9,3.6,.9,.1),"#f5c518",Y,8.6,wt));w.push(u(R(6.4,.6,6.4,.15),"#f5c518",0,10.5,0),u(U(2.2,3.7,1.5,4),"#f5c518",0,11.4,0,0,Math.PI/4),u(U(2,2,.8,24),"#2b2c31",0,12.4,0));let O=[u(R(2.4,2.6,2.6,.15),"#f5c518",0,1.4,0),u(R(2.6,1.2,2.2,.1),"#2b2c31",0,1.4,-3)];for(let Y of[-.8,.8])for(let wt of[1.2,2.7])O.push(u(R(.32,.32,12,.03),"#f5c518",Y,wt,6.5));for(let Y=0;Y<6;Y++)for(let wt of[-.8,.8])O.push(u(R(.16,2.1,.16,.02),Y%2?"#2b2c31":"#f5c518",wt,1.95,1.6+Y*1.75,Y%2?.75:-.75));O.push(u(U(.06,.06,8,5),"#e6e6e6",0,-2.4,11.4),u(Z(.7),"#d9322a",0,-6.8,11.4),u(new _i(.7,.2,8,18),"#2b2c31",0,-7.9,11.4));let G=_t(O);G.position.y=12.8,G.rotation.y=-q;let rt=Qe(w,G);return rt.wake=(Y,wt)=>{G.rotation.y=-q+Y*1.5+(p?0:Math.sin(wt*.6)*.06*Y)},rt},rainbow(){let w=(O,G,rt,Y)=>{let wt=new qi;wt.absarc(0,0,G,0,Math.PI,!1),wt.absarc(0,0,O,Math.PI,0,!0);let Ht=new sn(new hs(wt,{depth:Y,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,curveSegments:26}),oi(rt,.45));return Ht.position.set(0,4.2,-Y/2),Ht};return Qe(w(3.6,6.6,"#e9c48c",1.6),w(5.4,6.1,"#f07fae",1.9),w(4.7,5.4,"#ffd45e",1.95),w(3.95,4.7,"#f5f0ff",1.9),w(3.4,4,"#c98be0",2),[u(R(1.6,5.2,1.5,.15),"#ef86b6",-5,2.4,0),u(R(1.6,5.2,1.5,.15),"#ef86b6",5,2.4,0),...[-1,1].flatMap(O=>[u(Z(1.1),"#bfe0f2",O*5.6,4.6,.3),u(Z(1.3),"#dff0fa",O*4.6,4.9,.3),u(Z(.9),"#bfe0f2",O*3.8,4.5,.3)])])},gates(){let w=[-1,1].map(Nt=>{let Q=new ni;return Q.position.set(Nt*2.9,1.5,Nt*1.2),Q.add(_t([...Array(6)].map((bt,vt)=>u(R(.95,.34,.3,.05),vt%2?"#d9322a":"#f7f5ef",-Nt*(.5+vt*.93),0,0)))),Q.rotation.z=-Nt*1.35,[Q,Nt]}),O=Qe([u(R(3.2,.3,4.2,.1),"#6b7078",-3,.02,0),u(R(3.2,.3,4.2,.1),"#6b7078",3,.02,0),...[-1,1].flatMap(Nt=>[u(U(.42,.5,1.7,14),"#cfd3d8",Nt*2.9,.85,Nt*1.2),u(Z(.34),"#d9322a",Nt*2.9,2,Nt*1.2)])],...w.map(Nt=>Nt[0])),G=_t([u(R(17,.1,3.2,.04),"#6b7078",0,.03,0),...[-6.6,-4.6,4.6,6.6].map(Nt=>u(R(1,.04,.22,.01),"#ffffff",Nt,.1,0))]);G.receiveShadow=!0;let rt=Qe(He.car("#2f77b8"));rt.scale.setScalar(.8),rt.rotation.y=q,rt.position.set(-7,.12,0),O.add(G,rt);let Y=-7,wt=1,Ht=0;return O.wake=(Nt,Q)=>{w.forEach(([xt,ct])=>{xt.rotation.z=-ct*(1-Nt)*1.35});let bt=Math.min(.1,Math.max(0,Q-Ht));Ht=Q,!(Nt>.12&&(wt>0?Y<-4.2&&Y>-5.4:Y>4.2&&Y<5.4))&&!p&&(Y+=wt*bt*(Math.abs(Y)<5?5:2.6)),Y>7.4&&(Y=7.4,wt=-1),Y<-7.4&&(Y=-7.4,wt=1),rt.position.x=Y,rt.position.y=.12+(Math.abs(Y)<2.2?.5*(1-Math.abs(Y)/2.2):0),rt.rotation.y=wt*q},O.bell=1,O.busy=1,O},stop(){let w=[];for(let Y of[-1,1])w.push(u(R(2.6,.7,9,.1),"#efcb95",Y*3.1,.3,0),u(U(.3,.3,5,12),"#e3b57a",Y*3.4,3,3),u(U(.3,.3,5,12),"#e3b57a",Y*3.4,3,-3),u(R(3,.35,8.6,.06),"#c8202c",Y*3.2,5.6,0,0,0,Y>0?-.2:.2));let O=[[12,3,1],[9,-3,-1],[5,3.1,-1.6],[1,-3.1,1.7]].map(([Y,wt,Ht])=>{let Nt=_t(Ft(Y).map(Q=>Q.scale(.7,.7,.7)));return Nt.position.set(wt,.65,Ht),Nt}),G=Qe(w,...O),rt=0;return O[2].visible=O[3].visible=!1,G.board=()=>(rt++,O.forEach((Y,wt)=>{Y.visible=wt<2==(rt%2===0)}),O.filter(Y=>Y.visible).map(Y=>Y.position)),G},signal(){let w=_t([u(R(1.5,3.1,.8,.25),"#23262b",0,0,0),u(R(1.7,.25,1.3,.08),"#23262b",0,1.55,.2)]),O=[["#ff3b2f",.75],["#3ddc63",-.7]].map(([rt,Y])=>{let wt=new sn(new Ns(.52,18,12),new Sn({color:rt,emissive:rt,emissiveIntensity:1.5}));return wt.position.set(0,Y,.32),w.add(wt),wt});w.position.y=6.4;let G=Qe([u(U(1.1,1.3,.6,20),"#8b9096",0,.3,0),u(U(.24,.24,5,12),"#f7f5ef",0,2.8,0),u(U(.26,.26,.8,12),"#d9322a",0,2.2,0),u(U(.26,.26,.8,12),"#d9322a",0,3.8,0)],w);return G.children[0].scale.setScalar(1),G.face=()=>{w.rotation.y=-G.rotation.y+(innerHeight>innerWidth?q:0)+0},G.red=rt=>{O[0].material.emissiveIntensity=rt?1.6:0,O[0].material.color.set(rt?"#ff3b2f":"#5a1c18"),O[1].material.emissiveIntensity=rt?0:1.6,O[1].material.color.set(rt?"#1d4a29":"#3ddc63")},G.red(!1),G},tank(){let w=_t([u(U(.2,.2,3.4,12),"#5b6068",0,0,1.7,q),u(U(.3,.24,1.1,12),"#5b6068",0,-.5,3.3)]);w.position.set(0,5,1.5),w.rotation.x=-.9;let O=Qe([...[-1.2,1.2].flatMap(G=>[-1.2,1.2].map(rt=>u(R(.4,4.4,.4,.05),"#9a6435",G,2.2,rt))),u(R(3.4,.35,3.4,.1),"#7a4d22",0,4.4,0),u(U(1.9,1.9,2.8,26),"#b5733f",0,5.95,0),...[5,6.8].map(G=>u(U(1.96,1.96,.22,26),"#3a3f46",0,G,0)),u(new Ci(2.3,1.5,26),"#2f77b8",0,8.1,0)],w);return O.wake=G=>{w.rotation.x=-.9*(1-G)},O},fast(){return Qe([u(U(.2,.2,4,10),"#f7f5ef",0,2,0),u(U(1.7,1.7,.3,30),"#3a9a4c",0,4.6,0,q),u(U(1.4,1.4,.36,30),"#ffffff",0,4.6,0,q),u(Z(.55),"#c98d5c",0,4.25,.2,0,0,0,1.25,.85,.3),u(Z(.38),"#c98d5c",.62,4.62,.2,0,0,0,1,1,.4),u(Z(.2),"#c98d5c",.45,5.2,.2,0,0,.35,.8,2.4,.5),u(Z(.2),"#c98d5c",.72,5.2,.2,0,0,.1,.8,2.4,.5),u(Z(.18),"#ffffff",-.72,4.35,.24),u(Z(.07),"#1a1210",.76,4.7,.38)])},slow(){return Qe([u(U(.2,.2,4,10),"#f7f5ef",0,2,0),u(U(1.7,1.7,.3,30),"#f26a1b",0,4.6,0,q),u(U(1.4,1.4,.36,30),"#ffffff",0,4.6,0,q),u(Z(.7),"#3a9a4c",-.08,4.5,.2,0,0,0,1.15,.85,.35),u(Z(.3),"#8fd06a",.85,4.45,.2,0,0,0,1,1,.5),...[-.5,.35].map(w=>u(Z(.2),"#8fd06a",w,3.95,.2,0,0,0,1,1.1,.5)),u(Z(.07),"#1a1210",.95,4.52,.36)])},towers(){let w=[];for(let O of[-1,1]){for(let G of[-2.2,2.2])for(let rt of[-.6,.6])w.push(u(R(.45,9.5,.45,.05),"#1f2024",G,4.75,O*7+rt));w.push(u(R(6.2,.8,2.5,.12),"#2b2c31",0,9.7,O*7))}for(let O of[-1.95,1.95]){w.push(u(R(.22,.28,14,.03),"#1f2024",O,8,0));for(let G=0;G<6;G++)w.push(u(R(.18,.18,3,.03),"#1f2024",O,8.7,-5.5+G*2.2,G%2?.7:-.7))}return Qe(w)}};We.bricks=()=>[0,1].flatMap(w=>[...Array(4-w)].flatMap((O,G)=>[-.4,.4].map(rt=>u(R(.7,.42,.66,.04),(G+w)%2?"#c8512f":"#d9683f",rt,1.5+w*.44,(G-(3-w)/2)*.7)))),We.stones=()=>ve(["#9aa1a8","#7f878f","#b3babf"],11,.44),We.paint=()=>[0,1,2].flatMap(w=>[u(U(.42,.42,.9,18),"#dfe5ea",w%2?.35:-.35,1.7,(w-1)*.95),u(U(.36,.36,.06,18),fe[[0,2,1][w]],w%2?.35:-.35,2.17,(w-1)*.95),u(U(.44,.44,.4,18),fe[[0,2,1][w]],w%2?.35:-.35,1.66,(w-1)*.95)]);let fn={signal:1,tank:1,fast:1,slow:1},zn={roundhouse:1.9,helipad:1.6,windmill:1.25,lighthouse:1.1,castle:1.35,house:1.35,barn:1.3,ferris:1.35,tree:1.35,pine:1.35,palm:1.3,flower:1.2,pond:1.3,boat:1.3,dumper:1.3,rocket:1.2,volcano:1.3,snowman:1.2,chest:1},de={Railway:["stop","signal","gates","crane","tank","rainbow","roundhouse","turntable","tunnel","towers","fast","slow","helipad","peak","logs","bricks","dumper","blackbridge","chopper"],Town:["house","shop","barn","castle","windmill","lighthouse","tower","fountain","auto","lamp","snowman"],Nature:["tree","pine","palm","jungle","flower","bloom","mushroom","pond","cactus","rock","volcano","coral"],Fun:["ferris","circus","balloon","rocket","dome","boat","lolly","cupcake","cane","parasol","egg","chest"],Animals:[0,1,9,13,18,21,26,32,2,5,6,8,12,14,15,16,3,4,7,10,11,17,19,20,22,23,24,25,27,28,29,30,31].map(w=>"critter"+w)},Hn={Trains:b.map((w,O)=>"eng"+O),Paint:fe.map((w,O)=>"pnt"+O),Cars:[0,3,2,7,11,12,10,9,6,1,4,5,8].map(w=>"wag"+w)},$e={signal:"Signal",tank:"Water tower",fast:"Go fast",slow:"Go slow",bricks:"Bricks",stones:"Stones",tunnel:"Mountain",stop:"Station",gates:"Crossing",crane:"Crane",rainbow:"Paint shop",towers:"Bridge",roundhouse:"Engine shed",helipad:"Helicopter",house:"House",barn:"Barn",castle:"Castle",windmill:"Windmill",lighthouse:"Lighthouse",ferris:"Big wheel",rocket:"Rocket",dumper:"Truck",tree:"Trees",pine:"Fir trees",palm:"Palm",flower:"Flowers",pond:"Pond",volcano:"Volcano",snowman:"Snowman",boat:"Boat",chest:"Treasure",turntable:"Turntable",chopper:"Chopper",peak:"Snowy peak",logs:"Logs",blackbridge:"Black bridge",shop:"Shop",tower:"Tower",fountain:"Fountain",auto:"Car",lamp:"Lamp",jungle:"Big leaf",bloom:"Blooms",mushroom:"Mushroom",cactus:"Cactus",rock:"Rocks",coral:"Coral",circus:"Circus",balloon:"Balloon",dome:"Space dome",lolly:"Lollipop",cupcake:"Cupcake",cane:"Candy cane",parasol:"Parasol",egg:"Dino egg"};["Red","Blue","Yellow","Purple","Orange","White","Black"].forEach((w,O)=>{$e["pnt"+O]=w}),b.forEach((w,O)=>{$e["eng"+O]=w[0]}),_e.forEach((w,O)=>{$e["wag"+O]=w}),ht.forEach((w,O)=>{$e["critter"+O]=w[0]});let Gn={signal:2,tank:2.8,fast:2,slow:2,bricks:2.6,tunnel:9.5,crane:4.5,rainbow:5,towers:4,stop:5,gates:4,roundhouse:7,helipad:6,turntable:5,peak:5.5,blackbridge:4.5,castle:4.5,circus:4,ferris:4,volcano:4.5,pond:4};Wt.bricks=()=>[0,1,2].flatMap(w=>[...Array(4-w)].flatMap((O,G)=>[-.75,.75].map(rt=>u(R(1.35,.75,1.35,.06),(G+w)%2?"#c8512f":"#d9683f",(G-(3-w)/2)*1.45,.42+w*.78,rt)))),Wt.stones=()=>[...Array(9)].map((w,O)=>u(Z(1,7),["#9aa1a8","#7f878f","#b3babf"][O%3],Math.sin(O*2.4)*1.7*(O<7?1:.3),O<7?.6:1.7,Math.cos(O*2.4)*1.7*(O<7?1:.3)));let Xr=(()=>{let w=new qi;for(let G=0;G<10;G++){let rt=G*Math.PI/5-q,Y=G%2?.42:.95;w[G?"lineTo":"moveTo"](Math.cos(rt)*Y,Math.sin(rt)*Y)}w.closePath();let O=new hs(w,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return O.rotateZ(Math.PI),O})(),an=a(),jn=a(),Ge=a(),Vn=a(0,0,1),gi=a(0,1,0),mn=new un,wn=new Ti,li=0,pr=70,mr=new ir(Z(.5,8),new Sn({roughness:1,transparent:!0,opacity:.9}),pr),Al=[...Array(pr)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),Rl=0;mr.frustumCulled=!1,_.add(mr);let Md=new ke("#fff");for(let w=0;w<pr;w++)mr.setColorAt(w,Md);let C0={at:null},ki=(w,O,G,rt,Y,wt,Ht,Nt,Q,bt)=>{Object.assign(Al[Rl],{x:w,y:O,z:G,vx:rt,vy:Y,vz:wt,l:Nt,m:Nt,s:Q,g:bt}),mr.setColorAt(Rl,Md.set(Ht)),mr.instanceColor.needsUpdate=!0,Rl=(Rl+1)%pr},b2=w=>{let O=C0.at;for(let G=0;G<w;G++)an.set(0,3.6,1.55).applyMatrix4(O.matrixWorld),ki(an.x,an.y,an.z,(c()-.5)*1.2,2.6+c()*1.6,(c()-.5)*1.2,"#ffffff",1.2,.5+c()*.4,-.5)},Cl=w=>{for(let O=0;O<50;O++)ki(w.x+(c()-.5)*5,w.y+4,w.z+(c()-.5)*5,(c()-.5)*13,7+c()*8,(c()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][O%5],1.9,.6,11)},nu={L:"#2f74d0",M:"#2f8f4a",R:"#ff8a2a"},gr={};for(let w in nu){let O=new qi([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(Y=>new Gt(...Y))),G=new sn(new hs(O,{depth:.3,bevelEnabled:!1}),new Sn({color:nu[w],emissive:nu[w],emissiveIntensity:.6}));G.geometry.rotateX(q);let rt=new ni;rt.add(G),rt.visible=!1,_.add(rt),gr[w]=rt}let P0=()=>{let w=(Q,bt,vt,xt,ct=40,pt=Ot=>[Math.cos(Ot),Math.sin(Ot)])=>[...Array(ct)].map((Ot,Vt)=>{let[Pt,qt]=pt(Vt/ct*Math.PI*2);return[Q+Pt*vt,bt+qt*xt]}),O=(Q,bt,vt)=>$(Q.p,Q.c).reduce((xt,ct)=>Math.hypot(ct.x-bt,ct.z-vt)<Math.hypot(xt[0]-bt,xt[1]-vt)?[ct.x,ct.z]:xt,[1e4,1e4]),G=(Q,bt)=>bt?{c:1,p:pe(Q,!0)}:{p:pe(Q,!1)},rt=G(w(65,46,52,32,60,Q=>[Math.sin(Q),Math.sin(2*Q)]),1),Y=G(w(65,45,54,35),1),wt=G([O(Y,24,18),[40,30],[58,42],[78,46],[98,58],O(Y,108,68)]),Ht=G([O(Y,65,80),[60,66],[44,60],[30,58]]),Nt=G([[14,20],[40,12],[70,14],[104,12],[118,30],[112,52],[90,58],[72,44],[52,34],[36,46],[38,66],[60,78],[90,78],[112,74]]);return[{name:"Over and under",lines:[rt],trains:[[0,40,30,0,[0,3]],[1,90,60,0,[7]]],toys:[["tunnel",22,20],["rainbow",108,70],["stop",107,16],["gates",22,74],["tree",64,14],["house",66,80],["windmill",12,46],["critter0",117,44]],over:[]},{name:"Mountain loop",lines:[Y,wt,Ht],land:0,trains:[[2,100,20,0,[1,2]],[1,40,70,3,[6]]],water:[{p:pe([[46,-1],[44,16],[50,30],[52,56],[62,74],[58,91]],!1)}],toys:[["tunnel",65,10],["crane",118,40],["stop",14,52],["gates",84,79],["roundhouse",40,72],["tree",84,28],["critter26",96,40],["pond",70,60]],over:[]},{name:"Long way home",lines:[Nt],trains:[[3,60,13,0,[12,11,10]]],toys:[["rainbow",70,14],["tunnel",112,50],["towers",60,78],["stop",37,56],["castle",84,39],["volcano",20,60],["critter21",46,52],["flower",96,68]],over:[]}]};{let su=function(o){Y=(G.water||[]).map(M=>({w:M.w||7,c:M.c,p:$(M.p,M.c).filter((E,L,k)=>L%3===0||L===k.length-1)}));let f=[],m=[];for(let M of Y){let E=Qt(M.p);for(let[L,k,K]of[[f,M.w/2+1.1,.05],[m,M.w/2,.1]]){let nt=te(E,[[-k,K],[k,K]],!1),ft=nt.attributes.uv,Ut=nt.attributes.position;for(let St=0;St<ft.count;St++)ft.setXY(St,E[St%2,Math.floor(St/2)%E.length].d/9,(St%2?k:-k)/9);if(L.push(nt),!M.c)for(let St of[M.p[0],M.p.at(-1)]){let Ct=iu(St.x,K,St.z,k);for(let kt=0;kt<Ct.attributes.uv.count;kt++)Ct.attributes.uv.setXY(kt,Ct.attributes.position.getX(kt)/9,Ct.attributes.position.getZ(kt)/9);L.push(Ct)}}}for(let[M,E]of[[f,Nn],[m,qr]])if(M.length){let L=new sn(Za(M),E);L.receiveShadow=!0,o.add(L)}},te=function(o,f,m=!0,M=0){let E=[],L=[],k=[],K=f.length,nt=(Ut,St)=>[Ut.p.x+Ut.s.x*St[0],Ut.p.y+St[1]+M,Ut.p.z+Ut.s.z*St[0]];for(let Ut=0;Ut<(m?K:K-1);Ut++){let St=f[Ut],Ct=f[(Ut+1)%K],kt=E.length/3;o.forEach(re=>{E.push(...nt(re,St),...nt(re,Ct)),L.push(re.d/9,St[0]*.22+St[1]*.2,re.d/9,Ct[0]*.22+Ct[1]*.2)});for(let re=0;re<o.length-1;re++,kt+=2)k.push(kt,kt+2,kt+1,kt+1,kt+2,kt+3)}let ft=new Dn;return ft.setAttribute("position",new on(E,3)),ft.setAttribute("uv",new on(L,2)),ft.setIndex(k),ft.computeVertexNormals(),ft},Yr=function(o,f,m,M,E=!0){let L=o.at(-1).d-o[0].d,k=Math.max(1,Math.round(L/9)),K=[0];for(let nt=1,ft=0;nt<k;nt++){for(;ft<o.length-1&&o[ft].d-o[0].d<L*nt/k;)ft++;ft>K.at(-1)+1&&ft<o.length-2&&K.push(ft)}K.push(o.length-1);for(let nt=0;nt<K.length-1;nt++)f.push(bn(te(o.slice(K[nt],K[nt+1]+1),Ce),vn++)),(nt||E)&&M.push(Ll(o,K[nt]));E&&M.push(Ll(o,o.length-1,-1));for(let nt of[-At,At])m.push(te(o,[[nt-.15,Mt-.145],[nt+.15,Mt-.145]],!1))},Zr=function(){vn=0,pi(G),Q.forEach(St=>{St.by=void 0}),_r(Nt);let o=Nt=new ni;_.add(o);let f=(St,Ct,kt=!0)=>{if(!St.length)return;let re=new sn(Za(St),Ct);re.castShadow=kt,re.receiveShadow=!0,o.add(re)},m=[],M=[],E=[],L=[],k=[],K=[],nt=G.dark?we:Ae,ft=St=>St.filter((Ct,kt)=>kt%2===0||kt===St.length-1);su(o);for(let St of Rt){let Ct=Qt(ft(St.p));if(G.dark){m.push(te(Ct,Ce));for(let zt=0;zt<Ct.length;zt+=8){let Pe=Ct[zt];L.push(u(new Ri(2.62,.03,.09),"#aab3bb",Pe.p.x,Pe.p.y+Mt+.002,Pe.p.z,0,Math.atan2(Pe.t.x,Pe.t.z)))}}else{let zt=[];Yr(Ct,m,E,zt),zt.forEach(Pe=>Bs(Pe,L))}for(let zt=4;zt<St.p.length-2;zt+=12){let Pe=St.p[zt],ue=St.p[zt-1],hn=St.p[zt+1];Pe.y<.9||Rt.some(Tr=>Tr.p.some((ia,Ql)=>ia.y<Pe.y-2.5&&(Tr!==St||Math.abs(Ql-zt)>12)&&(ia.x-Pe.x)**2+(ia.z-Pe.z)**2<9))||k.push(u(R(2.1,Pe.y,.9,.08),["#d9432f","#f2b632","#2f77b8","#e8c08a"][k.length%4],Pe.x,Pe.y/2,Pe.z,0,Math.atan2(hn.x-ue.x,hn.z-ue.z)))}let kt=[],re=()=>{if(kt.length>3)for(let zt of[-1,1])K.push(te(kt,[[zt*1.32,-.1],[zt*1.32,.8],[zt*1.56,.8],[zt*1.56,-.1]]));kt=[]};if(Ct.forEach(zt=>{zt.p.y>gt*.72?kt.push(zt):re()}),re(),Y.length){let zt=[],Pe=()=>{if(zt.length>2){for(let ue of[-1,1])K.push(te(zt,[[ue*1.34,-.02],[ue*1.34,1.15],[ue*1.62,1.15],[ue*1.62,-.02]]));for(let ue of[zt[0],zt.at(-1)])for(let hn of[-1,1])k.push(u(R(.75,1.9,.75,.08),"#f4f1ea",ue.p.x+ue.s.x*hn*1.5,ue.p.y+.9,ue.p.z+ue.s.z*hn*1.5,0,Math.atan2(ue.t.x,ue.t.z)))}zt=[]};Ct.forEach(ue=>{ue.p.y<2&&$a(ue.p.x,ue.p.z,1.2)?zt.push(ue):Pe()}),Pe()}}for(let St of Se)if(St.ways.forEach(([Ct,kt],re)=>{let zt=Qt(ft(St.arcs[Ct+"-"+kt].p));if(St.deg===2){m.push(G.dark?te(zt,Ce):bn(te(zt,Ce),vn++));return}M.push(G.dark?te(zt,Et,!0,-re*.004):bn(te(zt,Et,!0,-re*.004),0));for(let Pe of[-At,At])E.push(te(zt,[[Pe-.17,Mt+.012],[Pe+.17,Mt+.012]],!1))}),St.deg===1){let Ct=St.legs[0],kt=Ct.out,re=Math.atan2(kt.x,kt.z);L.push(u(R(3,.7,.5,.1),"#d9432f",Ct.p.x,Ct.p.y+1.35,Ct.p.z,0,re),...[-1,1].map(zt=>u(R(.45,1.3,.45,.05),"#f4f1ea",Ct.p.x+kt.z*zt,Ct.p.y+.75,Ct.p.z-kt.x*zt,0,re)))}for(let[St,Ct]of gn)L.push(u(U(3.4,3.4,.1,24),"#5b6068",St,.03,Ct));f(m,nt),f(M,nt),f(E,G.dark?In:ge,!1),f(K,Pl),L.length&&o.add(_t(L)),k.length&&o.add(_t(k));{let St=Rt.map((kt,re)=>re),Ct=kt=>St[kt]===kt?kt:St[kt]=Ct(St[kt]);for(let kt of Se)for(let[re,zt]of kt.ways||[])St[Ct(kt.legs[re].e)]=Ct(kt.legs[zt].e);Rt.forEach((kt,re)=>kt.g=Ct(re)),vt=[...new Set(Rt.map(kt=>kt.g))].map(kt=>Rt.filter(re=>re.g===kt).sort((re,zt)=>zt.len-re.len)[0]).filter(kt=>kt.len>=14).sort((kt,re)=>re.len-kt.len)}bt=[];for(let St of Rt)if(vt.some(Ct=>Ct.g===St.g))for(let Ct=14;Ct<St.p.length-6;Ct+=24)bt.push({x:St.p[Ct].x,y:St.p[Ct].y+2.9,z:St.p[Ct].z,got:0,g:St.g});xt&&(_.remove(xt),xt.dispose()),xt=bt.length?new ir(Xr,Il,bt.length):null,xt&&(xt.frustumCulled=!1,xt.visible=!1,_.add(xt));let Ut=Rt.some(St=>St.len>14);r("drive").classList.toggle("dim",!Ut),r("hint").hidden=O>=0||!ce(G),Mr(),O>=0&&ie?.stage==="lay"&&(ie.t=Math.max(ie.t,1)),(ie?.stage==="fetch"||ie?.stage==="carry")&&(Nl=1),Fn=3},Jr=function(o){if(!ln[o[0]])return;let f=gs(o[1],o[2],fn[o[0]]?11:8);if(!f)return;let m=I0(f),M=m[Math.max(0,f.i-3)],E=m[Math.min(m.length-1,f.i+3)];if(fn[o[0]]){let L=o[0]==="tank"?5:3.6,k=o[1]-f.p.x,K=o[2]-f.p.z,nt=Math.hypot(k,K);if(nt<.3&&(k=E.z-M.z,K=-(E.x-M.x),nt=Math.hypot(k,K)||1),o[1]=+(f.p.x+k/nt*L).toFixed(2),o[2]=+(f.p.z+K/nt*L).toFixed(2),o[3]=+Math.atan2(-k,-K).toFixed(3),o[0]!=="tank"){let ft=innerHeight>innerWidth?q:0;o[3]=ft}return}o[1]=+f.p.x.toFixed(2),o[2]=+f.p.z.toFixed(2),o[3]=+Math.atan2(E.x-M.x,E.z-M.z).toFixed(3)},ks=function(){let o=ie?.from&&Q.indexOf(ie.from),f=Q.length;if(L0(),Q=G.toys.map(m=>ru(m)),O>=0&&Q.push(...ag()),ie&&o>=0){let m=Q.length===f?Q[o]:Q.find(M=>M.t[0]===ie.from.t[0]&&Math.hypot(M.t[1]-ie.from.t[1],M.t[2]-ie.from.t[2])<3);m&&(ie.from=m,Nl=1)}Re.forEach(m=>{m.stop=null}),Fn=3},ru=function(o,f){let m=Pn(o[0]);m.position.set(o[1],0,o[2]),m.rotation.y=o[3]||0,o[0]==="tunnel"&&D0(m,o);let M=new Map;m.traverse(L=>{L.isMesh&&(M.has(L.material)||M.set(L.material,L.material.clone()),L.material=M.get(L.material))}),_.add(m);let E=o[0]==="signal"&&Dl.has(o[1]+","+o[2]);return E&&m.red(!0),{g:m,t:o,own:[...M.values()],k:1,w:0,pop:f?1:0,red:E}},D0=function(o,f){let M=[...Rt.map(E=>E.p),...Se.flatMap(E=>E.ways.map(L=>E.arcs[L[0]+"-"+L[1]].p))];for(let E of M)for(let L=1;L<E.length;L++){let k=E[L],K=E[L-1],nt=Math.hypot(k.x-f[1],k.z-f[2])-9.2,ft=Math.hypot(K.x-f[1],K.z-f[2])-9.2;if(nt*ft>0)continue;let Ut=k.y,St=_t([u(R(5.4,.9,2.4,.1),"#8b9096",0,Ut+4.9,0),...[-2.3,2.3].map(ue=>u(R(.9,Ut+4.6,2.4,.1),"#8b9096",ue,(Ut+4.6)/2,0)),u(R(3.8,4.4,1.5,.02),"#15120f",0,Ut+2.5,0)]),Ct=f[3]||0,kt=Math.cos(Ct),re=Math.sin(Ct),zt=k.x-f[1],Pe=k.z-f[2];St.position.set(zt*kt-Pe*re,0,zt*re+Pe*kt),St.rotation.y=Math.atan2(k.x-K.x,k.z-K.z)-Ct,o.add(St)}},zs=function(o=!0){o&&(es(),Zr()),G.toys.forEach(Jr),ks(),Zt(),Xn()},$r=function(o,f=Ht){Ht=f,G=Object.assign(qt(),o?be(o):{}),rt=[],Di(4),Tu="",Re.forEach(mu),Re=[],qn=0,r("undo").classList.add("dim"),Kt(G.big,G.land),Qi=1,Hs=Gs=0,Zr(),G.toys.forEach(Jr),ks(),vr(),o?.lines?.length&&!o.trains&&lu(),Xn()},vr=function(){Ul=innerHeight>innerWidth,T.fov=34,T.aspect=innerWidth/innerHeight;let o=r("tools").getBoundingClientRect(),f=r("top").getBoundingClientRect(),m={l:6,r:innerWidth-6,t:(O>=0&&innerWidth<=620?118:f.bottom)+2,b:o.top-4},M=Tn/2,E=An/2,L=.26,k=Ul?Math.sin(L):0,K=Ul?0:Math.sin(L),nt=Math.cos(L),ft=150,Ut=0,St=0,Ct=2,kt=[[-Ct,-Ct],[Tn+Ct,-Ct],[-Ct,An+Ct],[Tn+Ct,An+Ct]];for(let re=0;re<30;re++){Ws.set(M+Ut,0,E+St),T.position.set(Ws.x+k*ft,nt*ft,Ws.z+K*ft),T.lookAt(Ws),T.updateProjectionMatrix(),T.updateMatrixWorld();let zt=1e9,Pe=-1e9,ue=1e9,hn=-1e9;for(let[xg,_g]of kt){let[_p,vp]=xs(xg,0,_g);zt=Math.min(zt,_p),Pe=Math.max(Pe,_p),ue=Math.min(ue,vp),hn=Math.max(hn,vp)}let Tr=Math.max((Pe-zt)/(m.r-m.l),(hn-ue)/(m.b-m.t)),ia=2*Math.tan(T.fov*Math.PI/360)*ft/innerHeight;ft*=1+(Tr-1)*.9;let Ql=((ue+hn)/2-(m.t+m.b)/2)*ia,xp=((zt+Pe)/2-(m.l+m.r)/2)*ia;Ul?(Ut+=Ql,St-=xp):(St+=Ql,Ut+=xp)}Object.assign(Kr,{D:ft,o:[M+Ut,E+St],d:[k,nt,K]}),Ka()},Ka=function(){if(ct!=="edit")return;let o=Kr.D/Qi,[f,m]=Kr.o,M=1-1/Qi;Hs=ot(Hs,-Tn/2*M,Tn/2*M),Gs=ot(Gs,-An/2*M,An/2*M);let E=Tt(f,Tn/2,M)+Hs,L=Tt(m,An/2,M)+Gs;Ws.set(E,0,L),T.position.set(E+Kr.d[0]*o,Kr.d[1]*o,L+Kr.d[2]*o),T.lookAt(Ws),T.updateProjectionMatrix(),T.updateMatrixWorld(),Sd(Math.max(Tn,An)*.62,Tn/2,An/2),Fn=3},Sd=function(o,f,m){B.w!==o&&(B.w=o,Object.assign(B.shadow.camera,{left:-o,right:o,top:o,bottom:-o,near:20,far:620}),B.shadow.camera.updateProjectionMatrix()),B.target.position.set(f,0,m),B.position.set(f-70,200,m+50)},xs=function(o,f,m){return an.set(o,f,m).project(T),[(an.x+1)/2*innerWidth,(1-an.y)/2*innerHeight]},au=function(o,f,m){let M=null;for(let L of Se)if(L.deg===1){let k=L.legs[0].p,K=Math.hypot(k.x-o,k.z-f);K<m*1.35&&(!M||K<M.d)&&(M={x:k.x,z:k.z,d:K,end:L})}if(M)return M;let E=gs(o,f,m);return!E||E.p.y>1.2?null:E.n&&E.n.deg>2?{x:E.n.p.x,z:E.n.p.z,d:E.d}:E.n?(()=>{let L=null;for(let k of G.lines)for(let K of $(k.p,k.c)){let nt=Math.hypot(K.x-o,K.z-f);(!L||nt<L.d)&&(L={x:K.x,z:K.z,d:nt})}return L})():{x:E.p.x,z:E.p.z,d:E.d}},U0=function(o){if(ct!=="edit")return;ts.set(o.pointerId,[o.clientX,o.clientY]);try{r("c").setPointerCapture(o.pointerId)}catch{}if(ts.size===2){if(Rn=null,dn&&dn.moved){let k=Q[dn.i].t;Qr(k),ks(),Zt()}dn=null;let[E,L]=[...ts.values()];_s={d:Math.hypot(E[0]-L[0],E[1]-L[1])||1,z:Qi,m:jr((E[0]+L[0])/2,(E[1]+L[1])/2)},Xn();return}if(ts.size>2)return;let f=jr(o.clientX,o.clientY);if(!f)return;let[m,M]=ja(f);if(pt==="draw"){let E=au(m,M,Fl());Rn={p:[E?[E.x,E.z]:[m,M]],a:E,at:[m,M]},Xn()}else if(pt==="river")Rn={p:[[m,M]],at:[m,M],wet:1},Xn();else if(pt==="trains")dn={tap:1,x:m,z:M,sx:o.clientX,sy:o.clientY};else if(pt==="rub")Xs=!1,Ed(m,M);else{let E=ou(m,M);dn=E?{i:E.i,sx:o.clientX,sy:o.clientY,dx:E.o.t[1]-m,dz:E.o.t[2]-M}:{put:1,x:m,z:M}}},F0=function(o){if(!ts.has(o.pointerId))return;if(ts.set(o.pointerId,[o.clientX,o.clientY]),_s){if(ts.size!==2)return;let[E,L]=[...ts.values()],k=Math.hypot(E[0]-L[0],E[1]-L[1]);Qi=ot(_s.z*k/_s.d,1,4),Ka();let K=jr((E[0]+L[0])/2,(E[1]+L[1])/2);K&&_s.m&&(Hs+=_s.m.x-K.x,Gs+=_s.m.z-K.z,Ka()),cu();return}let f=jr(o.clientX,o.clientY);if(!f)return;let[m,M]=ja(f);if(Rn){let E=Rn.p.at(-1);Math.hypot(E[0]-m,E[1]-M)>.9&&(Rn.p.push([m,M]),Xn())}else if(pt==="rub")Ed(m,M);else if(dn&&dn.i!==void 0&&(!dn.moved&&Math.hypot(o.clientX-dn.sx,o.clientY-dn.sy)>10&&(dn.moved=!0,Wn()),dn.moved)){let E=Q[dn.i];[E.t[1],E.t[2]]=ja({x:m+dn.dx,z:M+dn.dz}),E.g.position.set(E.t[1],1.4,E.t[2]),Fn=3}},O0=function(o){if(ts.delete(o.pointerId)){if(_s){ts.size||(_s=null);return}if(Rn&&k0(),dn?.tap){Math.hypot(o.clientX-dn.sx,o.clientY-dn.sy)<26&&o.type!=="pointercancel"&&kd(dn.x,dn.z),dn=null,Xn();return}if(dn){if(dn.put){if(G.toys.length>=80){w("The rug is full of toys!",1),dn=null;return}Wn();let f=[Ot,dn.x,dn.z,ln[Ot]?0:+(G.toys.length*1.7%1.2-.6).toFixed(2)];Qr(f),Jr(f),G.toys.push(f),f[0]==="boat"&&!$a(f[1],f[2],-1)&&(G.water.push({p:[[f[1]-3,f[2]],[f[1]+3,f[2]]],w:12}),Zr()),Q.push(ru(f,1)),r("hint").hidden=!0,f[0].startsWith("critter")&&d("cry",+f[0].slice(7))}else{let f=Q[dn.i],m=f.t;dn.moved?(Qr(m),Jr(m),ks()):(Wn(),(!ln[m[0]]||!gs(m[1],m[2],2))&&(m[3]=+((m[3]||0)+q/2).toFixed(3),f.g.rotation.y=m[3]),Mu(f))}d("knock"),Zt(),dn=null,Fn=3}Xn()}},Qr=function(o){if(ln[o[0]]&&gs(o[1],o[2],fn[o[0]]?11:8))return;let f=(Gn[o[0]]||2.6)*.85+1.6;for(let m=0;m<16;m++){let M=gs(o[1],o[2],f);if(!M)break;let E=o[1]-M.p.x,L=o[2]-M.p.z,k=Math.hypot(E,L);k<.05&&(E=.7,L=.7,k=1);let K=(f-M.d+.3)/k;[o[1],o[2]]=ja({x:o[1]+E*K,z:o[2]+L*K}).map(nt=>+nt.toFixed(2))}},B0=function(o,f){if(G.water.length>=40){w("That is a lot of water!",1);return}let m=o[0],M=o.at(-1),E=f>34&&Math.hypot(m[0]-M[0],m[1]-M[1])<9;Rn=0;let L=K=>[ot(K[0],-3,Tn+3),ot(K[1],-3,An+3)];Wn();let k=pe(o,E).map(L);Rn=null,G.water.push(E?{c:1,p:k}:{p:k}),d("splash"),d("knock"),zs()},k0=function(){let{p:o,a:f,wet:m,at:M}=Rn;Rn=null;let E=0;for(let St=1;St<o.length;St++)E+=Math.hypot(o[St][0]-o[St-1][0],o[St][1]-o[St-1][1]);if(E<7){Su(...M);return}if(m){B0(o,E);return}if(G.lines.length>=60){w("The rug is full of track!",1);return}let L=o[0],k=o.at(-1),K=Fl(),nt=!1,ft=au(k[0],k[1],K);if(!f&&E>34&&Math.hypot(L[0]-k[0],L[1]-k[1])<Math.max(8,K*1.6))nt=!0;else if(ft){if(f&&Math.hypot(ft.x-f.x,ft.z-f.z)<3&&E<34)return;o[o.length-1]=[ft.x,ft.z]}if(!nt&&!ft&&E>40){let St=null,Ct=$(pe(o,!1),!1);Ct.forEach((kt,re)=>{if(re>Ct.length-50)return;let zt=Math.hypot(kt.x-k[0],kt.z-k[1]);zt<K&&(!St||zt<St.d)&&(St={d:zt,v:kt})}),St&&(o[o.length-1]=[St.v.x,St.v.z])}Wn();let Ut=pe(o,nt).map(St=>ja({x:St[0],z:St[1]}));if(!nt&&f&&f.end){let St=G.lines[Rt[f.end.legs[0].e].line];if(St&&!St.c){let Ct=Math.hypot(St.p[0][0]-f.x,St.p[0][1]-f.z)<.7,kt=Math.hypot(St.p.at(-1)[0]-f.x,St.p.at(-1)[1]-f.z)<.7;if(Ct||kt){let re=kt?[...St.p,...Ut.slice(1)]:[...[...Ut].reverse(),...St.p.slice(1)];if(re.length>8&&Math.hypot(re[0][0]-re.at(-1)[0],re[0][1]-re.at(-1)[1])<4)Object.assign(St,{c:1,p:pe(re.slice(0,-1),!0)});else{let zt=kt?St.p.length:Ut.length,Pe=Math.max(0,zt-5),ue=Math.min(re.length,zt+4);St.p=[...re.slice(0,Pe),...pe(re.slice(Pe,ue),!1),...re.slice(ue)]}d("clunk"),zs();return}}}G.lines.push(nt?{c:1,p:Ut}:{p:Ut}),d("clunk"),zs(),lu()},lu=function(){if(G.trains.length||rt.length>1&&rt.some(f=>f.trains?.length))return;let o=[...Rt].sort((f,m)=>m.len-f.len)[0];if(!(!o||o.len<14)){{let f=Math.max(0,fe.indexOf(t.color));O>=0?Eu(z[O%10],{e:o,i:o.p.length>>1},O%10):Eu(f,{e:o,i:o.p.length>>1},t.kinds?.[f]??0)}G.trains[0][4]=[0,3],Mr(),Zt()}},Ed=function(o,f){let m=yu(o,f);if(m&&m.d<Math.max(2.2,13/yr())){if(Xs==="car")return;es(),Wn(),Xs="car",d("knock"),m.k>1?m.r.t[4]=m.r.t[4].filter((K,nt)=>nt!==m.k-2):G.trains.splice(m.i,1),Hi(m.r,5),Mr(),Zt(),Xn();return}if(Xs==="car")return;let M=ou(o,f),E=gs(o,f,Math.max(2.6,14/yr()));if(!M&&!E){z0(o,f);return}if(Xs||(Wn(),Xs=!0),d("knock"),M&&(!E||M.d<.8)){G.toys.splice(M.i,1),zs(!1);return}let L=E.e||[...E.w.split("-").map(K=>Rt[E.n.legs[K].e])].sort((K,nt)=>K.len-nt.len)[0],k=Rt.filter(K=>K.line===L.line&&K!==L).map(K=>[Se[K.at[0]].p,...K.p.filter((nt,ft)=>ft%6===3),Se[K.at[1]].p].map(nt=>[+nt.x.toFixed(2),+nt.z.toFixed(2)]));G.lines.splice(L.line,1,...k.map(K=>({p:K}))),zs()},z0=function(o,f){let m=Y.findIndex(nt=>nt.p.some(ft=>(ft.x-o)**2+(ft.z-f)**2<(nt.w/2)**2));if(m<0)return;Xs||(Wn(),Xs=!0),d("knock");let M=Y[m],E=M.w/2+2.5,L=[[]],k=M.c?(()=>{let nt=M.p.findIndex(ft=>Math.hypot(ft.x-o,ft.z-f)<E);return[...M.p.slice(nt),...M.p.slice(0,nt)]})():M.p;for(let nt of k)Math.hypot(nt.x-o,nt.z-f)<E?L.at(-1).length&&L.push([]):L.at(-1).push([+nt.x.toFixed(1),+nt.z.toFixed(1)]);let K=G.water[m].w;G.water.splice(m,1,...L.filter(nt=>nt.length>3).map(nt=>({p:nt.filter((ft,Ut)=>Ut%2===0||Ut===nt.length-1),...K?{w:K}:{}}))),zs()},Xn=function(){if(cu(),!Rn)return;let o=yr();Ze.lineCap=Ze.lineJoin="round";for(let[L,k]of Rn.wet?[[o*9,"#f1e2bfcc"],[o*7,"#46a6d3"]]:[[o*3.6,"#7a4d22aa"],[o*2.6,"#f3d5a4"]])Ze.lineWidth=Math.max(7,L),Ze.strokeStyle=k,Ze.beginPath(),Rn.p.forEach(K=>Ze.lineTo(...xs(K[0],.5,K[1]))),Ze.stroke();if(Rn.wet)return;let f=Rn.p.at(-1),m=Rn.p[0],M=Rn.p.length>12&&au(f[0],f[1],Fl()),E=M?[M.x,M.z]:!Rn.a&&Rn.p.length>30&&Math.hypot(m[0]-f[0],m[1]-f[1])<Math.max(8,Fl()*1.6)?m:null;if(E){let[L,k]=xs(E[0],.5,E[1]);Ze.lineWidth=6,Ze.strokeStyle="#ffd23f",Ze.beginPath(),Ze.arc(L,k,24,0,7),Ze.stroke()}},cu=function(){if(Ze.setTransform(qs.r||1,0,0,qs.r||1,0,0),Ze.clearRect(0,0,innerWidth,innerHeight),ct==="edit"){if(Re.length&&pt!=="rub"){for(let o of Se)if(o.sw!==void 0){let f=o.legs[o.sw].out,m=xs(o.p.x,.6,o.p.z),M=xs(o.p.x+f.x*3,.6,o.p.z+f.z*3),E=Math.atan2(M[1]-m[1],M[0]-m[0]),L=ot(yr()*2.1,10,19);Ze.save(),Ze.translate(m[0],m[1]),Ze.rotate(E),Ze.fillStyle="#ffd23f",Ze.strokeStyle="#2a1520",Ze.lineWidth=2.5,Ze.beginPath(),Ze.arc(0,0,L,0,7),Ze.fill(),Ze.stroke(),Ze.fillStyle="#2a1520",Ze.scale(L/12,L/12),Ze.beginPath();for(let k of[[8,0],[1,-7],[1,-2.8],[-7,-2.8],[-7,2.8],[1,2.8],[1,7]])Ze.lineTo(...k);Ze.fill(),Ze.restore()}}if(pt==="draw"){for(let o of Se)if(o.deg===1){let f=o.legs[0].p,[m,M]=xs(f.x,.5,f.z);Ze.fillStyle="#ffd23f",Ze.strokeStyle="#2a1520",Ze.lineWidth=3,Ze.beginPath(),Ze.arc(m,M,12,0,7),Ze.fill(),Ze.stroke(),Ze.fillStyle="#2a1520",Ze.fillRect(m-6,M-1.5,12,3),Ze.fillRect(m-1.5,M-6,3,12)}}}},vs=function(o,f=0,m=null){o.q.forEach(([M,E,L],k)=>{let K=Id(o,o.s-L+E*.6,an),nt=Id(o,o.s-L-E*.6,jn);if(M.visible=K&&nt||!k,M.position.addVectors(an,jn).multiplyScalar(.5),M.position.y+=Mt-.06,Ge.copy(an),Ge.y=M.position.y+(an.y-jn.y)*.5,M.lookAt(Ge),Ge.subVectors(an,jn).normalize(),!k&&Ge.lengthSq()>.5&&o.H.copy(Ge),M.fx=Ge.x,M.fz=Ge.z,f)for(let ft of M.wheels)ft.rotation.x+=f*2;if(m){let ft=ot((m.t-k*.09)/.9,0,1);M.position.y+=Math.sin(ft*Math.PI)*5,M.rotateY(ft*Math.PI)}}),o.pal&&o.pal.position.copy(o.q[1][0].position)},W0=function(o){let f=o.s,m=0;for(;f<o.TL+2&&m++<60;){let M=o.route[0],[E,L]=M.e.ends[M.dir?1:0],k=Se[E],K=k.ways.filter(Ct=>Ct[0]===L||Ct[1]===L).sort((Ct,kt)=>Ct[2]-kt[2])[0];if(!K)break;let nt=K[0]===L?K[1]:K[0],ft=k.legs[nt],Ut=uu(k,nt,L),St=hu(Rt[ft.e],ft.k?0:1);o.route.unshift(St,Ut),f+=Ut.len+St.len}},pu=function(o,f,m,M,E){let L=f.p[Math.max(0,m-1)],k=f.p[Math.min(f.p.length-1,m+1)],K=(k.x-L.x)*M+(k.z-L.z)*E<0?1:0;o.route=[hu(f,K)],o.s=ot((K?f.p.length-1-m:m)/f.n*f.len,.1,f.len-.1),o.sp=0,W0(o);let nt=o.s;for(let ft of o.route.slice(0,-1))nt+=ft.len;nt<o.TL&&(o.s=Math.min(f.len-1.5,o.s+o.TL-nt)),o.s=Math.max(o.s,.1),o.far=0,vs(o)},Mr=function(){let o=Re;if(Re=(G.trains||[]).map(f=>{let m=f[0]+"/"+Li(f)+"/"+f[4].join(),M=o.findIndex(L=>L&&L.k===m&&!L.used),E;return M>=0?(E=o[M],E.used=1,E.t=f,E.route=[]):(E=Cd(f),E.k=m),E}),ie?.r&&!Re.includes(ie.r)){let f=Re[o.indexOf(ie.r)];f&&(f.pal=ie.r.pal,ie.r.pal=null,ie.r=f)}o.forEach(f=>{f.used||mu(f)}),Re.forEach(f=>{delete f.used;let m=du(f.t[1],f.t[2]);if(!m){f.route=[],f.q.forEach(E=>E[0].visible=!1);return}let M=f.sp;pu(f,m.e,m.i,Math.cos(f.t[3]),Math.sin(f.t[3])),f.sp=M,m.d>7&&Hi(f,6)}),qn=ot(qn,0,Math.max(0,Re.length-1)),$l(),Fn=3},ns=function(o){let f=o.s;for(let E of o.route.slice(0,-1))f+=E.len;let m=o.route.length-1,M=o.s-Math.min(o.TL,f)+.01;for(;M<0&&m>0;)m--,M+=o.route[m].len;M=Math.max(0,M),o.route=o.route.slice(m).reverse().map(E=>({...E,p:[...E.p].reverse(),dir:E.e?1-E.dir:E.dir,from:E.to,to:E.from})),o.s=o.route.at(-1).len-M,o.sp=0,o.held=0,vs(o)},Ld=function(o,f){let m=o.q[0][0].position;for(let M=0;M<26;M++)ki(m.x,m.y+2,m.z,(c()-.5)*15,4+c()*9,(c()-.5)*15,["#ff7a2e","#ffd23f","#ffffff"][M%3],.9,.9,14);d("clunk"),d("strike",150,.09,.5),Pt-Td>9?(Td=Pt,w("Boom!",1,1.4)):w("Boom!","big",1),o.cool=f.cool=3},gu=function(o){let f=Re.filter(m=>m.route.length);for(let m of f){if(m.cool-=o,m.hold=!1,m===Xe&&ct==="ride")continue;let M=m.q[0][0].position;for(let E of f)if(m!==E)for(let[L]of E.q){if(!L.visible)continue;let k=L.position.x-M.x,K=L.position.z-M.z,nt=Math.hypot(k,K);if(nt>8||Math.abs(L.position.y-M.y)>2.4)continue;let ft=(k*m.H.x+K*m.H.z)/(nt||1),Ut=L.fx*m.H.x+L.fz*m.H.z>.2;if(ft>.6&&Ut)nt<7.5&&(m.hold=!0);else if(nt<3.2&&m.cool<=0&&E.cool<=0&&!(E===Xe&&ct==="ride")){Ld(m,E);let St=L===E.q[0][0];ns(m),St&&ns(E);break}}if(Dd(m)){m.hold=!0,m.held=0;continue}m.held=m.hold?m.held+o:0,m.held>5&&(ns(m),m.cool=3)}if(Xe&&ct==="ride"&&Xe.route.length&&!ci){for(let m of f)if(m!==Xe&&m.cool<=0){let M=!1,E=Xe.q[0][0].position,L=m.q[0][0].position,k=(nt,ft)=>ft.some(([Ut])=>Ut.visible&&Math.hypot(Ut.position.x-nt.x,Ut.position.z-nt.z)<3.1&&Math.abs(Ut.position.y-nt.y)<2.4);if((k(E,m.q)||k(L,Xe.q))&&(M=!0),!M)continue;Ld(Xe,m),Xe.wait=.7,Xe.sp=0,Xe.cool=0;let K=null;for(let nt of Rt)for(let ft=6;ft<nt.p.length-6;ft+=14){let Ut=nt.p[ft],St=1e9;for(let Ct of f)if(Ct!==m)for(let[kt]of Ct.q)St=Math.min(St,Math.hypot(kt.position.x-Ut.x,kt.position.z-Ut.z));(!K||St>K.m)&&(K={m:St,g:nt,i:ft})}K&&(pu(m,K.g,K.i,1,0),Hi(m,8)),m.cool=4}}},xu=function(o,f){if(!o.route.length)return;o.wait>0&&(o.wait-=f),o.boost>0&&(o.boost-=f),o.slow>0&&(o.slow-=f);let m=zi&&!(o.wait>0)&&!o.hold?V0*(O>=0?1.3:1)*(o.boost>0?1.75:o.slow>0?.5:1):0,M=fu(o),E=o.route.at(-1);if(M&&ms(M.n,M.l)===null){let L=E.len-o.s;if(L<7&&(m=Math.min(m,Math.max(1.6,L*1.3))),L<1.2&&m){ns(o),o.cool=Math.max(o.cool,1);return}}m&&(m*=1-ot(o.H.y,-.3,.3)*.8),o.sp+=ot(m-o.sp,-f*18,f*6),o.sp<.02&&(o.sp=0),o.s+=o.sp*f,o.far+=o.sp*f;for(let L=0;L<4&&o.s>=o.route.at(-1).len;L++){let k=o.route.at(-1);if(k.e){let K=fu(o);eg(o,K.n,K.l);let nt=ms(K.n,K.l);if(nt===null){o.s=k.len-.01,ns(o);return}o.s-=k.len,o.route.push(uu(K.n,K.l,nt))}else{let K=Se[k.node].legs[k.to];o.s-=k.len,Pd(o,Rt[K.e],K.k)}}if(vs(o,o.sp*f),vu(o),o===Re[0]&&o.sp>1){let L=o.far/3.2|0;L!==o.beat&&(o.beat=L,Ad(o,L))}o.puff=(o.puff||0)-f,o.sp>1&&o.puff<=0&&!p&&(o.puff=.7+c()*.3,Hi(o,1))},vu=function(o){if(o.after&&!(o.wait>.3)){let m=o.after;o.after=null,m()}let f=o.q[0][0].position;for(let m of Q){let M=m.t[0],E=Y0[M];if(!E)continue;let L=Math.hypot(m.t[1]-f.x,m.t[2]-f.z);o.seen||=new Set;let k=M+m.t[1]+m.t[2];o.seen.has(k)?L>16&&o.seen.delete(k):L<E&&(o.seen.add(k),q0[M](o,m))}},Bd=function(o,f){o.sw=f;let m=o.legs[f].out;G.pts=(G.pts||[]).filter(M=>Math.hypot(M[0]-o.p.x,M[1]-o.p.z)>4),G.pts.push([+o.p.x.toFixed(1),+o.p.z.toFixed(1),+Math.atan2(m.z,m.x).toFixed(2)]),Xn()},Mu=function(o){o.pop=1,o.poke=3.2;let f=o.t[0];if(f.startsWith("critter"))d("cry",+f.slice(7));else if(f==="signal")Ud(o,!o.red),d("clunk"),Qa(o.red?"red":"green",o.red?"Red light. Trains stop!":"Green light. Off they go!");else if(f==="turntable"&&Bl(o,40)){let m=Bl(o);ns(m),m.cool=3,d("clunk"),Hi(m,5)}else if(f==="roundhouse"&&(Re[qn]||Bl(o))&&O<0){let m=Bl(o,45)||Re[qn];Wn(),m.t[5]=(Li(m.t)+1)%b.length,_u(m),Hi(m,12),br(m),w(b[m.t[5]][0]+"!",1),Zt()}else f==="rainbow"?[523,659,784,1047].forEach((m,M)=>d("strike",m,.03,.9,M*.13)):f==="gates"?d("strike",690,.07,1.5):/crane|roundhouse|turntable|dumper/.test(f)?d("clunk"):d("knock");Fn=3},Su=function(o,f){let m=Fd(),M=Od(o,f,m);if(M){bu(M);return}let E=yu(o,f);if(E&&E.d<m){qn=E.i,br(E.r),Hi(E.r,4),Fn=3;return}let L=ou(o,f,1);L&&Mu(L.o)},kd=function(o,f){let m=yu(o,f),M=Fd(),E=/^wag/.test(Ot),L=/^pnt/.test(Ot);if(E){let ft=Re.length===1?Re[0]:m&&m.d<Math.max(12,M*2)?m.r:null;if(!ft){w(Re.length?"Tap a train to add a car!":"Put a train on the track first!",1);return}if(ft.t[4].length>=G0){w("That train is full!",1),br(ft);return}es(),Wn(),ft.t[4]=[...ft.t[4],+Ot.slice(3)],qn=Re.indexOf(ft),Mr(),d("clunk"),Zt();return}if(m&&m.d<M){let ft=Od(o,f,M*.7);if(ft){bu(ft);return}qn=m.i,es();let Ut=+Ot.slice(3),St=L?0:5;(L?m.r.t[0]:Li(m.r.t))!==Ut&&(Wn(),L&&(m.r.t[5]=Li(m.r.t)),m.r.t[St]=Ut,Mr(),L&&wu(Re[qn])),br(Re[qn]),Hi(Re[qn],4),Zt();return}if(L){let ft=Re.length===1?Re[0]:m&&m.d<Math.max(12,M*2)?m.r:null;if(!ft){w(Re.length?"Tap a train to paint it!":"Put a train on the track first!",1);return}es(),qn=Re.indexOf(ft),ft.t[0]!==+Ot.slice(3)&&(Wn(),ft.t[5]=Li(ft.t),ft.t[0]=+Ot.slice(3),Mr(),wu(Re[qn])),br(Re[qn]),Zt();return}let k=du(o,f);if(!k||k.d>Math.max(7,M*1.6)){w(Rt.length?"Put the train on a track!":"Draw some track first!",1);return}if(Re.length>=H0){w("Six trains is the most!",1);return}es(),Wn();let K=+Ot.slice(3),nt=z[K];for(let ft=0;ft<7&&Re.some(Ut=>Ut.t[0]===nt);ft++)nt=(nt+1)%7;Eu(nt,k,K),br(Re[qn])},wu=function(o){let f=fe[o.t[0]];for(let[m]of o.q)for(let M=0;M<7;M++)ki(m.position.x,m.position.y+1.5,m.position.z,(c()-.5)*9,3+c()*5,(c()-.5)*9,f,.8,.6,12)},Eu=function(o,f,m=0){let M=f.e.p[f.i],E=f.e.p[Math.min(f.e.p.length-1,f.i+1)],L=f.e.p[Math.max(0,f.i-1)];G.trains.push([o,+M.x.toFixed(1),+M.z.toFixed(1),+Math.atan2(E.z-L.z,E.x-L.x).toFixed(2),[],m]),qn=G.trains.length-1,Mr(),Re[qn].cool=2.5,zi||(zi=!0,$l()),Zt()},$0=function(){if(O>=0)return Du();let o=Q.filter(Gi),f=o.filter(ft=>to[ft.t[0]]),m=ct==="ride"?[Xe]:Re.filter(ft=>ft.route.length);if(!m.length)return null;let M=[],E=m.map(Hl).filter(ft=>ft>=0);for(let ft of o){let Ut=ft.t[0],St=Ut.startsWith("critter");if(!St&&!(Ut in kl)&&!to[Ut])continue;let Ct=f.filter(re=>re!==ft&&re.t[0]!==Ut);if(!Ct.length)continue;let kt=Wd(Gi(ft).e.i);if(E.some(re=>kt[re]<1e8)){for(let re of Ct){let zt=Wd(Gi(re).e.i),Pe=Gi(ft).e.i;Math.min(zt[Pe*2],zt[Pe*2+1])<1e8&&M.push([ft,re,St?3:Ut in kl?1.4:1])}if(M.length>60)break}}let L=M.filter(([ft,Ut])=>ft.t[0]+Ut.t[0]!==Tu),k=L.length?L:M;if(k.length){let ft=Math.random()*k.reduce((zt,Pe)=>zt+Pe[2],0),Ut=0;for(;(ft-=k[Ut][2])>0&&Ut<k.length-1;)Ut++;let[St,Ct]=k[Ut],kt=St.t[0],re={stage:"fetch",from:St,kind:Ct.t[0],t:0};return Tu=kt+Ct.t[0],kt.startsWith("critter")?re.who=+kt.slice(7):kt in kl&&(!to[kt]||Math.random()<.5)?re.load=kl[kt]:re.who=(G.land??0)*3%33+(Math.random()*3|0),re}if(ct==="ride")return null;let K=Q.map(ft=>ft.t[0]),nt=Z0.filter(ft=>!K.includes(ft)&&ft!==Au);return!nt.length||!Rt.some(ft=>ft.len>20)?null:(Au=nt[Math.random()*nt.length|0],{stage:"build",kind:Au,t:0})},K0=function(){if(ie=$0(),Sr=5,!ie){io();return}if(ie.stage==="lay"&&w(Pu(ie),1,4),ie.stage==="fetch"){Ru();let o=to[ie.from.t[0]];w(ie.who===void 0?`The ${eo[ie.load].toLowerCase()} ${/s$/.test(eo[ie.load])?"are":"is"} waiting for a train!`:o?`${no(ie.who)} is waiting at the ${o}!`:`${no(ie.who)} is waiting for a train!`,1,3.4)}io()},io=function(){let o=r("job");if(o.hidden=!ie,!ie){is.visible=ys.visible=!1,Fn=3;return}let f=ie;o.className=f.stage+(ct==="ride"?" low":""),o.setAttribute("aria-label",Pu(f)),r("jf").src=f.stage==="build"?"":Zs(f.stage==="lay"?"line":Hd(f)),r("jf").hidden=f.stage==="build",r("jp").hidden=f.stage!=="build",r("jt").src=Zs(f.stage==="lay"&&f.from.site===void 0?f.from.t[0]:f.kind),j0()},j0=function(){let o=ie.stage==="carry"?ie.kind:ie.stage==="fetch"?Hd(ie):ie.stage==="lay"?"line":null;if(!o){is.visible=ys.visible=!1;return}Zs(o);let f=Gl.image.getContext("2d");f.clearRect(0,0,128,150),f.lineWidth=7,f.strokeStyle="#2a1520",f.fillStyle="#fff",f.beginPath(),f.moveTo(46,112),f.lineTo(64,146),f.lineTo(82,112),f.stroke(),f.fill(),f.beginPath(),f.arc(64,62,56,0,7),f.fillStyle=ie.stage==="carry"?"#d9f7dd":"#fff6d2",f.fill(),f.stroke(),f.drawImage(op[o],18,16,92,92),Gl.needsUpdate=!0,is.visible=ys.visible=!0,ys.material.color.set(ie.stage==="carry"?"#5fdc78":"#ffd23f")},Xd=function(){if(!ie||ie.stage==="build")return;let o=ie.stage==="lay"?ie.from:Q0();if(!o)return;let f={castle:9,lighthouse:12,ferris:10,windmill:9,tower:9,rocket:10,balloon:11,volcano:8}[o.t[0]]||(ln[o.t[0]]?7:5),m=p?0:Math.sin(Pt*4)*.5;is.position.set(o.t[1],f+m,o.t[2]);let M=ct==="ride"?ot(T.position.distanceTo(is.position)*.13,4.5,11):Math.min(20,Math.max(8,52/yr()));is.scale.set(M,M*1.17,1);let E=(Gn[o.t[0]]||3)+1+(p?0:Math.sin(Pt*5)*.4);ys.position.set(o.t[1],.5,o.t[2]),ys.scale.set(E,E,2)},eg=function(o,f,m){if(!ie?.far||ie.t<tg+(O>=0?O*2-6:0)||f.sw===void 0||ie.stage==="carry"&&ie.r!==o)return;let M=f.ways.filter(k=>k[0]===m||k[1]===m).map(k=>k[0]===m?k[1]:k[0]);if(M.length<2)return;let E=k=>{let K=f.legs[k];return ie.far[K.e*2+K.k]},L=[...M].sort((k,K)=>E(k)-E(K))[0];E(L)>1e8||(f.sw!==L&&O>=0&&(Lu=!0),ie.told||(ie.told=1,w("I will turn the arrows to help!",1)),f.sw!==L&&f.turns.includes(L)&&Bd(f,L))},Vl=function(o){Nl&&(Nl=0,ie?.from&&Ru());let f=ct==="ride"||zi&&Re.some(M=>M.route.length);if(!ie){f&&(Sr-=o)<=0&&K0();return}let m=ie;if(m.stage==="lay"){if(m.t+=o,m.t>.8){m.t=0;let M=Du();M&&(M.stage!=="lay"||M.from!==m.from)&&(M.stage!=="lay"&&(d("hooray"),w("Now the train can get there!",1,2)),ie=null,Sr=1.6,io())}return}if(m.stage==="build"){Q.some(M=>M.t[0]===m.kind&&Gi(M))?(w(`What a lovely ${ss(m.kind)}!`,1),d("hooray"),Di(5)):(m.t+=o)>45&&Di(12);return}if(!Q.includes(m.from)&&m.stage==="fetch"||!zl().length){Di(O>=0?.6:2);return}if(O>=0&&ct!=="ride"&&m.far&&(m.chk=(m.chk||0)+o)>2){m.chk=0;let M=m.stage==="carry"?[m.r]:Re.filter(L=>L.route.length),E=(L,k)=>{let K=Hl(L);return K>=0&&m.far[K^k]<1e8};if(!M.some(L=>E(L,0))){let L=M.find(k=>E(k,1));if(L)ns(L),L.cool=3;else{Di(.6);return}}}if(f){if(m.t+=o,m.stage==="carry"&&!(ct==="ride"?[Xe]:Re).includes(m.r)){Di(2);return}for(let M of m.stage==="carry"?[m.r]:ct==="ride"?[Xe]:Re){if(!M.route.length||M.flip)continue;let E=M.q[0][0].position,L=m.near||=new Map,k=zl().find(K=>{let nt=Math.hypot(K.t[1]-E.x,K.t[2]-E.z),ft=Re.indexOf(M)+"/"+K.t[1]+"/"+K.t[2],Ut=L.get(ft);return L.set(ft,nt),nt<Gi(K).d+3.6||nt<(Gn[K.t[0]]||3)+13&&Ut!==void 0&&nt>Ut+.01});if(!(!k||m.stage==="carry"&&m.t<1.5)){if(M.wait=Math.max(M.wait,1.7),M.sp=0,d("brakes"),m.stage==="fetch"){m.stage="carry",m.r=M,m.t=0,m.told=0;let K=M.pal=new ni,nt=_t(m.who===void 0?ng(m.load).map(ft=>ft.clone().translate(0,.55,0)):Ft(m.who).map(ft=>ft.scale(.95,.95,.95).translate(0,1.5,0)));K.add(nt),_.add(K),K.quaternion.copy(M.q[1][0].quaternion),vs(M),k.pop=1,m.who===void 0?d("clunk"):d("cry",m.who),w(`All aboard! Now to the ${ss(m.kind)}!`,1,3),Ru(),io()}else if(m.lv)m.who!==void 0&&d("meet",m.who),cg(m,k);else{let K=m.who!==void 0&&d("meet",m.who);d("prize",1),d("hooray"),k.pop=1,k.poke=3,Cl(an.set(k.t[1],2,k.t[2])),w(m.who===void 0?`The ${ss(m.kind)} has its ${eo[m.load].toLowerCase()}! You won a gear!`:K?`Hooray! New sticker: ${no(m.who)}!`:`${no(m.who)} is there! You won a gear!`,1,4),Di(ct==="ride"?4:8)}return}}m.t>170&&!m.lv&&Di(3)}},sg=function(o,f){let m=["site",o[1],o[2],0];Qr(m);let M=so(O)[f],E=Wl(o),L=Math.max(4,(Gn[o[0]]||3.4)*Yd(o[0])*.9),k=new ni,K=Qe([u(U(L+1,L+1.2,.3,36),"#c9b18a",0,.1,0),...[...Array(16)].map((ue,hn)=>u(R(L*.36,.12,.5,.02),hn%2?"#23262b":"#ffd23f",Math.cos(hn*Math.PI/8)*(L+.7),.3,Math.sin(hn*Math.PI/8)*(L+.7),0,q-hn*Math.PI/8))]);k.add(K);let nt=Pn(o[0]);k.add(nt),nt.position.y=.2,nt.scale.setScalar(Yd(o[0])),k.position.set(m[1],0,m[2]),k.updateMatrixWorld(!0);let ft=new Ai().setFromObject(nt).max.y+.3,Ut=[],St=new xi(a(0,-1,0),0);nt.traverse(ue=>{ue.isMesh&&(ue.material=ue.material.clone(),ue.material.clippingPlanes=[St],ue.material.clipShadows=!0,ue.material.side=Kn,Ut.push(ue.material))});let Ct=nt.clone();Ct.traverse(ue=>{ue.isMesh&&(ue.material=ig,ue.castShadow=ue.receiveShadow=!1)}),k.add(Ct);let kt=[];for(let ue of[-1,1])for(let hn of[-1,1])kt.push(u(U(.16,.16,ft,8),"#e0a868",ue*L*.8,ft/2,hn*L*.8));for(let ue=2.4;ue<ft;ue+=2.8)for(let hn of[-1,1])kt.push(u(R(L*1.7,.16,.5,.03),"#efcb95",0,ue,hn*L*.8),u(R(.5,.16,L*1.7,.03),"#efcb95",hn*L*.8,ue,0));let re=Qe(kt);k.add(re),_.add(k);let zt=ue=>ue>=E-1?ft:ft*ue/(E-1)*(ue?1:0),Pe={g:k,t:[o[0],m[1],m[2],0],own:Ut,k:1,w:0,pop:0,site:f,cut:St,up:M>=E-1?ft:zt(M),to:zt(M),lv:1,h:ft};return Pe.fit=()=>{St.constant=Pe.up;let ue=Pe.up>=ft-.01;Ct.visible=!ue,re.visible=Pe.up>.05&&!ue,K.visible=!0},Pe.fit(),nt.wake&&(k.wake=(ue,hn)=>nt.wake(rg(Pe)?ue:0,hn)),Pe},Du=function(){let o=Cn[O],f=o.b.findIndex((Ct,kt)=>!Xl(O,kt));if(f<0)return null;let m=o.b[f],M=so(O)[f],E=og(f),L=M>=m[3].length?m[4]:void 0,k=L===void 0?m[3][M]:void 0,K=Ct=>Gi(Ct),nt=L===void 0?Q.filter(Ct=>Ct.load===k):Q.filter(Ct=>Ct.load!==void 0||Ct.site!==void 0&&Ct.site!==f&&Xl(O,Ct.site)).sort((Ct,kt)=>(K(kt)?1:0)-(K(Ct)?1:0)||Math.hypot(kt.t[1]-E.t[1],kt.t[2]-E.t[2])-Math.hypot(Ct.t[1]-E.t[1],Ct.t[2]-E.t[2])),ft=Ct=>({stage:"lay",from:Ct,kind:m[0],site:f,who:L,load:k,t:0,lv:1});!Re.some(Ct=>Ct.route.length)&&Rt.length&&lu();let Ut=ct==="ride"?[Xe]:Re.filter(Ct=>Ct.route.length);if(!Ut.length)return ft(nt[0]);let St=null;for(let Ct of nt){if(!K(Ct)){St||=Ct;continue}if(!K(E)){St=E;break}let kt=Cu(Ct),re=Gr(kt),zt=Gr(Cu(E)),Pe=hn=>hn<1e8;if(!kt.some(hn=>Pe(Math.min(zt[hn*2],zt[hn*2+1])))){St=E;continue}let ue=Ut.find(hn=>Pe(re[Hl(hn)]??1e9));if(ue||(ue=Ut.find(hn=>{let Tr=Hl(hn);return Tr>=0&&Pe(re[Tr^1])}),ue&&ct!=="ride"&&(ns(ue),ue.cool=3)),!ue){St||=Ct;continue}return{stage:"fetch",from:Ct,kind:m[0],site:f,who:L,load:k,t:0,lv:1}}return ft(St||nt[0])},cg=function(o,f){let m=so(O),M=Cn[O].b[o.site];m[o.site]++;let E=m[o.site],L=Wl(M);f.to=E>=L-1?f.h:f.h*E/(L-1),ct==="ride"&&(Iu=!0);for(let k=0;k<22;k++){let K=k*.9;ki(f.t[1]+Math.cos(K)*4,1+c()*3,f.t[2]+Math.sin(K)*4,Math.cos(K)*3,3+c()*4,Math.sin(K)*3,k%3?"#e9d6b0":"#ffd23f",1,.9,8)}d("clunk"),d("prize",1),E>=L?(d("hooray"),Cl(an.set(f.t[1],3,f.t[2])),f.poke=5,w(`The ${ss(M[0])} is finished!`,1,4)):w(E>=L-1?"It is built! Now it needs somebody to live there.":`The ${ss(M[0])} is growing!`,1,3),ao(),Di(E>=L?4:2.4),Zt(),ql(O)&&(ro=3.4)},Yl=function(o){if(!(O<0)){for(let f of Q)f.site!==void 0&&f.up<f.to-.001&&(f.up=Math.min(f.to,f.up+o*Math.max(2,(f.to-f.up)*1.4)),f.fit(),Fn=2,c()<o*9&&ki(f.t[1]+(c()-.5)*6,f.up,f.t[2]+(c()-.5)*6,(c()-.5)*3,2,(c()-.5)*3,"#e9d6b0",.9,.7,3));ro>0&&(ro-=o)<=0&&hg()}},hg=function(){ct==="ride"&&Jl();let o=[!0,!Lu,Iu],f=o.filter(Boolean).length,m=O,M=m===Cn.length-1;Qn.stars[m]=Math.max(Qn.stars[m]||0,f);let E=Qn.open===m&&!M;if(E&&(Qn.open=m+1),d("prize",2),d("hooray"),Zt(),r("won").hidden=!1,r("wh").textContent=`${Cn[m].name} is complete!`,r("ws").innerHTML=["Everything is built","You set all the arrows","You drove a delivery"].map((L,k)=>`<li class="${o[k]?"yes":""}">${Zd}<span>${L}</span></li>`).join(""),r("wn").hidden=M,r("wn").innerHTML=M?"":`<span>${E?"New rug":"Next rug"}: ${Cn[m+1].name}</span>`,!M){let L=document.createElement("canvas");L.width=150,L.height=76,qu(L,Cn[m+1].l),r("wn").prepend(L)}y(M?"You built the whole world!":E?"Level complete! A new rug is open!":"Level complete!");for(let L=0;L<3;L++)Cl(an.set(Tn*(.25+L*.25),3,An/2))},ao=function(){let o=r("goals");if(o.hidden=O<0,O<0)return;let f=Cn[O].b.findIndex((m,M)=>!Xl(O,M));o.innerHTML="",Cn[O].b.forEach((m,M)=>{let E=document.createElement("div"),L=so(O)[M],k=Wl(m);E.className=L>=k?"ok":M===f?"on":"",E.innerHTML=`<img alt="${ss(m[0])}" src="${Zs(m[0])}"><i>${[...Array(k)].map((K,nt)=>`<b class="${nt<L?"y":""}"></b>`).join("")}</i>`,o.append(E)})},oo=function(o,f){Zt();let m=Cn[o];O=o,Qn.at=o,Iu=!1,Lu=!1,ro=0,f&&(Qn.rugs[o]=null,Qn.got[o]=m.b.map(()=>0));let M=Qn.rugs[o]||{lines:m.t(),toys:[],over:[],pts:[],water:(m.w||[]).map(E=>({p:pe(E,!1)})),land:m.l};r("list").hidden=r("levels").hidden=r("pickp").hidden=!0,Nu(),ao(),$r(M,Ht),Ms("draw"),Sr=1.6,w(m.name+"!",1,3),ql(o)&&(Sr=1e9,Qn.stars[o]||(ro=1.2)),Zt()},Nu=function(){let o=O>=0;r("top").classList.toggle("lv",o),r("rugb").hidden=o,r("lands").lastChild.textContent=o?"Levels":"Railways"},Uu=function(){let o=r("levels");o.hidden=!1,r("lrow").innerHTML="",Cn.forEach((f,m)=>{let M=document.createElement("button"),E=document.createElement("canvas"),L=document.createElement("span"),k=document.createElement("i"),K=new Image,nt=m>Qn.open;E.width=150,E.height=76,qu(E,f.l),K.alt="",K.src=Zs(f.b[[0,0,0,2,0,1,1,0,0,3,3][m]][0]),L.textContent=m+1+". "+f.name,k.innerHTML=nt?'<svg viewBox="0 0 24 24"><path d="M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z"/></svg>':[1,2,3].map(ft=>`<u class="${(Qn.stars[m]||0)>=ft?"y":""}">${Zd}</u>`).join(""),M.append(E,K,L,k),M.className=(nt?"shut":"")+(m===Qn.open?" on":""),M.setAttribute("aria-label",`Level ${m+1}, ${f.name}${nt?", not open yet":`, ${Qn.stars[m]||0} of 3 stars`}`),M.onclick=()=>{if(d("knock"),nt){y("Finish the level before this one first!"),M.classList.remove("no"),M.offsetWidth,M.classList.add("no");return}if(ql(m)){fg(m);return}oo(m)},r("lrow").append(M)})},fg=function(o){let f=r("again");f.hidden=!1,r("ah").textContent=Cn[o].name,r("avisit").onclick=()=>{d("knock"),f.hidden=!0,oo(o)},r("anew").onclick=()=>{d("knock"),f.hidden=!0,oo(o,1)},r("ano").onclick=()=>{d("knock"),f.hidden=!0}},lo=function(){Zt(),r("pickp").hidden=!1,r("pl").innerHTML=`<div><img alt="" src="${Zs("castle")}"><img alt="" src="${Zs("eng"+(t.kinds?.[Math.max(0,fe.indexOf(t.color))]??0))}"></div><b>Levels</b><small>Level ${Math.min(Qn.open+1,Cn.length)}: ${Cn[Math.min(Qn.open,Cn.length-1)].name}</small>`;let o=document.createElement("canvas");o.width=208,o.height=136,lp(o,jt.slots[jt.at]||Zu[1]),r("pf").innerHTML="<b>Build anything</b><small>Your own railways</small>",r("pf").prepend(o)},Zl=function(){ci||ct!=="ride"||(ci={t:0},Xe.sp=0,cn=null,Yn=null,d("knock"))},ea=function(){let o=r("go");o.className="rb"+(Mi?" stop":""),o.innerHTML=Mi?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'},ku=function(){let o=r("fork");if(!cn){if(!o.hidden){o.hidden=!0,o.k="";for(let E in gr)gr[E].visible=!1}return}let f=cn.n.i+"/"+cn.l,m=Kd(cn.w),M=Qd();if(o.k!==f){o.k=f,o.hidden=!1;for(let E of["L","M","R"]){let L=m.indexOf(E);if(r(E).hidden=L<0,gr[E].visible=L>=0,L<0)continue;let k=cn.n.arcs[cn.l+"-"+cn.w[L].b].p,K=k.at(-1),nt=k.at(-3);gr[E].position.set(K.x,K.y+1.5,K.z),gr[E].rotation.y=Math.atan2(K.x-nt.x,K.z-nt.z)}}m.forEach((E,L)=>{r(E).className=(Yn===null?"":Yn===L?"on":"off")+(M===L?" way":""),gr[E].scale.setScalar(Yn===null?1+(p?0:Math.sin(Pt*6)*.12):Yn===L?1.35:.55)})},tp=function(o){Pt+=o;let f=Xe;f.wait>0&&(f.wait-=o),gu(o);for(let m of Re)m!==Xe&&xu(m,o);if(ci)ci.t+=o,vs(f,0,ci),ci.t>1.3&&(ns(f),ci=null,d("clunk"),Mi=1,ea(),Yn=null,cn=null);else{let m=Dd(f);m&&(m.wt=(m.wt||0)+o)>2.2&&(m.wt=0,Ud(m,!1),d("clunk"));let M=Mi&&!(f.wait>0)&&!m?ta>0?17:f.slow>0?5:9.5:0;f.slow>0&&(f.slow-=o),m&&Qa("redride","Red light! Wait for green."),ta>0&&(ta-=o);let E=fu(f),L=f.route.at(-1),k=L.len-f.s;if(E){let K=$d(E.n,E.l);if(K.length?K.length>1&&(k<40&&!cn&&(cn={...E,w:K,t:0},Yn=null),Yn===null&&k<26&&(M=Math.min(M,Math.max(0,(k-1)*.6)))):M=Math.min(M,Math.max(0,(k-.8)*.7)),!K.length&&Mi&&k<1.6)return Zl(),ep(o)}if(cn&&(cn.t+=o),M>0&&(M*=1-ot(f.H.y,-.3,.3)*.9),f.sp+=ot(M-f.sp,-o*(M<f.sp?12:0),o*5),f.sp<.02&&!M&&(f.sp=0),cn&&Yn===null&&f.sp<.8&&Ou!==cn.n.i&&(Ou=cn.n.i,y("Which way?")),cn||(Ou=-1),f.s+=f.sp*o,f.s>=L.len)if(E){let K=$d(E.n,E.l),nt=K.length?K.length===1?K[0].b:Yn===null?null:K[Yn].b:null;nt===null?f.s=L.len-.01:(f.s-=L.len,f.route.push(uu(E.n,E.l,nt)),cn=null)}else{let K=Se[L.node].legs[L.to];f.s-=L.len,Pd(f,Rt[K.e],K.k),Yn=null,cn=null}vs(f,f.sp*o),vu(f)}ep(o)},ep=function(o){let f=Xe,m=f.q[0][0].position;if(f.sp>.6&&(Fu+=o*f.sp,Fu>3.2&&(Fu=0,Ad(f,++Jd),Jd%2&&Ol(1))),ci||bt.forEach(M=>{M.got||(M.x-m.x)**2+(M.z-m.z)**2>7||Math.abs(M.y-m.y-2.4)>2.5||(M.got=1,co++,d("strike",1047,.035,.7,0,"bell"),ki(M.x,M.y,M.z,0,6,0,"#ffd23f",.6,.9,0),jd(),co===bt.length?(w("You got every star!","big",6),y("You got every star!"),d("hooray"),Cl(m)):bt.some(E=>E.g===M.g&&!E.got)||(ho=1.6))}),ho>0&&!ci&&(ho-=o)<=0){ho=0;let M=bt.find(L=>!L.got),E=M&&vt.find(L=>L.g===M.g);E&&!bt.some(L=>!L.got&&L.g===f.route.find(k=>k.e)?.e.g)&&(sp(E),w("Next track!",1),Ol(8))}Vl(o),zu(o),Yl(o),ku()},zu=function(o){xr.offset.x-=p?0:o*.12;for(let f of Q)if(f.g.wake){f.poke>0&&(f.poke-=o);let m=f.poke>0||Re.concat(Xe&&!Re.includes(Xe)?[Xe]:[]).some(M=>M.route.length&&M.q.some(([E])=>E.visible&&(E.position.x-f.t[1])**2+(E.position.z-f.t[2])**2<290));m&&!f.near&&f.g.bell&&ct==="ride"&&d("strike",690,.07,1.5),f.near=m,f.w=Tt(f.w,m?1:0,1-Math.exp(-o*(f.g.bell?3:1.2))),f.g.wake(f.w,Pt)}Xd(),li>0&&(li-=o)<=0&&(r("say").hidden=!0)},np=function(o){let f=Xe.H,m=Xe.q[0][0].position,M=an.copy(f).setY(0).normalize(),E=innerHeight>innerWidth,L=E?66:52,k=2.6;if(Si===1)jn.set(m.x+M.x*1.9,m.y+3.4,m.z+M.z*1.9),Ge.set(m.x+M.x*20,m.y+2+f.y*20,m.z+M.z*20),L=E?78:66,k=11;else{let nt=(Si===2?24:cn&&Yn===null?17:14.5)+(E?5:0),ft=(Si===2?40:cn?12.5:7.6)+(E?3:0);jn.set(m.x-M.x*nt,m.y+ft,m.z-M.z*nt),Ge.set(m.x+M.x*9,m.y+1.2,m.z+M.z*9)}let K=wr?1:1-Math.exp(-o*k);Vs.lerp(jn,K),Ws.lerp(Ge,wr?1:1-Math.exp(-o*(Si===1?9:4))),Bu=wr?L:Tt(Bu,L,K),wr=!1,T.position.copy(Vs),T.lookAt(Ws),T.fov=Bu,T.updateProjectionMatrix(),Sd(52,m.x+M.x*16,m.z+M.z*16);for(let nt of Q){let ft=nt.t[1],Ut=nt.t[2],St=m.x-Vs.x,Ct=m.z-Vs.z,kt=St*St+Ct*Ct||1,re=ot(((ft-Vs.x)*St+(Ut-Vs.z)*Ct)/kt,0,1),zt=Math.hypot(Vs.x+St*re-ft,Vs.z+Ct*re-Ut),Pe=(Gn[nt.t[0]]||3)*.95,ue=Si!==1&&Si!==2?zt<Pe&&(re<.86||nt.t[0]==="tunnel"):nt.t[0]==="tunnel"&&Si===2&&zt<Pe;nt.k=Tt(nt.k,ue?.2:1,1-Math.exp(-o*7)),ip(nt)}},sp=function(o){ci=null,cn=null,Yn=null,ku(),pu(Xe,o,Math.round(o.p.length*.35),1,0),wr=!0,d("clunk")},rp=function(){if(!vt[0]){w("Draw some track first!",1);return}Di(3),Ys=Re.length?null:Cd([Math.max(0,fe.indexOf(t.color)),0,0,0,[0,1]]),Si=0,Xe=Ys||Re[qn]||Re[0],Xe.wait=0,Xe.cool=0,ct="ride",r("tip").hidden=!0,r("edit").hidden=!0,r("side").hidden=!0,r("ride").hidden=!1,r("goals").hidden=!0,cu(),co=0,Si=0,ho=0,bt.forEach(o=>o.got=0),Mi=1,ea(),jd(),xt&&(xt.visible=!0),Q.forEach(o=>{o.pop=0,o.g.scale.setScalar(1)}),r("view").textContent=ap[0],Ys||!Xe.route.length?sp(vt[0]):(ci=null,cn=null,Yn=null,wr=!0,d("clunk"),vs(Xe))},Jl=function(){ci&&(ns(Xe),ci=null),ct="edit",cn=null,ku(),Di(5),Ys&&(mu(Ys),Ys=null),Xe=null,r("tip").hidden=!1,r("edit").hidden=!1,r("side").hidden=!1,r("ride").hidden=!0,r("say").hidden=!0,ao(),Re.forEach(o=>{o.wait=0,o.held=0,vs(o)}),xt&&(xt.visible=!1),Q.forEach(o=>{o.k=1,ip(o),o.w=0,o.near=0,o.poke=0,o.g.wake?.(0,0)}),Al.forEach(o=>o.l=0),fo(0),vr(),Xn(),Zt()},fo=function(o){wn.setFromAxisAngle(gi,p?.6:Pt*2.2),xt&&(bt.forEach((f,m)=>{mn.compose(an.set(f.x,f.y,f.z),wn,jn.setScalar(f.got?0:.8)),xt.setMatrixAt(m,mn)}),xt.instanceMatrix.needsUpdate=!0),Al.forEach((f,m)=>{f.l>0&&(f.l-=o,f.vy-=f.g*o,f.x+=f.vx*o,f.y+=f.vy*o,f.z+=f.vz*o);let M=f.l>0?f.s*(f.g<0?1.6-f.l/f.m*.8:Math.min(1,f.l*2.5)):0;mn.compose(an.set(f.x,f.y,f.z),wn,jn.setScalar(M)),mr.setMatrixAt(m,mn)}),mr.instanceMatrix.needsUpdate=!0},dg=function(){let f=new di(150,150,{samples:4});f.texture.colorSpace=ti;let m=new er,M=new ei(30,1,1,300);m.environment=_.environment,m.environmentIntensity=.8;let E=new Oa("#fff",2.6);E.position.set(-4,9,8),m.add(E);let L=new Uint8Array(22500*4),k=document.createElement("canvas");k.width=k.height=150;let K=k.getContext("2d"),nt=K.createImageData(150,150);return C.setClearColor("#000",0),ft=>{if(Hu[ft])return Hu[ft];let Ut=ft==="line"?Qe([0,1,2].flatMap(zt=>[u(R(2.6,.5,1.5,.1),"#efcb95",Math.sin(zt*.5)*1.2,.3,zt*1.7,0,zt*.25),u(R(.35,.1,1.5,.02),"#6e4620",Math.sin(zt*.5)*1.2-.7,.58,zt*1.7,0,zt*.25),u(R(.35,.1,1.5,.02),"#6e4620",Math.sin(zt*.5)*1.2+.7,.58,zt*1.7,0,zt*.25)]),[u(U(.3,.3,3,12),"#ffd23f",1.6,2.4,1.6,.5,0,-.5),u(new Ci(.3,.6,12),"#c98d5c",.8,1.05,.95,2.6,0,-.5)]):Pn(ft);Ut.visible=!0,Ut.wake?.(0,0),Ut.rotation.y=-.45,m.add(Ut),Ut.updateMatrixWorld(!0);let St=new Ai().setFromObject(Ut),Ct=St.getCenter(a()),kt=St.getSize(a()).length();M.position.set(Ct.x,Ct.y+kt*.5,Ct.z+kt*1.4),M.lookAt(Ct),C.setRenderTarget(f),C.clear(),C.render(m,M),C.readRenderTargetPixels(f,0,0,150,150,L),C.setRenderTarget(null);for(let zt=0;zt<150;zt++)nt.data.set(L.subarray((149-zt)*150*4,(150-zt)*150*4),zt*150*4);for(let zt=0;zt<nt.data.length;zt+=4){let Pe=nt.data[zt+3]/255;if(Pe>0)for(let ue=0;ue<3;ue++){let hn=Math.min(1,nt.data[zt+ue]/255/Pe);nt.data[zt+ue]=255*hn}}K.putImageData(nt,0,0),Ut.removeFromParent(),/^(eng|wag)/.test(ft)||_r(Ut);let re=document.createElement("canvas");return re.width=re.height=150,re.getContext("2d").drawImage(k,0,0),op[ft]=re,Fn=3,Hu[ft]=re.toDataURL()}},Ms=function(o){pt=o;for(let m of["draw","river","trains","toys","rub"])r(m).classList.toggle("on",m===o);let f=o==="toys"?de:o==="trains"?Hn:null;r("tray").hidden=!f,f&&(f[Vt]||(Vt=Object.keys(f)[0],wt=0,Ot=f[Vt][0]),Vu()),r("tip").textContent=Wu[o],r("tip").classList.remove("gone"),Gu=5,pg(o),ct==="edit"&&(vr(),Xn())},Vu=function(){let o=pt==="trains"?Hn:de,f=o[Vt],m=Math.ceil(f.length/8);wt=wt%m,r("tabs").innerHTML="";let M=(E,L,k,K)=>{let nt=document.createElement("button");return nt.textContent=E,nt.className=(L?"on":"")+(K||""),nt.onclick=()=>{d("knock"),k(),Vu()},r("tabs").append(nt),nt};for(let E in o)M(E,E===Vt,()=>{Vt=E,wt=0,Ot=o[E][0]});if(m>1){let E=M("More",0,()=>{wt=(wt+1)%m,Ot=f[wt*8]}," more");E.id="more",E.setAttribute("aria-label","More, page "+(wt+1)+" of "+m),E.insertAdjacentHTML("beforeend"," <i>"+(wt+1)+"/"+m+"</i>")}r("tray").dataset.n=Object.keys(o).length,r("picks").innerHTML="";for(let E of f.slice(wt*8,wt*8+8)){let L=document.createElement("button");L.className=E===Ot?"on":"",L.dataset.toy=E,L.setAttribute("aria-label",$e[E]),L.innerHTML='<img alt="" src="'+Zs(E)+'"><span></span>',L.lastChild.textContent=$e[E],L.onclick=()=>{Ot=E,d("knock"),E.startsWith("critter")&&d("cry",+E.slice(7)),Vu()},r("picks").append(L)}pt==="trains"&&(r("tip").textContent=Vt==="Cars"?"Tap a train to add a car":Vt==="Paint"?"Tap a train to paint it":Wu.trains)},$l=function(){r("roll").hidden=!Re.length,r("roll").innerHTML=zi?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go',r("roll").className="tb"+(zi?"":" go")},hp=function(){let o=r("list");o.hidden=!1;let f=(M,E,L)=>{r(M).innerHTML="",E.forEach((k,K)=>{let nt=document.createElement("button"),ft=document.createElement("canvas");ft.width=208,ft.height=136,lp(ft,k);let Ut=document.createElement("span");Ut.textContent=M==="mine"?k?"Railway "+(K+1):"Empty":k.name,nt.append(ft,Ut),M==="mine"&&K===Ht&&(nt.className="on"),nt.onclick=()=>{d("knock"),o.hidden=!0,L(k,K)},r(M).append(nt)})};f("mine",jt.slots,(M,E)=>{Zt(),$r(jt.slots[E],E),Zt()});let m=M=>{Zt();let E=jt.slots.findIndex(k=>!k);if(E<0){w("All your places are full. Start fresh in one first.",1);return}let L=be(M);delete L.name,$r(L,E),G.toys.forEach(k=>{Qr(k),Jr(k)}),ks(),Zt()};f("ready",Zu,m),f("olds",Ju,m),r("oldh").hidden=!Ju.length,Xu=0,r("fresh").textContent="Start fresh"},mg=function(){let o=r("rugs");o.hidden=!1,r("rugrow").innerHTML="";for(let f of[-1,...ji.keys()]){let m=document.createElement("button"),M=document.createElement("canvas"),E=document.createElement("span");M.width=150,M.height=76,qu(M,f),E.textContent=f<0?"Rug":ji[f][0],m.append(M,E),(G.land??-1)===f&&(m.className="on"),m.onclick=()=>{d("knock"),o.hidden=!0,(G.land??-1)!==f&&(Wn(),f<0?delete G.land:G.land=f,Kt(G.big,G.land),Zt(),Xn(),Fn=3,y(E.textContent))},r("rugrow").append(m)}r("wide").textContent=G.big?"Smaller rug":"Bigger rug",r("black").textContent=G.dark?"Wooden track":"Black track"},fp=function(o){if(g)return;Yu=requestAnimationFrame(fp);let f=Kl?(o-Kl)/1e3:.016,m=Math.min(.05,f);if(Kl=o,ct==="ride"){f<.5&&(po=Tt(po,1/Math.max(f,.001),.04),po<27?(Ss+=f,Ss>2.5&&na<4&&!h.has("hold")&&(Ss=0,up())):Ss=0);let k=+h.get("sp")||1;for(let K=0;K<k&&ct==="ride";K++)tp(m);ct==="ride"&&(np(m*Math.min(k,3)),fo(m),C.render(_,T));return}if(["list","rugs","levels","pickp","won"].some(k=>!r(k).hidden))return;Gu>0&&(Gu-=f)<=0&&r("tip").classList.add("gone"),Js+=f;let M=zi&&Re.some(k=>k.route.length),E=M||Q.some(k=>k.g.busy&&!p)||Al.some(k=>k.l>0)||ie||Q.some(k=>k.poke>0||k.w>.01);if(E&&Js<.03)return;let L=Math.min(.05,Js);if(E&&Js>.055&&Js<.5&&!h.has("hold")?(Ss+=Js,Ss>4&&na<4&&(Ss=0,up())):E&&(Ss=Math.max(0,Ss-Js)),Js=0,E){let k=+h.get("sp")||1;for(let K=0;K<k;K++){if(Pt+=L,M){gu(L);for(let nt of Re)xu(nt,L)}Vl(L),zu(L),Yl(L)}fo(L),Fn=Math.max(Fn,1)}else Vl(L),Yl(L),li>0&&(li-=L)<=0&&(r("say").hidden=!0);for(let k of Q)k.pop>0&&(k.pop=Math.max(0,k.pop-L*2.6),k.g.scale.setScalar(p?1:1+Math.sin(k.pop*9)*.22*k.pop),Fn=2);Fn>0&&(Fn--,C.render(_,T))},w=(o,f="",m=2.6)=>{f===1&&(f="",y(o.replace(/([^!])$/,"$1.").replace("6","six")));let M=r("say");M.textContent=o,M.className=f,M.hidden=!1,li=m},O=-1,G={lines:[],toys:[],over:[],water:[],trains:[],pts:[]},rt=[],Y=[],wt=0,Ht=0,Nt=null,Q=[],bt=[],vt=[],xt=null,ct="edit",pt="draw",Ot="tunnel",Vt="Railway",Pt=0,qt=()=>({lines:[],toys:[],over:[],water:[],trains:[],pts:[]}),ce=o=>!o||!(o.lines.length||o.toys.length||o.water?.length),be=o=>JSON.parse(JSON.stringify(o)),jt={slots:Array(12).fill(null),at:0,moved:[]};{let o=d("load");o&&Array.isArray(o.slots)&&(jt.slots=jt.slots.map((f,m)=>o.slots[m]&&Array.isArray(o.slots[m].lines)?o.slots[m]:null),jt.at=ot(o.at|0,0,11),Array.isArray(o.moved)&&(jt.moved=o.moved),o.lev&&(jt.lev=o.lev))}let Zt=()=>{es(),O>=0?jt.lev.rugs[O]=be(G):(jt.slots[Ht]=ce(G)?null:be(G),jt.at=Ht),d("save",be(jt))},we=oi("#3d434a",.5),In=oi("#aab3bb",.4),Nn=oi("#f1e2bf",.9),xr=N(256,256,(o,f,m)=>{o.fillStyle="#46a6d3",o.fillRect(0,0,f,m),o.lineCap="round";for(let M=0;M<13;M++){o.strokeStyle=M%3?"#6fc0e2":"#a9def2",o.lineWidth=5;let E=M*83%230,L=12+M*19;o.beginPath(),o.moveTo(E,L),o.quadraticCurveTo(E+14,L+9,E+28,L),o.quadraticCurveTo(E+42,L-9,E+56,L),o.stroke()}},[1,1]),qr=new Sn({map:xr,roughness:.25,side:Kn}),$a=(o,f,m=.8)=>Y.some(M=>M.p.some(E=>(E.x-o)**2+(E.z-f)**2<(M.w/2+m)**2)),iu=(o,f,m,M)=>new Xo(M,26).rotateX(-q).translate(o,f,m),Pl=oi("#d9432f",.4),Il=new Sn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.5,roughness:.35}),_r=o=>{o&&(o.removeFromParent(),o.traverse(f=>{f.isMesh&&f.geometry.dispose()}))},Qt=o=>{let f=0;return o.map((m,M)=>{let E=o[Math.max(0,M-1)],L=o[Math.min(o.length-1,M+1)],k=L.clone().sub(E).setY(0).normalize();return M&&(f+=m.distanceTo(o[M-1])),{p:m,t:k,s:a(k.z,0,-k.x),d:f}})},Ae=ae.clone();Ae.vertexColors=!0;let en=[[1,1,1],[.9,.87,.82],[1,.96,.88],[.95,.9,.87]],bn=(o,f)=>{let m=en[f%4],M=o.attributes.position.count,E=new Float32Array(M*3);for(let L=0;L<M;L++)E.set(m,L*3);return o.setAttribute("color",new Jn(E,3)),o},vn=0,Un="#6b421d",yi="#eccb97",Bs=(o,f)=>{let m=Math.atan2(o.t.x,o.t.z),M=Math.atan2(o.dy||0,1),E=o.p.y+Mt+.01,L=(nt,ft=0)=>[o.p.x+o.t.x*nt+o.s.x*ft,E+(o.dy||0)*nt,o.p.z+o.t.z*nt+o.s.z*ft],k=(nt,ft,Ut,St,Ct,kt=0,re=0)=>{let zt=L(Ct,kt);f.push(u(new Ri(nt,ft,Ut).rotateX(-M),St,zt[0],zt[1]+re,zt[2],0,m))},K=(nt,ft,Ut,St)=>{let Ct=L(Ut);f.push(u(U(nt,nt,.02,14).rotateX(-M),ft,Ct[0],Ct[1]+St,Ct[2],0,m))};k(2.64,.03,.22,Un,0),k(.6,.03,.8,Un,.4),K(.6,Un,1.1,0),k(.3,.03,1,yi,.45,0,.018),K(.4,yi,1.1,.018);for(let nt of[-1,1])k(.2,.06,.7,Un,0,nt*1.24)},Ll=(o,f,m=1)=>{let M=o[f],E=o[Math.max(0,f-1)],L=o[Math.min(o.length-1,f+1)],k=(L.p.y-E.p.y)/(L.d-E.d||1);return m>0?{...M,dy:k}:{...M,dy:-k,t:M.t.clone().negate(),s:M.s.clone().negate()}},I0=o=>o.e?o.e.p:o.n.arcs[o.w].p,L0=()=>{Q.forEach(o=>{_r(o.g),o.own.forEach(f=>f.dispose())}),Q=[]},Dl=new Set,Wn=()=>{es(),rt.push(be(G)),rt.length>50&&rt.shift(),r("undo").classList.remove("dim")},Nl=0,Qi=1,Hs=0,Gs=0,Ul=!1,Fn=3,Vs=a(),Ws=a(),Kr={D:100,o:[0,0],d:[0,1,0]},wd=new ll,N0=new xi(gi,-.3),jr=(o,f)=>(wd.setFromCamera(new Gt(o/innerWidth*2-1,1-f/innerHeight*2),T),wd.ray.intersectPlane(N0,a())),ja=o=>pt==="river"&&Rn!==0?[ot(o.x,-3,Tn+3),ot(o.z,-3,An+3)]:[ot(o.x,3,Tn-3),ot(o.z,3,An-3)],ts=new Map,Rn=null,dn=null,_s=null,Xs=!1,qs=r("over"),Ze=qs.getContext("2d"),yr=()=>{let o=xs(Tn/2,0,An/2),f=xs(Tn/2+1,0,An/2);return Math.hypot(o[0]-f[0],o[1]-f[1])},Fl=()=>Math.max(4.2,24/yr()),ou=(o,f,m)=>{let M=null;return Q.forEach((E,L)=>{if(E.lv&&!m)return;let k=Gn[E.t[0]]||3.6,K=Math.hypot(E.t[1]-o,E.t[2]-f);K<k&&(!M||K/k<M.d)&&(M={i:L,o:E,d:K/k})}),M},H0=6,G0=12,V0=8,Re=[],zi=!0,qn=0,Xe=null,Td=0,Li=o=>o[5]??t.kinds?.[o[0]]??0,br=(o,f=2)=>t.horn?d("horn",Li(o.t),o.t[0]):d("toot",f),Ad=(o,f)=>{let m=b[Li(o.t)][4];d(m==="steam"||!t[m]?"chuff":m,f)},Rd=(o,f,m)=>{let M=0;return[[ye(o,m),2.25],[Be(o,m),1.3],...f.map(E=>[Ye(E,o),1.7])].map((E,L,k)=>(M+=L?k[L-1][1]+E[1]+.35:E[1],E.push(M),E[0].visible=!1,_.add(E[0]),E))},Cd=o=>{let f=Rd(o[0],o[4],Li(o));return{t:o,q:f,TL:f.at(-1)[2]+f.at(-1)[1],route:[],s:0,sp:0,H:a(1,0,0),wait:0,cool:1,held:0,far:0,beat:0,stop:null}},hu=(o,f)=>({p:f?[...o.p].reverse():o.p,len:o.len,n:o.n,e:o,dir:f}),uu=(o,f,m)=>{let M=o.arcs[f+"-"+m];return{p:M.p,len:M.len,n:M.n,node:o.i,from:f,to:m}},Pd=(o,f,m)=>{o.route.push(hu(f,m));let M=0,E=o.route.length-1;for(;E>0&&M<o.TL+12;)M+=o.route[--E].len;E>0&&o.route.splice(0,E)},fu=o=>{let f=o.route.at(-1);if(!f?.e)return null;let[m,M]=f.e.ends[f.dir?0:1];return{n:Se[m],l:M}},Id=(o,f,m)=>{let M=o.route.length-1,E=!0;for(;f<0&&M>0;)M--,f+=o.route[M].len;f<-.8&&(E=!1);let L=o.route[M],k=ot(f/L.len,0,1)*L.n,K=Math.min(L.n-1,Math.floor(k));return m.lerpVectors(L.p[K],L.p[K+1],k-K),E},du=(o,f)=>{let m=null;for(let M of Rt)for(let E=0;E<M.p.length;E++){let L=M.p[E],k=(L.x-o)**2+(L.z-f)**2;(!m||k<m.d)&&(m={e:M,i:E,d:k})}return m&&(m.d=Math.sqrt(m.d)),m},X0=o=>+Math.atan2(o.H.z,o.H.x).toFixed(2),es=()=>Re.forEach(o=>{if(!o.route.length)return;let f=o.q[0][0].position;o.t[1]=+f.x.toFixed(1),o.t[2]=+f.z.toFixed(1),o.t[3]=X0(o)}),mu=o=>{o.q.forEach(f=>f[0].removeFromParent()),o.pal?.removeFromParent()},Ol=o=>Xe&&Hi(Xe,o),Hi=(o,f)=>{let m=o.q[0][0],M=b[Li(o.t)];if(f<3&&!M[1]||(m.updateMatrixWorld(),f<3&&M[1]===1&&c()<.5))return;let E=M[1]===1;for(let L=0;L<f;L++)an.set(0,M[3]||3.4,M[2]).applyMatrix4(m.matrixWorld),ki(an.x,an.y,an.z,(c()-.5)*1.2,2.6+c()*1.6,(c()-.5)*1.2,E?"#c9cdd2":"#ffffff",1.2,(E?.32:.5)+c()*.4,-.5)},Dd=o=>{let f=o.q[0][0].position;for(let m of Q)if(m.red){let M=m.t[1]-f.x,E=m.t[2]-f.z,L=Math.hypot(M,E),k=M*o.H.x+E*o.H.z;if(L<9&&k>2.2&&Math.abs(M*o.H.z-E*o.H.x)<6)return m}return null},_u=o=>{let f=o.pal;o.q.forEach(m=>m[0].removeFromParent()),o.q=Rd(o.t[0],o.t[4],Li(o.t)),o.k=o.t[0]+"/"+Li(o.t)+"/"+o.t[4].join(),o.TL=o.q.at(-1)[2]+o.q.at(-1)[1],o.pal=f,o.route.length&&vs(o),Fn=3},Bl=(o,f=1e9)=>Re.filter(m=>m.route.length).map(m=>({r:m,d:Math.min(...m.q.filter(([M])=>M.visible).map(([M])=>Math.hypot(M.position.x-o.t[1],M.position.z-o.t[2])))})).filter(m=>m.d<f).sort((m,M)=>m.d-M.d)[0]?.r,q0={stop(o,f){o.wait=Math.max(o.wait,1.9),d("brakes");for(let m of f.g.board?.()||[]){an.copy(m).applyMatrix4(f.g.matrixWorld);for(let M=0;M<4;M++)ki(an.x,an.y+2,an.z,(c()-.5)*4,3+c()*3,(c()-.5)*4,"#ffd23f",.5,.6,9)}f.pop=.6},tank(o,f){o.wait=Math.max(o.wait,2.4),d("brakes"),o.after=()=>{o.boost=9,Hi(o,8)};for(let m=0;m<14;m++)ki(f.t[1]+(c()-.5)*2,5,f.t[2]+(c()-.5)*2,(c()-.5)*4,1+c()*2,(c()-.5)*4,"#6fc0e2",.7,1.1,9);Qa("tank","Time for a drink of water!")},crane(o,f){if(O>=0||o===Ys)return;let m=o.t[4];m.length&&(o.wait=Math.max(o.wait,2.6),d("brakes"),o.after=()=>{let M=[1,2,4,6,7,8,10,12],E=m.length-1;o.t[4]=[...m.slice(0,E),M[(M.indexOf(m[E])+1)%M.length]],_u(o),d("clunk");let L=o.q.at(-1)[0].position;for(let k=0;k<8;k++)ki(L.x,L.y+3,L.z,(c()-.5)*6,3+c()*4,(c()-.5)*6,"#ffd23f",.6,.7,10);ct==="edit"&&Zt()},Qa("crane","The crane has a new load for you!"))},rainbow(o){o!==Ys&&(o.t[5]=Li(o.t),o.t[0]=(o.t[0]+1)%7,_u(o),wu(o),d("strike",880,.03,.8),Qa("rainbow","A fresh coat of paint!"),ct==="edit"&&Zt())},fast(o){o.boost=6,o.slow=0,Hi(o,5),ct==="ride"&&(ta=3.5)},slow(o){o.slow=5,o.boost=0,ct==="ride"&&(ta=0)}},Y0={stop:3,crane:3,rainbow:3,tank:7,fast:6,slow:6},Nd={},Qa=(o,f)=>{Nd[o]||(Nd[o]=1,w(f,1))},Ud=(o,f)=>{o.red=f,o.g.red(f);let m=o.t[1]+","+o.t[2];f?Dl.add(m):Dl.delete(m)},Fd=()=>Math.max(3.4,24/yr()),yu=(o,f)=>{let m=null;return Re.forEach((M,E)=>{M.route.length&&M.q.forEach(([L],k)=>{if(!L.visible)return;let K=Math.hypot(L.position.x-o,L.position.z-f);(!m||K<m.d)&&(m={r:M,i:E,k,d:K})})}),m},Od=(o,f,m)=>{let M=null;for(let E of Se)if(E.sw!==void 0){let L=Math.hypot(E.p.x-o,E.p.z-f);L<m&&(!M||L<M.d)&&(M={n:E,d:L})}return M?.n},bu=o=>{Bd(o,o.turns[(o.turns.indexOf(o.sw)+1)%o.turns.length]),d("knock"),Zt()},to={stop:"station",house:"house",shop:"shop",tower:"tower",barn:"barn",windmill:"windmill",lighthouse:"lighthouse",castle:"castle",fountain:"fountain",ferris:"big wheel",circus:"circus",balloon:"balloon",rocket:"rocket",dome:"space dome",snowman:"snowman",volcano:"volcano"},kl={bricks:8,stones:9,tree:1,pine:1,jungle:1,logs:1,rock:0,shop:2,house:7,barn:6,pond:3,chest:5,cupcake:4,lolly:4,cane:4},eo=["Coal","Logs","Presents","Ducks","Sweets","Gold","Pumpkins","Teddies","Bricks","Stones","Paint"],zd=[4,1,2,6,7,8,"pumpkins","teddies","bricks","stones","paint"],Z0=["castle","windmill","barn","shop","house","circus","ferris"],ie=null,Sr=4,Tu="",Au="",J0=o=>o==="T. rex"?o:o.toLowerCase(),no=o=>ht[o][0],Gi=o=>{if(o.by===void 0){let f=du(o.t[1],o.t[2]);o.by=f&&f.d<(Gn[o.t[0]]||3)+9?f:null}return o.by},zl=()=>ie.stage==="carry"&&ie.lv?Q.filter(o=>o.site===ie.site&&Gi(o)):ie.stage==="carry"?Q.filter(o=>o.t[0]===ie.kind&&o!==ie.from&&Gi(o)):[ie.from],Ru=()=>{ie.near=null,ie.far=Gr([...new Set(zl().flatMap(Cu))])},Cu=o=>{if(!Gi(o))return[];let f=(Gn[o.t[0]]||3)+9;return Rt.filter(m=>m===o.by.e||m.p.some((M,E)=>E%3===0&&Math.hypot(M.x-o.t[1],M.z-o.t[2])<f)).map(m=>m.i)},Hl=o=>{let f=o.route.at(-1);if(!f)return-1;if(f.e)return f.e.i*2+f.dir;let m=Se[f.node].legs[f.to];return m.e*2+m.k},Pu=o=>o.stage==="lay"?`Draw a track to the ${lg(o.from)}!`:o.stage==="build"?`Build a ${ss(o.kind)} next to the track!`:`Take the ${o.who===void 0?eo[o.load].toLowerCase():J0(no(o.who))} to the ${ss(o.kind)}!`,Hd=o=>o.who===void 0?"wag"+zd[o.load]:"critter"+o.who,Gd={},Vd=null,Wd=o=>(Vd!==Rt&&(Vd=Rt,Gd={}),Gd[o]||=Gr([o])),Di=(o=6)=>{ie?.r?.pal&&(ie.r.pal.removeFromParent(),ie.r.pal=null),ie=null,Sr=o,io()};r("job").onclick=()=>{ie&&(d("knock"),ie.stage==="build"&&ct==="edit"&&(Vt=Object.keys(de).find(o=>de[o].includes(ie.kind)),wt=de[Vt].indexOf(ie.kind)/8|0,Ot=ie.kind,Ms("toys")),w(Pu(ie),1,3))};let Gl=new La(Object.assign(document.createElement("canvas"),{width:128,height:150}));Gl.colorSpace=ti;let is=new ko(new Pa({map:Gl,depthTest:!1,transparent:!0,toneMapped:!1}));is.center.set(.5,0),is.renderOrder=9,is.visible=!1,_.add(is);let ys=new sn(new _i(1,.09,8,40),new Dr({color:"#5fdc78",toneMapped:!1}));ys.rotation.x=q,ys.visible=!1,_.add(ys);let Q0=()=>{let o=zl();if(!o.length)return null;let f=ie.r||(ct==="ride"?Xe:Re[0]),m=f?.q[0][0].position;return m?o.sort((M,E)=>Math.hypot(M.t[1]-m.x,M.t[2]-m.z)-Math.hypot(E.t[1]-m.x,E.t[2]-m.z))[0]:o[0]},tg=20,ng=o=>We[zd[o]](fe[1]),bi=(o,f,m,M,E=0,L=1,k=36)=>{let K=[...Array(L-E<1?Math.round(k*(L-E))+1:k)].map((nt,ft)=>{let Ut=(E+(L-E<1?ft/Math.round(k*(L-E))*(L-E):ft/k))*Math.PI*2;return[o+Math.cos(Ut)*m,f+Math.sin(Ut)*M]});return L-E<1?{p:pe(K,!1)}:{c:1,p:pe(K,!0)}},bs=(...o)=>({p:pe(o,!1)}),Cn=[{name:"Windy Farm",l:0,t:()=>[bi(48,46,34,27)],s:[["logs",48,9],["bricks",9,30]],b:[["windmill",48,82,[1,8],0],["barn",110,46,[1,8],1]],d:[["tree",118,14],["tree",10,80],["flower",98,80],["pond",48,46],["pine",88,12]]},{name:"Lighthouse Bay",l:1,w:[[[-2,78],[30,74],[64,80],[98,74],[132,79]]],t:()=>[bi(66,38,46,24)],s:[["stones",66,38],["logs",122,30]],b:[["lighthouse",14,8,[9,9],3],["shop",66,6,[1,8],5],["parasol",110,58,[1],4]],x:[["bricks",10,58]],d:[["palm",122,60],["boat",50,78],["palm",28,60]]},{name:"Desert Oasis",l:2,t:()=>[bi(62,45,44,30,.06,.8)],s:[["stones",62,45],["bricks",10,78],["pond",62,82]],b:[["fountain",62,8,[9,9],6],["house",116,82,[8,8],7],["tower",118,16,[8,9],8]],d:[["cactus",14,12],["cactus",36,46],["rock",90,46]]},{name:"Snowy Castle",l:3,t:()=>[bi(40,46,28,28),bs([90,78],[104,62],[108,44],[100,24],[88,14])],s:[["stones",40,46],["logs",40,82],["bricks",122,46]],b:[["snowman",9,12,[9],10],["house",76,46,[1,8],9],["castle",116,10,[9,9,8],11]],d:[["pine",10,80],["pine",62,84],["pine",84,60],["peak",122,80]]},{name:"Night Fair",l:4,w:[[[66,-2],[62,20],[68,45],[62,70],[66,92]]],t:()=>[bi(32,45,22,30),bi(100,45,20,30)],s:[["logs",32,45],["pnt",8,10],["lolly",100,45]],b:[["ferris",66,45,[1,10,10],12],["circus",122,10,[1,10,4],13],["shop",122,82,[1,4],14]],d:[["lamp",50,10],["lamp",50,80],["house",10,82],["lamp",84,82]]},{name:"Moon Base",l:5,t:()=>[bs([14,20],[40,14],[66,22],[92,14]),bi(70,56,40,22)],s:[["stones",70,56],["bricks",14,34],["chest",112,20]],b:[["dome",14,82,[9,8],15],["rocket",122,76,[8,5,5],16],["tower",66,8,[8,9],17]],d:[["rock",40,60],["rock",98,54]]},{name:"Jungle Camp",l:6,w:[[[-2,46],[30,42],[66,48],[100,42],[132,47]]],t:()=>[bs([14,18],[44,12],[76,20],[112,14]),bs([14,74],[46,80],[80,70],[116,78]),bs([120,24],[121,45],[119,68])],s:[["logs",44,28],["stones",84,32],["pnt",14,60]],b:[["house",9,8,[1,1,9],18],["balloon",66,84,[1,10,10],20],["windmill",98,60,[1,9,10],19]],d:[["jungle",28,58],["jungle",60,34],["palm",100,30]]},{name:"Dino Valley",l:7,t:()=>[bi(34,30,22,18),bi(98,60,22,18)],s:[["stones",34,30],["logs",98,60],["bricks",122,12]],b:[["volcano",66,46,[9,9,9],21],["barn",12,78,[1,1,8],22],["castle",96,10,[8,9,8],23]],d:[["egg",50,78],["jungle",10,52],["rock",122,84],["egg",70,12]]},{name:"Candy Town",l:8,w:[[[88,-2],[84,24],[90,46],[84,68],[88,92]]],t:()=>[bi(44,45,26,30,.1,.92),bs([102,14],[116,34],[112,58],[104,78])],s:[["cupcake",44,45],["pnt",8,45],["bricks",122,82]],b:[["castle",122,12,[8,4,10],26],["circus",44,83,[10,4,4],24],["shop",70,8,[8,4],25],["ferris",72,82,[8,10,4],26]],d:[["lolly",12,12],["cane",12,80],["lolly",98,46]]},{name:"Undersea City",l:9,t:()=>[bi(66,45,30,18),bs([14,16],[14,40],[16,72]),bs([116,16],[118,44],[114,74])],s:[["chest",66,45],["stones",28,58],["bricks",104,30]],b:[["dome",8,8,[8,5,9],27],["lighthouse",124,84,[9,9,8],28],["fountain",66,82,[9,5,9],29],["castle",66,9,[9,8,5],27]],d:[["coral",40,82],["coral",92,82],["coral",92,8]]},{name:"Big City",l:10,w:[[[-2,46],[36,43],[66,47],[98,43],[132,46]]],t:()=>[bi(30,20,18,11),bi(100,72,20,11),bs([60,14],[90,18],[118,14])],s:[["bricks",30,20],["stones",100,72],["pnt",118,28],["chest",14,82]],b:[["tower",62,32,[8,8,9],30],["shop",9,60,[8,10,1],31],["fountain",50,76,[9,5,9],32],["rocket",122,60,[8,10,5],15]],x:[["logs",122,86]],d:[["tree",72,60],["auto",30,34],["tree",84,32]]}],qd={logs:1,bricks:8,stones:9,pnt:10,lolly:4,cupcake:4,chest:5,pond:3},Qn=jt.lev={open:0,stars:[],rugs:Array(Cn.length).fill(null),got:[],...jt.lev||{}};for(let o of Cn)for(let f of o.b){let m=[...o.s,...o.x||[]].map(M=>qd[M[0]]);f[3]=f[3].filter(M=>m.includes(M))}let Wl=o=>o[3].length+1,so=o=>Qn.got[o]||=Cn[o].b.map(()=>0),Xl=(o,f)=>so(o)[f]>=Wl(Cn[o].b[f]),ql=o=>Cn[o].b.every((f,m)=>Xl(o,m)),Iu=!1,Lu=!1,M2=null,ig=new Dr({color:"#8fd0ff",transparent:!0,opacity:.2,depthWrite:!1});C.localClippingEnabled=!0;let Yd=o=>/castle|volcano|ferris|circus/.test(o)?1.35:1.6;Gn.site=6.4;let rg=o=>o.up>=o.h-.01,ag=()=>{let o=Cn[O];return[...[...o.s,...o.x||[],...o.d||[]].map((f,m)=>{let M=[f[0]==="pnt"?"pnt0":f[0],f[1],f[2],0];Qr(M);let E=ru(M);return E.lv=1,m<o.s.length+(o.x||[]).length&&(E.load=qd[f[0]]),E}),...o.b.map(sg)]},og=o=>Q.find(f=>f.site===o),lg=o=>o.site!==void 0?ss(o.t[0]):o.load!==void 0?eo[o.load].toLowerCase():ss(o.t[0]),ss=o=>to[o]||($e[o]||o).toLowerCase(),ro=0,Zd='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>';r("wn").onclick=()=>{d("knock"),r("won").hidden=!0,oo(O+1)},r("wstay").onclick=()=>{d("knock"),r("won").hidden=!0};let ug=()=>{O<0||(Zt(),O=-1,Nu(),ao())};r("pl").onclick=()=>{d("knock"),r("pickp").hidden=!0,Uu()},r("pf").onclick=()=>{d("knock"),r("pickp").hidden=!0,O>=0&&(ug(),$r(jt.slots[jt.at],jt.at)),Ms("draw")},r("lshut").onclick=()=>{d("knock"),r("levels").hidden=!0,O<0&&lo()},r("lfree").onclick=()=>{d("knock"),r("levels").hidden=!0,r("pf").click()};let Yn=null,cn=null,ci=null,Mi=0,ta=0,Si=0,Jd=0,Fu=0,Ou=-1,co=0,Bu=52,wr=!0,ho=0,Ys=null,$d=(o,f)=>{let m=o.legs[f],M=-m.out.x,E=-m.out.z,L=o.ways.filter(k=>k.includes(f)).map(([k,K])=>{let nt=k===f?K:k,ft=o.arcs[f+"-"+nt].p.at(-1),Ut=ft.x-m.p.x,St=ft.z-m.p.z;return{b:nt,ang:Math.atan2(M*St-E*Ut,M*Ut+E*St)}}).sort((k,K)=>k.ang-K.ang);return L.length>3&&(L=[L[0],L.slice(1,-1).sort((k,K)=>Math.abs(k.ang)-Math.abs(K.ang))[0],L.at(-1)]),L},Kd=o=>o.length>2?["L","M","R"]:["L","R"],jd=()=>{r("stars").lastElementChild.textContent=co+" of "+bt.length},Qd=()=>{if(!ie?.far||cn.t<1.6)return-1;let o=cn.w.map(m=>{let M=cn.n.legs[m.b];return ie.far[M.e*2+M.k]}),f=Math.min(...o);return f<1e8&&o.some(m=>m>f+1)?o.indexOf(f):-1},uo=o=>{if(!cn)return;let f=Kd(cn.w).indexOf(o);f<0||(Yn!==f&&(Yn=f,d("knock")),Mi||(Mi=1,ea()))},ip=o=>{let f=o.k<.97;for(let m of o.own)m.transparent!==f&&(m.transparent=f,m.depthWrite=!f,m.needsUpdate=!0),m.opacity=f?o.k:1},ap=["Behind","Driver","Sky"],Hu={},op={},Zs=dg(),Gu=0,lp=(o,f)=>{let m=o.getContext("2d"),M=o.width,E=o.height,[L,k]=f?.big?[266,158]:[130,90],K=Math.min(M/L,E/k);if(m.fillStyle=f&&ji[f.land]?ji[f.land][1]:"#231f29",m.fillRect(0,0,M,E),!!f){m.setTransform(K,0,0,K,(M-L*K)/2,(E-k*K)/2),m.lineCap=m.lineJoin="round",m.strokeStyle="#46a6d3";for(let nt of f.water||[])m.lineWidth=nt.w||7,m.beginPath(),$(nt.p,nt.c).forEach((ft,Ut)=>Ut%4||m.lineTo(ft.x,ft.z)),nt.c&&m.closePath(),m.stroke();for(let[nt,ft]of[[f.big?7:5,f.dark?"#1f2226":"#7a4d22"],[f.big?4.6:3.4,f.dark?"#8d959d":"#f3d5a4"]])for(let Ut of f.lines)m.lineWidth=nt,m.strokeStyle=ft,m.beginPath(),$(Ut.p,Ut.c).forEach((St,Ct)=>Ct%4||m.lineTo(St.x,St.z)),Ut.c&&m.closePath(),m.stroke();for(let nt of f.toys)m.fillStyle={tunnel:"#45b562",crane:"#f5c518",rainbow:"#f07fae",stop:"#c8202c"}[nt[0]]||"#8fc4e8",m.beginPath(),m.arc(nt[1],nt[2],(Gn[nt[0]]||3)*.75,0,7),m.fill();for(let nt of f.trains||[])m.fillStyle=fe[nt[0]],m.strokeStyle="#fff",m.lineWidth=1.4,m.beginPath(),m.arc(nt[1],nt[2],f.big?6:4,0,7),m.fill(),m.stroke();m.setTransform(1,0,0,1,0,0)}},Wu={draw:"Draw a line with your finger",river:"Draw a river with your finger",trains:"Tap the track to put a train on it",toys:"Tap the rug to put it down",rub:"Touch what you want to take away"},cp={},pg=o=>{cp[o]||(cp[o]=1,y(Wu[o]+"."))},Xu=0;r("draw").onclick=()=>{d("knock"),Ms("draw")},r("toys").onclick=()=>{d("knock"),Ms("toys")},r("rub").onclick=()=>{d("knock"),Ms("rub")},r("undo").onclick=()=>{if(!rt.length)return;d("knock");let o=G.big;es(),G=Object.assign(qt(),rt.pop()),Re.forEach(f=>{f.route=[]}),r("undo").classList.toggle("dim",!rt.length),Kt(G.big,G.land),Zr(),ks(),o!==G.big&&(Qi=1,Hs=Gs=0,vr()),Zt(),Xn()},r("drive").onclick=rp,r("lands").onclick=()=>{d("knock"),Zt(),O>=0?Uu():hp()},r("shut").onclick=()=>{d("knock"),r("list").hidden=!0},r("fresh").onclick=()=>{if(d("knock"),ce(G)){r("list").hidden=!0;return}if(!Xu){Xu=1,r("fresh").textContent="Clear this railway? Tap again";return}r("list").hidden=!0,Wn();let o=rt,{big:f,land:m,dark:M}=G;G=qt(),f&&(G.big=1),m!==void 0&&(G.land=m),M&&(G.dark=1),Di(5),Kt(G.big,G.land),Zr(),ks(),vr(),rt=o,Zt(),Xn(),w("Undo brings it back",1)},r("river").onclick=()=>{d("knock"),Ms("river")},r("trains").onclick=()=>{d("knock"),Ms("trains")},r("roll").onclick=()=>{zi=!zi,d(zi?"clunk":"brakes"),$l(),es()};let qu=(o,f)=>{let m=o.getContext("2d"),M=o.width,E=o.height,L=ji[f]||["","#231f29","#8a3c55","#5b6650"];m.fillStyle=L[1],m.fillRect(0,0,M,E);let k=f*77+311,K=()=>(k=k*16807%2147483647)/2147483647;for(let nt=0;nt<(f<0?26:14);nt++)m.globalAlpha=f<0?.95:.5,m.fillStyle=f<0?["#a8697c","#e6d3b0","#66705a"][nt%3]:L[2+nt%2],m.beginPath(),m.ellipse(K()*M,K()*E,f<0?7:24+K()*26,f<0?7:12+K()*16,0,0,7),m.fill();m.globalAlpha=1};r("rugb").onclick=()=>{d("knock"),mg()},r("rshut").onclick=()=>{d("knock"),r("rugs").hidden=!0},r("black").onclick=()=>{d("clunk"),r("rugs").hidden=!0,Wn(),G.dark?delete G.dark:G.dark=1,zs()},r("wide").onclick=()=>{d("knock"),r("rugs").hidden=!0;let o=G.big?-1:1,f=68*o,m=34*o,M=[...G.lines.flatMap(k=>k.p),...G.toys.map(k=>[k[1],k[2]])];if(G.big&&M.some(k=>k[0]+f<2||k[1]+m<2||k[0]+f>128||k[1]+m>88)){w("There is too much here for a small rug!",1);return}Wn();let E=k=>[+(k[0]+f).toFixed(2),+(k[1]+m).toFixed(2)];for(let k of[...G.lines,...G.water])k.p=k.p.map(E);for(let k of[...G.toys,...G.trains])[k[1],k[2]]=E([k[1],k[2]]);for(let k of[...G.over,...G.pts])[k[0],k[1]]=E(k);G.big?delete G.big:G.big=1;let L=rt;Re.forEach((k,K)=>{k.t=G.trains[K],k.route=[]}),Kt(G.big,G.land),Qi=1,Hs=Gs=0,Zr(),G.toys.forEach(Jr),ks(),vr(),rt=L,Zt(),Xn()},r("go").onclick=()=>{Mi=Mi?0:1,d(Mi?"clunk":"brakes"),ea()},r("fast").onclick=()=>{ta=4,Mi=1,ea(),Ol(3)},r("toot").onclick=()=>{Xe?br(Xe):d("toot",2),Ol(6)},r("turn").onclick=Zl;for(let o of["L","M","R"])r(o).onclick=()=>uo(o);r("view").onclick=()=>{Si=(Si+1)%3,r("view").textContent=ap[Si],d("knock")};let Er=r("c");Er.addEventListener("touchstart",o=>o.preventDefault(),{passive:!1}),Er.onpointerdown=U0,Er.onpointermove=F0,Er.onpointerup=Er.onpointercancel=O0,Er.onwheel=o=>{if(ct!=="edit")return;o.preventDefault();let f=jr(o.clientX,o.clientY);Qi=ot(Qi*Math.exp(-o.deltaY*.0015),1,4),Ka();let m=jr(o.clientX,o.clientY);f&&m&&(Hs+=f.x-m.x,Gs+=f.z-m.z,Ka()),Xn()};let Kl=0,Yu=0,po=60,Ss=0,na=0,jl=()=>{C.setSize(innerWidth,innerHeight,!1),qs.r=Math.min(devicePixelRatio||1,2),qs.width=innerWidth*qs.r,qs.height=innerHeight*qs.r,T.aspect=innerWidth/innerHeight,wr=!0,ct==="edit"&&(vr(),Xn())},Js=0,up=()=>{na++,po=45,na===1?v=Math.min(v,1):na===2?(C.shadowMap.enabled=!1,B.castShadow=!1,_.traverse(o=>{for(let f of[].concat(o.material||[]))f.needsUpdate=!0})):v*=.75,C.setPixelRatio(v),jl()},dp=o=>{let f=o.key;if(f==="Escape"){o.stopPropagation(),r("pickp").hidden?r("again").hidden?r("won").hidden?r("levels").hidden?r("list").hidden?r("rugs").hidden?ct==="ride"?Jl():lo():r("rugs").hidden=!0:r("list").hidden=!0:r("lshut").click():r("won").hidden=!0:r("again").hidden=!0:mo();return}if((o.ctrlKey||o.metaKey)&&f==="z"){o.preventDefault(),r("undo").click();return}if(ct==="ride"){if(f==="ArrowLeft")uo("L");else if(f==="ArrowRight")uo("R");else if(f==="ArrowUp")cn&&cn.w.length>2?uo("M"):r("fast").click();else if(f==="ArrowDown")Zl();else if(f===" "){if(n.activeElement?.tagName==="BUTTON")return;r("go").click()}else return;o.preventDefault()}},pp=()=>{Kl=0,Fn=3};addEventListener("resize",jl),addEventListener("keydown",dp,!0),document.addEventListener("visibilitychange",pp);let mp=()=>{if(!g){ct==="edit"&&Zt(),g=!0,cancelAnimationFrame(Yu),removeEventListener("resize",jl),removeEventListener("keydown",dp,!0),document.removeEventListener("visibilitychange",pp);try{_.traverse(o=>{o.geometry?.dispose();for(let f of[].concat(o.material||[]))f.map?.dispose(),f.dispose()}),_.environment?.dispose(),_.background?.dispose?.(),C.dispose(),C.forceContextLoss()}catch{}e.remove()}},mo=(o="done",f)=>{mp(),Hr=null,d(o,f)};r("back").onclick=()=>{d("knock"),ct==="ride"?Jl():lo()},r("pback").onclick=()=>{d("knock"),mo()},r("phome").onclick=()=>{d("knock"),mo("home")},r("home").onclick=()=>{d("knock"),mo("home")},Er.addEventListener("webglcontextlost",o=>{o.preventDefault(),g||mo("done","no3d")});let gp=o=>(o||[]).map(f=>{try{let m=Sl(f);return f.name&&(m.name=f.name),m}catch{return null}}).filter(f=>f&&f.lines.length),Zu=[...P0(),...gp(t.ready)],Ju=[],gg=o=>{let f=7,m=JSON.stringify([Object.entries(o.cells||{}).map(([M,E])=>M+":"+E[0]).sort(),Object.entries(o.things||{}).map(([M,E])=>M+":"+E).sort(),Object.keys(o.water||{}).sort(),o.map]);for(let M=0;M<m.length;M++)f=f*31+m.charCodeAt(M)|0;return f},$u=0;{let o=[];(t.old||[]).forEach(f=>{let m=gg(f);if(jt.moved.includes(m))return;let[M]=gp([f]);if(!M)return;let E=jt.slots.findIndex(L=>!L);if(E<0){o.push(M);return}delete M.name,jt.slots[E]=M,jt.moved.push(m),!$u++&&ce(jt.slots[jt.at])&&(jt.at=E)}),Ju.push(...o),$u&&d("save",be(jt))}return $l(),fo(0),jl(),$r(jt.slots[jt.at],jt.at),Ms("draw"),ea(),Nu(),ao(),(!h.has("hold")||h.has("pick"))&&lo(),Yu=requestAnimationFrame(fp),s.X={S:jt,READYS:Zu,get R(){return G},get N(){return Se},get E(){return Rt},get F(){return gn},get T(){return Q},get RUN(){return Re},get P(){return Xe},get job(){return ie},set rest(o){Sr=o},WATERS:()=>Y,turnPoint:bu,tapAt:Su,trainTap:kd,get st(){return{state:ct,tool:pt,s:Xe?.s,sp:Xe?.sp,want:Mi,got:co,stars:bt.length,ask:!!cn,choice:Yn,tip:cn?Qd():-1,flip:!!ci,rolling:zi,trains:Re.length,job:ie&&[ie.stage,ie.kind,ie.who??ie.load],e:Xe?.route.at(-1)?.e?.i,dir:Xe?.route.at(-1)?.dir,movedIn:$u,undo:rt.length,zoom:Qi,slot:Ht,q3:na,fps:po}},scr:xs,openLand:$r,openReady(o){hp(),r("ready").children[o].click()},step(o){for(let f=0;f<o;f++)tp(1/30)},watch(o){for(let f=0;f<o;f++){Pt+=1/30,gu(1/30);for(let m of Re)xu(m,1/30);Vl(1/30),zu(1/30),Yl(1/30)}},addLine(o){Wn(),G.lines.push({p:pe(o,!1)}),zs()},LEVELS:Cn,get Q(){return Qn},get LVL(){return O},openLevel:oo,levelJob:Du,choose:lo,levelPage:Uu,byTrack:Gi,poke:Mu,doneL:ql,visits:vu,get REDS(){return Dl},pick:uo,turnRound:Zl,drive:rp,stopDrive:Jl,view(o){Si=o},render(){ct==="ride"&&(np(1),fo(0),Xd()),C.render(_,T)},info:()=>C.info.render,parade(){g=!0;for(let o of["top","edit","over"])r(o).style.display="none";b.forEach((o,f)=>{let m=40+f%2*12.5,M=24+(f>>1)*7.2,E=z[f];for(let[L,k]of[[ye(E,f),0],[Be(E,f),-4],[Ye(5,E),-7.5]])L.position.set(m+k*.94,.4,M+k*-.34),L.rotation.y=q*.78,_.add(L)}),T.fov=30,T.position.set(60,24,82),T.lookAt(43,1,37),T.updateProjectionMatrix(),C.render(_,T)}},s.close=mp,s}}}window.RayBuilder={open(i,t={}){return Hr?.close(),Hr=y2(i,t),!!Hr},close(){Hr?.close(),Hr=null},get now(){return Hr}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
