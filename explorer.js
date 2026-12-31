(()=>{var Ou=0,qc=1,Bu=2;var _s=1,zu=2,rr=3,is=0,Mn=1,Fn=2,vs=0,ar=1,Yc=2,Zc=3,Jc=4,ku=5;var ys=100,Gu=101,Hu=102,Vu=103,Wu=104,Xu=200,qu=201,Yu=202,Zu=203,$c=204,Kc=205,Ju=206,$u=207,Ku=208,Qu=209,ju=210,ef=211,tf=212,nf=213,sf=214,xo=0,_o=1,vo=2,Xs=3,yo=4,Mo=5,So=6,bo=7,Qo=0,rf=1,af=2,bi=0,Qc=1,jc=2,eh=3,fa=4,th=5,nh=6,ih=7;var sh=300,Ms=301,or=302,jo=303,el=304,qs=1e3,_i=1001,Eo=1002,pn=1003,of=1004;var da=1005;var Pn=1006,tl=1007;var Oi=1008;var On=1009,rh=1010,ah=1011,lr=1012,nl=1013,ci=1014,ei=1015,hi=1016,il=1017,sl=1018,Ss=1020,oh=35902,lh=35899,ch=1021,hh=1022,ui=1023,Ni=1026,Bi=1027,rl=1028,al=1029,ss=1030,ol=1031;var ll=1033,pa=33776,ma=33777,ga=33778,xa=33779,cl=35840,hl=35841,ul=35842,fl=35843,dl=36196,pl=37492,ml=37496,gl=37488,xl=37489,_a=37490,_l=37491,vl=37808,yl=37809,Ml=37810,Sl=37811,bl=37812,El=37813,wl=37814,Tl=37815,Al=37816,Rl=37817,Cl=37818,Il=37819,Pl=37820,Ll=37821,Dl=36492,Nl=36494,Ul=36495,Fl=36283,Ol=36284,va=36285,Bl=36286;var Fr=2300,wo=2301,mo=2302,Nc=2303,Uc=2400,Fc=2401,Oc=2402;var lf=3200;var ya=0,cf=1,zi="",Tn="srgb",Or="srgb-linear",Br="linear",kt="srgb";var go=7680;var hf=519,uf=512,ff=513,df=514,uh=515,pf=516,mf=517,fh=518,dh=519,gf=35044;var ph="300 es",Jn=2e3,Ys=2001;function Ad(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Rd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xf(){let i=zr("canvas");return i.style.display="block",i}var au={},Zs=null;function mh(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function _f(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=_f(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function dt(...i){i=_f(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Dr(...i){let e=i.join(" ");e in au||(au[e]=!0,ft(...i))}function vf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var yf={[xo]:xo,[vo]:So,[yo]:yo,[Xs]:Mo,[_o]:_o,[So]:vo,[bo]:bo,[Mo]:Xs},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var cc=Math.PI/180,To=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function Rt(i,e,t){return Math.max(e,Math.min(t,i))}function Cd(i,e){return(i%e+e)%e}function hc(i,e,t){return(1-t)*i+t*e}function Mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Id(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pd(i,e){if(e.constructor===Float32Array)return i;let t=gh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Be=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Un=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],h=n[s+1],p=n[s+2],_=n[s+3],m=r[a+0],g=r[a+1],S=r[a+2],R=r[a+3];if(_!==R||u!==m||h!==g||p!==S){let M=u*m+h*g+p*S+_*R;M<0&&(m=-m,g=-g,S=-S,R=-R,M=-M);let v=1-o;if(M<.9995){let l=Math.acos(M),P=Math.sin(l);v=Math.sin(v*l)/P,o=Math.sin(o*l)/P,u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,_=_*v+R*o}else{u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,_=_*v+R*o;let l=1/Math.sqrt(u*u+h*h+p*p+_*_);u*=l,h*=l,p*=l,_*=l}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=_}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],h=n[s+2],p=n[s+3],_=r[a],m=r[a+1],g=r[a+2],S=r[a+3];return e[t]=o*S+p*_+u*g-h*m,e[t+1]=u*S+p*m+h*_-o*g,e[t+2]=h*S+p*g+o*m-u*_,e[t+3]=p*S-o*_-u*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,h=o(n/2),p=o(s/2),_=o(r/2),m=u(n/2),g=u(s/2),S=u(r/2);switch(a){case"XYZ":this._x=m*p*_+h*g*S,this._y=h*g*_-m*p*S,this._z=h*p*S+m*g*_,this._w=h*p*_-m*g*S;break;case"YXZ":this._x=m*p*_+h*g*S,this._y=h*g*_-m*p*S,this._z=h*p*S-m*g*_,this._w=h*p*_+m*g*S;break;case"ZXY":this._x=m*p*_-h*g*S,this._y=h*g*_+m*p*S,this._z=h*p*S+m*g*_,this._w=h*p*_-m*g*S;break;case"ZYX":this._x=m*p*_-h*g*S,this._y=h*g*_+m*p*S,this._z=h*p*S-m*g*_,this._w=h*p*_+m*g*S;break;case"YZX":this._x=m*p*_+h*g*S,this._y=h*g*_+m*p*S,this._z=h*p*S-m*g*_,this._w=h*p*_-m*g*S;break;case"XZY":this._x=m*p*_-h*g*S,this._y=h*g*_-m*p*S,this._z=h*p*S+m*g*_,this._w=h*p*_+m*g*S;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],h=t[2],p=t[6],_=t[10],m=n+o+_;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(p-u)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>_){let g=2*Math.sqrt(1+n-o-_);this._w=(p-u)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>_){let g=2*Math.sqrt(1+o-n-_);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(u+p)/g}else{let g=2*Math.sqrt(1+_-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(u+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Rt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*o+s*h-r*u,this._y=s*p+a*u+r*o-n*h,this._z=r*p+a*h+n*u-s*o,this._w=a*p-n*o-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let u=1-t;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ou.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ou.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,h=2*(a*s-o*n),p=2*(o*t-r*s),_=2*(r*n-a*t);return this.x=t+u*h+a*_-o*p,this.y=n+u*p+o*h-r*_,this.z=s+u*_+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return uc.copy(this).projectOnVector(e),this.sub(uc)}reflect(e){return this.sub(uc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Rt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},uc=new H,ou=new Un,pt=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,h)}set(e,t,n,s,r,a,o,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],h=n[1],p=n[4],_=n[7],m=n[2],g=n[5],S=n[8],R=s[0],M=s[3],v=s[6],l=s[1],P=s[4],y=s[7],E=s[2],w=s[5],x=s[8];return r[0]=a*R+o*l+u*E,r[3]=a*M+o*P+u*w,r[6]=a*v+o*y+u*x,r[1]=h*R+p*l+_*E,r[4]=h*M+p*P+_*w,r[7]=h*v+p*y+_*x,r[2]=m*R+g*l+S*E,r[5]=m*M+g*P+S*w,r[8]=m*v+g*y+S*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*o*h-n*r*p+n*o*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],_=p*a-o*h,m=o*u-p*r,g=h*r-a*u,S=t*_+n*m+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/S;return e[0]=_*R,e[1]=(s*h-p*n)*R,e[2]=(o*n-s*a)*R,e[3]=m*R,e[4]=(p*t-s*u)*R,e[5]=(s*r-o*t)*R,e[6]=g*R,e[7]=(n*u-h*t)*R,e[8]=(a*t-n*r)*R,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*o)+a+e,-s*h,s*u,-s*(-h*a+u*o)+o+t,0,0,1),this}scale(e,t){return Dr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(fc.makeScale(e,t)),this}rotate(e){return Dr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(fc.makeRotation(-e)),this}translate(e,t){return Dr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(fc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},fc=new pt,lu=new pt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cu=new pt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ld(){let i={enabled:!0,workingColorSpace:Or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===kt&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===kt&&(s.r=Ws(s.r),s.g=Ws(s.g),s.b=Ws(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zi?Br:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Or]:{primaries:e,whitePoint:n,transfer:Br,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Tn},outputColorSpaceConfig:{drawingBufferColorSpace:Tn}},[Tn]:{primaries:e,whitePoint:n,transfer:kt,toXYZ:lu,fromXYZ:cu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Tn}}}),i}var It=Ld();function Di(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ws(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Ao=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Is===void 0&&(Is=zr("canvas")),Is.width=e.width,Is.height=e.height;let s=Is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=zr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Di(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Di(t[n]/255)*255):t[n]=Di(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dd=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(dc(s[a].image)):r.push(dc(s[a]))}else r=dc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function dc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ao.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var Nd=0,pc=new H,Ln=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=_i,s=_i,r=Pn,a=Oi,o=ui,u=On,h=i.DEFAULT_ANISOTROPY,p=zi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=cr(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Be(0,0),this.repeat=new Be(1,1),this.center=new Be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new pt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qs:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qs:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ln.DEFAULT_IMAGE=null;Ln.DEFAULT_MAPPING=sh;Ln.DEFAULT_ANISOTROPY=1;var Kt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],_=u[8],m=u[1],g=u[5],S=u[9],R=u[2],M=u[6],v=u[10];if(Math.abs(p-m)<.01&&Math.abs(_-R)<.01&&Math.abs(S-M)<.01){if(Math.abs(p+m)<.1&&Math.abs(_+R)<.1&&Math.abs(S+M)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let P=(h+1)/2,y=(g+1)/2,E=(v+1)/2,w=(p+m)/4,x=(_+R)/4,C=(S+M)/4;return P>y&&P>E?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=w/n,r=x/n):y>E?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=w/s,r=C/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=C/r),this.set(n,s,r,t),this}let l=Math.sqrt((M-S)*(M-S)+(_-R)*(_-R)+(m-p)*(m-p));return Math.abs(l)<.001&&(l=1),this.x=(M-S)/l,this.y=(_-R)/l,this.z=(m-p)/l,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Rt(this.x,e.x,t.x),this.y=Rt(this.y,e.y,t.y),this.z=Rt(this.z,e.z,t.z),this.w=Rt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Rt(this.x,e,t),this.y=Rt(this.y,e,t),this.z=Rt(this.z,e,t),this.w=Rt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Rt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ro=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Kt(0,0,e,t),this.scissorTest=!1,this.viewport=new Kt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ln({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends Ro{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},kr=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Co=class extends Ln{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Bt=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,u,h,p,_,m,g,S,R,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,h,p,_,m,g,S,R,M)}set(e,t,n,s,r,a,o,u,h,p,_,m,g,S,R,M){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=u,v[2]=h,v[6]=p,v[10]=_,v[14]=m,v[3]=g,v[7]=S,v[11]=R,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ps.setFromMatrixColumn(e,0).length(),r=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),_=Math.sin(r);if(e.order==="XYZ"){let m=a*p,g=a*_,S=o*p,R=o*_;t[0]=u*p,t[4]=-u*_,t[8]=h,t[1]=g+S*h,t[5]=m-R*h,t[9]=-o*u,t[2]=R-m*h,t[6]=S+g*h,t[10]=a*u}else if(e.order==="YXZ"){let m=u*p,g=u*_,S=h*p,R=h*_;t[0]=m+R*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*_,t[5]=a*p,t[9]=-o,t[2]=g*o-S,t[6]=R+m*o,t[10]=a*u}else if(e.order==="ZXY"){let m=u*p,g=u*_,S=h*p,R=h*_;t[0]=m-R*o,t[4]=-a*_,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*p,t[9]=R-m*o,t[2]=-a*h,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let m=a*p,g=a*_,S=o*p,R=o*_;t[0]=u*p,t[4]=S*h-g,t[8]=m*h+R,t[1]=u*_,t[5]=R*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let m=a*u,g=a*h,S=o*u,R=o*h;t[0]=u*p,t[4]=R-m*_,t[8]=S*_+g,t[1]=_,t[5]=a*p,t[9]=-o*p,t[2]=-h*p,t[6]=g*_+S,t[10]=m-R*_}else if(e.order==="XZY"){let m=a*u,g=a*h,S=o*u,R=o*h;t[0]=u*p,t[4]=-_,t[8]=h*p,t[1]=m*_+R,t[5]=a*p,t[9]=g*_-S,t[2]=S*_-g,t[6]=o*p,t[10]=R*_+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ud,e,Fd)}lookAt(e,t,n){let s=this.elements;return kn.subVectors(e,t),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Vi.crossVectors(n,kn),Vi.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Vi.crossVectors(n,kn)),Vi.normalize(),Xa.crossVectors(kn,Vi),s[0]=Vi.x,s[4]=Xa.x,s[8]=kn.x,s[1]=Vi.y,s[5]=Xa.y,s[9]=kn.y,s[2]=Vi.z,s[6]=Xa.z,s[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],h=n[12],p=n[1],_=n[5],m=n[9],g=n[13],S=n[2],R=n[6],M=n[10],v=n[14],l=n[3],P=n[7],y=n[11],E=n[15],w=s[0],x=s[4],C=s[8],G=s[12],N=s[1],O=s[5],X=s[9],te=s[13],B=s[2],K=s[6],ae=s[10],Q=s[14],ve=s[3],se=s[7],de=s[11],ge=s[15];return r[0]=a*w+o*N+u*B+h*ve,r[4]=a*x+o*O+u*K+h*se,r[8]=a*C+o*X+u*ae+h*de,r[12]=a*G+o*te+u*Q+h*ge,r[1]=p*w+_*N+m*B+g*ve,r[5]=p*x+_*O+m*K+g*se,r[9]=p*C+_*X+m*ae+g*de,r[13]=p*G+_*te+m*Q+g*ge,r[2]=S*w+R*N+M*B+v*ve,r[6]=S*x+R*O+M*K+v*se,r[10]=S*C+R*X+M*ae+v*de,r[14]=S*G+R*te+M*Q+v*ge,r[3]=l*w+P*N+y*B+E*ve,r[7]=l*x+P*O+y*K+E*se,r[11]=l*C+P*X+y*ae+E*de,r[15]=l*G+P*te+y*Q+E*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],h=e[13],p=e[2],_=e[6],m=e[10],g=e[14],S=e[3],R=e[7],M=e[11],v=e[15],l=u*g-h*m,P=o*g-h*_,y=o*m-u*_,E=a*g-h*p,w=a*m-u*p,x=a*_-o*p;return t*(R*l-M*P+v*y)-n*(S*l-M*E+v*w)+s*(S*P-R*E+v*x)-r*(S*y-R*w+M*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-o*h)-n*(r*p-o*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],_=e[9],m=e[10],g=e[11],S=e[12],R=e[13],M=e[14],v=e[15],l=t*o-n*a,P=t*u-s*a,y=t*h-r*a,E=n*u-s*o,w=n*h-r*o,x=s*h-r*u,C=p*R-_*S,G=p*M-m*S,N=p*v-g*S,O=_*M-m*R,X=_*v-g*R,te=m*v-g*M,B=l*te-P*X+y*O+E*N-w*G+x*C;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let K=1/B;return e[0]=(o*te-u*X+h*O)*K,e[1]=(s*X-n*te-r*O)*K,e[2]=(R*x-M*w+v*E)*K,e[3]=(m*w-_*x-g*E)*K,e[4]=(u*N-a*te-h*G)*K,e[5]=(t*te-s*N+r*G)*K,e[6]=(M*y-S*x-v*P)*K,e[7]=(p*x-m*y+g*P)*K,e[8]=(a*X-o*N+h*C)*K,e[9]=(n*N-t*X-r*C)*K,e[10]=(S*w-R*y+v*l)*K,e[11]=(_*y-p*w-g*l)*K,e[12]=(o*G-a*O-u*C)*K,e[13]=(t*O-n*G+s*C)*K,e[14]=(R*P-S*E-M*l)*K,e[15]=(p*E-_*P+m*l)*K,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*u,h*u+s*o,0,h*o+s*u,p*o+n,p*u-s*a,0,h*u-s*o,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,h=r+r,p=a+a,_=o+o,m=r*h,g=r*p,S=r*_,R=a*p,M=a*_,v=o*_,l=u*h,P=u*p,y=u*_,E=n.x,w=n.y,x=n.z;return s[0]=(1-(R+v))*E,s[1]=(g+y)*E,s[2]=(S-P)*E,s[3]=0,s[4]=(g-y)*w,s[5]=(1-(m+v))*w,s[6]=(M+l)*w,s[7]=0,s[8]=(S+P)*x,s[9]=(M-l)*x,s[10]=(1-(m+R))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ps.set(s[0],s[1],s[2]).length(),o=Ps.set(s[4],s[5],s[6]).length(),u=Ps.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ii.copy(this);let h=1/a,p=1/o,_=1/u;return ii.elements[0]*=h,ii.elements[1]*=h,ii.elements[2]*=h,ii.elements[4]*=p,ii.elements[5]*=p,ii.elements[6]*=p,ii.elements[8]*=_,ii.elements[9]*=_,ii.elements[10]*=_,t.setFromRotationMatrix(ii),n.x=a,n.y=o,n.z=u,this}makePerspective(e,t,n,s,r,a,o=Jn,u=!1){let h=this.elements,p=2*r/(t-e),_=2*r/(n-s),m=(t+e)/(t-e),g=(n+s)/(n-s),S,R;if(u)S=r/(a-r),R=a*r/(a-r);else if(o===Jn)S=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===Ys)S=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=_,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=R,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Jn,u=!1){let h=this.elements,p=2/(t-e),_=2/(n-s),m=-(t+e)/(t-e),g=-(n+s)/(n-s),S,R;if(u)S=1/(a-r),R=a/(a-r);else if(o===Jn)S=-2/(a-r),R=-(a+r)/(a-r);else if(o===Ys)S=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=_,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=S,h[14]=R,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ps=new H,ii=new Bt,Ud=new H(0,0,0),Fd=new H(1,1,1),Vi=new H,Xa=new H,kn=new H,hu=new Bt,uu=new Un,$n=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],h=s[5],p=s[9],_=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Rt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Rt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-_,r),this._z=0);break;case"ZXY":this._x=Math.asin(Rt(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-_,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-Rt(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Rt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-_,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Rt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hu.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hu,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uu.setFromEuler(this),this.setFromQuaternion(uu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$n.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Od=0,fu=new H,Ls=new Un,Ri=new Bt,qa=new H,Tr=new H,Bd=new H,zd=new Un,du=new H(1,0,0),pu=new H(0,1,0),mu=new H(0,0,1),gu={type:"added"},kd={type:"removed"},Ds={type:"childadded",child:null},mc={type:"childremoved",child:null},mn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new $n,n=new Un,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new pt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,t){return Ls.setFromAxisAngle(e,t),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(du,e)}rotateY(e){return this.rotateOnAxis(pu,e)}rotateZ(e){return this.rotateOnAxis(mu,e)}translateOnAxis(e,t){return fu.copy(e).applyQuaternion(this.quaternion),this.position.add(fu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(du,e)}translateY(e){return this.translateOnAxis(pu,e)}translateZ(e){return this.translateOnAxis(mu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?qa.copy(e):qa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Tr,qa,this.up):Ri.lookAt(qa,Tr,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Ls.setFromRotationMatrix(Ri),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(dt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):dt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kd),mc.child=e,this.dispatchEvent(mc),mc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ri.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ri),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gu),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,e,Bd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,zd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let _=u[h];r(e.shapes,_)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,h=this.material.length;u<h;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),_=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),_.length>0&&(n.shapes=_),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let u=[];for(let h in o){let p=o[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};mn.DEFAULT_UP=new H(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Gd={type:"move"},$s=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let R of e.hand.values()){let M=t.getJointPose(R,n),v=this._getHandJoint(h,R);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}let p=h.joints["index-finger-tip"],_=h.joints["thumb-tip"],m=p.position.distanceTo(_.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Gd)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Hn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},Ya={h:0,s:0,l:0};function gc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var mt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=It.workingColorSpace){return this.r=e,this.g=t,this.b=n,It.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=It.workingColorSpace){if(e=Cd(e,1),t=Rt(t,0,1),n=Rt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=gc(a,r,e+1/3),this.g=gc(a,r,e),this.b=gc(a,r,e-1/3)}return It.colorSpaceToWorking(this,s),this}setStyle(e,t=Tn){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Tn){let n=Sf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Di(e.r),this.g=Di(e.g),this.b=Di(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Tn){return It.workingToColorSpace(wn.copy(this),e),Math.round(Rt(wn.r*255,0,255))*65536+Math.round(Rt(wn.g*255,0,255))*256+Math.round(Rt(wn.b*255,0,255))}getHexString(e=Tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.workingToColorSpace(wn.copy(this),t);let n=wn.r,s=wn.g,r=wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,h,p=(o+a)/2;if(o===a)u=0,h=0;else{let _=a-o;switch(h=p<=.5?_/(a+o):_/(2-a-o),a){case n:u=(s-r)/_+(s<r?6:0);break;case s:u=(r-n)/_+2;break;case r:u=(n-s)/_+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=It.workingColorSpace){return It.workingToColorSpace(wn.copy(this),t),e.r=wn.r,e.g=wn.g,e.b=wn.b,e}getStyle(e=Tn){It.workingToColorSpace(wn.copy(this),e);let t=wn.r,n=wn.g,s=wn.b;return e!==Tn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(Ya);let n=hc(Wi.h,Ya.h,t),s=hc(Wi.s,Ya.s,t),r=hc(Wi.l,Ya.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wn=new mt;mt.NAMES=Sf;var Hr=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new mt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ji=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $n,this.environmentIntensity=1,this.environmentRotation=new $n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new H,Ci=new H,xc=new H,Ii=new H,Ns=new H,Us=new H,xu=new H,_c=new H,vc=new H,yc=new H,Mc=new Kt,Sc=new Kt,bc=new Kt,Zi=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ci.subVectors(n,t),xc.subVectors(e,t);let a=si.dot(si),o=si.dot(Ci),u=si.dot(xc),h=Ci.dot(Ci),p=Ci.dot(xc),_=a*h-o*o;if(_===0)return r.set(0,0,0),null;let m=1/_,g=(h*u-o*p)*m,S=(a*p-o*u)*m;return r.set(1-g-S,S,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ii)===null?!1:Ii.x>=0&&Ii.y>=0&&Ii.x+Ii.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,Ii)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Ii.x),u.addScaledVector(a,Ii.y),u.addScaledVector(o,Ii.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return Mc.setScalar(0),Sc.setScalar(0),bc.setScalar(0),Mc.fromBufferAttribute(e,t),Sc.fromBufferAttribute(e,n),bc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Mc,r.x),a.addScaledVector(Sc,r.y),a.addScaledVector(bc,r.z),a}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ci.subVectors(e,t),si.cross(Ci).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ci.subVectors(this.a,this.b),si.cross(Ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ns.subVectors(s,n),Us.subVectors(r,n),_c.subVectors(e,n);let u=Ns.dot(_c),h=Us.dot(_c);if(u<=0&&h<=0)return t.copy(n);vc.subVectors(e,s);let p=Ns.dot(vc),_=Us.dot(vc);if(p>=0&&_<=p)return t.copy(s);let m=u*_-p*h;if(m<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Ns,a);yc.subVectors(e,r);let g=Ns.dot(yc),S=Us.dot(yc);if(S>=0&&g<=S)return t.copy(r);let R=g*h-u*S;if(R<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(Us,o);let M=p*S-g*_;if(M<=0&&_-p>=0&&g-S>=0)return xu.subVectors(r,s),o=(_-p)/(_-p+(g-S)),t.copy(s).addScaledVector(xu,o);let v=1/(M+R+m);return a=R*v,o=m*v,t.copy(n).addScaledVector(Ns,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ri):ri.fromBufferAttribute(r,a),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Za.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Za.copy(n.boundingBox)),Za.applyMatrix4(e.matrixWorld),this.union(Za)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ar),Ja.subVectors(this.max,Ar),Fs.subVectors(e.a,Ar),Os.subVectors(e.b,Ar),Bs.subVectors(e.c,Ar),Xi.subVectors(Os,Fs),qi.subVectors(Bs,Os),us.subVectors(Fs,Bs);let t=[0,-Xi.z,Xi.y,0,-qi.z,qi.y,0,-us.z,us.y,Xi.z,0,-Xi.x,qi.z,0,-qi.x,us.z,0,-us.x,-Xi.y,Xi.x,0,-qi.y,qi.x,0,-us.y,us.x,0];return!Ec(t,Fs,Os,Bs,Ja)||(t=[1,0,0,0,1,0,0,0,1],!Ec(t,Fs,Os,Bs,Ja))?!1:($a.crossVectors(Xi,qi),t=[$a.x,$a.y,$a.z],Ec(t,Fs,Os,Bs,Ja))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ri).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pi=[new H,new H,new H,new H,new H,new H,new H,new H],ri=new H,Za=new Kn,Fs=new H,Os=new H,Bs=new H,Xi=new H,qi=new H,us=new H,Ar=new H,Ja=new H,$a=new H,fs=new H;function Ec(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){fs.fromArray(i,r);let o=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),u=e.dot(fs),h=t.dot(fs),p=n.dot(fs);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>o)return!1}return!0}var rn=new H,Ka=new Be,Hd=0,In=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Hd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=gf,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=e!==void 0?gh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ka.fromBufferAttribute(this,t),Ka.applyMatrix3(e),this.setXY(t,Ka.x,Ka.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Id(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pd(e,this.array)}};var Vr=class extends In{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends In{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Gt=class extends In{constructor(e,t,n){super(new Float32Array(e),t,n)}},Vd=new Kn,Rr=new H,wc=new H,$i=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Vd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rr.subVectors(e,this.center);let t=Rr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Rr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rr.copy(e.center).add(wc)),this.expandByPoint(Rr.copy(e.center).sub(wc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Wd=0,Zn=new Bt,Tc=new mn,zs=new H,Gn=new Kn,Cr=new Kn,dn=new H,vn=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ad(e)?Wr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new pt().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Zn.makeRotationFromQuaternion(e),this.applyMatrix4(Zn),this}rotateX(e){return Zn.makeRotationX(e),this.applyMatrix4(Zn),this}rotateY(e){return Zn.makeRotationY(e),this.applyMatrix4(Zn),this}rotateZ(e){return Zn.makeRotationZ(e),this.applyMatrix4(Zn),this}translate(e,t,n){return Zn.makeTranslation(e,t,n),this.applyMatrix4(Zn),this}scale(e,t,n){return Zn.makeScale(e,t,n),this.applyMatrix4(Zn),this}lookAt(e){return Tc.lookAt(e),Tc.updateMatrix(),this.applyMatrix4(Tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Gt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&dt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){dt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(dn.addVectors(Gn.min,Cr.min),Gn.expandByPoint(dn),dn.addVectors(Gn.max,Cr.max),Gn.expandByPoint(dn)):(Gn.expandByPoint(Cr.min),Gn.expandByPoint(Cr.max))}Gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)dn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)dn.fromBufferAttribute(o,h),u&&(zs.fromBufferAttribute(e,h),dn.add(zs)),s=Math.max(s,n.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&dt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){dt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new In(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],u=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new H,u[G]=new H;let p=new H,_=new H,m=new H,g=new Be,S=new Be,R=new Be,M=new H,v=new H;function l(G,N,O){h[G]=h[N]=h[O]=1,p.fromBufferAttribute(n,G),_.fromBufferAttribute(n,N),m.fromBufferAttribute(n,O),g.fromBufferAttribute(r,G),S.fromBufferAttribute(r,N),R.fromBufferAttribute(r,O),_.sub(p),m.sub(p),S.sub(g),R.sub(g);let X=1/(S.x*R.y-R.x*S.y);isFinite(X)&&(M.copy(_).multiplyScalar(R.y).addScaledVector(m,-S.y).multiplyScalar(X),v.copy(m).multiplyScalar(S.x).addScaledVector(_,-R.x).multiplyScalar(X),o[G].add(M),o[N].add(M),o[O].add(M),u[G].add(v),u[N].add(v),u[O].add(v))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let G=0,N=P.length;G<N;++G){let O=P[G],X=O.start,te=O.count;for(let B=X,K=X+te;B<K;B+=3)l(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let y=new H,E=new H,w=new H,x=new H;function C(G){w.fromBufferAttribute(s,G),x.copy(w);let N=o[G];y.copy(N),y.sub(w.multiplyScalar(w.dot(N))).normalize(),E.crossVectors(x,N);let X=E.dot(u[G])<0?-1:1;a.setXYZW(G,y.x,y.y,y.z,X)}for(let G=0,N=n.count;G<N;++G)h[G]&&C(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new In(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,a=new H,o=new H,u=new H,h=new H,p=new H,_=new H;if(e)for(let m=0,g=e.count;m<g;m+=3){let S=e.getX(m+0),R=e.getX(m+1),M=e.getX(m+2);s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,R),a.fromBufferAttribute(t,M),p.subVectors(a,r),_.subVectors(s,r),p.cross(_),o.fromBufferAttribute(n,S),u.fromBufferAttribute(n,R),h.fromBufferAttribute(n,M),o.add(p),u.add(p),h.add(p),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(R,u.x,u.y,u.z),n.setXYZ(M,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),p.subVectors(a,r),_.subVectors(s,r),p.cross(_),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(o,u){let h=o.array,p=o.itemSize,_=o.normalized,m=new h.constructor(u.length*p),g=0,S=0;for(let R=0,M=u.length;R<M;R++){o.isInterleavedBufferAttribute?g=u[R]*o.data.stride+o.offset:g=u[R]*p;for(let v=0;v<p;v++)m[S++]=h[g++]}return new In(m,p,_)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],h=e(u,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let u=[],h=r[o];for(let p=0,_=h.length;p<_;p++){let m=h[p],g=e(m,n);u.push(g)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let _=0,m=h.length;_<m;_++){let g=h[_];p.push(g.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],_=r[h];for(let m=0,g=_.length;m<g;m++)p.push(_[m].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let _=a[h];this.addGroup(_.start,_.count,_.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ac=new H,Xd=new H,qd=new pt,ai=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Ac.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||qd.getNormalMatrix(e),s=this.coplanarPoint(Ac).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Yd=0,Ui=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=ar,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=Kc,this.blendEquation=ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new mt(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ai().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Be().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Be().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Li=new H,Rc=new H,Qa=new H,ja=new H,Io=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Li)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Li.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Li.copy(this.origin).addScaledVector(this.direction,t),Li.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Rc.copy(e).add(t).multiplyScalar(.5),Qa.copy(t).sub(e).normalize(),ja.copy(this.origin).sub(Rc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Qa),o=ja.dot(this.direction),u=-ja.dot(Qa),h=ja.lengthSq(),p=Math.abs(1-a*a),_,m,g,S;if(p>0)if(_=a*u-o,m=a*o-u,S=r*p,_>=0)if(m>=-S)if(m<=S){let R=1/p;_*=R,m*=R,g=_*(_+a*m+2*o)+m*(a*_+m+2*u)+h}else m=r,_=Math.max(0,-(a*m+o)),g=-_*_+m*(m+2*u)+h;else m=-r,_=Math.max(0,-(a*m+o)),g=-_*_+m*(m+2*u)+h;else m<=-S?(_=Math.max(0,-(-a*r+o)),m=_>0?-r:Math.min(Math.max(-r,-u),r),g=-_*_+m*(m+2*u)+h):m<=S?(_=0,m=Math.min(Math.max(-r,-u),r),g=m*(m+2*u)+h):(_=Math.max(0,-(a*r+o)),m=_>0?r:Math.min(Math.max(-r,-u),r),g=-_*_+m*(m+2*u)+h);else m=a>0?-r:r,_=Math.max(0,-(a*m+o)),g=-_*_+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,_),s&&s.copy(Rc).addScaledVector(Qa,m),g}intersectSphere(e,t){if(e.radius<0)return null;Li.subVectors(e.center,this.origin);let n=Li.dot(this.direction),s=Li.dot(Li)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,h=1/this.direction.x,p=1/this.direction.y,_=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),p>=0?(r=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(r=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),_>=0?(o=(e.min.z-m.z)*_,u=(e.max.z-m.z)*_):(o=(e.max.z-m.z)*_,u=(e.min.z-m.z)*_),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Li)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,u=o.x,h=o.y,p=o.z,_=e.x-a.x,m=e.y-a.y,g=e.z-a.z,S=t.x-a.x,R=t.y-a.y,M=t.z-a.z,v=n.x-a.x,l=n.y-a.y,P=n.z-a.z,y=Math.abs(u),E=Math.abs(h),w=Math.abs(p),x,C,G,N,O,X,te,B,K,ae,Q,ve;if(y>=E&&y>=w?(G=u,X=_,K=S,ve=v,u>=0?(x=h,C=p,N=m,O=g,te=R,B=M,ae=l,Q=P):(x=p,C=h,N=g,O=m,te=M,B=R,ae=P,Q=l)):E>=w?(G=h,X=m,K=R,ve=l,h>=0?(x=p,C=u,N=g,O=_,te=M,B=S,ae=P,Q=v):(x=u,C=p,N=_,O=g,te=S,B=M,ae=v,Q=P)):(G=p,X=g,K=M,ve=P,p>=0?(x=u,C=h,N=_,O=m,te=S,B=R,ae=v,Q=l):(x=h,C=u,N=m,O=_,te=R,B=S,ae=l,Q=v)),G===0)return null;let se=x/G,de=C/G,ge=1/G,We=N-se*X,tt=O-de*X,le=te-se*K,ze=B-de*K,xe=ae-se*ve,st=Q-de*ve,Ae=xe*ze-st*le,nt=We*st-tt*xe,Ht=le*tt-ze*We;if(s){if(Ae<0||nt<0||Ht<0)return null}else if((Ae<0||nt<0||Ht<0)&&(Ae>0||nt>0||Ht>0))return null;let rt=Ae+nt+Ht;if(rt===0)return null;let Et=ge*(Ae*X+nt*K+Ht*ve);return(rt>0?Et<0:Et>0)?null:this.at(Et/rt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Po=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Qo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},_u=new Bt,ds=new Io,eo=new $i,vu=new H,to=new H,no=new H,io=new H,Cc=new H,so=new H,yu=new H,ro=new H,Wt=class extends mn{constructor(e=new vn,t=new Po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){so.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let p=o[u],_=r[u];p!==0&&(Cc.fromBufferAttribute(_,e),a?so.addScaledVector(Cc,p):so.addScaledVector(Cc.sub(t),p))}t.add(so)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ds.copy(e.ray).recast(e.near),!(eo.containsPoint(ds.origin)===!1&&(ds.intersectSphere(eo,vu)===null||ds.origin.distanceToSquared(vu)>(e.far-e.near)**2))&&(_u.copy(r).invert(),ds.copy(e.ray).applyMatrix4(_u),!(n.boundingBox!==null&&ds.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ds)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,_=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,R=m.length;S<R;S++){let M=m[S],v=a[M.materialIndex],l=Math.max(M.start,g.start),P=Math.min(o.count,Math.min(M.start+M.count,g.start+g.count));for(let y=l,E=P;y<E;y+=3){let w=o.getX(y),x=o.getX(y+1),C=o.getX(y+2);s=ao(this,v,e,n,h,p,_,w,x,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),R=Math.min(o.count,g.start+g.count);for(let M=S,v=R;M<v;M+=3){let l=o.getX(M),P=o.getX(M+1),y=o.getX(M+2);s=ao(this,a,e,n,h,p,_,l,P,y),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let S=0,R=m.length;S<R;S++){let M=m[S],v=a[M.materialIndex],l=Math.max(M.start,g.start),P=Math.min(u.count,Math.min(M.start+M.count,g.start+g.count));for(let y=l,E=P;y<E;y+=3){let w=y,x=y+1,C=y+2;s=ao(this,v,e,n,h,p,_,w,x,C),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),R=Math.min(u.count,g.start+g.count);for(let M=S,v=R;M<v;M+=3){let l=M,P=M+1,y=M+2;s=ao(this,a,e,n,h,p,_,l,P,y),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function Zd(i,e,t,n,s,r,a,o){let u;if(e.side===Mn?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===is,o),u===null)return null;ro.copy(o),ro.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ro);return h<t.near||h>t.far?null:{distance:h,point:ro.clone(),object:i}}function ao(i,e,t,n,s,r,a,o,u,h){i.getVertexPosition(o,to),i.getVertexPosition(u,no),i.getVertexPosition(h,io);let p=Zd(i,e,t,n,to,no,io,yu);if(p){let _=new H;Zi.getBarycoord(yu,to,no,io,_),s&&(p.uv=Zi.getInterpolatedAttribute(s,o,u,h,_,new Be)),r&&(p.uv1=Zi.getInterpolatedAttribute(r,o,u,h,_,new Be)),a&&(p.normal=Zi.getInterpolatedAttribute(a,o,u,h,_,new H),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:o,b:u,c:h,normal:new H,materialIndex:0};Zi.getNormal(to,no,io,m.normal),p.face=m,p.barycoord=_}return p}var Xr=class extends Ln{constructor(e=null,t=1,n=1,s,r,a,o,u,h=pn,p=pn,_,m){super(null,a,o,u,h,p,s,r,_,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ks=class extends In{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},ks=new Bt,Mu=new Bt,oo=[],Su=new Kn,Jd=new Bt,Ir=new Wt,Pr=new $i,Ki=class extends Wt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Jd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Su.copy(e.boundingBox).applyMatrix4(ks),this.boundingBox.union(Su)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $i),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,ks),Pr.copy(e.boundingSphere).applyMatrix4(ks),this.boundingSphere.union(Pr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Ir.geometry=this.geometry,Ir.material=this.material,Ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pr.copy(this.boundingSphere),Pr.applyMatrix4(n),e.ray.intersectsSphere(Pr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ks),Mu.multiplyMatrices(n,ks),Ir.matrixWorld=Mu,Ir.raycast(e,oo);for(let a=0,o=oo.length;a<o;a++){let u=oo[a];u.instanceId=r,u.object=this,t.push(u)}oo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(s*this.count),s,this.count,rl,ei));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,u=s*e;return r[u]=o,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ps=new $i,$d=new Be(.5,.5),lo=new H,Qi=class{constructor(e=new ai,t=new ai,n=new ai,s=new ai,r=new ai,a=new ai){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Jn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],u=r[2],h=r[3],p=r[4],_=r[5],m=r[6],g=r[7],S=r[8],R=r[9],M=r[10],v=r[11],l=r[12],P=r[13],y=r[14],E=r[15];if(s[0].setComponents(h-a,g-p,v-S,E-l).normalize(),s[1].setComponents(h+a,g+p,v+S,E+l).normalize(),s[2].setComponents(h+o,g+_,v+R,E+P).normalize(),s[3].setComponents(h-o,g-_,v-R,E-P).normalize(),n)s[4].setComponents(u,m,M,y).normalize(),s[5].setComponents(h-u,g-m,v-M,E-y).normalize();else if(s[4].setComponents(h-u,g-m,v-M,E-y).normalize(),t===Jn)s[5].setComponents(h+u,g+m,v+M,E+y).normalize();else if(t===Ys)s[5].setComponents(u,m,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ps)}intersectsSprite(e){ps.center.set(0,0,0);let t=$d.distanceTo(e.center);return ps.radius=.7071067811865476+t,ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(ps)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(lo.x=s.normal.x>0?e.max.x:e.min.x,lo.y=s.normal.y>0?e.max.y:e.min.y,lo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(lo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new Bt,Lo=class i{constructor(){this.coordinateSystem=Jn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qi),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Qi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var qr=class extends Ln{constructor(e=[],t=Ms,n,s,r,a,o,u,h,p){super(e,t,n,s,r,a,o,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Yr=class extends Ln{constructor(e,t,n,s,r,a,o,u,h){super(e,t,n,s,r,a,o,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Fi=class extends Ln{constructor(e,t,n=ci,s,r,a,o=pn,u=pn,h,p=Ni,_=1){if(p!==Ni&&p!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:_};super(m,s,r,a,o,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Zr=class extends Fi{constructor(e,t=ci,n=Ms,s,r,a=pn,o=pn,u,h=Ni){let p={width:e,height:e,depth:1},_=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,o,u,h),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Jr=class extends Ln{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},yi=class i extends vn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],_=[],m=0,g=0;S("z","y","x",-1,-1,n,t,e,a,r,0),S("z","y","x",1,-1,n,t,-e,a,r,1),S("x","z","y",1,1,e,n,t,s,a,2),S("x","z","y",1,-1,e,n,-t,s,a,3),S("x","y","z",1,-1,e,t,n,s,r,4),S("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(p,3)),this.setAttribute("uv",new Gt(_,2));function S(R,M,v,l,P,y,E,w,x,C,G){let N=y/x,O=E/C,X=y/2,te=E/2,B=w/2,K=x+1,ae=C+1,Q=0,ve=0,se=new H;for(let de=0;de<ae;de++){let ge=de*O-te;for(let We=0;We<K;We++){let tt=We*N-X;se[R]=tt*l,se[M]=ge*P,se[v]=B,h.push(se.x,se.y,se.z),se[R]=0,se[M]=0,se[v]=w>0?1:-1,p.push(se.x,se.y,se.z),_.push(We/x),_.push(1-de/C),Q+=1}}for(let de=0;de<C;de++)for(let ge=0;ge<x;ge++){let We=m+ge+K*de,tt=m+ge+K*(de+1),le=m+(ge+1)+K*(de+1),ze=m+(ge+1)+K*de;u.push(We,tt,ze),u.push(tt,le,ze),ve+=6}o.addGroup(g,ve,G),g+=ve,m+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Mi=class i extends vn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],_=[],m=[],g=[],S=0,R=[],M=n/2,v=0;l(),a===!1&&(e>0&&P(!0),t>0&&P(!1)),this.setIndex(p),this.setAttribute("position",new Gt(_,3)),this.setAttribute("normal",new Gt(m,3)),this.setAttribute("uv",new Gt(g,2));function l(){let y=new H,E=new H,w=0,x=(t-e)/n;for(let C=0;C<=r;C++){let G=[],N=C/r,O=N*(t-e)+e;for(let X=0;X<=s;X++){let te=X/s,B=te*u+o,K=Math.sin(B),ae=Math.cos(B);E.x=O*K,E.y=-N*n+M,E.z=O*ae,_.push(E.x,E.y,E.z),y.set(K,x,ae).normalize(),m.push(y.x,y.y,y.z),g.push(te,1-N),G.push(S++)}R.push(G)}for(let C=0;C<s;C++)for(let G=0;G<r;G++){let N=R[G][C],O=R[G+1][C],X=R[G+1][C+1],te=R[G][C+1];(e>0||G!==0)&&(p.push(N,O,te),w+=3),(t>0||G!==r-1)&&(p.push(O,X,te),w+=3)}h.addGroup(v,w,0),v+=w}function P(y){let E=S,w=new Be,x=new H,C=0,G=y===!0?e:t,N=y===!0?1:-1;for(let X=1;X<=s;X++)_.push(0,M*N,0),m.push(0,N,0),g.push(.5,.5),S++;let O=S;for(let X=0;X<=s;X++){let B=X/s*u+o,K=Math.cos(B),ae=Math.sin(B);x.x=G*ae,x.y=M*N,x.z=G*K,_.push(x.x,x.y,x.z),m.push(0,N,0),w.x=K*.5+.5,w.y=ae*.5*N+.5,g.push(w.x,w.y),S++}for(let X=0;X<s;X++){let te=E+X,B=O+X;y===!0?p.push(B,B+1,te):p.push(B+1,B,te),C+=3}h.addGroup(v,C,y===!0?1:2),v+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},oi=class i extends Mi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Do=class i extends vn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),p(),this.setAttribute("position",new Gt(r,3)),this.setAttribute("normal",new Gt(r.slice(),3)),this.setAttribute("uv",new Gt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(l){let P=new H,y=new H,E=new H;for(let w=0;w<t.length;w+=3)g(t[w+0],P),g(t[w+1],y),g(t[w+2],E),u(P,y,E,l)}function u(l,P,y,E){let w=E+1,x=[];for(let C=0;C<=w;C++){x[C]=[];let G=l.clone().lerp(y,C/w),N=P.clone().lerp(y,C/w),O=w-C;for(let X=0;X<=O;X++)X===0&&C===w?x[C][X]=G:x[C][X]=G.clone().lerp(N,X/O)}for(let C=0;C<w;C++)for(let G=0;G<2*(w-C)-1;G++){let N=Math.floor(G/2);G%2===0?(m(x[C][N+1]),m(x[C+1][N]),m(x[C][N])):(m(x[C][N+1]),m(x[C+1][N+1]),m(x[C+1][N]))}}function h(l){let P=new H;for(let y=0;y<r.length;y+=3)P.x=r[y+0],P.y=r[y+1],P.z=r[y+2],P.normalize().multiplyScalar(l),r[y+0]=P.x,r[y+1]=P.y,r[y+2]=P.z}function p(){let l=new H;for(let P=0;P<r.length;P+=3){l.x=r[P+0],l.y=r[P+1],l.z=r[P+2];let y=M(l)/2/Math.PI+.5,E=v(l)/Math.PI+.5;a.push(y,1-E)}S(),_()}function _(){for(let l=0;l<a.length;l+=6){let P=a[l+0],y=a[l+2],E=a[l+4],w=Math.max(P,y,E),x=Math.min(P,y,E);w>.9&&x<.1&&(P<.2&&(a[l+0]+=1),y<.2&&(a[l+2]+=1),E<.2&&(a[l+4]+=1))}}function m(l){r.push(l.x,l.y,l.z)}function g(l,P){let y=l*3;P.x=e[y+0],P.y=e[y+1],P.z=e[y+2]}function S(){let l=new H,P=new H,y=new H,E=new H,w=new Be,x=new Be,C=new Be;for(let G=0,N=0;G<r.length;G+=9,N+=6){l.set(r[G+0],r[G+1],r[G+2]),P.set(r[G+3],r[G+4],r[G+5]),y.set(r[G+6],r[G+7],r[G+8]),w.set(a[N+0],a[N+1]),x.set(a[N+2],a[N+3]),C.set(a[N+4],a[N+5]),E.copy(l).add(P).add(y).divideScalar(3);let O=M(E);R(w,N+0,l,O),R(x,N+2,P,O),R(C,N+4,y,O)}}function R(l,P,y,E){E<0&&l.x===1&&(a[P]=l.x-1),y.x===0&&y.z===0&&(a[P]=E/2/Math.PI+.5)}function M(l){return Math.atan2(l.z,-l.x)}function v(l){return Math.atan2(-l.y,Math.sqrt(l.x*l.x+l.z*l.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,u=r-1,h;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let p=n[s],m=n[s+1]-p,g=(a-p)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new Be:new H);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,u=new Bt;for(let g=0;g<=e;g++){let S=g/e;s[g]=this.getTangentAt(S,new H)}r[0]=new H,a[0]=new H;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),_=Math.abs(s[0].y),m=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),_<=h&&(h=_,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(Rt(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(Rt(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let S=1;S<=e;S++)r[S].applyMatrix4(u.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Qs=class extends Vn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new Be){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),_=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*p-g*_+this.aX,h=m*_+g*p+this.aY}return n.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},No=class extends Qs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function xh(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,h){s(a,o,h*(o-r),h*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,h,p,_){let m=(a-r)/h-(o-r)/(h+p)+(o-a)/p,g=(o-a)/p-(u-a)/(p+_)+(u-o)/_;m*=p,g*=p,s(a,o,m,g)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var Eu=new H,wu=new H,Ic=new xh,Pc=new xh,Lc=new xh,js=class extends Vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let h,p;this.closed||o>0?h=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),h=wu);let _=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(_),g),R=Math.pow(_.distanceToSquared(m),g),M=Math.pow(m.distanceToSquared(p),g);R<1e-4&&(R=1),S<1e-4&&(S=R),M<1e-4&&(M=R),Ic.initNonuniformCatmullRom(h.x,_.x,m.x,p.x,S,R,M),Pc.initNonuniformCatmullRom(h.y,_.y,m.y,p.y,S,R,M),Lc.initNonuniformCatmullRom(h.z,_.z,m.z,p.z,S,R,M)}else this.curveType==="catmullrom"&&(Ic.initCatmullRom(h.x,_.x,m.x,p.x,this.tension),Pc.initCatmullRom(h.y,_.y,m.y,p.y,this.tension),Lc.initCatmullRom(h.z,_.z,m.z,p.z,this.tension));return n.set(Ic.calc(u),Pc.calc(u),Lc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Tu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function Kd(i,e){let t=1-i;return t*t*e}function Qd(i,e){return 2*(1-i)*i*e}function jd(i,e){return i*i*e}function Nr(i,e,t,n){return Kd(i,e)+Qd(i,t)+jd(i,n)}function ep(i,e){let t=1-i;return t*t*t*e}function tp(i,e){let t=1-i;return 3*t*t*i*e}function np(i,e){return 3*(1-i)*i*i*e}function ip(i,e){return i*i*i*e}function Ur(i,e,t,n,s){return ep(i,e)+tp(i,t)+np(i,n)+ip(i,s)}var $r=class extends Vn{constructor(e=new Be,t=new Be,n=new Be,s=new Be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},er=class extends Vn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ur(e,s.x,r.x,a.x,o.x),Ur(e,s.y,r.y,a.y,o.y),Ur(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kr=class extends Vn{constructor(e=new Be,t=new Be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Be){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Uo=class extends Vn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qr=class extends Vn{constructor(e=new Be,t=new Be,n=new Be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Be){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fo=class extends Vn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Nr(e,s.x,r.x,a.x),Nr(e,s.y,r.y,a.y),Nr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jr=class extends Vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Be){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],_=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,u.x,h.x,p.x,_.x),Tu(o,u.y,h.y,p.y,_.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Be().fromArray(s))}return this}},Bc=Object.freeze({__proto__:null,ArcCurve:No,CatmullRomCurve3:js,CubicBezierCurve:$r,CubicBezierCurve3:er,EllipseCurve:Qs,LineCurve:Kr,LineCurve3:Uo,QuadraticBezierCurve:Qr,QuadraticBezierCurve3:Fo,SplineCurve:jr}),Oo=class extends Vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Bc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),h=u===0?0:1-a/u;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let h=0;h<u.length;h++){let p=u[h];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Bc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ea=class extends Oo{constructor(e){super(),this.type="Path",this.currentPoint=new Be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Kr(this.currentPoint.clone(),new Be(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Qr(this.currentPoint.clone(),new Be(e,t),new Be(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new $r(this.currentPoint.clone(),new Be(e,t),new Be(n,s),new Be(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new jr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+h,t+p,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){let h=new Qs(e,t,n,s,r,a,o,u);if(this.curves.length>0){let _=h.getPoint(0);_.equals(this.currentPoint)||this.lineTo(_.x,_.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Qn=class extends ea{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ea().fromJSON(s))}return this}};function sp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=bf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,h;if(n&&(r=cp(i,e,r,t)),i.length>80*t){o=i[0],u=i[1];let p=o,_=u;for(let m=t;m<s;m+=t){let g=i[m],S=i[m+1];g<o&&(o=g),S<u&&(u=S),g>p&&(p=g),S>_&&(_=S)}h=Math.max(p-o,_-u),h=h!==0?32767/h:0}return ta(r,a,t,o,u,h,0),a}function bf(i,e,t,n,s){let r;if(s===yp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Au(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Au(a/n|0,i[a],i[a+1],r);return r&&tr(r,r.next)&&(ia(r),r=r.next),r}function gs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(tr(t,t.next)||en(t.prev,t,t.next)===0)){if(ia(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function ta(i,e,t,n,s,r,a){if(!i)return;!a&&r&&pp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let u=i.prev,h=i.next;if(r?ap(i,n,s,r):rp(i)){e.push(u.i,i.i,h.i),ia(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=op(gs(i),e),ta(i,e,t,n,s,r,2)):a===2&&lp(i,e,t,n,s,r):ta(gs(i),e,t,n,s,r,1);break}}}function rp(i){let e=i.prev,t=i,n=i.next;if(en(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,h=n.y,p=Math.min(s,r,a),_=Math.min(o,u,h),m=Math.max(s,r,a),g=Math.max(o,u,h),S=n.next;for(;S!==e;){if(S.x>=p&&S.x<=m&&S.y>=_&&S.y<=g&&Lr(s,o,r,u,a,h,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function ap(i,e,t,n){let s=i.prev,r=i,a=i.next;if(en(s,r,a)>=0)return!1;let o=s.x,u=r.x,h=a.x,p=s.y,_=r.y,m=a.y,g=Math.min(o,u,h),S=Math.min(p,_,m),R=Math.max(o,u,h),M=Math.max(p,_,m),v=zc(g,S,e,t,n),l=zc(R,M,e,t,n),P=i.prevZ,y=i.nextZ;for(;P&&P.z>=v&&y&&y.z<=l;){if(P.x>=g&&P.x<=R&&P.y>=S&&P.y<=M&&P!==s&&P!==a&&Lr(o,p,u,_,h,m,P.x,P.y)&&en(P.prev,P,P.next)>=0||(P=P.prevZ,y.x>=g&&y.x<=R&&y.y>=S&&y.y<=M&&y!==s&&y!==a&&Lr(o,p,u,_,h,m,y.x,y.y)&&en(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;P&&P.z>=v;){if(P.x>=g&&P.x<=R&&P.y>=S&&P.y<=M&&P!==s&&P!==a&&Lr(o,p,u,_,h,m,P.x,P.y)&&en(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;y&&y.z<=l;){if(y.x>=g&&y.x<=R&&y.y>=S&&y.y<=M&&y!==s&&y!==a&&Lr(o,p,u,_,h,m,y.x,y.y)&&en(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function op(i,e){let t=i;do{let n=t.prev,s=t.next.next;!tr(n,s)&&wf(n,t,t.next,s)&&na(n,s)&&na(s,n)&&(e.push(n.i,t.i,s.i),ia(t),ia(t.next),t=i=s),t=t.next}while(t!==i);return gs(t)}function lp(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&xp(a,o)){let u=Tf(a,o);a=gs(a,a.next),u=gs(u,u.next),ta(a,e,t,n,s,r,0),ta(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function cp(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,h=bf(i,o,u,n,!1);h===h.next&&(h.steiner=!0),s.push(gp(h))}s.sort(hp);for(let r=0;r<s.length;r++)t=up(s[r],t);return t}function hp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function up(i,e){let t=fp(i,e);if(!t)return e;let n=Tf(t,i);return gs(n,n.next),gs(t,t.next)}function fp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(tr(i,t))return t;do{if(tr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let _=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(_<=n&&_>r&&(r=_,a=t.x<t.next.x?t:t.next,_===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,u=a.x,h=a.y,p=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&Ef(s<h?n:r,s,u,h,s<h?r:n,s,t.x,t.y)){let _=Math.abs(s-t.y)/(n-t.x);na(t,i)&&(_<p||_===p&&(t.x>a.x||t.x===a.x&&dp(a,t)))&&(a=t,p=_)}t=t.next}while(t!==o);return a}function dp(i,e){return en(i.prev,i,e.prev)<0&&en(e.next,i,i.next)<0}function pp(i,e,t,n){let s=i;do s.z===0&&(s.z=zc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,mp(s)}function mp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let u=t;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function zc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function gp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Ef(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Lr(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Ef(i,e,t,n,s,r,a,o)}function xp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_p(i,e)&&(na(i,e)&&na(e,i)&&vp(i,e)&&(en(i.prev,i,e.prev)||en(i,e.prev,e))||tr(i,e)&&en(i.prev,i,i.next)>0&&en(e.prev,e,e.next)>0)}function en(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function tr(i,e){return i.x===e.x&&i.y===e.y}function wf(i,e,t,n){let s=ho(en(i,e,t)),r=ho(en(i,e,n)),a=ho(en(t,n,i)),o=ho(en(t,n,e));return!!(s!==r&&a!==o||s===0&&co(i,t,e)||r===0&&co(i,n,e)||a===0&&co(t,i,n)||o===0&&co(t,e,n))}function co(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ho(i){return i>0?1:i<0?-1:0}function _p(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&wf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function na(i,e){return en(i.prev,i,i.next)<0?en(i,e,i.next)>=0&&en(i,i.prev,e)>=0:en(i,e,i.prev)<0||en(i,i.next,e)<0}function vp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Tf(i,e){let t=kc(i.i,i.x,i.y),n=kc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Au(i,e,t,n){let s=kc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function ia(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function kc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function yp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gc=class{static triangulate(e,t,n=2){return sp(e,t,n)}},ms=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Ru(e),Cu(n,e);let a=e.length;t.forEach(Ru);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,Cu(n,t[u]);let o=Gc.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function Ru(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Cu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var li=class i extends vn{constructor(e=new Qn([new Be(.5,.5),new Be(-.5,.5),new Be(-.5,-.5),new Be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){let h=e[o];a(h)}this.setAttribute("position",new Gt(s,3)),this.setAttribute("uv",new Gt(r,2)),this.computeVertexNormals();function a(o){let u=[],h=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,_=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,R=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,l=t.UVGenerator!==void 0?t.UVGenerator:Mp,P,y=!1,E,w,x,C;if(v){P=v.getSpacedPoints(p),y=!0,m=!1;let pe=v.isCatmullRomCurve3?v.closed:!1;E=v.computeFrenetFrames(p,pe),w=new H,x=new H,C=new H}m||(M=0,g=0,S=0,R=0);let G=o.extractPoints(h),N=G.shape,O=G.holes;if(!ms.isClockWise(N)){N=N.reverse();for(let pe=0,Ne=O.length;pe<Ne;pe++){let De=O[pe];ms.isClockWise(De)&&(O[pe]=De.reverse())}}function te(pe){let De=10000000000000001e-36,Ce=pe[0];for(let _e=1;_e<=pe.length;_e++){let ht=_e%pe.length,oe=pe[ht],yt=oe.x-Ce.x,Mt=oe.y-Ce.y,Pt=yt*yt+Mt*Mt,z=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(Ce.x),Math.abs(Ce.y)),Jt=De*z*z;if(Pt<=Jt){pe.splice(ht,1),_e--;continue}Ce=oe}}te(N),O.forEach(te);let B=O.length,K=N;for(let pe=0;pe<B;pe++){let Ne=O[pe];N=N.concat(Ne)}function ae(pe,Ne,De){return Ne||dt("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Ne,De)}let Q=N.length;function ve(pe,Ne,De){let Ce,_e,ht,oe=pe.x-Ne.x,yt=pe.y-Ne.y,Mt=De.x-pe.x,Pt=De.y-pe.y,z=oe*oe+yt*yt,Jt=oe*Pt-yt*Mt;if(Math.abs(Jt)>Number.EPSILON){let St=Math.sqrt(z),gt=Math.sqrt(Mt*Mt+Pt*Pt),Ie=Ne.x-yt/St,Yt=Ne.y+oe/St,je=De.x-Pt/gt,at=De.y+Mt/gt,L=((je-Ie)*Pt-(at-Yt)*Mt)/(oe*Pt-yt*Mt);Ce=Ie+oe*L-pe.x,_e=Yt+yt*L-pe.y;let b=Ce*Ce+_e*_e;if(b<=2)return new Be(Ce,_e);ht=Math.sqrt(b/2)}else{let St=!1;oe>Number.EPSILON?Mt>Number.EPSILON&&(St=!0):oe<-Number.EPSILON?Mt<-Number.EPSILON&&(St=!0):Math.sign(yt)===Math.sign(Pt)&&(St=!0),St?(Ce=-yt,_e=oe,ht=Math.sqrt(z)):(Ce=oe,_e=yt,ht=Math.sqrt(z/2))}return new Be(Ce/ht,_e/ht)}let se=[];for(let pe=0,Ne=K.length,De=Ne-1,Ce=pe+1;pe<Ne;pe++,De++,Ce++)De===Ne&&(De=0),Ce===Ne&&(Ce=0),se[pe]=ve(K[pe],K[De],K[Ce]);let de=[],ge,We=se.concat();for(let pe=0,Ne=B;pe<Ne;pe++){let De=O[pe];ge=[];for(let Ce=0,_e=De.length,ht=_e-1,oe=Ce+1;Ce<_e;Ce++,ht++,oe++)ht===_e&&(ht=0),oe===_e&&(oe=0),ge[Ce]=ve(De[Ce],De[ht],De[oe]);de.push(ge),We=We.concat(ge)}let tt;if(M===0)tt=ms.triangulateShape(K,O);else{let pe=[],Ne=[];for(let De=0;De<M;De++){let Ce=De/M,_e=g*Math.cos(Ce*Math.PI/2),ht=S*Math.sin(Ce*Math.PI/2)+R;for(let oe=0,yt=K.length;oe<yt;oe++){let Mt=ae(K[oe],se[oe],ht);nt(Mt.x,Mt.y,-_e),Ce===0&&pe.push(Mt)}for(let oe=0,yt=B;oe<yt;oe++){let Mt=O[oe];ge=de[oe];let Pt=[];for(let z=0,Jt=Mt.length;z<Jt;z++){let St=ae(Mt[z],ge[z],ht);nt(St.x,St.y,-_e),Ce===0&&Pt.push(St)}Ce===0&&Ne.push(Pt)}}tt=ms.triangulateShape(pe,Ne)}let le=tt.length,ze=S+R;for(let pe=0;pe<Q;pe++){let Ne=m?ae(N[pe],We[pe],ze):N[pe];y?(x.copy(E.normals[0]).multiplyScalar(Ne.x),w.copy(E.binormals[0]).multiplyScalar(Ne.y),C.copy(P[0]).add(x).add(w),nt(C.x,C.y,C.z)):nt(Ne.x,Ne.y,0)}for(let pe=1;pe<=p;pe++)for(let Ne=0;Ne<Q;Ne++){let De=m?ae(N[Ne],We[Ne],ze):N[Ne];y?(x.copy(E.normals[pe]).multiplyScalar(De.x),w.copy(E.binormals[pe]).multiplyScalar(De.y),C.copy(P[pe]).add(x).add(w),nt(C.x,C.y,C.z)):nt(De.x,De.y,_/p*pe)}for(let pe=M-1;pe>=0;pe--){let Ne=pe/M,De=g*Math.cos(Ne*Math.PI/2),Ce=S*Math.sin(Ne*Math.PI/2)+R;for(let _e=0,ht=K.length;_e<ht;_e++){let oe=ae(K[_e],se[_e],Ce);nt(oe.x,oe.y,_+De)}for(let _e=0,ht=O.length;_e<ht;_e++){let oe=O[_e];ge=de[_e];for(let yt=0,Mt=oe.length;yt<Mt;yt++){let Pt=ae(oe[yt],ge[yt],Ce);y?nt(Pt.x,Pt.y+P[p-1].y,P[p-1].x+De):nt(Pt.x,Pt.y,_+De)}}}xe(),st();function xe(){let pe=s.length/3;if(m){let Ne=0,De=Q*Ne;for(let Ce=0;Ce<le;Ce++){let _e=tt[Ce];Ht(_e[2]+De,_e[1]+De,_e[0]+De)}Ne=p+M*2,De=Q*Ne;for(let Ce=0;Ce<le;Ce++){let _e=tt[Ce];Ht(_e[0]+De,_e[1]+De,_e[2]+De)}}else{for(let Ne=0;Ne<le;Ne++){let De=tt[Ne];Ht(De[2],De[1],De[0])}for(let Ne=0;Ne<le;Ne++){let De=tt[Ne];Ht(De[0]+Q*p,De[1]+Q*p,De[2]+Q*p)}}n.addGroup(pe,s.length/3-pe,0)}function st(){let pe=s.length/3,Ne=0;Ae(K,Ne),Ne+=K.length;for(let De=0,Ce=O.length;De<Ce;De++){let _e=O[De];Ae(_e,Ne),Ne+=_e.length}n.addGroup(pe,s.length/3-pe,1)}function Ae(pe,Ne){let De=pe.length;for(;--De>=0;){let Ce=De,_e=De-1;_e<0&&(_e=pe.length-1);for(let ht=0,oe=p+M*2;ht<oe;ht++){let yt=Q*ht,Mt=Q*(ht+1),Pt=Ne+Ce+yt,z=Ne+_e+yt,Jt=Ne+_e+Mt,St=Ne+Ce+Mt;rt(Pt,z,Jt,St)}}}function nt(pe,Ne,De){u.push(pe),u.push(Ne),u.push(De)}function Ht(pe,Ne,De){Et(pe),Et(Ne),Et(De);let Ce=s.length/3,_e=l.generateTopUV(n,s,Ce-3,Ce-2,Ce-1);At(_e[0]),At(_e[1]),At(_e[2])}function rt(pe,Ne,De,Ce){Et(pe),Et(Ne),Et(Ce),Et(Ne),Et(De),Et(Ce);let _e=s.length/3,ht=l.generateSideWallUV(n,s,_e-6,_e-3,_e-2,_e-1);At(ht[0]),At(ht[1]),At(ht[3]),At(ht[1]),At(ht[2]),At(ht[3])}function Et(pe){s.push(u[pe*3+0]),s.push(u[pe*3+1]),s.push(u[pe*3+2])}function At(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Sp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Bc[s.type]().fromJSON(s)),new i(n,e.options)}},Mp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],h=e[s*3],p=e[s*3+1];return[new Be(r,a),new Be(o,u),new Be(h,p)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],h=e[n*3],p=e[n*3+1],_=e[n*3+2],m=e[s*3],g=e[s*3+1],S=e[s*3+2],R=e[r*3],M=e[r*3+1],v=e[r*3+2];return Math.abs(o-p)<Math.abs(a-h)?[new Be(a,1-u),new Be(h,1-_),new Be(m,1-S),new Be(R,1-v)]:[new Be(o,1-u),new Be(p,1-_),new Be(g,1-S),new Be(M,1-v)]}};function Sp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var sa=class i extends Do{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var xs=class i extends vn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),h=o+1,p=u+1,_=e/o,m=t/u,g=[],S=[],R=[],M=[];for(let v=0;v<p;v++){let l=v*m-a;for(let P=0;P<h;P++){let y=P*_-r;S.push(y,-l,0),R.push(0,0,1),M.push(P/o),M.push(1-v/u)}}for(let v=0;v<u;v++)for(let l=0;l<o;l++){let P=l+h*v,y=l+h*(v+1),E=l+1+h*(v+1),w=l+1+h*v;g.push(P,y,w),g.push(y,E,w)}this.setIndex(g),this.setAttribute("position",new Gt(S,3)),this.setAttribute("normal",new Gt(R,3)),this.setAttribute("uv",new Gt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var ji=class i extends vn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),h=0,p=[],_=new H,m=new H,g=[],S=[],R=[],M=[];for(let v=0;v<=n;v++){let l=[],P=v/n,y=a+P*o,E=e*Math.cos(y),w=Math.sqrt(e*e-E*E),x=0;v===0&&a===0?x=.5/t:v===n&&u===Math.PI&&(x=-.5/t);for(let C=0;C<=t;C++){let G=C/t,N=s+G*r;_.x=-w*Math.cos(N),_.y=E,_.z=w*Math.sin(N),S.push(_.x,_.y,_.z),m.copy(_).normalize(),R.push(m.x,m.y,m.z),M.push(G+x,1-P),l.push(h++)}p.push(l)}for(let v=0;v<n;v++)for(let l=0;l<t;l++){let P=p[v][l+1],y=p[v][l],E=p[v+1][l],w=p[v+1][l+1];(v!==0||a>0)&&g.push(P,y,w),(v!==n-1||u<Math.PI)&&g.push(y,E,w)}this.setIndex(g),this.setAttribute("position",new Gt(S,3)),this.setAttribute("normal",new Gt(R,3)),this.setAttribute("uv",new Gt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class i extends vn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],p=[],_=[],m=new H,g=new H,S=new H;for(let R=0;R<=n;R++){let M=a+R/n*o;for(let v=0;v<=s;v++){let l=v/s*r;g.x=(e+t*Math.cos(M))*Math.cos(l),g.y=(e+t*Math.cos(M))*Math.sin(l),g.z=t*Math.sin(M),h.push(g.x,g.y,g.z),m.x=e*Math.cos(l),m.y=e*Math.sin(l),S.subVectors(g,m).normalize(),p.push(S.x,S.y,S.z),_.push(v/s),_.push(R/n)}}for(let R=1;R<=n;R++)for(let M=1;M<=s;M++){let v=(s+1)*R+M-1,l=(s+1)*(R-1)+M-1,P=(s+1)*(R-1)+M,y=(s+1)*R+M;u.push(v,l,y),u.push(l,P,y)}this.setIndex(u),this.setAttribute("position",new Gt(h,3)),this.setAttribute("normal",new Gt(p,3)),this.setAttribute("uv",new Gt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Iu(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Iu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let s in n)e[s]=n[s]}return e}function Iu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function bp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function _h(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}var Af={clone:bs,merge:An},Ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Si=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ep,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=bp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new mt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Be().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Kt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Bt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Bo=class extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},yn=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ra=class extends Ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ya,this.normalScale=new Be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $n,this.combine=Qo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ko=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gs(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Go=class extends es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uc,endingEnd:Uc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Fc:r=e,o=2*t-n;break;case Oc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Fc:a=e,u=2*n-t;break;case Oc:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=this._offsetPrev,_=this._offsetNext,m=this._weightPrev,g=this._weightNext,S=(n-t)/(s-t),R=S*S,M=R*S,v=-m*M+2*m*R-m*S,l=(1+m)*M+(-1.5-2*m)*R+(-.5+m)*S+1,P=(-1-g)*M+(1.5+g)*R+.5*S,y=g*M-g*R;for(let E=0;E!==o;++E)r[E]=v*a[p+E]+l*a[h+E]+P*a[u+E]+y*a[_+E];return r}},Ho=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*_+a[u+m]*p;return r}},Vo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Wo=class extends es{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=this.inTangents,_=this.outTangents;if(!p||!_){let S=(n-t)/(s-t),R=1-S;for(let M=0;M!==o;++M)r[M]=a[h+M]*R+a[u+M]*S;return r}let m=o*2,g=e-1;for(let S=0;S!==o;++S){let R=a[h+S],M=a[u+S],v=g*m+S*2,l=_[v],P=_[v+1],y=e*m+S*2,E=p[y],w=p[y+1],x=Ap(n,t,l,E,s);r[S]=Rf(x,R,P,w,M)}return r}};function Rf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Tp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Ap(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Rf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let u=Tp(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-o/u))}return r}var Wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gs(t,this.TimeBufferType),this.values=Gs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gs(e.times,Array),values:Gs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),uo(e.settings)&&(n.settings={inTangents:Gs(e.settings.inTangents,Array),outTangents:Gs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Vo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ho(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Wo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Fr:t=this.InterpolantFactoryMethodDiscrete;break;case wo:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Nc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Fr;case this.InterpolantFactoryMethodLinear:return wo;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;uo(this.settings)&&(Pu(this.settings.inTangents,e),Pu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;uo(this.settings)&&(Lu(this.settings.inTangents,e),Lu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(dt("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(dt("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){dt("KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){dt("KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&Rd(s))for(let o=0,u=s.length;o!==u;++o){let h=s[o];if(isNaN(h)){dt("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mo,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,h=e[o],p=e[o+1];if(h!==p&&(o!==1||h!==e[0]))if(s)u=!0;else{let _=o*n,m=_-n,g=_+n;for(let S=0;S!==n;++S){let R=t[_+S];if(R!==t[m+S]||R!==t[g+S]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let _=o*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[_+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,uo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Pu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Lu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Wn.prototype.ValueTypeName="";Wn.prototype.TimeBufferType=Float32Array;Wn.prototype.ValueBufferType=Float32Array;Wn.prototype.DefaultInterpolation=wo;var ts=class extends Wn{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="bool";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Fr;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Xo.prototype.ValueTypeName="color";var qo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};qo.prototype.ValueTypeName="number";var Yo=class extends es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),h=e*o;for(let p=h+o;h!==p;h+=4)Un.slerpFlat(r,0,a,h-o,a,h,u);return r}},aa=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Yo(this.times,this.values,this.getValueSize(),e)}};aa.prototype.ValueTypeName="quaternion";aa.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Wn{constructor(e,t,n){super(e,t,n)}};ns.prototype.ValueTypeName="string";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=Fr;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Zo=class extends Wn{constructor(e,t,n,s){super(e,t,n,s)}};Zo.prototype.ValueTypeName="vector";var Jo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,_){return h.push(p,_),this},this.removeHandler=function(p){let _=h.indexOf(p);return _!==-1&&h.splice(_,2),this},this.getHandler=function(p){for(let _=0,m=h.length;_<m;_+=2){let g=h[_],S=h[_+1];if(g.global&&(g.lastIndex=0),g.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cf=new Jo,$o=class{constructor(e){this.manager=e!==void 0?e:Cf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=class extends mn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new mt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},oa=class extends nr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new mt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Dc=new Bt,Du=new H,Nu=new H,la=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Be(512,512),this.mapType=On,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qi,this._frameExtents=new Be(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Du.setFromMatrixPosition(e.matrixWorld),t.position.copy(Du),Nu.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Nu),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Dc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Dc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Ys||e.reversedDepth?t.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fo=new H,po=new Un,xi=new H,ca=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Jn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fo,po,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,xi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(fo,po,xi),xi.x===1&&xi.y===1&&xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fo,po,xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Yi=new H,Uu=new Be,Fu=new Be,_n=class extends ca{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=To*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return To*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Uu,Fu),t.subVectors(Fu,Uu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Hc=class extends la{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0}},ha=class extends nr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Hc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ua=class extends ca{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Vc=class extends la{constructor(){super(new ua(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ir=class extends nr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Hs=-90,Vs=1,sr=class extends mn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Hs,Vs,e,t);s.layers=this.layers,this.add(s);let r=new _n(Hs,Vs,e,t);r.layers=this.layers,this.add(r);let a=new _n(Hs,Vs,e,t);a.layers=this.layers,this.add(a);let o=new _n(Hs,Vs,e,t);o.layers=this.layers,this.add(o);let u=new _n(Hs,Vs,e,t);u.layers=this.layers,this.add(u);let h=new _n(Hs,Vs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let h of t)this.remove(h);if(e===Jn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,h,p]=this.children,_=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=R,e.setRenderTarget(n,5,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(_,m,g),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Ko=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var vh="\\[\\]\\.:\\/",Rp=new RegExp("["+vh+"]","g"),yh="[^"+vh+"]",Cp="[^"+vh.replace("\\.","")+"]",Ip=/((?:WC+[\/:])*)/.source.replace("WC",yh),Pp=/(WCOD+)?/.source.replace("WCOD",Cp),Lp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",yh),Dp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",yh),Np=new RegExp("^"+Ip+Pp+Lp+Dp+"$"),Up=["material","materials","bones","map"],Wc=class{constructor(e,t,n){let s=n||$t.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},$t=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Rp,"")}static parseTrackName(e){let t=Np.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){dt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){dt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){dt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){dt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){dt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){dt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;dt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){dt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$t.Composite=Wc;$t.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$t.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$t.prototype.GetterByBindingType=[$t.prototype._getValue_direct,$t.prototype._getValue_array,$t.prototype._getValue_arrayElement,$t.prototype._getValue_toArray];$t.prototype.SetterByBindingTypeAndVersioning=[[$t.prototype._setValue_direct,$t.prototype._setValue_direct_setNeedsUpdate,$t.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_array,$t.prototype._setValue_array_setNeedsUpdate,$t.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_arrayElement,$t.prototype._setValue_arrayElement_setNeedsUpdate,$t.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$t.prototype._setValue_fromArray,$t.prototype._setValue_fromArray_setNeedsUpdate,$t.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var B_=new Float32Array(1);var Xc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Mh(i,e,t,n){let s=Fp(n);switch(t){case ch:return i*e;case rl:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case hh:return i*e*3/s.components*s.byteLength;case ui:return i*e*4/s.components*s.byteLength;case ll:return i*e*4/s.components*s.byteLength;case pa:case ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ga:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case hl:case fl:return Math.max(i,16)*Math.max(e,8)/4;case cl:case ul:return Math.max(i,8)*Math.max(e,8)/2;case dl:case pl:case gl:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case _a:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Dl:case Nl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Fl:case Ol:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Fp(i){switch(i){case On:case rh:return{byteLength:1,components:1};case lr:case ah:case hi:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case ci:case nl:case ei:return{byteLength:4,components:1};case oh:case lh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Kf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Wp(i){let e=new WeakMap;function t(o,u){let h=o.array,p=o.usage,_=h.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,h,p),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:_}}function n(o,u,h){let p=u.array,_=u.updateRanges;if(i.bindBuffer(h,o),_.length===0)i.bufferSubData(h,0,p);else{_.sort((g,S)=>g.start-S.start);let m=0;for(let g=1;g<_.length;g++){let S=_[m],R=_[g];R.start<=S.start+S.count+1?S.count=Math.max(S.count,R.start+R.count-S.start):(++m,_[m]=R)}_.length=m+1;for(let g=0,S=_.length;g<S;g++){let R=_[g];i.bufferSubData(h,R.start*p.BYTES_PER_ELEMENT,p,R.start,R.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,u),h.version=o.version}}return{get:s,remove:r,update:a}}var Xp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Yp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$p=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kp=`#ifdef USE_AOMAP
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
#endif`,Qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jp=`#ifdef USE_BATCHING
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
#endif`,em=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,nm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,im=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sm=`#ifdef USE_IRIDESCENCE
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
#endif`,rm=`#ifdef USE_BUMPMAP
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,cm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,pm=`#define PI 3.141592653589793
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
} // validated`,mm=`vec3 transformedNormal = objectNormal;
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
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ym="gl_FragColor = linearToOutputTexel( gl_FragColor );",Mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Sm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Em=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Rm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Cm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Im=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Lm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Um=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gm=`PhysicalMaterial material;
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
#endif`,Hm=`uniform sampler2D dfgLUT;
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
}`,Vm=`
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$m=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Km=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,e0=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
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
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,a0=`#ifdef USE_MORPHTARGETS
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
#endif`,o0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,c0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,f0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,d0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,x0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,y0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,M0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,b0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,C0=`float getShadowMask() {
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
}`,I0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,L0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,D0=`#ifdef USE_SKINNING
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
#endif`,N0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,U0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Y0=`uniform float backgroundBlurriness;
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,K0=`#if DEPTH_PACKING == 3200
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
}`,Q0=`#define DISTANCE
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
}`,j0=`#define DISTANCE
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
}`,eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ng=`uniform float scale;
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
}`,ig=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,rg=`uniform vec3 diffuse;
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
}`,ag=`#define LAMBERT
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
}`,og=`#define LAMBERT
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
}`,lg=`#define MATCAP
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
}`,cg=`#define MATCAP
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
}`,hg=`#define NORMAL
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
}`,ug=`#define NORMAL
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
}`,fg=`#define PHONG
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
}`,dg=`#define PHONG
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
}`,pg=`#define STANDARD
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
}`,mg=`#define STANDARD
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
}`,gg=`#define TOON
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
}`,xg=`#define TOON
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
}`,_g=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,yg=`#include <common>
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
}`,Mg=`uniform vec3 color;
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
}`,Sg=`uniform float rotation;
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
}`,bg=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:Xp,alphahash_pars_fragment:qp,alphamap_fragment:Yp,alphamap_pars_fragment:Zp,alphatest_fragment:Jp,alphatest_pars_fragment:$p,aomap_fragment:Kp,aomap_pars_fragment:Qp,batching_pars_vertex:jp,batching_vertex:em,begin_vertex:tm,beginnormal_vertex:nm,bsdfs:im,iridescence_fragment:sm,bumpmap_pars_fragment:rm,clipping_planes_fragment:am,clipping_planes_pars_fragment:om,clipping_planes_pars_vertex:lm,clipping_planes_vertex:cm,color_fragment:hm,color_pars_fragment:um,color_pars_vertex:fm,color_vertex:dm,common:pm,defaultnormal_vertex:mm,displacementmap_pars_vertex:gm,displacementmap_vertex:xm,emissivemap_fragment:_m,emissivemap_pars_fragment:vm,colorspace_fragment:ym,colorspace_pars_fragment:Mm,envmap_fragment:Sm,envmap_common_pars_fragment:bm,envmap_pars_fragment:Em,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Fm,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Rm,fog_fragment:Cm,fog_pars_fragment:Im,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Lm,lights_lambert_fragment:Dm,lights_lambert_pars_fragment:Nm,lights_pars_begin:Um,lights_toon_fragment:Om,lights_toon_pars_fragment:Bm,lights_phong_fragment:zm,lights_phong_pars_fragment:km,lights_physical_fragment:Gm,lights_physical_pars_fragment:Hm,lights_fragment_begin:Vm,lights_fragment_maps:Wm,lights_fragment_end:Xm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Ym,logdepthbuf_pars_fragment:Zm,logdepthbuf_pars_vertex:Jm,logdepthbuf_vertex:$m,map_fragment:Km,map_pars_fragment:Qm,map_particle_fragment:jm,map_particle_pars_fragment:e0,metalnessmap_fragment:t0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:a0,morphtarget_vertex:o0,normal_fragment_begin:l0,normal_fragment_maps:c0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:f0,normalmap_pars_fragment:d0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:x0,opaque_fragment:_0,packing:v0,premultiplied_alpha_fragment:y0,project_vertex:M0,dithering_fragment:S0,dithering_pars_fragment:b0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:I0,skinning_pars_vertex:P0,skinning_vertex:L0,skinnormal_vertex:D0,specularmap_fragment:N0,specularmap_pars_fragment:U0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:B0,transmission_pars_fragment:z0,uv_pars_fragment:k0,uv_pars_vertex:G0,uv_vertex:H0,worldpos_vertex:V0,background_vert:W0,background_frag:X0,backgroundCube_vert:q0,backgroundCube_frag:Y0,cube_vert:Z0,cube_frag:J0,depth_vert:$0,depth_frag:K0,distance_vert:Q0,distance_frag:j0,equirect_vert:eg,equirect_frag:tg,linedashed_vert:ng,linedashed_frag:ig,meshbasic_vert:sg,meshbasic_frag:rg,meshlambert_vert:ag,meshlambert_frag:og,meshmatcap_vert:lg,meshmatcap_frag:cg,meshnormal_vert:hg,meshnormal_frag:ug,meshphong_vert:fg,meshphong_frag:dg,meshphysical_vert:pg,meshphysical_frag:mg,meshtoon_vert:gg,meshtoon_frag:xg,points_vert:_g,points_frag:vg,shadow_vert:yg,shadow_frag:Mg,sprite_vert:Sg,sprite_frag:bg},He={common:{diffuse:{value:new mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new pt}},envmap:{envMap:{value:null},envMapRotation:{value:new pt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new pt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new pt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new pt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new pt},normalScale:{value:new Be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new pt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new pt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new pt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new pt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0},uvTransform:{value:new pt}},sprite:{diffuse:{value:new mt(16777215)},opacity:{value:1},center:{value:new Be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new pt},alphaMap:{value:null},alphaMapTransform:{value:new pt},alphaTest:{value:0}}},wi={basic:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new mt(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:An([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new mt(0)},specular:{value:new mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:An([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:An([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new mt(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:An([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:An([He.points,He.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:An([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:An([He.common,He.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:An([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:An([He.sprite,He.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new pt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new pt}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:An([He.common,He.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:An([He.lights,He.fog,{color:{value:new mt(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};wi.physical={uniforms:An([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new pt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new pt},clearcoatNormalScale:{value:new Be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new pt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new pt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new pt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new pt},sheen:{value:0},sheenColor:{value:new mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new pt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new pt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new pt},transmissionSamplerSize:{value:new Be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new pt},attenuationDistance:{value:0},attenuationColor:{value:new mt(0)},specularColor:{value:new mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new pt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new pt},anisotropyVector:{value:new Be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new pt}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var zl={r:0,b:0,g:0},Eg=new Bt,Qf=new pt;Qf.set(-1,0,0,0,1,0,0,0,1);function wg(i,e,t,n,s,r){let a=new mt(0),o=s===!0?0:1,u,h,p=null,_=0,m=null;function g(l){let P=l.isScene===!0?l.background:null;if(P&&P.isTexture){let y=l.backgroundBlurriness>0;P=e.get(P,y)}return P}function S(l){let P=!1,y=g(l);y===null?M(a,o):y&&y.isColor&&(M(y,1),P=!0);let E=i.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(l,P){let y=g(P);y&&y.isCubeTexture?(h===void 0&&(h=new Wt(new yi(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:bs(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Eg.makeRotationFromEuler(P.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Qf),h.material.toneMapped=It.getTransfer(y.colorSpace)!==kt,(p!==y||_!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=y,_=y.version,m=i.toneMapping),h.layers.enableAll(),l.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Wt(new xs(2,2),new Si({name:"BackgroundMaterial",uniforms:bs(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,u.material.toneMapped=It.getTransfer(y.colorSpace)!==kt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||_!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=y,_=y.version,m=i.toneMapping),u.layers.enableAll(),l.unshift(u,u.geometry,u.material,0,0,null))}function M(l,P){l.getRGB(zl,_h(i)),t.buffers.color.setClear(zl.r,zl.g,zl.b,P,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(l,P=1){a.set(l),o=P,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(l){o=l,M(a,o)},render:S,addToRenderList:R,dispose:v}}function Tg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(O,X,te,B,K){let ae=!1,Q=_(O,B,te,X);r!==Q&&(r=Q,h(r.object)),ae=g(O,B,te,K),ae&&S(O,B,te,K),K!==null&&e.update(K,i.ELEMENT_ARRAY_BUFFER),(ae||a)&&(a=!1,y(O,X,te,B),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(K).buffer))}function u(){return i.createVertexArray()}function h(O){return i.bindVertexArray(O)}function p(O){return i.deleteVertexArray(O)}function _(O,X,te,B){let K=B.wireframe===!0,ae=n[X.id];ae===void 0&&(ae={},n[X.id]=ae);let Q=O.isInstancedMesh===!0?O.id:0,ve=ae[Q];ve===void 0&&(ve={},ae[Q]=ve);let se=ve[te.id];se===void 0&&(se={},ve[te.id]=se);let de=se[K];return de===void 0&&(de=m(u()),se[K]=de),de}function m(O){let X=[],te=[],B=[];for(let K=0;K<t;K++)X[K]=0,te[K]=0,B[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:te,attributeDivisors:B,object:O,attributes:{},index:null}}function g(O,X,te,B){let K=r.attributes,ae=X.attributes,Q=0,ve=te.getAttributes();for(let se in ve)if(ve[se].location>=0){let ge=K[se],We=ae[se];if(We===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(We=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(We=O.instanceColor)),ge===void 0||ge.attribute!==We||We&&ge.data!==We.data)return!0;Q++}return r.attributesNum!==Q||r.index!==B}function S(O,X,te,B){let K={},ae=X.attributes,Q=0,ve=te.getAttributes();for(let se in ve)if(ve[se].location>=0){let ge=ae[se];ge===void 0&&(se==="instanceMatrix"&&O.instanceMatrix&&(ge=O.instanceMatrix),se==="instanceColor"&&O.instanceColor&&(ge=O.instanceColor));let We={};We.attribute=ge,ge&&ge.data&&(We.data=ge.data),K[se]=We,Q++}r.attributes=K,r.attributesNum=Q,r.index=B}function R(){let O=r.newAttributes;for(let X=0,te=O.length;X<te;X++)O[X]=0}function M(O){v(O,0)}function v(O,X){let te=r.newAttributes,B=r.enabledAttributes,K=r.attributeDivisors;te[O]=1,B[O]===0&&(i.enableVertexAttribArray(O),B[O]=1),K[O]!==X&&(i.vertexAttribDivisor(O,X),K[O]=X)}function l(){let O=r.newAttributes,X=r.enabledAttributes;for(let te=0,B=X.length;te<B;te++)X[te]!==O[te]&&(i.disableVertexAttribArray(te),X[te]=0)}function P(O,X,te,B,K,ae,Q){Q===!0?i.vertexAttribIPointer(O,X,te,K,ae):i.vertexAttribPointer(O,X,te,B,K,ae)}function y(O,X,te,B){R();let K=B.attributes,ae=te.getAttributes(),Q=X.defaultAttributeValues;for(let ve in ae){let se=ae[ve];if(se.location>=0){let de=K[ve];if(de===void 0&&(ve==="instanceMatrix"&&O.instanceMatrix&&(de=O.instanceMatrix),ve==="instanceColor"&&O.instanceColor&&(de=O.instanceColor)),de!==void 0){let ge=de.normalized,We=de.itemSize,tt=e.get(de);if(tt===void 0)continue;let le=tt.buffer,ze=tt.type,xe=tt.bytesPerElement,st=ze===i.INT||ze===i.UNSIGNED_INT||de.gpuType===nl;if(de.isInterleavedBufferAttribute){let Ae=de.data,nt=Ae.isInterleavedBuffer===!0?Ae.stride:Ae.itemSize,Ht=de.offset;if(Ae.isInstancedInterleavedBuffer||Ae.isInstancedBufferAttribute){for(let rt=0;rt<se.locationSize;rt++)v(se.location+rt,Ae.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Ae.meshPerAttribute*Ae.count)}else for(let rt=0;rt<se.locationSize;rt++)M(se.location+rt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let rt=0;rt<se.locationSize;rt++)P(se.location+rt,We/se.locationSize,ze,ge,nt*xe,(Ht+We/se.locationSize*rt)*xe,st)}else{if(de.isInstancedBufferAttribute){for(let Ae=0;Ae<se.locationSize;Ae++)v(se.location+Ae,de.meshPerAttribute);O.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=de.meshPerAttribute*de.count)}else for(let Ae=0;Ae<se.locationSize;Ae++)M(se.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Ae=0;Ae<se.locationSize;Ae++)P(se.location+Ae,We/se.locationSize,ze,ge,We*xe,We/se.locationSize*Ae*xe,st)}}else if(Q!==void 0){let ge=Q[ve];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(se.location,ge);break;case 3:i.vertexAttrib3fv(se.location,ge);break;case 4:i.vertexAttrib4fv(se.location,ge);break;default:i.vertexAttrib1fv(se.location,ge)}}}}l()}function E(){G();for(let O in n){let X=n[O];for(let te in X){let B=X[te];for(let K in B){let ae=B[K];for(let Q in ae)p(ae[Q].object),delete ae[Q];delete B[K]}}delete n[O]}}function w(O){if(n[O.id]===void 0)return;let X=n[O.id];for(let te in X){let B=X[te];for(let K in B){let ae=B[K];for(let Q in ae)p(ae[Q].object),delete ae[Q];delete B[K]}}delete n[O.id]}function x(O){for(let X in n){let te=n[X];for(let B in te){let K=te[B];if(K[O.id]===void 0)continue;let ae=K[O.id];for(let Q in ae)p(ae[Q].object),delete ae[Q];delete K[O.id]}}}function C(O){for(let X in n){let te=n[X],B=O.isInstancedMesh===!0?O.id:0,K=te[B];if(K!==void 0){for(let ae in K){let Q=K[ae];for(let ve in Q)p(Q[ve].object),delete Q[ve];delete K[ae]}delete te[B],Object.keys(te).length===0&&delete n[X]}}}function G(){N(),a=!0,r!==s&&(r=s,h(r.object))}function N(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:N,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:C,releaseStatesOfProgram:x,initAttributes:R,enableAttribute:M,disableUnusedAttributes:l}}function Ag(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let m=0;for(let g=0;g<p;g++)m+=h[g];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Rg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ui&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let C=x===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==On&&x!==ei&&!C&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(ft("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let _=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&_===!1;t.reversedDepthBuffer===!0&&_===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&_===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),l=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:_,maxTextures:g,maxVertexTextures:S,maxTextureSize:R,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:l,maxVaryings:P,maxFragmentUniforms:y,maxSamples:E,samples:w}}function Cg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ai,o=new pt,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(_,m){let g=_.length!==0||m||n!==0||s;return s=m,n=_.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(_,m){t=p(_,m,0)},this.setState=function(_,m,g){let S=_.clippingPlanes,R=_.clipIntersection,M=_.clipShadows,v=i.get(_);if(!s||S===null||S.length===0||r&&!M)r?p(null):h();else{let l=r?0:n,P=l*4,y=v.clippingState||null;u.value=y,y=p(S,m,P,g);for(let E=0;E!==P;++E)y[E]=t[E];v.clippingState=y,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=l}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(_,m,g,S){let R=_!==null?_.length:0,M=null;if(R!==0){if(M=u.value,S!==!0||M===null){let v=g+R*4,l=m.matrixWorldInverse;o.getNormalMatrix(l),(M===null||M.length<v)&&(M=new Float32Array(v));for(let P=0,y=g;P!==R;++P,y+=4)a.copy(_[P]).applyMatrix4(l,o),a.normal.toArray(M,y),M[y+3]=a.constant}u.value=M,u.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}var ba=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new yi(5,5,5),r=new Si({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mn,blending:vs});r.uniforms.tEquirect.value=t;let a=new Wt(s,r),o=t.minFilter;return t.minFilter===Oi&&(t.minFilter=Pn),new sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},If=256,Ig=3,Pg=20,jf=256,ed=16,Lg=3,Dg=new H,Ng=new mt,ur=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new sr(1,10,null),this._boxMesh=new Wt(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Dg}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let _=u.autoClear,m=u.autoClearColor,g=u.autoClearDepth,S=u.autoClearStencil,R=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,R===null&&(e.background=u.getClearColor(Ng));let M=new sr(n,s,p);return M.position.copy(o),M.update(u,e),u.autoClear=_,u.autoClearColor=m,u.autoClearDepth=g,u.autoClearStencil=S,e.background=R,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Df(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(If,Mf(e))}_fromTexture(e,t){e.mapping===Ms||e.mapping===or?this._setSize(e.image.length===0?If:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Pf(e,!1,!1),n=Math.log2(e)-Ig;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Pf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ms||e.mapping===or?(this._cubemapMaterial===null&&(this._cubemapMaterial=Df()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ug(),this._integrationMaterial=Fg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ed);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Lg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let u=o>0?Math.log2(t)+.5*Math.log2(6/(jf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=u,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Og());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Pf(i,e,t){return new ba(i,{minFilter:Oi,generateMipmaps:e,type:hi,colorSpace:Or,depthBuffer:t})}function Ea(i,e,t){return new Si({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Mn,blending:vs,depthTest:!1,depthWrite:!1})}function Ug(){return Ea("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${jf}u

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
	`)}function Fg(){return Ea("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ed}},`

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
	`)}function Og(){return Ea("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Pg}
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
	`)}function Lf(){return Ea("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Df(){return Ea("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Bg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===jo||g===el)if(e.has(m)){let S=e.get(m).texture;return o(S,m.mapping)}else{let S=m.image;if(S&&S.height>0){let R=new ba(S.height);return R.fromEquirectangularTexture(i,m),e.set(m,R),m.addEventListener("dispose",h),o(R.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,S=g===jo||g===el,R=g===Ms||g===or;if(S||R){let M=t.get(m),v=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return n===null&&(n=new ur(i)),M=S?n.fromEquirectangular(m,M):n.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),M.texture;if(M!==void 0)return M.texture;{let l=m.image;return S&&l&&l.height>0||R&&l&&u(l)?(n===null&&(n=new ur(i)),M=S?n.fromEquirectangular(m):n.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),m.addEventListener("dispose",p),M.texture):null}}}return m}function o(m,g){return g===jo?m.mapping=Ms:g===el&&(m.mapping=or),m}function u(m){let g=0,S=6;for(let R=0;R<S;R++)m[R]!==void 0&&g++;return g===S}function h(m){let g=m.target;g.removeEventListener("dispose",h);let S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function p(m){let g=m.target;g.removeEventListener("dispose",p);let S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function _(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:_}}function zg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Dr("WebGLRenderer: "+n+" extension not supported."),s}}}function kg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function o(S){u(S.target)}function u(S){S.index!==null&&e.remove(S.index);for(let M in S.attributes)e.remove(S.attributes[M]);S.removeEventListener("dispose",o),delete s[S.id],a.unregister(S);let R=r.get(S);R&&(e.remove(R),r.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function h(S,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),t.memory.geometries++),R}function p(S){let R=S.attributes;for(let M in R)e.update(R[M],i.ARRAY_BUFFER)}function _(S){let R=S.index,M=S.attributes.position,v=0;if(M===void 0)return;let l=R!==null?R.array.length:M.array.length/3-1,P=M.count>=65535?Wr:Vr,y=new P(Math.ceil(l/3)*6,1),E=y.array;if(R!==null){let x=R.array;v=R.version;for(let C=0,G=0;C<l;C+=3){let N=x[C+0],O=x[C+1],X=x[C+2];E[G++]=N,E[G++]=O,E[G++]=O,E[G++]=X,E[G++]=X,E[G++]=N}}else{v=M.version;for(let x=0,C=0;x<l;x+=3){let G=x+0,N=x+1,O=x+2;E[C++]=G,E[C++]=N,E[C++]=N,E[C++]=O,E[C++]=O,E[C++]=G}}y.version=v;let w=r.get(S);w&&e.remove(w),r.set(S,y)}function m(S){let R=r.get(S);if(R){let M=S.index;M!==null&&R.version<M.version&&_(S)}else _(S);return r.get(S)}function g(){for(let S in s){let R=s[S].deref();R!==void 0&&u(R)}}return{get:h,update:p,getWireframeAttribute:m,dispose:g}}function Gg(i,e,t){let n;function s(_){n=_}let r,a;function o(_){r=_.type,a=_.bytesPerElement}function u(_,m){i.drawElements(n,m,r,_*a),t.update(m,n,1)}function h(_,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,_*a,g),t.update(m,n,g))}function p(_,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,_,0,g);let R=0;for(let M=0;M<g;M++)R+=m[M];t.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function Hg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:dt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vg(i,e,t){let n=new WeakMap,s=new Kt;function r(a,o,u){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,_=p!==void 0?p.length:0,m=n.get(o);if(m===void 0||m.count!==_){let G=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",G)};m!==void 0&&m.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],P=0;g===!0&&(P=1),S===!0&&(P=2),R===!0&&(P=3);let y=o.attributes.position.count*P,E=1;y>e.maxTextureSize&&(E=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let w=new Float32Array(y*E*4*_),x=new kr(w,y,E,_);x.type=ei,x.needsUpdate=!0;let C=P*4;for(let N=0;N<_;N++){let O=M[N],X=v[N],te=l[N],B=y*E*4*N;for(let K=0;K<O.count;K++){let ae=K*C;g===!0&&(s.fromBufferAttribute(O,K),w[B+ae+0]=s.x,w[B+ae+1]=s.y,w[B+ae+2]=s.z,w[B+ae+3]=0),S===!0&&(s.fromBufferAttribute(X,K),w[B+ae+4]=s.x,w[B+ae+5]=s.y,w[B+ae+6]=s.z,w[B+ae+7]=0),R===!0&&(s.fromBufferAttribute(te,K),w[B+ae+8]=s.x,w[B+ae+9]=s.y,w[B+ae+10]=s.z,w[B+ae+11]=te.itemSize===4?s.w:1)}}m={count:_,texture:x,size:new Be(y,E)},n.set(o,m),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let R=0;R<h.length;R++)g+=h[R];let S=o.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Wg(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,_=h.geometry,m=e.get(h,_);if(r.get(m)!==p&&(e.update(m),r.set(m,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return m}function o(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}var Xg={[Qc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[eh]:"CINEON_TONE_MAPPING",[fa]:"ACES_FILMIC_TONE_MAPPING",[nh]:"AGX_TONE_MAPPING",[ih]:"NEUTRAL_TONE_MAPPING",[th]:"CUSTOM_TONE_MAPPING"};function qg(i,e,t,n,s,r){let a=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,u=null,h=null,p=new vn;p.setAttribute("position",new Gt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new Gt([0,2,0,0,2,0],2));let _=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Wt(p,_),g=new ua(-1,1,1,-1,0,1),S=null,R=null,M=!1,v,l=null,P=[],y=!1;this.setSize=function(E,w){a.setSize(E,w),o!==null&&o.setSize(E,w),u!==null&&u.setSize(E,w);for(let x=0;x<P.length;x++){let C=P[x];C.setSize&&C.setSize(E,w)}},this.setEffects=function(E){P=E,y=P.length>0&&P[0].isRenderPass===!0;let w=a.width,x=a.height;P.length>0&&o===null&&(o=new Dn(w,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}),u=new Dn(w,x,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&P.some(G=>G.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new Fi(w,x),r===!0&&(h.format=Bi,h.type=Ss)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let G=0;G<P.length;G++){let N=P[G];N.setSize&&N.setSize(w,x),C&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(E,w){if(M||E.toneMapping===bi&&P.length===0)return!1;if(l=w,w!==null){let x=w.width,C=w.height;(a.width!==x||a.height!==C)&&this.setSize(x,C)}return y===!1&&E.setRenderTarget(a),v=E.toneMapping,E.toneMapping=bi,!0},this.hasRenderPass=function(){return y},this.end=function(E,w){E.toneMapping=v,M=!0;let x=a,C=o;for(let G=0;G<P.length;G++){let N=P[G];N.enabled!==!1&&(N.render(E,C,x,w),N.needsSwap!==!1&&(x=C,C=C===o?u:o))}if(S!==E.outputColorSpace||R!==E.toneMapping){S=E.outputColorSpace,R=E.toneMapping,_.defines={},It.getTransfer(S)===kt&&(_.defines.SRGB_TRANSFER="");let G=Xg[R];G&&(_.defines[G]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=x.texture,E.setRenderTarget(l),E.render(m,g),l=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),p.dispose(),_.dispose()}}var td=new Ln,nd=new Fi(1,1),id=new Zr(1),sd=new kr,rd=new Co,ad=new qr,Nf=[],Uf=[],Ff=new Float32Array(16),Of=new Float32Array(9),Bf=new Float32Array(4);function fr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Nf[s];if(r===void 0&&(r=new Float32Array(s),Nf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function ln(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function cn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Uf[e];t===void 0&&(t=new Int32Array(e),Uf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2fv(this.addr,e),cn(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ln(t,e))return;i.uniform3fv(this.addr,e),cn(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4fv(this.addr,e),cn(t,e)}}function Kg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Bf.set(n),i.uniformMatrix2fv(this.addr,!1,Bf),cn(t,n)}}function Qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Of.set(n),i.uniformMatrix3fv(this.addr,!1,Of),cn(t,n)}}function jg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ln(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(ln(t,n))return;Ff.set(n),i.uniformMatrix4fv(this.addr,!1,Ff),cn(t,n)}}function ex(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2iv(this.addr,e),cn(t,e)}}function nx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3iv(this.addr,e),cn(t,e)}}function ix(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4iv(this.addr,e),cn(t,e)}}function sx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function rx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ln(t,e))return;i.uniform2uiv(this.addr,e),cn(t,e)}}function ax(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ln(t,e))return;i.uniform3uiv(this.addr,e),cn(t,e)}}function ox(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ln(t,e))return;i.uniform4uiv(this.addr,e),cn(t,e)}}function Vl(i){return i.version===0&&(i.compareFunction=dh,i.needsUpdate=!0),i}function lx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vl(nd):r=td,t.setTexture2D(e||r,s)}function cx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||rd,s)}function hx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vl(id):r=ad,t.setTextureCube(e||r,s)}function ux(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||sd,s)}function fx(i){switch(i){case 5126:return Yg;case 35664:return Zg;case 35665:return Jg;case 35666:return $g;case 35674:return Kg;case 35675:return Qg;case 35676:return jg;case 5124:case 35670:return ex;case 35667:case 35671:return tx;case 35668:case 35672:return nx;case 35669:case 35673:return ix;case 5125:return sx;case 36294:return rx;case 36295:return ax;case 36296:return ox;case 35678:case 36198:case 36298:case 36306:case 35682:return lx;case 35679:case 36299:case 36307:return cx;case 35680:case 36300:case 36308:case 36293:return hx;case 36289:case 36303:case 36311:case 36292:return ux}}function dx(i,e){i.uniform1fv(this.addr,e)}function px(i,e){let t=fr(e,this.size,2);i.uniform2fv(this.addr,t)}function mx(i,e){let t=fr(e,this.size,3);i.uniform3fv(this.addr,t)}function gx(i,e){let t=fr(e,this.size,4);i.uniform4fv(this.addr,t)}function xx(i,e){let t=fr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function _x(i,e){let t=fr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function vx(i,e){let t=fr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function yx(i,e){i.uniform1iv(this.addr,e)}function Mx(i,e){i.uniform2iv(this.addr,e)}function Sx(i,e){i.uniform3iv(this.addr,e)}function bx(i,e){i.uniform4iv(this.addr,e)}function Ex(i,e){i.uniform1uiv(this.addr,e)}function wx(i,e){i.uniform2uiv(this.addr,e)}function Tx(i,e){i.uniform3uiv(this.addr,e)}function Ax(i,e){i.uniform4uiv(this.addr,e)}function Rx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vl(nd):a=td;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Cx(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||rd,r[a])}function Ix(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vl(id):a=ad;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Px(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);ln(n,r)||(i.uniform1iv(this.addr,r),cn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||sd,r[a])}function Lx(i){switch(i){case 5126:return dx;case 35664:return px;case 35665:return mx;case 35666:return gx;case 35674:return xx;case 35675:return _x;case 35676:return vx;case 5124:case 35670:return yx;case 35667:case 35671:return Mx;case 35668:case 35672:return Sx;case 35669:case 35673:return bx;case 5125:return Ex;case 36294:return wx;case 36295:return Tx;case 36296:return Ax;case 35678:case 36198:case 36298:case 36306:case 35682:return Rx;case 35679:case 36299:case 36307:return Cx;case 35680:case 36300:case 36308:case 36293:return Ix;case 36289:case 36303:case 36311:case 36292:return Px}}var Eh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fx(t.type)}},wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Lx(t.type)}},Th=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function zf(i,e){i.seq.push(e),i.map[e.id]=e}function Dx(i,e,t){let n=i.name,s=n.length;for(Sh.lastIndex=0;;){let r=Sh.exec(n),a=Sh.lastIndex,o=r[1],u=r[2]==="]",h=r[3];if(u&&(o=o|0),h===void 0||h==="["&&a+2===s){zf(t,h===void 0?new Eh(o,i,e):new wh(o,i,e));break}else{let _=t.map[o];_===void 0&&(_=new Th(o),zf(t,_)),t=_}}}var hr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),u=e.getUniformLocation(t,o.name);Dx(o,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function kf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Nx=37297,Ux=0;function Fx(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Gf=new pt;function Ox(i){It._getMatrix(Gf,It.workingColorSpace,i);let e=`mat3( ${Gf.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(i)){case Br:return[e,"LinearTransferOETF"];case kt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Hf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Fx(i.getShaderSource(e),o)}else return r}function Bx(i,e){let t=Ox(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var zx={[Qc]:"Linear",[jc]:"Reinhard",[eh]:"Cineon",[fa]:"ACESFilmic",[nh]:"AgX",[ih]:"Neutral",[th]:"Custom"};function kx(i,e){let t=zx[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new H;function Gx(){It.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sa).join(`
`)}function Vx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Sa(i){return i!==""}function Vf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Wf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Xx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Xx,qx)}function qx(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ah(t)}var Yx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xf(i){return i.replace(Yx,Zx)}function Zx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qf(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Jx={[_s]:"SHADOWMAP_TYPE_PCF",[rr]:"SHADOWMAP_TYPE_VSM"};function $x(i){return Jx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kx={[or]:"ENVMAP_MODE_REFRACTION"};function Qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var jx={[Qo]:"ENVMAP_BLENDING_MULTIPLY",[rf]:"ENVMAP_BLENDING_MIX",[af]:"ENVMAP_BLENDING_ADD"};function e_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":jx[i.combine]||"ENVMAP_BLENDING_NONE"}function t_(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=$x(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Qx(t),_=e_(t),m=Hx(t),g=Vx(r),S=s.createProgram(),R,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(R=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sa).join(`
`),R.length>0&&(R+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Sa).join(`
`),M.length>0&&(M+=`
`)):(R=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sa).join(`
`),M=[qf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+_:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==bi?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,Bx("linearToOutputTexel",t.outputColorSpace),Gx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Sa).join(`
`)),a=Ah(a),a=Vf(a,t),a=Wf(a,t),o=Ah(o),o=Vf(o,t),o=Wf(o,t),a=Xf(a),o=Xf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,R=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,M=["#define varying in",t.glslVersion===ph?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ph?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let l=v+R+a,P=v+M+o,y=kf(s,s.VERTEX_SHADER,l),E=kf(s,s.FRAGMENT_SHADER,P);s.attachShader(S,y),s.attachShader(S,E),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function w(N){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(S)||"",X=s.getShaderInfoLog(y)||"",te=s.getShaderInfoLog(E)||"",B=O.trim(),K=X.trim(),ae=te.trim(),Q=!0,ve=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,y,E);else{let se=Hf(s,y,"vertex"),de=Hf(s,E,"fragment");dt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+N.name+`
Material Type: `+N.type+`

Program Info Log: `+B+`
`+se+`
`+de)}else B!==""?ft("WebGLProgram: Program Info Log:",B):(K===""||ae==="")&&(ve=!1);ve&&(N.diagnostics={runnable:Q,programLog:B,vertexShader:{log:K,prefix:R},fragmentShader:{log:ae,prefix:M}})}s.deleteShader(y),s.deleteShader(E),x=new hr(s,S),C=Wx(s,S)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let C;this.getAttributes=function(){return C===void 0&&w(this),C};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(S,Nx)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Ux++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=E,this}var n_=0,Rh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ch(e),t.set(e,n)),n}},Ch=class{constructor(e){this.id=n_++,this.code=e,this.usedTimes=0}};function i_(i){return i===ss||i===_a||i===va}function s_(i,e,t,n,s,r){let a=new Gr,o=new Rh,u=new Set,h=[],p=new Map,_=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(x){return u.add(x),x===0?"uv":`uv${x}`}function S(x,C,G,N,O,X){let te=N.fog,B=O.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?N.environment:null,ae=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=e.get(x.envMap||K,ae),ve=m[x.type],se=n.precision;x.precision!==null&&(se=n.getMaxPrecision(x.precision),se!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",se,"instead."));let de=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ge=de!==void 0?de.length:0,We=0;B.morphAttributes.position!==void 0&&(We=1),B.morphAttributes.normal!==void 0&&(We=2),B.morphAttributes.color!==void 0&&(We=3);let tt,le,ze,xe;if(ve){let ke=wi[ve];tt=ke.vertexShader,le=ke.fragmentShader}else{tt=x.vertexShader,le=x.fragmentShader;let ke=o.getVertexShaderStage(x),ot=o.getFragmentShaderStage(x);o.update(x,ke,ot),ze=ke.id,xe=ot.id}let st=i.getRenderTarget(),Ae=i.state.buffers.depth.getReversed(),nt=O.isInstancedMesh===!0,Ht=O.isBatchedMesh===!0,rt=!!x.map,Et=!!x.matcap,At=!!Q,pe=At&&Q.isPMREMTexture===!0,Ne=!!x.aoMap,De=!!x.lightMap,Ce=!!x.bumpMap&&x.wireframe===!1,_e=!!x.normalMap,ht=!!x.displacementMap,oe=!!x.emissiveMap,yt=!!x.metalnessMap,Mt=!!x.roughnessMap,Pt=x.anisotropy>0,z=x.clearcoat>0,Jt=x.diffuseRoughness>0,St=x.dispersion>0,gt=x.retroreflectivity>0,Ie=x.iridescence>0,Yt=x.sheen>0,je=x.transmission>0,at=Pt&&!!x.anisotropyMap,L=z&&!!x.clearcoatMap,b=z&&!!x.clearcoatNormalMap,q=z&&!!x.clearcoatRoughnessMap,ye=Jt&&!!x.diffuseRoughnessMap,me=Ie&&!!x.iridescenceMap,Pe=Ie&&!!x.iridescenceThicknessMap,Oe=Yt&&!!x.sheenColorMap,ce=Yt&&!!x.sheenRoughnessMap,fe=!!x.specularMap,Ue=!!x.specularColorMap,D=!!x.specularIntensityMap,ee=je&&!!x.transmissionMap,re=je&&!!x.thicknessMap,Se=!!x.gradientMap,Ee=!!x.alphaMap,be=x.alphaTest>0,Ze=!!x.alphaHash,Ve=!!x.extensions,Me=bi;x.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(Me=i.toneMapping);let it=pe?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,vt={shaderID:ve,shaderType:x.type,shaderName:x.name,vertexShader:tt,fragmentShader:le,defines:x.defines,customVertexShaderID:ze,customFragmentShaderID:xe,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:se,batching:Ht,batchingColor:Ht&&O._colorsTexture!==null,instancing:nt,instancingColor:nt&&O.instanceColor!==null,instancingMorph:nt&&O.morphTexture!==null,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:It.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:rt,matcap:Et,envMap:At,envMapMode:At&&Q.mapping,envMapPMREM:pe,envMapMaxLod:pe?it.length-1:null,envMapSize:pe?it[0].width:null,aoMap:Ne,lightMap:De,bumpMap:Ce,normalMap:_e,displacementMap:ht,emissiveMap:oe,normalMapObjectSpace:_e&&x.normalMapType===cf,normalMapTangentSpace:_e&&x.normalMapType===ya,packedNormalMap:_e&&x.normalMapType===ya&&i_(x.normalMap.format),metalnessMap:yt,roughnessMap:Mt,anisotropy:Pt,anisotropyMap:at,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Jt,diffuseRoughnessMap:ye,dispersion:St,retroreflection:gt,iridescence:Ie,iridescenceMap:me,iridescenceThicknessMap:Pe,sheen:Yt,sheenColorMap:Oe,sheenRoughnessMap:ce,specularMap:fe,specularColorMap:Ue,specularIntensityMap:D,transmission:je,transmissionMap:ee,thicknessMap:re,gradientMap:Se,opaque:x.transparent===!1&&x.blending===ar&&x.alphaToCoverage===!1,alphaMap:Ee,alphaTest:be,alphaHash:Ze,combine:x.combine,mapUv:rt&&g(x.map.channel),aoMapUv:Ne&&g(x.aoMap.channel),lightMapUv:De&&g(x.lightMap.channel),bumpMapUv:Ce&&g(x.bumpMap.channel),normalMapUv:_e&&g(x.normalMap.channel),displacementMapUv:ht&&g(x.displacementMap.channel),emissiveMapUv:oe&&g(x.emissiveMap.channel),metalnessMapUv:yt&&g(x.metalnessMap.channel),roughnessMapUv:Mt&&g(x.roughnessMap.channel),anisotropyMapUv:at&&g(x.anisotropyMap.channel),clearcoatMapUv:L&&g(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&g(x.diffuseRoughnessMap.channel),iridescenceMapUv:me&&g(x.iridescenceMap.channel),iridescenceThicknessMapUv:Pe&&g(x.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(x.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(x.sheenRoughnessMap.channel),specularMapUv:fe&&g(x.specularMap.channel),specularColorMapUv:Ue&&g(x.specularColorMap.channel),specularIntensityMapUv:D&&g(x.specularIntensityMap.channel),transmissionMapUv:ee&&g(x.transmissionMap.channel),thicknessMapUv:re&&g(x.thicknessMap.channel),alphaMapUv:Ee&&g(x.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_e||Pt),vertexNormals:!!B.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!B.attributes.uv&&(rt||Ee),fog:!!te,useFog:x.fog===!0,fogExp2:!!te&&te.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||B.attributes.normal===void 0&&_e===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:Ae,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:We,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numLightProbeGrids:X.filter(ke=>ke.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:rt&&x.map.isVideoTexture===!0&&It.getTransfer(x.map.colorSpace)===kt,decodeVideoTextureEmissive:oe&&x.emissiveMap.isVideoTexture===!0&&It.getTransfer(x.emissiveMap.colorSpace)===kt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Fn,flipSided:x.side===Mn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Ht)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return vt.vertexUv1s=u.has(1),vt.vertexUv2s=u.has(2),vt.vertexUv3s=u.has(3),u.clear(),vt}function R(x){let C=[];if(x.shaderID?C.push(x.shaderID):(C.push(x.customVertexShaderID),C.push(x.customFragmentShaderID)),x.defines!==void 0)for(let G in x.defines)C.push(G),C.push(x.defines[G]);return x.isRawShaderMaterial===!1&&(M(C,x),v(C,x),C.push(i.outputColorSpace)),C.push(x.customProgramCacheKey),C.join()}function M(x,C){x.push(C.precision),x.push(C.outputColorSpace),x.push(C.envMapMode),x.push(C.envMapPMREM),x.push(C.envMapMaxLod),x.push(C.envMapSize),x.push(C.mapUv),x.push(C.alphaMapUv),x.push(C.lightMapUv),x.push(C.aoMapUv),x.push(C.bumpMapUv),x.push(C.normalMapUv),x.push(C.displacementMapUv),x.push(C.emissiveMapUv),x.push(C.metalnessMapUv),x.push(C.roughnessMapUv),x.push(C.anisotropyMapUv),x.push(C.clearcoatMapUv),x.push(C.clearcoatNormalMapUv),x.push(C.clearcoatRoughnessMapUv),x.push(C.diffuseRoughnessMapUv),x.push(C.iridescenceMapUv),x.push(C.iridescenceThicknessMapUv),x.push(C.sheenColorMapUv),x.push(C.sheenRoughnessMapUv),x.push(C.specularMapUv),x.push(C.specularColorMapUv),x.push(C.specularIntensityMapUv),x.push(C.transmissionMapUv),x.push(C.thicknessMapUv),x.push(C.combine),x.push(C.fogExp2),x.push(C.sizeAttenuation),x.push(C.morphTargetsCount),x.push(C.numSunLights),x.push(C.numDirLights),x.push(C.numPointLights),x.push(C.numSpotLights),x.push(C.numSpotLightMaps),x.push(C.numHemiLights),x.push(C.numRectAreaLights),x.push(C.numSunLightShadows),x.push(C.numDirLightShadows),x.push(C.numPointLightShadows),x.push(C.numSpotLightShadows),x.push(C.numSpotLightShadowsWithMaps),x.push(C.numLightProbes),x.push(C.numLightProbeGrids),x.push(C.shadowMapType),x.push(C.toneMapping),x.push(C.numClippingPlanes),x.push(C.numClipIntersection),x.push(C.depthPacking)}function v(x,C){a.disableAll(),C.instancing&&a.enable(0),C.instancingColor&&a.enable(1),C.instancingMorph&&a.enable(2),C.matcap&&a.enable(3),C.envMap&&a.enable(4),C.normalMapObjectSpace&&a.enable(5),C.normalMapTangentSpace&&a.enable(6),C.clearcoat&&a.enable(7),C.iridescence&&a.enable(8),C.alphaTest&&a.enable(9),C.vertexColors&&a.enable(10),C.vertexAlphas&&a.enable(11),C.vertexUv1s&&a.enable(12),C.vertexUv2s&&a.enable(13),C.vertexUv3s&&a.enable(14),C.vertexTangents&&a.enable(15),C.anisotropy&&a.enable(16),C.alphaHash&&a.enable(17),C.batching&&a.enable(18),C.dispersion&&a.enable(19),C.retroreflection&&a.enable(24),C.diffuseRoughness&&a.enable(25),C.batchingColor&&a.enable(20),C.gradientMap&&a.enable(21),C.packedNormalMap&&a.enable(22),C.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),C.fog&&a.enable(0),C.useFog&&a.enable(1),C.flatShading&&a.enable(2),C.logarithmicDepthBuffer&&a.enable(3),C.reversedDepthBuffer&&a.enable(4),C.skinning&&a.enable(5),C.morphTargets&&a.enable(6),C.morphNormals&&a.enable(7),C.morphColors&&a.enable(8),C.premultipliedAlpha&&a.enable(9),C.shadowMapEnabled&&a.enable(10),C.doubleSided&&a.enable(11),C.flipSided&&a.enable(12),C.useDepthPacking&&a.enable(13),C.dithering&&a.enable(14),C.transmission&&a.enable(15),C.sheen&&a.enable(16),C.opaque&&a.enable(17),C.pointsUvs&&a.enable(18),C.decodeVideoTexture&&a.enable(19),C.decodeVideoTextureEmissive&&a.enable(20),C.alphaToCoverage&&a.enable(21),C.numLightProbeGrids>0&&a.enable(22),C.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function l(x){let C=m[x.type],G;if(C){let N=wi[C];G=Af.clone(N.uniforms)}else G=x.uniforms;return G}function P(x,C){let G=p.get(C);return G!==void 0?++G.usedTimes:(G=new t_(i,C,x,s),h.push(G),p.set(C,G)),G}function y(x){if(--x.usedTimes===0){let C=h.indexOf(x);h[C]=h[h.length-1],h.pop(),p.delete(x.cacheKey),x.destroy()}}function E(x){o.remove(x)}function w(){o.dispose()}return{getParameters:S,getProgramCacheKey:R,getUniforms:l,acquireProgram:P,releaseProgram:y,releaseShaderCache:E,programs:h,dispose:w}}function r_(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Yf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Zf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function o(m,g,S,R,M,v){let l=i[e];return l===void 0?(l={id:m.id,object:m,geometry:g,material:S,materialVariant:a(m),groupOrder:R,renderOrder:m.renderOrder,z:M,group:v},i[e]=l):(l.id=m.id,l.object=m,l.geometry=g,l.material=S,l.materialVariant=a(m),l.groupOrder=R,l.renderOrder=m.renderOrder,l.z=M,l.group=v),e++,l}function u(m,g,S,R,M,v,l){l.reversedDepth===!0&&(M=-M);let P=o(m,g,S,R,M,v);S.transmission>0?n.push(P):S.transparent===!0?s.push(P):t.push(P)}function h(m,g,S,R,M,v){let l=o(m,g,S,R,M,v);S.transmission>0?n.unshift(l):S.transparent===!0?s.unshift(l):t.unshift(l)}function p(m,g){t.length>1&&t.sort(m||a_),n.length>1&&n.sort(g||Yf),s.length>1&&s.sort(g||Yf)}function _(){for(let m=e,g=i.length;m<g;m++){let S=i[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:_,sort:p}}function o_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Zf,i.set(n,[a])):s>=r.length?(a=new Zf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function l_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new mt};break;case"SpotLight":t={position:new H,direction:new H,color:new mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new mt,groundColor:new mt};break;case"RectAreaLight":t={color:new mt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function c_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Be,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var h_=0;function u_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function f_(i){let e=new l_,t=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,r=new Bt,a=new Bt;function o(h){let p=0,_=0,m=0;for(let X=0;X<9;X++)n.probe[X].set(0,0,0);let g=0,S=0,R=0,M=0,v=0,l=0,P=0,y=0,E=0,w=0,x=0,C=0,G=0,N=0;h.sort(u_);for(let X=0,te=h.length;X<te;X++){let B=h[X],K=B.color,ae=B.intensity,Q=B.distance,ve=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===ss?ve=B.shadow.map.texture:ve=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)p+=K.r*ae,_+=K.g*ae,m+=K.b*ae;else if(B.isLightProbe){for(let se=0;se<9;se++)n.probe[se].addScaledVector(B.sh.coefficients[se],ae);N++}else if(B.isSunLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let de=B.shadow,ge=t.get(B);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize.copy(de.mapSize).multiply(de.getFrameExtents()),n.sunShadow[S]=ge,n.sunShadowMap[S]=ve;let We=de.getViewportCount();for(let tt=0;tt<We;tt++)n.sunShadowMatrix[R+tt]=de.getMatrix(tt),n.sunShadowCascade[R+tt]=de._cascadeData[tt];R+=We,S++}n.sun[g]=se,g++}else if(B.isDirectionalLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let de=B.shadow,ge=t.get(B);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,n.directionalShadow[M]=ge,n.directionalShadowMap[M]=ve,n.directionalShadowMatrix[M]=B.shadow.matrix,E++}n.directional[M]=se,M++}else if(B.isSpotLight){let se=e.get(B);se.position.setFromMatrixPosition(B.matrixWorld),se.color.copy(K).multiplyScalar(ae),se.distance=Q,se.coneCos=Math.cos(B.angle),se.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),se.decay=B.decay,n.spot[l]=se;let de=B.shadow;if(B.map&&(n.spotLightMap[C]=B.map,C++,de.updateMatrices(B),B.castShadow&&G++),n.spotLightMatrix[l]=de.matrix,B.castShadow){let ge=t.get(B);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,n.spotShadow[l]=ge,n.spotShadowMap[l]=ve,x++}l++}else if(B.isRectAreaLight){let se=e.get(B);se.color.copy(K).multiplyScalar(ae),se.halfWidth.set(B.width*.5,0,0),se.halfHeight.set(0,B.height*.5,0),n.rectArea[P]=se,P++}else if(B.isPointLight){let se=e.get(B);if(se.color.copy(B.color).multiplyScalar(B.intensity),se.distance=B.distance,se.decay=B.decay,B.castShadow){let de=B.shadow,ge=t.get(B);ge.shadowIntensity=de.intensity,ge.shadowBias=de.bias,ge.shadowNormalBias=de.normalBias,ge.shadowRadius=de.radius,ge.shadowMapSize=de.mapSize,ge.shadowCameraNear=de.camera.near,ge.shadowCameraFar=de.camera.far,n.pointShadow[v]=ge,n.pointShadowMap[v]=ve,n.pointShadowMatrix[v]=B.shadow.matrix,w++}n.point[v]=se,v++}else if(B.isHemisphereLight){let se=e.get(B);se.skyColor.copy(B.color).multiplyScalar(ae),se.groundColor.copy(B.groundColor).multiplyScalar(ae),n.hemi[y]=se,y++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=He.LTC_FLOAT_1,n.rectAreaLTC2=He.LTC_FLOAT_2):(n.rectAreaLTC1=He.LTC_HALF_1,n.rectAreaLTC2=He.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=_,n.ambient[2]=m;let O=n.hash;(O.sunLength!==g||O.directionalLength!==M||O.pointLength!==v||O.spotLength!==l||O.rectAreaLength!==P||O.hemiLength!==y||O.numSunShadows!==S||O.numDirectionalShadows!==E||O.numPointShadows!==w||O.numSpotShadows!==x||O.numSpotMaps!==C||O.numLightProbes!==N)&&(n.sun.length=g,n.directional.length=M,n.spot.length=l,n.rectArea.length=P,n.point.length=v,n.hemi.length=y,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+C-G,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=N,O.sunLength=g,O.directionalLength=M,O.pointLength=v,O.spotLength=l,O.rectAreaLength=P,O.hemiLength=y,O.numSunShadows=S,O.numDirectionalShadows=E,O.numPointShadows=w,O.numSpotShadows=x,O.numSpotMaps=C,O.numLightProbes=N,n.version=h_++)}function u(h,p){let _=0,m=0,g=0,S=0,R=0,M=0,v=p.matrixWorldInverse;for(let l=0,P=h.length;l<P;l++){let y=h[l];if(y.isSunLight){let E=n.sun[_];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(v),_++}else if(y.isDirectionalLight){let E=n.directional[m];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),m++}else if(y.isSpotLight){let E=n.spot[S];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(v),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(v),S++}else if(y.isRectAreaLight){let E=n.rectArea[R];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(v),a.identity(),r.copy(y.matrixWorld),r.premultiply(v),a.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),R++}else if(y.isPointLight){let E=n.point[g];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(v),g++}else if(y.isHemisphereLight){let E=n.hemi[M];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(v),M++}}}return{setup:o,setupView:u,state:n}}function Jf(i){let e=new f_(i),t=[],n=[],s=[];function r(_){p.camera=_,t.length=0,n.length=0,s.length=0}function a(_){_.isLightProbeGrid?s.push(_):t.push(_)}function o(_){n.push(_)}function u(){e.setup(t),s.sort((_,m)=>_.priority-m.priority||_.id-m.id)}function h(_){e.setupView(t,_)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:o}}function d_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Jf(i),e.set(s,[o])):r>=a.length?(o=new Jf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],x_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],$f=new Bt,Ma=new H,bh=new H;function __(i,e,t){let n=new Qi,s=new Be,r=new Be,a=new Kt,o=new zo,u=new ko,h={},p=t.maxTextureSize,_={[is]:Mn,[Mn]:is,[Fn]:Fn},m=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Be},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let S=new vn;S.setAttribute("position",new In(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new Wt(S,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_s;let v=this.type;this.render=function(w,x,C){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||w.length===0)return;this.type===zu&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=_s);let G=i.getRenderTarget(),N=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),X=i.state;X.setBlending(vs),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);let te=v!==this.type;te&&x.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(K=>K.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,K=w.length;B<K;B++){let ae=w[B],Q=ae.shadow;if(Q===void 0){ft("WebGLShadowMap:",ae,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ve=Q.getFrameExtents();s.multiply(ve),r.copy(Q.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ve.x),s.x=r.x*ve.x,Q.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ve.y),s.y=r.y*ve.y,Q.mapSize.y=r.y));let se=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=se,Q.map===null||te===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===rr){if(ae.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Dn(s.x,s.y,{format:ss,type:hi,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),Q.map.texture.name=ae.name+".shadowMap",Q.map.depthTexture=new Fi(s.x,s.y,ei),Q.map.depthTexture.name=ae.name+".shadowMapDepth",Q.map.depthTexture.format=Ni,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=pn,Q.map.depthTexture.magFilter=pn}else ae.isPointLight?(Q.map=new ba(s.x),Q.map.depthTexture=new Zr(s.x,ci)):(Q.map=new Dn(s.x,s.y),Q.map.depthTexture=new Fi(s.x,s.y,ci)),Q.map.depthTexture.name=ae.name+".shadowMap",Q.map.depthTexture.format=Ni,this.type===_s?(Q.map.depthTexture.compareFunction=se?fh:uh,Q.map.depthTexture.minFilter=Pn,Q.map.depthTexture.magFilter=Pn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=pn,Q.map.depthTexture.magFilter=pn);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let de=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ae.isPointLight!==!0&&Q.updateMatrices(ae,C);let ge=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:C.layers;for(let We=0;We<de;We++){let tt=Q.getCamera(We);if(ae.isPointLight){let le=Q.camera,ze=Q.matrix,xe=ae.distance||le.far;xe!==le.far&&(le.far=xe,le.updateProjectionMatrix()),Ma.setFromMatrixPosition(ae.matrixWorld),le.position.copy(Ma),bh.copy(le.position),bh.add(g_[We]),le.up.copy(x_[We]),le.lookAt(bh),le.updateMatrixWorld(),ze.makeTranslation(-Ma.x,-Ma.y,-Ma.z),$f.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),Q._frustum.setFromProjectionMatrix($f,le.coordinateSystem,le.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,We),i.clear();else{We===0&&(i.setRenderTarget(Q.map),i.clear());let le=Q.getViewport(We);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),X.viewport(a)}n=Q.getFrustum(We),y(x,C,tt,ae,ge,this.type)}Q.isPointLightShadow!==!0&&this.type===rr&&l(Q,C),Q.needsUpdate=!1}v=this.type,M.needsUpdate=!1,i.setRenderTarget(G,N,O)};function l(w,x){let C=e.update(R);m.defines.VSM_SAMPLES!==w.blurSamples&&(m.defines.VSM_SAMPLES=w.blurSamples,g.defines.VSM_SAMPLES=w.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),w.mapPass===null?w.mapPass=new Dn(s.x,s.y,{format:ss,type:hi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),m.uniforms.shadow_pass.value=w.map.depthTexture,m.uniforms.resolution.value.set(w.map.width,w.map.height),m.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,C,m,R,null),g.uniforms.shadow_pass.value=w.mapPass.texture,g.uniforms.resolution.value.set(w.map.width,w.map.height),g.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,C,g,R,null)}function P(w,x,C,G){let N=null,O=C.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(O!==void 0)N=O;else if(N=C.isPointLight===!0?u:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let X=N.uuid,te=x.uuid,B=h[X];B===void 0&&(B={},h[X]=B);let K=B[te];K===void 0&&(K=N.clone(),B[te]=K,x.addEventListener("dispose",E)),N=K}if(N.visible=x.visible,N.wireframe=x.wireframe,G===rr?N.side=x.shadowSide!==null?x.shadowSide:x.side:N.side=x.shadowSide!==null?x.shadowSide:_[x.side],N.alphaMap=x.alphaMap,N.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,N.map=x.map,N.clipShadows=x.clipShadows,N.clippingPlanes=x.clippingPlanes,N.clipIntersection=x.clipIntersection,N.displacementMap=x.displacementMap,N.displacementScale=x.displacementScale,N.displacementBias=x.displacementBias,N.wireframeLinewidth=x.wireframeLinewidth,N.linewidth=x.linewidth,C.isPointLight===!0&&N.isMeshDistanceMaterial===!0){let X=i.properties.get(N);X.light=C}return N}function y(w,x,C,G,N,O){if(w.visible===!1)return;if(w.layers.test(N)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&O===rr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,w.matrixWorld);let B=e.update(w),K=w.material;if(Array.isArray(K)){let ae=B.groups;for(let Q=0,ve=ae.length;Q<ve;Q++){let se=ae[Q],de=K[se.materialIndex];if(de&&de.visible){let ge=P(w,de,G,O);w.onBeforeShadow(i,w,x,C,B,ge,se),i.renderBufferDirect(C,null,B,ge,w,se),w.onAfterShadow(i,w,x,C,B,ge,se)}}}else if(K.visible){let ae=P(w,K,G,O);w.onBeforeShadow(i,w,x,C,B,ae,null),i.renderBufferDirect(C,null,B,ae,w,null),w.onAfterShadow(i,w,x,C,B,ae,null)}}let te=w.children;for(let B=0,K=te.length;B<K;B++)y(te[B],x,C,G,N,O)}function E(w){w.target.removeEventListener("dispose",E);for(let C in h){let G=h[C],N=w.target.uuid;N in G&&(G[N].dispose(),delete G[N])}}}function v_(i,e){function t(){let D=!1,ee=new Kt,re=null,Se=new Kt(0,0,0,0);return{setMask:function(Ee){re!==Ee&&!D&&(i.colorMask(Ee,Ee,Ee,Ee),re=Ee)},setLocked:function(Ee){D=Ee},setClear:function(Ee,be,Ze,Ve,Me){Me===!0&&(Ee*=Ve,be*=Ve,Ze*=Ve),ee.set(Ee,be,Ze,Ve),Se.equals(ee)===!1&&(i.clearColor(Ee,be,Ze,Ve),Se.copy(ee))},reset:function(){D=!1,re=null,Se.set(-1,0,0,0)}}}function n(){let D=!1,ee=!1,re=null,Se=null,Ee=null;return{setReversed:function(be){if(ee!==be){let Ze=e.get("EXT_clip_control");be?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ee=be;let Ve=Ee;Ee=null,this.setClear(Ve)}},getReversed:function(){return ee},setTest:function(be){be?Ae(i.DEPTH_TEST):nt(i.DEPTH_TEST)},setMask:function(be){re!==be&&!D&&(i.depthMask(be),re=be)},setFunc:function(be){if(ee&&(be=yf[be]),Se!==be){switch(be){case xo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case Xs:i.depthFunc(i.LEQUAL);break;case yo:i.depthFunc(i.EQUAL);break;case Mo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case bo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Se=be}},setLocked:function(be){D=be},setClear:function(be){Ee!==be&&(Ee=be,ee&&(be=1-be),i.clearDepth(be))},reset:function(){D=!1,re=null,Se=null,Ee=null,ee=!1}}}function s(){let D=!1,ee=null,re=null,Se=null,Ee=null,be=null,Ze=null,Ve=null,Me=null;return{setTest:function(it){D||(it?Ae(i.STENCIL_TEST):nt(i.STENCIL_TEST))},setMask:function(it){ee!==it&&!D&&(i.stencilMask(it),ee=it)},setFunc:function(it,vt,ke){(re!==it||Se!==vt||Ee!==ke)&&(i.stencilFunc(it,vt,ke),re=it,Se=vt,Ee=ke)},setOp:function(it,vt,ke){(be!==it||Ze!==vt||Ve!==ke)&&(i.stencilOp(it,vt,ke),be=it,Ze=vt,Ve=ke)},setLocked:function(it){D=it},setClear:function(it){Me!==it&&(i.clearStencil(it),Me=it)},reset:function(){D=!1,ee=null,re=null,Se=null,Ee=null,be=null,Ze=null,Ve=null,Me=null}}}let r=new t,a=new n,o=new s,u={},h=new WeakMap,p={},_={},m={},g=new WeakMap,S=[],R=null,M=!1,v=null,l=null,P=null,y=null,E=null,w=null,x=null,C=new mt(0,0,0),G=0,N=!1,O=null,X=null,te=null,B=null,K=null,ae=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ve=0,se=i.getParameter(i.VERSION);se.indexOf("WebGL")!==-1?(ve=parseFloat(/^WebGL (\d)/.exec(se)[1]),Q=ve>=1):se.indexOf("OpenGL ES")!==-1&&(ve=parseFloat(/^OpenGL ES (\d)/.exec(se)[1]),Q=ve>=2);let de=null,ge={},We=i.getParameter(i.SCISSOR_BOX),tt=i.getParameter(i.VIEWPORT),le=new Kt().fromArray(We),ze=new Kt().fromArray(tt);function xe(D,ee,re,Se){let Ee=new Uint8Array(4),be=i.createTexture();i.bindTexture(D,be),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<re;Ze++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,Se,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(ee+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return be}let st={};st[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),st[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),st[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),st[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ae(i.DEPTH_TEST),a.setFunc(Xs),Ce(!1),_e(qc),Ae(i.CULL_FACE),Ne(vs);function Ae(D){p[D]!==!0&&(i.enable(D),p[D]=!0)}function nt(D){p[D]!==!1&&(i.disable(D),p[D]=!1)}function Ht(D,ee){return m[D]!==ee?(i.bindFramebuffer(D,ee),m[D]=ee,D===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ee),D===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ee),!0):!1}function rt(D,ee){let re=S,Se=!1;if(D){re=g.get(ee),re===void 0&&(re=[],g.set(ee,re));let Ee=D.textures;if(re.length!==Ee.length||re[0]!==i.COLOR_ATTACHMENT0){for(let be=0,Ze=Ee.length;be<Ze;be++)re[be]=i.COLOR_ATTACHMENT0+be;re.length=Ee.length,Se=!0}}else re[0]!==i.BACK&&(re[0]=i.BACK,Se=!0);Se&&i.drawBuffers(re)}function Et(D){return R!==D?(i.useProgram(D),R=D,!0):!1}let At={[ys]:i.FUNC_ADD,[Gu]:i.FUNC_SUBTRACT,[Hu]:i.FUNC_REVERSE_SUBTRACT};At[Vu]=i.MIN,At[Wu]=i.MAX;let pe={[Xu]:i.ZERO,[qu]:i.ONE,[Yu]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[ju]:i.SRC_ALPHA_SATURATE,[Ku]:i.DST_COLOR,[Ju]:i.DST_ALPHA,[Zu]:i.ONE_MINUS_SRC_COLOR,[Kc]:i.ONE_MINUS_SRC_ALPHA,[Qu]:i.ONE_MINUS_DST_COLOR,[$u]:i.ONE_MINUS_DST_ALPHA,[ef]:i.CONSTANT_COLOR,[tf]:i.ONE_MINUS_CONSTANT_COLOR,[nf]:i.CONSTANT_ALPHA,[sf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(D,ee,re,Se,Ee,be,Ze,Ve,Me,it){if(D===vs){M===!0&&(nt(i.BLEND),M=!1);return}if(M===!1&&(Ae(i.BLEND),M=!0),D!==ku){if(D!==v||it!==N){if((l!==ys||E!==ys)&&(i.blendEquation(i.FUNC_ADD),l=ys,E=ys),it)switch(D){case ar:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFunc(i.ONE,i.ONE);break;case Zc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Jc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:dt("WebGLState: Invalid blending: ",D);break}else switch(D){case ar:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Zc:dt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jc:dt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:dt("WebGLState: Invalid blending: ",D);break}P=null,y=null,w=null,x=null,C.set(0,0,0),G=0,v=D,N=it}return}Ee=Ee||ee,be=be||re,Ze=Ze||Se,(ee!==l||Ee!==E)&&(i.blendEquationSeparate(At[ee],At[Ee]),l=ee,E=Ee),(re!==P||Se!==y||be!==w||Ze!==x)&&(i.blendFuncSeparate(pe[re],pe[Se],pe[be],pe[Ze]),P=re,y=Se,w=be,x=Ze),(Ve.equals(C)===!1||Me!==G)&&(i.blendColor(Ve.r,Ve.g,Ve.b,Me),C.copy(Ve),G=Me),v=D,N=!1}function De(D,ee){D.side===Fn?nt(i.CULL_FACE):Ae(i.CULL_FACE);let re=D.side===Mn;ee&&(re=!re),Ce(re),D.blending===ar&&D.transparent===!1?Ne(vs):Ne(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let Se=D.stencilWrite;o.setTest(Se),Se&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),oe(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Ae(i.SAMPLE_ALPHA_TO_COVERAGE):nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(D){O!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),O=D)}function _e(D){D!==Ou?(Ae(i.CULL_FACE),D!==X&&(D===qc?i.cullFace(i.BACK):D===Bu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):nt(i.CULL_FACE),X=D}function ht(D){D!==te&&(Q&&i.lineWidth(D),te=D)}function oe(D,ee,re){D?(Ae(i.POLYGON_OFFSET_FILL),(B!==ee||K!==re)&&(B=ee,K=re,a.getReversed()&&(ee=-ee,re=-re),i.polygonOffset(ee,re))):nt(i.POLYGON_OFFSET_FILL)}function yt(D){D?Ae(i.SCISSOR_TEST):nt(i.SCISSOR_TEST)}function Mt(D){D===void 0&&(D=i.TEXTURE0+ae-1),de!==D&&(i.activeTexture(D),de=D)}function Pt(D,ee,re){re===void 0&&(de===null?re=i.TEXTURE0+ae-1:re=de);let Se=ge[re];Se===void 0&&(Se={type:void 0,texture:void 0},ge[re]=Se),(Se.type!==D||Se.texture!==ee)&&(de!==re&&(i.activeTexture(re),de=re),i.bindTexture(D,ee||st[D]),Se.type=D,Se.texture=ee)}function z(){let D=ge[de];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jt(){try{i.compressedTexImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function St(){try{i.compressedTexImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function gt(){try{i.texSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function Ie(){try{i.texSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function at(){try{i.texStorage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function L(){try{i.texStorage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function b(){try{i.texImage2D(...arguments)}catch(D){dt("WebGLState:",D)}}function q(){try{i.texImage3D(...arguments)}catch(D){dt("WebGLState:",D)}}function ye(D){return _[D]!==void 0?_[D]:i.getParameter(D)}function me(D,ee){_[D]!==ee&&(i.pixelStorei(D,ee),_[D]=ee)}function Pe(D){le.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),le.copy(D))}function Oe(D){ze.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),ze.copy(D))}function ce(D,ee){let re=h.get(ee);re===void 0&&(re=new WeakMap,h.set(ee,re));let Se=re.get(D);Se===void 0&&(Se=i.getUniformBlockIndex(ee,D.name),i.uniformBlockBinding(ee,Se,Se),re.set(D,Se))}function fe(D,ee,re){let Ee=h.get(ee).get(D);u[Ee]!==re&&(i.bindBufferBase(i.UNIFORM_BUFFER,Ee,re),u[Ee]=re)}function Ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},_={},de=null,ge={},m={},u={},g=new WeakMap,S=[],R=null,M=!1,v=null,l=null,P=null,y=null,E=null,w=null,x=null,C=new mt(0,0,0),G=0,N=!1,O=null,X=null,te=null,B=null,K=null,le.set(0,0,i.canvas.width,i.canvas.height),ze.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ae,disable:nt,bindFramebuffer:Ht,drawBuffers:rt,useProgram:Et,setBlending:Ne,setMaterial:De,setFlipSided:Ce,setCullFace:_e,setLineWidth:ht,setPolygonOffset:oe,setScissorTest:yt,activeTexture:Mt,bindTexture:Pt,unbindTexture:z,compressedTexImage2D:Jt,compressedTexImage3D:St,texImage2D:b,texImage3D:q,pixelStorei:me,getParameter:ye,updateUBOMapping:ce,uniformBlockBinding:fe,texStorage2D:at,texStorage3D:L,texSubImage2D:gt,texSubImage3D:Ie,compressedTexSubImage2D:Yt,compressedTexSubImage3D:je,scissor:Pe,viewport:Oe,reset:Ue}}function y_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Be,p=new WeakMap,_=new Set,m,g=new WeakMap,S=new Set,R=new FinalizationRegistry(L=>S.delete(L)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,b){return M?new OffscreenCanvas(L,b):zr("canvas")}function l(L,b,q){let ye=1,me=at(L);if((me.width>q||me.height>q)&&(ye=q/Math.max(me.width,me.height)),ye<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let Pe=Math.floor(ye*me.width),Oe=Math.floor(ye*me.height);m===void 0&&(m=v(Pe,Oe));let ce=b?v(Pe,Oe):m;return ce.width=Pe,ce.height=Oe,ce.getContext("2d").drawImage(L,0,0,Pe,Oe),ft("WebGLRenderer: Texture has been resized from ("+me.width+"x"+me.height+") to ("+Pe+"x"+Oe+")."),ce}else return"data"in L&&ft("WebGLRenderer: Image in DataTexture is too big ("+me.width+"x"+me.height+")."),L;return L}function P(L){return L.generateMipmaps}function y(L){i.generateMipmap(L)}function E(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(L,b,q,ye,me,Pe=!1){if(L!==null){if(i[L]!==void 0)return i[L];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Oe;ye&&(Oe=e.get("EXT_texture_norm16"),Oe||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ce=b;if(b===i.RED&&(q===i.FLOAT&&(ce=i.R32F),q===i.HALF_FLOAT&&(ce=i.R16F),q===i.UNSIGNED_BYTE&&(ce=i.R8),q===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.R16_EXT),q===i.SHORT&&Oe&&(ce=Oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.R8UI),q===i.UNSIGNED_SHORT&&(ce=i.R16UI),q===i.UNSIGNED_INT&&(ce=i.R32UI),q===i.BYTE&&(ce=i.R8I),q===i.SHORT&&(ce=i.R16I),q===i.INT&&(ce=i.R32I)),b===i.RG&&(q===i.FLOAT&&(ce=i.RG32F),q===i.HALF_FLOAT&&(ce=i.RG16F),q===i.UNSIGNED_BYTE&&(ce=i.RG8),q===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RG16_EXT),q===i.SHORT&&Oe&&(ce=Oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RG8UI),q===i.UNSIGNED_SHORT&&(ce=i.RG16UI),q===i.UNSIGNED_INT&&(ce=i.RG32UI),q===i.BYTE&&(ce=i.RG8I),q===i.SHORT&&(ce=i.RG16I),q===i.INT&&(ce=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RGB8UI),q===i.UNSIGNED_SHORT&&(ce=i.RGB16UI),q===i.UNSIGNED_INT&&(ce=i.RGB32UI),q===i.BYTE&&(ce=i.RGB8I),q===i.SHORT&&(ce=i.RGB16I),q===i.INT&&(ce=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(ce=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(ce=i.RGBA16UI),q===i.UNSIGNED_INT&&(ce=i.RGBA32UI),q===i.BYTE&&(ce=i.RGBA8I),q===i.SHORT&&(ce=i.RGBA16I),q===i.INT&&(ce=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGB16_EXT),q===i.SHORT&&Oe&&(ce=Oe.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(ce=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(ce=i.R11F_G11F_B10F)),b===i.RGBA){let fe=Pe?Br:It.getTransfer(me);q===i.FLOAT&&(ce=i.RGBA32F),q===i.HALF_FLOAT&&(ce=i.RGBA16F),q===i.UNSIGNED_BYTE&&(ce=fe===kt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Oe&&(ce=Oe.RGBA16_EXT),q===i.SHORT&&Oe&&(ce=Oe.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(ce=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(ce=i.RGB5_A1)}return(ce===i.R16F||ce===i.R32F||ce===i.RG16F||ce===i.RG32F||ce===i.RGBA16F||ce===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ce}function x(L,b){let q;return L?b===null||b===ci||b===Ss?q=i.DEPTH24_STENCIL8:b===ei?q=i.DEPTH32F_STENCIL8:b===lr&&(q=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===ci||b===Ss?q=i.DEPTH_COMPONENT24:b===ei?q=i.DEPTH_COMPONENT32F:b===lr&&(q=i.DEPTH_COMPONENT16),q}function C(L,b){return P(L)===!0||L.isFramebufferTexture&&L.minFilter!==pn&&L.minFilter!==Pn?Math.log2(Math.max(b.width,b.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?b.mipmaps.length:1}function G(L){let b=new WeakRef(L);n.get(L).__ref=b,S.add(b),R.register(L,b,b)}function N(L){let b=n.get(L).__ref;b!==void 0&&(S.delete(b),R.unregister(b))}function O(L){te(L.target)}function X(L){B(L.target)}function te(L){L.removeEventListener("dispose",O),N(L),ae(L),L.isVideoTexture&&p.delete(L),L.isHTMLTexture&&_.delete(L)}function B(L){L.removeEventListener("dispose",X),N(L),ve(L)}function K(){for(let L of S){let b=L.deref();b!==void 0&&(b.isRenderTarget===!0?B(b):te(b))}S.clear(),_.clear()}function ae(L){let b=n.get(L);if(b.__webglInit===void 0)return;let q=L.source,ye=g.get(q);if(ye){let me=ye[b.__cacheKey];me.usedTimes--,me.usedTimes===0&&Q(L),Object.keys(ye).length===0&&g.delete(q)}n.remove(L)}function Q(L){let b=n.get(L);i.deleteTexture(b.__webglTexture);let q=L.source,ye=g.get(q);delete ye[b.__cacheKey],a.memory.textures--}function ve(L){let b=n.get(L);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=L.depthTexture;if(q&&q.renderTarget===L&&te(q),L.isWebGLCubeRenderTarget)for(let me=0;me<6;me++){if(Array.isArray(b.__webglFramebuffer[me]))for(let Pe=0;Pe<b.__webglFramebuffer[me].length;Pe++)i.deleteFramebuffer(b.__webglFramebuffer[me][Pe]);else i.deleteFramebuffer(b.__webglFramebuffer[me]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[me])}else{if(Array.isArray(b.__webglFramebuffer))for(let me=0;me<b.__webglFramebuffer.length;me++)i.deleteFramebuffer(b.__webglFramebuffer[me]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let me=0;me<b.__webglColorRenderbuffer.length;me++)b.__webglColorRenderbuffer[me]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[me]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ye=L.textures;for(let me=0,Pe=ye.length;me<Pe;me++){let Oe=n.get(ye[me]);Oe.__webglTexture&&(i.deleteTexture(Oe.__webglTexture),a.memory.textures--),n.remove(ye[me])}n.remove(L)}let se=0;function de(){se=0}function ge(){return se}function We(L){se=L}function tt(){let L=se;return L>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),se+=1,L}function le(L){let b=[];return b.push(L.wrapS),b.push(L.wrapT),b.push(L.wrapR||0),b.push(L.magFilter),b.push(L.minFilter),b.push(L.anisotropy),b.push(L.internalFormat),b.push(L.format),b.push(L.type),b.push(L.generateMipmaps),b.push(L.mipmapsAutoUpdate),b.push(L.premultiplyAlpha),b.push(L.flipY),b.push(L.unpackAlignment),b.push(L.colorSpace),b.join()}function ze(L,b){let q=n.get(L);if(L.isVideoTexture&&Yt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&q.__version!==L.version){let ye=L.image;if(ye===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(ye.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{De(q,L,b);return}}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function xe(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){De(q,L,b);return}else L.isExternalTexture&&(q.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function st(L,b){let q=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&q.__version!==L.version){De(q,L,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function Ae(L,b){let q=n.get(L);if(L.version>0&&q.__version!==L.version){Ce(q,L,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let nt={[qs]:i.REPEAT,[_i]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},Ht={[pn]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[da]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[tl]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},rt={[uf]:i.NEVER,[dh]:i.ALWAYS,[ff]:i.LESS,[uh]:i.LEQUAL,[df]:i.EQUAL,[fh]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function Et(L,b){if(b.type===ei&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Pn||b.magFilter===tl||b.magFilter===da||b.magFilter===Oi||b.minFilter===Pn||b.minFilter===tl||b.minFilter===da||b.minFilter===Oi)&&ft("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,nt[b.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,nt[b.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,nt[b.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,Ht[b.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,Ht[b.minFilter]),b.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,rt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===pn||b.minFilter!==da&&b.minFilter!==Oi||b.type===ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(L,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function At(L,b){let q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,b.addEventListener("dispose",O),G(b));let ye=b.source,me=g.get(ye);me===void 0&&(me={},g.set(ye,me));let Pe=le(b);if(Pe!==L.__cacheKey){me[Pe]===void 0&&(me[Pe]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),me[Pe].usedTimes++;let Oe=me[L.__cacheKey];Oe!==void 0&&(me[L.__cacheKey].usedTimes--,Oe.usedTimes===0&&Q(b)),L.__cacheKey=Pe,L.__webglTexture=me[Pe].texture}return q}function pe(L,b,q){return Math.floor(Math.floor(L/q)/b)}function Ne(L,b,q,ye){let Pe=L.updateRanges;if(Pe.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,ye,b.data);else{Pe.sort((D,ee)=>D.start-ee.start);let Oe=0;for(let D=1;D<Pe.length;D++){let ee=Pe[Oe],re=Pe[D],Se=ee.start+ee.count,Ee=pe(re.start,b.width,4),be=pe(ee.start,b.width,4);re.start<=Se+1&&Ee===be&&pe(re.start+re.count-1,b.width,4)===Ee?ee.count=Math.max(ee.count,re.start+re.count-ee.start):(++Oe,Pe[Oe]=re)}Pe.length=Oe+1;let ce=t.getParameter(i.UNPACK_ROW_LENGTH),fe=t.getParameter(i.UNPACK_SKIP_PIXELS),Ue=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let D=0,ee=Pe.length;D<ee;D++){let re=Pe[D],Se=Math.floor(re.start/4),Ee=Math.ceil(re.count/4),be=Se%b.width,Ze=Math.floor(Se/b.width),Ve=Ee,Me=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,be),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,be,Ze,Ve,Me,q,ye,b.data)}L.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ce),t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ue)}}function De(L,b,q){let ye=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ye=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ye=i.TEXTURE_3D);let me=At(L,b),Pe=b.source;t.bindTexture(ye,L.__webglTexture,i.TEXTURE0+q);let Oe=n.get(Pe);if(Pe.version!==Oe.__version||me===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let Me=It.getPrimaries(It.workingColorSpace),it=b.colorSpace===zi?null:It.getPrimaries(b.colorSpace),vt=b.colorSpace===zi||Me===it?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let fe=l(b.image,!1,s.maxTextureSize);fe=je(b,fe);let Ue=r.convert(b.format,b.colorSpace),D=r.convert(b.type),ee=w(b.internalFormat,Ue,D,b.normalized,b.colorSpace,b.isVideoTexture);Et(ye,b);let re,Se=b.mipmaps,Ee=b.isVideoTexture!==!0,be=Oe.__version===void 0||me===!0,Ze=Pe.dataReady,Ve=C(b,fe);if(b.isDepthTexture)ee=x(b.format===Bi,b.type),be&&(Ee?t.texStorage2D(i.TEXTURE_2D,1,ee,fe.width,fe.height):t.texImage2D(i.TEXTURE_2D,0,ee,fe.width,fe.height,0,Ue,D,null));else if(b.isDataTexture)if(Se.length>0){Ee&&be&&t.texStorage2D(i.TEXTURE_2D,Ve,ee,Se[0].width,Se[0].height);for(let Me=0,it=Se.length;Me<it;Me++)re=Se[Me],Ee?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ue,D,re.data):t.texImage2D(i.TEXTURE_2D,Me,ee,re.width,re.height,0,Ue,D,re.data);b.generateMipmaps=!1}else Ee?(be&&t.texStorage2D(i.TEXTURE_2D,Ve,ee,fe.width,fe.height),Ze&&Ne(b,fe,Ue,D)):t.texImage2D(i.TEXTURE_2D,0,ee,fe.width,fe.height,0,Ue,D,fe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Ee&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,ee,Se[0].width,Se[0].height,fe.depth);for(let Me=0,it=Se.length;Me<it;Me++)if(re=Se[Me],b.format!==ui)if(Ue!==null)if(Ee){if(Ze)if(b.layerUpdates.size>0){let vt=Mh(re.width,re.height,b.format,b.type);for(let ke of b.layerUpdates){let ot=re.data.subarray(ke*vt/re.data.BYTES_PER_ELEMENT,(ke+1)*vt/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,ke,re.width,re.height,1,Ue,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,fe.depth,Ue,re.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Me,ee,re.width,re.height,fe.depth,0,re.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ee?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Me,0,0,0,re.width,re.height,fe.depth,Ue,D,re.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Me,ee,re.width,re.height,fe.depth,0,Ue,D,re.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Ee&&be&&t.texStorage2D(i.TEXTURE_2D,Ve,ee,Se[0].width,Se[0].height);for(let Me=0,it=Se.length;Me<it;Me++)re=Se[Me],b.format!==ui?Ue!==null?Ee?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ue,re.data):t.compressedTexImage2D(i.TEXTURE_2D,Me,ee,re.width,re.height,0,re.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ee?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,re.width,re.height,Ue,D,re.data):t.texImage2D(i.TEXTURE_2D,Me,ee,re.width,re.height,0,Ue,D,re.data)}else if(b.isDataArrayTexture)if(Ee){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ve,ee,fe.width,fe.height,fe.depth),Ze)if(b.layerUpdates.size>0){let Me=Mh(fe.width,fe.height,b.format,b.type);for(let it of b.layerUpdates){let vt=fe.data.subarray(it*Me/fe.data.BYTES_PER_ELEMENT,(it+1)*Me/fe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,fe.width,fe.height,1,Ue,D,vt)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,fe.width,fe.height,fe.depth,Ue,D,fe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ee,fe.width,fe.height,fe.depth,0,Ue,D,fe.data);else if(b.isData3DTexture)Ee?(be&&t.texStorage3D(i.TEXTURE_3D,Ve,ee,fe.width,fe.height,fe.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,fe.width,fe.height,fe.depth,Ue,D,fe.data)):t.texImage3D(i.TEXTURE_3D,0,ee,fe.width,fe.height,fe.depth,0,Ue,D,fe.data);else if(b.isFramebufferTexture){if(be)if(Ee)t.texStorage2D(i.TEXTURE_2D,Ve,ee,fe.width,fe.height);else{let Me=fe.width,it=fe.height;for(let vt=0;vt<Ve;vt++)t.texImage2D(i.TEXTURE_2D,vt,ee,Me,it,0,Ue,D,null),Me>>=1,it>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Me=i.canvas;if(Me.hasAttribute("layoutsubtree")||Me.setAttribute("layoutsubtree","true"),fe.parentNode!==Me){Me.appendChild(fe),_.add(b),Me.onpaint=it=>{let vt=it.changedElements;for(let ke of _)vt.includes(ke.image)&&(ke.needsUpdate=!0)},Me.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,fe);else{let vt=i.RGBA,ke=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,vt,ke,ot,fe)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Se.length>0){if(Ee&&be){let Me=at(Se[0]);t.texStorage2D(i.TEXTURE_2D,Ve,ee,Me.width,Me.height)}for(let Me=0,it=Se.length;Me<it;Me++)re=Se[Me],Ee?Ze&&t.texSubImage2D(i.TEXTURE_2D,Me,0,0,Ue,D,re):t.texImage2D(i.TEXTURE_2D,Me,ee,Ue,D,re);b.generateMipmaps=!1}else if(Ee){if(be){let Me=at(fe);t.texStorage2D(i.TEXTURE_2D,Ve,ee,Me.width,Me.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ue,D,fe)}else t.texImage2D(i.TEXTURE_2D,0,ee,Ue,D,fe);P(b)&&b.mipmapsAutoUpdate===!0&&y(ye),Oe.__version=Pe.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function Ce(L,b,q){if(b.image.length!==6)return;let ye=At(L,b),me=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+q);let Pe=n.get(me);if(me.version!==Pe.__version||ye===!0){t.activeTexture(i.TEXTURE0+q);let Oe=It.getPrimaries(It.workingColorSpace),ce=b.colorSpace===zi?null:It.getPrimaries(b.colorSpace),fe=b.colorSpace===zi||Oe===ce?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe);let Ue=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,ee=[];for(let ke=0;ke<6;ke++)!Ue&&!D?ee[ke]=l(b.image[ke],!0,s.maxCubemapSize):ee[ke]=D?b.image[ke].image:b.image[ke],ee[ke]=je(b,ee[ke]);let re=ee[0],Se=r.convert(b.format,b.colorSpace),Ee=r.convert(b.type),be=w(b.internalFormat,Se,Ee,b.normalized,b.colorSpace),Ze=b.isVideoTexture!==!0,Ve=Pe.__version===void 0||ye===!0,Me=me.dataReady,it=C(b,re);Et(i.TEXTURE_CUBE_MAP,b);let vt;if(b.isDepthTexture){if(be=x(b.format===Bi,b.type),Ve)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,be,re.width,re.height);else for(let ke=0;ke<6;ke++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,re.width,re.height,0,Se,Ee,null)}else if(Ue){Ze&&Ve&&t.texStorage2D(i.TEXTURE_CUBE_MAP,it,be,re.width,re.height);for(let ke=0;ke<6;ke++){vt=ee[ke].mipmaps;for(let ot=0;ot<vt.length;ot++){let Qt=vt[ot];b.format!==ui?Se!==null?Ze?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot,0,0,Qt.width,Qt.height,Se,Qt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot,be,Qt.width,Qt.height,0,Qt.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot,0,0,Qt.width,Qt.height,Se,Ee,Qt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot,be,Qt.width,Qt.height,0,Se,Ee,Qt.data)}}}else{if(vt=b.mipmaps,Ze&&Ve){vt.length>0&&it++;let ke=at(ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,it,be,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(D){Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ee[ke].width,ee[ke].height,Se,Ee,ee[ke].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,ee[ke].width,ee[ke].height,0,Se,Ee,ee[ke].data);for(let ot=0;ot<vt.length;ot++){let hn=vt[ot].image[ke].image;Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot+1,0,0,hn.width,hn.height,Se,Ee,hn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot+1,be,hn.width,hn.height,0,Se,Ee,hn.data)}}else{Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,Se,Ee,ee[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,be,Se,Ee,ee[ke]);for(let ot=0;ot<vt.length;ot++){let Qt=vt[ot];Ze?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot+1,0,0,Se,Ee,Qt.image[ke]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ke,ot+1,be,Se,Ee,Qt.image[ke])}}}P(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Pe.__version=me.version,b.onUpdate&&b.onUpdate(b)}L.__version=b.version}function _e(L,b,q,ye,me,Pe){let Oe=r.convert(q.format,q.colorSpace),ce=r.convert(q.type),fe=w(q.internalFormat,Oe,ce,q.normalized,q.colorSpace),Ue=n.get(b),D=n.get(q);if(D.__renderTarget=b,!Ue.__hasExternalTextures){let ee=Math.max(1,b.width>>Pe),re=Math.max(1,b.height>>Pe);me===i.TEXTURE_3D||me===i.TEXTURE_2D_ARRAY?t.texImage3D(me,Pe,fe,ee,re,b.depth,0,Oe,ce,null):t.texImage2D(me,Pe,fe,ee,re,0,Oe,ce,null)}t.bindFramebuffer(i.FRAMEBUFFER,L),Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ye,me,D.__webglTexture,0,gt(b)):(me===i.TEXTURE_2D||me>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&me<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ye,me,D.__webglTexture,Pe),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ht(L,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,L),b.depthBuffer){let ye=b.depthTexture,me=ye&&ye.isDepthTexture?ye.type:null,Pe=x(b.stencilBuffer,me),Oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),Pe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),Pe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Pe,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Oe,i.RENDERBUFFER,L)}else{let ye=b.textures;for(let me=0;me<ye.length;me++){let Pe=ye[me],Oe=r.convert(Pe.format,Pe.colorSpace),ce=r.convert(Pe.type),fe=w(Pe.internalFormat,Oe,ce,Pe.normalized,Pe.colorSpace);Ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,gt(b),fe,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,gt(b),fe,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,fe,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(L,b,q){let ye=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,L),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let me=n.get(b.depthTexture);me.__renderTarget=b;let Pe=ye?b.depthTexture.image[0]:b.depthTexture.image;(!me.__webglTexture||Pe.width!==b.width||Pe.height!==b.height)&&(Pe.width=b.width,Pe.height=b.height,b.depthTexture.needsUpdate=!0),ye?Ae(b.depthTexture,0):ze(b.depthTexture,0);let Oe=me.__webglTexture,ce=gt(b),fe=ye?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Ue=b.depthTexture.format===Bi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,fe,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,fe,Oe,0);else if(b.depthTexture.format===Bi)Ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ue,fe,Oe,0,ce):i.framebufferTexture2D(i.FRAMEBUFFER,Ue,fe,Oe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yt(L){let b=n.get(L),q=L.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==L.depthTexture){let ye=L.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ye){let me=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ye.removeEventListener("dispose",me)};ye.addEventListener("dispose",me),b.__depthDisposeCallback=me}b.__boundDepthTexture=ye}if(L.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let ye=0;ye<6;ye++)oe(b.__webglFramebuffer[ye],L,ye);else L.texture.mipmaps.length>0?oe(b.__webglFramebuffer[0],L,0):oe(b.__webglFramebuffer,L,0);else if(q){b.__webglDepthbuffer=[];for(let ye=0;ye<6;ye++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[ye]),b.__webglDepthbuffer[ye]===void 0)b.__webglDepthbuffer[ye]=i.createRenderbuffer(),ht(b.__webglDepthbuffer[ye],L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=b.__webglDepthbuffer[ye];i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Pe)}}else if(L.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ht(b.__webglDepthbuffer,L,!1);else{let me=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pe=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pe),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,Pe)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(L,b,q){let ye=n.get(L);b!==void 0&&_e(ye.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&yt(L)}function Pt(L){let b=L.texture,q=n.get(L),ye=n.get(b);L.addEventListener("dispose",X),G(L);let me=L.textures,Pe=L.isWebGLCubeRenderTarget===!0,Oe=me.length>1;if(Oe||(ye.__webglTexture===void 0&&(ye.__webglTexture=i.createTexture()),ye.__version=b.version,a.memory.textures++),Pe){q.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0){q.__webglFramebuffer[ce]=[];for(let fe=0;fe<b.mipmaps.length;fe++)q.__webglFramebuffer[ce][fe]=i.createFramebuffer()}else q.__webglFramebuffer[ce]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let ce=0;ce<b.mipmaps.length;ce++)q.__webglFramebuffer[ce]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Oe)for(let ce=0,fe=me.length;ce<fe;ce++){let Ue=n.get(me[ce]);Ue.__webglTexture===void 0&&(Ue.__webglTexture=i.createTexture(),a.memory.textures++)}if(L.samples>0&&Ie(L)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ce=0;ce<me.length;ce++){let fe=me[ce];q.__webglColorRenderbuffer[ce]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[ce]);let Ue=r.convert(fe.format,fe.colorSpace),D=r.convert(fe.type),ee=w(fe.internalFormat,Ue,D,fe.normalized,fe.colorSpace,L.isXRRenderTarget===!0),re=gt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,re,ee,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ce,i.RENDERBUFFER,q.__webglColorRenderbuffer[ce])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),ht(q.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pe){t.bindTexture(i.TEXTURE_CUBE_MAP,ye.__webglTexture),Et(i.TEXTURE_CUBE_MAP,b);for(let ce=0;ce<6;ce++)if(b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)_e(q.__webglFramebuffer[ce][fe],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,fe);else _e(q.__webglFramebuffer[ce],L,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);P(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Oe){for(let ce=0,fe=me.length;ce<fe;ce++){let Ue=me[ce],D=n.get(Ue),ee=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ee=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,D.__webglTexture),Et(ee,Ue),_e(q.__webglFramebuffer,L,Ue,i.COLOR_ATTACHMENT0+ce,ee,0),P(Ue)&&y(ee)}t.unbindTexture()}else{let ce=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,ye.__webglTexture),Et(ce,b),b.mipmaps.length>0)for(let fe=0;fe<b.mipmaps.length;fe++)_e(q.__webglFramebuffer[fe],L,b,i.COLOR_ATTACHMENT0,ce,fe);else _e(q.__webglFramebuffer,L,b,i.COLOR_ATTACHMENT0,ce,0);P(b)?y(ce):b.mipmaps.length>0&&i.texParameteri(ce,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}L.depthBuffer&&yt(L)}function z(L){let b=L.textures;for(let q=0,ye=b.length;q<ye;q++){let me=b[q];if(P(me)&&me.mipmapsAutoUpdate===!0){let Pe=E(L),Oe=n.get(me).__webglTexture;t.bindTexture(Pe,Oe),y(Pe),t.unbindTexture()}}}let Jt=[];function St(L){if(L.samples>0){if(Ie(L)===!1){let b=L.textures,q=L.width,ye=L.height,me=i.COLOR_BUFFER_BIT,Pe=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Oe=n.get(L),ce=b.length>1;if(ce)for(let Ue=0;Ue<b.length;Ue++)t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Ue=0;Ue<b.length;Ue++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(me|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(me|=i.STENCIL_BUFFER_BIT)),ce){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let D=n.get(b[Ue]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,D,0)}i.blitFramebuffer(0,0,q,ye,0,0,q,ye,me,i.NEAREST),u===!0&&(Jt.length=0,Jt.push(i.COLOR_ATTACHMENT0+Ue),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Jt.push(Pe),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ce)for(let Ue=0;Ue<b.length;Ue++){t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.RENDERBUFFER,Oe.__webglColorRenderbuffer[Ue]);let D=n.get(b[Ue]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ue,i.TEXTURE_2D,D,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Oe.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&u){let b=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function gt(L){return Math.min(s.maxSamples,L.samples)}function Ie(L){let b=n.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Yt(L){let b=a.render.frame;p.get(L)!==b&&(p.set(L,b),L.update())}function je(L,b){let q=L.colorSpace,ye=L.format,me=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||q!==Or&&q!==zi&&(It.getTransfer(q)===kt?(ye!==ui||me!==On)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):dt("WebGLTextures: Unsupported texture color space:",q)),b}function at(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(h.width=L.naturalWidth||L.width,h.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(h.width=L.displayWidth,h.height=L.displayHeight):(h.width=L.width,h.height=L.height),h}this.allocateTextureUnit=tt,this.resetTextureUnits=de,this.getTextureUnits=ge,this.setTextureUnits=We,this.setTexture2D=ze,this.setTexture2DArray=xe,this.setTexture3D=st,this.setTextureCube=Ae,this.rebindTextures=Mt,this.setupRenderTarget=Pt,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=yt,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ie,this.dispose=K}function M_(i,e){function t(n,s=zi){let r,a=It.getTransfer(s);if(n===On)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===oh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===lh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===rh)return i.BYTE;if(n===ah)return i.SHORT;if(n===lr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===ci)return i.UNSIGNED_INT;if(n===ei)return i.FLOAT;if(n===hi)return i.HALF_FLOAT;if(n===ch)return i.ALPHA;if(n===hh)return i.RGB;if(n===ui)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Bi)return i.DEPTH_STENCIL;if(n===rl)return i.RED;if(n===al)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===ll)return i.RGBA_INTEGER;if(n===pa||n===ma||n===ga||n===xa)if(a===kt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ma)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===hl||n===ul||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===dl||n===pl||n===ml||n===gl||n===xl||n===_a||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===dl||n===pl)return a===kt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===vl||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===vl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ml)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Sl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===El)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Al)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Rl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Il)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===kt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Dl||n===Nl||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Dl)return a===kt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Fl||n===Ol||n===va||n===Bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ol)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Jr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Si({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Wt(new xs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,h=null,p=null,_=null,m=null,g=null,S=null,R=typeof XRWebGLBinding<"u",M=new Ih,v={},l=t.getContextAttributes(),P=null,y=null,E=[],w=[],x=new Be,C=null,G=null,N=new _n;N.viewport=new Kt;let O=new _n;O.viewport=new Kt;let X=[N,O],te=new Ko,B=null,K=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let ze=E[le];return ze===void 0&&(ze=new $s,E[le]=ze),ze.getTargetRaySpace()},this.getControllerGrip=function(le){let ze=E[le];return ze===void 0&&(ze=new $s,E[le]=ze),ze.getGripSpace()},this.getHand=function(le){let ze=E[le];return ze===void 0&&(ze=new $s,E[le]=ze),ze.getHandSpace()};function ae(le){let ze=w.indexOf(le.inputSource);if(ze===-1)return;let xe=E[ze];xe!==void 0&&(xe.update(le.inputSource,le.frame,h||a),xe.dispatchEvent({type:le.type,data:le.inputSource}))}function Q(){s.removeEventListener("select",ae),s.removeEventListener("selectstart",ae),s.removeEventListener("selectend",ae),s.removeEventListener("squeeze",ae),s.removeEventListener("squeezestart",ae),s.removeEventListener("squeezeend",ae),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ve);for(let le=0;le<E.length;le++){let ze=w[le];ze!==null&&(w[le]=null,E[le].disconnect(ze))}B=null,K=null,M.reset();for(let le in v)delete v[le];if(e.setRenderTarget(P),g=null,m=null,_=null,s=null,y=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(x.width,x.height,!1),G!==null){let le=G.camera;le.fov=G.fov,le.zoom=G.zoom,le.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(le){h=le},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return _===null&&R&&(_=new XRWebGLBinding(s,t)),_},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(P=e.getRenderTarget(),s.addEventListener("select",ae),s.addEventListener("selectstart",ae),s.addEventListener("selectend",ae),s.addEventListener("squeeze",ae),s.addEventListener("squeezestart",ae),s.addEventListener("squeezeend",ae),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ve),l.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(x),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,st=null,Ae=null;l.depth&&(Ae=l.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=l.stencil?Bi:Ni,st=l.stencil?Ss:ci);let nt={colorFormat:t.RGBA8,depthFormat:Ae,scaleFactor:r};_=this.getBinding(),m=_.createProjectionLayer(nt),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Dn(m.textureWidth,m.textureHeight,{format:ui,type:On,depthTexture:new Fi(m.textureWidth,m.textureHeight,st,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:l.stencil,colorSpace:e.outputColorSpace,samples:l.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let xe={antialias:l.antialias,alpha:!0,depth:l.depth,stencil:l.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Dn(g.framebufferWidth,g.framebufferHeight,{format:ui,type:On,colorSpace:e.outputColorSpace,stencilBuffer:l.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(o),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ve(le){for(let ze=0;ze<le.removed.length;ze++){let xe=le.removed[ze],st=w.indexOf(xe);st>=0&&(w[st]=null,E[st].disconnect(xe))}for(let ze=0;ze<le.added.length;ze++){let xe=le.added[ze],st=w.indexOf(xe);if(st===-1){for(let nt=0;nt<E.length;nt++)if(nt>=w.length){w.push(xe),st=nt;break}else if(w[nt]===null){w[nt]=xe,st=nt;break}if(st===-1)break}let Ae=E[st];Ae&&Ae.connect(xe)}}function se(le,ze){ze===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(ze.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let ze=le.near,xe=le.far;M.texture!==null&&(M.depthNear>0&&(ze=M.depthNear),M.depthFar>0&&(xe=M.depthFar)),te.near=O.near=N.near=ze,te.far=O.far=N.far=xe,(B!==te.near||K!==te.far)&&(s.updateRenderState({depthNear:te.near,depthFar:te.far}),B=te.near,K=te.far),te.layers.mask=le.layers.mask|6,N.layers.mask=te.layers.mask&-5,O.layers.mask=te.layers.mask&-3;let st=le.parent,Ae=te.cameras;se(te,st);for(let nt=0;nt<Ae.length;nt++)se(Ae[nt],st);te.projectionMatrix.copy(N.projectionMatrix),te.projectionMatrixInverse.copy(N.projectionMatrixInverse),G===null&&le.isPerspectiveCamera&&(G={camera:le,fov:le.fov,zoom:le.zoom}),de(le,te,st)};function de(le,ze,xe){xe===null?le.matrix.copy(ze.matrixWorld):(le.matrix.copy(xe.matrixWorld),le.matrix.invert(),le.matrix.multiply(ze.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ze.projectionMatrix),le.projectionMatrixInverse.copy(ze.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=To*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return te},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(le){u=le,m!==null&&(m.fixedFoveation=le),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=le)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(te)},this.getCameraTexture=function(le){return v[le]};let ge=null;function We(le,ze){if(p=ze.getViewerPose(h||a),S=ze,p!==null){let xe=p.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let st=!1;xe.length!==te.cameras.length&&(te.cameras.length=0,st=!0);for(let rt=0;rt<xe.length;rt++){let Et=xe[rt],At=null;if(g!==null)At=g.getViewport(Et);else{let Ne=_.getViewSubImage(m,Et);At=Ne.viewport,rt===0&&(e.setRenderTargetTextures(y,Ne.colorTexture,Ne.depthStencilTexture),e.setRenderTarget(y))}let pe=X[rt];pe===void 0&&(pe=new _n,pe.layers.enable(rt),pe.viewport=new Kt,X[rt]=pe),pe.matrix.fromArray(Et.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Et.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(At.x,At.y,At.width,At.height),rt===0&&(te.matrix.copy(pe.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale)),st===!0&&te.cameras.push(pe)}let Ae=s.enabledFeatures;if(Ae&&Ae.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){_=n.getBinding();let rt=_.getDepthInformation(xe[0]);rt&&rt.isValid&&rt.texture&&M.init(rt,s.renderState)}if(Ae&&Ae.includes("camera-access")&&R){e.state.unbindTexture(),_=n.getBinding();for(let rt=0;rt<xe.length;rt++){let Et=xe[rt].camera;if(Et){let At=v[Et];At||(At=new Jr,v[Et]=At);let pe=_.getCameraImage(Et);At.sourceTexture=pe}}}}for(let xe=0;xe<E.length;xe++){let st=w[xe],Ae=E[xe];st!==null&&Ae!==void 0&&Ae.update(st,ze,h||a)}ge&&ge(le,ze),ze.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ze}),S=null}let tt=new Kf;tt.setAnimationLoop(We),this.setAnimationLoop=function(le){ge=le},this.dispose=function(){}}},E_=new Bt,od=new pt;od.set(-1,0,0,0,1,0,0,0,1);function w_(i,e){function t(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function n(M,v){v.color.getRGB(M.fogColor.value,_h(i)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function s(M,v,l,P,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(M,v):v.isMeshLambertMaterial?(r(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(M,v),_(M,v)):v.isMeshPhongMaterial?(r(M,v),p(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(M,v),m(M,v),v.isMeshPhysicalMaterial&&g(M,v,y)):v.isMeshMatcapMaterial?(r(M,v),S(M,v)):v.isMeshDepthMaterial?r(M,v):v.isMeshDistanceMaterial?(r(M,v),R(M,v)):v.isMeshNormalMaterial?r(M,v):v.isLineBasicMaterial?(a(M,v),v.isLineDashedMaterial&&o(M,v)):v.isPointsMaterial?u(M,v,l,P):v.isSpriteMaterial?h(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,t(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===Mn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,t(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===Mn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,t(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,t(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);let l=e.get(v),P=l.envMap,y=l.envMapRotation;P&&(M.envMap.value=P,M.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(y)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(od),M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,M.aoMapTransform))}function a(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform))}function o(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function u(M,v,l,P){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*l,M.scale.value=P*.5,v.map&&(M.map.value=v.map,t(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function h(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function _(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function m(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function g(M,v,l){M.ior.value=v.ior,v.diffuseRoughness>0&&(M.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===Mn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.retroreflectivity>0&&(M.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=l.texture,M.transmissionSamplerSize.value.set(l.width,l.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,M.specularIntensityMapTransform))}function S(M,v){v.matcap&&(M.matcap.value=v.matcap)}function R(M,v){let l=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(l.matrixWorld),M.nearDistance.value=l.shadow.camera.near,M.farDistance.value=l.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function T_(i,e,t,n){let s={},r={};function a(l,P){let y=P.program;n.uniformBlockBinding(l,y,s[l.id])}function o(l,P){let y=s[l.id];y===void 0&&(S(l),y=u(l),s[l.id]=y,l.addEventListener("dispose",M));let E=P.program;n.updateUBOMapping(l,E);let w=e.render.frame;r[l.id]!==w&&(h(l),r[l.id]=w)}function u(l){let P=i.createBuffer(),y=l.__size,E=l.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,y,E),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function h(l){let P=s[l.id],y=l.uniforms,E=l.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let w=0,x=y.length;w<x;w++){let C=y[w];if(Array.isArray(C))for(let G=0,N=C.length;G<N;G++)p(C[G],w,G,E);else p(C,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(l,P,y,E){if(m(l,P,y,E)===!0){let w=l.__offset,x=l.value;if(Array.isArray(x)){let C=0;for(let G=0;G<x.length;G++){let N=x[G],O=R(N,!0);_(N,l.__data,C),C+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else _(x,l.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,l.__data)}}function _(l,P,y){typeof l=="number"||typeof l=="boolean"?P[y]=l:l.isMatrix3?(P[y]=l.elements[0],P[y+1]=l.elements[1],P[y+2]=l.elements[2],P[y+3]=0,P[y+4]=l.elements[3],P[y+5]=l.elements[4],P[y+6]=l.elements[5],P[y+7]=0,P[y+8]=l.elements[6],P[y+9]=l.elements[7],P[y+10]=l.elements[8],P[y+11]=0):ArrayBuffer.isView(l)?P.set(l.subarray(0,P.length-y),y):l.toArray(P,y)}function m(l,P,y,E){let w=l.value,x=P+"_"+y;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let C=E[x],G=!1;for(let N=0;N<w.length;N++)g(w[N],C,N)===!0&&(G=!0);return G}return g(w,E,x)}function g(l,P,y){if(P[y]===void 0)return typeof l=="number"||typeof l=="boolean"?P[y]=l:ArrayBuffer.isView(l)?P[y]=l.slice():P[y]=l.clone(),!0;{let E=P[y];if(typeof l=="number"||typeof l=="boolean"){if(E!==l)return P[y]=l,!0}else{if(ArrayBuffer.isView(l))return!0;if(E.equals(l)===!1)return E.copy(l),!0}}return!1}function S(l){let P=l.uniforms,y=0,E=16;for(let x=0,C=P.length;x<C;x++){let G=Array.isArray(P[x])?P[x]:[P[x]];for(let N=0,O=G.length;N<O;N++){let X=G[N],te=Array.isArray(X.value)?X.value:[X.value],B=Array.isArray(P[x])||Array.isArray(X.value),K=y;for(let Q=0,ve=te.length;Q<ve;Q++){let se=te[Q],de=R(se,B),ge=y%E,We=ge%de.boundary,tt=ge+We;y+=We,tt!==0&&E-tt<de.storage&&(y+=E-tt),Q===0&&(K=y),y+=de.storage}let ae=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new ae((y-K)/Float32Array.BYTES_PER_ELEMENT),X.__offset=K}}let w=y%E;return w>0&&(y+=E-w),l.__size=y,l.__cache={},this}function R(l,P){let y={boundary:0,storage:0};return typeof l=="number"||typeof l=="boolean"?(y.boundary=4,y.storage=4):l.isVector2?(y.boundary=8,y.storage=8):l.isVector3||l.isColor?(y.boundary=16,y.storage=12):l.isVector4?(y.boundary=16,y.storage=16):l.isMatrix3?(y.boundary=16,y.storage=48):l.isMatrix4?(y.boundary=16,y.storage=64):l.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(l)?(y.boundary=16,y.storage=l.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",l),P===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function M(l){let P=l.target;P.removeEventListener("dispose",M),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function v(){for(let l in s)i.deleteBuffer(s[l]);s={},r={}}return{bind:a,update:o,dispose:v}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ei=null;function R_(){return Ei===null&&(Ei=new Xr(A_,16,16,ss,hi),Ei.name="DFG_LUT",Ei.minFilter=Pn,Ei.magFilter=Pn,Ei.wrapS=_i,Ei.wrapT=_i,Ei.generateMipmaps=!1,Ei.needsUpdate=!0),Ei}var Gl=class{constructor(e={}){let{canvas:t=xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:m=!1,outputBufferType:g=On}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let R=g,M=new Set([ll,ol,al]),v=new Set([On,ci,lr,Ss,il,sl]),l=new Uint32Array(4),P=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},E=null,w=null,x=[],C=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,O=!1,X=null,te=null,B=null,K=null;this._outputColorSpace=Tn;let ae=0,Q=0,ve=null,se=-1,de=null,ge=new Kt,We=new Kt,tt=null,le=new mt(0),ze=0,xe=t.width,st=t.height,Ae=1,nt=null,Ht=null,rt=new Kt(0,0,xe,st),Et=new Kt(0,0,xe,st),At=!1,pe=new Qi,Ne=new Lo,De=!1,Ce=!1,_e=new Bt,ht=new H,oe=new Kt,yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Mt=!1;function Pt(){return ve===null?Ae:1}let z=n;function Jt(T,F){return t.getContext(T,F)}let St,gt,Ie,Yt,je,at,L,b,q,ye,me,Pe,Oe,ce,fe,Ue,D,ee,re,Se,Ee,be,Ze;try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:_};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",it,!1),t.addEventListener("webglcontextrestored",vt,!1),t.addEventListener("webglcontextcreationerror",ke,!1),z===null){let F="webgl2";if(z=Jt(F,T),z===null)throw Jt(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(T){throw t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),dt("WebGLRenderer: "+T.message),T}function Ve(){St=new zg(z),St.init(),Ee=new M_(z,St),gt=new Rg(z,St,e,Ee),Ie=new v_(z,St),gt.reversedDepthBuffer&&m&&Ie.buffers.depth.setReversed(!0),te=z.createFramebuffer(),B=z.createFramebuffer(),K=z.createFramebuffer(),Yt=new Hg(z),je=new r_,at=new y_(z,St,Ie,je,gt,Ee,Yt),L=new Bg(N),b=new Wp(z),be=new Tg(z,b),q=new kg(z,b,Yt,be),ye=new Wg(z,q,b,be,Yt),ee=new Vg(z,gt,at),fe=new Cg(je),me=new s_(N,L,St,gt,be,fe),Pe=new w_(N,je),Oe=new o_,ce=new d_(St),D=new wg(N,L,Ie,ye,S,u),Ue=new __(N,ye,gt),Ze=new T_(z,Yt,gt,Ie),re=new Ag(z,St,Yt),Se=new Gg(z,St,Yt),Yt.programs=me.programs,N.capabilities=gt,N.extensions=St,N.properties=je,N.renderLists=Oe,N.shadowMap=Ue,N.state=Ie,N.info=Yt}R!==On&&(G=new qg(R,t.width,t.height,o,s,r));let Me=new Ph(N,z);this.xr=Me,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let T=St.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=St.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(T){T!==void 0&&(Ae=T,this.setSize(xe,st,!1))},this.getSize=function(T){return T.set(xe,st)},this.setSize=function(T,F,V=!0){if(Me.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=T,st=F,t.width=Math.floor(T*Ae),t.height=Math.floor(F*Ae),V===!0&&(t.style.width=T+"px",t.style.height=F+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(xe*Ae,st*Ae).floor()},this.setDrawingBufferSize=function(T,F,V){xe=T,st=F,Ae=V,t.width=Math.floor(T*V),t.height=Math.floor(F*V),this.setViewport(0,0,T,F)},this.setEffects=function(T){if(R===On){dt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let F=0;F<T.length;F++)if(T[F].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(ge)},this.getViewport=function(T){return T.copy(rt)},this.setViewport=function(T,F,V,Y){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,F,V,Y),Ie.viewport(ge.copy(rt).multiplyScalar(Pt()).round())},this.getScissor=function(T){return T.copy(Et)},this.setScissor=function(T,F,V,Y){T.isVector4?Et.set(T.x,T.y,T.z,T.w):Et.set(T,F,V,Y),Ie.scissor(We.copy(Et).multiplyScalar(Pt()).round())},this.getScissorTest=function(){return At},this.setScissorTest=function(T){Ie.setScissorTest(At=T)},this.setOpaqueSort=function(T){nt=T},this.setTransparentSort=function(T){Ht=T},this.getClearColor=function(T){return T.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(T=!0,F=!0,V=!0){let Y=0;if(T){let J=!1;if(ve!==null){let Le=ve.texture.format;J=M.has(Le)}if(J){let Le=ve.texture.type,qe=v.has(Le),Fe=D.getClearColor(),Ge=D.getClearAlpha(),$e=Fe.r,ut=Fe.g,bt=Fe.b;qe?(l[0]=$e,l[1]=ut,l[2]=bt,l[3]=Ge,z.clearBufferuiv(z.COLOR,0,l)):(P[0]=$e,P[1]=ut,P[2]=bt,P[3]=Ge,z.clearBufferiv(z.COLOR,0,P))}else Y|=z.COLOR_BUFFER_BIT}F&&(Y|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(Y|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Y!==0&&z.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),X=T},this.dispose=function(){t.removeEventListener("webglcontextlost",it,!1),t.removeEventListener("webglcontextrestored",vt,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),D.dispose(),Oe.dispose(),ce.dispose(),at.dispose(),je.dispose(),L.dispose(),ye.dispose(),q.dispose(),be.dispose(),Ze.dispose(),me.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",gn),Me.removeEventListener("sessionend",ws),fi.stop()};function it(T){T.preventDefault(),mh("WebGLRenderer: Context Lost."),O=!0}function vt(){mh("WebGLRenderer: Context Restored."),O=!1;let T=Yt.autoReset,F=Ue.enabled,V=Ue.autoUpdate,Y=Ue.needsUpdate,J=Ue.type;Ve(),Yt.autoReset=T,Ue.enabled=F,Ue.autoUpdate=V,Ue.needsUpdate=Y,Ue.type=J}function ke(T){dt("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ot(T){let F=T.target;F.removeEventListener("dispose",ot),Qt(F)}function Qt(T){hn(T),je.remove(T)}function hn(T){let F=je.get(T).programs;F!==void 0&&(F.forEach(function(V){me.releaseProgram(V)}),T.isShaderMaterial&&me.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,V,Y,J,Le){F===null&&(F=yt);let qe=J.isMesh&&J.matrixWorld.determinantAffine()<0,Fe=Yl(T,F,V,Y,J);Ie.setMaterial(Y,qe);let Ge=V.index,$e=1;if(Y.wireframe===!0){if(Ge=q.getWireframeAttribute(V),Ge===void 0)return;$e=2}let ut=V.drawRange,bt=V.attributes.position,he=ut.start*$e,xt=(ut.start+ut.count)*$e;Le!==null&&(he=Math.max(he,Le.start*$e),xt=Math.min(xt,(Le.start+Le.count)*$e)),Ge!==null?(he=Math.max(he,0),xt=Math.min(xt,Ge.count)):bt!=null&&(he=Math.max(he,0),xt=Math.min(xt,bt.count));let Zt=xt-he;if(Zt<0||Zt===1/0)return;be.setup(J,Y,Fe,V,Ge);let zt,Nt=re;if(Ge!==null&&(zt=b.get(Ge),Nt=Se,Nt.setIndex(zt)),J.isMesh)Y.wireframe===!0?(Ie.setLineWidth(Y.wireframeLinewidth*Pt()),Nt.setMode(z.LINES)):Nt.setMode(z.TRIANGLES);else if(J.isLine){let Vt=Y.linewidth;Vt===void 0&&(Vt=1),Ie.setLineWidth(Vt*Pt()),J.isLineSegments?Nt.setMode(z.LINES):J.isLineLoop?Nt.setMode(z.LINE_LOOP):Nt.setMode(z.LINE_STRIP)}else J.isPoints?Nt.setMode(z.POINTS):J.isSprite&&Nt.setMode(z.TRIANGLES);if(J.isBatchedMesh)if(St.get("WEBGL_multi_draw"))Nt.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let Vt=J._multiDrawStarts,Xe=J._multiDrawCounts,sn=J._multiDrawCount,Ft=Ge?b.get(Ge).bytesPerElement:1,un=je.get(Y).currentProgram.getUniforms();for(let Lt=0;Lt<sn;Lt++)un.setValue(z,"_gl_DrawID",Lt),Nt.render(Vt[Lt]/Ft,Xe[Lt])}else if(J.isInstancedMesh)Nt.renderInstances(he,Zt,J.count);else if(V.isInstancedBufferGeometry){let Vt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Xe=Math.min(V.instanceCount,Vt);Nt.renderInstances(he,Zt,Xe)}else Nt.render(he,Zt)};function ki(T,F,V,Y){X!==null&&T.isNodeMaterial&&X.setObject(Y,T),De===!0&&fe.setState(T,V,!1),T.transparent===!0&&T.side===Fn&&T.forceSinglePass===!1?(T.side=Mn,T.needsUpdate=!0,Ti(T,F,Y),T.side=is,T.needsUpdate=!0,Ti(T,F,Y),T.side=Fn):Ti(T,F,Y)}this.compile=function(T,F,V=null){V===null&&(V=T),X!==null&&X.renderStart(T,F,V),w=ce.get(V),w.init(F),C.push(w),V.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),T!==V&&T.traverseVisible(function(J){J.isLight&&J.layers.test(F.layers)&&(w.pushLight(J),J.castShadow&&w.pushShadow(J))}),w.setupLights(),X!==null&&X.updateLights(w.state.lightsArray),Ce=this.localClippingEnabled,De=fe.init(this.clippingPlanes,Ce),De===!0&&fe.setGlobalState(this.clippingPlanes,F),X!==null&&Ue.render(w.state.shadowsArray,V,F);let Y=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Le=J.material;if(Le)if(Array.isArray(Le))for(let qe=0;qe<Le.length;qe++){let Fe=Le[qe];ki(Fe,V,F,J),Y.add(Fe)}else ki(Le,V,F,J),Y.add(Le)}),w=C.pop(),X!==null&&X.renderEnd(),Y},this.compileAsync=function(T,F,V=null){let Y=this.compile(T,F,V);return new Promise(J=>{function Le(){if(Y.forEach(function(qe){let Ge=je.get(qe).currentProgram;(Ge===void 0||Ge.isReady())&&Y.delete(qe)}),Y.size===0){J(T);return}setTimeout(Le,10)}St.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let rs=null;function ql(T){rs&&rs(T)}function gn(){fi.stop()}function ws(){fi.start()}let fi=new Kf;fi.setAnimationLoop(ql),typeof self<"u"&&fi.setContext(self),this.setAnimationLoop=function(T){rs=T,Me.setAnimationLoop(T),T===null?fi.stop():fi.start()},Me.addEventListener("sessionstart",gn),Me.addEventListener("sessionend",ws),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){dt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;X!==null&&X.renderStart(T,F);let V=Me.enabled===!0&&Me.isPresenting===!0,Y=G!==null&&(ve===null||V)&&G.begin(N,ve);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(F),F=Me.getCamera()),T.isScene===!0&&T.onBeforeRender(N,T,F,ve),w=ce.get(T,C.length),w.init(F),w.state.textureUnits=at.getTextureUnits(),C.push(w),_e.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Ne.setFromArrayCamera(F):pe.setFromProjectionMatrix(_e,Jn,F.reversedDepth),Ce=this.localClippingEnabled,De=fe.init(this.clippingPlanes,Ce),E=Oe.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,Me.enabled===!0&&Me.isPresenting===!0){let qe=N.xr.getDepthSensingMesh();qe!==null&&as(qe,F,-1/0,N.sortObjects)}as(T,F,0,N.sortObjects),E.finish(),X!==null&&X.updateLights(w.state.lightsArray),N.sortObjects===!0&&E.sort(nt,Ht),Mt=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,Mt&&D.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),De===!0&&fe.beginShadows();let J=w.state.shadowsArray;if(Ue.render(J,T,F),De===!0&&fe.endShadows(),(Y&&G.hasRenderPass())===!1){let qe=E.opaque,Fe=E.transmissive;if(w.setupLights(),F.isArrayCamera){let Ge=F.cameras;if(Fe.length>0)for(let $e=0,ut=Ge.length;$e<ut;$e++){let bt=Ge[$e];Ra(qe,Fe,T,bt)}Mt&&D.render(T);for(let $e=0,ut=Ge.length;$e<ut;$e++){let bt=Ge[$e];Aa(E,T,bt,bt.viewport)}}else Fe.length>0&&Ra(qe,Fe,T,F),Mt&&D.render(T),Aa(E,T,F)}ve!==null&&Q===0&&(at.updateMultisampleRenderTarget(ve),at.updateRenderTargetMipmap(ve)),Y&&G.end(N),T.isScene===!0&&T.onAfterRender(N,T,F),be.resetDefaultState(),se=-1,de=null,C.pop(),C.length>0?(w=C[C.length-1],at.setTextureUnits(w.state.textureUnits),De===!0&&fe.setGlobalState(N.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,X!==null&&X.renderEnd()};function as(T,F,V,Y){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let qe=F.isArrayCamera?Ne:pe;if(!T.frustumCulled||T.intersectsFrustum(qe)){Y&&oe.setFromMatrixPosition(T.matrixWorld).applyMatrix4(_e);let Fe=ye.update(T),Ge=T.material;Ge.visible&&E.push(T,Fe,Ge,V,oe.z,null,F)}}else if(T.isMesh||T.isLine||T.isPoints){let qe=F.isArrayCamera?Ne:pe;if(!T.frustumCulled||T.intersectsFrustum(qe)){let Fe=ye.update(T),Ge=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),oe.copy(T.boundingSphere.center)):(Fe.boundingSphere===null&&Fe.computeBoundingSphere(),oe.copy(Fe.boundingSphere.center)),oe.applyMatrix4(T.matrixWorld).applyMatrix4(_e)),Array.isArray(Ge)){let $e=Fe.groups;for(let ut=0,bt=$e.length;ut<bt;ut++){let he=$e[ut],xt=Ge[he.materialIndex];xt&&xt.visible&&E.push(T,Fe,xt,V,oe.z,he,F)}}else Ge.visible&&E.push(T,Fe,Ge,V,oe.z,null,F)}}}let Le=T.children;for(let qe=0,Fe=Le.length;qe<Fe;qe++)as(Le[qe],F,V,Y)}function Aa(T,F,V,Y){let{opaque:J,transmissive:Le,transparent:qe}=T;w.setupLightsView(V),De===!0&&fe.setGlobalState(N.clippingPlanes,V),Y&&Ie.viewport(ge.copy(Y)),J.length>0&&os(J,F,V),Le.length>0&&os(Le,F,V),qe.length>0&&os(qe,F,V),Ie.buffers.depth.setTest(!0),Ie.buffers.depth.setMask(!0),Ie.buffers.color.setMask(!0),Ie.setPolygonOffset(!1)}function Ra(T,F,V,Y){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[Y.id]===void 0){let he=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[Y.id]=new Dn(1,1,{generateMipmaps:!0,type:he?hi:On,minFilter:Oi,samples:Math.max(4,gt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:It.workingColorSpace})}let Le=w.state.transmissionRenderTarget[Y.id],qe=Y.viewport||ge;Le.setSize(qe.z*N.transmissionResolutionScale,qe.w*N.transmissionResolutionScale);let Fe=N.getRenderTarget(),Ge=N.getActiveCubeFace(),$e=N.getActiveMipmapLevel();N.setRenderTarget(Le),N.getClearColor(le),ze=N.getClearAlpha(),ze<1&&N.setClearColor(16777215,.5),N.clear(),Mt&&D.render(V);let ut=N.toneMapping;N.toneMapping=bi;let bt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),w.setupLightsView(Y),De===!0&&fe.setGlobalState(N.clippingPlanes,Y),os(T,V,Y),at.updateMultisampleRenderTarget(Le),at.updateRenderTargetMipmap(Le),St.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let xt=0,Zt=F.length;xt<Zt;xt++){let zt=F[xt],{object:Nt,geometry:Vt,material:Xe,group:sn}=zt;if(Xe.side===Fn&&Nt.layers.test(Y.layers)){let Ft=Xe.side;Xe.side=Mn,Xe.needsUpdate=!0,Ts(Nt,V,Y,Vt,Xe,sn),Xe.side=Ft,Xe.needsUpdate=!0,he=!0}}he===!0&&(at.updateMultisampleRenderTarget(Le),at.updateRenderTargetMipmap(Le))}N.setRenderTarget(Fe,Ge,$e),N.setClearColor(le,ze),bt!==void 0&&(Y.viewport=bt),N.toneMapping=ut}function os(T,F,V){let Y=F.isScene===!0?F.overrideMaterial:null;for(let J=0,Le=T.length;J<Le;J++){let qe=T[J],{object:Fe,geometry:Ge,group:$e}=qe,ut=qe.material;ut.allowOverride===!0&&Y!==null&&(ut=Y),Fe.layers.test(V.layers)&&Ts(Fe,F,V,Ge,ut,$e)}}function Ts(T,F,V,Y,J,Le){X!==null&&J.isNodeMaterial&&X.setObject(T,J),T.onBeforeRender(N,F,V,Y,J,Le),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(N,F,V,Y,T,Le),J.transparent===!0&&J.side===Fn&&J.forceSinglePass===!1?(J.side=Mn,J.needsUpdate=!0,N.renderBufferDirect(V,F,Y,J,T,Le),J.side=is,J.needsUpdate=!0,N.renderBufferDirect(V,F,Y,J,T,Le),J.side=Fn):N.renderBufferDirect(V,F,Y,J,T,Le),T.onAfterRender(N,F,V,Y,J,Le)}function Ca(T){let F=0;for(let V of T)V.texture!==null&&F++;return F}function Ti(T,F,V){F.isScene!==!0&&(F=yt);let Y=je.get(T),J=w.state.lights,Le=w.state.shadowsArray,qe=J.state.version,Fe=me.getParameters(T,J.state,Le,F,V,w.state.lightProbeGridArray),Ge=me.getProgramCacheKey(Fe),$e=Y.programs;Y.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?F.environment:null,Y.fog=F.fog;let ut=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Y.envMap=L.get(T.envMap||Y.environment,ut),Y.envMapRotation=Y.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,$e===void 0&&(T.addEventListener("dispose",ot),$e=new Map,Y.programs=$e,Y.programVariants=new Map);let bt=$e.get(Ge);if(bt!==void 0){if(Y.currentProgram===bt&&Y.lightsStateVersion===qe)return Rs(T,Fe),bt}else Fe.uniforms=me.getUniforms(T),X!==null&&T.isNodeMaterial&&X.build(T,V,Fe),T.onBeforeCompile(Fe,N),bt=me.acquireProgram(Fe,Ge),$e.set(Ge,bt),Y.uniforms=Fe.uniforms;let he=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(he.clippingPlanes=fe.uniform),Rs(T,Fe),Y.needsLights=pr(T),Y.lightsStateVersion=qe,Y.needsLights&&(he.ambientLightColor.value=J.state.ambient,he.lightProbe.value=J.state.probe,he.sunLights.value=J.state.sun,he.sunLightShadows.value=J.state.sunShadow,he.directionalLights.value=J.state.directional,he.directionalLightShadows.value=J.state.directionalShadow,he.spotLights.value=J.state.spot,he.spotLightShadows.value=J.state.spotShadow,he.rectAreaLights.value=J.state.rectArea,he.ltc_1.value=J.state.rectAreaLTC1,he.ltc_2.value=J.state.rectAreaLTC2,he.pointLights.value=J.state.point,he.pointLightShadows.value=J.state.pointShadow,he.hemisphereLights.value=J.state.hemi,he.sunShadowMatrix.value=J.state.sunShadowMatrix,he.sunShadowCascade.value=J.state.sunShadowCascade,he.directionalShadowMatrix.value=J.state.directionalShadowMatrix,he.spotLightMatrix.value=J.state.spotLightMatrix,he.spotLightMap.value=J.state.spotLightMap,he.pointShadowMatrix.value=J.state.pointShadowMatrix),Y.numLightProbeGrids=Ca(w.state.lightProbeGridArray),Y.currentProgram=bt,Y.uniformsList=null,bt}function Ia(T,F,V,Y,J){let Le=je.get(T),qe=Le.currentProgram.id+","+Y+","+J,Fe=Le.programVariants.get(qe);return Fe===void 0?(Fe=Ti(T,F,V),Le.programVariants.set(qe,Fe)):(Le.currentProgram=Fe,Le.uniformsList=null,Le.outputColorSpace=Y,Le.toneMapping=J),Fe}function As(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=hr.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function Rs(T,F){let V=je.get(T);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Yl(T,F,V,Y,J){F.isScene!==!0&&(F=yt),at.resetTextureUnits();let Le=F.fog,qe=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial?F.environment:null,Fe=ve===null?N.outputColorSpace:ve.isXRRenderTarget===!0?ve.texture.colorSpace:It.workingColorSpace,Ge=Y.isMeshStandardMaterial||Y.isMeshLambertMaterial&&!Y.envMap||Y.isMeshPhongMaterial&&!Y.envMap,$e=L.get(Y.envMap||qe,Ge),ut=Y.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,bt=!!V.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),he=!!V.morphAttributes.position,xt=!!V.morphAttributes.normal,Zt=!!V.morphAttributes.color,zt=bi;Y.toneMapped&&(ve===null||ve.isXRRenderTarget===!0)&&(zt=N.toneMapping);let Nt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Vt=Nt!==void 0?Nt.length:0,Xe=je.get(Y),sn=w.state.lights;if(De===!0&&(Ce===!0||T!==de)){let Xt=T===de&&Y.id===se;fe.setState(Y,T,Xt)}let Ft=!1,un=!1;Y.version===Xe.__version?Xe.needsLights&&Xe.lightsStateVersion!==sn.state.version||J.isBatchedMesh&&Xe.batching===!1||!J.isBatchedMesh&&Xe.batching===!0||J.isBatchedMesh&&Xe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Xe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Xe.instancing===!1||!J.isInstancedMesh&&Xe.instancing===!0||J.isSkinnedMesh&&Xe.skinning===!1||!J.isSkinnedMesh&&Xe.skinning===!0||J.isInstancedMesh&&Xe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Xe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Xe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Xe.instancingMorph===!1&&J.morphTexture!==null||Xe.envMap!==$e||Y.fog===!0&&Xe.fog!==Le||Xe.numClippingPlanes!==void 0&&(Xe.numClippingPlanes!==fe.numPlanes||Xe.numIntersection!==fe.numIntersection)||Xe.vertexAlphas!==ut||Xe.vertexTangents!==bt||Xe.morphTargets!==he||Xe.morphNormals!==xt||Xe.morphColors!==Zt||Xe.morphTargetsCount!==Vt||Xe.numLightProbeGrids!==Ca(w.state.lightProbeGridArray)?Ft=!0:(Xe.outputColorSpace!==Fe||Xe.toneMapping!==zt)&&(un=!0):(Ft=!0,Xe.__version=Y.version);let Lt=Xe.currentProgram;(Ft===!0||un===!0)&&(Lt=un===!0?Ia(Y,F,J,Fe,zt):Ti(Y,F,J),X&&Y.isNodeMaterial&&X.onUpdateProgram(Y,Lt,Xe));let Nn=!1,di=!1,Xn=!1,Ct=Lt.getUniforms(),an=Xe.uniforms;if(Ie.useProgram(Lt.program)&&(Nn=!0,di=!0,Xn=!0),Y.id!==se&&(se=Y.id,di=!0),Nn||de!==T){Ie.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ct.setValue(z,"projectionMatrix",T.projectionMatrix),Ct.setValue(z,"viewMatrix",T.matrixWorldInverse);let tn=Ct.map.cameraPosition;tn!==void 0&&tn.setValue(z,ht.setFromMatrixPosition(T.matrixWorld)),gt.logarithmicDepthBuffer&&Ct.setValue(z,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ct.setValue(z,"isOrthographic",T.isOrthographicCamera===!0),de!==T&&(de=T,di=!0,Xn=!0)}if(Xe.needsLights&&(sn.state.sunShadowMap.length>0&&Ct.setValue(z,"sunShadowMap",sn.state.sunShadowMap,at),sn.state.directionalShadowMap.length>0&&Ct.setValue(z,"directionalShadowMap",sn.state.directionalShadowMap,at),sn.state.spotShadowMap.length>0&&Ct.setValue(z,"spotShadowMap",sn.state.spotShadowMap,at),sn.state.pointShadowMap.length>0&&Ct.setValue(z,"pointShadowMap",sn.state.pointShadowMap,at)),J.isSkinnedMesh){Ct.setOptional(z,J,"bindMatrix"),Ct.setOptional(z,J,"bindMatrixInverse");let Xt=J.skeleton;Xt&&(Xt.boneTexture===null&&Xt.computeBoneTexture(),Ct.setValue(z,"boneTexture",Xt.boneTexture,at))}J.isBatchedMesh&&(Ct.setOptional(z,J,"batchingTexture"),Ct.setValue(z,"batchingTexture",J._matricesTexture,at),Ct.setOptional(z,J,"batchingIdTexture"),Ct.setValue(z,"batchingIdTexture",J._indirectTexture,at),Ct.setOptional(z,J,"batchingColorTexture"),J._colorsTexture!==null&&Ct.setValue(z,"batchingColorTexture",J._colorsTexture,at));let xn=V.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&ee.update(J,V,Lt),(di||Xe.receiveShadow!==J.receiveShadow)&&(Xe.receiveShadow=J.receiveShadow,Ct.setValue(z,"receiveShadow",J.receiveShadow)),(Y.isMeshStandardMaterial||Y.isMeshLambertMaterial||Y.isMeshPhongMaterial)&&Y.envMap===null&&F.environment!==null&&(an.envMapIntensity.value=F.environmentIntensity),an.dfgLUT!==void 0&&(an.dfgLUT.value=R_()),di){if(Ct.setValue(z,"toneMappingExposure",N.toneMappingExposure),Xe.needsLights&&Pa(an,Xn),Le&&Y.fog===!0&&Pe.refreshFogUniforms(an,Le),Pe.refreshMaterialUniforms(an,Y,Ae,st,w.state.transmissionRenderTarget[T.id]),Xe.needsLights&&Xe.numLightProbeGrids>0){let Xt=y,tn=0;for(let ct of w.state.lightProbeGridArray)ct.texture!==null&&(Xt.textures[tn]=ct.texture,Xt.min[tn]=ct.boundingBox.min,Xt.max[tn]=ct.boundingBox.max,Xt.resolution[tn]=ct.resolution,tn++);for(let ct in Xt)Xt[ct].length=tn;an.probesSH.value=Xt.textures,an.probesMin.value=Xt.min,an.probesMax.value=Xt.max,an.probesResolution.value=Xt.resolution}hr.upload(z,As(Xe),an,at)}if(Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(hr.upload(z,As(Xe),an,at),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ct.setValue(z,"center",J.center),Ct.setValue(z,"modelViewMatrix",J.modelViewMatrix),Ct.setValue(z,"normalMatrix",J.normalMatrix),Ct.setValue(z,"modelMatrix",J.matrixWorld),Y.uniformsGroups!==void 0){let Xt=Y.uniformsGroups;for(let tn=0,ct=Xt.length;tn<ct;tn++){let wt=Xt[tn];Ze.update(wt,Lt),Ze.bind(wt,Lt)}}return Lt}function Pa(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.sunLights.needsUpdate=F,T.sunLightShadows.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function pr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ve},this.setRenderTargetTextures=function(T,F,V){let Y=je.get(T);Y.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Y.__autoAllocateDepthBuffer===!1&&(Y.__useRenderToTexture=!1),je.get(T.texture).__webglTexture=F,je.get(T.depthTexture).__webglTexture=Y.__autoAllocateDepthBuffer?void 0:V,Y.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,F){let V=je.get(T);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,V=0){ve=T,ae=F,Q=V;let Y=null,J=!1,Le=!1;if(T){let Fe=je.get(T);if(Fe.__useDefaultFramebuffer!==void 0){Ie.bindFramebuffer(z.FRAMEBUFFER,Fe.__webglFramebuffer),ge.copy(T.viewport),We.copy(T.scissor),tt=T.scissorTest,Ie.viewport(ge),Ie.scissor(We),Ie.setScissorTest(tt),se=-1;return}else if(Fe.__webglFramebuffer===void 0)at.setupRenderTarget(T);else if(Fe.__hasExternalTextures)at.rebindTextures(T,je.get(T.texture).__webglTexture,je.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let ut=T.depthTexture;if(Fe.__boundDepthTexture!==ut){if(ut!==null&&je.has(ut)&&(T.width!==ut.image.width||T.height!==ut.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");at.setupDepthRenderbuffer(T)}}let Ge=T.texture;(Ge.isData3DTexture||Ge.isDataArrayTexture||Ge.isCompressedArrayTexture)&&(Le=!0);let $e=je.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray($e[F])?Y=$e[F][V]:Y=$e[F],J=!0):T.samples>0&&at.useMultisampledRTT(T)===!1?Y=je.get(T).__webglMultisampledFramebuffer:Array.isArray($e)?Y=$e[V]:Y=$e,ge.copy(T.viewport),We.copy(T.scissor),tt=T.scissorTest}else ge.copy(rt).multiplyScalar(Ae).floor(),We.copy(Et).multiplyScalar(Ae).floor(),tt=At;if(V!==0&&(Y=te),Ie.bindFramebuffer(z.FRAMEBUFFER,Y)&&Ie.drawBuffers(T,Y),Ie.viewport(ge),Ie.scissor(We),Ie.setScissorTest(tt),J){let Fe=je.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+F,Fe.__webglTexture,V)}else if(Le){let Fe=F;for(let Ge=0;Ge<T.textures.length;Ge++){let $e=je.get(T.textures[Ge]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Ge,$e.__webglTexture,V,Fe)}}else if(T!==null&&V!==0){let Fe=je.get(T.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Fe.__webglTexture,V)}se=-1};function Rn(T){let F=je.get(T);return(F.__readFormat!==T.format||F.__readType!==T.type)&&(F.__readFormat=T.format,F.__readType=T.type,F.__formatReadable=gt.textureFormatReadable(T.format),F.__typeReadable=gt.textureTypeReadable(T.type)),F}this.readRenderTargetPixels=function(T,F,V,Y,J,Le,qe,Fe=0){if(!(T&&T.isWebGLRenderTarget)){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge){Ie.bindFramebuffer(z.FRAMEBUFFER,Ge);try{let $e=T.textures[Fe],ut=$e.format,bt=$e.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe);let he=Rn($e);if(he.__formatReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){dt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-Y&&V>=0&&V<=T.height-J&&z.readPixels(F,V,Y,J,Ee.convert(ut),Ee.convert(bt),Le)}finally{let $e=ve!==null?je.get(ve).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(T,F,V,Y,J,Le,qe,Fe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=je.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&qe!==void 0&&(Ge=Ge[qe],Array.isArray(Ge)&&(Ge=Ge[0])),Ge)if(F>=0&&F<=T.width-Y&&V>=0&&V<=T.height-J){Ie.bindFramebuffer(z.FRAMEBUFFER,Ge);let $e=T.textures[Fe],ut=$e.format,bt=$e.type;T.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Fe);let he=Rn($e);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.bufferData(z.PIXEL_PACK_BUFFER,Le.byteLength,z.STREAM_READ),z.readPixels(F,V,Y,J,Ee.convert(ut),Ee.convert(bt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Zt=ve!==null?je.get(ve).__webglFramebuffer:null;Ie.bindFramebuffer(z.FRAMEBUFFER,Zt);let zt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await vf(z,zt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,xt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Le),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(xt),z.deleteSync(zt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,F=null,V=0){let Y=Math.pow(2,-V),J=Math.floor(T.image.width*Y),Le=Math.floor(T.image.height*Y),qe=F!==null?F.x:0,Fe=F!==null?F.y:0;at.setTexture2D(T,0),z.copyTexSubImage2D(z.TEXTURE_2D,V,0,0,qe,Fe,J,Le),Ie.unbindTexture()},this.copyTextureToTexture=function(T,F,V=null,Y=null,J=0,Le=0){let qe,Fe,Ge,$e,ut,bt,he,xt,Zt,zt=T.isCompressedTexture?T.mipmaps[Le]:T.image;if(V!==null)qe=V.max.x-V.min.x,Fe=V.max.y-V.min.y,Ge=V.isBox3?V.max.z-V.min.z:1,$e=V.min.x,ut=V.min.y,bt=V.isBox3?V.min.z:0;else{let Ct=Math.pow(2,-J);qe=Math.floor(zt.width*Ct),Fe=Math.floor(zt.height*Ct),T.isDataArrayTexture?Ge=zt.depth:T.isData3DTexture?Ge=Math.floor(zt.depth*Ct):Ge=1,$e=0,ut=0,bt=0}Y!==null?(he=Y.x,xt=Y.y,Zt=Y.z):(he=0,xt=0,Zt=0);let Nt=Ee.convert(F.format),Vt=Ee.convert(F.type),Xe;F.isData3DTexture?(at.setTexture3D(F,0),Xe=z.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(at.setTexture2DArray(F,0),Xe=z.TEXTURE_2D_ARRAY):(at.setTexture2D(F,0),Xe=z.TEXTURE_2D),Ie.activeTexture(z.TEXTURE0),Ie.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,F.flipY),Ie.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),Ie.pixelStorei(z.UNPACK_ALIGNMENT,F.unpackAlignment);let sn=Ie.getParameter(z.UNPACK_ROW_LENGTH),Ft=Ie.getParameter(z.UNPACK_IMAGE_HEIGHT),un=Ie.getParameter(z.UNPACK_SKIP_PIXELS),Lt=Ie.getParameter(z.UNPACK_SKIP_ROWS),Nn=Ie.getParameter(z.UNPACK_SKIP_IMAGES);Ie.pixelStorei(z.UNPACK_ROW_LENGTH,zt.width),Ie.pixelStorei(z.UNPACK_IMAGE_HEIGHT,zt.height),Ie.pixelStorei(z.UNPACK_SKIP_PIXELS,$e),Ie.pixelStorei(z.UNPACK_SKIP_ROWS,ut),Ie.pixelStorei(z.UNPACK_SKIP_IMAGES,bt);let di=T.isDataArrayTexture||T.isData3DTexture,Xn=F.isDataArrayTexture||F.isData3DTexture;if(T.isDepthTexture){let Ct=je.get(T),an=je.get(F),xn=je.get(Ct.__renderTarget),Xt=je.get(an.__renderTarget);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,xn.__webglFramebuffer),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,Xt.__webglFramebuffer);for(let tn=0;tn<Ge;tn++)di&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(T).__webglTexture,J,bt+tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,je.get(F).__webglTexture,Le,Zt+tn)),z.blitFramebuffer($e,ut,$e+qe,ut+Fe,he,xt,he+qe,xt+Fe,z.DEPTH_BUFFER_BIT,z.NEAREST);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||je.has(T)){let Ct=je.get(T),an=je.get(F);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,B),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,K);for(let xn=0;xn<Ge;xn++)di?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Ct.__webglTexture,J,bt+xn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ct.__webglTexture,J),Xn?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,an.__webglTexture,Le,Zt+xn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,an.__webglTexture,Le),J!==0?z.blitFramebuffer($e,ut,$e+qe,ut+Fe,he,xt,he+qe,xt+Fe,z.COLOR_BUFFER_BIT,z.NEAREST):Xn?z.copyTexSubImage3D(Xe,Le,he,xt,Zt+xn,$e,ut,qe,Fe):z.copyTexSubImage2D(Xe,Le,he,xt,$e,ut,qe,Fe);Ie.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ie.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else Xn?T.isDataTexture||T.isData3DTexture?z.texSubImage3D(Xe,Le,he,xt,Zt,qe,Fe,Ge,Nt,Vt,zt.data):F.isCompressedArrayTexture?z.compressedTexSubImage3D(Xe,Le,he,xt,Zt,qe,Fe,Ge,Nt,zt.data):z.texSubImage3D(Xe,Le,he,xt,Zt,qe,Fe,Ge,Nt,Vt,zt):T.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Le,he,xt,qe,Fe,Nt,Vt,zt.data):T.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Le,he,xt,zt.width,zt.height,Nt,zt.data):z.texSubImage2D(z.TEXTURE_2D,Le,he,xt,qe,Fe,Nt,Vt,zt);Ie.pixelStorei(z.UNPACK_ROW_LENGTH,sn),Ie.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ft),Ie.pixelStorei(z.UNPACK_SKIP_PIXELS,un),Ie.pixelStorei(z.UNPACK_SKIP_ROWS,Lt),Ie.pixelStorei(z.UNPACK_SKIP_IMAGES,Nn),Le===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&z.generateMipmap(Xe),Ie.unbindTexture()},this.initRenderTarget=function(T){je.get(T).__webglFramebuffer===void 0&&at.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?at.setTextureCube(T,0):T.isData3DTexture?at.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?at.setTexture2DArray(T,0):at.setTexture2D(T,0),Ie.unbindTexture()},this.resetState=function(){ae=0,Q=0,ve=null,Ie.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}};var wa=new H;function ti(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),u=Math.PI/4;wa.copy(e),wa[n]=0,wa.normalize();let h=.5*a/(a+o),p=1-wa.angleTo(i)/u;return Math.sign(wa[t])===1?p*h:o/(a+o)+h+h*(1-p)}var Wl=class i extends yi{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let u=new H,h=new H,p=new H(e,t,n).divideScalar(2).subScalar(r),_=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,S=_.length/6,R=new H,M=.5/a;for(let v=0,l=0;v<_.length;v+=3,l+=2)switch(u.fromArray(_,v),h.copy(u),h.x-=Math.sign(h.x)*M,h.y-=Math.sign(h.y)*M,h.z-=Math.sign(h.z)*M,h.normalize(),_[v+0]=p.x*Math.sign(u.x)+h.x*r,_[v+1]=p.y*Math.sign(u.y)+h.y*r,_[v+2]=p.z*Math.sign(u.z)+h.z*r,m[v+0]=h.x,m[v+1]=h.y,m[v+2]=h.z,Math.floor(v/S)){case 0:R.set(1,0,0),g[l+0]=ti(R,h,"z","y",r,n),g[l+1]=1-ti(R,h,"y","z",r,t);break;case 1:R.set(-1,0,0),g[l+0]=1-ti(R,h,"z","y",r,n),g[l+1]=1-ti(R,h,"y","z",r,t);break;case 2:R.set(0,1,0),g[l+0]=1-ti(R,h,"x","z",r,e),g[l+1]=ti(R,h,"z","x",r,n);break;case 3:R.set(0,-1,0),g[l+0]=1-ti(R,h,"x","z",r,e),g[l+1]=1-ti(R,h,"z","x",r,n);break;case 4:R.set(0,0,1),g[l+0]=1-ti(R,h,"x","y",r,e),g[l+1]=1-ti(R,h,"y","x",r,t);break;case 5:R.set(0,0,-1),g[l+0]=ti(R,h,"x","y",r,e),g[l+1]=1-ti(R,h,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Xl=class extends Ji{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new yi;e.deleteAttribute("uv");let t=new yn({side:Mn}),n=new yn,s=new ha(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Wt(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ki(e,n,6),o=new mn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let u=new Wt(e,dr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let h=new Wt(e,dr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let p=new Wt(e,dr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let _=new Wt(e,dr(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);let m=new Wt(e,dr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new Wt(e,dr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function dr(i){return new ra({color:0,emissive:16777215,emissiveIntensity:i})}function Ta(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,u=new vn;u.morphTargetsRelative=o;let h=0;for(let p=0;p<i.length;++p){let _=i[p],m=0,g=0;if(t!==(_.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in _.attributes){if(!n.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;r[S]===void 0&&(r[S]=[]),r[S].push(_.attributes[S]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==_.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in _.morphAttributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(_.morphAttributes[S].length!==i[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(_.morphAttributes[S]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(e){let S;if(t)S=_.index.count;else if(_.attributes.position!==void 0)S=_.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,S,p),h+=S}}if(t){let p=0,_=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let S=0;S<g.count;++S)_.push(g.getX(S)+p);p+=i[m].attributes.position.count}u.setIndex(_)}for(let p in r){let _=ld(r[p]);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,_)}for(let p in a){let _=a[p][0].length;if(_!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let m=0;m<_;++m){let g=[];for(let R=0;R<a[p].length;++R)g.push(a[p][R][m]);let S=ld(g);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(S)}}}return u}function ld(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let p=i[h];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}let a=new e(r),o=new In(a,t,n),u=0;for(let h=0;h<i.length;++h){let p=i[h];if(p.isInterleavedBufferAttribute){let _=u/t;for(let m=0,g=p.count;m<g;m++)for(let S=0;S<t;S++){let R=p.getComponent(m,S);o.setComponent(m+_,S,R)}}else a.set(p.array,u);u+=p.count*t}return s!==void 0&&(o.gpuType=s),o}var I_=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#3b9fd6;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#3b9fd6;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(72px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(18px,8vmin,90px)}@media (orientation:landscape){#fork{gap:26vw;bottom:clamp(96px,26vmin,230px)}}#fork button{width:clamp(118px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#who{position:fixed;left:50%;bottom:clamp(108px,23vmin,176px);translate:-50% 0;display:grid;gap:6px;justify-items:center;width:max-content;max-width:calc(100vw - 16px)}#who b{background:#fff;border-radius:16px;padding:6px 16px;font-size:clamp(18px,3.4vmin,28px);box-shadow:0 4px 0 #0003}#faces{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#faces button{position:relative;width:clamp(76px,15vmin,116px);aspect-ratio:1;padding:0;border-radius:24px;background:#fff;border:5px solid #fff;box-shadow:0 6px 0 #0004}#faces canvas{width:100%;height:100%}#faces svg{position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;padding:5px;border-radius:50%;background:#d8342b;color:#fff}#faces .on svg{background:#38a04e}#faces .wish{background:var(--signal);animation:h .5s infinite alternate}@media (orientation:landscape){#who{bottom:14px;max-width:calc(100vw - 2*clamp(100px,17vmin,150px) - clamp(90px,17vmin,150px))}#faces{gap:7px}#faces button{width:clamp(62px,12.500vmin,104px)}}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{z-index:3;position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#3b9fd6;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{z-index:1;position:fixed;inset:0;display:grid;place-items:center;background:#1d5d8a66;text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:206px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,#faces .wish,.hot,#tap,#flash{animation:none}}',P_=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="row"><button id="mapb" aria-label="Open the map"><canvas id="mini" width="260" height="260"></canvas><span>Map</span></button><div id="col"><div class="pill" id="found"></div><div class="pill" id="pals"></div><div class="pill" id="stars"></div></div></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div><div id="flash" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<button id="tap" hidden></button><div id="who" hidden><b id="whot"></b><div id="faces"></div></div>
<div id="bot"><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="map" hidden><div><canvas id="big"></canvas><button id="mapx">Back to the train</button></div></div>
<div id="cover"><div><h1>Explore the world</h1><p>11 lands, one winding railway. Can you find every place and every hidden friend, and take them where they want to go?</p><button id="start">Play</button></div></div>
`,Es=null;function L_(i,e){let t=document.createElement("div");(i||document.body).append(t);let n=t.attachShadow({mode:"open"});n.innerHTML="<style>"+I_+"</style>"+P_;let s={host:t},r=c=>n.getElementById(c),a=(c,f,d)=>new H(c,f,d),o=7,u=()=>(o=o*16807%2147483647)/2147483647,h=new Ji;function p(c,f,d,I){let A=document.createElement("canvas");A.width=c,A.height=f,d(A.getContext("2d"),c,f);let U=new Yr(A);return U.colorSpace=Tn,U.anisotropy=4,I&&(U.wrapS=U.wrapT=qs,U.repeat.set(...I)),U}let m=p(512,256,((c,f,d)=>(I,A,U)=>{I.fillStyle=c,I.fillRect(0,0,A,U);for(let j=0;j<d;j++){let k=u()*U,Z=2+u()*7,$=u()*6;I.strokeStyle=f,I.globalAlpha=.05+u()*.17,I.lineWidth=.6+u()*2.2,I.beginPath();for(let we=0;we<=A;we+=16)I.lineTo(we,k+Math.sin(we/A*Math.PI*2+$)*Z);I.stroke()}I.globalAlpha=1})("#e8c08a","#8d5a28",150),[1,1]),g=new yn({vertexColors:!0,roughness:.36,metalness:0}),S=new yn({color:"#f2b632",roughness:.24,metalness:.75}),R=new Bt,M=new Un,v=new $n;function l(c,f,d=0,I=0,A=0,U=0,j=0,k=0,Z=1,$=Z,we=Z){let Te=c.index?c.toNonIndexed():c.clone();Te.applyMatrix4(R.compose(a(d,I,A),M.setFromEuler(v.set(U,j,k)),a(Z,$,we)));let ne=new mt(f),Re=Te.attributes.position.count,W=new Float32Array(Re*3);for(let ue=0;ue<Re;ue++)ne.toArray(W,ue*3);Te.setAttribute("color",new In(W,3));for(let ue in Te.attributes)["position","normal","color"].includes(ue)||Te.deleteAttribute(ue);return Te}function P(c,f=g){let d=new Wt(Ta(c),f);return d.castShadow=d.receiveShadow=!0,d}let y=(c,f,d,I=.12)=>new Wl(c,f,d,1,Math.min(I,c/2.1,f/2.1,d/2.1)),E=(c,f,d,I=20)=>new Mi(c,f,d,Math.min(I,18)),w=(c,f=16)=>(f=Math.min(f,11),new ji(c,f,Math.ceil(f*.7))),x=Math.PI/2,C=(c,f,d)=>{let I=new Qn([[-f/2,0],[f/2,0],[f/2,.18],[0,d],[-f/2,.18]].map(U=>new Be(...U))),A=new li(I,{depth:c,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return A.translate(0,0,-c/2),A.rotateY(x),A},G=(c,f,d=.24)=>[l(w(.085,10),"#1a1210",d,c,f),l(w(.085,10),"#1a1210",-d,c,f)],N=4.5,O=.5,X=.78,te=h,B=[[-1.3,.02],[-1.3,O-.07],[-1.23,O],[-X-.2,O],[-X-.17,O-.16],[-X+.17,O-.16],[-X+.2,O],[X-.2,O],[X-.17,O-.16],[X+.17,O-.16],[X+.2,O],[1.23,O],[1.3,O-.07],[1.3,.02]],K=[[-1.3,.02],[-1.3,O-.07],[-1.23,O],[1.23,O],[1.3,O-.07],[1.3,.02]],ae=new yn({map:m,roughness:.5,side:Fn}),Q=new yn({color:"#8a5c2c",roughness:.7,side:Fn}),ve=new yn({color:"#d9432f",roughness:.36,side:Fn});function se(c,f,d=!0){let I=[],A=[],U=[],j=f.length,k=($,we)=>[$.p.x+$.s.x*we[0],$.p.y+we[1],$.p.z+$.s.z*we[0]];for(let $=0;$<(d?j:j-1);$++){let we=f[$],Te=f[($+1)%j],ne=I.length/3;c.forEach(Re=>{I.push(...k(Re,we),...k(Re,Te));let W=(Math.abs(Re.t.x)>.7?Re.p.x:Re.p.z)/9;A.push(W,we[0]*.22+we[1]*.2,W,Te[0]*.22+Te[1]*.2)});for(let Re=0;Re<c.length-1;Re++,ne+=2)U.push(ne,ne+2,ne+1,ne+1,ne+2,ne+3)}let Z=new vn;return Z.setAttribute("position",new Gt(I,3)),Z.setAttribute("uv",new Gt(A,2)),Z.setIndex(U),Z.computeVertexNormals(),Z}let de=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],ge=["red","blue","yellow","purple","orange","white","black"],We=(c,f,d,I=1)=>[l(E(.26*I,.34*I,1.5*I,10),"#9a6435",f,.75*I,d),l(w(1.35*I,12),c,f,2.5*I,d),l(w(.85*I,10),c,f+.75*I,2*I,d+.3*I),l(w(.8*I,10),c,f-.7*I,2.1*I,d-.2*I)],tt=(c,f,d,I=1)=>[l(E(.07*I,.07*I,1*I,6),"#3f8a3a",f,.5*I,d),...[0,1,2,3,4].map(A=>l(w(.24*I,8),c,f+Math.cos(A*1.257)*.3*I,1.05*I,d+Math.sin(A*1.257)*.3*I,0,0,0,1,.6,1)),l(w(.2*I,8),"#ffd23f",f,1.12*I,d)],le=(c,f,d,I)=>[l(E(.2,.32,d,8),"#a87442",c,d/2,f,0,0,.06),...[0,1,2,3,4,5].map(A=>l(w(1,8),A%2?I:"#4da24a",c+Math.cos(A*1.047)*1.15,d-.12,f+Math.sin(A*1.047)*1.15,0,-A*1.047,-.38,1.3,.16,.42)),l(w(.3,8),"#7a4a22",c,d-.25,f)],ze=(c,f,d=3.6,I=2.6)=>[l(y(d,I,3),c,0,I/2,0),l(C(d+.7,3.9,1.7),f,0,I,0),l(y(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),l(y(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),l(y(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],xe={tree:()=>[...We("#5ba33f",-1.1,.4,1.15),...We("#6fb04a",1.6,-1,.9),...We("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([c,f,d])=>[l(E(.28*d,.34*d,d,8),"#9a6435",c,.5*d,f),l(new oi(1.45*d,1.9*d,14),"#2f7a3f",c,1.7*d,f),l(new oi(1.1*d,1.7*d,14),"#3a8c4a",c,2.8*d,f)]),jungle:()=>[...le(-1.2,.2,4.4,"#2f8a3c"),...le(1.5,-1,3.4,"#3b9a45"),l(w(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...le(0,0,4.9,"#58b04a"),l(w(.26,8),"#8a5a2c",.35,4.5,.2),l(w(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([c,f,d])=>tt(d,c,f,1.15)),bloom:()=>[...tt("#ff5fa2",-1,.2,2.3),...tt("#f2902f",1.5,-.7,1.8),...tt("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([c,f,d])=>[l(E(.35*d,.5*d,1.4*d,12),"#f6ecd8",c,.7*d,f),l(new ji(1.15*d,16,8,0,Math.PI*2,0,x),"#d9322a",c,1.3*d,f),...[0,1,2,3].map(I=>l(w(.2*d,8),"#ffffff",c+Math.cos(I*1.57+.4)*.72*d,2.05*d,f+Math.sin(I*1.57+.4)*.72*d))]),house:()=>ze("#f7e3b0","#c33a2a"),barn:()=>[...ze("#c8372b","#7a4a35",4.6,3),l(y(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...ze("#a9d3e8","#2f77b8"),l(y(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[l(E(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),l(new oi(2,1.9,8),"#d9432f",0,7.1,0),l(y(1.1,1.8,.3),"#2f77b8",0,.9,2),l(E(.5,.5,.4),"#f2b632",0,5.7,1.6,x)],boat:()=>[l(y(1.7,.7,3.4,.3),"#d9432f",0,.5,0),l(y(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),l(E(.08,.08,3.6,8),"#9a6435",0,2.5,.2),l(new oi(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[l(y(1.6,1.6,1.6),"#d9432f",-.9,.8,0),l(y(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),l(y(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),l(new oi(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},st=Ta([l(E(.5,.5,.26,24),"#23262b",0,0,0,0,0,x),l(E(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,x),l(E(.13,.13,.36,12),"#23262b",0,0,0,0,0,x),l(y(.33,.65,.14,.02),"#23262b"),l(y(.33,.14,.65,.02),"#23262b")]),Ae=c=>l(E(.2,.2,.3,10),"#c9ccd1",0,.62,c,x),nt=(c,f)=>[l(y(1.8,.36,f,.12),"#23262b",0,.75,0),l(y(1.95,.3,f,.1),c,0,1.05,0),l(y(.18,.75,f,.07),c,.9,1.45,0),l(y(.18,.75,f,.07),c,-.9,1.45,0),l(y(1.95,.75,.18,.07),c,0,1.45,f/2-.09),l(y(1.95,.75,.18,.07),c,0,1.45,-f/2+.09),Ae(f/2+.05),Ae(-f/2-.05)],Ht=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],rt=(c,f=11,d=.42)=>[...Array(f)].map((I,A)=>l(w(d,8),Array.isArray(c)?c[A%c.length]:c,Math.sin(A*2.4)*.5,1.45+A%3*.17,(A/(f-1)-.5)*2.5)),Et={1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(c=>[l(E(.26,.26,2.9,14),"#9a6435",c[0],c[1],0,x),l(E(.21,.21,2.94,14),"#ecc78f",c[0],c[1],0,x)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([c,f,d,I])=>[l(y(.95,.95,.95),I,c,f,d,0,.2),l(y(1,.98,.22,.03),"#ffd23f",c,f,d,0,.2),l(w(.18,8),"#ffd23f",c+.12,f+.55,d),l(w(.18,8),"#ffd23f",c-.12,f+.55,d)]),3:()=>[0,1,2,3,4].flatMap(c=>[l(E(.025,.025,2,4),"#7a5a40",Math.sin(c*2.5)*.35,2.3,(c-2)*.5),l(w(.55,12),Ht[c],Math.sin(c*2.5)*.5,3.5+c%2*.55,(c-2)*.62,0,0,0,1,1.18,1)]),4:()=>rt("#22252b"),6:()=>[-.95,0,.95].flatMap(c=>[l(w(.42,10),"#ffd23f",0,1.6,c,0,0,0,1,.85,1.25),l(w(.3,10),"#ffd23f",0,2.12,c+.25),l(new oi(.13,.3,8),"#f2902f",0,2.08,c+.62,x),...G(2.2,c+.5,.13)]),7:()=>rt(Ht,13,.36),8:()=>rt("#f2b632"),9:()=>[l(y(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),l(new jn(.42,.17,8,18),"#e2382c",.1,1.88,.6,x),l(w(.35,10),"#ffd23f",-.25,1.95,-.75)]},At=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function pe(c,f){let d=new Hn,I=P(c);d.add(I),d.userData={body:I,half:f},d.wheels=[];for(let A of[f*.6,-f*.6])for(let U of[-X,X]){let j=new Wt(st,g);j.castShadow=!0,j.position.set(U,.4,A),d.add(j),d.wheels.push(j)}return te.add(d),d}function Ne(c){let f=c===de[6]?"#d3203a":"#23262b",d=pe([l(y(1.75,.42,4.5,.14),f,0,.75,0),l(E(.86,.86,2.7,32),c,0,1.72,.55,x),l(E(.9,.9,.5,32),"#23262b",0,1.72,1.85,x),l(E(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,x),l(y(1.8,.32,.4,.1),c,0,.72,2.25),l(y(1.85,2,1.5,.14),c,0,1.9,-1.35),l(y(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),l(y(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),l(E(.36,.26,.95,22),"#23262b",0,2.85,1.55),l(w(.13,10),"#1a1210",.27,1.88,2.17),l(w(.13,10),"#1a1210",-.27,1.88,2.17),l(new jn(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),Ae(-2.35)],2.25),I=new Wt(Ta([l(new jn(.87,.07,8,30),"#fff",0,1.72,1.55),l(new jn(.87,.07,8,30),"#fff",0,1.72,-.3),l(new jn(.7,.07,8,28),"#fff",0,1.72,2.12),l(w(.4),"#fff",0,2.55,.5),l(new jn(.36,.06,8,22),"#fff",0,3.3,1.55,x)]),S);return I.castShadow=!0,d.add(I),d}let De=()=>[0,1,2,3].flatMap(c=>[l(y(.24,4,.16,.05),"#9a6435",Math.sin(c*x)*2,Math.cos(c*x)*2,0,0,0,-c*x),l(y(1,2.9,.08,.03),c%2?"#ffffff":"#f2b632",Math.sin(c*x)*2.35+Math.cos(c*x)*.52,Math.cos(c*x)*2.35-Math.sin(c*x)*.52,.02,0,0,-c*x)]).concat(l(w(.38),"#d9432f",0,0,.15)),Ce=(c,f,d=16)=>new oi(c,f,d),_e=(c,f,d=Math.PI*2)=>new jn(c,f,10,24,d),ht=(c,f=0)=>new sa(c,f),oe={lighthouse:()=>[l(E(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(c=>l(E(1.5-c*.14,1.64-c*.14,1.5,24),c%2?"#ffffff":"#d9322a",0,1.6+c*1.5,0)),l(E(1.35,1.35,.3,24),"#33373f",0,8.5,0),l(E(.75,.75,1.3,16),"#ffe27a",0,9.3,0),l(Ce(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(c=4)=>[l(E(.62,.7,c,14),"#3f9a4c",0,c/2,0),l(w(.62,12),"#3f9a4c",0,c,0),...[[1,.45],[-1,.62]].flatMap(([f,d])=>[l(E(.36,.36,1.3,10),"#3f9a4c",f*.95,c*d,0,0,0,x),l(E(.36,.36,1.6,10),"#46a854",f*1.5,c*d+.75,0),l(w(.36,10),"#46a854",f*1.5,c*d+1.55,0)]),l(w(.32,8),"#f06aa0",.1,c+.62,0)],snowman:()=>[l(w(1.5),"#ffffff",0,1.3,0),l(w(1.1),"#ffffff",0,3.2,0),l(w(.8),"#ffffff",0,4.7,0),l(Ce(.17,.8,10),"#f2802f",0,4.7,1.05,x),l(_e(.78,.2),"#d9322a",0,4.02,0,x),l(y(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),l(E(.95,.95,.14,20),"#22262e",0,5.32,0),l(E(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(c=>l(w(.13,8),"#22262e",0,c,1.05)),...G(4.95,.68,.27).map(c=>c)],rocket:()=>[l(E(1.35,1.1,5,24),"#ffffff",0,3.9,0),l(Ce(1.35,2.4,24),"#d9322a",0,7.6,0),l(_e(.62,.16),"#2f77b8",0,4.8,1.28),l(w(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),l(E(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(c=>l(y(.3,2.4,1.7,.1),"#2f77b8",Math.sin(c*x+.78)*1.55,1.6,Math.cos(c*x+.78)*1.55,0,c*x+.78)),l(E(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(c=1.6)=>[l(_e(c,.38),"#8f929c",0,.12,0,x),l(E(c,c,.1,24),"#72757f",0,.08,0)],volcano:()=>[l(new Mi(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),l(E(1.15,1.3,.5,12),"#e2401f",0,5.6,0),l(w(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([c,f])=>l(y(.7,f*2.4,.4,.15),"#f0561f",Math.sin(c)*(1.6+f*.55),5-f*1.2,Math.cos(c)*(1.6+f*.55),-.5*Math.cos(c),0,.5*Math.sin(c))),...[0,1,2].map(c=>l(w(.8+c*.25,10),"#d8d3d0",.3+c*.6,7.2+c*1.1,-c*.3))],dino:(c="#55b04a",f="#f2d35a")=>[l(w(1.7),c,0,2.5,0,0,0,0,.95,1,1.5),l(E(.6,1,3.2,14),c,0,4.4,2.6,.5),l(w(1.05),c,0,6.1,3.5,0,0,0,.9,.85,1.25),l(Ce(.8,3.6,14),c,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(d=>l(E(.52,.6,1.9,12),c,d[0],.95,d[1])),...[-2.6,-1.5,-.4,.7,1.7].map((d,I)=>l(Ce(.5,1.1,4),f,0,[2.9,4.1,4.45,4.4,4.7][I],d)),...[.5,-.5].flatMap(d=>[l(w(.24,10),"#ffffff",d,6.5,4.1),l(w(.14,8),"#1a1210",d*1.05,6.52,4.3)]),l(_e(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(c="#ff5f9e",f="#ffffff",d=4)=>[l(E(.17,.17,d,10),"#ffffff",0,d/2,0),l(E(1.5,1.5,.6,30),c,0,d+1.2,0,x),l(_e(1.02,.17),f,0,d+1.2,.25),l(_e(.48,.17),f,0,d+1.2,.28),l(_e(1.02,.17),f,0,d+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(c=>l(E(.34,.34,.85,14),c%2?"#ffffff":"#e02f45",0,.42+c*.85,0)),...[0,1,2,3,4].map(c=>l(E(.34,.34,.72,14),c%2?"#e02f45":"#ffffff",.85-Math.cos(c*.7+.3)*.85,4.3+Math.sin(c*.7+.3)*.95,0,0,0,-(c*.7+.3)))],cupcake:()=>[l(E(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),l(w(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),l(w(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),l(w(.62),"#ffd0e2",0,3.35,0),l(w(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((c,f)=>l(w(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][f%3],Math.sin(f*2.4)*1.35,2.35+f%3*.12,Math.cos(f*2.4)*1.35))],coral:(c="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([f,d,I,A])=>[l(E(.24,.36,I,10),c,f-A*I*.4,I/2,d,0,0,A),l(w(.42,10),c,f-A*I*.95,I,d)]).concat(l(w(.9,10),c,0,.2,0,0,0,0,1.3,.5,1)),fish:(c="#ff9b2f",f="#ffffff")=>[l(w(1),c,0,0,0,0,0,0,.55,.9,1.35),l(w(.92),f,0,0,.25,0,0,0,.6,.97,.24),l(w(.8),f,0,0,-.62,0,0,0,.56,.85,.2),l(Ce(.8,1.1,4),c,0,0,-1.65,x,0,0,.35,1,1),l(Ce(.45,.8,4),c,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(d=>[l(w(.2,8),"#ffffff",d,.22,.92),l(w(.12,8),"#1a1210",d*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(c=>[0,1,2].map(f=>l(w(.42,8),c%2?"#2f9a5a":"#49b86c",Math.sin(c*1.9)*.8+Math.sin(f*1.6+c)*.25,.6+f*1.05,Math.cos(c*1.9)*.6,0,0,Math.sin(f*2+c)*.35,.55,1.7,.4))),tower:(c,f,d=2.6)=>[l(y(d,c,d,.12),f,0,c/2,0),l(y(d*.7,.5,d*.7,.1),"#5a6070",0,c+.2,0),...[...Array(Math.floor(c/1.25)-0)].flatMap((I,A)=>[-1,0,1].flatMap(U=>[l(y(.44,.6,.08,.02),(A*3+U*5+c|0)%4?"#ffe58a":"#9fdcf3",U*d*.29,.95+A*1.2,d/2+.01),l(y(.08,.6,.44,.02),(A+U+c|0)%3?"#ffe58a":"#9fdcf3",d/2+.01,.95+A*1.2,U*d*.29)])).filter((I,A)=>!0)],lamp:()=>[l(E(.13,.2,4.2,10),"#22262e",0,2.1,0),l(w(.55,12),"#fff0b0",0,4.5,0),l(Ce(.6,.45,12),"#22262e",0,5.05,0)],rock:(c="#c9773f")=>[l(ht(1.5,1),c,0,.9,0,.3,.4,0,1.2,1,1),l(ht(.9,1),c,1.6,.5,.7,.9,0,0)],mesa:()=>[l(E(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),l(E(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),l(E(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>xe.palm(),boat:()=>xe.boat(),moonball:()=>[l(w(1.5,20),"#fff3c2",0,0,0),l(w(.35,8),"#ead89a",.5,.5,1.2),l(w(.25,8),"#ead89a",-.5,-.2,1.35)],car:(c="#ffd23f")=>[l(y(1.7,.8,3.4,.25),c,0,.75,0),l(y(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),l(y(1.52,.2,1.6,.08),c,0,1.9,-.1),...[-1,1].flatMap(f=>[-.8,.8].map(d=>l(E(.42,.42,.3,14),"#1d1e22",d,.42,f*1.05,0,0,x)))]},yt=(c,f,d,I,A)=>{let U=new Qn;U.absarc(0,0,f,d,I,!1),U.absarc(0,0,c,I,d,!0);let j=new li(U,{depth:A,bevelEnabled:!1,curveSegments:16});return j.rotateX(-x),j},Mt=(c,f,d)=>{let I=new Qn;I.absarc(0,0,f,0,Math.PI,!1),I.absarc(0,0,c,Math.PI,0,!0);let A=new li(I,{depth:d,bevelEnabled:!1,curveSegments:20});return A.translate(0,0,-d/2),A};Object.assign(xe,{turntable:()=>[l(E(4,4.15,.45,36),"#7f858c",0,.22,0),l(E(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((c,f)=>l(y(.7,.14,.9,.04),"#686e75",Math.cos(f*.5236)*3.5,.46,Math.sin(f*.5236)*3.5,0,-f*.5236+x)),l(y(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-X,X].map(c=>l(y(.32,.03,6,.01),"#a8763c",c,.69,0)),l(E(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),l(w(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let c=x-.95,f=x+.95,d=5.4,I=[l(yt(3.2,8.6,c,f,3.6),"#c5bfb5",0,0,d),l(yt(2.9,5.1,c-.04,f+.04,.5),"#1f63c9",0,3.6,d),l(yt(4.8,7,c-.04,f+.04,.5),"#2f77d8",0,4.1,d),l(yt(6.7,8.9,c-.04,f+.04,.5),"#1f63c9",0,4.6,d)];for(let A of[-1,0,1]){let U=x+A*.6;I.push(l(y(.3,2.7,1.7,.05),"#c8202c",Math.cos(U)*3.15,1.4,d-Math.sin(U)*3.15,0,U),l(y(.36,.2,1.5,.03),"#f3e9dc",Math.cos(U)*3.1,1.5,d-Math.sin(U)*3.1,0,U))}return I.map(A=>(A.rotateY(Math.PI),A))},peak:()=>[l(new Mi(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),l(new Mi(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),l(Ce(1.62,3,10),"#ffffff",0,6.3,0),l(ht(.8,0),"#8b9096",-2.6,1.6,2,.4),l(ht(.6,0),"#8b9096",2.7,1.4,1.7,.9),l(Ce(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),l(Ce(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...G(5.9,1.28,.32).slice(0,0)],crane:()=>[l(y(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(c=>[-1.7,1.7].map(f=>l(E(.34,.34,4.2,12),"#e3b57a",c,2.4,f))),l(y(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),l(y(2,2,2.2,.15),"#f5c518",0,5.9,0),l(y(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(c=>[l(y(.24,.24,7.4,.03),"#f5c518",c,7,3.4,-.22),l(y(.24,.24,7.4,.03),"#f5c518",c,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(c=>[-.5,.5].map(f=>l(y(.13,1.35,.13,.02),c%2?"#2b2c31":"#f5c518",f,6.9+c*.33,.7+c*1.4,c%2?.6:-.6))),l(E(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),l(w(.42,12),"#d9322a",0,3.1,6.6),l(_e(.42,.12),"#2b2c31",0,2.4,6.6)].map(c=>c.translate(0,0,-1.6)),rainbow:()=>[l(Mt(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),l(Mt(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),l(Mt(2.25,2.85,1.8),"#ffd45e",0,1.2,0),l(Mt(1.7,2.3,1.85),"#5fc36b",0,1.2,0),l(Mt(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(c=>[l(y(2.9,1.3,1.9,.15),"#e8c08a",c*2.55,.6,0),l(w(.8,12),"#ffffff",c*3.4,1.5,.7),l(w(.95,12),"#eaf6fd",c*2.5,1.6,.8),l(w(.7,12),"#ffffff",c*1.7,1.4,.7)])],helipad:()=>[l(y(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(c=>l(E(.36,.36,2.4,12),"#e3b57a",c[0],1.2,c[1])),l(_e(2.5,.16),"#ffffff",0,2.74,0,x,0,0,1,1,.35),...[-.8,.8].map(c=>l(y(.42,.06,2.6,.02),"#ffffff",c,2.78,0)),l(y(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(c=>[-3.4,3.4].map(f=>l(w(.2,8),"#ffd23f",c,2.95,f)))],chopper:()=>[l(w(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),l(w(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),l(E(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,x),l(y(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),l(y(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),l(E(.14,.14,.8,10),"#23262b",0,3.3,.2),l(y(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),l(y(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+x),l(w(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(c=>[l(E(.1,.1,3,8),"#c9ccd1",c,.2,.3,x),l(E(.08,.08,.8,8),"#c9ccd1",c*.9,.6,1),l(E(.08,.08,.8,8),"#c9ccd1",c*.9,.6,-.4)])],logs:()=>{let c=(f,d,I,A,U=.6,j=6)=>[l(E(U,U,j,14),A,f,d,I,x),l(E(U*.8,U*.8,j+.05,14),"#e6b98a",f,d,I,x)];return[l(y(4.6,.4,5,.1),"#efcb95",0,.2,0),...c(-1.3,1,0,"#b06a3a"),...c(0,1,0,"#9c4f28"),...c(1.3,1,0,"#a85c30"),...c(-.65,2.05,0,"#9c4f28"),...c(.65,2.05,0,"#b06a3a"),...c(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(f=>[-1.6,1.6].map(d=>l(E(.18,.18,2.6,8),"#e3b57a",f,1.3,d)))]},dumper:()=>[l(y(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),l(y(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),l(y(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),l(y(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),l(y(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),l(y(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),l(y(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((c,f)=>l(w(.55,8),f%2?"#9a7048":"#7a5636",Math.sin(f*2.4)*.7,1.85+f%3*.15,-1.1+Math.cos(f*2.4)*1)),...[-1.7,1.7].flatMap(c=>[-1.2,1.2].map(f=>l(E(.7,.7,.5,18),"#1d1e22",f,.7,c,0,0,x)))],blackbridge:()=>{let c=[l(y(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let f of[-1.5,1.5]){c.push(l(y(8.2,.4,.3,.03),"#202126",0,.8,f),l(y(5.4,.36,.3,.03),"#202126",0,4,f));for(let d of[-1,1])c.push(l(y(.3,3.6,.3,.03),"#202126",d*3.3,2.4,f,0,0,d*.42));for(let[d,I]of[[-1.8,.5],[0,-.5],[1.8,.5]])c.push(l(y(.2,3.7,.2,.02),"#202126",d,2.4,f,0,0,I))}for(let f of[-2.4,0,2.4])c.push(l(y(.25,.25,3.2,.03),"#202126",f,4,0));for(let f of[-3.4,3.4])c.push(l(y(.8,.9,3,.08),"#33353b",f,.45,0));return c},cactus:()=>[...oe.cactus(4)],pond:()=>[l(E(3.3,3.4,.16,30),"#e3c587",0,.08,0),l(E(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([c,f,d])=>[l(E(d,d,.06,14),"#3f9a4c",c,.24,f)]),l(w(.22,8),"#ff8fc0",1.2,.4,.8),l(ht(.55),"#8f949c",2.6,.3,-1.5),l(ht(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>oe.rock("#9aa0a8"),volcano:()=>oe.volcano(),coral:()=>[...oe.coral("#f0567a"),...oe.coral("#ff9b4f").map(c=>c.scale(.7,.7,.7).translate(2,0,1.2)),...oe.weed().map(c=>c.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>oe.tower(8.4,"#6f8fb5",3),lighthouse:()=>oe.lighthouse(),snowman:()=>oe.snowman(),rocket:()=>oe.rocket(),lolly:()=>[...oe.lolly(),...oe.lolly("#5cb8ff","#ffffff",2.4).map(c=>c.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...oe.cane(),...oe.cane().map(c=>c.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>oe.cupcake(),auto:()=>oe.car("#e8433c"),lamp:()=>oe.lamp(),castle:()=>[l(y(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(c=>[-1.7,1.7].flatMap(f=>[l(E(.85,.95,4.6,14),"#b7bbc8",c,2.3,f),l(Ce(1.15,1.9,14),"#7a3aa3",c,5.5,f)])),...[-1.6,-.55,.55,1.6].map(c=>l(y(.6,.6,3.7,.05),"#c9ccd6",c,3.2,0)),l(y(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),l(E(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),l(y(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[l(E(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),l(E(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),l(E(.35,.5,2,14),"#c5bfb5",0,1.6,0),l(E(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),l(Ce(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(c=>l(w(.17,8),"#cdeefa",Math.cos(c*1.05)*1.5,2+c%2*.4,Math.sin(c*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(c=>[l(_e(3,.14),"#e2382c",0,4.1,c),l(y(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,c*1.7,0,0,-.5),l(y(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,c*1.7,0,0,.5),...[0,1,2,3].map(f=>l(y(.12,6,.12,.02),"#ffd23f",0,4.1,c,0,0,f*Math.PI/4))]),l(E(.35,.35,2.2,14),"#2f77b8",0,4.1,0,x),...[...Array(8)].map((c,f)=>l(y(.95,.8,1,.18),Ht[f%5],Math.cos(f*.785)*3,4.1+Math.sin(f*.785)*3-.35,0)),l(y(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[l(E(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((c,f)=>l(y(1.05,2.42,.12,.02),"#e2382c",Math.sin(f*.785)*2.86,1.2,Math.cos(f*.785)*2.86,0,f*.785)),l(Ce(3.4,2.3,16),"#e2382c",0,3.5,0),l(Ce(1.5,1.05,16),"#ffd23f",0,4.3,0),l(E(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),l(y(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),l(y(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[l(w(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),l(_e(2.17,.16),"#ffd23f",0,6.4,0,x),l(_e(1.8,.13),"#ffffff",0,7.7,0,x),l(_e(1.8,.13),"#ffffff",0,5.1,0,x),l(y(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(c=>l(E(.035,.035,2.2,5),"#6b4a2a",c[0],3.4,c[1])),l(E(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[l(new ji(2.9,20,10,0,Math.PI*2,0,x),"#cfe9f7",0,.2,0),l(_e(2.9,.24),"#8d99a5",0,.25,0,x),l(y(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),l(y(.9,1.1,.12,.04),"#23303b",0,.7,3.42),l(E(.05,.05,1.5,6),"#8d99a5",0,3.6,0),l(w(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[l(E(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),l(Ce(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),l(Ce(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),l(y(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),l(w(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[l(E(1.6,1.9,.5,14),"#a87442",0,.25,0),l(w(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((c,f)=>l(w(.26,8),f%2?"#5fc36b":"#ff9b2f",...c))],chest:()=>[l(y(3,1.4,2,.12),"#9a5a2a",0,.7,0),l(E(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,x),...[-1,1].map(c=>l(y(.28,1.5,2.1,.04),"#f2b632",c,.75,0)),l(y(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((c,f)=>l(w(.22,8),f%3?"#ffd23f":"#e2382c",-1.1+f*.27,1.55,.72))],rug:()=>[l(y(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),l(y(5.8,.13,5.8,.04),"#7d4137",0,.09,0),l(y(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([c,f,d])=>[...[0,1,2,3,4,5].map(I=>l(w(.4,8),d,c+Math.cos(I*1.05)*.5,.18,f+Math.sin(I*1.05)*.5,0,0,0,1,.12,1)),l(w(.25,8),"#b98a3c",c,.2,f,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(c=>[l(y(2.6,.4,6,.06),"#26272c",0,.22+c*.42,0,0,c*.5-.4),...[-X,X].map(f=>l(y(.18,.1,5.8,.02),"#8b9096",f*Math.cos(c*.5-.4),.46+c*.42,-f*Math.sin(c*.5-.4),0,c*.5-.4))])});let Pt=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],z=c=>{let[f,d,I]=Pt[c]||Pt[1],A=[],U=(...W)=>A.push(...W),j="#1a1210",k=(W,ue,ie,Je,Ye,Ke=1,et=1,_t=1,Qe=12)=>U(l(w(W,Qe),ue,ie,Je,Ye,0,0,0,Ke,et,_t)),Z=(W,ue,ie,Je,Ye,Ke,et=0,_t=0,Qe=10)=>U(l(Ce(W,ue,Qe),ie,Je,Ye,Ke,et,0,_t)),$=W=>[1,-1].forEach(W),we=(W=d)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(ue=>U(l(E(.18,.18,.55,10),W,ue[0],.27,ue[1]))),Te=(W=1.98,ue=.95,ie=.24)=>U(...G(W,ue,ie)),ne=(W=d,ue=I)=>{k(.8,W,0,.95,0,1,1,1.2,14),k(.6,d,0,1.8,.45,1,1,1,14),k(.36,ue,0,1.62,.85,1.1,.8,.8),we(),Te()},Re=(W=I,ue="#ffffff")=>{k(.68,d,0,.95,0,.95,1.15,1,14),k(.48,ue,0,.85,.28,.95,1.15,.9),k(.5,d,0,1.85,.1,1,1,1,14),Z(.17,.42,W,0,1.82,.68,x),$(ie=>{k(.36,d,ie*.68,1,-.05,.35,1.3,1),k(.18,W,ie*.24,.08,.2,1,.5,1.4,8)}),Te(2,.5,.19)};switch(f){case"Cow":ne(),$(W=>{Z(.11,.4,"#e8d2a4",W*.3,2.4,.4),k(.2,d,W*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(W=>k(.32,"#3a2b26",...W,1,1,1,8));break;case"Pig":ne(),$(W=>Z(.2,.36,I,W*.36,2.32,.4,0,-W*.4));break;case"Sheep":k(.8,"#ffffff",0,1,0,1,1,1.2);for(let W=0;W<10;W++)k(.42,"#ffffff",Math.cos(W*2.4)*.6,1.15+Math.sin(W*1.7)*.4,Math.sin(W*2.4)*.75,1,1,1,8);k(.52,d,0,1.8,.6),k(.42,"#ffffff",0,2.25,.4,1,.8,1,8),$(W=>k(.2,d,W*.55,1.9,.5,1.5,.6,.6,8)),we(),Te(1.95,1.06,.2);break;case"Crab":k(.95,d,0,.75,0,1.25,.7,.9,14),$(W=>{k(.12,d,W*.35,1.5,.35,1,2.4,1,8),k(.2,"#ffffff",W*.35,1.8,.4,1,1,1,8),k(.11,j,W*.36,1.82,.55,1,1,1,8),k(.42,d,W*1.5,1.05,.6,1,.8,.9),Z(.2,.6,d,W*1.62,1.5,.65,.2,-W*.3),[-.5,0,.5].forEach(ue=>U(l(E(.09,.09,.9,6),d,W*1.15,.35,ue,0,0,W*.9)))}),U(l(_e(.3,.05,Math.PI),j,0,.8,.86,0,0,Math.PI));break;case"Seal":k(.75,d,0,.7,-.3,1,.85,1.7,14),k(.6,d,0,1.4,.65,1,1.15,1,14),k(.3,I,0,1.3,1.12,1.2,.75,.7),k(.1,j,0,1.42,1.32),$(W=>{k(.4,d,W*.85,.25,.4,1.2,.25,.7),k(.35,d,W*.35,.35,-1.7,.8,.25,1.2)}),Te(1.68,1.14,.22);break;case"Duck":Re(I,d);break;case"Pigeon":Re(I,"#c3cddd");break;case"Parrot":Re(I,I),$(W=>k(.3,"#2f77b8",W*.78,.85,-.1,.35,1.3,1.1)),U(l(y(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Re(I);break;case"Owl":Re(I,"#e9d2b0"),$(W=>{k(.24,"#fff3d6",W*.2,1.98,.42,1,1,.5),Z(.13,.35,d,W*.3,2.4,.05)}),Te(2,.58,.2);break;case"Camel":ne(),k(.42,d,0,1.75,-.3,1,1,.9),k(.38,d,0,1.65,-.85,1,1,.9),$(W=>k(.14,d,W*.35,2.35,.35));break;case"Lizard":ne(),Z(.42,1.9,d,0,.75,-1.5,-x),[.1,-.4,-.9].forEach((W,ue)=>Z(.18,.4,I,0,1.85-ue*.12,W,0,0,4));break;case"Desert fox":ne(),$(W=>Z(.24,.85,d,W*.36,2.55,.35,0,-W*.25)),k(.32,d,0,1.1,-1.3,.9,.9,1.7),k(.24,I,0,1.15,-1.8),k(.1,j,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":ne(),$(W=>k(.22,d,W*.42,2.3,.35)),k(.1,f[0]==="P"?j:"#c93350",0,1.7,1.14);break;case"Reindeer":ne(),$(W=>{U(l(E(.06,.07,.9,6),"#6b4526",W*.35,2.65,.3,0,0,-W*.3),l(E(.05,.05,.5,6),"#6b4526",W*.62,2.85,.3,0,0,-W*1)),k(.17,d,W*.6,2.05,.35,1.5,.7,.6,8)}),k(.14,"#e2382c",0,1.72,1.14);break;case"Cat":ne(),$(W=>Z(.2,.45,d,W*.36,2.38,.4,0,-W*.15,4)),U(l(E(.1,.12,1.3,8),d,0,1.6,-1.15,-.5)),k(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":ne(),$(W=>{k(.4,d,W*.5,2.35,.3,1,1,.35),k(.27,I,W*.5,2.35,.4,1,1,.35)}),U(l(E(.05,.07,1.4,6),I,0,.9,-1.5,-1.2)),k(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":k(.7,d,0,.8,0,1,1.1,1,14),k(.75,d,0,1.9,.1,1.1,.9,1,14),$(W=>{U(l(E(.04,.04,.7,6),d,W*.35,2.75,.1,0,0,-W*.3)),k(.15,I,W*.46,3.1,.1,1,1,1,8),k(.25,"#ffffff",W*.3,2.02,.68,1,1.2,.6),k(.13,j,W*.3,2.02,.84,1,1.2,.6,8),k(.2,d,W*.3,.12,.15)});break;case"Robot":U(l(y(1.2,1.2,1,.15),d,0,.95,0),l(y(1.05,.85,.9,.15),d,0,2.05,0),l(y(.8,.4,.1,.04),"#23303b",0,2.1,.46),l(y(.6,.45,.1,.04),I,0,1,.52),l(E(.04,.04,.5,6),"#6b7680",0,2.7,0)),k(.14,"#e2382c",0,3,0),$(W=>{k(.09,I,W*.2,2.1,.52,1,1,1,8),U(l(y(.3,.9,.35,.08),"#8d99a5",W*.82,.95,0),l(y(.4,.4,.6,.08),"#8d99a5",W*.32,.2,.05))});break;case"Space dog":case"Puppy":ne(),$(W=>k(.24,f==="Puppy"?I:"#8a5a3a",W*.6,1.85,.3,.5,1.5,.9)),k(.12,j,0,1.74,1.14),U(l(E(.08,.1,.7,8),d,0,1.5,-1,-.7)),f[0]==="S"?U(l(_e(.55,.12),"#e6ecf1",0,1.42,.25,x+.2)):k(.3,I,.4,1.3,-.4);break;case"Monkey":ne(),$(W=>k(.28,I,W*.62,1.9,.35,.5,1,1)),k(.42,I,0,1.9,.72,1,.9,.5),Te(1.98,.97,.2),U(l(_e(.4,.08,4),d,0,1.4,-1.2,0,x));break;case"Tiger":ne(),$(W=>k(.2,d,W*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(W=>U(l(_e(.79-Math.abs(W)*.16,.07),"#2a1a12",0,.97,W))),k(.1,j,0,1.72,1.13);break;case"T. rex":k(.8,d,0,1.3,0,.9,1.15,1,14),k(.5,I,0,1.2,.42,.9,1.3,.7),k(.7,d,0,2.45,.45,.95,.8,1.25,14),U(l(y(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),Z(.45,1.9,d,0,.9,-1.4,-x-.2),$(W=>{U(l(E(.26,.3,.9,10),d,W*.42,.42,0)),U(l(E(.08,.08,.5,6),d,W*.62,1.6,.6,1))}),Te(2.75,1.05,.32);break;case"Triceratops":ne(),U(l(E(.95,.95,.16,18),I,0,2.05,.1,x-.2)),k(.62,d,0,1.8,.5),$(W=>Z(.11,.7,"#fff6df",W*.3,2.4,.95,.9)),Z(.1,.4,"#fff6df",0,1.85,1.3,.9),Z(.35,1.1,d,0,.8,-1.3,-x),Te(2,1.02,.26);break;case"Baby dino":ne(),Z(.4,1.4,d,0,.75,-1.3,-x),[.35,-.1,-.55].forEach((W,ue)=>Z(.2,.45,"#ff6f9f",0,1.9-ue*.05,W-.1,0,0,4));break;case"Gingerbread":k(.7,d,0,1,0,1,1.15,.4,14),k(.6,d,0,2.05,0,1,1,.42,14),$(W=>{k(.28,d,W*.8,1.25,0,1.5,.8,.7),k(.3,d,W*.36,.3,0,.9,1.3,.8),k(.09,j,W*.22,2.15,.24,1,1,1,8),k(.12,I,W*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(W=>k(.1,I,0,W,.28,1,1,1,8)),U(l(_e(.24,.045,Math.PI),I,0,2,.26,0,0,Math.PI));break;case"Unicorn":ne(),Z(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([W,ue],ie)=>k(.27,["#ff86bd","#c58bff","#5cc8ff"][ie],0,W,ue,.8,1,1)),$(W=>Z(.13,.35,d,W*.3,2.42,.35)),k(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":k(.95,d,0,1.5,0,1,1.1,1,16);for(let W=0;W<8;W++){let ue=W*.785+.39;k(.26,W%2?d:I,Math.cos(ue)*.95,.24,Math.sin(ue)*.95,1.3,.9,1.3),k(.26,d,Math.cos(ue)*.65,.5,Math.sin(ue)*.65)}Te(1.65,.9,.3),U(l(_e(.24,.045,Math.PI),j,0,1.38,.94,0,0,Math.PI));break;case"Fish":U(...oe.fish(d,I).map(W=>W.translate(0,1.3,0)),l(E(.5,.6,.25,14),"#e8c08a",0,.12,0),l(E(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":k(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),U(l(_e(.92,.12),I,0,.7,-.1,x,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(W=>k(.2,I,...W,1,.5,1,8)),k(.45,d,0,1.15,1.15),we(),Te(1.3,1.52,.17);break;case"Raccoon":ne(),$(W=>{k(.2,d,W*.42,2.3,.35),k(.22,"#2f333b",W*.25,1.97,.85,1.2,.8,.5,8)}),Te(1.98,1,.24),[0,1,2,3].forEach(W=>k(.27,W%2?"#2f333b":d,0,1+W*.2,-1.1-W*.22)),k(.1,j,0,1.68,1.15);break;default:ne()}return A},Jt="Meadow,Seaside,Desert,Snow,Night town,Moon,Jungle,Dino valley,Candy land,Under the sea,Big city".split(","),St=230,gt=[[0,0],[1,0],[1.5,-1],[-1,-2],[1,-2],[0,-2],[-1,0],[-.5,-1],[-1.5,-1],[.5,1],[.5,-1]].map(([c,f])=>[c*St,f*St*.866]),Ie=[[0,6,"logs"],[0,1,"sheep"],[0,10,"rocks"],[0,7,"trex"],[1,9,"octopus"],[1,2,"bridge"],[2,4,"boulder"],[4,5,"ufo"],[10,5,"meteor"],[7,3,"snowball"],[3,5,"drift"],[6,8,"gumball"],[8,3,"canes"],[10,2,"jam"]],Yt=[["Windmill","Roundhouse"],["Lighthouse","Treasure ship"],["Red rocks","Oasis"],["Ice castle","Snowy mountain"],["Night circus","Balloon"],["Rocket","Space dome"],["Lost temple","Monkey trees"],["Volcano","Dino nest"],["Giant cupcake","Candy castle"],["Coral garden","Sunken ship"],["Big wheel","Tall towers"]],je=[1,4,6,9,13,15,18,23,26,27,32],at=["Pig","Seal","Camel","Penguin","Owl","Alien","Monkey","Baby dino","Unicorn","Octopus","Puppy"],L=Math.PI*2,b=99,q=8;function ye(){let c=97,f=()=>(c=c*16807%2147483647)/2147483647,d=[],I=[],A=($,we,Te,ne)=>(d.push({id:d.length,x:$,z:we,land:Te,kind:ne,legs:[]}),d[d.length-1]),U=($,we)=>($.legs.push({dx:Math.cos(we),dz:Math.sin(we),edge:-1}),$.legs.length-1),j=($,we,Te,ne,Re,W={})=>{let ue=$.legs[we],ie=Te.legs[ne],Je=$.r??q,Ye=Te.r??q,Ke=[$.x+ue.dx*Je,$.z+ue.dz*Je],et=[Te.x+ie.dx*Ye,Te.z+ie.dz*Ye],_t=!Re.length&&Math.hypot(Ke[0]-et[0],Ke[1]-et[1])<11,Qe=_t?[Ke,[(Ke[0]+et[0])/2,(Ke[1]+et[1])/2],et]:[Ke,[$.x+ue.dx*(Je+3.5),$.z+ue.dz*(Je+3.5)],...Re,[Te.x+ie.dx*(Ye+3.5),Te.z+ie.dz*(Ye+3.5)],et],Dt={id:I.length,a:$.id,la:we,b:Te.id,lb:ne,pts:Qe,kind:"plain",...W};return ue.edge=ie.edge=Dt.id,I.push(Dt),Dt},k=gt.map(()=>[]);Ie.forEach(([$,we],Te)=>{let ne=Math.atan2(gt[we][1]-gt[$][1],gt[we][0]-gt[$][0]);k[$].push({t:ne,link:Te,end:0}),k[we].push({t:ne+Math.PI,link:Te,end:1})});let Z=Ie.map(()=>[]);return gt.forEach(([$,we],Te)=>{let ne=k[Te].map(ie=>({...ie,t:(ie.t%L+L)%L,k:"exit"}));for(let ie of["place0","place1","dead"]){ne.sort((Ke,et)=>Ke.t-et.t);let Je=-1,Ye=0;ne.forEach((Ke,et)=>{let _t=ne[(et+1)%ne.length],Qe=((_t.t-Ke.t)%L+L)%L||L;Qe>Je+.01&&(Je=Qe,Ye=Ke.t+Qe/2)}),ne.push({t:(Ye%L+L)%L,k:ie})}ne.sort((ie,Je)=>ie.t-Je.t);let Re=ne.map(ie=>{let Je=37+f()*5-2.5,Ye=A($+Math.cos(ie.t)*Je,we+Math.sin(ie.t)*Je,Te,"junction");return Ye.t=ie.t,Ye.rr=Je,U(Ye,ie.t),Ye}),W=Re.length,ue=W>=5?(Te*2+1)%W:-1;Re.forEach((ie,Je)=>{if(Je===ue)return;let Ye=Re[(Je+1)%W],Ke=((Ye.t-ie.t)%L+L)%L,et=U(ie,ie.t+Math.PI/2),_t=U(Ye,Ye.t-Math.PI/2),Qe=[],Dt=Ke>1?Math.round(Ke/.5):1;for(let gi=1;gi<Dt;gi++){let Hi=gi/Dt,zn=ie.t+Ke*Hi,Yn=ie.rr+(Ye.rr-ie.rr)*Hi+(Ke>1.2?Math.sin(Hi*Math.PI)*-5:0);Qe.push([$+Math.cos(zn)*Yn,we+Math.sin(zn)*Yn])}j(ie,et,Ye,_t,Qe,{land:Te,kind:"ring"})}),ne.forEach((ie,Je)=>{let Ye=Re[Je],Ke=Math.cos(ie.t),et=Math.sin(ie.t),_t=-et,Qe=Ke;if(ie.k==="exit"){Z[ie.link][ie.end]=Ye;return}if(ie.k==="dead"){let zn=(f()<.5?-1:1)*8,Yn=(su,ru)=>[$+Ke*su+_t*ru,we+et*su+Qe*ru],iu=Yn(87,zn),lc=A(iu[0],iu[1],Te,"dead");lc.r=0,lc.legs.push({dx:-Ke,dz:-et,edge:-1}),j(Ye,0,lc,0,[Yn(57,zn*.35),Yn(66,zn*.96),Yn(71,zn),Yn(77,zn)],{land:Te,kind:"dead"});return}let Dt=A($+Ke*63,we+et*63,Te,"loop");Dt.place=Te*2+(ie.k==="place1"?1:0),U(Dt,ie.t+Math.PI),U(Dt,ie.t+.95),U(Dt,ie.t-.95),j(Ye,0,Dt,0,[],{land:Te,kind:"spoke",place:Dt.place}),Dt.cx=$+Ke*81,Dt.cz=we+et*81;let gi=12.5,Hi=[];for(let zn=-.68;zn<=.681;zn+=.17){let Yn=ie.t+zn*Math.PI*-1;Hi.push([Dt.cx+Math.cos(Yn)*gi,Dt.cz+Math.sin(Yn)*gi])}j(Dt,1,Dt,2,[...Hi].sort((zn,Yn)=>0),{land:Te,kind:"loop",place:Dt.place})})}),Ie.forEach(([$,we,Te],ne)=>{let Re=Z[ne][0],W=Z[ne][1],ue=W.x-Re.x,ie=W.z-Re.z,Je=Math.hypot(ue,ie),Ye=-ie/Je,Ke=ue/Je,et=(ne%2?1:-1)*(12+f()*6),_t=(Qe,Dt)=>[Re.x+ue*Qe+Ye*Dt,Re.z+ie*Qe+Ke*Dt];j(Re,0,W,0,[_t(.24,et),_t(.4,et*.45),_t(.6,-et*.45),_t(.76,-et)],{kind:"link",link:ne,hazard:Te})}),d.forEach($=>{$.kind==="junction"&&$.legs.length===2&&($.kind="through")}),{N:d,E:I}}let me=ye();function Pe(c,f){let d=c.legs[f],I=-d.dx,A=-d.dz;return c.legs.map((U,j)=>({leg:j,a:Math.atan2(I*U.dz-A*U.dx,I*U.dx+A*U.dz)})).filter(U=>U.leg!==f).sort((U,j)=>U.a-j.a).map(({leg:U,a:j})=>({leg:U,a:j}))}let Oe=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],ce=[0,4,1,2,1,3,0,2,4,2],{engineK:fe,tenderK:Ue}=(()=>{let c="#25445c",f="#bfe9f7",d="#1a1210",I="#fff3d6",A=(ue,ie,Je,Ye,Ke,et,_t,Qe,Dt=0,gi=0,Hi=0)=>l(y(ue,ie,Je,Ye),Ke,et,_t,Qe,Dt,gi,Hi),U=ue=>[-1,1].flatMap(ie=>ue(ie)),j=(ue,ie,Je=.3,Ye=.14)=>[...U(Ke=>[l(w(Ye*1.75,14),"#ffffff",Ke*Je,ue,ie-.06),l(w(Ye,10),d,Ke*Je,ue-.01,ie+.12)]),l(new jn(.27,.05,8,16,Math.PI),d,0,ue-.42,ie+.05,0,0,Math.PI)],k=(ue,ie,Je=.62)=>U(Ye=>[l(E(.12,.12,.12,14),"#fff6c9",Ye*Je,ue,ie,x)]),Z=(ue="#23262b",ie=4.4)=>A(1.75,.42,ie,.14,ue,0,.75,0),$=(ue,ie,Je,Ye,Ke,et,_t=f,Qe=1.9)=>[...Array(ue)].map((Dt,gi)=>A(Qe,Je,et,.07,_t,0,ie,Ye+gi*Ke)),we=(ue,ie,Je,Ye,Ke,et,_t,Qe=24,Dt=0)=>l(E(ue,ie,Je,Qe),Ye,Ke,et,_t,0,Dt),Te=(ue,ie,Je,Ye,Ke,et,_t,Qe=28)=>{let Dt=l(new ji(1,Qe,18),Ye);return Dt.scale(ue,ie,Je),Dt.translate(Ke,et,_t),Dt.computeVertexNormals(),Dt},ne=(ue,ie,Je=1.7,Ye=6)=>[...Array(Ye)].map((Ke,et)=>A(Je/Ye*.98,.34,.12,.02,et%2?"#23262b":"#ffd23f",(et-(Ye-1)/2)*Je/Ye,ue,ie));function Re(ue,ie){if(!ue)return Ne(ie);let Je=ie===de[5],Ye=Je?"#d3203a":"#fff7e6",Ke=ie===de[6]?"#d3203a":"#23262b",et;return ue===1?et=[Z(Ke),l(E(.8,.8,2.7,32),ie,0,1.68,.55,x),l(E(.84,.84,.45,32),"#23262b",0,1.68,1.85,x),l(E(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,x),A(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),A(1.84,.7,.8,.08,f,0,2.2,-1.35),A(2.25,.2,2,.09,ie,0,2.95,-1.35),A(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),we(.24,.24,.55,"#23262b",0,2.6,1.5),we(.62,.22,.62,"#23262b",0,3.15,1.5),we(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Qe=>l(E(.83,.83,.12,32),"#e2b548",0,1.68,Qe,x)),l(w(.34,16),"#e2b548",0,2.5,.6),we(.05,.05,.4,"#e2b548",0,2.6,-.2),l(w(.2,12),"#ffd23f",0,2.55,-.2),A(.5,.5,.42,.06,ie,0,2.35,2.02),l(E(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,x),...[-3,-2,-1,0,1,2,3].map(Qe=>A(.13,1.05,.13,.03,ie,Qe*.25,.52,2.42-Math.abs(Qe)*.07,.62,0,Qe*-.05)),A(1.75,.16,.2,.04,ie,0,.95,2.2),...j(1.86,2.08,.24,.12),Ae(-2.35)]:ue===2?et=[Z(Ke),A(1.52,1.2,1,.22,ie,0,1.5,1.72),A(1.86,2.05,1.15,.16,ie,0,1.95,.75),A(1.9,.62,.62,.06,c,0,2.42,.75),A(1.45,.62,.1,.05,c,0,2.42,1.32),A(1.95,.2,1.35,.08,Ke,0,3.02,.75),A(1.5,1.72,2.35,.14,ie,0,1.78,-1.02),A(1.54,.26,2.3,.05,Ye,0,1.42,-1.02),A(1.56,.26,.9,.05,Ye,0,1.42,1.72),A(1.9,.26,1.17,.05,Ye,0,1.42,.75),...[-.5,-1.05,-1.6].map(Qe=>A(1.56,.5,.36,.04,"#3a3f46",0,2.1,Qe)),A(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),we(.16,.16,.3,"#23262b",0,2.85,-.4),...U(Qe=>[A(.07,.07,4.3,.02,"#e6ebef",Qe*.88,1.42,-.05),...[-1.9,-.9,1.4].map(Dt=>A(.06,.62,.06,.02,"#e6ebef",Qe*.88,1.12,Dt))]),...ne(.72,2.24),l(E(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,x),...j(1.72,2.2,.3,.12),...U(Qe=>l(E(.07,.13,.4,10),"#e2b548",Qe*.3,3.2,1.05,x)),Ae(-2.35)]:ue===3?et=[Z(Ke),A(1.86,1.95,3.3,.42,ie,0,1.85,-.5),Te(.93,.98,1.35,ie,0,1.84,1),Te(.8,.6,.95,ie,0,1.35,1.5),A(1.89,.2,3.2,.05,Ye,0,1.32,-.5),A(1.89,.1,3.2,.03,Ye,0,1.6,-.5),A(1.2,.5,.75,.1,c,0,2.38,1.12,-.5),...$(4,2.24,.52,-1.85,.72,.46),A(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Qe=>we(.18,.18,.24,"#23262b",0,3,Qe)),l(E(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,x),...j(1.6,2.36,.32,.13),Ae(-2.35)]:ue===4?et=[Z("#5b6068",3.9),A(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),Te(.93,.98,2.35,"#f7f9fb",0,1.72,.12),Te(.945,.3,2.36,ie,0,1.3,.12),A(1.9,.3,2.45,.1,ie,0,1.3,-.95),Te(.62,.46,1.05,c,0,2.2,.72),...$(4,2.1,.34,-1.95,.52,.34,c),A(1.1,.1,2.2,.05,ie,0,2.72,-.95),...U(Qe=>Te(.16,.1,.3,"#fff6c9",Qe*.5,1.55,1.98,14)),...j(1.5,2.32,.26,.11),Ae(-2.35)]:ue===5?et=[Z(Ke),A(1.86,1.75,4.1,.2,ie,0,1.82,0),A(1.7,.75,4.3,.22,ie,0,1.4,0),A(1.89,.22,4.12,.05,Ye,0,1.5,0),A(1.5,.6,.12,.06,c,0,2.3,2.05,-.08),A(1.9,.46,.5,.06,c,0,2.32,1.5),...[-1.5,-.75,0].map(Qe=>A(1.9,.42,.5,.05,"#3a3f46",0,2.28,Qe)),A(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...U(Qe=>[we(.13,.13,.3,"#a5623c",Qe*.45,2.95,-.9),A(.08,1.15,.08,.02,"#3a3f46",Qe*.42,3.2,-.55,.75),A(.08,1.15,.08,.02,"#3a3f46",Qe*.42,3.9,-.55,-.75)]),A(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...k(1.32,2.18,.6),...j(1.78,2.12,.32,.13),Ae(-2.35)]:ue===6?et=[Z(Ke,4),A(1.86,1,4.1,.3,ie,0,1.35,0),A(1.89,.14,4,.04,"#e2b548",0,1.82,0),A(1.76,1.05,3.9,.22,I,0,2.3,0),...$(5,2.34,.66,-1.5,.75,.54,f,1.82),A(1.3,.68,.12,.06,f,0,2.36,1.95),A(1.98,.2,4.25,.09,ie,0,2.94,0),A(1.2,.26,2.6,.1,I,0,3.12,0),A(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),l(w(.14,10),"#e2b548",0,4.42,-1.85),l(E(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,x),A(1.1,.28,.14,.04,d,0,3.12,1.35),...j(1.58,2.08,.32,.13),Ae(-2.35)]:ue===7?et=[Z("#3a3f46"),A(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),A(1.9,.3,4.22,.04,ie,0,1.42,0),...[.95,1.12,2.72].map(Qe=>A(1.89,.05,4.2,.02,"#98a2ab",0,Qe,0)),...$(3,2.22,.62,-1.5,1.05,.62,c),...[-.98,.07].map(Qe=>A(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Qe)),A(1.72,.85,.12,.08,c,0,2.3,2.08),A(.95,.26,.1,.04,d,0,2.78,2.1),l(E(.14,.14,.12,18),ie,-.28,2.78,2.13,x),A(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),A(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...k(1.1,2.14,.62),...j(1.62,2.12,.32,.13),Ae(-2.35)]:ue===8?et=[Z(Ke,4.2),A(1.42,1.15,2.3,.2,ie,0,1.52,.85),A(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),A(1.86,2.3,1.45,.15,ie,0,2.05,-1.2),A(1.9,.72,.85,.07,f,0,2.6,-1.2),A(1.4,.6,.1,.05,f,0,2.62,-.46),A(2.1,.22,1.75,.1,Ke,0,3.26,-1.2),l(E(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),we(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Qe=>A(1.45,.5,.24,.03,"#3a3f46",0,1.6,Qe)),...ne(.74,2.16),...j(1.56,2.02,.26,.12),Ae(-2.3)]:et=[Z(Ke),A(1.8,1.75,2.4,.15,ie,0,1.8,-1),A(1.86,2,1.2,.16,ie,0,1.95,.65),A(1.9,.62,.7,.06,f,0,2.42,.65),A(1.45,.62,.1,.05,f,0,2.42,1.24),A(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),A(1.84,.24,2.4,.05,Ye,0,1.45,-1),...[-.5,-1.1,-1.7].map(Qe=>A(1.84,.5,.34,.04,"#3a3f46",0,2.1,Qe)),A(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),we(.16,.16,.3,"#23262b",0,2.9,-.5),l(E(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),l(E(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),l(E(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),l(E(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...U(Qe=>[l(w(.3,10),"#ffffff",Qe*1.15,.42,1.9),l(w(.22,10),"#eef6fb",Qe*1.3,.62,1.5)]),...j(1.9,1.56,.34,.14),Ae(-2.35)],pe(et,2.25)}function W(ue,ie){let Je=ie===de[5]?"#d3203a":"#fff7e6",Ye=(_t=2.5)=>A(1.7,.36,_t,.12,"#23262b",0,.75,0),Ke=[Ae(-1.4)],et;if(ue===1)et=[...nt(ie,2.6),...[-.45,0,.45].flatMap(_t=>[l(E(.22,.22,2.1,14),"#a5673f",_t,1.5,0,x),l(E(.17,.17,2.14,14),"#ecc899",_t,1.5,0,x)]),...[-.22,.22].map(_t=>l(E(.22,.22,2.1,14),"#8d5a34",_t,1.86,0,x))];else if(ue===2||ue===9)et=[Ye(),l(E(.78,.78,2.3,30),ue===9?"#f7f9fb":"#d7dde2",0,1.7,0,x),...[-.75,.75].map(_t=>l(E(.81,.81,.16,30),ie,0,1.7,_t,x)),we(.26,.26,.26,"#5b6068",0,2.5,0),...Ke];else if(ue===3)et=[Ye(),A(1.84,1.85,2.5,.3,ie,0,1.8,0),A(1.88,.2,2.4,.05,Je,0,1.32,0),...$(3,2.15,.54,-.72,.72,.48),A(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...Ke];else if(ue===4)et=[Ye(2.3),A(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),A(1.9,.3,2.5,.08,ie,0,1.3,0),...$(4,2.1,.34,-.8,.53,.34,c),A(1.1,.1,2.1,.05,ie,0,2.72,0),...Ke];else if(ue===5)et=[Ye(),A(1.84,1.7,2.5,.14,ie,0,1.8,0),A(1.88,.2,2.48,.04,Je,0,1.5,0),...[-.7,0,.7].map(_t=>A(1.88,.7,.4,.04,"#e9edf0",0,2,_t)),A(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...Ke];else if(ue===6)et=[Ye(),A(1.84,.8,2.5,.2,ie,0,1.25,0),A(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...U(_t=>[-1.05,-.35,.35,1.05].map(Qe=>A(.12,1.2,.12,.03,I,_t*.8,2.2,Qe))),A(1.98,.2,2.65,.09,ie,0,2.86,0),...U(_t=>[l(w(.4,14),_t>0?"#ffb3c1":"#ffe06b",0,1.95,_t*.62),l(w(.07,8),d,.14,2.02,_t*.62+.36),l(w(.07,8),d,-.14,2.02,_t*.62+.36)]),...Ke];else if(ue===7)et=[Ye(),A(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),A(1.9,.3,2.52,.04,ie,0,1.42,0),...$(2,2.2,.6,-.72,1.44,.6,c),A(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),A(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...Ke];else if(ue===8)et=[Ye(),A(1.75,.24,2.5,.06,"#c98d5c",0,1,0),A(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),A(.8,.75,.8,.06,ie,.35,1.5,-.6),A(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...Ke];else return pe([...nt(ie,2.6),...rt("#22252b",7,.4).map(_t=>_t.scale(1,1,.75))],1.3);return pe(et,1.3)}return{engineK:Re,tenderK:W}})(),{N:D,E:ee}=me,re=(c,f,d)=>Math.max(f,Math.min(d,c)),Se=(c,f,d)=>c+(f-c)*d,Ee=new URLSearchParams(e.test||""),be=e.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,Ze=!1,Ve=(c,...f)=>{try{return e[c]?.(...f)}catch(d){console.warn("explorer",c,d)}},Me=c=>Ve("talk",c),it=0,vt=0,ke=0,ot;try{ot=new Gl({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return t.remove(),null}let Qt=Math.min(devicePixelRatio||1,1.5);ot.setPixelRatio(Qt),ot.shadowMap.enabled=!0,ot.shadowMap.type=_s,ot.toneMapping=fa,ot.toneMappingExposure=.84;let hn=new _n(58,1,.3,420);{let c=new ur(ot);h.environment=c.fromScene(new Xl,.04).texture,h.environmentIntensity=.45,c.dispose()}let ki=["#bfe6fb","#c6eefb","#ffe0ae","#e6f0f8","#232c5e","#12142c","#bfe6c0","#ffd9a8","#ffd8ea","#2f8fb8","#d3dee8"].map(c=>new mt(c)),rs=["#6fb04a","#ecd08c","#e3b062","#f4f8fc","#33456e","#a3a6b0","#3f8a3f","#8fae52","#f7b4cf","#e6cf94","#93a09a"],ql=[1,1,1,1,.42,.6,.9,1,1,.8,1];h.background=ki[0].clone(),h.fog=new Hr(ki[0].clone(),80,250);let gn=new ir("#fff0d4",3);gn.castShadow=!0,gn.shadow.mapSize.set(1024,1024),gn.shadow.bias=-6e-4,gn.shadow.normalBias=.08,Object.assign(gn.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:150});let ws=new oa("#fff6e6","#7a6a50",.55);h.add(gn,gn.target,ws);let fi=(c,f={})=>new yn({color:c,roughness:.95,...f}),as=.5,Aa=c=>{let f=new js(c.map(A=>a(A[0],A[2]||0,A[1])),!1,"centripetal");f.arcLengthDivisions=c.length*24;let d=f.getLength(),I=Math.max(2,Math.round(d/as));return{len:d,n:I,p:f.getSpacedPoints(I)}},Ra=(c,f)=>!gt.some(d=>Math.hypot(d[0]-c,d[1]-f)<b-3);for(let c of ee)if(c.t=Aa(c.pts),c.len=c.t.len,c.kind==="link"){let f=c.t.p.map(j=>Ra(j.x,j.z)),d=f.indexOf(!0),I=f.lastIndexOf(!0);c.wet=[d,I];let A=(d+I)/2,U=(I-d)/2+34;c.t.p.forEach((j,k)=>{let Z=(k-A)/U;Math.abs(Z)<1&&(j.y=6*Math.cos(Z*Math.PI/2)**2)})}let os={},Ts=(c,f,d)=>os[c.id+":"+f+":"+d]||(os[c.id+":"+f+":"+d]=(()=>{let I=c.legs[f],A=c.legs[d],U=q,j=U*.42,k=new er(a(c.x+I.dx*U,0,c.z+I.dz*U),a(c.x+I.dx*j,0,c.z+I.dz*j),a(c.x+A.dx*j,0,c.z+A.dz*j),a(c.x+A.dx*U,0,c.z+A.dz*U)),Z=k.getLength(),$=Math.max(4,Math.round(Z/as));return{len:Z,n:$,p:k.getSpacedPoints($)}})()),Ca=(c,f=1)=>{let d=[];for(let I=0;I<c.length;I+=f){let A=c[Math.max(0,I-1)],U=c[Math.min(c.length-1,I+1)],j=a(U.x-A.x,0,U.z-A.z).normalize();d.push({p:c[I],t:j,s:a(j.z,0,-j.x)}),I+f>=c.length&&I<c.length-1&&(I=c.length-1-f)}return d},Ti=(c,f,d=2,I=0)=>{let A=new Wt(se(Ca(c,d),B),ae);return A.receiveShadow=!0,A.castShadow=I>0,A.position.y=I,f.add(A),A},Ia=gt.map(()=>{let c=new Hn;return h.add(c),c}),As=ee.map(()=>null),Rs=new Wt(new xs(3e3,3e3),new yn({color:"#3b9fd6",roughness:.35}));Rs.rotation.x=-x,Rs.position.y=-2.2,h.add(Rs);let Yl=(c,f,d)=>{let I=1e9;for(let A of ee)if(A.land===d||A.kind==="link"&&Ie[A.link].includes(d))for(let U=0;U<A.t.p.length;U+=5){let j=A.t.p[U],k=(j.x-c)**2+(j.z-f)**2;k<I&&(I=k)}for(let A of D)if(A.land===d){let U=(A.x-c)**2+(A.z-f)**2;U<I&&(I=U)}return Math.sqrt(I)},Pa=c=>c.concat(l(y(.74,.74,.24,.04),"#ffe27a",-1.1,1.6,1.5),l(y(.74,.74,.24,.04),"#ffe27a",1.1,1.6,1.5)),pr=()=>xe.pine().concat([[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].map(([c,f,d])=>l(Ce(.75*d,1*d,10),"#ffffff",c,3.35*d,f))),Rn=c=>()=>z(c),T=[[xe.tree,xe.tree,xe.tree,xe.flower,xe.flower,xe.house,xe.barn,Rn(0),Rn(2)],[xe.palm,xe.palm,xe.palm,xe.parasol,xe.boat,Rn(3),()=>oe.rock("#b9b2a4")],[()=>oe.cactus(4),()=>oe.cactus(3),()=>oe.rock(),()=>oe.mesa(),xe.palm,Rn(8)],[pr,pr,pr,()=>oe.snowman(),()=>oe.rock("#c3ccd6"),Rn(11)],[()=>oe.lamp(),()=>oe.lamp(),()=>Pa(xe.house()),()=>Pa(ze("#8fa3d8","#4a3b86")),xe.tree,Rn(12)],[()=>oe.crater(1.6),()=>oe.crater(2.4),()=>oe.rock("#8f929c"),()=>oe.rock("#8f929c"),Rn(16)],[xe.jungle,xe.jungle,xe.jungle,xe.palm,xe.mushroom,xe.bloom,Rn(19)],[xe.jungle,xe.palm,()=>oe.rock("#9a8a72"),xe.egg||(()=>oe.egg()),()=>oe.dino("#6f8fd0"),Rn(22)],[()=>oe.lolly(),()=>oe.lolly("#5cb8ff","#ffffff",4.6),()=>oe.cane(),()=>oe.cupcake(),xe.lolly||(()=>oe.lolly()),Rn(24)],[()=>oe.coral(),()=>oe.coral("#ff9b4a"),()=>oe.coral("#b06fd0"),()=>oe.weed(),()=>oe.weed(),Rn(28),Rn(29)],[()=>oe.tower(10,"#4d7fc0"),()=>oe.tower(7.6,"#e0705a"),()=>oe.tower(5.4,"#f0c04a",2.4),()=>oe.lamp(),()=>oe.car(),xe.tree]],F=c=>xe[c]?xe[c]():oe[c](),V=(c,f,d=0,I=0,A=0)=>c.map(U=>U.clone().scale(f,f,f).translate(d,I,A)),Y=[()=>V([...xe.windmill(),...De().map(c=>c.clone().translate(0,5.7,2.05))],1.5),()=>V(F("roundhouse"),1),()=>V(oe.lighthouse(),1.35),()=>[...V(xe.boat(),2.6),...V(F("chest"),.8,4.6,0,2)],()=>[...V(oe.mesa(),1.6,-1.5,0,0),...V(oe.mesa(),1,4,0,2)],()=>[...V(xe.pond(),1.7),...V(xe.palm(),1.3,-4.5,0,-3),...V(xe.palm(),1.1,4.6,0,-3.4)],()=>V(F("castle"),1.5),()=>V(F("peak"),1.1),()=>V(F("circus"),1.7),()=>V(F("balloon"),1.5),()=>V(oe.rocket(),1.5),()=>[...V(F("dome"),1.7),...V(oe.crater(1.2),1,6,0,3)],()=>[...[0,1,2,3].map(c=>l(y(9-c*2.1,1.8,9-c*2.1,.12),c%2?"#c3b68e":"#a99c74",0,.9+c*1.8,0)),l(y(1.9,2.6,1.9,.1),"#7a6f50",0,8.4,0),l(y(2,7,1,.05),"#d8cca2",0,3,3.6,-.55),...V(xe.jungle(),.9,6,0,-4)],()=>[...V(xe.jungle(),1.9),...V(z(18),1,3.4,0,3.6),...V(z(18),.8,-3.6,0,3.4),...V(z(20),.8,0,7.6,1)],()=>V(oe.volcano(),1.5),()=>[...V(F("egg"),1.5,-2,0,0),...V(F("egg"),1.1,2.6,0,1.6),...V(oe.dino(),.95,1.6,0,-4)],()=>V(oe.cupcake(),2.4),()=>[...V(F("castle").map(c=>{let f=c.attributes.color,d=f.array;for(let I=0;I<d.length;I+=3)d[I]=Math.min(1,d[I]*1.5+.25),d[I+1]*=.75,d[I+2]=Math.min(1,d[I+2]*1.05+.1);return c}),1.4),...V(oe.lolly(),1,-6,0,3),...V(oe.lolly("#5cb8ff"),1,6,0,3)],()=>[...V(oe.coral(),1.8,-2),...V(oe.coral("#ff9b4a"),1.5,3,0,-1.5),...V(oe.coral("#b06fd0"),1.2,1.5,0,3.8),...V(oe.fish(),1.2,0,7.5,1)],()=>[...V(xe.boat(),2.7).map(c=>c.rotateZ(.35).translate(0,.4,0)),...V(F("chest"),1,5,0,2.5),...V(oe.weed(),1.3,-5,0,1)],()=>V(F("ferris"),1.5),()=>[...V(oe.tower(13,"#6f8fd0",3.4),1,-3),...V(oe.tower(9.6,"#e8a23c",3),1,2.6,0,-1),...V(oe.tower(6.6,"#5fb08a",2.6),1,1.4,0,3.4)]],J=[],Le=[],qe=new Set;function Fe(c){let f=Ia[c],[d,I]=gt[c];qe.add(c),o=31+c*17;let A=[];A.push(()=>{let k=new Qn,Z=new Qn,$=u()*6;for(let ne=0;ne<=72;ne++){let Re=ne/72*L,W=Math.sin(Re*3+$)*2+Math.sin(Re*5+$*2)*1.6,ue=b+1+W;k[ne?"lineTo":"moveTo"](Math.cos(Re)*ue,Math.sin(Re)*ue),Z[ne?"lineTo":"moveTo"](Math.cos(Re)*(ue+6),Math.sin(Re)*(ue+6))}let we=new Wt(new li(k,{depth:2.4,bevelEnabled:!1}),fi(rs[c])),Te=new Wt(new li(Z,{depth:1.2,bevelEnabled:!1}),fi([4,5].includes(c)?"#6c7188":"#f0dca4"));for(let[ne,Re]of[[we,-2.38],[Te,-2.6]])ne.rotation.x=-x,ne.position.set(d,Re,I),ne.receiveShadow=!0,f.add(ne)}),A.push(()=>{for(let k of ee)k.land===c&&Ti(k.t.p,f)}),A.push(()=>{for(let k of D)if(k.land===c){if(k.kind==="dead")continue;for(let Z=0;Z<k.legs.length;Z++)for(let $=Z+1;$<k.legs.length;$++)Ti(Ts(k,Z,$).p,f,1,.012*(Z+$))}});for(let k of D)k.land===c&&k.kind==="loop"&&A.push(()=>{let Z=P(Y[k.place]());Z.position.set(k.cx,0,k.cz),Z.rotation.y=Math.atan2(k.x-k.cx,k.z-k.cz),f.add(Z),J[k.place]=Z});for(let k of D)k.land===c&&k.kind==="dead"&&A.push(()=>{let Z=k.legs[0],$=[l(E(8.2,8.4,.36,40),"#8a5a33",0,0,0),l(E(7.6,7.6,.4,40),"#d9b07a",0,.02,0)],we=P($);we.position.set(k.x+Z.dx*6.5,-.02,k.z+Z.dz*6.5),f.add(we);let Te=P([l(y(3.6,.5,.5,.1),"#d8342b",0,1.5,0),l(y(.4,1.6,.4,.05),"#f4f1ea",-1.2,.8,.1),l(y(.4,1.6,.4,.05),"#f4f1ea",1.2,.8,.1),l(w(.32),"#ffd23f",-1.7,2,0),l(w(.32),"#ffd23f",1.7,2,0)]);Te.position.set(k.x-Z.dx*2.4,0,k.z-Z.dz*2.4),Te.rotation.y=Math.atan2(Z.dx,Z.dz),f.add(Te);let ne=P(V(F("chest"),.9)),Re=-Z.dz,W=Z.dx;ne.position.set(k.x-Z.dx*4+Re*6.5,0,k.z-Z.dz*4+W*6.5),ne.rotation.y=Math.atan2(Z.dx,Z.dz)-.4,f.add(ne);let ue=P(z(je[c]));ue.scale.setScalar(1.5),ue.position.set(k.x-Z.dx*7,0,k.z-Z.dz*7),ue.rotation.y=Math.atan2(Z.dx,Z.dz),f.add(ue),k.pal=ue,ue.visible=!he.friends[c]});let U=[];A.push(()=>{let k=0;for(;U.length<46&&k++<900;){let Z=u()*L,$=Math.sqrt(u())*(b-7),we=d+Math.cos(Z)*$,Te=I+Math.sin(Z)*$,ne=u()*T[c].length|0,Re=6.2;U.some(W=>Math.hypot(W.x-we,W.z-Te)<6.4)||D.some(W=>W.land===c&&W.kind==="loop"&&Math.hypot(W.cx-we,W.cz-Te)<14.5)||D.some(W=>W.land===c&&W.kind==="dead"&&Math.hypot(W.x-we,W.z-Te)<15)||Yl(we,Te,c)<Re||U.push({x:we,z:Te,k:ne,r:u()*L,s:.95+u()*.7})}});let j={};for(let k=0;k<5;k++)A.push(()=>{let Z=[];U.forEach(($,we)=>{if(we%5!==k)return;let Te=j[$.k]||(j[$.k]=Ta(T[c][$.k]()));Z.push(Te.clone().applyMatrix4(R.compose(a($.x,-.02,$.z),M.setFromEuler(v.set(0,$.r,0)),a($.s,$.s,$.s))))}),Z.length&&f.add(P(Z))});Le.push(...A)}function Ge(c){let f=new Hn;As[c.id]=f,h.add(f),Ti(c.t.p,f);let d=[];for(let A=c.wet[0]-6;A<=c.wet[1]+6;A+=7){let U=c.t.p[A],j=c.t.p[A-1],k=c.t.p[A+1];if(!U)continue;let Z=Math.atan2(k.x-j.x,k.z-j.z);if(d.push(l(y(3.6,.4,4.2,.05),"#c98a4e",U.x,U.y-.2,U.z,0,Z)),(A-c.wet[0]+6)/7%3===0)for(let $ of[-1.4,1.4])d.push(l(E(.28,.36,U.y+3,8),"#8a5a33",U.x+Math.cos(Z)*$,(U.y-3)/2,U.z-Math.sin(Z)*$));for(let $ of[-1.75,1.75])d.push(l(y(.18,.9,.18,.02),"#d8342b",U.x+Math.cos(Z)*$,U.y+.4,U.z-Math.sin(Z)*$),l(y(.16,.16,3.9,.02),"#fff6e4",U.x+Math.cos(Z)*$,U.y+.85,U.z-Math.sin(Z)*$,0,Z))}let I=[];c.t.p.forEach((A,U)=>{if(U%5||A.y<.25||U>c.wet[0]-3&&U<c.wet[1]+3)return;let j=gt.findIndex(k=>Math.hypot(k[0]-A.x,k[1]-A.z)<b+3);I.push(l(new Mi(1.9,2.4+A.y*.8,A.y+.1,10),rs[Math.max(0,j)],A.x,(A.y-.1)/2-.03,A.z))}),d.length&&f.add(P(d)),I.length&&f.add(P(I))}let $e=(()=>{let c=new Qn;for(let d=0;d<10;d++){let I=d*Math.PI/5-x,A=d%2?.42:.95;c[d?"lineTo":"moveTo"](Math.cos(I)*A,Math.sin(I)*A)}c.closePath();let f=new li(c,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return f.rotateZ(Math.PI),f})(),ut=[];for(let c of ee){let f=c.kind==="link"?17:c.kind==="loop"?13:14;for(let d=f*.6;d<c.len-2;d+=f){let I=c.t.p[Math.round(d/as)];I&&ut.push({x:I.x,y:I.y+3.1,z:I.z,e:c.id,i:ut.length})}}let bt=new Ki($e,new yn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.55,roughness:.35}),ut.length);bt.frustumCulled=!1,h.add(bt);let he={places:{},friends:{},stars:{},edges:{},lands:{0:1},seen:{},off:{},happy:{}},xt=()=>Ve("save",JSON.parse(JSON.stringify(he)));for(let[c,f]of Object.entries(Ve("load")||{}))c in he&&f&&typeof f=="object"?he[c]={...he[c],...f}:c==="bonus"&&(he.bonus=+f||0);let Zt=c=>Object.keys(c).length;te=h;let zt=Oe[e.kind]?e.kind:0,Nt=Oe[zt],Vt=[[fe(zt,e.color||de[0]),0],[Ue(zt,e.color||de[0]),4]],Xe=[2.25,1.3],sn=3.9,Ft=["#2f77b8","#ffc814","#3a9a4c","#f26a1b","#7a3aa3","#e8639a","#19a7a0","#d3203a","#8bbf3a","#5b6fd6","#c98a4e"],un=11.45,Lt=[],Nn=[2,18,20,17,10,6,0,7,12,3,5],di=c=>Yt[c>>1][c%2],Xn=()=>Lt.filter(c=>c.L!==null&&!c.gone).map(c=>c.L),Ct=c=>Object.keys(he.off).filter(f=>he.off[f]===c+1).map(Number),an=c=>[-1,1].flatMap(f=>[-1.02,1.02].map(d=>st.clone().translate(d,.5,f*c*.62)));function xn(c,f){let I=Lt.find(A=>A.L===null&&!A.gone);if(!I){let A=[0,1,2,3,4,5,6,7,8,9,10].find(U=>!Lt.some(j=>j.k===U));I={k:A,v:P([...nt(Ft[A],3.4),...an(1.7)]),o:7.5+sn*Lt.length,L:null,pop:f?1:0},h.add(I.v),Lt.push(I)}return c!==null&&(I.L=c,I.m=P(z(je[c])),I.m.scale.setScalar(1.05),I.m.position.set(0,1.02,0),I.v.add(I.m),f&&(I.hop=1)),tn(),I}let Xt=()=>Lt.filter(c=>!c.gone),tn=()=>{un=2.25+7.5+sn*(Math.max(1,Xt().length)-1)+1.7,ct.length&&Jl()},ct=[],wt=0,nn=0,Sn=0,mr=0,Cn=null,qt=null,lt=null,on="ride",Bn=0,pi=0,La=0,Ut=null,D_=null,Zl=D.find(c=>c.land===0&&c.kind==="junction"),gr=(c,f)=>{let d=f?[...c.t.p].reverse():c.t.p;ct.push({p:d,len:c.len,n:c.t.n,e:c,dir:f}),ct.length>26&&ct.shift(),he.edges[c.id]||(he.edges[c.id]=1,xr=!0);let I=D[f?c.a:c.b];he.seen[I.id]=1,fd(c,f),Cn=null,qt=null},Lh=()=>{let c=ct[ct.length-1];return c.e?{n:D[c.dir?c.e.a:c.e.b],l:c.dir?c.e.la:c.e.lb}:null},xr=!0,mi=(c,f)=>{let d=ct.length-1;for(;c<0&&d>0;)d--,c+=ct[d].len;let I=ct[d],A=re(c/I.len,0,1)*I.n,U=Math.min(I.n-1,Math.floor(A)),j=I.p[U],k=I.p[U+1];return f.lerpVectors(j,k,A-U)},Ot=a(),jt=a(),qn=a(),ls=a(0,0,1);function Dh(){cd(Nh)}let Nh=0;function Jl(){let c=wt;for(let f=0;f<ct.length-1;f++)c+=ct[f].len;for(let f=0;f<24&&c<un+4;f++){let d=ct[0],I;if(d.e){let A=D[d.dir?d.e.b:d.e.a],U=d.dir?d.e.lb:d.e.la,j=A.kind==="dead"?[]:Pe(A,U).map($=>$.leg),k=j.find($=>ee[A.legs[$].edge].kind==="ring")??j.find($=>ee[A.legs[$].edge].kind!=="dead")??j[0];if(k===void 0)break;let Z=Ts(A,k,U);I={p:Z.p,len:Z.len,n:Z.n,arc:1,next:d.e.id,from:A,o:U,in:k}}else{let A=ee[d.from.legs[d.in].edge],U=A.b===d.from.id&&A.lb===d.in?0:1;I={p:U?[...A.t.p].reverse():A.t.p,len:A.len,n:A.t.n,e:A,dir:U}}ct.unshift(I),c+=I.len}}let N_=a(),U_=a(),F_=new Un,O_=a(0,1,0);function cd(c){let f=[...Vt.map(([A,U],j)=>({v:A,d:Xe[0]+U,h:Xe[j],fly:11-j})),...Lt.map(A=>({v:A.v,d:Xe[0]+A.o,h:1.7,c:A,fly:2.4}))],d=lt&&lt.long&&lt.f||0,I=0;for(let A of Lt){if(A.gone)continue;let U=7.5+sn*I++;A.o+=(U-A.o)*Math.min(1,c*3)}if(f.forEach((A,U)=>{let j=A.d;if(d){let Z=re(d*1.25-(A.c?Math.min(U,8)*.03:0),0,1),$=Z*Z*(3-2*Z);A.e=$,j=Se(j,A.c?j-(Xe[0]+7.5-1.7):un-j,$)}if(mi(wt-j+A.h*.6,Ot),mi(wt-j-A.h*.6,jt),lt&&!lt.long)for(let Z of[Ot,jt]){let $=lt.c,we=Z.x-$.x,Te=Z.z-$.z,ne=lt.a;Z.set($.x+we*Math.cos(ne)+Te*Math.sin(ne),Z.y,$.z-we*Math.sin(ne)+Te*Math.cos(ne))}let k=A.v;if(k.position.addVectors(Ot,jt).multiplyScalar(.5),k.position.y+=O-.06,qn.copy(Ot),qn.y=k.position.y+(Ot.y-jt.y)*.5,k.lookAt(qn),U||ls.subVectors(Ot,jt).normalize(),d&&(k.position.y+=Math.sin(A.e*Math.PI)*A.fly,k.rotateY(A.e*Math.PI)),k.wheels)for(let Z of k.wheels)Z.rotation.x+=nn*c*2;if(A.c){let Z=A.c;Z.pop>0&&(Z.pop=Math.max(0,Z.pop-c*1.6)),Z.gone&&(Z.gone+=c*2.2),k.scale.setScalar(Math.max(.01,Z.gone?1-Math.min(1,Z.gone-1):1-Z.pop**2*(1+Math.sin(Z.pop*9)*.2))),Z.m&&(Z.hop>0&&(Z.hop=Math.max(0,Z.hop-c*1.3)),Z.m.position.y=1.02+(be?0:Math.sin(Z.hop*Math.PI||0)*2.2+Math.abs(Math.sin(pi*3+Z.k*1.7))*.1*Math.min(1,nn/6)))}}),Lt.some(A=>A.gone>=2)){for(let A of Lt)A.gone>=2&&(h.remove(A.v),A.v.geometry.dispose());Lt=Lt.filter(A=>!(A.gone>=2)),tn()}}function hd(){let c=ct.length-1,f=wt-un;for(;f<0&&c>0;)c--,f+=ct[c].len;f=Math.max(0,f),ct=ct.slice(c).reverse().map(d=>({...d,p:[...d.p].reverse(),...d.e?{dir:1-d.dir}:{in:d.o,o:d.in,next:d.from.legs[d.in].edge}})),wt=ct[ct.length-1].len-f,Xt().forEach((d,I,A)=>d.o=7.5+sn*(A.length-1-I)),Lt.reverse(),Cn=null,qt=null,Jl()}let Uh={logs:["stop","Logs on the track! Stop!","Tap the logs!",()=>V(xe.logs?F("logs"):oe.rock(),1)],rocks:["stop","Rocks on the track! Stop!","Tap the rocks!",()=>[...oe.rock("#8f979f"),...V(oe.rock("#aab0b8"),.8,-1.6,0,1.4)]],drift:["stop","Deep snow ahead! Stop!","Tap the snow!",()=>[[-1.6,0,1.6],[.2,.6,2],[1.9,-.2,1.5],[.4,-1.4,1.5]].map(([c,f,d])=>l(w(d),"#ffffff",c,d*.55,f))],canes:["stop","Candy canes on the track! Stop!","Tap the candy!",()=>[...oe.cane().map(c=>c.clone().rotateZ(1.4).translate(2.6,.7,0)),...oe.cane().map(c=>c.clone().rotateZ(1.45).translate(2.4,1.5,1))]],bridge:["stop","The bridge is broken! Stop!","Tap to mend it!",()=>[l(y(4.4,.5,.5,.1),"#d8342b",0,1.6,0),l(y(4.4,.5,.52,.1),"#ffffff",0,2.3,0),l(y(.4,3,.4,.05),"#5a3a20",-1.9,1.5,0),l(y(.4,3,.4,.05),"#5a3a20",1.9,1.5,0),l(w(.4),"#ffb300",-1.9,3.2,0),l(w(.4),"#ffb300",1.9,3.2,0)]],meteor:["stop","Space rocks! Stop!","Tap the space rocks!",()=>[...V(oe.rock("#7a5fa8"),1.1),l(w(.5),"#ff8a2a",1,2.2,.4)]],jam:["stop","A car on the track! Stop!","Tap to push it!",()=>V(oe.car("#ffd23f"),1.25)],sheep:["toot","A sheep on the track! Blow the whistle!","",()=>V(z(2),1.5)],trex:["toot","A dinosaur! Blow the whistle!","",()=>oe.dino("#e0633a","#ffd23f")],octopus:["toot","A giant octopus! Blow the whistle!","",()=>V(z(27),2.6)],ufo:["toot","A flying saucer! Blow the whistle!","",()=>[l(w(1.5),"#9fdcf3",0,3.6,0),l(w(3),"#b8c4cf",0,3,0,0,0,0,1,.28,1),...[0,1,2,3,4,5].map(c=>l(w(.3),c%2?"#ffd23f":"#e2382c",Math.cos(c*1.047)*2.6,3,Math.sin(c*1.047)*2.6))]],boulder:["run","A giant boulder! Go fast!","",()=>[l(ht(3,1),"#b9743f",0,0,0),l(ht(2.6,1),"#a5632f",.7,.5,.3)]],snowball:["run","A giant snowball! Go fast!","",()=>[l(w(3.1),"#ffffff",0,0,0),l(w(.5),"#cfe0ea",2.6,1,1),l(w(.6),"#cfe0ea",-1,2.6,-1)]],gumball:["run","A giant gumball! Go fast!","",()=>[l(w(3),"#ff5f9e",0,0,0),l(_e(2.7,.45),"#ffffff",0,0,0)]]},$l={},ud=c=>{if(!$l[c]){let f=P(Uh[c][3]());f.visible=!1;let d=new Hn;d.add(f),d.m=f,h.add(d),$l[c]=d}return $l[c]};function fd(c,f){if(Ut&&(Ut.stage==="chase"&&vr("You got away!"),Ut.g.m.visible=!1,Ut=null,r("tap").hidden=!0),cs(),c.kind!=="link")return;let[d,...I]=Uh[c.hazard];if(c.times=(c.times||0)+1,c.times>1&&u()<.35)return;let A=ud(c.hazard);Ut={kind:d,name:c.hazard,g:A,stage:"wait",warn:I[0],tap:I[1],d:c.len*(d==="run"?.18:.62),hits:0,t:0,seg:ct[ct.length-1],brave:!0},A.scale.setScalar(1),A.rotation.set(0,0,0),A.m.rotation.set(0,0,0),d!=="run"&&(mi(Ut.d,Ot),mi(Ut.d+1,jt),A.position.copy(Ot),A.position.y+=O,A.lookAt(jt.x,A.position.y,jt.z),d==="toot"&&Ut.name!=="ufo"&&A.rotateY(Math.PI),A.m.visible=!0)}function dd(c){let f=Ut;if(!f)return;if(ct[ct.length-1]!==f.seg){f.stage==="chase"&&vr("You got away!"),f.g.m.visible=!1,Ut=null,cs(),r("tap").hidden=!0;return}let d=f.d-wt;if(f.t+=c,f.kind==="run"){if(f.stage==="wait"&&wt>f.d&&(f.stage="chase",f.b=wt-un-22.5,fn(f.warn,"danger",3),f.g.m.visible=!0,r("flash").hidden=!1,r("fast").classList.add("hot")),f.stage==="chase"){let I=Math.min(16.5,8+f.t*4);f.b+=(on==="ride"?I:0)*c,mi(f.b,Ot),f.g.position.copy(Ot),f.g.position.y+=3.3,mi(f.b+1,jt),f.g.lookAt(jt.x,f.g.position.y,jt.z),f.g.m.rotation.x+=I*c/3,(vt-=c)<0&&(vt=.45,Ve("air","lowpass",150,.6,.06,.12,.3,.25));let A=wt-un-3;f.b>A?(f.brave=!1,f.stage="gone",f.g.m.visible=!1,Oa(Ot,f.name==="snowball"?"#ffffff":f.name==="gumball"?"#ff8fc0":"#b9743f"),Da=1.4,Sn=1,Ve("clunk"),fn("Bump! What a push!","",2),cs()):(wt>f.seg.len-12||f.t>11&&f.d-f.b>30)&&(f.stage="gone",f.g.m.visible=!1,Oa(f.g.position,"#ffffff"),cs(),vr("You got away!"))}return}if(f.stage==="wait"&&!bn&&d<58&&d>0&&(f.stage="warn",fn(f.warn,"danger",6),r("flash").hidden=!1,(f.kind==="toot"?r("toot"):r("go")).classList.add("hot")),f.again>0&&f.stage==="warn"&&(f.again-=c)<=0&&fn("Blow the whistle!","danger",5),f.stage==="warn"&&(!be&&f.kind==="toot"&&(f.g.m.position.y=Math.abs(Math.sin(pi*5))*.6),d<Xe[0]*.4+3.2&&nn>.4?pd(f):f.kind==="stop"&&nn<.3&&d<57&&(f.stage="tap",cs(),Fh(f.tap))),f.stage==="flee"){f.f+=c;let I=f.f;f.name==="ufo"?f.g.position.y+=c*(8+I*20):f.name==="octopus"?f.g.position.y-=c*5:(f.g.position.addScaledVector(f.away,c*11),f.g.position.y=Math.max(0,f.g.position.y-c*2)*1+(be?0:Math.abs(Math.sin(I*12))*.25)),I>2.4&&(f.g.m.visible=!1,f.stage="gone")}f.stage==="clear"&&(f.f+=c,f.g.scale.setScalar(Math.max(.01,1-f.f*2.2)),f.g.rotation.y+=c*6,f.f>.45&&(f.g.m.visible=!1,f.stage="gone"))}let Kl=c=>Math.max(0,Math.min(1,+e.up?.[c]||0)),Gi={engine:Kl("engine"),magnet:Kl("magnet"),springs:Kl("springs")},Da=0,cs=()=>{r("flash").hidden=!0;for(let c of["toot","go","fast"])r(c).classList.remove("hot")};function pd(c){c.brave=!1,nn=-7+4.5*Gi.springs,Cs=.9-.45*Gi.springs,Sn=0,_r=.5*(1-.7*Gi.springs),Ve("clunk"),mi(c.d,Ot),Ot.y+=2,Oa(Ot,"#ffd23f"),fn("Bonk! No harm done.","",2.2),c.kind==="stop"?(c.stage="tap",cs(),Fh(c.tap)):c.again=2.3,Ai()}let Cs=0,_r=0;function Fh(c){let f=r("tap");f.textContent=c,f.hidden=!1}function Ql(){let c=Ut;!c||c.stage!=="tap"||(c.hits++,Ve("knock"),Oa(c.g.position,"#d9c7a8"),c.g.scale.setScalar(1-c.hits*.2),c.hits>=3&&(c.stage="clear",c.f=0,r("tap").hidden=!0,vr("All clear! Press Go!"),r("go").classList.add("hot")))}function vr(c){Ve("good");let f=Ut?.brave?5:2;he.bonus=(he.bonus||0)+f,fn(c+" +"+f,"big",2.4),yr(),xt()}function jl(){Ve("toot",2),ec(6);let c=Ut;if(c&&c.kind==="toot"&&c.stage==="warn"||c&&c.kind==="toot"&&c.stage==="wait"&&c.d-wt<70){c.stage="flee",c.f=0;let f=c.g.rotation;mi(c.d+1,Ot),mi(c.d,jt);let d=Ot.x-jt.x,I=Ot.z-jt.z;c.away=a(I,0,-d).normalize(),c.name!=="octopus"&&c.name!=="ufo"&&c.g.lookAt(c.g.position.x+c.away.x,c.g.position.y,c.g.position.z+c.away.z),Ve("cry",{sheep:"Sheep",trex:"T. rex",octopus:"Octopus",ufo:"Alien"}[c.name]),cs(),vr({sheep:"Thank you, sheep!",trex:"It ran away!",octopus:"Bye bye, octopus!",ufo:"Bye bye, aliens!"}[c.name])}}let Na=90,hs=new Ki(w(.5,8),new yn({roughness:1,transparent:!0,opacity:.9}),Na),Oh=[...Array(Na)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),Ua=0;hs.frustumCulled=!1,h.add(hs);for(let c=0;c<Na;c++)hs.setColorAt(c,new mt("#fff"));let Bh=new mt,Fa=(c,f,d,I,A,U,j,k,Z,$)=>{let we=Oh[Ua];Object.assign(we,{x:c,y:f,z:d,vx:I,vy:A,vz:U,l:k,m:k,s:Z,g:$}),hs.setColorAt(Ua,Bh.set(j)),hs.instanceColor.needsUpdate=!0,Ua=(Ua+1)%Na},Oa=(c,f)=>{for(let d=0;d<16;d++){let I=d*2.4;Fa(c.x,c.y+1,c.z,Math.cos(I)*(4+d%4),6+d%5,Math.sin(I)*(4+d%4),d%3?f:"#ffffff",1,.9,14)}},ec=c=>{let f=Vt[0][0];if(Nt[1]){Nt[1]===1&&(c=Math.ceil(c/3));for(let d=0;d<c;d++)Ot.set(0,Nt[3],Nt[2]).applyMatrix4(f.matrixWorld),Fa(Ot.x,Ot.y,Ot.z,(u()-.5)*1.5,3+u()*2,(u()-.5)*1.5,Nt[1]===1?"#c9ced4":"#ffffff",1.3,(Nt[1]===1?.45:.7)+u()*.5,-.5)}},Ba=c=>{for(let f=0;f<44;f++)Fa(c.x+(u()-.5)*5,c.y+4,c.z+(u()-.5)*5,(u()-.5)*13,7+u()*8,(u()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][f%5],1.9,.62,11)},tc=0;function fn(c,f="",d=2.6,I){I||Me(c.replace(/ \+\d+$/,""));let A=r("say");A.textContent=c,A.className=f,A.hidden=!1,tc=d}let md='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',gd='<svg viewBox="0 0 24 24" style="fill:#d8342b;stroke:none"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/></svg>',xd='<svg viewBox="0 0 24 24" style="fill:#8a5a2b;stroke:none"><circle cx="6" cy="9" r="2.300"/><circle cx="10" cy="5.500" r="2.400"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="18.500" cy="9" r="2.300"/><path d="M12 10.500c-3 0-6 3.600-6 6.500 0 2 1.500 3 3.200 3 1 0 1.900-.5 2.800-.5s1.800.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.500-6-6.500z"/></svg>';function yr(){r("found").innerHTML=gd+Zt(he.places)+" of 22",r("pals").innerHTML=xd+Zt(he.friends)+" of 11",r("stars").innerHTML=md+(Zt(he.stars)+(he.bonus||0))}function Ai(){let c=r("go");c.className="rb"+(Sn?" stop":""),c.innerHTML=Sn?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'}function _d(c,f){let d=ee[c.legs[f].edge];if(d.kind==="link"){let I=Ie[d.link],A=I[0]===c.land?I[1]:I[0];return he.lands[A]?Jt[A]:"New land?"}return d.kind==="spoke"?he.places[d.place]?Yt[c.land][d.place%2]:"???":d.kind==="dead"?he.friends[c.land]?"Dead end":"???":he.edges[d.id]?"":"New track"}let nc=["#2f74d0","#ff8a2a"].map(c=>{let f=new Qn([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(A=>new Be(...A))),d=new Wt(new li(f,{depth:.3,bevelEnabled:!1}),new yn({color:c,emissive:c,emissiveIntensity:.6}));d.geometry.rotateX(x);let I=new Hn;return I.add(d),I.visible=!1,h.add(I),I});function vd(){let c=r("fork");if(!qt||Ut&&["warn","tap","clear","chase"].includes(Ut.stage)){c.hidden=!0,nc.forEach(f=>f.visible=!1);return}(c.hidden||c.k!==qt.n.id+"/"+qt.l)&&(c.hidden=!1,c.k=qt.n.id+"/"+qt.l,["L","R"].forEach((f,d)=>{let I=_d(qt.n,qt.w[d].leg);r(f).lastElementChild.textContent=I,r(f).setAttribute("aria-label",(d?"Right":"Left")+(I?", "+I:""));let A=qt.n.legs[qt.w[d].leg],U=nc[d];U.position.set(qt.n.x+A.dx*9,1.1,qt.n.z+A.dz*9),U.rotation.y=Math.atan2(A.dx,A.dz),U.visible=!0})),r("L").className=Cn===null?"":Cn===0?"on":"off",r("R").className=Cn===null?"":Cn===1?"on":"off",nc.forEach((f,d)=>{let I=Cn===null?1+(be?0:Math.sin(pi*6)*.12):Cn===d?1.35:.55;f.scale.setScalar(I)})}let Mr=c=>{qt&&(Cn=c,on==="ride"&&!Sn&&!Ut&&(Sn=1,Ai()))};function zh(c,f){let d=c.getContext("2d"),I=-455,A=455,U=-500,j=305,k=c.width,Z=c.height,$=f?Math.min(k/(A-I),Z/(j-U)):k/250,we=Vt[0][0].position;d.setTransform(1,0,0,1,0,0),d.fillStyle="#3b9fd6",d.fillRect(0,0,k,Z),f?d.setTransform($,0,0,$,k/2-(I+A)/2*$,Z/2-(U+j)/2*$):d.setTransform($,0,0,$,k/2-we.x*$,Z/2-we.z*$),gt.forEach(([ne,Re],W)=>{d.beginPath(),d.arc(ne,Re,b,0,7),d.fillStyle=he.lands[W]?rs[W]:"#7fb9da",d.fill(),he.lands[W]||(d.fillStyle="#ffffffcc",d.font='800 90px "Baloo 2","Trebuchet MS",sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("?",ne,Re+6))}),d.lineCap="round",d.lineJoin="round";let Te=(ne,Re,W,ue)=>{d.setLineDash(ue||[]),d.lineWidth=Re,d.strokeStyle=W,d.beginPath(),ne.forEach((ie,Je)=>{Je%6&&Je<ne.length-1||d.lineTo(ie.x,ie.z)}),d.stroke(),d.setLineDash([])};for(let ne of ee)if(he.edges[ne.id])Te(ne.t.p,9,"#6b431d"),Te(ne.t.p,5,"#f6dcae");else for(let[Re,W,ue]of[[ne.a,ne.la,0],[ne.b,ne.lb,1]])if(he.seen[Re]&&D[Re].kind!=="dead"){let ie=ue?[...ne.t.p].reverse():ne.t.p;Te(ie.slice(0,Math.min(ie.length,ne.kind==="link"?50:34)),6,"#fff",[1,11])}for(let ne of D)he.seen[ne.id]&&ne.kind!=="dead"&&(d.fillStyle="#6b431d",d.beginPath(),d.arc(ne.x,ne.z,7,0,7),d.fill(),d.fillStyle="#f6dcae",d.beginPath(),d.arc(ne.x,ne.z,4.5,0,7),d.fill());for(let ne of D){let Re=ne.kind==="loop",W=Re?he.places[ne.place]:ne.kind==="dead"?he.friends[ne.land]:0;if(!Re&&ne.kind!=="dead"||!W)continue;let ue=Re?ne.cx:ne.x,ie=Re?ne.cz:ne.z;d.fillStyle=Re?"#d8342b":"#8a5a2b",d.beginPath(),d.arc(ue,ie,15,0,7),d.fill(),d.strokeStyle="#fff",d.lineWidth=4,d.stroke(),d.beginPath(),d.moveTo(ue-7,ie),d.lineTo(ue-2,ie+5),d.lineTo(ue+7,ie-6),d.stroke()}for(let ne of Xn()){let Re=Nn[ne],W=D.find(ie=>ie.place===Re);if(!he.lands[Re>>1])continue;let ue=f?46:36;d.fillStyle="#ffd23f",d.strokeStyle="#2a1520",d.lineWidth=4,d.beginPath(),d.arc(W.cx,W.cz,ue/2+3,0,7),d.fill(),d.stroke(),d.drawImage(Xh(ne),W.cx-ue/2,W.cz-ue/2,ue,ue)}f&&(d.font='800 27px "Baloo 2","Trebuchet MS",sans-serif',d.textAlign="center",d.textBaseline="middle",gt.forEach(([ne,Re],W)=>{if(!he.lands[W])return;let ue=[0,1].filter(ie=>he.places[W*2+ie]).length+(he.friends[W]?1:0);d.lineWidth=7,d.strokeStyle="#fff",d.fillStyle="#2a1520";for(let[ie,Je]of[[Jt[W],-10],[ue+" of 3",18]])d.strokeText(ie,ne,Re+Je),d.fillText(ie,ne,Re+Je)})),d.save(),d.translate(we.x,we.z),d.rotate(Math.atan2(ls.z,ls.x)),d.scale(f?1.35:.8,f?1.35:.8),d.fillStyle="#fff",d.strokeStyle="#2a1520",d.lineWidth=4,d.beginPath(),d.moveTo(24,0),d.lineTo(-14,15),d.lineTo(-7,0),d.lineTo(-14,-15),d.closePath(),d.fillStyle="#ffd23f",d.fill(),d.stroke(),d.restore()}function za(){on="map",r("map").hidden=!1;let c=Math.min(innerWidth-32,1100),f=Math.min(innerHeight-104,900),d=Math.min(c/910,f/805),I=r("big"),A=Math.min(devicePixelRatio||1,2);I.style.width=910*d+"px",I.style.height=805*d+"px",I.width=910*d*A,I.height=805*d*A,zh(I,!0)}function kh(c,f,d){if(c==="place"){if(he.places[f])return;he.places[f]=1,fn("You found the "+Yt[f>>1][f%2]+"!","big",4)}else{if(he.friends[f])return;he.friends[f]=1,fn(at[f]+" wants a ride! You found a friend!","big",4),xn(f,1),Ve("clunk")}Ve("hooray"),Ve("prize",2),c==="friend"&&(Ve("cry",at[f]),Ve("meet",je[f])),Ot.copy(d),Ot.y=1,Ba(Ot),he.bonus=(he.bonus||0)+10,yr(),xt(),xr=!0,Zt(he.places)===22&&c==="place"&&setTimeout(()=>{Ze||(fn("You found every place in the world!","big",9),Ba(Vt[0][0].position))},4200)}let Gh=c=>fn(at[c]+" wants to go to the "+di(Nn[c])+"!","",4),yd=(c,f)=>{let d=D.find(A=>A.place===c),I=Math.atan2(d.cz-d.z,d.cx-d.x)+[0,.42,-.42,.84,-.84,1.26,-1.26,1.6,-1.6,1.9,-1.9][f%11];return a(d.cx+Math.cos(I)*16.4,0,d.cz+Math.sin(I)*16.4)},ni={};function Hh(c,f){let d=he.off[c]-1,I=Object.values(ni).filter(Z=>Z.i===d).map(Z=>Z.k),A=0;for(;I.includes(A);)A++;let U=P(z(je[c])),j=yd(d,A),k=D.find(Z=>Z.place===d);U.scale.setScalar(1.5),U.position.copy(j),U.rotation.y=Math.atan2(k.cx-j.x,k.cz-j.z),h.add(U),ni[c]={m:U,i:d,k:A,p:j,from:f,t:f?0:1}}let bn=null;function Vh(c){if(bn||lt||on!=="ride")return;let f=Lt.find(d=>d.L===c&&!d.gone);if(f){if(bn={L:c,c:f,t:0,off:1,i:D[ct[ct.length-1].e?.a]?.place},!(bn.i>=0)){bn=null;return}Ve("brakes"),r("who").hidden=!0}}function Wh(c){bn||lt||on!=="ride"||!ni[c]||(bn={L:c,t:0,off:0,i:ni[c].i},Ve("brakes"),r("who").hidden=!0)}function Md(c){let f=bn;if(!(nn>.05&&!f.go)){if(!f.go)if(f.go=1,nn=0,f.off){let d=f.c;d.m.getWorldPosition(Ot),he.off[f.L]=f.i+1,Hh(f.L,Ot.clone()),d.v.remove(d.m),d.m.geometry.dispose(),d.m=null,d.L=null,Ve("cry",at[f.L])}else{let d=ni[f.L];d.back=1,d.t=0,Ve("cry",at[f.L])}if(f.t+=c,f.off&&f.t>1.1&&!f.said){f.said=1;let d=Nn[f.L]===f.i;Xt().length>1&&(f.c.gone=1),d&&!he.happy[f.L]?(he.happy[f.L]=1,he.bonus=(he.bonus||0)+20,Ve("hooray"),Ve("prize",2),fn("Just the right place! Thank you! +20","big",3.4),Ba(ni[f.L].p)):(Ve("good"),fn("Bye bye, "+at[f.L]+"!","",2.6)),yr(),xt(),xr=!0}if(!f.off&&f.t>1.1&&!f.said){f.said=1;let d=ni[f.L];h.remove(d.m),d.m.geometry.dispose(),delete ni[f.L],delete he.off[f.L],xn(f.L,1),Ve("clunk"),fn("All aboard!","big",2.4),xt(),xr=!0}if(f.t>(f.off?3.2:2.6)){let d=f.off&&he.happy[f.L]&&Zt(he.happy)===11&&!he.happy.all;bn=null,Sn=1,Ai(),d&&(he.happy.all=1,fn("Every friend is in the right place!","big",7),Ve("hooray"),Ba(Vt[0][0].position),xt())}}}function Sd(c){for(let f in ni){let d=ni[f];d.t<1&&!d.back?(d.t=Math.min(1,d.t+c*1.1),d.m.position.lerpVectors(d.from,d.p,d.t),d.m.position.y+=Math.sin(d.t*Math.PI)*5,d.m.scale.setScalar(Se(1.05,1.5,d.t))):d.back?(d.t=Math.min(1,d.t+c*1.1),Ot.copy(Vt[0][0].position),d.m.position.lerpVectors(d.p,Ot,d.t),d.m.position.y+=Math.sin(d.t*Math.PI)*5+d.t*2,d.m.scale.setScalar(Se(1.5,.5,d.t))):d.m.position.y=be?0:Math.max(0,Math.sin(pi*4+d.k*2+d.i))*.35}}let ic={};function Xh(c){if(ic[c])return ic[c];let f=112,d=new Dn(f,f,{samples:4});d.texture.colorSpace=Tn;let I=new Ji,A=new _n(30,1,.5,60);I.environment=h.environment,I.environmentIntensity=.7;let U=new ir("#fff",2.4);U.position.set(-3,6,8);let j=P(z(je[c]));j.rotation.y=-.35,I.add(U,j),j.updateMatrixWorld(!0);let k=new Kn().setFromObject(j),Z=k.getCenter(a()),$=k.getSize(a()).length();A.position.set(Z.x,Z.y+$*.3,Z.z+$*1.75),A.lookAt(Z);let we=new Uint8Array(f*f*4),Te=document.createElement("canvas");Te.width=Te.height=f;let ne=Te.getContext("2d"),Re=ne.createImageData(f,f),W=ot.getClearColor(new mt),ue=ot.getClearAlpha(),ie=ot.toneMappingExposure;ot.setClearColor("#000",0),ot.setRenderTarget(d),ot.clear(),ot.render(I,A),ot.readRenderTargetPixels(d,0,0,f,f,we),ot.setRenderTarget(null),ot.setClearColor(W,ue);for(let Je=0;Je<f;Je++)Re.data.set(we.subarray((f-1-Je)*f*4,(f-Je)*f*4),Je*f*4);for(let Je=0;Je<Re.data.length;Je+=4){let Ye=Re.data[Je+3]/255;if(Ye>0)for(let Ke=0;Ke<3;Ke++)Re.data[Je+Ke]/=Ye}return ne.putImageData(Re,0,0),j.geometry.dispose(),d.dispose(),ic[c]=Te}function bd(){let c=r("who"),f=ct[ct.length-1];if(!(on==="ride"&&!bn&&!lt&&f.e&&f.e.kind==="loop"&&wt>6&&wt<f.len-9)){c.hidden||(c.hidden=!0),c.k="";return}let I=f.e.place,A=Xn().sort((ne,Re)=>(Nn[Re]===I)-(Nn[ne]===I)),U=Ct(I),j=6,k=U.slice(0,Math.max(1,j-A.length)),Z=A.slice(0,j-k.length),$=I+":"+Z+":"+k;if(!Z.length&&!k.length){c.hidden=!0;return}if(c.k===$){c.hidden=!1;return}c.k=$,c.hidden=!1;let we=r("faces");we.innerHTML="";let Te=(ne,Re)=>{let W=document.createElement("button"),ue=document.createElement("canvas"),ie=Xh(ne);ue.width=ue.height=ie.width,ue.getContext("2d").drawImage(ie,0,0),W.append(ue),W.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24"><path d="'+(Re?"M12 3 4 12h5v9h6v-9h5z":"M12 21l8-9h-5V3H9v9H4z")+'"/></svg>'),W.className=Re?"on":Nn[ne]===I?"wish":"",W.dataset.f=ne,W.setAttribute("aria-label",Re?at[ne]+", get on":at[ne]+", get off"),W.onclick=()=>Re?Wh(ne):Vh(ne),we.append(W)};Z.forEach(ne=>Te(ne,0)),k.forEach(ne=>Te(ne,1)),r("whot").textContent=Z.length?"Who gets off here?":"Who wants a ride?",he.places[I]&&Me(r("whot").textContent)}function Ed(){let{n:c,l:f}=Lh(),d=ct[ct.length-1],I=wt-d.len;if(c.kind==="dead"){wt=d.len,nn=0;let k=c.legs[0];lt={c:a(c.x+k.dx*6.5,0,c.z+k.dz*6.5),a:0,t:0,n:c};return}let A,U=Pe(c,f);if(c.kind==="through")A=U[0].leg;else if(c.kind==="loop")A=f===0?(d.e.flip=!d.e.flip)?1:2:0;else{if(Cn===null)return!1;A=U[Cn].leg}let j=Ts(c,f,A);ct.push({p:j.p,len:j.len,n:j.n,arc:1,next:c.legs[A].edge,from:c,o:A,in:f}),wt=I,qt=null}function wd(){let c=ct[ct.length-1];wt-=c.len;let f=ee[c.next];gr(f,f.a===c.from.id&&f.la===c.o?0:1)}let sc=0,Sr,qh=a(),Yh=a(),rc=!0,ac=0,br=60,ka=0,Er=0;function Zh(c){pi+=c,Nh=c;let f=ct[ct.length-1];if(lt){if(lt.t+=c,!(lt.t<.9)){!lt.cl&&lt.said&&lt.t>.9+lt.hold&&(lt.cl=1,Ve("clunk")),lt.said||(lt.said=1,!he.friends[lt.n.land]?(kh("friend",lt.n.land,lt.n.pal?lt.n.pal.position:lt.c),lt.n.pal&&(lt.n.pal.visible=!1),lt.hold=6.2,lt.wish=lt.n.land):(fn("Dead end! Turn around.","",2.4),lt.hold=.5)),lt.wish!==void 0&&lt.t>4.1&&(Gh(lt.wish),lt.wish=void 0),lt.long=Xt().length>1;let U=re((lt.t-.9-lt.hold)/(lt.long?3:2.6),0,1);if(lt.f=U,lt.a=Math.PI*(U*U*(3-2*U)),U>=1){let j=f.e,k=lt.long;lt=null,k?hd():(ct.length=0,gr(j,f.dir?0:1),wt=13.05),Sn=1,Ai()}}}else if(on==="ride"){if(Cs>0)Cs-=c,nn+=c*8,(Cs<=0||nn>0)&&(nn=0,Cs=0);else{let j=Sn?mr>0?19+4*Gi.engine:11+4*Gi.engine:0;if(Da>0&&(Da-=c,j=24),mr>0&&(mr-=c),f.e){let k=Lh(),Z=f.len-wt;k.n.kind==="junction"&&(Z<70&&!qt&&(qt={n:k.n,l:k.l,w:Pe(k.n,k.l)}),Cn===null&&Z<34&&(j=Math.min(j,Math.max(0,(Z-1.5)*.55)))),k.n.kind==="dead"&&(j=Math.min(j,Math.max(1.2,Z*.5))),(k.n.kind==="loop"&&Z<20||f.e.kind==="loop")&&(j=Math.min(j,f.e.kind==="loop"&&!he.places[f.e.place]?7.5:12))}Ut&&Ut.stage==="tap"&&Ut.d-wt>13&&(j=Math.min(9,1+(Ut.d-wt-13)*.5)),f.e&&f.e.kind==="loop"&&(Xn().length||Ct(f.e.place).length)&&(j=Math.min(j,6.5)),bn&&(j=0),nn+=re(j-nn,-c*(j<nn?13:0),c*7),nn<.02&&!j&&(nn=0),qt&&Cn===null&&!Ut&&nn<.6&&ke!==qt.n.id&&(ke=qt.n.id,Me("Which way?")),qt||(ke=-1)}bn&&Md(c),wt+=nn*c,wt<0&&(wt=Math.max(wt,-2));let U=ct[ct.length-1];U.e?(U.e.kind==="loop"&&wt>U.len*.3&&kh("place",U.e.place,a(D[U.e.a].cx,0,D[U.e.a].cz)),wt>=U.len&&Ed()===!1&&(wt=Math.min(wt,U.len-.01))):wt>=U.len&&wd(),dd(c)}Dh(),Sd(c),bd();let d=Vt[0][0].position;nn>.6&&(ac+=c*nn,ac>3.4&&(ac=0,Ve("chuff",++it),it%2&&ec(1)));for(let U of ut)he.stars[U.i]||(U.x-d.x)**2+(U.z-d.z)**2<(3+7*Gi.magnet)**2&&(he.stars[U.i]=1,Ve("strike",1047,.035,.7,0,"bell"),Fa(U.x,U.y,U.z,(d.x-U.x)*1.6*Gi.magnet,6,(d.z-U.z)*1.6*Gi.magnet,"#ffd23f",.6,1.1,0),yr());let I=0,A=1e9;if(gt.forEach((U,j)=>{let k=Math.hypot(U[0]-d.x,U[1]-d.z);k<A&&(A=k,I=j)}),I!==La&&A<b){La=I;let U=!he.lands[I];he.lands[I]=1,xr=!0,fn(U?"New land! "+Jt[I]+"!":Jt[I]+"!",U?"big":"",3),U&&Ve("strike",690,.07,1.5),xt(),sc=2.6,Sr=Xn().find(j=>Nn[j]>>1===I)}sc>0&&!Ut&&!lt&&!bn&&(sc-=c)<=0&&Sr!==void 0&&La===Nn[Sr]>>1&&Lt.some(U=>U.L===Sr)&&Gh(Sr),tc>0&&(tc-=c)<=0&&(r("say").hidden=!0),vd()}function Jh(c){let f=Vt[0][0].position,d=Ot.copy(ls).setY(0).normalize(),I=innerHeight>innerWidth;if(Bn===1)jt.set(f.x+d.x*2.5,f.y+3,f.z+d.z*2.5),qn.set(f.x+d.x*30,f.y+1.2+ls.y*22,f.z+d.z*30);else{let $=(un-11.45)*.42,we=(Bn===2?26:qt&&Cn===null?17:15)+$,Te=(Bn===2?44:qt?12:8.2)+$*.72;jt.set(f.x-d.x*(we+(I?5:0)),f.y+Te+(I?3:0),f.z-d.z*(we+(I?5:0))),qn.set(f.x+d.x*(Bn===2?8:11),f.y+1.5,f.z+d.z*(Bn===2?8:11));let ne=ct[ct.length-1].e;if(Ut&&Ut.stage==="chase"&&Bn!==2)jt.set(f.x+d.x*15+d.z*5,f.y+8+(un-11.4)*.16,f.z+d.z*15-d.x*5),qn.set(f.x-d.x*9,f.y+2,f.z-d.z*9);else if(ne&&ne.kind==="loop"&&Bn===0){let Re=D[ne.a],W=f.x-Re.cx,ue=f.z-Re.cz,ie=Math.hypot(W,ue)||1;jt.set(Re.cx+W/ie*(I?38:31),13,Re.cz+ue/ie*(I?38:31)),qn.set(Se(Re.cx,f.x,.35),4.5,Se(Re.cz,f.z,.35))}if(on==="cover"&&(jt.set(f.x+Math.cos(pi*.12)*22,10,f.z+Math.sin(pi*.12)*22),qn.copy(f)),lt){let Re=un-11.45,W=lt.n.legs[0],ue=lt.long?Math.min(20,Re*.42):0,ie=24+Re*.55;qn.set(lt.c.x+W.dx*ue,0,lt.c.z+W.dz*ue),jt.set(qn.x+Math.cos(lt.t*.25)*ie,13+Re*.45,qn.z+Math.sin(lt.t*.25)*ie)}}let A=rc?1:1-Math.exp(-c*(Bn===1?9:lt?2:3.6));rc=!1,qh.lerp(jt,A),Yh.lerp(qn,1-Math.exp(-c*(Bn===1?9:5))*(A<1?1:0)),hn.position.copy(qh),_r>0&&!be&&(_r-=c,hn.position.x+=Math.sin(pi*70)*_r*.7,hn.position.y+=Math.cos(pi*60)*_r*.5),hn.lookAt(Yh);let U=0,j=h.background,k=Bh.set(0,0,0),Z=0;if(gt.forEach(($,we)=>{let Te=Math.hypot($[0]-f.x,$[1]-f.z),ne=Math.max(0,1-Te/150)**3;U+=ne,k.r+=ki[we].r*ne,k.g+=ki[we].g*ne,k.b+=ki[we].b*ne,Z+=ql[we]*ne}),U){k.multiplyScalar(1/U),Z/=U;let $=1-Math.exp(-c*1.6);j.lerp(k,$),h.fog.color.copy(j),gn.intensity=Se(gn.intensity,3*Z,$),ws.intensity=Se(ws.intensity,.35+.3*Z,$),h.environmentIntensity=Se(h.environmentIntensity,.22+.24*Z,$)}gn.target.position.set(f.x+d.x*12,0,f.z+d.z*12),gn.position.set(gn.target.position.x-26,58,gn.target.position.z+24),Ia.forEach(($,we)=>{$.visible=Math.hypot(gt[we][0]-f.x,gt[we][1]-f.z)<275}),As.forEach(($,we)=>{if($){let Te=ee[we].t.p[ee[we].t.p.length>>1];$.visible=Math.hypot(Te.x-f.x,Te.z-f.z)<240}})}let Ga=new Bt,oc=new Un,Td=a(0,1,0);function $h(c){let f=Vt[0][0].position;oc.setFromAxisAngle(Td,be?.6:pi*2.2),ut.forEach((d,I)=>{let A=!he.stars[I]&&Math.abs(d.x-f.x)<170&&Math.abs(d.z-f.z)<170;Ga.compose(Ot.set(d.x,d.y,d.z),oc,jt.setScalar(A?1:0)),bt.setMatrixAt(I,Ga)}),bt.instanceMatrix.needsUpdate=!0,Oh.forEach((d,I)=>{d.l>0&&(d.l-=c,d.vy-=d.g*c,d.x+=d.vx*c,d.y+=d.vy*c,d.z+=d.vz*c);let A=d.l>0?d.s*(d.g<0?1.6-d.l/d.m*.8:Math.min(1,d.l*2.5)):0;Ga.compose(Ot.set(d.x,d.y,d.z),oc,jt.setScalar(A)),hs.setMatrixAt(I,Ga)}),hs.instanceMatrix.needsUpdate=!0}function Ha(){if(Le.length){Le.shift()();return}let c=Vt[0][0].position;for(let I of ee)if(I.kind==="link"&&!As[I.id]){let A=I.t.p[I.t.p.length>>1];if(Math.hypot(A.x-c.x,A.z-c.z)<300){Ge(I);return}}let f=-1,d=330;gt.forEach((I,A)=>{let U=Math.hypot(I[0]-c.x,I[1]-c.z);!qe.has(A)&&U<d&&(d=U,f=A)}),f>=0&&Fe(f)}let wr=0,Kh=0;function Qh(c){if(Ze)return;Kh=requestAnimationFrame(Qh);let f=Math.min(.05,(c-wr)/1e3||.016);if(wr){let I=(c-wr)/1e3;I<.5&&on==="ride"&&!Le.length&&(br=Se(br,1/Math.max(I,.001),.04),br<27?(ka+=I,ka>2.5&&Er<4&&!Ee.has("hold")&&(ka=0,Er++,br=45,Er===1?Qt=1:Er===2?(ot.shadowMap.enabled=!1,gn.castShadow=!1,h.traverse(A=>{if(A.material)for(let U of[].concat(A.material))U.needsUpdate=!0})):Qt*=.75,ot.setPixelRatio(Qt),Va())):ka=0)}if(wr=c,on==="map"){Ha();return}let d=+Ee.get("sp")||1;for(let I=0;I<d;I++)Zh(f);Ha(),Jh(f*Math.min(d,3)),$h(f),ot.render(h,hn),(jh+=f)>.12&&(jh=0,zh(r("mini")))}let jh=1,Va=()=>{ot.setSize(innerWidth,innerHeight,!1),hn.aspect=innerWidth/innerHeight,hn.fov=innerHeight>innerWidth?72:56,hn.updateProjectionMatrix(),on==="map"&&za()};addEventListener("resize",Va),Va(),r("go").onclick=()=>{if(!bn){if(r("go").classList.remove("hot"),Ut&&Ut.stage==="tap"){fn(Ut.tap,"",2);return}Sn=Sn?0:1,Ve(Sn?"clunk":"brakes"),Ai()}},r("fast").onclick=()=>{bn||(mr=4,Ut&&Ut.stage==="tap"||(Sn=1,Ai()),ec(3))},r("toot").onclick=jl,r("L").onclick=()=>Mr(0),r("R").onclick=()=>Mr(1),r("tap").onclick=Ql,r("c").onpointerdown=Ql,r("view").onclick=()=>{Bn=(Bn+1)%3,r("view").textContent=["View","Driver","Sky"][Bn]},r("mapb").onclick=za,r("mapx").onclick=()=>{r("map").hidden=!0,on="ride"},r("start").onclick=()=>{r("cover").hidden=!0,on="ride",Sn=1,Ai(),fn("Explore! Find every place.","",4)};let eu=c=>{let f=c.key,d=n.activeElement;if(f==="Escape"){c.stopPropagation(),on==="map"?r("mapx").click():Wa();return}if(f==="ArrowLeft")Mr(0);else if(f==="ArrowRight")Mr(1);else if(f===" ")d?.tagName!=="BUTTON"&&r("go").click();else if(f==="ArrowUp")r("fast").click();else if(f==="w")jl();else if(f==="m")on==="map"?r("mapx").click():za();else return;(f!==" "||d?.tagName!=="BUTTON")&&c.preventDefault()},tu=()=>{wr=0};addEventListener("keydown",eu,!0),document.addEventListener("visibilitychange",tu);let nu=()=>{if(!Ze){Ze=!0,cancelAnimationFrame(Kh),xt(),removeEventListener("resize",Va),removeEventListener("keydown",eu,!0),document.removeEventListener("visibilitychange",tu);try{h.traverse(c=>{c.geometry?.dispose();for(let f of[].concat(c.material||[]))f.map?.dispose(),f.dispose()}),h.environment?.dispose(),ot.dispose(),ot.forceContextLoss()}catch{}t.remove()}},Wa=(c="done",f)=>{nu(),Es=null,Ve(c,f)};r("back").onclick=()=>{Ve("knock"),Wa()},r("home").onclick=()=>{Ve("knock"),Wa("home")},r("c").addEventListener("webglcontextlost",c=>{c.preventDefault(),Ze||Wa("done","no3d")});{let c=Zl.legs.findIndex(A=>ee[A.edge].kind==="ring"),f=ee[Zl.legs[c].edge],d=f.a===Zl.id&&f.la===c?1:0,I=d?f.a:f.b;if(gr(f,d?0:1),wt=13,wt>f.len*.9){ct.length=0;let A=ee.find(U=>U.kind==="ring"&&U.land===0&&U.len>16)||f;gr(A,0),wt=Math.min(A.len*.6,13)}}{let c=Object.keys(he.friends).filter(f=>!he.off[f]);c.length||xn(null);for(let f of c)xn(+f);for(let f in he.off)Hh(+f);tn(),Lt.forEach((f,d)=>f.o=7.5+sn*d)}on="cover",yr(),Ai(),Dh(),Fe(0);for(let c=0;c<9;c++)Ha();return requestAnimationFrame(Qh),s.X={ang:()=>Math.atan2(ls.x,ls.z),pos:()=>Vt[0][0].position.clone(),get st(){return{state:on,s:wt,sp:nn,want:Sn,ask:qt&&{n:qt.n.id,l:qt.l,w:qt.w},choice:Cn,turn:!!lt,haz:Ut&&{k:Ut.kind,n:Ut.name,st:Ut.stage,gap:Ut.d-wt},land:La,e:ct.at(-1).e?.id,len:ct.at(-1).len,jobs:Le.length,q3:Er,fps:br}},S:he,N:D,E:ee,LINKS:Ie,step:c=>{for(let f=0;f<c;f++)Zh(1/30),f%6===0&&Ha()},pick:Mr,whistle:jl,tapHaz:Ql,render(){Jh(.5),$h(0),ot.render(h,hn)},info:()=>ot.info.render,view:c=>{Bn=c},go(c){Sn=c,Ai()},fast(){mr=4},openMap:za,hold(){on="hold"},ride(){on="ride",r("cover").hidden=!0},jump(c,f,d){ct.length=0,lt=null,Cs=0,Da=0,gr(ee[c],f),wt=d,nn=0,rc=!0,bn=null,Jl()},get TL(){return un},get cars(){return Lt.map(c=>c.L)},ends:()=>[Vt[0][0].position.clone(),Lt.at(-1).v.position.clone()],at:c=>mi(wt-c,a(0,0,0)).clone(),getOff:Vh,getOn:Wh,homes:ni,WISH:Nn,addCar(c){he.friends[c]=1,xn(c),xt()}},s.close=nu,s}window.RayExplorer={open(i,e={}){return Es?.close(),Es=L_(i,e),!!Es},close(){Es?.close(),Es=null},get now(){return Es}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
