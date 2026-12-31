(()=>{var Wu=0,th=1,qu=2;var bs=1,Xu=2,Mr=3,rs=0,wn=1,Si=2,Es=0,Sr=1,eh=2,nh=3,ih=4,Yu=5;var ws=100,$u=101,Zu=102,Ju=103,Ku=104,Qu=200,ju=201,td=202,ed=203,sh=204,rh=205,nd=206,id=207,sd=208,rd=209,ad=210,od=211,ld=212,cd=213,hd=214,Ro=0,Co=1,Io=2,ir=3,Po=4,Lo=5,No=6,Do=7,al=0,ud=1,dd=2,bi=0,ah=1,oh=2,lh=3,Ra=4,ch=5,hh=6,uh=7;var dh=300,Ts=301,br=302,ol=303,ll=304,sr=1e3,mi=1001,Uo=1002,vn=1003,fd=1004;var Ca=1005;var Un=1006,cl=1007;var Gi=1008;var On=1009,fh=1010,ph=1011,Er=1012,hl=1013,ci=1014,ti=1015,hi=1016,ul=1017,dl=1018,As=1020,mh=35902,gh=35899,xh=1021,_h=1022,ui=1023,Bi=1026,Hi=1027,fl=1028,pl=1029,as=1030,ml=1031;var gl=1033,Ia=33776,Pa=33777,La=33778,Na=33779,xl=35840,_l=35841,vl=35842,yl=35843,Ml=36196,Sl=37492,bl=37496,El=37488,wl=37489,Da=37490,Tl=37491,Al=37808,Rl=37809,Cl=37810,Il=37811,Pl=37812,Ll=37813,Nl=37814,Dl=37815,Ul=37816,Fl=37817,Ol=37818,Bl=37819,zl=37820,kl=37821,Gl=36492,Hl=36494,Vl=36495,Wl=36283,ql=36284,Ua=36285,Xl=36286;var $r=2300,Fo=2301,To=2302,Hc=2303,Vc=2400,Wc=2401,qc=2402;var pd=3200;var Fa=0,md=1,Vi="",_n="srgb",Zr="srgb-linear",Jr="linear",He="srgb";var Ao=7680;var gd=519,xd=512,_d=513,vd=514,vh=515,yd=516,Md=517,yh=518,Mh=519,Sh=35044;var bh="300 es",Jn=2e3,rr=2001;function kf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gf(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Kr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Sd(){let i=Kr("canvas");return i.style.display="block",i}var lu={},ar=null;function Qr(...i){let t="THREE."+i.shift();ar?ar("log",t,...i):console.log(t,...i)}function bd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function de(...i){i=bd(i);let t="THREE."+i.shift();if(ar)ar("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ue(...i){i=bd(i);let t="THREE."+i.shift();if(ar)ar("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function qr(...i){let t=i.join(" ");t in lu||(lu[t]=!0,de(...i))}function Ed(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var wd={[Ro]:Ro,[Io]:No,[Po]:Po,[ir]:Lo,[Co]:Co,[No]:Io,[Do]:Do,[Lo]:ir},gi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var gc=Math.PI/180,Oo=180/Math.PI;function os(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]+"-"+Tn[t&255]+Tn[t>>8&255]+"-"+Tn[t>>16&15|64]+Tn[t>>24&255]+"-"+Tn[e&63|128]+Tn[e>>8&255]+"-"+Tn[e>>16&255]+Tn[e>>24&255]+Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]).toLowerCase()}function Pe(i,t,e){return Math.max(t,Math.min(e,i))}function Hf(i,t){return(i%t+t)%t}function xc(i,t,e){return(1-e)*i+e*t}function Td(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Yl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ad(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Rd(i,t){if(t.constructor===Float32Array)return i;let e=Yl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ch=class Ch{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Ch.prototype.isVector2=!0;var Et=Ch,Kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],d=n[s+2],p=n[s+3],u=r[a+0],f=r[a+1],x=r[a+2],T=r[a+3];if(p!==T||l!==u||c!==f||d!==x){let _=l*u+c*f+d*x+p*T;_<0&&(u=-u,f=-f,x=-x,T=-T,_=-_);let g=1-o;if(_<.9995){let R=Math.acos(_),L=Math.sin(R);g=Math.sin(g*R)/L,o=Math.sin(o*R)/L,l=l*g+u*o,c=c*g+f*o,d=d*g+x*o,p=p*g+T*o}else{l=l*g+u*o,c=c*g+f*o,d=d*g+x*o,p=p*g+T*o;let R=1/Math.sqrt(l*l+c*c+d*d+p*p);l*=R,c*=R,d*=R,p*=R}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=p}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],d=n[s+3],p=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+d*p+l*f-c*u,t[e+1]=l*x+d*u+c*p-o*f,t[e+2]=c*x+d*f+o*u-l*p,t[e+3]=d*x-o*p-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),d=o(s/2),p=o(r/2),u=l(n/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*d*p+c*f*x,this._y=c*f*p-u*d*x,this._z=c*d*x+u*f*p,this._w=c*d*p-u*f*x;break;case"YXZ":this._x=u*d*p+c*f*x,this._y=c*f*p-u*d*x,this._z=c*d*x-u*f*p,this._w=c*d*p+u*f*x;break;case"ZXY":this._x=u*d*p-c*f*x,this._y=c*f*p+u*d*x,this._z=c*d*x+u*f*p,this._w=c*d*p-u*f*x;break;case"ZYX":this._x=u*d*p-c*f*x,this._y=c*f*p+u*d*x,this._z=c*d*x-u*f*p,this._w=c*d*p+u*f*x;break;case"YZX":this._x=u*d*p+c*f*x,this._y=c*f*p+u*d*x,this._z=c*d*x-u*f*p,this._w=c*d*p-u*f*x;break;case"XZY":this._x=u*d*p-c*f*x,this._y=c*f*p-u*d*x,this._z=c*d*x+u*f*p,this._w=c*d*p+u*f*x;break;default:de("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],d=e[6],p=e[10],u=n+o+p;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>p){let f=2*Math.sqrt(1+n-o-p);this._w=(d-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>p){let f=2*Math.sqrt(1+o-n-p);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+d)/f}else{let f=2*Math.sqrt(1+p-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Pe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+a*o+s*c-r*l,this._y=s*d+a*l+r*o-n*c,this._z=r*d+a*c+n*l-s*o,this._w=a*d-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,e=Math.sin(e*c)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ih=class Ih{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),d=2*(o*e-r*s),p=2*(r*n-a*e);return this.x=e+l*c+a*p-o*d,this.y=n+l*d+o*c-r*p,this.z=s+l*p+r*d-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _c.copy(this).projectOnVector(t),this.sub(_c)}reflect(t){return this.sub(_c.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Pe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ih.prototype.isVector3=!0;var k=Ih,_c=new k,cu=new Kn,Ph=class Ph{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let d=this.elements;return d[0]=t,d[1]=s,d[2]=o,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=a,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],d=n[4],p=n[7],u=n[2],f=n[5],x=n[8],T=s[0],_=s[3],g=s[6],R=s[1],L=s[4],A=s[7],m=s[2],I=s[5],y=s[8];return r[0]=a*T+o*R+l*m,r[3]=a*_+o*L+l*I,r[6]=a*g+o*A+l*y,r[1]=c*T+d*R+p*m,r[4]=c*_+d*L+p*I,r[7]=c*g+d*A+p*y,r[2]=u*T+f*R+x*m,r[5]=u*_+f*L+x*I,r[8]=u*g+f*A+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8];return e*a*d-e*o*c-n*r*d+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=d*a-o*c,u=o*l-d*r,f=c*r-a*l,x=e*p+n*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let T=1/x;return t[0]=p*T,t[1]=(s*c-d*n)*T,t[2]=(o*n-s*a)*T,t[3]=u*T,t[4]=(d*e-s*l)*T,t[5]=(s*r-o*e)*T,t[6]=f*T,t[7]=(n*l-c*e)*T,t[8]=(a*e-n*r)*T,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return qr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vc.makeScale(t,e)),this}rotate(t){return qr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vc.makeRotation(-t)),this}translate(t,e){return qr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Ph.prototype.isMatrix3=!0;var ge=Ph,vc=new ge,hu=new ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),uu=new ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vf(){let i={enabled:!0,workingColorSpace:Zr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===He&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===He&&(s.r=nr(s.r),s.g=nr(s.g),s.b=nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Vi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zr]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:_n},outputColorSpaceConfig:{drawingBufferColorSpace:_n}},[_n]:{primaries:t,whitePoint:n,transfer:He,toXYZ:hu,fromXYZ:uu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:_n}}}),i}var Le=Vf();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function nr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Bo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=Kr("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Kr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return de("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wf=0,or=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Wf++}),this.uuid=os(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(yc(s[a].image)):r.push(yc(s[a]))}else r=yc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(de("Texture: Unable to serialize Texture."),{})}var qf=0,Mc=new k,Fn=class i extends gi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=mi,s=mi,r=Un,a=Gi,o=ui,l=On,c=i.DEFAULT_ANISOTROPY,d=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=os(),this.name="",this.source=new or(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ge,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Mc).x}get height(){return this.source.getSize(Mc).y}get depth(){return this.source.getSize(Mc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){de(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==dh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sr:t.x=t.x-Math.floor(t.x);break;case mi:t.x=t.x<0?0:1;break;case Uo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sr:t.y=t.y-Math.floor(t.y);break;case mi:t.y=t.y<0?0:1;break;case Uo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=dh;Fn.DEFAULT_ANISOTROPY=1;var Lh=class Lh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],d=l[4],p=l[8],u=l[1],f=l[5],x=l[9],T=l[2],_=l[6],g=l[10];if(Math.abs(d-u)<.01&&Math.abs(p-T)<.01&&Math.abs(x-_)<.01){if(Math.abs(d+u)<.1&&Math.abs(p+T)<.1&&Math.abs(x+_)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,A=(f+1)/2,m=(g+1)/2,I=(d+u)/4,y=(p+T)/4,M=(x+_)/4;return L>A&&L>m?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=I/n,r=y/n):A>m?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=I/s,r=M/s):m<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(m),n=y/r,s=M/r),this.set(n,s,r,e),this}let R=Math.sqrt((_-x)*(_-x)+(p-T)*(p-T)+(u-d)*(u-d));return Math.abs(R)<.001&&(R=1),this.x=(_-x)/R,this.y=(p-T)/R,this.z=(u-d)/R,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Pe(this.x,t.x,e.x),this.y=Pe(this.y,t.y,e.y),this.z=Pe(this.z,t.z,e.z),this.w=Pe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Pe(this.x,t,e),this.y=Pe(this.y,t,e),this.z=Pe(this.z,t,e),this.w=Pe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lh.prototype.isVector4=!0;var Qe=Lh,zo=class extends gi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Qe(0,0,t,e),this.scissorTest=!1,this.viewport=new Qe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Fn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new or(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends zo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},jr=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ko=class extends Fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=vn,this.minFilter=vn,this.wrapR=mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var rl=class rl{constructor(t,e,n,s,r,a,o,l,c,d,p,u,f,x,T,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,d,p,u,f,x,T,_)}set(t,e,n,s,r,a,o,l,c,d,p,u,f,x,T,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=d,g[10]=p,g[14]=u,g[3]=f,g[7]=x,g[11]=T,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),p=Math.sin(r);if(t.order==="XYZ"){let u=a*d,f=a*p,x=o*d,T=o*p;e[0]=l*d,e[4]=-l*p,e[8]=c,e[1]=f+x*c,e[5]=u-T*c,e[9]=-o*l,e[2]=T-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*d,f=l*p,x=c*d,T=c*p;e[0]=u+T*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*p,e[5]=a*d,e[9]=-o,e[2]=f*o-x,e[6]=T+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*d,f=l*p,x=c*d,T=c*p;e[0]=u-T*o,e[4]=-a*p,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*d,e[9]=T-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*d,f=a*p,x=o*d,T=o*p;e[0]=l*d,e[4]=x*c-f,e[8]=u*c+T,e[1]=l*p,e[5]=T*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,T=o*c;e[0]=l*d,e[4]=T-u*p,e[8]=x*p+f,e[1]=p,e[5]=a*d,e[9]=-o*d,e[2]=-c*d,e[6]=f*p+x,e[10]=u-T*p}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,T=o*c;e[0]=l*d,e[4]=-p,e[8]=c*d,e[1]=u*p+T,e[5]=a*d,e[9]=f*p-x,e[2]=x*p-f,e[6]=o*d,e[10]=T*p+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Xf,t,Yf)}lookAt(t,e,n){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Yi.crossVectors(n,zn),Yi.lengthSq()===0&&(Math.abs(n.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Yi.crossVectors(n,zn)),Yi.normalize(),ja.crossVectors(zn,Yi),s[0]=Yi.x,s[4]=ja.x,s[8]=zn.x,s[1]=Yi.y,s[5]=ja.y,s[9]=zn.y,s[2]=Yi.z,s[6]=ja.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],d=n[1],p=n[5],u=n[9],f=n[13],x=n[2],T=n[6],_=n[10],g=n[14],R=n[3],L=n[7],A=n[11],m=n[15],I=s[0],y=s[4],M=s[8],D=s[12],C=s[1],H=s[5],X=s[9],et=s[13],B=s[2],Y=s[6],it=s[10],Q=s[14],_t=s[3],nt=s[7],ot=s[11],mt=s[15];return r[0]=a*I+o*C+l*B+c*_t,r[4]=a*y+o*H+l*Y+c*nt,r[8]=a*M+o*X+l*it+c*ot,r[12]=a*D+o*et+l*Q+c*mt,r[1]=d*I+p*C+u*B+f*_t,r[5]=d*y+p*H+u*Y+f*nt,r[9]=d*M+p*X+u*it+f*ot,r[13]=d*D+p*et+u*Q+f*mt,r[2]=x*I+T*C+_*B+g*_t,r[6]=x*y+T*H+_*Y+g*nt,r[10]=x*M+T*X+_*it+g*ot,r[14]=x*D+T*et+_*Q+g*mt,r[3]=R*I+L*C+A*B+m*_t,r[7]=R*y+L*H+A*Y+m*nt,r[11]=R*M+L*X+A*it+m*ot,r[15]=R*D+L*et+A*Q+m*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],d=t[2],p=t[6],u=t[10],f=t[14],x=t[3],T=t[7],_=t[11],g=t[15],R=l*f-c*u,L=o*f-c*p,A=o*u-l*p,m=a*f-c*d,I=a*u-l*d,y=a*p-o*d;return e*(T*R-_*L+g*A)-n*(x*R-_*m+g*I)+s*(x*L-T*m+g*y)-r*(x*A-T*I+_*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],d=t[10];return e*(a*d-o*c)-n*(r*d-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],d=t[8],p=t[9],u=t[10],f=t[11],x=t[12],T=t[13],_=t[14],g=t[15],R=e*o-n*a,L=e*l-s*a,A=e*c-r*a,m=n*l-s*o,I=n*c-r*o,y=s*c-r*l,M=d*T-p*x,D=d*_-u*x,C=d*g-f*x,H=p*_-u*T,X=p*g-f*T,et=u*g-f*_,B=R*et-L*X+A*H+m*C-I*D+y*M;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/B;return t[0]=(o*et-l*X+c*H)*Y,t[1]=(s*X-n*et-r*H)*Y,t[2]=(T*y-_*I+g*m)*Y,t[3]=(u*I-p*y-f*m)*Y,t[4]=(l*C-a*et-c*D)*Y,t[5]=(e*et-s*C+r*D)*Y,t[6]=(_*A-x*y-g*L)*Y,t[7]=(d*y-u*A+f*L)*Y,t[8]=(a*X-o*C+c*M)*Y,t[9]=(n*C-e*X-r*M)*Y,t[10]=(x*I-T*A+g*R)*Y,t[11]=(p*A-d*I-f*R)*Y,t[12]=(o*D-a*H-l*M)*Y,t[13]=(e*H-n*D+s*M)*Y,t[14]=(T*L-x*m-_*R)*Y,t[15]=(d*m-p*L+u*R)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,d=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,d*o+n,d*l-s*a,0,c*l-s*o,d*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,d=a+a,p=o+o,u=r*c,f=r*d,x=r*p,T=a*d,_=a*p,g=o*p,R=l*c,L=l*d,A=l*p,m=n.x,I=n.y,y=n.z;return s[0]=(1-(T+g))*m,s[1]=(f+A)*m,s[2]=(x-L)*m,s[3]=0,s[4]=(f-A)*I,s[5]=(1-(u+g))*I,s[6]=(_+R)*I,s[7]=0,s[8]=(x+L)*y,s[9]=(_-R)*y,s[10]=(1-(u+T))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=zs.set(s[0],s[1],s[2]).length(),o=zs.set(s[4],s[5],s[6]).length(),l=zs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),si.copy(this);let c=1/a,d=1/o,p=1/l;return si.elements[0]*=c,si.elements[1]*=c,si.elements[2]*=c,si.elements[4]*=d,si.elements[5]*=d,si.elements[6]*=d,si.elements[8]*=p,si.elements[9]*=p,si.elements[10]*=p,e.setFromRotationMatrix(si),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,d=2*r/(e-t),p=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),x,T;if(l)x=r/(a-r),T=a*r/(a-r);else if(o===Jn)x=-(a+r)/(a-r),T=-2*a*r/(a-r);else if(o===rr)x=-a/(a-r),T=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=p,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Jn,l=!1){let c=this.elements,d=2/(e-t),p=2/(n-s),u=-(e+t)/(e-t),f=-(n+s)/(n-s),x,T;if(l)x=1/(a-r),T=a/(a-r);else if(o===Jn)x=-2/(a-r),T=-(a+r)/(a-r);else if(o===rr)x=-1/(a-r),T=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=p,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=x,c[14]=T,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};rl.prototype.isMatrix4=!0;var Oe=rl,zs=new k,si=new Oe,Xf=new k(0,0,0),Yf=new k(1,1,1),Yi=new k,ja=new k,zn=new k,du=new Oe,fu=new Kn,Qn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],d=s[9],p=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Pe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Pe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-p,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-p,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pe(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Pe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-p,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Pe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-d,f),this._y=0);break;default:de("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return du.makeRotationFromQuaternion(t),this.setFromRotationMatrix(du,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fu.setFromEuler(this),this.setFromQuaternion(fu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$f=0,pu=new k,ks=new Kn,Pi=new Oe,to=new k,Ur=new k,Zf=new k,Jf=new Kn,mu=new k(1,0,0),gu=new k(0,1,0),xu=new k(0,0,1),_u={type:"added"},Kf={type:"removed"},Gs={type:"childadded",child:null},Sc={type:"childremoved",child:null},pn=class i extends gi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new Qn,n=new Kn,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ge}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(mu,t)}rotateY(t){return this.rotateOnAxis(gu,t)}rotateZ(t){return this.rotateOnAxis(xu,t)}translateOnAxis(t,e){return pu.copy(t).applyQuaternion(this.quaternion),this.position.add(pu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mu,t)}translateY(t){return this.translateOnAxis(gu,t)}translateZ(t){return this.translateOnAxis(xu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?to.copy(t):to.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ur.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pi.lookAt(Ur,to,this.up):Pi.lookAt(to,Ur,this.up),this.quaternion.setFromRotationMatrix(Pi),s&&(Pi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Pi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ue("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(_u),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null):ue("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),Sc.child=t,this.dispatchEvent(Sc),Sc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(_u),Gs.child=t,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,t,Zf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ur,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){let p=l[c];r(t.shapes,p)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),d=a(t.images),p=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),p.length>0&&(n.shapes=p),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let d=o[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new k(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ln=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Qf={type:"move"},cr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ln,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ln,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ln,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let T of t.hand.values()){let _=e.getJointPose(T,n),g=this._getHandJoint(c,T);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let d=c.joints["index-finger-tip"],p=c.joints["thumb-tip"],u=d.position.distanceTo(p.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Qf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ln;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Cd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},eo={h:0,s:0,l:0};function bc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var _e=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=_n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Le.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Le.workingColorSpace){return this.r=t,this.g=e,this.b=n,Le.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Le.workingColorSpace){if(t=Hf(t,1),e=Pe(e,0,1),n=Pe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=bc(a,r,t+1/3),this.g=bc(a,r,t),this.b=bc(a,r,t-1/3)}return Le.colorSpaceToWorking(this,s),this}setStyle(t,e=_n){function n(r){r!==void 0&&parseFloat(r)<1&&de("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:de("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);de("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=_n){let n=Cd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):de("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=nr(t.r),this.g=nr(t.g),this.b=nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=_n){return Le.workingToColorSpace(An.copy(this),t),Math.round(Pe(An.r*255,0,255))*65536+Math.round(Pe(An.g*255,0,255))*256+Math.round(Pe(An.b*255,0,255))}getHexString(t=_n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Le.workingColorSpace){Le.workingToColorSpace(An.copy(this),e);let n=An.r,s=An.g,r=An.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,d=(o+a)/2;if(o===a)l=0,c=0;else{let p=a-o;switch(c=d<=.5?p/(a+o):p/(2-a-o),a){case n:l=(s-r)/p+(s<r?6:0);break;case s:l=(r-n)/p+2;break;case r:l=(n-s)/p+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=Le.workingColorSpace){return Le.workingToColorSpace(An.copy(this),e),t.r=An.r,t.g=An.g,t.b=An.b,t}getStyle(t=_n){Le.workingToColorSpace(An.copy(this),t);let e=An.r,n=An.g,s=An.b;return t!==_n?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(eo);let n=xc($i.h,eo.h,e),s=xc($i.s,eo.s,e),r=xc($i.l,eo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new _e;_e.NAMES=Cd;var _s=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qn,this.environmentIntensity=1,this.environmentRotation=new Qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ri=new k,Li=new k,Ec=new k,Ni=new k,Hs=new k,Vs=new k,vu=new k,wc=new k,Tc=new k,Ac=new k,Rc=new Qe,Cc=new Qe,Ic=new Qe,Fi=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ri.subVectors(t,e),s.cross(ri);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ri.subVectors(s,e),Li.subVectors(n,e),Ec.subVectors(t,e);let a=ri.dot(ri),o=ri.dot(Li),l=ri.dot(Ec),c=Li.dot(Li),d=Li.dot(Ec),p=a*c-o*o;if(p===0)return r.set(0,0,0),null;let u=1/p,f=(c*l-o*d)*u,x=(a*d-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ni)===null?!1:Ni.x>=0&&Ni.y>=0&&Ni.x+Ni.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ni)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ni.x),l.addScaledVector(a,Ni.y),l.addScaledVector(o,Ni.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Rc.setScalar(0),Cc.setScalar(0),Ic.setScalar(0),Rc.fromBufferAttribute(t,e),Cc.fromBufferAttribute(t,n),Ic.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Rc,r.x),a.addScaledVector(Cc,r.y),a.addScaledVector(Ic,r.z),a}static isFrontFacing(t,e,n,s){return ri.subVectors(n,e),Li.subVectors(t,e),ri.cross(Li).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ri.subVectors(this.c,this.b),Li.subVectors(this.a,this.b),ri.cross(Li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,n),Vs.subVectors(r,n),wc.subVectors(t,n);let l=Hs.dot(wc),c=Vs.dot(wc);if(l<=0&&c<=0)return e.copy(n);Tc.subVectors(t,s);let d=Hs.dot(Tc),p=Vs.dot(Tc);if(d>=0&&p<=d)return e.copy(s);let u=l*p-d*c;if(u<=0&&l>=0&&d<=0&&l-d>0)return a=l/(l-d),e.copy(n).addScaledVector(Hs,a);Ac.subVectors(t,r);let f=Hs.dot(Ac),x=Vs.dot(Ac);if(x>=0&&f<=x)return e.copy(r);let T=f*c-l*x;if(T<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(Vs,o);let _=d*x-f*p;if(_<=0&&p-d>=0&&f-x>=0)return vu.subVectors(r,s),o=(p-d)/(p-d+(f-x)),e.copy(s).addScaledVector(vu,o);let g=1/(_+T+u);return a=T*g,o=u*g,e.copy(n).addScaledVector(Hs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jn=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ai):ai.fromBufferAttribute(r,a),ai.applyMatrix4(t.matrixWorld),this.expandByPoint(ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),no.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)),no.applyMatrix4(t.matrixWorld),this.union(no)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ai),ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Fr),io.subVectors(this.max,Fr),Ws.subVectors(t.a,Fr),qs.subVectors(t.b,Fr),Xs.subVectors(t.c,Fr),Zi.subVectors(qs,Ws),Ji.subVectors(Xs,qs),fs.subVectors(Ws,Xs);let e=[0,-Zi.z,Zi.y,0,-Ji.z,Ji.y,0,-fs.z,fs.y,Zi.z,0,-Zi.x,Ji.z,0,-Ji.x,fs.z,0,-fs.x,-Zi.y,Zi.x,0,-Ji.y,Ji.x,0,-fs.y,fs.x,0];return!Pc(e,Ws,qs,Xs,io)||(e=[1,0,0,0,1,0,0,0,1],!Pc(e,Ws,qs,Xs,io))?!1:(so.crossVectors(Zi,Ji),e=[so.x,so.y,so.z],Pc(e,Ws,qs,Xs,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Di=[new k,new k,new k,new k,new k,new k,new k,new k],ai=new k,no=new jn,Ws=new k,qs=new k,Xs=new k,Zi=new k,Ji=new k,fs=new k,Fr=new k,io=new k,so=new k,ps=new k;function Pc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ps.fromArray(i,r);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=t.dot(ps),c=e.dot(ps),d=n.dot(ps);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}var un=new k,ro=new Et,jf=0,Cn=class extends gi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sh,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=t!==void 0?Yl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix3(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.array)}};var ta=class extends Cn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ea=class extends Cn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Fe=class extends Cn{constructor(t,e,n){super(new Float32Array(t),e,n)}},tp=new jn,Or=new k,Lc=new k,Qi=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):tp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Or.subVectors(t,this.center);let e=Or.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Or,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Lc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Or.copy(t.center).add(Lc)),this.expandByPoint(Or.copy(t.center).sub(Lc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},ep=0,Zn=new Oe,Nc=new pn,Ys=new k,kn=new jn,Br=new jn,xn=new k,yn=class i extends gi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kf(t)?ea:ta)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ge().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,n){return Zn.makeTranslation(t,e,n),this.applyMatrix4(Zn),this}scale(t,e,n){return Zn.makeScale(t,e,n),this.applyMatrix4(Zn),this}lookAt(t){return Nc.lookAt(t),Nc.updateMatrix(),this.applyMatrix4(Nc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&de("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];kn.setFromBufferAttribute(r),this.morphTargetsRelative?(xn.addVectors(this.boundingBox.min,kn.min),this.boundingBox.expandByPoint(xn),xn.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(xn)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ue('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ue("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Br.setFromBufferAttribute(o),this.morphTargetsRelative?(xn.addVectors(kn.min,Br.min),kn.expandByPoint(xn),xn.addVectors(kn.max,Br.max),kn.expandByPoint(xn)):(kn.expandByPoint(Br.min),kn.expandByPoint(Br.max))}kn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)xn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(xn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)xn.fromBufferAttribute(o,c),l&&(Ys.fromBufferAttribute(t,c),xn.add(Ys)),s=Math.max(s,n.distanceToSquared(xn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ue('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ue("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let d=new k,p=new k,u=new k,f=new Et,x=new Et,T=new Et,_=new k,g=new k;function R(D,C,H){c[D]=c[C]=c[H]=1,d.fromBufferAttribute(n,D),p.fromBufferAttribute(n,C),u.fromBufferAttribute(n,H),f.fromBufferAttribute(r,D),x.fromBufferAttribute(r,C),T.fromBufferAttribute(r,H),p.sub(d),u.sub(d),x.sub(f),T.sub(f);let X=1/(x.x*T.y-T.x*x.y);isFinite(X)&&(_.copy(p).multiplyScalar(T.y).addScaledVector(u,-x.y).multiplyScalar(X),g.copy(u).multiplyScalar(x.x).addScaledVector(p,-T.x).multiplyScalar(X),o[D].add(_),o[C].add(_),o[H].add(_),l[D].add(g),l[C].add(g),l[H].add(g))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let D=0,C=L.length;D<C;++D){let H=L[D],X=H.start,et=H.count;for(let B=X,Y=X+et;B<Y;B+=3)R(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let A=new k,m=new k,I=new k,y=new k;function M(D){I.fromBufferAttribute(s,D),y.copy(I);let C=o[D];A.copy(C),A.sub(I.multiplyScalar(I.dot(C))).normalize(),m.crossVectors(y,C);let X=m.dot(l[D])<0?-1:1;a.setXYZW(D,A.x,A.y,A.z,X)}for(let D=0,C=n.count;D<C;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Cn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,d=new k,p=new k;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),T=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,T),a.fromBufferAttribute(e,_),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,T),c.fromBufferAttribute(n,_),o.add(d),l.add(d),c.add(d),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(T,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),d.subVectors(a,r),p.subVectors(s,r),d.cross(p),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)xn.fromBufferAttribute(t,e),xn.normalize(),t.setXYZ(e,xn.x,xn.y,xn.z)}toNonIndexed(){function t(o,l){let c=o.array,d=o.itemSize,p=o.normalized,u=new c.constructor(l.length*d),f=0,x=0;for(let T=0,_=l.length;T<_;T++){o.isInterleavedBufferAttribute?f=l[T]*o.data.stride+o.offset:f=l[T]*d;for(let g=0;g<d;g++)u[x++]=c[f++]}return new Cn(u,d,p)}if(this.index===null)return de("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let d=0,p=c.length;d<p;d++){let u=c[d],f=t(u,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],d=[];for(let p=0,u=c.length;p<u;p++){let f=c[p];d.push(f.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let d=s[c];this.setAttribute(c,d.clone(e))}let r=t.morphAttributes;for(let c in r){let d=[],p=r[c];for(let u=0,f=p.length;u<f;u++)d.push(p[u].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,d=a.length;c<d;c++){let p=a[c];this.addGroup(p.start,p.count,p.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},na=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Sh,this.updateRanges=[],this.version=0,this.uuid=os()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=yu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function yu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=os()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Dn=new k,hr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Yl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyMatrix4(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.applyNormalMatrix(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Dn.fromBufferAttribute(this,e),Dn.transformDirection(t),this.setXYZ(e,Dn.x,Dn.y,Dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Cn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Ad(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Rd(t,this.data.array)}},Dc=new k,np=new k,ip=new ge,oi=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Dc.subVectors(n,e).cross(np.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Dc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ip.getNormalMatrix(t),s=this.coplanarPoint(Dc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},sp=0,xi=class extends gi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sp++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Sr,this.side=rs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sh,this.blendDst=rh,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=ir,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ao,this.stencilZFail=Ao,this.stencilZPass=Ao,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){de(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){de(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new _e().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new oi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Et().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ur=class extends xi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,zr=new k,Zs=new k,Js=new k,Ks=new Et,kr=new Et,Id=new Oe,ao=new k,Gr=new k,oo=new k,Mu=new Et,Uc=new Et,Su=new Et,ia=class extends pn{constructor(t=new ur){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new yn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new na(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new hr(n,3,0,!1)),$s.setAttribute("uv",new hr(n,2,3,!1))}this.geometry=$s,this.material=t,this.center=new Et(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ue('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;lo(ao.set(-.5,-.5,0),Js,a,Zs,s,r),lo(Gr.set(.5,-.5,0),Js,a,Zs,s,r),lo(oo.set(.5,.5,0),Js,a,Zs,s,r),Mu.set(0,0),Uc.set(1,0),Su.set(1,1);let o=t.ray.intersectTriangle(ao,Gr,oo,!1,zr);if(o===null&&(lo(Gr.set(-.5,.5,0),Js,a,Zs,s,r),Uc.set(0,1),o=t.ray.intersectTriangle(ao,oo,Gr,!1,zr),o===null))return;let l=t.ray.origin.distanceTo(zr);l<t.near||l>t.far||e.push({distance:l,point:zr.clone(),uv:Fi.getInterpolation(zr,ao,Gr,oo,Mu,Uc,Su,new Et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function lo(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(kr.x=r*Ks.x-s*Ks.y,kr.y=s*Ks.x+r*Ks.y):kr.copy(Ks),i.copy(t),i.x+=kr.x,i.y+=kr.y,i.applyMatrix4(Id)}var Ui=new k,Fc=new k,co=new k,ho=new k,sa=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ui)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ui.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ui.copy(this.origin).addScaledVector(this.direction,e),Ui.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Fc.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ho.copy(this.origin).sub(Fc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=ho.dot(this.direction),l=-ho.dot(co),c=ho.lengthSq(),d=Math.abs(1-a*a),p,u,f,x;if(d>0)if(p=a*l-o,u=a*o-l,x=r*d,p>=0)if(u>=-x)if(u<=x){let T=1/d;p*=T,u*=T,f=p*(p+a*u+2*o)+u*(a*p+u+2*l)+c}else u=r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u=-r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;else u<=-x?(p=Math.max(0,-(-a*r+o)),u=p>0?-r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c):u<=x?(p=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(p=Math.max(0,-(a*r+o)),u=p>0?r:Math.min(Math.max(-r,-l),r),f=-p*p+u*(u+2*l)+c);else u=a>0?-r:r,p=Math.max(0,-(a*u+o)),f=-p*p+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,p),s&&s.copy(Fc).addScaledVector(co,u),f}intersectSphere(t,e){if(t.radius<0)return null;Ui.subVectors(t.center,this.origin);let n=Ui.dot(this.direction),s=Ui.dot(Ui)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,d=1/this.direction.y,p=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),d>=0?(r=(t.min.y-u.y)*d,a=(t.max.y-u.y)*d):(r=(t.max.y-u.y)*d,a=(t.min.y-u.y)*d),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),p>=0?(o=(t.min.z-u.z)*p,l=(t.max.z-u.z)*p):(o=(t.max.z-u.z)*p,l=(t.min.z-u.z)*p),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Ui)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,p=t.x-a.x,u=t.y-a.y,f=t.z-a.z,x=e.x-a.x,T=e.y-a.y,_=e.z-a.z,g=n.x-a.x,R=n.y-a.y,L=n.z-a.z,A=Math.abs(l),m=Math.abs(c),I=Math.abs(d),y,M,D,C,H,X,et,B,Y,it,Q,_t;if(A>=m&&A>=I?(D=l,X=p,Y=x,_t=g,l>=0?(y=c,M=d,C=u,H=f,et=T,B=_,it=R,Q=L):(y=d,M=c,C=f,H=u,et=_,B=T,it=L,Q=R)):m>=I?(D=c,X=u,Y=T,_t=R,c>=0?(y=d,M=l,C=f,H=p,et=_,B=x,it=L,Q=g):(y=l,M=d,C=p,H=f,et=x,B=_,it=g,Q=L)):(D=d,X=f,Y=_,_t=L,d>=0?(y=l,M=c,C=p,H=u,et=x,B=T,it=g,Q=R):(y=c,M=l,C=u,H=p,et=T,B=x,it=R,Q=g)),D===0)return null;let nt=y/D,ot=M/D,mt=1/D,Xt=C-nt*X,Jt=H-ot*X,st=et-nt*Y,Ot=B-ot*Y,Wt=it-nt*_t,ne=Q-ot*_t,kt=Wt*Ot-ne*st,se=Xt*ne-Jt*Wt,qe=st*Jt-Ot*Xt;if(s){if(kt<0||se<0||qe<0)return null}else if((kt<0||se<0||qe<0)&&(kt>0||se>0||qe>0))return null;let ae=kt+se+qe;if(ae===0)return null;let be=mt*(kt*X+se*Y+qe*_t);return(ae>0?be<0:be>0)?null:this.at(be/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zi=class extends xi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},bu=new Oe,ms=new sa,uo=new Qi,Eu=new k,fo=new k,po=new k,mo=new k,Oc=new k,go=new k,wu=new k,xo=new k,Re=class extends pn{constructor(t=new yn,e=new zi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){go.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let d=o[l],p=r[l];d!==0&&(Oc.fromBufferAttribute(p,t),a?go.addScaledVector(Oc,d):go.addScaledVector(Oc.sub(e),d))}e.add(go)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),ms.copy(t.ray).recast(t.near),!(uo.containsPoint(ms.origin)===!1&&(ms.intersectSphere(uo,Eu)===null||ms.origin.distanceToSquared(Eu)>(t.far-t.near)**2))&&(bu.copy(r).invert(),ms.copy(t.ray).applyMatrix4(bu),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ms)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,p=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let _=u[x],g=a[_.materialIndex],R=Math.max(_.start,f.start),L=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let A=R,m=L;A<m;A+=3){let I=o.getX(A),y=o.getX(A+1),M=o.getX(A+2);s=_o(this,g,t,n,c,d,p,I,y,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),T=Math.min(o.count,f.start+f.count);for(let _=x,g=T;_<g;_+=3){let R=o.getX(_),L=o.getX(_+1),A=o.getX(_+2);s=_o(this,a,t,n,c,d,p,R,L,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,T=u.length;x<T;x++){let _=u[x],g=a[_.materialIndex],R=Math.max(_.start,f.start),L=Math.min(l.count,Math.min(_.start+_.count,f.start+f.count));for(let A=R,m=L;A<m;A+=3){let I=A,y=A+1,M=A+2;s=_o(this,g,t,n,c,d,p,I,y,M),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),T=Math.min(l.count,f.start+f.count);for(let _=x,g=T;_<g;_+=3){let R=_,L=_+1,A=_+2;s=_o(this,a,t,n,c,d,p,R,L,A),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function rp(i,t,e,n,s,r,a,o){let l;if(t.side===wn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===rs,o),l===null)return null;xo.copy(o),xo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(xo);return c<e.near||c>e.far?null:{distance:c,point:xo.clone(),object:i}}function _o(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,fo),i.getVertexPosition(l,po),i.getVertexPosition(c,mo);let d=rp(i,t,e,n,fo,po,mo,wu);if(d){let p=new k;Fi.getBarycoord(wu,fo,po,mo,p),s&&(d.uv=Fi.getInterpolatedAttribute(s,o,l,c,p,new Et)),r&&(d.uv1=Fi.getInterpolatedAttribute(r,o,l,c,p,new Et)),a&&(d.normal=Fi.getInterpolatedAttribute(a,o,l,c,p,new k),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};Fi.getNormal(fo,po,mo,u.normal),d.face=u,d.barycoord=p}return d}var ra=class extends Fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=vn,d=vn,p,u){super(null,a,o,l,c,d,s,r,p,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Cn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Qs=new Oe,Tu=new Oe,vo=[],Au=new jn,ap=new Oe,Hr=new Re,Vr=new Qi,aa=class extends Re{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ap)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new jn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Au.copy(t.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Au)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Qs),Vr.copy(t.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Tu.multiplyMatrices(n,Qs),Hr.matrixWorld=Tu,Hr.raycast(t,vo);for(let a=0,o=vo.length;a<o;a++){let l=vo[a];l.instanceId=r,l.object=this,e.push(l)}vo.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ra(new Float32Array(s*this.count),s,this.count,fl,ti));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},gs=new Qi,op=new Et(.5,.5),yo=new k,ji=class{constructor(t=new oi,e=new oi,n=new oi,s=new oi,r=new oi,a=new oi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Jn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],d=r[4],p=r[5],u=r[6],f=r[7],x=r[8],T=r[9],_=r[10],g=r[11],R=r[12],L=r[13],A=r[14],m=r[15];if(s[0].setComponents(c-a,f-d,g-x,m-R).normalize(),s[1].setComponents(c+a,f+d,g+x,m+R).normalize(),s[2].setComponents(c+o,f+p,g+T,m+L).normalize(),s[3].setComponents(c-o,f-p,g-T,m-L).normalize(),n)s[4].setComponents(l,u,_,A).normalize(),s[5].setComponents(c-l,f-u,g-_,m-A).normalize();else if(s[4].setComponents(c-l,f-u,g-_,m-A).normalize(),e===Jn)s[5].setComponents(c+l,f+u,g+_,m+A).normalize();else if(e===rr)s[5].setComponents(l,u,_,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(t){gs.center.set(0,0,0);let e=op.distanceTo(t.center);return gs.radius=.7071067811865476+e,gs.applyMatrix4(t.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(yo.x=s.normal.x>0?t.max.x:t.min.x,yo.y=s.normal.y>0?t.max.y:t.min.y,yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(yo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ru=new Oe,Go=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ru.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ji),n[s].setFromProjectionMatrix(Ru,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ji),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var oa=class extends Fn{constructor(t=[],e=Ts,n,s,r,a,o,l,c,d){super(t,e,n,s,r,a,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ts=class extends Fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Fn{constructor(t,e,n=ci,s,r,a,o=vn,l=vn,c,d=Bi,p=1){if(d!==Bi&&d!==Hi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:p};super(u,s,r,a,o,l,d,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new or(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},la=class extends ki{constructor(t,e=ci,n=Ts,s,r,a=vn,o=vn,l,c=Bi){let d={width:t,height:t,depth:1},p=[d,d,d,d,d,d];super(t,t,e,n,s,r,a,o,l,c),this.image=p,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ca=class extends Fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},_i=class i extends yn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],d=[],p=[],u=0,f=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2));function x(T,_,g,R,L,A,m,I,y,M,D){let C=A/y,H=m/M,X=A/2,et=m/2,B=I/2,Y=y+1,it=M+1,Q=0,_t=0,nt=new k;for(let ot=0;ot<it;ot++){let mt=ot*H-et;for(let Xt=0;Xt<Y;Xt++){let Jt=Xt*C-X;nt[T]=Jt*R,nt[_]=mt*L,nt[g]=B,c.push(nt.x,nt.y,nt.z),nt[T]=0,nt[_]=0,nt[g]=I>0?1:-1,d.push(nt.x,nt.y,nt.z),p.push(Xt/y),p.push(1-ot/M),Q+=1}}for(let ot=0;ot<M;ot++)for(let mt=0;mt<y;mt++){let Xt=u+mt+Y*ot,Jt=u+mt+Y*(ot+1),st=u+(mt+1)+Y*(ot+1),Ot=u+(mt+1)+Y*ot;l.push(Xt,Jt,Ot),l.push(Jt,st,Ot),_t+=6}o.addGroup(f,_t,D),f+=_t,u+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ha=class i extends yn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,d=new Et;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let p=0,u=3;p<=e;p++,u+=3){let f=n+p/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),d.x=(a[u]/t+1)/2,d.y=(a[u+1]/t+1)/2,l.push(d.x,d.y)}for(let p=1;p<=e;p++)r.push(p,p+1,0);this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("normal",new Fe(o,3)),this.setAttribute("uv",new Fe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fr=class i extends yn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let d=[],p=[],u=[],f=[],x=0,T=[],_=n/2,g=0;R(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(d),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(f,2));function R(){let A=new k,m=new k,I=0,y=(e-t)/n;for(let M=0;M<=r;M++){let D=[],C=M/r,H=C*(e-t)+t;for(let X=0;X<=s;X++){let et=X/s,B=et*l+o,Y=Math.sin(B),it=Math.cos(B);m.x=H*Y,m.y=-C*n+_,m.z=H*it,p.push(m.x,m.y,m.z),A.set(Y,y,it).normalize(),u.push(A.x,A.y,A.z),f.push(et,1-C),D.push(x++)}T.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let C=T[D][M],H=T[D+1][M],X=T[D+1][M+1],et=T[D][M+1];(t>0||D!==0)&&(d.push(C,H,et),I+=3),(e>0||D!==r-1)&&(d.push(H,X,et),I+=3)}c.addGroup(g,I,0),g+=I}function L(A){let m=x,I=new Et,y=new k,M=0,D=A===!0?t:e,C=A===!0?1:-1;for(let X=1;X<=s;X++)p.push(0,_*C,0),u.push(0,C,0),f.push(.5,.5),x++;let H=x;for(let X=0;X<=s;X++){let B=X/s*l+o,Y=Math.cos(B),it=Math.sin(B);y.x=D*it,y.y=_*C,y.z=D*Y,p.push(y.x,y.y,y.z),u.push(0,C,0),I.x=Y*.5+.5,I.y=it*.5*C+.5,f.push(I.x,I.y),x++}for(let X=0;X<s;X++){let et=m+X,B=H+X;A===!0?d.push(B,B+1,et):d.push(B+1,B,et),M+=3}c.addGroup(g,M,A===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cn=class i extends fr{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){de("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let d=n[s],u=n[s+1]-d,f=(a-d)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Et:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Oe;for(let f=0;f<=t;f++){let x=f/t;s[f]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,d=Math.abs(s[0].x),p=Math.abs(s[0].y),u=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),p<=c&&(c=p,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Pe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,x))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Pe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],f*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Et){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let d=Math.cos(this.aRotation),p=Math.sin(this.aRotation),u=l-this.aX,f=c-this.aY;l=u*d-f*p+this.aX,c=u*p+f*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Ho=class extends pr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Eh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,d,p){let u=(a-r)/c-(o-r)/(c+d)+(o-a)/d,f=(o-a)/d-(l-a)/(d+p)+(l-o)/p;u*=d,f*=d,s(a,o,u,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Cu=new k,Iu=new k,Bc=new Eh,zc=new Eh,kc=new Eh,mr=class extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,d;this.closed||o>0?c=s[(o-1)%r]:(Iu.subVectors(s[0],s[1]).add(s[0]),c=Iu);let p=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?d=s[(o+2)%r]:(Cu.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Cu),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(p),f),T=Math.pow(p.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f);T<1e-4&&(T=1),x<1e-4&&(x=T),_<1e-4&&(_=T),Bc.initNonuniformCatmullRom(c.x,p.x,u.x,d.x,x,T,_),zc.initNonuniformCatmullRom(c.y,p.y,u.y,d.y,x,T,_),kc.initNonuniformCatmullRom(c.z,p.z,u.z,d.z,x,T,_)}else this.curveType==="catmullrom"&&(Bc.initCatmullRom(c.x,p.x,u.x,d.x,this.tension),zc.initCatmullRom(c.y,p.y,u.y,d.y,this.tension),kc.initCatmullRom(c.z,p.z,u.z,d.z,this.tension));return n.set(Bc.calc(l),zc.calc(l),kc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Pu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function lp(i,t){let e=1-i;return e*e*t}function cp(i,t){return 2*(1-i)*i*t}function hp(i,t){return i*i*t}function Xr(i,t,e,n){return lp(i,t)+cp(i,e)+hp(i,n)}function up(i,t){let e=1-i;return e*e*e*t}function dp(i,t){let e=1-i;return 3*e*e*i*t}function fp(i,t){return 3*(1-i)*i*i*t}function pp(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return up(i,t)+dp(i,e)+fp(i,n)+pp(i,s)}var ua=class extends Hn{constructor(t=new Et,e=new Et,n=new Et,s=new Et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},gr=class extends Hn{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Yr(t,s.x,r.x,a.x,o.x),Yr(t,s.y,r.y,a.y,o.y),Yr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},da=class extends Hn{constructor(t=new Et,e=new Et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Et){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xr=class extends Hn{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Hn{constructor(t=new Et,e=new Et,n=new Et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Et){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vs=class extends Hn{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},pa=class extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Et){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],d=s[a>s.length-2?s.length-1:a+1],p=s[a>s.length-3?s.length-1:a+2];return n.set(Pu(o,l.x,c.x,d.x,p.x),Pu(o,l.y,c.y,d.y,p.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Et().fromArray(s))}return this}},Vo=Object.freeze({__proto__:null,ArcCurve:Ho,CatmullRomCurve3:mr,CubicBezierCurve:ua,CubicBezierCurve3:gr,EllipseCurve:pr,LineCurve:da,LineCurve3:xr,QuadraticBezierCurve:fa,QuadraticBezierCurve3:vs,SplineCurve:pa}),Wo=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let d=l[c];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Vo[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},es=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new Et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new da(this.currentPoint.clone(),new Et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new fa(this.currentPoint.clone(),new Et(t,e),new Et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ua(this.currentPoint.clone(),new Et(t,e),new Et(n,s),new Et(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new pa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+c,e+d,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new pr(t,e,n,s,r,a,o,l);if(this.curves.length>0){let p=c.getPoint(0);p.equals(this.currentPoint)||this.lineTo(p.x,p.y)}this.curves.push(c);let d=c.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},vi=class extends es{constructor(t){super(t),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new es().fromJSON(s))}return this}};function mp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Pd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=yp(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let d=o,p=l;for(let u=e;u<s;u+=e){let f=i[u],x=i[u+1];f<o&&(o=f),x<l&&(l=x),f>d&&(d=f),x>p&&(p=x)}c=Math.max(d-o,p-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function Pd(i,t,e,n,s){let r;if(s===Pp(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Lu(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Lu(a/n|0,i[a],i[a+1],r);return r&&_r(r,r.next)&&(xa(r),r=r.next),r}function ys(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(_r(e,e.next)||nn(e.prev,e,e.next)===0)){if(xa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&wp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?xp(i,n,s,r):gp(i)){t.push(l.i,i.i,c.i),xa(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=_p(ys(i),t),ma(i,t,e,n,s,r,2)):a===2&&vp(i,t,e,n,s,r):ma(ys(i),t,e,n,s,r,1);break}}}function gp(i){let t=i.prev,e=i,n=i.next;if(nn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,d=Math.min(s,r,a),p=Math.min(o,l,c),u=Math.max(s,r,a),f=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=d&&x.x<=u&&x.y>=p&&x.y<=f&&Wr(s,o,r,l,a,c,x.x,x.y)&&nn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function xp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(nn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,d=s.y,p=r.y,u=a.y,f=Math.min(o,l,c),x=Math.min(d,p,u),T=Math.max(o,l,c),_=Math.max(d,p,u),g=Xc(f,x,t,e,n),R=Xc(T,_,t,e,n),L=i.prevZ,A=i.nextZ;for(;L&&L.z>=g&&A&&A.z<=R;){if(L.x>=f&&L.x<=T&&L.y>=x&&L.y<=_&&L!==s&&L!==a&&Wr(o,d,l,p,c,u,L.x,L.y)&&nn(L.prev,L,L.next)>=0||(L=L.prevZ,A.x>=f&&A.x<=T&&A.y>=x&&A.y<=_&&A!==s&&A!==a&&Wr(o,d,l,p,c,u,A.x,A.y)&&nn(A.prev,A,A.next)>=0))return!1;A=A.nextZ}for(;L&&L.z>=g;){if(L.x>=f&&L.x<=T&&L.y>=x&&L.y<=_&&L!==s&&L!==a&&Wr(o,d,l,p,c,u,L.x,L.y)&&nn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;A&&A.z<=R;){if(A.x>=f&&A.x<=T&&A.y>=x&&A.y<=_&&A!==s&&A!==a&&Wr(o,d,l,p,c,u,A.x,A.y)&&nn(A.prev,A,A.next)>=0)return!1;A=A.nextZ}return!0}function _p(i,t){let e=i;do{let n=e.prev,s=e.next.next;!_r(n,s)&&Nd(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),xa(e),xa(e.next),e=i=s),e=e.next}while(e!==i);return ys(e)}function vp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rp(a,o)){let l=Dd(a,o);a=ys(a,a.next),l=ys(l,l.next),ma(a,t,e,n,s,r,0),ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function yp(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Pd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ap(c))}s.sort(Mp);for(let r=0;r<s.length;r++)e=Sp(s[r],e);return e}function Mp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Sp(i,t){let e=bp(i,t);if(!e)return t;let n=Dd(e,i);return ys(n,n.next),ys(e,e.next)}function bp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(_r(i,e))return e;do{if(_r(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let p=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(p<=n&&p>r&&(r=p,a=e.x<e.next.x?e:e.next,p===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,d=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Ld(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let p=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(p<d||p===d&&(e.x>a.x||e.x===a.x&&Ep(a,e)))&&(a=e,d=p)}e=e.next}while(e!==o);return a}function Ep(i,t){return nn(i.prev,i,t.prev)<0&&nn(t.next,i,i.next)<0}function wp(i,t,e,n){let s=i;do s.z===0&&(s.z=Xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Tp(s)}function Tp(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ap(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ld(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Ld(i,t,e,n,s,r,a,o)}function Rp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Cp(i,t)&&(ga(i,t)&&ga(t,i)&&Ip(i,t)&&(nn(i.prev,i,t.prev)||nn(i,t.prev,t))||_r(i,t)&&nn(i.prev,i,i.next)>0&&nn(t.prev,t,t.next)>0)}function nn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function _r(i,t){return i.x===t.x&&i.y===t.y}function Nd(i,t,e,n){let s=So(nn(i,t,e)),r=So(nn(i,t,n)),a=So(nn(e,n,i)),o=So(nn(e,n,t));return!!(s!==r&&a!==o||s===0&&Mo(i,e,t)||r===0&&Mo(i,n,t)||a===0&&Mo(e,i,n)||o===0&&Mo(e,t,n))}function Mo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function So(i){return i>0?1:i<0?-1:0}function Cp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Nd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return nn(i.prev,i,i.next)<0?nn(i,t,i.next)>=0&&nn(i,i.prev,t)>=0:nn(i,t,i.prev)<0||nn(i,i.next,t)<0}function Ip(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Dd(i,t){let e=Yc(i.i,i.x,i.y),n=Yc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Lu(i,t,e,n){let s=Yc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function xa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pp(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var $c=class{static triangulate(t,e,n=2){return mp(t,e,n)}},xs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Nu(t),Du(n,t);let a=t.length;e.forEach(Nu);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Du(n,e[l]);let o=$c.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Nu(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Du(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ms=class i extends yn{constructor(t=new vi([new Et(.5,.5),new Et(-.5,.5),new Et(-.5,-.5),new Et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Fe(s,3)),this.setAttribute("uv",new Fe(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,p=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:f-.1,T=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,R=e.UVGenerator!==void 0?e.UVGenerator:Lp,L,A=!1,m,I,y,M;if(g){L=g.getSpacedPoints(d),A=!0,u=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;m=g.computeFrenetFrames(d,ht),I=new k,y=new k,M=new k}u||(_=0,f=0,x=0,T=0);let D=o.extractPoints(c),C=D.shape,H=D.holes;if(!xs.isClockWise(C)){C=C.reverse();for(let ht=0,tt=H.length;ht<tt;ht++){let vt=H[ht];xs.isClockWise(vt)&&(H[ht]=vt.reverse())}}function et(ht){let vt=10000000000000001e-36,qt=ht[0];for(let Ft=1;Ft<=ht.length;Ft++){let fe=Ft%ht.length,Kt=ht[fe],Te=Kt.x-qt.x,Ce=Kt.y-qt.y,De=Te*Te+Ce*Ce,G=Math.max(Math.abs(Kt.x),Math.abs(Kt.y),Math.abs(qt.x),Math.abs(qt.y)),je=vt*G*G;if(De<=je){ht.splice(fe,1),Ft--;continue}qt=Kt}}et(C),H.forEach(et);let B=H.length,Y=C;for(let ht=0;ht<B;ht++){let tt=H[ht];C=C.concat(tt)}function it(ht,tt,vt){return tt||ue("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(tt,vt)}let Q=C.length;function _t(ht,tt,vt){let qt,Ft,fe,Kt=ht.x-tt.x,Te=ht.y-tt.y,Ce=vt.x-ht.x,De=vt.y-ht.y,G=Kt*Kt+Te*Te,je=Kt*De-Te*Ce;if(Math.abs(je)>Number.EPSILON){let Ee=Math.sqrt(G),ke=Math.sqrt(Ce*Ce+De*De),Lt=tt.x-Te/Ee,Je=tt.y+Kt/Ee,ie=vt.x-De/ke,pe=vt.y+Ce/ke,N=((ie-Lt)*De-(pe-Je)*Ce)/(Kt*De-Te*Ce);qt=Lt+Kt*N-ht.x,Ft=Je+Te*N-ht.y;let w=qt*qt+Ft*Ft;if(w<=2)return new Et(qt,Ft);fe=Math.sqrt(w/2)}else{let Ee=!1;Kt>Number.EPSILON?Ce>Number.EPSILON&&(Ee=!0):Kt<-Number.EPSILON?Ce<-Number.EPSILON&&(Ee=!0):Math.sign(Te)===Math.sign(De)&&(Ee=!0),Ee?(qt=-Te,Ft=Kt,fe=Math.sqrt(G)):(qt=Kt,Ft=Te,fe=Math.sqrt(G/2))}return new Et(qt/fe,Ft/fe)}let nt=[];for(let ht=0,tt=Y.length,vt=tt-1,qt=ht+1;ht<tt;ht++,vt++,qt++)vt===tt&&(vt=0),qt===tt&&(qt=0),nt[ht]=_t(Y[ht],Y[vt],Y[qt]);let ot=[],mt,Xt=nt.concat();for(let ht=0,tt=B;ht<tt;ht++){let vt=H[ht];mt=[];for(let qt=0,Ft=vt.length,fe=Ft-1,Kt=qt+1;qt<Ft;qt++,fe++,Kt++)fe===Ft&&(fe=0),Kt===Ft&&(Kt=0),mt[qt]=_t(vt[qt],vt[fe],vt[Kt]);ot.push(mt),Xt=Xt.concat(mt)}let Jt;if(_===0)Jt=xs.triangulateShape(Y,H);else{let ht=[],tt=[];for(let vt=0;vt<_;vt++){let qt=vt/_,Ft=f*Math.cos(qt*Math.PI/2),fe=x*Math.sin(qt*Math.PI/2)+T;for(let Kt=0,Te=Y.length;Kt<Te;Kt++){let Ce=it(Y[Kt],nt[Kt],fe);se(Ce.x,Ce.y,-Ft),qt===0&&ht.push(Ce)}for(let Kt=0,Te=B;Kt<Te;Kt++){let Ce=H[Kt];mt=ot[Kt];let De=[];for(let G=0,je=Ce.length;G<je;G++){let Ee=it(Ce[G],mt[G],fe);se(Ee.x,Ee.y,-Ft),qt===0&&De.push(Ee)}qt===0&&tt.push(De)}}Jt=xs.triangulateShape(ht,tt)}let st=Jt.length,Ot=x+T;for(let ht=0;ht<Q;ht++){let tt=u?it(C[ht],Xt[ht],Ot):C[ht];A?(y.copy(m.normals[0]).multiplyScalar(tt.x),I.copy(m.binormals[0]).multiplyScalar(tt.y),M.copy(L[0]).add(y).add(I),se(M.x,M.y,M.z)):se(tt.x,tt.y,0)}for(let ht=1;ht<=d;ht++)for(let tt=0;tt<Q;tt++){let vt=u?it(C[tt],Xt[tt],Ot):C[tt];A?(y.copy(m.normals[ht]).multiplyScalar(vt.x),I.copy(m.binormals[ht]).multiplyScalar(vt.y),M.copy(L[ht]).add(y).add(I),se(M.x,M.y,M.z)):se(vt.x,vt.y,p/d*ht)}for(let ht=_-1;ht>=0;ht--){let tt=ht/_,vt=f*Math.cos(tt*Math.PI/2),qt=x*Math.sin(tt*Math.PI/2)+T;for(let Ft=0,fe=Y.length;Ft<fe;Ft++){let Kt=it(Y[Ft],nt[Ft],qt);se(Kt.x,Kt.y,p+vt)}for(let Ft=0,fe=H.length;Ft<fe;Ft++){let Kt=H[Ft];mt=ot[Ft];for(let Te=0,Ce=Kt.length;Te<Ce;Te++){let De=it(Kt[Te],mt[Te],qt);A?se(De.x,De.y+L[d-1].y,L[d-1].x+vt):se(De.x,De.y,p+vt)}}}Wt(),ne();function Wt(){let ht=s.length/3;if(u){let tt=0,vt=Q*tt;for(let qt=0;qt<st;qt++){let Ft=Jt[qt];qe(Ft[2]+vt,Ft[1]+vt,Ft[0]+vt)}tt=d+_*2,vt=Q*tt;for(let qt=0;qt<st;qt++){let Ft=Jt[qt];qe(Ft[0]+vt,Ft[1]+vt,Ft[2]+vt)}}else{for(let tt=0;tt<st;tt++){let vt=Jt[tt];qe(vt[2],vt[1],vt[0])}for(let tt=0;tt<st;tt++){let vt=Jt[tt];qe(vt[0]+Q*d,vt[1]+Q*d,vt[2]+Q*d)}}n.addGroup(ht,s.length/3-ht,0)}function ne(){let ht=s.length/3,tt=0;kt(Y,tt),tt+=Y.length;for(let vt=0,qt=H.length;vt<qt;vt++){let Ft=H[vt];kt(Ft,tt),tt+=Ft.length}n.addGroup(ht,s.length/3-ht,1)}function kt(ht,tt){let vt=ht.length;for(;--vt>=0;){let qt=vt,Ft=vt-1;Ft<0&&(Ft=ht.length-1);for(let fe=0,Kt=d+_*2;fe<Kt;fe++){let Te=Q*fe,Ce=Q*(fe+1),De=tt+qt+Te,G=tt+Ft+Te,je=tt+Ft+Ce,Ee=tt+qt+Ce;ae(De,G,je,Ee)}}}function se(ht,tt,vt){l.push(ht),l.push(tt),l.push(vt)}function qe(ht,tt,vt){be(ht),be(tt),be(vt);let qt=s.length/3,Ft=R.generateTopUV(n,s,qt-3,qt-2,qt-1);ve(Ft[0]),ve(Ft[1]),ve(Ft[2])}function ae(ht,tt,vt,qt){be(ht),be(tt),be(qt),be(tt),be(vt),be(qt);let Ft=s.length/3,fe=R.generateSideWallUV(n,s,Ft-6,Ft-3,Ft-2,Ft-1);ve(fe[0]),ve(fe[1]),ve(fe[3]),ve(fe[1]),ve(fe[2]),ve(fe[3])}function be(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ve(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Np(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Vo[s.type]().fromJSON(s)),new i(n,t.options)}},Lp={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],d=t[s*3+1];return[new Et(r,a),new Et(o,l),new Et(c,d)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],d=t[n*3+1],p=t[n*3+2],u=t[s*3],f=t[s*3+1],x=t[s*3+2],T=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(o-d)<Math.abs(a-c)?[new Et(a,1-l),new Et(c,1-p),new Et(u,1-x),new Et(T,1-g)]:[new Et(o,1-l),new Et(d,1-p),new Et(f,1-x),new Et(_,1-g)]}};function Np(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _a=class i extends yn{constructor(t=[new Et(0,-.5),new Et(.5,0),new Et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Pe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],d=1/e,p=new k,u=new Et,f=new k,x=new k,T=new k,_=0,g=0;for(let R=0;R<=t.length-1;R++)switch(R){case 0:_=t[R+1].x-t[R].x,g=t[R+1].y-t[R].y,f.x=g*1,f.y=-_,f.z=g*0,T.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:T.normalize(),l.push(T.x,T.y,T.z);break;default:_=t[R+1].x-t[R].x,g=t[R+1].y-t[R].y,f.x=g*1,f.y=-_,f.z=g*0,x.copy(f),f.x+=T.x,f.y+=T.y,f.z+=T.z,f.normalize(),l.push(f.x,f.y,f.z),T.copy(x)}for(let R=0;R<=e;R++){let L=n+R*d*s,A=Math.sin(L),m=Math.cos(L);for(let I=0;I<=t.length-1;I++){p.x=t[I].x*A,p.y=t[I].y,p.z=t[I].x*m,a.push(p.x,p.y,p.z),u.x=R/e,u.y=I/(t.length-1),o.push(u.x,u.y);let y=l[3*I+0]*A,M=l[3*I+1],D=l[3*I+0]*m;c.push(y,M,D)}}for(let R=0;R<e;R++)for(let L=0;L<t.length-1;L++){let A=L+R*t.length,m=A,I=A+t.length,y=A+t.length+1,M=A+1;r.push(m,I,M),r.push(y,M,I)}this.setIndex(r),this.setAttribute("position",new Fe(a,3)),this.setAttribute("uv",new Fe(o,2)),this.setAttribute("normal",new Fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var li=class i extends yn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,d=l+1,p=t/o,u=e/l,f=[],x=[],T=[],_=[];for(let g=0;g<d;g++){let R=g*u-a;for(let L=0;L<c;L++){let A=L*p-r;x.push(A,-R,0),T.push(0,0,1),_.push(L/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let R=0;R<o;R++){let L=R+c*g,A=R+c*(g+1),m=R+1+c*(g+1),I=R+1+c*g;f.push(L,A,I),f.push(A,m,I)}this.setIndex(f),this.setAttribute("position",new Fe(x,3)),this.setAttribute("normal",new Fe(T,3)),this.setAttribute("uv",new Fe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var yi=class i extends yn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,d=[],p=new k,u=new k,f=[],x=[],T=[],_=[];for(let g=0;g<=n;g++){let R=[],L=g/n,A=a+L*o,m=t*Math.cos(A),I=Math.sqrt(t*t-m*m),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let D=M/e,C=s+D*r;p.x=-I*Math.cos(C),p.y=m,p.z=I*Math.sin(C),x.push(p.x,p.y,p.z),u.copy(p).normalize(),T.push(u.x,u.y,u.z),_.push(D+y,1-L),R.push(c++)}d.push(R)}for(let g=0;g<n;g++)for(let R=0;R<e;R++){let L=d[g][R+1],A=d[g][R],m=d[g+1][R],I=d[g+1][R+1];(g!==0||a>0)&&f.push(L,A,I),(g!==n-1||l<Math.PI)&&f.push(A,m,I)}this.setIndex(f),this.setAttribute("position",new Fe(x,3)),this.setAttribute("normal",new Fe(T,3)),this.setAttribute("uv",new Fe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ye=class i extends yn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],d=[],p=[],u=new k,f=new k,x=new k;for(let T=0;T<=n;T++){let _=a+T/n*o;for(let g=0;g<=s;g++){let R=g/s*r;f.x=(t+e*Math.cos(_))*Math.cos(R),f.y=(t+e*Math.cos(_))*Math.sin(R),f.z=e*Math.sin(_),c.push(f.x,f.y,f.z),u.x=t*Math.cos(R),u.y=t*Math.sin(R),x.subVectors(f,u).normalize(),d.push(x.x,x.y,x.z),p.push(g/s),p.push(T/n)}}for(let T=1;T<=n;T++)for(let _=1;_<=s;_++){let g=(s+1)*T+_-1,R=(s+1)*(T-1)+_-1,L=(s+1)*(T-1)+_,A=(s+1)*T+_;l.push(g,R,A),l.push(R,L,A)}this.setIndex(l),this.setAttribute("position",new Fe(c,3)),this.setAttribute("normal",new Fe(d,3)),this.setAttribute("uv",new Fe(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Ss=class i extends yn{constructor(t=new vs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new Et,d=new k,p=[],u=[],f=[],x=[];T(),this.setIndex(x),this.setAttribute("position",new Fe(p,3)),this.setAttribute("normal",new Fe(u,3)),this.setAttribute("uv",new Fe(f,2));function T(){for(let L=0;L<e;L++)_(L);_(r===!1?e:0),R(),g()}function _(L){d=t.getPointAt(L/e,d);let A=a.normals[L],m=a.binormals[L];for(let I=0;I<=s;I++){let y=I/s*Math.PI*2,M=Math.sin(y),D=-Math.cos(y);l.x=D*A.x+M*m.x,l.y=D*A.y+M*m.y,l.z=D*A.z+M*m.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=d.x+n*l.x,o.y=d.y+n*l.y,o.z=d.z+n*l.z,p.push(o.x,o.y,o.z)}}function g(){for(let L=1;L<=e;L++)for(let A=1;A<=s;A++){let m=(s+1)*(L-1)+(A-1),I=(s+1)*L+(A-1),y=(s+1)*L+A,M=(s+1)*(L-1)+A;x.push(m,I,M),x.push(I,y,M)}}function R(){for(let L=0;L<=e;L++)for(let A=0;A<=s;A++)c.x=L/e,c.y=A/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Vo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Uu(s))s.isRenderTargetTexture?(de("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Uu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function wh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Le.workingColorSpace}var Ud={clone:Rs,merge:In},Up=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mi=class extends xi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Up,this.fragmentShader=Fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Rs(t.uniforms),this.uniformsGroups=Dp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new _e().setHex(s.value);break;case"v2":this.uniforms[n].value=new Et().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Qe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ge().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Oe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qo=class extends Mi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Mn=class extends xi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var va=class extends xi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fa,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qn,this.combine=al,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xo=class extends xi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=pd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yo=class extends xi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function js(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function bo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$o=class extends ns{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Wc:r=t,o=2*e-n;break;case qc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Wc:a=t,l=2*n-e;break;case qc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,d=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*d,this._offsetNext=a*d}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this._offsetPrev,p=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(n-e)/(s-e),T=x*x,_=T*x,g=-u*_+2*u*T-u*x,R=(1+u)*_+(-1.5-2*u)*T+(-.5+u)*x+1,L=(-1-f)*_+(1.5+f)*T+.5*x,A=f*_-f*T;for(let m=0;m!==o;++m)r[m]=g*a[d+m]+R*a[c+m]+L*a[l+m]+A*a[p+m];return r}},Zo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=(n-e)/(s-e),p=1-d;for(let u=0;u!==o;++u)r[u]=a[c+u]*p+a[l+u]*d;return r}},Jo=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ko=class extends ns{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,d=this.inTangents,p=this.outTangents;if(!d||!p){let x=(n-e)/(s-e),T=1-x;for(let _=0;_!==o;++_)r[_]=a[c+_]*T+a[l+_]*x;return r}let u=o*2,f=t-1;for(let x=0;x!==o;++x){let T=a[c+x],_=a[l+x],g=f*u+x*2,R=p[g],L=p[g+1],A=t*u+x*2,m=d[A],I=d[A+1],y=Bp(n,e,R,m,s);r[x]=Fd(y,T,L,I,_)}return r}};function Fd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Op(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Fd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Op(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Vn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=js(e,this.TimeBufferType),this.values=js(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:js(t.times,Array),values:js(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),bo(t.settings)&&(n.settings={inTangents:js(t.settings.inTangents,Array),outTangents:js(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Jo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ko(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case $r:e=this.InterpolantFactoryMethodDiscrete;break;case Fo:e=this.InterpolantFactoryMethodLinear;break;case To:e=this.InterpolantFactoryMethodSmooth;break;case Hc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return de("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $r;case this.InterpolantFactoryMethodLinear:return Fo;case this.InterpolantFactoryMethodSmooth:return To;case this.InterpolantFactoryMethodBezier:return Hc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;bo(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;bo(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ue("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ue("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ue("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ue("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gf(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ue("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===To,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],d=t[o+1];if(c!==d&&(o!==1||c!==t[0]))if(s)l=!0;else{let p=o*n,u=p-n,f=p+n;for(let x=0;x!==n;++x){let T=e[p+x];if(T!==e[u+x]||T!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let p=o*n,u=a*n;for(let f=0;f!==n;++f)e[u+f]=e[p+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,bo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ou(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Vn.prototype.ValueTypeName="";Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=Fo;var is=class extends Vn{constructor(t,e,n){super(t,e,n)}};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=$r;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};Qo.prototype.ValueTypeName="color";var jo=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};jo.prototype.ValueTypeName="number";var tl=class extends ns{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let d=c+o;c!==d;c+=4)Kn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ya=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};ya.prototype.ValueTypeName="quaternion";ya.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Vn{constructor(t,e,n){super(t,e,n)}};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=$r;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends Vn{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var nl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){o++,r===!1&&s.onStart!==void 0&&s.onStart(d,a,o),r=!0},this.itemEnd=function(d){a++,s.onProgress!==void 0&&s.onProgress(d,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,p){return c.push(d,p),this},this.removeHandler=function(d){let p=c.indexOf(d);return p!==-1&&c.splice(p,2),this},this.getHandler=function(d){for(let p=0,u=c.length;p<u;p+=2){let f=c[p],x=c[p+1];if(f.global&&(f.lastIndex=0),f.test(d))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Od=new nl,il=class{constructor(t){this.manager=t!==void 0?t:Od,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};il.DEFAULT_MATERIAL_NAME="__DEFAULT";var vr=class extends pn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ma=class extends vr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Gc=new Oe,Bu=new k,zu=new k,Sa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ji,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new Qe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Bu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bu),zu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(zu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Gc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Gc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===rr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(Gc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Eo=new k,wo=new Kn,pi=new k,ba=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Eo,wo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Eo,wo,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,wo,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ki=new k,ku=new Et,Gu=new Et,Rn=class extends ba{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Oo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(gc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(gc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ki.x,Ki.y).multiplyScalar(-t/Ki.z)}getViewSize(t,e){return this.getViewBounds(t,ku,Gu),e.subVectors(Gu,ku)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(gc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Zc=class extends Sa{constructor(){super(new Rn(90,1,.5,500)),this.isPointLightShadow=!0}},Ea=class extends vr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Zc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},wa=class extends ba{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Jc=class extends Sa{constructor(){super(new wa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ta=class extends vr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Jc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var tr=-90,er=1,yr=class extends pn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Rn(tr,er,t,e);s.layers=this.layers,this.add(s);let r=new Rn(tr,er,t,e);r.layers=this.layers,this.add(r);let a=new Rn(tr,er,t,e);a.layers=this.layers,this.add(a);let o=new Rn(tr,er,t,e);o.layers=this.layers,this.add(o);let l=new Rn(tr,er,t,e);l.layers=this.layers,this.add(l);let c=new Rn(tr,er,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,d]=this.children,p=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let T=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=T,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(p,u,f),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},sl=class extends Rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Th="\\[\\]\\.:\\/",zp=new RegExp("["+Th+"]","g"),Ah="[^"+Th+"]",kp="[^"+Th.replace("\\.","")+"]",Gp=/((?:WC+[\/:])*)/.source.replace("WC",Ah),Hp=/(WCOD+)?/.source.replace("WCOD",kp),Vp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ah),Wp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ah),qp=new RegExp("^"+Gp+Hp+Vp+Wp+"$"),Xp=["material","materials","bones","map"],Kc=class{constructor(t,e,n){let s=n||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Ze=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zp,"")}static parseTrackName(t){let e=qp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Xp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){de("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ue("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ue("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===c){c=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ue("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ue("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ue("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ue("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ue("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ue("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=Kc;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H_=new Float32Array(1);var Hu=new Oe,Aa=class{constructor(t,e,n=0,s=1/0){this.ray=new sa(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ue("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Hu.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Hu),this}intersectObject(t,e=!0,n=[]){return Qc(t,this,n,e),n.sort(Vu),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Qc(t[s],this,n,e);return n.sort(Vu),n}};function Vu(i,t){return i.distance-t.distance}function Qc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Qc(r[a],t,e,!0)}}var Nh=class Nh{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Nh.prototype.isMatrix2=!0;var jc=Nh;function Rh(i,t,e,n){let s=Yp(n);switch(e){case xh:return i*t;case fl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case as:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case _h:return i*t*3/s.components*s.byteLength;case ui:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case La:case Na:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:case yl:return Math.max(i,16)*Math.max(t,8)/4;case xl:case vl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case Sl:case El:case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bl:case Da:case Tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ll:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Nl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Fl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Bl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Gl:case Hl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Wl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ua:case Xl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Yp(i){switch(i){case On:case fh:return{byteLength:1,components:1};case Er:case ph:case hi:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case ci:case hl:case ti:return{byteLength:4,components:1};case mh:case gh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?de("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function af(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function jp(i){let t=new WeakMap;function e(o,l){let c=o.array,d=o.usage,p=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,d),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:p}}function n(o,l,c){let d=l.array,p=l.updateRanges;if(i.bindBuffer(c,o),p.length===0)i.bufferSubData(c,0,d);else{p.sort((f,x)=>f.start-x.start);let u=0;for(let f=1;f<p.length;f++){let x=p[u],T=p[f];T.start<=x.start+x.count+1?x.count=Math.max(x.count,T.start+T.count-x.start):(++u,p[u]=T)}p.length=u+1;for(let f=0,x=p.length;f<x;f++){let T=p[f];i.bufferSubData(c,T.start*d.BYTES_PER_ELEMENT,d,T.start,T.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let d=t.get(o);(!d||d.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var tm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,em=`#ifdef USE_ALPHAHASH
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
#endif`,nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,im=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,am=`#ifdef USE_AOMAP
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
#endif`,om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lm=`#ifdef USE_BATCHING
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
#endif`,cm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,um=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fm=`#ifdef USE_IRIDESCENCE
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
#endif`,pm=`#ifdef USE_BUMPMAP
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
#endif`,mm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,bm=`#define PI 3.141592653589793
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
} // validated`,Em=`vec3 transformedNormal = objectNormal;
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
#endif`,wm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Am=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Im=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Pm=`#ifdef USE_ENVMAP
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
#endif`,Lm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Nm=`#ifdef USE_ENVMAP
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
#endif`,Dm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Um=`#ifdef USE_ENVMAP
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
#endif`,Fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Om=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,km=`#ifdef USE_GRADIENTMAP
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
}`,Gm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Vm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,qm=`#ifdef USE_ENVMAP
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
#endif`,Xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$m=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Jm=`PhysicalMaterial material;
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
#endif`,Km=`uniform sampler2D dfgLUT;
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
}`,Qm=`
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
#endif`,jm=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,n0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,i0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,h0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,u0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,d0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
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
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,S0=`#ifdef USE_NORMALMAP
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
#endif`,b0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,E0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,T0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,A0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,R0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,C0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,I0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,P0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,N0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,D0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,O0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,B0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,$0=`#ifdef USE_TRANSMISSION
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Q0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,j0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tg=`uniform sampler2D t2D;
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ng=`uniform float backgroundBlurriness;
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
}`,ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rg=`#include <common>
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
}`,ag=`#if DEPTH_PACKING == 3200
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
}`,og=`#define DISTANCE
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
}`,lg=`#define DISTANCE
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
}`,cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,hg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ug=`uniform float scale;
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
}`,dg=`uniform vec3 diffuse;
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
}`,fg=`#include <common>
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
}`,pg=`uniform vec3 diffuse;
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
}`,mg=`#define LAMBERT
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
}`,gg=`#define LAMBERT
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
}`,xg=`#define MATCAP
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
}`,_g=`#define MATCAP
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
}`,vg=`#define NORMAL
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
}`,yg=`#define NORMAL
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
}`,Mg=`#define PHONG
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
}`,Sg=`#define PHONG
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
}`,bg=`#define STANDARD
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
}`,Eg=`#define STANDARD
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
}`,wg=`#define TOON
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
}`,Tg=`#define TOON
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
}`,Ag=`uniform float size;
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Ig=`uniform vec3 color;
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
}`,Pg=`uniform float rotation;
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
}`,Lg=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:tm,alphahash_pars_fragment:em,alphamap_fragment:nm,alphamap_pars_fragment:im,alphatest_fragment:sm,alphatest_pars_fragment:rm,aomap_fragment:am,aomap_pars_fragment:om,batching_pars_vertex:lm,batching_vertex:cm,begin_vertex:hm,beginnormal_vertex:um,bsdfs:dm,iridescence_fragment:fm,bumpmap_pars_fragment:pm,clipping_planes_fragment:mm,clipping_planes_pars_fragment:gm,clipping_planes_pars_vertex:xm,clipping_planes_vertex:_m,color_fragment:vm,color_pars_fragment:ym,color_pars_vertex:Mm,color_vertex:Sm,common:bm,defaultnormal_vertex:Em,displacementmap_pars_vertex:wm,displacementmap_vertex:Tm,emissivemap_fragment:Am,emissivemap_pars_fragment:Rm,colorspace_fragment:Cm,colorspace_pars_fragment:Im,envmap_fragment:Pm,envmap_common_pars_fragment:Lm,envmap_pars_fragment:Nm,envmap_pars_vertex:Dm,envmap_physical_pars_fragment:qm,envmap_vertex:Um,fog_vertex:Fm,fog_pars_vertex:Om,fog_fragment:Bm,fog_pars_fragment:zm,gradientmap_pars_fragment:km,lightmap_pars_fragment:Gm,lights_lambert_fragment:Hm,lights_lambert_pars_fragment:Vm,lights_pars_begin:Wm,lights_toon_fragment:Xm,lights_toon_pars_fragment:Ym,lights_phong_fragment:$m,lights_phong_pars_fragment:Zm,lights_physical_fragment:Jm,lights_physical_pars_fragment:Km,lights_fragment_begin:Qm,lights_fragment_maps:jm,lights_fragment_end:t0,lightprobes_pars_fragment:e0,logdepthbuf_fragment:n0,logdepthbuf_pars_fragment:i0,logdepthbuf_pars_vertex:s0,logdepthbuf_vertex:r0,map_fragment:a0,map_pars_fragment:o0,map_particle_fragment:l0,map_particle_pars_fragment:c0,metalnessmap_fragment:h0,metalnessmap_pars_fragment:u0,morphinstance_vertex:d0,morphcolor_vertex:f0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:_0,normal_pars_fragment:v0,normal_pars_vertex:y0,normal_vertex:M0,normalmap_pars_fragment:S0,clearcoat_normal_fragment_begin:b0,clearcoat_normal_fragment_maps:E0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:T0,opaque_fragment:A0,packing:R0,premultiplied_alpha_fragment:C0,project_vertex:I0,dithering_fragment:P0,dithering_pars_fragment:L0,roughnessmap_fragment:N0,roughnessmap_pars_fragment:D0,shadowmap_pars_fragment:U0,shadowmap_pars_vertex:F0,shadowmap_vertex:O0,shadowmask_pars_fragment:B0,skinbase_vertex:z0,skinning_pars_vertex:k0,skinning_vertex:G0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:$0,uv_pars_fragment:Z0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:Q0,background_vert:j0,background_frag:tg,backgroundCube_vert:eg,backgroundCube_frag:ng,cube_vert:ig,cube_frag:sg,depth_vert:rg,depth_frag:ag,distance_vert:og,distance_frag:lg,equirect_vert:cg,equirect_frag:hg,linedashed_vert:ug,linedashed_frag:dg,meshbasic_vert:fg,meshbasic_frag:pg,meshlambert_vert:mg,meshlambert_frag:gg,meshmatcap_vert:xg,meshmatcap_frag:_g,meshnormal_vert:vg,meshnormal_frag:yg,meshphong_vert:Mg,meshphong_frag:Sg,meshphysical_vert:bg,meshphysical_frag:Eg,meshtoon_vert:wg,meshtoon_frag:Tg,points_vert:Ag,points_frag:Rg,shadow_vert:Cg,shadow_frag:Ig,sprite_vert:Pg,sprite_frag:Lg},Gt={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ge}},envmap:{envMap:{value:null},envMapRotation:{value:new ge},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ge},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0},uvTransform:{value:new ge}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ge},alphaMap:{value:null},alphaMapTransform:{value:new ge},alphaTest:{value:0}}},wi={basic:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},envMapIntensity:{value:1}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:In([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:In([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:In([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new _e(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:In([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:In([Gt.points,Gt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:In([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:In([Gt.common,Gt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:In([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:In([Gt.sprite,Gt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ge}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distance:{uniforms:In([Gt.common,Gt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distance_vert,fragmentShader:we.distance_frag},shadow:{uniforms:In([Gt.lights,Gt.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};wi.physical={uniforms:In([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ge},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ge},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ge},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ge},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ge},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ge},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ge},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ge}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var $l={r:0,b:0,g:0},Ng=new Oe,of=new ge;of.set(-1,0,0,0,1,0,0,0,1);function Dg(i,t,e,n,s,r){let a=new _e(0),o=s===!0?0:1,l,c,d=null,p=0,u=null;function f(R){let L=R.isScene===!0?R.background:null;if(L&&L.isTexture){let A=R.backgroundBlurriness>0;L=t.get(L,A)}return L}function x(R){let L=!1,A=f(R);A===null?_(a,o):A&&A.isColor&&(_(A,1),L=!0);let m=i.xr.getEnvironmentBlendMode();m==="additive"?e.buffers.color.setClear(0,0,0,1,r):m==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function T(R,L){let A=f(L);A&&A.isCubeTexture?(c===void 0&&(c=new Re(new _i(1,1,1),new Mi({name:"BackgroundCubeMaterial",uniforms:Rs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(m,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=A,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(L.backgroundRotation)).transpose(),A.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(of),c.material.toneMapped=Le.getTransfer(A.colorSpace)!==He,(d!==A||p!==A.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,d=A,p=A.version,u=i.toneMapping),c.layers.enableAll(),R.unshift(c,c.geometry,c.material,0,0,null)):A&&A.isTexture&&(l===void 0&&(l=new Re(new li(2,2),new Mi({name:"BackgroundMaterial",uniforms:Rs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:rs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=A,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=Le.getTransfer(A.colorSpace)!==He,A.matrixAutoUpdate===!0&&A.updateMatrix(),l.material.uniforms.uvTransform.value.copy(A.matrix),(d!==A||p!==A.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,d=A,p=A.version,u=i.toneMapping),l.layers.enableAll(),R.unshift(l,l.geometry,l.material,0,0,null))}function _(R,L){R.getRGB($l,wh(i)),e.buffers.color.setClear($l.r,$l.g,$l.b,L,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(R,L=1){a.set(R),o=L,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(R){o=R,_(a,o)},render:x,addToRenderList:T,dispose:g}}function Ug(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(H,X,et,B,Y){let it=!1,Q=p(H,B,et,X);r!==Q&&(r=Q,c(r.object)),it=f(H,B,et,Y),it&&x(H,B,et,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(it||a)&&(a=!1,A(H,X,et,B),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function c(H){return i.bindVertexArray(H)}function d(H){return i.deleteVertexArray(H)}function p(H,X,et,B){let Y=B.wireframe===!0,it=n[X.id];it===void 0&&(it={},n[X.id]=it);let Q=H.isInstancedMesh===!0?H.id:0,_t=it[Q];_t===void 0&&(_t={},it[Q]=_t);let nt=_t[et.id];nt===void 0&&(nt={},_t[et.id]=nt);let ot=nt[Y];return ot===void 0&&(ot=u(l()),nt[Y]=ot),ot}function u(H){let X=[],et=[],B=[];for(let Y=0;Y<e;Y++)X[Y]=0,et[Y]=0,B[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:et,attributeDivisors:B,object:H,attributes:{},index:null}}function f(H,X,et,B){let Y=r.attributes,it=X.attributes,Q=0,_t=et.getAttributes();for(let nt in _t)if(_t[nt].location>=0){let mt=Y[nt],Xt=it[nt];if(Xt===void 0&&(nt==="instanceMatrix"&&H.instanceMatrix&&(Xt=H.instanceMatrix),nt==="instanceColor"&&H.instanceColor&&(Xt=H.instanceColor)),mt===void 0||mt.attribute!==Xt||Xt&&mt.data!==Xt.data)return!0;Q++}return r.attributesNum!==Q||r.index!==B}function x(H,X,et,B){let Y={},it=X.attributes,Q=0,_t=et.getAttributes();for(let nt in _t)if(_t[nt].location>=0){let mt=it[nt];mt===void 0&&(nt==="instanceMatrix"&&H.instanceMatrix&&(mt=H.instanceMatrix),nt==="instanceColor"&&H.instanceColor&&(mt=H.instanceColor));let Xt={};Xt.attribute=mt,mt&&mt.data&&(Xt.data=mt.data),Y[nt]=Xt,Q++}r.attributes=Y,r.attributesNum=Q,r.index=B}function T(){let H=r.newAttributes;for(let X=0,et=H.length;X<et;X++)H[X]=0}function _(H){g(H,0)}function g(H,X){let et=r.newAttributes,B=r.enabledAttributes,Y=r.attributeDivisors;et[H]=1,B[H]===0&&(i.enableVertexAttribArray(H),B[H]=1),Y[H]!==X&&(i.vertexAttribDivisor(H,X),Y[H]=X)}function R(){let H=r.newAttributes,X=r.enabledAttributes;for(let et=0,B=X.length;et<B;et++)X[et]!==H[et]&&(i.disableVertexAttribArray(et),X[et]=0)}function L(H,X,et,B,Y,it,Q){Q===!0?i.vertexAttribIPointer(H,X,et,Y,it):i.vertexAttribPointer(H,X,et,B,Y,it)}function A(H,X,et,B){T();let Y=B.attributes,it=et.getAttributes(),Q=X.defaultAttributeValues;for(let _t in it){let nt=it[_t];if(nt.location>=0){let ot=Y[_t];if(ot===void 0&&(_t==="instanceMatrix"&&H.instanceMatrix&&(ot=H.instanceMatrix),_t==="instanceColor"&&H.instanceColor&&(ot=H.instanceColor)),ot!==void 0){let mt=ot.normalized,Xt=ot.itemSize,Jt=t.get(ot);if(Jt===void 0)continue;let st=Jt.buffer,Ot=Jt.type,Wt=Jt.bytesPerElement,ne=Ot===i.INT||Ot===i.UNSIGNED_INT||ot.gpuType===hl;if(ot.isInterleavedBufferAttribute){let kt=ot.data,se=kt.isInterleavedBuffer===!0?kt.stride:kt.itemSize,qe=ot.offset;if(kt.isInstancedInterleavedBuffer||kt.isInstancedBufferAttribute){for(let ae=0;ae<nt.locationSize;ae++)g(nt.location+ae,kt.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let ae=0;ae<nt.locationSize;ae++)_(nt.location+ae);i.bindBuffer(i.ARRAY_BUFFER,st);for(let ae=0;ae<nt.locationSize;ae++)L(nt.location+ae,Xt/nt.locationSize,Ot,mt,se*Wt,(qe+Xt/nt.locationSize*ae)*Wt,ne)}else{if(ot.isInstancedBufferAttribute){for(let kt=0;kt<nt.locationSize;kt++)g(nt.location+kt,ot.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let kt=0;kt<nt.locationSize;kt++)_(nt.location+kt);i.bindBuffer(i.ARRAY_BUFFER,st);for(let kt=0;kt<nt.locationSize;kt++)L(nt.location+kt,Xt/nt.locationSize,Ot,mt,Xt*Wt,Xt/nt.locationSize*kt*Wt,ne)}}else if(Q!==void 0){let mt=Q[_t];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(nt.location,mt);break;case 3:i.vertexAttrib3fv(nt.location,mt);break;case 4:i.vertexAttrib4fv(nt.location,mt);break;default:i.vertexAttrib1fv(nt.location,mt)}}}}R()}function m(){D();for(let H in n){let X=n[H];for(let et in X){let B=X[et];for(let Y in B){let it=B[Y];for(let Q in it)d(it[Q].object),delete it[Q];delete B[Y]}}delete n[H]}}function I(H){if(n[H.id]===void 0)return;let X=n[H.id];for(let et in X){let B=X[et];for(let Y in B){let it=B[Y];for(let Q in it)d(it[Q].object),delete it[Q];delete B[Y]}}delete n[H.id]}function y(H){for(let X in n){let et=n[X];for(let B in et){let Y=et[B];if(Y[H.id]===void 0)continue;let it=Y[H.id];for(let Q in it)d(it[Q].object),delete it[Q];delete Y[H.id]}}}function M(H){for(let X in n){let et=n[X],B=H.isInstancedMesh===!0?H.id:0,Y=et[B];if(Y!==void 0){for(let it in Y){let Q=Y[it];for(let _t in Q)d(Q[_t].object),delete Q[_t];delete Y[it]}delete et[B],Object.keys(et).length===0&&delete n[X]}}}function D(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:C,dispose:m,releaseStatesOfGeometry:I,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:T,enableAttribute:_,disableUnusedAttributes:R}}function Fg(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,d){d!==0&&(i.drawArraysInstanced(n,l,c,d),e.update(c,n,d))}function o(l,c,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,d);let u=0;for(let f=0;f<d;f++)u+=c[f];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Og(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==ui&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===hi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==On&&y!==ti&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",d=l(c);d!==c&&(de("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);let p=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&p===!1;e.reversedDepthBuffer===!0&&p===!1&&de("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&p===!0&&de("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),R=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),m=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:x,maxTextureSize:T,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:R,maxVaryings:L,maxFragmentUniforms:A,maxSamples:m,samples:I}}function Bg(i){let t=this,e=null,n=0,s=!1,r=!1,a=new oi,o=new ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(p,u){let f=p.length!==0||u||n!==0||s;return s=u,n=p.length,f},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(p,u){e=d(p,u,0)},this.setState=function(p,u,f){let x=p.clippingPlanes,T=p.clipIntersection,_=p.clipShadows,g=i.get(p);if(!s||x===null||x.length===0||r&&!_)r?d(null):c();else{let R=r?0:n,L=R*4,A=g.clippingState||null;l.value=A,A=d(x,u,L,f);for(let m=0;m!==L;++m)A[m]=e[m];g.clippingState=A,this.numIntersection=T?this.numPlanes:0,this.numPlanes+=R}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(p,u,f,x){let T=p!==null?p.length:0,_=null;if(T!==0){if(_=l.value,x!==!0||_===null){let g=f+T*4,R=u.matrixWorldInverse;o.getNormalMatrix(R),(_===null||_.length<g)&&(_=new Float32Array(g));for(let L=0,A=f;L!==T;++L,A+=4)a.copy(p[L]).applyMatrix4(R,o),a.normal.toArray(_,A),_[A+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=T,t.numIntersection=0,_}}var za=class extends Gn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new oa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _i(5,5,5),r=new Mi({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:wn,blending:Es});r.uniforms.tEquirect.value=e;let a=new Re(s,r),o=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Un),new yr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Bd=256,zg=3,kg=20,lf=256,cf=16,Gg=3,Hg=new k,Vg=new _e,Tr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new yr(1,10,null),this._boxMesh=new Re(new _i(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Hg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let p=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,x=l.autoClearStencil,T=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,T===null&&(t.background=l.getClearColor(Vg));let _=new yr(n,s,d);return _.position.copy(o),_.update(l,t),l.autoClear=p,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=x,t.background=T,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Gd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Bd,Td(t))}_fromTexture(t,e){t.mapping===Ts||t.mapping===br?this._setSize(t.image.length===0?Bd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=zd(t,!1,!1),n=Math.log2(t)-zg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=zd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Ts||t.mapping===br?(this._cubemapMaterial===null&&(this._cubemapMaterial=Gd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=kd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Wg(),this._integrationMaterial=qg());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/cf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Gg)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(lf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Xg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function zd(i,t,e){return new za(i,{minFilter:Gi,generateMipmaps:t,type:hi,colorSpace:Zr,depthBuffer:e})}function ka(i,t,e){return new Mi({name:i,uniforms:t,vertexShader:we.cube_vert,fragmentShader:e,side:wn,blending:Es,depthTest:!1,depthWrite:!1})}function Wg(){return ka("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${lf}u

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
	`)}function qg(){return ka("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:cf}},`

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
	`)}function Xg(){return ka("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${kg}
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
	`)}function kd(){return ka("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Gd(){return ka("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Yg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===ol||f===ll)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let T=new za(x.height);return T.fromEquirectangularTexture(i,u),t.set(u,T),u.addEventListener("dispose",c),o(T.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,x=f===ol||f===ll,T=f===Ts||f===br;if(x||T){let _=e.get(u),g=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Tr(i)),_=x?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let R=u.image;return x&&R&&R.height>0||T&&R&&l(R)?(n===null&&(n=new Tr(i)),_=x?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",d),_.texture):null}}}return u}function o(u,f){return f===ol?u.mapping=Ts:f===ll&&(u.mapping=br),u}function l(u){let f=0,x=6;for(let T=0;T<x;T++)u[T]!==void 0&&f++;return f===x}function c(u){let f=u.target;f.removeEventListener("dispose",c);let x=t.get(f);x!==void 0&&(t.delete(f),x.dispose())}function d(u){let f=u.target;f.removeEventListener("dispose",d);let x=e.get(f);x!==void 0&&(e.delete(f),x.dispose())}function p(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:p}}function $g(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&qr("WebGLRenderer: "+n+" extension not supported."),s}}}function Zg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let T=r.get(x);T&&(t.remove(T),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,T){return s[T.id]!==void 0||(T.addEventListener("dispose",o),s[T.id]=new WeakRef(T),a.register(T,T.id,T),e.memory.geometries++),T}function d(x){let T=x.attributes;for(let _ in T)t.update(T[_],i.ARRAY_BUFFER)}function p(x){let T=x.index,_=x.attributes.position,g=0;if(_===void 0)return;let R=T!==null?T.array.length:_.array.length/3-1,L=_.count>=65535?ea:ta,A=new L(Math.ceil(R/3)*6,1),m=A.array;if(T!==null){let y=T.array;g=T.version;for(let M=0,D=0;M<R;M+=3){let C=y[M+0],H=y[M+1],X=y[M+2];m[D++]=C,m[D++]=H,m[D++]=H,m[D++]=X,m[D++]=X,m[D++]=C}}else{g=_.version;for(let y=0,M=0;y<R;y+=3){let D=y+0,C=y+1,H=y+2;m[M++]=D,m[M++]=C,m[M++]=C,m[M++]=H,m[M++]=H,m[M++]=D}}A.version=g;let I=r.get(x);I&&t.remove(I),r.set(x,A)}function u(x){let T=r.get(x);if(T){let _=x.index;_!==null&&T.version<_.version&&p(x)}else p(x);return r.get(x)}function f(){for(let x in s){let T=s[x].deref();T!==void 0&&l(T)}}return{get:c,update:d,getWireframeAttribute:u,dispose:f}}function Jg(i,t,e){let n;function s(p){n=p}let r,a;function o(p){r=p.type,a=p.bytesPerElement}function l(p,u){i.drawElements(n,u,r,p*a),e.update(u,n,1)}function c(p,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,p*a,f),e.update(u,n,f))}function d(p,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,p,0,f);let T=0;for(let _=0;_<f;_++)T+=u[_];e.update(T,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Kg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ue("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Qg(i,t,e){let n=new WeakMap,s=new Qe;function r(a,o,l){let c=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,p=d!==void 0?d.length:0,u=n.get(o);if(u===void 0||u.count!==p){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,T=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],R=o.morphAttributes.color||[],L=0;f===!0&&(L=1),x===!0&&(L=2),T===!0&&(L=3);let A=o.attributes.position.count*L,m=1;A>t.maxTextureSize&&(m=Math.ceil(A/t.maxTextureSize),A=t.maxTextureSize);let I=new Float32Array(A*m*4*p),y=new jr(I,A,m,p);y.type=ti,y.needsUpdate=!0;let M=L*4;for(let C=0;C<p;C++){let H=_[C],X=g[C],et=R[C],B=A*m*4*C;for(let Y=0;Y<H.count;Y++){let it=Y*M;f===!0&&(s.fromBufferAttribute(H,Y),I[B+it+0]=s.x,I[B+it+1]=s.y,I[B+it+2]=s.z,I[B+it+3]=0),x===!0&&(s.fromBufferAttribute(X,Y),I[B+it+4]=s.x,I[B+it+5]=s.y,I[B+it+6]=s.z,I[B+it+7]=0),T===!0&&(s.fromBufferAttribute(et,Y),I[B+it+8]=s.x,I[B+it+9]=s.y,I[B+it+10]=s.z,I[B+it+11]=et.itemSize===4?s.w:1)}}u={count:p,texture:y,size:new Et(A,m)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let T=0;T<c.length;T++)f+=c[T];let x=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function jg(i,t,e,n,s){let r=new WeakMap;function a(c){let d=s.render.frame,p=c.geometry,u=t.get(c,p);if(r.get(u)!==d&&(t.update(u),r.set(u,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return u}function o(){r=new WeakMap}function l(c){let d=c.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:a,dispose:o}}var tx={[ah]:"LINEAR_TONE_MAPPING",[oh]:"REINHARD_TONE_MAPPING",[lh]:"CINEON_TONE_MAPPING",[Ra]:"ACES_FILMIC_TONE_MAPPING",[hh]:"AGX_TONE_MAPPING",[uh]:"NEUTRAL_TONE_MAPPING",[ch]:"CUSTOM_TONE_MAPPING"};function ex(i,t,e,n,s,r){let a=new Gn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,d=new yn;d.setAttribute("position",new Fe([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new Fe([0,2,0,0,2,0],2));let p=new qo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Re(d,p),f=new wa(-1,1,1,-1,0,1),x=null,T=null,_=!1,g,R=null,L=[],A=!1;this.setSize=function(m,I){a.setSize(m,I),o!==null&&o.setSize(m,I),l!==null&&l.setSize(m,I);for(let y=0;y<L.length;y++){let M=L[y];M.setSize&&M.setSize(m,I)}},this.setEffects=function(m){L=m,A=L.length>0&&L[0].isRenderPass===!0;let I=a.width,y=a.height;L.length>0&&o===null&&(o=new Gn(I,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(I,y,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&L.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new ki(I,y),r===!0&&(c.format=Hi,c.type=As)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<L.length;D++){let C=L[D];C.setSize&&C.setSize(I,y),M&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(m,I){if(_||m.toneMapping===bi&&L.length===0)return!1;if(R=I,I!==null){let y=I.width,M=I.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return A===!1&&m.setRenderTarget(a),g=m.toneMapping,m.toneMapping=bi,!0},this.hasRenderPass=function(){return A},this.end=function(m,I){m.toneMapping=g,_=!0;let y=a,M=o;for(let D=0;D<L.length;D++){let C=L[D];C.enabled!==!1&&(C.render(m,M,y,I),C.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(x!==m.outputColorSpace||T!==m.toneMapping){x=m.outputColorSpace,T=m.toneMapping,p.defines={},Le.getTransfer(x)===He&&(p.defines.SRGB_TRANSFER="");let D=tx[T];D&&(p.defines[D]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=y.texture,m.setRenderTarget(R),m.render(u,f),R=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),d.dispose(),p.dispose()}}var hf=new Fn,uf=new ki(1,1),df=new la(1),ff=new jr,pf=new ko,mf=new oa,Hd=[],Vd=[],Wd=new Float32Array(16),qd=new Float32Array(9),Xd=new Float32Array(4);function Ar(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Hd[s];if(r===void 0&&(r=new Float32Array(s),Hd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function mn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function gn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Kl(i,t){let e=Vd[t];e===void 0&&(e=new Int32Array(t),Vd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function nx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2fv(this.addr,t),gn(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;i.uniform3fv(this.addr,t),gn(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4fv(this.addr,t),gn(e,t)}}function ax(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Xd.set(n),i.uniformMatrix2fv(this.addr,!1,Xd),gn(e,n)}}function ox(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;qd.set(n),i.uniformMatrix3fv(this.addr,!1,qd),gn(e,n)}}function lx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(mn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,n))return;Wd.set(n),i.uniformMatrix4fv(this.addr,!1,Wd),gn(e,n)}}function cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2iv(this.addr,t),gn(e,t)}}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3iv(this.addr,t),gn(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4iv(this.addr,t),gn(e,t)}}function fx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;i.uniform2uiv(this.addr,t),gn(e,t)}}function mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;i.uniform3uiv(this.addr,t),gn(e,t)}}function gx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;i.uniform4uiv(this.addr,t),gn(e,t)}}function Ql(i){return i.version===0&&(i.compareFunction=Mh,i.needsUpdate=!0),i}function xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Ql(uf):r=hf,e.setTexture2D(t||r,s)}function _x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pf,s)}function vx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Ql(df):r=mf,e.setTextureCube(t||r,s)}function yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||ff,s)}function Mx(i){switch(i){case 5126:return nx;case 35664:return ix;case 35665:return sx;case 35666:return rx;case 35674:return ax;case 35675:return ox;case 35676:return lx;case 5124:case 35670:return cx;case 35667:case 35671:return hx;case 35668:case 35672:return ux;case 35669:case 35673:return dx;case 5125:return fx;case 36294:return px;case 36295:return mx;case 36296:return gx;case 35678:case 36198:case 36298:case 36306:case 35682:return xx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return vx;case 36289:case 36303:case 36311:case 36292:return yx}}function Sx(i,t){i.uniform1fv(this.addr,t)}function bx(i,t){let e=Ar(t,this.size,2);i.uniform2fv(this.addr,e)}function Ex(i,t){let e=Ar(t,this.size,3);i.uniform3fv(this.addr,e)}function wx(i,t){let e=Ar(t,this.size,4);i.uniform4fv(this.addr,e)}function Tx(i,t){let e=Ar(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ax(i,t){let e=Ar(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Rx(i,t){let e=Ar(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cx(i,t){i.uniform1iv(this.addr,t)}function Ix(i,t){i.uniform2iv(this.addr,t)}function Px(i,t){i.uniform3iv(this.addr,t)}function Lx(i,t){i.uniform4iv(this.addr,t)}function Nx(i,t){i.uniform1uiv(this.addr,t)}function Dx(i,t){i.uniform2uiv(this.addr,t)}function Ux(i,t){i.uniform3uiv(this.addr,t)}function Fx(i,t){i.uniform4uiv(this.addr,t)}function Ox(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Ql(uf):a=hf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Bx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||pf,r[a])}function zx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Ql(df):a=mf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function kx(i,t,e){let n=this.cache,s=t.length,r=Kl(e,s);mn(n,r)||(i.uniform1iv(this.addr,r),gn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ff,r[a])}function Gx(i){switch(i){case 5126:return Sx;case 35664:return bx;case 35665:return Ex;case 35666:return wx;case 35674:return Tx;case 35675:return Ax;case 35676:return Rx;case 5124:case 35670:return Cx;case 35667:case 35671:return Ix;case 35668:case 35672:return Px;case 35669:case 35673:return Lx;case 5125:return Nx;case 36294:return Dx;case 36295:return Ux;case 36296:return Fx;case 35678:case 36198:case 36298:case 36306:case 35682:return Ox;case 35679:case 36299:case 36307:return Bx;case 35680:case 36300:case 36308:case 36293:return zx;case 36289:case 36303:case 36311:case 36292:return kx}}var Fh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Mx(e.type)}},Oh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Gx(e.type)}},Bh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Dh=/(\w+)(\])?(\[|\.)?/g;function Yd(i,t){i.seq.push(t),i.map[t.id]=t}function Hx(i,t,e){let n=i.name,s=n.length;for(Dh.lastIndex=0;;){let r=Dh.exec(n),a=Dh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Yd(e,c===void 0?new Fh(o,i,t):new Oh(o,i,t));break}else{let p=e.map[o];p===void 0&&(p=new Bh(o),Yd(e,p)),e=p}}}var wr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Hx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function $d(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vx=37297,Wx=0;function qx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Zd=new ge;function Xx(i){Le._getMatrix(Zd,Le.workingColorSpace,i);let t=`mat3( ${Zd.elements.map(e=>e.toFixed(4))} )`;switch(Le.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case He:return[t,"sRGBTransferOETF"];default:return de("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Jd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+qx(i.getShaderSource(t),o)}else return r}function Yx(i,t){let e=Xx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var $x={[ah]:"Linear",[oh]:"Reinhard",[lh]:"Cineon",[Ra]:"ACESFilmic",[hh]:"AgX",[uh]:"Neutral",[ch]:"Custom"};function Zx(i,t){let e=$x[t];return e===void 0?(de("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Zl=new k;function Jx(){Le.getLuminanceCoefficients(Zl);let i=Zl.x.toFixed(4),t=Zl.y.toFixed(4),e=Zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Kx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function Qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function jx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Ba(i){return i!==""}function Kd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Qd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var t_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zh(i){return i.replace(t_,e_)}function e_(i,t){let e=we[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zh(e)}var n_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jd(i){return i.replace(n_,i_)}function i_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function tf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var s_={[bs]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function r_(i){return s_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var a_={[br]:"ENVMAP_MODE_REFRACTION"};function o_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":a_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var l_={[al]:"ENVMAP_BLENDING_MULTIPLY",[ud]:"ENVMAP_BLENDING_MIX",[dd]:"ENVMAP_BLENDING_ADD"};function c_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":l_[i.combine]||"ENVMAP_BLENDING_NONE"}function h_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=r_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=o_(e),p=c_(e),u=Kx(e),f=Qx(r),x=s.createProgram(),T,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(T=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ba).join(`
`),T.length>0&&(T+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Ba).join(`
`),_.length>0&&(_+=`
`)):(T=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),_=[tf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+p:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==bi?"#define TONE_MAPPING":"",e.toneMapping!==bi?we.tonemapping_pars_fragment:"",e.toneMapping!==bi?Zx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,Yx("linearToOutputTexel",e.outputColorSpace),Jx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ba).join(`
`)),a=zh(a),a=Kd(a,e),a=Qd(a,e),o=zh(o),o=Kd(o,e),o=Qd(o,e),a=jd(a),o=jd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,T=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+T,_=["#define varying in",e.glslVersion===bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let R=g+T+a,L=g+_+o,A=$d(s,s.VERTEX_SHADER,R),m=$d(s,s.FRAGMENT_SHADER,L);s.attachShader(x,A),s.attachShader(x,m),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(C){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(x)||"",X=s.getShaderInfoLog(A)||"",et=s.getShaderInfoLog(m)||"",B=H.trim(),Y=X.trim(),it=et.trim(),Q=!0,_t=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,A,m);else{let nt=Jd(s,A,"vertex"),ot=Jd(s,m,"fragment");ue("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+B+`
`+nt+`
`+ot)}else B!==""?de("WebGLProgram: Program Info Log:",B):(Y===""||it==="")&&(_t=!1);_t&&(C.diagnostics={runnable:Q,programLog:B,vertexShader:{log:Y,prefix:T},fragmentShader:{log:it,prefix:_}})}s.deleteShader(A),s.deleteShader(m),y=new wr(s,x),M=jx(s,x)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,Vx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wx++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=A,this.fragmentShader=m,this}var u_=0,kh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gh(t),e.set(t,n)),n}},Gh=class{constructor(t){this.id=u_++,this.code=t,this.usedTimes=0}};function d_(i){return i===as||i===Da||i===Ua}function f_(i,t,e,n,s,r){let a=new lr,o=new kh,l=new Set,c=[],d=new Map,p=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,M,D,C,H,X){let et=C.fog,B=H.geometry,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?C.environment:null,it=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,Q=t.get(y.envMap||Y,it),_t=u[y.type],nt=n.precision;y.precision!==null&&(nt=n.getMaxPrecision(y.precision),nt!==y.precision&&de("WebGLProgram.getParameters:",y.precision,"not supported, using",nt,"instead."));let ot=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=ot!==void 0?ot.length:0,Xt=0;B.morphAttributes.position!==void 0&&(Xt=1),B.morphAttributes.normal!==void 0&&(Xt=2),B.morphAttributes.color!==void 0&&(Xt=3);let Jt,st,Ot,Wt;if(_t){let xt=wi[_t];Jt=xt.vertexShader,st=xt.fragmentShader}else{Jt=y.vertexShader,st=y.fragmentShader;let xt=o.getVertexShaderStage(y),xe=o.getFragmentShaderStage(y);o.update(y,xt,xe),Ot=xt.id,Wt=xe.id}let ne=i.getRenderTarget(),kt=i.state.buffers.depth.getReversed(),se=H.isInstancedMesh===!0,qe=H.isBatchedMesh===!0,ae=!!y.map,be=!!y.matcap,ve=!!Q,ht=ve&&Q.isPMREMTexture===!0,tt=!!y.aoMap,vt=!!y.lightMap,qt=!!y.bumpMap&&y.wireframe===!1,Ft=!!y.normalMap,fe=!!y.displacementMap,Kt=!!y.emissiveMap,Te=!!y.metalnessMap,Ce=!!y.roughnessMap,De=y.anisotropy>0,G=y.clearcoat>0,je=y.diffuseRoughness>0,Ee=y.dispersion>0,ke=y.retroreflectivity>0,Lt=y.iridescence>0,Je=y.sheen>0,ie=y.transmission>0,pe=De&&!!y.anisotropyMap,N=G&&!!y.clearcoatMap,w=G&&!!y.clearcoatNormalMap,q=G&&!!y.clearcoatRoughnessMap,yt=je&&!!y.diffuseRoughnessMap,ut=Lt&&!!y.iridescenceMap,Ct=Lt&&!!y.iridescenceThicknessMap,Dt=Je&&!!y.sheenColorMap,lt=Je&&!!y.sheenRoughnessMap,ct=!!y.specularMap,Pt=!!y.specularColorMap,F=!!y.specularIntensityMap,rt=ie&&!!y.transmissionMap,j=ie&&!!y.thicknessMap,wt=!!y.gradientMap,bt=!!y.alphaMap,Tt=y.alphaTest>0,Zt=!!y.alphaHash,ye=!!y.extensions,Mt=bi;y.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let te=ht?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,Qt={shaderID:_t,shaderType:y.type,shaderName:y.name,vertexShader:Jt,fragmentShader:st,defines:y.defines,customVertexShaderID:Ot,customFragmentShaderID:Wt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:nt,batching:qe,batchingColor:qe&&H._colorsTexture!==null,instancing:se,instancingColor:se&&H.instanceColor!==null,instancingMorph:se&&H.morphTexture!==null,outputColorSpace:ne===null?i.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ae,matcap:be,envMap:ve,envMapMode:ve&&Q.mapping,envMapPMREM:ht,envMapMaxLod:ht?te.length-1:null,envMapSize:ht?te[0].width:null,aoMap:tt,lightMap:vt,bumpMap:qt,normalMap:Ft,displacementMap:fe,emissiveMap:Kt,normalMapObjectSpace:Ft&&y.normalMapType===md,normalMapTangentSpace:Ft&&y.normalMapType===Fa,packedNormalMap:Ft&&y.normalMapType===Fa&&d_(y.normalMap.format),metalnessMap:Te,roughnessMap:Ce,anisotropy:De,anisotropyMap:pe,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:w,clearcoatRoughnessMap:q,diffuseRoughness:je,diffuseRoughnessMap:yt,dispersion:Ee,retroreflection:ke,iridescence:Lt,iridescenceMap:ut,iridescenceThicknessMap:Ct,sheen:Je,sheenColorMap:Dt,sheenRoughnessMap:lt,specularMap:ct,specularColorMap:Pt,specularIntensityMap:F,transmission:ie,transmissionMap:rt,thicknessMap:j,gradientMap:wt,opaque:y.transparent===!1&&y.blending===Sr&&y.alphaToCoverage===!1,alphaMap:bt,alphaTest:Tt,alphaHash:Zt,combine:y.combine,mapUv:ae&&f(y.map.channel),aoMapUv:tt&&f(y.aoMap.channel),lightMapUv:vt&&f(y.lightMap.channel),bumpMapUv:qt&&f(y.bumpMap.channel),normalMapUv:Ft&&f(y.normalMap.channel),displacementMapUv:fe&&f(y.displacementMap.channel),emissiveMapUv:Kt&&f(y.emissiveMap.channel),metalnessMapUv:Te&&f(y.metalnessMap.channel),roughnessMapUv:Ce&&f(y.roughnessMap.channel),anisotropyMapUv:pe&&f(y.anisotropyMap.channel),clearcoatMapUv:N&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:ut&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:lt&&f(y.sheenRoughnessMap.channel),specularMapUv:ct&&f(y.specularMap.channel),specularColorMapUv:Pt&&f(y.specularColorMap.channel),specularIntensityMapUv:F&&f(y.specularIntensityMap.channel),transmissionMapUv:rt&&f(y.transmissionMap.channel),thicknessMapUv:j&&f(y.thicknessMap.channel),alphaMapUv:bt&&f(y.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(Ft||De),vertexNormals:!!B.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(ae||bt),fog:!!et,useFog:y.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||B.attributes.normal===void 0&&Ft===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:p,reversedDepthBuffer:kt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Xt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:X.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ae&&y.map.isVideoTexture===!0&&Le.getTransfer(y.map.colorSpace)===He,decodeVideoTextureEmissive:Kt&&y.emissiveMap.isVideoTexture===!0&&Le.getTransfer(y.emissiveMap.colorSpace)===He,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Si,flipSided:y.side===wn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ye&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ye&&y.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qt.vertexUv1s=l.has(1),Qt.vertexUv2s=l.has(2),Qt.vertexUv3s=l.has(3),l.clear(),Qt}function T(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(M,y),g(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function R(y){let M=u[y.type],D;if(M){let C=wi[M];D=Ud.clone(C.uniforms)}else D=y.uniforms;return D}function L(y,M){let D=d.get(M);return D!==void 0?++D.usedTimes:(D=new h_(i,M,y,s),c.push(D),d.set(M,D)),D}function A(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),d.delete(y.cacheKey),y.destroy()}}function m(y){o.remove(y)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:T,getUniforms:R,acquireProgram:L,releaseProgram:A,releaseShaderCache:m,programs:c,dispose:I}}function p_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function m_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function ef(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function nf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,x,T,_,g){let R=i[t];return R===void 0?(R={id:u.id,object:u,geometry:f,material:x,materialVariant:a(u),groupOrder:T,renderOrder:u.renderOrder,z:_,group:g},i[t]=R):(R.id=u.id,R.object=u,R.geometry=f,R.material=x,R.materialVariant=a(u),R.groupOrder=T,R.renderOrder=u.renderOrder,R.z=_,R.group=g),t++,R}function l(u,f,x,T,_,g,R){R.reversedDepth===!0&&(_=-_);let L=o(u,f,x,T,_,g);x.transmission>0?n.push(L):x.transparent===!0?s.push(L):e.push(L)}function c(u,f,x,T,_,g){let R=o(u,f,x,T,_,g);x.transmission>0?n.unshift(R):x.transparent===!0?s.unshift(R):e.unshift(R)}function d(u,f){e.length>1&&e.sort(u||m_),n.length>1&&n.sort(f||ef),s.length>1&&s.sort(f||ef)}function p(){for(let u=t,f=i.length;u<f;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:p,sort:d}}function g_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new nf,i.set(n,[a])):s>=r.length?(a=new nf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function x_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new _e};break;case"SpotLight":e={position:new k,direction:new k,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new _e,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":e={color:new _e,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function __(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var v_=0;function y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function M_(i){let t=new x_,e=__(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Oe,a=new Oe;function o(c){let d=0,p=0,u=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let f=0,x=0,T=0,_=0,g=0,R=0,L=0,A=0,m=0,I=0,y=0,M=0,D=0,C=0;c.sort(y_);for(let X=0,et=c.length;X<et;X++){let B=c[X],Y=B.color,it=B.intensity,Q=B.distance,_t=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===as?_t=B.shadow.map.texture:_t=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)d+=Y.r*it,p+=Y.g*it,u+=Y.b*it;else if(B.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(B.sh.coefficients[nt],it);C++}else if(B.isSunLight){let nt=t.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,mt=e.get(B);mt.shadowIntensity=ot.intensity,mt.shadowBias=ot.bias,mt.shadowNormalBias=ot.normalBias,mt.shadowRadius=ot.radius,mt.shadowMapSize.copy(ot.mapSize).multiply(ot.getFrameExtents()),n.sunShadow[x]=mt,n.sunShadowMap[x]=_t;let Xt=ot.getViewportCount();for(let Jt=0;Jt<Xt;Jt++)n.sunShadowMatrix[T+Jt]=ot.getMatrix(Jt),n.sunShadowCascade[T+Jt]=ot._cascadeData[Jt];T+=Xt,x++}n.sun[f]=nt,f++}else if(B.isDirectionalLight){let nt=t.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let ot=B.shadow,mt=e.get(B);mt.shadowIntensity=ot.intensity,mt.shadowBias=ot.bias,mt.shadowNormalBias=ot.normalBias,mt.shadowRadius=ot.radius,mt.shadowMapSize=ot.mapSize,n.directionalShadow[_]=mt,n.directionalShadowMap[_]=_t,n.directionalShadowMatrix[_]=B.shadow.matrix,m++}n.directional[_]=nt,_++}else if(B.isSpotLight){let nt=t.get(B);nt.position.setFromMatrixPosition(B.matrixWorld),nt.color.copy(Y).multiplyScalar(it),nt.distance=Q,nt.coneCos=Math.cos(B.angle),nt.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),nt.decay=B.decay,n.spot[R]=nt;let ot=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,ot.updateMatrices(B),B.castShadow&&D++),n.spotLightMatrix[R]=ot.matrix,B.castShadow){let mt=e.get(B);mt.shadowIntensity=ot.intensity,mt.shadowBias=ot.bias,mt.shadowNormalBias=ot.normalBias,mt.shadowRadius=ot.radius,mt.shadowMapSize=ot.mapSize,n.spotShadow[R]=mt,n.spotShadowMap[R]=_t,y++}R++}else if(B.isRectAreaLight){let nt=t.get(B);nt.color.copy(Y).multiplyScalar(it),nt.halfWidth.set(B.width*.5,0,0),nt.halfHeight.set(0,B.height*.5,0),n.rectArea[L]=nt,L++}else if(B.isPointLight){let nt=t.get(B);if(nt.color.copy(B.color).multiplyScalar(B.intensity),nt.distance=B.distance,nt.decay=B.decay,B.castShadow){let ot=B.shadow,mt=e.get(B);mt.shadowIntensity=ot.intensity,mt.shadowBias=ot.bias,mt.shadowNormalBias=ot.normalBias,mt.shadowRadius=ot.radius,mt.shadowMapSize=ot.mapSize,mt.shadowCameraNear=ot.camera.near,mt.shadowCameraFar=ot.camera.far,n.pointShadow[g]=mt,n.pointShadowMap[g]=_t,n.pointShadowMatrix[g]=B.shadow.matrix,I++}n.point[g]=nt,g++}else if(B.isHemisphereLight){let nt=t.get(B);nt.skyColor.copy(B.color).multiplyScalar(it),nt.groundColor.copy(B.groundColor).multiplyScalar(it),n.hemi[A]=nt,A++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Gt.LTC_FLOAT_1,n.rectAreaLTC2=Gt.LTC_FLOAT_2):(n.rectAreaLTC1=Gt.LTC_HALF_1,n.rectAreaLTC2=Gt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=p,n.ambient[2]=u;let H=n.hash;(H.sunLength!==f||H.directionalLength!==_||H.pointLength!==g||H.spotLength!==R||H.rectAreaLength!==L||H.hemiLength!==A||H.numSunShadows!==x||H.numDirectionalShadows!==m||H.numPointShadows!==I||H.numSpotShadows!==y||H.numSpotMaps!==M||H.numLightProbes!==C)&&(n.sun.length=f,n.directional.length=_,n.spot.length=R,n.rectArea.length=L,n.point.length=g,n.hemi.length=A,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=T,n.sunShadowCascade.length=T,n.directionalShadow.length=m,n.directionalShadowMap.length=m,n.directionalShadowMatrix.length=m,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=C,H.sunLength=f,H.directionalLength=_,H.pointLength=g,H.spotLength=R,H.rectAreaLength=L,H.hemiLength=A,H.numSunShadows=x,H.numDirectionalShadows=m,H.numPointShadows=I,H.numSpotShadows=y,H.numSpotMaps=M,H.numLightProbes=C,n.version=v_++)}function l(c,d){let p=0,u=0,f=0,x=0,T=0,_=0,g=d.matrixWorldInverse;for(let R=0,L=c.length;R<L;R++){let A=c[R];if(A.isSunLight){let m=n.sun[p];m.direction.setFromMatrixPosition(A.matrixWorld),m.direction.transformDirection(g),p++}else if(A.isDirectionalLight){let m=n.directional[u];m.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),u++}else if(A.isSpotLight){let m=n.spot[x];m.position.setFromMatrixPosition(A.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),m.direction.sub(s),m.direction.transformDirection(g),x++}else if(A.isRectAreaLight){let m=n.rectArea[T];m.position.setFromMatrixPosition(A.matrixWorld),m.position.applyMatrix4(g),a.identity(),r.copy(A.matrixWorld),r.premultiply(g),a.extractRotation(r),m.halfWidth.set(A.width*.5,0,0),m.halfHeight.set(0,A.height*.5,0),m.halfWidth.applyMatrix4(a),m.halfHeight.applyMatrix4(a),T++}else if(A.isPointLight){let m=n.point[f];m.position.setFromMatrixPosition(A.matrixWorld),m.position.applyMatrix4(g),f++}else if(A.isHemisphereLight){let m=n.hemi[_];m.direction.setFromMatrixPosition(A.matrixWorld),m.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function sf(i){let t=new M_(i),e=[],n=[],s=[];function r(p){d.camera=p,e.length=0,n.length=0,s.length=0}function a(p){p.isLightProbeGrid?s.push(p):e.push(p)}function o(p){n.push(p)}function l(){t.setup(e),s.sort((p,u)=>p.priority-u.priority||p.id-u.id)}function c(p){t.setupView(e,p)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function S_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new sf(i),t.set(s,[o])):r>=a.length?(o=new sf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var b_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E_=`uniform sampler2D shadow_pass;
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
}`,w_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],T_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],rf=new Oe,Oa=new k,Uh=new k;function A_(i,t,e){let n=new ji,s=new Et,r=new Et,a=new Qe,o=new Xo,l=new Yo,c={},d=e.maxTextureSize,p={[rs]:wn,[wn]:rs,[Si]:Si},u=new Mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:b_,fragmentShader:E_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new yn;x.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let T=new Re(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let g=this.type;this.render=function(I,y,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===Xu&&(de("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),X=i.state;X.setBlending(Es),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let et=g!==this.type;et&&y.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(Y=>Y.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,Y=I.length;B<Y;B++){let it=I[B],Q=it.shadow;if(Q===void 0){de("WebGLShadowMap:",it,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let _t=Q.getFrameExtents();s.multiply(_t),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/_t.x),s.x=r.x*_t.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/_t.y),s.y=r.y*_t.y,Q.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=nt,Q.map===null||et===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===Mr){if(it.isPointLight){de("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Gn(s.x,s.y,{format:as,type:hi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),Q.map.texture.name=it.name+".shadowMap",Q.map.depthTexture=new ki(s.x,s.y,ti),Q.map.depthTexture.name=it.name+".shadowMapDepth",Q.map.depthTexture.format=Bi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=vn,Q.map.depthTexture.magFilter=vn}else it.isPointLight?(Q.map=new za(s.x),Q.map.depthTexture=new la(s.x,ci)):(Q.map=new Gn(s.x,s.y),Q.map.depthTexture=new ki(s.x,s.y,ci)),Q.map.depthTexture.name=it.name+".shadowMap",Q.map.depthTexture.format=Bi,this.type===bs?(Q.map.depthTexture.compareFunction=nt?yh:vh,Q.map.depthTexture.minFilter=Un,Q.map.depthTexture.magFilter=Un):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=vn,Q.map.depthTexture.magFilter=vn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let ot=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();it.isPointLight!==!0&&Q.updateMatrices(it,M);let mt=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:M.layers;for(let Xt=0;Xt<ot;Xt++){let Jt=Q.getCamera(Xt);if(it.isPointLight){let st=Q.camera,Ot=Q.matrix,Wt=it.distance||st.far;Wt!==st.far&&(st.far=Wt,st.updateProjectionMatrix()),Oa.setFromMatrixPosition(it.matrixWorld),st.position.copy(Oa),Uh.copy(st.position),Uh.add(w_[Xt]),st.up.copy(T_[Xt]),st.lookAt(Uh),st.updateMatrixWorld(),Ot.makeTranslation(-Oa.x,-Oa.y,-Oa.z),rf.multiplyMatrices(st.projectionMatrix,st.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(rf,st.coordinateSystem,st.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,Xt),i.clear();else{Xt===0&&(i.setRenderTarget(Q.map),i.clear());let st=Q.getViewport(Xt);a.set(r.x*st.x,r.y*st.y,r.x*st.z,r.y*st.w),X.viewport(a)}n=Q.getFrustum(Xt),A(y,M,Jt,it,mt,this.type)}Q.isPointLightShadow!==!0&&this.type===Mr&&R(Q,M),Q.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(D,C,H)};function R(I,y){let M=t.update(T);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null?I.mapPass=new Gn(s.x,s.y,{format:as,type:hi}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(y,null,M,u,T,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(y,null,M,f,T,null)}function L(I,y,M,D){let C=null,H=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(H!==void 0)C=H;else if(C=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let X=C.uuid,et=y.uuid,B=c[X];B===void 0&&(B={},c[X]=B);let Y=B[et];Y===void 0&&(Y=C.clone(),B[et]=Y,y.addEventListener("dispose",m)),C=Y}if(C.visible=y.visible,C.wireframe=y.wireframe,D===Mr?C.side=y.shadowSide!==null?y.shadowSide:y.side:C.side=y.shadowSide!==null?y.shadowSide:p[y.side],C.alphaMap=y.alphaMap,C.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,C.map=y.map,C.clipShadows=y.clipShadows,C.clippingPlanes=y.clippingPlanes,C.clipIntersection=y.clipIntersection,C.displacementMap=y.displacementMap,C.displacementScale=y.displacementScale,C.displacementBias=y.displacementBias,C.wireframeLinewidth=y.wireframeLinewidth,C.linewidth=y.linewidth,M.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let X=i.properties.get(C);X.light=M}return C}function A(I,y,M,D,C,H){if(I.visible===!1)return;if(I.layers.test(C)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&H===Mr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let B=t.update(I),Y=I.material;if(Array.isArray(Y)){let it=B.groups;for(let Q=0,_t=it.length;Q<_t;Q++){let nt=it[Q],ot=Y[nt.materialIndex];if(ot&&ot.visible){let mt=L(I,ot,D,H);I.onBeforeShadow(i,I,y,M,B,mt,nt),i.renderBufferDirect(M,null,B,mt,I,nt),I.onAfterShadow(i,I,y,M,B,mt,nt)}}}else if(Y.visible){let it=L(I,Y,D,H);I.onBeforeShadow(i,I,y,M,B,it,null),i.renderBufferDirect(M,null,B,it,I,null),I.onAfterShadow(i,I,y,M,B,it,null)}}let et=I.children;for(let B=0,Y=et.length;B<Y;B++)A(et[B],y,M,D,C,H)}function m(I){I.target.removeEventListener("dispose",m);for(let M in c){let D=c[M],C=I.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function R_(i,t){function e(){let F=!1,rt=new Qe,j=null,wt=new Qe(0,0,0,0);return{setMask:function(bt){j!==bt&&!F&&(i.colorMask(bt,bt,bt,bt),j=bt)},setLocked:function(bt){F=bt},setClear:function(bt,Tt,Zt,ye,Mt){Mt===!0&&(bt*=ye,Tt*=ye,Zt*=ye),rt.set(bt,Tt,Zt,ye),wt.equals(rt)===!1&&(i.clearColor(bt,Tt,Zt,ye),wt.copy(rt))},reset:function(){F=!1,j=null,wt.set(-1,0,0,0)}}}function n(){let F=!1,rt=!1,j=null,wt=null,bt=null;return{setReversed:function(Tt){if(rt!==Tt){let Zt=t.get("EXT_clip_control");Tt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),rt=Tt;let ye=bt;bt=null,this.setClear(ye)}},getReversed:function(){return rt},setTest:function(Tt){Tt?kt(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Tt){j!==Tt&&!F&&(i.depthMask(Tt),j=Tt)},setFunc:function(Tt){if(rt&&(Tt=wd[Tt]),wt!==Tt){switch(Tt){case Ro:i.depthFunc(i.NEVER);break;case Co:i.depthFunc(i.ALWAYS);break;case Io:i.depthFunc(i.LESS);break;case ir:i.depthFunc(i.LEQUAL);break;case Po:i.depthFunc(i.EQUAL);break;case Lo:i.depthFunc(i.GEQUAL);break;case No:i.depthFunc(i.GREATER);break;case Do:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){bt!==Tt&&(bt=Tt,rt&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){F=!1,j=null,wt=null,bt=null,rt=!1}}}function s(){let F=!1,rt=null,j=null,wt=null,bt=null,Tt=null,Zt=null,ye=null,Mt=null;return{setTest:function(te){F||(te?kt(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(te){rt!==te&&!F&&(i.stencilMask(te),rt=te)},setFunc:function(te,Qt,xt){(j!==te||wt!==Qt||bt!==xt)&&(i.stencilFunc(te,Qt,xt),j=te,wt=Qt,bt=xt)},setOp:function(te,Qt,xt){(Tt!==te||Zt!==Qt||ye!==xt)&&(i.stencilOp(te,Qt,xt),Tt=te,Zt=Qt,ye=xt)},setLocked:function(te){F=te},setClear:function(te){Mt!==te&&(i.clearStencil(te),Mt=te)},reset:function(){F=!1,rt=null,j=null,wt=null,bt=null,Tt=null,Zt=null,ye=null,Mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,d={},p={},u={},f=new WeakMap,x=[],T=null,_=!1,g=null,R=null,L=null,A=null,m=null,I=null,y=null,M=new _e(0,0,0),D=0,C=!1,H=null,X=null,et=null,B=null,Y=null,it=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,_t=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(_t=parseFloat(/^WebGL (\d)/.exec(nt)[1]),Q=_t>=1):nt.indexOf("OpenGL ES")!==-1&&(_t=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),Q=_t>=2);let ot=null,mt={},Xt=i.getParameter(i.SCISSOR_BOX),Jt=i.getParameter(i.VIEWPORT),st=new Qe().fromArray(Xt),Ot=new Qe().fromArray(Jt);function Wt(F,rt,j,wt){let bt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<j;Zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(rt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,bt):i.texImage2D(rt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,bt);return Tt}let ne={};ne[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),ne[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ne[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),kt(i.DEPTH_TEST),a.setFunc(ir),qt(!1),Ft(th),kt(i.CULL_FACE),tt(Es);function kt(F){d[F]!==!0&&(i.enable(F),d[F]=!0)}function se(F){d[F]!==!1&&(i.disable(F),d[F]=!1)}function qe(F,rt){return u[F]!==rt?(i.bindFramebuffer(F,rt),u[F]=rt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=rt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=rt),!0):!1}function ae(F,rt){let j=x,wt=!1;if(F){j=f.get(rt),j===void 0&&(j=[],f.set(rt,j));let bt=F.textures;if(j.length!==bt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,Zt=bt.length;Tt<Zt;Tt++)j[Tt]=i.COLOR_ATTACHMENT0+Tt;j.length=bt.length,wt=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,wt=!0);wt&&i.drawBuffers(j)}function be(F){return T!==F?(i.useProgram(F),T=F,!0):!1}let ve={[ws]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};ve[Ju]=i.MIN,ve[Ku]=i.MAX;let ht={[Qu]:i.ZERO,[ju]:i.ONE,[td]:i.SRC_COLOR,[sh]:i.SRC_ALPHA,[ad]:i.SRC_ALPHA_SATURATE,[sd]:i.DST_COLOR,[nd]:i.DST_ALPHA,[ed]:i.ONE_MINUS_SRC_COLOR,[rh]:i.ONE_MINUS_SRC_ALPHA,[rd]:i.ONE_MINUS_DST_COLOR,[id]:i.ONE_MINUS_DST_ALPHA,[od]:i.CONSTANT_COLOR,[ld]:i.ONE_MINUS_CONSTANT_COLOR,[cd]:i.CONSTANT_ALPHA,[hd]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(F,rt,j,wt,bt,Tt,Zt,ye,Mt,te){if(F===Es){_===!0&&(se(i.BLEND),_=!1);return}if(_===!1&&(kt(i.BLEND),_=!0),F!==Yu){if(F!==g||te!==C){if((R!==ws||m!==ws)&&(i.blendEquation(i.FUNC_ADD),R=ws,m=ws),te)switch(F){case Sr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFunc(i.ONE,i.ONE);break;case nh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ih:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ue("WebGLState: Invalid blending: ",F);break}else switch(F){case Sr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case eh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case nh:ue("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ih:ue("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ue("WebGLState: Invalid blending: ",F);break}L=null,A=null,I=null,y=null,M.set(0,0,0),D=0,g=F,C=te}return}bt=bt||rt,Tt=Tt||j,Zt=Zt||wt,(rt!==R||bt!==m)&&(i.blendEquationSeparate(ve[rt],ve[bt]),R=rt,m=bt),(j!==L||wt!==A||Tt!==I||Zt!==y)&&(i.blendFuncSeparate(ht[j],ht[wt],ht[Tt],ht[Zt]),L=j,A=wt,I=Tt,y=Zt),(ye.equals(M)===!1||Mt!==D)&&(i.blendColor(ye.r,ye.g,ye.b,Mt),M.copy(ye),D=Mt),g=F,C=!1}function vt(F,rt){F.side===Si?se(i.CULL_FACE):kt(i.CULL_FACE);let j=F.side===wn;rt&&(j=!j),qt(j),F.blending===Sr&&F.transparent===!1?tt(Es):tt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let wt=F.stencilWrite;o.setTest(wt),wt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Kt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?kt(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function qt(F){H!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),H=F)}function Ft(F){F!==Wu?(kt(i.CULL_FACE),F!==X&&(F===th?i.cullFace(i.BACK):F===qu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),X=F}function fe(F){F!==et&&(Q&&i.lineWidth(F),et=F)}function Kt(F,rt,j){F?(kt(i.POLYGON_OFFSET_FILL),(B!==rt||Y!==j)&&(B=rt,Y=j,a.getReversed()&&(rt=-rt,j=-j),i.polygonOffset(rt,j))):se(i.POLYGON_OFFSET_FILL)}function Te(F){F?kt(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function Ce(F){F===void 0&&(F=i.TEXTURE0+it-1),ot!==F&&(i.activeTexture(F),ot=F)}function De(F,rt,j){j===void 0&&(ot===null?j=i.TEXTURE0+it-1:j=ot);let wt=mt[j];wt===void 0&&(wt={type:void 0,texture:void 0},mt[j]=wt),(wt.type!==F||wt.texture!==rt)&&(ot!==j&&(i.activeTexture(j),ot=j),i.bindTexture(F,rt||ne[F]),wt.type=F,wt.texture=rt)}function G(){let F=mt[ot];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function je(){try{i.compressedTexImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Ee(){try{i.compressedTexImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function ke(){try{i.texSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function Je(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function ie(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function pe(){try{i.texStorage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function N(){try{i.texStorage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function w(){try{i.texImage2D(...arguments)}catch(F){ue("WebGLState:",F)}}function q(){try{i.texImage3D(...arguments)}catch(F){ue("WebGLState:",F)}}function yt(F){return p[F]!==void 0?p[F]:i.getParameter(F)}function ut(F,rt){p[F]!==rt&&(i.pixelStorei(F,rt),p[F]=rt)}function Ct(F){st.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),st.copy(F))}function Dt(F){Ot.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Ot.copy(F))}function lt(F,rt){let j=c.get(rt);j===void 0&&(j=new WeakMap,c.set(rt,j));let wt=j.get(F);wt===void 0&&(wt=i.getUniformBlockIndex(rt,F.name),i.uniformBlockBinding(rt,wt,wt),j.set(F,wt))}function ct(F,rt,j){let bt=c.get(rt).get(F);l[bt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,bt,j),l[bt]=j)}function Pt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},p={},ot=null,mt={},u={},l={},f=new WeakMap,x=[],T=null,_=!1,g=null,R=null,L=null,A=null,m=null,I=null,y=null,M=new _e(0,0,0),D=0,C=!1,H=null,X=null,et=null,B=null,Y=null,st.set(0,0,i.canvas.width,i.canvas.height),Ot.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:kt,disable:se,bindFramebuffer:qe,drawBuffers:ae,useProgram:be,setBlending:tt,setMaterial:vt,setFlipSided:qt,setCullFace:Ft,setLineWidth:fe,setPolygonOffset:Kt,setScissorTest:Te,activeTexture:Ce,bindTexture:De,unbindTexture:G,compressedTexImage2D:je,compressedTexImage3D:Ee,texImage2D:w,texImage3D:q,pixelStorei:ut,getParameter:yt,updateUBOMapping:lt,uniformBlockBinding:ct,texStorage2D:pe,texStorage3D:N,texSubImage2D:ke,texSubImage3D:Lt,compressedTexSubImage2D:Je,compressedTexSubImage3D:ie,scissor:Ct,viewport:Dt,reset:Pt}}function C_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Et,d=new WeakMap,p=new Set,u,f=new WeakMap,x=new Set,T=new FinalizationRegistry(N=>x.delete(N)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,w){return _?new OffscreenCanvas(N,w):Kr("canvas")}function R(N,w,q){let yt=1,ut=pe(N);if((ut.width>q||ut.height>q)&&(yt=q/Math.max(ut.width,ut.height)),yt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Ct=Math.floor(yt*ut.width),Dt=Math.floor(yt*ut.height);u===void 0&&(u=g(Ct,Dt));let lt=w?g(Ct,Dt):u;return lt.width=Ct,lt.height=Dt,lt.getContext("2d").drawImage(N,0,0,Ct,Dt),de("WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+Ct+"x"+Dt+")."),lt}else return"data"in N&&de("WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),N;return N}function L(N){return N.generateMipmaps}function A(N){i.generateMipmap(N)}function m(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(N,w,q,yt,ut,Ct=!1){if(N!==null){if(i[N]!==void 0)return i[N];de("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Dt;yt&&(Dt=t.get("EXT_texture_norm16"),Dt||de("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=w;if(w===i.RED&&(q===i.FLOAT&&(lt=i.R32F),q===i.HALF_FLOAT&&(lt=i.R16F),q===i.UNSIGNED_BYTE&&(lt=i.R8),q===i.UNSIGNED_SHORT&&Dt&&(lt=Dt.R16_EXT),q===i.SHORT&&Dt&&(lt=Dt.R16_SNORM_EXT)),w===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.R8UI),q===i.UNSIGNED_SHORT&&(lt=i.R16UI),q===i.UNSIGNED_INT&&(lt=i.R32UI),q===i.BYTE&&(lt=i.R8I),q===i.SHORT&&(lt=i.R16I),q===i.INT&&(lt=i.R32I)),w===i.RG&&(q===i.FLOAT&&(lt=i.RG32F),q===i.HALF_FLOAT&&(lt=i.RG16F),q===i.UNSIGNED_BYTE&&(lt=i.RG8),q===i.UNSIGNED_SHORT&&Dt&&(lt=Dt.RG16_EXT),q===i.SHORT&&Dt&&(lt=Dt.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RG8UI),q===i.UNSIGNED_SHORT&&(lt=i.RG16UI),q===i.UNSIGNED_INT&&(lt=i.RG32UI),q===i.BYTE&&(lt=i.RG8I),q===i.SHORT&&(lt=i.RG16I),q===i.INT&&(lt=i.RG32I)),w===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),q===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),q===i.UNSIGNED_INT&&(lt=i.RGB32UI),q===i.BYTE&&(lt=i.RGB8I),q===i.SHORT&&(lt=i.RGB16I),q===i.INT&&(lt=i.RGB32I)),w===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),q===i.UNSIGNED_INT&&(lt=i.RGBA32UI),q===i.BYTE&&(lt=i.RGBA8I),q===i.SHORT&&(lt=i.RGBA16I),q===i.INT&&(lt=i.RGBA32I)),w===i.RGB&&(q===i.UNSIGNED_SHORT&&Dt&&(lt=Dt.RGB16_EXT),q===i.SHORT&&Dt&&(lt=Dt.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),w===i.RGBA){let ct=Ct?Jr:Le.getTransfer(ut);q===i.FLOAT&&(lt=i.RGBA32F),q===i.HALF_FLOAT&&(lt=i.RGBA16F),q===i.UNSIGNED_BYTE&&(lt=ct===He?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Dt&&(lt=Dt.RGBA16_EXT),q===i.SHORT&&Dt&&(lt=Dt.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function y(N,w){let q;return N?w===null||w===ci||w===As?q=i.DEPTH24_STENCIL8:w===ti?q=i.DEPTH32F_STENCIL8:w===Er&&(q=i.DEPTH24_STENCIL8,de("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===ci||w===As?q=i.DEPTH_COMPONENT24:w===ti?q=i.DEPTH_COMPONENT32F:w===Er&&(q=i.DEPTH_COMPONENT16),q}function M(N,w){return L(N)===!0||N.isFramebufferTexture&&N.minFilter!==vn&&N.minFilter!==Un?Math.log2(Math.max(w.width,w.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?w.mipmaps.length:1}function D(N){let w=new WeakRef(N);n.get(N).__ref=w,x.add(w),T.register(N,w,w)}function C(N){let w=n.get(N).__ref;w!==void 0&&(x.delete(w),T.unregister(w))}function H(N){et(N.target)}function X(N){B(N.target)}function et(N){N.removeEventListener("dispose",H),C(N),it(N),N.isVideoTexture&&d.delete(N),N.isHTMLTexture&&p.delete(N)}function B(N){N.removeEventListener("dispose",X),C(N),_t(N)}function Y(){for(let N of x){let w=N.deref();w!==void 0&&(w.isRenderTarget===!0?B(w):et(w))}x.clear(),p.clear()}function it(N){let w=n.get(N);if(w.__webglInit===void 0)return;let q=N.source,yt=f.get(q);if(yt){let ut=yt[w.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&Q(N),Object.keys(yt).length===0&&f.delete(q)}n.remove(N)}function Q(N){let w=n.get(N);i.deleteTexture(w.__webglTexture);let q=N.source,yt=f.get(q);delete yt[w.__cacheKey],a.memory.textures--}function _t(N){let w=n.get(N);w.__depthDisposeCallback&&w.__depthDisposeCallback();let q=N.depthTexture;if(q&&q.renderTarget===N&&et(q),N.isWebGLCubeRenderTarget)for(let ut=0;ut<6;ut++){if(Array.isArray(w.__webglFramebuffer[ut]))for(let Ct=0;Ct<w.__webglFramebuffer[ut].length;Ct++)i.deleteFramebuffer(w.__webglFramebuffer[ut][Ct]);else i.deleteFramebuffer(w.__webglFramebuffer[ut]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ut])}else{if(Array.isArray(w.__webglFramebuffer))for(let ut=0;ut<w.__webglFramebuffer.length;ut++)i.deleteFramebuffer(w.__webglFramebuffer[ut]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ut=0;ut<w.__webglColorRenderbuffer.length;ut++)w.__webglColorRenderbuffer[ut]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ut]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let yt=N.textures;for(let ut=0,Ct=yt.length;ut<Ct;ut++){let Dt=n.get(yt[ut]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(yt[ut])}n.remove(N)}let nt=0;function ot(){nt=0}function mt(){return nt}function Xt(N){nt=N}function Jt(){let N=nt;return N>=s.maxTextures&&de("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,N}function st(N){let w=[];return w.push(N.wrapS),w.push(N.wrapT),w.push(N.wrapR||0),w.push(N.magFilter),w.push(N.minFilter),w.push(N.anisotropy),w.push(N.internalFormat),w.push(N.format),w.push(N.type),w.push(N.generateMipmaps),w.push(N.mipmapsAutoUpdate),w.push(N.premultiplyAlpha),w.push(N.flipY),w.push(N.unpackAlignment),w.push(N.colorSpace),w.join()}function Ot(N,w){let q=n.get(N);if(N.isVideoTexture&&Je(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let yt=N.image;if(yt===null)de("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)de("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(q,N,w);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+w)}function Wt(N,w){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){vt(q,N,w);return}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+w)}function ne(N,w){let q=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){vt(q,N,w);return}e.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+w)}function kt(N,w){let q=n.get(N);if(N.version>0&&q.__version!==N.version){qt(q,N,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+w)}let se={[sr]:i.REPEAT,[mi]:i.CLAMP_TO_EDGE,[Uo]:i.MIRRORED_REPEAT},qe={[vn]:i.NEAREST,[fd]:i.NEAREST_MIPMAP_NEAREST,[Ca]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[Gi]:i.LINEAR_MIPMAP_LINEAR},ae={[xd]:i.NEVER,[Mh]:i.ALWAYS,[_d]:i.LESS,[vh]:i.LEQUAL,[vd]:i.EQUAL,[yh]:i.GEQUAL,[yd]:i.GREATER,[Md]:i.NOTEQUAL};function be(N,w){if(w.type===ti&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Un||w.magFilter===cl||w.magFilter===Ca||w.magFilter===Gi||w.minFilter===Un||w.minFilter===cl||w.minFilter===Ca||w.minFilter===Gi)&&de("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,se[w.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,se[w.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,se[w.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,qe[w.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,qe[w.minFilter]),w.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ae[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===vn||w.minFilter!==Ca&&w.minFilter!==Gi||w.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function ve(N,w){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,w.addEventListener("dispose",H),D(w));let yt=w.source,ut=f.get(yt);ut===void 0&&(ut={},f.set(yt,ut));let Ct=st(w);if(Ct!==N.__cacheKey){ut[Ct]===void 0&&(ut[Ct]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ut[Ct].usedTimes++;let Dt=ut[N.__cacheKey];Dt!==void 0&&(ut[N.__cacheKey].usedTimes--,Dt.usedTimes===0&&Q(w)),N.__cacheKey=Ct,N.__webglTexture=ut[Ct].texture}return q}function ht(N,w,q){return Math.floor(Math.floor(N/q)/w)}function tt(N,w,q,yt){let Ct=N.updateRanges;if(Ct.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,q,yt,w.data);else{Ct.sort((F,rt)=>F.start-rt.start);let Dt=0;for(let F=1;F<Ct.length;F++){let rt=Ct[Dt],j=Ct[F],wt=rt.start+rt.count,bt=ht(j.start,w.width,4),Tt=ht(rt.start,w.width,4);j.start<=wt+1&&bt===Tt&&ht(j.start+j.count-1,w.width,4)===bt?rt.count=Math.max(rt.count,j.start+j.count-rt.start):(++Dt,Ct[Dt]=j)}Ct.length=Dt+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),ct=e.getParameter(i.UNPACK_SKIP_PIXELS),Pt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let F=0,rt=Ct.length;F<rt;F++){let j=Ct[F],wt=Math.floor(j.start/4),bt=Math.ceil(j.count/4),Tt=wt%w.width,Zt=Math.floor(wt/w.width),ye=bt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Zt),e.texSubImage2D(i.TEXTURE_2D,0,Tt,Zt,ye,Mt,q,yt,w.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt)}}function vt(N,w,q){let yt=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(yt=i.TEXTURE_3D);let ut=ve(N,w),Ct=w.source;e.bindTexture(yt,N.__webglTexture,i.TEXTURE0+q);let Dt=n.get(Ct);if(Ct.version!==Dt.__version||ut===!0){if(e.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let Mt=Le.getPrimaries(Le.workingColorSpace),te=w.colorSpace===Vi?null:Le.getPrimaries(w.colorSpace),Qt=w.colorSpace===Vi||Mt===te?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ct=R(w.image,!1,s.maxTextureSize);ct=ie(w,ct);let Pt=r.convert(w.format,w.colorSpace),F=r.convert(w.type),rt=I(w.internalFormat,Pt,F,w.normalized,w.colorSpace,w.isVideoTexture);be(yt,w);let j,wt=w.mipmaps,bt=w.isVideoTexture!==!0,Tt=Dt.__version===void 0||ut===!0,Zt=Ct.dataReady,ye=M(w,ct);if(w.isDepthTexture)rt=y(w.format===Hi,w.type),Tt&&(bt?e.texStorage2D(i.TEXTURE_2D,1,rt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,rt,ct.width,ct.height,0,Pt,F,null));else if(w.isDataTexture)if(wt.length>0){bt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ye,rt,wt[0].width,wt[0].height);for(let Mt=0,te=wt.length;Mt<te;Mt++)j=wt[Mt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,Pt,F,j.data):e.texImage2D(i.TEXTURE_2D,Mt,rt,j.width,j.height,0,Pt,F,j.data);w.generateMipmaps=!1}else bt?(Tt&&e.texStorage2D(i.TEXTURE_2D,ye,rt,ct.width,ct.height),Zt&&tt(w,ct,Pt,F)):e.texImage2D(i.TEXTURE_2D,0,rt,ct.width,ct.height,0,Pt,F,ct.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){bt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,rt,wt[0].width,wt[0].height,ct.depth);for(let Mt=0,te=wt.length;Mt<te;Mt++)if(j=wt[Mt],w.format!==ui)if(Pt!==null)if(bt){if(Zt)if(w.layerUpdates.size>0){let Qt=Rh(j.width,j.height,w.format,w.type);for(let xt of w.layerUpdates){let xe=j.data.subarray(xt*Qt/j.data.BYTES_PER_ELEMENT,(xt+1)*Qt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,xt,j.width,j.height,1,Pt,xe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,j.width,j.height,ct.depth,Pt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,rt,j.width,j.height,ct.depth,0,j.data,0,0);else de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else bt?Zt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,j.width,j.height,ct.depth,Pt,F,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,rt,j.width,j.height,ct.depth,0,Pt,F,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{bt&&Tt&&e.texStorage2D(i.TEXTURE_2D,ye,rt,wt[0].width,wt[0].height);for(let Mt=0,te=wt.length;Mt<te;Mt++)j=wt[Mt],w.format!==ui?Pt!==null?bt?Zt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,Pt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,rt,j.width,j.height,0,j.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,j.width,j.height,Pt,F,j.data):e.texImage2D(i.TEXTURE_2D,Mt,rt,j.width,j.height,0,Pt,F,j.data)}else if(w.isDataArrayTexture)if(bt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ye,rt,ct.width,ct.height,ct.depth),Zt)if(w.layerUpdates.size>0){let Mt=Rh(ct.width,ct.height,w.format,w.type);for(let te of w.layerUpdates){let Qt=ct.data.subarray(te*Mt/ct.data.BYTES_PER_ELEMENT,(te+1)*Mt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,te,ct.width,ct.height,1,Pt,F,Qt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,Pt,F,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,rt,ct.width,ct.height,ct.depth,0,Pt,F,ct.data);else if(w.isData3DTexture)bt?(Tt&&e.texStorage3D(i.TEXTURE_3D,ye,rt,ct.width,ct.height,ct.depth),Zt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,Pt,F,ct.data)):e.texImage3D(i.TEXTURE_3D,0,rt,ct.width,ct.height,ct.depth,0,Pt,F,ct.data);else if(w.isFramebufferTexture){if(Tt)if(bt)e.texStorage2D(i.TEXTURE_2D,ye,rt,ct.width,ct.height);else{let Mt=ct.width,te=ct.height;for(let Qt=0;Qt<ye;Qt++)e.texImage2D(i.TEXTURE_2D,Qt,rt,Mt,te,0,Pt,F,null),Mt>>=1,te>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),ct.parentNode!==Mt){Mt.appendChild(ct),p.add(w),Mt.onpaint=te=>{let Qt=te.changedElements;for(let xt of p)Qt.includes(xt.image)&&(xt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ct);else{let Qt=i.RGBA,xt=i.RGBA,xe=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Qt,xt,xe,ct)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(wt.length>0){if(bt&&Tt){let Mt=pe(wt[0]);e.texStorage2D(i.TEXTURE_2D,ye,rt,Mt.width,Mt.height)}for(let Mt=0,te=wt.length;Mt<te;Mt++)j=wt[Mt],bt?Zt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Pt,F,j):e.texImage2D(i.TEXTURE_2D,Mt,rt,Pt,F,j);w.generateMipmaps=!1}else if(bt){if(Tt){let Mt=pe(ct);e.texStorage2D(i.TEXTURE_2D,ye,rt,Mt.width,Mt.height)}Zt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Pt,F,ct)}else e.texImage2D(i.TEXTURE_2D,0,rt,Pt,F,ct);L(w)&&w.mipmapsAutoUpdate===!0&&A(yt),Dt.__version=Ct.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function qt(N,w,q){if(w.image.length!==6)return;let yt=ve(N,w),ut=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+q);let Ct=n.get(ut);if(ut.version!==Ct.__version||yt===!0){e.activeTexture(i.TEXTURE0+q);let Dt=Le.getPrimaries(Le.workingColorSpace),lt=w.colorSpace===Vi?null:Le.getPrimaries(w.colorSpace),ct=w.colorSpace===Vi||Dt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct);let Pt=w.isCompressedTexture||w.image[0].isCompressedTexture,F=w.image[0]&&w.image[0].isDataTexture,rt=[];for(let xt=0;xt<6;xt++)!Pt&&!F?rt[xt]=R(w.image[xt],!0,s.maxCubemapSize):rt[xt]=F?w.image[xt].image:w.image[xt],rt[xt]=ie(w,rt[xt]);let j=rt[0],wt=r.convert(w.format,w.colorSpace),bt=r.convert(w.type),Tt=I(w.internalFormat,wt,bt,w.normalized,w.colorSpace),Zt=w.isVideoTexture!==!0,ye=Ct.__version===void 0||yt===!0,Mt=ut.dataReady,te=M(w,j);be(i.TEXTURE_CUBE_MAP,w);let Qt;if(w.isDepthTexture){if(Tt=y(w.format===Hi,w.type),ye)if(Zt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,j.width,j.height);else for(let xt=0;xt<6;xt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Tt,j.width,j.height,0,wt,bt,null)}else if(Pt){Zt&&ye&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Tt,j.width,j.height);for(let xt=0;xt<6;xt++){Qt=rt[xt].mipmaps;for(let xe=0;xe<Qt.length;xe++){let We=Qt[xe];w.format!==ui?wt!==null?Zt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe,0,0,We.width,We.height,wt,We.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe,Tt,We.width,We.height,0,We.data):de("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe,0,0,We.width,We.height,wt,bt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe,Tt,We.width,We.height,0,wt,bt,We.data)}}}else{if(Qt=w.mipmaps,Zt&&ye){Qt.length>0&&te++;let xt=pe(rt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,te,Tt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(F){Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,rt[xt].width,rt[xt].height,wt,bt,rt[xt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Tt,rt[xt].width,rt[xt].height,0,wt,bt,rt[xt].data);for(let xe=0;xe<Qt.length;xe++){let $e=Qt[xe].image[xt].image;Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe+1,0,0,$e.width,$e.height,wt,bt,$e.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe+1,Tt,$e.width,$e.height,0,wt,bt,$e.data)}}else{Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,wt,bt,rt[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,Tt,wt,bt,rt[xt]);for(let xe=0;xe<Qt.length;xe++){let We=Qt[xe];Zt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe+1,0,0,wt,bt,We.image[xt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+xt,xe+1,Tt,wt,bt,We.image[xt])}}}L(w)&&w.mipmapsAutoUpdate===!0&&A(i.TEXTURE_CUBE_MAP),Ct.__version=ut.version,w.onUpdate&&w.onUpdate(w)}N.__version=w.version}function Ft(N,w,q,yt,ut,Ct){let Dt=r.convert(q.format,q.colorSpace),lt=r.convert(q.type),ct=I(q.internalFormat,Dt,lt,q.normalized,q.colorSpace),Pt=n.get(w),F=n.get(q);if(F.__renderTarget=w,!Pt.__hasExternalTextures){let rt=Math.max(1,w.width>>Ct),j=Math.max(1,w.height>>Ct);ut===i.TEXTURE_3D||ut===i.TEXTURE_2D_ARRAY?e.texImage3D(ut,Ct,ct,rt,j,w.depth,0,Dt,lt,null):e.texImage2D(ut,Ct,ct,rt,j,0,Dt,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,ut,F.__webglTexture,0,ke(w)):(ut===i.TEXTURE_2D||ut>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,ut,F.__webglTexture,Ct),e.bindFramebuffer(i.FRAMEBUFFER,null)}function fe(N,w,q){if(i.bindRenderbuffer(i.RENDERBUFFER,N),w.depthBuffer){let yt=w.depthTexture,ut=yt&&yt.isDepthTexture?yt.type:null,Ct=y(w.stencilBuffer,ut),Dt=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(w),Ct,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(w),Ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ct,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,N)}else{let yt=w.textures;for(let ut=0;ut<yt.length;ut++){let Ct=yt[ut],Dt=r.convert(Ct.format,Ct.colorSpace),lt=r.convert(Ct.type),ct=I(Ct.internalFormat,Dt,lt,Ct.normalized,Ct.colorSpace);Lt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ke(w),ct,w.width,w.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,ke(w),ct,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ct,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Kt(N,w,q){let yt=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ut=n.get(w.depthTexture);ut.__renderTarget=w;let Ct=yt?w.depthTexture.image[0]:w.depthTexture.image;(!ut.__webglTexture||Ct.width!==w.width||Ct.height!==w.height)&&(Ct.width=w.width,Ct.height=w.height,w.depthTexture.needsUpdate=!0),yt?kt(w.depthTexture,0):Ot(w.depthTexture,0);let Dt=ut.__webglTexture,lt=ke(w),ct=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Pt=w.depthTexture.format===Hi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===Bi)Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Dt,0);else if(w.depthTexture.format===Hi)Lt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Pt,ct,Dt,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Pt,ct,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Te(N){let w=n.get(N),q=N.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==N.depthTexture){let yt=N.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),yt){let ut=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,yt.removeEventListener("dispose",ut)};yt.addEventListener("dispose",ut),w.__depthDisposeCallback=ut}w.__boundDepthTexture=yt}if(N.depthTexture&&!w.__autoAllocateDepthBuffer)if(q)for(let yt=0;yt<6;yt++)Kt(w.__webglFramebuffer[yt],N,yt);else N.texture.mipmaps.length>0?Kt(w.__webglFramebuffer[0],N,0):Kt(w.__webglFramebuffer,N,0);else if(q){w.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[yt]),w.__webglDepthbuffer[yt]===void 0)w.__webglDepthbuffer[yt]=i.createRenderbuffer(),fe(w.__webglDepthbuffer[yt],N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Ct)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),fe(w.__webglDepthbuffer,N,!1);else{let ut=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ct=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ct),i.framebufferRenderbuffer(i.FRAMEBUFFER,ut,i.RENDERBUFFER,Ct)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(N,w,q){let yt=n.get(N);w!==void 0&&Ft(yt.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Te(N)}function De(N){let w=N.texture,q=n.get(N),yt=n.get(w);N.addEventListener("dispose",X),D(N);let ut=N.textures,Ct=N.isWebGLCubeRenderTarget===!0,Dt=ut.length>1;if(Dt||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=w.version,a.memory.textures++),Ct){q.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0){q.__webglFramebuffer[lt]=[];for(let ct=0;ct<w.mipmaps.length;ct++)q.__webglFramebuffer[lt][ct]=i.createFramebuffer()}else q.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(w.mipmaps.length>0){q.__webglFramebuffer=[];for(let lt=0;lt<w.mipmaps.length;lt++)q.__webglFramebuffer[lt]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=n.get(ut[lt]);Pt.__webglTexture===void 0&&(Pt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Lt(N)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let lt=0;lt<ut.length;lt++){let ct=ut[lt];q.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[lt]);let Pt=r.convert(ct.format,ct.colorSpace),F=r.convert(ct.type),rt=I(ct.internalFormat,Pt,F,ct.normalized,ct.colorSpace,N.isXRRenderTarget===!0),j=ke(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,rt,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,q.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),fe(q.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ct){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),be(i.TEXTURE_CUBE_MAP,w);for(let lt=0;lt<6;lt++)if(w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)Ft(q.__webglFramebuffer[lt][ct],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,ct);else Ft(q.__webglFramebuffer[lt],N,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);L(w)?A(i.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let lt=0,ct=ut.length;lt<ct;lt++){let Pt=ut[lt],F=n.get(Pt),rt=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(rt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,F.__webglTexture),be(rt,Pt),Ft(q.__webglFramebuffer,N,Pt,i.COLOR_ATTACHMENT0+lt,rt,0),L(Pt)&&A(rt)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(lt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,yt.__webglTexture),be(lt,w),w.mipmaps.length>0)for(let ct=0;ct<w.mipmaps.length;ct++)Ft(q.__webglFramebuffer[ct],N,w,i.COLOR_ATTACHMENT0,lt,ct);else Ft(q.__webglFramebuffer,N,w,i.COLOR_ATTACHMENT0,lt,0);L(w)?A(lt):w.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Te(N)}function G(N){let w=N.textures;for(let q=0,yt=w.length;q<yt;q++){let ut=w[q];if(L(ut)&&ut.mipmapsAutoUpdate===!0){let Ct=m(N),Dt=n.get(ut).__webglTexture;e.bindTexture(Ct,Dt),A(Ct),e.unbindTexture()}}}let je=[];function Ee(N){if(N.samples>0){if(Lt(N)===!1){let w=N.textures,q=N.width,yt=N.height,ut=i.COLOR_BUFFER_BIT,Ct=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(N),lt=w.length>1;if(lt)for(let Pt=0;Pt<w.length;Pt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Pt=0;Pt<w.length;Pt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ut|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ut|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let F=n.get(w[Pt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,q,yt,0,0,q,yt,ut,i.NEAREST),l===!0&&(je.length=0,je.push(i.COLOR_ATTACHMENT0+Pt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&je.push(Ct),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,je))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Pt=0;Pt<w.length;Pt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Pt]);let F=n.get(w[Pt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Pt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let w=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ke(N){return Math.min(s.maxSamples,N.samples)}function Lt(N){let w=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function Je(N){let w=a.render.frame;d.get(N)!==w&&(d.set(N,w),N.update())}function ie(N,w){let q=N.colorSpace,yt=N.format,ut=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==Zr&&q!==Vi&&(Le.getTransfer(q)===He?(yt!==ui||ut!==On)&&de("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ue("WebGLTextures: Unsupported texture color space:",q)),w}function pe(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=Jt,this.resetTextureUnits=ot,this.getTextureUnits=mt,this.setTextureUnits=Xt,this.setTexture2D=Ot,this.setTexture2DArray=Wt,this.setTexture3D=ne,this.setTextureCube=kt,this.rebindTextures=Ce,this.setupRenderTarget=De,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=Ft,this.useMultisampledRTT=Lt,this.dispose=Y}function I_(i,t){function e(n,s=Vi){let r,a=Le.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===fh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Er)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===xh)return i.ALPHA;if(n===_h)return i.RGB;if(n===ui)return i.RGBA;if(n===Bi)return i.DEPTH_COMPONENT;if(n===Hi)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===as)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Ia||n===Pa||n===La||n===Na)if(a===He)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ia)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ia)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===La)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Na)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xl||n===_l||n===vl||n===yl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===_l)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===Sl||n===bl||n===El||n===wl||n===Da||n===Tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===Sl)return a===He?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===El)return r.COMPRESSED_R11_EAC;if(n===wl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Da)return r.COMPRESSED_RG11_EAC;if(n===Tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Nl||n===Dl||n===Ul||n===Fl||n===Ol||n===Bl||n===zl||n===kl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Al)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Rl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Il)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ll)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Nl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Dl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ul)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Fl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ol)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Bl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===kl)return a===He?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Gl||n===Hl||n===Vl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Gl)return a===He?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Wl||n===ql||n===Ua||n===Xl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Wl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ql)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ua)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Xl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===As?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var P_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,L_=`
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

}`,Hh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ca(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Mi({vertexShader:P_,fragmentShader:L_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Re(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vh=class extends gi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,d=null,p=null,u=null,f=null,x=null,T=typeof XRWebGLBinding<"u",_=new Hh,g={},R=e.getContextAttributes(),L=null,A=null,m=[],I=[],y=new Et,M=null,D=null,C=new Rn;C.viewport=new Qe;let H=new Rn;H.viewport=new Qe;let X=[C,H],et=new sl,B=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(st){let Ot=m[st];return Ot===void 0&&(Ot=new cr,m[st]=Ot),Ot.getTargetRaySpace()},this.getControllerGrip=function(st){let Ot=m[st];return Ot===void 0&&(Ot=new cr,m[st]=Ot),Ot.getGripSpace()},this.getHand=function(st){let Ot=m[st];return Ot===void 0&&(Ot=new cr,m[st]=Ot),Ot.getHandSpace()};function it(st){let Ot=I.indexOf(st.inputSource);if(Ot===-1)return;let Wt=m[Ot];Wt!==void 0&&(Wt.update(st.inputSource,st.frame,c||a),Wt.dispatchEvent({type:st.type,data:st.inputSource}))}function Q(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",_t);for(let st=0;st<m.length;st++){let Ot=I[st];Ot!==null&&(I[st]=null,m[st].disconnect(Ot))}B=null,Y=null,_.reset();for(let st in g)delete g[st];if(t.setRenderTarget(L),f=null,u=null,p=null,s=null,A=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),D!==null){let st=D.camera;st.fov=D.fov,st.zoom=D.zoom,st.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(st){r=st,n.isPresenting===!0&&de("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(st){o=st,n.isPresenting===!0&&de("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(st){c=st},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return p===null&&T&&(p=new XRWebGLBinding(s,e)),p},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(st){if(s=st,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",_t),R.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),T&&"createProjectionLayer"in XRWebGLBinding.prototype){let Wt=null,ne=null,kt=null;R.depth&&(kt=R.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Wt=R.stencil?Hi:Bi,ne=R.stencil?As:ci);let se={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};p=this.getBinding(),u=p.createProjectionLayer(se),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),A=new Gn(u.textureWidth,u.textureHeight,{format:ui,type:On,depthTexture:new ki(u.textureWidth,u.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Wt),stencilBuffer:R.stencil,colorSpace:t.outputColorSpace,samples:R.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Wt={antialias:R.antialias,alpha:!0,depth:R.depth,stencil:R.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),A=new Gn(f.framebufferWidth,f.framebufferHeight,{format:ui,type:On,colorSpace:t.outputColorSpace,stencilBuffer:R.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function _t(st){for(let Ot=0;Ot<st.removed.length;Ot++){let Wt=st.removed[Ot],ne=I.indexOf(Wt);ne>=0&&(I[ne]=null,m[ne].disconnect(Wt))}for(let Ot=0;Ot<st.added.length;Ot++){let Wt=st.added[Ot],ne=I.indexOf(Wt);if(ne===-1){for(let se=0;se<m.length;se++)if(se>=I.length){I.push(Wt),ne=se;break}else if(I[se]===null){I[se]=Wt,ne=se;break}if(ne===-1)break}let kt=m[ne];kt&&kt.connect(Wt)}}function nt(st,Ot){Ot===null?st.matrixWorld.copy(st.matrix):st.matrixWorld.multiplyMatrices(Ot.matrixWorld,st.matrix),st.matrixWorldInverse.copy(st.matrixWorld).invert()}this.updateCamera=function(st){if(s===null)return;let Ot=st.near,Wt=st.far;_.texture!==null&&(_.depthNear>0&&(Ot=_.depthNear),_.depthFar>0&&(Wt=_.depthFar)),et.near=H.near=C.near=Ot,et.far=H.far=C.far=Wt,(B!==et.near||Y!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),B=et.near,Y=et.far),et.layers.mask=st.layers.mask|6,C.layers.mask=et.layers.mask&-5,H.layers.mask=et.layers.mask&-3;let ne=st.parent,kt=et.cameras;nt(et,ne);for(let se=0;se<kt.length;se++)nt(kt[se],ne);et.projectionMatrix.copy(C.projectionMatrix),et.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&st.isPerspectiveCamera&&(D={camera:st,fov:st.fov,zoom:st.zoom}),ot(st,et,ne)};function ot(st,Ot,Wt){Wt===null?st.matrix.copy(Ot.matrixWorld):(st.matrix.copy(Wt.matrixWorld),st.matrix.invert(),st.matrix.multiply(Ot.matrixWorld)),st.matrix.decompose(st.position,st.quaternion,st.scale),st.updateMatrixWorld(!0),st.projectionMatrix.copy(Ot.projectionMatrix),st.projectionMatrixInverse.copy(Ot.projectionMatrixInverse),st.isPerspectiveCamera&&(st.fov=Oo*2*Math.atan(1/st.projectionMatrix.elements[5]),st.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(st){l=st,u!==null&&(u.fixedFoveation=st),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=st)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(et)},this.getCameraTexture=function(st){return g[st]};let mt=null;function Xt(st,Ot){if(d=Ot.getViewerPose(c||a),x=Ot,d!==null){let Wt=d.views;f!==null&&(t.setRenderTargetFramebuffer(A,f.framebuffer),t.setRenderTarget(A));let ne=!1;Wt.length!==et.cameras.length&&(et.cameras.length=0,ne=!0);for(let ae=0;ae<Wt.length;ae++){let be=Wt[ae],ve=null;if(f!==null)ve=f.getViewport(be);else{let tt=p.getViewSubImage(u,be);ve=tt.viewport,ae===0&&(t.setRenderTargetTextures(A,tt.colorTexture,tt.depthStencilTexture),t.setRenderTarget(A))}let ht=X[ae];ht===void 0&&(ht=new Rn,ht.layers.enable(ae),ht.viewport=new Qe,X[ae]=ht),ht.matrix.fromArray(be.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(be.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ve.x,ve.y,ve.width,ve.height),ae===0&&(et.matrix.copy(ht.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),ne===!0&&et.cameras.push(ht)}let kt=s.enabledFeatures;if(kt&&kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&T){p=n.getBinding();let ae=p.getDepthInformation(Wt[0]);ae&&ae.isValid&&ae.texture&&_.init(ae,s.renderState)}if(kt&&kt.includes("camera-access")&&T){t.state.unbindTexture(),p=n.getBinding();for(let ae=0;ae<Wt.length;ae++){let be=Wt[ae].camera;if(be){let ve=g[be];ve||(ve=new ca,g[be]=ve);let ht=p.getCameraImage(be);ve.sourceTexture=ht}}}}for(let Wt=0;Wt<m.length;Wt++){let ne=I[Wt],kt=m[Wt];ne!==null&&kt!==void 0&&kt.update(ne,Ot,c||a)}mt&&mt(st,Ot),Ot.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Ot}),x=null}let Jt=new af;Jt.setAnimationLoop(Xt),this.setAnimationLoop=function(st){mt=st},this.dispose=function(){}}},N_=new Oe,gf=new ge;gf.set(-1,0,0,0,1,0,0,0,1);function D_(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,wh(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,R,L,A){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),p(_,g)):g.isMeshPhongMaterial?(r(_,g),d(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),u(_,g),g.isMeshPhysicalMaterial&&f(_,g,A)):g.isMeshMatcapMaterial?(r(_,g),x(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),T(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,R,L):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===wn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===wn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let R=t.get(g),L=R.envMap,A=R.envMapRotation;L&&(_.envMap.value=L,_.envMapRotation.value.setFromMatrix4(N_.makeRotationFromEuler(A)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(gf),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,R,L){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*R,_.scale.value=L*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function d(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function p(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function u(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function f(_,g,R){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===wn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=R.texture,_.transmissionSamplerSize.value.set(R.width,R.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,g){g.matcap&&(_.matcap.value=g.matcap)}function T(_,g){let R=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(R.matrixWorld),_.nearDistance.value=R.shadow.camera.near,_.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={};function a(R,L){let A=L.program;n.uniformBlockBinding(R,A,s[R.id])}function o(R,L){let A=s[R.id];A===void 0&&(x(R),A=l(R),s[R.id]=A,R.addEventListener("dispose",_));let m=L.program;n.updateUBOMapping(R,m);let I=t.render.frame;r[R.id]!==I&&(c(R),r[R.id]=I)}function l(R){let L=i.createBuffer(),A=R.__size,m=R.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,A,m),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(R){let L=s[R.id],A=R.uniforms,m=R.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let I=0,y=A.length;I<y;I++){let M=A[I];if(Array.isArray(M))for(let D=0,C=M.length;D<C;D++)d(M[D],I,D,m);else d(M,I,0,m)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(R,L,A,m){if(u(R,L,A,m)===!0){let I=R.__offset,y=R.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let C=y[D],H=T(C,!0);p(C,R.__data,M),M+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else p(y,R.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}function p(R,L,A){typeof R=="number"||typeof R=="boolean"?L[A]=R:R.isMatrix3?(L[A]=R.elements[0],L[A+1]=R.elements[1],L[A+2]=R.elements[2],L[A+3]=0,L[A+4]=R.elements[3],L[A+5]=R.elements[4],L[A+6]=R.elements[5],L[A+7]=0,L[A+8]=R.elements[6],L[A+9]=R.elements[7],L[A+10]=R.elements[8],L[A+11]=0):ArrayBuffer.isView(R)?L.set(R.subarray(0,L.length-A),A):R.toArray(L,A)}function u(R,L,A,m){let I=R.value,y=L+"_"+A;if(Array.isArray(I)){m[y]===void 0&&(m[y]=[]);let M=m[y],D=!1;for(let C=0;C<I.length;C++)f(I[C],M,C)===!0&&(D=!0);return D}return f(I,m,y)}function f(R,L,A){if(L[A]===void 0)return typeof R=="number"||typeof R=="boolean"?L[A]=R:ArrayBuffer.isView(R)?L[A]=R.slice():L[A]=R.clone(),!0;{let m=L[A];if(typeof R=="number"||typeof R=="boolean"){if(m!==R)return L[A]=R,!0}else{if(ArrayBuffer.isView(R))return!0;if(m.equals(R)===!1)return m.copy(R),!0}}return!1}function x(R){let L=R.uniforms,A=0,m=16;for(let y=0,M=L.length;y<M;y++){let D=Array.isArray(L[y])?L[y]:[L[y]];for(let C=0,H=D.length;C<H;C++){let X=D[C],et=Array.isArray(X.value)?X.value:[X.value],B=Array.isArray(L[y])||Array.isArray(X.value),Y=A;for(let Q=0,_t=et.length;Q<_t;Q++){let nt=et[Q],ot=T(nt,B),mt=A%m,Xt=mt%ot.boundary,Jt=mt+Xt;A+=Xt,Jt!==0&&m-Jt<ot.storage&&(A+=m-Jt),Q===0&&(Y=A),A+=ot.storage}let it=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new it((A-Y)/Float32Array.BYTES_PER_ELEMENT),X.__offset=Y}}let I=A%m;return I>0&&(A+=m-I),R.__size=A,R.__cache={},this}function T(R,L){let A={boundary:0,storage:0};return typeof R=="number"||typeof R=="boolean"?(A.boundary=4,A.storage=4):R.isVector2?(A.boundary=8,A.storage=8):R.isVector3||R.isColor?(A.boundary=16,A.storage=12):R.isVector4?(A.boundary=16,A.storage=16):R.isMatrix3?(A.boundary=16,A.storage=48):R.isMatrix4?(A.boundary=16,A.storage=64):R.isTexture?de("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(R)?(A.boundary=16,A.storage=R.byteLength):de("WebGLRenderer: Unsupported uniform value type.",R),L===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function _(R){let L=R.target;L.removeEventListener("dispose",_),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function g(){for(let R in s)i.deleteBuffer(s[R]);s={},r={}}return{bind:a,update:o,dispose:g}}var F_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function O_(){return Ei===null&&(Ei=new ra(F_,16,16,as,hi),Ei.name="DFG_LUT",Ei.minFilter=Un,Ei.magFilter=Un,Ei.wrapS=mi,Ei.wrapT=mi,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Jl=class{constructor(t={}){let{canvas:e=Sd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:u=!1,outputBufferType:f=On}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let T=f,_=new Set([gl,ml,pl]),g=new Set([On,ci,Er,As,ul,dl]),R=new Uint32Array(4),L=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[]},m=null,I=null,y=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,H=!1,X=null,et=null,B=null,Y=null;this._outputColorSpace=_n;let it=0,Q=0,_t=null,nt=-1,ot=null,mt=new Qe,Xt=new Qe,Jt=null,st=new _e(0),Ot=0,Wt=e.width,ne=e.height,kt=1,se=null,qe=null,ae=new Qe(0,0,Wt,ne),be=new Qe(0,0,Wt,ne),ve=!1,ht=new ji,tt=new Go,vt=!1,qt=!1,Ft=new Oe,fe=new k,Kt=new Qe,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function De(){return _t===null?kt:1}let G=n;function je(S,U){return e.getContext(S,U)}let Ee,ke,Lt,Je,ie,pe,N,w,q,yt,ut,Ct,Dt,lt,ct,Pt,F,rt,j,wt,bt,Tt,Zt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:p};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",te,!1),e.addEventListener("webglcontextrestored",Qt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let U="webgl2";if(G=je(U,S),G===null)throw je(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ye()}catch(S){throw e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),ue("WebGLRenderer: "+S.message),S}function ye(){Ee=new $g(G),Ee.init(),bt=new I_(G,Ee),ke=new Og(G,Ee,t,bt),Lt=new R_(G,Ee),ke.reversedDepthBuffer&&u&&Lt.buffers.depth.setReversed(!0),et=G.createFramebuffer(),B=G.createFramebuffer(),Y=G.createFramebuffer(),Je=new Kg(G),ie=new p_,pe=new C_(G,Ee,Lt,ie,ke,bt,Je),N=new Yg(C),w=new jp(G),Tt=new Ug(G,w),q=new Zg(G,w,Je,Tt),yt=new jg(G,q,w,Tt,Je),rt=new Qg(G,ke,pe),ct=new Bg(ie),ut=new f_(C,N,Ee,ke,Tt,ct),Ct=new D_(C,ie),Dt=new g_,lt=new S_(Ee),F=new Dg(C,N,Lt,yt,x,l),Pt=new A_(C,yt,ke),Zt=new U_(G,Je,ke,Lt),j=new Fg(G,Ee,Je),wt=new Jg(G,Ee,Je),Je.programs=ut.programs,C.capabilities=ke,C.extensions=Ee,C.properties=ie,C.renderLists=Dt,C.shadowMap=Pt,C.state=Lt,C.info=Je}T!==On&&(D=new ex(T,e.width,e.height,o,s,r));let Mt=new Vh(C,G);this.xr=Mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let S=Ee.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Ee.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return kt},this.setPixelRatio=function(S){S!==void 0&&(kt=S,this.setSize(Wt,ne,!1))},this.getSize=function(S){return S.set(Wt,ne)},this.setSize=function(S,U,Z=!0){if(Mt.isPresenting){de("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=S,ne=U,e.width=Math.floor(S*kt),e.height=Math.floor(U*kt),Z===!0&&(e.style.width=S+"px",e.style.height=U+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(Wt*kt,ne*kt).floor()},this.setDrawingBufferSize=function(S,U,Z){Wt=S,ne=U,kt=Z,e.width=Math.floor(S*Z),e.height=Math.floor(U*Z),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(T===On){ue("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){de("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(mt)},this.getViewport=function(S){return S.copy(ae)},this.setViewport=function(S,U,Z,V){S.isVector4?ae.set(S.x,S.y,S.z,S.w):ae.set(S,U,Z,V),Lt.viewport(mt.copy(ae).multiplyScalar(De()).round())},this.getScissor=function(S){return S.copy(be)},this.setScissor=function(S,U,Z,V){S.isVector4?be.set(S.x,S.y,S.z,S.w):be.set(S,U,Z,V),Lt.scissor(Xt.copy(be).multiplyScalar(De()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(S){Lt.setScissorTest(ve=S)},this.setOpaqueSort=function(S){se=S},this.setTransparentSort=function(S){qe=S},this.getClearColor=function(S){return S.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Z=!0){let V=0;if(S){let J=!1;if(_t!==null){let pt=_t.texture.format;J=_.has(pt)}if(J){let pt=_t.texture.type,Yt=g.has(pt),It=F.getClearColor(),Nt=F.getClearAlpha(),Ut=It.r,ce=It.g,oe=It.b;Yt?(R[0]=Ut,R[1]=ce,R[2]=oe,R[3]=Nt,G.clearBufferuiv(G.COLOR,0,R)):(L[0]=Ut,L[1]=ce,L[2]=oe,L[3]=Nt,G.clearBufferiv(G.COLOR,0,L))}else V|=G.COLOR_BUFFER_BIT}U&&(V|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(V|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&G.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),X=S},this.dispose=function(){e.removeEventListener("webglcontextlost",te,!1),e.removeEventListener("webglcontextrestored",Qt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),F.dispose(),Dt.dispose(),lt.dispose(),pe.dispose(),ie.dispose(),N.dispose(),yt.dispose(),q.dispose(),Tt.dispose(),Zt.dispose(),ut.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Is),Mt.removeEventListener("sessionend",Pn),Wn.stop()};function te(S){S.preventDefault(),Qr("WebGLRenderer: Context Lost."),H=!0}function Qt(){Qr("WebGLRenderer: Context Restored."),H=!1;let S=Je.autoReset,U=Pt.enabled,Z=Pt.autoUpdate,V=Pt.needsUpdate,J=Pt.type;ye(),Je.autoReset=S,Pt.enabled=U,Pt.autoUpdate=Z,Pt.needsUpdate=V,Pt.type=J}function xt(S){ue("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function xe(S){let U=S.target;U.removeEventListener("dispose",xe),We(U)}function We(S){$e(S),ie.remove(S)}function $e(S){let U=ie.get(S).programs;U!==void 0&&(U.forEach(function(Z){ut.releaseProgram(Z)}),S.isShaderMaterial&&ut.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Z,V,J,pt){U===null&&(U=Te);let Yt=J.isMesh&&J.matrixWorld.determinantAffine()<0,It=en(S,U,Z,V,J);Lt.setMaterial(V,Yt);let Nt=Z.index,Ut=1;if(V.wireframe===!0){if(Nt=q.getWireframeAttribute(Z),Nt===void 0)return;Ut=2}let ce=Z.drawRange,oe=Z.attributes.position,zt=ce.start*Ut,Ae=(ce.start+ce.count)*Ut;pt!==null&&(zt=Math.max(zt,pt.start*Ut),Ae=Math.min(Ae,(pt.start+pt.count)*Ut)),Nt!==null?(zt=Math.max(zt,0),Ae=Math.min(Ae,Nt.count)):oe!=null&&(zt=Math.max(zt,0),Ae=Math.min(Ae,oe.count));let rn=Ae-zt;if(rn<0||rn===1/0)return;Tt.setup(J,V,It,Z,Nt);let ze,Me=j;if(Nt!==null&&(ze=w.get(Nt),Me=wt,Me.setIndex(ze)),J.isMesh)V.wireframe===!0?(Lt.setLineWidth(V.wireframeLinewidth*De()),Me.setMode(G.LINES)):Me.setMode(G.TRIANGLES);else if(J.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),Lt.setLineWidth(Ve*De()),J.isLineSegments?Me.setMode(G.LINES):J.isLineLoop?Me.setMode(G.LINE_LOOP):Me.setMode(G.LINE_STRIP)}else J.isPoints?Me.setMode(G.POINTS):J.isSprite&&Me.setMode(G.TRIANGLES);if(J.isBatchedMesh)if(Ee.get("WEBGL_multi_draw"))Me.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Ve=J._multiDrawStarts,$t=J._multiDrawCounts,dn=J._multiDrawCount,Ne=Nt?w.get(Nt).bytesPerElement:1,Ln=ie.get(V).currentProgram.getUniforms();for(let fn=0;fn<dn;fn++)Ln.setValue(G,"_gl_DrawID",fn),Me.render(Ve[fn]/Ne,$t[fn])}else if(J.isInstancedMesh)Me.renderInstances(zt,rn,J.count);else if(Z.isInstancedBufferGeometry){let Ve=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,$t=Math.min(Z.instanceCount,Ve);Me.renderInstances(zt,rn,$t)}else Me.render(zt,rn)};function tn(S,U,Z,V){X!==null&&S.isNodeMaterial&&X.setObject(V,S),vt===!0&&ct.setState(S,Z,!1),S.transparent===!0&&S.side===Si&&S.forceSinglePass===!1?(S.side=wn,S.needsUpdate=!0,ls(S,U,V),S.side=rs,S.needsUpdate=!0,ls(S,U,V),S.side=Si):ls(S,U,V)}this.compile=function(S,U,Z=null){Z===null&&(Z=S),X!==null&&X.renderStart(S,U,Z),I=lt.get(Z),I.init(U),M.push(I),Z.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(I.pushLight(J),J.castShadow&&I.pushShadow(J))}),S!==Z&&S.traverseVisible(function(J){J.isLight&&J.layers.test(U.layers)&&(I.pushLight(J),J.castShadow&&I.pushShadow(J))}),I.setupLights(),X!==null&&X.updateLights(I.state.lightsArray),qt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,qt),vt===!0&&ct.setGlobalState(this.clippingPlanes,U),X!==null&&Pt.render(I.state.shadowsArray,Z,U);let V=new Set;return S.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let pt=J.material;if(pt)if(Array.isArray(pt))for(let Yt=0;Yt<pt.length;Yt++){let It=pt[Yt];tn(It,Z,U,J),V.add(It)}else tn(pt,Z,U,J),V.add(pt)}),I=M.pop(),X!==null&&X.renderEnd(),V},this.compileAsync=function(S,U,Z=null){let V=this.compile(S,U,Z);return new Promise(J=>{function pt(){if(V.forEach(function(Yt){let Nt=ie.get(Yt).currentProgram;(Nt===void 0||Nt.isReady())&&V.delete(Yt)}),V.size===0){J(S);return}setTimeout(pt,10)}Ee.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let sn=null;function Va(S){sn&&sn(S)}function Is(){Wn.stop()}function Pn(){Wn.start()}let Wn=new af;Wn.setAnimationLoop(Va),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(S){sn=S,Mt.setAnimationLoop(S),S===null?Wn.stop():Wn.start()},Mt.addEventListener("sessionstart",Is),Mt.addEventListener("sessionend",Pn),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){ue("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(S,U);let Z=Mt.enabled===!0&&Mt.isPresenting===!0,V=D!==null&&(_t===null||Z)&&D.begin(C,_t);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(U),U=Mt.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,U,_t),I=lt.get(S,M.length),I.init(U),I.state.textureUnits=pe.getTextureUnits(),M.push(I),Ft.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?tt.setFromArrayCamera(U):ht.setFromProjectionMatrix(Ft,Jn,U.reversedDepth),qt=this.localClippingEnabled,vt=ct.init(this.clippingPlanes,qt),m=Dt.get(S,y.length),m.init(),y.push(m),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let Yt=C.xr.getDepthSensingMesh();Yt!==null&&Wi(Yt,U,-1/0,C.sortObjects)}Wi(S,U,0,C.sortObjects),m.finish(),X!==null&&X.updateLights(I.state.lightsArray),C.sortObjects===!0&&m.sort(se,qe),Ce=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,Ce&&F.addToRenderList(m,S),this.info.autoReset===!0&&this.info.reset(),vt===!0&&ct.beginShadows();let J=I.state.shadowsArray;if(Pt.render(J,S,U),vt===!0&&ct.endShadows(),(V&&D.hasRenderPass())===!1){let Yt=m.opaque,It=m.transmissive;if(I.setupLights(),U.isArrayCamera){let Nt=U.cameras;if(It.length>0)for(let Ut=0,ce=Nt.length;Ut<ce;Ut++){let oe=Nt[Ut];qa(Yt,It,S,oe)}Ce&&F.render(S);for(let Ut=0,ce=Nt.length;Ut<ce;Ut++){let oe=Nt[Ut];Wa(m,S,oe,oe.viewport)}}else It.length>0&&qa(Yt,It,S,U),Ce&&F.render(S),Wa(m,S,U)}_t!==null&&Q===0&&(pe.updateMultisampleRenderTarget(_t),pe.updateRenderTargetMipmap(_t)),V&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,U),Tt.resetDefaultState(),nt=-1,ot=null,M.pop(),M.length>0?(I=M[M.length-1],pe.setTextureUnits(I.state.textureUnits),vt===!0&&ct.setGlobalState(C.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,X!==null&&X.renderEnd()};function Wi(S,U,Z,V){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Z=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)I.pushLight(S),S.castShadow&&I.pushShadow(S);else if(S.isSprite){let Yt=U.isArrayCamera?tt:ht;if(!S.frustumCulled||S.intersectsFrustum(Yt)){V&&Kt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Ft);let It=yt.update(S),Nt=S.material;Nt.visible&&m.push(S,It,Nt,Z,Kt.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){let Yt=U.isArrayCamera?tt:ht;if(!S.frustumCulled||S.intersectsFrustum(Yt)){let It=yt.update(S),Nt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Kt.copy(S.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),Kt.copy(It.boundingSphere.center)),Kt.applyMatrix4(S.matrixWorld).applyMatrix4(Ft)),Array.isArray(Nt)){let Ut=It.groups;for(let ce=0,oe=Ut.length;ce<oe;ce++){let zt=Ut[ce],Ae=Nt[zt.materialIndex];Ae&&Ae.visible&&m.push(S,It,Ae,Z,Kt.z,zt,U)}}else Nt.visible&&m.push(S,It,Nt,Z,Kt.z,null,U)}}}let pt=S.children;for(let Yt=0,It=pt.length;Yt<It;Yt++)Wi(pt[Yt],U,Z,V)}function Wa(S,U,Z,V){let{opaque:J,transmissive:pt,transparent:Yt}=S;I.setupLightsView(Z),vt===!0&&ct.setGlobalState(C.clippingPlanes,Z),V&&Lt.viewport(mt.copy(V)),J.length>0&&Ps(J,U,Z),pt.length>0&&Ps(pt,U,Z),Yt.length>0&&Ps(Yt,U,Z),Lt.buffers.depth.setTest(!0),Lt.buffers.depth.setMask(!0),Lt.buffers.color.setMask(!0),Lt.setPolygonOffset(!1)}function qa(S,U,Z,V){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[V.id]===void 0){let zt=Ee.has("EXT_color_buffer_half_float")||Ee.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[V.id]=new Gn(1,1,{generateMipmaps:!0,type:zt?hi:On,minFilter:Gi,samples:Math.max(4,ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Le.workingColorSpace})}let pt=I.state.transmissionRenderTarget[V.id],Yt=V.viewport||mt;pt.setSize(Yt.z*C.transmissionResolutionScale,Yt.w*C.transmissionResolutionScale);let It=C.getRenderTarget(),Nt=C.getActiveCubeFace(),Ut=C.getActiveMipmapLevel();C.setRenderTarget(pt),C.getClearColor(st),Ot=C.getClearAlpha(),Ot<1&&C.setClearColor(16777215,.5),C.clear(),Ce&&F.render(Z);let ce=C.toneMapping;C.toneMapping=bi;let oe=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),I.setupLightsView(V),vt===!0&&ct.setGlobalState(C.clippingPlanes,V),Ps(S,Z,V),pe.updateMultisampleRenderTarget(pt),pe.updateRenderTargetMipmap(pt),Ee.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Ae=0,rn=U.length;Ae<rn;Ae++){let ze=U[Ae],{object:Me,geometry:Ve,material:$t,group:dn}=ze;if($t.side===Si&&Me.layers.test(V.layers)){let Ne=$t.side;$t.side=wn,$t.needsUpdate=!0,Ls(Me,Z,V,Ve,$t,dn),$t.side=Ne,$t.needsUpdate=!0,zt=!0}}zt===!0&&(pe.updateMultisampleRenderTarget(pt),pe.updateRenderTargetMipmap(pt))}C.setRenderTarget(It,Nt,Ut),C.setClearColor(st,Ot),oe!==void 0&&(V.viewport=oe),C.toneMapping=ce}function Ps(S,U,Z){let V=U.isScene===!0?U.overrideMaterial:null;for(let J=0,pt=S.length;J<pt;J++){let Yt=S[J],{object:It,geometry:Nt,group:Ut}=Yt,ce=Yt.material;ce.allowOverride===!0&&V!==null&&(ce=V),It.layers.test(Z.layers)&&Ls(It,U,Z,Nt,ce,Ut)}}function Ls(S,U,Z,V,J,pt){X!==null&&J.isNodeMaterial&&X.setObject(S,J),S.onBeforeRender(C,U,Z,V,J,pt),S.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),J.onBeforeRender(C,U,Z,V,S,pt),J.transparent===!0&&J.side===Si&&J.forceSinglePass===!1?(J.side=wn,J.needsUpdate=!0,C.renderBufferDirect(Z,U,V,J,S,pt),J.side=rs,J.needsUpdate=!0,C.renderBufferDirect(Z,U,V,J,S,pt),J.side=Si):C.renderBufferDirect(Z,U,V,J,S,pt),S.onAfterRender(C,U,Z,V,J,pt)}function di(S){let U=0;for(let Z of S)Z.texture!==null&&U++;return U}function ls(S,U,Z){U.isScene!==!0&&(U=Te);let V=ie.get(S),J=I.state.lights,pt=I.state.shadowsArray,Yt=J.state.version,It=ut.getParameters(S,J.state,pt,U,Z,I.state.lightProbeGridArray),Nt=ut.getProgramCacheKey(It),Ut=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,V.fog=U.fog;let ce=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=N.get(S.envMap||V.environment,ce),V.envMapRotation=V.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Ut===void 0&&(S.addEventListener("dispose",xe),Ut=new Map,V.programs=Ut,V.programVariants=new Map);let oe=Ut.get(Nt);if(oe!==void 0){if(V.currentProgram===oe&&V.lightsStateVersion===Yt)return Xa(S,It),oe}else It.uniforms=ut.getUniforms(S),X!==null&&S.isNodeMaterial&&X.build(S,Z,It),S.onBeforeCompile(It,C),oe=ut.acquireProgram(It,Nt),Ut.set(Nt,oe),V.uniforms=It.uniforms;let zt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(zt.clippingPlanes=ct.uniform),Xa(S,It),V.needsLights=he(S),V.lightsStateVersion=Yt,V.needsLights&&(zt.ambientLightColor.value=J.state.ambient,zt.lightProbe.value=J.state.probe,zt.sunLights.value=J.state.sun,zt.sunLightShadows.value=J.state.sunShadow,zt.directionalLights.value=J.state.directional,zt.directionalLightShadows.value=J.state.directionalShadow,zt.spotLights.value=J.state.spot,zt.spotLightShadows.value=J.state.spotShadow,zt.rectAreaLights.value=J.state.rectArea,zt.ltc_1.value=J.state.rectAreaLTC1,zt.ltc_2.value=J.state.rectAreaLTC2,zt.pointLights.value=J.state.point,zt.pointLightShadows.value=J.state.pointShadow,zt.hemisphereLights.value=J.state.hemi,zt.sunShadowMatrix.value=J.state.sunShadowMatrix,zt.sunShadowCascade.value=J.state.sunShadowCascade,zt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,zt.spotLightMatrix.value=J.state.spotLightMatrix,zt.spotLightMap.value=J.state.spotLightMap,zt.pointShadowMatrix.value=J.state.pointShadowMatrix),V.numLightProbeGrids=di(I.state.lightProbeGridArray),V.currentProgram=oe,V.uniformsList=null,oe}function ni(S,U,Z,V,J){let pt=ie.get(S),Yt=pt.currentProgram.id+","+V+","+J,It=pt.programVariants.get(Yt);return It===void 0?(It=ls(S,U,Z),pt.programVariants.set(Yt,It)):(pt.currentProgram=It,pt.uniformsList=null,pt.outputColorSpace=V,pt.toneMapping=J),It}function Be(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=wr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Xa(S,U){let Z=ie.get(S);Z.outputColorSpace=U.outputColorSpace,Z.batching=U.batching,Z.batchingColor=U.batchingColor,Z.instancing=U.instancing,Z.instancingColor=U.instancingColor,Z.instancingMorph=U.instancingMorph,Z.skinning=U.skinning,Z.morphTargets=U.morphTargets,Z.morphNormals=U.morphNormals,Z.morphColors=U.morphColors,Z.morphTargetsCount=U.morphTargetsCount,Z.numClippingPlanes=U.numClippingPlanes,Z.numIntersection=U.numClipIntersection,Z.vertexAlphas=U.vertexAlphas,Z.vertexTangents=U.vertexTangents,Z.toneMapping=U.toneMapping}function en(S,U,Z,V,J){U.isScene!==!0&&(U=Te),pe.resetTextureUnits();let pt=U.fog,Yt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?U.environment:null,It=_t===null?C.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:Le.workingColorSpace,Nt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ut=N.get(V.envMap||Yt,Nt),ce=V.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,oe=!!Z.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),zt=!!Z.morphAttributes.position,Ae=!!Z.morphAttributes.normal,rn=!!Z.morphAttributes.color,ze=bi;V.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(ze=C.toneMapping);let Me=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ve=Me!==void 0?Me.length:0,$t=ie.get(V),dn=I.state.lights;if(vt===!0&&(qt===!0||S!==ot)){let Ge=S===ot&&V.id===nt;ct.setState(V,S,Ge)}let Ne=!1,Ln=!1;V.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==dn.state.version||J.isBatchedMesh&&$t.batching===!1||!J.isBatchedMesh&&$t.batching===!0||J.isBatchedMesh&&$t.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$t.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$t.instancing===!1||!J.isInstancedMesh&&$t.instancing===!0||J.isSkinnedMesh&&$t.skinning===!1||!J.isSkinnedMesh&&$t.skinning===!0||J.isInstancedMesh&&$t.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$t.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$t.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$t.instancingMorph===!1&&J.morphTexture!==null||$t.envMap!==Ut||V.fog===!0&&$t.fog!==pt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==ct.numPlanes||$t.numIntersection!==ct.numIntersection)||$t.vertexAlphas!==ce||$t.vertexTangents!==oe||$t.morphTargets!==zt||$t.morphNormals!==Ae||$t.morphColors!==rn||$t.morphTargetsCount!==Ve||$t.numLightProbeGrids!==di(I.state.lightProbeGridArray)?Ne=!0:($t.outputColorSpace!==It||$t.toneMapping!==ze)&&(Ln=!0):(Ne=!0,$t.__version=V.version);let fn=$t.currentProgram;(Ne===!0||Ln===!0)&&(fn=Ln===!0?ni(V,U,J,It,ze):ls(V,U,J),X&&V.isNodeMaterial&&X.onUpdateProgram(V,fn,$t));let cs=!1,fi=!1,ii=!1,Se=fn.getUniforms(),Ke=$t.uniforms;if(Lt.useProgram(fn.program)&&(cs=!0,fi=!0,ii=!0),V.id!==nt&&(nt=V.id,fi=!0),cs||ot!==S){Lt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Se.setValue(G,"projectionMatrix",S.projectionMatrix),Se.setValue(G,"viewMatrix",S.matrixWorldInverse);let on=Se.map.cameraPosition;on!==void 0&&on.setValue(G,fe.setFromMatrixPosition(S.matrixWorld)),ke.logarithmicDepthBuffer&&Se.setValue(G,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Se.setValue(G,"isOrthographic",S.isOrthographicCamera===!0),ot!==S&&(ot=S,fi=!0,ii=!0)}if($t.needsLights&&(dn.state.sunShadowMap.length>0&&Se.setValue(G,"sunShadowMap",dn.state.sunShadowMap,pe),dn.state.directionalShadowMap.length>0&&Se.setValue(G,"directionalShadowMap",dn.state.directionalShadowMap,pe),dn.state.spotShadowMap.length>0&&Se.setValue(G,"spotShadowMap",dn.state.spotShadowMap,pe),dn.state.pointShadowMap.length>0&&Se.setValue(G,"pointShadowMap",dn.state.pointShadowMap,pe)),J.isSkinnedMesh){Se.setOptional(G,J,"bindMatrix"),Se.setOptional(G,J,"bindMatrixInverse");let Ge=J.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),Se.setValue(G,"boneTexture",Ge.boneTexture,pe))}J.isBatchedMesh&&(Se.setOptional(G,J,"batchingTexture"),Se.setValue(G,"batchingTexture",J._matricesTexture,pe),Se.setOptional(G,J,"batchingIdTexture"),Se.setValue(G,"batchingIdTexture",J._indirectTexture,pe),Se.setOptional(G,J,"batchingColorTexture"),J._colorsTexture!==null&&Se.setValue(G,"batchingColorTexture",J._colorsTexture,pe));let Sn=Z.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&rt.update(J,Z,fn),(fi||$t.receiveShadow!==J.receiveShadow)&&($t.receiveShadow=J.receiveShadow,Se.setValue(G,"receiveShadow",J.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&U.environment!==null&&(Ke.envMapIntensity.value=U.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=O_()),fi){if(Se.setValue(G,"toneMappingExposure",C.toneMappingExposure),$t.needsLights&&ec(Ke,ii),pt&&V.fog===!0&&Ct.refreshFogUniforms(Ke,pt),Ct.refreshMaterialUniforms(Ke,V,kt,ne,I.state.transmissionRenderTarget[S.id]),$t.needsLights&&$t.numLightProbeGrids>0){let Ge=A,on=0;for(let qn of I.state.lightProbeGridArray)qn.texture!==null&&(Ge.textures[on]=qn.texture,Ge.min[on]=qn.boundingBox.min,Ge.max[on]=qn.boundingBox.max,Ge.resolution[on]=qn.resolution,on++);for(let qn in Ge)Ge[qn].length=on;Ke.probesSH.value=Ge.textures,Ke.probesMin.value=Ge.min,Ke.probesMax.value=Ge.max,Ke.probesResolution.value=Ge.resolution}wr.upload(G,Be($t),Ke,pe)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(wr.upload(G,Be($t),Ke,pe),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Se.setValue(G,"center",J.center),Se.setValue(G,"modelViewMatrix",J.modelViewMatrix),Se.setValue(G,"normalMatrix",J.normalMatrix),Se.setValue(G,"modelMatrix",J.matrixWorld),V.uniformsGroups!==void 0){let Ge=V.uniformsGroups;for(let on=0,qn=Ge.length;on<qn;on++){let Xn=Ge[on];Zt.update(Xn,fn),Zt.bind(Xn,fn)}}return fn}function ec(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function he(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return it},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return _t},this.setRenderTargetTextures=function(S,U,Z){let V=ie.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),ie.get(S.texture).__webglTexture=U,ie.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Z,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let Z=ie.get(S);Z.__webglFramebuffer=U,Z.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Z=0){_t=S,it=U,Q=Z;let V=null,J=!1,pt=!1;if(S){let It=ie.get(S);if(It.__useDefaultFramebuffer!==void 0){Lt.bindFramebuffer(G.FRAMEBUFFER,It.__webglFramebuffer),mt.copy(S.viewport),Xt.copy(S.scissor),Jt=S.scissorTest,Lt.viewport(mt),Lt.scissor(Xt),Lt.setScissorTest(Jt),nt=-1;return}else if(It.__webglFramebuffer===void 0)pe.setupRenderTarget(S);else if(It.__hasExternalTextures)pe.rebindTextures(S,ie.get(S.texture).__webglTexture,ie.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ce=S.depthTexture;if(It.__boundDepthTexture!==ce){if(ce!==null&&ie.has(ce)&&(S.width!==ce.image.width||S.height!==ce.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");pe.setupDepthRenderbuffer(S)}}let Nt=S.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(pt=!0);let Ut=ie.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ut[U])?V=Ut[U][Z]:V=Ut[U],J=!0):S.samples>0&&pe.useMultisampledRTT(S)===!1?V=ie.get(S).__webglMultisampledFramebuffer:Array.isArray(Ut)?V=Ut[Z]:V=Ut,mt.copy(S.viewport),Xt.copy(S.scissor),Jt=S.scissorTest}else mt.copy(ae).multiplyScalar(kt).floor(),Xt.copy(be).multiplyScalar(kt).floor(),Jt=ve;if(Z!==0&&(V=et),Lt.bindFramebuffer(G.FRAMEBUFFER,V)&&Lt.drawBuffers(S,V),Lt.viewport(mt),Lt.scissor(Xt),Lt.setScissorTest(Jt),J){let It=ie.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+U,It.__webglTexture,Z)}else if(pt){let It=U;for(let Nt=0;Nt<S.textures.length;Nt++){let Ut=ie.get(S.textures[Nt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Nt,Ut.__webglTexture,Z,It)}}else if(S!==null&&Z!==0){let It=ie.get(S.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,It.__webglTexture,Z)}nt=-1};function nc(S){let U=ie.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=ke.textureFormatReadable(S.format),U.__typeReadable=ke.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Z,V,J,pt,Yt,It=0){if(!(S&&S.isWebGLRenderTarget)){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Nt=Nt[Yt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt){Lt.bindFramebuffer(G.FRAMEBUFFER,Nt);try{let Ut=S.textures[It],ce=Ut.format,oe=Ut.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It);let zt=nc(Ut);if(zt.__formatReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(zt.__typeReadable===!1){ue("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-V&&Z>=0&&Z<=S.height-J&&G.readPixels(U,Z,V,J,bt.convert(ce),bt.convert(oe),pt)}finally{let Ut=_t!==null?ie.get(_t).__webglFramebuffer:null;Lt.bindFramebuffer(G.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(S,U,Z,V,J,pt,Yt,It=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Nt=ie.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Yt!==void 0&&(Nt=Nt[Yt],Array.isArray(Nt)&&(Nt=Nt[0])),Nt)if(U>=0&&U<=S.width-V&&Z>=0&&Z<=S.height-J){Lt.bindFramebuffer(G.FRAMEBUFFER,Nt);let Ut=S.textures[It],ce=Ut.format,oe=Ut.type;S.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+It);let zt=nc(Ut);if(zt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(zt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ae=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ae),G.bufferData(G.PIXEL_PACK_BUFFER,pt.byteLength,G.STREAM_READ),G.readPixels(U,Z,V,J,bt.convert(ce),bt.convert(oe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let rn=_t!==null?ie.get(_t).__webglFramebuffer:null;Lt.bindFramebuffer(G.FRAMEBUFFER,rn);let ze=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Ed(G,ze,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ae),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,pt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ae),G.deleteSync(ze),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Z=0){let V=Math.pow(2,-Z),J=Math.floor(S.image.width*V),pt=Math.floor(S.image.height*V),Yt=U!==null?U.x:0,It=U!==null?U.y:0;pe.setTexture2D(S,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,Yt,It,J,pt),Lt.unbindTexture()},this.copyTextureToTexture=function(S,U,Z=null,V=null,J=0,pt=0){let Yt,It,Nt,Ut,ce,oe,zt,Ae,rn,ze=S.isCompressedTexture?S.mipmaps[pt]:S.image;if(Z!==null)Yt=Z.max.x-Z.min.x,It=Z.max.y-Z.min.y,Nt=Z.isBox3?Z.max.z-Z.min.z:1,Ut=Z.min.x,ce=Z.min.y,oe=Z.isBox3?Z.min.z:0;else{let Se=Math.pow(2,-J);Yt=Math.floor(ze.width*Se),It=Math.floor(ze.height*Se),S.isDataArrayTexture?Nt=ze.depth:S.isData3DTexture?Nt=Math.floor(ze.depth*Se):Nt=1,Ut=0,ce=0,oe=0}V!==null?(zt=V.x,Ae=V.y,rn=V.z):(zt=0,Ae=0,rn=0);let Me=bt.convert(U.format),Ve=bt.convert(U.type),$t;U.isData3DTexture?(pe.setTexture3D(U,0),$t=G.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(pe.setTexture2DArray(U,0),$t=G.TEXTURE_2D_ARRAY):(pe.setTexture2D(U,0),$t=G.TEXTURE_2D),Lt.activeTexture(G.TEXTURE0),Lt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,U.flipY),Lt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Lt.pixelStorei(G.UNPACK_ALIGNMENT,U.unpackAlignment);let dn=Lt.getParameter(G.UNPACK_ROW_LENGTH),Ne=Lt.getParameter(G.UNPACK_IMAGE_HEIGHT),Ln=Lt.getParameter(G.UNPACK_SKIP_PIXELS),fn=Lt.getParameter(G.UNPACK_SKIP_ROWS),cs=Lt.getParameter(G.UNPACK_SKIP_IMAGES);Lt.pixelStorei(G.UNPACK_ROW_LENGTH,ze.width),Lt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ze.height),Lt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ut),Lt.pixelStorei(G.UNPACK_SKIP_ROWS,ce),Lt.pixelStorei(G.UNPACK_SKIP_IMAGES,oe);let fi=S.isDataArrayTexture||S.isData3DTexture,ii=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Se=ie.get(S),Ke=ie.get(U),Sn=ie.get(Se.__renderTarget),Ge=ie.get(Ke.__renderTarget);Lt.bindFramebuffer(G.READ_FRAMEBUFFER,Sn.__webglFramebuffer),Lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let on=0;on<Nt;on++)fi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.get(S).__webglTexture,J,oe+on),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ie.get(U).__webglTexture,pt,rn+on)),G.blitFramebuffer(Ut,ce,Ut+Yt,ce+It,zt,Ae,zt+Yt,Ae+It,G.DEPTH_BUFFER_BIT,G.NEAREST);Lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(J!==0||S.isRenderTargetTexture||ie.has(S)){let Se=ie.get(S),Ke=ie.get(U);Lt.bindFramebuffer(G.READ_FRAMEBUFFER,B),Lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,Y);for(let Sn=0;Sn<Nt;Sn++)fi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Se.__webglTexture,J,oe+Sn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,J),ii?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ke.__webglTexture,pt,rn+Sn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ke.__webglTexture,pt),J!==0?G.blitFramebuffer(Ut,ce,Ut+Yt,ce+It,zt,Ae,zt+Yt,Ae+It,G.COLOR_BUFFER_BIT,G.NEAREST):ii?G.copyTexSubImage3D($t,pt,zt,Ae,rn+Sn,Ut,ce,Yt,It):G.copyTexSubImage2D($t,pt,zt,Ae,Ut,ce,Yt,It);Lt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Lt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else ii?S.isDataTexture||S.isData3DTexture?G.texSubImage3D($t,pt,zt,Ae,rn,Yt,It,Nt,Me,Ve,ze.data):U.isCompressedArrayTexture?G.compressedTexSubImage3D($t,pt,zt,Ae,rn,Yt,It,Nt,Me,ze.data):G.texSubImage3D($t,pt,zt,Ae,rn,Yt,It,Nt,Me,Ve,ze):S.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,pt,zt,Ae,Yt,It,Me,Ve,ze.data):S.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,pt,zt,Ae,ze.width,ze.height,Me,ze.data):G.texSubImage2D(G.TEXTURE_2D,pt,zt,Ae,Yt,It,Me,Ve,ze);Lt.pixelStorei(G.UNPACK_ROW_LENGTH,dn),Lt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ne),Lt.pixelStorei(G.UNPACK_SKIP_PIXELS,Ln),Lt.pixelStorei(G.UNPACK_SKIP_ROWS,fn),Lt.pixelStorei(G.UNPACK_SKIP_IMAGES,cs),pt===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&G.generateMipmap($t),Lt.unbindTexture()},this.initRenderTarget=function(S){ie.get(S).__webglFramebuffer===void 0&&pe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?pe.setTextureCube(S,0):S.isData3DTexture?pe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?pe.setTexture2DArray(S,0):pe.setTexture2D(S,0),Lt.unbindTexture()},this.resetState=function(){it=0,Q=0,_t=null,Lt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Le._getDrawingBufferColorSpace(t),e.unpackColorSpace=Le._getUnpackColorSpace()}};var Ga=new k;function ei(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;Ga.copy(t),Ga[n]=0,Ga.normalize();let c=.5*a/(a+o),d=1-Ga.angleTo(i)/l;return Math.sign(Ga[e])===1?d*c:o/(a+o)+c+c*(1-d)}var jl=class i extends _i{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,d=new k(t,e,n).divideScalar(2).subScalar(r),p=this.attributes.position.array,u=this.attributes.normal.array,f=this.attributes.uv.array,x=p.length/6,T=new k,_=.5/a;for(let g=0,R=0;g<p.length;g+=3,R+=2)switch(l.fromArray(p,g),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),p[g+0]=d.x*Math.sign(l.x)+c.x*r,p[g+1]=d.y*Math.sign(l.y)+c.y*r,p[g+2]=d.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/x)){case 0:T.set(1,0,0),f[R+0]=ei(T,c,"z","y",r,n),f[R+1]=1-ei(T,c,"y","z",r,e);break;case 1:T.set(-1,0,0),f[R+0]=1-ei(T,c,"z","y",r,n),f[R+1]=1-ei(T,c,"y","z",r,e);break;case 2:T.set(0,1,0),f[R+0]=1-ei(T,c,"x","z",r,t),f[R+1]=ei(T,c,"z","x",r,n);break;case 3:T.set(0,-1,0),f[R+0]=1-ei(T,c,"x","z",r,t),f[R+1]=1-ei(T,c,"z","x",r,n);break;case 4:T.set(0,0,1),f[R+0]=1-ei(T,c,"x","y",r,t),f[R+1]=1-ei(T,c,"y","x",r,e);break;case 5:T.set(0,0,-1),f[R+0]=ei(T,c,"x","y",r,t),f[R+1]=1-ei(T,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var tc=class extends _s{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new _i;t.deleteAttribute("uv");let e=new Mn({side:wn}),n=new Mn,s=new Ea(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Re(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new aa(t,n,6),o=new pn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Re(t,Rr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Re(t,Rr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let d=new Re(t,Rr(17));d.position.set(14.904,12.198,-1.832),d.scale.set(.15,4.265,6.331),this.add(d);let p=new Re(t,Rr(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let u=new Re(t,Rr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let f=new Re(t,Rr(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Rr(i){return new va({color:0,emissive:16777215,emissiveIntensity:i})}function Ha(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new yn;l.morphTargetsRelative=o;let c=0;for(let d=0;d<i.length;++d){let p=i[d],u=0,f=0;if(e!==(p.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in p.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(p.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(o!==p.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in p.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(p.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(p.morphAttributes[x]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=p.index.count;else if(p.attributes.position!==void 0)x=p.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,d),c+=x}}if(e){let d=0,p=[];for(let u=0;u<i.length;++u){let f=i[u].index;for(let x=0;x<f.count;++x)p.push(f.getX(x)+d);d+=i[u].attributes.position.count}l.setIndex(p)}for(let d in r){let p=xf(r[d]);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,p)}for(let d in a){let p=a[d][0].length;if(p!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let u=0;u<p;++u){let f=[];for(let T=0;T<a[d].length;++T)f.push(a[d][T][u]);let x=xf(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(x)}}}return l}function xf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let d=i[c];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=d.gpuType),s!==d.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let a=new t(r),o=new Cn(a,e,n),l=0;for(let c=0;c<i.length;++c){let d=i[c];if(d.isInterleavedBufferAttribute){let p=l/e;for(let u=0,f=d.count;u<f;u++)for(let x=0;x<e;x++){let T=d.getComponent(u,x);o.setComponent(u+p,x,T)}}else a.set(d.array,l);l+=d.count*e}return s!==void 0&&(o.gpuType=s),o}var z_='.garage{position:absolute;inset:0;overflow:hidden;background:#cfa777;color:#2a1520;font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;user-select:none;-webkit-user-select:none}.garage [hidden]{display:none!important}.garage canvas{position:absolute;left:0;top:0;display:block;touch-action:none}.garage button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:0;padding:0;border:0;border-radius:16px;background:#fff;color:inherit;font:inherit;touch-action:manipulation}.garage button:hover{background:#fff3c4}.garage button:active{translate:0 2px}.garage button:focus-visible{outline:4px solid #fff;outline-offset:2px;box-shadow:0 0 0 3px #2a1520}.garage svg{stroke:none;fill:initial;width:auto;height:auto;flex:none}#q-top{position:absolute;left:10px;right:10px;top:max(8px,env(safe-area-inset-top));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:3}#q-top>*{pointer-events:auto}#q-top .ib{width:54px;height:50px;box-shadow:0 4px 0 #0003;flex:none}#q-home{background:#ffd23f!important}#q-back{background:#7a1830!important;color:#fff!important}#q-top .ib svg{width:28px;height:28px}.garage .pl{display:flex;align-items:center;gap:5px;min-height:46px;padding:0 13px 0 8px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:22px;white-space:nowrap}.garage .pl svg{width:30px;height:30px}#q-modes{display:flex;gap:4px;padding:4px;border-radius:18px;background:#fff;box-shadow:0 4px 0 #0003}#q-modes button{min-height:44px;padding:0 16px;border-radius:14px;font-size:20px;background:none}#q-modes [aria-pressed=true]{background:#7a1830;color:#fff}#q-sp{flex:1;pointer-events:none!important}#q-side{position:absolute;display:flex;flex-direction:column;gap:9px;padding:10px;background:#fff6e4;box-shadow:0 0 0 4px #0002;overflow:hidden}#q-cols{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}#q-cols button{height:48px;border:4px solid #0002;font-size:24px}#q-cols [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#q-tabs button{min-height:46px;padding:0 3px;font-size:16px;line-height:1;background:#f1dfc3;border-radius:13px}#q-tabs [aria-pressed=true]{background:#7a1830;color:#fff}#q-tiles{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start;padding:4px}#q-tiles button{flex-direction:column;gap:0;min-height:96px;padding:5px 3px 7px;font-size:16px;line-height:1.05;border:4px solid transparent}#q-tiles svg{width:100%;height:56px}#q-tiles [aria-pressed=true]{background:#ffd23f;border-color:#2a1520}#q-tiles [aria-disabled]{background:#efe5d6}#q-tiles [aria-disabled] svg{filter:grayscale(1);opacity:.35}#q-tiles .no,.garage .no{animation:qno .3s}@keyframes qno{25%{translate:-7px 0}75%{translate:7px 0}}#q-ex{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:6px}#q-ex button{min-height:48px;font-size:17px;line-height:1;background:#f1dfc3}#q-go{background:#5fdc78!important}#q-ex input{min-width:0;height:48px;padding:0 12px;border:3px solid #d9bd93;border-radius:14px;font:inherit;color:inherit;background:#fff;user-select:text;-webkit-user-select:text}#q-say{position:absolute;left:50%;top:70px;translate:-50% 0;max-width:min(92vw,720px);padding:9px 22px;border-radius:20px;background:#fff;box-shadow:0 5px 0 #0003;font-size:clamp(20px,3.7vmin,32px);text-align:center;pointer-events:none;z-index:2;width:max-content}#q-say.good{background:#5fdc78}#q-spin{position:absolute;width:64px;height:64px;border-radius:50%!important;box-shadow:0 5px 0 #0003;z-index:2}#q-spin svg{width:38px;height:38px}#q-tray{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));translate:-50% 0;display:flex;gap:10px;padding:10px;border-radius:26px;background:#2a1520d9;z-index:2;max-width:calc(100vw - 16px)}#q-tray button{width:clamp(66px,15vmin,112px);height:clamp(66px,15vmin,112px);flex:0 1 auto;min-width:0;border-radius:18px;flex-direction:column;gap:0;font-size:clamp(14px,2.4vmin,18px);line-height:1}#q-tray svg{width:78%;height:72%;max-height:78%}#q-tray .used{opacity:.25}#q-tray .on{background:#ffd23f}#q-tray .big{width:auto;padding:0 26px;font-size:clamp(22px,4vmin,32px);height:clamp(60px,11vmin,84px);background:#5fdc78}#q-help{position:absolute;right:12px;bottom:max(14px,env(safe-area-inset-bottom));min-height:60px;padding:0 16px!important;box-shadow:0 5px 0 #0003;z-index:3;font-size:19px!important}#q-help svg{width:30px;height:30px}#q-steps{display:flex;gap:6px;align-items:center;min-height:46px;padding:2px 9px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003}#q-steps span{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#efe5d6}#q-steps svg{width:27px;height:27px}#q-steps .now{background:#ffd23f}#q-steps .ok{background:#bff0c8}#q-steps .hid{font-size:24px}#q-list,#q-ups,#q-done{position:absolute;inset:0;background:#d9a65cf2;overflow:auto;overscroll-behavior:contain;padding:76px clamp(10px,3vw,40px) 20px;z-index:2}#q-list h2,#q-ups h2{font-size:clamp(22px,4vmin,32px);margin:0 auto 10px;max-width:1080px}.qrows{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:1080px;margin:0 auto 18px}.qrows button{position:relative;flex-direction:column;gap:3px;min-height:112px;padding:8px 4px;border-radius:20px;box-shadow:0 5px 0 #0002;font-size:clamp(24px,4.600vmin,34px);line-height:1}.qrows em{display:flex;gap:2px;font-style:normal}.qrows em svg{width:30px;height:28px}.qrows i{display:flex;gap:2px;height:22px}.qrows i svg{width:20px;height:20px;fill:#2a152026}.qrows .y svg{fill:#f2a900}.qrows .next{background:#ffd23f;animation:qb .8s infinite alternate ease-in-out}@keyframes qb{to{scale:1.05}}.qrows [aria-disabled]{background:#e6cfa8;box-shadow:none;color:#2a152080}#q-go2{max-width:1080px;margin:0 auto 14px;display:grid;grid-template-columns:1fr 1fr;gap:12px}#q-go2 button{min-height:74px;font-size:clamp(20px,3.600vmin,28px);line-height:1.05;box-shadow:0 5px 0 #0002;padding:0 10px}#q-go2 svg{width:46px;height:42px}#q-surp{background:#a8dc7c!important}.qups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:900px;margin:0 auto}.qups button{flex-direction:column;gap:3px;padding:12px 8px;border-radius:22px;box-shadow:0 5px 0 #0002;font-size:clamp(18px,3.200vmin,25px);line-height:1.05}.qups small{font-size:clamp(15px,2.500vmin,19px)}.qups>button>svg{width:100%;height:clamp(60px,13vmin,100px)}.qups em{display:flex;gap:5px;margin:4px 0}.qups u{width:26px;height:13px;border-radius:7px;border:2px solid #2a1520}.qups u.on{background:#3fc27a}.qups strong{display:flex;align-items:center;gap:6px;font-size:1.1em}.qups strong svg{width:30px;height:30px}.qups [aria-disabled]{background:#ecdcc2}#q-done{background:#2a152080;display:grid;place-items:safe center;padding:14px}#q-done>div{width:min(460px,100%);padding:clamp(14px,3vmin,26px);border-radius:28px;background:#fff6e4;text-align:center;display:grid;gap:10px}#q-done h2{font-size:clamp(26px,5vmin,38px);margin:0}#q-ds{display:flex;justify-content:center}#q-ds svg{width:clamp(56px,12vmin,86px);height:auto;fill:#2a152020}#q-ds .y{fill:#f2a900;animation:qp .45s backwards}#q-ds .y:nth-child(2){animation-delay:.2s}#q-ds .y:nth-child(3){animation-delay:.4s}@keyframes qp{from{scale:0;rotate:-60deg}70%{scale:1.25}}#q-dg{display:flex;justify-content:center;align-items:center;gap:8px;font-size:28px}#q-dg svg{width:44px;height:44px}#q-done button{min-height:62px;font-size:24px;box-shadow:0 4px 0 #0002}#q-dn{background:#5fdc78!important}@media(max-width:760px){#q-modes button{padding:0 7px;font-size:16px}#q-top{gap:5px;left:6px;right:6px}#q-top .ib{width:46px}.garage .pl{padding:0 8px 0 4px;font-size:18px;gap:2px}.garage .pl svg{width:24px;height:24px}.qrows{gap:7px}.qrows em svg{width:18px;height:18px}.qrows em{gap:0;flex-wrap:wrap;justify-content:center}.qrows i svg{width:18px;height:18px}.qrows button{padding:8px 1px}#q-modes button{white-space:nowrap}#q-md{letter-spacing:-.3px}.qups{gap:8px}.qups button{padding:10px 4px}#q-help{bottom:auto;top:150px;right:8px}#q-steps{padding:2px 5px;gap:3px}#q-steps span{width:30px;height:30px}#q-steps svg{width:22px;height:22px}#q-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-height:480px){#q-side{padding:58px 8px 6px;gap:5px}#q-cols button{height:40px;font-size:19px}#q-tabs{grid-template-columns:repeat(6,1fr);gap:4px}#q-tabs button{min-height:40px;font-size:13px}#q-tiles button{min-height:80px}#q-tiles svg{height:42px}#q-ex button,#q-ex input{min-height:40px;height:40px;font-size:15px}#q-say{top:60px;font-size:19px;padding:5px 16px}#q-tray{padding:6px}#q-help{min-height:50px}.qrows button{min-height:84px}#q-go2 button{min-height:56px}}@media(prefers-reduced-motion:reduce){.qrows .next{animation:none}}#q-uc{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;max-width:900px;margin:0 auto 14px}#q-uc button{height:52px;border:4px solid #0002;font-size:24px}#q-uc [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-side{padding-top:70px}.garage.port #q-side{padding-top:10px}.qpop{position:absolute;left:50%;top:34%;translate:-50% 0;display:flex;align-items:center;gap:6px;padding:6px 20px;border-radius:22px;background:#fff;font-size:34px;pointer-events:none;z-index:4;animation:qpop 1.5s ease-out forwards}.qpop svg{width:44px;height:44px}@keyframes qpop{0%{scale:.4;opacity:0}20%{scale:1.15;opacity:1}75%{opacity:1}to{translate:-50% -60px;opacity:0}}#q-dl{background:#f1dfc3!important}.garage:has(#q-tray:not([hidden])) #q-help{bottom:auto;top:128px}',k_='<canvas id="q-c" aria-label="The garage"></canvas><div id="q-top"><button class="ib" id="q-home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z" fill="currentColor"/></svg></button><button class="ib" id="q-back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-modes"><button id="q-md">Dress up</button><button id="q-mm">Mechanic</button></div><div id="q-steps" hidden></div><i id="q-sp"></i><div class="pl" id="q-st"></div><div class="pl" id="q-ge"></div></div><div id="q-side"><div id="q-cols" role="group" aria-label="Which train?"></div><div id="q-tabs" role="group" aria-label="Which part?"></div><div id="q-tiles" role="group" aria-label="Choices"></div><div id="q-ex"><input id="q-nm" maxlength="12" placeholder="Name" aria-label="Train name" autocomplete="off"><button id="q-lk">Surprise me!</button><button id="q-go">Drive it!</button></div></div><div id="q-say" role="status" hidden></div><button id="q-spin" aria-label="Turn the train round"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.500-5.800M20 12A8 8 0 0 1 6.500 17.800M18 2v5h-5M6 22v-5h5" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-tray" hidden></div><button id="q-help" hidden><svg viewBox="0 0 24 24"><path d="M9 21h6M9.500 18h5M8 14a6 6 0 1 1 8 0l-1.500 2h-5z" fill="#ffd23f" stroke="#2a1520" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"/></svg>Help</button><div id="q-list" hidden></div><div id="q-ups" hidden></div><div id="q-done" hidden></div>';function G_(i,t){i.classList.add("garage"),i.innerHTML="<style>"+z_+"</style>"+k_;let e={host:{shadowRoot:i}},n=h=>i.querySelector("#"+h),s=(h=0,v=0,E=0)=>new k(h,v,E),r=7,a=()=>(r=r*16807%2147483647)/2147483647,o=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,l=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,c=new URLSearchParams(t.test||""),d=!1,p=null,u=(h,...v)=>{try{return t[h]?.(...v)}catch(E){console.warn("garage",h,E)}},f;try{f=new Jl({canvas:n("q-c"),antialias:!0,powerPreference:"high-performance"})}catch{return null}f.setPixelRatio(c.has("lo")?.4:Math.min(devicePixelRatio||1,l?1.3:1.75));let x=new _s;x.background=new _e("#d9b98f");function T(h,v,E,P){let b=document.createElement("canvas");b.width=h,b.height=v,E(b.getContext("2d"),h,v);let O=new ts(b);return O.colorSpace=_n,O.anisotropy=4,P&&(O.wrapS=O.wrapT=sr,O.repeat.set(...P)),O}let _=new Mn({vertexColors:!0,roughness:.36,metalness:0}),g=new Mn({color:"#f2b632",roughness:.24,metalness:.75}),R=new Oe,L=new Kn,A=new Qn;function m(h,v,E=0,P=0,b=0,O=0,z=0,$=0,K=1,W=K,dt=K){let Bt=h.index?h.toNonIndexed():h.clone();Bt.applyMatrix4(R.compose(s(E,P,b),L.setFromEuler(A.set(O,z,$)),s(K,W,dt)));let jt=new _e(v),le=Bt.attributes.position.count,ee=new Float32Array(le*3);for(let ft=0;ft<le;ft++)jt.toArray(ee,ft*3);Bt.setAttribute("color",new Cn(ee,3));for(let ft in Bt.attributes)["position","normal","color"].includes(ft)||Bt.deleteAttribute(ft);return Bt}function I(h,v=_){let E=new Re(Ha(h),v);return E.castShadow=E.receiveShadow=!0,E}let y=(h,v,E,P=.12)=>new jl(h,v,E,1,Math.min(P,h/2.1,v/2.1,E/2.1)),M=(h,v,E,P=20)=>new fr(h,v,E,P),D=(h,v=16)=>new yi(h,v,Math.ceil(v*.7)),C=Math.PI/2,H=(h,v,E)=>{let P=new vi([[-v/2,0],[v/2,0],[v/2,.18],[0,E],[-v/2,.18]].map(O=>new Et(...O))),b=new Ms(P,{depth:h,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return b.translate(0,0,-h/2),b.rotateY(C),b},X=(h,v,E=.24)=>[m(D(.085,10),"#1a1210",E,h,v),m(D(.085,10),"#1a1210",-E,h,v)],et=.78,B=x,Y=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],it=(h,v,E,P=1)=>[m(M(.07*P,.07*P,1*P,6),"#3f8a3a",v,.5*P,E),...[0,1,2,3,4].map(b=>m(D(.24*P,8),h,v+Math.cos(b*1.257)*.3*P,1.05*P,E+Math.sin(b*1.257)*.3*P,0,0,0,1,.6,1)),m(D(.2*P,8),"#ffd23f",v,1.12*P,E)],Q={0:["#ffffff","#f2b3b3","horn","#3a2b26"],1:["#f29bb0","#f6aabd","ear"],2:["#f4efe4","#4a3b36","wool"],18:["#8a5a33","#e8c79a","big"],19:["#f0932b","#ffffff","ear","#2a1a12"],20:["#2fa84f","#ffd23f","beak"]},_t=h=>{let[v,E,P,b]=Q[h]||Q[1];return[m(D(.8,14),v,0,.95,0,0,0,0,1,1,1.2),m(D(.6,14),P==="wool"?E:v,0,1.8,.45),m(D(.36,12),E,0,1.62,.85,0,0,0,1.1,.8,.8),...[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].map(O=>m(M(.18,.18,.55,10),P==="wool"?E:v,O[0],.27,O[1])),...P==="wool"?[...Array(9)].map((O,z)=>m(D(.42,8),v,Math.cos(z*2.4)*.6,1.1+Math.sin(z*1.7)*.4,Math.sin(z*2.4)*.75)).concat(m(D(.4,8),v,0,2.25,.35)):[],...P==="horn"?[.3,-.3].map(O=>m(new cn(.11,.4,8),"#e8d2a4",O,2.4,.4)):[],...P==="big"?[.62,-.62].map(O=>m(D(.28,10),E,O,1.9,.35,0,0,0,.5,1,1)):[.42,-.42].map(O=>m(D(.2,8),v,O,2.3,.35)),...P==="beak"?[m(new cn(.22,.5,10),"#f2932c",0,1.7,1.25,C),m(D(.4,10),"#e2382c",.75,1.1,-.1,0,0,0,.35,1.3,1.4),m(D(.4,10),"#2f77b8",-.75,1.1,-.1,0,0,0,.35,1.3,1.4)]:[],...b?[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].map(O=>m(D(.32,8),b,...O,0,0,0,P==="ear"?.35:1,1,P==="ear"?.35:1)):[],...X(1.98,.95,.24)]},nt=Ha([m(M(.5,.5,.26,24),"#23262b",0,0,0,0,0,C),m(M(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,C),m(M(.13,.13,.36,12),"#23262b",0,0,0,0,0,C),m(y(.33,.65,.14,.02),"#23262b"),m(y(.33,.14,.65,.02),"#23262b")]),ot=h=>m(M(.2,.2,.3,10),"#c9ccd1",0,.62,h,C),mt=(h,v)=>[m(y(1.8,.36,v,.12),"#23262b",0,.75,0),m(y(1.95,.3,v,.1),h,0,1.05,0),m(y(.18,.75,v,.07),h,.9,1.45,0),m(y(.18,.75,v,.07),h,-.9,1.45,0),m(y(1.95,.75,.18,.07),h,0,1.45,v/2-.09),m(y(1.95,.75,.18,.07),h,0,1.45,-v/2+.09),ot(v/2+.05),ot(-v/2-.05)],Xt=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],Jt=(h,v=11,E=.42)=>[...Array(v)].map((P,b)=>m(D(E,8),Array.isArray(h)?h[b%h.length]:h,Math.sin(b*2.4)*.5,1.45+b%3*.17,(b/(v-1)-.5)*2.5)),st={0:h=>[..._t(1).map(v=>v.clone().translate(0,.95,.75)),..._t(2).map(v=>v.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(h=>[m(M(.26,.26,2.9,14),"#9a6435",h[0],h[1],0,C),m(M(.21,.21,2.94,14),"#ecc78f",h[0],h[1],0,C)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([h,v,E,P])=>[m(y(.95,.95,.95),P,h,v,E,0,.2),m(y(1,.98,.22,.03),"#ffd23f",h,v,E,0,.2),m(D(.18,8),"#ffd23f",h+.12,v+.55,E),m(D(.18,8),"#ffd23f",h-.12,v+.55,E)]),3:()=>[0,1,2,3,4].flatMap(h=>[m(M(.025,.025,2,4),"#7a5a40",Math.sin(h*2.5)*.35,2.3,(h-2)*.5),m(D(.55,12),Xt[h],Math.sin(h*2.5)*.5,3.5+h%2*.55,(h-2)*.62,0,0,0,1,1.18,1)]),4:()=>Jt("#22252b"),6:()=>[-.95,0,.95].flatMap(h=>[m(D(.42,10),"#ffd23f",0,1.6,h,0,0,0,1,.85,1.25),m(D(.3,10),"#ffd23f",0,2.12,h+.25),m(new cn(.13,.3,8),"#f2902f",0,2.08,h+.62,C),...X(2.2,h+.5,.13)]),7:()=>Jt(Xt,13,.36),8:()=>Jt("#f2b632"),9:()=>[m(y(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),m(new Ye(.42,.17,8,18),"#e2382c",.1,1.88,.6,C),m(D(.35,10),"#ffd23f",-.25,1.95,-.75)]},Ot=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function Wt(h,v){let E=new ln,P=I(h);E.add(P),E.userData={body:P,half:v},E.wheels=[];for(let b of[v*.6,-v*.6])for(let O of[-et,et]){let z=new Re(nt,_);z.castShadow=!0,z.position.set(O,.4,b),E.add(z),E.wheels.push(z)}return B.add(E),E}function ne(h){let v=h===Y[6]?"#d3203a":"#23262b",E=Wt([m(y(1.75,.42,4.5,.14),v,0,.75,0),m(M(.86,.86,2.7,32),h,0,1.72,.55,C),m(M(.9,.9,.5,32),"#23262b",0,1.72,1.85,C),m(M(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,C),m(y(1.8,.32,.4,.1),h,0,.72,2.25),m(y(1.85,2,1.5,.14),h,0,1.9,-1.35),m(y(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),m(y(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),m(M(.36,.26,.95,22),"#23262b",0,2.85,1.55),m(D(.13,10),"#1a1210",.27,1.88,2.17),m(D(.13,10),"#1a1210",-.27,1.88,2.17),m(new Ye(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),ot(-2.35)],2.25),P=new Re(Ha([m(new Ye(.87,.07,8,30),"#fff",0,1.72,1.55),m(new Ye(.87,.07,8,30),"#fff",0,1.72,-.3),m(new Ye(.7,.07,8,28),"#fff",0,1.72,2.12),m(D(.4),"#fff",0,2.55,.5),m(new Ye(.36,.06,8,22),"#fff",0,3.3,1.55,C)]),g);return P.castShadow=!0,E.add(P),E}let kt=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],se=[0,4,1,2,1,3,0,2,4,2],{engineK:qe,tenderK:ae}=(()=>{let h="#25445c",v="#bfe9f7",E="#1a1210",P="#fff3d6",b=(ft,gt,me,Ht,Rt,At,St,at,Vt=0,re=0,Ue=0)=>m(y(ft,gt,me,Ht),Rt,At,St,at,Vt,re,Ue),O=ft=>[-1,1].flatMap(gt=>ft(gt)),z=(ft,gt,me=.3,Ht=.14)=>[...O(Rt=>[m(D(Ht*1.75,14),"#ffffff",Rt*me,ft,gt-.06),m(D(Ht,10),E,Rt*me,ft-.01,gt+.12)]),m(new Ye(.27,.05,8,16,Math.PI),E,0,ft-.42,gt+.05,0,0,Math.PI)],$=(ft,gt,me=.62)=>O(Ht=>[m(M(.12,.12,.12,14),"#fff6c9",Ht*me,ft,gt,C)]),K=(ft="#23262b",gt=4.4)=>b(1.75,.42,gt,.14,ft,0,.75,0),W=(ft,gt,me,Ht,Rt,At,St=v,at=1.9)=>[...Array(ft)].map((Vt,re)=>b(at,me,At,.07,St,0,gt,Ht+re*Rt)),dt=(ft,gt,me,Ht,Rt,At,St,at=24,Vt=0)=>m(M(ft,gt,me,at),Ht,Rt,At,St,0,Vt),Bt=(ft,gt,me,Ht,Rt,At,St,at=28)=>{let Vt=new yi(1,at,18);return Vt.scale(ft,gt,me),m(Vt,Ht,Rt,At,St)},jt=(ft,gt,me=1.7,Ht=6)=>[...Array(Ht)].map((Rt,At)=>b(me/Ht*.98,.34,.12,.02,At%2?"#23262b":"#ffd23f",(At-(Ht-1)/2)*me/Ht,ft,gt));function le(ft,gt){if(!ft)return ne(gt);let me=gt===Y[5],Ht=p||(me?"#d3203a":"#fff7e6"),Rt=gt===Y[6]?"#d3203a":"#23262b",At;return ft===1?At=[K(Rt),m(M(.8,.8,2.7,32),gt,0,1.68,.55,C),m(M(.84,.84,.45,32),"#23262b",0,1.68,1.85,C),m(M(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,C),b(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),b(1.84,.7,.8,.08,v,0,2.2,-1.35),b(2.25,.2,2,.09,gt,0,2.95,-1.35),b(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),dt(.24,.24,.55,"#23262b",0,2.6,1.5),dt(.62,.22,.62,"#23262b",0,3.15,1.5),dt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(at=>m(M(.83,.83,.12,32),"#e2b548",0,1.68,at,C)),m(D(.34,16),"#e2b548",0,2.5,.6),dt(.05,.05,.4,"#e2b548",0,2.6,-.2),m(D(.2,12),"#ffd23f",0,2.55,-.2),b(.5,.5,.42,.06,gt,0,2.35,2.02),m(M(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,C),...[-3,-2,-1,0,1,2,3].map(at=>b(.13,1.05,.13,.03,gt,at*.25,.52,2.42-Math.abs(at)*.07,.62,0,at*-.05)),b(1.75,.16,.2,.04,gt,0,.95,2.2),...z(1.86,2.08,.24,.12),ot(-2.35)]:ft===2?At=[K(Rt),b(1.52,1.2,1,.22,gt,0,1.5,1.72),b(1.86,2.05,1.15,.16,gt,0,1.95,.75),b(1.9,.62,.62,.06,h,0,2.42,.75),b(1.45,.62,.1,.05,h,0,2.42,1.32),b(1.95,.2,1.35,.08,Rt,0,3.02,.75),b(1.5,1.72,2.35,.14,gt,0,1.78,-1.02),b(1.54,.26,2.3,.05,Ht,0,1.42,-1.02),b(1.56,.26,.9,.05,Ht,0,1.42,1.72),b(1.9,.26,1.17,.05,Ht,0,1.42,.75),...[-.5,-1.05,-1.6].map(at=>b(1.56,.5,.36,.04,"#3a3f46",0,2.1,at)),b(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),dt(.16,.16,.3,"#23262b",0,2.85,-.4),...O(at=>[b(.07,.07,4.3,.02,"#e6ebef",at*.88,1.42,-.05),...[-1.9,-.9,1.4].map(Vt=>b(.06,.62,.06,.02,"#e6ebef",at*.88,1.12,Vt))]),...jt(.72,2.24),m(M(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,C),...z(1.72,2.2,.3,.12),...O(at=>m(M(.07,.13,.4,10),"#e2b548",at*.3,3.2,1.05,C)),ot(-2.35)]:ft===3?At=[K(Rt),b(1.86,1.95,3.3,.42,gt,0,1.85,-.5),Bt(.93,.98,1.35,gt,0,1.84,1),Bt(.8,.6,.95,gt,0,1.35,1.5),b(1.89,.2,3.2,.05,Ht,0,1.32,-.5),b(1.89,.1,3.2,.03,Ht,0,1.6,-.5),b(1.2,.5,.75,.1,h,0,2.38,1.12,-.5),...W(4,2.24,.52,-1.85,.72,.46),b(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(at=>dt(.18,.18,.24,"#23262b",0,3,at)),m(M(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,C),...z(1.6,2.36,.32,.13),ot(-2.35)]:ft===4?At=[K("#5b6068",3.9),b(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),Bt(.93,.98,2.35,"#f7f9fb",0,1.72,.12),Bt(.945,.3,2.36,gt,0,1.3,.12),b(1.9,.3,2.45,.1,gt,0,1.3,-.95),Bt(.62,.46,1.05,h,0,2.2,.72),...W(4,2.1,.34,-1.95,.52,.34,h),b(1.1,.1,2.2,.05,gt,0,2.72,-.95),...O(at=>Bt(.16,.1,.3,"#fff6c9",at*.5,1.55,1.98,14)),...z(1.5,2.32,.26,.11),ot(-2.35)]:ft===5?At=[K(Rt),b(1.86,1.75,4.1,.2,gt,0,1.82,0),b(1.7,.75,4.3,.22,gt,0,1.4,0),b(1.89,.22,4.12,.05,Ht,0,1.5,0),b(1.5,.6,.12,.06,h,0,2.3,2.05,-.08),b(1.9,.46,.5,.06,h,0,2.32,1.5),...[-1.5,-.75,0].map(at=>b(1.9,.42,.5,.05,"#3a3f46",0,2.28,at)),b(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...O(at=>[dt(.13,.13,.3,"#a5623c",at*.45,2.95,-.9),b(.08,1.15,.08,.02,"#3a3f46",at*.42,3.2,-.55,.75),b(.08,1.15,.08,.02,"#3a3f46",at*.42,3.9,-.55,-.75)]),b(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...$(1.32,2.18,.6),...z(1.78,2.12,.32,.13),ot(-2.35)]:ft===6?At=[K(Rt,4),b(1.86,1,4.1,.3,gt,0,1.35,0),b(1.89,.14,4,.04,"#e2b548",0,1.82,0),b(1.76,1.05,3.9,.22,P,0,2.3,0),...W(5,2.34,.66,-1.5,.75,.54,v,1.82),b(1.3,.68,.12,.06,v,0,2.36,1.95),b(1.98,.2,4.25,.09,gt,0,2.94,0),b(1.2,.26,2.6,.1,P,0,3.12,0),b(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),m(D(.14,10),"#e2b548",0,4.42,-1.85),m(M(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,C),b(1.1,.28,.14,.04,E,0,3.12,1.35),...z(1.58,2.08,.32,.13),ot(-2.35)]:ft===7?At=[K("#3a3f46"),b(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),b(1.9,.3,4.22,.04,gt,0,1.42,0),...[.95,1.12,2.72].map(at=>b(1.89,.05,4.2,.02,"#98a2ab",0,at,0)),...W(3,2.22,.62,-1.5,1.05,.62,h),...[-.98,.07].map(at=>b(1.91,1.35,.34,.03,"#e9edf0",0,1.85,at)),b(1.72,.85,.12,.08,h,0,2.3,2.08),b(.95,.26,.1,.04,E,0,2.78,2.1),m(M(.14,.14,.12,18),gt,-.28,2.78,2.13,C),b(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),b(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...$(1.1,2.14,.62),...z(1.62,2.12,.32,.13),ot(-2.35)]:ft===8?At=[K(Rt,4.2),b(1.42,1.15,2.3,.2,gt,0,1.52,.85),b(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),b(1.86,2.3,1.45,.15,gt,0,2.05,-1.2),b(1.9,.72,.85,.07,v,0,2.6,-1.2),b(1.4,.6,.1,.05,v,0,2.62,-.46),b(2.1,.22,1.75,.1,Rt,0,3.26,-1.2),m(M(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),dt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(at=>b(1.45,.5,.24,.03,"#3a3f46",0,1.6,at)),...jt(.74,2.16),...z(1.56,2.02,.26,.12),ot(-2.3)]:At=[K(Rt),b(1.8,1.75,2.4,.15,gt,0,1.8,-1),b(1.86,2,1.2,.16,gt,0,1.95,.65),b(1.9,.62,.7,.06,v,0,2.42,.65),b(1.45,.62,.1,.05,v,0,2.42,1.24),b(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),b(1.84,.24,2.4,.05,Ht,0,1.45,-1),...[-.5,-1.1,-1.7].map(at=>b(1.84,.5,.34,.04,"#3a3f46",0,2.1,at)),b(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),dt(.16,.16,.3,"#23262b",0,2.9,-.5),m(M(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),m(M(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),m(M(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),m(M(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...O(at=>[m(D(.3,10),"#ffffff",at*1.15,.42,1.9),m(D(.22,10),"#eef6fb",at*1.3,.62,1.5)]),...z(1.9,1.56,.34,.14),ot(-2.35)],Wt(At,2.25)}function ee(ft,gt){let me=p||(gt===Y[5]?"#d3203a":"#fff7e6"),Ht=(St=2.5)=>b(1.7,.36,St,.12,"#23262b",0,.75,0),Rt=[ot(-1.4)],At;if(ft===1)At=[...mt(gt,2.6),...[-.45,0,.45].flatMap(St=>[m(M(.22,.22,2.1,14),"#a5673f",St,1.5,0,C),m(M(.17,.17,2.14,14),"#ecc899",St,1.5,0,C)]),...[-.22,.22].map(St=>m(M(.22,.22,2.1,14),"#8d5a34",St,1.86,0,C))];else if(ft===2||ft===9)At=[Ht(),m(M(.78,.78,2.3,30),ft===9?"#f7f9fb":"#d7dde2",0,1.7,0,C),...[-.75,.75].map(St=>m(M(.81,.81,.16,30),gt,0,1.7,St,C)),dt(.26,.26,.26,"#5b6068",0,2.5,0),...Rt];else if(ft===3)At=[Ht(),b(1.84,1.85,2.5,.3,gt,0,1.8,0),b(1.88,.2,2.4,.05,me,0,1.32,0),...W(3,2.15,.54,-.72,.72,.48),b(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...Rt];else if(ft===4)At=[Ht(2.3),b(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),b(1.9,.3,2.5,.08,gt,0,1.3,0),...W(4,2.1,.34,-.8,.53,.34,h),b(1.1,.1,2.1,.05,gt,0,2.72,0),...Rt];else if(ft===5)At=[Ht(),b(1.84,1.7,2.5,.14,gt,0,1.8,0),b(1.88,.2,2.48,.04,me,0,1.5,0),...[-.7,0,.7].map(St=>b(1.88,.7,.4,.04,"#e9edf0",0,2,St)),b(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...Rt];else if(ft===6)At=[Ht(),b(1.84,.8,2.5,.2,gt,0,1.25,0),b(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...O(St=>[-1.05,-.35,.35,1.05].map(at=>b(.12,1.2,.12,.03,P,St*.8,2.2,at))),b(1.98,.2,2.65,.09,gt,0,2.86,0),...O(St=>[m(D(.4,14),St>0?"#ffb3c1":"#ffe06b",0,1.95,St*.62),m(D(.07,8),E,.14,2.02,St*.62+.36),m(D(.07,8),E,-.14,2.02,St*.62+.36)]),...Rt];else if(ft===7)At=[Ht(),b(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),b(1.9,.3,2.52,.04,gt,0,1.42,0),...W(2,2.2,.6,-.72,1.44,.6,h),b(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),b(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...Rt];else if(ft===8)At=[Ht(),b(1.75,.24,2.5,.06,"#c98d5c",0,1,0),b(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),b(.8,.75,.8,.06,gt,.35,1.5,-.6),b(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...Rt];else return Wt([...mt(gt,2.6),...Jt("#22252b",7,.4).map(St=>St.scale(1,1,.75))],1.3);return Wt(At,1.3)}return{engineK:le,tenderK:ee}})(),be=["#e2b548","#dfe6ec","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff5c5c"],ve=["#ff5c5c","#ffb03f","#5fdc78","#5cb8ff","#c58bff"],ht=h=>[-1,1].flatMap(v=>h(v)),tt=(h,v,E,P,b,O,z,$,K=0,W=0,dt=0)=>m(y(h,v,E,P),b,O,z,$,K,W,dt),vt="#1a1210",qt=(h,v=.45,E=5)=>{let P=new vi;for(let b=0;b<E*2;b++){let O=b*Math.PI/E,z=b%2?h*v:h;P[b?"lineTo":"moveTo"](Math.sin(O)*z,Math.cos(O)*z)}return P.closePath(),P},Ft=h=>{let v=new vi;return v.moveTo(0,-h),v.bezierCurveTo(-1.6*h,.1*h,-h,1.2*h,-.45*h,h),v.quadraticCurveTo(-.1*h,.9*h,0,.5*h),v.quadraticCurveTo(.1*h,.9*h,.45*h,h),v.bezierCurveTo(h,1.2*h,1.6*h,.1*h,0,-h),v},fe=(h,v=.12)=>{let E=new Ms(h,{depth:v,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10});return E.translate(0,0,-v/2),E},Kt=(h,v=1)=>[...[0,1,2,3,4,5].map(E=>m(D(.2*v,10),h,Math.sin(E*1.047)*.3*v,Math.cos(E*1.047)*.3*v,0,0,0,0,1,1,.5)),m(D(.2*v,10),"#ffd23f",0,0,.06*v)],Te=[3.16,3.2,3.12,2.95,2.75,2.84,3.24,3.02,3.36,3.12],Ce=[-1.35,-1.35,.75,.55,-1.2,1.3,1,.7,-1.45,.65],De=[2.3,2.3,2.3,2.3,2.42,2.25,2.2,2.2,2.12,2.35],G=[1.55,1.5,-.4,-1.2,0,0,0,0,1.2,-.5],je=[null,h=>[...[-3,-2,-1,0,1,2,3].map(v=>tt(.13,.85,.12,.03,h,v*.24,-.45,.1-Math.abs(v)*.07,.6,0,v*-.05)),tt(1.6,.14,.16,.04,h,0,-.05,-.08)],()=>ht(h=>[m(D(.34,16),"#ffffff",h*.4,1.5,.02),m(D(.18,12),vt,h*.38,1.5,.27),m(D(.06,8),"#ffffff",h*.38+.06,1.58,.43)]),()=>Kt("#ff86bd",1.25),()=>[m(fe(qt(.5)),"#ffd23f")],()=>[m(new cn(.55,.9,20),"#7d93a8",0,.1,.2,C,0,0,1,1,.7),...[-2,-1,0,1,2].map(h=>m(new cn(.08,.2,6),"#ffffff",h*.16,-.12,.38-Math.abs(h)*.07,Math.PI)),m(new cn(.3,.6,4),"#7d93a8",0,.6,-.1,0,0,0,.3,1,1),...ht(h=>[m(D(.1,8),"#ffffff",h*.3,.28,.2),m(D(.05,8),vt,h*.33,.28,.28)])],()=>[m(D(.42,16),"#f2a65a",0,0,.05),...ht(h=>[m(new cn(.16,.32,4),"#f2a65a",h*.25,.4,.05,0,.8,-h*.2),m(D(.06,8),vt,h*.15,.08,.44),m(M(.012,.012,.5,4),vt,h*.42,-.06,.38,0,0,C+h*.15),m(M(.012,.012,.5,4),vt,h*.42,-.14,.38,0,0,C-h*.1)]),m(D(.07,8),"#ff6f91",0,-.05,.48)],()=>[...ht(h=>[m(new cn(.32,.6,12),"#ff5fa2",h*.32,0,0,0,0,h*C,1,1,.55)]),m(D(.17,10),"#ffb3d2",0,0,.06)]],Ee=[null,h=>[m(M(.62,.34,.55,24),h,0,.2,0),m(M(.5,.5,.06,20),vt,0,.47,0)],()=>[m(fe(Ft(.42),.22),"#ff5c8a",0,.45,0)],()=>[m(M(.3,.3,.2,16),"#ffd23f",0,.1,0),...[...Array(8)].map((h,v)=>m(D(.2,10),"#ffffff",Math.cos(v*.785)*.42,.14,Math.sin(v*.785)*.42,0,0,0,1,.45,1))],()=>[m(M(.5,.42,.34,20,1,!0),"#ffc933",0,.14,0),m(M(.41,.41,.3,20),"#ffc933",0,.13,0),...[...Array(8)].map((h,v)=>m(new cn(.13,.34,6),"#ffc933",Math.cos(v*.785)*.44,.42,Math.sin(v*.785)*.44)),...[...Array(8)].map((h,v)=>m(D(.06,8),v%2?"#d3203a":"#2f77b8",Math.cos(v*.785+.39)*.47,.14,Math.sin(v*.785+.39)*.47))]],ke=(h,v=.2,E="#f2b632",P=Math.round(h*17))=>{let b=new vi,O=Math.PI*2/P;for(let K=0;K<P;K++)for(let[W,dt]of[[-.29,-.075],[-.16,.085],[.16,.085],[.29,-.075]]){let Bt=(K+W)*O;b[K||W>-.29?"lineTo":"moveTo"](Math.cos(Bt)*(h+dt),Math.sin(Bt)*(h+dt))}b.closePath();let z=new es;if(z.absarc(0,0,.085,0,Math.PI*2,!0),b.holes.push(z),h>.5)for(let K=0;K<4;K++){let W=new es;W.absarc(Math.cos(K*C+.785)*h*.55,Math.sin(K*C+.785)*h*.55,h*.17,0,Math.PI*2,!0),b.holes.push(W)}let $=new Ms(b,{depth:v,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});return $.translate(0,0,-v/2),m($,E)},Lt=[null,()=>[m(M(.05,.05,1.1,8),"#8a5a33",0,.55,0),tt(.05,.45,.75,.02,"#3fc27a",0,.85,-.38)],()=>[m(M(.3,.36,.14,18),"#8a5a33",0,.07,0),m(D(.46,20),"#4aa3e0",0,.6,0),...[[.3,.75,.25],[-.3,.7,.22],[0,.4,-.4],[.3,.45,-.25],[-.1,.95,.15]].map(h=>m(D(.2,10),"#5fc46a",...h,0,0,0,1,.8,1))],()=>[m(M(.3,.34,.14,16),"#d3203a",0,.07,0),m(M(.24,.24,.55,12),"#fff1a8",0,.42,0),...[0,1,2,3].map(h=>tt(.05,.58,.05,.01,vt,Math.cos(h*C+.78)*.26,.42,Math.sin(h*C+.78)*.26)),m(new cn(.36,.28,12),"#d3203a",0,.83,0),m(new Ye(.12,.03,6,14),vt,0,1.03,0)],()=>[tt(.8,.6,.7,.04,"#fff3d6",0,.3,0),m(H(.85,1,.5).rotateY(C),"#d9432f",0,.58,0),tt(.2,.36,.05,.02,"#6b3f1f",0,.2,.36)],()=>{let h=new vi;return h.moveTo(-.4,-.35),h.lineTo(.4,-.35),h.lineTo(.4,-.1),h.absarc(.5,.02,.15,-2.3,2.3,!1),h.lineTo(.4,.4),h.lineTo(.1,.4),h.absarc(0,.5,.15,-.8,3.94,!1),h.lineTo(-.4,.4),h.closePath(),[m(fe(h,.24),"#a66bdb",0,.4,0)]},()=>[m(M(.42,.46,.16,20),"#33373d",0,.08,0),m(M(.32,.34,.36,18),"#3aa0ff",0,.32,0),m(D(.32,16),"#3aa0ff",0,.5,0)],()=>[tt(.75,.75,.75,.08,"#ffd23f",0,.38,0)],()=>[tt(.75,.75,.75,.08,"#8fd3f4",0,.38,0)],()=>[m(M(.02,.02,1.1,4),"#ffffff",-.12,.5,0,0,0,.2),m(M(.02,.02,1.1,4),"#ffffff",.12,.55,0,0,0,-.2),m(D(.38,16),"#ff86bd",-.32,1.25,0,0,0,0,1,1.18,1),m(D(.38,16),"#5cc8ff",.34,1.4,.05,0,0,0,1,1.18,1)],()=>[tt(.85,.68,.75,.03,"#d99a57",0,.34,0),...[.1,.58].map(h=>tt(.9,.1,.8,.02,"#a5713a",0,h,0)),tt(.9,.1,.8,.02,"#a5713a",0,.34,0,0,0,.6)],()=>[ke(.5,.2).translate(0,.62,0)],()=>[m(M(.05,.05,.2,6),"#8a5a33",0,.95,0),m(new _a([[.02,.9],[.2,.85],[.27,.6],[.3,.4],[.45,.2],[.44,.16]].map(h=>new Et(...h)),20),"#ffc933",0,0,0),m(D(.1,10),"#c98a12",0,.16,0)]],Je={7:["A","#d3203a"],8:["3","#1c4f8f"]},ie=[()=>Jt("#22252b",9,.4),()=>st[1](),()=>st[2](),()=>st[6](),()=>Jt(Xt,11,.34),()=>Jt("#f2b632",9,.38),()=>[-.75,0,.75].flatMap((h,v)=>[m(D(.44,12),"#ef7a1a",(v%2-.5)*.3,1.6,h,0,0,0,1,.8,1),m(M(.05,.07,.2,6),"#3f8a3f",(v%2-.5)*.3,2,h)]),()=>[-.7,0,.7].flatMap((h,v)=>{let E=["#b5794a","#e8c49a","#8a5636"][v];return[m(D(.36,10),E,0,1.55,h),m(D(.28,10),E,0,2.05,h),...ht(P=>[m(D(.11,8),E,P*.22,2.27,h),m(D(.04,6),vt,.27,2.1,h+P*.1)]),m(D(.12,8),"#fff0dc",.24,2,h)]})],pe=[null,null,null,()=>st[0](),()=>st[3](),()=>st[9](),()=>[m(M(.42,.42,1.9,18),"#ffffff",0,1.75,-.1,C),m(new cn(.42,.8,18),"#d3203a",0,1.75,1.24,C),...[0,1,2,3].map(h=>tt(.07,.5,.55,.02,"#d3203a",Math.cos(h*C+.78)*.5,1.75+Math.sin(h*C+.78)*.5,-.9,0,0,h*C-.78)),m(D(.17,10),"#4aa3cf",0,2.12,.4)],()=>[m(D(.7,14),"#5fae4f",0,1.7,-.2,0,0,0,.8,.8,1.3),m(M(.2,.32,.95,12),"#5fae4f",0,2.35,.65,.45),m(D(.34,12),"#5fae4f",0,2.85,.95,0,0,0,.9,.85,1.3),m(new cn(.24,1,10),"#5fae4f",0,1.7,-1.3,-C),...[-.8,-.35,.1,.5].map((h,v)=>m(new cn(.16,.34,4),"#ffd23f",0,2.35+(v===3?.25:0)-Math.abs(h+.2)*.16,h)),...ht(h=>[m(D(.06,8),vt,h*.2,2.95,1.2)])],()=>[tt(1.55,.3,2.5,.05,"#7a5230",0,1.35,0),...[[-.4,.8,"#ff5fa2"],[.4,.5,"#ffd23f"],[-.35,-.1,"#ffffff"],[.4,-.4,"#b06fd0"],[-.4,-.9,"#f2902f"],[.35,-1,"#e2382c"]].flatMap(([h,v,E])=>it(E,h,v,.8).map(P=>P.translate(0,1.4,0)))],()=>[m(M(.78,.78,.6,26),"#ffe1ec",0,1.6,0),m(M(.8,.8,.14,26),"#ff86bd",0,1.88,0),m(M(.5,.5,.5,24),"#ffe1ec",0,2.15,0),m(M(.52,.52,.12,24),"#ff86bd",0,2.4,0),...[0,1,2].map(h=>m(M(.04,.04,.35,8),ve[h],Math.cos(h*2.1)*.25,2.6,Math.sin(h*2.1)*.25)),...[0,1,2].map(h=>m(D(.07,8),"#ffb020",Math.cos(h*2.1)*.25,2.84,Math.sin(h*2.1)*.25)),...[...Array(8)].map((h,v)=>m(D(.1,8),"#e2382c",Math.cos(v*.785)*.66,1.98,Math.sin(v*.785)*.66))]],N=(h,v="-13 -13 26 26")=>{let E=document.createElement("canvas");E.width=E.height=128;let P=new ts(E);P.colorSpace=_n,P.anisotropy=4;let b=new Image;return b.onload=()=>{d||(E.getContext("2d").drawImage(b,0,0,128,128),P.needsUpdate=!0,tn=2)},b.src="data:image/svg+xml;charset=utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="${v}">${h}</svg>`),P},w=(h,v,E)=>{let P=document.createElement("canvas");P.width=256,P.height=80;let b=P.getContext("2d");E&&(b.fillStyle=E,b.beginPath(),b.roundRect(3,3,250,74,18),b.fill(),b.lineWidth=5,b.strokeStyle="#2a1520",b.stroke()),b.fillStyle=v,b.textAlign="center",b.textBaseline="middle";let O=54;do b.font=`800 ${O}px "Baloo 2","Trebuchet MS",sans-serif`,O-=3;while(b.measureText(h).width>226&&O>16);b.fillText(h,128,44);let z=new ts(P);return z.colorSpace=_n,z},q=(h,v,E,P,b,O)=>{let z=new Re(new li(v,E),new Mn({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));return z.position.set(P,b,O),z.rotation.y=P>0?C:-C,z},yt=[null,["#e23b32","#ffd3cc"],["#e2b548","#fff3bd"],["#ffffff","#8b939b"],null],ut=(h,v)=>I([m(M(.5,.5,.26,24),h,0,0,0,0,0,C),m(M(.36,.36,.3,24),v,0,0,0,0,0,C),m(M(.13,.13,.36,12),h,0,0,0,0,0,C),m(y(.33,.65,.14,.02),h),m(y(.33,.14,.65,.02),h)]);function Ct(h,v,E=[0,0,0],P=!1){let b=Y[v],O=be[h.trim];p=h.trim?O:null;let z=qe(h.kind,b);p=null;let $=h.kind<2;if(!h.kind&&h.trim){let W=z.children.find(dt=>dt.material===g);W&&(W.material=g.clone(),W.material.color.set(O))}if(lt(z,h.wheels),P)return z;let K=new ln;if(z.add(K),je[h.front]){let W=I(je[h.front](h.trim?O:"#e2b548"));W.position.set(0,h.front===2?1:.98,De[h.kind]+.12),K.add(W)}if($&&Ee[h.chimney]){let W=I(Ee[h.chimney](h.trim?O:"#e2b548"));W.position.set(0,h.kind?3.72:3.25,G[h.kind]),K.add(W)}if(Lt[h.top]){let W=I(Lt[h.top]());W.position.set(0,Te[h.kind],Ce[h.kind]);let dt=Je[h.top];if(dt){let Bt=N(`<text y="1" text-anchor="middle" dominant-baseline="central" style="font:800 24px 'Trebuchet MS',sans-serif" fill="${dt[1]}">${dt[0]}</text>`);for(let jt=0;jt<4;jt++){let le=q(Bt,.7,.7,0,.38,0);le.rotation.y=jt*C,le.position.set(Math.sin(jt*C)*.381,.38,Math.cos(jt*C)*.381),W.add(le)}}W.name="top",K.add(W)}if(h.name){let W=w(h.name,"#2a1520","#fff");for(let dt of[-1,1]){let Bt=rt(z,1.2,-1.35,dt)||{x:dt*.95};K.add(q(W,1.3,.4,Bt.x+dt*.015,1.22,-1.35))}}return Dt(z,E),z}function Dt(h,v){h.ups?.removeFromParent();let E=h.ups=new ln;if(h.add(E),v[1]){let P=I([m(new Ye(.26,.1,10,18,Math.PI),"#e8433c",0,0,0,C,0,0),...ht(b=>[m(M(.1,.1,.22,12),"#e8433c",b*.26,0,.1,C),m(M(.105,.105,.14,12),"#ffffff",b*.26,0,.26,C)])]);P.scale.setScalar(.8+v[1]*.22),P.position.set(0,.55,2.62),E.add(P)}for(let P=0;P<v[0];P++)for(let b of[-1,1]){let O=I([m(M(.11,.15,.6,14),"#aab3bb",0,0,0,C),m(new cn(.12,.45,12),"#ff7a2e",0,0,-.5,-C),m(new cn(.07,.28,10),"#ffd23f",0,0,-.46,-C)]);O.position.set(b*1.02,.85+P*.32,-1.95),E.add(O)}if(v[2])for(let P of h.wheels){let b=I([0,1,2,3].map(O=>m(new Ye(.13+v[2]*.015,.035,6,14),"#3fc27a",0,O*.085,0,C)));b.position.set(P.position.x*1.32,.78,P.position.z),E.add(b)}}function lt(h,v){v&&h.wheels.forEach((E,P)=>{let[b,O]=yt[v]||[ve[P%5],"#ffffff"],z=ut(b,O);E.geometry=z.geometry})}let ct=(h,v,E,P)=>{let b=new ln;if(h.add(b),v.side&&t.sidePic){let O=N(t.sidePic(v.side));for(let z of[-1,1])for(let $ of[-.5,.5])b.add(q(O,.62,.62,z*(P+.012),1.44,$*E))}if(v.lights){let O=[];for(let z of[-1,1])for(let $=-2;$<=2;$++){let K=$*E*.42,W=z*(P+.06);v.lights===1&&O.push(m(D(.1,10),ve[$+2],W,1.86,K)),v.lights===2&&O.push(m(new cn(.2,.32,3),ve[$+2],W,1.72,K,Math.PI,0,0,.25,1,1)),v.lights===3&&$%2===0&&O.push(m(M(.12,.12,.26,10),"#fff3b0",W+z*.06,1.8,K),m(new cn(.16,.14,10),"#8a6114",W+z*.06,2,K))}if(v.lights===4)for(let z of[-1,1])for(let $=0;$<12;$++)O.push(m(M(.07,.07,E*2/12,10),$%2?"#e23b32":"#ffffff",z*(P+.05),1.86,($-5.5)*E*2/12,C));b.add(I(O))}};function Pt(h,v,E){let P=Y[v],b=new ln,O=[3,4,6,7].includes(h.kind)&&!h.load,z=Ct(h,v,E),$;O?(p=h.trim?be[h.trim]:null,$=ae(h.kind,P),p=null):$=Wt([...mt(P,2.6),...ie[h.load]().map(Bt=>h.load&&h.load<3||h.load===3?Bt.scale(.9,1,.82):Bt.scale(1,1,.78))],1.3),lt($,h.wheels),ct($,h,1.2,O?.95:.99);let K,W=h.car;W<3?K=[tt(1.75,.36,3.2,.12,"#23262b",0,.75,0),tt(1.8,1.75,3.3,.16,"#fff2c2",0,1.8,0),tt(1.84,.55,3.3,.05,P,0,1.22,0),...[-1.1,-.37,.37,1.1].map(Bt=>tt(1.86,.55,.5,.06,"#bfe9f7",0,2.1,Bt)),tt(2,.2,3.5,.1,W===2?"#ffffff":P,0,2.76,0),...W===2?[-1.35,-.45,.45,1.35].map(Bt=>tt(2.03,.22,.42,.06,P,0,2.76,Bt)):[],...W===1?[-1.1,0,1.1].map(Bt=>m(fe(qt(.42)).rotateX(-C),"#ffd23f",0,2.92,Bt)):[],ot(1.72),ot(-1.72)]:K=[...mt(Ot[W]||P,3.3),...pe[W]()];let dt=Wt(K,1.65);return lt(dt,h.wheels),ct(dt,h,1.5,W<3?.94:.99),z.position.z=3.1,$.position.z=3.1-2.25-1.3-.35,dt.position.z=$.position.z-1.3-1.65-.35,b.add(z,$,dt),b.eng=z,b.wheels=[...z.wheels,...$.wheels,...dt.wheels],b}let F=new Aa;function rt(h,v,E,P,b=!1){let O=h.userData.body;O.updateWorldMatrix(!0,!1);let z=b?s(E,v,6):s(P*4,v,E),$=b?s(0,0,-1):s(-P,0,0);O.localToWorld(z),$.transformDirection(O.matrixWorld),F.set(z,$);let K=F.intersectObject(O,!1)[0];if(!K)return null;let W=O.worldToLocal(K.point.clone());return W.n=K.face.normal.clone(),W}f.shadowMap.enabled=!0,f.shadowMap.type=bs,f.toneMapping=Ra,f.toneMappingExposure=.95;let j=new Rn(40,1,.2,120);{let h=new Tr(f);x.environment=h.fromScene(new tc,.04).texture,x.environmentIntensity=.55,h.dispose()}let wt=new Ta("#fff0d8",2.6);wt.position.set(7,13,8),wt.castShadow=!0,wt.shadow.mapSize.set(l?1024:1536,l?1024:1536),wt.shadow.normalBias=.04,Object.assign(wt.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:2,far:34}),x.add(wt,wt.target,new Ma("#fff8ec","#9a7a58",.9));let bt=h=>new Mn({roughness:.8,...h}),Tt=new ln,Zt=-.14,ye=(h,v)=>{let E=I(h,v);return Tt.add(E),E},Mt=[];Tt.position.y=Zt,x.add(Tt);{let h=T(256,256,(b,O)=>{b.fillStyle="#c9bfb2",b.fillRect(0,0,O,O);for(let z=0;z<2;z++)for(let $=0;$<2;$++)b.fillStyle=(z+$)%2?"#bdb2a4":"#cfc6ba",b.fillRect(z*128+2,$*128+2,124,124);for(let z=0;z<900;z++)b.globalAlpha=.06,b.fillStyle=z%2?"#fff":"#5a4a3a",b.fillRect(a()*O,a()*O,3,2)},[9,9]),v=new Re(new li(40,40),bt({map:h,roughness:.55}));v.rotation.x=-C,v.receiveShadow=!0,Tt.add(v);let E=T(512,512,(b,O)=>{b.fillStyle="#e8d3b4",b.fillRect(0,0,O,O);for(let z=0;z<16;z++)for(let $=-1;$<9;$++)b.fillStyle=["#d9a878","#d29c6b","#deb084","#cf9562"][($*7+z*3+64)%4],b.fillRect($*64+z%2*32+2,z*32+2,60,28)},[7,2.5]);for(let b=0;b<4;b++){let O=new Re(new li(40,13),bt({map:E}));O.position.set(Math.sin(b*C)*-20,6.5,Math.cos(b*C)*-20),O.rotation.y=b*C,Tt.add(O);let z=new ln;z.position.copy(O.position),z.rotation.y=O.rotation.y,Tt.add(z);let $=[tt(40,.9,.3,.02,"#7a4a35",0,-6,.15),tt(40,.4,.5,.02,"#7a4a35",0,6.3,.2)];for(let W of[-11,11])$.push(tt(6,4.4,.2,.05,"#ffffff",W,1,.1),tt(5.4,3.8,.25,.03,b%2?"#a9dcf5":"#bfe9f7",W,1,.12),tt(.2,4,.3,.02,"#ffffff",W,1,.14),tt(5.6,.2,.3,.02,"#ffffff",W,1,.14),tt(6.4,.3,.7,.05,"#ffffff",W,-1.3,.3));if(b%2){$.push(tt(9,3.4,.2,.05,"#8d5a34",0,1.6,.1),tt(9.6,.35,2.2,.06,"#b57a49",0,-2.4,1.2));for(let W=0;W<6;W++)$.push(tt(1.45,1,.12,.04,ve[W%5],-4+W*1.6,-3.5,2.1),m(D(.12,8),"#ffffff",-4+W*1.6,-3.5,2.22));$.push(tt(9.3,2,2,.05,"#7a5236",0,-3.6,1.05));for(let W=0;W<5;W++)$.push(m(M(.1,.1,1.7,10),W%2?"#c9ccd1":"#d9432f",-3.4+W*1.7,1.5,.3,0,0,.12),W%2?m(new Ye(.28,.12,8,14,4.6),"#c9ccd1",-3.3+W*1.7,2.5,.3,0,0,2.4):tt(.9,.42,.4,.05,"#7f878e",-3.35+W*1.7,2.4,.35,0,0,.12));for(let W=0;W<7;W++)$.push(m(M(.32,.32,.6,14),Y[W],-3.6+W*.9,-1.9,1.3),m(M(.34,.34,.08,14),"#e6ebef",-3.6+W*.9,-1.57,1.3))}else{$.push(tt(.5,8.8,.5,.06,"#ffd23f",-3.4,-2.1,.25),tt(.5,8.8,.5,.06,"#ffd23f",3.4,-2.1,.25),tt(7.3,.6,.5,.06,"#ffd23f",0,2.5,.25));let W=new Re(new li(6.4,8.8),new zi({map:T(64,128,(Bt,jt,le)=>{let ee=Bt.createLinearGradient(0,0,0,le);ee.addColorStop(0,"#7fc8f0"),ee.addColorStop(.62,"#d7f1ff"),ee.addColorStop(.63,"#8ccb62"),ee.addColorStop(1,"#6fae4b"),Bt.fillStyle=ee,Bt.fillRect(0,0,jt,le)}),toneMapped:!1}));W.position.set(0,-2.1,.05),z.add(W);let dt=I([tt(6.4,8.8,.16,.04,"#4f8fbd",0,0,0),...[0,1,2,3,4,5].map(Bt=>tt(6.2,.12,.26,.02,"#3a6f97",0,-3.6+Bt*1.45,0))]);dt.castShadow=!1,dt.position.set(0,-2.1,.16),z.add(dt),Mt[b/2]=dt}let K=I($);K.castShadow=!1,z.add(K)}let P=[m(M(6.6,6.7,.1,64),"#8d949b",0,0,0),m(M(6.2,6.2,.1,64),"#b98a5c",0,.01,0)];ye(P).receiveShadow=!0,ye([...ht(b=>[tt(.16,.14,39.6,.03,"#8a939b",b*et,.02,0)]),...[...Array(30)].map((b,O)=>tt(2.6,.1,.42,.03,"#7a4a2c",0,.02,(O-14.5)*1.3))])}let te={x:0,y:1.7,z:0,d:13,a:.8,p:.3},Qt={...te},xt={...te},xe={x:0,y:0,w:1,h:1},We=1,$e=1,tn=3,sn=h=>{Object.assign(Qt,h);let v=Math.PI*2;if(h.a!==void 0)for(;Qt.a-xt.a>Math.PI;)Qt.a-=v;for(;xt.a-Qt.a>Math.PI;)Qt.a+=v};function Va(h){let v=o?1:1-Math.exp(-h*5.5),E=0;for(let b in xt){let O=Qt[b]-xt[b];E+=Math.abs(O),xt[b]+=O*v}let P=Math.cos(xt.p);return j.position.set(xt.x+Math.sin(xt.a)*P*xt.d,Math.max(.5,xt.y+Math.sin(xt.p)*xt.d),xt.z+Math.cos(xt.a)*P*xt.d),j.lookAt(xt.x,xt.y,xt.z),E}let Is=[8,6],Pn=(h,v)=>{Is[0]=h,Is[1]=v;let E=Math.tan(j.fov*Math.PI/360);return Math.min(18.5,Math.max(v/2/E,h/2/(E*j.aspect))*1.08)};function Wn(){let h=i.getBoundingClientRect();We=h.width||1,$e=h.height||1,wf();let v=n("q-c");v.style.left=xe.x+"px",v.style.top=xe.y+"px",f.setSize(xe.w,xe.h),j.aspect=xe.w/xe.h,j.updateProjectionMatrix(),Tf(),tn=3}let Wi=[],Wa=new yi(1,8,6),qa={},Ps=l?50:110;function Ls(h,v,E="#ffffff",P=.2,b=.8,O=0,z=1){if(o&&P<.3)return;let $=Wi.find(K=>K.t<=0);if(!$){if(Wi.length>=Ps)return;$={o:new Re(Wa,null)},$.o.castShadow=!1,x.add($.o),Wi.push($)}$.o.material=qa[E]||=new Mn({color:E,roughness:.6,emissive:E,emissiveIntensity:.25,transparent:!0,opacity:E==="#ffffff"?.8:.95}),$.o.position.copy(h),$.v=v,$.t=$.L=b,$.s=P,$.g=O,$.w=z,$.o.visible=!0}let di=(h,v,E=9,P=3,b=.12,O=7)=>{for(let z=0;z<E;z++)Ls(h.clone(),s((a()-.5)*P,a()*P*.8+.6,(a()-.5)*P),Array.isArray(v)?v[z%v.length]:v,b*(.7+a()*.7),.55+a()*.4,O)};function ls(h){let v=0;for(let E of Wi)if(E.t>0){v++,E.t-=h,E.v.y-=E.g*h,E.o.position.addScaledVector(E.v,h);let P=1-E.t/E.L;E.o.scale.setScalar(E.s*(1+P*E.w)*(E.t<E.L*.3?E.t/E.L/.3:1)),E.t<=0&&(E.o.visible=!1)}return v}let ni=[],Be=(h,v,E)=>{o&&(h=Math.min(h,1));let P={t:0,ms:h,f:v,end:E};return ni.push(P),P},Xa=h=>h<.5?4*h*h*h:1-(-2*h+2)**3/2,en=(h,v)=>{let E={t:0,ms:h,f(){},end:v};return ni.push(E),E};function ec(h){for(let v of[...ni]){v.t+=h*1e3;let E=Math.min(1,v.t/v.ms);v.f(Xa(E)),E>=1&&(ni.splice(ni.indexOf(v),1),v.end?.())}return ni.length}let he=null,nc=null,S=1,U=[],Z=null,V=null,J=0,pt=!1,Yt=0,It=0,Nt=0,Ut=null,ce=h=>h[oe()*h.length|0],oe=()=>Math.random(),zt=h=>{h=[...h];for(let v=h.length-1;v>0;v--){let E=oe()*(v+1)|0;[h[v],h[E]]=[h[E],h[v]]}return h},Ae=new zi({color:"#ffd23f",transparent:!0,depthTest:!1}),rn=new Ye(1,.13,8,28),ze=[...Array(14)].map(()=>{let h=new Re(rn,Ae);return h.visible=!1,h.renderOrder=9,x.add(h),h}),Me=(h,v,E,P={})=>{let b={at:h,n:v,tap:E,r:.3,on:he,ring:!0,...P};return U.push(b),b},Ve=h=>{let v=U.indexOf(h);v>=0&&U.splice(v,1)},$t=new k,dn=new k,Ne=h=>(h.on.updateWorldMatrix(!0,!1),$t.copy(h.at),h.on.localToWorld($t)),Ln=h=>{if(!h.n)return!0;let v=Ne(h);return dn.copy(h.n).transformDirection(h.on.matrixWorld),dn.dot(dn.clone().subVectors(j.position,v).normalize())>.12},fn=h=>{let v=Ne(h).clone().project(j);return[xe.x+(v.x+1)/2*xe.w,xe.y+(1-v.y)/2*xe.h]},cs=()=>S<3||Nt>9;function fi(h){let v=0;if(pt&&cs()){for(let E of U)if(E.ring&&Ln(E)&&v<ze.length){let P=ze[v++];P.visible=!0,P.position.copy(Ne(E)),P.quaternion.copy(j.quaternion),P.scale.setScalar(E.r*(1+Math.sin(h*5)*.08))}}for(;v<ze.length;v++)ze[v].visible=!1;Ae.opacity=.65+Math.sin(h*5)*.3}function ii(h,v,E){if(!pt)return!1;let P=null;for(let b of U){if(E&&!b.rub||!Ln(b))continue;let[O,z]=fn(b),$=Math.hypot(O-h,z-v);$<(E?44:Math.max(46,Math.min(74,$e*.1)))&&(!P||$<P.d)&&(P={t:b,d:$})}return P?(Nt=0,tn=3,P.t.tap(P.t),!0):!1}let Se=h=>{Yt++,u("no"),an(h)},Ke=h=>s(h.x,h.y,h.z),Sn=(h,v=he)=>v.localToWorld(h.clone()),Ge=h=>h>0?C:-C,on="#aab3bb",qn=()=>[m(M(.1,.1,.09,6),"#e2b548",0,0,0,0,0,C),m(M(.045,.045,.12,8),"#7f878e",0,0,0,0,0,C)],Xn=(h,v)=>{let E=n("q-tray");E.hidden=!h,h&&(en(30,()=>Z&&rc()),E.innerHTML=h.map((P,b)=>`<button data-i="${b}" ${P.l?`aria-label="${P.l}"`:""} ${P.c?`class="${P.c}"`:""}>${P.h}</button>`).join(""),E.onclick=P=>{let b=P.target.closest("button");b&&pt&&(Nt=0,tn=3,v(+b.dataset.i,b))})},hs=h=>{h?.classList.remove("no"),h?.offsetWidth,h?.classList.add("no")},Ya=(h,v="-26 -24 52 48")=>`<svg viewBox="${v}" aria-hidden="true">${h}</svg>`,ic='stroke="#2a1520" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"',bn=(h,v=he)=>(v.add(h),(V||=[]).push(h),h),sc=()=>{oc=0,U=[],V?.forEach(h=>h.removeFromParent()),V=null,Xn(null),Ut=null},Yn=h=>{pt=!1,tn=3,Uf(h)},_f=(h,v,E,P,b=1)=>{let O=h.position.clone();Be(E,z=>{h.position.lerpVectors(O,v,z),h.position.y+=Math.sin(z*Math.PI)*b},P)};function $a(h,v,E){let P=Z=new ln;P.position.set(3.1,2.05,0),P.rotation.y=C;let b=Math.min(1,3.6/h);P.scale.setScalar(b);let O=I([tt(h+.5,v+.5,.3,.12,"#5b6068",0,0,-.32),tt(h+.1,v+.1,.1,.03,"#26303a",0,0,-.16),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(K=>m(M(.09,.09,.1,10),"#e2b548",K[0]*(h/2+.12),K[1]*(v/2+.12),-.14,C)),tt(.5,.18,1.9/b,.05,"#5b6068",-h/4,-v/2+.1,-1.2/b),tt(.5,.18,1.9/b,.05,"#5b6068",h/4,-v/2+.1,-1.2/b)]);P.add(O);let z=I([tt(h+.5,v+.5,.14,.1,Y[qi],(h+.5)/2,0,0),tt(.16,.5,.2,.04,"#e2b548",h+.15,0,.1),...[-1,1].map(K=>tt(h-.3,.07,.05,.02,"#fff7e6",(h+.5)/2,K*(v/2-.05),.08))]),$=new ln;return $.position.set(-(h+.5)/2,0,.06),$.add(z),P.add($),he.add(P),P.w=h,P.h=v,rc(),u("clunk"),pt=!1,en(500,()=>{Be(700,K=>{$.rotation.y=-2.7*K},()=>{$.visible=!1,pt=!0,E(P)})}),P}let rc=()=>{let h=Z.scale.x,v=Xi()?150:$e<481?104:128,E=n("q-tray").hidden?16:n("q-tray").offsetHeight+24,P=Math.tan(j.fov*Math.PI/360),b=(Z.h+.7)*h,O=(Z.w+.9)*h,z=Math.max(b/2/P*$e/Math.max(80,$e-v-E),O/2/(P*We/$e)),$=(v+$e-E)/2-$e/2;sn({x:3.1,y:he.position.y+2.05+(Xi()?.25:1)*$/$e*2*P*z,z:0,a:C,p:.015,d:z})},Wh=()=>{Z?.removeFromParent(),Z=null},vf=()=>[[.9,-1.9],[.9,-1],[.9,.1],[.9,1.2],[.9,1.95]],ac=(h,v=.2,E="#fff6c9")=>h==="star"?m(fe(qt(v*1.35),.16),E):h==="square"?tt(v*1.8,v*1.8,.2,.04,E,0,0,0):m(M(v*1.05,v*1.05,.2,22),E,0,0,0,C),yf=h=>Ya(h==="star"?`<path d="M0 -22L6.500 -7L22 -6L10 4.500L14 20L0 11.500L-14 20L-10 4.500L-22 -6L-6.500 -7Z" fill="#fff6c9" ${ic}/>`:h==="square"?`<rect x="-16" y="-16" width="32" height="32" rx="3" fill="#fff6c9" ${ic}/>`:`<circle r="18" fill="#fff6c9" ${ic}/>`),$n={wheel:{n:"Wheel",s:"Tap the jack to lift the engine!",clue:"It goes bump, bump, bump!",i:'<circle r="17" fill="#33373d" stroke="#2a1520" stroke-width="2.500"/><circle r="11" fill="#f7e6c4"/><path d="M0 -14V14M-14 0H14" stroke="#33373d" stroke-width="4"/>',start(){let h=S>2&&oe()<.5?-1:1,v=he.wheels.find(ee=>ee.position.x*h>0&&ee.position.z*(oe()<.5?1:-1)>0)||he.wheels[1],E=v.position.z,P=v.position.clone(),b=h*(et+.24);v.rotation.z=.16,v.scale.set(1,.88,1.05),sn({x:h*.8,y:.9,z:E*.8,a:Ge(h)+.25*h,p:.2,d:Pn(5.4,4.4)});let O=I([tt(.9,.14,.7,.04,"#d3203a",0,.07,0),m(M(.16,.2,.35,12),"#d3203a",0,.26,0)]),z=I([m(M(.1,.1,.6,12),on,0,.2,0),tt(.5,.1,.4,.03,"#33373d",0,.52,0)]),$=E>0?-.2:.2;O.position.set(h*.95,Zt,$),z.position.set(h*.95,Zt,$),x.add(O,z),V=[O,z];let K=0,W=[0,1,2].map(ee=>{let ft=I(qn());return ft.position.set(b-h*.02,P.y+Math.cos(ee*2.09)*.24,E+Math.sin(ee*2.09)*.24),bn(ft)}),dt=Me(s(h*1.05,.3,$),null,()=>{K++,u("ratchet");let ee=he.position.y;Be(260,ft=>{he.position.y=ee+.16*ft,z.position.y=Zt+he.position.y*.98}),K>2&&(Ve(dt),an("Take off the nuts!"),W.forEach(Bt))},{on:x,r:.42}),Bt=(ee,ft)=>{let gt=Me(ee.position.clone(),s(h,0,0),()=>{Ve(gt),u("ratchet");let me=ee.position.clone();Be(420,Ht=>{ee.position.x=me.x+h*Ht*.9,ee.rotation.x=Ht*14,ee.position.y=me.y-Ht*Ht*.5},()=>{ee.visible=!1,W.every(Ht=>!Ht.visible)&&jt()})},{r:.13})},jt=()=>{pt=!1,u("clunk");let ee=v.position.clone();Be(900,ft=>{v.position.set(ee.x+h*ft*2.4,ee.y-he.position.y*Math.min(1,ft*2.5),ee.z+ft*1.2),v.rotation.x=ft*6},()=>{v.visible=!1,pt=!0,an("Which wheel is the right size?");let ft=new Re(new Ye(.5,.04,8,30),new zi({color:"#ffffff"}));ft.rotation.y=C,ft.position.copy(P),ft.position.x=b,bn(ft);let gt=zt(S>2?[.68,.84,1,1.18]:[.6,1,1.4]);Ut=()=>le(gt.indexOf(1)),Xn(gt.map(me=>({l:"Wheel",h:Ya(`<g transform="scale(${me*.92})">${$n.wheel.i}</g>`,"-25 -25 50 50")})),(me,Ht)=>{if(gt[me]===1)return le(me);hs(Ht),Se(gt[me]>1?"Too big! Try another one.":"Too small! Try another one.")})})},le=()=>{Xn(null),Ut=null,pt=!1,v.visible=!0,v.rotation.set(0,0,0),v.scale.set(1,1,1);let ee=s(h*3,.5-he.position.y,E+.5);Be(800,ft=>{v.position.lerpVectors(ee,P,ft),v.rotation.x=-ft*5},()=>{V.at(-1).visible=!1,u("clunk"),pt=!0,an("Put the nuts back on!");let ft=0;W.forEach((gt,me)=>{let Ht=s(b-h*.02,P.y+Math.cos(me*2.09)*.24,E+Math.sin(me*2.09)*.24),Rt=Me(Ht,s(h,0,0),()=>{Ve(Rt),gt.visible=!0,gt.position.copy(Ht),u("ratchet"),Be(350,At=>{gt.rotation.x=-At*10,gt.position.x=Ht.x+h*.5*(1-At)},()=>{if(++ft>2){W.forEach(St=>{v.attach(St)});let At=he.position.y;pt=!1,Be(500,St=>{he.position.y=At*(1-St),z.position.y=Zt+he.position.y*.98},()=>{W.forEach(St=>St.removeFromParent()),u("clunk"),Yn("A new wheel!")})}})},{r:.13})})})}}},wash:{n:"Wash",s:"So muddy! Rub the mud away!",clue:"It is brown and sticky all over!",i:'<rect x="-19" y="-7" width="32" height="21" rx="6" fill="#ffd23f" stroke="#2a1520" stroke-width="2.500"/><circle cx="10" cy="-12" r="7" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/><circle cx="-4" cy="-14" r="5" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/>',start(){let h=S>1?[1,-1]:[1];sn({x:0,y:1.6,z:0,a:C-.35,p:.2,d:Pn(6,4.6)});let v=0;for(let E of h)for(let P=0;P<(S>1?6:8);P++){let b=-1.8+P%4*1.12+oe()*.4,O=[1.35,2.05,1.7,1.25,2.2,1.5,1.9,1.4][P]+oe()*.15,z=rt(he,O,b,E);if(!z)continue;let $=I([m(D(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1),m(D(.17,8),"#93683f",.02*E,.12,.2,0,0,0,.4,1,1),m(D(.13,8),"#7a5230",0,-.24,-.24,0,0,0,.4,1,1)]);$.position.copy(z),$.rotation.x=oe()*6,bn($),v++;let K=S>2?3:2,W=Me(Ke(z),s(E,0,0),()=>{let dt=performance.now();dt-(W.last||0)<110||(W.last=dt,K--,u("scrub"),di(Sn(z),["#d5f1ff","#ffffff"],5,2,.13,2),$.scale.multiplyScalar(.72),K<1&&($.visible=!1,Ve(W),--v?h.length>1&&!U.some(Ln)&&!W.told&&an("Turn the train round!"):Yn("Sparkling clean!")))},{r:.36,rub:!0,ring:S<2})}Ut=()=>{let E=U[0];sn({a:Ge(E.n.x)-.3*E.n.x}),en(500,()=>{let P=U[0];if(P)for(let b=0;b<4;b++)P.last=0,P.tap()})}}},oil:{n:"Oil",s:"The wheels squeak! Give each one some oil!",clue:"Squeak, squeak! What a noise!",i:'<path d="M-18 14V-3H4V14Z" fill="#e8433c" stroke="#2a1520" stroke-width="2.500"/><path d="M4 2L20 -14M-14 -3Q-7 -14 0 -3" fill="none" stroke="#2a1520" stroke-width="3.500" stroke-linecap="round"/><path d="M19 -6Q26 3 19 5Q12 3 19 -6Z" fill="#2a1520"/>',start(){sn({x:0,y:1.1,z:0,a:C-.3,p:.22,d:Pn(6,4.4)});let h=4;he.wheels.forEach((v,E)=>{let P=Math.sign(v.position.x),b=s(P*(et+.24),v.position.y,v.position.z),O=I([m(D(.15,12),"#b5642c")]);O.position.copy(b),bn(O);let z=2,$=Me(b,s(P,0,0),()=>{z--,u("drip");for(let K=0;K<4;K++)Ls(Sn(s(b.x+P*.1,b.y+.3+K*.08,b.z)),s(0,-1.5,0),"#3a2a18",.06,.4,6);if(z<1){Ve($);let K=I([m(D(.15,12),"#ffd23f")]);K.position.copy(b),O.visible=!1,bn(K),v.squeak=0,--h?U.some(Ln)||an("Turn the train round!"):Yn("No more squeaks!")}},{r:.3})}),Ut=()=>{let v=U[0];sn({a:Ge(v.n.x)-.3*v.n.x}),en(500,()=>{v.tap(),U.includes(v)&&v.tap()})}}},leak:{n:"Leaks",s:"Steam is leaking! Tap the holes to patch them!",clue:"Hiss! Steam comes out of the sides!",i:'<path d="M-15 6Q-26 4 -22 -6Q-22 -15 -12 -14Q-6 -24 4 -17Q16 -20 16 -8Q16 0 8 2Z" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2.500"/><rect x="-6" y="-2" width="24" height="18" rx="3" fill="#aab3bb" stroke="#2a1520" stroke-width="2.500"/>',start(){sn({x:0,y:1.6,z:.1,a:C-.35,p:.2,d:Pn(6,4.4)});let h=zt([[2.05,-1.3,1],[1.5,.2,1],[1.9,1.2,1],[1.35,-.6,1],[1.9,-.9,-1],[1.6,.6,-1],[1.4,1.4,-1]].filter(E=>S>1||E[2]>0)).slice(0,S>1?5:3),v=h.length;Ti=[],h.forEach(([E,P,b])=>{let O=rt(he,E,P,b)||s(b*.95,E,P),z={p:Ke(O),s:b};Ti.push(z);let $=I([m(D(.13,10),"#141014",0,0,0,0,0,0,.3,1,1)]);$.position.copy(O),bn($);let K=Me(Ke(O),s(b,0,0),()=>{Ve(K),Ti.splice(Ti.indexOf(z),1);let W=I([tt(.07,.46,.52,.03,on,0,0,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(Bt=>m(D(.045,8),"#5b6068",b*.045,Bt[0]*.16,Bt[1]*.19))]);W.position.copy(O),W.position.x+=b*.02,bn(W);let dt=W.position.x;Be(220,Bt=>{W.position.x=dt+b*(1-Bt)*.8},()=>u("hammer")),--v?U.some(Ln)||an("Turn the train round!"):(Ti=[],Yn("No more leaks!"))},{r:.32})}),Ut=()=>{let E=U[0];sn({a:Ge(E.n.x)-.3*E.n.x}),en(450,()=>E.tap())}}},bolts:{n:"Bolts",s:"Loose bolts! Tap them until they are tight!",clue:"Rattle, rattle! Something is loose!",i:'<path d="M16 0L8 14H-8L-16 0L-8 -14H8Z" fill="#c9d0d6" stroke="#2a1520" stroke-width="2.500"/><circle r="6.500" fill="#7f8890"/>',start(){sn({x:0,y:1,z:0,a:C-.25,p:.16,d:Pn(6,4)});let h=S>1?[1,-1]:[1],v=[];for(let b of h)for(let[O,z]of vf()){let $=I(qn().map(W=>W.scale(1.25,1.25,1.25))),K=rt(he,O-.12,z,b)||s(b*.9,O-.12,z);$.position.copy(K),bn($),v.push({m:$,p:K,s:b,loose:!0})}let E=S>2?zt(v).slice(0,5):v;for(let b of v)E.includes(b)||(b.loose=!1);let P=E.length;S>2&&an("Some bolts wobble. Find them!"),Ns=E,v.forEach(b=>{let O=b.p.x;b.loose&&(b.m.position.x=O+b.s*.17);let z=2,$=Me(Ke(b.p),s(b.s,0,0),()=>{if(!b.loose){Se("That one is tight already!");return}z--,u("ratchet");let K=b.m.position.x;Be(240,W=>{b.m.rotation.x+=.35,b.m.position.x=K-b.s*.085*W}),z<1&&(b.loose=!1,Ve($),--P?Ns.some(W=>W.loose&&Math.sign(W.s)===Math.sign(Math.sin(xt.a)))||an("Turn the train round!"):(Ns=[],Yn("Nice and tight!")))},{r:.2,ring:b.loose})}),Ut=()=>{let b=E.find(z=>z.loose),O=U.find(z=>z.at.distanceTo(b.p)<.01);sn({a:Ge(b.s)-.25*b.s}),en(450,()=>{O.tap(),U.includes(O)&&O.tap()})}}},dents:{n:"Dents",s:"Bang out the bumps with the hammer!",clue:"Bonk! It drove into a tree!",i:'<g transform="rotate(-40)"><rect x="-3" y="-8" width="6" height="28" rx="2" fill="#bd8856" stroke="#2a1520" stroke-width="2.500"/><rect x="-14" y="-18" width="28" height="13" rx="3" fill="#8d969e" stroke="#2a1520" stroke-width="2.500"/></g>',start(){sn({x:0,y:1.6,z:0,a:C-.3,p:.2,d:Pn(6,4.4)});let h=[[1.9,-1.5,1],[1.7,.3,1],[1.6,1.3,1],[1.9,-1,-1],[1.6,.9,-1]].filter(E=>S>1||E[2]>0),v=h.length;h.forEach(([E,P,b])=>{let O=rt(he,E,P,b)||s(b*.95,E,P),z=new Re(new yi(.34,18,12),bt({color:new _e(Y[qi]).multiplyScalar(.32),roughness:.5}));z.scale.set(.07,1,1.15),z.position.copy(O),bn(z);let $=3,K=Me(Ke(O),s(b,0,0),()=>{$--,u("hammer"),di(Sn(O),"#ffd23f",5,3,.07,6);let W=z.scale.y;Be(130,dt=>{z.scale.y=W-.3*dt,z.scale.z=(W-.3*dt)*1.15}),$<1&&(Ve(K),en(140,()=>z.visible=!1),--v?U.some(Ln)||an("Turn the train round!"):Yn("Smooth again!"))},{r:.36})}),Ut=()=>{let E=U[0];sn({a:Ge(E.n.x)-.3*E.n.x}),en(450,()=>{for(let P=0;P<3&&U.includes(E);P++)E.tap()})}}},lamp:{n:"Lamp",s:"The lamp is broken! Tap it to take it out!",clue:"It cannot see in the dark!",i:'<circle r="19" fill="#ffe27a" opacity=".6"/><circle r="12" fill="#fff6c9" stroke="#2a1520" stroke-width="2.500"/>',start(){let h=rt(he,1.02,0,1,!0),v=(h?h.z:2.2)+.1,E=ce(["round","star","square"]),P=I([tt(.7,.6,.24,.08,"#33373d",0,0,0)]),b=I([ac(E,.2,"#5b6068"),tt(.05,.3,.22,.01,vt,.03,.02,.01,0,0,.6)]);P.position.set(0,1.05,v),b.position.set(0,1.05,v+.12),bn(P),bn(b),sn({x:0,y:1.35,z:1.6,a:.35,p:.12,d:Pn(3.6,3.4)});let O=3,z=Me(s(0,1.05,v+.2),null,()=>{if(O--,u("ratchet"),Be(200,()=>{b.rotation.z+=.09}),O<1){Ve(z),pt=!1,u("clunk");let $=b.position.clone();Be(700,K=>{b.position.set($.x+K*2,$.y+K-K*K*2.4,$.z+K*1.2),b.rotation.z=K*7},()=>{b.visible=!1,pt=!0;let K=I([ac(E,.2,"#0c0a0c")]);K.position.set(0,1.05,v+.035),bn(K),an("Which lamp fits the hole?");let W=zt(["round","star","square"]);Ut=()=>dt();let dt=()=>{Ut=null,Xn(null),pt=!1;let Bt=I([ac(E,.2)],new Mn({color:"#fff6c9",emissive:"#ffd76a",emissiveIntensity:1.3}));Bt.position.set(1.4,2.2,v+1),bn(Bt),_f(Bt,s(0,1.05,v+.12),600,()=>{u("clunk"),u("ding"),Yn("Shine a light!")},.3)};Xn(W.map(Bt=>({l:Bt+" lamp",h:yf(Bt)})),(Bt,jt)=>{W[Bt]===E?dt():(hs(jt),Se("That one doesn’t fit. Try another!"))})})}},{r:.34})}},pipes:{n:"Pipes",s:"Turn the pipes so the steam gets across!",clue:"The whistle has no steam!",i:'<path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#2a1520" stroke-width="15"/><path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#e08a5a" stroke-width="10"/>',start(){let[h,v]=[[3,2],[4,3],[5,4]][S>2?2:S>1?1:0],E=[[1,0],[0,1],[-1,0],[0,-1]],P=(K,W)=>K>=0&&W>=0&&K<h&&W<v?W*h+K:-1,b=null,O=oe()*v|0;for(let K=0;K<400&&!b;K++){let W=[[0,O]],dt={[P(0,O)]:1};for(;W.length<30;){let[Bt,jt]=W.at(-1),le=E.map(([ft,gt])=>[Bt+ft,jt+gt]).filter(([ft,gt])=>P(ft,gt)>=0&&!dt[P(ft,gt)]);if(Bt===h-1&&W.length>=h+(S>1?2:1)&&oe()<.6){b=W;break}if(!le.length)break;let ee=ce(le);W.push(ee),dt[P(...ee)]=1}}b||=[...Array(h)].map((K,W)=>[W,O]);let z=b.map(([K,W],dt)=>{let Bt=dt?b[dt-1]:[-1,W],jt=dt<b.length-1?b[dt+1]:[h,W];return[E.findIndex(le=>le[0]===Bt[0]-K&&le[1]===Bt[1]-W),E.findIndex(le=>le[0]===jt[0]-K&&le[1]===jt[1]-W)]}),$=[...Array(h*v)].map(()=>oe()<.45?[0,2]:[0,1]);b.forEach(([K,W],dt)=>{$[P(K,W)]=z[dt]}),$a(h+1.3,v+.3,K=>{let W=at=>at-(h-1)/2,dt=at=>at-(v-1)/2,Bt=new Mn({color:"#d98a5a",roughness:.35,metalness:.35}),jt=new Mn({color:"#7fd6ff",emissive:"#3aa0ff",emissiveIntensity:.7,roughness:.3}),le=b.at(-1)[1],ee=(at,Vt)=>{let re=Xe=>s(E[Xe][0]*.5,E[Xe][1]*.5,0),Ue=new vs(re(at),s(0,0,0),re(Vt)),Ie=[new Ss((at+2)%4===Vt?new xr(re(at),re(Vt)):Ue,14,.15,10),...[at,Vt].map(Xe=>{let hn=new Ye(.17,.05,8,16);return E[Xe][0]?hn.rotateY(C):hn.rotateX(C),hn.translate(E[Xe][0]*.43,E[Xe][1]*.43,0),hn})];return new Re(Ha(Ie.map(Xe=>{let hn=Xe.index?Xe.toNonIndexed():Xe;for(let ou in hn.attributes)["position","normal"].includes(ou)||hn.deleteAttribute(ou);return hn})),Bt)},ft=$.map((at,Vt)=>{let re=ee(...at),Ue=Vt%h,Ie=Vt/h|0,Xe=I([tt(.94,.94,.08,.06,"#3b4854",0,0,-.1)]);return Xe.position.set(W(Ue),dt(Ie),0),re.position.set(W(Ue),dt(Ie),.1),K.add(Xe,re),{m:re,t:at,r:0,x:Ue,y:Ie}}),gt=I([m(M(.42,.42,.5,18),"#d3203a",-(h+1)/2+.12,dt(O),.1,C),tt(.5,.18,.18,.04,"#e2b548",-(h+1)/2+.42,dt(O),.1)]),me=I([m(M(.16,.2,.6,14),"#ffc933",(h+1)/2-.08,dt(le)+.16,.1),m(D(.18,12),"#ffc933",(h+1)/2-.08,dt(le)+.5,.1),tt(.4,.18,.18,.04,"#e2b548",(h+1)/2-.36,dt(le),.1)]);K.add(gt,me);let Ht=at=>at.t.map(Vt=>(Vt+at.r)%4),Rt=()=>{let at=0,Vt=O,re=2,Ue=new Set;for(;;){let Ie=ft[P(at,Vt)];if(!Ie||Ue.has(Ie))break;let Xe=Ht(Ie);if(!Xe.includes(re))break;Ue.add(Ie);let hn=Xe[0]===re?Xe[1]:Xe[0];if(at+=E[hn][0],Vt+=E[hn][1],re=(hn+2)%4,at===h&&Vt===le)return{wet:Ue,ok:!0};if(P(at,Vt)<0)break}return{wet:Ue,ok:!1}},At=()=>{let at=Rt();return ft.forEach(Vt=>Vt.m.material=at.wet.has(Vt)?jt:Bt),tn=3,at.ok&&pt&&(pt=!1,u("air"),en(500,()=>{u("toot"),di(me.localToWorld(s((h+1)/2-.08,dt(le)+.6,.1)),"#ffffff",12,2.4,.2,-1),Yn("Full steam!")})),at};for(let at of ft){let Vt=at.t;at.r=0;do at.r=oe()*4|0;while(b.some(([re,Ue])=>re===at.x&&Ue===at.y)&&Ht(at).every(re=>Vt.includes(re)));at.m.rotation.z=at.r*C}let St=at=>{at.r=(at.r+1)%4;let Vt=Math.round(at.m.rotation.z/C)*C;u("knock"),Be(150,re=>{at.m.rotation.z=Vt+C*re},At)};ft.forEach(at=>{let Vt=s(W(at.x),dt(at.y),.2);Me(Vt,null,()=>St(at),{on:K,ring:!1})}),At(),Ut=()=>{let at=b.map(([re,Ue])=>ft[P(re,Ue)]).find(re=>{let Ue=Ht(re);return!re.t.every(Ie=>Ue.includes(Ie))});if(!at)return;let Vt=()=>{let re=Ht(at);at.t.every(Ue=>re.includes(Ue))||(St(at),en(200,Vt))};Vt()}})}},cogs:{n:"Cogs",s:"Pick the cog that fits each gap!",clue:"The engine runs, but nothing turns!",i:'<g transform="translate(-7 4)scale(1.15)">@COG@</g><g transform="translate(13 -9)scale(.7)">@COG@</g>',start(){let h=S>2?6:S>1?5:3,v,E,P=S>2?[.3,.42,.56,.72]:[.32,.5,.72];for(let b=0;b<4e3;b++){if(v=[...Array(h)].map(()=>ce(P)),S<3&&v[0]===v[1]&&v[1]===v[2])continue;E=[[0,0]];let O=!0;for(let K=1;K<h&&O;K++){O=!1;for(let W=0;W<14;W++){let dt=(oe()-.5)*2.3,[Bt,jt]=E.at(-1),le=v[K-1]+v[K],ee=[Bt+Math.cos(dt)*le,jt+Math.sin(dt)*le];if(E.every((ft,gt)=>gt===K-1||Math.hypot(ft[0]-ee[0],ft[1]-ee[1])>v[gt]+v[K]+.16)){E.push(ee),O=!0;break}}}if(!O)continue;let z=E.flatMap((K,W)=>[K[0]-v[W],K[0]+v[W]]),$=E.flatMap((K,W)=>[K[1]-v[W],K[1]+v[W]]);if(Math.max(...$)-Math.min(...$)<2.6&&Math.max(...z)-Math.min(...z)<5.2){let K=(Math.max(...z)+Math.min(...z))/2,W=(Math.max(...$)+Math.min(...$))/2;E=E.map(dt=>[dt[0]-K,dt[1]-W]);break}}$a(5.6,3.1,b=>{let O=[],z=(Rt,At)=>{let St=new ln,at=I([ke(v[Rt],.2,At)]);St.add(at),St.position.set(E[Rt][0],E[Rt][1],.05),St.i=Rt;let Vt=Rt?O[Rt-1]:null;return St.phase=0,b.add(St),St},$=E.map(Rt=>{let At=I([m(M(.075,.075,.5,12),"#e6ebef",Rt[0],Rt[1],.05,C)]);return b.add(At),At});O[0]=z(0,"#5fc46a"),O[h-1]=z(h-1,"#e8433c");let K=Rt=>(Rt%2?-1:1)*v[0]/v[Rt],W=v.map(Rt=>Math.round(Rt*17)),dt=[0];for(let Rt=1;Rt<h;Rt++){let At=Math.atan2(E[Rt][1]-E[Rt-1][1],E[Rt][0]-E[Rt-1][0]),St=(At-dt[Rt-1])*W[Rt-1]/(Math.PI*2);dt[Rt]=At+Math.PI-(.5-St)*Math.PI*2/W[Rt]}O[0].rotation.z=dt[0],O[h-1].rotation.z=dt[h-1];let Bt=[...Array(h-2)].map((Rt,At)=>At+1),jt=Bt[0],le=Bt.map(Rt=>v[Rt]),ee=zt([...new Set([...le,...P])]),ft=I([m(new Ye(.2,.05,8,22),"#ffd23f")]);b.add(ft);let gt=Rt=>{jt=Rt,ft.visible=Rt!==void 0,Rt!==void 0&&ft.position.set(E[Rt][0],E[Rt][1],.2),tn=3},me=()=>{let Rt=Bt.find(At=>!O[At]);gt(Rt),Rt===void 0&&(Xn(null),pt=!1,Ut=null,u("cogs"),us={S:O,ph:dt,ang:K},en(1500,()=>Yn("Round and round they go!")))},Ht=Rt=>{let At=jt;if(At===void 0)return;let St=z(At,"#f2b632");St.rotation.z=dt[At],O[At]=St,St.position.z=1.6,pt=!1,Be(330,at=>{St.position.z=1.6-1.55*at},()=>{u("clunk"),pt=!0,me()})};Bt.forEach(Rt=>Me(s(E[Rt][0],E[Rt][1],.2),null,()=>{O[Rt]||(gt(Rt),u("knock"))},{on:b,ring:!1,r:.3})),Ut=()=>Ht(v[jt]),Xn(ee.map(Rt=>({l:"Cog",h:Ya(`<g transform="scale(${(Rt/.72*2).toFixed(2)})">${t.cog||'<circle r="9" fill="#ffc21a"/>'}</g>`)})),(Rt,At)=>{jt!==void 0&&(Math.abs(ee[Rt]-v[jt])<.001?Ht(ee[Rt]):(hs(At),Se(ee[Rt]>v[jt]?"Too big! Try another one.":"Too small! Try another one.")))}),gt(jt)})}},wires:{n:"Wires",s:"Plug each wire into its own color!",clue:"No lights and no bell!",i:'<path d="M-22 -10C0 -10 0 10 22 10M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#2a1520" stroke-width="8"/><path d="M-22 -10C0 -10 0 10 22 10" fill="none" stroke="#e8433c" stroke-width="4.500"/><path d="M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#3aa0ff" stroke-width="4.500"/>',start(){let h=S>2||S>1?5:3,v=S>2,E=zt(["#e8433c","#3aa0ff","#ffd23f","#5fc46a","#b57bea"]).slice(0,h),P=zt([...Array(h)].map((O,z)=>z)),b=v?6:4.6;v&&an("Follow each gray wire to find its color!"),$a(b,3.2,O=>{let z=St=>(St-(h-1)/2)*(2.9/h),$=-b/2+.35,K=v?-.1:b/2-.4,W=b/2-.3,dt=St=>new Mn({color:St,roughness:.4}),Bt=-1,jt=h,le=[],ee=E.map((St,at)=>{let Vt=I([m(M(.2,.2,.3,16),St,$,z(at),.05,C),m(M(.1,.1,.4,10),"#e6ebef",$,z(at),.12,C)]);return O.add(Vt),Vt}),ft=P.map((St,at)=>{let Vt=I([m(M(.22,.22,.22,16),v?"#8b939b":E[St],K,z(at),.02,C),m(M(.11,.11,.26,12),"#0c0a0c",K,z(at),.03,C)]);return O.add(Vt),Vt});if(v){let St=zt([...Array(h)].map((at,Vt)=>Vt));P.forEach((at,Vt)=>{let re=St[Vt],Ue=(oe()-.5)*2,Ie=new mr([s(K+.2,z(Vt),.02),s(K+.7,z(Vt),.03+Vt*.05),s((K+W)/2,(z(Vt)+z(re))/2+Ue*.5,.06+Vt*.07),s(W-.65,z(re),.03+Vt*.05),s(W-.15,z(re),.02)]);O.add(new Re(new Ss(Ie,40,.052,8),dt(["#d7dde2","#aeb7bf","#8c969f","#eef2f5","#c2cad1"][Vt])),I([m(D(.2,14),E[at],W,z(re),.06)]))})}let gt=I([m(new Ye(.3,.05,8,24),"#ffffff")]);gt.visible=!1,O.add(gt);let me=St=>{Bt=St,gt.visible=St>=0,St>=0&&gt.position.set($,z(St),.12),tn=3},Ht=(St,at)=>{le[St]=1;let Vt=s($,z(St),.25),re=s(K,z(at),.2),Ue=new gr(Vt,s(Vt.x+.8,Vt.y-.1,.75),s(re.x-.8,re.y-.1,.75),re),Ie=new Re(new Ss(Ue,26,.07,8),dt(E[St]));Ie.castShadow=!0,O.add(Ie),u("zap"),di(O.localToWorld(re.clone()),["#ffd23f","#ffffff"],7,2,.07,3),Ve(Rt[St]),Ve(At[at]),me(-1),--jt||Yn("Lights on!")},Rt=E.map((St,at)=>Me(s($,z(at),.2),null,()=>{u("knock"),me(at),Ef("Now where does it go?",1)},{on:O,r:.3})),At=P.map((St,at)=>Me(s(K,z(at),.2),null,()=>{if(Bt<0){u("knock"),an("First tap a wire on the left!");return}P[at]===Bt?Ht(Bt,at):Se("Not that one. Try again!")},{on:O,ring:!1,r:.3}));Ut=()=>{let St=E.findIndex((at,Vt)=>!le[Vt]);St>=0&&Ht(St,P.indexOf(St))}})}},gauge:{n:"Steam",s:"",clue:"It is huffing, but it has no puff!",i:'<circle r="19" fill="#fff" stroke="#2a1520" stroke-width="3"/><path d="M-13 6A14 14 0 0 1 13 6" fill="none" stroke="#5fc46a" stroke-width="5"/><path d="M0 5L9 -8" stroke="#d3203a" stroke-width="4" stroke-linecap="round"/>',start(){let h=S>2?20:S>1?12:8,v=S>2?zt([[2,5,7],[3,4,7],[3,5,-2],[4,6,-1]])[0]:S>1?zt([[1,3,5],[2,3,5],[1,4,6]])[0]:[1,2,3],E=S>2?4:S>1?3:0,P=0;for(let $=0;$<200;$++)if(E){let K=0,W=!0;for(let dt=0;dt<E;dt++)K+=ce(v),(K<0||K>h)&&(W=!1);if(W&&K>3){P=K;break}}else{P=5+(oe()*4|0);break}P||=v[0]*E;let b=0,O=0;n("q-say").dataset.x="";let z=()=>E?`Make ${P} with ${E} turns!`:`Make the needle point to ${P}!`;$a(5,3.3,$=>{let K=At=>2.25-4.5*At/h,W=document.createElement("canvas");W.width=W.height=512;let dt=W.getContext("2d");(()=>{dt.fillStyle="#fffbe9",dt.beginPath(),dt.arc(256,256,250,0,7),dt.fill(),dt.textAlign="center",dt.textBaseline="middle";for(let At=0;At<=h;At++){let St=K(At)+Math.PI/2,at=Math.cos(St),Vt=-Math.sin(St),re=At===P;re&&(dt.fillStyle="#5fdc78",dt.beginPath(),dt.arc(256+at*182,256+Vt*182,h>12?34:44,0,7),dt.fill()),dt.strokeStyle="#2a1520",dt.lineWidth=At%5?5:9,dt.beginPath(),dt.moveTo(256+at*246,256+Vt*246),dt.lineTo(256+at*226,256+Vt*226),dt.stroke(),(re||h<13||At%5===0)&&(dt.fillStyle="#2a1520",dt.font=`800 ${re?h>12?46:58:h>12?34:44}px "Baloo 2","Trebuchet MS",sans-serif`,dt.fillText(At,256+at*182,256+Vt*182+4))}})();let jt=new ts(W);jt.colorSpace=_n;let le=new Re(new ha(1.35,48),bt({map:jt,roughness:.4}));le.position.set(-.95,.1,.02);let ee=I([m(new Ye(1.4,.1,12,44),"#e2b548",-.95,.1,.02)]),ft=new ln;ft.add(I([tt(.09,1,.05,.02,"#d3203a",0,.42,0),m(M(.15,.15,.12,18),"#d3203a",0,0,0,C)])),ft.position.set(-.95,.1,.1),ft.rotation.z=K(0),$.add(le,ee,ft);let gt=[...Array(E)].map((At,St)=>{let at=new Re(new yi(.11,14,10),new Mn({color:"#ffd23f",emissive:"#ffb020",emissiveIntensity:1}));return at.position.set(-.95+(St-(E-1)/2)*.32,-.62,.12),$.add(at),at}),me=At=>{let St=ft.rotation.z;b=At,Be(420,at=>{ft.rotation.z=St+(K(Math.max(0,Math.min(h,At)))-St)*at},Rt)},Ht=()=>{u("air"),O=0,gt.forEach(St=>St.visible=!0);let At=ft.rotation.z;b=0,pt=!1,Be(700,St=>{ft.rotation.z=At+(K(0)-At)*St},()=>{pt=!0})},Rt=()=>{if(pt){if(b===P&&(!E||O===E)){u("toot"),Yn("Just right!");return}(E?O>=E:b>P)&&(Se(b>P?"Too much steam! Let it out and try again.":"Not enough! Let it out and try again."),Ht())}};v.forEach((At,St)=>{let at=(1-St)*1.02+.05,Vt=new ln;Vt.position.set(1.55,at,.12);let re=I([m(new Ye(.33,.075,10,26),"#e8433c"),...[0,1,2].map(Ie=>tt(.6,.08,.08,.03,"#e8433c",0,0,0,0,0,Ie*Math.PI/3)),m(M(.1,.1,.2,12),"#ffd23f",0,0,.05,C)]);Vt.add(re);let Ue=new Re(new li(1,.52),new zi({map:w((At>0?"+":"−")+Math.abs(At),"#2a1520","#fff"),transparent:!0}));Ue.position.set(.72,0,.14),Vt.add(Ue),$.add(Vt),Me(s(1.75,at,.2),null,()=>{if(ni.length)return;if(b+At<0){Se("It is empty already!");return}O++,gt[E-O]&&(gt[E-O].visible=!1),u("valve");let Ie=re.rotation.z;Be(400,Xe=>{re.rotation.z=Ie-1.6*Xe}),me(b+At)},{on:$,ring:!1,r:.4})}),an(z()),Ut=()=>{let At=(re,Ue,Ie)=>{if(re===P&&(!E||Ue===0))return Ie;if(Ue<1||Ie.length>8)return null;for(let Xe of v){if(re+Xe<0||re+Xe>h)continue;let hn=At(re+Xe,Ue-1,[...Ie,Xe]);if(hn)return hn}return null},St=At(b,E?E-O:8,[]);if(!St){Ht(),en(800,()=>Ut?.());return}let at=St[0];U[v.indexOf(at)].tap()}})}},build:{n:"Build it",s:"Build the engine! What goes on first?",clue:"It is all in pieces!",i:'<rect x="-20" y="6" width="40" height="6" rx="2" fill="#33373d"/><rect x="-8" y="-8" width="26" height="13" rx="6" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><rect x="-20" y="-18" width="13" height="23" rx="2" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><circle cx="-11" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/><circle cx="10" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/>',start(){let h=Y[qi],v=h===Y[6]?"#d3203a":"#23262b",E=[["frame",[m(y(1.75,.42,4.5,.14),v,0,.75,0),tt(1.8,.32,.4,.1,h,0,.72,2.25),ot(-2.35)],"the frame"],["wheels",he.wheels.flatMap(jt=>[m(M(.5,.5,.26,24),"#23262b",jt.position.x,.4,jt.position.z,0,0,C),m(M(.36,.36,.3,24),"#f7e6c4",jt.position.x,.4,jt.position.z,0,0,C),tt(.33,.65,.14,.02,"#23262b",jt.position.x,.4,jt.position.z),tt(.33,.14,.65,.02,"#23262b",jt.position.x,.4,jt.position.z)]),"the wheels"],["boiler",[m(M(.86,.86,2.7,32),h,0,1.72,.55,C),m(new Ye(.87,.07,8,30),"#e2b548",0,1.72,-.3),m(new Ye(.87,.07,8,30),"#e2b548",0,1.72,1.45)],"the boiler"],["cab",[tt(1.85,2,1.5,.14,h,0,1.9,-1.35),tt(1.89,.75,.8,.08,"#bfe9f7",0,2.25,-1.35)],"the cab"],["roof",[tt(2.2,.26,1.95,.12,"#23262b",0,3.02,-1.35)],"the roof"],["front",[m(M(.9,.9,.5,32),"#23262b",0,1.72,1.85,C),m(M(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,C),m(D(.13,10),vt,.27,1.88,2.17),m(D(.13,10),vt,-.27,1.88,2.17),m(new Ye(.27,.05,8,16,Math.PI),vt,0,1.62,2.18,0,0,Math.PI)],"the front"],["chimney",[m(M(.36,.26,.95,22),"#23262b",0,2.85,1.55),m(new Ye(.36,.06,8,22),"#e2b548",0,3.3,1.55,C)],"the chimney"],["dome",[m(D(.4),"#e2b548",0,2.55,.5)],"the shiny dome"]],P={frame:[],wheels:["frame"],boiler:["frame","wheels"],cab:["frame","wheels"],roof:["cab"],front:["boiler"],chimney:["front"],dome:["boiler"]},b={};he.children.forEach(jt=>jt.visible=!1);let O=zt(E);oc=1;let z=C-.4,$=[Math.sin(z),Math.cos(z)];qh(),V=[];let K=I(E.flatMap(jt=>jt[1]),new Mn({color:"#ffffff",transparent:!0,opacity:.13,depthWrite:!1}));K.castShadow=K.receiveShadow=!1,S<3&&bn(K);let W=[...Array(8)].map((jt,le)=>{let[ee,ft]=Xi()?[le%3-1+(le>5?.5:0),2.9+(le/3|0)*2.1]:[(le-3.5)*.93,3.5],gt=ee*1.75;return s($[0]*ft+$[1]*gt,0,$[1]*ft-$[0]*gt)}),dt=8,Bt={};O.forEach((jt,le)=>{let ee=I(jt[1]),ft=new jn().setFromObject(ee),gt=(ft.min.x+ft.max.x)/2,me=(ft.min.z+ft.max.z)/2,Ht=new ln;ee.position.set(-gt,-ft.min.y,-me),Ht.add(ee);let Rt=Math.max(ft.max.x-ft.min.x,ft.max.z-ft.min.z,ft.max.y-ft.min.y),At=Math.min(1,1.4/Rt);Ht.scale.setScalar(At),Ht.position.copy(W[le]),Ht.position.y=Zt,Ht.rotation.y=.95,bn(Ht);let St=s(W[le].x,Zt+(ft.max.y-ft.min.y)*At/2,W[le].z),at=Bt[jt[0]]=Me(St,null,()=>{let Vt=P[jt[0]].find(Ie=>!b[Ie]);if(Vt){let Ie=E.find(hn=>hn[0]===Vt);Se(`First we need ${Ie[2]}!`);let Xe=Ht.position.x;Be(260,hn=>{Ht.position.x=Xe+Math.sin(hn*18)*.1*(1-hn)});return}Ve(at),b[jt[0]]=1;let re=Ht.position.clone(),Ue=s(gt,ft.min.y,me);u("air"),Be(750,Ie=>{Ht.position.lerpVectors(re,Ue,Ie),Ht.position.y+=Math.sin(Ie*Math.PI)*2.2,Ht.scale.setScalar(At+(1-At)*Ie),Ht.rotation.y=.95*(1-Ie)},()=>{u("clunk"),di(Sn(s(gt,(ft.min.y+ft.max.y)/2,me)),"#ffd23f",6,3,.09,5),--dt||(pt=!1,he.children.forEach(Ie=>Ie.visible=!0),V.forEach(Ie=>Ie.visible=!1),Yn("You built an engine!"))}),u("knock")},{on:x,ring:!1,r:.6})}),Ut=()=>{let jt=E.find(le=>!b[le[0]]&&P[le[0]].every(ee=>b[ee]));jt&&Bt[jt[0]].tap()}}}},oc=0,qh=()=>{let h=Xi()?3:1.5;sn({x:Math.sin(C-.4)*h,y:.6,z:Math.cos(C-.4)*h,a:C-.4,p:Xi()?.72:.5,d:Xi()?17:Math.max(12.6,Math.min(16,14.2/(2*Math.tan(j.fov*Math.PI/360)*j.aspect)))})},Ti=[],Ns=[],us=null,Ds=[[0,0,1,["wheel","wash"]],[2,1,1,["oil","bolts"]],[3,2,1,["leak","lamp"]],[8,4,1,["dents","pipes"]],[1,4,1,["cogs","wash","oil"]],[6,3,1,["wires","lamp","bolts"]],[5,3,1,["gauge","leak","wheel"]],[0,1,1,["build"]],[7,6,2,["pipes","wires","wash"]],[4,0,2,["cogs","dents","leak"]],[9,2,2,["gauge","bolts","wheel"]],[0,2,2,["build","pipes","oil"]],[2,0,2,["wheel","cogs","wires","leak"]],[3,1,2,["gauge","pipes","lamp","oil"]],[1,0,2,["wires","cogs","dents","wash"]],[6,4,2,["pipes","gauge","bolts","wheel"]],[8,2,3,["cogs","leak","pipes"]],[5,1,3,["wires","bolts","gauge"]],[7,0,3,["pipes","wheel","cogs","lamp"]],[0,3,3,["build","wires","gauge"]],[9,4,3,["cogs","bolts","pipes","leak"]],[4,1,3,["gauge","wires","dents","cogs"]],[1,3,3,["pipes","cogs","wires","gauge","wheel"]],[0,6,3,["build","cogs","pipes","wires","gauge"]]],Mf='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.star+"</svg>",Cr='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.cog+"</svg>",Sf=h=>$n[h].i.replaceAll("@COG@",t.cog),Ir=h=>Ya(Sf(h),"-27 -25 54 50"),En="",qi=0,Ai=null,Ri=0,bf="",lc=0,Za=0,Xh=0,Ci=(h,v)=>{let E=n("q-say");bf=h,E.hidden=!h,E.textContent=h,E.className=v?"good":"",lc=En==="dress"?2.6:0},an=(h,v)=>{Ci(h,v),u("talk",h)},Ef=h=>Ci(h),Us=()=>{n("q-st").innerHTML=Mf+t.stars(),n("q-ge").innerHTML=Cr+t.gears(),n("q-st").setAttribute("aria-label",t.stars()+" stars"),n("q-ge").setAttribute("aria-label",t.gears()+" gears")},Xi=()=>$e>We;function wf(){let h=n("q-side"),v=En==="dress";if(i.classList.toggle("port",Xi()),h.hidden=!v,n("q-spin").hidden=v?!1:!!Z||!pt&&!he,!v){xe={x:0,y:0,w:We,h:$e},Object.assign(n("q-spin").style,{left:"12px",right:"",top:"",bottom:"max(14px,env(safe-area-inset-bottom))"});return}if(Xi()){let E=Math.round($e*.53);Object.assign(h.style,{left:0,top:$e-E+"px",width:We+"px",height:E+"px"}),xe={x:0,y:0,w:We,h:$e-E}}else{let E=Math.round(Math.min(580,We*.47));Object.assign(h.style,{left:We-E+"px",top:0,width:E+"px",height:$e+"px"}),xe={x:0,y:0,w:We-E,h:$e}}Object.assign(n("q-spin").style,{left:xe.w-76+"px",right:"",top:xe.h-76+"px",bottom:""})}let Tf=()=>{En==="dress"?Fs():Z?rc():oc?qh():Qt.d=Pn(...Is)},cc=h=>{h&&(h.removeFromParent(),h.traverse(v=>{v.isMesh&&v.geometry!==nt&&v.geometry.dispose(),v.material?.map&&(v.material.map.dispose(),v.material.dispose())}))},Af=()=>({...t.look(t.mine())}),Rf=()=>t.ups().map(h=>h.v),Cf={front:[0,1.5,4.6,.42,.12,4.6,4],load:[0,1.6,-.6,1.2,.35,5.4,4],car:[0,1.7,-3.9,1.2,.25,5.6,4.4],chimney:[0,2.7,4,.8,.12,5,4],top:[0,2.9,2.6,.95,.16,5.4,4.4],wheels:[0,1.1,1.6,1.25,.08,7,4],lights:[0,1.6,-2.3,1.25,.15,7,4.4],side:[0,1.5,-2.3,C-.15,.1,7,4]};function Fs(h){let v=t.parts()[Ri]?.id,P=Cf[v]||[0,1.7,1.5,.68,.2,11.4,5];sn({x:P[0],y:P[1],z:P[2],...h===void 0?{}:{a:P[3]},p:P[4],d:Pn(P[5],P[6])})}function Pr(h){cc(Ai),qi=t.mine(),Ai=Pt(Af(),qi,Rf()),x.add(Ai),tn=4,h&&!o&&Be(260,v=>{Ai.position.y=Math.sin(v*Math.PI)*.35})}function Lr(h){let v=t.parts(),E=t.mine();Ri>=v.length&&(Ri=0);let P=i.contains(document.activeElement)&&document.activeElement.closest("#q-cols,#q-tabs,#q-tiles"),b=P&&[...P.children].indexOf(document.activeElement),O=n("q-tiles").scrollTop;n("q-cols").innerHTML=t.cols.map(([$,K,W],dt)=>`<button data-i="${dt}" aria-pressed="${dt===E}" aria-label="Train ${$}" style="background:${K};color:${W}">${$}</button>`).join(""),n("q-tabs").innerHTML=v.map(($,K)=>`<button data-i="${K}" aria-pressed="${K===Ri}">${$.name}</button>`).join("");let z=t.look(E)[v[Ri].id];n("q-tiles").innerHTML=v[Ri].opts().map(($,K)=>`<button data-i="${K}" aria-pressed="${K===z}" ${$.lock?`aria-disabled="true" aria-label="${$.n}. ${$.say}"`:""}>${$.pic}<span>${$.lock||$.n}</span></button>`).join(""),document.activeElement!==n("q-nm")&&(n("q-nm").value=t.look(E).name),n("q-tiles").scrollTop=h?O:0,P&&b>=0&&P.children[b]?.focus({preventScroll:!0}),Us()}function hc(h){dc(),En="dress",n("q-modes").hidden=!1,n("q-steps").hidden=!0;for(let v of["q-list","q-ups","q-done","q-help","q-tray"])n(v).hidden=!0;if(n("q-md").setAttribute("aria-pressed",!0),n("q-mm").setAttribute("aria-pressed",!1),Ci(""),h){let v=t.parts().findIndex(E=>E.id===h);v>=0&&(Ri=v)}Lr(),Pr(),Wn(),Fs(1)}let Nr=(h,v)=>n(h).addEventListener("click",E=>{let P=E.target.closest("button");P&&(Nt=0,v(+P.dataset.i,P,E))});Nr("q-cols",h=>{u("pick",h),u("knock"),u("toot"),Lr(),Pr(1),Fs(1)}),Nr("q-tabs",h=>{Ri=h,u("knock"),Lr(),Fs(1)}),Nr("q-tiles",(h,v)=>{let E=t.parts()[Ri],P=E.opts()[h];if(P.lock){hs(v),u("no"),an(P.say);return}if(u("set",E.id,h),Lr(1),Pr(1),Fs(),E.id==="horn"?u("toot"):E.id==="kind"?(u("toot"),en(900,()=>u("talk",P.n+"!"))):u("good2"),E.id==="steam"||E.id==="horn")for(let b=0;b<7;b++)en(b*130,()=>Ii(1))}),n("q-nm").addEventListener("input",()=>u("name",n("q-nm").value)),n("q-nm").addEventListener("keydown",h=>{h.key==="Enter"&&n("q-nm").blur()}),n("q-nm").addEventListener("change",()=>{Pr(1);let h=t.look(t.mine()).name;h&&u("talk",`Hello, ${h}!`)}),n("q-lk").addEventListener("click",()=>{u("lucky"),Lr(1),Pr(1),u("toot"),di(s(0,3.4,2),ve,14,5,.14,7),Fs(1)}),n("q-go").addEventListener("click",()=>{u("knock"),Qa("drive")}),n("q-md").addEventListener("click",()=>{En!=="dress"&&(u("knock"),hc())}),n("q-mm").addEventListener("click",()=>{En!=="list"&&(u("knock"),ds())}),n("q-home").addEventListener("click",()=>{u("knock"),Qa("home")}),n("q-back").addEventListener("click",()=>{u("knock"),En==="job"?ds():n("q-ups").hidden?Qa("done"):ds()}),n("q-spin").addEventListener("click",()=>{Nt=0,u("knock"),Qt.a=xt.a+Math.PI,tn=3});let Ja=[],Yh={};function Ii(h){let v=En==="dress"?Ai?.eng:he,E=En==="dress"?t.look(t.mine()):{kind:uc,steam:0};if(!v||o)return;let P=G[E.kind];if(!P&&!h||E.kind>3&&E.kind<8&&!E.steam)return;let b=E.steam*6+(a()*6|0),O=Yh[b];O||(O=Yh[b]=new ur({map:N(t.puff(E.steam,b%6),"-15 -15 30 30"),transparent:!0,depthWrite:!1,toneMapped:!1}));let z=Ja.find($=>$.t<=0);if(!z){if(Ja.length>26)return;z={o:new ia(O)},Ja.push(z),x.add(z.o)}z.o.material=O,z.o.position.set(0,E.kind?3.7:3.4,P||1).applyMatrix4(v.matrixWorld),E.kind===1&&(z.o.position.y+=.4),z.vx=(a()-.5)*.5,z.t=z.L=1.7,z.o.visible=!0}let If=h=>{let v=0;for(let E of Ja)if(E.t>0){v++,E.t-=h,E.o.position.y+=h*1.5,E.o.position.z-=h*.9,E.o.position.x+=E.vx*h;let P=1-E.t/E.L;E.o.scale.setScalar((.5+P*1.3)*(E.t<.5?E.t*2:1)),E.t<=0&&(E.o.visible=!1)}return v},Bn=null,uc=0,Nn=0,Os=[],$h=0,Zh=()=>{let h=t.mech();return Ds.reduce((v,E,P)=>v+(h[P]?1:0),0)},Jh=()=>Zh()+3;function dc(){sc(),Wh(),Ti=[],Ns=[],us=null,ni.length=0,pt=!1,Xh=0,cc(he),he=null,cc(Ai),Ai=null,$h=0;for(let h of Mt)h.position.y=-2.1;for(let h of Ka)h.visible=!1}let Pf=h=>"<i>"+[1,2,3].map(v=>`<svg viewBox="-13 -13 26 26" ${v<=h?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")+"</i>";function ds(){dc(),En="list",n("q-modes").hidden=!1;for(let b of["q-steps","q-ups","q-done","q-help","q-tray","q-spin"])n(b).hidden=!0;n("q-md").setAttribute("aria-pressed",!1),n("q-mm").setAttribute("aria-pressed",!0),Ci("");let h=t.mech(),v=Jh(),E=Ds.findIndex((b,O)=>!h[O]),P=[["Easy jobs",0,8],["Tricky jobs",8,16],["Expert jobs",16,24]];n("q-list").innerHTML=`<div id="q-go2"><button id="q-surp">${Ir("wheel")}<span>Surprise job!</span></button><button id="q-up">${Cr}<span>Upgrades</span></button></div>`+P.map(([b,O,z])=>`<h2>${b}</h2><div class="qrows">${Ds.slice(O,z).map(($,K)=>{let W=O+K,dt=W>=v&&!h[W];return`<button data-i="${W}" class="${W===E?"next":""}" ${dt?'aria-disabled="true"':""} aria-label="Job ${W+1}${dt?", not open yet":`, ${h[W]||0} of 3 stars`}"><span>${W+1}</span><em>${$[3].slice(0,4).map(Bt=>Ir(Bt)).join("")}</em>${Pf(h[W]||0)}</button>`}).join("")}</div>`).join(""),n("q-list").hidden=!1,n("q-list").scrollTop=0,E>5&&n("q-list").querySelector(".next")?.scrollIntoView({block:"center"}),Us(),Wn()}Nr("q-list",(h,v)=>{if(v.id==="q-surp"){u("knock"),Dr(-1);return}if(v.id==="q-up"){u("knock"),fc();return}if(v.hasAttribute("aria-disabled")){hs(v),u("no"),an("Do the yellow one first!");return}u("knock"),Dr(h)});function fc(){let h=t.ups(),v=t.gears(),E=t.mine();n("q-ups").innerHTML=`<h2>Upgrades for train ${t.cols[E][0]}</h2><div id="q-uc">${t.cols.map(([P,b,O],z)=>`<button data-c="${z}" aria-pressed="${z===E}" aria-label="Train ${P}" style="background:${b};color:${O}">${P}</button>`).join("")}</div><div class="qups">${h.map((P,b)=>`<button data-i="${b}" ${P.v>2||v<P.price?'aria-disabled="true"':""}><svg viewBox="-27 -24 54 48" aria-hidden="true">${P.pic}</svg><span>${P.n}</span><small>${P.d}</small><em aria-label="Level ${P.v} of 3">${[0,1,2].map(O=>`<u ${O<P.v?'class="on"':""}></u>`).join("")}</em><strong>${P.v>2?"All done!":Cr+P.price}</strong></button>`).join("")}</div>`,n("q-ups").hidden=!1,n("q-list").hidden=!0,Us()}Nr("q-ups",(h,v)=>{if(v.dataset.c!==void 0){u("pick",+v.dataset.c),u("knock"),fc();return}let E=t.ups()[h];if(E.v>2){u("good2");return}if(!t.buy(h)){hs(v),u("no"),an("Fix more things to win gears!"),en(2600,()=>Ci(""));return}u("hooray"),an(`${E.n}! ${E.d}`,1),en(2600,()=>Ci("")),fc()});let Ka=[-1.35,-.75,.75,1.35].map(h=>{let v=I([m(M(.2,.2,2.3,18),"#5b6068",0,0,0,0,0,C),m(M(.21,.21,.18,18),"#ffd23f",-.95,0,0,0,0,C),m(M(.21,.21,.18,18),"#ffd23f",.95,0,0,0,0,C)]);return v.position.set(0,-.24,h*1.35),v.visible=!1,x.add(v),v});function Dr(h){dc(),En="job",n("q-list").hidden=!0,n("q-done").hidden=!0,n("q-modes").hidden=!0;let v=Math.min(3,1+(Zh()/8|0));Bn=h<0?[ce([0,1,2,3,4,5,6,7,8,9]),oe()*7|0,v,zt(Object.keys($n).filter(b=>b!=="build")).slice(0,3)]:Array.isArray(h)?h:Ds[h],Bn.i=Array.isArray(h)?-2:h,[uc,qi,S]=Bn,Nn=0,Yt=It=0,Os=[],p=null;let E={kind:uc,trim:oe()*7|0,wheels:ce([0,0,1,2,3]),front:0,chimney:0,top:0,name:""};he=Ct(E,qi,[0,0,0],!0),x.add(he),he.position.z=-26,pc(),Ci(""),Us(),Wn(),sn({x:0,y:1.6,z:0,a:.75,p:.22,d:Pn(8,6)}),xt.d=Qt.d+2,tn=9;let P=Mt[0];u("air"),Be(700,b=>{P.position.y=-2.1+b*8},()=>{u("roll");let b=0;Be(2400,O=>{let z=-26*(1-O);$h=(z-he.position.z)*60/.5*.3,he.wheels.forEach($=>$.rotation.x+=(z-he.position.z)/.5),he.position.z=z,O>b*.2&&(b++,Ii())},()=>{u("clunk"),Be(500,O=>{P.position.y=-2.1+(1-O)*8}),Nn=-1,Qh()})})}let Kh=h=>Bn.i===-2?!1:Bn.i<0?S>1&&h%2===0:Bn.i>=16||Bn.i>=12&&h<2;function pc(){let h=n("q-steps");h.hidden=!1,h.innerHTML=Bn[3].map((v,E)=>`<span class="${E<Nn||Os[E]?"ok":E===Nn?"now":""}">${Kh(E)&&E>=Nn&&!Os[E]?'<b class="hid">?</b>':Ir(v)}</span>`).join(""),h.setAttribute("aria-label",`Job ${Math.max(1,Nn+1)} of ${Bn[3].length}`)}function Qh(){if(Nn++,sc(),Wh(),us=null,Nt=0,Nn>=Bn[3].length){Of();return}pc();let h=Bn[3][Nn];Kh(Nn)&&!Os[Nn]?Lf(h):jh(h)}function Lf(h){sn({x:0,y:1.6,z:0,a:.9,p:.2,d:Pn(7.4,5.6)}),n("q-help").hidden=!1,pt=!0,Df(h),an($n[h].clue);let v=zt([h,...zt(Object.keys($n).filter(P=>P!==h&&P!=="build"&&!(Nf[h]||[]).includes(P))).slice(0,S>2?3:2)]),E=()=>{Os[Nn]=0,n("q-tray").hidden=!0,u("good2"),pt=!1;let P=n("q-steps").children[Nn];P.innerHTML=Ir(h),en(500,()=>{sc(),jh(h)})};Ut=E,Xn(v.map(P=>({l:$n[P].n,h:Ir(P)+`<span>${$n[P].n}</span>`})),(P,b)=>{v[P]===h?(b.classList.add("on"),E()):(hs(b),b.classList.add("used"),Se("Hmm, not that one. "+$n[h].clue))})}let Nf={leak:["pipes","gauge"],pipes:["leak","gauge"],gauge:["pipes","leak"],wires:["lamp"],lamp:["wires"],cogs:["wheel","oil"],bolts:["wheel"]};function Df(h){if(h==="wash")for(let[v,E]of[[1.5,-1.2],[2,.2],[1.6,1]]){let P=rt(he,v,E,1);if(P){let b=I([m(D(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1)]);b.position.copy(P),bn(b)}}if(h==="leak"&&(Ti=[[1.9,-.9],[1.5,.6]].map(([v,E])=>({p:Ke(rt(he,v,E,1)||s(.95,v,E)),s:1}))),h==="oil"&&u("squeak"),h==="wheel"){let v=he.wheels.find(P=>P.position.x>0);v.rotation.z=.16,V=V||[];let E=v;Ut=null,V.push({removeFromParent(){E.rotation.z=0}})}if(h==="dents"){let v=rt(he,1.7,.4,1);if(v){let E=new Re(new yi(.34,18,12),bt({color:new _e(Y[qi]).multiplyScalar(.32)}));E.scale.set(.07,1,1.15),E.position.copy(v),bn(E)}}if(h==="gauge"||h==="pipes")for(let v=0;v<4;v++)en(v*350,()=>Ii())}function jh(h){n("q-help").hidden=!1,pt=!0,Nt=0,$n[h].s&&an($n[h].s),$n[h].start(),n("q-spin").hidden=!!Z||h==="build",tn=4}function Uf(h){n("q-help").hidden=!0,Xn(null),Os[Nn]=1,an(h,1),u("good"),u("prize",1),Us(),pc(),Ff();let v=Z?Z.localToWorld(s(0,0,.6)):s(0,2.6,1.4);di(v,["#ffd23f","#5fdc78","#5cb8ff"],12,4,.12,6),en(1700,Qh)}let Ff=()=>{let h=document.createElement("div");h.className="qpop",h.innerHTML="+1"+Cr,i.append(h),setTimeout(()=>h.remove(),1500)};function Of(){pt=!1,n("q-help").hidden=n("q-spin").hidden=!0,sn({x:0,y:1.5,z:0,a:.95,p:.16,d:Pn(8,5.6)}),an("All fixed! Let’s test it!",1),Ka.forEach(v=>v.visible=!0),u("roll");let h=0;Be(2600,v=>{he.wheels.forEach(E=>E.rotation.x+=.05+v*.22),Ka.forEach(E=>E.rotation.x-=.1+v*.4),he.position.y=o?0:Math.sin(v*90)*.018,v*9>h&&(h++,Ii(1),h%2&&u("chuff",h))},()=>{he.position.y=0,u("toot");let v=Mt[1];Ka.forEach(E=>E.visible=!1),Be(600,E=>{v.position.y=-2.1+E*8}),Be(2300,E=>{let P=E*E*30;he.wheels.forEach(b=>b.rotation.x+=(P-he.position.z)/.5),he.position.z=P,Math.random()<.12&&Ii()},()=>{v.position.y=-2.1,Bf()})})}function Bf(){let h=Yt+It,v=h<=(S>2?2:1)?3:h<=(S>2?5:4)?2:1,E=Bn.i,P=E<0?0:t.mech()[E]||0;E>=0&&u("win",E,v),Us();let b=E<0?-1:Ds.findIndex((z,$)=>$>E&&!t.mech()[$]),O=b>=0&&b<Jh();Ci(""),he.visible=!1,n("q-done").innerHTML=`<div role="dialog" aria-label="All fixed"><h2>${v>2?"What a great mechanic!":"All fixed!"}</h2><div id="q-ds" aria-label="${v} of 3 stars">${[1,2,3].map(z=>`<svg viewBox="-13 -13 26 26" ${z<=v?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")}</div><div id="q-dg">+${Bn[3].length}${Cr}</div><button id="q-dn">${O||E<0?"Next job":"More jobs"}</button><button id="q-dl">All the jobs</button></div>`,n("q-done").hidden=!1,u("hooray"),u("talk",v>2?"What a great mechanic!":"All fixed!"),n("q-dn").focus({preventScroll:!0}),n("q-dn").onclick=()=>{u("knock"),E<0?Dr(-1):O?Dr(b):ds()},n("q-dl").onclick=()=>{u("knock"),ds()}}n("q-help").addEventListener("click",()=>{!pt||Xh||(u("knock"),It++,Nt=0,tn=3,Ut?Ut():U[0]?.tap(U[0]))});{let h=n("q-c"),v=null,E=b=>{let O=i.getBoundingClientRect();return[b.clientX-O.left,b.clientY-O.top]};h.addEventListener("pointerdown",b=>{if(v)return;let[O,z]=E(b);try{h.setPointerCapture(b.pointerId)}catch{}v={id:b.pointerId,x:O,y:z,sx:O,sy:z},v.rub=U.some($=>$.rub)&&ii(O,z,!0),b.preventDefault()}),h.addEventListener("pointermove",b=>{if(!v||b.pointerId!==v.id)return;let[O,z]=E(b);if(v.rub){ii(O,z,!0);return}if(!(!v.go&&Math.hypot(O-v.sx,z-v.sy)<12)){if(v.go=1,Z||En==="list"){v.x=O,v.y=z;return}Qt.a-=(O-v.x)*.0085,xt.a=Qt.a,Qt.p=Math.max(.02,Math.min(.75,Qt.p+(z-v.y)*.004)),xt.p=Qt.p,v.x=O,v.y=z,Nt=0,tn=3}});let P=b=>{if(!v||b.pointerId!==v.id)return;let O=v;v=null,!(O.rub||O.go||b.type==="pointercancel")&&(En==="job"?ii(O.sx,O.sy):En==="dress"&&(u("toot"),Ii(1),en(150,()=>Ii(1)),en(300,()=>Ii(1)),o||Be(260,z=>{Ai&&(Ai.position.y=Math.sin(z*Math.PI)*.3)})))};h.addEventListener("pointerup",P),h.addEventListener("pointercancel",P)}let tu=h=>{h.key==="Escape"?(h.stopPropagation(),n("q-back").click()):(h.target===document.body||h.target===i||h.target.tagName==="BUTTON")&&(h.key==="ArrowLeft"&&(Qt.a+=.4,tn=3),h.key==="ArrowRight"&&(Qt.a-=.4,tn=3))};i.addEventListener("keydown",tu);let eu=0,mc=0,nu=0;function iu(h){mc=requestAnimationFrame(iu);let v=Math.min(.05,(h-eu)/1e3||0);eu=h,!document.hidden&&su(v)}function su(h){Za+=h,Nt+=h;let v=ec(h);if(v+=ls(h)+If(h),d)return;if(lc>0&&(lc-=h)<=0&&Ci(""),Ti.length&&he&&!o&&(v++,(nu-=h)<0)){nu=.05;for(let P of Ti)Ls(Sn(P.p),s(P.s*(2+a()),.6+a()*.7,(a()-.5)*.8),"#ffffff",.12,.6,-1,3)}if(Ns.length&&!o&&(v++,Ns.forEach(P=>{P.loose&&(P.m.rotation.z=Math.sin(Za*22+P.p.z)*.12)})),us){v++;let P=o?0:Za*1.6;us.S.forEach((b,O)=>{b.rotation.z=us.ph[O]+P*us.ang(O)})}if(En==="dress"&&(ru-=h)<0&&(ru=.75,Ii()),En==="list")return;let E=Va(h);fi(Za),pt&&(cs()||Z)&&v++,(v||E>.004)&&(tn=Math.max(tn,2)),tn>0&&(tn--,e.t.fast||f.render(x,j))}let ru=1,au=new ResizeObserver(()=>{d||Wn()}),Qa=h=>{window.RayGarage.close(),t[h]()};function zf(){d||(d=!0,cancelAnimationFrame(mc),au.disconnect(),i.removeEventListener("keydown",tu),x.traverse(h=>{h.geometry?.dispose?.();for(let v of[].concat(h.material||[]))v.map?.dispose?.(),v.dispose?.()}),f.dispose(),f.forceContextLoss(),i.innerHTML="",i.classList.remove("garage"))}return t.start==="mech"?ds():hc(t.part),Va(9),Object.assign(xt,Qt),au.observe(i),mc=requestAnimationFrame(iu),n("q-c").addEventListener("webglcontextlost",h=>{h.preventDefault(),d||Qa("done")}),e.close=zf,e.t={fast:!1,get mode(){return En},get live(){return pt},get aims(){return U},get board(){return Z},get help(){return Ut},screen:fn,seen:Ln,tick:su,startOrder:Dr,list:ds,dress:hc,ORDERS:Ds,JOBSG:$n,get step(){return Nn},get missed(){return Yt},get E(){return he},CN:xt,CT:Qt,gl:f,scene:x,render:()=>f.render(x,j),get moves(){return ni.length}},e}var Cs=null;window.RayGarage={open(i,t){this.close();try{Cs=G_(i,t)}catch(e){console.error("garage",e),Cs=null}return Cs||(i.innerHTML=""),!!Cs},close(){Cs?.close?.(),Cs=null},get now(){return Cs}};})();
