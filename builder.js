(()=>{var ap=0,Vu=1,op=2;var Mr=1,lp=2,va=3,Zs=0,Jn=1,$n=2,br=0,ya=1,Wu=2,Xu=3,qu=4,cp=5;var Sr=100,hp=101,up=102,fp=103,dp=104,pp=200,mp=201,gp=202,xp=203,Yu=204,Zu=205,_p=206,vp=207,yp=208,Mp=209,bp=210,Sp=211,wp=212,Ep=213,Tp=214,Zl=0,Jl=1,$l=2,na=3,Kl=4,jl=5,Ql=6,tc=7,Rc=0,Ap=1,Rp=2,es=0,Ju=1,$u=2,Ku=3,No=4,ju=5,Qu=6,tf=7;var ef=300,wr=301,Ma=302,ba=303,Cc=304,_r=1e3,Ji=1001,ec=1002,Gn=1003,Cp=1004;var Uo=1005;var ri=1006,Pc=1007;var Ms=1008;var ci=1009,nf=1010,sf=1011,Sa=1012,Ic=1013,ki=1014,Pi=1015,zi=1016,Lc=1017,Dc=1018,Er=1020,rf=35902,af=35899,of=1021,lf=1022,Gi=1023,_s=1026,bs=1027,Nc=1028,Uc=1029,Js=1030,Fc=1031;var Oc=1033,Fo=33776,Oo=33777,Bo=33778,ko=33779,Bc=35840,kc=35841,zc=35842,Gc=35843,Hc=36196,Vc=37492,Wc=37496,Xc=37488,qc=37489,zo=37490,Yc=37491,Zc=37808,Jc=37809,$c=37810,Kc=37811,jc=37812,Qc=37813,th=37814,eh=37815,nh=37816,ih=37817,sh=37818,rh=37819,ah=37820,oh=37821,lh=36492,ch=36494,hh=36495,uh=36283,fh=36284,Go=36285,dh=36286;var Qa=2300,nc=2301,ql=2302,Pu=2303,Iu=2400,Lu=2401,Du=2402;var Pp=3200;var Ho=0,Ip=1,Ss="",qn="srgb",to="srgb-linear",eo="linear",un="srgb";var Yl=7680;var Lp=519,Dp=512,Np=513,Up=514,cf=515,Fp=516,Op=517,hf=518,uf=519,ff=35044;var df="300 es",Ti=2e3,ia=2001;function f0(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function d0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=no("canvas");return i.style.display="block",i}var wd={},sa=null;function io(...i){let t="THREE."+i.shift();sa?sa("log",t,...i):console.log(t,...i)}function kp(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Te(...i){i=kp(i);let t="THREE."+i.shift();if(sa)sa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ee(...i){i=kp(i);let t="THREE."+i.shift();if(sa)sa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $a(...i){let t=i.join(" ");t in wd||(wd[t]=!0,Te(...i))}function zp(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gp={[Zl]:Zl,[$l]:Ql,[Kl]:Kl,[na]:jl,[Jl]:Jl,[Ql]:$l,[tc]:tc,[jl]:na},$i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},jn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var su=Math.PI/180,ic=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jn[i&255]+jn[i>>8&255]+jn[i>>16&255]+jn[i>>24&255]+"-"+jn[t&255]+jn[t>>8&255]+"-"+jn[t>>16&15|64]+jn[t>>24&255]+"-"+jn[e&63|128]+jn[e>>8&255]+"-"+jn[e>>16&255]+jn[e>>24&255]+jn[n&255]+jn[n>>8&255]+jn[n>>16&255]+jn[n>>24&255]).toLowerCase()}function je(i,t,e){return Math.max(t,Math.min(e,i))}function p0(i,t){return(i%t+t)%t}function ru(i,t,e){return(1-e)*i+e*t}function Hp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function ph(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vp(i,t){if(t.constructor===Float32Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wp(i,t){if(t.constructor===Float32Array)return i;let e=ph(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ft=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},gi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],u=n[s+2],m=n[s+3],p=r[a+0],f=r[a+1],v=r[a+2],E=r[a+3];if(m!==E||l!==p||c!==f||u!==v){let _=l*p+c*f+u*v+m*E;_<0&&(p=-p,f=-f,v=-v,E=-E,_=-_);let g=1-o;if(_<.9995){let w=Math.acos(_),D=Math.sin(w);g=Math.sin(g*w)/D,o=Math.sin(o*w)/D,l=l*g+p*o,c=c*g+f*o,u=u*g+v*o,m=m*g+E*o}else{l=l*g+p*o,c=c*g+f*o,u=u*g+v*o,m=m*g+E*o;let w=1/Math.sqrt(l*l+c*c+u*u+m*m);l*=w,c*=w,u*=w,m*=w}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],m=r[a],p=r[a+1],f=r[a+2],v=r[a+3];return t[e]=o*v+u*m+l*f-c*p,t[e+1]=l*v+u*p+c*m-o*f,t[e+2]=c*v+u*f+o*p-l*m,t[e+3]=u*v-o*m-l*p-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),m=o(r/2),p=l(n/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=p*u*m+c*f*v,this._y=c*f*m-p*u*v,this._z=c*u*v+p*f*m,this._w=c*u*m-p*f*v;break;case"YXZ":this._x=p*u*m+c*f*v,this._y=c*f*m-p*u*v,this._z=c*u*v-p*f*m,this._w=c*u*m+p*f*v;break;case"ZXY":this._x=p*u*m-c*f*v,this._y=c*f*m+p*u*v,this._z=c*u*v+p*f*m,this._w=c*u*m-p*f*v;break;case"ZYX":this._x=p*u*m-c*f*v,this._y=c*f*m+p*u*v,this._z=c*u*v-p*f*m,this._w=c*u*m+p*f*v;break;case"YZX":this._x=p*u*m+c*f*v,this._y=c*f*m+p*u*v,this._z=c*u*v-p*f*m,this._w=c*u*m-p*f*v;break;case"XZY":this._x=p*u*m-c*f*v,this._y=c*f*m-p*u*v,this._z=c*u*v+p*f*m,this._w=c*u*m+p*f*v;break;default:Te("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],u=e[6],m=e[10],p=n+o+m;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>m){let f=2*Math.sqrt(1+n-o-m);this._w=(u-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>m){let f=2*Math.sqrt(1+o-n-m);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+m-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(je(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-n*c,this._z=r*u+a*c+n*l-s*o,this._w=a*u-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,e=Math.sin(e*c)/u,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ed.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ed.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),u=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*u,this.y=n+l*u+o*c-r*m,this.z=s+l*m+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this.z=je(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this.z=je(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return au.copy(this).projectOnVector(t),this.sub(au)}reflect(t){return this.sub(au.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(je(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},au=new Q,Ed=new gi,Le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=n,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],u=n[4],m=n[7],p=n[2],f=n[5],v=n[8],E=s[0],_=s[3],g=s[6],w=s[1],D=s[4],R=s[7],G=s[2],F=s[5],b=s[8];return r[0]=a*E+o*w+l*G,r[3]=a*_+o*D+l*F,r[6]=a*g+o*R+l*b,r[1]=c*E+u*w+m*G,r[4]=c*_+u*D+m*F,r[7]=c*g+u*R+m*b,r[2]=p*E+f*w+v*G,r[5]=p*_+f*D+v*F,r[8]=p*g+f*R+v*b,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-n*r*u+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=u*a-o*c,p=o*l-u*r,f=c*r-a*l,v=e*m+n*p+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/v;return t[0]=m*E,t[1]=(s*c-u*n)*E,t[2]=(o*n-s*a)*E,t[3]=p*E,t[4]=(u*e-s*l)*E,t[5]=(s*r-o*e)*E,t[6]=f*E,t[7]=(n*l-c*e)*E,t[8]=(a*e-n*r)*E,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return $a("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ou.makeScale(t,e)),this}rotate(t){return $a("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ou.makeRotation(-t)),this}translate(t,e){return $a("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ou.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ou=new Le,Td=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ad=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function m0(){let i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===un&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===un&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[to]:{primaries:t,whitePoint:n,transfer:eo,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qn},outputColorSpaceConfig:{drawingBufferColorSpace:qn}},[qn]:{primaries:t,whitePoint:n,transfer:un,toXYZ:Td,fromXYZ:Ad,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qn}}}),i}var en=m0();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ea(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Or,sc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Or===void 0&&(Or=no("canvas")),Or.width=t.width,Or.height=t.height;let s=Or.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Or}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return Te("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},g0=0,ra=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(lu(s[a].image)):r.push(lu(s[a]))}else r=lu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Te("Texture: Unable to serialize Texture."),{})}var x0=0,cu=new Q,ai=class i extends $i{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ji,s=Ji,r=ri,a=Ms,o=Gi,l=ci,c=i.DEFAULT_ANISOTROPY,u=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=$s(),this.name="",this.source=new ra(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ft(0,0),this.repeat=new Ft(1,1),this.center=new Ft(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cu).x}get height(){return this.source.getSize(cu).y}get depth(){return this.source.getSize(cu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Te(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ef)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case _r:t.x=t.x-Math.floor(t.x);break;case Ji:t.x=t.x<0?0:1;break;case ec:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case _r:t.y=t.y-Math.floor(t.y);break;case Ji:t.y=t.y<0?0:1;break;case ec:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=ef;ai.DEFAULT_ANISOTROPY=1;var xn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],u=l[4],m=l[8],p=l[1],f=l[5],v=l[9],E=l[2],_=l[6],g=l[10];if(Math.abs(u-p)<.01&&Math.abs(m-E)<.01&&Math.abs(v-_)<.01){if(Math.abs(u+p)<.1&&Math.abs(m+E)<.1&&Math.abs(v+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(c+1)/2,R=(f+1)/2,G=(g+1)/2,F=(u+p)/4,b=(m+E)/4,I=(v+_)/4;return D>R&&D>G?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=F/n,r=b/n):R>G?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=F/s,r=I/s):G<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(G),n=b/r,s=I/r),this.set(n,s,r,e),this}let w=Math.sqrt((_-v)*(_-v)+(m-E)*(m-E)+(p-u)*(p-u));return Math.abs(w)<.001&&(w=1),this.x=(_-v)/w,this.y=(m-E)/w,this.z=(p-u)/w,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=je(this.x,t.x,e.x),this.y=je(this.y,t.y,e.y),this.z=je(this.z,t.z,e.z),this.w=je(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=je(this.x,t,e),this.y=je(this.y,t,e),this.z=je(this.z,t,e),this.w=je(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(je(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rc=class extends $i{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ri,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new xn(0,0,t,e),this.scissorTest=!1,this.viewport=new xn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ai({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ri,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ra(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends rc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},so=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ac=class extends ai{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ji,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var on=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,u,m,p,f,v,E,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,u,m,p,f,v,E,_)}set(t,e,n,s,r,a,o,l,c,u,m,p,f,v,E,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=u,g[10]=m,g[14]=p,g[3]=f,g[7]=v,g[11]=E,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Br.setFromMatrixColumn(t,0).length(),r=1/Br.setFromMatrixColumn(t,1).length(),a=1/Br.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let p=a*u,f=a*m,v=o*u,E=o*m;e[0]=l*u,e[4]=-l*m,e[8]=c,e[1]=f+v*c,e[5]=p-E*c,e[9]=-o*l,e[2]=E-p*c,e[6]=v+f*c,e[10]=a*l}else if(t.order==="YXZ"){let p=l*u,f=l*m,v=c*u,E=c*m;e[0]=p+E*o,e[4]=v*o-f,e[8]=a*c,e[1]=a*m,e[5]=a*u,e[9]=-o,e[2]=f*o-v,e[6]=E+p*o,e[10]=a*l}else if(t.order==="ZXY"){let p=l*u,f=l*m,v=c*u,E=c*m;e[0]=p-E*o,e[4]=-a*m,e[8]=v+f*o,e[1]=f+v*o,e[5]=a*u,e[9]=E-p*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let p=a*u,f=a*m,v=o*u,E=o*m;e[0]=l*u,e[4]=v*c-f,e[8]=p*c+E,e[1]=l*m,e[5]=E*c+p,e[9]=f*c-v,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let p=a*l,f=a*c,v=o*l,E=o*c;e[0]=l*u,e[4]=E-p*m,e[8]=v*m+f,e[1]=m,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=f*m+v,e[10]=p-E*m}else if(t.order==="XZY"){let p=a*l,f=a*c,v=o*l,E=o*c;e[0]=l*u,e[4]=-m,e[8]=c*u,e[1]=p*m+E,e[5]=a*u,e[9]=f*m-v,e[2]=v*m-f,e[6]=o*u,e[10]=E*m+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_0,t,v0)}lookAt(t,e,n){let s=this.elements;return di.subVectors(t,e),di.lengthSq()===0&&(di.z=1),di.normalize(),Fs.crossVectors(n,di),Fs.lengthSq()===0&&(Math.abs(n.z)===1?di.x+=1e-4:di.z+=1e-4,di.normalize(),Fs.crossVectors(n,di)),Fs.normalize(),yl.crossVectors(di,Fs),s[0]=Fs.x,s[4]=yl.x,s[8]=di.x,s[1]=Fs.y,s[5]=yl.y,s[9]=di.y,s[2]=Fs.z,s[6]=yl.z,s[10]=di.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],u=n[1],m=n[5],p=n[9],f=n[13],v=n[2],E=n[6],_=n[10],g=n[14],w=n[3],D=n[7],R=n[11],G=n[15],F=s[0],b=s[4],I=s[8],et=s[12],X=s[1],tt=s[5],d=s[9],dt=s[13],A=s[2],H=s[6],Z=s[10],Y=s[14],Nt=s[3],gt=s[7],vt=s[11],bt=s[15];return r[0]=a*F+o*X+l*A+c*Nt,r[4]=a*b+o*tt+l*H+c*gt,r[8]=a*I+o*d+l*Z+c*vt,r[12]=a*et+o*dt+l*Y+c*bt,r[1]=u*F+m*X+p*A+f*Nt,r[5]=u*b+m*tt+p*H+f*gt,r[9]=u*I+m*d+p*Z+f*vt,r[13]=u*et+m*dt+p*Y+f*bt,r[2]=v*F+E*X+_*A+g*Nt,r[6]=v*b+E*tt+_*H+g*gt,r[10]=v*I+E*d+_*Z+g*vt,r[14]=v*et+E*dt+_*Y+g*bt,r[3]=w*F+D*X+R*A+G*Nt,r[7]=w*b+D*tt+R*H+G*gt,r[11]=w*I+D*d+R*Z+G*vt,r[15]=w*et+D*dt+R*Y+G*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],u=t[2],m=t[6],p=t[10],f=t[14],v=t[3],E=t[7],_=t[11],g=t[15],w=l*f-c*p,D=o*f-c*m,R=o*p-l*m,G=a*f-c*u,F=a*p-l*u,b=a*m-o*u;return e*(E*w-_*D+g*R)-n*(v*w-_*G+g*F)+s*(v*D-E*G+g*b)-r*(v*R-E*F+_*b)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],u=t[10];return e*(a*u-o*c)-n*(r*u-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],u=t[8],m=t[9],p=t[10],f=t[11],v=t[12],E=t[13],_=t[14],g=t[15],w=e*o-n*a,D=e*l-s*a,R=e*c-r*a,G=n*l-s*o,F=n*c-r*o,b=s*c-r*l,I=u*E-m*v,et=u*_-p*v,X=u*g-f*v,tt=m*_-p*E,d=m*g-f*E,dt=p*g-f*_,A=w*dt-D*d+R*tt+G*X-F*et+b*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/A;return t[0]=(o*dt-l*d+c*tt)*H,t[1]=(s*d-n*dt-r*tt)*H,t[2]=(E*b-_*F+g*G)*H,t[3]=(p*F-m*b-f*G)*H,t[4]=(l*X-a*dt-c*et)*H,t[5]=(e*dt-s*X+r*et)*H,t[6]=(_*R-v*b-g*D)*H,t[7]=(u*b-p*R+f*D)*H,t[8]=(a*d-o*X+c*I)*H,t[9]=(n*X-e*d-r*I)*H,t[10]=(v*F-E*R+g*w)*H,t[11]=(m*R-u*F-f*w)*H,t[12]=(o*et-a*tt-l*I)*H,t[13]=(e*tt-n*et+s*I)*H,t[14]=(E*D-v*G-_*w)*H,t[15]=(u*G-m*D+p*w)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,u=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,u=a+a,m=o+o,p=r*c,f=r*u,v=r*m,E=a*u,_=a*m,g=o*m,w=l*c,D=l*u,R=l*m,G=n.x,F=n.y,b=n.z;return s[0]=(1-(E+g))*G,s[1]=(f+R)*G,s[2]=(v-D)*G,s[3]=0,s[4]=(f-R)*F,s[5]=(1-(p+g))*F,s[6]=(_+w)*F,s[7]=0,s[8]=(v+D)*b,s[9]=(_-w)*b,s[10]=(1-(p+E))*b,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Br.set(s[0],s[1],s[2]).length(),o=Br.set(s[4],s[5],s[6]).length(),l=Br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ni.copy(this);let c=1/a,u=1/o,m=1/l;return Ni.elements[0]*=c,Ni.elements[1]*=c,Ni.elements[2]*=c,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,e.setFromRotationMatrix(Ni),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Ti,l=!1){let c=this.elements,u=2*r/(e-t),m=2*r/(n-s),p=(e+t)/(e-t),f=(n+s)/(n-s),v,E;if(l)v=r/(a-r),E=a*r/(a-r);else if(o===Ti)v=-(a+r)/(a-r),E=-2*a*r/(a-r);else if(o===ia)v=-a/(a-r),E=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=m,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=E,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ti,l=!1){let c=this.elements,u=2/(e-t),m=2/(n-s),p=-(e+t)/(e-t),f=-(n+s)/(n-s),v,E;if(l)v=1/(a-r),E=a/(a-r);else if(o===Ti)v=-2/(a-r),E=-(a+r)/(a-r);else if(o===ia)v=-1/(a-r),E=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=m,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=E,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Br=new Q,Ni=new on,_0=new Q(0,0,0),v0=new Q(1,1,1),Fs=new Q,yl=new Q,di=new Q,Rd=new on,Cd=new gi,Ai=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],m=s[2],p=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(je(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-m,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-je(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:Te("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Rd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Rd,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Cd.setFromEuler(this),this.setFromQuaternion(Cd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ai.DEFAULT_ORDER="XYZ";var aa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},y0=0,Pd=new Q,kr=new gi,us=new on,Ml=new Q,za=new Q,M0=new Q,b0=new gi,Id=new Q(1,0,0),Ld=new Q(0,1,0),Dd=new Q(0,0,1),Nd={type:"added"},S0={type:"removed"},zr={type:"childadded",child:null},hu={type:"childremoved",child:null},Un=class i extends $i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:y0++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new Ai,n=new gi,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new on},normalMatrix:{value:new Le}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new aa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.multiply(kr),this}rotateOnWorldAxis(t,e){return kr.setFromAxisAngle(t,e),this.quaternion.premultiply(kr),this}rotateX(t){return this.rotateOnAxis(Id,t)}rotateY(t){return this.rotateOnAxis(Ld,t)}rotateZ(t){return this.rotateOnAxis(Dd,t)}translateOnAxis(t,e){return Pd.copy(t).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Id,t)}translateY(t){return this.translateOnAxis(Ld,t)}translateZ(t){return this.translateOnAxis(Dd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(us.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ml.copy(t):Ml.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?us.lookAt(za,Ml,this.up):us.lookAt(Ml,za,this.up),this.quaternion.setFromRotationMatrix(us),s&&(us.extractRotation(s.matrixWorld),kr.setFromRotationMatrix(us),this.quaternion.premultiply(kr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ee("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Nd),zr.child=t,this.dispatchEvent(zr),zr.child=null):Ee("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(S0),hu.child=t,this.dispatchEvent(hu),hu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),us.multiply(t.parent.matrixWorld)),t.applyMatrix4(us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Nd),zr.child=t,this.dispatchEvent(zr),zr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,t,M0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(za,b0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),u=a(t.images),m=a(t.shapes),p=a(t.skeletons),f=a(t.animations),v=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),m.length>0&&(n.shapes=m),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new Q(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ti=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},w0={type:"move"},oa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ti,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ti,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ti,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let E of t.hand.values()){let _=e.getJointPose(E,n),g=this._getHandJoint(c,E);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let u=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],p=u.position.distanceTo(m.position),f=.02,v=.005;c.inputState.pinching&&p>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(w0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ti;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Os={h:0,s:0,l:0},bl={h:0,s:0,l:0};function uu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ie=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,en.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=en.workingColorSpace){return this.r=t,this.g=e,this.b=n,en.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=en.workingColorSpace){if(t=p0(t,1),e=je(e,0,1),n=je(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=uu(a,r,t+1/3),this.g=uu(a,r,t),this.b=uu(a,r,t-1/3)}return en.colorSpaceToWorking(this,s),this}setStyle(t,e=qn){function n(r){r!==void 0&&parseFloat(r)<1&&Te("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Te("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Te("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qn){let n=Xp[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Te("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=ea(t.r),this.g=ea(t.g),this.b=ea(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qn){return en.workingToColorSpace(Qn.copy(this),t),Math.round(je(Qn.r*255,0,255))*65536+Math.round(je(Qn.g*255,0,255))*256+Math.round(je(Qn.b*255,0,255))}getHexString(t=qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=en.workingColorSpace){en.workingToColorSpace(Qn.copy(this),e);let n=Qn.r,s=Qn.g,r=Qn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=u<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=en.workingColorSpace){return en.workingToColorSpace(Qn.copy(this),e),t.r=Qn.r,t.g=Qn.g,t.b=Qn.b,t}getStyle(t=qn){en.workingToColorSpace(Qn.copy(this),t);let e=Qn.r,n=Qn.g,s=Qn.b;return t!==qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Os),this.setHSL(Os.h+t,Os.s+e,Os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Os),t.getHSL(bl);let n=ru(Os.h,bl.h,e),s=ru(Os.s,bl.s,e),r=ru(Os.l,bl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qn=new Ie;Ie.NAMES=Xp;var ro=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ie(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gs=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ai,this.environmentIntensity=1,this.environmentRotation=new Ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ui=new Q,fs=new Q,fu=new Q,ds=new Q,Gr=new Q,Hr=new Q,Ud=new Q,du=new Q,pu=new Q,mu=new Q,gu=new xn,xu=new xn,_u=new xn,gs=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ui.subVectors(t,e),s.cross(Ui);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ui.subVectors(s,e),fs.subVectors(n,e),fu.subVectors(t,e);let a=Ui.dot(Ui),o=Ui.dot(fs),l=Ui.dot(fu),c=fs.dot(fs),u=fs.dot(fu),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let p=1/m,f=(c*l-o*u)*p,v=(a*u-o*l)*p;return r.set(1-f-v,v,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ds)===null?!1:ds.x>=0&&ds.y>=0&&ds.x+ds.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ds)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ds.x),l.addScaledVector(a,ds.y),l.addScaledVector(o,ds.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return gu.setScalar(0),xu.setScalar(0),_u.setScalar(0),gu.fromBufferAttribute(t,e),xu.fromBufferAttribute(t,n),_u.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(gu,r.x),a.addScaledVector(xu,r.y),a.addScaledVector(_u,r.z),a}static isFrontFacing(t,e,n,s){return Ui.subVectors(n,e),fs.subVectors(t,e),Ui.cross(fs).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ui.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ui.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,n),Hr.subVectors(r,n),du.subVectors(t,n);let l=Gr.dot(du),c=Hr.dot(du);if(l<=0&&c<=0)return e.copy(n);pu.subVectors(t,s);let u=Gr.dot(pu),m=Hr.dot(pu);if(u>=0&&m<=u)return e.copy(s);let p=l*m-u*c;if(p<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),e.copy(n).addScaledVector(Gr,a);mu.subVectors(t,r);let f=Gr.dot(mu),v=Hr.dot(mu);if(v>=0&&f<=v)return e.copy(r);let E=f*c-l*v;if(E<=0&&c>=0&&v<=0)return o=c/(c-v),e.copy(n).addScaledVector(Hr,o);let _=u*v-f*m;if(_<=0&&m-u>=0&&f-v>=0)return Ud.subVectors(r,s),o=(m-u)/(m-u+(f-v)),e.copy(s).addScaledVector(Ud,o);let g=1/(_+E+p);return a=E*g,o=p*g,e.copy(n).addScaledVector(Gr,a).addScaledVector(Hr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ri=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Fi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Fi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Fi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Fi):Fi.fromBufferAttribute(r,a),Fi.applyMatrix4(t.matrixWorld),this.expandByPoint(Fi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(t.matrixWorld),this.union(Sl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Fi),Fi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),wl.subVectors(this.max,Ga),Vr.subVectors(t.a,Ga),Wr.subVectors(t.b,Ga),Xr.subVectors(t.c,Ga),Bs.subVectors(Wr,Vr),ks.subVectors(Xr,Wr),dr.subVectors(Vr,Xr);let e=[0,-Bs.z,Bs.y,0,-ks.z,ks.y,0,-dr.z,dr.y,Bs.z,0,-Bs.x,ks.z,0,-ks.x,dr.z,0,-dr.x,-Bs.y,Bs.x,0,-ks.y,ks.x,0,-dr.y,dr.x,0];return!vu(e,Vr,Wr,Xr,wl)||(e=[1,0,0,0,1,0,0,0,1],!vu(e,Vr,Wr,Xr,wl))?!1:(El.crossVectors(Bs,ks),e=[El.x,El.y,El.z],vu(e,Vr,Wr,Xr,wl))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Fi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Fi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ps[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ps[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ps[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ps[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ps[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ps[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ps[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ps[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ps),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ps=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Fi=new Q,Sl=new Ri,Vr=new Q,Wr=new Q,Xr=new Q,Bs=new Q,ks=new Q,dr=new Q,Ga=new Q,wl=new Q,El=new Q,pr=new Q;function vu(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){pr.fromArray(i,r);let o=s.x*Math.abs(pr.x)+s.y*Math.abs(pr.y)+s.z*Math.abs(pr.z),l=t.dot(pr),c=e.dot(pr),u=n.dot(pr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var Cn=new Q,Tl=new Ft,E0=0,Zn=class extends $i{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:E0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ff,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=t!==void 0?ph(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Tl.fromBufferAttribute(this,e),Tl.applyMatrix3(t),this.setXY(e,Tl.x,Tl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix3(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyMatrix4(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.applyNormalMatrix(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Cn.fromBufferAttribute(this,e),Cn.transformDirection(t),this.setXYZ(e,Cn.x,Cn.y,Cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.array)}};var ao=class extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var oo=class extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var sn=class extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},T0=new Ri,Ha=new Q,yu=new Q,Hs=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):T0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ha,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(yu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(yu)),this.expandByPoint(Ha.copy(t.center).sub(yu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},A0=0,Ei=new on,Mu=new Un,qr=new Q,pi=new Ri,Va=new Ri,zn=new Q,Pn=class i extends $i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:A0++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(f0(t)?oo:ao)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ei.makeRotationFromQuaternion(t),this.applyMatrix4(Ei),this}rotateX(t){return Ei.makeRotationX(t),this.applyMatrix4(Ei),this}rotateY(t){return Ei.makeRotationY(t),this.applyMatrix4(Ei),this}rotateZ(t){return Ei.makeRotationZ(t),this.applyMatrix4(Ei),this}translate(t,e,n){return Ei.makeTranslation(t,e,n),this.applyMatrix4(Ei),this}scale(t,e,n){return Ei.makeScale(t,e,n),this.applyMatrix4(Ei),this}lookAt(t){return Mu.lookAt(t),Mu.updateMatrix(),this.applyMatrix4(Mu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new sn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Te("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ri);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];pi.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,pi.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,pi.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(pi.min),this.boundingBox.expandByPoint(pi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ee('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ee("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(pi.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Va.setFromBufferAttribute(o),this.morphTargetsRelative?(zn.addVectors(pi.min,Va.min),pi.expandByPoint(zn),zn.addVectors(pi.max,Va.max),pi.expandByPoint(zn)):(pi.expandByPoint(Va.min),pi.expandByPoint(Va.max))}pi.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)zn.fromBufferAttribute(o,c),l&&(qr.fromBufferAttribute(t,c),zn.add(qr)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ee('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ee("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let et=0;et<n.count;et++)o[et]=new Q,l[et]=new Q;let u=new Q,m=new Q,p=new Q,f=new Ft,v=new Ft,E=new Ft,_=new Q,g=new Q;function w(et,X,tt){c[et]=c[X]=c[tt]=1,u.fromBufferAttribute(n,et),m.fromBufferAttribute(n,X),p.fromBufferAttribute(n,tt),f.fromBufferAttribute(r,et),v.fromBufferAttribute(r,X),E.fromBufferAttribute(r,tt),m.sub(u),p.sub(u),v.sub(f),E.sub(f);let d=1/(v.x*E.y-E.x*v.y);isFinite(d)&&(_.copy(m).multiplyScalar(E.y).addScaledVector(p,-v.y).multiplyScalar(d),g.copy(p).multiplyScalar(v.x).addScaledVector(m,-E.x).multiplyScalar(d),o[et].add(_),o[X].add(_),o[tt].add(_),l[et].add(g),l[X].add(g),l[tt].add(g))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let et=0,X=D.length;et<X;++et){let tt=D[et],d=tt.start,dt=tt.count;for(let A=d,H=d+dt;A<H;A+=3)w(t.getX(A+0),t.getX(A+1),t.getX(A+2))}let R=new Q,G=new Q,F=new Q,b=new Q;function I(et){F.fromBufferAttribute(s,et),b.copy(F);let X=o[et];R.copy(X),R.sub(F.multiplyScalar(F.dot(X))).normalize(),G.crossVectors(b,X);let d=G.dot(l[et])<0?-1:1;a.setXYZW(et,R.x,R.y,R.z,d)}for(let et=0,X=n.count;et<X;++et)c[et]&&I(et);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let s=new Q,r=new Q,a=new Q,o=new Q,l=new Q,c=new Q,u=new Q,m=new Q;if(t)for(let p=0,f=t.count;p<f;p+=3){let v=t.getX(p+0),E=t.getX(p+1),_=t.getX(p+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,E),a.fromBufferAttribute(e,_),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,E),c.fromBufferAttribute(n,_),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(E,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let p=0,f=e.count;p<f;p+=3)s.fromBufferAttribute(e,p+0),r.fromBufferAttribute(e,p+1),a.fromBufferAttribute(e,p+2),u.subVectors(a,r),m.subVectors(s,r),u.cross(m),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(o,l){let c=o.array,u=o.itemSize,m=o.normalized,p=new c.constructor(l.length*u),f=0,v=0;for(let E=0,_=l.length;E<_;E++){o.isInterleavedBufferAttribute?f=l[E]*o.data.stride+o.offset:f=l[E]*u;for(let g=0;g<u;g++)p[v++]=c[f++]}return new Zn(p,u,m)}if(this.index===null)return Te("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,m=c.length;u<m;u++){let p=c[u],f=t(p,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let m=0,p=c.length;m<p;m++){let f=c[m];u.push(f.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],m=r[c];for(let p=0,f=m.length;p<f;p++)u.push(m[p].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},lo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ff,this.updateRanges=[],this.version=0,this.uuid=$s()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Fd(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Fd(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=$s()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var si=new Q,la=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?ph(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyMatrix4(t),this.setXYZ(e,si.x,si.y,si.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.applyNormalMatrix(t),this.setXYZ(e,si.x,si.y,si.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)si.fromBufferAttribute(this,e),si.transformDirection(t),this.setXYZ(e,si.x,si.y,si.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vp(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wp(t,this.data.array)}},bu=new Q,R0=new Q,C0=new Le,mi=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=bu.subVectors(n,e).cross(R0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(bu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(bu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},P0=0,Ki=class extends $i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:P0++}),this.uuid=$s(),this.name="",this.type="Material",this.blending=ya,this.side=Zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yu,this.blendDst=Zu,this.blendEquation=Sr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=na,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Lp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yl,this.stencilZFail=Yl,this.stencilZPass=Yl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Te(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Te(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new mi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ft().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ft().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ca=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yr,Wa=new Q,Zr=new Q,Jr=new Q,$r=new Ft,Xa=new Ft,qp=new on,Al=new Q,qa=new Q,Rl=new Q,Od=new Ft,Su=new Ft,Bd=new Ft,co=class extends Un{constructor(t=new ca){if(super(),this.isSprite=!0,this.type="Sprite",Yr===void 0){Yr=new Pn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new lo(e,5);Yr.setIndex([0,1,2,0,2,3]),Yr.setAttribute("position",new la(n,3,0,!1)),Yr.setAttribute("uv",new la(n,2,3,!1))}this.geometry=Yr,this.material=t,this.center=new Ft(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ee('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zr.setFromMatrixScale(this.matrixWorld),qp.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Jr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zr.multiplyScalar(-Jr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Cl(Al.set(-.5,-.5,0),Jr,a,Zr,s,r),Cl(qa.set(.5,-.5,0),Jr,a,Zr,s,r),Cl(Rl.set(.5,.5,0),Jr,a,Zr,s,r),Od.set(0,0),Su.set(1,0),Bd.set(1,1);let o=t.ray.intersectTriangle(Al,qa,Rl,!1,Wa);if(o===null&&(Cl(qa.set(-.5,.5,0),Jr,a,Zr,s,r),Su.set(0,1),o=t.ray.intersectTriangle(Al,Rl,qa,!1,Wa),o===null))return;let l=t.ray.origin.distanceTo(Wa);l<t.near||l>t.far||e.push({distance:l,point:Wa.clone(),uv:gs.getInterpolation(Wa,Al,qa,Rl,Od,Su,Bd,new Ft),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Cl(i,t,e,n,s,r){$r.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Xa.x=r*$r.x-s*$r.y,Xa.y=s*$r.x+r*$r.y):Xa.copy($r),i.copy(t),i.x+=Xa.x,i.y+=Xa.y,i.applyMatrix4(qp)}var ms=new Q,wu=new Q,Pl=new Q,Il=new Q,ho=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ms)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ms.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ms.copy(this.origin).addScaledVector(this.direction,e),ms.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){wu.copy(t).add(e).multiplyScalar(.5),Pl.copy(e).sub(t).normalize(),Il.copy(this.origin).sub(wu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Pl),o=Il.dot(this.direction),l=-Il.dot(Pl),c=Il.lengthSq(),u=Math.abs(1-a*a),m,p,f,v;if(u>0)if(m=a*l-o,p=a*o-l,v=r*u,m>=0)if(p>=-v)if(p<=v){let E=1/u;m*=E,p*=E,f=m*(m+a*p+2*o)+p*(a*m+p+2*l)+c}else p=r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p=-r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;else p<=-v?(m=Math.max(0,-(-a*r+o)),p=m>0?-r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+c):p<=v?(m=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(m=Math.max(0,-(a*r+o)),p=m>0?r:Math.min(Math.max(-r,-l),r),f=-m*m+p*(p+2*l)+c);else p=a>0?-r:r,m=Math.max(0,-(a*p+o)),f=-m*m+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(wu).addScaledVector(Pl,p),f}intersectSphere(t,e){if(t.radius<0)return null;ms.subVectors(t.center,this.origin);let n=ms.dot(this.direction),s=ms.dot(ms)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,m=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),u>=0?(r=(t.min.y-p.y)*u,a=(t.max.y-p.y)*u):(r=(t.max.y-p.y)*u,a=(t.min.y-p.y)*u),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-p.z)*m,l=(t.max.z-p.z)*m):(o=(t.max.z-p.z)*m,l=(t.min.z-p.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ms)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,m=t.x-a.x,p=t.y-a.y,f=t.z-a.z,v=e.x-a.x,E=e.y-a.y,_=e.z-a.z,g=n.x-a.x,w=n.y-a.y,D=n.z-a.z,R=Math.abs(l),G=Math.abs(c),F=Math.abs(u),b,I,et,X,tt,d,dt,A,H,Z,Y,Nt;if(R>=G&&R>=F?(et=l,d=m,H=v,Nt=g,l>=0?(b=c,I=u,X=p,tt=f,dt=E,A=_,Z=w,Y=D):(b=u,I=c,X=f,tt=p,dt=_,A=E,Z=D,Y=w)):G>=F?(et=c,d=p,H=E,Nt=w,c>=0?(b=u,I=l,X=f,tt=m,dt=_,A=v,Z=D,Y=g):(b=l,I=u,X=m,tt=f,dt=v,A=_,Z=g,Y=D)):(et=u,d=f,H=_,Nt=D,u>=0?(b=l,I=c,X=m,tt=p,dt=v,A=E,Z=g,Y=w):(b=c,I=l,X=p,tt=m,dt=E,A=v,Z=w,Y=g)),et===0)return null;let gt=b/et,vt=I/et,bt=1/et,oe=X-gt*d,_e=tt-vt*d,yt=dt-gt*H,Kt=A-vt*H,le=Z-gt*Nt,ye=Y-vt*Nt,jt=le*Kt-ye*yt,de=oe*ye-_e*le,pn=yt*_e-Kt*oe;if(s){if(jt<0||de<0||pn<0)return null}else if((jt<0||de<0||pn<0)&&(jt>0||de>0||pn>0))return null;let ve=jt+de+pn;if(ve===0)return null;let De=bt*(jt*d+de*H+pn*Nt);return(ve>0?De<0:De>0)?null:this.at(De/ve,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ha=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kd=new on,mr=new ho,Ll=new Hs,zd=new Q,Dl=new Q,Nl=new Q,Ul=new Q,Eu=new Q,Fl=new Q,Gd=new Q,Ol=new Q,nn=class extends Un{constructor(t=new Pn,e=new ha){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Fl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=o[l],m=r[l];u!==0&&(Eu.fromBufferAttribute(m,t),a?Fl.addScaledVector(Eu,u):Fl.addScaledVector(Eu.sub(e),u))}e.add(Fl)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ll.copy(n.boundingSphere),Ll.applyMatrix4(r),mr.copy(t.ray).recast(t.near),!(Ll.containsPoint(mr.origin)===!1&&(mr.intersectSphere(Ll,zd)===null||mr.origin.distanceToSquared(zd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),mr.copy(t.ray).applyMatrix4(kd),!(n.boundingBox!==null&&mr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,mr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,m=r.attributes.normal,p=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,E=p.length;v<E;v++){let _=p[v],g=a[_.materialIndex],w=Math.max(_.start,f.start),D=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let R=w,G=D;R<G;R+=3){let F=o.getX(R),b=o.getX(R+1),I=o.getX(R+2);s=Bl(this,g,t,n,c,u,m,F,b,I),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(o.count,f.start+f.count);for(let _=v,g=E;_<g;_+=3){let w=o.getX(_),D=o.getX(_+1),R=o.getX(_+2);s=Bl(this,a,t,n,c,u,m,w,D,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,E=p.length;v<E;v++){let _=p[v],g=a[_.materialIndex],w=Math.max(_.start,f.start),D=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let R=w,G=D;R<G;R+=3){let F=R,b=R+1,I=R+2;s=Bl(this,g,t,n,c,u,m,F,b,I),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let v=Math.max(0,f.start),E=Math.min(l.count,f.start+f.count);for(let _=v,g=E;_<g;_+=3){let w=_,D=_+1,R=_+2;s=Bl(this,a,t,n,c,u,m,w,D,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function I0(i,t,e,n,s,r,a,o){let l;if(t.side===Jn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Zs,o),l===null)return null;Ol.copy(o),Ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ol);return c<e.near||c>e.far?null:{distance:c,point:Ol.clone(),object:i}}function Bl(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Dl),i.getVertexPosition(l,Nl),i.getVertexPosition(c,Ul);let u=I0(i,t,e,n,Dl,Nl,Ul,Gd);if(u){let m=new Q;gs.getBarycoord(Gd,Dl,Nl,Ul,m),s&&(u.uv=gs.getInterpolatedAttribute(s,o,l,c,m,new Ft)),r&&(u.uv1=gs.getInterpolatedAttribute(r,o,l,c,m,new Ft)),a&&(u.normal=gs.getInterpolatedAttribute(a,o,l,c,m,new Q),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a:o,b:l,c,normal:new Q,materialIndex:0};gs.getNormal(Dl,Nl,Ul,p.normal),u.face=p,u.barycoord=m}return u}var uo=class extends ai{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Gn,u=Gn,m,p){super(null,a,o,l,c,u,s,r,m,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ua=class extends Zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kr=new on,Hd=new on,kl=[],Vd=new Ri,L0=new on,Ya=new nn,Za=new Hs,Vs=class extends nn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ua(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,L0)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ri),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Vd.copy(t.boundingBox).applyMatrix4(Kr),this.boundingBox.union(Vd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kr),Za.copy(t.boundingSphere).applyMatrix4(Kr),this.boundingSphere.union(Za)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ya.geometry=this.geometry,Ya.material=this.material,Ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Za.copy(this.boundingSphere),Za.applyMatrix4(n),t.ray.intersectsSphere(Za)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kr),Hd.multiplyMatrices(n,Kr),Ya.matrixWorld=Hd,Ya.raycast(t,kl);for(let a=0,o=kl.length;a<o;a++){let l=kl[a];l.instanceId=r,l.object=this,e.push(l)}kl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ua(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new uo(new Float32Array(s*this.count),s,this.count,Nc,Pi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gr=new Hs,D0=new Ft(.5,.5),zl=new Q,Ws=class{constructor(t=new mi,e=new mi,n=new mi,s=new mi,r=new mi,a=new mi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ti,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],m=r[5],p=r[6],f=r[7],v=r[8],E=r[9],_=r[10],g=r[11],w=r[12],D=r[13],R=r[14],G=r[15];if(s[0].setComponents(c-a,f-u,g-v,G-w).normalize(),s[1].setComponents(c+a,f+u,g+v,G+w).normalize(),s[2].setComponents(c+o,f+m,g+E,G+D).normalize(),s[3].setComponents(c-o,f-m,g-E,G-D).normalize(),n)s[4].setComponents(l,p,_,R).normalize(),s[5].setComponents(c-l,f-p,g-_,G-R).normalize();else if(s[4].setComponents(c-l,f-p,g-_,G-R).normalize(),e===Ti)s[5].setComponents(c+l,f+p,g+_,G+R).normalize();else if(e===ia)s[5].setComponents(l,p,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(t){gr.center.set(0,0,0);let e=D0.distanceTo(t.center);return gr.radius=.7071067811865476+e,gr.applyMatrix4(t.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(zl.x=s.normal.x>0?t.max.x:t.min.x,zl.y=s.normal.y>0?t.max.y:t.min.y,zl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(zl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wd=new on,oc=class i{constructor(){this.coordinateSystem=Ti,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Wd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ws),n[s].setFromProjectionMatrix(Wd,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var fo=class extends ai{constructor(t=[],e=wr,n,s,r,a,o,l,c,u){super(t,e,n,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fa=class extends ai{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends ai{constructor(t,e,n=ki,s,r,a,o=Gn,l=Gn,c,u=_s,m=1){if(u!==_s&&u!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:m};super(p,s,r,a,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ra(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends vs{constructor(t,e=ki,n=wr,s,r,a=Gn,o=Gn,l,c=_s){let u={width:t,height:t,depth:1},m=[u,u,u,u,u,u];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class i extends Pn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],m=[],p=0,f=0;v("z","y","x",-1,-1,n,e,t,a,r,0),v("z","y","x",1,-1,n,e,-t,a,r,1),v("x","z","y",1,1,t,n,e,s,a,2),v("x","z","y",1,-1,t,n,-e,s,a,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(m,2));function v(E,_,g,w,D,R,G,F,b,I,et){let X=R/b,tt=G/I,d=R/2,dt=G/2,A=F/2,H=b+1,Z=I+1,Y=0,Nt=0,gt=new Q;for(let vt=0;vt<Z;vt++){let bt=vt*tt-dt;for(let oe=0;oe<H;oe++){let _e=oe*X-d;gt[E]=_e*w,gt[_]=bt*D,gt[g]=A,c.push(gt.x,gt.y,gt.z),gt[E]=0,gt[_]=0,gt[g]=F>0?1:-1,u.push(gt.x,gt.y,gt.z),m.push(oe/b),m.push(1-vt/I),Y+=1}}for(let vt=0;vt<I;vt++)for(let bt=0;bt<b;bt++){let oe=p+bt+H*vt,_e=p+bt+H*(vt+1),yt=p+(bt+1)+H*(vt+1),Kt=p+(bt+1)+H*vt;l.push(oe,_e,Kt),l.push(_e,yt,Kt),Nt+=6}o.addGroup(f,Nt,et),f+=Nt,p+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var go=class i extends Pn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new Q,u=new Ft;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,p=3;m<=e;m++,p+=3){let f=n+m/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),u.x=(a[p]/t+1)/2,u.y=(a[p+1]/t+1)/2,l.push(u.x,u.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new sn(a,3)),this.setAttribute("normal",new sn(o,3)),this.setAttribute("uv",new sn(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},ji=class i extends Pn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let u=[],m=[],p=[],f=[],v=0,E=[],_=n/2,g=0;w(),a===!1&&(t>0&&D(!0),e>0&&D(!1)),this.setIndex(u),this.setAttribute("position",new sn(m,3)),this.setAttribute("normal",new sn(p,3)),this.setAttribute("uv",new sn(f,2));function w(){let R=new Q,G=new Q,F=0,b=(e-t)/n;for(let I=0;I<=r;I++){let et=[],X=I/r,tt=X*(e-t)+t;for(let d=0;d<=s;d++){let dt=d/s,A=dt*l+o,H=Math.sin(A),Z=Math.cos(A);G.x=tt*H,G.y=-X*n+_,G.z=tt*Z,m.push(G.x,G.y,G.z),R.set(H,b,Z).normalize(),p.push(R.x,R.y,R.z),f.push(dt,1-X),et.push(v++)}E.push(et)}for(let I=0;I<s;I++)for(let et=0;et<r;et++){let X=E[et][I],tt=E[et+1][I],d=E[et+1][I+1],dt=E[et][I+1];(t>0||et!==0)&&(u.push(X,tt,dt),F+=3),(e>0||et!==r-1)&&(u.push(tt,d,dt),F+=3)}c.addGroup(g,F,0),g+=F}function D(R){let G=v,F=new Ft,b=new Q,I=0,et=R===!0?t:e,X=R===!0?1:-1;for(let d=1;d<=s;d++)m.push(0,_*X,0),p.push(0,X,0),f.push(.5,.5),v++;let tt=v;for(let d=0;d<=s;d++){let A=d/s*l+o,H=Math.cos(A),Z=Math.sin(A);b.x=et*Z,b.y=_*X,b.z=et*H,m.push(b.x,b.y,b.z),p.push(0,X,0),F.x=H*.5+.5,F.y=Z*.5*X+.5,f.push(F.x,F.y),v++}for(let d=0;d<s;d++){let dt=G+d,A=tt+d;R===!0?u.push(A,A+1,dt):u.push(A+1,A,dt),I+=3}c.addGroup(g,I,R===!0?1:2),g+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oi=class i extends ji{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lc=class i extends Pn{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),u(),this.setAttribute("position",new sn(r,3)),this.setAttribute("normal",new sn(r.slice(),3)),this.setAttribute("uv",new sn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let D=new Q,R=new Q,G=new Q;for(let F=0;F<e.length;F+=3)f(e[F+0],D),f(e[F+1],R),f(e[F+2],G),l(D,R,G,w)}function l(w,D,R,G){let F=G+1,b=[];for(let I=0;I<=F;I++){b[I]=[];let et=w.clone().lerp(R,I/F),X=D.clone().lerp(R,I/F),tt=F-I;for(let d=0;d<=tt;d++)d===0&&I===F?b[I][d]=et:b[I][d]=et.clone().lerp(X,d/tt)}for(let I=0;I<F;I++)for(let et=0;et<2*(F-I)-1;et++){let X=Math.floor(et/2);et%2===0?(p(b[I][X+1]),p(b[I+1][X]),p(b[I][X])):(p(b[I][X+1]),p(b[I+1][X+1]),p(b[I+1][X]))}}function c(w){let D=new Q;for(let R=0;R<r.length;R+=3)D.x=r[R+0],D.y=r[R+1],D.z=r[R+2],D.normalize().multiplyScalar(w),r[R+0]=D.x,r[R+1]=D.y,r[R+2]=D.z}function u(){let w=new Q;for(let D=0;D<r.length;D+=3){w.x=r[D+0],w.y=r[D+1],w.z=r[D+2];let R=_(w)/2/Math.PI+.5,G=g(w)/Math.PI+.5;a.push(R,1-G)}v(),m()}function m(){for(let w=0;w<a.length;w+=6){let D=a[w+0],R=a[w+2],G=a[w+4],F=Math.max(D,R,G),b=Math.min(D,R,G);F>.9&&b<.1&&(D<.2&&(a[w+0]+=1),R<.2&&(a[w+2]+=1),G<.2&&(a[w+4]+=1))}}function p(w){r.push(w.x,w.y,w.z)}function f(w,D){let R=w*3;D.x=t[R+0],D.y=t[R+1],D.z=t[R+2]}function v(){let w=new Q,D=new Q,R=new Q,G=new Q,F=new Ft,b=new Ft,I=new Ft;for(let et=0,X=0;et<r.length;et+=9,X+=6){w.set(r[et+0],r[et+1],r[et+2]),D.set(r[et+3],r[et+4],r[et+5]),R.set(r[et+6],r[et+7],r[et+8]),F.set(a[X+0],a[X+1]),b.set(a[X+2],a[X+3]),I.set(a[X+4],a[X+5]),G.copy(w).add(D).add(R).divideScalar(3);let tt=_(G);E(F,X+0,w,tt),E(b,X+2,D,tt),E(I,X+4,R,tt)}}function E(w,D,R,G){G<0&&w.x===1&&(a[D]=w.x-1),R.x===0&&R.z===0&&(a[D]=G/2/Math.PI+.5)}function _(w){return Math.atan2(w.z,-w.x)}function g(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Te("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let u=n[s],p=n[s+1]-u,f=(a-u)/p;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Ft:new Q);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],a=[],o=new Q,l=new on;for(let f=0;f<=t;f++){let v=f/t;s[f]=this.getTangentAt(v,new Q)}r[0]=new Q,a[0]=new Q;let c=Number.MAX_VALUE,u=Math.abs(s[0].x),m=Math.abs(s[0].y),p=Math.abs(s[0].z);u<=c&&(c=u,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),p<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let v=Math.acos(je(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,v))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(je(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let v=1;v<=t;v++)r[v].applyMatrix4(l.makeRotationAxis(s[v],f*v)),a[v].crossVectors(s[v],r[v])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},da=class extends xi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Ft){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),m=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*u-f*m+this.aX,c=p*m+f*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},cc=class extends da{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function pf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,u,m){let p=(a-r)/c-(o-r)/(c+u)+(o-a)/u,f=(o-a)/u-(l-a)/(u+m)+(l-o)/m;p*=u,f*=u,s(a,o,p,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Xd=new Q,qd=new Q,Tu=new pf,Au=new pf,Ru=new pf,pa=class extends xi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,u;this.closed||o>0?c=s[(o-1)%r]:(qd.subVectors(s[0],s[1]).add(s[0]),c=qd);let m=s[o%r],p=s[(o+1)%r];if(this.closed||o+2<r?u=s[(o+2)%r]:(Xd.subVectors(s[r-1],s[r-2]).add(s[r-1]),u=Xd),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(m),f),E=Math.pow(m.distanceToSquared(p),f),_=Math.pow(p.distanceToSquared(u),f);E<1e-4&&(E=1),v<1e-4&&(v=E),_<1e-4&&(_=E),Tu.initNonuniformCatmullRom(c.x,m.x,p.x,u.x,v,E,_),Au.initNonuniformCatmullRom(c.y,m.y,p.y,u.y,v,E,_),Ru.initNonuniformCatmullRom(c.z,m.z,p.z,u.z,v,E,_)}else this.curveType==="catmullrom"&&(Tu.initCatmullRom(c.x,m.x,p.x,u.x,this.tension),Au.initCatmullRom(c.y,m.y,p.y,u.y,this.tension),Ru.initCatmullRom(c.z,m.z,p.z,u.z,this.tension));return n.set(Tu.calc(l),Au.calc(l),Ru.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yd(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function N0(i,t){let e=1-i;return e*e*t}function U0(i,t){return 2*(1-i)*i*t}function F0(i,t){return i*i*t}function Ka(i,t,e,n){return N0(i,t)+U0(i,e)+F0(i,n)}function O0(i,t){let e=1-i;return e*e*e*t}function B0(i,t){let e=1-i;return 3*e*e*i*t}function k0(i,t){return 3*(1-i)*i*i*t}function z0(i,t){return i*i*i*t}function ja(i,t,e,n,s){return O0(i,t)+B0(i,e)+k0(i,n)+z0(i,s)}var xo=class extends xi{constructor(t=new Ft,e=new Ft,n=new Ft,s=new Ft){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ja(t,s.x,r.x,a.x,o.x),ja(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hc=class extends xi{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ja(t,s.x,r.x,a.x,o.x),ja(t,s.y,r.y,a.y,o.y),ja(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends xi{constructor(t=new Ft,e=new Ft){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ft){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ft){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},uc=class extends xi{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends xi{constructor(t=new Ft,e=new Ft,n=new Ft){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ft){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fc=class extends xi{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ka(t,s.x,r.x,a.x),Ka(t,s.y,r.y,a.y),Ka(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},yo=class extends xi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ft){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],u=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(Yd(o,l.x,c.x,u.x,m.x),Yd(o,l.y,c.y,u.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ft().fromArray(s))}return this}},Nu=Object.freeze({__proto__:null,ArcCurve:cc,CatmullRomCurve3:pa,CubicBezierCurve:xo,CubicBezierCurve3:hc,EllipseCurve:da,LineCurve:_o,LineCurve3:uc,QuadraticBezierCurve:vo,QuadraticBezierCurve3:fc,SplineCurve:yo}),dc=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Nu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Mo=class extends dc{constructor(t){super(),this.type="Path",this.currentPoint=new Ft,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new _o(this.currentPoint.clone(),new Ft(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new vo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new xo(this.currentPoint.clone(),new Ft(t,e),new Ft(n,s),new Ft(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new yo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+c,e+u,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new da(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Bi=class extends Mo{constructor(t){super(t),this.uuid=$s(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Mo().fromJSON(s))}return this}};function G0(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Yp(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=q0(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let u=o,m=l;for(let p=e;p<s;p+=e){let f=i[p],v=i[p+1];f<o&&(o=f),v<l&&(l=v),f>u&&(u=f),v>m&&(m=v)}c=Math.max(u-o,m-l),c=c!==0?32767/c:0}return bo(r,a,e,o,l,c,0),a}function Yp(i,t,e,n,s){let r;if(s===ig(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Zd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Zd(a/n|0,i[a],i[a+1],r);return r&&ma(r,r.next)&&(wo(r),r=r.next),r}function vr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ma(e,e.next)||yn(e.prev,e,e.next)===0)){if(wo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function bo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&K0(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?V0(i,n,s,r):H0(i)){t.push(l.i,i.i,c.i),wo(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=W0(vr(i),t),bo(i,t,e,n,s,r,2)):a===2&&X0(i,t,e,n,s,r):bo(vr(i),t,e,n,s,r,1);break}}}function H0(i){let t=i.prev,e=i,n=i.next;if(yn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,u=Math.min(s,r,a),m=Math.min(o,l,c),p=Math.max(s,r,a),f=Math.max(o,l,c),v=n.next;for(;v!==t;){if(v.x>=u&&v.x<=p&&v.y>=m&&v.y<=f&&Ja(s,o,r,l,a,c,v.x,v.y)&&yn(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function V0(i,t,e,n){let s=i.prev,r=i,a=i.next;if(yn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,u=s.y,m=r.y,p=a.y,f=Math.min(o,l,c),v=Math.min(u,m,p),E=Math.max(o,l,c),_=Math.max(u,m,p),g=Uu(f,v,t,e,n),w=Uu(E,_,t,e,n),D=i.prevZ,R=i.nextZ;for(;D&&D.z>=g&&R&&R.z<=w;){if(D.x>=f&&D.x<=E&&D.y>=v&&D.y<=_&&D!==s&&D!==a&&Ja(o,u,l,m,c,p,D.x,D.y)&&yn(D.prev,D,D.next)>=0||(D=D.prevZ,R.x>=f&&R.x<=E&&R.y>=v&&R.y<=_&&R!==s&&R!==a&&Ja(o,u,l,m,c,p,R.x,R.y)&&yn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;D&&D.z>=g;){if(D.x>=f&&D.x<=E&&D.y>=v&&D.y<=_&&D!==s&&D!==a&&Ja(o,u,l,m,c,p,D.x,D.y)&&yn(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;R&&R.z<=w;){if(R.x>=f&&R.x<=E&&R.y>=v&&R.y<=_&&R!==s&&R!==a&&Ja(o,u,l,m,c,p,R.x,R.y)&&yn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function W0(i,t){let e=i;do{let n=e.prev,s=e.next.next;!ma(n,s)&&Jp(n,e,e.next,s)&&So(n,s)&&So(s,n)&&(t.push(n.i,e.i,s.i),wo(e),wo(e.next),e=i=s),e=e.next}while(e!==i);return vr(e)}function X0(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tg(a,o)){let l=$p(a,o);a=vr(a,a.next),l=vr(l,l.next),bo(a,t,e,n,s,r,0),bo(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function q0(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Yp(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Q0(c))}s.sort(Y0);for(let r=0;r<s.length;r++)e=Z0(s[r],e);return e}function Y0(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Z0(i,t){let e=J0(i,t);if(!e)return t;let n=$p(e,i);return vr(n,n.next),vr(e,e.next)}function J0(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(ma(i,e))return e;do{if(ma(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,u=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Zp(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);So(e,i)&&(m<u||m===u&&(e.x>a.x||e.x===a.x&&$0(a,e)))&&(a=e,u=m)}e=e.next}while(e!==o);return a}function $0(i,t){return yn(i.prev,i,t.prev)<0&&yn(t.next,i,i.next)<0}function K0(i,t,e,n){let s=i;do s.z===0&&(s.z=Uu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,j0(s)}function j0(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Uu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Q0(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Zp(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ja(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Zp(i,t,e,n,s,r,a,o)}function tg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!eg(i,t)&&(So(i,t)&&So(t,i)&&ng(i,t)&&(yn(i.prev,i,t.prev)||yn(i,t.prev,t))||ma(i,t)&&yn(i.prev,i,i.next)>0&&yn(t.prev,t,t.next)>0)}function yn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ma(i,t){return i.x===t.x&&i.y===t.y}function Jp(i,t,e,n){let s=Hl(yn(i,t,e)),r=Hl(yn(i,t,n)),a=Hl(yn(e,n,i)),o=Hl(yn(e,n,t));return!!(s!==r&&a!==o||s===0&&Gl(i,e,t)||r===0&&Gl(i,n,t)||a===0&&Gl(e,i,n)||o===0&&Gl(e,t,n))}function Gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Hl(i){return i>0?1:i<0?-1:0}function eg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Jp(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function So(i,t){return yn(i.prev,i,i.next)<0?yn(i,t,i.next)>=0&&yn(i,i.prev,t)>=0:yn(i,t,i.prev)<0||yn(i,i.next,t)<0}function ng(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function $p(i,t){let e=Fu(i.i,i.x,i.y),n=Fu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Zd(i,t,e,n){let s=Fu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function wo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Fu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ig(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ou=class{static triangulate(t,e,n=2){return G0(t,e,n)}},xr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Jd(t),$d(n,t);let a=t.length;e.forEach(Jd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,$d(n,e[l]);let o=Ou.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Jd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function $d(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Qi=class i extends Pn{constructor(t=new Bi([new Ft(.5,.5),new Ft(-.5,.5),new Ft(-.5,-.5),new Ft(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new sn(s,3)),this.setAttribute("uv",new sn(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,v=e.bevelSize!==void 0?e.bevelSize:f-.1,E=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,w=e.UVGenerator!==void 0?e.UVGenerator:sg,D,R=!1,G,F,b,I;if(g){D=g.getSpacedPoints(u),R=!0,p=!1;let Tt=g.isCatmullRomCurve3?g.closed:!1;G=g.computeFrenetFrames(u,Tt),F=new Q,b=new Q,I=new Q}p||(_=0,f=0,v=0,E=0);let et=o.extractPoints(c),X=et.shape,tt=et.holes;if(!xr.isClockWise(X)){X=X.reverse();for(let Tt=0,zt=tt.length;Tt<zt;Tt++){let Ht=tt[Tt];xr.isClockWise(Ht)&&(tt[Tt]=Ht.reverse())}}function dt(Tt){let Ht=10000000000000001e-36,ne=Tt[0];for(let Yt=1;Yt<=Tt.length;Yt++){let Pe=Yt%Tt.length,fe=Tt[Pe],He=fe.x-ne.x,$e=fe.y-ne.y,Qe=He*He+$e*$e,j=Math.max(Math.abs(fe.x),Math.abs(fe.y),Math.abs(ne.x),Math.abs(ne.y)),wn=Ht*j*j;if(Qe<=wn){Tt.splice(Pe,1),Yt--;continue}ne=fe}}dt(X),tt.forEach(dt);let A=tt.length,H=X;for(let Tt=0;Tt<A;Tt++){let zt=tt[Tt];X=X.concat(zt)}function Z(Tt,zt,Ht){return zt||Ee("ExtrudeGeometry: vec does not exist"),Tt.clone().addScaledVector(zt,Ht)}let Y=X.length;function Nt(Tt,zt,Ht){let ne,Yt,Pe,fe=Tt.x-zt.x,He=Tt.y-zt.y,$e=Ht.x-Tt.x,Qe=Ht.y-Tt.y,j=fe*fe+He*He,wn=fe*Qe-He*$e;if(Math.abs(wn)>Number.EPSILON){let me=Math.sqrt(j),Ae=Math.sqrt($e*$e+Qe*Qe),Gt=zt.x-He/me,Ne=zt.y+fe/me,ge=Ht.x-Qe/Ae,be=Ht.y+$e/Ae,B=((ge-Gt)*Qe-(be-Ne)*$e)/(fe*Qe-He*$e);ne=Gt+fe*B-Tt.x,Yt=Ne+He*B-Tt.y;let S=ne*ne+Yt*Yt;if(S<=2)return new Ft(ne,Yt);Pe=Math.sqrt(S/2)}else{let me=!1;fe>Number.EPSILON?$e>Number.EPSILON&&(me=!0):fe<-Number.EPSILON?$e<-Number.EPSILON&&(me=!0):Math.sign(He)===Math.sign(Qe)&&(me=!0),me?(ne=-He,Yt=fe,Pe=Math.sqrt(j)):(ne=fe,Yt=He,Pe=Math.sqrt(j/2))}return new Ft(ne/Pe,Yt/Pe)}let gt=[];for(let Tt=0,zt=H.length,Ht=zt-1,ne=Tt+1;Tt<zt;Tt++,Ht++,ne++)Ht===zt&&(Ht=0),ne===zt&&(ne=0),gt[Tt]=Nt(H[Tt],H[Ht],H[ne]);let vt=[],bt,oe=gt.concat();for(let Tt=0,zt=A;Tt<zt;Tt++){let Ht=tt[Tt];bt=[];for(let ne=0,Yt=Ht.length,Pe=Yt-1,fe=ne+1;ne<Yt;ne++,Pe++,fe++)Pe===Yt&&(Pe=0),fe===Yt&&(fe=0),bt[ne]=Nt(Ht[ne],Ht[Pe],Ht[fe]);vt.push(bt),oe=oe.concat(bt)}let _e;if(_===0)_e=xr.triangulateShape(H,tt);else{let Tt=[],zt=[];for(let Ht=0;Ht<_;Ht++){let ne=Ht/_,Yt=f*Math.cos(ne*Math.PI/2),Pe=v*Math.sin(ne*Math.PI/2)+E;for(let fe=0,He=H.length;fe<He;fe++){let $e=Z(H[fe],gt[fe],Pe);de($e.x,$e.y,-Yt),ne===0&&Tt.push($e)}for(let fe=0,He=A;fe<He;fe++){let $e=tt[fe];bt=vt[fe];let Qe=[];for(let j=0,wn=$e.length;j<wn;j++){let me=Z($e[j],bt[j],Pe);de(me.x,me.y,-Yt),ne===0&&Qe.push(me)}ne===0&&zt.push(Qe)}}_e=xr.triangulateShape(Tt,zt)}let yt=_e.length,Kt=v+E;for(let Tt=0;Tt<Y;Tt++){let zt=p?Z(X[Tt],oe[Tt],Kt):X[Tt];R?(b.copy(G.normals[0]).multiplyScalar(zt.x),F.copy(G.binormals[0]).multiplyScalar(zt.y),I.copy(D[0]).add(b).add(F),de(I.x,I.y,I.z)):de(zt.x,zt.y,0)}for(let Tt=1;Tt<=u;Tt++)for(let zt=0;zt<Y;zt++){let Ht=p?Z(X[zt],oe[zt],Kt):X[zt];R?(b.copy(G.normals[Tt]).multiplyScalar(Ht.x),F.copy(G.binormals[Tt]).multiplyScalar(Ht.y),I.copy(D[Tt]).add(b).add(F),de(I.x,I.y,I.z)):de(Ht.x,Ht.y,m/u*Tt)}for(let Tt=_-1;Tt>=0;Tt--){let zt=Tt/_,Ht=f*Math.cos(zt*Math.PI/2),ne=v*Math.sin(zt*Math.PI/2)+E;for(let Yt=0,Pe=H.length;Yt<Pe;Yt++){let fe=Z(H[Yt],gt[Yt],ne);de(fe.x,fe.y,m+Ht)}for(let Yt=0,Pe=tt.length;Yt<Pe;Yt++){let fe=tt[Yt];bt=vt[Yt];for(let He=0,$e=fe.length;He<$e;He++){let Qe=Z(fe[He],bt[He],ne);R?de(Qe.x,Qe.y+D[u-1].y,D[u-1].x+Ht):de(Qe.x,Qe.y,m+Ht)}}}le(),ye();function le(){let Tt=s.length/3;if(p){let zt=0,Ht=Y*zt;for(let ne=0;ne<yt;ne++){let Yt=_e[ne];pn(Yt[2]+Ht,Yt[1]+Ht,Yt[0]+Ht)}zt=u+_*2,Ht=Y*zt;for(let ne=0;ne<yt;ne++){let Yt=_e[ne];pn(Yt[0]+Ht,Yt[1]+Ht,Yt[2]+Ht)}}else{for(let zt=0;zt<yt;zt++){let Ht=_e[zt];pn(Ht[2],Ht[1],Ht[0])}for(let zt=0;zt<yt;zt++){let Ht=_e[zt];pn(Ht[0]+Y*u,Ht[1]+Y*u,Ht[2]+Y*u)}}n.addGroup(Tt,s.length/3-Tt,0)}function ye(){let Tt=s.length/3,zt=0;jt(H,zt),zt+=H.length;for(let Ht=0,ne=tt.length;Ht<ne;Ht++){let Yt=tt[Ht];jt(Yt,zt),zt+=Yt.length}n.addGroup(Tt,s.length/3-Tt,1)}function jt(Tt,zt){let Ht=Tt.length;for(;--Ht>=0;){let ne=Ht,Yt=Ht-1;Yt<0&&(Yt=Tt.length-1);for(let Pe=0,fe=u+_*2;Pe<fe;Pe++){let He=Y*Pe,$e=Y*(Pe+1),Qe=zt+ne+He,j=zt+Yt+He,wn=zt+Yt+$e,me=zt+ne+$e;ve(Qe,j,wn,me)}}}function de(Tt,zt,Ht){l.push(Tt),l.push(zt),l.push(Ht)}function pn(Tt,zt,Ht){De(Tt),De(zt),De(Ht);let ne=s.length/3,Yt=w.generateTopUV(n,s,ne-3,ne-2,ne-1);Ge(Yt[0]),Ge(Yt[1]),Ge(Yt[2])}function ve(Tt,zt,Ht,ne){De(Tt),De(zt),De(ne),De(zt),De(Ht),De(ne);let Yt=s.length/3,Pe=w.generateSideWallUV(n,s,Yt-6,Yt-3,Yt-2,Yt-1);Ge(Pe[0]),Ge(Pe[1]),Ge(Pe[3]),Ge(Pe[1]),Ge(Pe[2]),Ge(Pe[3])}function De(Tt){s.push(l[Tt*3+0]),s.push(l[Tt*3+1]),s.push(l[Tt*3+2])}function Ge(Tt){r.push(Tt.x),r.push(Tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return rg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Nu[s.type]().fromJSON(s)),new i(n,t.options)}},sg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],u=t[s*3+1];return[new Ft(r,a),new Ft(o,l),new Ft(c,u)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],u=t[n*3+1],m=t[n*3+2],p=t[s*3],f=t[s*3+1],v=t[s*3+2],E=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new Ft(a,1-l),new Ft(c,1-m),new Ft(p,1-v),new Ft(E,1-g)]:[new Ft(o,1-l),new Ft(u,1-m),new Ft(f,1-v),new Ft(_,1-g)]}};function rg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Eo=class i extends lc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ys=class i extends Pn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,m=t/o,p=e/l,f=[],v=[],E=[],_=[];for(let g=0;g<u;g++){let w=g*p-a;for(let D=0;D<c;D++){let R=D*m-r;v.push(R,-w,0),E.push(0,0,1),_.push(D/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){let D=w+c*g,R=w+c*(g+1),G=w+1+c*(g+1),F=w+1+c*g;f.push(D,R,F),f.push(R,G,F)}this.setIndex(f),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(E,3)),this.setAttribute("uv",new sn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yr=class i extends Pn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,u=[],m=new Q,p=new Q,f=[],v=[],E=[],_=[];for(let g=0;g<=n;g++){let w=[],D=g/n,R=a+D*o,G=t*Math.cos(R),F=Math.sqrt(t*t-G*G),b=0;g===0&&a===0?b=.5/e:g===n&&l===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){let et=I/e,X=s+et*r;m.x=-F*Math.cos(X),m.y=G,m.z=F*Math.sin(X),v.push(m.x,m.y,m.z),p.copy(m).normalize(),E.push(p.x,p.y,p.z),_.push(et+b,1-D),w.push(c++)}u.push(w)}for(let g=0;g<n;g++)for(let w=0;w<e;w++){let D=u[g][w+1],R=u[g][w],G=u[g+1][w],F=u[g+1][w+1];(g!==0||a>0)&&f.push(D,R,F),(g!==n-1||l<Math.PI)&&f.push(R,G,F)}this.setIndex(f),this.setAttribute("position",new sn(v,3)),this.setAttribute("normal",new sn(E,3)),this.setAttribute("uv",new sn(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var _i=class i extends Pn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],u=[],m=[],p=new Q,f=new Q,v=new Q;for(let E=0;E<=n;E++){let _=a+E/n*o;for(let g=0;g<=s;g++){let w=g/s*r;f.x=(t+e*Math.cos(_))*Math.cos(w),f.y=(t+e*Math.cos(_))*Math.sin(w),f.z=e*Math.sin(_),c.push(f.x,f.y,f.z),p.x=t*Math.cos(w),p.y=t*Math.sin(w),v.subVectors(f,p).normalize(),u.push(v.x,v.y,v.z),m.push(g/s),m.push(E/n)}}for(let E=1;E<=n;E++)for(let _=1;_<=s;_++){let g=(s+1)*E+_-1,w=(s+1)*(E-1)+_-1,D=(s+1)*(E-1)+_,R=(s+1)*E+_;l.push(g,w,R),l.push(w,D,R)}this.setIndex(l),this.setAttribute("position",new sn(c,3)),this.setAttribute("normal",new sn(u,3)),this.setAttribute("uv",new sn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Tr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Kd(s))s.isRenderTargetTexture?(Te("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Kd(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ei(i){let t={};for(let e=0;e<i.length;e++){let n=Tr(i[e]);for(let s in n)t[s]=n[s]}return t}function Kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function ag(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function mf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:en.workingColorSpace}var Kp={clone:Tr,merge:ei},og=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ts=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=og,this.fragmentShader=lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Tr(t.uniforms),this.uniformsGroups=ag(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ft().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new xn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new on().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pc=class extends ts{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends Ki{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var To=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new Ft(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ai,this.combine=Rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},mc=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Pp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gc=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function jr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Iu,endingEnd:Iu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lu:r=t,o=2*e-n;break;case Du:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lu:a=t,l=2*n-e;break;case Du:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this._offsetPrev,m=this._offsetNext,p=this._weightPrev,f=this._weightNext,v=(n-e)/(s-e),E=v*v,_=E*v,g=-p*_+2*p*E-p*v,w=(1+p)*_+(-1.5-2*p)*E+(-.5+p)*v+1,D=(-1-f)*_+(1.5+f)*E+.5*v,R=f*_-f*E;for(let G=0;G!==o;++G)r[G]=g*a[u+G]+w*a[c+G]+D*a[l+G]+R*a[m+G];return r}},_c=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=(n-e)/(s-e),m=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*m+a[l+p]*u;return r}},vc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yc=class extends Xs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,u=this.inTangents,m=this.outTangents;if(!u||!m){let v=(n-e)/(s-e),E=1-v;for(let _=0;_!==o;++_)r[_]=a[c+_]*E+a[l+_]*v;return r}let p=o*2,f=t-1;for(let v=0;v!==o;++v){let E=a[c+v],_=a[l+v],g=f*p+v*2,w=m[g],D=m[g+1],R=t*p+v*2,G=u[R],F=u[R+1],b=hg(n,e,w,G,s);r[v]=jp(b,E,D,F,_)}return r}};function jp(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function cg(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function hg(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=jp(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cg(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=jr(e,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:jr(t.times,Array),values:jr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Vl(t.settings)&&(n.settings={inTangents:jr(t.settings.inTangents,Array),outTangents:jr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qa:e=this.InterpolantFactoryMethodDiscrete;break;case nc:e=this.InterpolantFactoryMethodLinear;break;case ql:e=this.InterpolantFactoryMethodSmooth;break;case Pu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Te("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qa;case this.InterpolantFactoryMethodLinear:return nc;case this.InterpolantFactoryMethodSmooth:return ql;case this.InterpolantFactoryMethodBezier:return Pu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Vl(this.settings)&&(jd(this.settings.inTangents,t),jd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Vl(this.settings)&&(Qd(this.settings.inTangents,t),Qd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ee("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ee("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ee("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ee("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&d0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ee("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ql,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,p=m-n,f=m+n;for(let v=0;v!==n;++v){let E=e[m+v];if(E!==e[p+v]||E!==e[f+v]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,p=a*n;for(let f=0;f!==n;++f)e[p+f]=e[m+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Qd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vi.prototype.ValueTypeName="";vi.prototype.TimeBufferType=Float32Array;vi.prototype.ValueBufferType=Float32Array;vi.prototype.DefaultInterpolation=nc;var qs=class extends vi{constructor(t,e,n){super(t,e,n)}};qs.prototype.ValueTypeName="bool";qs.prototype.ValueBufferType=Array;qs.prototype.DefaultInterpolation=Qa;qs.prototype.InterpolantFactoryMethodLinear=void 0;qs.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};Mc.prototype.ValueTypeName="color";var bc=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};bc.prototype.ValueTypeName="number";var Sc=class extends Xs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ao=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}};Ao.prototype.ValueTypeName="quaternion";Ao.prototype.InterpolantFactoryMethodSmooth=void 0;var Ys=class extends vi{constructor(t,e,n){super(t,e,n)}};Ys.prototype.ValueTypeName="string";Ys.prototype.ValueBufferType=Array;Ys.prototype.DefaultInterpolation=Qa;Ys.prototype.InterpolantFactoryMethodLinear=void 0;Ys.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="vector";var Ec=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,m){return c.push(u,m),this},this.removeHandler=function(u){let m=c.indexOf(u);return m!==-1&&c.splice(m,2),this},this.getHandler=function(u){for(let m=0,p=c.length;m<p;m+=2){let f=c[m],v=c[m+1];if(f.global&&(f.lastIndex=0),f.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Qp=new Ec,Tc=class{constructor(t){this.manager=t!==void 0?t:Qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Tc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ga=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ro=class extends ga{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Cu=new on,tp=new Q,ep=new Q,Co=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ft(512,512),this.mapType=ci,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ws,this._frameExtents=new Ft(1,1),this._viewportCount=1,this._viewports=[new xn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tp.setFromMatrixPosition(t.matrixWorld),e.position.copy(tp),ep.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ep),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Cu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Cu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ia||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Cu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Wl=new Q,Xl=new gi,Zi=new Q,Po=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Wl,Xl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Zi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Wl,Xl,Zi),Zi.x===1&&Zi.y===1&&Zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Wl,Xl,Zi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zs=new Q,np=new Ft,ip=new Ft,Yn=class extends Po{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ic*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(su*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ic*2*Math.atan(Math.tan(su*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){zs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(zs.x,zs.y).multiplyScalar(-t/zs.z),zs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zs.x,zs.y).multiplyScalar(-t/zs.z)}getViewSize(t,e){return this.getViewBounds(t,np,ip),e.subVectors(ip,np)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(su*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Bu=class extends Co{constructor(){super(new Yn(90,1,.5,500)),this.isPointLightShadow=!0}},Io=class extends ga{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Lo=class extends Po{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},ku=class extends Co{constructor(){super(new Lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xa=class extends ga{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new ku}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qr=-90,ta=1,_a=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Yn(Qr,ta,t,e);s.layers=this.layers,this.add(s);let r=new Yn(Qr,ta,t,e);r.layers=this.layers,this.add(r);let a=new Yn(Qr,ta,t,e);a.layers=this.layers,this.add(a);let o=new Yn(Qr,ta,t,e);o.layers=this.layers,this.add(o);let l=new Yn(Qr,ta,t,e);l.layers=this.layers,this.add(l);let c=new Yn(Qr,ta,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,m=t.getRenderTarget(),p=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let E=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=E,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(m,p,f),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ac=class extends Yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var gf="\\[\\]\\.:\\/",ug=new RegExp("["+gf+"]","g"),xf="[^"+gf+"]",fg="[^"+gf.replace("\\.","")+"]",dg=/((?:WC+[\/:])*)/.source.replace("WC",xf),pg=/(WCOD+)?/.source.replace("WCOD",fg),mg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",xf),gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",xf),xg=new RegExp("^"+dg+pg+mg+gg+"$"),_g=["material","materials","bones","map"],zu=class{constructor(t,e,n){let s=n||gn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},gn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ug,"")}static parseTrackName(t){let e=xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_g.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Te("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ee("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ee("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ee("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ee("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ee("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ee("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ee("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ee("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gn.Composite=zu;gn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};gn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};gn.prototype.GetterByBindingType=[gn.prototype._getValue_direct,gn.prototype._getValue_array,gn.prototype._getValue_arrayElement,gn.prototype._getValue_toArray];gn.prototype.SetterByBindingTypeAndVersioning=[[gn.prototype._setValue_direct,gn.prototype._setValue_direct_setNeedsUpdate,gn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_array,gn.prototype._setValue_array_setNeedsUpdate,gn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_arrayElement,gn.prototype._setValue_arrayElement_setNeedsUpdate,gn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gn.prototype._setValue_fromArray,gn.prototype._setValue_fromArray_setNeedsUpdate,gn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var my=new Float32Array(1);var sp=new on,Do=class{constructor(t,e,n=0,s=1/0){this.ray=new ho(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new aa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ee("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return sp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(sp),this}intersectObject(t,e=!0,n=[]){return Gu(t,this,n,e),n.sort(rp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Gu(t[s],this,n,e);return n.sort(rp),n}};function rp(i,t){return i.distance-t.distance}function Gu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Gu(r[a],t,e,!0)}}var Hu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function _f(i,t,e,n){let s=vg(n);switch(e){case of:return i*t;case Nc:return i*t/s.components*s.byteLength;case Uc:return i*t/s.components*s.byteLength;case Js:return i*t*2/s.components*s.byteLength;case Fc:return i*t*2/s.components*s.byteLength;case lf:return i*t*3/s.components*s.byteLength;case Gi:return i*t*4/s.components*s.byteLength;case Oc:return i*t*4/s.components*s.byteLength;case Fo:case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Bo:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kc:case Gc:return Math.max(i,16)*Math.max(t,8)/4;case Bc:case zc:return Math.max(i,8)*Math.max(t,8)/2;case Hc:case Vc:case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wc:case zo:case Yc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case $c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case th:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case eh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case sh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case rh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case ah:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case oh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case lh:case ch:case hh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case uh:case fh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Go:case dh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function vg(i){switch(i){case ci:case nf:return{byteLength:1,components:1};case Sa:case sf:case zi:return{byteLength:2,components:1};case Lc:case Dc:return{byteLength:2,components:4};case ki:case Ic:case Pi:return{byteLength:4,components:1};case rf:case af:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Te("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mm(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Eg(i){let t=new WeakMap;function e(o,l){let c=o.array,u=o.usage,m=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let u=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,u);else{m.sort((f,v)=>f.start-v.start);let p=0;for(let f=1;f<m.length;f++){let v=m[p],E=m[f];E.start<=v.start+v.count+1?v.count=Math.max(v.count,E.start+E.count-v.start):(++p,m[p]=E)}m.length=p+1;for(let f=0,v=m.length;f<v;f++){let E=m[f];i.bufferSubData(c,E.start*u.BYTES_PER_ELEMENT,u,E.start,E.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Tg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ag=`#ifdef USE_ALPHAHASH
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
#endif`,Rg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Cg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ig=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lg=`#ifdef USE_AOMAP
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
#endif`,Dg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ng=`#ifdef USE_BATCHING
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
#endif`,Ug=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Og=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kg=`#ifdef USE_IRIDESCENCE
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
#endif`,zg=`#ifdef USE_BUMPMAP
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
#endif`,Gg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Yg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Zg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jg=`#define PI 3.141592653589793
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
} // validated`,$g=`vec3 transformedNormal = objectNormal;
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
#endif`,Kg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,tx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ex="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ox=`#ifdef USE_ENVMAP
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
#endif`,lx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,xx=`#ifdef USE_ENVMAP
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
#endif`,_x=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,yx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bx=`PhysicalMaterial material;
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
#endif`,Sx=`uniform sampler2D dfgLUT;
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
}`,wx=`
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Cx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Px=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Lx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Nx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ux=`#if defined( USE_POINTS_UV )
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
#endif`,Fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ox=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kx=`#if defined( USE_MORPHCOLORS )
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
#endif`,zx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gx=`#ifdef USE_MORPHTARGETS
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
#endif`,Hx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Zx=`#ifdef USE_NORMALMAP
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
#endif`,Jx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Qx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,t_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,e_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,n_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,i_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,s_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,r_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,a_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,o_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,l_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,c_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,h_=`float getShadowMask() {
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
}`,u_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,p_=`#ifdef USE_SKINNING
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
#endif`,m_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,g_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,x_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,__=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,v_=`#ifdef USE_TRANSMISSION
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
#endif`,y_=`#ifdef USE_TRANSMISSION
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
#endif`,M_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,S_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,w_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,E_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,T_=`uniform sampler2D t2D;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform float backgroundBlurriness;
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
}`,C_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,P_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I_=`#include <common>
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
}`,L_=`#if DEPTH_PACKING == 3200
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
}`,D_=`#define DISTANCE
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
}`,N_=`#define DISTANCE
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
}`,U_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,F_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,O_=`uniform float scale;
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#include <common>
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
}`,z_=`uniform vec3 diffuse;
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
}`,G_=`#define LAMBERT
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
}`,H_=`#define LAMBERT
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
}`,V_=`#define MATCAP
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
}`,W_=`#define MATCAP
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
}`,X_=`#define NORMAL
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
}`,q_=`#define NORMAL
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
}`,Y_=`#define PHONG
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
}`,Z_=`#define PHONG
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
}`,J_=`#define STANDARD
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
}`,$_=`#define STANDARD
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
}`,K_=`#define TOON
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
}`,j_=`#define TOON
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
}`,Q_=`uniform float size;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 color;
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
}`,i1=`uniform float rotation;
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
}`,s1=`uniform vec3 diffuse;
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
}`,Ye={alphahash_fragment:Tg,alphahash_pars_fragment:Ag,alphamap_fragment:Rg,alphamap_pars_fragment:Cg,alphatest_fragment:Pg,alphatest_pars_fragment:Ig,aomap_fragment:Lg,aomap_pars_fragment:Dg,batching_pars_vertex:Ng,batching_vertex:Ug,begin_vertex:Fg,beginnormal_vertex:Og,bsdfs:Bg,iridescence_fragment:kg,bumpmap_pars_fragment:zg,clipping_planes_fragment:Gg,clipping_planes_pars_fragment:Hg,clipping_planes_pars_vertex:Vg,clipping_planes_vertex:Wg,color_fragment:Xg,color_pars_fragment:qg,color_pars_vertex:Yg,color_vertex:Zg,common:Jg,defaultnormal_vertex:$g,displacementmap_pars_vertex:Kg,displacementmap_vertex:jg,emissivemap_fragment:Qg,emissivemap_pars_fragment:tx,colorspace_fragment:ex,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:sx,envmap_pars_fragment:rx,envmap_pars_vertex:ax,envmap_physical_pars_fragment:xx,envmap_vertex:ox,fog_vertex:lx,fog_pars_vertex:cx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:fx,lightmap_pars_fragment:dx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:_x,lights_toon_pars_fragment:vx,lights_phong_fragment:yx,lights_phong_pars_fragment:Mx,lights_physical_fragment:bx,lights_physical_pars_fragment:Sx,lights_fragment_begin:wx,lights_fragment_maps:Ex,lights_fragment_end:Tx,lightprobes_pars_fragment:Ax,logdepthbuf_fragment:Rx,logdepthbuf_pars_fragment:Cx,logdepthbuf_pars_vertex:Px,logdepthbuf_vertex:Ix,map_fragment:Lx,map_pars_fragment:Dx,map_particle_fragment:Nx,map_particle_pars_fragment:Ux,metalnessmap_fragment:Fx,metalnessmap_pars_fragment:Ox,morphinstance_vertex:Bx,morphcolor_vertex:kx,morphnormal_vertex:zx,morphtarget_pars_vertex:Gx,morphtarget_vertex:Hx,normal_fragment_begin:Vx,normal_fragment_maps:Wx,normal_pars_fragment:Xx,normal_pars_vertex:qx,normal_vertex:Yx,normalmap_pars_fragment:Zx,clearcoat_normal_fragment_begin:Jx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:jx,opaque_fragment:Qx,packing:t_,premultiplied_alpha_fragment:e_,project_vertex:n_,dithering_fragment:i_,dithering_pars_fragment:s_,roughnessmap_fragment:r_,roughnessmap_pars_fragment:a_,shadowmap_pars_fragment:o_,shadowmap_pars_vertex:l_,shadowmap_vertex:c_,shadowmask_pars_fragment:h_,skinbase_vertex:u_,skinning_pars_vertex:f_,skinning_vertex:d_,skinnormal_vertex:p_,specularmap_fragment:m_,specularmap_pars_fragment:g_,tonemapping_fragment:x_,tonemapping_pars_fragment:__,transmission_fragment:v_,transmission_pars_fragment:y_,uv_pars_fragment:M_,uv_pars_vertex:b_,uv_vertex:S_,worldpos_vertex:w_,background_vert:E_,background_frag:T_,backgroundCube_vert:A_,backgroundCube_frag:R_,cube_vert:C_,cube_frag:P_,depth_vert:I_,depth_frag:L_,distance_vert:D_,distance_frag:N_,equirect_vert:U_,equirect_frag:F_,linedashed_vert:O_,linedashed_frag:B_,meshbasic_vert:k_,meshbasic_frag:z_,meshlambert_vert:G_,meshlambert_frag:H_,meshmatcap_vert:V_,meshmatcap_frag:W_,meshnormal_vert:X_,meshnormal_frag:q_,meshphong_vert:Y_,meshphong_frag:Z_,meshphysical_vert:J_,meshphysical_frag:$_,meshtoon_vert:K_,meshtoon_frag:j_,points_vert:Q_,points_frag:t1,shadow_vert:e1,shadow_frag:n1,sprite_vert:i1,sprite_frag:s1},te={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new Ft(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ft(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},is={basic:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Ye.meshbasic_vert,fragmentShader:Ye.meshbasic_frag},lambert:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ye.meshlambert_vert,fragmentShader:Ye.meshlambert_frag},phong:{uniforms:ei([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphong_vert,fragmentShader:Ye.meshphong_frag},standard:{uniforms:ei([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag},toon:{uniforms:ei([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ye.meshtoon_vert,fragmentShader:Ye.meshtoon_frag},matcap:{uniforms:ei([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Ye.meshmatcap_vert,fragmentShader:Ye.meshmatcap_frag},points:{uniforms:ei([te.points,te.fog]),vertexShader:Ye.points_vert,fragmentShader:Ye.points_frag},dashed:{uniforms:ei([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ye.linedashed_vert,fragmentShader:Ye.linedashed_frag},depth:{uniforms:ei([te.common,te.displacementmap]),vertexShader:Ye.depth_vert,fragmentShader:Ye.depth_frag},normal:{uniforms:ei([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Ye.meshnormal_vert,fragmentShader:Ye.meshnormal_frag},sprite:{uniforms:ei([te.sprite,te.fog]),vertexShader:Ye.sprite_vert,fragmentShader:Ye.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ye.background_vert,fragmentShader:Ye.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:Ye.backgroundCube_vert,fragmentShader:Ye.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ye.cube_vert,fragmentShader:Ye.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ye.equirect_vert,fragmentShader:Ye.equirect_frag},distance:{uniforms:ei([te.common,te.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ye.distance_vert,fragmentShader:Ye.distance_frag},shadow:{uniforms:ei([te.lights,te.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ye.shadow_vert,fragmentShader:Ye.shadow_frag}};is.physical={uniforms:ei([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new Ft(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new Ft},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new Ft},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:Ye.meshphysical_vert,fragmentShader:Ye.meshphysical_frag};var mh={r:0,b:0,g:0},r1=new on,bm=new Le;bm.set(-1,0,0,0,1,0,0,0,1);function a1(i,t,e,n,s,r){let a=new Ie(0),o=s===!0?0:1,l,c,u=null,m=0,p=null;function f(w){let D=w.isScene===!0?w.background:null;if(D&&D.isTexture){let R=w.backgroundBlurriness>0;D=t.get(D,R)}return D}function v(w){let D=!1,R=f(w);R===null?_(a,o):R&&R.isColor&&(_(R,1),D=!0);let G=i.xr.getEnvironmentBlendMode();G==="additive"?e.buffers.color.setClear(0,0,0,1,r):G==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(w,D){let R=f(D);R&&R.isCubeTexture?(c===void 0&&(c=new nn(new Ci(1,1,1),new ts({name:"BackgroundCubeMaterial",uniforms:Tr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:Jn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(G,F,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(r1.makeRotationFromEuler(D.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(bm),c.material.toneMapped=en.getTransfer(R.colorSpace)!==un,(u!==R||m!==R.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=R,m=R.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new nn(new ys(2,2),new ts({name:"BackgroundMaterial",uniforms:Tr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Zs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,l.material.toneMapped=en.getTransfer(R.colorSpace)!==un,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(u!==R||m!==R.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,u=R,m=R.version,p=i.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function _(w,D){w.getRGB(mh,mf(i)),e.buffers.color.setClear(mh.r,mh.g,mh.b,D,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,D=1){a.set(w),o=D,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,_(a,o)},render:v,addToRenderList:E,dispose:g}}function o1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null),r=s,a=!1;function o(tt,d,dt,A,H){let Z=!1,Y=m(tt,A,dt,d);r!==Y&&(r=Y,c(r.object)),Z=f(tt,A,dt,H),Z&&v(tt,A,dt,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,R(tt,d,dt,A),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(tt){return i.bindVertexArray(tt)}function u(tt){return i.deleteVertexArray(tt)}function m(tt,d,dt,A){let H=A.wireframe===!0,Z=n[d.id];Z===void 0&&(Z={},n[d.id]=Z);let Y=tt.isInstancedMesh===!0?tt.id:0,Nt=Z[Y];Nt===void 0&&(Nt={},Z[Y]=Nt);let gt=Nt[dt.id];gt===void 0&&(gt={},Nt[dt.id]=gt);let vt=gt[H];return vt===void 0&&(vt=p(l()),gt[H]=vt),vt}function p(tt){let d=[],dt=[],A=[];for(let H=0;H<e;H++)d[H]=0,dt[H]=0,A[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:d,enabledAttributes:dt,attributeDivisors:A,object:tt,attributes:{},index:null}}function f(tt,d,dt,A){let H=r.attributes,Z=d.attributes,Y=0,Nt=dt.getAttributes();for(let gt in Nt)if(Nt[gt].location>=0){let bt=H[gt],oe=Z[gt];if(oe===void 0&&(gt==="instanceMatrix"&&tt.instanceMatrix&&(oe=tt.instanceMatrix),gt==="instanceColor"&&tt.instanceColor&&(oe=tt.instanceColor)),bt===void 0||bt.attribute!==oe||oe&&bt.data!==oe.data)return!0;Y++}return r.attributesNum!==Y||r.index!==A}function v(tt,d,dt,A){let H={},Z=d.attributes,Y=0,Nt=dt.getAttributes();for(let gt in Nt)if(Nt[gt].location>=0){let bt=Z[gt];bt===void 0&&(gt==="instanceMatrix"&&tt.instanceMatrix&&(bt=tt.instanceMatrix),gt==="instanceColor"&&tt.instanceColor&&(bt=tt.instanceColor));let oe={};oe.attribute=bt,bt&&bt.data&&(oe.data=bt.data),H[gt]=oe,Y++}r.attributes=H,r.attributesNum=Y,r.index=A}function E(){let tt=r.newAttributes;for(let d=0,dt=tt.length;d<dt;d++)tt[d]=0}function _(tt){g(tt,0)}function g(tt,d){let dt=r.newAttributes,A=r.enabledAttributes,H=r.attributeDivisors;dt[tt]=1,A[tt]===0&&(i.enableVertexAttribArray(tt),A[tt]=1),H[tt]!==d&&(i.vertexAttribDivisor(tt,d),H[tt]=d)}function w(){let tt=r.newAttributes,d=r.enabledAttributes;for(let dt=0,A=d.length;dt<A;dt++)d[dt]!==tt[dt]&&(i.disableVertexAttribArray(dt),d[dt]=0)}function D(tt,d,dt,A,H,Z,Y){Y===!0?i.vertexAttribIPointer(tt,d,dt,H,Z):i.vertexAttribPointer(tt,d,dt,A,H,Z)}function R(tt,d,dt,A){E();let H=A.attributes,Z=dt.getAttributes(),Y=d.defaultAttributeValues;for(let Nt in Z){let gt=Z[Nt];if(gt.location>=0){let vt=H[Nt];if(vt===void 0&&(Nt==="instanceMatrix"&&tt.instanceMatrix&&(vt=tt.instanceMatrix),Nt==="instanceColor"&&tt.instanceColor&&(vt=tt.instanceColor)),vt!==void 0){let bt=vt.normalized,oe=vt.itemSize,_e=t.get(vt);if(_e===void 0)continue;let yt=_e.buffer,Kt=_e.type,le=_e.bytesPerElement,ye=Kt===i.INT||Kt===i.UNSIGNED_INT||vt.gpuType===Ic;if(vt.isInterleavedBufferAttribute){let jt=vt.data,de=jt.isInterleavedBuffer===!0?jt.stride:jt.itemSize,pn=vt.offset;if(jt.isInstancedInterleavedBuffer||jt.isInstancedBufferAttribute){for(let ve=0;ve<gt.locationSize;ve++)g(gt.location+ve,jt.meshPerAttribute);tt.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=jt.meshPerAttribute*jt.count)}else for(let ve=0;ve<gt.locationSize;ve++)_(gt.location+ve);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let ve=0;ve<gt.locationSize;ve++)D(gt.location+ve,oe/gt.locationSize,Kt,bt,de*le,(pn+oe/gt.locationSize*ve)*le,ye)}else{if(vt.isInstancedBufferAttribute){for(let jt=0;jt<gt.locationSize;jt++)g(gt.location+jt,vt.meshPerAttribute);tt.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let jt=0;jt<gt.locationSize;jt++)_(gt.location+jt);i.bindBuffer(i.ARRAY_BUFFER,yt);for(let jt=0;jt<gt.locationSize;jt++)D(gt.location+jt,oe/gt.locationSize,Kt,bt,oe*le,oe/gt.locationSize*jt*le,ye)}}else if(Y!==void 0){let bt=Y[Nt];if(bt!==void 0)switch(bt.length){case 2:i.vertexAttrib2fv(gt.location,bt);break;case 3:i.vertexAttrib3fv(gt.location,bt);break;case 4:i.vertexAttrib4fv(gt.location,bt);break;default:i.vertexAttrib1fv(gt.location,bt)}}}}w()}function G(){et();for(let tt in n){let d=n[tt];for(let dt in d){let A=d[dt];for(let H in A){let Z=A[H];for(let Y in Z)u(Z[Y].object),delete Z[Y];delete A[H]}}delete n[tt]}}function F(tt){if(n[tt.id]===void 0)return;let d=n[tt.id];for(let dt in d){let A=d[dt];for(let H in A){let Z=A[H];for(let Y in Z)u(Z[Y].object),delete Z[Y];delete A[H]}}delete n[tt.id]}function b(tt){for(let d in n){let dt=n[d];for(let A in dt){let H=dt[A];if(H[tt.id]===void 0)continue;let Z=H[tt.id];for(let Y in Z)u(Z[Y].object),delete Z[Y];delete H[tt.id]}}}function I(tt){for(let d in n){let dt=n[d],A=tt.isInstancedMesh===!0?tt.id:0,H=dt[A];if(H!==void 0){for(let Z in H){let Y=H[Z];for(let Nt in Y)u(Y[Nt].object),delete Y[Nt];delete H[Z]}delete dt[A],Object.keys(dt).length===0&&delete n[d]}}}function et(){X(),a=!0,r!==s&&(r=s,c(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:et,resetDefaultState:X,dispose:G,releaseStatesOfGeometry:F,releaseStatesOfObject:I,releaseStatesOfProgram:b,initAttributes:E,enableAttribute:_,disableUnusedAttributes:w}}function l1(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),e.update(c,n,u))}function o(l,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let p=0;for(let f=0;f<u;f++)p+=c[f];e.update(p,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function c1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let b=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(b){return!(b!==Gi&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(b){let I=b===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==ci&&b!==Pi&&!I&&n.convert(b)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(b){if(b==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(Te("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Te("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Te("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),G=i.getParameter(i.MAX_SAMPLES),F=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:p,reversedDepthBuffer:m,maxTextures:f,maxVertexTextures:v,maxTextureSize:E,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:w,maxVaryings:D,maxFragmentUniforms:R,maxSamples:G,samples:F}}function h1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new mi,o=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,p){let f=m.length!==0||p||n!==0||s;return s=p,n=m.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,p){e=u(m,p,0)},this.setState=function(m,p,f){let v=m.clippingPlanes,E=m.clipIntersection,_=m.clipShadows,g=i.get(m);if(!s||v===null||v.length===0||r&&!_)r?u(null):c();else{let w=r?0:n,D=w*4,R=g.clippingState||null;l.value=R,R=u(v,p,D,f);for(let G=0;G!==D;++G)R[G]=e[G];g.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(m,p,f,v){let E=m!==null?m.length:0,_=null;if(E!==0){if(_=l.value,v!==!0||_===null){let g=f+E*4,w=p.matrixWorldInverse;o.getNormalMatrix(w),(_===null||_.length<g)&&(_=new Float32Array(g));for(let D=0,R=f;D!==E;++D,R+=4)a.copy(m[D]).applyMatrix4(w,o),a.normal.toArray(_,R),_[R+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=E,t.numIntersection=0,_}}var Xo=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new ts({name:"CubemapFromEquirect",uniforms:Tr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jn,blending:br});r.uniforms.tEquirect.value=e;let a=new nn(s,r),o=e.minFilter;return e.minFilter===Ms&&(e.minFilter=ri),new _a(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tm=256,u1=3,f1=20,Sm=256,wm=16,d1=3,p1=new Q,m1=new Ie,Ea=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _a(1,10,null),this._boxMesh=new nn(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=p1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,E=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,E===null&&(t.background=l.getClearColor(m1));let _=new _a(n,s,u);return _.position.copy(o),_.update(l,t),l.autoClear=m,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=v,t.background=E,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=im(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=nm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(tm,Hp(t))}_fromTexture(t,e){t.mapping===wr||t.mapping===Ma?this._setSize(t.image.length===0?tm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=em(t,!1,!1),n=Math.log2(t)-u1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=em(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===wr||t.mapping===Ma?(this._cubemapMaterial===null&&(this._cubemapMaterial=im()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=nm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=g1(),this._integrationMaterial=x1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/wm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-d1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Sm*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=_1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function em(i,t,e){return new Xo(i,{minFilter:Ms,generateMipmaps:t,type:zi,colorSpace:to,depthBuffer:e})}function qo(i,t,e){return new ts({name:i,uniforms:t,vertexShader:Ye.cube_vert,fragmentShader:e,side:Jn,blending:br,depthTest:!1,depthWrite:!1})}function g1(){return qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Sm}u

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
	`)}function x1(){return qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:wm}},`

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
	`)}function _1(){return qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${f1}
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
	`)}function nm(){return qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function im(){return qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function v1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(p,f=!1){return p==null?null:f?a(p):r(p)}function r(p){if(p&&p.isTexture){let f=p.mapping;if(f===ba||f===Cc)if(t.has(p)){let v=t.get(p).texture;return o(v,p.mapping)}else{let v=p.image;if(v&&v.height>0){let E=new Xo(v.height);return E.fromEquirectangularTexture(i,p),t.set(p,E),p.addEventListener("dispose",c),o(E.texture,p.mapping)}else return null}}return p}function a(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let f=p.mapping,v=f===ba||f===Cc,E=f===wr||f===Ma;if(v||E){let _=e.get(p),g=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==g)return n===null&&(n=new Ea(i)),_=v?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{let w=p.image;return v&&w&&w.height>0||E&&w&&l(w)?(n===null&&(n=new Ea(i)),_=v?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",u),_.texture):null}}}return p}function o(p,f){return f===ba?p.mapping=wr:f===Cc&&(p.mapping=Ma),p}function l(p){let f=0,v=6;for(let E=0;E<v;E++)p[E]!==void 0&&f++;return f===v}function c(p){let f=p.target;f.removeEventListener("dispose",c);let v=t.get(f);v!==void 0&&(t.delete(f),v.dispose())}function u(p){let f=p.target;f.removeEventListener("dispose",u);let v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function y1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$a("WebGLRenderer: "+n+" extension not supported."),s}}}function M1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&t.remove(v.index);for(let _ in v.attributes)t.remove(v.attributes[_]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let E=r.get(v);E&&(t.remove(E),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,e.memory.geometries--}function c(v,E){return s[E.id]!==void 0||(E.addEventListener("dispose",o),s[E.id]=new WeakRef(E),a.register(E,E.id,E),e.memory.geometries++),E}function u(v){let E=v.attributes;for(let _ in E)t.update(E[_],i.ARRAY_BUFFER)}function m(v){let E=v.index,_=v.attributes.position,g=0;if(_===void 0)return;let w=E!==null?E.array.length:_.array.length/3-1,D=_.count>=65535?oo:ao,R=new D(Math.ceil(w/3)*6,1),G=R.array;if(E!==null){let b=E.array;g=E.version;for(let I=0,et=0;I<w;I+=3){let X=b[I+0],tt=b[I+1],d=b[I+2];G[et++]=X,G[et++]=tt,G[et++]=tt,G[et++]=d,G[et++]=d,G[et++]=X}}else{g=_.version;for(let b=0,I=0;b<w;b+=3){let et=b+0,X=b+1,tt=b+2;G[I++]=et,G[I++]=X,G[I++]=X,G[I++]=tt,G[I++]=tt,G[I++]=et}}R.version=g;let F=r.get(v);F&&t.remove(F),r.set(v,R)}function p(v){let E=r.get(v);if(E){let _=v.index;_!==null&&E.version<_.version&&m(v)}else m(v);return r.get(v)}function f(){for(let v in s){let E=s[v].deref();E!==void 0&&l(E)}}return{get:c,update:u,getWireframeAttribute:p,dispose:f}}function b1(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,p){i.drawElements(n,p,r,m*a),e.update(p,n,1)}function c(m,p,f){f!==0&&(i.drawElementsInstanced(n,p,r,m*a,f),e.update(p,n,f))}function u(m,p,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,m,0,f);let E=0;for(let _=0;_<f;_++)E+=p[_];e.update(E,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function S1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ee("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function w1(i,t,e){let n=new WeakMap,s=new xn;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=u!==void 0?u.length:0,p=n.get(o);if(p===void 0||p.count!==m){let et=function(){b.dispose(),n.delete(o),o.removeEventListener("dispose",et)};p!==void 0&&p.texture.dispose();let f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,E=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],D=0;f===!0&&(D=1),v===!0&&(D=2),E===!0&&(D=3);let R=o.attributes.position.count*D,G=1;R>t.maxTextureSize&&(G=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let F=new Float32Array(R*G*4*m),b=new so(F,R,G,m);b.type=Pi,b.needsUpdate=!0;let I=D*4;for(let X=0;X<m;X++){let tt=_[X],d=g[X],dt=w[X],A=R*G*4*X;for(let H=0;H<tt.count;H++){let Z=H*I;f===!0&&(s.fromBufferAttribute(tt,H),F[A+Z+0]=s.x,F[A+Z+1]=s.y,F[A+Z+2]=s.z,F[A+Z+3]=0),v===!0&&(s.fromBufferAttribute(d,H),F[A+Z+4]=s.x,F[A+Z+5]=s.y,F[A+Z+6]=s.z,F[A+Z+7]=0),E===!0&&(s.fromBufferAttribute(dt,H),F[A+Z+8]=s.x,F[A+Z+9]=s.y,F[A+Z+10]=s.z,F[A+Z+11]=dt.itemSize===4?s.w:1)}}p={count:m,texture:b,size:new Ft(R,G)},n.set(o,p),o.addEventListener("dispose",et)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let E=0;E<c.length;E++)f+=c[E];let v=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:r}}function E1(i,t,e,n,s){let r=new WeakMap;function a(c){let u=s.render.frame,m=c.geometry,p=t.get(c,m);if(r.get(p)!==u&&(t.update(p),r.set(p,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return p}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:o}}var T1={[Ju]:"LINEAR_TONE_MAPPING",[$u]:"REINHARD_TONE_MAPPING",[Ku]:"CINEON_TONE_MAPPING",[No]:"ACES_FILMIC_TONE_MAPPING",[Qu]:"AGX_TONE_MAPPING",[tf]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function A1(i,t,e,n,s,r){let a=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Pn;u.setAttribute("position",new sn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new sn([0,2,0,0,2,0],2));let m=new pc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new nn(u,m),f=new Lo(-1,1,1,-1,0,1),v=null,E=null,_=!1,g,w=null,D=[],R=!1;this.setSize=function(G,F){a.setSize(G,F),o!==null&&o.setSize(G,F),l!==null&&l.setSize(G,F);for(let b=0;b<D.length;b++){let I=D[b];I.setSize&&I.setSize(G,F)}},this.setEffects=function(G){D=G,R=D.length>0&&D[0].isRenderPass===!0;let F=a.width,b=a.height;D.length>0&&o===null&&(o=new oi(F,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}),l=new oi(F,b,{type:zi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&D.some(et=>et.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vs(F,b),r===!0&&(c.format=bs,c.type=Er)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let et=0;et<D.length;et++){let X=D[et];X.setSize&&X.setSize(F,b),I&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(c)}},this.begin=function(G,F){if(_||G.toneMapping===es&&D.length===0)return!1;if(w=F,F!==null){let b=F.width,I=F.height;(a.width!==b||a.height!==I)&&this.setSize(b,I)}return R===!1&&G.setRenderTarget(a),g=G.toneMapping,G.toneMapping=es,!0},this.hasRenderPass=function(){return R},this.end=function(G,F){G.toneMapping=g,_=!0;let b=a,I=o;for(let et=0;et<D.length;et++){let X=D[et];X.enabled!==!1&&(X.render(G,I,b,F),X.needsSwap!==!1&&(b=I,I=I===o?l:o))}if(v!==G.outputColorSpace||E!==G.toneMapping){v=G.outputColorSpace,E=G.toneMapping,m.defines={},en.getTransfer(v)===un&&(m.defines.SRGB_TRANSFER="");let et=T1[E];et&&(m.defines[et]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=b.texture,G.setRenderTarget(w),G.render(p,f),w=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u.dispose(),m.dispose()}}var Em=new ai,Tm=new vs(1,1),Am=new po(1),Rm=new so,Cm=new ac,Pm=new fo,sm=[],rm=[],am=new Float32Array(16),om=new Float32Array(9),lm=new Float32Array(4);function Ta(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function On(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function _h(i,t){let e=rm[t];e===void 0&&(e=new Int32Array(t),rm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function R1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function C1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2fv(this.addr,t),On(e,t)}}function P1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;i.uniform3fv(this.addr,t),On(e,t)}}function I1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4fv(this.addr,t),On(e,t)}}function L1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;lm.set(n),i.uniformMatrix2fv(this.addr,!1,lm),On(e,n)}}function D1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;om.set(n),i.uniformMatrix3fv(this.addr,!1,om),On(e,n)}}function N1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;am.set(n),i.uniformMatrix4fv(this.addr,!1,am),On(e,n)}}function U1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function F1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2iv(this.addr,t),On(e,t)}}function O1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3iv(this.addr,t),On(e,t)}}function B1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4iv(this.addr,t),On(e,t)}}function k1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function z1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2uiv(this.addr,t),On(e,t)}}function G1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3uiv(this.addr,t),On(e,t)}}function H1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4uiv(this.addr,t),On(e,t)}}function vh(i){return i.version===0&&(i.compareFunction=uf,i.needsUpdate=!0),i}function V1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vh(Tm):r=Em,e.setTexture2D(t||r,s)}function W1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Cm,s)}function X1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vh(Am):r=Pm,e.setTextureCube(t||r,s)}function q1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rm,s)}function Y1(i){switch(i){case 5126:return R1;case 35664:return C1;case 35665:return P1;case 35666:return I1;case 35674:return L1;case 35675:return D1;case 35676:return N1;case 5124:case 35670:return U1;case 35667:case 35671:return F1;case 35668:case 35672:return O1;case 35669:case 35673:return B1;case 5125:return k1;case 36294:return z1;case 36295:return G1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return V1;case 35679:case 36299:case 36307:return W1;case 35680:case 36300:case 36308:case 36293:return X1;case 36289:case 36303:case 36311:case 36292:return q1}}function Z1(i,t){i.uniform1fv(this.addr,t)}function J1(i,t){let e=Ta(t,this.size,2);i.uniform2fv(this.addr,e)}function $1(i,t){let e=Ta(t,this.size,3);i.uniform3fv(this.addr,e)}function K1(i,t){let e=Ta(t,this.size,4);i.uniform4fv(this.addr,e)}function j1(i,t){let e=Ta(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Q1(i,t){let e=Ta(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function tv(i,t){let e=Ta(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function ev(i,t){i.uniform1iv(this.addr,t)}function nv(i,t){i.uniform2iv(this.addr,t)}function iv(i,t){i.uniform3iv(this.addr,t)}function sv(i,t){i.uniform4iv(this.addr,t)}function rv(i,t){i.uniform1uiv(this.addr,t)}function av(i,t){i.uniform2uiv(this.addr,t)}function ov(i,t){i.uniform3uiv(this.addr,t)}function lv(i,t){i.uniform4uiv(this.addr,t)}function cv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vh(Tm):a=Em;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function hv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Cm,r[a])}function uv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vh(Am):a=Pm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function fv(i,t,e){let n=this.cache,s=t.length,r=_h(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Rm,r[a])}function dv(i){switch(i){case 5126:return Z1;case 35664:return J1;case 35665:return $1;case 35666:return K1;case 35674:return j1;case 35675:return Q1;case 35676:return tv;case 5124:case 35670:return ev;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return sv;case 5125:return rv;case 36294:return av;case 36295:return ov;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return uv;case 36289:case 36303:case 36311:case 36292:return fv}}var Mf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y1(e.type)}},bf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=dv(e.type)}},Sf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},vf=/(\w+)(\])?(\[|\.)?/g;function cm(i,t){i.seq.push(t),i.map[t.id]=t}function pv(i,t,e){let n=i.name,s=n.length;for(vf.lastIndex=0;;){let r=vf.exec(n),a=vf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){cm(e,c===void 0?new Mf(o,i,t):new bf(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new Sf(o),cm(e,m)),e=m}}}var wa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);pv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function hm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var mv=37297,gv=0;function xv(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var um=new Le;function _v(i){en._getMatrix(um,en.workingColorSpace,i);let t=`mat3( ${um.elements.map(e=>e.toFixed(4))} )`;switch(en.getTransfer(i)){case eo:return[t,"LinearTransferOETF"];case un:return[t,"sRGBTransferOETF"];default:return Te("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function fm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+xv(i.getShaderSource(t),o)}else return r}function vv(i,t){let e=_v(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var yv={[Ju]:"Linear",[$u]:"Reinhard",[Ku]:"Cineon",[No]:"ACESFilmic",[Qu]:"AgX",[tf]:"Neutral",[ju]:"Custom"};function Mv(i,t){let e=yv[t];return e===void 0?(Te("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var gh=new Q;function bv(){en.getLuminanceCoefficients(gh);let i=gh.x.toFixed(4),t=gh.y.toFixed(4),e=gh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function wv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ev(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Wo(i){return i!==""}function dm(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function wf(i){return i.replace(Tv,Av)}function Av(i,t){let e=Ye[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return wf(e)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(i){return i.replace(Rv,Cv)}function Cv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Pv={[Mr]:"SHADOWMAP_TYPE_PCF",[va]:"SHADOWMAP_TYPE_VSM"};function Iv(i){return Pv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Lv={[Ma]:"ENVMAP_MODE_REFRACTION"};function Dv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Lv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Nv={[Rc]:"ENVMAP_BLENDING_MULTIPLY",[Ap]:"ENVMAP_BLENDING_MIX",[Rp]:"ENVMAP_BLENDING_ADD"};function Uv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Nv[i.combine]||"ENVMAP_BLENDING_NONE"}function Fv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Iv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Dv(e),m=Uv(e),p=Sv(e),f=wv(r),v=s.createProgram(),E,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(E=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wo).join(`
`),E.length>0&&(E+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Wo).join(`
`),_.length>0&&(_+=`
`)):(E=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),_=[gm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==es?"#define TONE_MAPPING":"",e.toneMapping!==es?Ye.tonemapping_pars_fragment:"",e.toneMapping!==es?Mv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ye.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Wo).join(`
`)),a=wf(a),a=dm(a,e),a=pm(a,e),o=wf(o),o=dm(o,e),o=pm(o,e),a=mm(a),o=mm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,E=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+E,_=["#define varying in",e.glslVersion===df?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===df?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let w=g+E+a,D=g+_+o,R=hm(s,s.VERTEX_SHADER,w),G=hm(s,s.FRAGMENT_SHADER,D);s.attachShader(v,R),s.attachShader(v,G),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function F(X){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(v)||"",d=s.getShaderInfoLog(R)||"",dt=s.getShaderInfoLog(G)||"",A=tt.trim(),H=d.trim(),Z=dt.trim(),Y=!0,Nt=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,R,G);else{let gt=fm(s,R,"vertex"),vt=fm(s,G,"fragment");Ee("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+A+`
`+gt+`
`+vt)}else A!==""?Te("WebGLProgram: Program Info Log:",A):(H===""||Z==="")&&(Nt=!1);Nt&&(X.diagnostics={runnable:Y,programLog:A,vertexShader:{log:H,prefix:E},fragmentShader:{log:Z,prefix:_}})}s.deleteShader(R),s.deleteShader(G),b=new wa(s,v),I=Ev(s,v)}let b;this.getUniforms=function(){return b===void 0&&F(this),b};let I;this.getAttributes=function(){return I===void 0&&F(this),I};let et=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return et===!1&&(et=s.getProgramParameter(v,mv)),et},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=gv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=G,this}var Ov=0,Ef=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Tf(t),e.set(t,n)),n}},Tf=class{constructor(t){this.id=Ov++,this.code=t,this.usedTimes=0}};function Bv(i){return i===Js||i===zo||i===Go}function kv(i,t,e,n,s,r){let a=new aa,o=new Ef,l=new Set,c=[],u=new Map,m=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(b){return l.add(b),b===0?"uv":`uv${b}`}function v(b,I,et,X,tt,d){let dt=X.fog,A=tt.geometry,H=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?X.environment:null,Z=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap,Y=t.get(b.envMap||H,Z),Nt=p[b.type],gt=n.precision;b.precision!==null&&(gt=n.getMaxPrecision(b.precision),gt!==b.precision&&Te("WebGLProgram.getParameters:",b.precision,"not supported, using",gt,"instead."));let vt=A.morphAttributes.position||A.morphAttributes.normal||A.morphAttributes.color,bt=vt!==void 0?vt.length:0,oe=0;A.morphAttributes.position!==void 0&&(oe=1),A.morphAttributes.normal!==void 0&&(oe=2),A.morphAttributes.color!==void 0&&(oe=3);let _e,yt,Kt,le;if(Nt){let Zt=is[Nt];_e=Zt.vertexShader,yt=Zt.fragmentShader}else{_e=b.vertexShader,yt=b.fragmentShader;let Zt=o.getVertexShaderStage(b),Xe=o.getFragmentShaderStage(b);o.update(b,Zt,Xe),Kt=Zt.id,le=Xe.id}let ye=i.getRenderTarget(),jt=i.state.buffers.depth.getReversed(),de=tt.isInstancedMesh===!0,pn=tt.isBatchedMesh===!0,ve=!!b.map,De=!!b.matcap,Ge=!!Y,Tt=Ge&&Y.isPMREMTexture===!0,zt=!!b.aoMap,Ht=!!b.lightMap,ne=!!b.bumpMap&&b.wireframe===!1,Yt=!!b.normalMap,Pe=!!b.displacementMap,fe=!!b.emissiveMap,He=!!b.metalnessMap,$e=!!b.roughnessMap,Qe=b.anisotropy>0,j=b.clearcoat>0,wn=b.diffuseRoughness>0,me=b.dispersion>0,Ae=b.retroreflectivity>0,Gt=b.iridescence>0,Ne=b.sheen>0,ge=b.transmission>0,be=Qe&&!!b.anisotropyMap,B=j&&!!b.clearcoatMap,S=j&&!!b.clearcoatNormalMap,at=j&&!!b.clearcoatRoughnessMap,Dt=wn&&!!b.diffuseRoughnessMap,M=Gt&&!!b.iridescenceMap,O=Gt&&!!b.iridescenceThicknessMap,U=Ne&&!!b.sheenColorMap,z=Ne&&!!b.sheenRoughnessMap,$=!!b.specularMap,ht=!!b.specularColorMap,k=!!b.specularIntensityMap,J=ge&&!!b.transmissionMap,rt=ge&&!!b.thicknessMap,Mt=!!b.gradientMap,At=!!b.alphaMap,Ct=b.alphaTest>0,Ut=!!b.alphaHash,Pt=!!b.extensions,V=es;b.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(V=i.toneMapping);let Ot=Tt?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,Me={shaderID:Nt,shaderType:b.type,shaderName:b.name,vertexShader:_e,fragmentShader:yt,defines:b.defines,customVertexShaderID:Kt,customFragmentShaderID:le,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:gt,batching:pn,batchingColor:pn&&tt._colorsTexture!==null,instancing:de,instancingColor:de&&tt.instanceColor!==null,instancingMorph:de&&tt.morphTexture!==null,outputColorSpace:ye===null?i.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:en.workingColorSpace,alphaToCoverage:!!b.alphaToCoverage,map:ve,matcap:De,envMap:Ge,envMapMode:Ge&&Y.mapping,envMapPMREM:Tt,envMapMaxLod:Tt?Ot.length-1:null,envMapSize:Tt?Ot[0].width:null,aoMap:zt,lightMap:Ht,bumpMap:ne,normalMap:Yt,displacementMap:Pe,emissiveMap:fe,normalMapObjectSpace:Yt&&b.normalMapType===Ip,normalMapTangentSpace:Yt&&b.normalMapType===Ho,packedNormalMap:Yt&&b.normalMapType===Ho&&Bv(b.normalMap.format),metalnessMap:He,roughnessMap:$e,anisotropy:Qe,anisotropyMap:be,clearcoat:j,clearcoatMap:B,clearcoatNormalMap:S,clearcoatRoughnessMap:at,diffuseRoughness:wn,diffuseRoughnessMap:Dt,dispersion:me,retroreflection:Ae,iridescence:Gt,iridescenceMap:M,iridescenceThicknessMap:O,sheen:Ne,sheenColorMap:U,sheenRoughnessMap:z,specularMap:$,specularColorMap:ht,specularIntensityMap:k,transmission:ge,transmissionMap:J,thicknessMap:rt,gradientMap:Mt,opaque:b.transparent===!1&&b.blending===ya&&b.alphaToCoverage===!1,alphaMap:At,alphaTest:Ct,alphaHash:Ut,combine:b.combine,mapUv:ve&&f(b.map.channel),aoMapUv:zt&&f(b.aoMap.channel),lightMapUv:Ht&&f(b.lightMap.channel),bumpMapUv:ne&&f(b.bumpMap.channel),normalMapUv:Yt&&f(b.normalMap.channel),displacementMapUv:Pe&&f(b.displacementMap.channel),emissiveMapUv:fe&&f(b.emissiveMap.channel),metalnessMapUv:He&&f(b.metalnessMap.channel),roughnessMapUv:$e&&f(b.roughnessMap.channel),anisotropyMapUv:be&&f(b.anisotropyMap.channel),clearcoatMapUv:B&&f(b.clearcoatMap.channel),clearcoatNormalMapUv:S&&f(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&f(b.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Dt&&f(b.diffuseRoughnessMap.channel),iridescenceMapUv:M&&f(b.iridescenceMap.channel),iridescenceThicknessMapUv:O&&f(b.iridescenceThicknessMap.channel),sheenColorMapUv:U&&f(b.sheenColorMap.channel),sheenRoughnessMapUv:z&&f(b.sheenRoughnessMap.channel),specularMapUv:$&&f(b.specularMap.channel),specularColorMapUv:ht&&f(b.specularColorMap.channel),specularIntensityMapUv:k&&f(b.specularIntensityMap.channel),transmissionMapUv:J&&f(b.transmissionMap.channel),thicknessMapUv:rt&&f(b.thicknessMap.channel),alphaMapUv:At&&f(b.alphaMap.channel),vertexTangents:!!A.attributes.tangent&&(Yt||Qe),vertexNormals:!!A.attributes.normal,vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!A.attributes.color&&A.attributes.color.itemSize===4,pointsUvs:tt.isPoints===!0&&!!A.attributes.uv&&(ve||At),fog:!!dt,useFog:b.fog===!0,fogExp2:!!dt&&dt.isFogExp2,flatShading:b.wireframe===!1&&(b.flatShading===!0||A.attributes.normal===void 0&&Yt===!1&&(b.isMeshLambertMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isMeshPhysicalMaterial)),sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:jt,skinning:tt.isSkinnedMesh===!0,hasPositionAttribute:A.attributes.position!==void 0,morphTargets:A.morphAttributes.position!==void 0,morphNormals:A.morphAttributes.normal!==void 0,morphColors:A.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:oe,numSunLights:I.sun.length,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numSunLightShadows:I.sunShadowMap.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numLightProbeGrids:d.filter(Zt=>Zt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&et.length>0,shadowMapType:i.shadowMap.type,toneMapping:V,decodeVideoTexture:ve&&b.map.isVideoTexture===!0&&en.getTransfer(b.map.colorSpace)===un,decodeVideoTextureEmissive:fe&&b.emissiveMap.isVideoTexture===!0&&en.getTransfer(b.emissiveMap.colorSpace)===un,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===$n,flipSided:b.side===Jn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Pt&&b.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&b.extensions.multiDraw===!0||pn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function E(b){let I=[];if(b.shaderID?I.push(b.shaderID):(I.push(b.customVertexShaderID),I.push(b.customFragmentShaderID)),b.defines!==void 0)for(let et in b.defines)I.push(et),I.push(b.defines[et]);return b.isRawShaderMaterial===!1&&(_(I,b),g(I,b),I.push(i.outputColorSpace)),I.push(b.customProgramCacheKey),I.join()}function _(b,I){b.push(I.precision),b.push(I.outputColorSpace),b.push(I.envMapMode),b.push(I.envMapPMREM),b.push(I.envMapMaxLod),b.push(I.envMapSize),b.push(I.mapUv),b.push(I.alphaMapUv),b.push(I.lightMapUv),b.push(I.aoMapUv),b.push(I.bumpMapUv),b.push(I.normalMapUv),b.push(I.displacementMapUv),b.push(I.emissiveMapUv),b.push(I.metalnessMapUv),b.push(I.roughnessMapUv),b.push(I.anisotropyMapUv),b.push(I.clearcoatMapUv),b.push(I.clearcoatNormalMapUv),b.push(I.clearcoatRoughnessMapUv),b.push(I.diffuseRoughnessMapUv),b.push(I.iridescenceMapUv),b.push(I.iridescenceThicknessMapUv),b.push(I.sheenColorMapUv),b.push(I.sheenRoughnessMapUv),b.push(I.specularMapUv),b.push(I.specularColorMapUv),b.push(I.specularIntensityMapUv),b.push(I.transmissionMapUv),b.push(I.thicknessMapUv),b.push(I.combine),b.push(I.fogExp2),b.push(I.sizeAttenuation),b.push(I.morphTargetsCount),b.push(I.numSunLights),b.push(I.numDirLights),b.push(I.numPointLights),b.push(I.numSpotLights),b.push(I.numSpotLightMaps),b.push(I.numHemiLights),b.push(I.numRectAreaLights),b.push(I.numSunLightShadows),b.push(I.numDirLightShadows),b.push(I.numPointLightShadows),b.push(I.numSpotLightShadows),b.push(I.numSpotLightShadowsWithMaps),b.push(I.numLightProbes),b.push(I.numLightProbeGrids),b.push(I.shadowMapType),b.push(I.toneMapping),b.push(I.numClippingPlanes),b.push(I.numClipIntersection),b.push(I.depthPacking)}function g(b,I){a.disableAll(),I.instancing&&a.enable(0),I.instancingColor&&a.enable(1),I.instancingMorph&&a.enable(2),I.matcap&&a.enable(3),I.envMap&&a.enable(4),I.normalMapObjectSpace&&a.enable(5),I.normalMapTangentSpace&&a.enable(6),I.clearcoat&&a.enable(7),I.iridescence&&a.enable(8),I.alphaTest&&a.enable(9),I.vertexColors&&a.enable(10),I.vertexAlphas&&a.enable(11),I.vertexUv1s&&a.enable(12),I.vertexUv2s&&a.enable(13),I.vertexUv3s&&a.enable(14),I.vertexTangents&&a.enable(15),I.anisotropy&&a.enable(16),I.alphaHash&&a.enable(17),I.batching&&a.enable(18),I.dispersion&&a.enable(19),I.retroreflection&&a.enable(24),I.diffuseRoughness&&a.enable(25),I.batchingColor&&a.enable(20),I.gradientMap&&a.enable(21),I.packedNormalMap&&a.enable(22),I.vertexNormals&&a.enable(23),b.push(a.mask),a.disableAll(),I.fog&&a.enable(0),I.useFog&&a.enable(1),I.flatShading&&a.enable(2),I.logarithmicDepthBuffer&&a.enable(3),I.reversedDepthBuffer&&a.enable(4),I.skinning&&a.enable(5),I.morphTargets&&a.enable(6),I.morphNormals&&a.enable(7),I.morphColors&&a.enable(8),I.premultipliedAlpha&&a.enable(9),I.shadowMapEnabled&&a.enable(10),I.doubleSided&&a.enable(11),I.flipSided&&a.enable(12),I.useDepthPacking&&a.enable(13),I.dithering&&a.enable(14),I.transmission&&a.enable(15),I.sheen&&a.enable(16),I.opaque&&a.enable(17),I.pointsUvs&&a.enable(18),I.decodeVideoTexture&&a.enable(19),I.decodeVideoTextureEmissive&&a.enable(20),I.alphaToCoverage&&a.enable(21),I.numLightProbeGrids>0&&a.enable(22),I.hasPositionAttribute&&a.enable(23),b.push(a.mask)}function w(b){let I=p[b.type],et;if(I){let X=is[I];et=Kp.clone(X.uniforms)}else et=b.uniforms;return et}function D(b,I){let et=u.get(I);return et!==void 0?++et.usedTimes:(et=new Fv(i,I,b,s),c.push(et),u.set(I,et)),et}function R(b){if(--b.usedTimes===0){let I=c.indexOf(b);c[I]=c[c.length-1],c.pop(),u.delete(b.cacheKey),b.destroy()}}function G(b){o.remove(b)}function F(){o.dispose()}return{getParameters:v,getProgramCacheKey:E,getUniforms:w,acquireProgram:D,releaseProgram:R,releaseShaderCache:G,programs:c,dispose:F}}function zv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Gv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function xm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _m(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(p){let f=0;return p.isInstancedMesh&&(f+=2),p.isSkinnedMesh&&(f+=1),f}function o(p,f,v,E,_,g){let w=i[t];return w===void 0?(w={id:p.id,object:p,geometry:f,material:v,materialVariant:a(p),groupOrder:E,renderOrder:p.renderOrder,z:_,group:g},i[t]=w):(w.id=p.id,w.object=p,w.geometry=f,w.material=v,w.materialVariant=a(p),w.groupOrder=E,w.renderOrder=p.renderOrder,w.z=_,w.group=g),t++,w}function l(p,f,v,E,_,g,w){w.reversedDepth===!0&&(_=-_);let D=o(p,f,v,E,_,g);v.transmission>0?n.push(D):v.transparent===!0?s.push(D):e.push(D)}function c(p,f,v,E,_,g){let w=o(p,f,v,E,_,g);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):e.unshift(w)}function u(p,f){e.length>1&&e.sort(p||Gv),n.length>1&&n.sort(f||xm),s.length>1&&s.sort(f||xm)}function m(){for(let p=t,f=i.length;p<f;p++){let v=i[p];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:u}}function Hv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _m,i.set(n,[a])):s>=r.length?(a=new _m,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Vv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new Ie};break;case"SpotLight":e={position:new Q,direction:new Q,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":e={color:new Ie,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function Wv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ft,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Xv=0;function qv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Yv(i){let t=new Vv,e=Wv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new Q);let s=new Q,r=new on,a=new on;function o(c){let u=0,m=0,p=0;for(let d=0;d<9;d++)n.probe[d].set(0,0,0);let f=0,v=0,E=0,_=0,g=0,w=0,D=0,R=0,G=0,F=0,b=0,I=0,et=0,X=0;c.sort(qv);for(let d=0,dt=c.length;d<dt;d++){let A=c[d],H=A.color,Z=A.intensity,Y=A.distance,Nt=null;if(A.shadow&&A.shadow.map&&(A.shadow.map.texture.format===Js?Nt=A.shadow.map.texture:Nt=A.shadow.map.depthTexture||A.shadow.map.texture),A.isAmbientLight)u+=H.r*Z,m+=H.g*Z,p+=H.b*Z;else if(A.isLightProbe){for(let gt=0;gt<9;gt++)n.probe[gt].addScaledVector(A.sh.coefficients[gt],Z);X++}else if(A.isSunLight){let gt=t.get(A);if(gt.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let vt=A.shadow,bt=e.get(A);bt.shadowIntensity=vt.intensity,bt.shadowBias=vt.bias,bt.shadowNormalBias=vt.normalBias,bt.shadowRadius=vt.radius,bt.shadowMapSize.copy(vt.mapSize).multiply(vt.getFrameExtents()),n.sunShadow[v]=bt,n.sunShadowMap[v]=Nt;let oe=vt.getViewportCount();for(let _e=0;_e<oe;_e++)n.sunShadowMatrix[E+_e]=vt.getMatrix(_e),n.sunShadowCascade[E+_e]=vt._cascadeData[_e];E+=oe,v++}n.sun[f]=gt,f++}else if(A.isDirectionalLight){let gt=t.get(A);if(gt.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let vt=A.shadow,bt=e.get(A);bt.shadowIntensity=vt.intensity,bt.shadowBias=vt.bias,bt.shadowNormalBias=vt.normalBias,bt.shadowRadius=vt.radius,bt.shadowMapSize=vt.mapSize,n.directionalShadow[_]=bt,n.directionalShadowMap[_]=Nt,n.directionalShadowMatrix[_]=A.shadow.matrix,G++}n.directional[_]=gt,_++}else if(A.isSpotLight){let gt=t.get(A);gt.position.setFromMatrixPosition(A.matrixWorld),gt.color.copy(H).multiplyScalar(Z),gt.distance=Y,gt.coneCos=Math.cos(A.angle),gt.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),gt.decay=A.decay,n.spot[w]=gt;let vt=A.shadow;if(A.map&&(n.spotLightMap[I]=A.map,I++,vt.updateMatrices(A),A.castShadow&&et++),n.spotLightMatrix[w]=vt.matrix,A.castShadow){let bt=e.get(A);bt.shadowIntensity=vt.intensity,bt.shadowBias=vt.bias,bt.shadowNormalBias=vt.normalBias,bt.shadowRadius=vt.radius,bt.shadowMapSize=vt.mapSize,n.spotShadow[w]=bt,n.spotShadowMap[w]=Nt,b++}w++}else if(A.isRectAreaLight){let gt=t.get(A);gt.color.copy(H).multiplyScalar(Z),gt.halfWidth.set(A.width*.5,0,0),gt.halfHeight.set(0,A.height*.5,0),n.rectArea[D]=gt,D++}else if(A.isPointLight){let gt=t.get(A);if(gt.color.copy(A.color).multiplyScalar(A.intensity),gt.distance=A.distance,gt.decay=A.decay,A.castShadow){let vt=A.shadow,bt=e.get(A);bt.shadowIntensity=vt.intensity,bt.shadowBias=vt.bias,bt.shadowNormalBias=vt.normalBias,bt.shadowRadius=vt.radius,bt.shadowMapSize=vt.mapSize,bt.shadowCameraNear=vt.camera.near,bt.shadowCameraFar=vt.camera.far,n.pointShadow[g]=bt,n.pointShadowMap[g]=Nt,n.pointShadowMatrix[g]=A.shadow.matrix,F++}n.point[g]=gt,g++}else if(A.isHemisphereLight){let gt=t.get(A);gt.skyColor.copy(A.color).multiplyScalar(Z),gt.groundColor.copy(A.groundColor).multiplyScalar(Z),n.hemi[R]=gt,R++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=m,n.ambient[2]=p;let tt=n.hash;(tt.sunLength!==f||tt.directionalLength!==_||tt.pointLength!==g||tt.spotLength!==w||tt.rectAreaLength!==D||tt.hemiLength!==R||tt.numSunShadows!==v||tt.numDirectionalShadows!==G||tt.numPointShadows!==F||tt.numSpotShadows!==b||tt.numSpotMaps!==I||tt.numLightProbes!==X)&&(n.sun.length=f,n.directional.length=_,n.spot.length=w,n.rectArea.length=D,n.point.length=g,n.hemi.length=R,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=E,n.sunShadowCascade.length=E,n.directionalShadow.length=G,n.directionalShadowMap.length=G,n.directionalShadowMatrix.length=G,n.pointShadow.length=F,n.pointShadowMap.length=F,n.pointShadowMatrix.length=F,n.spotShadow.length=b,n.spotShadowMap.length=b,n.spotLightMatrix.length=b+I-et,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=et,n.numLightProbes=X,tt.sunLength=f,tt.directionalLength=_,tt.pointLength=g,tt.spotLength=w,tt.rectAreaLength=D,tt.hemiLength=R,tt.numSunShadows=v,tt.numDirectionalShadows=G,tt.numPointShadows=F,tt.numSpotShadows=b,tt.numSpotMaps=I,tt.numLightProbes=X,n.version=Xv++)}function l(c,u){let m=0,p=0,f=0,v=0,E=0,_=0,g=u.matrixWorldInverse;for(let w=0,D=c.length;w<D;w++){let R=c[w];if(R.isSunLight){let G=n.sun[m];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(g),m++}else if(R.isDirectionalLight){let G=n.directional[p];G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),p++}else if(R.isSpotLight){let G=n.spot[v];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(g),G.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),G.direction.sub(s),G.direction.transformDirection(g),v++}else if(R.isRectAreaLight){let G=n.rectArea[E];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),G.halfWidth.applyMatrix4(a),G.halfHeight.applyMatrix4(a),E++}else if(R.isPointLight){let G=n.point[f];G.position.setFromMatrixPosition(R.matrixWorld),G.position.applyMatrix4(g),f++}else if(R.isHemisphereLight){let G=n.hemi[_];G.direction.setFromMatrixPosition(R.matrixWorld),G.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function vm(i){let t=new Yv(i),e=[],n=[],s=[];function r(m){u.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,p)=>m.priority-p.priority||m.id-p.id)}function c(m){t.setupView(e,m)}let u={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Zv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new vm(i),t.set(s,[o])):r>=a.length?(o=new vm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$v=`uniform sampler2D shadow_pass;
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
}`,Kv=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],jv=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],ym=new on,Vo=new Q,yf=new Q;function Qv(i,t,e){let n=new Ws,s=new Ft,r=new Ft,a=new xn,o=new mc,l=new gc,c={},u=e.maxTextureSize,m={[Zs]:Jn,[Jn]:Zs,[$n]:$n},p=new ts({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ft},radius:{value:4}},vertexShader:Jv,fragmentShader:$v}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let v=new Pn;v.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new nn(v,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Mr;let g=this.type;this.render=function(F,b,I){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||F.length===0)return;this.type===lp&&(Te("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Mr);let et=i.getRenderTarget(),X=i.getActiveCubeFace(),tt=i.getActiveMipmapLevel(),d=i.state;d.setBlending(br),d.buffers.depth.getReversed()===!0?d.buffers.color.setClear(0,0,0,0):d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);let dt=g!==this.type;dt&&b.traverse(function(A){A.material&&(Array.isArray(A.material)?A.material.forEach(H=>H.needsUpdate=!0):A.material.needsUpdate=!0)});for(let A=0,H=F.length;A<H;A++){let Z=F[A],Y=Z.shadow;if(Y===void 0){Te("WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let Nt=Y.getFrameExtents();s.multiply(Nt),r.copy(Y.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Nt.x),s.x=r.x*Nt.x,Y.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Nt.y),s.y=r.y*Nt.y,Y.mapSize.y=r.y));let gt=i.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=gt,Y.map===null||dt===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===va){if(Z.isPointLight){Te("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new oi(s.x,s.y,{format:Js,type:zi,minFilter:ri,magFilter:ri,generateMipmaps:!1}),Y.map.texture.name=Z.name+".shadowMap",Y.map.depthTexture=new vs(s.x,s.y,Pi),Y.map.depthTexture.name=Z.name+".shadowMapDepth",Y.map.depthTexture.format=_s,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn}else Z.isPointLight?(Y.map=new Xo(s.x),Y.map.depthTexture=new po(s.x,ki)):(Y.map=new oi(s.x,s.y),Y.map.depthTexture=new vs(s.x,s.y,ki)),Y.map.depthTexture.name=Z.name+".shadowMap",Y.map.depthTexture.format=_s,this.type===Mr?(Y.map.depthTexture.compareFunction=gt?hf:cf,Y.map.depthTexture.minFilter=ri,Y.map.depthTexture.magFilter=ri):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==s.x||Y.map.height!==s.y)&&Y.map.setSize(s.x,s.y);let vt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Z.isPointLight!==!0&&Y.updateMatrices(Z,I);let bt=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:I.layers;for(let oe=0;oe<vt;oe++){let _e=Y.getCamera(oe);if(Z.isPointLight){let yt=Y.camera,Kt=Y.matrix,le=Z.distance||yt.far;le!==yt.far&&(yt.far=le,yt.updateProjectionMatrix()),Vo.setFromMatrixPosition(Z.matrixWorld),yt.position.copy(Vo),yf.copy(yt.position),yf.add(Kv[oe]),yt.up.copy(jv[oe]),yt.lookAt(yf),yt.updateMatrixWorld(),Kt.makeTranslation(-Vo.x,-Vo.y,-Vo.z),ym.multiplyMatrices(yt.projectionMatrix,yt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(ym,yt.coordinateSystem,yt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)i.setRenderTarget(Y.map,oe),i.clear();else{oe===0&&(i.setRenderTarget(Y.map),i.clear());let yt=Y.getViewport(oe);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),d.viewport(a)}n=Y.getFrustum(oe),R(b,I,_e,Z,bt,this.type)}Y.isPointLightShadow!==!0&&this.type===va&&w(Y,I),Y.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(et,X,tt)};function w(F,b){let I=t.update(E);p.defines.VSM_SAMPLES!==F.blurSamples&&(p.defines.VSM_SAMPLES=F.blurSamples,f.defines.VSM_SAMPLES=F.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),F.mapPass===null?F.mapPass=new oi(s.x,s.y,{format:Js,type:zi}):(F.mapPass.width!==F.map.width||F.mapPass.height!==F.map.height)&&F.mapPass.setSize(F.map.width,F.map.height),p.uniforms.shadow_pass.value=F.map.depthTexture,p.uniforms.resolution.value.set(F.map.width,F.map.height),p.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(b,null,I,p,E,null),f.uniforms.shadow_pass.value=F.mapPass.texture,f.uniforms.resolution.value.set(F.map.width,F.map.height),f.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(b,null,I,f,E,null)}function D(F,b,I,et){let X=null,tt=I.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(tt!==void 0)X=tt;else if(X=I.isPointLight===!0?l:o,i.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0||b.alphaToCoverage===!0){let d=X.uuid,dt=b.uuid,A=c[d];A===void 0&&(A={},c[d]=A);let H=A[dt];H===void 0&&(H=X.clone(),A[dt]=H,b.addEventListener("dispose",G)),X=H}if(X.visible=b.visible,X.wireframe=b.wireframe,et===va?X.side=b.shadowSide!==null?b.shadowSide:b.side:X.side=b.shadowSide!==null?b.shadowSide:m[b.side],X.alphaMap=b.alphaMap,X.alphaTest=b.alphaToCoverage===!0?.5:b.alphaTest,X.map=b.map,X.clipShadows=b.clipShadows,X.clippingPlanes=b.clippingPlanes,X.clipIntersection=b.clipIntersection,X.displacementMap=b.displacementMap,X.displacementScale=b.displacementScale,X.displacementBias=b.displacementBias,X.wireframeLinewidth=b.wireframeLinewidth,X.linewidth=b.linewidth,I.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let d=i.properties.get(X);d.light=I}return X}function R(F,b,I,et,X,tt){if(F.visible===!1)return;if(F.layers.test(X)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&tt===va)&&(!F.frustumCulled||F.intersectsFrustum(n))){F.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,F.matrixWorld);let A=t.update(F),H=F.material;if(Array.isArray(H)){let Z=A.groups;for(let Y=0,Nt=Z.length;Y<Nt;Y++){let gt=Z[Y],vt=H[gt.materialIndex];if(vt&&vt.visible){let bt=D(F,vt,et,tt);F.onBeforeShadow(i,F,b,I,A,bt,gt),i.renderBufferDirect(I,null,A,bt,F,gt),F.onAfterShadow(i,F,b,I,A,bt,gt)}}}else if(H.visible){let Z=D(F,H,et,tt);F.onBeforeShadow(i,F,b,I,A,Z,null),i.renderBufferDirect(I,null,A,Z,F,null),F.onAfterShadow(i,F,b,I,A,Z,null)}}let dt=F.children;for(let A=0,H=dt.length;A<H;A++)R(dt[A],b,I,et,X,tt)}function G(F){F.target.removeEventListener("dispose",G);for(let I in c){let et=c[I],X=F.target.uuid;X in et&&(et[X].dispose(),delete et[X])}}}function ty(i,t){function e(){let k=!1,J=new xn,rt=null,Mt=new xn(0,0,0,0);return{setMask:function(At){rt!==At&&!k&&(i.colorMask(At,At,At,At),rt=At)},setLocked:function(At){k=At},setClear:function(At,Ct,Ut,Pt,V){V===!0&&(At*=Pt,Ct*=Pt,Ut*=Pt),J.set(At,Ct,Ut,Pt),Mt.equals(J)===!1&&(i.clearColor(At,Ct,Ut,Pt),Mt.copy(J))},reset:function(){k=!1,rt=null,Mt.set(-1,0,0,0)}}}function n(){let k=!1,J=!1,rt=null,Mt=null,At=null;return{setReversed:function(Ct){if(J!==Ct){let Ut=t.get("EXT_clip_control");Ct?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),J=Ct;let Pt=At;At=null,this.setClear(Pt)}},getReversed:function(){return J},setTest:function(Ct){Ct?jt(i.DEPTH_TEST):de(i.DEPTH_TEST)},setMask:function(Ct){rt!==Ct&&!k&&(i.depthMask(Ct),rt=Ct)},setFunc:function(Ct){if(J&&(Ct=Gp[Ct]),Mt!==Ct){switch(Ct){case Zl:i.depthFunc(i.NEVER);break;case Jl:i.depthFunc(i.ALWAYS);break;case $l:i.depthFunc(i.LESS);break;case na:i.depthFunc(i.LEQUAL);break;case Kl:i.depthFunc(i.EQUAL);break;case jl:i.depthFunc(i.GEQUAL);break;case Ql:i.depthFunc(i.GREATER);break;case tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Mt=Ct}},setLocked:function(Ct){k=Ct},setClear:function(Ct){At!==Ct&&(At=Ct,J&&(Ct=1-Ct),i.clearDepth(Ct))},reset:function(){k=!1,rt=null,Mt=null,At=null,J=!1}}}function s(){let k=!1,J=null,rt=null,Mt=null,At=null,Ct=null,Ut=null,Pt=null,V=null;return{setTest:function(Ot){k||(Ot?jt(i.STENCIL_TEST):de(i.STENCIL_TEST))},setMask:function(Ot){J!==Ot&&!k&&(i.stencilMask(Ot),J=Ot)},setFunc:function(Ot,Me,Zt){(rt!==Ot||Mt!==Me||At!==Zt)&&(i.stencilFunc(Ot,Me,Zt),rt=Ot,Mt=Me,At=Zt)},setOp:function(Ot,Me,Zt){(Ct!==Ot||Ut!==Me||Pt!==Zt)&&(i.stencilOp(Ot,Me,Zt),Ct=Ot,Ut=Me,Pt=Zt)},setLocked:function(Ot){k=Ot},setClear:function(Ot){V!==Ot&&(i.clearStencil(Ot),V=Ot)},reset:function(){k=!1,J=null,rt=null,Mt=null,At=null,Ct=null,Ut=null,Pt=null,V=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,u={},m={},p={},f=new WeakMap,v=[],E=null,_=!1,g=null,w=null,D=null,R=null,G=null,F=null,b=null,I=new Ie(0,0,0),et=0,X=!1,tt=null,d=null,dt=null,A=null,H=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,Nt=0,gt=i.getParameter(i.VERSION);gt.indexOf("WebGL")!==-1?(Nt=parseFloat(/^WebGL (\d)/.exec(gt)[1]),Y=Nt>=1):gt.indexOf("OpenGL ES")!==-1&&(Nt=parseFloat(/^OpenGL ES (\d)/.exec(gt)[1]),Y=Nt>=2);let vt=null,bt={},oe=i.getParameter(i.SCISSOR_BOX),_e=i.getParameter(i.VIEWPORT),yt=new xn().fromArray(oe),Kt=new xn().fromArray(_e);function le(k,J,rt,Mt){let At=new Uint8Array(4),Ct=i.createTexture();i.bindTexture(k,Ct),i.texParameteri(k,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(k,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ut=0;Ut<rt;Ut++)k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,Mt,0,i.RGBA,i.UNSIGNED_BYTE,At):i.texImage2D(J+Ut,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,At);return Ct}let ye={};ye[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),ye[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ye[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),jt(i.DEPTH_TEST),a.setFunc(na),ne(!1),Yt(Vu),jt(i.CULL_FACE),zt(br);function jt(k){u[k]!==!0&&(i.enable(k),u[k]=!0)}function de(k){u[k]!==!1&&(i.disable(k),u[k]=!1)}function pn(k,J){return p[k]!==J?(i.bindFramebuffer(k,J),p[k]=J,k===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=J),k===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=J),!0):!1}function ve(k,J){let rt=v,Mt=!1;if(k){rt=f.get(J),rt===void 0&&(rt=[],f.set(J,rt));let At=k.textures;if(rt.length!==At.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let Ct=0,Ut=At.length;Ct<Ut;Ct++)rt[Ct]=i.COLOR_ATTACHMENT0+Ct;rt.length=At.length,Mt=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Mt=!0);Mt&&i.drawBuffers(rt)}function De(k){return E!==k?(i.useProgram(k),E=k,!0):!1}let Ge={[Sr]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[up]:i.FUNC_REVERSE_SUBTRACT};Ge[fp]=i.MIN,Ge[dp]=i.MAX;let Tt={[pp]:i.ZERO,[mp]:i.ONE,[gp]:i.SRC_COLOR,[Yu]:i.SRC_ALPHA,[bp]:i.SRC_ALPHA_SATURATE,[yp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[xp]:i.ONE_MINUS_SRC_COLOR,[Zu]:i.ONE_MINUS_SRC_ALPHA,[Mp]:i.ONE_MINUS_DST_COLOR,[vp]:i.ONE_MINUS_DST_ALPHA,[Sp]:i.CONSTANT_COLOR,[wp]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Tp]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(k,J,rt,Mt,At,Ct,Ut,Pt,V,Ot){if(k===br){_===!0&&(de(i.BLEND),_=!1);return}if(_===!1&&(jt(i.BLEND),_=!0),k!==cp){if(k!==g||Ot!==X){if((w!==Sr||G!==Sr)&&(i.blendEquation(i.FUNC_ADD),w=Sr,G=Sr),Ot)switch(k){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFunc(i.ONE,i.ONE);break;case Xu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case qu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ee("WebGLState: Invalid blending: ",k);break}else switch(k){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Xu:Ee("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case qu:Ee("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ee("WebGLState: Invalid blending: ",k);break}D=null,R=null,F=null,b=null,I.set(0,0,0),et=0,g=k,X=Ot}return}At=At||J,Ct=Ct||rt,Ut=Ut||Mt,(J!==w||At!==G)&&(i.blendEquationSeparate(Ge[J],Ge[At]),w=J,G=At),(rt!==D||Mt!==R||Ct!==F||Ut!==b)&&(i.blendFuncSeparate(Tt[rt],Tt[Mt],Tt[Ct],Tt[Ut]),D=rt,R=Mt,F=Ct,b=Ut),(Pt.equals(I)===!1||V!==et)&&(i.blendColor(Pt.r,Pt.g,Pt.b,V),I.copy(Pt),et=V),g=k,X=!1}function Ht(k,J){k.side===$n?de(i.CULL_FACE):jt(i.CULL_FACE);let rt=k.side===Jn;J&&(rt=!rt),ne(rt),k.blending===ya&&k.transparent===!1?zt(br):zt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),a.setFunc(k.depthFunc),a.setTest(k.depthTest),a.setMask(k.depthWrite),r.setMask(k.colorWrite);let Mt=k.stencilWrite;o.setTest(Mt),Mt&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),fe(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?jt(i.SAMPLE_ALPHA_TO_COVERAGE):de(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(k){tt!==k&&(k?i.frontFace(i.CW):i.frontFace(i.CCW),tt=k)}function Yt(k){k!==ap?(jt(i.CULL_FACE),k!==d&&(k===Vu?i.cullFace(i.BACK):k===op?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):de(i.CULL_FACE),d=k}function Pe(k){k!==dt&&(Y&&i.lineWidth(k),dt=k)}function fe(k,J,rt){k?(jt(i.POLYGON_OFFSET_FILL),(A!==J||H!==rt)&&(A=J,H=rt,a.getReversed()&&(J=-J,rt=-rt),i.polygonOffset(J,rt))):de(i.POLYGON_OFFSET_FILL)}function He(k){k?jt(i.SCISSOR_TEST):de(i.SCISSOR_TEST)}function $e(k){k===void 0&&(k=i.TEXTURE0+Z-1),vt!==k&&(i.activeTexture(k),vt=k)}function Qe(k,J,rt){rt===void 0&&(vt===null?rt=i.TEXTURE0+Z-1:rt=vt);let Mt=bt[rt];Mt===void 0&&(Mt={type:void 0,texture:void 0},bt[rt]=Mt),(Mt.type!==k||Mt.texture!==J)&&(vt!==rt&&(i.activeTexture(rt),vt=rt),i.bindTexture(k,J||ye[k]),Mt.type=k,Mt.texture=J)}function j(){let k=bt[vt];k!==void 0&&k.type!==void 0&&(i.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function wn(){try{i.compressedTexImage2D(...arguments)}catch(k){Ee("WebGLState:",k)}}function me(){try{i.compressedTexImage3D(...arguments)}catch(k){Ee("WebGLState:",k)}}function Ae(){try{i.texSubImage2D(...arguments)}catch(k){Ee("WebGLState:",k)}}function Gt(){try{i.texSubImage3D(...arguments)}catch(k){Ee("WebGLState:",k)}}function Ne(){try{i.compressedTexSubImage2D(...arguments)}catch(k){Ee("WebGLState:",k)}}function ge(){try{i.compressedTexSubImage3D(...arguments)}catch(k){Ee("WebGLState:",k)}}function be(){try{i.texStorage2D(...arguments)}catch(k){Ee("WebGLState:",k)}}function B(){try{i.texStorage3D(...arguments)}catch(k){Ee("WebGLState:",k)}}function S(){try{i.texImage2D(...arguments)}catch(k){Ee("WebGLState:",k)}}function at(){try{i.texImage3D(...arguments)}catch(k){Ee("WebGLState:",k)}}function Dt(k){return m[k]!==void 0?m[k]:i.getParameter(k)}function M(k,J){m[k]!==J&&(i.pixelStorei(k,J),m[k]=J)}function O(k){yt.equals(k)===!1&&(i.scissor(k.x,k.y,k.z,k.w),yt.copy(k))}function U(k){Kt.equals(k)===!1&&(i.viewport(k.x,k.y,k.z,k.w),Kt.copy(k))}function z(k,J){let rt=c.get(J);rt===void 0&&(rt=new WeakMap,c.set(J,rt));let Mt=rt.get(k);Mt===void 0&&(Mt=i.getUniformBlockIndex(J,k.name),i.uniformBlockBinding(J,Mt,Mt),rt.set(k,Mt))}function $(k,J,rt){let At=c.get(J).get(k);l[At]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,At,rt),l[At]=rt)}function ht(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},m={},vt=null,bt={},p={},l={},f=new WeakMap,v=[],E=null,_=!1,g=null,w=null,D=null,R=null,G=null,F=null,b=null,I=new Ie(0,0,0),et=0,X=!1,tt=null,d=null,dt=null,A=null,H=null,yt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:jt,disable:de,bindFramebuffer:pn,drawBuffers:ve,useProgram:De,setBlending:zt,setMaterial:Ht,setFlipSided:ne,setCullFace:Yt,setLineWidth:Pe,setPolygonOffset:fe,setScissorTest:He,activeTexture:$e,bindTexture:Qe,unbindTexture:j,compressedTexImage2D:wn,compressedTexImage3D:me,texImage2D:S,texImage3D:at,pixelStorei:M,getParameter:Dt,updateUBOMapping:z,uniformBlockBinding:$,texStorage2D:be,texStorage3D:B,texSubImage2D:Ae,texSubImage3D:Gt,compressedTexSubImage2D:Ne,compressedTexSubImage3D:ge,scissor:O,viewport:U,reset:ht}}function ey(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ft,u=new WeakMap,m=new Set,p,f=new WeakMap,v=new Set,E=new FinalizationRegistry(B=>v.delete(B)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(B,S){return _?new OffscreenCanvas(B,S):no("canvas")}function w(B,S,at){let Dt=1,M=be(B);if((M.width>at||M.height>at)&&(Dt=at/Math.max(M.width,M.height)),Dt<1)if(typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&B instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&B instanceof ImageBitmap||typeof VideoFrame<"u"&&B instanceof VideoFrame){let O=Math.floor(Dt*M.width),U=Math.floor(Dt*M.height);p===void 0&&(p=g(O,U));let z=S?g(O,U):p;return z.width=O,z.height=U,z.getContext("2d").drawImage(B,0,0,O,U),Te("WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+O+"x"+U+")."),z}else return"data"in B&&Te("WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),B;return B}function D(B){return B.generateMipmaps}function R(B){i.generateMipmap(B)}function G(B){return B.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:B.isWebGL3DRenderTarget?i.TEXTURE_3D:B.isWebGLArrayRenderTarget||B.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function F(B,S,at,Dt,M,O=!1){if(B!==null){if(i[B]!==void 0)return i[B];Te("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+B+"'")}let U;Dt&&(U=t.get("EXT_texture_norm16"),U||Te("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=S;if(S===i.RED&&(at===i.FLOAT&&(z=i.R32F),at===i.HALF_FLOAT&&(z=i.R16F),at===i.UNSIGNED_BYTE&&(z=i.R8),at===i.UNSIGNED_SHORT&&U&&(z=U.R16_EXT),at===i.SHORT&&U&&(z=U.R16_SNORM_EXT)),S===i.RED_INTEGER&&(at===i.UNSIGNED_BYTE&&(z=i.R8UI),at===i.UNSIGNED_SHORT&&(z=i.R16UI),at===i.UNSIGNED_INT&&(z=i.R32UI),at===i.BYTE&&(z=i.R8I),at===i.SHORT&&(z=i.R16I),at===i.INT&&(z=i.R32I)),S===i.RG&&(at===i.FLOAT&&(z=i.RG32F),at===i.HALF_FLOAT&&(z=i.RG16F),at===i.UNSIGNED_BYTE&&(z=i.RG8),at===i.UNSIGNED_SHORT&&U&&(z=U.RG16_EXT),at===i.SHORT&&U&&(z=U.RG16_SNORM_EXT)),S===i.RG_INTEGER&&(at===i.UNSIGNED_BYTE&&(z=i.RG8UI),at===i.UNSIGNED_SHORT&&(z=i.RG16UI),at===i.UNSIGNED_INT&&(z=i.RG32UI),at===i.BYTE&&(z=i.RG8I),at===i.SHORT&&(z=i.RG16I),at===i.INT&&(z=i.RG32I)),S===i.RGB_INTEGER&&(at===i.UNSIGNED_BYTE&&(z=i.RGB8UI),at===i.UNSIGNED_SHORT&&(z=i.RGB16UI),at===i.UNSIGNED_INT&&(z=i.RGB32UI),at===i.BYTE&&(z=i.RGB8I),at===i.SHORT&&(z=i.RGB16I),at===i.INT&&(z=i.RGB32I)),S===i.RGBA_INTEGER&&(at===i.UNSIGNED_BYTE&&(z=i.RGBA8UI),at===i.UNSIGNED_SHORT&&(z=i.RGBA16UI),at===i.UNSIGNED_INT&&(z=i.RGBA32UI),at===i.BYTE&&(z=i.RGBA8I),at===i.SHORT&&(z=i.RGBA16I),at===i.INT&&(z=i.RGBA32I)),S===i.RGB&&(at===i.UNSIGNED_SHORT&&U&&(z=U.RGB16_EXT),at===i.SHORT&&U&&(z=U.RGB16_SNORM_EXT),at===i.UNSIGNED_INT_5_9_9_9_REV&&(z=i.RGB9_E5),at===i.UNSIGNED_INT_10F_11F_11F_REV&&(z=i.R11F_G11F_B10F)),S===i.RGBA){let $=O?eo:en.getTransfer(M);at===i.FLOAT&&(z=i.RGBA32F),at===i.HALF_FLOAT&&(z=i.RGBA16F),at===i.UNSIGNED_BYTE&&(z=$===un?i.SRGB8_ALPHA8:i.RGBA8),at===i.UNSIGNED_SHORT&&U&&(z=U.RGBA16_EXT),at===i.SHORT&&U&&(z=U.RGBA16_SNORM_EXT),at===i.UNSIGNED_SHORT_4_4_4_4&&(z=i.RGBA4),at===i.UNSIGNED_SHORT_5_5_5_1&&(z=i.RGB5_A1)}return(z===i.R16F||z===i.R32F||z===i.RG16F||z===i.RG32F||z===i.RGBA16F||z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),z}function b(B,S){let at;return B?S===null||S===ki||S===Er?at=i.DEPTH24_STENCIL8:S===Pi?at=i.DEPTH32F_STENCIL8:S===Sa&&(at=i.DEPTH24_STENCIL8,Te("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===ki||S===Er?at=i.DEPTH_COMPONENT24:S===Pi?at=i.DEPTH_COMPONENT32F:S===Sa&&(at=i.DEPTH_COMPONENT16),at}function I(B,S){return D(B)===!0||B.isFramebufferTexture&&B.minFilter!==Gn&&B.minFilter!==ri?Math.log2(Math.max(S.width,S.height))+1:B.mipmaps.length>0?B.mipmaps.length:B.isCompressedTexture&&Array.isArray(B.image)?S.mipmaps.length:1}function et(B){let S=new WeakRef(B);n.get(B).__ref=S,v.add(S),E.register(B,S,S)}function X(B){let S=n.get(B).__ref;S!==void 0&&(v.delete(S),E.unregister(S))}function tt(B){dt(B.target)}function d(B){A(B.target)}function dt(B){B.removeEventListener("dispose",tt),X(B),Z(B),B.isVideoTexture&&u.delete(B),B.isHTMLTexture&&m.delete(B)}function A(B){B.removeEventListener("dispose",d),X(B),Nt(B)}function H(){for(let B of v){let S=B.deref();S!==void 0&&(S.isRenderTarget===!0?A(S):dt(S))}v.clear(),m.clear()}function Z(B){let S=n.get(B);if(S.__webglInit===void 0)return;let at=B.source,Dt=f.get(at);if(Dt){let M=Dt[S.__cacheKey];M.usedTimes--,M.usedTimes===0&&Y(B),Object.keys(Dt).length===0&&f.delete(at)}n.remove(B)}function Y(B){let S=n.get(B);i.deleteTexture(S.__webglTexture);let at=B.source,Dt=f.get(at);delete Dt[S.__cacheKey],a.memory.textures--}function Nt(B){let S=n.get(B);S.__depthDisposeCallback&&S.__depthDisposeCallback();let at=B.depthTexture;if(at&&at.renderTarget===B&&dt(at),B.isWebGLCubeRenderTarget)for(let M=0;M<6;M++){if(Array.isArray(S.__webglFramebuffer[M]))for(let O=0;O<S.__webglFramebuffer[M].length;O++)i.deleteFramebuffer(S.__webglFramebuffer[M][O]);else i.deleteFramebuffer(S.__webglFramebuffer[M]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[M])}else{if(Array.isArray(S.__webglFramebuffer))for(let M=0;M<S.__webglFramebuffer.length;M++)i.deleteFramebuffer(S.__webglFramebuffer[M]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let M=0;M<S.__webglColorRenderbuffer.length;M++)S.__webglColorRenderbuffer[M]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[M]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Dt=B.textures;for(let M=0,O=Dt.length;M<O;M++){let U=n.get(Dt[M]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(Dt[M])}n.remove(B)}let gt=0;function vt(){gt=0}function bt(){return gt}function oe(B){gt=B}function _e(){let B=gt;return B>=s.maxTextures&&Te("WebGLTextures: Trying to use "+(B+1)+" texture units while this GPU supports only "+s.maxTextures),gt+=1,B}function yt(B){let S=[];return S.push(B.wrapS),S.push(B.wrapT),S.push(B.wrapR||0),S.push(B.magFilter),S.push(B.minFilter),S.push(B.anisotropy),S.push(B.internalFormat),S.push(B.format),S.push(B.type),S.push(B.generateMipmaps),S.push(B.mipmapsAutoUpdate),S.push(B.premultiplyAlpha),S.push(B.flipY),S.push(B.unpackAlignment),S.push(B.colorSpace),S.join()}function Kt(B,S){let at=n.get(B);if(B.isVideoTexture&&Ne(B),B.isRenderTargetTexture===!1&&B.isExternalTexture!==!0&&B.version>0&&at.__version!==B.version){let Dt=B.image;if(Dt===null)Te("WebGLRenderer: Texture marked for update but no image data found.");else if(Dt.complete===!1)Te("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(at,B,S);return}}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,at.__webglTexture,i.TEXTURE0+S)}function le(B,S){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){Ht(at,B,S);return}else B.isExternalTexture&&(at.__webglTexture=B.sourceTexture?B.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,at.__webglTexture,i.TEXTURE0+S)}function ye(B,S){let at=n.get(B);if(B.isRenderTargetTexture===!1&&B.version>0&&at.__version!==B.version){Ht(at,B,S);return}e.bindTexture(i.TEXTURE_3D,at.__webglTexture,i.TEXTURE0+S)}function jt(B,S){let at=n.get(B);if(B.version>0&&at.__version!==B.version){ne(at,B,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture,i.TEXTURE0+S)}let de={[_r]:i.REPEAT,[Ji]:i.CLAMP_TO_EDGE,[ec]:i.MIRRORED_REPEAT},pn={[Gn]:i.NEAREST,[Cp]:i.NEAREST_MIPMAP_NEAREST,[Uo]:i.NEAREST_MIPMAP_LINEAR,[ri]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[Ms]:i.LINEAR_MIPMAP_LINEAR},ve={[Dp]:i.NEVER,[uf]:i.ALWAYS,[Np]:i.LESS,[cf]:i.LEQUAL,[Up]:i.EQUAL,[hf]:i.GEQUAL,[Fp]:i.GREATER,[Op]:i.NOTEQUAL};function De(B,S){if(S.type===Pi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ri||S.magFilter===Pc||S.magFilter===Uo||S.magFilter===Ms||S.minFilter===ri||S.minFilter===Pc||S.minFilter===Uo||S.minFilter===Ms)&&Te("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(B,i.TEXTURE_WRAP_S,de[S.wrapS]),i.texParameteri(B,i.TEXTURE_WRAP_T,de[S.wrapT]),(B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY)&&i.texParameteri(B,i.TEXTURE_WRAP_R,de[S.wrapR]),i.texParameteri(B,i.TEXTURE_MAG_FILTER,pn[S.magFilter]),i.texParameteri(B,i.TEXTURE_MIN_FILTER,pn[S.minFilter]),S.compareFunction&&(i.texParameteri(B,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(B,i.TEXTURE_COMPARE_FUNC,ve[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Gn||S.minFilter!==Uo&&S.minFilter!==Ms||S.type===Pi&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){let at=t.get("EXT_texture_filter_anisotropic");i.texParameterf(B,at.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Ge(B,S){let at=!1;B.__webglInit===void 0&&(B.__webglInit=!0,S.addEventListener("dispose",tt),et(S));let Dt=S.source,M=f.get(Dt);M===void 0&&(M={},f.set(Dt,M));let O=yt(S);if(O!==B.__cacheKey){M[O]===void 0&&(M[O]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,at=!0),M[O].usedTimes++;let U=M[B.__cacheKey];U!==void 0&&(M[B.__cacheKey].usedTimes--,U.usedTimes===0&&Y(S)),B.__cacheKey=O,B.__webglTexture=M[O].texture}return at}function Tt(B,S,at){return Math.floor(Math.floor(B/at)/S)}function zt(B,S,at,Dt){let O=B.updateRanges;if(O.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,S.width,S.height,at,Dt,S.data);else{O.sort((k,J)=>k.start-J.start);let U=0;for(let k=1;k<O.length;k++){let J=O[U],rt=O[k],Mt=J.start+J.count,At=Tt(rt.start,S.width,4),Ct=Tt(J.start,S.width,4);rt.start<=Mt+1&&At===Ct&&Tt(rt.start+rt.count-1,S.width,4)===At?J.count=Math.max(J.count,rt.start+rt.count-J.start):(++U,O[U]=rt)}O.length=U+1;let z=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ht=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,S.width);for(let k=0,J=O.length;k<J;k++){let rt=O[k],Mt=Math.floor(rt.start/4),At=Math.ceil(rt.count/4),Ct=Mt%S.width,Ut=Math.floor(Mt/S.width),Pt=At,V=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ut),e.texSubImage2D(i.TEXTURE_2D,0,Ct,Ut,Pt,V,at,Dt,S.data)}B.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,z),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ht)}}function Ht(B,S,at){let Dt=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Dt=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Dt=i.TEXTURE_3D);let M=Ge(B,S),O=S.source;e.bindTexture(Dt,B.__webglTexture,i.TEXTURE0+at);let U=n.get(O);if(O.version!==U.__version||M===!0){if(e.activeTexture(i.TEXTURE0+at),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let V=en.getPrimaries(en.workingColorSpace),Ot=S.colorSpace===Ss?null:en.getPrimaries(S.colorSpace),Me=S.colorSpace===Ss||V===Ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me)}e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment);let $=w(S.image,!1,s.maxTextureSize);$=ge(S,$);let ht=r.convert(S.format,S.colorSpace),k=r.convert(S.type),J=F(S.internalFormat,ht,k,S.normalized,S.colorSpace,S.isVideoTexture);De(Dt,S);let rt,Mt=S.mipmaps,At=S.isVideoTexture!==!0,Ct=U.__version===void 0||M===!0,Ut=O.dataReady,Pt=I(S,$);if(S.isDepthTexture)J=b(S.format===bs,S.type),Ct&&(At?e.texStorage2D(i.TEXTURE_2D,1,J,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ht,k,null));else if(S.isDataTexture)if(Mt.length>0){At&&Ct&&e.texStorage2D(i.TEXTURE_2D,Pt,J,Mt[0].width,Mt[0].height);for(let V=0,Ot=Mt.length;V<Ot;V++)rt=Mt[V],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,rt.width,rt.height,ht,k,rt.data):e.texImage2D(i.TEXTURE_2D,V,J,rt.width,rt.height,0,ht,k,rt.data);S.generateMipmaps=!1}else At?(Ct&&e.texStorage2D(i.TEXTURE_2D,Pt,J,$.width,$.height),Ut&&zt(S,$,ht,k)):e.texImage2D(i.TEXTURE_2D,0,J,$.width,$.height,0,ht,k,$.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){At&&Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,J,Mt[0].width,Mt[0].height,$.depth);for(let V=0,Ot=Mt.length;V<Ot;V++)if(rt=Mt[V],S.format!==Gi)if(ht!==null)if(At){if(Ut)if(S.layerUpdates.size>0){let Me=_f(rt.width,rt.height,S.format,S.type);for(let Zt of S.layerUpdates){let Xe=rt.data.subarray(Zt*Me/rt.data.BYTES_PER_ELEMENT,(Zt+1)*Me/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,Zt,rt.width,rt.height,1,ht,Xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,rt.width,rt.height,$.depth,ht,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,J,rt.width,rt.height,$.depth,0,rt.data,0,0);else Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Ut&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,rt.width,rt.height,$.depth,ht,k,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,V,J,rt.width,rt.height,$.depth,0,ht,k,rt.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{At&&Ct&&e.texStorage2D(i.TEXTURE_2D,Pt,J,Mt[0].width,Mt[0].height);for(let V=0,Ot=Mt.length;V<Ot;V++)rt=Mt[V],S.format!==Gi?ht!==null?At?Ut&&e.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,rt.width,rt.height,ht,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,V,J,rt.width,rt.height,0,rt.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Ut&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,rt.width,rt.height,ht,k,rt.data):e.texImage2D(i.TEXTURE_2D,V,J,rt.width,rt.height,0,ht,k,rt.data)}else if(S.isDataArrayTexture)if(At){if(Ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Pt,J,$.width,$.height,$.depth),Ut)if(S.layerUpdates.size>0){let V=_f($.width,$.height,S.format,S.type);for(let Ot of S.layerUpdates){let Me=$.data.subarray(Ot*V/$.data.BYTES_PER_ELEMENT,(Ot+1)*V/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ot,$.width,$.height,1,ht,k,Me)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ht,k,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,J,$.width,$.height,$.depth,0,ht,k,$.data);else if(S.isData3DTexture)At?(Ct&&e.texStorage3D(i.TEXTURE_3D,Pt,J,$.width,$.height,$.depth),Ut&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ht,k,$.data)):e.texImage3D(i.TEXTURE_3D,0,J,$.width,$.height,$.depth,0,ht,k,$.data);else if(S.isFramebufferTexture){if(Ct)if(At)e.texStorage2D(i.TEXTURE_2D,Pt,J,$.width,$.height);else{let V=$.width,Ot=$.height;for(let Me=0;Me<Pt;Me++)e.texImage2D(i.TEXTURE_2D,Me,J,V,Ot,0,ht,k,null),V>>=1,Ot>>=1}}else if(S.isHTMLTexture){if("texElementImage2D"in i){let V=i.canvas;if(V.hasAttribute("layoutsubtree")||V.setAttribute("layoutsubtree","true"),$.parentNode!==V){V.appendChild($),m.add(S),V.onpaint=Ot=>{let Me=Ot.changedElements;for(let Zt of m)Me.includes(Zt.image)&&(Zt.needsUpdate=!0)},V.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let Me=i.RGBA,Zt=i.RGBA,Xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Me,Zt,Xe,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Mt.length>0){if(At&&Ct){let V=be(Mt[0]);e.texStorage2D(i.TEXTURE_2D,Pt,J,V.width,V.height)}for(let V=0,Ot=Mt.length;V<Ot;V++)rt=Mt[V],At?Ut&&e.texSubImage2D(i.TEXTURE_2D,V,0,0,ht,k,rt):e.texImage2D(i.TEXTURE_2D,V,J,ht,k,rt);S.generateMipmaps=!1}else if(At){if(Ct){let V=be($);e.texStorage2D(i.TEXTURE_2D,Pt,J,V.width,V.height)}Ut&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,k,$)}else e.texImage2D(i.TEXTURE_2D,0,J,ht,k,$);D(S)&&S.mipmapsAutoUpdate===!0&&R(Dt),U.__version=O.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function ne(B,S,at){if(S.image.length!==6)return;let Dt=Ge(B,S),M=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+at);let O=n.get(M);if(M.version!==O.__version||Dt===!0){e.activeTexture(i.TEXTURE0+at);let U=en.getPrimaries(en.workingColorSpace),z=S.colorSpace===Ss?null:en.getPrimaries(S.colorSpace),$=S.colorSpace===Ss||U===z?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ht=S.isCompressedTexture||S.image[0].isCompressedTexture,k=S.image[0]&&S.image[0].isDataTexture,J=[];for(let Zt=0;Zt<6;Zt++)!ht&&!k?J[Zt]=w(S.image[Zt],!0,s.maxCubemapSize):J[Zt]=k?S.image[Zt].image:S.image[Zt],J[Zt]=ge(S,J[Zt]);let rt=J[0],Mt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Ct=F(S.internalFormat,Mt,At,S.normalized,S.colorSpace),Ut=S.isVideoTexture!==!0,Pt=O.__version===void 0||Dt===!0,V=M.dataReady,Ot=I(S,rt);De(i.TEXTURE_CUBE_MAP,S);let Me;if(S.isDepthTexture){if(Ct=b(S.format===bs,S.type),Pt)if(Ut)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ct,rt.width,rt.height);else for(let Zt=0;Zt<6;Zt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ct,rt.width,rt.height,0,Mt,At,null)}else if(ht){Ut&&Pt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Ct,rt.width,rt.height);for(let Zt=0;Zt<6;Zt++){Me=J[Zt].mipmaps;for(let Xe=0;Xe<Me.length;Xe++){let mn=Me[Xe];S.format!==Gi?Mt!==null?Ut?V&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe,0,0,mn.width,mn.height,Mt,mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe,Ct,mn.width,mn.height,0,mn.data):Te("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe,0,0,mn.width,mn.height,Mt,At,mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe,Ct,mn.width,mn.height,0,Mt,At,mn.data)}}}else{if(Me=S.mipmaps,Ut&&Pt){Me.length>0&&Ot++;let Zt=be(J[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Ot,Ct,Zt.width,Zt.height)}for(let Zt=0;Zt<6;Zt++)if(k){Ut?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,J[Zt].width,J[Zt].height,Mt,At,J[Zt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ct,J[Zt].width,J[Zt].height,0,Mt,At,J[Zt].data);for(let Xe=0;Xe<Me.length;Xe++){let In=Me[Xe].image[Zt].image;Ut?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe+1,0,0,In.width,In.height,Mt,At,In.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe+1,Ct,In.width,In.height,0,Mt,At,In.data)}}else{Ut?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,0,0,Mt,At,J[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,0,Ct,Mt,At,J[Zt]);for(let Xe=0;Xe<Me.length;Xe++){let mn=Me[Xe];Ut?V&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe+1,0,0,Mt,At,mn.image[Zt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Zt,Xe+1,Ct,Mt,At,mn.image[Zt])}}}D(S)&&S.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),O.__version=M.version,S.onUpdate&&S.onUpdate(S)}B.__version=S.version}function Yt(B,S,at,Dt,M,O){let U=r.convert(at.format,at.colorSpace),z=r.convert(at.type),$=F(at.internalFormat,U,z,at.normalized,at.colorSpace),ht=n.get(S),k=n.get(at);if(k.__renderTarget=S,!ht.__hasExternalTextures){let J=Math.max(1,S.width>>O),rt=Math.max(1,S.height>>O);M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY?e.texImage3D(M,O,$,J,rt,S.depth,0,U,z,null):e.texImage2D(M,O,$,J,rt,0,U,z,null)}e.bindFramebuffer(i.FRAMEBUFFER,B),Gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Dt,M,k.__webglTexture,0,Ae(S)):(M===i.TEXTURE_2D||M>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&M<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Dt,M,k.__webglTexture,O),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pe(B,S,at){if(i.bindRenderbuffer(i.RENDERBUFFER,B),S.depthBuffer){let Dt=S.depthTexture,M=Dt&&Dt.isDepthTexture?Dt.type:null,O=b(S.stencilBuffer,M),U=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),O,S.width,S.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),O,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,O,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,B)}else{let Dt=S.textures;for(let M=0;M<Dt.length;M++){let O=Dt[M],U=r.convert(O.format,O.colorSpace),z=r.convert(O.type),$=F(O.internalFormat,U,z,O.normalized,O.colorSpace);Gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ae(S),$,S.width,S.height):at?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ae(S),$,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,$,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(B,S,at){let Dt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,B),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let M=n.get(S.depthTexture);M.__renderTarget=S;let O=Dt?S.depthTexture.image[0]:S.depthTexture.image;(!M.__webglTexture||O.width!==S.width||O.height!==S.height)&&(O.width=S.width,O.height=S.height,S.depthTexture.needsUpdate=!0),Dt?jt(S.depthTexture,0):Kt(S.depthTexture,0);let U=M.__webglTexture,z=Ae(S),$=Dt?i.TEXTURE_CUBE_MAP_POSITIVE_X+at:i.TEXTURE_2D,ht=S.depthTexture.format===bs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(S.depthTexture.format===_s)Gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,$,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,$,U,0);else if(S.depthTexture.format===bs)Gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ht,$,U,0,z):i.framebufferTexture2D(i.FRAMEBUFFER,ht,$,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function He(B){let S=n.get(B),at=B.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==B.depthTexture){let Dt=B.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Dt){let M=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Dt.removeEventListener("dispose",M)};Dt.addEventListener("dispose",M),S.__depthDisposeCallback=M}S.__boundDepthTexture=Dt}if(B.depthTexture&&!S.__autoAllocateDepthBuffer)if(at)for(let Dt=0;Dt<6;Dt++)fe(S.__webglFramebuffer[Dt],B,Dt);else B.texture.mipmaps.length>0?fe(S.__webglFramebuffer[0],B,0):fe(S.__webglFramebuffer,B,0);else if(at){S.__webglDepthbuffer=[];for(let Dt=0;Dt<6;Dt++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Dt]),S.__webglDepthbuffer[Dt]===void 0)S.__webglDepthbuffer[Dt]=i.createRenderbuffer(),Pe(S.__webglDepthbuffer[Dt],B,!1);else{let M=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer[Dt];i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,O)}}else if(B.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),Pe(S.__webglDepthbuffer,B,!1);else{let M=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,O=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,O),i.framebufferRenderbuffer(i.FRAMEBUFFER,M,i.RENDERBUFFER,O)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function $e(B,S,at){let Dt=n.get(B);S!==void 0&&Yt(Dt.__webglFramebuffer,B,B.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),at!==void 0&&He(B)}function Qe(B){let S=B.texture,at=n.get(B),Dt=n.get(S);B.addEventListener("dispose",d),et(B);let M=B.textures,O=B.isWebGLCubeRenderTarget===!0,U=M.length>1;if(U||(Dt.__webglTexture===void 0&&(Dt.__webglTexture=i.createTexture()),Dt.__version=S.version,a.memory.textures++),O){at.__webglFramebuffer=[];for(let z=0;z<6;z++)if(S.mipmaps.length>0){at.__webglFramebuffer[z]=[];for(let $=0;$<S.mipmaps.length;$++)at.__webglFramebuffer[z][$]=i.createFramebuffer()}else at.__webglFramebuffer[z]=i.createFramebuffer()}else{if(S.mipmaps.length>0){at.__webglFramebuffer=[];for(let z=0;z<S.mipmaps.length;z++)at.__webglFramebuffer[z]=i.createFramebuffer()}else at.__webglFramebuffer=i.createFramebuffer();if(U)for(let z=0,$=M.length;z<$;z++){let ht=n.get(M[z]);ht.__webglTexture===void 0&&(ht.__webglTexture=i.createTexture(),a.memory.textures++)}if(B.samples>0&&Gt(B)===!1){at.__webglMultisampledFramebuffer=i.createFramebuffer(),at.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,at.__webglMultisampledFramebuffer);for(let z=0;z<M.length;z++){let $=M[z];at.__webglColorRenderbuffer[z]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,at.__webglColorRenderbuffer[z]);let ht=r.convert($.format,$.colorSpace),k=r.convert($.type),J=F($.internalFormat,ht,k,$.normalized,$.colorSpace,B.isXRRenderTarget===!0),rt=Ae(B);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,J,B.width,B.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+z,i.RENDERBUFFER,at.__webglColorRenderbuffer[z])}i.bindRenderbuffer(i.RENDERBUFFER,null),B.depthBuffer&&(at.__webglDepthRenderbuffer=i.createRenderbuffer(),Pe(at.__webglDepthRenderbuffer,B,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(O){e.bindTexture(i.TEXTURE_CUBE_MAP,Dt.__webglTexture),De(i.TEXTURE_CUBE_MAP,S);for(let z=0;z<6;z++)if(S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Yt(at.__webglFramebuffer[z][$],B,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,$);else Yt(at.__webglFramebuffer[z],B,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);D(S)?R(i.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(U){for(let z=0,$=M.length;z<$;z++){let ht=M[z],k=n.get(ht),J=i.TEXTURE_2D;(B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(J=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,k.__webglTexture),De(J,ht),Yt(at.__webglFramebuffer,B,ht,i.COLOR_ATTACHMENT0+z,J,0),D(ht)&&R(J)}e.unbindTexture()}else{let z=i.TEXTURE_2D;if((B.isWebGL3DRenderTarget||B.isWebGLArrayRenderTarget)&&(z=B.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(z,Dt.__webglTexture),De(z,S),S.mipmaps.length>0)for(let $=0;$<S.mipmaps.length;$++)Yt(at.__webglFramebuffer[$],B,S,i.COLOR_ATTACHMENT0,z,$);else Yt(at.__webglFramebuffer,B,S,i.COLOR_ATTACHMENT0,z,0);D(S)?R(z):S.mipmaps.length>0&&i.texParameteri(z,i.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}B.depthBuffer&&He(B)}function j(B){let S=B.textures;for(let at=0,Dt=S.length;at<Dt;at++){let M=S[at];if(D(M)&&M.mipmapsAutoUpdate===!0){let O=G(B),U=n.get(M).__webglTexture;e.bindTexture(O,U),R(O),e.unbindTexture()}}}let wn=[];function me(B){if(B.samples>0){if(Gt(B)===!1){let S=B.textures,at=B.width,Dt=B.height,M=i.COLOR_BUFFER_BIT,O=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(B),z=S.length>1;if(z)for(let ht=0;ht<S.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),B.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let ht=0;ht<S.length;ht++){if(B.resolveDepthBuffer&&(B.depthBuffer&&(M|=i.DEPTH_BUFFER_BIT),B.stencilBuffer&&B.resolveStencilBuffer&&(M|=i.STENCIL_BUFFER_BIT)),z){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[ht]);let k=n.get(S[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,k,0)}i.blitFramebuffer(0,0,at,Dt,0,0,at,Dt,M,i.NEAREST),l===!0&&(wn.length=0,wn.push(i.COLOR_ATTACHMENT0+ht),B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&wn.push(O),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,wn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),z)for(let ht=0;ht<S.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,U.__webglColorRenderbuffer[ht]);let k=n.get(S[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,k,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(B.depthBuffer&&B.storeMultisampledDepthBuffer===!1&&l){let S=B.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Ae(B){return Math.min(s.maxSamples,B.samples)}function Gt(B){let S=n.get(B);return B.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ne(B){let S=a.render.frame;u.get(B)!==S&&(u.set(B,S),B.update())}function ge(B,S){let at=B.colorSpace,Dt=B.format,M=B.type;return B.isCompressedTexture===!0||B.isVideoTexture===!0||at!==to&&at!==Ss&&(en.getTransfer(at)===un?(Dt!==Gi||M!==ci)&&Te("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ee("WebGLTextures: Unsupported texture color space:",at)),S}function be(B){return typeof HTMLImageElement<"u"&&B instanceof HTMLImageElement?(c.width=B.naturalWidth||B.width,c.height=B.naturalHeight||B.height):typeof VideoFrame<"u"&&B instanceof VideoFrame?(c.width=B.displayWidth,c.height=B.displayHeight):(c.width=B.width,c.height=B.height),c}this.allocateTextureUnit=_e,this.resetTextureUnits=vt,this.getTextureUnits=bt,this.setTextureUnits=oe,this.setTexture2D=Kt,this.setTexture2DArray=le,this.setTexture3D=ye,this.setTextureCube=jt,this.rebindTextures=$e,this.setupRenderTarget=Qe,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=Yt,this.useMultisampledRTT=Gt,this.dispose=H}function ny(i,t){function e(n,s=Ss){let r,a=en.getTransfer(s);if(n===ci)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===af)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===nf)return i.BYTE;if(n===sf)return i.SHORT;if(n===Sa)return i.UNSIGNED_SHORT;if(n===Ic)return i.INT;if(n===ki)return i.UNSIGNED_INT;if(n===Pi)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===of)return i.ALPHA;if(n===lf)return i.RGB;if(n===Gi)return i.RGBA;if(n===_s)return i.DEPTH_COMPONENT;if(n===bs)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Uc)return i.RED_INTEGER;if(n===Js)return i.RG;if(n===Fc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Fo||n===Oo||n===Bo||n===ko)if(a===un)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Bo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ko)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bc||n===kc||n===zc||n===Gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===zc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Vc||n===Wc||n===Xc||n===qc||n===zo||n===Yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Hc||n===Vc)return a===un?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Wc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Xc)return r.COMPRESSED_R11_EAC;if(n===qc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===zo)return r.COMPRESSED_RG11_EAC;if(n===Yc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Zc||n===Jc||n===$c||n===Kc||n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===$c)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===th)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eh)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nh)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ih)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===sh)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===rh)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ah)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===oh)return a===un?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lh||n===ch||n===hh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===lh)return a===un?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ch)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uh||n===fh||n===Go||n===dh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===uh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Go)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Af=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ts({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nn(new ys(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rf=class extends $i{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,m=null,p=null,f=null,v=null,E=typeof XRWebGLBinding<"u",_=new Af,g={},w=e.getContextAttributes(),D=null,R=null,G=[],F=[],b=new Ft,I=null,et=null,X=new Yn;X.viewport=new xn;let tt=new Yn;tt.viewport=new xn;let d=[X,tt],dt=new Ac,A=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new oa,G[yt]=Kt),Kt.getTargetRaySpace()},this.getControllerGrip=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new oa,G[yt]=Kt),Kt.getGripSpace()},this.getHand=function(yt){let Kt=G[yt];return Kt===void 0&&(Kt=new oa,G[yt]=Kt),Kt.getHandSpace()};function Z(yt){let Kt=F.indexOf(yt.inputSource);if(Kt===-1)return;let le=G[Kt];le!==void 0&&(le.update(yt.inputSource,yt.frame,c||a),le.dispatchEvent({type:yt.type,data:yt.inputSource}))}function Y(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",Y),s.removeEventListener("inputsourceschange",Nt);for(let yt=0;yt<G.length;yt++){let Kt=F[yt];Kt!==null&&(F[yt]=null,G[yt].disconnect(Kt))}A=null,H=null,_.reset();for(let yt in g)delete g[yt];if(t.setRenderTarget(D),f=null,p=null,m=null,s=null,R=null,_e.stop(),n.isPresenting=!1,t.setPixelRatio(I),t.setSize(b.width,b.height,!1),et!==null){let yt=et.camera;yt.fov=et.fov,yt.zoom=et.zoom,yt.updateProjectionMatrix(),et=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(yt){r=yt,n.isPresenting===!0&&Te("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(yt){o=yt,n.isPresenting===!0&&Te("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(yt){c=yt},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return m===null&&E&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(yt){if(s=yt,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",Y),s.addEventListener("inputsourceschange",Nt),w.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(b),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,ye=null,jt=null;w.depth&&(jt=w.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,le=w.stencil?bs:_s,ye=w.stencil?Er:ki);let de={colorFormat:e.RGBA8,depthFormat:jt,scaleFactor:r};m=this.getBinding(),p=m.createProjectionLayer(de),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),R=new oi(p.textureWidth,p.textureHeight,{format:Gi,type:ci,depthTexture:new vs(p.textureWidth,p.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:w.stencil,colorSpace:t.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let le={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,le),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),R=new oi(f.framebufferWidth,f.framebufferHeight,{format:Gi,type:ci,colorSpace:t.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),_e.setContext(s),_e.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Nt(yt){for(let Kt=0;Kt<yt.removed.length;Kt++){let le=yt.removed[Kt],ye=F.indexOf(le);ye>=0&&(F[ye]=null,G[ye].disconnect(le))}for(let Kt=0;Kt<yt.added.length;Kt++){let le=yt.added[Kt],ye=F.indexOf(le);if(ye===-1){for(let de=0;de<G.length;de++)if(de>=F.length){F.push(le),ye=de;break}else if(F[de]===null){F[de]=le,ye=de;break}if(ye===-1)break}let jt=G[ye];jt&&jt.connect(le)}}function gt(yt,Kt){Kt===null?yt.matrixWorld.copy(yt.matrix):yt.matrixWorld.multiplyMatrices(Kt.matrixWorld,yt.matrix),yt.matrixWorldInverse.copy(yt.matrixWorld).invert()}this.updateCamera=function(yt){if(s===null)return;let Kt=yt.near,le=yt.far;_.texture!==null&&(_.depthNear>0&&(Kt=_.depthNear),_.depthFar>0&&(le=_.depthFar)),dt.near=tt.near=X.near=Kt,dt.far=tt.far=X.far=le,(A!==dt.near||H!==dt.far)&&(s.updateRenderState({depthNear:dt.near,depthFar:dt.far}),A=dt.near,H=dt.far),dt.layers.mask=yt.layers.mask|6,X.layers.mask=dt.layers.mask&-5,tt.layers.mask=dt.layers.mask&-3;let ye=yt.parent,jt=dt.cameras;gt(dt,ye);for(let de=0;de<jt.length;de++)gt(jt[de],ye);dt.projectionMatrix.copy(X.projectionMatrix),dt.projectionMatrixInverse.copy(X.projectionMatrixInverse),et===null&&yt.isPerspectiveCamera&&(et={camera:yt,fov:yt.fov,zoom:yt.zoom}),vt(yt,dt,ye)};function vt(yt,Kt,le){le===null?yt.matrix.copy(Kt.matrixWorld):(yt.matrix.copy(le.matrixWorld),yt.matrix.invert(),yt.matrix.multiply(Kt.matrixWorld)),yt.matrix.decompose(yt.position,yt.quaternion,yt.scale),yt.updateMatrixWorld(!0),yt.projectionMatrix.copy(Kt.projectionMatrix),yt.projectionMatrixInverse.copy(Kt.projectionMatrixInverse),yt.isPerspectiveCamera&&(yt.fov=ic*2*Math.atan(1/yt.projectionMatrix.elements[5]),yt.zoom=1)}this.getCamera=function(){return dt},this.getFoveation=function(){if(!(p===null&&f===null))return l},this.setFoveation=function(yt){l=yt,p!==null&&(p.fixedFoveation=yt),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=yt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(dt)},this.getCameraTexture=function(yt){return g[yt]};let bt=null;function oe(yt,Kt){if(u=Kt.getViewerPose(c||a),v=Kt,u!==null){let le=u.views;f!==null&&(t.setRenderTargetFramebuffer(R,f.framebuffer),t.setRenderTarget(R));let ye=!1;le.length!==dt.cameras.length&&(dt.cameras.length=0,ye=!0);for(let ve=0;ve<le.length;ve++){let De=le[ve],Ge=null;if(f!==null)Ge=f.getViewport(De);else{let zt=m.getViewSubImage(p,De);Ge=zt.viewport,ve===0&&(t.setRenderTargetTextures(R,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(R))}let Tt=d[ve];Tt===void 0&&(Tt=new Yn,Tt.layers.enable(ve),Tt.viewport=new xn,d[ve]=Tt),Tt.matrix.fromArray(De.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(De.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Ge.x,Ge.y,Ge.width,Ge.height),ve===0&&(dt.matrix.copy(Tt.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale)),ye===!0&&dt.cameras.push(Tt)}let jt=s.enabledFeatures;if(jt&&jt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&E){m=n.getBinding();let ve=m.getDepthInformation(le[0]);ve&&ve.isValid&&ve.texture&&_.init(ve,s.renderState)}if(jt&&jt.includes("camera-access")&&E){t.state.unbindTexture(),m=n.getBinding();for(let ve=0;ve<le.length;ve++){let De=le[ve].camera;if(De){let Ge=g[De];Ge||(Ge=new mo,g[De]=Ge);let Tt=m.getCameraImage(De);Ge.sourceTexture=Tt}}}}for(let le=0;le<G.length;le++){let ye=F[le],jt=G[le];ye!==null&&jt!==void 0&&jt.update(ye,Kt,c||a)}bt&&bt(yt,Kt),Kt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Kt}),v=null}let _e=new Mm;_e.setAnimationLoop(oe),this.setAnimationLoop=function(yt){bt=yt},this.dispose=function(){}}},ry=new on,Im=new Le;Im.set(-1,0,0,0,1,0,0,0,1);function ay(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,mf(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,w,D,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),m(_,g)):g.isMeshPhongMaterial?(r(_,g),u(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),p(_,g),g.isMeshPhysicalMaterial&&f(_,g,R)):g.isMeshMatcapMaterial?(r(_,g),v(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),E(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,w,D):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Jn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Jn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let w=t.get(g),D=w.envMap,R=w.envMapRotation;D&&(_.envMap.value=D,_.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(R)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Im),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,w,D){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*w,_.scale.value=D*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function u(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function m(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function p(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,w){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Jn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=w.texture,_.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function v(_,g){g.matcap&&(_.matcap.value=g.matcap)}function E(_,g){let w=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(w.matrixWorld),_.nearDistance.value=w.shadow.camera.near,_.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={};function a(w,D){let R=D.program;n.uniformBlockBinding(w,R,s[w.id])}function o(w,D){let R=s[w.id];R===void 0&&(v(w),R=l(w),s[w.id]=R,w.addEventListener("dispose",_));let G=D.program;n.updateUBOMapping(w,G);let F=t.render.frame;r[w.id]!==F&&(c(w),r[w.id]=F)}function l(w){let D=i.createBuffer(),R=w.__size,G=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,R,G),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function c(w){let D=s[w.id],R=w.uniforms,G=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let F=0,b=R.length;F<b;F++){let I=R[F];if(Array.isArray(I))for(let et=0,X=I.length;et<X;et++)u(I[et],F,et,G);else u(I,F,0,G)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,D,R,G){if(p(w,D,R,G)===!0){let F=w.__offset,b=w.value;if(Array.isArray(b)){let I=0;for(let et=0;et<b.length;et++){let X=b[et],tt=E(X,!0);m(X,w.__data,I),I+=tt.storage/Float32Array.BYTES_PER_ELEMENT}}else m(b,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,F,w.__data)}}function m(w,D,R){typeof w=="number"||typeof w=="boolean"?D[R]=w:w.isMatrix3?(D[R]=w.elements[0],D[R+1]=w.elements[1],D[R+2]=w.elements[2],D[R+3]=0,D[R+4]=w.elements[3],D[R+5]=w.elements[4],D[R+6]=w.elements[5],D[R+7]=0,D[R+8]=w.elements[6],D[R+9]=w.elements[7],D[R+10]=w.elements[8],D[R+11]=0):ArrayBuffer.isView(w)?D.set(w.subarray(0,D.length-R),R):w.toArray(D,R)}function p(w,D,R,G){let F=w.value,b=D+"_"+R;if(Array.isArray(F)){G[b]===void 0&&(G[b]=[]);let I=G[b],et=!1;for(let X=0;X<F.length;X++)f(F[X],I,X)===!0&&(et=!0);return et}return f(F,G,b)}function f(w,D,R){if(D[R]===void 0)return typeof w=="number"||typeof w=="boolean"?D[R]=w:ArrayBuffer.isView(w)?D[R]=w.slice():D[R]=w.clone(),!0;{let G=D[R];if(typeof w=="number"||typeof w=="boolean"){if(G!==w)return D[R]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(G.equals(w)===!1)return G.copy(w),!0}}return!1}function v(w){let D=w.uniforms,R=0,G=16;for(let b=0,I=D.length;b<I;b++){let et=Array.isArray(D[b])?D[b]:[D[b]];for(let X=0,tt=et.length;X<tt;X++){let d=et[X],dt=Array.isArray(d.value)?d.value:[d.value],A=Array.isArray(D[b])||Array.isArray(d.value),H=R;for(let Y=0,Nt=dt.length;Y<Nt;Y++){let gt=dt[Y],vt=E(gt,A),bt=R%G,oe=bt%vt.boundary,_e=bt+oe;R+=oe,_e!==0&&G-_e<vt.storage&&(R+=G-_e),Y===0&&(H=R),R+=vt.storage}let Z=d.type==="int"?Int32Array:d.type==="uint"?Uint32Array:Float32Array;d.__data=new Z((R-H)/Float32Array.BYTES_PER_ELEMENT),d.__offset=H}}let F=R%G;return F>0&&(R+=G-F),w.__size=R,w.__cache={},this}function E(w,D){let R={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(R.boundary=4,R.storage=4):w.isVector2?(R.boundary=8,R.storage=8):w.isVector3||w.isColor?(R.boundary=16,R.storage=12):w.isVector4?(R.boundary=16,R.storage=16):w.isMatrix3?(R.boundary=16,R.storage=48):w.isMatrix4?(R.boundary=16,R.storage=64):w.isTexture?Te("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(R.boundary=16,R.storage=w.byteLength):Te("WebGLRenderer: Unsupported uniform value type.",w),D===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(w){let D=w.target;D.removeEventListener("dispose",_),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function g(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:g}}var ly=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function cy(){return ns===null&&(ns=new uo(ly,16,16,Js,zi),ns.name="DFG_LUT",ns.minFilter=ri,ns.magFilter=ri,ns.wrapS=Ji,ns.wrapT=Ji,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var xh=class{constructor(t={}){let{canvas:e=Bp(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:p=!1,outputBufferType:f=ci}=t;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let E=f,_=new Set([Oc,Fc,Uc]),g=new Set([ci,ki,Sa,Er,Lc,Dc]),w=new Uint32Array(4),D=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},G=null,F=null,b=[],I=[],et=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=es,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,tt=!1,d=null,dt=null,A=null,H=null;this._outputColorSpace=qn;let Z=0,Y=0,Nt=null,gt=-1,vt=null,bt=new xn,oe=new xn,_e=null,yt=new Ie(0),Kt=0,le=e.width,ye=e.height,jt=1,de=null,pn=null,ve=new xn(0,0,le,ye),De=new xn(0,0,le,ye),Ge=!1,Tt=new Ws,zt=new oc,Ht=!1,ne=!1,Yt=new on,Pe=new Q,fe=new xn,He={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},$e=!1;function Qe(){return Nt===null?jt:1}let j=n;function wn(T,K){return e.getContext(T,K)}let me,Ae,Gt,Ne,ge,be,B,S,at,Dt,M,O,U,z,$,ht,k,J,rt,Mt,At,Ct,Ut;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Ot,!1),e.addEventListener("webglcontextrestored",Me,!1),e.addEventListener("webglcontextcreationerror",Zt,!1),j===null){let K="webgl2";if(j=wn(K,T),j===null)throw wn(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Pt()}catch(T){throw e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),Ee("WebGLRenderer: "+T.message),T}function Pt(){me=new y1(j),me.init(),At=new ny(j,me),Ae=new c1(j,me,t,At),Gt=new ty(j,me),Ae.reversedDepthBuffer&&p&&Gt.buffers.depth.setReversed(!0),dt=j.createFramebuffer(),A=j.createFramebuffer(),H=j.createFramebuffer(),Ne=new S1(j),ge=new zv,be=new ey(j,me,Gt,ge,Ae,At,Ne),B=new v1(X),S=new Eg(j),Ct=new o1(j,S),at=new M1(j,S,Ne,Ct),Dt=new E1(j,at,S,Ct,Ne),J=new w1(j,Ae,be),$=new h1(ge),M=new kv(X,B,me,Ae,Ct,$),O=new ay(X,ge),U=new Hv,z=new Zv(me),k=new a1(X,B,Gt,Dt,v,l),ht=new Qv(X,Dt,Ae),Ut=new oy(j,Ne,Ae,Gt),rt=new l1(j,me,Ne),Mt=new b1(j,me,Ne),Ne.programs=M.programs,X.capabilities=Ae,X.extensions=me,X.properties=ge,X.renderLists=U,X.shadowMap=ht,X.state=Gt,X.info=Ne}E!==ci&&(et=new A1(E,e.width,e.height,o,s,r));let V=new Rf(X,j);this.xr=V,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let T=me.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=me.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return jt},this.setPixelRatio=function(T){T!==void 0&&(jt=T,this.setSize(le,ye,!1))},this.getSize=function(T){return T.set(le,ye)},this.setSize=function(T,K,pt=!0){if(V.isPresenting){Te("WebGLRenderer: Can't change size while VR device is presenting.");return}le=T,ye=K,e.width=Math.floor(T*jt),e.height=Math.floor(K*jt),pt===!0&&(e.style.width=T+"px",e.style.height=K+"px"),et!==null&&et.setSize(e.width,e.height),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(le*jt,ye*jt).floor()},this.setDrawingBufferSize=function(T,K,pt){le=T,ye=K,jt=pt,e.width=Math.floor(T*pt),e.height=Math.floor(K*pt),this.setViewport(0,0,T,K)},this.setEffects=function(T){if(E===ci){Ee("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let K=0;K<T.length;K++)if(T[K].isOutputPass===!0){Te("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}et.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(bt)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,K,pt,ot){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,K,pt,ot),Gt.viewport(bt.copy(ve).multiplyScalar(Qe()).round())},this.getScissor=function(T){return T.copy(De)},this.setScissor=function(T,K,pt,ot){T.isVector4?De.set(T.x,T.y,T.z,T.w):De.set(T,K,pt,ot),Gt.scissor(oe.copy(De).multiplyScalar(Qe()).round())},this.getScissorTest=function(){return Ge},this.setScissorTest=function(T){Gt.setScissorTest(Ge=T)},this.setOpaqueSort=function(T){de=T},this.setTransparentSort=function(T){pn=T},this.getClearColor=function(T){return T.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,pt=!0){let ot=0;if(T){let lt=!1;if(Nt!==null){let Xt=Nt.texture.format;lt=_.has(Xt)}if(lt){let Xt=Nt.texture.type,ce=g.has(Xt),Wt=k.getClearColor(),Qt=k.getClearAlpha(),pe=Wt.r,Se=Wt.g,Ue=Wt.b;ce?(w[0]=pe,w[1]=Se,w[2]=Ue,w[3]=Qt,j.clearBufferuiv(j.COLOR,0,w)):(D[0]=pe,D[1]=Se,D[2]=Ue,D[3]=Qt,j.clearBufferiv(j.COLOR,0,D))}else ot|=j.COLOR_BUFFER_BIT}K&&(ot|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ot|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ot!==0&&j.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),d=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Ot,!1),e.removeEventListener("webglcontextrestored",Me,!1),e.removeEventListener("webglcontextcreationerror",Zt,!1),k.dispose(),U.dispose(),z.dispose(),be.dispose(),ge.dispose(),B.dispose(),Dt.dispose(),at.dispose(),Ct.dispose(),Ut.dispose(),M.dispose(),V.dispose(),V.removeEventListener("sessionstart",An),V.removeEventListener("sessionend",Rn),ss.stop()};function Ot(T){T.preventDefault(),io("WebGLRenderer: Context Lost."),tt=!0}function Me(){io("WebGLRenderer: Context Restored."),tt=!1;let T=Ne.autoReset,K=ht.enabled,pt=ht.autoUpdate,ot=ht.needsUpdate,lt=ht.type;Pt(),Ne.autoReset=T,ht.enabled=K,ht.autoUpdate=pt,ht.needsUpdate=ot,ht.type=lt}function Zt(T){Ee("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Xe(T){let K=T.target;K.removeEventListener("dispose",Xe),mn(K)}function mn(T){In(T),ge.remove(T)}function In(T){let K=ge.get(T).programs;K!==void 0&&(K.forEach(function(pt){M.releaseProgram(pt)}),T.isShaderMaterial&&M.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,pt,ot,lt,Xt){K===null&&(K=He);let ce=lt.isMesh&&lt.matrixWorld.determinantAffine()<0,Wt=bh(T,K,pt,ot,lt);Gt.setMaterial(ot,ce);let Qt=pt.index,pe=1;if(ot.wireframe===!0){if(Qt=at.getWireframeAttribute(pt),Qt===void 0)return;pe=2}let Se=pt.drawRange,Ue=pt.attributes.position,he=Se.start*pe,Be=(Se.start+Se.count)*pe;Xt!==null&&(he=Math.max(he,Xt.start*pe),Be=Math.min(Be,(Xt.start+Xt.count)*pe)),Qt!==null?(he=Math.max(he,0),Be=Math.min(Be,Qt.count)):Ue!=null&&(he=Math.max(he,0),Be=Math.min(Be,Ue.count));let _n=Be-he;if(_n<0||_n===1/0)return;Ct.setup(lt,ot,Wt,pt,Qt);let ln,rn=rt;if(Qt!==null&&(ln=S.get(Qt),rn=Mt,rn.setIndex(ln)),lt.isMesh)ot.wireframe===!0?(Gt.setLineWidth(ot.wireframeLinewidth*Qe()),rn.setMode(j.LINES)):rn.setMode(j.TRIANGLES);else if(lt.isLine){let Ln=ot.linewidth;Ln===void 0&&(Ln=1),Gt.setLineWidth(Ln*Qe()),lt.isLineSegments?rn.setMode(j.LINES):lt.isLineLoop?rn.setMode(j.LINE_LOOP):rn.setMode(j.LINE_STRIP)}else lt.isPoints?rn.setMode(j.POINTS):lt.isSprite&&rn.setMode(j.TRIANGLES);if(lt.isBatchedMesh)if(me.get("WEBGL_multi_draw"))rn.renderMultiDraw(lt._multiDrawStarts,lt._multiDrawCounts,lt._multiDrawCount);else{let Ln=lt._multiDrawStarts,ue=lt._multiDrawCounts,tn=lt._multiDrawCount,Ve=Qt?S.get(Qt).bytesPerElement:1,Dn=ge.get(ot).currentProgram.getUniforms();for(let Hn=0;Hn<tn;Hn++)Dn.setValue(j,"_gl_DrawID",Hn),rn.render(Ln[Hn]/Ve,ue[Hn])}else if(lt.isInstancedMesh)rn.renderInstances(he,_n,lt.count);else if(pt.isInstancedBufferGeometry){let Ln=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,ue=Math.min(pt.instanceCount,Ln);rn.renderInstances(he,_n,ue)}else rn.render(he,_n)};function ws(T,K,pt,ot){d!==null&&T.isNodeMaterial&&d.setObject(ot,T),Ht===!0&&$.setState(T,pt,!1),T.transparent===!0&&T.side===$n&&T.forceSinglePass===!1?(T.side=Jn,T.needsUpdate=!0,li(T,K,ot),T.side=Zs,T.needsUpdate=!0,li(T,K,ot),T.side=$n):li(T,K,ot)}this.compile=function(T,K,pt=null){pt===null&&(pt=T),d!==null&&d.renderStart(T,K,pt),F=z.get(pt),F.init(K),I.push(F),pt.traverseVisible(function(lt){lt.isLight&&lt.layers.test(K.layers)&&(F.pushLight(lt),lt.castShadow&&F.pushShadow(lt))}),T!==pt&&T.traverseVisible(function(lt){lt.isLight&&lt.layers.test(K.layers)&&(F.pushLight(lt),lt.castShadow&&F.pushShadow(lt))}),F.setupLights(),d!==null&&d.updateLights(F.state.lightsArray),ne=this.localClippingEnabled,Ht=$.init(this.clippingPlanes,ne),Ht===!0&&$.setGlobalState(this.clippingPlanes,K),d!==null&&ht.render(F.state.shadowsArray,pt,K);let ot=new Set;return T.traverse(function(lt){if(!(lt.isMesh||lt.isPoints||lt.isLine||lt.isSprite))return;let Xt=lt.material;if(Xt)if(Array.isArray(Xt))for(let ce=0;ce<Xt.length;ce++){let Wt=Xt[ce];ws(Wt,pt,K,lt),ot.add(Wt)}else ws(Xt,pt,K,lt),ot.add(Xt)}),F=I.pop(),d!==null&&d.renderEnd(),ot},this.compileAsync=function(T,K,pt=null){let ot=this.compile(T,K,pt);return new Promise(lt=>{function Xt(){if(ot.forEach(function(ce){let Qt=ge.get(ce).currentProgram;(Qt===void 0||Qt.isReady())&&ot.delete(ce)}),ot.size===0){lt(T);return}setTimeout(Xt,10)}me.get("KHR_parallel_shader_compile")!==null?Xt():setTimeout(Xt,10)})};let ni=null;function Cf(T){ni&&ni(T)}function An(){ss.stop()}function Rn(){ss.start()}let ss=new Mm;ss.setAnimationLoop(Cf),typeof self<"u"&&ss.setContext(self),this.setAnimationLoop=function(T){ni=T,V.setAnimationLoop(T),T===null?ss.stop():ss.start()},V.addEventListener("sessionstart",An),V.addEventListener("sessionend",Rn),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){Ee("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(tt===!0)return;d!==null&&d.renderStart(T,K);let pt=V.enabled===!0&&V.isPresenting===!0,ot=et!==null&&(Nt===null||pt)&&et.begin(X,Nt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(et===null||et.isCompositing()===!1)&&(V.cameraAutoUpdate===!0&&V.updateCamera(K),K=V.getCamera()),T.isScene===!0&&T.onBeforeRender(X,T,K,Nt),F=z.get(T,I.length),F.init(K),F.state.textureUnits=be.getTextureUnits(),I.push(F),Yt.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?zt.setFromArrayCamera(K):Tt.setFromProjectionMatrix(Yt,Ti,K.reversedDepth),ne=this.localClippingEnabled,Ht=$.init(this.clippingPlanes,ne),G=U.get(T,b.length),G.init(),b.push(G),this.info.render.frame++,V.enabled===!0&&V.isPresenting===!0){let ce=X.xr.getDepthSensingMesh();ce!==null&&Ks(ce,K,-1/0,X.sortObjects)}Ks(T,K,0,X.sortObjects),G.finish(),d!==null&&d.updateLights(F.state.lightsArray),X.sortObjects===!0&&G.sort(de,pn),$e=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,$e&&k.addToRenderList(G,T),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&$.beginShadows();let lt=F.state.shadowsArray;if(ht.render(lt,T,K),Ht===!0&&$.endShadows(),(ot&&et.hasRenderPass())===!1){let ce=G.opaque,Wt=G.transmissive;if(F.setupLights(),K.isArrayCamera){let Qt=K.cameras;if(Wt.length>0)for(let pe=0,Se=Qt.length;pe<Se;pe++){let Ue=Qt[pe];Qs(ce,Wt,T,Ue)}$e&&k.render(T);for(let pe=0,Se=Qt.length;pe<Se;pe++){let Ue=Qt[pe];js(G,T,Ue,Ue.viewport)}}else Wt.length>0&&Qs(ce,Wt,T,K),$e&&k.render(T),js(G,T,K)}Nt!==null&&Y===0&&(be.updateMultisampleRenderTarget(Nt),be.updateRenderTargetMipmap(Nt)),ot&&et.end(X),T.isScene===!0&&T.onAfterRender(X,T,K),Ct.resetDefaultState(),gt=-1,vt=null,I.pop(),I.length>0?(F=I[I.length-1],be.setTextureUnits(F.state.textureUnits),Ht===!0&&$.setGlobalState(X.clippingPlanes,F.state.camera)):F=null,b.pop(),b.length>0?G=b[b.length-1]:G=null,d!==null&&d.renderEnd()};function Ks(T,K,pt,ot){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)pt=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)F.pushLight(T),T.castShadow&&F.pushShadow(T);else if(T.isSprite){let ce=K.isArrayCamera?zt:Tt;if(!T.frustumCulled||T.intersectsFrustum(ce)){ot&&fe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Yt);let Wt=Dt.update(T),Qt=T.material;Qt.visible&&G.push(T,Wt,Qt,pt,fe.z,null,K)}}else if(T.isMesh||T.isLine||T.isPoints){let ce=K.isArrayCamera?zt:Tt;if(!T.frustumCulled||T.intersectsFrustum(ce)){let Wt=Dt.update(T),Qt=T.material;if(ot&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),fe.copy(T.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),fe.copy(Wt.boundingSphere.center)),fe.applyMatrix4(T.matrixWorld).applyMatrix4(Yt)),Array.isArray(Qt)){let pe=Wt.groups;for(let Se=0,Ue=pe.length;Se<Ue;Se++){let he=pe[Se],Be=Qt[he.materialIndex];Be&&Be.visible&&G.push(T,Wt,Be,pt,fe.z,he,K)}}else Qt.visible&&G.push(T,Wt,Qt,pt,fe.z,null,K)}}}let Xt=T.children;for(let ce=0,Wt=Xt.length;ce<Wt;ce++)Ks(Xt[ce],K,pt,ot)}function js(T,K,pt,ot){let{opaque:lt,transmissive:Xt,transparent:ce}=T;F.setupLightsView(pt),Ht===!0&&$.setGlobalState(X.clippingPlanes,pt),ot&&Gt.viewport(bt.copy(ot)),lt.length>0&&tr(lt,K,pt),Xt.length>0&&tr(Xt,K,pt),ce.length>0&&tr(ce,K,pt),Gt.buffers.depth.setTest(!0),Gt.buffers.depth.setMask(!0),Gt.buffers.color.setMask(!0),Gt.setPolygonOffset(!1)}function Qs(T,K,pt,ot){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(F.state.transmissionRenderTarget[ot.id]===void 0){let he=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");F.state.transmissionRenderTarget[ot.id]=new oi(1,1,{generateMipmaps:!0,type:he?zi:ci,minFilter:Ms,samples:Math.max(4,Ae.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:en.workingColorSpace})}let Xt=F.state.transmissionRenderTarget[ot.id],ce=ot.viewport||bt;Xt.setSize(ce.z*X.transmissionResolutionScale,ce.w*X.transmissionResolutionScale);let Wt=X.getRenderTarget(),Qt=X.getActiveCubeFace(),pe=X.getActiveMipmapLevel();X.setRenderTarget(Xt),X.getClearColor(yt),Kt=X.getClearAlpha(),Kt<1&&X.setClearColor(16777215,.5),X.clear(),$e&&k.render(pt);let Se=X.toneMapping;X.toneMapping=es;let Ue=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),F.setupLightsView(ot),Ht===!0&&$.setGlobalState(X.clippingPlanes,ot),tr(T,pt,ot),be.updateMultisampleRenderTarget(Xt),be.updateRenderTargetMipmap(Xt),me.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Be=0,_n=K.length;Be<_n;Be++){let ln=K[Be],{object:rn,geometry:Ln,material:ue,group:tn}=ln;if(ue.side===$n&&rn.layers.test(ot.layers)){let Ve=ue.side;ue.side=Jn,ue.needsUpdate=!0,Zo(rn,pt,ot,Ln,ue,tn),ue.side=Ve,ue.needsUpdate=!0,he=!0}}he===!0&&(be.updateMultisampleRenderTarget(Xt),be.updateRenderTargetMipmap(Xt))}X.setRenderTarget(Wt,Qt,pe),X.setClearColor(yt,Kt),Ue!==void 0&&(ot.viewport=Ue),X.toneMapping=Se}function tr(T,K,pt){let ot=K.isScene===!0?K.overrideMaterial:null;for(let lt=0,Xt=T.length;lt<Xt;lt++){let ce=T[lt],{object:Wt,geometry:Qt,group:pe}=ce,Se=ce.material;Se.allowOverride===!0&&ot!==null&&(Se=ot),Wt.layers.test(pt.layers)&&Zo(Wt,K,pt,Qt,Se,pe)}}function Zo(T,K,pt,ot,lt,Xt){d!==null&&lt.isNodeMaterial&&d.setObject(T,lt),T.onBeforeRender(X,K,pt,ot,lt,Xt),T.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),lt.onBeforeRender(X,K,pt,ot,T,Xt),lt.transparent===!0&&lt.side===$n&&lt.forceSinglePass===!1?(lt.side=Jn,lt.needsUpdate=!0,X.renderBufferDirect(pt,K,ot,lt,T,Xt),lt.side=Zs,lt.needsUpdate=!0,X.renderBufferDirect(pt,K,ot,lt,T,Xt),lt.side=$n):X.renderBufferDirect(pt,K,ot,lt,T,Xt),T.onAfterRender(X,K,pt,ot,lt,Xt)}function er(T){let K=0;for(let pt of T)pt.texture!==null&&K++;return K}function li(T,K,pt){K.isScene!==!0&&(K=He);let ot=ge.get(T),lt=F.state.lights,Xt=F.state.shadowsArray,ce=lt.state.version,Wt=M.getParameters(T,lt.state,Xt,K,pt,F.state.lightProbeGridArray),Qt=M.getProgramCacheKey(Wt),pe=ot.programs;ot.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?K.environment:null,ot.fog=K.fog;let Se=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ot.envMap=B.get(T.envMap||ot.environment,Se),ot.envMapRotation=ot.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,pe===void 0&&(T.addEventListener("dispose",Xe),pe=new Map,ot.programs=pe,ot.programVariants=new Map);let Ue=pe.get(Qt);if(Ue!==void 0){if(ot.currentProgram===Ue&&ot.lightsStateVersion===ce)return Hi(T,Wt),Ue}else Wt.uniforms=M.getUniforms(T),d!==null&&T.isNodeMaterial&&d.build(T,pt,Wt),T.onBeforeCompile(Wt,X),Ue=M.acquireProgram(Wt,Qt),pe.set(Qt,Ue),ot.uniforms=Wt.uniforms;let he=ot.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(he.clippingPlanes=$.uniform),Hi(T,Wt),ot.needsLights=hi(T),ot.lightsStateVersion=ce,ot.needsLights&&(he.ambientLightColor.value=lt.state.ambient,he.lightProbe.value=lt.state.probe,he.sunLights.value=lt.state.sun,he.sunLightShadows.value=lt.state.sunShadow,he.directionalLights.value=lt.state.directional,he.directionalLightShadows.value=lt.state.directionalShadow,he.spotLights.value=lt.state.spot,he.spotLightShadows.value=lt.state.spotShadow,he.rectAreaLights.value=lt.state.rectArea,he.ltc_1.value=lt.state.rectAreaLTC1,he.ltc_2.value=lt.state.rectAreaLTC2,he.pointLights.value=lt.state.point,he.pointLightShadows.value=lt.state.pointShadow,he.hemisphereLights.value=lt.state.hemi,he.sunShadowMatrix.value=lt.state.sunShadowMatrix,he.sunShadowCascade.value=lt.state.sunShadowCascade,he.directionalShadowMatrix.value=lt.state.directionalShadowMatrix,he.spotLightMatrix.value=lt.state.spotLightMatrix,he.spotLightMap.value=lt.state.spotLightMap,he.pointShadowMatrix.value=lt.state.pointShadowMatrix),ot.numLightProbeGrids=er(F.state.lightProbeGridArray),ot.currentProgram=Ue,ot.uniformsList=null,Ue}function Ca(T,K,pt,ot,lt){let Xt=ge.get(T),ce=Xt.currentProgram.id+","+ot+","+lt,Wt=Xt.programVariants.get(ce);return Wt===void 0?(Wt=li(T,K,pt),Xt.programVariants.set(ce,Wt)):(Xt.currentProgram=Wt,Xt.uniformsList=null,Xt.outputColorSpace=ot,Xt.toneMapping=lt),Wt}function Es(T){if(T.uniformsList===null){let K=T.currentProgram.getUniforms();T.uniformsList=wa.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function Hi(T,K){let pt=ge.get(T);pt.outputColorSpace=K.outputColorSpace,pt.batching=K.batching,pt.batchingColor=K.batchingColor,pt.instancing=K.instancing,pt.instancingColor=K.instancingColor,pt.instancingMorph=K.instancingMorph,pt.skinning=K.skinning,pt.morphTargets=K.morphTargets,pt.morphNormals=K.morphNormals,pt.morphColors=K.morphColors,pt.morphTargetsCount=K.morphTargetsCount,pt.numClippingPlanes=K.numClippingPlanes,pt.numIntersection=K.numClipIntersection,pt.vertexAlphas=K.vertexAlphas,pt.vertexTangents=K.vertexTangents,pt.toneMapping=K.toneMapping}function bh(T,K,pt,ot,lt){K.isScene!==!0&&(K=He),be.resetTextureUnits();let Xt=K.fog,ce=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial?K.environment:null,Wt=Nt===null?X.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:en.workingColorSpace,Qt=ot.isMeshStandardMaterial||ot.isMeshLambertMaterial&&!ot.envMap||ot.isMeshPhongMaterial&&!ot.envMap,pe=B.get(ot.envMap||ce,Qt),Se=ot.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Ue=!!pt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),he=!!pt.morphAttributes.position,Be=!!pt.morphAttributes.normal,_n=!!pt.morphAttributes.color,ln=es;ot.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(ln=X.toneMapping);let rn=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Ln=rn!==void 0?rn.length:0,ue=ge.get(ot),tn=F.state.lights;if(Ht===!0&&(ne===!0||T!==vt)){let dn=T===vt&&ot.id===gt;$.setState(ot,T,dn)}let Ve=!1,Dn=!1;ot.version===ue.__version?ue.needsLights&&ue.lightsStateVersion!==tn.state.version||lt.isBatchedMesh&&ue.batching===!1||!lt.isBatchedMesh&&ue.batching===!0||lt.isBatchedMesh&&ue.batchingColor===!0&&lt._colorsTexture===null||lt.isBatchedMesh&&ue.batchingColor===!1&&lt._colorsTexture!==null||lt.isInstancedMesh&&ue.instancing===!1||!lt.isInstancedMesh&&ue.instancing===!0||lt.isSkinnedMesh&&ue.skinning===!1||!lt.isSkinnedMesh&&ue.skinning===!0||lt.isInstancedMesh&&ue.instancingColor===!0&&lt.instanceColor===null||lt.isInstancedMesh&&ue.instancingColor===!1&&lt.instanceColor!==null||lt.isInstancedMesh&&ue.instancingMorph===!0&&lt.morphTexture===null||lt.isInstancedMesh&&ue.instancingMorph===!1&&lt.morphTexture!==null||ue.envMap!==pe||ot.fog===!0&&ue.fog!==Xt||ue.numClippingPlanes!==void 0&&(ue.numClippingPlanes!==$.numPlanes||ue.numIntersection!==$.numIntersection)||ue.vertexAlphas!==Se||ue.vertexTangents!==Ue||ue.morphTargets!==he||ue.morphNormals!==Be||ue.morphColors!==_n||ue.morphTargetsCount!==Ln||ue.numLightProbeGrids!==er(F.state.lightProbeGridArray)?Ve=!0:(ue.outputColorSpace!==Wt||ue.toneMapping!==ln)&&(Dn=!0):(Ve=!0,ue.__version=ot.version);let Hn=ue.currentProgram;(Ve===!0||Dn===!0)&&(Hn=Dn===!0?Ca(ot,K,lt,Wt,ln):li(ot,K,lt),d&&ot.isNodeMaterial&&d.onUpdateProgram(ot,Hn,ue));let nr=!1,ui=!1,Li=!1,Ze=Hn.getUniforms(),Mn=ue.uniforms;if(Gt.useProgram(Hn.program)&&(nr=!0,ui=!0,Li=!0),ot.id!==gt&&(gt=ot.id,ui=!0),nr||vt!==T){Gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ze.setValue(j,"projectionMatrix",T.projectionMatrix),Ze.setValue(j,"viewMatrix",T.matrixWorldInverse);let vn=Ze.map.cameraPosition;vn!==void 0&&vn.setValue(j,Pe.setFromMatrixPosition(T.matrixWorld)),Ae.logarithmicDepthBuffer&&Ze.setValue(j,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Ze.setValue(j,"isOrthographic",T.isOrthographicCamera===!0),vt!==T&&(vt=T,ui=!0,Li=!0)}if(ue.needsLights&&(tn.state.sunShadowMap.length>0&&Ze.setValue(j,"sunShadowMap",tn.state.sunShadowMap,be),tn.state.directionalShadowMap.length>0&&Ze.setValue(j,"directionalShadowMap",tn.state.directionalShadowMap,be),tn.state.spotShadowMap.length>0&&Ze.setValue(j,"spotShadowMap",tn.state.spotShadowMap,be),tn.state.pointShadowMap.length>0&&Ze.setValue(j,"pointShadowMap",tn.state.pointShadowMap,be)),lt.isSkinnedMesh){Ze.setOptional(j,lt,"bindMatrix"),Ze.setOptional(j,lt,"bindMatrixInverse");let dn=lt.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ze.setValue(j,"boneTexture",dn.boneTexture,be))}lt.isBatchedMesh&&(Ze.setOptional(j,lt,"batchingTexture"),Ze.setValue(j,"batchingTexture",lt._matricesTexture,be),Ze.setOptional(j,lt,"batchingIdTexture"),Ze.setValue(j,"batchingIdTexture",lt._indirectTexture,be),Ze.setOptional(j,lt,"batchingColorTexture"),lt._colorsTexture!==null&&Ze.setValue(j,"batchingColorTexture",lt._colorsTexture,be));let Nn=pt.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&J.update(lt,pt,Hn),(ui||ue.receiveShadow!==lt.receiveShadow)&&(ue.receiveShadow=lt.receiveShadow,Ze.setValue(j,"receiveShadow",lt.receiveShadow)),(ot.isMeshStandardMaterial||ot.isMeshLambertMaterial||ot.isMeshPhongMaterial)&&ot.envMap===null&&K.environment!==null&&(Mn.envMapIntensity.value=K.environmentIntensity),Mn.dfgLUT!==void 0&&(Mn.dfgLUT.value=cy()),ui){if(Ze.setValue(j,"toneMappingExposure",X.toneMappingExposure),ue.needsLights&&Sh(Mn,Li),Xt&&ot.fog===!0&&O.refreshFogUniforms(Mn,Xt),O.refreshMaterialUniforms(Mn,ot,jt,ye,F.state.transmissionRenderTarget[T.id]),ue.needsLights&&ue.numLightProbeGrids>0){let dn=R,vn=0;for(let yi of F.state.lightProbeGridArray)yi.texture!==null&&(dn.textures[vn]=yi.texture,dn.min[vn]=yi.boundingBox.min,dn.max[vn]=yi.boundingBox.max,dn.resolution[vn]=yi.resolution,vn++);for(let yi in dn)dn[yi].length=vn;Mn.probesSH.value=dn.textures,Mn.probesMin.value=dn.min,Mn.probesMax.value=dn.max,Mn.probesResolution.value=dn.resolution}wa.upload(j,Es(ue),Mn,be)}if(ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(wa.upload(j,Es(ue),Mn,be),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Ze.setValue(j,"center",lt.center),Ze.setValue(j,"modelViewMatrix",lt.modelViewMatrix),Ze.setValue(j,"normalMatrix",lt.normalMatrix),Ze.setValue(j,"modelMatrix",lt.matrixWorld),ot.uniformsGroups!==void 0){let dn=ot.uniformsGroups;for(let vn=0,yi=dn.length;vn<yi;vn++){let Jo=dn[vn];Ut.update(Jo,Hn),Ut.bind(Jo,Hn)}}return Hn}function Sh(T,K){T.ambientLightColor.needsUpdate=K,T.lightProbe.needsUpdate=K,T.sunLights.needsUpdate=K,T.sunLightShadows.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function hi(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return Nt},this.setRenderTargetTextures=function(T,K,pt){let ot=ge.get(T);ot.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),ge.get(T.texture).__webglTexture=K,ge.get(T.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:pt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){let pt=ge.get(T);pt.__webglFramebuffer=K,pt.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(T,K=0,pt=0){Nt=T,Z=K,Y=pt;let ot=null,lt=!1,Xt=!1;if(T){let Wt=ge.get(T);if(Wt.__useDefaultFramebuffer!==void 0){Gt.bindFramebuffer(j.FRAMEBUFFER,Wt.__webglFramebuffer),bt.copy(T.viewport),oe.copy(T.scissor),_e=T.scissorTest,Gt.viewport(bt),Gt.scissor(oe),Gt.setScissorTest(_e),gt=-1;return}else if(Wt.__webglFramebuffer===void 0)be.setupRenderTarget(T);else if(Wt.__hasExternalTextures)be.rebindTextures(T,ge.get(T.texture).__webglTexture,ge.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Se=T.depthTexture;if(Wt.__boundDepthTexture!==Se){if(Se!==null&&ge.has(Se)&&(T.width!==Se.image.width||T.height!==Se.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(T)}}let Qt=T.texture;(Qt.isData3DTexture||Qt.isDataArrayTexture||Qt.isCompressedArrayTexture)&&(Xt=!0);let pe=ge.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(pe[K])?ot=pe[K][pt]:ot=pe[K],lt=!0):T.samples>0&&be.useMultisampledRTT(T)===!1?ot=ge.get(T).__webglMultisampledFramebuffer:Array.isArray(pe)?ot=pe[pt]:ot=pe,bt.copy(T.viewport),oe.copy(T.scissor),_e=T.scissorTest}else bt.copy(ve).multiplyScalar(jt).floor(),oe.copy(De).multiplyScalar(jt).floor(),_e=Ge;if(pt!==0&&(ot=dt),Gt.bindFramebuffer(j.FRAMEBUFFER,ot)&&Gt.drawBuffers(T,ot),Gt.viewport(bt),Gt.scissor(oe),Gt.setScissorTest(_e),lt){let Wt=ge.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+K,Wt.__webglTexture,pt)}else if(Xt){let Wt=K;for(let Qt=0;Qt<T.textures.length;Qt++){let pe=ge.get(T.textures[Qt]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Qt,pe.__webglTexture,pt,Wt)}}else if(T!==null&&pt!==0){let Wt=ge.get(T.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Wt.__webglTexture,pt)}gt=-1};function Pa(T){let K=ge.get(T);return(K.__readFormat!==T.format||K.__readType!==T.type)&&(K.__readFormat=T.format,K.__readType=T.type,K.__formatReadable=Ae.textureFormatReadable(T.format),K.__typeReadable=Ae.textureTypeReadable(T.type)),K}this.readRenderTargetPixels=function(T,K,pt,ot,lt,Xt,ce,Wt=0){if(!(T&&T.isWebGLRenderTarget)){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(Qt=Qt[ce],Array.isArray(Qt)&&(Qt=Qt[0])),Qt){Gt.bindFramebuffer(j.FRAMEBUFFER,Qt);try{let pe=T.textures[Wt],Se=pe.format,Ue=pe.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Wt);let he=Pa(pe);if(he.__formatReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Ee("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-ot&&pt>=0&&pt<=T.height-lt&&j.readPixels(K,pt,ot,lt,At.convert(Se),At.convert(Ue),Xt)}finally{let pe=Nt!==null?ge.get(Nt).__webglFramebuffer:null;Gt.bindFramebuffer(j.FRAMEBUFFER,pe)}}},this.readRenderTargetPixelsAsync=async function(T,K,pt,ot,lt,Xt,ce,Wt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=ge.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&ce!==void 0&&(Qt=Qt[ce],Array.isArray(Qt)&&(Qt=Qt[0])),Qt)if(K>=0&&K<=T.width-ot&&pt>=0&&pt<=T.height-lt){Gt.bindFramebuffer(j.FRAMEBUFFER,Qt);let pe=T.textures[Wt],Se=pe.format,Ue=pe.type;T.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Wt);let he=Pa(pe);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,Be),j.bufferData(j.PIXEL_PACK_BUFFER,Xt.byteLength,j.STREAM_READ),j.readPixels(K,pt,ot,lt,At.convert(Se),At.convert(Ue),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let _n=Nt!==null?ge.get(Nt).__webglFramebuffer:null;Gt.bindFramebuffer(j.FRAMEBUFFER,_n);let ln=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await zp(j,ln,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,Be),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,Xt),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(Be),j.deleteSync(ln),Xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,pt=0){let ot=Math.pow(2,-pt),lt=Math.floor(T.image.width*ot),Xt=Math.floor(T.image.height*ot),ce=K!==null?K.x:0,Wt=K!==null?K.y:0;be.setTexture2D(T,0),j.copyTexSubImage2D(j.TEXTURE_2D,pt,0,0,ce,Wt,lt,Xt),Gt.unbindTexture()},this.copyTextureToTexture=function(T,K,pt=null,ot=null,lt=0,Xt=0){let ce,Wt,Qt,pe,Se,Ue,he,Be,_n,ln=T.isCompressedTexture?T.mipmaps[Xt]:T.image;if(pt!==null)ce=pt.max.x-pt.min.x,Wt=pt.max.y-pt.min.y,Qt=pt.isBox3?pt.max.z-pt.min.z:1,pe=pt.min.x,Se=pt.min.y,Ue=pt.isBox3?pt.min.z:0;else{let Ze=Math.pow(2,-lt);ce=Math.floor(ln.width*Ze),Wt=Math.floor(ln.height*Ze),T.isDataArrayTexture?Qt=ln.depth:T.isData3DTexture?Qt=Math.floor(ln.depth*Ze):Qt=1,pe=0,Se=0,Ue=0}ot!==null?(he=ot.x,Be=ot.y,_n=ot.z):(he=0,Be=0,_n=0);let rn=At.convert(K.format),Ln=At.convert(K.type),ue;K.isData3DTexture?(be.setTexture3D(K,0),ue=j.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(be.setTexture2DArray(K,0),ue=j.TEXTURE_2D_ARRAY):(be.setTexture2D(K,0),ue=j.TEXTURE_2D),Gt.activeTexture(j.TEXTURE0),Gt.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,K.flipY),Gt.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),Gt.pixelStorei(j.UNPACK_ALIGNMENT,K.unpackAlignment);let tn=Gt.getParameter(j.UNPACK_ROW_LENGTH),Ve=Gt.getParameter(j.UNPACK_IMAGE_HEIGHT),Dn=Gt.getParameter(j.UNPACK_SKIP_PIXELS),Hn=Gt.getParameter(j.UNPACK_SKIP_ROWS),nr=Gt.getParameter(j.UNPACK_SKIP_IMAGES);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,ln.width),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ln.height),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,pe),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,Se),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,Ue);let ui=T.isDataArrayTexture||T.isData3DTexture,Li=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){let Ze=ge.get(T),Mn=ge.get(K),Nn=ge.get(Ze.__renderTarget),dn=ge.get(Mn.__renderTarget);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,Nn.__webglFramebuffer),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,dn.__webglFramebuffer);for(let vn=0;vn<Qt;vn++)ui&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ge.get(T).__webglTexture,lt,Ue+vn),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,ge.get(K).__webglTexture,Xt,_n+vn)),j.blitFramebuffer(pe,Se,pe+ce,Se+Wt,he,Be,he+ce,Be+Wt,j.DEPTH_BUFFER_BIT,j.NEAREST);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(lt!==0||T.isRenderTargetTexture||ge.has(T)){let Ze=ge.get(T),Mn=ge.get(K);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,A),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,H);for(let Nn=0;Nn<Qt;Nn++)ui?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ze.__webglTexture,lt,Ue+Nn):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ze.__webglTexture,lt),Li?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Mn.__webglTexture,Xt,_n+Nn):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Mn.__webglTexture,Xt),lt!==0?j.blitFramebuffer(pe,Se,pe+ce,Se+Wt,he,Be,he+ce,Be+Wt,j.COLOR_BUFFER_BIT,j.NEAREST):Li?j.copyTexSubImage3D(ue,Xt,he,Be,_n+Nn,pe,Se,ce,Wt):j.copyTexSubImage2D(ue,Xt,he,Be,pe,Se,ce,Wt);Gt.bindFramebuffer(j.READ_FRAMEBUFFER,null),Gt.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else Li?T.isDataTexture||T.isData3DTexture?j.texSubImage3D(ue,Xt,he,Be,_n,ce,Wt,Qt,rn,Ln,ln.data):K.isCompressedArrayTexture?j.compressedTexSubImage3D(ue,Xt,he,Be,_n,ce,Wt,Qt,rn,ln.data):j.texSubImage3D(ue,Xt,he,Be,_n,ce,Wt,Qt,rn,Ln,ln):T.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,Xt,he,Be,ce,Wt,rn,Ln,ln.data):T.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,Xt,he,Be,ln.width,ln.height,rn,ln.data):j.texSubImage2D(j.TEXTURE_2D,Xt,he,Be,ce,Wt,rn,Ln,ln);Gt.pixelStorei(j.UNPACK_ROW_LENGTH,tn),Gt.pixelStorei(j.UNPACK_IMAGE_HEIGHT,Ve),Gt.pixelStorei(j.UNPACK_SKIP_PIXELS,Dn),Gt.pixelStorei(j.UNPACK_SKIP_ROWS,Hn),Gt.pixelStorei(j.UNPACK_SKIP_IMAGES,nr),Xt===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&j.generateMipmap(ue),Gt.unbindTexture()},this.initRenderTarget=function(T){ge.get(T).__webglFramebuffer===void 0&&be.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?be.setTextureCube(T,0):T.isData3DTexture?be.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?be.setTexture2DArray(T,0):be.setTexture2D(T,0),Gt.unbindTexture()},this.resetState=function(){Z=0,Y=0,Nt=null,Gt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=en._getDrawingBufferColorSpace(t),e.unpackColorSpace=en._getUnpackColorSpace()}};var Yo=new Q;function Ii(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Yo.copy(t),Yo[n]=0,Yo.normalize();let c=.5*a/(a+o),u=1-Yo.angleTo(i)/l;return Math.sign(Yo[e])===1?u*c:o/(a+o)+c+c*(1-u)}var yh=class i extends Ci{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new Q,c=new Q,u=new Q(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,p=this.attributes.normal.array,f=this.attributes.uv.array,v=m.length/6,E=new Q,_=.5/a;for(let g=0,w=0;g<m.length;g+=3,w+=2)switch(l.fromArray(m,g),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),m[g+0]=u.x*Math.sign(l.x)+c.x*r,m[g+1]=u.y*Math.sign(l.y)+c.y*r,m[g+2]=u.z*Math.sign(l.z)+c.z*r,p[g+0]=c.x,p[g+1]=c.y,p[g+2]=c.z,Math.floor(g/v)){case 0:E.set(1,0,0),f[w+0]=Ii(E,c,"z","y",r,n),f[w+1]=1-Ii(E,c,"y","z",r,e);break;case 1:E.set(-1,0,0),f[w+0]=1-Ii(E,c,"z","y",r,n),f[w+1]=1-Ii(E,c,"y","z",r,e);break;case 2:E.set(0,1,0),f[w+0]=1-Ii(E,c,"x","z",r,t),f[w+1]=Ii(E,c,"z","x",r,n);break;case 3:E.set(0,-1,0),f[w+0]=1-Ii(E,c,"x","z",r,t),f[w+1]=1-Ii(E,c,"z","x",r,n);break;case 4:E.set(0,0,1),f[w+0]=1-Ii(E,c,"x","y",r,t),f[w+1]=1-Ii(E,c,"y","x",r,e);break;case 5:E.set(0,0,-1),f[w+0]=Ii(E,c,"x","y",r,t),f[w+1]=1-Ii(E,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Mh=class extends Gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ci;t.deleteAttribute("uv");let e=new Sn({side:Jn}),n=new Sn,s=new Io(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new nn(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vs(t,n,6),o=new Un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new nn(t,Aa(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new nn(t,Aa(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let u=new nn(t,Aa(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let m=new nn(t,Aa(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let p=new nn(t,Aa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let f=new nn(t,Aa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Aa(i){return new To({color:0,emissive:16777215,emissiveIntensity:i})}function Ra(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Pn;l.morphTargetsRelative=o;let c=0;for(let u=0;u<i.length;++u){let m=i[u],p=0,f=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let v in m.attributes){if(!n.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+v+'" attribute exists among all geometries, or in none of them.'),null;r[v]===void 0&&(r[v]=[]),r[v].push(m.attributes[v]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let v in m.morphAttributes){if(!s.has(v))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[v].length!==i[0].morphAttributes[v].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have the same number of morph targets for the "'+v+'" morph attribute.'),null;a[v]===void 0&&(a[v]=[]),a[v].push(m.morphAttributes[v]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of morph attributes."),null;if(t){let v;if(e)v=m.index.count;else if(m.attributes.position!==void 0)v=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,v,u),c+=v}}if(e){let u=0,m=[];for(let p=0;p<i.length;++p){let f=i[p].index;for(let v=0;v<f.count;++v)m.push(f.getX(v)+u);u+=i[p].attributes.position.count}l.setIndex(m)}for(let u in r){let m=Lm(r[u]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,m)}for(let u in a){let m=a[u][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<m;++p){let f=[];for(let E=0;E<a[u].length;++E)f.push(a[u][E][p]);let v=Lm(f);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}}return l}function Lm(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new Zn(a,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let m=l/e;for(let p=0,f=u.count;p<f;p++)for(let v=0;v<e;v++){let E=u.getComponent(p,v);o.setComponent(p+m,v,E)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var uy=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#d9a65c;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#d9a65c;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(68px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(8px,4vmin,40px)}@media (orientation:landscape){#fork{gap:clamp(8px,1.4vw,22px);bottom:14px}#fork button{width:clamp(104px,14vw,176px)!important}}#fork button{width:clamp(108px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#M{background:#2f8f4a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#d9a65c;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}@media (max-width:560px){#say{top:auto;top:118px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,.hot,#tap,#flash{animation:none}}[hidden]{display:none!important}#over{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#top{align-items:center}#nav{flex:none}#top #tip{pointer-events:none;margin:0 auto;padding:9px 16px;border-radius:16px;background:#2a1520d9;text-align:center;color:#fff;font-size:clamp(16px,3.2vmin,26px);line-height:1.05}#top .tb{min-height:50px;padding:0 14px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(16px,2.9vmin,22px)}#ride #view{position:fixed;right:10px;top:10px}#ride #stars{position:fixed;left:10px;top:68px}#ride #stars svg{fill:var(--signal)}#tools{position:fixed;left:0;right:0;bottom:0;padding:8px 10px 10px;background:#2a1520e6;display:grid;gap:8px}#bar{display:flex;gap:8px;justify-content:center}#bar button{flex:1 1 0;max-width:200px;min-height:clamp(62px,11vmin,92px);border-radius:20px;background:#fff;box-shadow:0 5px 0 #0004;flex-direction:column;gap:1px;font-size:clamp(14px,2.7vmin,22px);line-height:1;padding:4px}#bar svg{width:clamp(26px,5vmin,42px);height:clamp(26px,5vmin,42px)}#bar .on{background:var(--signal);outline:5px solid #fff}#bar #drive{background:#38a04e;color:#fff;flex-grow:1.5;max-width:270px}.dim{opacity:.45}#tray{display:flex;gap:8px;justify-content:center;align-items:stretch}#tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:none}#tabs button{min-height:46px;padding:0 12px;border-radius:14px;background:#6b4a5c;color:#fff;font-size:clamp(15px,2.5vmin,20px)}#tabs .on{background:var(--signal);color:var(--ink)}#picks{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;flex:1;max-width:900px}#picks button{flex-direction:column;gap:0;background:#f7ead6;border-radius:14px;min-height:88px;min-width:0;font-size:clamp(12px,2vmin,17px);line-height:1;padding:2px 1px 5px}#picks img{width:min(100%,74px);height:auto;pointer-events:none}#picks .on{background:var(--signal);outline:4px solid #fff}#hint{position:fixed;left:50%;top:38%;translate:-50% -50%;pointer-events:none;text-align:center;color:#fff;font-size:clamp(24px,6vmin,48px);text-shadow:0 3px 8px #000}#list{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:center;overflow:auto}#list>div{display:grid;gap:10px;padding:12px;width:min(100%,1080px)}#list h2{margin:0;font-size:clamp(20px,4vmin,32px)}.rows{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.rows button{flex-direction:column;gap:2px;background:#f7ead6;color:var(--ink);border-radius:16px;padding:6px 4px;font-size:clamp(14px,2.4vmin,20px);line-height:1.05;min-width:0}.rows canvas{width:100%;border-radius:10px}.rows .on{outline:5px solid var(--signal)}#lb{display:flex;gap:10px;justify-content:center}#lb button{min-height:56px;padding:0 24px;border-radius:18px;background:var(--signal);font-size:22px}#lb #fresh{background:#fff}@media (max-width:620px){#picks{grid-template-columns:repeat(4,1fr)}#tray{flex-direction:column}#tabs{grid-template-columns:repeat(4,1fr)}#tabs button{padding:0 4px}#picks button{min-height:74px}#picks img{width:54px}.rows{grid-template-columns:repeat(3,1fr)}#bar{gap:6px}#bar button{border-radius:16px}}@media (max-height:480px){#tray{gap:6px}#picks button{min-height:62px}#picks img{width:42px}#tabs button{min-height:46px}#bar button{flex-direction:row;min-height:50px;gap:5px}#tools{padding:5px 8px 6px;gap:5px}#bar svg{width:24px;height:24px}#list>div{gap:6px;padding:8px}.rows canvas{max-width:92px}#lb button{min-height:46px}}#list{place-items:safe center}#lb{flex-wrap:wrap;position:sticky;bottom:0;padding:8px 0;margin:0 -12px;background:#2a1520}#list{overscroll-behavior:contain}#lb #older{background:#fff}#picks button{font-size:clamp(12px,1.7vw,17px)}#list #lb button{color:var(--ink)}#side{display:flex;gap:7px;margin-left:auto}#top #side .tb{width:clamp(50px,9vmin,74px);min-height:50px;padding:3px 2px;flex-direction:column;gap:0;font-size:clamp(12px,2vmin,16px);line-height:1}#side .tb svg{width:24px;height:24px}#side #roll{background:#ffb3a6}#side #roll.go{background:#8fe0a0}#top #tip.gone{visibility:hidden}#top #tip{margin:0 auto}#job{position:fixed;left:10px;top:70px;z-index:2;min-height:56px;padding:3px 8px;border-radius:18px;background:#fff6d2;border:4px solid var(--ink);gap:3px}#job.carry{background:#d9f7dd}#job img{width:46px;height:46px}#job b{font-size:34px;width:34px;text-align:center;color:#2f8f4a}#job svg{width:22px;height:22px;fill:#2f8f4a}#job.low{top:122px}#rugs{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:safe center;overflow:auto;overscroll-behavior:contain}#rugs>div{display:grid;gap:12px;padding:12px;width:min(100%,900px)}#rugs h2{margin:0;font-size:clamp(20px,4vmin,32px)}#lb2{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}#lb2 button{min-height:56px;padding:0 22px;border-radius:18px;background:#fff;color:var(--ink);font-size:20px}#lb2 #rshut{background:var(--signal)}#tabs .more{background:#38a04e}#tabs i{font-style:normal;opacity:.8;font-size:.8em}#fork .way{box-shadow:0 0 0 7px var(--signal),0 7px 0 #0004;animation:h2 .6s infinite alternate}@keyframes h2{to{scale:1.08}}#list h2{color:#fff}@media (max-width:620px){#top #tip{position:fixed;left:50%;translate:-50% 0;top:70px;width:max-content;max-width:88vw}#top #side{gap:5px}#side .tb{width:50px}#tabs{grid-template-columns:repeat(3,1fr)}#tray[data-n="2"] #tabs{grid-template-columns:repeat(3,1fr)}#bar button{font-size:12.5px;padding:3px 0}#rugs .rows{grid-template-columns:repeat(3,1fr)}}@media (min-width:621px){#tabs{grid-template-columns:1fr 1fr;align-content:center}}@media (max-height:480px){#bar button{font-size:14px}#side .tb{min-height:46px}#job{top:64px;min-height:48px}#job img{width:36px;height:36px}#lb2 button{min-height:46px}#rugs>div{gap:6px;padding:6px}#rugs .rows canvas{max-width:76px;height:34px}#rugs .rows button{padding:4px}}#top #side #lands{width:clamp(60px,10.5vmin,86px)}@media (max-width:620px){#job,#job.low{top:122px}}@media (max-height:480px) and (min-width:621px){#tray{flex-direction:column;gap:5px}#tabs,#tray[data-n="2"] #tabs{display:flex;justify-content:center}#tabs button{flex:0 1 128px}#picks{width:100%;margin:0 auto;flex:none}#picks button{min-height:52px;flex-direction:row;gap:4px;padding:2px 4px;font-size:12px}#picks img{width:32px;height:32px}#picks button{gap:2px;padding:2px}}@media (min-width:561px){#say{top:72px;bottom:auto}}@media (prefers-reduced-motion:reduce){#fork .way{animation:none}}',fy='<canvas id="c" aria-label="The rug to build on"></canvas><canvas id="over"></canvas><div id="top"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="tip"></div><div id="side"><button class="tb" id="roll"></button><button class="tb dim" id="undo"><svg viewBox="0 0 24 24" ><path d="M8 4 2 10l6 6v-4h6a4 4 0 0 1 0 8H9v3h5a7 7 0 0 0 0-14H8z"/></svg>Undo</button><button class="tb" id="rugb"><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm3 3v8h12V8zm6 1.500 1 1.800 2 .2-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L9 11.500l2-.2z"/></svg>Rug</button><button class="tb" id="lands"><svg viewBox="0 0 24 24" ><path d="M3 4h8v7H3zM13 4h8v7h-8zM3 13h8v7H3zM13 13h8v7h-8z"/></svg>Railways</button></div></div><button id="job" hidden><img id="jf" alt=""><b id="jp">+</b><svg viewBox="0 0 24 24"><path d="M3 9.500h10V4l8 8-8 8v-5.500H3z"/></svg><img id="jt" alt=""></button><div id="edit"><div id="hint" hidden>Draw a track!</div><div id="tools"><div id="tray" hidden><div id="tabs"></div><div id="picks"></div></div><div id="bar"><button id="draw"><svg viewBox="0 0 24 24" ><path d="M3 21c5-1 3-7 7-8s4 5 8 2" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="m14 9 6-6 2 2-6 6-3 1z"/></svg>Track</button><button id="river"><svg viewBox="0 0 24 24"><path d="M2 8c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 14c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 20c3-3 5 0 7 0s4-3 7 0 4 1 6 0" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>River</button><button id="trains"><svg viewBox="0 0 24 24"><path d="M3 4h8v5h5V5h3v4a3 3 0 0 1 3 3v4H3zM5 6v3h4V6z"/><circle cx="7" cy="18.500" r="2.500"/><circle cx="17" cy="18.500" r="2.500"/></svg>Trains</button><button id="toys"><svg viewBox="0 0 24 24" ><path d="M4 20V11l5-4 5 4v9zM16 20v-6h2.500v6zM17.200 5a4 4 0 0 1 3.300 6.500 4 4 0 0 1-6-1.500z"/></svg>Toys</button><button id="rub"><svg viewBox="0 0 24 24" ><path d="m9 20-6-6L14 3l7 7-10 10zM8 11l6 6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/></svg>Rub out</button><button id="drive"><svg viewBox="0 0 24 24" ><path d="M7 4v16l13-8z"/></svg>Drive it!</button></div></div></div><div id="ride" hidden><div class="pill" id="stars"><svg viewBox="0 0 24 24" ><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg><span></span></div><button class="pill" id="view"></button><div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="M"><svg viewBox="0 0 24 24"><path d="m12 2 8 8h-5v12H9V10H4z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div><div id="bot"><div><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><button class="rb" id="turn"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.700 5.800l-2.900.8A5 5 0 0 0 8.300 8.700L11 11.500H3V3.500l3.200 3.200A8 8 0 0 1 12 4zM4.300 14.200l2.900-.8a5 5 0 0 0 8.500 1.900L13 12.500h8v8l-3.200-3.200A8 8 0 0 1 4.300 14.200z"/></svg>Turn</button></div><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div></div><div id="say" role="status" hidden></div><div id="list" hidden><div><h2>My railways</h2><div class="rows" id="mine"></div><h2>Ready-made</h2><div class="rows" id="ready"></div><h2 id="oldh">More of my railways</h2><div class="rows" id="olds"></div><div id="lb"><button id="fresh">Start fresh</button><button id="shut">Close</button></div></div></div><div id="rugs" hidden><div><h2>Pick a rug</h2><div class="rows" id="rugrow"></div><div id="lb2"><button id="wide"></button><button id="black"></button><button id="rshut">Close</button></div></div></div>',Ar=null;function dy(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+uy+"</style>"+fy;let s={host:e},r=M=>n.getElementById(M),a=(M=0,O=0,U=0)=>new Q(M,O,U),o=7,l=()=>(o=o*16807%2147483647)/2147483647,c=new URLSearchParams(t.test||""),u=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,m=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,p=!1,f=(M,...O)=>{try{return t[M]?.(...O)}catch(U){console.warn("builder",M,U)}},v=M=>f("talk",M),E;try{E=new xh({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}E.shadowMap.enabled=!0,E.shadowMap.type=Mr,E.toneMapping=No,E.toneMappingExposure=.86;let _=Math.min(devicePixelRatio||1,m?1.25:1.75);c.has("lo")&&(_=.3),E.setPixelRatio(_);let g=new Gs,w=new Yn(42,1,.4,1500);{let M=new Ea(E);g.environment=M.fromScene(new Mh,.04).texture,g.environmentIntensity=.5,M.dispose()}function D(M,O,U,z){let $=document.createElement("canvas");$.width=M,$.height=O,U($.getContext("2d"),M,O);let ht=new fa($);return ht.colorSpace=qn,ht.anisotropy=4,z&&(ht.wrapS=ht.wrapT=_r,ht.repeat.set(...z)),ht}let R=(M,O,U)=>(z,$,ht)=>{z.fillStyle=M,z.fillRect(0,0,$,ht);for(let k=0;k<U;k++){let J=l()*ht,rt=2+l()*7,Mt=l()*6;z.strokeStyle=O,z.globalAlpha=.05+l()*.17,z.lineWidth=.6+l()*2.2,z.beginPath();for(let At=0;At<=$;At+=16)z.lineTo(At,J+Math.sin(At/$*Math.PI*2+Mt)*rt);z.stroke()}z.globalAlpha=1},G=D(512,256,R("#e8c08a","#8d5a28",150),[1,1]);g.background=D(1024,512,(M,O,U)=>{let z=M.createLinearGradient(0,0,0,U);z.addColorStop(0,"#fff0d6"),z.addColorStop(.5,"#eebf8c"),z.addColorStop(1,"#96603a"),M.fillStyle=z,M.fillRect(0,0,O,U),M.filter="blur(16px)";for(let[$,ht,k,J,rt]of[[120,70,130,150,"#fffbe9"],[270,70,130,150,"#fffbe9"],[470,130,90,170,"#c4653f"],[570,90,120,210,"#7d9fae"],[720,60,150,170,"#fffbe9"],[900,120,80,190,"#d9a441"]])M.fillStyle=rt,M.fillRect($,ht,k,J)}),g.background.mapping=ba,g.backgroundBlurriness=.12,g.fog=new ro("#e9bd8c",90,330);let F=new xa("#ffe9c4",3.3);F.castShadow=!0,F.shadow.mapSize.set(2048,2048),F.shadow.bias=-4e-4,F.shadow.normalBias=.05,Object.assign(F.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:140}),g.add(F,F.target,new Ro("#fff6e6","#8d6a44",.3)),F.intensity=3.2,F.shadow.mapSize.set(m?1536:2560,m?1536:2560),F.shadow.normalBias=.09;let b=new Sn({vertexColors:!0,roughness:.36,metalness:0}),I=new Sn({color:"#f2b632",roughness:.24,metalness:.75}),et=new on,X=new gi,tt=new Ai;function d(M,O,U=0,z=0,$=0,ht=0,k=0,J=0,rt=1,Mt=rt,At=rt){let Ct=M.index?M.toNonIndexed():M.clone();Ct.applyMatrix4(et.compose(a(U,z,$),X.setFromEuler(tt.set(ht,k,J)),a(rt,Mt,At)));let Ut=new Ie(O),Pt=Ct.attributes.position.count,V=new Float32Array(Pt*3);for(let Ot=0;Ot<Pt;Ot++)Ut.toArray(V,Ot*3);Ct.setAttribute("color",new Zn(V,3));for(let Ot in Ct.attributes)["position","normal","color"].includes(Ot)||Ct.deleteAttribute(Ot);return Ct}function dt(M,O=b){let U=new nn(Ra(M),O);return U.castShadow=U.receiveShadow=!0,U}let A=(M,O,U,z=.12)=>new yh(M,O,U,1,Math.min(z,M/2.1,O/2.1,U/2.1)),H=(M,O,U,z=20)=>new ji(M,O,U,z),Z=(M,O=16)=>(m&&(O=Math.min(O,12)),new yr(M,O,Math.ceil(O*.7))),Y=Math.PI/2,Nt=(M,O,U)=>{let z=new Bi([[-O/2,0],[O/2,0],[O/2,.18],[0,U],[-O/2,.18]].map(ht=>new Ft(...ht))),$=new Qi(z,{depth:M,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return $.translate(0,0,-M/2),$.rotateY(Y),$},gt=(M,O,U=.24)=>[d(Z(.085,10),"#1a1210",U,M,O),d(Z(.085,10),"#1a1210",-U,M,O)],vt=.5,bt=.78,oe=g,_e=[[-1.3,.02],[-1.3,vt-.07],[-1.23,vt],[-bt-.2,vt],[-bt-.17,vt-.16],[-bt+.17,vt-.16],[-bt+.2,vt],[bt-.2,vt],[bt-.17,vt-.16],[bt+.17,vt-.16],[bt+.2,vt],[1.23,vt],[1.3,vt-.07],[1.3,.02]],yt=[[-1.3,.02],[-1.3,vt-.07],[-1.23,vt],[1.23,vt],[1.3,vt-.07],[1.3,.02]],Kt=new Sn({map:G,roughness:.5,side:$n}),le=new Sn({color:"#8a5c2c",roughness:.7,side:$n}),ye=new Sn({color:"#d9432f",roughness:.36,side:$n});function jt(M,O,U=!0){let z=[],$=[],ht=[],k=O.length,J=(Mt,At)=>[Mt.p.x+Mt.s.x*At[0],Mt.p.y+At[1],Mt.p.z+Mt.s.z*At[0]];for(let Mt=0;Mt<(U?k:k-1);Mt++){let At=O[Mt],Ct=O[(Mt+1)%k],Ut=z.length/3;M.forEach(Pt=>{z.push(...J(Pt,At),...J(Pt,Ct));let V=(Math.abs(Pt.t.x)>.7?Pt.p.x:Pt.p.z)/9;$.push(V,At[0]*.22+At[1]*.2,V,Ct[0]*.22+Ct[1]*.2)});for(let Pt=0;Pt<M.length-1;Pt++,Ut+=2)ht.push(Ut,Ut+2,Ut+1,Ut+1,Ut+2,Ut+3)}let rt=new Pn;return rt.setAttribute("position",new sn(z,3)),rt.setAttribute("uv",new sn($,2)),rt.setIndex(ht),rt.computeVertexNormals(),rt}let de=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],pn=["red","blue","yellow","purple","orange","white","black"],ve=(M,O,U,z=1)=>[d(H(.26*z,.34*z,1.5*z,10),"#9a6435",O,.75*z,U),d(Z(1.35*z,12),M,O,2.5*z,U),d(Z(.85*z,10),M,O+.75*z,2*z,U+.3*z),d(Z(.8*z,10),M,O-.7*z,2.1*z,U-.2*z)],De=(M,O,U,z=1)=>[d(H(.07*z,.07*z,1*z,6),"#3f8a3a",O,.5*z,U),...[0,1,2,3,4].map($=>d(Z(.24*z,8),M,O+Math.cos($*1.257)*.3*z,1.05*z,U+Math.sin($*1.257)*.3*z,0,0,0,1,.6,1)),d(Z(.2*z,8),"#ffd23f",O,1.12*z,U)],Ge=(M,O,U,z)=>[d(H(.2,.32,U,8),"#a87442",M,U/2,O,0,0,.06),...[0,1,2,3,4,5].map($=>d(Z(1,8),$%2?z:"#4da24a",M+Math.cos($*1.047)*1.15,U-.12,O+Math.sin($*1.047)*1.15,0,-$*1.047,-.38,1.3,.16,.42)),d(Z(.3,8),"#7a4a22",M,U-.25,O)],Tt=(M,O,U=3.6,z=2.6)=>[d(A(U,z,3),M,0,z/2,0),d(Nt(U+.7,3.9,1.7),O,0,z,0),d(A(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),d(A(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),d(A(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],zt={tree:()=>[...ve("#5ba33f",-1.1,.4,1.15),...ve("#6fb04a",1.6,-1,.9),...ve("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([M,O,U])=>[d(H(.28*U,.34*U,U,8),"#9a6435",M,.5*U,O),d(new Oi(1.45*U,1.9*U,14),"#2f7a3f",M,1.7*U,O),d(new Oi(1.1*U,1.7*U,14),"#3a8c4a",M,2.8*U,O)]),jungle:()=>[...Ge(-1.2,.2,4.4,"#2f8a3c"),...Ge(1.5,-1,3.4,"#3b9a45"),d(Z(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...Ge(0,0,4.9,"#58b04a"),d(Z(.26,8),"#8a5a2c",.35,4.5,.2),d(Z(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([M,O,U])=>De(U,M,O,1.15)),bloom:()=>[...De("#ff5fa2",-1,.2,2.3),...De("#f2902f",1.5,-.7,1.8),...De("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([M,O,U])=>[d(H(.35*U,.5*U,1.4*U,12),"#f6ecd8",M,.7*U,O),d(new yr(1.15*U,16,8,0,Math.PI*2,0,Y),"#d9322a",M,1.3*U,O),...[0,1,2,3].map(z=>d(Z(.2*U,8),"#ffffff",M+Math.cos(z*1.57+.4)*.72*U,2.05*U,O+Math.sin(z*1.57+.4)*.72*U))]),house:()=>Tt("#f7e3b0","#c33a2a"),barn:()=>[...Tt("#c8372b","#7a4a35",4.6,3),d(A(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...Tt("#a9d3e8","#2f77b8"),d(A(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[d(H(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),d(new Oi(2,1.9,8),"#d9432f",0,7.1,0),d(A(1.1,1.8,.3),"#2f77b8",0,.9,2),d(H(.5,.5,.4),"#f2b632",0,5.7,1.6,Y)],boat:()=>[d(A(1.7,.7,3.4,.3),"#d9432f",0,.5,0),d(A(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),d(H(.08,.08,3.6,8),"#9a6435",0,2.5,.2),d(new Oi(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[d(A(1.6,1.6,1.6),"#d9432f",-.9,.8,0),d(A(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),d(A(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),d(new Oi(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Ht=Ra([d(H(.5,.5,.26,24),"#23262b",0,0,0,0,0,Y),d(H(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,Y),d(H(.13,.13,.36,12),"#23262b",0,0,0,0,0,Y),d(A(.33,.65,.14,.02),"#23262b"),d(A(.33,.14,.65,.02),"#23262b")]),ne=M=>d(H(.2,.2,.3,10),"#c9ccd1",0,.62,M,Y),Yt=(M,O)=>[d(A(1.8,.36,O,.12),"#23262b",0,.75,0),d(A(1.95,.3,O,.1),M,0,1.05,0),d(A(.18,.75,O,.07),M,.9,1.45,0),d(A(.18,.75,O,.07),M,-.9,1.45,0),d(A(1.95,.75,.18,.07),M,0,1.45,O/2-.09),d(A(1.95,.75,.18,.07),M,0,1.45,-O/2+.09),ne(O/2+.05),ne(-O/2-.05)],Pe=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],fe=(M,O=11,U=.42)=>[...Array(O)].map((z,$)=>d(Z(U,8),Array.isArray(M)?M[$%M.length]:M,Math.sin($*2.4)*.5,1.45+$%3*.17,($/(O-1)-.5)*2.5)),He={0:M=>[...Dt(1).map(O=>O.clone().translate(0,.95,.75)),...Dt(2).map(O=>O.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(M=>[d(H(.26,.26,2.9,14),"#9a6435",M[0],M[1],0,Y),d(H(.21,.21,2.94,14),"#ecc78f",M[0],M[1],0,Y)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([M,O,U,z])=>[d(A(.95,.95,.95),z,M,O,U,0,.2),d(A(1,.98,.22,.03),"#ffd23f",M,O,U,0,.2),d(Z(.18,8),"#ffd23f",M+.12,O+.55,U),d(Z(.18,8),"#ffd23f",M-.12,O+.55,U)]),3:()=>[0,1,2,3,4].flatMap(M=>[d(H(.025,.025,2,4),"#7a5a40",Math.sin(M*2.5)*.35,2.3,(M-2)*.5),d(Z(.55,12),Pe[M],Math.sin(M*2.5)*.5,3.5+M%2*.55,(M-2)*.62,0,0,0,1,1.18,1)]),4:()=>fe("#22252b"),6:()=>[-.95,0,.95].flatMap(M=>[d(Z(.42,10),"#ffd23f",0,1.6,M,0,0,0,1,.85,1.25),d(Z(.3,10),"#ffd23f",0,2.12,M+.25),d(new Oi(.13,.3,8),"#f2902f",0,2.08,M+.62,Y),...gt(2.2,M+.5,.13)]),7:()=>fe(Pe,13,.36),8:()=>fe("#f2b632"),9:()=>[d(A(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),d(new _i(.42,.17,8,18),"#e2382c",.1,1.88,.6,Y),d(Z(.35,10),"#ffd23f",-.25,1.95,-.75)]},$e=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function Qe(M,O){let U=new ti,z=dt(M);U.add(z),U.userData={body:z,half:O},U.wheels=[];for(let $ of[O*.6,-O*.6])for(let ht of[-bt,bt]){let k=new nn(Ht,b);k.castShadow=!0,k.position.set(ht,.4,$),U.add(k),U.wheels.push(k)}return oe.add(U),U}function j(M){let O=M===de[6]?"#d3203a":"#23262b",U=Qe([d(A(1.75,.42,4.5,.14),O,0,.75,0),d(H(.86,.86,2.7,32),M,0,1.72,.55,Y),d(H(.9,.9,.5,32),"#23262b",0,1.72,1.85,Y),d(H(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,Y),d(A(1.8,.32,.4,.1),M,0,.72,2.25),d(A(1.85,2,1.5,.14),M,0,1.9,-1.35),d(A(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),d(A(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),d(H(.36,.26,.95,22),"#23262b",0,2.85,1.55),d(Z(.13,10),"#1a1210",.27,1.88,2.17),d(Z(.13,10),"#1a1210",-.27,1.88,2.17),d(new _i(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),ne(-2.35)],2.25),z=new nn(Ra([d(new _i(.87,.07,8,30),"#fff",0,1.72,1.55),d(new _i(.87,.07,8,30),"#fff",0,1.72,-.3),d(new _i(.7,.07,8,28),"#fff",0,1.72,2.12),d(Z(.4),"#fff",0,2.55,.5),d(new _i(.36,.06,8,22),"#fff",0,3.3,1.55,Y)]),I);return z.castShadow=!0,U.add(z),U}let wn=()=>[0,1,2,3].flatMap(M=>[d(A(.24,4,.16,.05),"#9a6435",Math.sin(M*Y)*2,Math.cos(M*Y)*2,0,0,0,-M*Y),d(A(1,2.9,.08,.03),M%2?"#ffffff":"#f2b632",Math.sin(M*Y)*2.35+Math.cos(M*Y)*.52,Math.cos(M*Y)*2.35-Math.sin(M*Y)*.52,.02,0,0,-M*Y)]).concat(d(Z(.38),"#d9432f",0,0,.15)),me=(M,O,U=16)=>new Oi(M,O,U),Ae=(M,O,U=Math.PI*2)=>new _i(M,O,10,24,U),Gt=(M,O=0)=>new Eo(M,O),Ne={lighthouse:()=>[d(H(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(M=>d(H(1.5-M*.14,1.64-M*.14,1.5,24),M%2?"#ffffff":"#d9322a",0,1.6+M*1.5,0)),d(H(1.35,1.35,.3,24),"#33373f",0,8.5,0),d(H(.75,.75,1.3,16),"#ffe27a",0,9.3,0),d(me(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(M=4)=>[d(H(.62,.7,M,14),"#3f9a4c",0,M/2,0),d(Z(.62,12),"#3f9a4c",0,M,0),...[[1,.45],[-1,.62]].flatMap(([O,U])=>[d(H(.36,.36,1.3,10),"#3f9a4c",O*.95,M*U,0,0,0,Y),d(H(.36,.36,1.6,10),"#46a854",O*1.5,M*U+.75,0),d(Z(.36,10),"#46a854",O*1.5,M*U+1.55,0)]),d(Z(.32,8),"#f06aa0",.1,M+.62,0)],snowman:()=>[d(Z(1.5),"#ffffff",0,1.3,0),d(Z(1.1),"#ffffff",0,3.2,0),d(Z(.8),"#ffffff",0,4.7,0),d(me(.17,.8,10),"#f2802f",0,4.7,1.05,Y),d(Ae(.78,.2),"#d9322a",0,4.02,0,Y),d(A(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),d(H(.95,.95,.14,20),"#22262e",0,5.32,0),d(H(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(M=>d(Z(.13,8),"#22262e",0,M,1.05)),...gt(4.95,.68,.27).map(M=>M)],rocket:()=>[d(H(1.35,1.1,5,24),"#ffffff",0,3.9,0),d(me(1.35,2.4,24),"#d9322a",0,7.6,0),d(Ae(.62,.16),"#2f77b8",0,4.8,1.28),d(Z(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),d(H(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(M=>d(A(.3,2.4,1.7,.1),"#2f77b8",Math.sin(M*Y+.78)*1.55,1.6,Math.cos(M*Y+.78)*1.55,0,M*Y+.78)),d(H(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(M=1.6)=>[d(Ae(M,.38),"#8f929c",0,.12,0,Y),d(H(M,M,.1,24),"#72757f",0,.08,0)],volcano:()=>[d(new ji(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),d(H(1.15,1.3,.5,12),"#e2401f",0,5.6,0),d(Z(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([M,O])=>d(A(.7,O*2.4,.4,.15),"#f0561f",Math.sin(M)*(1.6+O*.55),5-O*1.2,Math.cos(M)*(1.6+O*.55),-.5*Math.cos(M),0,.5*Math.sin(M))),...[0,1,2].map(M=>d(Z(.8+M*.25,10),"#d8d3d0",.3+M*.6,7.2+M*1.1,-M*.3))],dino:(M="#55b04a",O="#f2d35a")=>[d(Z(1.7),M,0,2.5,0,0,0,0,.95,1,1.5),d(H(.6,1,3.2,14),M,0,4.4,2.6,.5),d(Z(1.05),M,0,6.1,3.5,0,0,0,.9,.85,1.25),d(me(.8,3.6,14),M,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(U=>d(H(.52,.6,1.9,12),M,U[0],.95,U[1])),...[-2.6,-1.5,-.4,.7,1.7].map((U,z)=>d(me(.5,1.1,4),O,0,[2.9,4.1,4.45,4.4,4.7][z],U)),...[.5,-.5].flatMap(U=>[d(Z(.24,10),"#ffffff",U,6.5,4.1),d(Z(.14,8),"#1a1210",U*1.05,6.52,4.3)]),d(Ae(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(M="#ff5f9e",O="#ffffff",U=4)=>[d(H(.17,.17,U,10),"#ffffff",0,U/2,0),d(H(1.5,1.5,.6,30),M,0,U+1.2,0,Y),d(Ae(1.02,.17),O,0,U+1.2,.25),d(Ae(.48,.17),O,0,U+1.2,.28),d(Ae(1.02,.17),O,0,U+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(M=>d(H(.34,.34,.85,14),M%2?"#ffffff":"#e02f45",0,.42+M*.85,0)),...[0,1,2,3,4].map(M=>d(H(.34,.34,.72,14),M%2?"#e02f45":"#ffffff",.85-Math.cos(M*.7+.3)*.85,4.3+Math.sin(M*.7+.3)*.95,0,0,0,-(M*.7+.3)))],cupcake:()=>[d(H(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),d(Z(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),d(Z(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),d(Z(.62),"#ffd0e2",0,3.35,0),d(Z(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((M,O)=>d(Z(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][O%3],Math.sin(O*2.4)*1.35,2.35+O%3*.12,Math.cos(O*2.4)*1.35))],coral:(M="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([O,U,z,$])=>[d(H(.24,.36,z,10),M,O-$*z*.4,z/2,U,0,0,$),d(Z(.42,10),M,O-$*z*.95,z,U)]).concat(d(Z(.9,10),M,0,.2,0,0,0,0,1.3,.5,1)),fish:(M="#ff9b2f",O="#ffffff")=>[d(Z(1),M,0,0,0,0,0,0,.55,.9,1.35),d(Z(.92),O,0,0,.25,0,0,0,.6,.97,.24),d(Z(.8),O,0,0,-.62,0,0,0,.56,.85,.2),d(me(.8,1.1,4),M,0,0,-1.65,Y,0,0,.35,1,1),d(me(.45,.8,4),M,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(U=>[d(Z(.2,8),"#ffffff",U,.22,.92),d(Z(.12,8),"#1a1210",U*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(M=>[0,1,2].map(O=>d(Z(.42,8),M%2?"#2f9a5a":"#49b86c",Math.sin(M*1.9)*.8+Math.sin(O*1.6+M)*.25,.6+O*1.05,Math.cos(M*1.9)*.6,0,0,Math.sin(O*2+M)*.35,.55,1.7,.4))),tower:(M,O,U=2.6)=>[d(A(U,M,U,.12),O,0,M/2,0),d(A(U*.7,.5,U*.7,.1),"#5a6070",0,M+.2,0),...[...Array(Math.floor(M/1.25)-0)].flatMap((z,$)=>[-1,0,1].flatMap(ht=>[d(A(.44,.6,.08,.02),($*3+ht*5+M|0)%4?"#ffe58a":"#9fdcf3",ht*U*.29,.95+$*1.2,U/2+.01),d(A(.08,.6,.44,.02),($+ht+M|0)%3?"#ffe58a":"#9fdcf3",U/2+.01,.95+$*1.2,ht*U*.29)])).filter((z,$)=>!0)],lamp:()=>[d(H(.13,.2,4.2,10),"#22262e",0,2.1,0),d(Z(.55,12),"#fff0b0",0,4.5,0),d(me(.6,.45,12),"#22262e",0,5.05,0)],rock:(M="#c9773f")=>[d(Gt(1.5,1),M,0,.9,0,.3,.4,0,1.2,1,1),d(Gt(.9,1),M,1.6,.5,.7,.9,0,0)],mesa:()=>[d(H(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),d(H(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),d(H(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>zt.palm(),boat:()=>zt.boat(),moonball:()=>[d(Z(1.5,20),"#fff3c2",0,0,0),d(Z(.35,8),"#ead89a",.5,.5,1.2),d(Z(.25,8),"#ead89a",-.5,-.2,1.35)],car:(M="#ffd23f")=>[d(A(1.7,.8,3.4,.25),M,0,.75,0),d(A(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),d(A(1.52,.2,1.6,.08),M,0,1.9,-.1),...[-1,1].flatMap(O=>[-.8,.8].map(U=>d(H(.42,.42,.3,14),"#1d1e22",U,.42,O*1.05,0,0,Y)))]},ge=(M,O,U,z,$)=>{let ht=new Bi;ht.absarc(0,0,O,U,z,!1),ht.absarc(0,0,M,z,U,!0);let k=new Qi(ht,{depth:$,bevelEnabled:!1,curveSegments:16});return k.rotateX(-Y),k},be=(M,O,U)=>{let z=new Bi;z.absarc(0,0,O,0,Math.PI,!1),z.absarc(0,0,M,Math.PI,0,!0);let $=new Qi(z,{depth:U,bevelEnabled:!1,curveSegments:20});return $.translate(0,0,-U/2),$};Object.assign(zt,{turntable:()=>[d(H(4,4.15,.45,36),"#7f858c",0,.22,0),d(H(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((M,O)=>d(A(.7,.14,.9,.04),"#686e75",Math.cos(O*.5236)*3.5,.46,Math.sin(O*.5236)*3.5,0,-O*.5236+Y)),d(A(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-bt,bt].map(M=>d(A(.32,.03,6,.01),"#a8763c",M,.69,0)),d(H(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),d(Z(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let M=Y-.95,O=Y+.95,U=5.4,z=[d(ge(3.2,8.6,M,O,3.6),"#c5bfb5",0,0,U),d(ge(2.9,5.1,M-.04,O+.04,.5),"#1f63c9",0,3.6,U),d(ge(4.8,7,M-.04,O+.04,.5),"#2f77d8",0,4.1,U),d(ge(6.7,8.9,M-.04,O+.04,.5),"#1f63c9",0,4.6,U)];for(let $ of[-1,0,1]){let ht=Y+$*.6;z.push(d(A(.3,2.7,1.7,.05),"#c8202c",Math.cos(ht)*3.15,1.4,U-Math.sin(ht)*3.15,0,ht),d(A(.36,.2,1.5,.03),"#f3e9dc",Math.cos(ht)*3.1,1.5,U-Math.sin(ht)*3.1,0,ht))}return z.map($=>($.rotateY(Math.PI),$))},peak:()=>[d(new ji(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),d(new ji(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),d(me(1.62,3,10),"#ffffff",0,6.3,0),d(Gt(.8,0),"#8b9096",-2.6,1.6,2,.4),d(Gt(.6,0),"#8b9096",2.7,1.4,1.7,.9),d(me(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),d(me(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...gt(5.9,1.28,.32).slice(0,0)],crane:()=>[d(A(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(M=>[-1.7,1.7].map(O=>d(H(.34,.34,4.2,12),"#e3b57a",M,2.4,O))),d(A(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),d(A(2,2,2.2,.15),"#f5c518",0,5.9,0),d(A(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(M=>[d(A(.24,.24,7.4,.03),"#f5c518",M,7,3.4,-.22),d(A(.24,.24,7.4,.03),"#f5c518",M,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(M=>[-.5,.5].map(O=>d(A(.13,1.35,.13,.02),M%2?"#2b2c31":"#f5c518",O,6.9+M*.33,.7+M*1.4,M%2?.6:-.6))),d(H(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),d(Z(.42,12),"#d9322a",0,3.1,6.6),d(Ae(.42,.12),"#2b2c31",0,2.4,6.6)].map(M=>M.translate(0,0,-1.6)),rainbow:()=>[d(be(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),d(be(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),d(be(2.25,2.85,1.8),"#ffd45e",0,1.2,0),d(be(1.7,2.3,1.85),"#5fc36b",0,1.2,0),d(be(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(M=>[d(A(2.9,1.3,1.9,.15),"#e8c08a",M*2.55,.6,0),d(Z(.8,12),"#ffffff",M*3.4,1.5,.7),d(Z(.95,12),"#eaf6fd",M*2.5,1.6,.8),d(Z(.7,12),"#ffffff",M*1.7,1.4,.7)])],helipad:()=>[d(A(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(M=>d(H(.36,.36,2.4,12),"#e3b57a",M[0],1.2,M[1])),d(Ae(2.5,.16),"#ffffff",0,2.74,0,Y,0,0,1,1,.35),...[-.8,.8].map(M=>d(A(.42,.06,2.6,.02),"#ffffff",M,2.78,0)),d(A(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(M=>[-3.4,3.4].map(O=>d(Z(.2,8),"#ffd23f",M,2.95,O)))],chopper:()=>[d(Z(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),d(Z(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),d(H(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,Y),d(A(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),d(A(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),d(H(.14,.14,.8,10),"#23262b",0,3.3,.2),d(A(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),d(A(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+Y),d(Z(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(M=>[d(H(.1,.1,3,8),"#c9ccd1",M,.2,.3,Y),d(H(.08,.08,.8,8),"#c9ccd1",M*.9,.6,1),d(H(.08,.08,.8,8),"#c9ccd1",M*.9,.6,-.4)])],logs:()=>{let M=(O,U,z,$,ht=.6,k=6)=>[d(H(ht,ht,k,14),$,O,U,z,Y),d(H(ht*.8,ht*.8,k+.05,14),"#e6b98a",O,U,z,Y)];return[d(A(4.6,.4,5,.1),"#efcb95",0,.2,0),...M(-1.3,1,0,"#b06a3a"),...M(0,1,0,"#9c4f28"),...M(1.3,1,0,"#a85c30"),...M(-.65,2.05,0,"#9c4f28"),...M(.65,2.05,0,"#b06a3a"),...M(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(O=>[-1.6,1.6].map(U=>d(H(.18,.18,2.6,8),"#e3b57a",O,1.3,U)))]},dumper:()=>[d(A(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),d(A(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),d(A(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),d(A(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),d(A(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),d(A(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),d(A(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((M,O)=>d(Z(.55,8),O%2?"#9a7048":"#7a5636",Math.sin(O*2.4)*.7,1.85+O%3*.15,-1.1+Math.cos(O*2.4)*1)),...[-1.7,1.7].flatMap(M=>[-1.2,1.2].map(O=>d(H(.7,.7,.5,18),"#1d1e22",O,.7,M,0,0,Y)))],blackbridge:()=>{let M=[d(A(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let O of[-1.5,1.5]){M.push(d(A(8.2,.4,.3,.03),"#202126",0,.8,O),d(A(5.4,.36,.3,.03),"#202126",0,4,O));for(let U of[-1,1])M.push(d(A(.3,3.6,.3,.03),"#202126",U*3.3,2.4,O,0,0,U*.42));for(let[U,z]of[[-1.8,.5],[0,-.5],[1.8,.5]])M.push(d(A(.2,3.7,.2,.02),"#202126",U,2.4,O,0,0,z))}for(let O of[-2.4,0,2.4])M.push(d(A(.25,.25,3.2,.03),"#202126",O,4,0));for(let O of[-3.4,3.4])M.push(d(A(.8,.9,3,.08),"#33353b",O,.45,0));return M},cactus:()=>[...Ne.cactus(4)],pond:()=>[d(H(3.3,3.4,.16,30),"#e3c587",0,.08,0),d(H(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([M,O,U])=>[d(H(U,U,.06,14),"#3f9a4c",M,.24,O)]),d(Z(.22,8),"#ff8fc0",1.2,.4,.8),d(Gt(.55),"#8f949c",2.6,.3,-1.5),d(Gt(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>Ne.rock("#9aa0a8"),volcano:()=>Ne.volcano(),coral:()=>[...Ne.coral("#f0567a"),...Ne.coral("#ff9b4f").map(M=>M.scale(.7,.7,.7).translate(2,0,1.2)),...Ne.weed().map(M=>M.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>Ne.tower(8.4,"#6f8fb5",3),lighthouse:()=>Ne.lighthouse(),snowman:()=>Ne.snowman(),rocket:()=>Ne.rocket(),lolly:()=>[...Ne.lolly(),...Ne.lolly("#5cb8ff","#ffffff",2.4).map(M=>M.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...Ne.cane(),...Ne.cane().map(M=>M.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>Ne.cupcake(),auto:()=>Ne.car("#e8433c"),lamp:()=>Ne.lamp(),castle:()=>[d(A(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(M=>[-1.7,1.7].flatMap(O=>[d(H(.85,.95,4.6,14),"#b7bbc8",M,2.3,O),d(me(1.15,1.9,14),"#7a3aa3",M,5.5,O)])),...[-1.6,-.55,.55,1.6].map(M=>d(A(.6,.6,3.7,.05),"#c9ccd6",M,3.2,0)),d(A(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),d(H(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),d(A(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[d(H(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),d(H(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),d(H(.35,.5,2,14),"#c5bfb5",0,1.6,0),d(H(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),d(me(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(M=>d(Z(.17,8),"#cdeefa",Math.cos(M*1.05)*1.5,2+M%2*.4,Math.sin(M*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(M=>[d(Ae(3,.14),"#e2382c",0,4.1,M),d(A(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,M*1.7,0,0,-.5),d(A(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,M*1.7,0,0,.5),...[0,1,2,3].map(O=>d(A(.12,6,.12,.02),"#ffd23f",0,4.1,M,0,0,O*Math.PI/4))]),d(H(.35,.35,2.2,14),"#2f77b8",0,4.1,0,Y),...[...Array(8)].map((M,O)=>d(A(.95,.8,1,.18),Pe[O%5],Math.cos(O*.785)*3,4.1+Math.sin(O*.785)*3-.35,0)),d(A(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[d(H(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((M,O)=>d(A(1.05,2.42,.12,.02),"#e2382c",Math.sin(O*.785)*2.86,1.2,Math.cos(O*.785)*2.86,0,O*.785)),d(me(3.4,2.3,16),"#e2382c",0,3.5,0),d(me(1.5,1.05,16),"#ffd23f",0,4.3,0),d(H(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),d(A(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),d(A(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[d(Z(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),d(Ae(2.17,.16),"#ffd23f",0,6.4,0,Y),d(Ae(1.8,.13),"#ffffff",0,7.7,0,Y),d(Ae(1.8,.13),"#ffffff",0,5.1,0,Y),d(A(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(M=>d(H(.035,.035,2.2,5),"#6b4a2a",M[0],3.4,M[1])),d(H(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[d(new yr(2.9,20,10,0,Math.PI*2,0,Y),"#cfe9f7",0,.2,0),d(Ae(2.9,.24),"#8d99a5",0,.25,0,Y),d(A(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),d(A(.9,1.1,.12,.04),"#23303b",0,.7,3.42),d(H(.05,.05,1.5,6),"#8d99a5",0,3.6,0),d(Z(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[d(H(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),d(me(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),d(me(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),d(A(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),d(Z(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[d(H(1.6,1.9,.5,14),"#a87442",0,.25,0),d(Z(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((M,O)=>d(Z(.26,8),O%2?"#5fc36b":"#ff9b2f",...M))],chest:()=>[d(A(3,1.4,2,.12),"#9a5a2a",0,.7,0),d(H(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,Y),...[-1,1].map(M=>d(A(.28,1.5,2.1,.04),"#f2b632",M,.75,0)),d(A(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((M,O)=>d(Z(.22,8),O%3?"#ffd23f":"#e2382c",-1.1+O*.27,1.55,.72))],rug:()=>[d(A(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),d(A(5.8,.13,5.8,.04),"#7d4137",0,.09,0),d(A(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([M,O,U])=>[...[0,1,2,3,4,5].map(z=>d(Z(.4,8),U,M+Math.cos(z*1.05)*.5,.18,O+Math.sin(z*1.05)*.5,0,0,0,1,.12,1)),d(Z(.25,8),"#b98a3c",M,.2,O,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(M=>[d(A(2.6,.4,6,.06),"#26272c",0,.22+M*.42,0,0,M*.5-.4),...[-bt,bt].map(O=>d(A(.18,.1,5.8,.02),"#8b9096",O*Math.cos(M*.5-.4),.46+M*.42,-O*Math.sin(M*.5-.4),0,M*.5-.4))])}),Object.assign(He,{5:M=>[d(A(1.9,1.35,3.3,.12),"#fff2c2",0,1.85,0),d(A(2.1,.3,3.6,.12),M,0,2.65,0),...[-1,1].flatMap(O=>[-1,0,1].map(U=>d(A(.08,.6,.65,.03),"#9fdcf3",O*.95,1.95,U)))],10:()=>[d(H(.5,.5,2,16),"#ffffff",0,1.9,-.2,Y),d(me(.5,.9,16),"#e2382c",0,1.9,1.25,Y),...[0,1,2,3].map(M=>d(A(.12,.6,.6,.03),"#2f77b8",Math.sin(M*Y)*.55,1.9+Math.cos(M*Y)*.55,-1,0,0,-M*Y)),d(Z(.2,8),"#5cc8ff",0,2.38,.3)],11:()=>Ne.dino().map(M=>M.scale(.33,.33,.33).translate(0,1.2,-.1)),12:()=>[d(H(.75,.75,.6,20),"#ffd0e2",0,1.65,0),d(H(.55,.55,.5,20),"#ffffff",0,2.15,0),d(H(.05,.05,.45,6),"#5cb8ff",0,2.6,0),d(Z(.11,8),"#ff9b2f",0,2.88,0),...[0,1,2,3,4,5].map(M=>d(Z(.1,8),"#e2382c",Math.cos(M*1.05)*.62,2,Math.sin(M*1.05)*.62))],pumpkins:()=>fe("#f2801b",7,.45),teddies:()=>[-.6,.5].flatMap(M=>[d(Z(.4,10),"#a8703f",0,1.6,M),d(Z(.32,10),"#b98050",0,2.15,M+.05),...[-1,1].map(O=>d(Z(.13,8),"#a8703f",O*.25,2.42,M)),...gt(2.2,M+.34,.11)])});let B=[4,1,2,6,7,8,"pumpkins","teddies"],S=["#e2b548","#e6ecf1","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff7a3c"],at=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],Dt=M=>{let[O,U,z]=at[M]||at[1],$=[],ht=(...V)=>$.push(...V),k="#1a1210",J=(V,Ot,Me,Zt,Xe,mn=1,In=1,ws=1,ni=12)=>ht(d(Z(V,ni),Ot,Me,Zt,Xe,0,0,0,mn,In,ws)),rt=(V,Ot,Me,Zt,Xe,mn,In=0,ws=0,ni=10)=>ht(d(me(V,Ot,ni),Me,Zt,Xe,mn,In,0,ws)),Mt=V=>[1,-1].forEach(V),At=(V=U)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(Ot=>ht(d(H(.18,.18,.55,10),V,Ot[0],.27,Ot[1]))),Ct=(V=1.98,Ot=.95,Me=.24)=>ht(...gt(V,Ot,Me)),Ut=(V=U,Ot=z)=>{J(.8,V,0,.95,0,1,1,1.2,14),J(.6,U,0,1.8,.45,1,1,1,14),J(.36,Ot,0,1.62,.85,1.1,.8,.8),At(),Ct()},Pt=(V=z,Ot="#ffffff")=>{J(.68,U,0,.95,0,.95,1.15,1,14),J(.48,Ot,0,.85,.28,.95,1.15,.9),J(.5,U,0,1.85,.1,1,1,1,14),rt(.17,.42,V,0,1.82,.68,Y),Mt(Me=>{J(.36,U,Me*.68,1,-.05,.35,1.3,1),J(.18,V,Me*.24,.08,.2,1,.5,1.4,8)}),Ct(2,.5,.19)};switch(O){case"Cow":Ut(),Mt(V=>{rt(.11,.4,"#e8d2a4",V*.3,2.4,.4),J(.2,U,V*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(V=>J(.32,"#3a2b26",...V,1,1,1,8));break;case"Pig":Ut(),Mt(V=>rt(.2,.36,z,V*.36,2.32,.4,0,-V*.4));break;case"Sheep":J(.8,"#ffffff",0,1,0,1,1,1.2);for(let V=0;V<10;V++)J(.42,"#ffffff",Math.cos(V*2.4)*.6,1.15+Math.sin(V*1.7)*.4,Math.sin(V*2.4)*.75,1,1,1,8);J(.52,U,0,1.8,.6),J(.42,"#ffffff",0,2.25,.4,1,.8,1,8),Mt(V=>J(.2,U,V*.55,1.9,.5,1.5,.6,.6,8)),At(),Ct(1.95,1.06,.2);break;case"Crab":J(.95,U,0,.75,0,1.25,.7,.9,14),Mt(V=>{J(.12,U,V*.35,1.5,.35,1,2.4,1,8),J(.2,"#ffffff",V*.35,1.8,.4,1,1,1,8),J(.11,k,V*.36,1.82,.55,1,1,1,8),J(.42,U,V*1.5,1.05,.6,1,.8,.9),rt(.2,.6,U,V*1.62,1.5,.65,.2,-V*.3),[-.5,0,.5].forEach(Ot=>ht(d(H(.09,.09,.9,6),U,V*1.15,.35,Ot,0,0,V*.9)))}),ht(d(Ae(.3,.05,Math.PI),k,0,.8,.86,0,0,Math.PI));break;case"Seal":J(.75,U,0,.7,-.3,1,.85,1.7,14),J(.6,U,0,1.4,.65,1,1.15,1,14),J(.3,z,0,1.3,1.12,1.2,.75,.7),J(.1,k,0,1.42,1.32),Mt(V=>{J(.4,U,V*.85,.25,.4,1.2,.25,.7),J(.35,U,V*.35,.35,-1.7,.8,.25,1.2)}),Ct(1.68,1.14,.22);break;case"Duck":Pt(z,U);break;case"Pigeon":Pt(z,"#c3cddd");break;case"Parrot":Pt(z,z),Mt(V=>J(.3,"#2f77b8",V*.78,.85,-.1,.35,1.3,1.1)),ht(d(A(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Pt(z);break;case"Owl":Pt(z,"#e9d2b0"),Mt(V=>{J(.24,"#fff3d6",V*.2,1.98,.42,1,1,.5),rt(.13,.35,U,V*.3,2.4,.05)}),Ct(2,.58,.2);break;case"Camel":Ut(),J(.42,U,0,1.75,-.3,1,1,.9),J(.38,U,0,1.65,-.85,1,1,.9),Mt(V=>J(.14,U,V*.35,2.35,.35));break;case"Lizard":Ut(),rt(.42,1.9,U,0,.75,-1.5,-Y),[.1,-.4,-.9].forEach((V,Ot)=>rt(.18,.4,z,0,1.85-Ot*.12,V,0,0,4));break;case"Desert fox":Ut(),Mt(V=>rt(.24,.85,U,V*.36,2.55,.35,0,-V*.25)),J(.32,U,0,1.1,-1.3,.9,.9,1.7),J(.24,z,0,1.15,-1.8),J(.1,k,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":Ut(),Mt(V=>J(.22,U,V*.42,2.3,.35)),J(.1,O[0]==="P"?k:"#c93350",0,1.7,1.14);break;case"Reindeer":Ut(),Mt(V=>{ht(d(H(.06,.07,.9,6),"#6b4526",V*.35,2.65,.3,0,0,-V*.3),d(H(.05,.05,.5,6),"#6b4526",V*.62,2.85,.3,0,0,-V*1)),J(.17,U,V*.6,2.05,.35,1.5,.7,.6,8)}),J(.14,"#e2382c",0,1.72,1.14);break;case"Cat":Ut(),Mt(V=>rt(.2,.45,U,V*.36,2.38,.4,0,-V*.15,4)),ht(d(H(.1,.12,1.3,8),U,0,1.6,-1.15,-.5)),J(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":Ut(),Mt(V=>{J(.4,U,V*.5,2.35,.3,1,1,.35),J(.27,z,V*.5,2.35,.4,1,1,.35)}),ht(d(H(.05,.07,1.4,6),z,0,.9,-1.5,-1.2)),J(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":J(.7,U,0,.8,0,1,1.1,1,14),J(.75,U,0,1.9,.1,1.1,.9,1,14),Mt(V=>{ht(d(H(.04,.04,.7,6),U,V*.35,2.75,.1,0,0,-V*.3)),J(.15,z,V*.46,3.1,.1,1,1,1,8),J(.25,"#ffffff",V*.3,2.02,.68,1,1.2,.6),J(.13,k,V*.3,2.02,.84,1,1.2,.6,8),J(.2,U,V*.3,.12,.15)});break;case"Robot":ht(d(A(1.2,1.2,1,.15),U,0,.95,0),d(A(1.05,.85,.9,.15),U,0,2.05,0),d(A(.8,.4,.1,.04),"#23303b",0,2.1,.46),d(A(.6,.45,.1,.04),z,0,1,.52),d(H(.04,.04,.5,6),"#6b7680",0,2.7,0)),J(.14,"#e2382c",0,3,0),Mt(V=>{J(.09,z,V*.2,2.1,.52,1,1,1,8),ht(d(A(.3,.9,.35,.08),"#8d99a5",V*.82,.95,0),d(A(.4,.4,.6,.08),"#8d99a5",V*.32,.2,.05))});break;case"Space dog":case"Puppy":Ut(),Mt(V=>J(.24,O==="Puppy"?z:"#8a5a3a",V*.6,1.85,.3,.5,1.5,.9)),J(.12,k,0,1.74,1.14),ht(d(H(.08,.1,.7,8),U,0,1.5,-1,-.7)),O[0]==="S"?ht(d(Ae(.55,.12),"#e6ecf1",0,1.42,.25,Y+.2)):J(.3,z,.4,1.3,-.4);break;case"Monkey":Ut(),Mt(V=>J(.28,z,V*.62,1.9,.35,.5,1,1)),J(.42,z,0,1.9,.72,1,.9,.5),Ct(1.98,.97,.2),ht(d(Ae(.4,.08,4),U,0,1.4,-1.2,0,Y));break;case"Tiger":Ut(),Mt(V=>J(.2,U,V*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(V=>ht(d(Ae(.79-Math.abs(V)*.16,.07),"#2a1a12",0,.97,V))),J(.1,k,0,1.72,1.13);break;case"T. rex":J(.8,U,0,1.3,0,.9,1.15,1,14),J(.5,z,0,1.2,.42,.9,1.3,.7),J(.7,U,0,2.45,.45,.95,.8,1.25,14),ht(d(A(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),rt(.45,1.9,U,0,.9,-1.4,-Y-.2),Mt(V=>{ht(d(H(.26,.3,.9,10),U,V*.42,.42,0)),ht(d(H(.08,.08,.5,6),U,V*.62,1.6,.6,1))}),Ct(2.75,1.05,.32);break;case"Triceratops":Ut(),ht(d(H(.95,.95,.16,18),z,0,2.05,.1,Y-.2)),J(.62,U,0,1.8,.5),Mt(V=>rt(.11,.7,"#fff6df",V*.3,2.4,.95,.9)),rt(.1,.4,"#fff6df",0,1.85,1.3,.9),rt(.35,1.1,U,0,.8,-1.3,-Y),Ct(2,1.02,.26);break;case"Baby dino":Ut(),rt(.4,1.4,U,0,.75,-1.3,-Y),[.35,-.1,-.55].forEach((V,Ot)=>rt(.2,.45,"#ff6f9f",0,1.9-Ot*.05,V-.1,0,0,4));break;case"Gingerbread":J(.7,U,0,1,0,1,1.15,.4,14),J(.6,U,0,2.05,0,1,1,.42,14),Mt(V=>{J(.28,U,V*.8,1.25,0,1.5,.8,.7),J(.3,U,V*.36,.3,0,.9,1.3,.8),J(.09,k,V*.22,2.15,.24,1,1,1,8),J(.12,z,V*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(V=>J(.1,z,0,V,.28,1,1,1,8)),ht(d(Ae(.24,.045,Math.PI),z,0,2,.26,0,0,Math.PI));break;case"Unicorn":Ut(),rt(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([V,Ot],Me)=>J(.27,["#ff86bd","#c58bff","#5cc8ff"][Me],0,V,Ot,.8,1,1)),Mt(V=>rt(.13,.35,U,V*.3,2.42,.35)),J(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":J(.95,U,0,1.5,0,1,1.1,1,16);for(let V=0;V<8;V++){let Ot=V*.785+.39;J(.26,V%2?U:z,Math.cos(Ot)*.95,.24,Math.sin(Ot)*.95,1.3,.9,1.3),J(.26,U,Math.cos(Ot)*.65,.5,Math.sin(Ot)*.65)}Ct(1.65,.9,.3),ht(d(Ae(.24,.045,Math.PI),k,0,1.38,.94,0,0,Math.PI));break;case"Fish":ht(...Ne.fish(U,z).map(V=>V.translate(0,1.3,0)),d(H(.5,.6,.25,14),"#e8c08a",0,.12,0),d(H(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":J(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),ht(d(Ae(.92,.12),z,0,.7,-.1,Y,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(V=>J(.2,z,...V,1,.5,1,8)),J(.45,U,0,1.15,1.15),At(),Ct(1.3,1.52,.17);break;case"Raccoon":Ut(),Mt(V=>{J(.2,U,V*.42,2.3,.35),J(.22,"#2f333b",V*.25,1.97,.85,1.2,.8,.5,8)}),Ct(1.98,1,.24),[0,1,2,3].forEach(V=>J(.27,V%2?"#2f333b":U,0,1+V*.2,-1.1-V*.22)),J(.1,k,0,1.68,1.15);break;default:Ut()}return $};{let Ut=function(P,L,nt=6.5){let st=J((L?[...P,P[0]]:P).map(Mt),1).p,wt=st.length,It=st[0],re=st[wt-1];if(L)st.pop();else{let St=It.distanceTo(re),_t=0;for(let ct of st)_t=Math.max(_t,Math.abs((ct.x-It.x)*(re.z-It.z)-(ct.z-It.z)*(re.x-It.x))/(St||1));St>wt*.8&&_t<Math.max(1.3,St*.035)&&(st=J([It,re],1).p)}for(let St=0;St<400;St++){if(St>14&&St%6===0){let mt=0;for(let ut=0;ut<st.length;ut++)mt=Math.max(mt,Ct(st,ut,L));if(mt<1/nt)break}let _t=st,ct=_t.length;if(st=_t.map((mt,ut)=>!L&&(ut===0||ut===ct-1)?mt:a((_t[(ut+ct-1)%ct].x+2*mt.x+_t[(ut+1)%ct].x)/4,0,(_t[(ut+ct-1)%ct].z+2*mt.z+_t[(ut+1)%ct].z)/4)),St%20===19){let mt=J(L?[...st,st[0]]:st,1).p;L&&mt.pop(),st=mt}}if(L){let St=st.reduce((_t,ct)=>_t.add(ct),a()).multiplyScalar(1/st.length);st=st.map(_t=>_t.clone().sub(St).multiplyScalar(1.03).add(St))}let Rt=[],it=L?st.length/Math.round(st.length/3):3;for(let St=0;St<st.length-(L?it*.5:1);St+=it)Rt.push(st[Math.round(St)]);return L||Rt.push(st.at(-1)),Rt.map(St=>[+St.x.toFixed(2),+St.z.toFixed(2)])},Me=function(P){Pt=[],V=[],Ot=[];let L=P.lines.map(it=>({c:!!it.c,p:At(it.p,it.c),cut:[]})),nt=[],st=it=>{let St=nt.find(_t=>_t.p.distanceTo(it)<2.2);return St||(St={p:it.clone(),i:nt.length},nt.push(St)),St};L.forEach((it,St)=>{if(!it.c)for(let _t of[0,it.p.length-1]){let ct=it.p[_t],mt=null;if(L.forEach((ut,Bt)=>{ut.p.forEach((we,Re)=>{if(Bt===St&&Math.abs(Re-_t)<24)return;let ae=we.distanceTo(ct);ae<1.7&&(!mt||ae<mt.d)&&(mt={d:ae,mi:Bt,i:Re})})}),mt){let ut=L[mt.mi],Bt=ut.p.length;(ut.c||mt.i>6&&mt.i<Bt-7)&&ut.cut.push(mt.i),st(ut.p[ut.c||mt.i>6&&mt.i<Bt-7?mt.i:mt.i<=6?0:Bt-1])}else st(ct)}}),L.forEach((it,St)=>{let _t=[...new Set(it.cut)].sort((mt,ut)=>mt-ut).filter((mt,ut,Bt)=>!ut||mt-Bt[ut-1]>5),ct=it.p;if(it.c){if(!_t.length){let ut=ct.length-1,Bt=[];for(let ae=0;ae<ut;ae+=3)L.some((Fe,Ce)=>Fe.p.some((Oe,cn)=>cn%3||Ce===St&&Math.min(Math.abs(ae-cn),ut-Math.abs(ae-cn))<40?!1:(Oe.x-ct[ae].x)**2+(Oe.z-ct[ae].z)**2<9))&&Bt.push(ae);let we=0,Re=-1;if(Bt.length)for(let ae=0;ae<ut;ae+=4){let Fe=1e9;for(let Ce of Bt)Fe=Math.min(Fe,Math.abs(ae-Ce),ut-Math.abs(ae-Ce));Fe>Re&&(Re=Fe,we=ae)}_t=[we]}let mt=_t[0];ct=[...ct.slice(mt,-1),...ct.slice(0,mt+1)],_t=[0,..._t.slice(1).map(ut=>ut-mt),ct.length-1]}else _t=[0,..._t.filter(mt=>mt>6&&mt<ct.length-7),ct.length-1];for(let mt=0;mt<_t.length-1;mt++){let ut=ct.slice(_t[mt],_t[mt+1]+1);if(ut.length<4)continue;let Bt=st(ut[0]),we=st(ut.at(-1));Pt.push({q:ut,line:St,at:[Bt.i,we.i],ends:[null,null]})}}),V=nt.map((it,St)=>({p:it.p,i:St,legs:[],ways:[],arcs:{}})),Pt.forEach((it,St)=>{it.i=St,it.at.forEach((_t,ct)=>V[_t].legs.push({e:St,k:ct}))}),V.forEach(it=>{it.deg=it.legs.length});for(let it of Pt){let St=it.q.length,_t=it.at.map(ct=>{let mt=V[ct].deg;return mt<2?0:Math.round(Math.min(mt>2?9.5:5,(St-1)*.5*.4)/.5)});it.q[0]=V[it.at[0]].deg>1?V[it.at[0]].p.clone():it.q[0],Object.assign(it,J(it.q.slice(_t[0],St-_t[1]))),delete it.q}for(let it of V){it.legs.forEach((_t,ct)=>{let mt=Pt[_t.e].p,ut=_t.k?mt.at(-1):mt[0],Bt=_t.k?mt.at(-3):mt[2];_t.p=ut,_t.out=Bt.clone().sub(ut).normalize(),Pt[_t.e].ends[_t.k]=[it.i,ct]});let St=[];for(let _t=0;_t<it.legs.length;_t++)for(let ct=_t+1;ct<it.legs.length;ct++)St.push([_t,ct,Math.acos($(-it.legs[_t].out.dot(it.legs[ct].out),-1,1))]);it.ways=St.filter(_t=>_t[2]<1.92),it.legs.forEach((_t,ct)=>{it.deg>1&&!it.ways.some(mt=>mt[0]===ct||mt[1]===ct)&&it.ways.push(St.filter(mt=>mt[0]===ct||mt[1]===ct).sort((mt,ut)=>mt[2]-ut[2])[0])});for(let[_t,ct]of it.ways){let mt=it.legs[_t],ut=it.legs[ct],Bt=J(rt(mt.p,mt.out.clone().negate(),ut.p,ut.out));it.arcs[_t+"-"+ct]=Bt,it.arcs[ct+"-"+_t]={p:[...Bt.p].reverse(),len:Bt.len,n:Bt.n}}}let wt=[],It=Pt.map(it=>{let St=[];for(let _t=0;_t<it.p.length-1;_t+=4)St.push([_t,it.p[_t],it.p[Math.min(it.p.length-1,_t+4)]]);return St});for(let it=0;it<Pt.length;it++)for(let St=it;St<Pt.length;St++)for(let[_t,ct,mt]of It[it])for(let[ut,Bt,we]of It[St]){if(it===St&&ut<_t+16||Math.abs(ct.x-Bt.x)>5||Math.abs(ct.z-Bt.z)>5)continue;let Re=mt.x-ct.x,ae=mt.z-ct.z,Fe=we.x-Bt.x,Ce=we.z-Bt.z,Oe=Re*Ce-ae*Fe;if(Math.abs(Oe)<1e-6)continue;let cn=((Bt.x-ct.x)*Ce-(Bt.z-ct.z)*Fe)/Oe,Vn=((Bt.x-ct.x)*ae-(Bt.z-ct.z)*Re)/Oe;cn<0||cn>=1||Vn<0||Vn>=1||wt.push({a:it,b:St,da:(_t+cn*4)*.5,db:(ut+Vn*4)*.5,x:ct.x+Re*cn,z:ct.z+ae*cn})}Pt.forEach(it=>{it.low=[],it.h=new Float32Array(it.p.length)});let re=P.over||[],Rt=(it,St)=>{let _t=ut=>V[it.at[ut]].deg===1?1e3:0,ct=St+_t(0),mt=it.len-St+_t(1);for(let ut of it.low)ut<St?ct=Math.min(ct,St-ut-3.2):mt=Math.min(mt,ut-St-3.2);return[Math.min(30,ct),Math.min(30,mt)]};for(let it of wt){let St=[[it.b,it.db,it.a,it.da],[it.a,it.da,it.b,it.db]],_t=re.find(mt=>Math.hypot(mt[0]-it.x,mt[1]-it.z)<4);if(_t){let mt=Pt[it.a],ut=$(Math.round(it.da/.5),1,mt.p.length-2),Bt=mt.p[ut+1].clone().sub(mt.p[ut-1]);(Math.abs(Bt.x)>Math.abs(Bt.z)?1:2)===_t[2]&&St.reverse()}else Pt[it.a].line>Pt[it.b].line&&St.reverse();let ct=!1;for(let[mt,ut,Bt,we]of St){let Re=Pt[mt],ae=Pt[Bt],[Fe,Ce]=Rt(Re,ut);if(!(Math.min(Fe,Ce)<11||ae.h[$(Math.round(we/.5),0,ae.p.length-1)]>.4||Re.low.some(Oe=>Math.abs(Oe-ut)<3.2))){Re.p.forEach((Oe,cn)=>{let Vn=cn*.5-ut,Ts=Vn<0?1-k(3.2,Fe,-Vn):1-k(3.2,Ce,Vn);Re.h[cn]=Math.max(Re.h[cn],5*Ts)}),ae.low.push(we),ct=!0;break}}ct||Ot.push([it.x,it.z])}Pt.forEach(it=>{it.p.forEach((St,_t)=>{St.y=it.h[_t]})}),V.forEach(it=>{if(it.deg===1){let St=it.legs[0];St.p=St.k?Pt[St.e].p.at(-1):Pt[St.e].p[0]}}),V.forEach(it=>{let St=it.legs.map((mt,ut)=>it.ways.filter(Bt=>Bt[0]===ut||Bt[1]===ut));if(it.turns=it.deg<3?[]:it.legs.map((mt,ut)=>ut).filter(mt=>St[mt].some(ut=>St[ut[0]===mt?ut[1]:ut[0]].length>1)),!it.turns.length)return;let _t=(P.pts||[]).find(mt=>Math.hypot(mt[0]-it.p.x,mt[1]-it.p.z)<4),ct=mt=>Math.cos(Math.atan2(it.legs[mt].out.z,it.legs[mt].out.x)-_t[2]);it.sw=_t?[...it.turns].sort((mt,ut)=>ct(ut)-ct(mt))[0]:it.turns[(it.i+1)%it.turns.length]}),Xe=null},mn=function(P){Xe||(Xe=Pt.flatMap(wt=>[0,1].map(It=>{let[re,Rt]=wt.ends[It?0:1],it=V[re],St=it.ways.filter(_t=>_t[0]===Rt||_t[1]===Rt).map(_t=>it.legs[_t[0]===Rt?_t[1]:_t[0]]).map(_t=>_t.e*2+_t.k);return St.length?St:[wt.i*2+1-It]})));let L=Xe.map(()=>[]),nt=Xe.map(()=>1e9);Xe.forEach((wt,It)=>wt.forEach(re=>L[re].push(It)));let st=[];for(let wt of P)for(let It of[0,1])nt[wt*2+It]=0,st.push(wt*2+It);for(;st.length;){let wt=0;for(let re=1;re<st.length;re++)nt[st[re]]<nt[st[wt]]&&(wt=re);let It=st.splice(wt,1)[0];for(let re of L[It]){let Rt=nt[It]+Pt[re>>1].len+6;Rt<nt[re]&&(nt[re]=Rt,st.push(re))}}return nt},ws=function(P){let L=[[0,-1],[1,0],[0,1],[-1,0]],nt=9,st=P.cells||{},wt=(kt,$t)=>kt+","+$t,It=kt=>(kt+.5)*nt,re=kt=>st[kt],Rt=kt=>[0,1,2,3].filter($t=>kt[0]>>$t&1),it=kt=>kt[2]===1||kt[2]===2,St=[],_t=[],ct=new Set,mt=!P.big,ut=mt?7:0,Bt=mt?4:0,we=(kt,$t,xe)=>{let ke=st[wt(kt+L[xe][0],$t+L[xe][1])];return ke&&ke[0]>>(xe+2&3)&1},Re=kt=>!it(kt)&&Rt(kt).length!==2,ae=(kt,$t,xe,ke)=>{let En=[ke];for(let fn=0;fn<999;fn++){let Wn=wt(kt,$t)+":"+xe;if(ct.has(Wn))return null;if(ct.add(Wn),En.push([It(kt)+L[xe][0]*nt/2,It($t)+L[xe][1]*nt/2]),!we(kt,$t,xe))return{pts:En};kt+=L[xe][0],$t+=L[xe][1];let Mi=xe+2&3,bn=st[wt(kt,$t)];if(ct.add(wt(kt,$t)+":"+Mi),Re(bn))return En.push([It(kt),It($t)]),{pts:En};let bi=it(bn)?xe:Rt(bn).find(Cr=>Cr!==Mi);if(ct.has(wt(kt,$t)+":"+bi))return{pts:En,c:1};xe=bi}return{pts:En}},Fe=(kt,$t)=>{if(!kt||kt.pts.length<2)return;let xe=kt.pts;$t&&(xe=xe.slice(1)),xe.length>1&&St.push({p:Ut(xe.map(([ke,En])=>[ke+ut*nt,En+Bt*nt]),!!$t,3.9),...$t?{c:1}:{}})};for(let kt in st){let[$t,xe]=kt.split(",").map(Number),ke=st[kt];if(it(ke)&&_t.push([It($t)+ut*nt,It(xe)+Bt*nt,ke[2]]),Re(ke))for(let En of Rt(ke))Fe(ae($t,xe,En,[It($t),It(xe)]))}for(let kt in st){let[$t,xe]=kt.split(",").map(Number),ke=st[kt];for(let En of Rt(ke))if(!ct.has(kt+":"+En)){let fn=ae($t,xe,En,[It($t),It(xe)]);fn&&Fe(fn,fn.c&&fn.pts.length>4)}}let Ce=[];for(let kt in P.things||{}){let[$t,xe]=kt.split(",").map(Number),ke=P.things[kt];ke[0]==="rug"||ke[0]==="blackrail"||Ce.push([ke[0]==="critter"?"critter"+ke[1]:ke[0],It($t)+ut*nt,It(xe)+Bt*nt,0])}let Oe=P.water||{},cn=[],Vn=new Set,Ts=(kt,$t)=>Oe[wt(kt,$t)],Kn=(kt,$t)=>[It(kt)+ut*nt,It($t)+Bt*nt],$o=(kt,$t)=>kt+ut<0||$t+Bt<0||kt+ut>27||$t+Bt>15,sr=(kt,$t)=>[0,1,2,3].filter(xe=>Ts(kt+L[xe][0],$t+L[xe][1])),Ko=Object.keys(Oe).filter(kt=>Oe[kt]).map(kt=>kt.split(",").map(Number)),Eh=(kt,$t,xe)=>{let ke=[Kn(kt,$t)],En=(fn,Wn,Mi)=>{$o(fn+L[Mi][0],Wn+L[Mi][1])&&ke.push([Kn(fn,Wn)[0]+L[Mi][0]*nt/2,Kn(fn,Wn)[1]+L[Mi][1]*nt/2])};for(let fn=0;fn<600;fn++){let Wn=wt(kt,$t)+":"+xe,Mi=[kt+L[xe][0],$t+L[xe][1]];if(Vn.has(Wn))break;Vn.add(Wn),Vn.add(wt(...Mi)+":"+(xe+2&3)),[kt,$t]=Mi,ke.push(Kn(kt,$t));let bn=sr(kt,$t).filter(bi=>!Vn.has(wt(kt,$t)+":"+bi));if(sr(kt,$t).length!==2||!bn.length){sr(kt,$t).length===1&&En(kt,$t,xe);break}xe=bn[0]}return ke};for(let kt of[1,0])for(let[$t,xe]of Ko){let ke=sr($t,xe);if(!(kt&&ke.length===2)){for(let En of ke)if(!Vn.has(wt($t,xe)+":"+En)){let fn=Eh($t,xe,En);if(ke.length===1){let Wn=En+2&3;$o($t+L[Wn][0],xe+L[Wn][1])&&fn.unshift([Kn($t,xe)[0]+L[Wn][0]*nt/2,Kn($t,xe)[1]+L[Wn][1]*nt/2])}fn.length>1&&cn.push({p:fn.length>2?Ut(fn,!1,3.9):fn})}ke.length||cn.push({p:[[Kn($t,xe)[0]-1,Kn($t,xe)[1]],[Kn($t,xe)[0]+1,Kn($t,xe)[1]]],w:8})}}for(let[kt,$t]of Ko)if(Ts(kt+1,$t)&&Ts(kt,$t+1)&&Ts(kt+1,$t+1)){let[xe,ke]=Kn(kt,$t);cn.push({p:[[xe+3,ke+4.5],[xe+6,ke+4.5]],w:13})}let Th=[...(P.trains||[]).map(kt=>[kt[0],...kt[1].split(",").map(Number),kt[2]||[]]),...(P.off||[]).map(kt=>{let $t=Object.keys(st)[0];return $t?[kt[0],...$t.split(",").map(Number),kt[1]||[]]:null}).filter(Boolean)].slice(0,6).map(([kt,$t,xe,ke])=>[kt,...Kn($t,xe),0,ke.slice(0,57)]),jo=[];for(let kt in st){let $t=st[kt];if(!it($t)&&Rt($t).length>2&&L[$t[1]]){let[xe,ke]=kt.split(",").map(Number);jo.push([...Kn(xe,ke),+Math.atan2(L[$t[1]][1],L[$t[1]][0]).toFixed(2)])}}let Rr=Object.values(P.things||{}).map(kt=>kt[0]),rr={big:1,lines:St,toys:Ce,over:_t,water:cn,trains:Th,pts:jo,name:P.name||"Old railway"};return Rr.includes("rug")||(rr.land=P.map|0),Rr.includes("blackrail")&&(rr.dark=1),rr},K=function(P,L){An=P?266:130,Rn=P?158:90;let nt=P?14:9;li.scale.set((An+nt*2)/150,1,(Rn+nt*2)/108),li.position.set(An/2,0,Rn/2),Ca.map.repeat.set(P?48:26,P?30:18),Ca.map.needsUpdate=!0,Es.position.set(An/2,-.56,Rn/2);let st=Hi[L]?L:-1;st>=0&&st!==Pa&&(hi?.material.map.dispose(),hi||(hi=new nn(li.children[1].geometry,new Sn({roughness:1})),hi.rotation.x=-Y,hi.position.y=-.02,hi.receiveShadow=!0,li.add(hi)),hi.material.map=Sh(st),hi.material.needsUpdate=!0,Pa=st),li.children[1].visible=st<0,hi&&(hi.visible=st>=0),F.intensity=st===4?2:3.2,F.color.copy(T),st===4&&F.color.set("#c9d6ff"),g.environmentIntensity=st===4?.36:.5},Ln=function(P){if(Ue[P])return Ue[P]();if(/^eng/.test(P))return Xt(+P.slice(3));if(/^wag/.test(P))return Wt(isNaN(P.slice(3))?P.slice(3):+P.slice(3),0);let L=he[P]||(P.startsWith("critter")?1.5:1.2),nt;try{nt=P.startsWith("critter")?Dt(+P.slice(7)):P==="auto"?Ne.car("#e2382c"):Qt(P)}catch{nt=Qt("tree")}let st=Se(nt);if(st.children[0].scale.setScalar(L),P==="helipad"){let wt=Se(Qt("chopper"));wt.position.y=3,st.add(wt),wt.visible=!1}return st},$=(P,L,nt)=>Math.max(L,Math.min(nt,P)),ht=(P,L,nt)=>P+(L-P)*nt,k=(P,L,nt)=>{let st=$((nt-P)/(L-P),0,1);return st*st*(3-2*st)},J=(P,L=.5)=>{let nt=[0];for(let Rt=1;Rt<P.length;Rt++)nt.push(nt[Rt-1]+P[Rt].distanceTo(P[Rt-1]));let st=nt.at(-1),wt=Math.max(2,Math.round(st/L)),It=[],re=0;for(let Rt=0;Rt<=wt;Rt++){let it=st*Rt/wt;for(;re<P.length-2&&nt[re+1]<it;)re++;It.push(a().lerpVectors(P[re],P[re+1],$((it-nt[re])/(nt[re+1]-nt[re]||1),0,1)))}return{p:It,len:st,n:It.length-1}},rt=(P,L,nt,st)=>{let wt=Math.max(.05,Math.acos($(L.dot(st),-1,1))),It=Math.min(1.1,4/3*Math.tan(wt/4)/(2*Math.sin(wt/2))),re=P.distanceTo(nt)*It,Rt=P.clone().addScaledVector(L,re),it=nt.clone().addScaledVector(st,-re),St=[];for(let _t=0;_t<=30;_t++){let ct=_t/30,mt=1-ct;St.push(a().addScaledVector(P,mt*mt*mt).addScaledVector(Rt,3*mt*mt*ct).addScaledVector(it,3*mt*ct*ct).addScaledVector(nt,ct*ct*ct))}return St},Mt=P=>a(P[0],0,P[1]),At=(P,L)=>{if(P.length<3)return J(P.map(Mt)).p;let nt=new pa(P.map(Mt),!!L,"centripetal");return J(nt.getPoints(P.length*8)).p},Ct=(P,L,nt)=>{let st=P.length,wt=P[nt?(L+st-3)%st:Math.max(0,L-3)],It=P[L],re=P[nt?(L+3)%st:Math.min(st-1,L+3)],Rt=It.x-wt.x,it=It.z-wt.z,St=re.x-It.x,_t=re.z-It.z,ct=Math.hypot(Rt,it),mt=Math.hypot(St,_t);return ct<.1||mt<.1?0:Math.abs(Math.atan2(Rt*_t-it*St,Rt*St+it*_t))/((ct+mt)/2)},Pt=[],V=[],Ot=[],Zt=(P,L)=>{let nt=P.ways.filter(st=>st[0]===L||st[1]===L).sort((st,wt)=>st[2]-wt[2]).map(st=>st[0]===L?st[1]:st[0]);return nt.length?P.sw!==void 0&&nt.includes(P.sw)?P.sw:nt[0]:null},Xe=null,In=(P,L,nt=1e9)=>{let st=null,wt=nt;for(let It of Pt)It.p.forEach((re,Rt)=>{let it=Math.hypot(re.x-P,re.z-L);it<wt&&(wt=it,st={e:It,i:Rt,p:re,d:it})});for(let It of V)for(let[re,Rt]of It.ways)It.arcs[re+"-"+Rt].p.forEach((it,St)=>{let _t=Math.hypot(it.x-P,it.z-L);_t<wt&&(wt=_t,st={n:It,w:re+"-"+Rt,i:St,p:it,d:_t})});return st},ni=(P,L=.42,nt={})=>new Sn({color:P,roughness:L,side:$n,...nt}),Cf=(P,L)=>{let nt=new nn(P,L);return nt.castShadow=nt.receiveShadow=!0,g.add(nt),nt},An=130,Rn=90,ss=new ti;g.add(ss),g.fog=null;let Ks=(P,L,nt)=>{let st=D(P,L,nt);return st.anisotropy=8,st},js=150,Qs=108,tr=m?10:14,Zo=Ks(js*tr,Qs*tr,(P,L,nt)=>{let st=(()=>{let ut=23;return()=>(ut=ut*16807%2147483647)/2147483647})();P.fillStyle="#1d1e27",P.fillRect(0,0,L,nt);let wt=(ut,Bt,we,Re,ae)=>{P.save(),P.translate(ut,Bt),P.rotate(we),P.scale(Re,Re),ae(),P.restore()},It=(ut,Bt,we,Re,ae=0)=>{P.fillStyle=Re;for(let Fe=0;Fe<ut;Fe++)P.save(),P.rotate(Fe*2*Math.PI/ut),P.beginPath(),P.ellipse(0,-Bt/2-ae,we/2,Bt/2,0,0,7),P.fill(),P.restore()},re=(ut,Bt,we,Re)=>{P.fillStyle=Re,P.beginPath(),P.arc(ut,Bt,we,0,7),P.fill()},Rt=(ut,Bt,we,Re)=>{P.fillStyle=we,P.beginPath(),P.moveTo(0,0),P.quadraticCurveTo(Bt,-ut*.45,0,-ut),P.quadraticCurveTo(-Bt,-ut*.45,0,0),P.fill(),P.strokeStyle=Re,P.lineWidth=2.5,P.beginPath(),P.moveTo(0,0),P.lineTo(0,-ut*.85);for(let ae=1;ae<4;ae++)P.moveTo(0,-ut*ae*.2),P.lineTo(Bt*.32,-ut*(ae*.2+.13)),P.moveTo(0,-ut*ae*.2),P.lineTo(-Bt*.32,-ut*(ae*.2+.13));P.stroke()},it={daisy(){It(10,46,22,"#a86a80",6),It(10,26,15,"#552a42",6),re(0,0,13,"#b98a3c"),re(0,0,6,"#6d4520")},blue(){It(5,24,17,"#bcc2d2",2),It(5,13,6,"#51609a",3),re(0,0,5,"#c09a4a")},tulip(){P.fillStyle="#934a62",P.beginPath(),P.moveTo(0,8),P.bezierCurveTo(-34,-6,-24,-44,-34,-60),P.quadraticCurveTo(-12,-46,-9,-34),P.quadraticCurveTo(-6,-58,0,-68),P.quadraticCurveTo(6,-58,9,-34),P.quadraticCurveTo(12,-46,34,-60),P.bezierCurveTo(24,-44,34,-6,0,8),P.fill(),P.strokeStyle="#6e3049",P.lineWidth=4,P.beginPath(),P.moveTo(0,0),P.lineTo(0,-40),P.stroke()},bud(){re(0,-18,22,"#7d4137"),P.fillStyle="#7d4137",P.beginPath(),P.moveTo(-14,-32),P.lineTo(-8,-56),P.lineTo(0,-40),P.lineTo(8,-56),P.lineTo(14,-32),P.fill(),P.strokeStyle="#a06a54",P.lineWidth=3;for(let ut of[-9,0,9])P.beginPath(),P.moveTo(ut*.4,0),P.quadraticCurveTo(ut*1.4,-18,ut*.5,-36),P.stroke()},olive(){for(let ut of[-.7,0,.7])wt(0,0,ut,1,()=>Rt(74-Math.abs(ut)*22,30,"#59624a","#3f4836"))},gold(){for(let ut of[-1,-.35,.35,1])wt(0,0,ut,1,()=>Rt(62-Math.abs(ut)*14,22,"#8d632c","#65431e"))},heart(){P.fillStyle="#525c44",P.beginPath(),P.moveTo(0,10),P.bezierCurveTo(-52,-14,-34,-60,0,-36),P.bezierCurveTo(34,-60,52,-14,0,10),P.fill(),P.strokeStyle="#39432f",P.lineWidth=3,P.beginPath(),P.moveTo(0,8),P.lineTo(0,-34),P.moveTo(0,-6),P.lineTo(18,-26),P.moveTo(0,-6),P.lineTo(-18,-26),P.stroke()}};P.lineCap="round";for(let ut=0;ut<170;ut++){P.strokeStyle=ut%3?"#4f463c":"#48513f",P.lineWidth=5+st()*6;let Bt=st()*L,we=st()*nt,Re=st()*7;P.beginPath(),P.moveTo(Bt,we);for(let ae=0;ae<4;ae++){let Fe=[Bt+Math.cos(Re)*90,we+Math.sin(Re)*90];Re+=(st()-.5)*2.2,Bt=Fe[0]+Math.cos(Re)*90,we=Fe[1]+Math.sin(Re)*90,P.quadraticCurveTo(...Fe,Bt,we)}P.stroke()}let St=[],_t=(ut,Bt,we,Re)=>{for(let ae=0,Fe=0;ae<we*9&&Fe<we*.42;ae++){let Ce=st()*L,Oe=st()*nt;St.some(cn=>Math.hypot(cn[0]-Ce,cn[1]-Oe)<cn[2]+Bt)||(St.push([Ce,Oe,Bt]),Fe++,wt(Ce,Oe,st()*6.28,Re*(.85+st()*.3),it[ut]))}};_t("daisy",62,95,1.25),_t("tulip",56,110,1.1),_t("olive",46,190,1.15),_t("gold",44,130,1.1),_t("heart",40,130,1),_t("bud",36,100,1),_t("blue",24,620,1.05);for(let ut=0;ut<1500;ut++)re(st()*L,st()*nt,3+st()*3.5,"#a9a08e");let ct=150;for(let[ut,Bt,we,Re]of[[0,0,L,ct],[0,nt-ct,L,ct],[0,0,ct,nt],[L-ct,0,ct,nt]])P.fillStyle="#191a22",P.fillRect(ut,Bt,we,Re);P.strokeStyle="#4a3d33",P.lineWidth=86,P.strokeRect(82,82,L-164,nt-164),P.strokeStyle="#82765f",P.lineWidth=5,P.strokeRect(34,34,L-68,nt-68),P.strokeRect(130,130,L-260,nt-260);let mt=(ut,Bt,we,Re,ae)=>{let Fe=Math.round(Math.hypot(we-ut,Re-Bt)/78);for(let Ce=0;Ce<=Fe;Ce++){let Oe=ut+(we-ut)*Ce/Fe,cn=Bt+(Re-Bt)*Ce/Fe;Ce%2?wt(Oe,cn,0,1,()=>{It(6,24,14,"#b8b0a0",2),re(0,0,5,"#b98a3c")}):wt(Oe,cn,ae,1,()=>{for(let Vn of[-1,1])wt(0,0,Vn*1.9,1,()=>Rt(38,17,"#8d8b78","#66655a"))})}};mt(82,82,L-82,82,Y),mt(82,nt-82,L-82,nt-82,Y),mt(82,82,82,nt-82,0),mt(L-82,82,L-82,nt-82,0);for(let ut=0;ut<9e4;ut++)P.globalAlpha=.07,P.fillStyle=ut%2?"#fff":"#000",P.fillRect(st()*L,st()*nt,3,3);P.globalAlpha=1}),er=Ks(2048,2048,(P,L,nt)=>{for(let st=0;st<16;st++){let wt=-l()*500;for(;wt<L;){let It=420+l()*620;P.save(),P.beginPath(),P.rect(wt,st*nt/16,It,nt/16),P.clip(),P.translate(wt,st*nt/16),R(["#c98a3e","#bf7f34","#d0924a","#b9782f"][l()*4|0],"#7a4715",12)(P,It,nt/16),P.fillStyle="#7a4a1a",P.globalAlpha=.55,P.fillRect(0,0,It,2.5),P.fillRect(0,0,2.5,nt/16),P.restore(),wt+=It}}});er.wrapS=er.wrapT=_r,er.repeat.set(9,9);let li=new ti;{let P=new nn(A(js,.5,Qs,.2),ni("#191a22",1));P.position.y=-.3,P.receiveShadow=!0;let L=new nn(new ys(js,Qs),new Sn({map:Zo,roughness:1,color:"#b9b2ad"}));L.rotation.x=-Y,L.position.y=-.02,L.receiveShadow=!0,li.add(P,L),g.add(li)}let Ca=new Sn({map:D(256,256,(P,L,nt)=>{P.clearRect(0,0,L,nt);for(let st=0;st<5200;st++){P.globalAlpha=.1+l()*.16,P.strokeStyle=st%2?"#fff":"#000",P.lineWidth=1;let wt=l()*L,It=l()*nt,re=l()*7;P.beginPath(),P.moveTo(wt,It),P.lineTo(wt+Math.cos(re)*4,It+Math.sin(re)*4),P.stroke()}},[26,18]),transparent:!0,roughness:1,depthWrite:!1,opacity:.55});{let P=new nn(new ys(js,Qs),Ca);P.rotation.x=-Y,P.position.y=.005,P.receiveShadow=!0,li.add(P)}let Es=new nn(new ys(1300,1300),new Sn({map:er,roughness:.3}));Es.rotation.x=-Y,Es.rotation.z=.1,Es.receiveShadow=!0,g.add(Es);let Hi=[["Meadow","#7fb45a","#6aa04a","#94c56a"],["Seaside","#f3dca2","#e3c884","#f9e9bd"],["Desert","#e8ae6b","#dc9a55","#f0bf80"],["Snow","#dfeaf1","#c6d9e5","#f7fbfd"],["Night town","#35506b","#2b435c","#3d5a76"],["Moon","#a5a3bd","#8f8da9","#b6b4cb"],["Jungle","#4f9a4a","#3d853f","#62ab55"],["Dino valley","#b9b06a","#a39a55","#c9c07c"],["Candy land","#ffd3e6","#ffbfdb","#ffe9f3"],["Under the sea","#2f8fb8","#23799f","#3a9fc6"],["Big city","#a9b6bd","#96a4ac","#b8c4ca"]],bh=[["#fff","#ffe27a","#ff9ac0"],["#e9cb86","#fff"],["#c8803f"],["#fff"],["#ffe27a","#fff"],null,["#2f7a38","#ffb0d0"],["#8f8a4e"],["#ff86bd","#9edcf5","#fff","#ffe27a"],["#bfe9f7"],["#d3dce1"]],Sh=P=>Ks(m?900:1400,m?648:1008,(L,nt,st)=>{let[,wt,It,re]=Hi[P],Rt=nt/1400,it=P*977+13,St=()=>(it=it*16807%2147483647)/2147483647;L.fillStyle=wt,L.fillRect(0,0,nt,st);for(let ct=0;ct<46;ct++)L.globalAlpha=.42,L.fillStyle=ct%2?It:re,L.beginPath(),L.ellipse(St()*nt,St()*st,(60+St()*120)*Rt,(40+St()*70)*Rt,St()*3,0,7),L.fill();if(L.globalAlpha=1,P===5)for(let ct=0;ct<26;ct++){let mt=St()*nt,ut=St()*st,Bt=(10+St()*34)*Rt;L.fillStyle=re,L.beginPath(),L.arc(mt,ut,Bt,0,7),L.fill(),L.fillStyle=It,L.beginPath(),L.arc(mt+Bt*.12,ut+Bt*.12,Bt*.78,0,7),L.fill()}if(P===10){L.strokeStyle="#c4ced4",L.lineWidth=5*Rt;for(let ct=100;ct<1300;ct+=150)for(let mt=70;mt<900;mt+=145)L.strokeRect(ct*Rt,mt*Rt,96*Rt,90*Rt)}if(P===9||P===1){L.strokeStyle=P===9?"#8fd0e6":"#e0c37c",L.lineWidth=4*Rt,L.lineCap="round";for(let ct=0;ct<70;ct++){let mt=St()*nt,ut=St()*st;L.beginPath(),L.moveTo(mt-24*Rt,ut),L.quadraticCurveTo(mt-12*Rt,ut+13*Rt,mt,ut),L.quadraticCurveTo(mt+12*Rt,ut-13*Rt,mt+24*Rt,ut),L.stroke()}}if(P===2||P===7){L.strokeStyle=It,L.lineWidth=6*Rt;for(let ct=0;ct<34;ct++){let mt=St()*nt,ut=St()*st;L.beginPath(),L.moveTo(mt-50*Rt,ut),L.quadraticCurveTo(mt,ut-20*Rt,mt+50*Rt,ut),L.stroke()}}let _t=bh[P];if(_t)for(let ct=0;ct<230;ct++)L.fillStyle=_t[ct%_t.length],P===8?(L.save(),L.translate(St()*nt,St()*st),L.rotate(St()*6),L.fillRect(-9*Rt,-2.5*Rt,18*Rt,5*Rt),L.restore()):(L.beginPath(),L.arc(St()*nt,St()*st,(P===4?2:2.6+St()*2.6)*Rt,0,7),L.fill());L.strokeStyle=It,L.lineWidth=34*Rt,L.strokeRect(0,0,nt,st),L.setLineDash([16*Rt,12*Rt]),L.strokeStyle="#ffffffb0",L.lineWidth=4*Rt,L.strokeRect(17*Rt,17*Rt,nt-34*Rt,st-34*Rt)}),hi=null,Pa=-1,T=F.color.clone(),pt=["Animals","Logs","Presents","Balloons","Coal","Coach","Ducks","Sweets","Gold","Pool","Rocket","Dinosaur","Cake"],ot={},lt=(P,L)=>{let nt=ot[P]||=(()=>{let wt=L();return wt.removeFromParent(),wt.userData={},wt})(),st=nt.clone();return st.wheels=st.children.filter(wt=>wt.geometry===Ht),st},Xt=P=>lt("e"+P,()=>j(de[P])),ce=P=>lt("t"+P,()=>Qe([...Yt(de[P],2.6),...fe("#22252b",7,.4).map(L=>L.scale(1,1,.75))],1.3)),Wt=(P,L)=>lt("w"+P+(P===5?"-"+L:""),()=>Qe([...Yt(P===5?de[L]:$e[P]||"#8a4fb5",3.4),...He[P](de[L])],1.7)),Qt=P=>zt[P]?zt[P]():Ne[P](),pe=ni("#26272c",.45),Se=(...P)=>{let L=new ti;return P.forEach(nt=>{nt.isObject3D||(nt=dt(nt)),L.add(nt)}),L.traverse(nt=>{nt.isMesh&&(nt.castShadow=nt.receiveShadow=!0)}),L},Ue={tunnel(){let P=(L,nt,st,wt,It,re,Rt,it,St)=>{let _t=new ji(nt,L,wt-st,It,re,!0).toNonIndexed(),ct=_t.attributes.position;for(let ae=0;ae<ct.count;ae++){let Fe=ct.getX(ae),Ce=ct.getY(ae),Oe=ct.getZ(ae),cn=1+Math.sin(Math.round(Math.atan2(Oe,Fe)*It/6.283)*2.7+Math.round(Ce*2)*1.9)*St;ct.setXYZ(ae,Fe*cn,Ce,Oe*cn)}_t.computeVertexNormals(),_t.deleteAttribute("uv");let mt=new Float32Array(ct.count*3),ut=new Ie(Rt),Bt=new Ie(it),we=new Ie;for(let ae=0;ae<ct.count;ae+=3){we.lerpColors(ut,Bt,k(.15,.85,(ct.getY(ae)+ct.getY(ae+1)+ct.getY(ae+2))/3/(wt-st)+.5));for(let Fe=0;Fe<3;Fe++)we.toArray(mt,(ae+Fe)*3)}_t.setAttribute("color",new Zn(mt,3));let Re=new nn(_t,new Sn({vertexColors:!0,roughness:.5,flatShading:!0,side:$n}));return Re.position.y=(st+wt)/2,Re};return Se(P(9.6,7.2,0,6.4,20,3,"#a5623c","#2c9a4a",.035),P(7.3,4,6.2,10.6,15,3,"#238a40","#45b562",.06),P(4.1,.02,10.4,15.4,12,3,"#b9d8c0","#ffffff",.09))},crane(){let P=[];for(let wt of[-2.5,2.5])for(let It of[-2.5,2.5])P.push(d(H(.5,.5,6.4,14),"#e3b57a",wt,3.4,It));for(let wt of[-2.9,2.9])P.push(d(A(1.8,.45,7.6,.12),"#5b6068",wt,.2,0));P.push(d(A(6.2,.7,6.2,.15),"#f5c518",0,6.6,0));for(let wt of[-2.4,2.4])for(let It of[-2.4,2.4])P.push(d(A(.9,3.6,.9,.1),"#f5c518",wt,8.6,It));P.push(d(A(6.4,.6,6.4,.15),"#f5c518",0,10.5,0),d(H(2.2,3.7,1.5,4),"#f5c518",0,11.4,0,0,Math.PI/4),d(H(2,2,.8,24),"#2b2c31",0,12.4,0));let L=[d(A(2.4,2.6,2.6,.15),"#f5c518",0,1.4,0),d(A(2.6,1.2,2.2,.1),"#2b2c31",0,1.4,-3)];for(let wt of[-.8,.8])for(let It of[1.2,2.7])L.push(d(A(.32,.32,12,.03),"#f5c518",wt,It,6.5));for(let wt=0;wt<6;wt++)for(let It of[-.8,.8])L.push(d(A(.16,2.1,.16,.02),wt%2?"#2b2c31":"#f5c518",It,1.95,1.6+wt*1.75,wt%2?.75:-.75));L.push(d(H(.06,.06,8,5),"#e6e6e6",0,-2.4,11.4),d(Z(.7),"#d9322a",0,-6.8,11.4),d(new _i(.7,.2,8,18),"#2b2c31",0,-7.9,11.4));let nt=dt(L);nt.position.y=12.8,nt.rotation.y=-Y;let st=Se(P,nt);return st.wake=(wt,It)=>{nt.rotation.y=-Y+wt*1.5+(u?0:Math.sin(It*.6)*.06*wt)},st},rainbow(){let P=(L,nt,st,wt)=>{let It=new Bi;It.absarc(0,0,nt,0,Math.PI,!1),It.absarc(0,0,L,Math.PI,0,!0);let re=new nn(new Qi(It,{depth:wt,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,curveSegments:26}),ni(st,.45));return re.position.set(0,4.2,-wt/2),re};return Se(P(3.6,6.6,"#e9c48c",1.6),P(5.4,6.1,"#f07fae",1.9),P(4.7,5.4,"#ffd45e",1.95),P(3.95,4.7,"#f5f0ff",1.9),P(3.4,4,"#c98be0",2),[d(A(1.6,5.2,1.5,.15),"#ef86b6",-5,2.4,0),d(A(1.6,5.2,1.5,.15),"#ef86b6",5,2.4,0),...[-1,1].flatMap(L=>[d(Z(1.1),"#bfe0f2",L*5.6,4.6,.3),d(Z(1.3),"#dff0fa",L*4.6,4.9,.3),d(Z(.9),"#bfe0f2",L*3.8,4.5,.3)])])},gates(){let P=[-1,1].map(nt=>{let st=new ti;return st.position.set(nt*2.9,1.5,nt*1.2),st.add(dt([...Array(6)].map((wt,It)=>d(A(.95,.34,.3,.05),It%2?"#d9322a":"#f7f5ef",-nt*(.5+It*.93),0,0)))),st.rotation.z=-nt*1.35,[st,nt]}),L=Se([d(A(3.2,.3,4.2,.1),"#6b7078",-3,.02,0),d(A(3.2,.3,4.2,.1),"#6b7078",3,.02,0),...[-1,1].flatMap(nt=>[d(H(.42,.5,1.7,14),"#cfd3d8",nt*2.9,.85,nt*1.2),d(Z(.34),"#d9322a",nt*2.9,2,nt*1.2)])],...P.map(nt=>nt[0]));return L.wake=nt=>P.forEach(([st,wt])=>{st.rotation.z=-wt*(1-nt)*1.35}),L.bell=1,L},stop(){let P=[];for(let L of[-1,1])P.push(d(A(2.6,.7,9,.1),"#efcb95",L*3.1,.3,0),d(H(.3,.3,5,12),"#e3b57a",L*3.4,3,3),d(H(.3,.3,5,12),"#e3b57a",L*3.4,3,-3),d(A(3,.35,8.6,.06),"#c8202c",L*3.2,5.6,0,0,0,L>0?-.2:.2));return Se(P,[...Dt(12).map(L=>L.scale(.7,.7,.7).translate(3,.65,1)),...Dt(9).map(L=>L.scale(.7,.7,.7).translate(-3,.65,-1))])},towers(){let P=[];for(let L of[-1,1]){for(let nt of[-2.2,2.2])for(let st of[-.6,.6])P.push(d(A(.45,9.5,.45,.05),"#1f2024",nt,4.75,L*7+st));P.push(d(A(6.2,.8,2.5,.12),"#2b2c31",0,9.7,L*7))}for(let L of[-1.95,1.95]){P.push(d(A(.22,.28,14,.03),"#1f2024",L,8,0));for(let nt=0;nt<6;nt++)P.push(d(A(.18,.18,3,.03),"#1f2024",L,8.7,-5.5+nt*2.2,nt%2?.7:-.7))}return Se(P)}},he={roundhouse:1.9,helipad:1.6,windmill:1.25,lighthouse:1.1,castle:1.35,house:1.35,barn:1.3,ferris:1.35,tree:1.35,pine:1.35,palm:1.3,flower:1.2,pond:1.3,boat:1.3,dumper:1.3,rocket:1.2,volcano:1.3,snowman:1.2,chest:1},Be={Railway:["tunnel","stop","gates","crane","rainbow","towers","roundhouse","turntable","helipad","chopper","peak","logs","dumper","blackbridge"],Town:["house","shop","barn","castle","windmill","lighthouse","tower","fountain","auto","lamp","snowman"],Nature:["tree","pine","palm","jungle","flower","bloom","mushroom","pond","cactus","rock","volcano","coral"],Fun:["ferris","circus","balloon","rocket","dome","boat","lolly","cupcake","cane","parasol","egg","chest"],Animals:[0,1,9,13,18,21,26,32,2,5,6,8,12,14,15,16,3,4,7,10,11,17,19,20,22,23,24,25,27,28,29,30,31].map(P=>"critter"+P)},_n={Trains:[0,1,2,3,4,5,6].map(P=>"eng"+P),Cars:[0,3,2,7,11,12,10,9,6,1,4,5,8].map(P=>"wag"+P)},ln={tunnel:"Mountain",stop:"Station",gates:"Crossing",crane:"Crane",rainbow:"Rainbow",towers:"Bridge",roundhouse:"Engine shed",helipad:"Helicopter",house:"House",barn:"Barn",castle:"Castle",windmill:"Windmill",lighthouse:"Lighthouse",ferris:"Big wheel",rocket:"Rocket",dumper:"Truck",tree:"Trees",pine:"Fir trees",palm:"Palm",flower:"Flowers",pond:"Pond",volcano:"Volcano",snowman:"Snowman",boat:"Boat",chest:"Treasure",turntable:"Turntable",chopper:"Chopper",peak:"Snowy peak",logs:"Logs",blackbridge:"Black bridge",shop:"Shop",tower:"Tower",fountain:"Fountain",auto:"Car",lamp:"Lamp",jungle:"Big leaf",bloom:"Blooms",mushroom:"Mushroom",cactus:"Cactus",rock:"Rocks",coral:"Coral",circus:"Circus",balloon:"Balloon",dome:"Space dome",lolly:"Lollipop",cupcake:"Cupcake",cane:"Candy cane",parasol:"Parasol",egg:"Dino egg"};["Red","Blue","Yellow","Purple","Orange","White","Black"].forEach((P,L)=>{ln["eng"+L]=P}),pt.forEach((P,L)=>{ln["wag"+L]=P}),at.forEach((P,L)=>{ln["critter"+L]=P[0]});let rn={tunnel:9.5,crane:4.5,rainbow:5,towers:4,stop:5,gates:4,roundhouse:7,helipad:6,turntable:5,peak:5.5,blackbridge:4.5,castle:4.5,circus:4,ferris:4,volcano:4.5,pond:4},ue=(()=>{let P=new Bi;for(let nt=0;nt<10;nt++){let st=nt*Math.PI/5-Y,wt=nt%2?.42:.95;P[nt?"lineTo":"moveTo"](Math.cos(st)*wt,Math.sin(st)*wt)}P.closePath();let L=new Qi(P,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return L.rotateZ(Math.PI),L})(),tn=a(),Ve=a(),Dn=a(),Hn=a(0,0,1),nr=a(0,1,0),ui=new on,Li=new gi,Ze=0,Mn=70,Nn=new Vs(Z(.5,8),new Sn({roughness:1,transparent:!0,opacity:.9}),Mn),dn=[...Array(Mn)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),vn=0;Nn.frustumCulled=!1,g.add(Nn);let yi=new Ie("#fff");for(let P=0;P<Mn;P++)Nn.setColorAt(P,yi);let Jo={at:null},Ia=(P,L,nt,st,wt,It,re,Rt,it,St)=>{Object.assign(dn[vn],{x:P,y:L,z:nt,vx:st,vy:wt,vz:It,l:Rt,m:Rt,s:it,g:St}),Nn.setColorAt(vn,yi.set(re)),Nn.instanceColor.needsUpdate=!0,vn=(vn+1)%Mn},py=P=>{let L=Jo.at;for(let nt=0;nt<P;nt++)tn.set(0,3.6,1.55).applyMatrix4(L.matrixWorld),Ia(tn.x,tn.y,tn.z,(l()-.5)*1.2,2.6+l()*1.6,(l()-.5)*1.2,"#ffffff",1.2,.5+l()*.4,-.5)},Pf=P=>{for(let L=0;L<50;L++)Ia(P.x+(l()-.5)*5,P.y+4,P.z+(l()-.5)*5,(l()-.5)*13,7+l()*8,(l()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][L%5],1.9,.6,11)},wh={L:"#2f74d0",M:"#2f8f4a",R:"#ff8a2a"},ir={};for(let P in wh){let L=new Bi([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(wt=>new Ft(...wt))),nt=new nn(new Qi(L,{depth:.3,bevelEnabled:!1}),new Sn({color:wh[P],emissive:wh[P],emissiveIntensity:.6}));nt.geometry.rotateX(Y);let st=new ti;st.add(nt),st.visible=!1,g.add(st),ir[P]=st}let Dm=()=>{let P=(it,St,_t,ct,mt=40,ut=Bt=>[Math.cos(Bt),Math.sin(Bt)])=>[...Array(mt)].map((Bt,we)=>{let[Re,ae]=ut(we/mt*Math.PI*2);return[it+Re*_t,St+ae*ct]}),L=(it,St,_t)=>At(it.p,it.c).reduce((ct,mt)=>Math.hypot(mt.x-St,mt.z-_t)<Math.hypot(ct[0]-St,ct[1]-_t)?[mt.x,mt.z]:ct,[1e4,1e4]),nt=(it,St)=>St?{c:1,p:Ut(it,!0)}:{p:Ut(it,!1)},st=nt(P(65,46,52,32,60,it=>[Math.sin(it),Math.sin(2*it)]),1),wt=nt(P(65,45,54,35),1),It=nt([L(wt,24,18),[40,30],[58,42],[78,46],[98,58],L(wt,108,68)]),re=nt([L(wt,65,80),[60,66],[44,60],[30,58]]),Rt=nt([[14,20],[40,12],[70,14],[104,12],[118,30],[112,52],[90,58],[72,44],[52,34],[36,46],[38,66],[60,78],[90,78],[112,74]]);return[{name:"Over and under",lines:[st],trains:[[0,40,30,0,[0,3]],[1,90,60,0,[7]]],toys:[["tunnel",22,20],["rainbow",108,70],["stop",107,16],["gates",22,74],["tree",64,14],["house",66,80],["windmill",12,46],["critter0",117,44]],over:[]},{name:"Mountain loop",lines:[wt,It,re],land:0,trains:[[2,100,20,0,[1,2]],[1,40,70,3,[6]]],water:[{p:Ut([[46,-1],[44,16],[50,30],[52,56],[62,74],[58,91]],!1)}],toys:[["tunnel",65,10],["crane",118,40],["stop",14,52],["gates",84,79],["roundhouse",40,72],["tree",84,28],["critter26",96,40],["pond",70,60]],over:[]},{name:"Long way home",lines:[Rt],trains:[[3,60,13,0,[12,11,10]]],toys:[["rainbow",70,14],["tunnel",112,50],["towers",60,78],["stop",37,56],["castle",84,39],["volcano",20,60],["critter21",46,52],["flower",96,68]],over:[]}]};{let Eh=function(h){st=(L.water||[]).map(C=>({w:C.w||7,c:C.c,p:At(C.p,C.c).filter((N,q,W)=>q%3===0||q===W.length-1)}));let x=[],y=[];for(let C of st){let N=rr(C.p);for(let[q,W,ft]of[[x,C.w/2+1.1,.05],[y,C.w/2,.1]]){let xt=kt(N,[[-W,ft],[W,ft]],!1),Lt=xt.attributes.uv,Jt=xt.attributes.position;for(let Et=0;Et<Lt.count;Et++)Lt.setXY(Et,N[Et%2,Math.floor(Et/2)%N.length].d/9,(Et%2?W:-W)/9);if(q.push(xt),!C.c)for(let Et of[C.p[0],C.p.at(-1)]){let Vt=Ko(Et.x,ft,Et.z,W);for(let qt=0;qt<Vt.attributes.uv.count;qt++)Vt.attributes.uv.setXY(qt,Vt.attributes.position.getX(qt)/9,Vt.attributes.position.getZ(qt)/9);q.push(Vt)}}}for(let[C,N]of[[x,Ts],[y,$o]])if(C.length){let q=new nn(Ra(C),N);q.receiveShadow=!0,h.add(q)}},kt=function(h,x,y=!0,C=0){let N=[],q=[],W=[],ft=x.length,xt=(Jt,Et)=>[Jt.p.x+Jt.s.x*Et[0],Jt.p.y+Et[1]+C,Jt.p.z+Jt.s.z*Et[0]];for(let Jt=0;Jt<(y?ft:ft-1);Jt++){let Et=x[Jt],Vt=x[(Jt+1)%ft],qt=N.length/3;h.forEach(ee=>{N.push(...xt(ee,Et),...xt(ee,Vt)),q.push(ee.d/9,Et[0]*.22+Et[1]*.2,ee.d/9,Vt[0]*.22+Vt[1]*.2)});for(let ee=0;ee<h.length-1;ee++,qt+=2)W.push(qt,qt+2,qt+1,qt+1,qt+2,qt+3)}let Lt=new Pn;return Lt.setAttribute("position",new sn(N,3)),Lt.setAttribute("uv",new sn(q,2)),Lt.setIndex(W),Lt.computeVertexNormals(),Lt},$t=function(){Me(L),Rt.forEach(Et=>{Et.by=void 0}),Rr(re);let h=re=new ti;g.add(h);let x=(Et,Vt,qt=!0)=>{if(!Et.length)return;let ee=new nn(Ra(Et),Vt);ee.castShadow=qt,ee.receiveShadow=!0,h.add(ee)},y=[],C=[],N=[],q=[],W=[],ft=[],xt=L.dark?cn:Kt,Lt=Et=>Et.filter((Vt,qt)=>qt%2===0||qt===Et.length-1);Eh(h);for(let Et of Pt){let Vt=rr(Lt(Et.p));y.push(kt(Vt,_e));for(let ie=0;ie<Vt.length;ie+=8){let ze=Vt[ie];q.push(d(new Ci(2.62,.03,.09),L.dark?"#aab3bb":"#6e4620",ze.p.x,ze.p.y+vt+.002,ze.p.z,0,Math.atan2(ze.t.x,ze.t.z)))}for(let ie=4;ie<Et.p.length-2;ie+=12){let ze=Et.p[ie],Ke=Et.p[ie-1],wi=Et.p[ie+1];ze.y<.9||Pt.some(_l=>_l.p.some((Fr,vl)=>Fr.y<ze.y-2.5&&(_l!==Et||Math.abs(vl-ie)>12)&&(Fr.x-ze.x)**2+(Fr.z-ze.z)**2<9))||W.push(d(A(2.1,ze.y,.9,.08),["#d9432f","#f2b632","#2f77b8","#e8c08a"][W.length%4],ze.x,ze.y/2,ze.z,0,Math.atan2(wi.x-Ke.x,wi.z-Ke.z)))}let qt=[],ee=()=>{if(qt.length>3)for(let ie of[-1,1])ft.push(kt(qt,[[ie*1.32,-.1],[ie*1.32,.8],[ie*1.56,.8],[ie*1.56,-.1]]));qt=[]};if(Vt.forEach(ie=>{ie.p.y>5*.72?qt.push(ie):ee()}),ee(),st.length){let ie=[],ze=()=>{if(ie.length>2){for(let Ke of[-1,1])ft.push(kt(ie,[[Ke*1.34,-.02],[Ke*1.34,1.15],[Ke*1.62,1.15],[Ke*1.62,-.02]]));for(let Ke of[ie[0],ie.at(-1)])for(let wi of[-1,1])W.push(d(A(.75,1.9,.75,.08),"#f4f1ea",Ke.p.x+Ke.s.x*wi*1.5,Ke.p.y+.9,Ke.p.z+Ke.s.z*wi*1.5,0,Math.atan2(Ke.t.x,Ke.t.z)))}ie=[]};Vt.forEach(Ke=>{Ke.p.y<2&&sr(Ke.p.x,Ke.p.z,1.2)?ie.push(Ke):ze()}),ze()}}for(let Et of V)if(Et.ways.forEach(([Vt,qt],ee)=>{let ie=rr(Lt(Et.arcs[Vt+"-"+qt].p));if(Et.deg===2){y.push(kt(ie,_e));return}C.push(kt(ie,yt,!0,-ee*.004));for(let ze of[-bt,bt])N.push(kt(ie,[[ze-.17,vt+.012],[ze+.17,vt+.012]],!1))}),Et.deg===1){let Vt=Et.legs[0],qt=Vt.out,ee=Math.atan2(qt.x,qt.z);q.push(d(A(3,.7,.5,.1),"#d9432f",Vt.p.x,Vt.p.y+1.35,Vt.p.z,0,ee),...[-1,1].map(ie=>d(A(.45,1.3,.45,.05),"#f4f1ea",Vt.p.x+qt.z*ie,Vt.p.y+.75,Vt.p.z-qt.x*ie,0,ee)))}for(let[Et,Vt]of Ot)q.push(d(H(3.4,3.4,.1,24),"#5b6068",Et,.03,Vt));x(y,xt),x(C,xt),x(N,L.dark?Vn:le,!1),x(ft,Th),q.length&&h.add(dt(q)),W.length&&h.add(dt(W));{let Et=Pt.map((qt,ee)=>ee),Vt=qt=>Et[qt]===qt?qt:Et[qt]=Vt(Et[qt]);for(let qt of V)for(let[ee,ie]of qt.ways||[])Et[Vt(qt.legs[ee].e)]=Vt(qt.legs[ie].e);Pt.forEach((qt,ee)=>qt.g=Vt(ee)),St=[...new Set(Pt.map(qt=>qt.g))].map(qt=>Pt.filter(ee=>ee.g===qt).sort((ee,ie)=>ie.len-ee.len)[0]).filter(qt=>qt.len>=14).sort((qt,ee)=>ee.len-qt.len)}it=[];for(let Et of Pt)if(St.some(Vt=>Vt.g===Et.g))for(let Vt=14;Vt<Et.p.length-6;Vt+=24)it.push({x:Et.p[Vt].x,y:Et.p[Vt].y+2.9,z:Et.p[Vt].z,got:0,g:Et.g});_t&&(g.remove(_t),_t.dispose()),_t=it.length?new Vs(ue,jo,it.length):null,_t&&(_t.frustumCulled=!1,_t.visible=!1,g.add(_t));let Jt=Pt.some(Et=>Et.len>14);r("drive").classList.toggle("dim",!Jt),r("hint").hidden=!ae(L),Lr(),(se?.stage==="fetch"||se?.stage==="carry")&&(Qo=1),Xn=3},ke=function(h){if(!Ue[h[0]])return;let x=In(h[1],h[2],8);if(!x)return;let y=xe(x),C=y[Math.max(0,x.i-3)],N=y[Math.min(y.length-1,x.i+3)];h[1]=+x.p.x.toFixed(2),h[2]=+x.p.z.toFixed(2),h[3]=+Math.atan2(N.x-C.x,N.z-C.z).toFixed(3)},fn=function(){let h=se?.from&&Rt.indexOf(se.from),x=Rt.length;if(En(),Rt=L.toys.map(y=>Wn(y)),se&&h>=0){let y=Rt.length===x?Rt[h]:Rt.find(C=>C.t[0]===se.from.t[0]&&Math.hypot(C.t[1]-se.from.t[1],C.t[2]-se.from.t[2])<1);y&&(se.from=y,Qo=1)}We.forEach(y=>{y.stop=null}),Xn=3},Wn=function(h,x){let y=Ln(h[0]);y.position.set(h[1],0,h[2]),y.rotation.y=h[3]||0,h[0]==="tunnel"&&Mi(y,h);let C=new Map;return y.traverse(N=>{N.isMesh&&(C.has(N.material)||C.set(N.material,N.material.clone()),N.material=C.get(N.material))}),g.add(y),{g:y,t:h,own:[...C.values()],k:1,w:0,pop:x?1:0}},Mi=function(h,x){let C=[...Pt.map(N=>N.p),...V.flatMap(N=>N.ways.map(q=>N.arcs[q[0]+"-"+q[1]].p))];for(let N of C)for(let q=1;q<N.length;q++){let W=N[q],ft=N[q-1],xt=Math.hypot(W.x-x[1],W.z-x[2])-9.2,Lt=Math.hypot(ft.x-x[1],ft.z-x[2])-9.2;if(xt*Lt>0)continue;let Jt=W.y,Et=dt([d(A(5.4,.9,2.4,.1),"#8b9096",0,Jt+4.9,0),...[-2.3,2.3].map(Ke=>d(A(.9,Jt+4.6,2.4,.1),"#8b9096",Ke,(Jt+4.6)/2,0)),d(A(3.8,4.4,1.5,.02),"#15120f",0,Jt+2.5,0)]),Vt=x[3]||0,qt=Math.cos(Vt),ee=Math.sin(Vt),ie=W.x-x[1],ze=W.z-x[2];Et.position.set(ie*qt-ze*ee,0,ie*ee+ze*qt),Et.rotation.y=Math.atan2(W.x-ft.x,W.z-ft.z)-Vt,h.add(Et)}},bi=function(h=!0){h&&(os(),$t()),L.toys.forEach(ke),fn(),Oe(),Bn()},Cr=function(h,x=It){It=x,L=Object.assign(Re(),h?Fe(h):{}),nt=[],qi(4),Gh="",We.forEach(Uh),We=[],Xi=0,r("undo").classList.add("dim"),K(L.big,L.land),Vi=1,As=Rs=0,$t(),L.toys.forEach(ke),fn(),ar(),h?.lines?.length&&!h.trains&&Df(),Bn()},ar=function(){tl=innerHeight>innerWidth,w.fov=34,w.aspect=innerWidth/innerHeight;let h=r("tools").getBoundingClientRect(),x=r("top").getBoundingClientRect(),y={l:6,r:innerWidth-6,t:x.bottom+2,b:h.top-4},C=An/2,N=Rn/2,q=.26,W=tl?Math.sin(q):0,ft=tl?0:Math.sin(q),xt=Math.cos(q),Lt=150,Jt=0,Et=0,Vt=2,qt=[[-Vt,-Vt],[An+Vt,-Vt],[-Vt,Rn+Vt],[An+Vt,Rn+Vt]];for(let ee=0;ee<30;ee++){Ps.set(C+Jt,0,N+Et),w.position.set(Ps.x+W*Lt,xt*Lt,Ps.z+ft*Lt),w.lookAt(Ps),w.updateProjectionMatrix(),w.updateMatrixWorld();let ie=1e9,ze=-1e9,Ke=1e9,wi=-1e9;for(let[h0,u0]of qt){let[bd,Sd]=rs(h0,0,u0);ie=Math.min(ie,bd),ze=Math.max(ze,bd),Ke=Math.min(Ke,Sd),wi=Math.max(wi,Sd)}let _l=Math.max((ze-ie)/(y.r-y.l),(wi-Ke)/(y.b-y.t)),Fr=2*Math.tan(w.fov*Math.PI/360)*Lt/innerHeight;Lt*=1+(_l-1)*.9;let vl=((Ke+wi)/2-(y.t+y.b)/2)*Fr,Md=((ie+ze)/2-(y.l+y.r)/2)*Fr;tl?(Jt+=vl,Et-=Md):(Et+=vl,Jt+=Md)}Object.assign(Pr,{D:Lt,o:[C+Jt,N+Et],d:[W,xt,ft]}),La()},La=function(){if(ct!=="edit")return;let h=Pr.D/Vi,[x,y]=Pr.o,C=1-1/Vi;As=$(As,-An/2*C,An/2*C),Rs=$(Rs,-Rn/2*C,Rn/2*C);let N=ht(x,An/2,C)+As,q=ht(y,Rn/2,C)+Rs;Ps.set(N,0,q),w.position.set(N+Pr.d[0]*h,Pr.d[1]*h,q+Pr.d[2]*h),w.lookAt(Ps),w.updateProjectionMatrix(),w.updateMatrixWorld(),If(Math.max(An,Rn)*.62,An/2,Rn/2),Xn=3},If=function(h,x,y){F.w!==h&&(F.w=h,Object.assign(F.shadow.camera,{left:-h,right:h,top:h,bottom:-h,near:20,far:620}),F.shadow.camera.updateProjectionMatrix()),F.target.position.set(x,0,y),F.position.set(x-70,200,y+50)},rs=function(h,x,y){return tn.set(h,x,y).project(w),[(tn.x+1)/2*innerWidth,(1-tn.y)/2*innerHeight]},Ah=function(h,x,y){let C=null;for(let q of V)if(q.deg===1){let W=q.legs[0].p,ft=Math.hypot(W.x-h,W.z-x);ft<y*1.35&&(!C||ft<C.d)&&(C={x:W.x,z:W.z,d:ft,end:q})}if(C)return C;let N=In(h,x,y);return!N||N.p.y>1.2?null:N.n&&N.n.deg>2?{x:N.n.p.x,z:N.n.p.z,d:N.d}:N.n?(()=>{let q=null;for(let W of L.lines)for(let ft of At(W.p,W.c)){let xt=Math.hypot(ft.x-h,ft.z-x);(!q||xt<q.d)&&(q={x:ft.x,z:ft.z,d:xt})}return q})():{x:N.p.x,z:N.p.z,d:N.d}},Um=function(h){if(ct!=="edit")return;Wi.set(h.pointerId,[h.clientX,h.clientY]);try{r("c").setPointerCapture(h.pointerId)}catch{}if(Wi.size===2){if(Tn=null,hn&&hn.moved){let W=Rt[hn.i].t;nl(W),fn(),Oe()}hn=null;let[N,q]=[...Wi.values()];as={d:Math.hypot(N[0]-q[0],N[1]-q[1])||1,z:Vi,m:Ir((N[0]+q[0])/2,(N[1]+q[1])/2)},Bn();return}if(Wi.size>2)return;let x=Ir(h.clientX,h.clientY);if(!x)return;let[y,C]=Da(x);if(mt==="draw"){let N=Ah(y,C,el());Tn={p:[N?[N.x,N.z]:[y,C]],a:N,at:[y,C]},Bn()}else if(mt==="river")Tn={p:[[y,C]],at:[y,C],wet:1},Bn();else if(mt==="trains")hn={tap:1,x:y,z:C,sx:h.clientX,sy:h.clientY};else if(mt==="rub")Is=!1,Nf(y,C);else{let N=Rh(y,C);hn=N?{i:N.i,sx:h.clientX,sy:h.clientY,dx:N.o.t[1]-y,dz:N.o.t[2]-C}:{put:1,x:y,z:C}}},Fm=function(h){if(!Wi.has(h.pointerId))return;if(Wi.set(h.pointerId,[h.clientX,h.clientY]),as){if(Wi.size!==2)return;let[N,q]=[...Wi.values()],W=Math.hypot(N[0]-q[0],N[1]-q[1]);Vi=$(as.z*W/as.d,1,4),La();let ft=Ir((N[0]+q[0])/2,(N[1]+q[1])/2);ft&&as.m&&(As+=as.m.x-ft.x,Rs+=as.m.z-ft.z,La()),Ch();return}let x=Ir(h.clientX,h.clientY);if(!x)return;let[y,C]=Da(x);if(Tn){let N=Tn.p.at(-1);Math.hypot(N[0]-y,N[1]-C)>.9&&(Tn.p.push([y,C]),Bn())}else if(mt==="rub")Nf(y,C);else if(hn&&hn.i!==void 0&&(!hn.moved&&Math.hypot(h.clientX-hn.sx,h.clientY-hn.sy)>10&&(hn.moved=!0,bn()),hn.moved)){let N=Rt[hn.i];[N.t[1],N.t[2]]=Da({x:y+hn.dx,z:C+hn.dz}),N.g.position.set(N.t[1],1.4,N.t[2]),Xn=3}},Om=function(h){if(Wi.delete(h.pointerId)){if(as){Wi.size||(as=null);return}if(Tn&&km(),hn?.tap){Math.hypot(h.clientX-hn.sx,h.clientY-hn.sy)<26&&h.type!=="pointercancel"&&Wf(hn.x,hn.z),hn=null,Bn();return}if(hn){if(hn.put){if(L.toys.length>=80){P("The rug is full of toys!",1),hn=null;return}bn();let x=[ut,hn.x,hn.z,Ue[ut]?0:+(L.toys.length*1.7%1.2-.6).toFixed(2)];nl(x),ke(x),L.toys.push(x),x[0]==="boat"&&!sr(x[1],x[2],-1)&&(L.water.push({p:[[x[1]-3,x[2]],[x[1]+3,x[2]]],w:12}),$t()),Rt.push(Wn(x,1)),r("hint").hidden=!0,x[0].startsWith("critter")&&f("cry",+x[0].slice(7))}else{let x=Rt[hn.i],y=x.t;hn.moved?(nl(y),ke(y),fn()):(bn(),(!Ue[y[0]]||!In(y[1],y[2],2))&&(y[3]=+((y[3]||0)+Y/2).toFixed(3),x.g.rotation.y=y[3]),Vf(x))}f("knock"),Oe(),hn=null,Xn=3}Bn()}},nl=function(h){if(Ue[h[0]]&&In(h[1],h[2],8))return;let x=(rn[h[0]]||2.6)*.85+1.6;for(let y=0;y<16;y++){let C=In(h[1],h[2],x);if(!C)break;let N=h[1]-C.p.x,q=h[2]-C.p.z,W=Math.hypot(N,q);W<.05&&(N=.7,q=.7,W=1);let ft=(x-C.d+.3)/W;[h[1],h[2]]=Da({x:h[1]+N*ft,z:h[2]+q*ft}).map(xt=>+xt.toFixed(2))}},Bm=function(h,x){if(L.water.length>=40){P("That is a lot of water!",1);return}let y=h[0],C=h.at(-1),N=x>34&&Math.hypot(y[0]-C[0],y[1]-C[1])<9;Tn=0;let q=ft=>[$(ft[0],-3,An+3),$(ft[1],-3,Rn+3)];bn();let W=Ut(h,N).map(q);Tn=null,L.water.push(N?{c:1,p:W}:{p:W}),f("splash"),f("knock"),bi()},km=function(){let{p:h,a:x,wet:y,at:C}=Tn;Tn=null;let N=0;for(let Et=1;Et<h.length;Et++)N+=Math.hypot(h[Et][0]-h[Et-1][0],h[Et][1]-h[Et-1][1]);if(N<7){zh(...C);return}if(y){Bm(h,N);return}if(L.lines.length>=60){P("The rug is full of track!",1);return}let q=h[0],W=h.at(-1),ft=el(),xt=!1,Lt=Ah(W[0],W[1],ft);if(!x&&N>34&&Math.hypot(q[0]-W[0],q[1]-W[1])<Math.max(8,ft*1.6))xt=!0;else if(Lt){if(x&&Math.hypot(Lt.x-x.x,Lt.z-x.z)<3&&N<34)return;h[h.length-1]=[Lt.x,Lt.z]}if(!xt&&!Lt&&N>40){let Et=null,Vt=At(Ut(h,!1),!1);Vt.forEach((qt,ee)=>{if(ee>Vt.length-50)return;let ie=Math.hypot(qt.x-W[0],qt.z-W[1]);ie<ft&&(!Et||ie<Et.d)&&(Et={d:ie,v:qt})}),Et&&(h[h.length-1]=[Et.v.x,Et.v.z])}bn();let Jt=Ut(h,xt).map(Et=>Da({x:Et[0],z:Et[1]}));if(!xt&&x&&x.end){let Et=L.lines[Pt[x.end.legs[0].e].line];if(Et&&!Et.c){let Vt=Math.hypot(Et.p[0][0]-x.x,Et.p[0][1]-x.z)<.7,qt=Math.hypot(Et.p.at(-1)[0]-x.x,Et.p.at(-1)[1]-x.z)<.7;if(Vt||qt){let ee=qt?[...Et.p,...Jt.slice(1)]:[...[...Jt].reverse(),...Et.p.slice(1)];if(ee.length>8&&Math.hypot(ee[0][0]-ee.at(-1)[0],ee[0][1]-ee.at(-1)[1])<4)Object.assign(Et,{c:1,p:Ut(ee.slice(0,-1),!0)});else{let ie=qt?Et.p.length:Jt.length,ze=Math.max(0,ie-5),Ke=Math.min(ee.length,ie+4);Et.p=[...ee.slice(0,ze),...Ut(ee.slice(ze,Ke),!1),...ee.slice(Ke)]}f("clunk"),bi();return}}}L.lines.push(xt?{c:1,p:Jt}:{p:Jt}),f("clunk"),bi(),Df()},Df=function(){if(L.trains.length||nt.length>1&&nt.some(x=>x.trains?.length))return;let h=[...Pt].sort((x,y)=>y.len-x.len)[0];!h||h.len<14||(Xf(Math.max(0,de.indexOf(t.color)),{e:h,i:h.p.length>>1}),L.trains[0][4]=[0,3],Lr(),Oe())},Nf=function(h,x){let y=Bh(h,x);if(y&&y.d<Math.max(2.2,13/or())){if(Is==="car")return;os(),bn(),Is="car",f("knock"),y.k>1?y.r.t[4]=y.r.t[4].filter((ft,xt)=>xt!==y.k-2):L.trains.splice(y.i,1),lr(y.r,5),Lr(),Oe(),Bn();return}if(Is==="car")return;let C=Rh(h,x),N=In(h,x,Math.max(2.6,14/or()));if(!C&&!N){zm(h,x);return}if(Is||(bn(),Is=!0),f("knock"),C&&(!N||C.d<.8)){L.toys.splice(C.i,1),bi(!1);return}let q=N.e||[...N.w.split("-").map(ft=>Pt[N.n.legs[ft].e])].sort((ft,xt)=>ft.len-xt.len)[0],W=Pt.filter(ft=>ft.line===q.line&&ft!==q).map(ft=>[V[ft.at[0]].p,...ft.p.filter((xt,Lt)=>Lt%6===3),V[ft.at[1]].p].map(xt=>[+xt.x.toFixed(2),+xt.z.toFixed(2)]));L.lines.splice(q.line,1,...W.map(ft=>({p:ft}))),bi()},zm=function(h,x){let y=st.findIndex(xt=>xt.p.some(Lt=>(Lt.x-h)**2+(Lt.z-x)**2<(xt.w/2)**2));if(y<0)return;Is||(bn(),Is=!0),f("knock");let C=st[y],N=C.w/2+2.5,q=[[]],W=C.c?(()=>{let xt=C.p.findIndex(Lt=>Math.hypot(Lt.x-h,Lt.z-x)<N);return[...C.p.slice(xt),...C.p.slice(0,xt)]})():C.p;for(let xt of W)Math.hypot(xt.x-h,xt.z-x)<N?q.at(-1).length&&q.push([]):q.at(-1).push([+xt.x.toFixed(1),+xt.z.toFixed(1)]);let ft=L.water[y].w;L.water.splice(y,1,...q.filter(xt=>xt.length>3).map(xt=>({p:xt.filter((Lt,Jt)=>Jt%2===0||Jt===xt.length-1),...ft?{w:ft}:{}}))),bi()},Bn=function(){if(Ch(),!Tn)return;let h=or();qe.lineCap=qe.lineJoin="round";for(let[q,W]of Tn.wet?[[h*9,"#f1e2bfcc"],[h*7,"#46a6d3"]]:[[h*3.6,"#7a4d22aa"],[h*2.6,"#f3d5a4"]])qe.lineWidth=Math.max(7,q),qe.strokeStyle=W,qe.beginPath(),Tn.p.forEach(ft=>qe.lineTo(...rs(ft[0],.5,ft[1]))),qe.stroke();if(Tn.wet)return;let x=Tn.p.at(-1),y=Tn.p[0],C=Tn.p.length>12&&Ah(x[0],x[1],el()),N=C?[C.x,C.z]:!Tn.a&&Tn.p.length>30&&Math.hypot(y[0]-x[0],y[1]-x[1])<Math.max(8,el()*1.6)?y:null;if(N){let[q,W]=rs(N[0],.5,N[1]);qe.lineWidth=6,qe.strokeStyle="#ffd23f",qe.beginPath(),qe.arc(q,W,24,0,7),qe.stroke()}},Ch=function(){if(qe.setTransform(Ls.r||1,0,0,Ls.r||1,0,0),qe.clearRect(0,0,innerWidth,innerHeight),ct==="edit"){if(We.length&&mt!=="rub"){for(let h of V)if(h.sw!==void 0){let x=h.legs[h.sw].out,y=rs(h.p.x,.6,h.p.z),C=rs(h.p.x+x.x*3,.6,h.p.z+x.z*3),N=Math.atan2(C[1]-y[1],C[0]-y[0]),q=$(or()*2.1,10,19);qe.save(),qe.translate(y[0],y[1]),qe.rotate(N),qe.fillStyle="#ffd23f",qe.strokeStyle="#2a1520",qe.lineWidth=2.5,qe.beginPath(),qe.arc(0,0,q,0,7),qe.fill(),qe.stroke(),qe.fillStyle="#2a1520",qe.scale(q/12,q/12),qe.beginPath();for(let W of[[8,0],[1,-7],[1,-2.8],[-7,-2.8],[-7,2.8],[1,2.8],[1,7]])qe.lineTo(...W);qe.fill(),qe.restore()}}if(mt==="draw"){for(let h of V)if(h.deg===1){let x=h.legs[0].p,[y,C]=rs(x.x,.5,x.z);qe.fillStyle="#ffd23f",qe.strokeStyle="#2a1520",qe.lineWidth=3,qe.beginPath(),qe.arc(y,C,12,0,7),qe.fill(),qe.stroke(),qe.fillStyle="#2a1520",qe.fillRect(y-6,C-1.5,12,3),qe.fillRect(y-1.5,C-6,3,12)}}}},Ds=function(h,x=0,y=null){h.q.forEach(([C,N,q],W)=>{let ft=Bf(h,h.s-q+N*.6,tn),xt=Bf(h,h.s-q-N*.6,Ve);if(C.visible=ft&&xt||!W,C.position.addVectors(tn,Ve).multiplyScalar(.5),C.position.y+=vt-.06,Dn.copy(tn),Dn.y=C.position.y+(tn.y-Ve.y)*.5,C.lookAt(Dn),Dn.subVectors(tn,Ve).normalize(),!W&&Dn.lengthSq()>.5&&h.H.copy(Dn),C.fx=Dn.x,C.fz=Dn.z,x)for(let Lt of C.wheels)Lt.rotation.x+=x*2;if(y){let Lt=$((y.t-W*.09)/.9,0,1);C.position.y+=Math.sin(Lt*Math.PI)*5,C.rotateY(Lt*Math.PI)}}),h.pal&&h.pal.position.copy(h.q[1][0].position)},Xm=function(h){let x=h.s,y=0;for(;x<h.TL+2&&y++<60;){let C=h.route[0],[N,q]=C.e.ends[C.dir?1:0],W=V[N],ft=W.ways.filter(Vt=>Vt[0]===q||Vt[1]===q).sort((Vt,qt)=>Vt[2]-qt[2])[0];if(!ft)break;let xt=ft[0]===q?ft[1]:ft[0],Lt=W.legs[xt],Jt=Ih(W,xt,q),Et=Ph(Pt[Lt.e],Lt.k?0:1);h.route.unshift(Et,Jt),x+=Jt.len+Et.len}},Nh=function(h,x,y,C,N){let q=x.p[Math.max(0,y-1)],W=x.p[Math.min(x.p.length-1,y+1)],ft=(W.x-q.x)*C+(W.z-q.z)*N<0?1:0;h.route=[Ph(x,ft)],h.s=$((ft?x.p.length-1-y:y)/x.n*x.len,.1,x.len-.1),h.sp=0,Xm(h);let xt=h.s;for(let Lt of h.route.slice(0,-1))xt+=Lt.len;xt<h.TL&&(h.s=Math.min(x.len-1.5,h.s+h.TL-xt)),h.s=Math.max(h.s,.1),h.far=0,Ds(h)},Lr=function(){let h=We;if(We=(L.trains||[]).map(x=>{let y=x[0]+"/"+x[4].join(),C=h.findIndex(q=>q&&q.k===y&&!q.used),N;return C>=0?(N=h[C],N.used=1,N.t=x,N.route=[]):(N=Ff(x),N.k=y),N}),se?.r&&!We.includes(se.r)){let x=We[h.indexOf(se.r)];x&&(x.pal=se.r.pal,se.r.pal=null,se.r=x)}h.forEach(x=>{x.used||Uh(x)}),We.forEach(x=>{delete x.used;let y=Dh(x.t[1],x.t[2]);if(!y){x.route=[],x.q.forEach(N=>N[0].visible=!1);return}let C=x.sp;Nh(x,y.e,y.i,Math.cos(x.t[3]),Math.sin(x.t[3])),x.sp=C,y.d>7&&lr(x,6)}),Xi=$(Xi,0,Math.max(0,We.length-1)),pl(),Xn=3},cr=function(h){let x=h.s;for(let N of h.route.slice(0,-1))x+=N.len;let y=h.route.length-1,C=h.s-Math.min(h.TL,x)+.01;for(;C<0&&y>0;)y--,C+=h.route[y].len;C=Math.max(0,C),h.route=h.route.slice(y).reverse().map(N=>({...N,p:[...N.p].reverse(),dir:N.e?1-N.dir:N.dir,from:N.to,to:N.from})),h.s=h.route.at(-1).len-C,h.sp=0,h.held=0,Ds(h)},kf=function(h,x){let y=h.q[0][0].position;for(let C=0;C<26;C++)Ia(y.x,y.y+2,y.z,(l()-.5)*15,4+l()*9,(l()-.5)*15,["#ff7a2e","#ffd23f","#ffffff"][C%3],.9,.9,14);f("clunk"),f("strike",150,.09,.5),we-Uf>9?(Uf=we,P("Boom!",1,1.4)):P("Boom!","big",1),h.cool=x.cool=3},Fh=function(h){let x=We.filter(y=>y.route.length);for(let y of x){if(y.cool-=h,y.hold=!1,y===Je&&ct==="ride")continue;let C=y.q[0][0].position;for(let N of x)if(y!==N)for(let[q]of N.q){if(!q.visible)continue;let W=q.position.x-C.x,ft=q.position.z-C.z,xt=Math.hypot(W,ft);if(xt>8||Math.abs(q.position.y-C.y)>2.4)continue;let Lt=(W*y.H.x+ft*y.H.z)/(xt||1),Jt=q.fx*y.H.x+q.fz*y.H.z>.2;if(Lt>.6&&Jt)xt<7.5&&(y.hold=!0);else if(xt<3.2&&y.cool<=0&&N.cool<=0&&!(N===Je&&ct==="ride")){kf(y,N);let Et=q===N.q[0][0];cr(y),Et&&cr(N);break}}y.held=y.hold?y.held+h:0,y.held>5&&(cr(y),y.cool=3)}if(Je&&ct==="ride"&&Je.route.length&&!ii){for(let y of x)if(y!==Je&&y.cool<=0){let C=!1,N=Je.q[0][0].position,q=y.q[0][0].position,W=(xt,Lt)=>Lt.some(([Jt])=>Jt.visible&&Math.hypot(Jt.position.x-xt.x,Jt.position.z-xt.z)<3.1&&Math.abs(Jt.position.y-xt.y)<2.4);if((W(N,y.q)||W(q,Je.q))&&(C=!0),!C)continue;kf(Je,y),Je.wait=.7,Je.sp=0,Je.cool=0;let ft=null;for(let xt of Pt)for(let Lt=6;Lt<xt.p.length-6;Lt+=14){let Jt=xt.p[Lt],Et=1e9;for(let Vt of x)if(Vt!==y)for(let[qt]of Vt.q)Et=Math.min(Et,Math.hypot(qt.position.x-Jt.x,qt.position.z-Jt.z));(!ft||Et>ft.m)&&(ft={m:Et,g:xt,i:Lt})}ft&&(Nh(y,ft.g,ft.i,1,0),lr(y,8)),y.cool=4}}},Oh=function(h,x){if(!h.route.length)return;h.wait>0&&(h.wait-=x);let y=Di&&!(h.wait>0)&&!h.hold?Vm:0,C=Lh(h),N=h.route.at(-1);if(C&&Zt(C.n,C.l)===null){let q=N.len-h.s;if(q<7&&(y=Math.min(y,Math.max(1.6,q*1.3))),q<1.2&&y){cr(h),h.cool=Math.max(h.cool,1);return}}y&&(y*=1-$(h.H.y,-.3,.3)*.8),h.sp+=$(y-h.sp,-x*18,x*6),h.sp<.02&&(h.sp=0),h.s+=h.sp*x,h.far+=h.sp*x;for(let q=0;q<4&&h.s>=h.route.at(-1).len;q++){let W=h.route.at(-1);if(W.e){let ft=Lh(h);n0(h,ft.n,ft.l);let xt=Zt(ft.n,ft.l);if(xt===null){h.s=W.len-.01,cr(h);return}h.s-=W.len,h.route.push(Ih(ft.n,ft.l,xt))}else{let ft=V[W.node].legs[W.to];h.s-=W.len,Of(h,Pt[ft.e],ft.k)}}if(Ds(h,h.sp*x),Ym(h),h===We[0]&&h.sp>1){let q=h.far/3.2|0;q!==h.beat&&(h.beat=q,f("chuff",q))}h.puff=(h.puff||0)-x,h.sp>1&&h.puff<=0&&!u&&(h.puff=.7+l()*.3,lr(h,1))},Ym=function(h){let x=h.q[0][0].position;if(h.stop){Math.hypot(h.stop.t[1]-x.x,h.stop.t[2]-x.z)>16&&(h.stop=null);return}let y=Rt.find(C=>C.t[0]==="stop"&&Math.hypot(C.t[1]-x.x,C.t[2]-x.z)<3);y&&(h.stop=y,h.wait=Math.max(h.wait,1.8),f("brakes"))},Hf=function(h,x){h.sw=x;let y=h.legs[x].out;L.pts=(L.pts||[]).filter(C=>Math.hypot(C[0]-h.p.x,C[1]-h.p.z)>4),L.pts.push([+h.p.x.toFixed(1),+h.p.z.toFixed(1),+Math.atan2(y.z,y.x).toFixed(2)]),Bn()},Vf=function(h){h.pop=1,h.poke=3.2;let x=h.t[0];x.startsWith("critter")?f("cry",+x.slice(7)):x==="rainbow"?[523,659,784,1047].forEach((y,C)=>f("strike",y,.03,.9,C*.13)):x==="gates"?f("strike",690,.07,1.5):/crane|roundhouse|turntable|dumper/.test(x)?f("clunk"):f("knock"),Xn=3},zh=function(h,x){let y=zf(),C=Gf(h,x,y);if(C){kh(C);return}let N=Bh(h,x);if(N&&N.d<y){Xi=N.i,f("toot",2),lr(N.r,4),Xn=3;return}let q=Rh(h,x);q&&Vf(q.o)},Wf=function(h,x){let y=Bh(h,x),C=zf();if(/^wag/.test(ut)){let W=We.length===1?We[0]:y&&y.d<Math.max(12,C*2)?y.r:null;if(!W){P(We.length?"Tap a train to add a car!":"Put a train on the track first!",1);return}if(W.t[4].length>=Hm){P("That train is full!",1),f("toot",2);return}os(),bn(),W.t[4]=[...W.t[4],+ut.slice(3)],Xi=We.indexOf(W),Lr(),f("clunk"),Oe();return}if(y&&y.d<C){let W=Gf(h,x,C*.7);if(W){kh(W);return}Xi=y.i,os(),y.r.t[0]!==+ut.slice(3)&&(bn(),y.r.t[0]=+ut.slice(3),Lr()),f("toot",2),lr(We[Xi],4),Oe();return}let q=Dh(h,x);if(!q||q.d>Math.max(7,C*1.6)){P(Pt.length?"Put the train on a track!":"Draw some track first!",1);return}if(We.length>=Gm){P("Six trains is the most!",1);return}os(),bn(),Xf(+ut.slice(3),q),f("toot",2)},Xf=function(h,x){let y=x.e.p[x.i],C=x.e.p[Math.min(x.e.p.length-1,x.i+1)],N=x.e.p[Math.max(0,x.i-1)];L.trains.push([h,+y.x.toFixed(1),+y.z.toFixed(1),+Math.atan2(C.z-N.z,C.x-N.x).toFixed(2),[]]),Xi=L.trains.length-1,Lr(),We[Xi].cool=2.5,Di||(Di=!0,pl()),Oe()},Km=function(){let h=Rt.filter(Ns),x=h.filter(Lt=>ls[Lt.t[0]]),y=ct==="ride"?[Je]:We.filter(Lt=>Lt.route.length);if(!y.length)return null;let C=[],N=y.map($m).filter(Lt=>Lt>=0);for(let Lt of h){let Jt=Lt.t[0],Et=Jt.startsWith("critter");if(!Et&&!(Jt in sl)&&!ls[Jt])continue;let Vt=x.filter(ee=>ee!==Lt&&ee.t[0]!==Jt);if(!Vt.length)continue;let qt=Kf(Ns(Lt).e.i);if(N.some(ee=>qt[ee]<1e8)){for(let ee of Vt){let ie=Kf(Ns(ee).e.i),ze=Ns(Lt).e.i;Math.min(ie[ze*2],ie[ze*2+1])<1e8&&C.push([Lt,ee,Et?3:Jt in sl?1.4:1])}if(C.length>60)break}}let q=C.filter(([Lt,Jt])=>Lt.t[0]+Jt.t[0]!==Gh),W=q.length?q:C;if(W.length){let Lt=Math.random()*W.reduce((ie,ze)=>ie+ze[2],0),Jt=0;for(;(Lt-=W[Jt][2])>0&&Jt<W.length-1;)Jt++;let[Et,Vt]=W[Jt],qt=Et.t[0],ee={stage:"fetch",from:Et,kind:Vt.t[0],t:0};return Gh=qt+Vt.t[0],qt.startsWith("critter")?ee.who=+qt.slice(7):qt in sl&&(!ls[qt]||Math.random()<.5)?ee.load=sl[qt]:ee.who=(L.land??0)*3%33+(Math.random()*3|0),ee}if(ct==="ride")return null;let ft=Rt.map(Lt=>Lt.t[0]),xt=Zm.filter(Lt=>!ft.includes(Lt)&&Lt!==Hh);return!xt.length||!Pt.some(Lt=>Lt.len>20)?null:(Hh=xt[Math.random()*xt.length|0],{stage:"build",kind:Hh,t:0})},jm=function(){if(se=Km(),al=5,!se){ll();return}if(se.stage==="fetch"){Vh();let h=ls[se.from.t[0]];P(se.who===void 0?`The ${rl[se.load].toLowerCase()} ${/s$/.test(rl[se.load])?"are":"is"} waiting for a train!`:h?`${Na(se.who)} is waiting at the ${h}!`:`${Na(se.who)} is waiting for a train!`,1,3.4)}ll()},ll=function(){let h=r("job");if(h.hidden=!se,!se){Yi.visible=cs.visible=!1,Xn=3;return}let x=se;h.className=x.stage+(ct==="ride"?" low":""),h.setAttribute("aria-label",Yf(x)),r("jf").src=x.stage==="build"?"":dl(Zf(x)),r("jf").hidden=x.stage==="build",r("jp").hidden=x.stage!=="build",r("jt").src=dl(x.kind),Qm()},Qm=function(){let h=se.stage==="carry"?se.kind:se.stage==="fetch"?Zf(se):null;if(!h){Yi.visible=cs.visible=!1;return}dl(h);let x=cl.image.getContext("2d");x.clearRect(0,0,128,150),x.lineWidth=7,x.strokeStyle="#2a1520",x.fillStyle="#fff",x.beginPath(),x.moveTo(46,112),x.lineTo(64,146),x.lineTo(82,112),x.stroke(),x.fill(),x.beginPath(),x.arc(64,62,56,0,7),x.fillStyle=se.stage==="carry"?"#d9f7dd":"#fff6d2",x.fill(),x.stroke(),x.drawImage(ud[h],18,16,92,92),cl.needsUpdate=!0,Yi.visible=cs.visible=!0,cs.material.color.set(se.stage==="carry"?"#5fdc78":"#ffd23f")},jf=function(){if(!se||se.stage==="build")return;let h=t0();if(!h)return;let x={castle:9,lighthouse:12,ferris:10,windmill:9,tower:9,rocket:10,balloon:11,volcano:8}[h.t[0]]||(Ue[h.t[0]]?7:5),y=u?0:Math.sin(we*4)*.5;Yi.position.set(h.t[1],x+y,h.t[2]);let C=ct==="ride"?$(w.position.distanceTo(Yi.position)*.13,4.5,11):Math.min(20,Math.max(8,52/or()));Yi.scale.set(C,C*1.17,1);let N=(rn[h.t[0]]||3)+1+(u?0:Math.sin(we*5)*.4);cs.position.set(h.t[1],.5,h.t[2]),cs.scale.set(N,N,2)},n0=function(h,x,y){if(!se?.far||se.t<e0||x.sw===void 0||se.stage==="carry"&&se.r!==h)return;let C=x.ways.filter(W=>W[0]===y||W[1]===y).map(W=>W[0]===y?W[1]:W[0]);if(C.length<2)return;let N=W=>{let ft=x.legs[W];return se.far[ft.e*2+ft.k]+Pt[ft.e].len},q=[...C].sort((W,ft)=>N(W)-N(ft))[0];N(q)>1e8||(se.told||(se.told=1,P("I will turn the arrows to help!",1)),x.sw!==q&&x.turns.includes(q)&&Hf(x,q))},hl=function(h){Qo&&(Qo=0,se?.from&&Vh());let x=ct==="ride"||Di&&We.some(C=>C.route.length);if(!se){x&&(al-=h)<=0&&jm();return}let y=se;if(y.stage==="build"){Rt.some(C=>C.t[0]===y.kind&&Ns(C))?(P(`What a lovely ${ls[y.kind]}!`,1),f("hooray"),qi(5)):(y.t+=h)>45&&qi(12);return}if(!Rt.includes(y.from)&&y.stage==="fetch"||!ol().length){qi(2);return}if(x){if(y.t+=h,y.stage==="carry"&&!(ct==="ride"?[Je]:We).includes(y.r)){qi(2);return}for(let C of y.stage==="carry"?[y.r]:ct==="ride"?[Je]:We){if(!C.route.length||C.flip)continue;let N=C.q[0][0].position,q=ol().find(W=>Math.hypot(W.t[1]-N.x,W.t[2]-N.z)<Ns(W).d+3.6);if(!(!q||y.stage==="carry"&&y.t<1.5)){if(C.wait=Math.max(C.wait,1.7),C.sp=0,f("brakes"),y.stage==="fetch"){y.stage="carry",y.r=C,y.t=0,y.told=0;let W=C.pal=new ti,ft=dt(y.who===void 0?i0(y.load).map(xt=>xt.clone().translate(0,.55,0)):Dt(y.who).map(xt=>xt.scale(.95,.95,.95).translate(0,1.5,0)));W.add(ft),g.add(W),W.quaternion.copy(C.q[1][0].quaternion),Ds(C),q.pop=1,y.who===void 0?f("clunk"):f("cry",y.who),P(`All aboard! Now to the ${ls[y.kind]}!`,1,3),Vh(),ll()}else{let W=y.who!==void 0&&f("meet",y.who);f("prize",1),f("hooray"),q.pop=1,q.poke=3,Pf(tn.set(q.t[1],2,q.t[2])),P(y.who===void 0?`The ${ls[y.kind]} has its ${rl[y.load].toLowerCase()}! You won a gear!`:W?`Hooray! New sticker: ${Na(y.who)}!`:`${Na(y.who)} is there! You won a gear!`,1,4),qi(ct==="ride"?4:8)}return}}y.t>170&&qi(3)}},fl=function(){ii||ct!=="ride"||(ii={t:0},Je.sp=0,an=null,kn=null,f("knock"))},Nr=function(){let h=r("go");h.className="rb"+(fi?" stop":""),h.innerHTML=fi?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'},Yh=function(){let h=r("fork");if(!an){if(!h.hidden){h.hidden=!0,h.k="";for(let N in ir)ir[N].visible=!1}return}let x=an.n.i+"/"+an.l,y=ed(an.w),C=id();if(h.k!==x){h.k=x,h.hidden=!1;for(let N of["L","M","R"]){let q=y.indexOf(N);if(r(N).hidden=q<0,ir[N].visible=q>=0,q<0)continue;let W=an.n.arcs[an.l+"-"+an.w[q].b].p,ft=W.at(-1),xt=W.at(-3);ir[N].position.set(ft.x,ft.y+1.5,ft.z),ir[N].rotation.y=Math.atan2(ft.x-xt.x,ft.z-xt.z)}}y.forEach((N,q)=>{r(N).className=(kn===null?"":kn===q?"on":"off")+(C===q?" way":""),ir[N].scale.setScalar(kn===null?1+(u?0:Math.sin(we*6)*.12):kn===q?1.35:.55)})},sd=function(h){we+=h;let x=Je;x.wait>0&&(x.wait-=h),Fh(h);for(let y of We)y!==Je&&Oh(y,h);if(ii)ii.t+=h,Ds(x,0,ii),ii.t>1.3&&(cr(x),ii=null,f("clunk"),fi=1,Nr(),kn=null,an=null);else{let y=fi&&!(x.wait>0)?ul>0?17:9.5:0;ul>0&&(ul-=h);let C=Lh(x),N=x.route.at(-1),q=N.len-x.s;if(C){let W=td(C.n,C.l);if(W.length?W.length>1&&(q<40&&!an&&(an={...C,w:W,t:0},kn=null),kn===null&&q<26&&(y=Math.min(y,Math.max(0,(q-1)*.6)))):y=Math.min(y,Math.max(0,(q-.8)*.7)),!W.length&&fi&&q<1.6)return fl(),rd(h)}if(an&&(an.t+=h),y>0&&(y*=1-$(x.H.y,-.3,.3)*.9),x.sp+=$(y-x.sp,-h*(y<x.sp?12:0),h*5),x.sp<.02&&!y&&(x.sp=0),an&&kn===null&&x.sp<.8&&Xh!==an.n.i&&(Xh=an.n.i,v("Which way?")),an||(Xh=-1),x.s+=x.sp*h,x.s>=N.len)if(C){let W=td(C.n,C.l),ft=W.length?W.length===1?W[0].b:kn===null?null:W[kn].b:null;ft===null?x.s=N.len-.01:(x.s-=N.len,x.route.push(Ih(C.n,C.l,ft)),an=null)}else{let W=V[N.node].legs[N.to];x.s-=N.len,Of(x,Pt[W.e],W.k),kn=null,an=null}Ds(x,x.sp*h)}rd(h)},rd=function(h){let x=Je,y=x.q[0][0].position;if(x.sp>.6&&(Wh+=h*x.sp,Wh>3.2&&(Wh=0,f("chuff",++Qf),Qf%2&&il(1))),ii||it.forEach(C=>{C.got||(C.x-y.x)**2+(C.z-y.z)**2>7||Math.abs(C.y-y.y-2.4)>2.5||(C.got=1,Ua++,f("strike",1047,.035,.7,0,"bell"),Ia(C.x,C.y,C.z,0,6,0,"#ffd23f",.6,.9,0),nd(),Ua===it.length?(P("You got every star!","big",6),v("You got every star!"),f("hooray"),Pf(y)):it.some(N=>N.g===C.g&&!N.got)||(Fa=1.6))}),Fa>0&&!ii&&(Fa-=h)<=0){Fa=0;let C=it.find(q=>!q.got),N=C&&St.find(q=>q.g===C.g);N&&!it.some(q=>!q.got&&q.g===x.route.find(W=>W.e)?.e.g)&&(ld(N),P("Next track!",1),il(8))}hl(h),Zh(h),Yh()},Zh=function(h){Kn.offset.x-=u?0:h*.12;for(let x of Rt)if(x.g.wake){x.poke>0&&(x.poke-=h);let y=x.poke>0||We.concat(Je&&!We.includes(Je)?[Je]:[]).some(C=>C.route.length&&C.q.some(([N])=>N.visible&&(N.position.x-x.t[1])**2+(N.position.z-x.t[2])**2<290));y&&!x.near&&x.g.bell&&ct==="ride"&&f("strike",690,.07,1.5),x.near=y,x.w=ht(x.w,y?1:0,1-Math.exp(-h*(x.g.bell?3:1.2))),x.g.wake(x.w,we)}jf(),Ze>0&&(Ze-=h)<=0&&(r("say").hidden=!0)},ad=function(h){let x=Je.H,y=Je.q[0][0].position,C=tn.copy(x).setY(0).normalize(),N=innerHeight>innerWidth,q=N?66:52,W=2.6;if(Si===1)Ve.set(y.x+C.x*1.9,y.y+3.4,y.z+C.z*1.9),Dn.set(y.x+C.x*20,y.y+2+x.y*20,y.z+C.z*20),q=N?78:66,W=11;else{let xt=(Si===2?24:an&&kn===null?17:14.5)+(N?5:0),Lt=(Si===2?40:an?12.5:7.6)+(N?3:0);Ve.set(y.x-C.x*xt,y.y+Lt,y.z-C.z*xt),Dn.set(y.x+C.x*9,y.y+1.2,y.z+C.z*9)}let ft=hr?1:1-Math.exp(-h*W);Cs.lerp(Ve,ft),Ps.lerp(Dn,hr?1:1-Math.exp(-h*(Si===1?9:4))),qh=hr?q:ht(qh,q,ft),hr=!1,w.position.copy(Cs),w.lookAt(Ps),w.fov=qh,w.updateProjectionMatrix(),If(52,y.x+C.x*16,y.z+C.z*16);for(let xt of Rt){let Lt=xt.t[1],Jt=xt.t[2],Et=y.x-Cs.x,Vt=y.z-Cs.z,qt=Et*Et+Vt*Vt||1,ee=$(((Lt-Cs.x)*Et+(Jt-Cs.z)*Vt)/qt,0,1),ie=Math.hypot(Cs.x+Et*ee-Lt,Cs.z+Vt*ee-Jt),ze=(rn[xt.t[0]]||3)*.95,Ke=Si!==1&&Si!==2?ie<ze&&(ee<.86||xt.t[0]==="tunnel"):xt.t[0]==="tunnel"&&Si===2&&ie<ze;xt.k=ht(xt.k,Ke?.2:1,1-Math.exp(-h*7)),od(xt)}},ld=function(h){ii=null,an=null,kn=null,Yh(),Nh(Je,h,Math.round(h.p.length*.35),1,0),hr=!0,f("clunk")},cd=function(){if(!St[0]){P("Draw some track first!",1);return}qi(3),Dr=We.length?null:Ff([Math.max(0,de.indexOf(t.color)),0,0,0,[0,1]]),Je=Dr||We[Xi]||We[0],Je.wait=0,Je.cool=0,ct="ride",r("tip").hidden=!0,r("edit").hidden=!0,r("side").hidden=!0,r("ride").hidden=!1,Ch(),Ua=0,Si=0,Fa=0,it.forEach(h=>h.got=0),fi=1,Nr(),nd(),_t&&(_t.visible=!0),Rt.forEach(h=>{h.pop=0,h.g.scale.setScalar(1)}),r("view").textContent=hd[0],Dr||!Je.route.length?ld(St[0]):(ii=null,an=null,kn=null,hr=!0,f("clunk"),Ds(Je))},Jh=function(){ii&&(cr(Je),ii=null),ct="edit",an=null,Yh(),qi(5),Dr&&(Uh(Dr),Dr=null),Je=null,r("tip").hidden=!1,r("edit").hidden=!1,r("side").hidden=!1,r("ride").hidden=!0,r("say").hidden=!0,We.forEach(h=>{h.wait=0,h.held=0,Ds(h)}),_t&&(_t.visible=!1),Rt.forEach(h=>{h.k=1,od(h),h.w=0,h.near=0,h.poke=0,h.g.wake?.(0,0)}),dn.forEach(h=>h.l=0),Ba(0),ar(),Bn(),Oe()},Ba=function(h){Li.setFromAxisAngle(nr,u?.6:we*2.2),_t&&(it.forEach((x,y)=>{ui.compose(tn.set(x.x,x.y,x.z),Li,Ve.setScalar(x.got?0:.8)),_t.setMatrixAt(y,ui)}),_t.instanceMatrix.needsUpdate=!0),dn.forEach((x,y)=>{x.l>0&&(x.l-=h,x.vy-=x.g*h,x.x+=x.vx*h,x.y+=x.vy*h,x.z+=x.vz*h);let C=x.l>0?x.s*(x.g<0?1.6-x.l/x.m*.8:Math.min(1,x.l*2.5)):0;ui.compose(tn.set(x.x,x.y,x.z),Li,Ve.setScalar(C)),Nn.setMatrixAt(y,ui)}),Nn.instanceMatrix.needsUpdate=!0},s0=function(){let x=new oi(150,150,{samples:4});x.texture.colorSpace=qn;let y=new Gs,C=new Yn(30,1,1,300);y.environment=g.environment,y.environmentIntensity=.8;let N=new xa("#fff",2.6);N.position.set(-4,9,8),y.add(N);let q=new Uint8Array(22500*4),W=document.createElement("canvas");W.width=W.height=150;let ft=W.getContext("2d"),xt=ft.createImageData(150,150);return E.setClearColor("#000",0),Lt=>{if($h[Lt])return $h[Lt];let Jt=Ln(Lt);Jt.visible=!0,Jt.wake?.(0,0),Jt.rotation.y=-.45,y.add(Jt),Jt.updateMatrixWorld(!0);let Et=new Ri().setFromObject(Jt),Vt=Et.getCenter(a()),qt=Et.getSize(a()).length();C.position.set(Vt.x,Vt.y+qt*.5,Vt.z+qt*1.4),C.lookAt(Vt),E.setRenderTarget(x),E.clear(),E.render(y,C),E.readRenderTargetPixels(x,0,0,150,150,q),E.setRenderTarget(null);for(let ie=0;ie<150;ie++)xt.data.set(q.subarray((149-ie)*150*4,(150-ie)*150*4),ie*150*4);for(let ie=0;ie<xt.data.length;ie+=4){let ze=xt.data[ie+3]/255;if(ze>0)for(let Ke=0;Ke<3;Ke++){let wi=Math.min(1,xt.data[ie+Ke]/255/ze);xt.data[ie+Ke]=255*wi}}ft.putImageData(xt,0,0),Jt.removeFromParent(),/^(eng|wag)/.test(Lt)||Rr(Jt);let ee=document.createElement("canvas");return ee.width=ee.height=150,ee.getContext("2d").drawImage(W,0,0),ud[Lt]=ee,Xn=3,$h[Lt]=ee.toDataURL()}},ur=function(h){mt=h;for(let y of["draw","river","trains","toys","rub"])r(y).classList.toggle("on",y===h);let x=h==="toys"?Be:h==="trains"?_n:null;r("tray").hidden=!x,x&&(x[Bt]||(Bt=Object.keys(x)[0],wt=0,ut=x[Bt][0]),jh()),r("tip").textContent=Qh[h],r("tip").classList.remove("gone"),Kh=5,a0(h),ct==="edit"&&(ar(),Bn())},jh=function(){let h=mt==="trains"?_n:Be,x=h[Bt],y=Math.ceil(x.length/8);wt=wt%y,r("tabs").innerHTML="";let C=(N,q,W,ft)=>{let xt=document.createElement("button");return xt.textContent=N,xt.className=(q?"on":"")+(ft||""),xt.onclick=()=>{f("knock"),W(),jh()},r("tabs").append(xt),xt};for(let N in h)C(N,N===Bt,()=>{Bt=N,wt=0,ut=h[N][0]});if(y>1){let N=C("More",0,()=>{wt=(wt+1)%y,ut=x[wt*8]}," more");N.id="more",N.setAttribute("aria-label","More, page "+(wt+1)+" of "+y),N.insertAdjacentHTML("beforeend"," <i>"+(wt+1)+"/"+y+"</i>")}r("tray").dataset.n=Object.keys(h).length,r("picks").innerHTML="";for(let N of x.slice(wt*8,wt*8+8)){let q=document.createElement("button");q.className=N===ut?"on":"",q.dataset.toy=N,q.setAttribute("aria-label",ln[N]),q.innerHTML='<img alt="" src="'+dl(N)+'"><span></span>',q.lastChild.textContent=ln[N],q.onclick=()=>{ut=N,f("knock"),N.startsWith("critter")&&f("cry",+N.slice(7)),jh()},r("picks").append(q)}mt==="trains"&&(r("tip").textContent=Bt==="Cars"?"Tap a train to add a car":Qh.trains)},pl=function(){r("roll").hidden=!We.length,r("roll").innerHTML=Di?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go',r("roll").className="tb"+(Di?"":" go")},dd=function(){let h=r("list");h.hidden=!1;let x=(C,N,q)=>{r(C).innerHTML="",N.forEach((W,ft)=>{let xt=document.createElement("button"),Lt=document.createElement("canvas");Lt.width=208,Lt.height=136,r0(Lt,W);let Jt=document.createElement("span");Jt.textContent=C==="mine"?W?"Railway "+(ft+1):"Empty":W.name,xt.append(Lt,Jt),C==="mine"&&ft===It&&(xt.className="on"),xt.onclick=()=>{f("knock"),h.hidden=!0,q(W,ft)},r(C).append(xt)})};x("mine",Ce.slots,(C,N)=>{Oe(),Cr(Ce.slots[N],N),Oe()});let y=C=>{Oe();let N=Ce.slots.findIndex(W=>!W);if(N<0){P("All your places are full. Start fresh in one first.",1);return}let q=Fe(C);delete q.name,Cr(q,N),L.toys.forEach(W=>{nl(W),ke(W)}),fn(),Oe()};x("ready",yd,y),x("olds",nu,y),r("oldh").hidden=!nu.length,tu=0,r("fresh").textContent="Start fresh"},l0=function(){let h=r("rugs");h.hidden=!1,r("rugrow").innerHTML="";for(let x of[-1,...Hi.keys()]){let y=document.createElement("button"),C=document.createElement("canvas"),N=document.createElement("span");C.width=150,C.height=76,o0(C,x),N.textContent=x<0?"Rug":Hi[x][0],y.append(C,N),(L.land??-1)===x&&(y.className="on"),y.onclick=()=>{f("knock"),h.hidden=!0,(L.land??-1)!==x&&(bn(),x<0?delete L.land:L.land=x,K(L.big,L.land),Oe(),Bn(),Xn=3,v(N.textContent))},r("rugrow").append(y)}r("wide").textContent=L.big?"Smaller rug":"Bigger rug",r("black").textContent=L.dark?"Wooden track":"Black track"},md=function(h){if(p)return;eu=requestAnimationFrame(md);let x=ml?(h-ml)/1e3:.016,y=Math.min(.05,x);if(ml=h,ct==="ride"){x<.5&&(ka=ht(ka,1/Math.max(x,.001),.04),ka<27?(hs+=x,hs>2.5&&Ur<4&&!c.has("hold")&&(hs=0,pd())):hs=0);let W=+c.get("sp")||1;for(let ft=0;ft<W&&ct==="ride";ft++)sd(y);ct==="ride"&&(ad(y*Math.min(W,3)),Ba(y),E.render(g,w));return}if(!r("list").hidden||!r("rugs").hidden)return;Kh>0&&(Kh-=x)<=0&&r("tip").classList.add("gone"),Us+=x;let C=Di&&We.some(W=>W.route.length),N=C||dn.some(W=>W.l>0)||se||Rt.some(W=>W.poke>0||W.w>.01);if(N&&Us<.03)return;let q=Math.min(.05,Us);if(N&&Us>.055&&Us<.5&&!c.has("hold")?(hs+=Us,hs>4&&Ur<4&&(hs=0,pd())):N&&(hs=Math.max(0,hs-Us)),Us=0,N){let W=+c.get("sp")||1;for(let ft=0;ft<W;ft++){if(we+=q,C){Fh(q);for(let xt of We)Oh(xt,q)}hl(q),Zh(q)}Ba(q),Xn=Math.max(Xn,1)}else hl(q),Ze>0&&(Ze-=q)<=0&&(r("say").hidden=!0);for(let W of Rt)W.pop>0&&(W.pop=Math.max(0,W.pop-q*2.6),W.g.scale.setScalar(u?1:1+Math.sin(W.pop*9)*.22*W.pop),Xn=2);Xn>0&&(Xn--,E.render(g,w))},P=(h,x="",y=2.6)=>{x===1&&(x="",v(h.replace(/([^!])$/,"$1.").replace("6","six")));let C=r("say");C.textContent=h,C.className=x,C.hidden=!1,Ze=y},L={lines:[],toys:[],over:[],water:[],trains:[],pts:[]},nt=[],st=[],wt=0,It=0,re=null,Rt=[],it=[],St=[],_t=null,ct="edit",mt="draw",ut="tunnel",Bt="Railway",we=0,Re=()=>({lines:[],toys:[],over:[],water:[],trains:[],pts:[]}),ae=h=>!h||!(h.lines.length||h.toys.length||h.water?.length),Fe=h=>JSON.parse(JSON.stringify(h)),Ce={slots:Array(12).fill(null),at:0,moved:[]};{let h=f("load");h&&Array.isArray(h.slots)&&(Ce.slots=Ce.slots.map((x,y)=>h.slots[y]&&Array.isArray(h.slots[y].lines)?h.slots[y]:null),Ce.at=$(h.at|0,0,11),Array.isArray(h.moved)&&(Ce.moved=h.moved))}let Oe=()=>{os(),Ce.slots[It]=ae(L)?null:Fe(L),Ce.at=It,f("save",Fe(Ce))},cn=ni("#3d434a",.5),Vn=ni("#aab3bb",.4),Ts=ni("#f1e2bf",.9),Kn=D(256,256,(h,x,y)=>{h.fillStyle="#46a6d3",h.fillRect(0,0,x,y),h.lineCap="round";for(let C=0;C<13;C++){h.strokeStyle=C%3?"#6fc0e2":"#a9def2",h.lineWidth=5;let N=C*83%230,q=12+C*19;h.beginPath(),h.moveTo(N,q),h.quadraticCurveTo(N+14,q+9,N+28,q),h.quadraticCurveTo(N+42,q-9,N+56,q),h.stroke()}},[1,1]),$o=new Sn({map:Kn,roughness:.25,side:$n}),sr=(h,x,y=.8)=>st.some(C=>C.p.some(N=>(N.x-h)**2+(N.z-x)**2<(C.w/2+y)**2)),Ko=(h,x,y,C)=>new go(C,26).rotateX(-Y).translate(h,x,y),Th=ni("#d9432f",.4),jo=new Sn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.5,roughness:.35}),Rr=h=>{h&&(h.removeFromParent(),h.traverse(x=>{x.isMesh&&x.geometry.dispose()}))},rr=h=>{let x=0;return h.map((y,C)=>{let N=h[Math.max(0,C-1)],q=h[Math.min(h.length-1,C+1)],W=q.clone().sub(N).setY(0).normalize();return C&&(x+=y.distanceTo(h[C-1])),{p:y,t:W,s:a(W.z,0,-W.x),d:x}})},xe=h=>h.e?h.e.p:h.n.arcs[h.w].p,En=()=>{Rt.forEach(h=>{Rr(h.g),h.own.forEach(x=>x.dispose())}),Rt=[]},bn=()=>{os(),nt.push(Fe(L)),nt.length>50&&nt.shift(),r("undo").classList.remove("dim")},Qo=0,Vi=1,As=0,Rs=0,tl=!1,Xn=3,Cs=a(),Ps=a(),Pr={D:100,o:[0,0],d:[0,1,0]},Lf=new Do,Nm=new mi(nr,-.3),Ir=(h,x)=>(Lf.setFromCamera(new Ft(h/innerWidth*2-1,1-x/innerHeight*2),w),Lf.ray.intersectPlane(Nm,a())),Da=h=>mt==="river"&&Tn!==0?[$(h.x,-3,An+3),$(h.z,-3,Rn+3)]:[$(h.x,3,An-3),$(h.z,3,Rn-3)],Wi=new Map,Tn=null,hn=null,as=null,Is=!1,Ls=r("over"),qe=Ls.getContext("2d"),or=()=>{let h=rs(An/2,0,Rn/2),x=rs(An/2+1,0,Rn/2);return Math.hypot(h[0]-x[0],h[1]-x[1])},el=()=>Math.max(4.2,24/or()),Rh=(h,x)=>{let y=null;return Rt.forEach((C,N)=>{let q=rn[C.t[0]]||3.6,W=Math.hypot(C.t[1]-h,C.t[2]-x);W<q&&(!y||W/q<y.d)&&(y={i:N,o:C,d:W/q})}),y},Gm=6,Hm=12,Vm=8,We=[],Di=!0,Xi=0,Je=null,Uf=0,Wm=(h,x)=>{let y=0;return[[Xt(h),2.25],[ce(h),1.3],...x.map(C=>[Wt(C,h),1.7])].map((C,N,q)=>(y+=N?q[N-1][1]+C[1]+.35:C[1],C.push(y),C[0].visible=!1,g.add(C[0]),C))},Ff=h=>{let x=Wm(h[0],h[4]);return{t:h,q:x,TL:x.at(-1)[2]+x.at(-1)[1],route:[],s:0,sp:0,H:a(1,0,0),wait:0,cool:1,held:0,far:0,beat:0,stop:null}},Ph=(h,x)=>({p:x?[...h.p].reverse():h.p,len:h.len,n:h.n,e:h,dir:x}),Ih=(h,x,y)=>{let C=h.arcs[x+"-"+y];return{p:C.p,len:C.len,n:C.n,node:h.i,from:x,to:y}},Of=(h,x,y)=>{h.route.push(Ph(x,y));let C=0,N=h.route.length-1;for(;N>0&&C<h.TL+12;)C+=h.route[--N].len;N>0&&h.route.splice(0,N)},Lh=h=>{let x=h.route.at(-1);if(!x?.e)return null;let[y,C]=x.e.ends[x.dir?0:1];return{n:V[y],l:C}},Bf=(h,x,y)=>{let C=h.route.length-1,N=!0;for(;x<0&&C>0;)C--,x+=h.route[C].len;x<-.8&&(N=!1);let q=h.route[C],W=$(x/q.len,0,1)*q.n,ft=Math.min(q.n-1,Math.floor(W));return y.lerpVectors(q.p[ft],q.p[ft+1],W-ft),N},Dh=(h,x)=>{let y=null;for(let C of Pt)for(let N=0;N<C.p.length;N++){let q=C.p[N],W=(q.x-h)**2+(q.z-x)**2;(!y||W<y.d)&&(y={e:C,i:N,d:W})}return y&&(y.d=Math.sqrt(y.d)),y},qm=h=>+Math.atan2(h.H.z,h.H.x).toFixed(2),os=()=>We.forEach(h=>{if(!h.route.length)return;let x=h.q[0][0].position;h.t[1]=+x.x.toFixed(1),h.t[2]=+x.z.toFixed(1),h.t[3]=qm(h)}),Uh=h=>{h.q.forEach(x=>x[0].removeFromParent()),h.pal?.removeFromParent()},il=h=>Je&&lr(Je,h),lr=(h,x)=>{let y=h.q[0][0];y.updateMatrixWorld();for(let C=0;C<x;C++)tn.set(0,3.6,1.55).applyMatrix4(y.matrixWorld),Ia(tn.x,tn.y,tn.z,(l()-.5)*1.2,2.6+l()*1.6,(l()-.5)*1.2,"#ffffff",1.2,.5+l()*.4,-.5)},zf=()=>Math.max(3.4,24/or()),Bh=(h,x)=>{let y=null;return We.forEach((C,N)=>{C.route.length&&C.q.forEach(([q],W)=>{if(!q.visible)return;let ft=Math.hypot(q.position.x-h,q.position.z-x);(!y||ft<y.d)&&(y={r:C,i:N,k:W,d:ft})})}),y},Gf=(h,x,y)=>{let C=null;for(let N of V)if(N.sw!==void 0){let q=Math.hypot(N.p.x-h,N.p.z-x);q<y&&(!C||q<C.d)&&(C={n:N,d:q})}return C?.n},kh=h=>{Hf(h,h.turns[(h.turns.indexOf(h.sw)+1)%h.turns.length]),f("knock"),Oe()},ls={stop:"station",house:"house",shop:"shop",tower:"tower",barn:"barn",windmill:"windmill",lighthouse:"lighthouse",castle:"castle",fountain:"fountain",ferris:"big wheel",circus:"circus",balloon:"balloon",rocket:"rocket",dome:"space dome",snowman:"snowman",volcano:"volcano"},sl={tree:1,pine:1,jungle:1,logs:1,rock:0,shop:2,house:7,barn:6,pond:3,chest:5,cupcake:4,lolly:4,cane:4},rl=["Coal","Logs","Presents","Ducks","Sweets","Gold","Pumpkins","Teddies"],qf=[4,1,2,6,7,8,"pumpkins","teddies"],Zm=["castle","windmill","barn","shop","house","circus","ferris"],se=null,al=4,Gh="",Hh="",Jm=h=>h==="T. rex"?h:h.toLowerCase(),Na=h=>at[h][0],Ns=h=>{if(h.by===void 0){let x=Dh(h.t[1],h.t[2]);h.by=x&&x.d<(rn[h.t[0]]||3)+9?x:null}return h.by},ol=()=>se.stage==="carry"?Rt.filter(h=>h.t[0]===se.kind&&h!==se.from&&Ns(h)):[se.from],Vh=()=>{se.far=mn([...new Set(ol().map(h=>Ns(h)?.e.i).filter(h=>h>=0))])},$m=h=>{let x=h.route.at(-1);if(!x)return-1;if(x.e)return x.e.i*2+x.dir;let y=V[x.node].legs[x.to];return y.e*2+y.k},Yf=h=>h.stage==="build"?`Build a ${ls[h.kind]} next to the track!`:`Take the ${h.who===void 0?rl[h.load].toLowerCase():Jm(Na(h.who))} to the ${ls[h.kind]}!`,Zf=h=>h.who===void 0?"wag"+qf[h.load]:"critter"+h.who,Jf={},$f=null,Kf=h=>($f!==Pt&&($f=Pt,Jf={}),Jf[h]||=mn([h])),qi=(h=6)=>{se?.r?.pal&&(se.r.pal.removeFromParent(),se.r.pal=null),se=null,al=h,ll()};r("job").onclick=()=>{se&&(f("knock"),se.stage==="build"&&ct==="edit"&&(Bt=Object.keys(Be).find(h=>Be[h].includes(se.kind)),wt=Be[Bt].indexOf(se.kind)/8|0,ut=se.kind,ur("toys")),P(Yf(se),1,3))};let cl=new fa(Object.assign(document.createElement("canvas"),{width:128,height:150}));cl.colorSpace=qn;let Yi=new co(new ca({map:cl,depthTest:!1,transparent:!0,toneMapped:!1}));Yi.center.set(.5,0),Yi.renderOrder=9,Yi.visible=!1,g.add(Yi);let cs=new nn(new _i(1,.09,8,40),new ha({color:"#5fdc78",toneMapped:!1}));cs.rotation.x=Y,cs.visible=!1,g.add(cs);let t0=()=>{let h=ol();if(!h.length)return null;let x=se.r||(ct==="ride"?Je:We[0]),y=x?.q[0][0].position;return y?h.sort((C,N)=>Math.hypot(C.t[1]-y.x,C.t[2]-y.z)-Math.hypot(N.t[1]-y.x,N.t[2]-y.z))[0]:h[0]},e0=20,i0=h=>He[qf[h]](de[1]),kn=null,an=null,ii=null,fi=0,ul=0,Si=0,Qf=0,Wh=0,Xh=-1,Ua=0,qh=52,hr=!0,Fa=0,Dr=null,td=(h,x)=>{let y=h.legs[x],C=-y.out.x,N=-y.out.z,q=h.ways.filter(W=>W.includes(x)).map(([W,ft])=>{let xt=W===x?ft:W,Lt=h.arcs[x+"-"+xt].p.at(-1),Jt=Lt.x-y.p.x,Et=Lt.z-y.p.z;return{b:xt,ang:Math.atan2(C*Et-N*Jt,C*Jt+N*Et)}}).sort((W,ft)=>W.ang-ft.ang);return q.length>3&&(q=[q[0],q.slice(1,-1).sort((W,ft)=>Math.abs(W.ang)-Math.abs(ft.ang))[0],q.at(-1)]),q},ed=h=>h.length>2?["L","M","R"]:["L","R"],nd=()=>{r("stars").lastElementChild.textContent=Ua+" of "+it.length},id=()=>{if(!se?.far||an.t<1.6)return-1;let h=an.w.map(y=>{let C=an.n.legs[y.b];return se.far[C.e*2+C.k]+Pt[C.e].len}),x=Math.min(...h);return x<1e8&&h.some(y=>y>x+1)?h.indexOf(x):-1},Oa=h=>{if(!an)return;let x=ed(an.w).indexOf(h);x<0||(kn!==x&&(kn=x,f("knock")),fi||(fi=1,Nr()))},od=h=>{let x=h.k<.97;for(let y of h.own)y.transparent!==x&&(y.transparent=x,y.depthWrite=!x,y.needsUpdate=!0),y.opacity=x?h.k:1},hd=["Behind","Driver","Sky"],$h={},ud={},dl=s0(),Kh=0,r0=(h,x)=>{let y=h.getContext("2d"),C=h.width,N=h.height,[q,W]=x?.big?[266,158]:[130,90],ft=Math.min(C/q,N/W);if(y.fillStyle=x&&Hi[x.land]?Hi[x.land][1]:"#231f29",y.fillRect(0,0,C,N),!!x){y.setTransform(ft,0,0,ft,(C-q*ft)/2,(N-W*ft)/2),y.lineCap=y.lineJoin="round",y.strokeStyle="#46a6d3";for(let xt of x.water||[])y.lineWidth=xt.w||7,y.beginPath(),At(xt.p,xt.c).forEach((Lt,Jt)=>Jt%4||y.lineTo(Lt.x,Lt.z)),xt.c&&y.closePath(),y.stroke();for(let[xt,Lt]of[[x.big?7:5,x.dark?"#1f2226":"#7a4d22"],[x.big?4.6:3.4,x.dark?"#8d959d":"#f3d5a4"]])for(let Jt of x.lines)y.lineWidth=xt,y.strokeStyle=Lt,y.beginPath(),At(Jt.p,Jt.c).forEach((Et,Vt)=>Vt%4||y.lineTo(Et.x,Et.z)),Jt.c&&y.closePath(),y.stroke();for(let xt of x.toys)y.fillStyle={tunnel:"#45b562",crane:"#f5c518",rainbow:"#f07fae",stop:"#c8202c"}[xt[0]]||"#8fc4e8",y.beginPath(),y.arc(xt[1],xt[2],(rn[xt[0]]||3)*.75,0,7),y.fill();for(let xt of x.trains||[])y.fillStyle=de[xt[0]],y.strokeStyle="#fff",y.lineWidth=1.4,y.beginPath(),y.arc(xt[1],xt[2],x.big?6:4,0,7),y.fill(),y.stroke();y.setTransform(1,0,0,1,0,0)}},Qh={draw:"Draw a line with your finger",river:"Draw a river with your finger",trains:"Tap the track to put a train on it",toys:"Tap the rug to put it down",rub:"Touch what you want to take away"},fd={},a0=h=>{fd[h]||(fd[h]=1,v(Qh[h]+"."))},tu=0;r("draw").onclick=()=>{f("knock"),ur("draw")},r("toys").onclick=()=>{f("knock"),ur("toys")},r("rub").onclick=()=>{f("knock"),ur("rub")},r("undo").onclick=()=>{if(!nt.length)return;f("knock");let h=L.big;os(),L=Object.assign(Re(),nt.pop()),We.forEach(x=>{x.route=[]}),r("undo").classList.toggle("dim",!nt.length),K(L.big,L.land),$t(),fn(),h!==L.big&&(Vi=1,As=Rs=0,ar()),Oe(),Bn()},r("drive").onclick=cd,r("lands").onclick=()=>{f("knock"),Oe(),dd()},r("shut").onclick=()=>{f("knock"),r("list").hidden=!0},r("fresh").onclick=()=>{if(f("knock"),ae(L)){r("list").hidden=!0;return}if(!tu){tu=1,r("fresh").textContent="Clear this railway? Tap again";return}r("list").hidden=!0,bn();let h=nt,{big:x,land:y,dark:C}=L;L=Re(),x&&(L.big=1),y!==void 0&&(L.land=y),C&&(L.dark=1),qi(5),K(L.big,L.land),$t(),fn(),ar(),nt=h,Oe(),Bn(),P("Undo brings it back",1)},r("river").onclick=()=>{f("knock"),ur("river")},r("trains").onclick=()=>{f("knock"),ur("trains")},r("roll").onclick=()=>{Di=!Di,f(Di?"clunk":"brakes"),pl(),os()};let o0=(h,x)=>{let y=h.getContext("2d"),C=h.width,N=h.height,q=Hi[x]||["","#231f29","#8a3c55","#5b6650"];y.fillStyle=q[1],y.fillRect(0,0,C,N);let W=x*77+311,ft=()=>(W=W*16807%2147483647)/2147483647;for(let xt=0;xt<(x<0?26:14);xt++)y.globalAlpha=x<0?.95:.5,y.fillStyle=x<0?["#a8697c","#e6d3b0","#66705a"][xt%3]:q[2+xt%2],y.beginPath(),y.ellipse(ft()*C,ft()*N,x<0?7:24+ft()*26,x<0?7:12+ft()*16,0,0,7),y.fill();y.globalAlpha=1};r("rugb").onclick=()=>{f("knock"),l0()},r("rshut").onclick=()=>{f("knock"),r("rugs").hidden=!0},r("black").onclick=()=>{f("clunk"),r("rugs").hidden=!0,bn(),L.dark?delete L.dark:L.dark=1,bi()},r("wide").onclick=()=>{f("knock"),r("rugs").hidden=!0;let h=L.big?-1:1,x=68*h,y=34*h,C=[...L.lines.flatMap(W=>W.p),...L.toys.map(W=>[W[1],W[2]])];if(L.big&&C.some(W=>W[0]+x<2||W[1]+y<2||W[0]+x>128||W[1]+y>88)){P("There is too much here for a small rug!",1);return}bn();let N=W=>[+(W[0]+x).toFixed(2),+(W[1]+y).toFixed(2)];for(let W of[...L.lines,...L.water])W.p=W.p.map(N);for(let W of[...L.toys,...L.trains])[W[1],W[2]]=N([W[1],W[2]]);for(let W of[...L.over,...L.pts])[W[0],W[1]]=N(W);L.big?delete L.big:L.big=1;let q=nt;We.forEach((W,ft)=>{W.t=L.trains[ft],W.route=[]}),K(L.big,L.land),Vi=1,As=Rs=0,$t(),L.toys.forEach(ke),fn(),ar(),nt=q,Oe(),Bn()},r("go").onclick=()=>{fi=fi?0:1,f(fi?"clunk":"brakes"),Nr()},r("fast").onclick=()=>{ul=4,fi=1,Nr(),il(3)},r("toot").onclick=()=>{f("toot",2),il(6)},r("turn").onclick=fl;for(let h of["L","M","R"])r(h).onclick=()=>Oa(h);r("view").onclick=()=>{Si=(Si+1)%3,r("view").textContent=hd[Si],f("knock")};let fr=r("c");fr.addEventListener("touchstart",h=>h.preventDefault(),{passive:!1}),fr.onpointerdown=Um,fr.onpointermove=Fm,fr.onpointerup=fr.onpointercancel=Om,fr.onwheel=h=>{if(ct!=="edit")return;h.preventDefault();let x=Ir(h.clientX,h.clientY);Vi=$(Vi*Math.exp(-h.deltaY*.0015),1,4),La();let y=Ir(h.clientX,h.clientY);x&&y&&(As+=x.x-y.x,Rs+=x.z-y.z,La()),Bn()};let ml=0,eu=0,ka=60,hs=0,Ur=0,gl=()=>{E.setSize(innerWidth,innerHeight,!1),Ls.r=Math.min(devicePixelRatio||1,2),Ls.width=innerWidth*Ls.r,Ls.height=innerHeight*Ls.r,w.aspect=innerWidth/innerHeight,hr=!0,ct==="edit"&&(ar(),Bn())},Us=0,pd=()=>{Ur++,ka=45,Ur===1?_=Math.min(_,1):Ur===2?(E.shadowMap.enabled=!1,F.castShadow=!1,g.traverse(h=>{for(let x of[].concat(h.material||[]))x.needsUpdate=!0})):_*=.75,E.setPixelRatio(_),gl()},gd=h=>{let x=h.key;if(x==="Escape"){h.stopPropagation(),r("list").hidden?r("rugs").hidden?ct==="ride"?Jh():xl():r("rugs").hidden=!0:r("list").hidden=!0;return}if((h.ctrlKey||h.metaKey)&&x==="z"){h.preventDefault(),r("undo").click();return}if(ct==="ride"){if(x==="ArrowLeft")Oa("L");else if(x==="ArrowRight")Oa("R");else if(x==="ArrowUp")an&&an.w.length>2?Oa("M"):r("fast").click();else if(x==="ArrowDown")fl();else if(x===" "){if(n.activeElement?.tagName==="BUTTON")return;r("go").click()}else return;h.preventDefault()}},xd=()=>{ml=0,Xn=3};addEventListener("resize",gl),addEventListener("keydown",gd,!0),document.addEventListener("visibilitychange",xd);let _d=()=>{if(!p){ct==="edit"&&Oe(),p=!0,cancelAnimationFrame(eu),removeEventListener("resize",gl),removeEventListener("keydown",gd,!0),document.removeEventListener("visibilitychange",xd);try{g.traverse(h=>{h.geometry?.dispose();for(let x of[].concat(h.material||[]))x.map?.dispose(),x.dispose()}),g.environment?.dispose(),g.background?.dispose?.(),E.dispose(),E.forceContextLoss()}catch{}e.remove()}},xl=(h="done",x)=>{_d(),Ar=null,f(h,x)};r("back").onclick=()=>{f("knock"),ct==="ride"?Jh():xl()},r("home").onclick=()=>{f("knock"),xl("home")},fr.addEventListener("webglcontextlost",h=>{h.preventDefault(),p||xl("done","no3d")});let vd=h=>(h||[]).map(x=>{try{let y=ws(x);return x.name&&(y.name=x.name),y}catch{return null}}).filter(x=>x&&x.lines.length),yd=[...Dm(),...vd(t.ready)],nu=[],c0=h=>{let x=7,y=JSON.stringify([Object.entries(h.cells||{}).map(([C,N])=>C+":"+N[0]).sort(),Object.entries(h.things||{}).map(([C,N])=>C+":"+N).sort(),Object.keys(h.water||{}).sort(),h.map]);for(let C=0;C<y.length;C++)x=x*31+y.charCodeAt(C)|0;return x},iu=0;{let h=[];(t.old||[]).forEach(x=>{let y=c0(x);if(Ce.moved.includes(y))return;let[C]=vd([x]);if(!C)return;let N=Ce.slots.findIndex(q=>!q);if(N<0){h.push(C);return}delete C.name,Ce.slots[N]=C,Ce.moved.push(y),!iu++&&ae(Ce.slots[Ce.at])&&(Ce.at=N)}),nu.push(...h),iu&&f("save",Fe(Ce))}return pl(),Ba(0),gl(),Cr(Ce.slots[Ce.at],Ce.at),ur("draw"),Nr(),eu=requestAnimationFrame(md),s.X={S:Ce,READYS:yd,get R(){return L},get N(){return V},get E(){return Pt},get F(){return Ot},get T(){return Rt},get RUN(){return We},get P(){return Je},get job(){return se},set rest(h){al=h},WATERS:()=>st,turnPoint:kh,tapAt:zh,trainTap:Wf,get st(){return{state:ct,tool:mt,s:Je?.s,sp:Je?.sp,want:fi,got:Ua,stars:it.length,ask:!!an,choice:kn,tip:an?id():-1,flip:!!ii,rolling:Di,trains:We.length,job:se&&[se.stage,se.kind,se.who??se.load],e:Je?.route.at(-1)?.e?.i,dir:Je?.route.at(-1)?.dir,movedIn:iu,undo:nt.length,zoom:Vi,slot:It,q3:Ur,fps:ka}},scr:rs,openLand:Cr,openReady(h){dd(),r("ready").children[h].click()},step(h){for(let x=0;x<h;x++)sd(1/30)},watch(h){for(let x=0;x<h;x++){we+=1/30,Fh(1/30);for(let y of We)Oh(y,1/30);hl(1/30),Zh(1/30)}},pick:Oa,turnRound:fl,drive:cd,stopDrive:Jh,view(h){Si=h},render(){ct==="ride"&&(ad(1),Ba(0),jf()),E.render(g,w)},info:()=>E.info.render},s.close=_d,s}}}window.RayBuilder={open(i,t={}){return Ar?.close(),Ar=dy(i,t),!!Ar},close(){Ar?.close(),Ar=null},get now(){return Ar}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
