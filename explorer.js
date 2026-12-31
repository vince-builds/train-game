(()=>{var Pu=0,kc=1,Lu=2;var hs=1,Du=2,tr=3,Zi=0,xn=1,Pn=2,us=0,nr=1,Gc=2,Hc=3,Vc=4,Nu=5;var fs=100,Uu=101,Fu=102,Ou=103,Bu=104,zu=200,ku=201,Gu=202,Hu=203,Wc=204,Xc=205,Vu=206,Wu=207,Xu=208,qu=209,Yu=210,Zu=211,Ju=212,$u=213,Ku=214,fo=0,po=1,mo=2,Gs=3,go=4,xo=5,_o=6,vo=7,Zo=0,Qu=1,ju=2,gi=0,qc=1,Yc=2,Zc=3,oa=4,Jc=5,$c=6,Kc=7;var Qc=300,ds=301,ir=302,Jo=303,$o=304,Hs=1e3,ui=1001,yo=1002,un=1003,ef=1004;var la=1005;var An=1006,Ko=1007;var Pi=1008;var Ln=1009,jc=1010,eh=1011,sr=1012,Qo=1013,si=1014,Zn=1015,ri=1016,jo=1017,el=1018,ps=1020,th=35902,nh=35899,ih=1021,sh=1022,ai=1023,Ri=1026,Li=1027,tl=1028,nl=1029,Ji=1030,il=1031;var sl=1033,ca=33776,ha=33777,ua=33778,fa=33779,rl=35840,al=35841,ol=35842,ll=35843,cl=36196,hl=37492,ul=37496,fl=37488,dl=37489,da=37490,pl=37491,ml=37808,gl=37809,xl=37810,_l=37811,vl=37812,yl=37813,Ml=37814,Sl=37815,bl=37816,El=37817,wl=37818,Tl=37819,Al=37820,Rl=37821,Cl=36492,Il=36494,Pl=36495,Ll=36283,Dl=36284,pa=36285,Nl=36286;var Pr=2300,Mo=2301,ho=2302,Rc=2303,Cc=2400,Ic=2401,Pc=2402;var tf=3200;var ma=0,nf=1,Di="",bn="srgb",Lr="srgb-linear",Dr="linear",Bt="srgb";var uo=7680;var sf=519,rf=512,af=513,of=514,rh=515,lf=516,cf=517,ah=518,oh=519,hf=35044;var lh="300 es",Wn=2e3,Vs=2001;function Md(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Sd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Nr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function uf(){let i=Nr("canvas");return i.style.display="block",i}var eu={},Ws=null;function ch(...i){let e="THREE."+i.shift();Ws?Ws("log",e,...i):console.log(e,...i)}function ff(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function lt(...i){i=ff(i);let e="THREE."+i.shift();if(Ws)Ws("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ht(...i){i=ff(i);let e="THREE."+i.shift();if(Ws)Ws("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Rr(...i){let e=i.join(" ");e in eu||(eu[e]=!0,lt(...i))}function df(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var pf={[fo]:fo,[mo]:_o,[go]:go,[Gs]:xo,[po]:po,[_o]:mo,[vo]:vo,[xo]:Gs},fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,So=180/Math.PI;function rr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Mn[i&255]+Mn[i>>8&255]+Mn[i>>16&255]+Mn[i>>24&255]+"-"+Mn[e&255]+Mn[e>>8&255]+"-"+Mn[e>>16&15|64]+Mn[e>>24&255]+"-"+Mn[t&63|128]+Mn[t>>8&255]+"-"+Mn[t>>16&255]+Mn[t>>24&255]+Mn[n&255]+Mn[n>>8&255]+Mn[n>>16&255]+Mn[n>>24&255]).toLowerCase()}function At(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function sc(i,e,t){return(1-t)*i+t*e}function mf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ed(i,e){if(e.constructor===Float32Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function wd(i,e){if(e.constructor===Float32Array)return i;let t=hh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ne=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},In=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let u=n[s+0],h=n[s+1],p=n[s+2],x=n[s+3],m=r[a+0],g=r[a+1],S=r[a+2],A=r[a+3];if(x!==A||u!==m||h!==g||p!==S){let M=u*m+h*g+p*S+x*A;M<0&&(m=-m,g=-g,S=-S,A=-A,M=-M);let v=1-o;if(M<.9995){let c=Math.acos(M),I=Math.sin(c);v=Math.sin(v*c)/I,o=Math.sin(o*c)/I,u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,x=x*v+A*o}else{u=u*v+m*o,h=h*v+g*o,p=p*v+S*o,x=x*v+A*o;let c=1/Math.sqrt(u*u+h*h+p*p+x*x);u*=c,h*=c,p*=c,x*=c}}e[t]=u,e[t+1]=h,e[t+2]=p,e[t+3]=x}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],u=n[s+1],h=n[s+2],p=n[s+3],x=r[a],m=r[a+1],g=r[a+2],S=r[a+3];return e[t]=o*S+p*x+u*g-h*m,e[t+1]=u*S+p*m+h*x-o*g,e[t+2]=h*S+p*g+o*m-u*x,e[t+3]=p*S-o*x-u*m-h*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,u=Math.sin,h=o(n/2),p=o(s/2),x=o(r/2),m=u(n/2),g=u(s/2),S=u(r/2);switch(a){case"XYZ":this._x=m*p*x+h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x-m*g*S;break;case"YXZ":this._x=m*p*x+h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x+m*g*S;break;case"ZXY":this._x=m*p*x-h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x-m*g*S;break;case"ZYX":this._x=m*p*x-h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x+m*g*S;break;case"YZX":this._x=m*p*x+h*g*S,this._y=h*g*x+m*p*S,this._z=h*p*S-m*g*x,this._w=h*p*x-m*g*S;break;case"XZY":this._x=m*p*x-h*g*S,this._y=h*g*x-m*p*S,this._z=h*p*S+m*g*x,this._w=h*p*x+m*g*S;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],u=t[9],h=t[2],p=t[6],x=t[10],m=n+o+x;if(m>0){let g=.5/Math.sqrt(m+1);this._w=.25/g,this._x=(p-u)*g,this._y=(r-h)*g,this._z=(a-s)*g}else if(n>o&&n>x){let g=2*Math.sqrt(1+n-o-x);this._w=(p-u)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+h)/g}else if(o>x){let g=2*Math.sqrt(1+o-n-x);this._w=(r-h)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(u+p)/g}else{let g=2*Math.sqrt(1+x-n-o);this._w=(a-s)/g,this._x=(r+h)/g,this._y=(u+p)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(At(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,u=t._y,h=t._z,p=t._w;return this._x=n*p+a*o+s*h-r*u,this._y=s*p+a*u+r*o-n*h,this._z=r*p+a*h+n*u-s*o,this._w=a*p-n*o-s*u-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let u=1-t;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);u=Math.sin(u*h)/p,t=Math.sin(t*h)/p,this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this._onChangeCallback()}else this._x=this._x*u+n*t,this._y=this._y*u+s*t,this._z=this._z*u+r*t,this._w=this._w*u+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tu.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tu.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,u=e.w,h=2*(a*s-o*n),p=2*(o*t-r*s),x=2*(r*n-a*t);return this.x=t+u*h+a*x-o*p,this.y=n+u*p+o*h-r*x,this.z=s+u*x+r*p-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,u=t.z;return this.x=s*u-r*o,this.y=r*a-n*u,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(At(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rc=new H,tu=new In,ft=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,u,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,h)}set(e,t,n,s,r,a,o,u,h){let p=this.elements;return p[0]=e,p[1]=s,p[2]=o,p[3]=t,p[4]=r,p[5]=u,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],u=n[6],h=n[1],p=n[4],x=n[7],m=n[2],g=n[5],S=n[8],A=s[0],M=s[3],v=s[6],c=s[1],I=s[4],y=s[7],T=s[2],E=s[5],_=s[8];return r[0]=a*A+o*c+u*T,r[3]=a*M+o*I+u*E,r[6]=a*v+o*y+u*_,r[1]=h*A+p*c+x*T,r[4]=h*M+p*I+x*E,r[7]=h*v+p*y+x*_,r[2]=m*A+g*c+S*T,r[5]=m*M+g*I+S*E,r[8]=m*v+g*y+S*_,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8];return t*a*p-t*o*h-n*r*p+n*o*u+s*r*h-s*a*u}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],x=p*a-o*h,m=o*u-p*r,g=h*r-a*u,S=t*x+n*m+s*g;if(S===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=x*A,e[1]=(s*h-p*n)*A,e[2]=(o*n-s*a)*A,e[3]=m*A,e[4]=(p*t-s*u)*A,e[5]=(s*r-o*t)*A,e[6]=g*A,e[7]=(n*u-h*t)*A,e[8]=(a*t-n*r)*A,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let u=Math.cos(r),h=Math.sin(r);return this.set(n*u,n*h,-n*(u*a+h*o)+a+e,-s*h,s*u,-s*(-h*a+u*o)+o+t,0,0,1),this}scale(e,t){return Rr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return Rr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return Rr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ac=new ft,nu=new ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),iu=new ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Td(){let i={enabled:!0,workingColorSpace:Lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Bt&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Bt&&(s.r=ks(s.r),s.g=ks(s.g),s.b=ks(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Di?Dr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Lr]:{primaries:e,whitePoint:n,transfer:Dr,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:bn},outputColorSpaceConfig:{drawingBufferColorSpace:bn}},[bn]:{primaries:e,whitePoint:n,transfer:Bt,toXYZ:nu,fromXYZ:iu,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:bn}}}),i}var Rt=Td();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ts,bo=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ts===void 0&&(Ts=Nr("canvas")),Ts.width=e.width,Ts.height=e.height;let s=Ts.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ts}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Nr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ai(t[n]/255)*255):t[n]=Ai(t[n]);return{data:t,width:e.width,height:e.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ad=0,Xs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function oc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}var Rd=0,lc=new H,Rn=class i extends fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ui,s=ui,r=An,a=Pi,o=ai,u=Ln,h=i.DEFAULT_ANISOTROPY,p=Di){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=rr(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=u,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){lt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Hs:e.x=e.x-Math.floor(e.x);break;case ui:e.x=e.x<0?0:1;break;case yo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Hs:e.y=e.y-Math.floor(e.y);break;case ui:e.y=e.y<0?0:1;break;case yo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=Qc;Rn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,u=e.elements,h=u[0],p=u[4],x=u[8],m=u[1],g=u[5],S=u[9],A=u[2],M=u[6],v=u[10];if(Math.abs(p-m)<.01&&Math.abs(x-A)<.01&&Math.abs(S-M)<.01){if(Math.abs(p+m)<.1&&Math.abs(x+A)<.1&&Math.abs(S+M)<.1&&Math.abs(h+g+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let I=(h+1)/2,y=(g+1)/2,T=(v+1)/2,E=(p+m)/4,_=(x+A)/4,R=(S+M)/4;return I>y&&I>T?I<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(I),s=E/n,r=_/n):y>T?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=E/s,r=R/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=_/r,s=R/r),this.set(n,s,r,t),this}let c=Math.sqrt((M-S)*(M-S)+(x-A)*(x-A)+(m-p)*(m-p));return Math.abs(c)<.001&&(c=1),this.x=(M-S)/c,this.y=(x-A)/c,this.z=(m-p)/c,this.w=Math.acos((h+g+v-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=At(this.x,e.x,t.x),this.y=At(this.y,e.y,t.y),this.z=At(this.z,e.z,t.z),this.w=At(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=At(this.x,e,t),this.y=At(this.y,e,t),this.z=At(this.z,e,t),this.w=At(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(At(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:An,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Eo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ur=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wo=class extends Rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=un,this.minFilter=un,this.wrapR=ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ot=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,u,h,p,x,m,g,S,A,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,u,h,p,x,m,g,S,A,M)}set(e,t,n,s,r,a,o,u,h,p,x,m,g,S,A,M){let v=this.elements;return v[0]=e,v[4]=t,v[8]=n,v[12]=s,v[1]=r,v[5]=a,v[9]=o,v[13]=u,v[2]=h,v[6]=p,v[10]=x,v[14]=m,v[3]=g,v[7]=S,v[11]=A,v[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/As.setFromMatrixColumn(e,0).length(),r=1/As.setFromMatrixColumn(e,1).length(),a=1/As.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),u=Math.cos(s),h=Math.sin(s),p=Math.cos(r),x=Math.sin(r);if(e.order==="XYZ"){let m=a*p,g=a*x,S=o*p,A=o*x;t[0]=u*p,t[4]=-u*x,t[8]=h,t[1]=g+S*h,t[5]=m-A*h,t[9]=-o*u,t[2]=A-m*h,t[6]=S+g*h,t[10]=a*u}else if(e.order==="YXZ"){let m=u*p,g=u*x,S=h*p,A=h*x;t[0]=m+A*o,t[4]=S*o-g,t[8]=a*h,t[1]=a*x,t[5]=a*p,t[9]=-o,t[2]=g*o-S,t[6]=A+m*o,t[10]=a*u}else if(e.order==="ZXY"){let m=u*p,g=u*x,S=h*p,A=h*x;t[0]=m-A*o,t[4]=-a*x,t[8]=S+g*o,t[1]=g+S*o,t[5]=a*p,t[9]=A-m*o,t[2]=-a*h,t[6]=o,t[10]=a*u}else if(e.order==="ZYX"){let m=a*p,g=a*x,S=o*p,A=o*x;t[0]=u*p,t[4]=S*h-g,t[8]=m*h+A,t[1]=u*x,t[5]=A*h+m,t[9]=g*h-S,t[2]=-h,t[6]=o*u,t[10]=a*u}else if(e.order==="YZX"){let m=a*u,g=a*h,S=o*u,A=o*h;t[0]=u*p,t[4]=A-m*x,t[8]=S*x+g,t[1]=x,t[5]=a*p,t[9]=-o*p,t[2]=-h*p,t[6]=g*x+S,t[10]=m-A*x}else if(e.order==="XZY"){let m=a*u,g=a*h,S=o*u,A=o*h;t[0]=u*p,t[4]=-x,t[8]=h*p,t[1]=m*x+A,t[5]=a*p,t[9]=g*x-S,t[2]=S*x-g,t[6]=o*p,t[10]=A*x+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cd,e,Id)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ui.crossVectors(n,Un),Ui.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ui.crossVectors(n,Un)),Ui.normalize(),Ga.crossVectors(Un,Ui),s[0]=Ui.x,s[4]=Ga.x,s[8]=Un.x,s[1]=Ui.y,s[5]=Ga.y,s[9]=Un.y,s[2]=Ui.z,s[6]=Ga.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],u=n[8],h=n[12],p=n[1],x=n[5],m=n[9],g=n[13],S=n[2],A=n[6],M=n[10],v=n[14],c=n[3],I=n[7],y=n[11],T=n[15],E=s[0],_=s[4],R=s[8],G=s[12],D=s[1],F=s[5],W=s[9],ee=s[13],O=s[2],J=s[6],re=s[10],$=s[14],ye=s[3],te=s[7],fe=s[11],ge=s[15];return r[0]=a*E+o*D+u*O+h*ye,r[4]=a*_+o*F+u*J+h*te,r[8]=a*R+o*W+u*re+h*fe,r[12]=a*G+o*ee+u*$+h*ge,r[1]=p*E+x*D+m*O+g*ye,r[5]=p*_+x*F+m*J+g*te,r[9]=p*R+x*W+m*re+g*fe,r[13]=p*G+x*ee+m*$+g*ge,r[2]=S*E+A*D+M*O+v*ye,r[6]=S*_+A*F+M*J+v*te,r[10]=S*R+A*W+M*re+v*fe,r[14]=S*G+A*ee+M*$+v*ge,r[3]=c*E+I*D+y*O+T*ye,r[7]=c*_+I*F+y*J+T*te,r[11]=c*R+I*W+y*re+T*fe,r[15]=c*G+I*ee+y*$+T*ge,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],u=e[9],h=e[13],p=e[2],x=e[6],m=e[10],g=e[14],S=e[3],A=e[7],M=e[11],v=e[15],c=u*g-h*m,I=o*g-h*x,y=o*m-u*x,T=a*g-h*p,E=a*m-u*p,_=a*x-o*p;return t*(A*c-M*I+v*y)-n*(S*c-M*T+v*E)+s*(S*I-A*T+v*_)-r*(S*y-A*E+M*_)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],u=e[2],h=e[6],p=e[10];return t*(a*p-o*h)-n*(r*p-o*u)+s*(r*h-a*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],u=e[6],h=e[7],p=e[8],x=e[9],m=e[10],g=e[11],S=e[12],A=e[13],M=e[14],v=e[15],c=t*o-n*a,I=t*u-s*a,y=t*h-r*a,T=n*u-s*o,E=n*h-r*o,_=s*h-r*u,R=p*A-x*S,G=p*M-m*S,D=p*v-g*S,F=x*M-m*A,W=x*v-g*A,ee=m*v-g*M,O=c*ee-I*W+y*F+T*D-E*G+_*R;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/O;return e[0]=(o*ee-u*W+h*F)*J,e[1]=(s*W-n*ee-r*F)*J,e[2]=(A*_-M*E+v*T)*J,e[3]=(m*E-x*_-g*T)*J,e[4]=(u*D-a*ee-h*G)*J,e[5]=(t*ee-s*D+r*G)*J,e[6]=(M*y-S*_-v*I)*J,e[7]=(p*_-m*y+g*I)*J,e[8]=(a*W-o*D+h*R)*J,e[9]=(n*D-t*W-r*R)*J,e[10]=(S*E-A*y+v*c)*J,e[11]=(x*y-p*E-g*c)*J,e[12]=(o*G-a*F-u*R)*J,e[13]=(t*F-n*G+s*R)*J,e[14]=(A*I-S*T-M*c)*J,e[15]=(p*T-x*I+m*c)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,u=e.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*u,h*u+s*o,0,h*o+s*u,p*o+n,p*u-s*a,0,h*u-s*o,p*u+s*a,r*u*u+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,u=t._w,h=r+r,p=a+a,x=o+o,m=r*h,g=r*p,S=r*x,A=a*p,M=a*x,v=o*x,c=u*h,I=u*p,y=u*x,T=n.x,E=n.y,_=n.z;return s[0]=(1-(A+v))*T,s[1]=(g+y)*T,s[2]=(S-I)*T,s[3]=0,s[4]=(g-y)*E,s[5]=(1-(m+v))*E,s[6]=(M+c)*E,s[7]=0,s[8]=(S+I)*_,s[9]=(M-c)*_,s[10]=(1-(m+A))*_,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=As.set(s[0],s[1],s[2]).length(),o=As.set(s[4],s[5],s[6]).length(),u=As.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Kn.copy(this);let h=1/a,p=1/o,x=1/u;return Kn.elements[0]*=h,Kn.elements[1]*=h,Kn.elements[2]*=h,Kn.elements[4]*=p,Kn.elements[5]*=p,Kn.elements[6]*=p,Kn.elements[8]*=x,Kn.elements[9]*=x,Kn.elements[10]*=x,t.setFromRotationMatrix(Kn),n.x=a,n.y=o,n.z=u,this}makePerspective(e,t,n,s,r,a,o=Wn,u=!1){let h=this.elements,p=2*r/(t-e),x=2*r/(n-s),m=(t+e)/(t-e),g=(n+s)/(n-s),S,A;if(u)S=r/(a-r),A=a*r/(a-r);else if(o===Wn)S=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Vs)S=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=m,h[12]=0,h[1]=0,h[5]=x,h[9]=g,h[13]=0,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Wn,u=!1){let h=this.elements,p=2/(t-e),x=2/(n-s),m=-(t+e)/(t-e),g=-(n+s)/(n-s),S,A;if(u)S=1/(a-r),A=a/(a-r);else if(o===Wn)S=-2/(a-r),A=-(a+r)/(a-r);else if(o===Vs)S=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=m,h[1]=0,h[5]=x,h[9]=0,h[13]=g,h[2]=0,h[6]=0,h[10]=S,h[14]=A,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},As=new H,Kn=new Ot,Cd=new H(0,0,0),Id=new H(1,1,1),Ui=new H,Ga=new H,Un=new H,su=new Ot,ru=new In,Xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],u=s[1],h=s[5],p=s[9],x=s[2],m=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(At(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(m,h),this._z=0);break;case"YXZ":this._x=Math.asin(-At(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(u,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(At(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-x,g),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(u,r));break;case"ZYX":this._y=Math.asin(-At(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(m,g),this._z=Math.atan2(u,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(At(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-At(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(m,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,g),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return su.makeRotationFromQuaternion(e),this.setFromRotationMatrix(su,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ru.setFromEuler(this),this.setFromQuaternion(ru,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var Fr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Pd=0,au=new H,Rs=new In,Si=new Ot,Ha=new H,Mr=new H,Ld=new H,Dd=new In,ou=new H(1,0,0),lu=new H(0,1,0),cu=new H(0,0,1),hu={type:"added"},Nd={type:"removed"},Cs={type:"childadded",child:null},cc={type:"childremoved",child:null},fn=class i extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Xn,n=new In,s=new H(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ot},normalMatrix:{value:new ft}}),this.matrix=new Ot,this.matrixWorld=new Ot,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(e,t){return Rs.setFromAxisAngle(e,t),this.quaternion.premultiply(Rs),this}rotateX(e){return this.rotateOnAxis(ou,e)}rotateY(e){return this.rotateOnAxis(lu,e)}rotateZ(e){return this.rotateOnAxis(cu,e)}translateOnAxis(e,t){return au.copy(e).applyQuaternion(this.quaternion),this.position.add(au.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ou,e)}translateY(e){return this.translateOnAxis(lu,e)}translateZ(e){return this.translateOnAxis(cu,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ha.copy(e):Ha.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Mr,Ha,this.up):Si.lookAt(Ha,Mr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(Si),this.quaternion.premultiply(Rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ht("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null):ht("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Nd),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hu),Cs.child=e,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mr,Dd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,u){return o[u.uuid]===void 0&&(o[u.uuid]=u.toJSON(e)),u.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let u=o.shapes;if(Array.isArray(u))for(let h=0,p=u.length;h<p;h++){let x=u[h];r(e.shapes,x)}else r(e.shapes,u)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let u=0,h=this.material.length;u<h;u++)o.push(r(e.materials,this.material[u]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let u=this.animations[o];s.animations.push(r(e.animations,u))}}if(t){let o=a(e.geometries),u=a(e.materials),h=a(e.textures),p=a(e.images),x=a(e.shapes),m=a(e.skeletons),g=a(e.animations),S=a(e.nodes);o.length>0&&(n.geometries=o),u.length>0&&(n.materials=u),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),x.length>0&&(n.shapes=x),m.length>0&&(n.skeletons=m),g.length>0&&(n.animations=g),S.length>0&&(n.nodes=S)}return n.object=s,n;function a(o){let u=[];for(let h in o){let p=o[h];delete p.metadata,u.push(p)}return u}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new H(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var On=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ud={type:"move"},qs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new On,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new On,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new On,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,u=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(let A of e.hand.values()){let M=t.getJointPose(A,n),v=this._getHandJoint(h,A);M!==null&&(v.matrix.fromArray(M.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.matrixWorldNeedsUpdate=!0,v.jointRadius=M.radius),v.visible=M!==null}let p=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],m=p.position.distanceTo(x.position),g=.02,S=.005;h.inputState.pinching&&m>g+S?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&m<=g-S&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else u!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(u.matrix.fromArray(r.transform.matrix),u.matrix.decompose(u.position,u.quaternion,u.scale),u.matrixWorldNeedsUpdate=!0,r.linearVelocity?(u.hasLinearVelocity=!0,u.linearVelocity.copy(r.linearVelocity)):u.hasLinearVelocity=!1,r.angularVelocity?(u.hasAngularVelocity=!0,u.angularVelocity.copy(r.angularVelocity)):u.hasAngularVelocity=!1,u.eventsEnabled&&u.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ud)))}return o!==null&&(o.visible=s!==null),u!==null&&(u.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new On;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},gf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},Va={h:0,s:0,l:0};function hc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var dt=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=bn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Rt.workingColorSpace){if(e=bd(e,1),t=At(t,0,1),n=At(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=hc(a,r,e+1/3),this.g=hc(a,r,e),this.b=hc(a,r,e-1/3)}return Rt.colorSpaceToWorking(this,s),this}setStyle(e,t=bn){function n(r){r!==void 0&&parseFloat(r)<1&&lt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:lt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);lt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=bn){let n=gf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):lt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ai(e.r),this.g=Ai(e.g),this.b=Ai(e.b),this}copyLinearToSRGB(e){return this.r=ks(e.r),this.g=ks(e.g),this.b=ks(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=bn){return Rt.workingToColorSpace(Sn.copy(this),e),Math.round(At(Sn.r*255,0,255))*65536+Math.round(At(Sn.g*255,0,255))*256+Math.round(At(Sn.b*255,0,255))}getHexString(e=bn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Rt.workingColorSpace){Rt.workingToColorSpace(Sn.copy(this),t);let n=Sn.r,s=Sn.g,r=Sn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),u,h,p=(o+a)/2;if(o===a)u=0,h=0;else{let x=a-o;switch(h=p<=.5?x/(a+o):x/(2-a-o),a){case n:u=(s-r)/x+(s<r?6:0);break;case s:u=(r-n)/x+2;break;case r:u=(n-s)/x+4;break}u/=6}return e.h=u,e.s=h,e.l=p,e}getRGB(e,t=Rt.workingColorSpace){return Rt.workingToColorSpace(Sn.copy(this),t),e.r=Sn.r,e.g=Sn.g,e.b=Sn.b,e}getStyle(e=bn){Rt.workingToColorSpace(Sn.copy(this),e);let t=Sn.r,n=Sn.g,s=Sn.b;return e!==bn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Fi),this.setHSL(Fi.h+e,Fi.s+t,Fi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Fi),e.getHSL(Va);let n=sc(Fi.h,Va.h,t),s=sc(Fi.s,Va.s,t),r=sc(Fi.l,Va.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Sn=new dt;dt.NAMES=gf;var Or=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new dt(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Gi=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new H,bi=new H,uc=new H,Ei=new H,Is=new H,Ps=new H,uu=new H,fc=new H,dc=new H,pc=new H,mc=new Jt,gc=new Jt,xc=new Jt,ki=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),bi.subVectors(n,t),uc.subVectors(e,t);let a=Qn.dot(Qn),o=Qn.dot(bi),u=Qn.dot(uc),h=bi.dot(bi),p=bi.dot(uc),x=a*h-o*o;if(x===0)return r.set(0,0,0),null;let m=1/x,g=(h*u-o*p)*m,S=(a*p-o*u)*m;return r.set(1-g-S,S,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,u){return this.getBarycoord(e,t,n,s,Ei)===null?(u.x=0,u.y=0,"z"in u&&(u.z=0),"w"in u&&(u.w=0),null):(u.setScalar(0),u.addScaledVector(r,Ei.x),u.addScaledVector(a,Ei.y),u.addScaledVector(o,Ei.z),u)}static getInterpolatedAttribute(e,t,n,s,r,a){return mc.setScalar(0),gc.setScalar(0),xc.setScalar(0),mc.fromBufferAttribute(e,t),gc.fromBufferAttribute(e,n),xc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(mc,r.x),a.addScaledVector(gc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),bi.subVectors(e,t),Qn.cross(bi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Qn.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),fc.subVectors(e,n);let u=Is.dot(fc),h=Ps.dot(fc);if(u<=0&&h<=0)return t.copy(n);dc.subVectors(e,s);let p=Is.dot(dc),x=Ps.dot(dc);if(p>=0&&x<=p)return t.copy(s);let m=u*x-p*h;if(m<=0&&u>=0&&p<=0&&u-p>0)return a=u/(u-p),t.copy(n).addScaledVector(Is,a);pc.subVectors(e,r);let g=Is.dot(pc),S=Ps.dot(pc);if(S>=0&&g<=S)return t.copy(r);let A=g*h-u*S;if(A<=0&&h>=0&&S<=0)return o=h/(h-S),t.copy(n).addScaledVector(Ps,o);let M=p*S-g*x;if(M<=0&&x-p>=0&&g-S>=0)return uu.subVectors(r,s),o=(x-p)/(x-p+(g-S)),t.copy(s).addScaledVector(uu,o);let v=1/(M+A+m);return a=A*v,o=m*v,t.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},qn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(jn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(jn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=jn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,jn):jn.fromBufferAttribute(r,a),jn.applyMatrix4(e.matrixWorld),this.expandByPoint(jn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Wa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(e.matrixWorld),this.union(Wa)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,jn),jn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Sr),Xa.subVectors(this.max,Sr),Ls.subVectors(e.a,Sr),Ds.subVectors(e.b,Sr),Ns.subVectors(e.c,Sr),Oi.subVectors(Ds,Ls),Bi.subVectors(Ns,Ds),ns.subVectors(Ls,Ns);let t=[0,-Oi.z,Oi.y,0,-Bi.z,Bi.y,0,-ns.z,ns.y,Oi.z,0,-Oi.x,Bi.z,0,-Bi.x,ns.z,0,-ns.x,-Oi.y,Oi.x,0,-Bi.y,Bi.x,0,-ns.y,ns.x,0];return!_c(t,Ls,Ds,Ns,Xa)||(t=[1,0,0,0,1,0,0,0,1],!_c(t,Ls,Ds,Ns,Xa))?!1:(qa.crossVectors(Oi,Bi),t=[qa.x,qa.y,qa.z],_c(t,Ls,Ds,Ns,Xa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,jn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(jn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wi=[new H,new H,new H,new H,new H,new H,new H,new H],jn=new H,Wa=new qn,Ls=new H,Ds=new H,Ns=new H,Oi=new H,Bi=new H,ns=new H,Sr=new H,Xa=new H,qa=new H,is=new H;function _c(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),u=e.dot(is),h=t.dot(is),p=n.dot(is);if(Math.max(-Math.max(u,h,p),Math.min(u,h,p))>o)return!1}return!0}var rn=new H,Ya=new Ne,Fd=0,Tn=class extends fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=Zn,this.version=0,this._normalizationScale=e!==void 0?hh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ya.fromBufferAttribute(this,t),Ya.applyMatrix3(e),this.setXY(t,Ya.x,Ya.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix3(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ed(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):wd(e,this.array)}};var Br=class extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var zr=class extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var zt=class extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Od=new qn,br=new H,vc=new H,Hi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Od.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;br.subVectors(e,this.center);let t=br.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(br,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(br.copy(e.center).add(vc)),this.expandByPoint(br.copy(e.center).sub(vc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bd=0,Vn=new Ot,yc=new fn,Us=new H,Fn=new qn,Er=new qn,hn=new H,mn=class i extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Md(e)?zr:Br)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ft().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vn.makeRotationFromQuaternion(e),this.applyMatrix4(Vn),this}rotateX(e){return Vn.makeRotationX(e),this.applyMatrix4(Vn),this}rotateY(e){return Vn.makeRotationY(e),this.applyMatrix4(Vn),this}rotateZ(e){return Vn.makeRotationZ(e),this.applyMatrix4(Vn),this}translate(e,t,n){return Vn.makeTranslation(e,t,n),this.applyMatrix4(Vn),this}scale(e,t,n){return Vn.makeScale(e,t,n),this.applyMatrix4(Vn),this}lookAt(e){return yc.lookAt(e),yc.updateMatrix(),this.applyMatrix4(yc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Us).negate(),this.translate(Us.x,Us.y,Us.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new zt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(hn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(hn),hn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(hn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ht('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ht("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Er.setFromBufferAttribute(o),this.morphTargetsRelative?(hn.addVectors(Fn.min,Er.min),Fn.expandByPoint(hn),hn.addVectors(Fn.max,Er.max),Fn.expandByPoint(hn)):(Fn.expandByPoint(Er.min),Fn.expandByPoint(Er.max))}Fn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)hn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(hn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],u=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)hn.fromBufferAttribute(o,h),u&&(Us.fromBufferAttribute(e,h),hn.add(Us)),s=Math.max(s,n.distanceToSquared(hn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ht('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ht("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],u=[],h=new Uint8Array(n.count);for(let G=0;G<n.count;G++)o[G]=new H,u[G]=new H;let p=new H,x=new H,m=new H,g=new Ne,S=new Ne,A=new Ne,M=new H,v=new H;function c(G,D,F){h[G]=h[D]=h[F]=1,p.fromBufferAttribute(n,G),x.fromBufferAttribute(n,D),m.fromBufferAttribute(n,F),g.fromBufferAttribute(r,G),S.fromBufferAttribute(r,D),A.fromBufferAttribute(r,F),x.sub(p),m.sub(p),S.sub(g),A.sub(g);let W=1/(S.x*A.y-A.x*S.y);isFinite(W)&&(M.copy(x).multiplyScalar(A.y).addScaledVector(m,-S.y).multiplyScalar(W),v.copy(m).multiplyScalar(S.x).addScaledVector(x,-A.x).multiplyScalar(W),o[G].add(M),o[D].add(M),o[F].add(M),u[G].add(v),u[D].add(v),u[F].add(v))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let G=0,D=I.length;G<D;++G){let F=I[G],W=F.start,ee=F.count;for(let O=W,J=W+ee;O<J;O+=3)c(e.getX(O+0),e.getX(O+1),e.getX(O+2))}let y=new H,T=new H,E=new H,_=new H;function R(G){E.fromBufferAttribute(s,G),_.copy(E);let D=o[G];y.copy(D),y.sub(E.multiplyScalar(E.dot(D))).normalize(),T.crossVectors(_,D);let W=T.dot(u[G])<0?-1:1;a.setXYZW(G,y.x,y.y,y.z,W)}for(let G=0,D=n.count;G<D;++G)h[G]&&R(G);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let m=0,g=n.count;m<g;m++)n.setXYZ(m,0,0,0);let s=new H,r=new H,a=new H,o=new H,u=new H,h=new H,p=new H,x=new H;if(e)for(let m=0,g=e.count;m<g;m+=3){let S=e.getX(m+0),A=e.getX(m+1),M=e.getX(m+2);s.fromBufferAttribute(t,S),r.fromBufferAttribute(t,A),a.fromBufferAttribute(t,M),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),o.fromBufferAttribute(n,S),u.fromBufferAttribute(n,A),h.fromBufferAttribute(n,M),o.add(p),u.add(p),h.add(p),n.setXYZ(S,o.x,o.y,o.z),n.setXYZ(A,u.x,u.y,u.z),n.setXYZ(M,h.x,h.y,h.z)}else for(let m=0,g=t.count;m<g;m+=3)s.fromBufferAttribute(t,m+0),r.fromBufferAttribute(t,m+1),a.fromBufferAttribute(t,m+2),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),n.setXYZ(m+0,p.x,p.y,p.z),n.setXYZ(m+1,p.x,p.y,p.z),n.setXYZ(m+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)hn.fromBufferAttribute(e,t),hn.normalize(),e.setXYZ(t,hn.x,hn.y,hn.z)}toNonIndexed(){function e(o,u){let h=o.array,p=o.itemSize,x=o.normalized,m=new h.constructor(u.length*p),g=0,S=0;for(let A=0,M=u.length;A<M;A++){o.isInterleavedBufferAttribute?g=u[A]*o.data.stride+o.offset:g=u[A]*p;for(let v=0;v<p;v++)m[S++]=h[g++]}return new Tn(m,p,x)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let u=s[o],h=e(u,n);t.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let u=[],h=r[o];for(let p=0,x=h.length;p<x;p++){let m=h[p],g=e(m,n);u.push(g)}t.morphAttributes[o]=u}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,u=a.length;o<u;o++){let h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let u=this.parameters;for(let h in u)u[h]!==void 0&&(e[h]=u[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let u in n){let h=n[u];e.data.attributes[u]=h.toJSON(e.data)}let s={},r=!1;for(let u in this.morphAttributes){let h=this.morphAttributes[u],p=[];for(let x=0,m=h.length;x<m;x++){let g=h[x];p.push(g.toJSON(e.data))}p.length>0&&(s[u]=p,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(t))}let r=e.morphAttributes;for(let h in r){let p=[],x=r[h];for(let m=0,g=x.length;m<g;m++)p.push(x[m].clone(t));this.morphAttributes[h]=p}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let h=0,p=a.length;h<p;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let u=e.boundingSphere;return u!==null&&(this.boundingSphere=u.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Mc=new H,zd=new H,kd=new ft,ei=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Mc.subVectors(n,t).cross(zd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Mc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||kd.getNormalMatrix(e),s=this.coplanarPoint(Mc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gd=0,Ci=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gd++}),this.uuid=rr(),this.name="",this.type="Material",this.blending=nr,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wc,this.blendDst=Xc,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new dt(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=uo,this.stencilZFail=uo,this.stencilZPass=uo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){lt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){lt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let u=r[o];delete u.metadata,a.push(u)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new dt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new ei().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ne().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new H,Sc=new H,Za=new H,Ja=new H,To=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Sc.copy(e).add(t).multiplyScalar(.5),Za.copy(t).sub(e).normalize(),Ja.copy(this.origin).sub(Sc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Za),o=Ja.dot(this.direction),u=-Ja.dot(Za),h=Ja.lengthSq(),p=Math.abs(1-a*a),x,m,g,S;if(p>0)if(x=a*u-o,m=a*o-u,S=r*p,x>=0)if(m>=-S)if(m<=S){let A=1/p;x*=A,m*=A,g=x*(x+a*m+2*o)+m*(a*x+m+2*u)+h}else m=r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;else m=-r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;else m<=-S?(x=Math.max(0,-(-a*r+o)),m=x>0?-r:Math.min(Math.max(-r,-u),r),g=-x*x+m*(m+2*u)+h):m<=S?(x=0,m=Math.min(Math.max(-r,-u),r),g=m*(m+2*u)+h):(x=Math.max(0,-(a*r+o)),m=x>0?r:Math.min(Math.max(-r,-u),r),g=-x*x+m*(m+2*u)+h);else m=a>0?-r:r,x=Math.max(0,-(a*m+o)),g=-x*x+m*(m+2*u)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(Sc).addScaledVector(Za,m),g}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,u=n+a;return u<0?null:o<0?this.at(u,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,u,h=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,m=this.origin;return h>=0?(n=(e.min.x-m.x)*h,s=(e.max.x-m.x)*h):(n=(e.max.x-m.x)*h,s=(e.min.x-m.x)*h),p>=0?(r=(e.min.y-m.y)*p,a=(e.max.y-m.y)*p):(r=(e.max.y-m.y)*p,a=(e.min.y-m.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(o=(e.min.z-m.z)*x,u=(e.max.z-m.z)*x):(o=(e.max.z-m.z)*x,u=(e.min.z-m.z)*x),n>u||o>s)||((o>n||n!==n)&&(n=o),(u<s||s!==s)&&(s=u),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,u=o.x,h=o.y,p=o.z,x=e.x-a.x,m=e.y-a.y,g=e.z-a.z,S=t.x-a.x,A=t.y-a.y,M=t.z-a.z,v=n.x-a.x,c=n.y-a.y,I=n.z-a.z,y=Math.abs(u),T=Math.abs(h),E=Math.abs(p),_,R,G,D,F,W,ee,O,J,re,$,ye;if(y>=T&&y>=E?(G=u,W=x,J=S,ye=v,u>=0?(_=h,R=p,D=m,F=g,ee=A,O=M,re=c,$=I):(_=p,R=h,D=g,F=m,ee=M,O=A,re=I,$=c)):T>=E?(G=h,W=m,J=A,ye=c,h>=0?(_=p,R=u,D=g,F=x,ee=M,O=S,re=I,$=v):(_=u,R=p,D=x,F=g,ee=S,O=M,re=v,$=I)):(G=p,W=g,J=M,ye=I,p>=0?(_=u,R=h,D=x,F=m,ee=S,O=A,re=v,$=c):(_=h,R=u,D=m,F=x,ee=A,O=S,re=c,$=v)),G===0)return null;let te=_/G,fe=R/G,ge=1/G,We=D-te*W,Qe=F-fe*W,le=ee-te*J,Fe=O-fe*J,xe=re-te*ye,je=$-fe*ye,Be=xe*Fe-je*le,et=We*je-Qe*xe,kt=le*Qe-Fe*We;if(s){if(Be<0||et<0||kt<0)return null}else if((Be<0||et<0||kt<0)&&(Be>0||et>0||kt>0))return null;let tt=Be+et+kt;if(tt===0)return null;let Mt=ge*(Be*W+et*J+kt*ye);return(tt>0?Mt<0:Mt>0)?null:this.at(Mt/tt,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ao=class extends Ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Zo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fu=new Ot,ss=new To,$a=new Hi,du=new H,Ka=new H,Qa=new H,ja=new H,bc=new H,eo=new H,pu=new H,to=new H,Ht=class extends fn{constructor(e=new mn,t=new Ao){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){eo.set(0,0,0);for(let u=0,h=r.length;u<h;u++){let p=o[u],x=r[u];p!==0&&(bc.fromBufferAttribute(x,e),a?eo.addScaledVector(bc,p):eo.addScaledVector(bc.sub(t),p))}t.add(eo)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$a.copy(n.boundingSphere),$a.applyMatrix4(r),ss.copy(e.ray).recast(e.near),!($a.containsPoint(ss.origin)===!1&&(ss.intersectSphere($a,du)===null||ss.origin.distanceToSquared(du)>(e.far-e.near)**2))&&(fu.copy(r).invert(),ss.copy(e.ray).applyMatrix4(fu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,u=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,x=r.attributes.normal,m=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let S=0,A=m.length;S<A;S++){let M=m[S],v=a[M.materialIndex],c=Math.max(M.start,g.start),I=Math.min(o.count,Math.min(M.start+M.count,g.start+g.count));for(let y=c,T=I;y<T;y+=3){let E=o.getX(y),_=o.getX(y+1),R=o.getX(y+2);s=no(this,v,e,n,h,p,x,E,_,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),A=Math.min(o.count,g.start+g.count);for(let M=S,v=A;M<v;M+=3){let c=o.getX(M),I=o.getX(M+1),y=o.getX(M+2);s=no(this,a,e,n,h,p,x,c,I,y),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}else if(u!==void 0)if(Array.isArray(a))for(let S=0,A=m.length;S<A;S++){let M=m[S],v=a[M.materialIndex],c=Math.max(M.start,g.start),I=Math.min(u.count,Math.min(M.start+M.count,g.start+g.count));for(let y=c,T=I;y<T;y+=3){let E=y,_=y+1,R=y+2;s=no(this,v,e,n,h,p,x,E,_,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=M.materialIndex,t.push(s))}}else{let S=Math.max(0,g.start),A=Math.min(u.count,g.start+g.count);for(let M=S,v=A;M<v;M+=3){let c=M,I=M+1,y=M+2;s=no(this,a,e,n,h,p,x,c,I,y),s&&(s.faceIndex=Math.floor(M/3),t.push(s))}}}};function Hd(i,e,t,n,s,r,a,o){let u;if(e.side===xn?u=n.intersectTriangle(a,r,s,!0,o):u=n.intersectTriangle(s,r,a,e.side===Zi,o),u===null)return null;to.copy(o),to.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(to);return h<t.near||h>t.far?null:{distance:h,point:to.clone(),object:i}}function no(i,e,t,n,s,r,a,o,u,h){i.getVertexPosition(o,Ka),i.getVertexPosition(u,Qa),i.getVertexPosition(h,ja);let p=Hd(i,e,t,n,Ka,Qa,ja,pu);if(p){let x=new H;ki.getBarycoord(pu,Ka,Qa,ja,x),s&&(p.uv=ki.getInterpolatedAttribute(s,o,u,h,x,new Ne)),r&&(p.uv1=ki.getInterpolatedAttribute(r,o,u,h,x,new Ne)),a&&(p.normal=ki.getInterpolatedAttribute(a,o,u,h,x,new H),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let m={a:o,b:u,c:h,normal:new H,materialIndex:0};ki.getNormal(Ka,Qa,ja,m.normal),p.face=m,p.barycoord=x}return p}var kr=class extends Rn{constructor(e=null,t=1,n=1,s,r,a,o,u,h=un,p=un,x,m){super(null,a,o,u,h,p,s,r,x,m),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ys=class extends Tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Fs=new Ot,mu=new Ot,io=[],gu=new qn,Vd=new Ot,wr=new Ht,Tr=new Hi,Vi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ys(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Vd)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),gu.copy(e.boundingBox).applyMatrix4(Fs),this.boundingBox.union(gu)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Fs),Tr.copy(e.boundingSphere).applyMatrix4(Fs),this.boundingSphere.union(Tr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(wr.geometry=this.geometry,wr.material=this.material,wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Tr.copy(this.boundingSphere),Tr.applyMatrix4(n),e.ray.intersectsSphere(Tr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Fs),mu.multiplyMatrices(n,Fs),wr.matrixWorld=mu,wr.raycast(e,io);for(let a=0,o=io.length;a<o;a++){let u=io[a];u.instanceId=r,u.object=this,t.push(u)}io.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ys(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new kr(new Float32Array(s*this.count),s,this.count,tl,Zn));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,u=s*e;return r[u]=o,r.set(n,u+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rs=new Hi,Wd=new Ne(.5,.5),so=new H,Wi=class{constructor(e=new ei,t=new ei,n=new ei,s=new ei,r=new ei,a=new ei){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Wn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],u=r[2],h=r[3],p=r[4],x=r[5],m=r[6],g=r[7],S=r[8],A=r[9],M=r[10],v=r[11],c=r[12],I=r[13],y=r[14],T=r[15];if(s[0].setComponents(h-a,g-p,v-S,T-c).normalize(),s[1].setComponents(h+a,g+p,v+S,T+c).normalize(),s[2].setComponents(h+o,g+x,v+A,T+I).normalize(),s[3].setComponents(h-o,g-x,v-A,T-I).normalize(),n)s[4].setComponents(u,m,M,y).normalize(),s[5].setComponents(h-u,g-m,v-M,T-y).normalize();else if(s[4].setComponents(h-u,g-m,v-M,T-y).normalize(),t===Wn)s[5].setComponents(h+u,g+m,v+M,T+y).normalize();else if(t===Vs)s[5].setComponents(u,m,M,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);let t=Wd.distanceTo(e.center);return rs.radius=.7071067811865476+t,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(so.x=s.normal.x>0?e.max.x:e.min.x,so.y=s.normal.y>0?e.max.y:e.min.y,so.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(so)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},xu=new Ot,Ro=class i{constructor(){this.coordinateSystem=Wn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];xu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(xu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Gr=class extends Rn{constructor(e=[],t=ds,n,s,r,a,o,u,h,p){super(e,t,n,s,r,a,o,u,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Hr=class extends Rn{constructor(e,t,n,s,r,a,o,u,h){super(e,t,n,s,r,a,o,u,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Rn{constructor(e,t,n=si,s,r,a,o=un,u=un,h,p=Ri,x=1){if(p!==Ri&&p!==Li)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:e,height:t,depth:x};super(m,s,r,a,o,u,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Vr=class extends Ii{constructor(e,t=si,n=ds,s,r,a=un,o=un,u,h=Ri){let p={width:e,height:e,depth:1},x=[p,p,p,p,p,p];super(e,e,t,n,s,r,a,o,u,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wr=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},di=class i extends mn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let u=[],h=[],p=[],x=[],m=0,g=0;S("z","y","x",-1,-1,n,t,e,a,r,0),S("z","y","x",1,-1,n,t,-e,a,r,1),S("x","z","y",1,1,e,n,t,s,a,2),S("x","z","y",1,-1,e,n,-t,s,a,3),S("x","y","z",1,-1,e,t,n,s,r,4),S("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(x,2));function S(A,M,v,c,I,y,T,E,_,R,G){let D=y/_,F=T/R,W=y/2,ee=T/2,O=E/2,J=_+1,re=R+1,$=0,ye=0,te=new H;for(let fe=0;fe<re;fe++){let ge=fe*F-ee;for(let We=0;We<J;We++){let Qe=We*D-W;te[A]=Qe*c,te[M]=ge*I,te[v]=O,h.push(te.x,te.y,te.z),te[A]=0,te[M]=0,te[v]=E>0?1:-1,p.push(te.x,te.y,te.z),x.push(We/_),x.push(1-fe/R),$+=1}}for(let fe=0;fe<R;fe++)for(let ge=0;ge<_;ge++){let We=m+ge+J*fe,Qe=m+ge+J*(fe+1),le=m+(ge+1)+J*(fe+1),Fe=m+(ge+1)+J*fe;u.push(We,Qe,Fe),u.push(Qe,le,Fe),ye+=6}o.addGroup(g,ye,G),g+=ye,m+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var pi=class i extends mn{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,u=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:u};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],x=[],m=[],g=[],S=0,A=[],M=n/2,v=0;c(),a===!1&&(e>0&&I(!0),t>0&&I(!1)),this.setIndex(p),this.setAttribute("position",new zt(x,3)),this.setAttribute("normal",new zt(m,3)),this.setAttribute("uv",new zt(g,2));function c(){let y=new H,T=new H,E=0,_=(t-e)/n;for(let R=0;R<=r;R++){let G=[],D=R/r,F=D*(t-e)+e;for(let W=0;W<=s;W++){let ee=W/s,O=ee*u+o,J=Math.sin(O),re=Math.cos(O);T.x=F*J,T.y=-D*n+M,T.z=F*re,x.push(T.x,T.y,T.z),y.set(J,_,re).normalize(),m.push(y.x,y.y,y.z),g.push(ee,1-D),G.push(S++)}A.push(G)}for(let R=0;R<s;R++)for(let G=0;G<r;G++){let D=A[G][R],F=A[G+1][R],W=A[G+1][R+1],ee=A[G][R+1];(e>0||G!==0)&&(p.push(D,F,ee),E+=3),(t>0||G!==r-1)&&(p.push(F,W,ee),E+=3)}h.addGroup(v,E,0),v+=E}function I(y){let T=S,E=new Ne,_=new H,R=0,G=y===!0?e:t,D=y===!0?1:-1;for(let W=1;W<=s;W++)x.push(0,M*D,0),m.push(0,D,0),g.push(.5,.5),S++;let F=S;for(let W=0;W<=s;W++){let O=W/s*u+o,J=Math.cos(O),re=Math.sin(O);_.x=G*re,_.y=M*D,_.z=G*J,x.push(_.x,_.y,_.z),m.push(0,D,0),E.x=J*.5+.5,E.y=re*.5*D+.5,g.push(E.x,E.y),S++}for(let W=0;W<s;W++){let ee=T+W,O=F+W;y===!0?p.push(O,O+1,ee):p.push(O+1,O,ee),R+=3}h.addGroup(v,R,y===!0?1:2),v+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ti=class i extends pi{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Co=class i extends mn{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];o(s),h(n),p(),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(r.slice(),3)),this.setAttribute("uv",new zt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(c){let I=new H,y=new H,T=new H;for(let E=0;E<t.length;E+=3)g(t[E+0],I),g(t[E+1],y),g(t[E+2],T),u(I,y,T,c)}function u(c,I,y,T){let E=T+1,_=[];for(let R=0;R<=E;R++){_[R]=[];let G=c.clone().lerp(y,R/E),D=I.clone().lerp(y,R/E),F=E-R;for(let W=0;W<=F;W++)W===0&&R===E?_[R][W]=G:_[R][W]=G.clone().lerp(D,W/F)}for(let R=0;R<E;R++)for(let G=0;G<2*(E-R)-1;G++){let D=Math.floor(G/2);G%2===0?(m(_[R][D+1]),m(_[R+1][D]),m(_[R][D])):(m(_[R][D+1]),m(_[R+1][D+1]),m(_[R+1][D]))}}function h(c){let I=new H;for(let y=0;y<r.length;y+=3)I.x=r[y+0],I.y=r[y+1],I.z=r[y+2],I.normalize().multiplyScalar(c),r[y+0]=I.x,r[y+1]=I.y,r[y+2]=I.z}function p(){let c=new H;for(let I=0;I<r.length;I+=3){c.x=r[I+0],c.y=r[I+1],c.z=r[I+2];let y=M(c)/2/Math.PI+.5,T=v(c)/Math.PI+.5;a.push(y,1-T)}S(),x()}function x(){for(let c=0;c<a.length;c+=6){let I=a[c+0],y=a[c+2],T=a[c+4],E=Math.max(I,y,T),_=Math.min(I,y,T);E>.9&&_<.1&&(I<.2&&(a[c+0]+=1),y<.2&&(a[c+2]+=1),T<.2&&(a[c+4]+=1))}}function m(c){r.push(c.x,c.y,c.z)}function g(c,I){let y=c*3;I.x=e[y+0],I.y=e[y+1],I.z=e[y+2]}function S(){let c=new H,I=new H,y=new H,T=new H,E=new Ne,_=new Ne,R=new Ne;for(let G=0,D=0;G<r.length;G+=9,D+=6){c.set(r[G+0],r[G+1],r[G+2]),I.set(r[G+3],r[G+4],r[G+5]),y.set(r[G+6],r[G+7],r[G+8]),E.set(a[D+0],a[D+1]),_.set(a[D+2],a[D+3]),R.set(a[D+4],a[D+5]),T.copy(c).add(I).add(y).divideScalar(3);let F=M(T);A(E,D+0,c,F),A(_,D+2,I,F),A(R,D+4,y,F)}}function A(c,I,y,T){T<0&&c.x===1&&(a[I]=c.x-1),y.x===0&&y.z===0&&(a[I]=T/2/Math.PI+.5)}function M(c){return Math.atan2(c.z,-c.x)}function v(c){return Math.atan2(-c.y,Math.sqrt(c.x*c.x+c.z*c.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}};var Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){lt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,u=r-1,h;for(;o<=u;)if(s=Math.floor(o+(u-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)u=s-1;else{u=s;break}if(s=u,n[s]===a)return s/(r-1);let p=n[s],m=n[s+1]-p,g=(a-p)/m;return(s+g)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),u=t||(a.isVector2?new Ne:new H);return u.copy(o).sub(a).normalize(),u}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,s=[],r=[],a=[],o=new H,u=new Ot;for(let g=0;g<=e;g++){let S=g/e;s[g]=this.getTangentAt(S,new H)}r[0]=new H,a[0]=new H;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),x=Math.abs(s[0].y),m=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),m<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let g=1;g<=e;g++){if(r[g]=r[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(s[g-1],s[g]),o.length()>Number.EPSILON){o.normalize();let S=Math.acos(At(s[g-1].dot(s[g]),-1,1));r[g].applyMatrix4(u.makeRotationAxis(o,S))}a[g].crossVectors(s[g],r[g])}if(t===!0){let g=Math.acos(At(r[0].dot(r[e]),-1,1));g/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(g=-g);for(let S=1;S<=e;S++)r[S].applyMatrix4(u.makeRotationAxis(s[S],g*S)),a[S].crossVectors(s[S],r[S])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zs=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,u=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=u}getPoint(e,t=new Ne){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,u=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),x=Math.sin(this.aRotation),m=u-this.aX,g=h-this.aY;u=m*p-g*x+this.aX,h=m*x+g*p+this.aY}return n.set(u,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends Zs{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function uh(){let i=0,e=0,t=0,n=0;function s(r,a,o,u){i=r,e=o,t=-3*r+3*a-2*o-u,n=2*r-2*a+o+u}return{initCatmullRom:function(r,a,o,u,h){s(a,o,h*(o-r),h*(u-a))},initNonuniformCatmullRom:function(r,a,o,u,h,p,x){let m=(a-r)/h-(o-r)/(h+p)+(o-a)/p,g=(o-a)/p-(u-a)/(p+x)+(u-o)/x;m*=p,g*=p,s(a,o,m,g)},calc:function(r){let a=r*r,o=a*r;return i+e*r+t*a+n*o}}}var _u=new H,vu=new H,Ec=new uh,wc=new uh,Tc=new uh,Js=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new H){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),u=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:u===0&&o===r-1&&(o=r-2,u=1);let h,p;this.closed||o>0?h=s[(o-1)%r]:(vu.subVectors(s[0],s[1]).add(s[0]),h=vu);let x=s[o%r],m=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(_u.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=_u),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,S=Math.pow(h.distanceToSquared(x),g),A=Math.pow(x.distanceToSquared(m),g),M=Math.pow(m.distanceToSquared(p),g);A<1e-4&&(A=1),S<1e-4&&(S=A),M<1e-4&&(M=A),Ec.initNonuniformCatmullRom(h.x,x.x,m.x,p.x,S,A,M),wc.initNonuniformCatmullRom(h.y,x.y,m.y,p.y,S,A,M),Tc.initNonuniformCatmullRom(h.z,x.z,m.z,p.z,S,A,M)}else this.curveType==="catmullrom"&&(Ec.initCatmullRom(h.x,x.x,m.x,p.x,this.tension),wc.initCatmullRom(h.y,x.y,m.y,p.y,this.tension),Tc.initCatmullRom(h.z,x.z,m.z,p.z,this.tension));return n.set(Ec.calc(u),wc.calc(u),Tc.calc(u)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new H().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function yu(i,e,t,n,s){let r=(n-e)*.5,a=(s-t)*.5,o=i*i,u=i*o;return(2*t-2*n+r+a)*u+(-3*t+3*n-2*r-a)*o+r*i+t}function Xd(i,e){let t=1-i;return t*t*e}function qd(i,e){return 2*(1-i)*i*e}function Yd(i,e){return i*i*e}function Cr(i,e,t,n){return Xd(i,e)+qd(i,t)+Yd(i,n)}function Zd(i,e){let t=1-i;return t*t*t*e}function Jd(i,e){let t=1-i;return 3*t*t*i*e}function $d(i,e){return 3*(1-i)*i*i*e}function Kd(i,e){return i*i*i*e}function Ir(i,e,t,n,s){return Zd(i,e)+Jd(i,t)+$d(i,n)+Kd(i,s)}var Xr=class extends Bn{constructor(e=new Ne,t=new Ne,n=new Ne,s=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},$s=class extends Bn{constructor(e=new H,t=new H,n=new H,s=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ir(e,s.x,r.x,a.x,o.x),Ir(e,s.y,r.y,a.y,o.y),Ir(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},qr=class extends Bn{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Po=class extends Bn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yr=class extends Bn{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lo=class extends Bn{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(Cr(e,s.x,r.x,a.x),Cr(e,s.y,r.y,a.y),Cr(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zr=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,u=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(yu(o,u.x,h.x,p.x,x.x),yu(o,u.y,h.y,p.y,x.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ne().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:Js,CubicBezierCurve:Xr,CubicBezierCurve3:$s,EllipseCurve:Zs,LineCurve:qr,LineCurve3:Po,QuadraticBezierCurve:Yr,QuadraticBezierCurve3:Lo,SplineCurve:Zr}),Do=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],u=o.getLength(),h=u===0?0:1-a/u;return o.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,u=a.getPoints(o);for(let h=0;h<u.length;h++){let p=u[h];n&&n.equals(p)||(t.push(p),n=p)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends Do{constructor(e){super(),this.type="Path",this.currentPoint=new Ne,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new qr(this.currentPoint.clone(),new Ne(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Xr(this.currentPoint.clone(),new Ne(e,t),new Ne(n,s),new Ne(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zr(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,u=this.currentPoint.y;return this.absarc(e+o,t+u,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,u){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(e+h,t+p,n,s,r,a,o,u),this}absellipse(e,t,n,s,r,a,o,u){let h=new Zs(e,t,n,s,r,a,o,u);if(this.curves.length>0){let x=h.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Yn=class extends Jr{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Jr().fromJSON(s))}return this}};function Qd(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=xf(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,u,h;if(n&&(r=ip(i,e,r,t)),i.length>80*t){o=i[0],u=i[1];let p=o,x=u;for(let m=t;m<s;m+=t){let g=i[m],S=i[m+1];g<o&&(o=g),S<u&&(u=S),g>p&&(p=g),S>x&&(x=S)}h=Math.max(p-o,x-u),h=h!==0?32767/h:0}return $r(r,a,t,o,u,h,0),a}function xf(i,e,t,n,s){let r;if(s===pp(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Mu(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Mu(a/n|0,i[a],i[a+1],r);return r&&Ks(r,r.next)&&(Qr(r),r=r.next),r}function os(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Ks(t,t.next)||jt(t.prev,t,t.next)===0)){if(Qr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function $r(i,e,t,n,s,r,a){if(!i)return;!a&&r&&lp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let u=i.prev,h=i.next;if(r?ep(i,n,s,r):jd(i)){e.push(u.i,i.i,h.i),Qr(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=tp(os(i),e),$r(i,e,t,n,s,r,2)):a===2&&np(i,e,t,n,s,r):$r(os(i),e,t,n,s,r,1);break}}}function jd(i){let e=i.prev,t=i,n=i.next;if(jt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,u=t.y,h=n.y,p=Math.min(s,r,a),x=Math.min(o,u,h),m=Math.max(s,r,a),g=Math.max(o,u,h),S=n.next;for(;S!==e;){if(S.x>=p&&S.x<=m&&S.y>=x&&S.y<=g&&Ar(s,o,r,u,a,h,S.x,S.y)&&jt(S.prev,S,S.next)>=0)return!1;S=S.next}return!0}function ep(i,e,t,n){let s=i.prev,r=i,a=i.next;if(jt(s,r,a)>=0)return!1;let o=s.x,u=r.x,h=a.x,p=s.y,x=r.y,m=a.y,g=Math.min(o,u,h),S=Math.min(p,x,m),A=Math.max(o,u,h),M=Math.max(p,x,m),v=Dc(g,S,e,t,n),c=Dc(A,M,e,t,n),I=i.prevZ,y=i.nextZ;for(;I&&I.z>=v&&y&&y.z<=c;){if(I.x>=g&&I.x<=A&&I.y>=S&&I.y<=M&&I!==s&&I!==a&&Ar(o,p,u,x,h,m,I.x,I.y)&&jt(I.prev,I,I.next)>=0||(I=I.prevZ,y.x>=g&&y.x<=A&&y.y>=S&&y.y<=M&&y!==s&&y!==a&&Ar(o,p,u,x,h,m,y.x,y.y)&&jt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;I&&I.z>=v;){if(I.x>=g&&I.x<=A&&I.y>=S&&I.y<=M&&I!==s&&I!==a&&Ar(o,p,u,x,h,m,I.x,I.y)&&jt(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;y&&y.z<=c;){if(y.x>=g&&y.x<=A&&y.y>=S&&y.y<=M&&y!==s&&y!==a&&Ar(o,p,u,x,h,m,y.x,y.y)&&jt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function tp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Ks(n,s)&&vf(n,t,t.next,s)&&Kr(n,s)&&Kr(s,n)&&(e.push(n.i,t.i,s.i),Qr(t),Qr(t.next),t=i=s),t=t.next}while(t!==i);return os(t)}function np(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&up(a,o)){let u=yf(a,o);a=os(a,a.next),u=os(u,u.next),$r(a,e,t,n,s,r,0),$r(u,e,t,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function ip(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=e[r]*n,u=r<a-1?e[r+1]*n:i.length,h=xf(i,o,u,n,!1);h===h.next&&(h.steiner=!0),s.push(hp(h))}s.sort(sp);for(let r=0;r<s.length;r++)t=rp(s[r],t);return t}function sp(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function rp(i,e){let t=ap(i,e);if(!t)return e;let n=yf(t,i);return os(n,n.next),os(t,t.next)}function ap(i,e){let t=e,n=i.x,s=i.y,r=-1/0,a;if(Ks(i,t))return t;do{if(Ks(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let x=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(x<=n&&x>r&&(r=x,a=t.x<t.next.x?t:t.next,x===n))return a}t=t.next}while(t!==e);if(!a)return null;let o=a,u=a.x,h=a.y,p=1/0;t=a;do{if(n>=t.x&&t.x>=u&&n!==t.x&&_f(s<h?n:r,s,u,h,s<h?r:n,s,t.x,t.y)){let x=Math.abs(s-t.y)/(n-t.x);Kr(t,i)&&(x<p||x===p&&(t.x>a.x||t.x===a.x&&op(a,t)))&&(a=t,p=x)}t=t.next}while(t!==o);return a}function op(i,e){return jt(i.prev,i,e.prev)<0&&jt(e.next,i,i.next)<0}function lp(i,e,t,n){let s=i;do s.z===0&&(s.z=Dc(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,cp(s)}function cp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let a=n,o=0;for(let h=0;h<t&&(o++,a=a.nextZ,!!a);h++);let u=t;for(;o>0||u>0&&a;)o!==0&&(u===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,u--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,t*=2}while(e>1);return i}function Dc(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function hp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function _f(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function Ar(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&_f(i,e,t,n,s,r,a,o)}function up(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!fp(i,e)&&(Kr(i,e)&&Kr(e,i)&&dp(i,e)&&(jt(i.prev,i,e.prev)||jt(i,e.prev,e))||Ks(i,e)&&jt(i.prev,i,i.next)>0&&jt(e.prev,e,e.next)>0)}function jt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Ks(i,e){return i.x===e.x&&i.y===e.y}function vf(i,e,t,n){let s=ao(jt(i,e,t)),r=ao(jt(i,e,n)),a=ao(jt(t,n,i)),o=ao(jt(t,n,e));return!!(s!==r&&a!==o||s===0&&ro(i,t,e)||r===0&&ro(i,n,e)||a===0&&ro(t,i,n)||o===0&&ro(t,e,n))}function ro(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ao(i){return i>0?1:i<0?-1:0}function fp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&vf(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Kr(i,e){return jt(i.prev,i,i.next)<0?jt(i,e,i.next)>=0&&jt(i,i.prev,e)>=0:jt(i,e,i.prev)<0||jt(i,i.next,e)<0}function dp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function yf(i,e){let t=Nc(i.i,i.x,i.y),n=Nc(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Mu(i,e,t,n){let s=Nc(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Qr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function pp(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Uc=class{static triangulate(e,t,n=2){return Qd(e,t,n)}},as=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Su(e),bu(n,e);let a=e.length;t.forEach(Su);for(let u=0;u<t.length;u++)s.push(a),a+=t[u].length,bu(n,t[u]);let o=Uc.triangulate(n,s);for(let u=0;u<o.length;u+=3)r.push(o.slice(u,u+3));return r}};function Su(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function bu(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ni=class i extends mn{constructor(e=new Yn([new Ne(.5,.5),new Ne(-.5,.5),new Ne(-.5,-.5),new Ne(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,u=e.length;o<u;o++){let h=e[o];a(h)}this.setAttribute("position",new zt(s,3)),this.setAttribute("uv",new zt(r,2)),this.computeVertexNormals();function a(o){let u=[],h=t.curveSegments!==void 0?t.curveSegments:12,p=t.steps!==void 0?t.steps:1,x=t.depth!==void 0?t.depth:1,m=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,S=t.bevelSize!==void 0?t.bevelSize:g-.1,A=t.bevelOffset!==void 0?t.bevelOffset:0,M=t.bevelSegments!==void 0?t.bevelSegments:3,v=t.extrudePath,c=t.UVGenerator!==void 0?t.UVGenerator:mp,I,y=!1,T,E,_,R;if(v){I=v.getSpacedPoints(p),y=!0,m=!1;let pe=v.isCatmullRomCurve3?v.closed:!1;T=v.computeFrenetFrames(p,pe),E=new H,_=new H,R=new H}m||(M=0,g=0,S=0,A=0);let G=o.extractPoints(h),D=G.shape,F=G.holes;if(!as.isClockWise(D)){D=D.reverse();for(let pe=0,Le=F.length;pe<Le;pe++){let Ie=F[pe];as.isClockWise(Ie)&&(F[pe]=Ie.reverse())}}function ee(pe){let Ie=10000000000000001e-36,Ee=pe[0];for(let ve=1;ve<=pe.length;ve++){let it=ve%pe.length,ae=pe[it],gt=ae.x-Ee.x,xt=ae.y-Ee.y,Ct=gt*gt+xt*xt,z=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(Ee.x),Math.abs(Ee.y)),Yt=Ie*z*z;if(Ct<=Yt){pe.splice(it,1),ve--;continue}Ee=ae}}ee(D),F.forEach(ee);let O=F.length,J=D;for(let pe=0;pe<O;pe++){let Le=F[pe];D=D.concat(Le)}function re(pe,Le,Ie){return Le||ht("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Le,Ie)}let $=D.length;function ye(pe,Le,Ie){let Ee,ve,it,ae=pe.x-Le.x,gt=pe.y-Le.y,xt=Ie.x-pe.x,Ct=Ie.y-pe.y,z=ae*ae+gt*gt,Yt=ae*Ct-gt*xt;if(Math.abs(Yt)>Number.EPSILON){let yt=Math.sqrt(z),pt=Math.sqrt(xt*xt+Ct*Ct),we=Le.x-gt/yt,Xt=Le.y+ae/yt,Je=Ie.x-Ct/pt,nt=Ie.y+xt/pt,P=((Je-we)*Ct-(nt-Xt)*xt)/(ae*Ct-gt*xt);Ee=we+ae*P-pe.x,ve=Xt+gt*P-pe.y;let b=Ee*Ee+ve*ve;if(b<=2)return new Ne(Ee,ve);it=Math.sqrt(b/2)}else{let yt=!1;ae>Number.EPSILON?xt>Number.EPSILON&&(yt=!0):ae<-Number.EPSILON?xt<-Number.EPSILON&&(yt=!0):Math.sign(gt)===Math.sign(Ct)&&(yt=!0),yt?(Ee=-gt,ve=ae,it=Math.sqrt(z)):(Ee=ae,ve=gt,it=Math.sqrt(z/2))}return new Ne(Ee/it,ve/it)}let te=[];for(let pe=0,Le=J.length,Ie=Le-1,Ee=pe+1;pe<Le;pe++,Ie++,Ee++)Ie===Le&&(Ie=0),Ee===Le&&(Ee=0),te[pe]=ye(J[pe],J[Ie],J[Ee]);let fe=[],ge,We=te.concat();for(let pe=0,Le=O;pe<Le;pe++){let Ie=F[pe];ge=[];for(let Ee=0,ve=Ie.length,it=ve-1,ae=Ee+1;Ee<ve;Ee++,it++,ae++)it===ve&&(it=0),ae===ve&&(ae=0),ge[Ee]=ye(Ie[Ee],Ie[it],Ie[ae]);fe.push(ge),We=We.concat(ge)}let Qe;if(M===0)Qe=as.triangulateShape(J,F);else{let pe=[],Le=[];for(let Ie=0;Ie<M;Ie++){let Ee=Ie/M,ve=g*Math.cos(Ee*Math.PI/2),it=S*Math.sin(Ee*Math.PI/2)+A;for(let ae=0,gt=J.length;ae<gt;ae++){let xt=re(J[ae],te[ae],it);et(xt.x,xt.y,-ve),Ee===0&&pe.push(xt)}for(let ae=0,gt=O;ae<gt;ae++){let xt=F[ae];ge=fe[ae];let Ct=[];for(let z=0,Yt=xt.length;z<Yt;z++){let yt=re(xt[z],ge[z],it);et(yt.x,yt.y,-ve),Ee===0&&Ct.push(yt)}Ee===0&&Le.push(Ct)}}Qe=as.triangulateShape(pe,Le)}let le=Qe.length,Fe=S+A;for(let pe=0;pe<$;pe++){let Le=m?re(D[pe],We[pe],Fe):D[pe];y?(_.copy(T.normals[0]).multiplyScalar(Le.x),E.copy(T.binormals[0]).multiplyScalar(Le.y),R.copy(I[0]).add(_).add(E),et(R.x,R.y,R.z)):et(Le.x,Le.y,0)}for(let pe=1;pe<=p;pe++)for(let Le=0;Le<$;Le++){let Ie=m?re(D[Le],We[Le],Fe):D[Le];y?(_.copy(T.normals[pe]).multiplyScalar(Ie.x),E.copy(T.binormals[pe]).multiplyScalar(Ie.y),R.copy(I[pe]).add(_).add(E),et(R.x,R.y,R.z)):et(Ie.x,Ie.y,x/p*pe)}for(let pe=M-1;pe>=0;pe--){let Le=pe/M,Ie=g*Math.cos(Le*Math.PI/2),Ee=S*Math.sin(Le*Math.PI/2)+A;for(let ve=0,it=J.length;ve<it;ve++){let ae=re(J[ve],te[ve],Ee);et(ae.x,ae.y,x+Ie)}for(let ve=0,it=F.length;ve<it;ve++){let ae=F[ve];ge=fe[ve];for(let gt=0,xt=ae.length;gt<xt;gt++){let Ct=re(ae[gt],ge[gt],Ee);y?et(Ct.x,Ct.y+I[p-1].y,I[p-1].x+Ie):et(Ct.x,Ct.y,x+Ie)}}}xe(),je();function xe(){let pe=s.length/3;if(m){let Le=0,Ie=$*Le;for(let Ee=0;Ee<le;Ee++){let ve=Qe[Ee];kt(ve[2]+Ie,ve[1]+Ie,ve[0]+Ie)}Le=p+M*2,Ie=$*Le;for(let Ee=0;Ee<le;Ee++){let ve=Qe[Ee];kt(ve[0]+Ie,ve[1]+Ie,ve[2]+Ie)}}else{for(let Le=0;Le<le;Le++){let Ie=Qe[Le];kt(Ie[2],Ie[1],Ie[0])}for(let Le=0;Le<le;Le++){let Ie=Qe[Le];kt(Ie[0]+$*p,Ie[1]+$*p,Ie[2]+$*p)}}n.addGroup(pe,s.length/3-pe,0)}function je(){let pe=s.length/3,Le=0;Be(J,Le),Le+=J.length;for(let Ie=0,Ee=F.length;Ie<Ee;Ie++){let ve=F[Ie];Be(ve,Le),Le+=ve.length}n.addGroup(pe,s.length/3-pe,1)}function Be(pe,Le){let Ie=pe.length;for(;--Ie>=0;){let Ee=Ie,ve=Ie-1;ve<0&&(ve=pe.length-1);for(let it=0,ae=p+M*2;it<ae;it++){let gt=$*it,xt=$*(it+1),Ct=Le+Ee+gt,z=Le+ve+gt,Yt=Le+ve+xt,yt=Le+Ee+xt;tt(Ct,z,Yt,yt)}}}function et(pe,Le,Ie){u.push(pe),u.push(Le),u.push(Ie)}function kt(pe,Le,Ie){Mt(pe),Mt(Le),Mt(Ie);let Ee=s.length/3,ve=c.generateTopUV(n,s,Ee-3,Ee-2,Ee-1);Et(ve[0]),Et(ve[1]),Et(ve[2])}function tt(pe,Le,Ie,Ee){Mt(pe),Mt(Le),Mt(Ee),Mt(Le),Mt(Ie),Mt(Ee);let ve=s.length/3,it=c.generateSideWallUV(n,s,ve-6,ve-3,ve-2,ve-1);Et(it[0]),Et(it[1]),Et(it[3]),Et(it[1]),Et(it[2]),Et(it[3])}function Mt(pe){s.push(u[pe*3+0]),s.push(u[pe*3+1]),s.push(u[pe*3+2])}function Et(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return gp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lc[s.type]().fromJSON(s)),new i(n,e.options)}},mp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],a=e[t*3+1],o=e[n*3],u=e[n*3+1],h=e[s*3],p=e[s*3+1];return[new Ne(r,a),new Ne(o,u),new Ne(h,p)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[t*3],o=e[t*3+1],u=e[t*3+2],h=e[n*3],p=e[n*3+1],x=e[n*3+2],m=e[s*3],g=e[s*3+1],S=e[s*3+2],A=e[r*3],M=e[r*3+1],v=e[r*3+2];return Math.abs(o-p)<Math.abs(a-h)?[new Ne(a,1-u),new Ne(h,1-x),new Ne(m,1-S),new Ne(A,1-v)]:[new Ne(o,1-u),new Ne(p,1-x),new Ne(g,1-S),new Ne(M,1-v)]}};function gp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var jr=class i extends Co{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}};var ls=class i extends mn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),u=Math.floor(s),h=o+1,p=u+1,x=e/o,m=t/u,g=[],S=[],A=[],M=[];for(let v=0;v<p;v++){let c=v*m-a;for(let I=0;I<h;I++){let y=I*x-r;S.push(y,-c,0),A.push(0,0,1),M.push(I/o),M.push(1-v/u)}}for(let v=0;v<u;v++)for(let c=0;c<o;c++){let I=c+h*v,y=c+h*(v+1),T=c+1+h*(v+1),E=c+1+h*v;g.push(I,y,E),g.push(y,T,E)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var cs=class i extends mn{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let u=Math.min(a+o,Math.PI),h=0,p=[],x=new H,m=new H,g=[],S=[],A=[],M=[];for(let v=0;v<=n;v++){let c=[],I=v/n,y=a+I*o,T=e*Math.cos(y),E=Math.sqrt(e*e-T*T),_=0;v===0&&a===0?_=.5/t:v===n&&u===Math.PI&&(_=-.5/t);for(let R=0;R<=t;R++){let G=R/t,D=s+G*r;x.x=-E*Math.cos(D),x.y=T,x.z=E*Math.sin(D),S.push(x.x,x.y,x.z),m.copy(x).normalize(),A.push(m.x,m.y,m.z),M.push(G+_,1-I),c.push(h++)}p.push(c)}for(let v=0;v<n;v++)for(let c=0;c<t;c++){let I=p[v][c+1],y=p[v][c],T=p[v+1][c],E=p[v+1][c+1];(v!==0||a>0)&&g.push(I,y,E),(v!==n-1||u<Math.PI)&&g.push(y,T,E)}this.setIndex(g),this.setAttribute("position",new zt(S,3)),this.setAttribute("normal",new zt(A,3)),this.setAttribute("uv",new zt(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ii=class i extends mn{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let u=[],h=[],p=[],x=[],m=new H,g=new H,S=new H;for(let A=0;A<=n;A++){let M=a+A/n*o;for(let v=0;v<=s;v++){let c=v/s*r;g.x=(e+t*Math.cos(M))*Math.cos(c),g.y=(e+t*Math.cos(M))*Math.sin(c),g.z=t*Math.sin(M),h.push(g.x,g.y,g.z),m.x=e*Math.cos(c),m.y=e*Math.sin(c),S.subVectors(g,m).normalize(),p.push(S.x,S.y,S.z),x.push(v/s),x.push(A/n)}}for(let A=1;A<=n;A++)for(let M=1;M<=s;M++){let v=(s+1)*A+M-1,c=(s+1)*(A-1)+M-1,I=(s+1)*(A-1)+M,y=(s+1)*A+M;u.push(v,c,y),u.push(c,I,y)}this.setIndex(u),this.setAttribute("position",new zt(h,3)),this.setAttribute("normal",new zt(p,3)),this.setAttribute("uv",new zt(x,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Eu(s))s.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function En(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function fh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Rt.workingColorSpace}var Mf={clone:ms,merge:En},_p=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,mi=class extends Ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_p,this.fragmentShader=vp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new dt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ne().fromArray(s.value);break;case"v3":this.uniforms[n].value=new H().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ot().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},No=class extends mi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},gn=class extends Ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new dt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ea=class extends Ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new dt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new dt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ma,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=Zo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Uo=class extends Ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends Ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Os(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Xi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let u=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===u)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],u=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ic:r=e,o=2*t-n;break;case Pc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(u===void 0)switch(this.getSettings_().endingEnd){case Ic:a=e,u=2*n-t;break;case Pc:a=1,u=n+s[1]-s[0];break;default:a=e-1,u=t}let h=(n-t)*.5,p=this.valueSize;this._weightPrev=h/(t-o),this._weightNext=h/(u-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=this._offsetPrev,x=this._offsetNext,m=this._weightPrev,g=this._weightNext,S=(n-t)/(s-t),A=S*S,M=A*S,v=-m*M+2*m*A-m*S,c=(1+m)*M+(-1.5-2*m)*A+(-.5+m)*S+1,I=(-1-g)*M+(1.5+g)*A+.5*S,y=g*M-g*A;for(let T=0;T!==o;++T)r[T]=v*a[p+T]+c*a[h+T]+I*a[u+T]+y*a[x+T];return r}},Bo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=(n-t)/(s-t),x=1-p;for(let m=0;m!==o;++m)r[m]=a[h+m]*x+a[u+m]*p;return r}},zo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ko=class extends Xi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=e*o,h=u-o,p=this.inTangents,x=this.outTangents;if(!p||!x){let S=(n-t)/(s-t),A=1-S;for(let M=0;M!==o;++M)r[M]=a[h+M]*A+a[u+M]*S;return r}let m=o*2,g=e-1;for(let S=0;S!==o;++S){let A=a[h+S],M=a[u+S],v=g*m+S*2,c=x[v],I=x[v+1],y=e*m+S*2,T=p[y],E=p[y+1],_=Mp(n,t,c,T,s);r[S]=Sf(_,A,I,E,M)}return r}};function Sf(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Mp(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Sf(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let u=yp(r,e,t,n,s);if(Math.abs(u)<1e-10)break;r=Math.max(0,Math.min(1,r-o/u))}return r}var zn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Os(t,this.TimeBufferType),this.values=Os(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Os(e.times,Array),values:Os(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oo(e.settings)&&(n.settings={inTangents:Os(e.settings.inTangents,Array),outTangents:Os(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pr:t=this.InterpolantFactoryMethodDiscrete;break;case Mo:t=this.InterpolantFactoryMethodLinear;break;case ho:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return lt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pr;case this.InterpolantFactoryMethodLinear:return Mo;case this.InterpolantFactoryMethodSmooth:return ho;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oo(this.settings)&&(wu(this.settings.inTangents,e),wu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oo(this.settings)&&(Tu(this.settings.inTangents,e),Tu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ht("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ht("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let u=n[o];if(typeof u=="number"&&isNaN(u)){ht("KeyframeTrack: Time is not a valid number.",this,o,u),e=!1;break}if(a!==null&&a>u){ht("KeyframeTrack: Out of order keys.",this,o,u,a),e=!1;break}a=u}if(s!==void 0&&Sd(s))for(let o=0,u=s.length;o!==u;++o){let h=s[o];if(isNaN(h)){ht("KeyframeTrack: Value is not a valid number.",this,o,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ho,r=e.length-1,a=1;for(let o=1;o<r;++o){let u=!1,h=e[o],p=e[o+1];if(h!==p&&(o!==1||h!==e[0]))if(s)u=!0;else{let x=o*n,m=x-n,g=x+n;for(let S=0;S!==n;++S){let A=t[x+S];if(A!==t[m+S]||A!==t[g+S]){u=!0;break}}}if(u){if(o!==a){e[a]=e[o];let x=o*n,m=a*n;for(let g=0;g!==n;++g)t[m+g]=t[x+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,u=a*n,h=0;h!==n;++h)t[u+h]=t[o+h];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function wu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Tu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}zn.prototype.ValueTypeName="";zn.prototype.TimeBufferType=Float32Array;zn.prototype.ValueBufferType=Float32Array;zn.prototype.DefaultInterpolation=Mo;var qi=class extends zn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="bool";qi.prototype.ValueBufferType=Array;qi.prototype.DefaultInterpolation=Pr;qi.prototype.InterpolantFactoryMethodLinear=void 0;qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Go.prototype.ValueTypeName="color";var Ho=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Ho.prototype.ValueTypeName="number";var Vo=class extends Xi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,u=(n-t)/(s-t),h=e*o;for(let p=h+o;h!==p;h+=4)In.slerpFlat(r,0,a,h-o,a,h,u);return r}},ta=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vo(this.times,this.values,this.getValueSize(),e)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends zn{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Pr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends zn{constructor(e,t,n,s){super(e,t,n,s)}};Wo.prototype.ValueTypeName="vector";var Xo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,u,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),u?u(p):p},this.setURLModifier=function(p){return u=p,this},this.addHandler=function(p,x){return h.push(p,x),this},this.removeHandler=function(p){let x=h.indexOf(p);return x!==-1&&h.splice(x,2),this},this.getHandler=function(p){for(let x=0,m=h.length;x<m;x+=2){let g=h[x],S=h[x+1];if(g.global&&(g.lastIndex=0),g.test(p))return S}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},bf=new Xo,qo=class{constructor(e){this.manager=e!==void 0?e:bf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=class extends fn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new dt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},na=class extends Qs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new dt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ac=new Ot,Au=new H,Ru=new H,ia=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new Ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wi,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Au.setFromMatrixPosition(e.matrixWorld),t.position.copy(Au),Ru.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ru),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Ac.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ac,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,u=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Vs||e.reversedDepth?t.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+u,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),t.multiply(Ac)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},lo=new H,co=new In,hi=new H,sa=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ot,this.projectionMatrix=new Ot,this.projectionMatrixInverse=new Ot,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(lo,co,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,hi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(lo,co,hi),hi.x===1&&hi.y===1&&hi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,hi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},zi=new H,Cu=new Ne,Iu=new Ne,pn=class extends sa{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){zi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zi.x,zi.y).multiplyScalar(-e/zi.z),zi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(zi.x,zi.y).multiplyScalar(-e/zi.z)}getViewSize(e,t){return this.getViewBounds(e,Cu,Iu),t.subVectors(Iu,Cu)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ic*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let u=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/u,t-=a.offsetY*n/h,s*=a.width/u,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fc=class extends ia{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}},ra=class extends Qs{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Fc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},aa=class extends sa{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,u=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,u=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,u,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Oc=class extends ia{constructor(){super(new aa(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},js=class extends Qs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Oc}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Bs=-90,zs=1,er=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(Bs,zs,e,t);s.layers=this.layers,this.add(s);let r=new pn(Bs,zs,e,t);r.layers=this.layers,this.add(r);let a=new pn(Bs,zs,e,t);a.layers=this.layers,this.add(a);let o=new pn(Bs,zs,e,t);o.layers=this.layers,this.add(o);let u=new pn(Bs,zs,e,t);u.layers=this.layers,this.add(u);let h=new pn(Bs,zs,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,u]=t;for(let h of t)this.remove(h);if(e===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),u.up.set(0,1,0),u.lookAt(0,0,-1);else if(e===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),u.up.set(0,-1,0),u.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,u,h,p]=this.children,x=e.getRenderTarget(),m=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),S=e.xr.enabled;e.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;e.isWebGLRenderer===!0?M=e.state.buffers.depth.getReversed():M=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(n,4,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=A,e.setRenderTarget(n,5,s),M&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(x,m,g),e.xr.enabled=S,n.texture.needsPMREMUpdate=!0}},Yo=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var dh="\\[\\]\\.:\\/",Sp=new RegExp("["+dh+"]","g"),ph="[^"+dh+"]",bp="[^"+dh.replace("\\.","")+"]",Ep=/((?:WC+[\/:])*)/.source.replace("WC",ph),wp=/(WCOD+)?/.source.replace("WCOD",bp),Tp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ph),Ap=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ph),Rp=new RegExp("^"+Ep+wp+Tp+Ap+"$"),Cp=["material","materials","bones","map"],Bc=class{constructor(e,t,n){let s=n||Zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Zt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sp,"")}static parseTrackName(e){let t=Rp.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Cp.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let u=n(o.children);if(u)return u}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){lt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ht("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ht("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let p=0;p<e.length;p++)if(e[p].name===h){h=p;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ht("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ht("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ht("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ht("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let a=e[s];if(a===void 0){let h=t.nodeName;ht("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let u=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ht("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}u=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(u=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(u=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[u],this.setValue=this.SetterByBindingTypeAndVersioning[u][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Zt.Composite=Bc;Zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Zt.prototype.GetterByBindingType=[Zt.prototype._getValue_direct,Zt.prototype._getValue_array,Zt.prototype._getValue_arrayElement,Zt.prototype._getValue_toArray];Zt.prototype.SetterByBindingTypeAndVersioning=[[Zt.prototype._setValue_direct,Zt.prototype._setValue_direct_setNeedsUpdate,Zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_array,Zt.prototype._setValue_array_setNeedsUpdate,Zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_arrayElement,Zt.prototype._setValue_arrayElement_setNeedsUpdate,Zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Zt.prototype._setValue_fromArray,Zt.prototype._setValue_fromArray_setNeedsUpdate,Zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var L_=new Float32Array(1);var zc=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function mh(i,e,t,n){let s=Ip(n);switch(t){case ih:return i*e;case tl:return i*e/s.components*s.byteLength;case nl:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case il:return i*e*2/s.components*s.byteLength;case sh:return i*e*3/s.components*s.byteLength;case ai:return i*e*4/s.components*s.byteLength;case sl:return i*e*4/s.components*s.byteLength;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case rl:case ol:return Math.max(i,8)*Math.max(e,8)/2;case cl:case hl:case fl:case dl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ul:case da:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case yl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Al:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Cl:case Il:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ll:case Dl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case pa:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ip(i){switch(i){case Ln:case jc:return{byteLength:1,components:1};case sr:case eh:case ri:return{byteLength:2,components:1};case jo:case el:return{byteLength:2,components:4};case si:case Qo:case Zn:return{byteLength:4,components:1};case th:case nh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xf(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bp(i){let e=new WeakMap;function t(o,u){let h=o.array,p=o.usage,x=h.byteLength,m=i.createBuffer();i.bindBuffer(u,m),i.bufferData(u,h,p),o.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:m,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:x}}function n(o,u,h){let p=u.array,x=u.updateRanges;if(i.bindBuffer(h,o),x.length===0)i.bufferSubData(h,0,p);else{x.sort((g,S)=>g.start-S.start);let m=0;for(let g=1;g<x.length;g++){let S=x[m],A=x[g];A.start<=S.start+S.count+1?S.count=Math.max(S.count,A.start+A.count-S.start):(++m,x[m]=A)}x.length=m+1;for(let g=0,S=x.length;g<S;g++){let A=x[g];i.bufferSubData(h,A.start*p.BYTES_PER_ELEMENT,p,A.start,A.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let u=e.get(o);u&&(i.deleteBuffer(u.buffer),e.delete(o))}function a(o,u){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=e.get(o);(!p||p.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=e.get(o);if(h===void 0)e.set(o,t(o,u));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,u),h.version=o.version}}return{get:s,remove:r,update:a}}var zp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,kp=`#ifdef USE_ALPHAHASH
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
#endif`,Gp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xp=`#ifdef USE_AOMAP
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
#endif`,qp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Yp=`#ifdef USE_BATCHING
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
#endif`,Zp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$p=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qp=`#ifdef USE_IRIDESCENCE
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
#endif`,jp=`#ifdef USE_BUMPMAP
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
#endif`,em=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,sm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,rm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lm=`#define PI 3.141592653589793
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
} // validated`,cm=`vec3 transformedNormal = objectNormal;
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
#endif`,hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,um=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,pm="gl_FragColor = linearToOutputTexel( gl_FragColor );",mm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,gm=`#ifdef USE_ENVMAP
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
#endif`,xm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,_m=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,Mm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Em=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wm=`#ifdef USE_GRADIENTMAP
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
}`,Tm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Am=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Im=`#ifdef USE_ENVMAP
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
#endif`,Pm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Nm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Um=`PhysicalMaterial material;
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
#endif`,Fm=`uniform sampler2D dfgLUT;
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
}`,Om=`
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
#endif`,Bm=`#if defined( RE_IndirectDiffuse )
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
#endif`,zm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,km=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,qm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ym=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zm=`#if defined( USE_POINTS_UV )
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
#endif`,Jm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Km=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qm=`#if defined( USE_MORPHCOLORS )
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
#endif`,jm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e0=`#ifdef USE_MORPHTARGETS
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
#endif`,t0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,i0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,o0=`#ifdef USE_NORMALMAP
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
#endif`,l0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,h0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,u0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,f0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,d0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,p0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,m0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,g0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,y0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,S0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,b0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,w0=`#ifdef USE_SKINNING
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
#endif`,T0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,A0=`#ifdef USE_SKINNING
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
#endif`,R0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,C0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,P0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,L0=`#ifdef USE_TRANSMISSION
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
#endif`,D0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,k0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`#include <common>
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
}`,X0=`#if DEPTH_PACKING == 3200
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
}`,q0=`#define DISTANCE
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
}`,Y0=`#define DISTANCE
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
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,J0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`uniform float scale;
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
}`,K0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,j0=`uniform vec3 diffuse;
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
}`,eg=`#define LAMBERT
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
}`,tg=`#define LAMBERT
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
}`,ng=`#define MATCAP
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
}`,ig=`#define MATCAP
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
}`,sg=`#define NORMAL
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
}`,rg=`#define NORMAL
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
}`,ag=`#define PHONG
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
}`,og=`#define PHONG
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
}`,lg=`#define STANDARD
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
}`,cg=`#define STANDARD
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
}`,hg=`#define TOON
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
}`,ug=`#define TOON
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
}`,fg=`uniform float size;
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
}`,dg=`uniform vec3 diffuse;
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
}`,pg=`#include <common>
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
}`,mg=`uniform vec3 color;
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
}`,gg=`uniform float rotation;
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
}`,xg=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:zp,alphahash_pars_fragment:kp,alphamap_fragment:Gp,alphamap_pars_fragment:Hp,alphatest_fragment:Vp,alphatest_pars_fragment:Wp,aomap_fragment:Xp,aomap_pars_fragment:qp,batching_pars_vertex:Yp,batching_vertex:Zp,begin_vertex:Jp,beginnormal_vertex:$p,bsdfs:Kp,iridescence_fragment:Qp,bumpmap_pars_fragment:jp,clipping_planes_fragment:em,clipping_planes_pars_fragment:tm,clipping_planes_pars_vertex:nm,clipping_planes_vertex:im,color_fragment:sm,color_pars_fragment:rm,color_pars_vertex:am,color_vertex:om,common:lm,defaultnormal_vertex:cm,displacementmap_pars_vertex:hm,displacementmap_vertex:um,emissivemap_fragment:fm,emissivemap_pars_fragment:dm,colorspace_fragment:pm,colorspace_pars_fragment:mm,envmap_fragment:gm,envmap_common_pars_fragment:xm,envmap_pars_fragment:_m,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Im,envmap_vertex:ym,fog_vertex:Mm,fog_pars_vertex:Sm,fog_fragment:bm,fog_pars_fragment:Em,gradientmap_pars_fragment:wm,lightmap_pars_fragment:Tm,lights_lambert_fragment:Am,lights_lambert_pars_fragment:Rm,lights_pars_begin:Cm,lights_toon_fragment:Pm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Dm,lights_phong_pars_fragment:Nm,lights_physical_fragment:Um,lights_physical_pars_fragment:Fm,lights_fragment_begin:Om,lights_fragment_maps:Bm,lights_fragment_end:zm,lightprobes_pars_fragment:km,logdepthbuf_fragment:Gm,logdepthbuf_pars_fragment:Hm,logdepthbuf_pars_vertex:Vm,logdepthbuf_vertex:Wm,map_fragment:Xm,map_pars_fragment:qm,map_particle_fragment:Ym,map_particle_pars_fragment:Zm,metalnessmap_fragment:Jm,metalnessmap_pars_fragment:$m,morphinstance_vertex:Km,morphcolor_vertex:Qm,morphnormal_vertex:jm,morphtarget_pars_vertex:e0,morphtarget_vertex:t0,normal_fragment_begin:n0,normal_fragment_maps:i0,normal_pars_fragment:s0,normal_pars_vertex:r0,normal_vertex:a0,normalmap_pars_fragment:o0,clearcoat_normal_fragment_begin:l0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:h0,iridescence_pars_fragment:u0,opaque_fragment:f0,packing:d0,premultiplied_alpha_fragment:p0,project_vertex:m0,dithering_fragment:g0,dithering_pars_fragment:x0,roughnessmap_fragment:_0,roughnessmap_pars_fragment:v0,shadowmap_pars_fragment:y0,shadowmap_pars_vertex:M0,shadowmap_vertex:S0,shadowmask_pars_fragment:b0,skinbase_vertex:E0,skinning_pars_vertex:w0,skinning_vertex:T0,skinnormal_vertex:A0,specularmap_fragment:R0,specularmap_pars_fragment:C0,tonemapping_fragment:I0,tonemapping_pars_fragment:P0,transmission_fragment:L0,transmission_pars_fragment:D0,uv_pars_fragment:N0,uv_pars_vertex:U0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:z0,backgroundCube_vert:k0,backgroundCube_frag:G0,cube_vert:H0,cube_frag:V0,depth_vert:W0,depth_frag:X0,distance_vert:q0,distance_frag:Y0,equirect_vert:Z0,equirect_frag:J0,linedashed_vert:$0,linedashed_frag:K0,meshbasic_vert:Q0,meshbasic_frag:j0,meshlambert_vert:eg,meshlambert_frag:tg,meshmatcap_vert:ng,meshmatcap_frag:ig,meshnormal_vert:sg,meshnormal_frag:rg,meshphong_vert:ag,meshphong_frag:og,meshphysical_vert:lg,meshphysical_frag:cg,meshtoon_vert:hg,meshtoon_frag:ug,points_vert:fg,points_frag:dg,shadow_vert:pg,shadow_frag:mg,sprite_vert:gg,sprite_frag:xg},Ge={common:{diffuse:{value:new dt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ft}},envmap:{envMap:{value:null},envMapRotation:{value:new ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ft},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new dt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new dt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0},uvTransform:{value:new ft}},sprite:{diffuse:{value:new dt(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ft},alphaMap:{value:null},alphaMapTransform:{value:new ft},alphaTest:{value:0}}},_i={basic:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:En([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},specular:{value:new dt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:En([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:En([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new dt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:En([Ge.points,Ge.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:En([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:En([Ge.common,Ge.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:En([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:En([Ge.sprite,Ge.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ft}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:En([Ge.common,Ge.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:En([Ge.lights,Ge.fog,{color:{value:new dt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};_i.physical={uniforms:En([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ft},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ft},sheen:{value:0},sheenColor:{value:new dt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ft},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ft},attenuationDistance:{value:0},attenuationColor:{value:new dt(0)},specularColor:{value:new dt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ft},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ft}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};var Ul={r:0,b:0,g:0},_g=new Ot,qf=new ft;qf.set(-1,0,0,0,1,0,0,0,1);function vg(i,e,t,n,s,r){let a=new dt(0),o=s===!0?0:1,u,h,p=null,x=0,m=null;function g(c){let I=c.isScene===!0?c.background:null;if(I&&I.isTexture){let y=c.backgroundBlurriness>0;I=e.get(I,y)}return I}function S(c){let I=!1,y=g(c);y===null?M(a,o):y&&y.isColor&&(M(y,1),I=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(c,I){let y=g(I);y&&y.isCubeTexture?(h===void 0&&(h=new Ht(new di(1,1,1),new mi({name:"BackgroundCubeMaterial",uniforms:ms(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:xn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,E,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_g.makeRotationFromEuler(I.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(qf),h.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Bt,(p!==y||x!==y.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,p=y,x=y.version,m=i.toneMapping),h.layers.enableAll(),c.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Ht(new ls(2,2),new mi({name:"BackgroundMaterial",uniforms:ms(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,u.material.toneMapped=Rt.getTransfer(y.colorSpace)!==Bt,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(p!==y||x!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,p=y,x=y.version,m=i.toneMapping),u.layers.enableAll(),c.unshift(u,u.geometry,u.material,0,0,null))}function M(c,I){c.getRGB(Ul,fh(i)),t.buffers.color.setClear(Ul.r,Ul.g,Ul.b,I,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0)}return{getClearColor:function(){return a},setClearColor:function(c,I=1){a.set(c),o=I,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(c){o=c,M(a,o)},render:S,addToRenderList:A,dispose:v}}function yg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=m(null),r=s,a=!1;function o(F,W,ee,O,J){let re=!1,$=x(F,O,ee,W);r!==$&&(r=$,h(r.object)),re=g(F,O,ee,J),re&&S(F,O,ee,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(re||a)&&(a=!1,y(F,W,ee,O),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function u(){return i.createVertexArray()}function h(F){return i.bindVertexArray(F)}function p(F){return i.deleteVertexArray(F)}function x(F,W,ee,O){let J=O.wireframe===!0,re=n[W.id];re===void 0&&(re={},n[W.id]=re);let $=F.isInstancedMesh===!0?F.id:0,ye=re[$];ye===void 0&&(ye={},re[$]=ye);let te=ye[ee.id];te===void 0&&(te={},ye[ee.id]=te);let fe=te[J];return fe===void 0&&(fe=m(u()),te[J]=fe),fe}function m(F){let W=[],ee=[],O=[];for(let J=0;J<t;J++)W[J]=0,ee[J]=0,O[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:ee,attributeDivisors:O,object:F,attributes:{},index:null}}function g(F,W,ee,O){let J=r.attributes,re=W.attributes,$=0,ye=ee.getAttributes();for(let te in ye)if(ye[te].location>=0){let ge=J[te],We=re[te];if(We===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(We=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(We=F.instanceColor)),ge===void 0||ge.attribute!==We||We&&ge.data!==We.data)return!0;$++}return r.attributesNum!==$||r.index!==O}function S(F,W,ee,O){let J={},re=W.attributes,$=0,ye=ee.getAttributes();for(let te in ye)if(ye[te].location>=0){let ge=re[te];ge===void 0&&(te==="instanceMatrix"&&F.instanceMatrix&&(ge=F.instanceMatrix),te==="instanceColor"&&F.instanceColor&&(ge=F.instanceColor));let We={};We.attribute=ge,ge&&ge.data&&(We.data=ge.data),J[te]=We,$++}r.attributes=J,r.attributesNum=$,r.index=O}function A(){let F=r.newAttributes;for(let W=0,ee=F.length;W<ee;W++)F[W]=0}function M(F){v(F,0)}function v(F,W){let ee=r.newAttributes,O=r.enabledAttributes,J=r.attributeDivisors;ee[F]=1,O[F]===0&&(i.enableVertexAttribArray(F),O[F]=1),J[F]!==W&&(i.vertexAttribDivisor(F,W),J[F]=W)}function c(){let F=r.newAttributes,W=r.enabledAttributes;for(let ee=0,O=W.length;ee<O;ee++)W[ee]!==F[ee]&&(i.disableVertexAttribArray(ee),W[ee]=0)}function I(F,W,ee,O,J,re,$){$===!0?i.vertexAttribIPointer(F,W,ee,J,re):i.vertexAttribPointer(F,W,ee,O,J,re)}function y(F,W,ee,O){A();let J=O.attributes,re=ee.getAttributes(),$=W.defaultAttributeValues;for(let ye in re){let te=re[ye];if(te.location>=0){let fe=J[ye];if(fe===void 0&&(ye==="instanceMatrix"&&F.instanceMatrix&&(fe=F.instanceMatrix),ye==="instanceColor"&&F.instanceColor&&(fe=F.instanceColor)),fe!==void 0){let ge=fe.normalized,We=fe.itemSize,Qe=e.get(fe);if(Qe===void 0)continue;let le=Qe.buffer,Fe=Qe.type,xe=Qe.bytesPerElement,je=Fe===i.INT||Fe===i.UNSIGNED_INT||fe.gpuType===Qo;if(fe.isInterleavedBufferAttribute){let Be=fe.data,et=Be.isInterleavedBuffer===!0?Be.stride:Be.itemSize,kt=fe.offset;if(Be.isInstancedInterleavedBuffer||Be.isInstancedBufferAttribute){for(let tt=0;tt<te.locationSize;tt++)v(te.location+tt,Be.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Be.meshPerAttribute*Be.count)}else for(let tt=0;tt<te.locationSize;tt++)M(te.location+tt);i.bindBuffer(i.ARRAY_BUFFER,le);for(let tt=0;tt<te.locationSize;tt++)I(te.location+tt,We/te.locationSize,Fe,ge,et*xe,(kt+We/te.locationSize*tt)*xe,je)}else{if(fe.isInstancedBufferAttribute){for(let Be=0;Be<te.locationSize;Be++)v(te.location+Be,fe.meshPerAttribute);F.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Be=0;Be<te.locationSize;Be++)M(te.location+Be);i.bindBuffer(i.ARRAY_BUFFER,le);for(let Be=0;Be<te.locationSize;Be++)I(te.location+Be,We/te.locationSize,Fe,ge,We*xe,We/te.locationSize*Be*xe,je)}}else if($!==void 0){let ge=$[ye];if(ge!==void 0)switch(ge.length){case 2:i.vertexAttrib2fv(te.location,ge);break;case 3:i.vertexAttrib3fv(te.location,ge);break;case 4:i.vertexAttrib4fv(te.location,ge);break;default:i.vertexAttrib1fv(te.location,ge)}}}}c()}function T(){G();for(let F in n){let W=n[F];for(let ee in W){let O=W[ee];for(let J in O){let re=O[J];for(let $ in re)p(re[$].object),delete re[$];delete O[J]}}delete n[F]}}function E(F){if(n[F.id]===void 0)return;let W=n[F.id];for(let ee in W){let O=W[ee];for(let J in O){let re=O[J];for(let $ in re)p(re[$].object),delete re[$];delete O[J]}}delete n[F.id]}function _(F){for(let W in n){let ee=n[W];for(let O in ee){let J=ee[O];if(J[F.id]===void 0)continue;let re=J[F.id];for(let $ in re)p(re[$].object),delete re[$];delete J[F.id]}}}function R(F){for(let W in n){let ee=n[W],O=F.isInstancedMesh===!0?F.id:0,J=ee[O];if(J!==void 0){for(let re in J){let $=J[re];for(let ye in $)p($[ye].object),delete $[ye];delete J[re]}delete ee[O],Object.keys(ee).length===0&&delete n[W]}}}function G(){D(),a=!0,r!==s&&(r=s,h(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:G,resetDefaultState:D,dispose:T,releaseStatesOfGeometry:E,releaseStatesOfObject:R,releaseStatesOfProgram:_,initAttributes:A,enableAttribute:M,disableUnusedAttributes:c}}function Mg(i,e,t){let n;function s(u){n=u}function r(u,h){i.drawArrays(n,u,h),t.update(h,n,1)}function a(u,h,p){p!==0&&(i.drawArraysInstanced(n,u,h,p),t.update(h,n,p))}function o(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,u,0,h,0,p);let m=0;for(let g=0;g<p;g++)m+=h[g];t.update(m,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Sg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let _=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==ai&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let R=_===ri&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(_!==Ln&&_!==Zn&&!R&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function u(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",p=u(h);p!==h&&(lt("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),v=i.getParameter(i.MAX_VERTEX_ATTRIBS),c=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),I=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),E=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:u,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:m,reversedDepthBuffer:x,maxTextures:g,maxVertexTextures:S,maxTextureSize:A,maxCubemapSize:M,maxAttributes:v,maxVertexUniforms:c,maxVaryings:I,maxFragmentUniforms:y,maxSamples:T,samples:E}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new ei,o=new ft,u={value:null,needsUpdate:!1};this.uniform=u,this.numPlanes=0,this.numIntersection=0,this.init=function(x,m){let g=x.length!==0||m||n!==0||s;return s=m,n=x.length,g},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,m){t=p(x,m,0)},this.setState=function(x,m,g){let S=x.clippingPlanes,A=x.clipIntersection,M=x.clipShadows,v=i.get(x);if(!s||S===null||S.length===0||r&&!M)r?p(null):h();else{let c=r?0:n,I=c*4,y=v.clippingState||null;u.value=y,y=p(S,m,I,g);for(let T=0;T!==I;++T)y[T]=t[T];v.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=c}};function h(){u.value!==t&&(u.value=t,u.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function p(x,m,g,S){let A=x!==null?x.length:0,M=null;if(A!==0){if(M=u.value,S!==!0||M===null){let v=g+A*4,c=m.matrixWorldInverse;o.getNormalMatrix(c),(M===null||M.length<v)&&(M=new Float32Array(v));for(let I=0,y=g;I!==A;++I,y+=4)a.copy(x[I]).applyMatrix4(c,o),a.normal.toArray(M,y),M[y+3]=a.constant}u.value=M,u.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,M}}var _a=class extends Cn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Gr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new mi({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:xn,blending:us});r.uniforms.tEquirect.value=t;let a=new Ht(s,r),o=t.minFilter;return t.minFilter===Pi&&(t.minFilter=An),new er(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},Ef=256,Eg=3,wg=20,Yf=256,Zf=16,Tg=3,Ag=new H,Rg=new dt,or=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new er(1,10,null),this._boxMesh=new Ht(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ag}=r,u=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);t>0&&(p.texture.mipmapsAutoUpdate=!1);let x=u.autoClear,m=u.autoClearColor,g=u.autoClearDepth,S=u.autoClearStencil,A=e.background;u.autoClear=!0,u.autoClearColor=!0,u.autoClearDepth=!0,u.autoClearStencil=!0,A===null&&(e.background=u.getClearColor(Rg));let M=new er(n,s,p);return M.position.copy(o),M.update(u,e),u.autoClear=x,u.autoClearColor=m,u.autoClearDepth=g,u.autoClearStencil=S,e.background=A,t>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Af(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Tf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ef,mf(e))}_fromTexture(e,t){e.mapping===ds||e.mapping===ir?this._setSize(e.image.length===0?Ef:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=wf(e,!1,!1),n=Math.log2(e)-Eg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=wf(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ds||e.mapping===ir?(this._cubemapMaterial===null&&(this._cubemapMaterial=Af()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Tf()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cg(),this._integrationMaterial=Ig());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Zf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let u=o>0?Math.log2(t)+.5*Math.log2(6/(Yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=u,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Pg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function wf(i,e,t){return new _a(i,{minFilter:Pi,generateMipmaps:e,type:ri,colorSpace:Lr,depthBuffer:t})}function va(i,e,t){return new mi({name:i,uniforms:e,vertexShader:bt.cube_vert,fragmentShader:t,side:xn,blending:us,depthTest:!1,depthWrite:!1})}function Cg(){return va("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Yf}u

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
	`)}function Ig(){return va("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Zf}},`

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
	`)}function Pg(){return va("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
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
	`)}function Tf(){return va("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Af(){return va("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(m,g=!1){return m==null?null:g?a(m):r(m)}function r(m){if(m&&m.isTexture){let g=m.mapping;if(g===Jo||g===$o)if(e.has(m)){let S=e.get(m).texture;return o(S,m.mapping)}else{let S=m.image;if(S&&S.height>0){let A=new _a(S.height);return A.fromEquirectangularTexture(i,m),e.set(m,A),m.addEventListener("dispose",h),o(A.texture,m.mapping)}else return null}}return m}function a(m){if(m&&m.isTexture&&m.isPMREMTexture!==!0){let g=m.mapping,S=g===Jo||g===$o,A=g===ds||g===ir;if(S||A){let M=t.get(m),v=M!==void 0?M.texture.pmremVersion:0;if(m.isRenderTargetTexture&&m.pmremVersion!==v)return n===null&&(n=new or(i)),M=S?n.fromEquirectangular(m,M):n.fromCubemap(m,M),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),M.texture;if(M!==void 0)return M.texture;{let c=m.image;return S&&c&&c.height>0||A&&c&&u(c)?(n===null&&(n=new or(i)),M=S?n.fromEquirectangular(m):n.fromCubemap(m),M.texture.pmremVersion=m.pmremVersion,t.set(m,M),m.addEventListener("dispose",p),M.texture):null}}}return m}function o(m,g){return g===Jo?m.mapping=ds:g===$o&&(m.mapping=ir),m}function u(m){let g=0,S=6;for(let A=0;A<S;A++)m[A]!==void 0&&g++;return g===S}function h(m){let g=m.target;g.removeEventListener("dispose",h);let S=e.get(g);S!==void 0&&(e.delete(g),S.dispose())}function p(m){let g=m.target;g.removeEventListener("dispose",p);let S=t.get(g);S!==void 0&&(t.delete(g),S.dispose())}function x(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function Dg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Rr("WebGLRenderer: "+n+" extension not supported."),s}}}function Ng(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(S=>delete s[S]);function o(S){u(S.target)}function u(S){S.index!==null&&e.remove(S.index);for(let M in S.attributes)e.remove(S.attributes[M]);S.removeEventListener("dispose",o),delete s[S.id],a.unregister(S);let A=r.get(S);A&&(e.remove(A),r.delete(S)),n.releaseStatesOfGeometry(S),S.isInstancedBufferGeometry===!0&&delete S._maxInstanceCount,t.memory.geometries--}function h(S,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),t.memory.geometries++),A}function p(S){let A=S.attributes;for(let M in A)e.update(A[M],i.ARRAY_BUFFER)}function x(S){let A=S.index,M=S.attributes.position,v=0;if(M===void 0)return;let c=A!==null?A.array.length:M.array.length/3-1,I=M.count>=65535?zr:Br,y=new I(Math.ceil(c/3)*6,1),T=y.array;if(A!==null){let _=A.array;v=A.version;for(let R=0,G=0;R<c;R+=3){let D=_[R+0],F=_[R+1],W=_[R+2];T[G++]=D,T[G++]=F,T[G++]=F,T[G++]=W,T[G++]=W,T[G++]=D}}else{v=M.version;for(let _=0,R=0;_<c;_+=3){let G=_+0,D=_+1,F=_+2;T[R++]=G,T[R++]=D,T[R++]=D,T[R++]=F,T[R++]=F,T[R++]=G}}y.version=v;let E=r.get(S);E&&e.remove(E),r.set(S,y)}function m(S){let A=r.get(S);if(A){let M=S.index;M!==null&&A.version<M.version&&x(S)}else x(S);return r.get(S)}function g(){for(let S in s){let A=s[S].deref();A!==void 0&&u(A)}}return{get:h,update:p,getWireframeAttribute:m,dispose:g}}function Ug(i,e,t){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function u(x,m){i.drawElements(n,m,r,x*a),t.update(m,n,1)}function h(x,m,g){g!==0&&(i.drawElementsInstanced(n,m,r,x*a,g),t.update(m,n,g))}function p(x,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,x,0,g);let A=0;for(let M=0;M<g;M++)A+=m[M];t.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=u,this.renderInstances=h,this.renderMultiDraw=p}function Fg(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ht("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Og(i,e,t){let n=new WeakMap,s=new Jt;function r(a,o,u){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=p!==void 0?p.length:0,m=n.get(o);if(m===void 0||m.count!==x){let G=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",G)};m!==void 0&&m.texture.dispose();let g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],c=o.morphAttributes.color||[],I=0;g===!0&&(I=1),S===!0&&(I=2),A===!0&&(I=3);let y=o.attributes.position.count*I,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let E=new Float32Array(y*T*4*x),_=new Ur(E,y,T,x);_.type=Zn,_.needsUpdate=!0;let R=I*4;for(let D=0;D<x;D++){let F=M[D],W=v[D],ee=c[D],O=y*T*4*D;for(let J=0;J<F.count;J++){let re=J*R;g===!0&&(s.fromBufferAttribute(F,J),E[O+re+0]=s.x,E[O+re+1]=s.y,E[O+re+2]=s.z,E[O+re+3]=0),S===!0&&(s.fromBufferAttribute(W,J),E[O+re+4]=s.x,E[O+re+5]=s.y,E[O+re+6]=s.z,E[O+re+7]=0),A===!0&&(s.fromBufferAttribute(ee,J),E[O+re+8]=s.x,E[O+re+9]=s.y,E[O+re+10]=s.z,E[O+re+11]=ee.itemSize===4?s.w:1)}}m={count:x,texture:_,size:new Ne(y,T)},n.set(o,m),o.addEventListener("dispose",G)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)u.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let A=0;A<h.length;A++)g+=h[A];let S=o.morphTargetsRelative?1:1-g;u.getUniforms().setValue(i,"morphTargetBaseInfluence",S),u.getUniforms().setValue(i,"morphTargetInfluences",h)}u.getUniforms().setValue(i,"morphTargetsTexture",m.texture,t),u.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:r}}function Bg(i,e,t,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,x=h.geometry,m=e.get(h,x);if(r.get(m)!==p&&(e.update(m),r.set(m,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",u)===!1&&h.addEventListener("dispose",u),r.get(h)!==p&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let g=h.skeleton;r.get(g)!==p&&(g.update(),r.set(g,p))}return m}function o(){r=new WeakMap}function u(h){let p=h.target;p.removeEventListener("dispose",u),n.releaseStatesOfObject(p),t.remove(p.instanceMatrix),p.instanceColor!==null&&t.remove(p.instanceColor)}return{update:a,dispose:o}}var zg={[qc]:"LINEAR_TONE_MAPPING",[Yc]:"REINHARD_TONE_MAPPING",[Zc]:"CINEON_TONE_MAPPING",[oa]:"ACES_FILMIC_TONE_MAPPING",[$c]:"AGX_TONE_MAPPING",[Kc]:"NEUTRAL_TONE_MAPPING",[Jc]:"CUSTOM_TONE_MAPPING"};function kg(i,e,t,n,s,r){let a=new Cn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,u=null,h=null,p=new mn;p.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new zt([0,2,0,0,2,0],2));let x=new No({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),m=new Ht(p,x),g=new aa(-1,1,1,-1,0,1),S=null,A=null,M=!1,v,c=null,I=[],y=!1;this.setSize=function(T,E){a.setSize(T,E),o!==null&&o.setSize(T,E),u!==null&&u.setSize(T,E);for(let _=0;_<I.length;_++){let R=I[_];R.setSize&&R.setSize(T,E)}},this.setEffects=function(T){I=T,y=I.length>0&&I[0].isRenderPass===!0;let E=a.width,_=a.height;I.length>0&&o===null&&(o=new Cn(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}),u=new Cn(E,_,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&I.some(G=>G.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&h===null&&(h=new Ii(E,_),r===!0&&(h.format=Li,h.type=ps)),a.dispose(),a.depthTexture=R?h:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let G=0;G<I.length;G++){let D=I[G];D.setSize&&D.setSize(E,_),R&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(T,E){if(M||T.toneMapping===gi&&I.length===0)return!1;if(c=E,E!==null){let _=E.width,R=E.height;(a.width!==_||a.height!==R)&&this.setSize(_,R)}return y===!1&&T.setRenderTarget(a),v=T.toneMapping,T.toneMapping=gi,!0},this.hasRenderPass=function(){return y},this.end=function(T,E){T.toneMapping=v,M=!0;let _=a,R=o;for(let G=0;G<I.length;G++){let D=I[G];D.enabled!==!1&&(D.render(T,R,_,E),D.needsSwap!==!1&&(_=R,R=R===o?u:o))}if(S!==T.outputColorSpace||A!==T.toneMapping){S=T.outputColorSpace,A=T.toneMapping,x.defines={},Rt.getTransfer(S)===Bt&&(x.defines.SRGB_TRANSFER="");let G=zg[A];G&&(x.defines[G]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=_.texture,T.setRenderTarget(c),T.render(m,g),c=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),u!==null&&u.dispose(),p.dispose(),x.dispose()}}var Jf=new Rn,$f=new Ii(1,1),Kf=new Vr(1),Qf=new Ur,jf=new wo,ed=new Gr,Rf=[],Cf=[],If=new Float32Array(16),Pf=new Float32Array(9),Lf=new Float32Array(4);function lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rf[s];if(r===void 0&&(r=new Float32Array(s),Rf[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function on(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ln(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Bl(i,e){let t=Cf[e];t===void 0&&(t=new Int32Array(e),Cf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2fv(this.addr,e),ln(t,e)}}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;i.uniform3fv(this.addr,e),ln(t,e)}}function Wg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4fv(this.addr,e),ln(t,e)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Lf.set(n),i.uniformMatrix2fv(this.addr,!1,Lf),ln(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;Pf.set(n),i.uniformMatrix3fv(this.addr,!1,Pf),ln(t,n)}}function Yg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(on(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,n))return;If.set(n),i.uniformMatrix4fv(this.addr,!1,If),ln(t,n)}}function Zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2iv(this.addr,e),ln(t,e)}}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3iv(this.addr,e),ln(t,e)}}function Kg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4iv(this.addr,e),ln(t,e)}}function Qg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;i.uniform2uiv(this.addr,e),ln(t,e)}}function ex(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;i.uniform3uiv(this.addr,e),ln(t,e)}}function tx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;i.uniform4uiv(this.addr,e),ln(t,e)}}function zl(i){return i.version===0&&(i.compareFunction=oh,i.needsUpdate=!0),i}function nx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=zl($f):r=Jf,t.setTexture2D(e||r,s)}function ix(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jf,s)}function sx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=zl(Kf):r=ed,t.setTextureCube(e||r,s)}function rx(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Qf,s)}function ax(i){switch(i){case 5126:return Gg;case 35664:return Hg;case 35665:return Vg;case 35666:return Wg;case 35674:return Xg;case 35675:return qg;case 35676:return Yg;case 5124:case 35670:return Zg;case 35667:case 35671:return Jg;case 35668:case 35672:return $g;case 35669:case 35673:return Kg;case 5125:return Qg;case 36294:return jg;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return nx;case 35679:case 36299:case 36307:return ix;case 35680:case 36300:case 36308:case 36293:return sx;case 36289:case 36303:case 36311:case 36292:return rx}}function ox(i,e){i.uniform1fv(this.addr,e)}function lx(i,e){let t=lr(e,this.size,2);i.uniform2fv(this.addr,t)}function cx(i,e){let t=lr(e,this.size,3);i.uniform3fv(this.addr,t)}function hx(i,e){let t=lr(e,this.size,4);i.uniform4fv(this.addr,t)}function ux(i,e){let t=lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fx(i,e){let t=lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dx(i,e){let t=lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function px(i,e){i.uniform1iv(this.addr,e)}function mx(i,e){i.uniform2iv(this.addr,e)}function gx(i,e){i.uniform3iv(this.addr,e)}function xx(i,e){i.uniform4iv(this.addr,e)}function _x(i,e){i.uniform1uiv(this.addr,e)}function vx(i,e){i.uniform2uiv(this.addr,e)}function yx(i,e){i.uniform3uiv(this.addr,e)}function Mx(i,e){i.uniform4uiv(this.addr,e)}function Sx(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=zl($f):a=Jf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function bx(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||jf,r[a])}function Ex(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=zl(Kf):a=ed;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wx(i,e,t){let n=this.cache,s=e.length,r=Bl(t,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Qf,r[a])}function Tx(i){switch(i){case 5126:return ox;case 35664:return lx;case 35665:return cx;case 35666:return hx;case 35674:return ux;case 35675:return fx;case 35676:return dx;case 5124:case 35670:return px;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return xx;case 5125:return _x;case 36294:return vx;case 36295:return yx;case 36296:return Mx;case 35678:case 36198:case 36298:case 36306:case 35682:return Sx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Ex;case 36289:case 36303:case 36311:case 36292:return wx}}var _h=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ax(t.type)}},vh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}},yh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},gh=/(\w+)(\])?(\[|\.)?/g;function Df(i,e){i.seq.push(e),i.map[e.id]=e}function Ax(i,e,t){let n=i.name,s=n.length;for(gh.lastIndex=0;;){let r=gh.exec(n),a=gh.lastIndex,o=r[1],u=r[2]==="]",h=r[3];if(u&&(o=o|0),h===void 0||h==="["&&a+2===s){Df(t,h===void 0?new _h(o,i,e):new vh(o,i,e));break}else{let x=t.map[o];x===void 0&&(x=new yh(o),Df(t,x)),t=x}}}var ar=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),u=e.getUniformLocation(t,o.name);Ax(o,u,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],u=n[o.id];u.needsUpdate!==!1&&o.setValue(e,u.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Nf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Rx=37297,Cx=0;function Ix(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Uf=new ft;function Px(i){Rt._getMatrix(Uf,Rt.workingColorSpace,i);let e=`mat3( ${Uf.elements.map(t=>t.toFixed(4))} )`;switch(Rt.getTransfer(i)){case Dr:return[e,"LinearTransferOETF"];case Bt:return[e,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ff(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ix(i.getShaderSource(e),o)}else return r}function Lx(i,e){let t=Px(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Dx={[qc]:"Linear",[Yc]:"Reinhard",[Zc]:"Cineon",[oa]:"ACESFilmic",[$c]:"AgX",[Kc]:"Neutral",[Jc]:"Custom"};function Nx(i,e){let t=Dx[e];return t===void 0?(lt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Fl=new H;function Ux(){Rt.getLuminanceCoefficients(Fl);let i=Fl.x.toFixed(4),e=Fl.y.toFixed(4),t=Fl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Fx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function Ox(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Bx(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function xa(i){return i!==""}function Of(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Bf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var zx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mh(i){return i.replace(zx,kx)}function kx(i,e){let t=bt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Mh(t)}var Gx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function zf(i){return i.replace(Gx,Hx)}function Hx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function kf(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var Vx={[hs]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function Wx(i){return Vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Xx={[ir]:"ENVMAP_MODE_REFRACTION"};function qx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Xx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Yx={[Zo]:"ENVMAP_BLENDING_MULTIPLY",[Qu]:"ENVMAP_BLENDING_MIX",[ju]:"ENVMAP_BLENDING_ADD"};function Zx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Yx[i.combine]||"ENVMAP_BLENDING_NONE"}function Jx(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,u=Wx(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=qx(t),x=Zx(t),m=Fx(t),g=Ox(r),S=s.createProgram(),A,M,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),A.length>0&&(A+=`
`),M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(xa).join(`
`),M.length>0&&(M+=`
`)):(A=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),M=[kf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+p:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+u:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gi?"#define TONE_MAPPING":"",t.toneMapping!==gi?bt.tonemapping_pars_fragment:"",t.toneMapping!==gi?Nx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,Lx("linearToOutputTexel",t.outputColorSpace),Ux(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(xa).join(`
`)),a=Mh(a),a=Of(a,t),a=Bf(a,t),o=Mh(o),o=Of(o,t),o=Bf(o,t),a=zf(a),o=zf(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,A=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,M=["#define varying in",t.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let c=v+A+a,I=v+M+o,y=Nf(s,s.VERTEX_SHADER,c),T=Nf(s,s.FRAGMENT_SHADER,I);s.attachShader(S,y),s.attachShader(S,T),t.index0AttributeName!==void 0?s.bindAttribLocation(S,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(S,0,"position"),s.linkProgram(S);function E(D){if(i.debug.checkShaderErrors){let F=s.getProgramInfoLog(S)||"",W=s.getShaderInfoLog(y)||"",ee=s.getShaderInfoLog(T)||"",O=F.trim(),J=W.trim(),re=ee.trim(),$=!0,ye=!0;if(s.getProgramParameter(S,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,S,y,T);else{let te=Ff(s,y,"vertex"),fe=Ff(s,T,"fragment");ht("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(S,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+O+`
`+te+`
`+fe)}else O!==""?lt("WebGLProgram: Program Info Log:",O):(J===""||re==="")&&(ye=!1);ye&&(D.diagnostics={runnable:$,programLog:O,vertexShader:{log:J,prefix:A},fragmentShader:{log:re,prefix:M}})}s.deleteShader(y),s.deleteShader(T),_=new ar(s,S),R=Bx(s,S)}let _;this.getUniforms=function(){return _===void 0&&E(this),_};let R;this.getAttributes=function(){return R===void 0&&E(this),R};let G=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return G===!1&&(G=s.getProgramParameter(S,Rx)),G},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(S),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Cx++,this.cacheKey=e,this.usedTimes=1,this.program=S,this.vertexShader=y,this.fragmentShader=T,this}var $x=0,Sh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new bh(e),t.set(e,n)),n}},bh=class{constructor(e){this.id=$x++,this.code=e,this.usedTimes=0}};function Kx(i){return i===Ji||i===da||i===pa}function Qx(i,e,t,n,s,r){let a=new Fr,o=new Sh,u=new Set,h=[],p=new Map,x=n.logarithmicDepthBuffer,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return u.add(_),_===0?"uv":`uv${_}`}function S(_,R,G,D,F,W){let ee=D.fog,O=F.geometry,J=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?D.environment:null,re=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,$=e.get(_.envMap||J,re),ye=m[_.type],te=n.precision;_.precision!==null&&(te=n.getMaxPrecision(_.precision),te!==_.precision&&lt("WebGLProgram.getParameters:",_.precision,"not supported, using",te,"instead."));let fe=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,ge=fe!==void 0?fe.length:0,We=0;O.morphAttributes.position!==void 0&&(We=1),O.morphAttributes.normal!==void 0&&(We=2),O.morphAttributes.color!==void 0&&(We=3);let Qe,le,Fe,xe;if(ye){let Oe=_i[ye];Qe=Oe.vertexShader,le=Oe.fragmentShader}else{Qe=_.vertexShader,le=_.fragmentShader;let Oe=o.getVertexShaderStage(_),Dt=o.getFragmentShaderStage(_);o.update(_,Oe,Dt),Fe=Oe.id,xe=Dt.id}let je=i.getRenderTarget(),Be=i.state.buffers.depth.getReversed(),et=F.isInstancedMesh===!0,kt=F.isBatchedMesh===!0,tt=!!_.map,Mt=!!_.matcap,Et=!!$,pe=Et&&$.isPMREMTexture===!0,Le=!!_.aoMap,Ie=!!_.lightMap,Ee=!!_.bumpMap&&_.wireframe===!1,ve=!!_.normalMap,it=!!_.displacementMap,ae=!!_.emissiveMap,gt=!!_.metalnessMap,xt=!!_.roughnessMap,Ct=_.anisotropy>0,z=_.clearcoat>0,Yt=_.diffuseRoughness>0,yt=_.dispersion>0,pt=_.retroreflectivity>0,we=_.iridescence>0,Xt=_.sheen>0,Je=_.transmission>0,nt=Ct&&!!_.anisotropyMap,P=z&&!!_.clearcoatMap,b=z&&!!_.clearcoatNormalMap,q=z&&!!_.clearcoatRoughnessMap,Me=Yt&&!!_.diffuseRoughnessMap,ue=we&&!!_.iridescenceMap,Te=we&&!!_.iridescenceThicknessMap,_e=Xt&&!!_.sheenColorMap,j=Xt&&!!_.sheenRoughnessMap,he=!!_.specularMap,Se=!!_.specularColorMap,N=!!_.specularIntensityMap,ce=Je&&!!_.transmissionMap,ne=Je&&!!_.thicknessMap,me=!!_.gradientMap,be=!!_.alphaMap,Re=_.alphaTest>0,Ze=!!_.alphaHash,mt=!!_.extensions,de=gi;_.toneMapped&&(je===null||je.isXRRenderTarget===!0)&&(de=i.toneMapping);let $e=pe?$.isCompressedCubeTexture?$.image[0].mipmaps:$.mipmaps:null,st={shaderID:ye,shaderType:_.type,shaderName:_.name,vertexShader:Qe,fragmentShader:le,defines:_.defines,customVertexShaderID:Fe,customFragmentShaderID:xe,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:te,batching:kt,batchingColor:kt&&F._colorsTexture!==null,instancing:et,instancingColor:et&&F.instanceColor!==null,instancingMorph:et&&F.morphTexture!==null,outputColorSpace:je===null?i.outputColorSpace:je.isXRRenderTarget===!0?je.texture.colorSpace:Rt.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:tt,matcap:Mt,envMap:Et,envMapMode:Et&&$.mapping,envMapPMREM:pe,envMapMaxLod:pe?$e.length-1:null,envMapSize:pe?$e[0].width:null,aoMap:Le,lightMap:Ie,bumpMap:Ee,normalMap:ve,displacementMap:it,emissiveMap:ae,normalMapObjectSpace:ve&&_.normalMapType===nf,normalMapTangentSpace:ve&&_.normalMapType===ma,packedNormalMap:ve&&_.normalMapType===ma&&Kx(_.normalMap.format),metalnessMap:gt,roughnessMap:xt,anisotropy:Ct,anisotropyMap:nt,clearcoat:z,clearcoatMap:P,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Yt,diffuseRoughnessMap:Me,dispersion:yt,retroreflection:pt,iridescence:we,iridescenceMap:ue,iridescenceThicknessMap:Te,sheen:Xt,sheenColorMap:_e,sheenRoughnessMap:j,specularMap:he,specularColorMap:Se,specularIntensityMap:N,transmission:Je,transmissionMap:ce,thicknessMap:ne,gradientMap:me,opaque:_.transparent===!1&&_.blending===nr&&_.alphaToCoverage===!1,alphaMap:be,alphaTest:Re,alphaHash:Ze,combine:_.combine,mapUv:tt&&g(_.map.channel),aoMapUv:Le&&g(_.aoMap.channel),lightMapUv:Ie&&g(_.lightMap.channel),bumpMapUv:Ee&&g(_.bumpMap.channel),normalMapUv:ve&&g(_.normalMap.channel),displacementMapUv:it&&g(_.displacementMap.channel),emissiveMapUv:ae&&g(_.emissiveMap.channel),metalnessMapUv:gt&&g(_.metalnessMap.channel),roughnessMapUv:xt&&g(_.roughnessMap.channel),anisotropyMapUv:nt&&g(_.anisotropyMap.channel),clearcoatMapUv:P&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:b&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&g(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&g(_.diffuseRoughnessMap.channel),iridescenceMapUv:ue&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Te&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&g(_.sheenRoughnessMap.channel),specularMapUv:he&&g(_.specularMap.channel),specularColorMapUv:Se&&g(_.specularColorMap.channel),specularIntensityMapUv:N&&g(_.specularIntensityMap.channel),transmissionMapUv:ce&&g(_.transmissionMap.channel),thicknessMapUv:ne&&g(_.thicknessMap.channel),alphaMapUv:be&&g(_.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(ve||Ct),vertexNormals:!!O.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!O.attributes.uv&&(tt||be),fog:!!ee,useFog:_.fog===!0,fogExp2:!!ee&&ee.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||O.attributes.normal===void 0&&ve===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Be,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:ge,morphTextureStride:We,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:W.filter(Oe=>Oe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&G.length>0,shadowMapType:i.shadowMap.type,toneMapping:de,decodeVideoTexture:tt&&_.map.isVideoTexture===!0&&Rt.getTransfer(_.map.colorSpace)===Bt,decodeVideoTextureEmissive:ae&&_.emissiveMap.isVideoTexture===!0&&Rt.getTransfer(_.emissiveMap.colorSpace)===Bt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Pn,flipSided:_.side===xn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:mt&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(mt&&_.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return st.vertexUv1s=u.has(1),st.vertexUv2s=u.has(2),st.vertexUv3s=u.has(3),u.clear(),st}function A(_){let R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(let G in _.defines)R.push(G),R.push(_.defines[G]);return _.isRawShaderMaterial===!1&&(M(R,_),v(R,_),R.push(i.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function M(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapPMREM),_.push(R.envMapMaxLod),_.push(R.envMapSize),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.diffuseRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.numLightProbeGrids),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function v(_,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function c(_){let R=m[_.type],G;if(R){let D=_i[R];G=Mf.clone(D.uniforms)}else G=_.uniforms;return G}function I(_,R){let G=p.get(R);return G!==void 0?++G.usedTimes:(G=new Jx(i,R,_,s),h.push(G),p.set(R,G)),G}function y(_){if(--_.usedTimes===0){let R=h.indexOf(_);h[R]=h[h.length-1],h.pop(),p.delete(_.cacheKey),_.destroy()}}function T(_){o.remove(_)}function E(){o.dispose()}return{getParameters:S,getProgramCacheKey:A,getUniforms:c,acquireProgram:I,releaseProgram:y,releaseShaderCache:T,programs:h,dispose:E}}function jx(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,u){i.get(a)[o]=u}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function e_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gf(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hf(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(m){let g=0;return m.isInstancedMesh&&(g+=2),m.isSkinnedMesh&&(g+=1),g}function o(m,g,S,A,M,v){let c=i[e];return c===void 0?(c={id:m.id,object:m,geometry:g,material:S,materialVariant:a(m),groupOrder:A,renderOrder:m.renderOrder,z:M,group:v},i[e]=c):(c.id=m.id,c.object=m,c.geometry=g,c.material=S,c.materialVariant=a(m),c.groupOrder=A,c.renderOrder=m.renderOrder,c.z=M,c.group=v),e++,c}function u(m,g,S,A,M,v,c){c.reversedDepth===!0&&(M=-M);let I=o(m,g,S,A,M,v);S.transmission>0?n.push(I):S.transparent===!0?s.push(I):t.push(I)}function h(m,g,S,A,M,v){let c=o(m,g,S,A,M,v);S.transmission>0?n.unshift(c):S.transparent===!0?s.unshift(c):t.unshift(c)}function p(m,g){t.length>1&&t.sort(m||e_),n.length>1&&n.sort(g||Gf),s.length>1&&s.sort(g||Gf)}function x(){for(let m=e,g=i.length;m<g;m++){let S=i[m];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:u,unshift:h,finish:x,sort:p}}function t_(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Hf,i.set(n,[a])):s>=r.length?(a=new Hf,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function n_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new H,color:new dt};break;case"SpotLight":t={position:new H,direction:new H,color:new dt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new dt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new dt,groundColor:new dt};break;case"RectAreaLight":t={color:new dt,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function i_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var s_=0;function r_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function a_(i){let e=new n_,t=i_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new H);let s=new H,r=new Ot,a=new Ot;function o(h){let p=0,x=0,m=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let g=0,S=0,A=0,M=0,v=0,c=0,I=0,y=0,T=0,E=0,_=0,R=0,G=0,D=0;h.sort(r_);for(let W=0,ee=h.length;W<ee;W++){let O=h[W],J=O.color,re=O.intensity,$=O.distance,ye=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===Ji?ye=O.shadow.map.texture:ye=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)p+=J.r*re,x+=J.g*re,m+=J.b*re;else if(O.isLightProbe){for(let te=0;te<9;te++)n.probe[te].addScaledVector(O.sh.coefficients[te],re);D++}else if(O.isSunLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let fe=O.shadow,ge=t.get(O);ge.shadowIntensity=fe.intensity,ge.shadowBias=fe.bias,ge.shadowNormalBias=fe.normalBias,ge.shadowRadius=fe.radius,ge.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),n.sunShadow[S]=ge,n.sunShadowMap[S]=ye;let We=fe.getViewportCount();for(let Qe=0;Qe<We;Qe++)n.sunShadowMatrix[A+Qe]=fe.getMatrix(Qe),n.sunShadowCascade[A+Qe]=fe._cascadeData[Qe];A+=We,S++}n.sun[g]=te,g++}else if(O.isDirectionalLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let fe=O.shadow,ge=t.get(O);ge.shadowIntensity=fe.intensity,ge.shadowBias=fe.bias,ge.shadowNormalBias=fe.normalBias,ge.shadowRadius=fe.radius,ge.shadowMapSize=fe.mapSize,n.directionalShadow[M]=ge,n.directionalShadowMap[M]=ye,n.directionalShadowMatrix[M]=O.shadow.matrix,T++}n.directional[M]=te,M++}else if(O.isSpotLight){let te=e.get(O);te.position.setFromMatrixPosition(O.matrixWorld),te.color.copy(J).multiplyScalar(re),te.distance=$,te.coneCos=Math.cos(O.angle),te.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),te.decay=O.decay,n.spot[c]=te;let fe=O.shadow;if(O.map&&(n.spotLightMap[R]=O.map,R++,fe.updateMatrices(O),O.castShadow&&G++),n.spotLightMatrix[c]=fe.matrix,O.castShadow){let ge=t.get(O);ge.shadowIntensity=fe.intensity,ge.shadowBias=fe.bias,ge.shadowNormalBias=fe.normalBias,ge.shadowRadius=fe.radius,ge.shadowMapSize=fe.mapSize,n.spotShadow[c]=ge,n.spotShadowMap[c]=ye,_++}c++}else if(O.isRectAreaLight){let te=e.get(O);te.color.copy(J).multiplyScalar(re),te.halfWidth.set(O.width*.5,0,0),te.halfHeight.set(0,O.height*.5,0),n.rectArea[I]=te,I++}else if(O.isPointLight){let te=e.get(O);if(te.color.copy(O.color).multiplyScalar(O.intensity),te.distance=O.distance,te.decay=O.decay,O.castShadow){let fe=O.shadow,ge=t.get(O);ge.shadowIntensity=fe.intensity,ge.shadowBias=fe.bias,ge.shadowNormalBias=fe.normalBias,ge.shadowRadius=fe.radius,ge.shadowMapSize=fe.mapSize,ge.shadowCameraNear=fe.camera.near,ge.shadowCameraFar=fe.camera.far,n.pointShadow[v]=ge,n.pointShadowMap[v]=ye,n.pointShadowMatrix[v]=O.shadow.matrix,E++}n.point[v]=te,v++}else if(O.isHemisphereLight){let te=e.get(O);te.skyColor.copy(O.color).multiplyScalar(re),te.groundColor.copy(O.groundColor).multiplyScalar(re),n.hemi[y]=te,y++}}I>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=x,n.ambient[2]=m;let F=n.hash;(F.sunLength!==g||F.directionalLength!==M||F.pointLength!==v||F.spotLength!==c||F.rectAreaLength!==I||F.hemiLength!==y||F.numSunShadows!==S||F.numDirectionalShadows!==T||F.numPointShadows!==E||F.numSpotShadows!==_||F.numSpotMaps!==R||F.numLightProbes!==D)&&(n.sun.length=g,n.directional.length=M,n.spot.length=c,n.rectArea.length=I,n.point.length=v,n.hemi.length=y,n.sunShadow.length=S,n.sunShadowMap.length=S,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=E,n.pointShadowMap.length=E,n.pointShadowMatrix.length=E,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+R-G,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=G,n.numLightProbes=D,F.sunLength=g,F.directionalLength=M,F.pointLength=v,F.spotLength=c,F.rectAreaLength=I,F.hemiLength=y,F.numSunShadows=S,F.numDirectionalShadows=T,F.numPointShadows=E,F.numSpotShadows=_,F.numSpotMaps=R,F.numLightProbes=D,n.version=s_++)}function u(h,p){let x=0,m=0,g=0,S=0,A=0,M=0,v=p.matrixWorldInverse;for(let c=0,I=h.length;c<I;c++){let y=h[c];if(y.isSunLight){let T=n.sun[x];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(v),x++}else if(y.isDirectionalLight){let T=n.directional[m];T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),m++}else if(y.isSpotLight){let T=n.spot[S];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(v),T.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(v),S++}else if(y.isRectAreaLight){let T=n.rectArea[A];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(v),a.identity(),r.copy(y.matrixWorld),r.premultiply(v),a.extractRotation(r),T.halfWidth.set(y.width*.5,0,0),T.halfHeight.set(0,y.height*.5,0),T.halfWidth.applyMatrix4(a),T.halfHeight.applyMatrix4(a),A++}else if(y.isPointLight){let T=n.point[g];T.position.setFromMatrixPosition(y.matrixWorld),T.position.applyMatrix4(v),g++}else if(y.isHemisphereLight){let T=n.hemi[M];T.direction.setFromMatrixPosition(y.matrixWorld),T.direction.transformDirection(v),M++}}}return{setup:o,setupView:u,state:n}}function Vf(i){let e=new a_(i),t=[],n=[],s=[];function r(x){p.camera=x,t.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):t.push(x)}function o(x){n.push(x)}function u(){e.setup(t),s.sort((x,m)=>x.priority-m.priority||x.id-m.id)}function h(x){e.setupView(t,x)}let p={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:u,setupLightsView:h,pushLight:a,pushShadow:o}}function o_(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Vf(i),e.set(s,[o])):r>=a.length?(o=new Vf(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,c_=`uniform sampler2D shadow_pass;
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
}`,h_=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],u_=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Wf=new Ot,ga=new H,xh=new H;function f_(i,e,t){let n=new Wi,s=new Ne,r=new Ne,a=new Jt,o=new Uo,u=new Fo,h={},p=t.maxTextureSize,x={[Zi]:xn,[xn]:Zi,[Pn]:Pn},m=new mi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:l_,fragmentShader:c_}),g=m.clone();g.defines.HORIZONTAL_PASS=1;let S=new mn;S.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ht(S,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let v=this.type;this.render=function(E,_,R){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||E.length===0)return;this.type===Du&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);let G=i.getRenderTarget(),D=i.getActiveCubeFace(),F=i.getActiveMipmapLevel(),W=i.state;W.setBlending(us),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let ee=v!==this.type;ee&&_.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(J=>J.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,J=E.length;O<J;O++){let re=E[O],$=re.shadow;if($===void 0){lt("WebGLShadowMap:",re,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;s.copy($.mapSize);let ye=$.getFrameExtents();s.multiply(ye),r.copy($.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/ye.x),s.x=r.x*ye.x,$.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/ye.y),s.y=r.y*ye.y,$.mapSize.y=r.y));let te=i.state.buffers.depth.getReversed();if($.camera._reversedDepth=te,$.map===null||ee===!0){if($.map!==null&&($.map.depthTexture!==null&&($.map.depthTexture.dispose(),$.map.depthTexture=null),$.map.dispose()),this.type===tr){if(re.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}$.map=new Cn(s.x,s.y,{format:Ji,type:ri,minFilter:An,magFilter:An,generateMipmaps:!1}),$.map.texture.name=re.name+".shadowMap",$.map.depthTexture=new Ii(s.x,s.y,Zn),$.map.depthTexture.name=re.name+".shadowMapDepth",$.map.depthTexture.format=Ri,$.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=un,$.map.depthTexture.magFilter=un}else re.isPointLight?($.map=new _a(s.x),$.map.depthTexture=new Vr(s.x,si)):($.map=new Cn(s.x,s.y),$.map.depthTexture=new Ii(s.x,s.y,si)),$.map.depthTexture.name=re.name+".shadowMap",$.map.depthTexture.format=Ri,this.type===hs?($.map.depthTexture.compareFunction=te?ah:rh,$.map.depthTexture.minFilter=An,$.map.depthTexture.magFilter=An):($.map.depthTexture.compareFunction=null,$.map.depthTexture.minFilter=un,$.map.depthTexture.magFilter=un);$.camera.updateProjectionMatrix()}$.map.isWebGLCubeRenderTarget!==!0&&($.map.width!==s.x||$.map.height!==s.y)&&$.map.setSize(s.x,s.y);let fe=$.map.isWebGLCubeRenderTarget?6:$.getViewportCount();re.isPointLight!==!0&&$.updateMatrices(re,R);let ge=($.camera.layers.mask&4294967294)!==0?$.camera.layers:R.layers;for(let We=0;We<fe;We++){let Qe=$.getCamera(We);if(re.isPointLight){let le=$.camera,Fe=$.matrix,xe=re.distance||le.far;xe!==le.far&&(le.far=xe,le.updateProjectionMatrix()),ga.setFromMatrixPosition(re.matrixWorld),le.position.copy(ga),xh.copy(le.position),xh.add(h_[We]),le.up.copy(u_[We]),le.lookAt(xh),le.updateMatrixWorld(),Fe.makeTranslation(-ga.x,-ga.y,-ga.z),Wf.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),$._frustum.setFromProjectionMatrix(Wf,le.coordinateSystem,le.reversedDepth)}if($.map.isWebGLCubeRenderTarget)i.setRenderTarget($.map,We),i.clear();else{We===0&&(i.setRenderTarget($.map),i.clear());let le=$.getViewport(We);a.set(r.x*le.x,r.y*le.y,r.x*le.z,r.y*le.w),W.viewport(a)}n=$.getFrustum(We),y(_,R,Qe,re,ge,this.type)}$.isPointLightShadow!==!0&&this.type===tr&&c($,R),$.needsUpdate=!1}v=this.type,M.needsUpdate=!1,i.setRenderTarget(G,D,F)};function c(E,_){let R=e.update(A);m.defines.VSM_SAMPLES!==E.blurSamples&&(m.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,m.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null?E.mapPass=new Cn(s.x,s.y,{format:Ji,type:ri}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),m.uniforms.shadow_pass.value=E.map.depthTexture,m.uniforms.resolution.value.set(E.map.width,E.map.height),m.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(_,null,R,m,A,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value.set(E.map.width,E.map.height),g.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(_,null,R,g,A,null)}function I(E,_,R,G){let D=null,F=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(F!==void 0)D=F;else if(D=R.isPointLight===!0?u:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let W=D.uuid,ee=_.uuid,O=h[W];O===void 0&&(O={},h[W]=O);let J=O[ee];J===void 0&&(J=D.clone(),O[ee]=J,_.addEventListener("dispose",T)),D=J}if(D.visible=_.visible,D.wireframe=_.wireframe,G===tr?D.side=_.shadowSide!==null?_.shadowSide:_.side:D.side=_.shadowSide!==null?_.shadowSide:x[_.side],D.alphaMap=_.alphaMap,D.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,D.map=_.map,D.clipShadows=_.clipShadows,D.clippingPlanes=_.clippingPlanes,D.clipIntersection=_.clipIntersection,D.displacementMap=_.displacementMap,D.displacementScale=_.displacementScale,D.displacementBias=_.displacementBias,D.wireframeLinewidth=_.wireframeLinewidth,D.linewidth=_.linewidth,R.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let W=i.properties.get(D);W.light=R}return D}function y(E,_,R,G,D,F){if(E.visible===!1)return;if(E.layers.test(D)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&F===tr)&&(!E.frustumCulled||E.intersectsFrustum(n))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let O=e.update(E),J=E.material;if(Array.isArray(J)){let re=O.groups;for(let $=0,ye=re.length;$<ye;$++){let te=re[$],fe=J[te.materialIndex];if(fe&&fe.visible){let ge=I(E,fe,G,F);E.onBeforeShadow(i,E,_,R,O,ge,te),i.renderBufferDirect(R,null,O,ge,E,te),E.onAfterShadow(i,E,_,R,O,ge,te)}}}else if(J.visible){let re=I(E,J,G,F);E.onBeforeShadow(i,E,_,R,O,re,null),i.renderBufferDirect(R,null,O,re,E,null),E.onAfterShadow(i,E,_,R,O,re,null)}}let ee=E.children;for(let O=0,J=ee.length;O<J;O++)y(ee[O],_,R,G,D,F)}function T(E){E.target.removeEventListener("dispose",T);for(let R in h){let G=h[R],D=E.target.uuid;D in G&&(G[D].dispose(),delete G[D])}}}function d_(i,e){function t(){let N=!1,ce=new Jt,ne=null,me=new Jt(0,0,0,0);return{setMask:function(be){ne!==be&&!N&&(i.colorMask(be,be,be,be),ne=be)},setLocked:function(be){N=be},setClear:function(be,Re,Ze,mt,de){de===!0&&(be*=mt,Re*=mt,Ze*=mt),ce.set(be,Re,Ze,mt),me.equals(ce)===!1&&(i.clearColor(be,Re,Ze,mt),me.copy(ce))},reset:function(){N=!1,ne=null,me.set(-1,0,0,0)}}}function n(){let N=!1,ce=!1,ne=null,me=null,be=null;return{setReversed:function(Re){if(ce!==Re){let Ze=e.get("EXT_clip_control");Re?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT),ce=Re;let mt=be;be=null,this.setClear(mt)}},getReversed:function(){return ce},setTest:function(Re){Re?Be(i.DEPTH_TEST):et(i.DEPTH_TEST)},setMask:function(Re){ne!==Re&&!N&&(i.depthMask(Re),ne=Re)},setFunc:function(Re){if(ce&&(Re=pf[Re]),me!==Re){switch(Re){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case xo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case vo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}me=Re}},setLocked:function(Re){N=Re},setClear:function(Re){be!==Re&&(be=Re,ce&&(Re=1-Re),i.clearDepth(Re))},reset:function(){N=!1,ne=null,me=null,be=null,ce=!1}}}function s(){let N=!1,ce=null,ne=null,me=null,be=null,Re=null,Ze=null,mt=null,de=null;return{setTest:function($e){N||($e?Be(i.STENCIL_TEST):et(i.STENCIL_TEST))},setMask:function($e){ce!==$e&&!N&&(i.stencilMask($e),ce=$e)},setFunc:function($e,st,Oe){(ne!==$e||me!==st||be!==Oe)&&(i.stencilFunc($e,st,Oe),ne=$e,me=st,be=Oe)},setOp:function($e,st,Oe){(Re!==$e||Ze!==st||mt!==Oe)&&(i.stencilOp($e,st,Oe),Re=$e,Ze=st,mt=Oe)},setLocked:function($e){N=$e},setClear:function($e){de!==$e&&(i.clearStencil($e),de=$e)},reset:function(){N=!1,ce=null,ne=null,me=null,be=null,Re=null,Ze=null,mt=null,de=null}}}let r=new t,a=new n,o=new s,u={},h=new WeakMap,p={},x={},m={},g=new WeakMap,S=[],A=null,M=!1,v=null,c=null,I=null,y=null,T=null,E=null,_=null,R=new dt(0,0,0),G=0,D=!1,F=null,W=null,ee=null,O=null,J=null,re=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),$=!1,ye=0,te=i.getParameter(i.VERSION);te.indexOf("WebGL")!==-1?(ye=parseFloat(/^WebGL (\d)/.exec(te)[1]),$=ye>=1):te.indexOf("OpenGL ES")!==-1&&(ye=parseFloat(/^OpenGL ES (\d)/.exec(te)[1]),$=ye>=2);let fe=null,ge={},We=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),le=new Jt().fromArray(We),Fe=new Jt().fromArray(Qe);function xe(N,ce,ne,me){let be=new Uint8Array(4),Re=i.createTexture();i.bindTexture(N,Re),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ze=0;Ze<ne;Ze++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ce,0,i.RGBA,1,1,me,0,i.RGBA,i.UNSIGNED_BYTE,be):i.texImage2D(ce+Ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,be);return Re}let je={};je[i.TEXTURE_2D]=xe(i.TEXTURE_2D,i.TEXTURE_2D,1),je[i.TEXTURE_CUBE_MAP]=xe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),je[i.TEXTURE_2D_ARRAY]=xe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),je[i.TEXTURE_3D]=xe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Be(i.DEPTH_TEST),a.setFunc(Gs),Ee(!1),ve(kc),Be(i.CULL_FACE),Le(us);function Be(N){p[N]!==!0&&(i.enable(N),p[N]=!0)}function et(N){p[N]!==!1&&(i.disable(N),p[N]=!1)}function kt(N,ce){return m[N]!==ce?(i.bindFramebuffer(N,ce),m[N]=ce,N===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=ce),N===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=ce),!0):!1}function tt(N,ce){let ne=S,me=!1;if(N){ne=g.get(ce),ne===void 0&&(ne=[],g.set(ce,ne));let be=N.textures;if(ne.length!==be.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let Re=0,Ze=be.length;Re<Ze;Re++)ne[Re]=i.COLOR_ATTACHMENT0+Re;ne.length=be.length,me=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,me=!0);me&&i.drawBuffers(ne)}function Mt(N){return A!==N?(i.useProgram(N),A=N,!0):!1}let Et={[fs]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};Et[Ou]=i.MIN,Et[Bu]=i.MAX;let pe={[zu]:i.ZERO,[ku]:i.ONE,[Gu]:i.SRC_COLOR,[Wc]:i.SRC_ALPHA,[Yu]:i.SRC_ALPHA_SATURATE,[Xu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Xc]:i.ONE_MINUS_SRC_ALPHA,[qu]:i.ONE_MINUS_DST_COLOR,[Wu]:i.ONE_MINUS_DST_ALPHA,[Zu]:i.CONSTANT_COLOR,[Ju]:i.ONE_MINUS_CONSTANT_COLOR,[$u]:i.CONSTANT_ALPHA,[Ku]:i.ONE_MINUS_CONSTANT_ALPHA};function Le(N,ce,ne,me,be,Re,Ze,mt,de,$e){if(N===us){M===!0&&(et(i.BLEND),M=!1);return}if(M===!1&&(Be(i.BLEND),M=!0),N!==Nu){if(N!==v||$e!==D){if((c!==fs||T!==fs)&&(i.blendEquation(i.FUNC_ADD),c=fs,T=fs),$e)switch(N){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ht("WebGLState: Invalid blending: ",N);break}else switch(N){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hc:ht("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Vc:ht("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ht("WebGLState: Invalid blending: ",N);break}I=null,y=null,E=null,_=null,R.set(0,0,0),G=0,v=N,D=$e}return}be=be||ce,Re=Re||ne,Ze=Ze||me,(ce!==c||be!==T)&&(i.blendEquationSeparate(Et[ce],Et[be]),c=ce,T=be),(ne!==I||me!==y||Re!==E||Ze!==_)&&(i.blendFuncSeparate(pe[ne],pe[me],pe[Re],pe[Ze]),I=ne,y=me,E=Re,_=Ze),(mt.equals(R)===!1||de!==G)&&(i.blendColor(mt.r,mt.g,mt.b,de),R.copy(mt),G=de),v=N,D=!1}function Ie(N,ce){N.side===Pn?et(i.CULL_FACE):Be(i.CULL_FACE);let ne=N.side===xn;ce&&(ne=!ne),Ee(ne),N.blending===nr&&N.transparent===!1?Le(us):Le(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let me=N.stencilWrite;o.setTest(me),me&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Be(i.SAMPLE_ALPHA_TO_COVERAGE):et(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(N){F!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),F=N)}function ve(N){N!==Pu?(Be(i.CULL_FACE),N!==W&&(N===kc?i.cullFace(i.BACK):N===Lu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):et(i.CULL_FACE),W=N}function it(N){N!==ee&&($&&i.lineWidth(N),ee=N)}function ae(N,ce,ne){N?(Be(i.POLYGON_OFFSET_FILL),(O!==ce||J!==ne)&&(O=ce,J=ne,a.getReversed()&&(ce=-ce,ne=-ne),i.polygonOffset(ce,ne))):et(i.POLYGON_OFFSET_FILL)}function gt(N){N?Be(i.SCISSOR_TEST):et(i.SCISSOR_TEST)}function xt(N){N===void 0&&(N=i.TEXTURE0+re-1),fe!==N&&(i.activeTexture(N),fe=N)}function Ct(N,ce,ne){ne===void 0&&(fe===null?ne=i.TEXTURE0+re-1:ne=fe);let me=ge[ne];me===void 0&&(me={type:void 0,texture:void 0},ge[ne]=me),(me.type!==N||me.texture!==ce)&&(fe!==ne&&(i.activeTexture(ne),fe=ne),i.bindTexture(N,ce||je[N]),me.type=N,me.texture=ce)}function z(){let N=ge[fe];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function yt(){try{i.compressedTexImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function pt(){try{i.texSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function we(){try{i.texSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function nt(){try{i.texStorage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function P(){try{i.texStorage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function b(){try{i.texImage2D(...arguments)}catch(N){ht("WebGLState:",N)}}function q(){try{i.texImage3D(...arguments)}catch(N){ht("WebGLState:",N)}}function Me(N){return x[N]!==void 0?x[N]:i.getParameter(N)}function ue(N,ce){x[N]!==ce&&(i.pixelStorei(N,ce),x[N]=ce)}function Te(N){le.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),le.copy(N))}function _e(N){Fe.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),Fe.copy(N))}function j(N,ce){let ne=h.get(ce);ne===void 0&&(ne=new WeakMap,h.set(ce,ne));let me=ne.get(N);me===void 0&&(me=i.getUniformBlockIndex(ce,N.name),i.uniformBlockBinding(ce,me,me),ne.set(N,me))}function he(N,ce,ne){let be=h.get(ce).get(N);u[be]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,be,ne),u[be]=ne)}function Se(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},x={},fe=null,ge={},m={},u={},g=new WeakMap,S=[],A=null,M=!1,v=null,c=null,I=null,y=null,T=null,E=null,_=null,R=new dt(0,0,0),G=0,D=!1,F=null,W=null,ee=null,O=null,J=null,le.set(0,0,i.canvas.width,i.canvas.height),Fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Be,disable:et,bindFramebuffer:kt,drawBuffers:tt,useProgram:Mt,setBlending:Le,setMaterial:Ie,setFlipSided:Ee,setCullFace:ve,setLineWidth:it,setPolygonOffset:ae,setScissorTest:gt,activeTexture:xt,bindTexture:Ct,unbindTexture:z,compressedTexImage2D:Yt,compressedTexImage3D:yt,texImage2D:b,texImage3D:q,pixelStorei:ue,getParameter:Me,updateUBOMapping:j,uniformBlockBinding:he,texStorage2D:nt,texStorage3D:P,texSubImage2D:pt,texSubImage3D:we,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Je,scissor:Te,viewport:_e,reset:Se}}function p_(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,u=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ne,p=new WeakMap,x=new Set,m,g=new WeakMap,S=new Set,A=new FinalizationRegistry(P=>S.delete(P)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,b){return M?new OffscreenCanvas(P,b):Nr("canvas")}function c(P,b,q){let Me=1,ue=nt(P);if((ue.width>q||ue.height>q)&&(Me=q/Math.max(ue.width,ue.height)),Me<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let Te=Math.floor(Me*ue.width),_e=Math.floor(Me*ue.height);m===void 0&&(m=v(Te,_e));let j=b?v(Te,_e):m;return j.width=Te,j.height=_e,j.getContext("2d").drawImage(P,0,0,Te,_e),lt("WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Te+"x"+_e+")."),j}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),P;return P}function I(P){return P.generateMipmaps}function y(P){i.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function E(P,b,q,Me,ue,Te=!1){if(P!==null){if(i[P]!==void 0)return i[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let _e;Me&&(_e=e.get("EXT_texture_norm16"),_e||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=b;if(b===i.RED&&(q===i.FLOAT&&(j=i.R32F),q===i.HALF_FLOAT&&(j=i.R16F),q===i.UNSIGNED_BYTE&&(j=i.R8),q===i.UNSIGNED_SHORT&&_e&&(j=_e.R16_EXT),q===i.SHORT&&_e&&(j=_e.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.R8UI),q===i.UNSIGNED_SHORT&&(j=i.R16UI),q===i.UNSIGNED_INT&&(j=i.R32UI),q===i.BYTE&&(j=i.R8I),q===i.SHORT&&(j=i.R16I),q===i.INT&&(j=i.R32I)),b===i.RG&&(q===i.FLOAT&&(j=i.RG32F),q===i.HALF_FLOAT&&(j=i.RG16F),q===i.UNSIGNED_BYTE&&(j=i.RG8),q===i.UNSIGNED_SHORT&&_e&&(j=_e.RG16_EXT),q===i.SHORT&&_e&&(j=_e.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RG8UI),q===i.UNSIGNED_SHORT&&(j=i.RG16UI),q===i.UNSIGNED_INT&&(j=i.RG32UI),q===i.BYTE&&(j=i.RG8I),q===i.SHORT&&(j=i.RG16I),q===i.INT&&(j=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGB8UI),q===i.UNSIGNED_SHORT&&(j=i.RGB16UI),q===i.UNSIGNED_INT&&(j=i.RGB32UI),q===i.BYTE&&(j=i.RGB8I),q===i.SHORT&&(j=i.RGB16I),q===i.INT&&(j=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),q===i.UNSIGNED_INT&&(j=i.RGBA32UI),q===i.BYTE&&(j=i.RGBA8I),q===i.SHORT&&(j=i.RGBA16I),q===i.INT&&(j=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&_e&&(j=_e.RGB16_EXT),q===i.SHORT&&_e&&(j=_e.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),b===i.RGBA){let he=Te?Dr:Rt.getTransfer(ue);q===i.FLOAT&&(j=i.RGBA32F),q===i.HALF_FLOAT&&(j=i.RGBA16F),q===i.UNSIGNED_BYTE&&(j=he===Bt?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&_e&&(j=_e.RGBA16_EXT),q===i.SHORT&&_e&&(j=_e.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function _(P,b){let q;return P?b===null||b===si||b===ps?q=i.DEPTH24_STENCIL8:b===Zn?q=i.DEPTH32F_STENCIL8:b===sr&&(q=i.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===si||b===ps?q=i.DEPTH_COMPONENT24:b===Zn?q=i.DEPTH_COMPONENT32F:b===sr&&(q=i.DEPTH_COMPONENT16),q}function R(P,b){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==un&&P.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?b.mipmaps.length:1}function G(P){let b=new WeakRef(P);n.get(P).__ref=b,S.add(b),A.register(P,b,b)}function D(P){let b=n.get(P).__ref;b!==void 0&&(S.delete(b),A.unregister(b))}function F(P){ee(P.target)}function W(P){O(P.target)}function ee(P){P.removeEventListener("dispose",F),D(P),re(P),P.isVideoTexture&&p.delete(P),P.isHTMLTexture&&x.delete(P)}function O(P){P.removeEventListener("dispose",W),D(P),ye(P)}function J(){for(let P of S){let b=P.deref();b!==void 0&&(b.isRenderTarget===!0?O(b):ee(b))}S.clear(),x.clear()}function re(P){let b=n.get(P);if(b.__webglInit===void 0)return;let q=P.source,Me=g.get(q);if(Me){let ue=Me[b.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&$(P),Object.keys(Me).length===0&&g.delete(q)}n.remove(P)}function $(P){let b=n.get(P);i.deleteTexture(b.__webglTexture);let q=P.source,Me=g.get(q);delete Me[b.__cacheKey],a.memory.textures--}function ye(P){let b=n.get(P);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=P.depthTexture;if(q&&q.renderTarget===P&&ee(q),P.isWebGLCubeRenderTarget)for(let ue=0;ue<6;ue++){if(Array.isArray(b.__webglFramebuffer[ue]))for(let Te=0;Te<b.__webglFramebuffer[ue].length;Te++)i.deleteFramebuffer(b.__webglFramebuffer[ue][Te]);else i.deleteFramebuffer(b.__webglFramebuffer[ue]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[ue])}else{if(Array.isArray(b.__webglFramebuffer))for(let ue=0;ue<b.__webglFramebuffer.length;ue++)i.deleteFramebuffer(b.__webglFramebuffer[ue]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ue=0;ue<b.__webglColorRenderbuffer.length;ue++)b.__webglColorRenderbuffer[ue]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[ue]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let Me=P.textures;for(let ue=0,Te=Me.length;ue<Te;ue++){let _e=n.get(Me[ue]);_e.__webglTexture&&(i.deleteTexture(_e.__webglTexture),a.memory.textures--),n.remove(Me[ue])}n.remove(P)}let te=0;function fe(){te=0}function ge(){return te}function We(P){te=P}function Qe(){let P=te;return P>=s.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),te+=1,P}function le(P){let b=[];return b.push(P.wrapS),b.push(P.wrapT),b.push(P.wrapR||0),b.push(P.magFilter),b.push(P.minFilter),b.push(P.anisotropy),b.push(P.internalFormat),b.push(P.format),b.push(P.type),b.push(P.generateMipmaps),b.push(P.mipmapsAutoUpdate),b.push(P.premultiplyAlpha),b.push(P.flipY),b.push(P.unpackAlignment),b.push(P.colorSpace),b.join()}function Fe(P,b){let q=n.get(P);if(P.isVideoTexture&&Xt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&q.__version!==P.version){let Me=P.image;if(Me===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ie(q,P,b);return}}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function xe(P,b){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ie(q,P,b);return}else P.isExternalTexture&&(q.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function je(P,b){let q=n.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){Ie(q,P,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function Be(P,b){let q=n.get(P);if(P.version>0&&q.__version!==P.version){Ee(q,P,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let et={[Hs]:i.REPEAT,[ui]:i.CLAMP_TO_EDGE,[yo]:i.MIRRORED_REPEAT},kt={[un]:i.NEAREST,[ef]:i.NEAREST_MIPMAP_NEAREST,[la]:i.NEAREST_MIPMAP_LINEAR,[An]:i.LINEAR,[Ko]:i.LINEAR_MIPMAP_NEAREST,[Pi]:i.LINEAR_MIPMAP_LINEAR},tt={[rf]:i.NEVER,[oh]:i.ALWAYS,[af]:i.LESS,[rh]:i.LEQUAL,[of]:i.EQUAL,[ah]:i.GEQUAL,[lf]:i.GREATER,[cf]:i.NOTEQUAL};function Mt(P,b){if(b.type===Zn&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===Ko||b.magFilter===la||b.magFilter===Pi||b.minFilter===An||b.minFilter===Ko||b.minFilter===la||b.minFilter===Pi)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,et[b.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,et[b.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,et[b.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,kt[b.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,kt[b.minFilter]),b.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,tt[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===un||b.minFilter!==la&&b.minFilter!==Pi||b.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");i.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Et(P,b){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,b.addEventListener("dispose",F),G(b));let Me=b.source,ue=g.get(Me);ue===void 0&&(ue={},g.set(Me,ue));let Te=le(b);if(Te!==P.__cacheKey){ue[Te]===void 0&&(ue[Te]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,q=!0),ue[Te].usedTimes++;let _e=ue[P.__cacheKey];_e!==void 0&&(ue[P.__cacheKey].usedTimes--,_e.usedTimes===0&&$(b)),P.__cacheKey=Te,P.__webglTexture=ue[Te].texture}return q}function pe(P,b,q){return Math.floor(Math.floor(P/q)/b)}function Le(P,b,q,Me){let Te=P.updateRanges;if(Te.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,Me,b.data);else{Te.sort((N,ce)=>N.start-ce.start);let _e=0;for(let N=1;N<Te.length;N++){let ce=Te[_e],ne=Te[N],me=ce.start+ce.count,be=pe(ne.start,b.width,4),Re=pe(ce.start,b.width,4);ne.start<=me+1&&be===Re&&pe(ne.start+ne.count-1,b.width,4)===be?ce.count=Math.max(ce.count,ne.start+ne.count-ce.start):(++_e,Te[_e]=ne)}Te.length=_e+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),he=t.getParameter(i.UNPACK_SKIP_PIXELS),Se=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let N=0,ce=Te.length;N<ce;N++){let ne=Te[N],me=Math.floor(ne.start/4),be=Math.ceil(ne.count/4),Re=me%b.width,Ze=Math.floor(me/b.width),mt=be,de=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze),t.texSubImage2D(i.TEXTURE_2D,0,Re,Ze,mt,de,q,Me,b.data)}P.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,he),t.pixelStorei(i.UNPACK_SKIP_ROWS,Se)}}function Ie(P,b,q){let Me=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=i.TEXTURE_3D);let ue=Et(P,b),Te=b.source;t.bindTexture(Me,P.__webglTexture,i.TEXTURE0+q);let _e=n.get(Te);if(Te.version!==_e.__version||ue===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let de=Rt.getPrimaries(Rt.workingColorSpace),$e=b.colorSpace===Di?null:Rt.getPrimaries(b.colorSpace),st=b.colorSpace===Di||de===$e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,st)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let he=c(b.image,!1,s.maxTextureSize);he=Je(b,he);let Se=r.convert(b.format,b.colorSpace),N=r.convert(b.type),ce=E(b.internalFormat,Se,N,b.normalized,b.colorSpace,b.isVideoTexture);Mt(Me,b);let ne,me=b.mipmaps,be=b.isVideoTexture!==!0,Re=_e.__version===void 0||ue===!0,Ze=Te.dataReady,mt=R(b,he);if(b.isDepthTexture)ce=_(b.format===Li,b.type),Re&&(be?t.texStorage2D(i.TEXTURE_2D,1,ce,he.width,he.height):t.texImage2D(i.TEXTURE_2D,0,ce,he.width,he.height,0,Se,N,null));else if(b.isDataTexture)if(me.length>0){be&&Re&&t.texStorage2D(i.TEXTURE_2D,mt,ce,me[0].width,me[0].height);for(let de=0,$e=me.length;de<$e;de++)ne=me[de],be?Ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,N,ne.data):t.texImage2D(i.TEXTURE_2D,de,ce,ne.width,ne.height,0,Se,N,ne.data);b.generateMipmaps=!1}else be?(Re&&t.texStorage2D(i.TEXTURE_2D,mt,ce,he.width,he.height),Ze&&Le(b,he,Se,N)):t.texImage2D(i.TEXTURE_2D,0,ce,he.width,he.height,0,Se,N,he.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){be&&Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ce,me[0].width,me[0].height,he.depth);for(let de=0,$e=me.length;de<$e;de++)if(ne=me[de],b.format!==ai)if(Se!==null)if(be){if(Ze)if(b.layerUpdates.size>0){let st=mh(ne.width,ne.height,b.format,b.type);for(let Oe of b.layerUpdates){let Dt=ne.data.subarray(Oe*st/ne.data.BYTES_PER_ELEMENT,(Oe+1)*st/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,Oe,ne.width,ne.height,1,Se,Dt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,he.depth,Se,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,de,ce,ne.width,ne.height,he.depth,0,ne.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?Ze&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,de,0,0,0,ne.width,ne.height,he.depth,Se,N,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,de,ce,ne.width,ne.height,he.depth,0,Se,N,ne.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{be&&Re&&t.texStorage2D(i.TEXTURE_2D,mt,ce,me[0].width,me[0].height);for(let de=0,$e=me.length;de<$e;de++)ne=me[de],b.format!==ai?Se!==null?be?Ze&&t.compressedTexSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,de,ce,ne.width,ne.height,0,ne.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?Ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,ne.width,ne.height,Se,N,ne.data):t.texImage2D(i.TEXTURE_2D,de,ce,ne.width,ne.height,0,Se,N,ne.data)}else if(b.isDataArrayTexture)if(be){if(Re&&t.texStorage3D(i.TEXTURE_2D_ARRAY,mt,ce,he.width,he.height,he.depth),Ze)if(b.layerUpdates.size>0){let de=mh(he.width,he.height,b.format,b.type);for(let $e of b.layerUpdates){let st=he.data.subarray($e*de/he.data.BYTES_PER_ELEMENT,($e+1)*de/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$e,he.width,he.height,1,Se,N,st)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Se,N,he.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,he.width,he.height,he.depth,0,Se,N,he.data);else if(b.isData3DTexture)be?(Re&&t.texStorage3D(i.TEXTURE_3D,mt,ce,he.width,he.height,he.depth),Ze&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Se,N,he.data)):t.texImage3D(i.TEXTURE_3D,0,ce,he.width,he.height,he.depth,0,Se,N,he.data);else if(b.isFramebufferTexture){if(Re)if(be)t.texStorage2D(i.TEXTURE_2D,mt,ce,he.width,he.height);else{let de=he.width,$e=he.height;for(let st=0;st<mt;st++)t.texImage2D(i.TEXTURE_2D,st,ce,de,$e,0,Se,N,null),de>>=1,$e>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let de=i.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),he.parentNode!==de){de.appendChild(he),x.add(b),de.onpaint=$e=>{let st=$e.changedElements;for(let Oe of x)st.includes(Oe.image)&&(Oe.needsUpdate=!0)},de.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,he);else{let st=i.RGBA,Oe=i.RGBA,Dt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,st,Oe,Dt,he)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(me.length>0){if(be&&Re){let de=nt(me[0]);t.texStorage2D(i.TEXTURE_2D,mt,ce,de.width,de.height)}for(let de=0,$e=me.length;de<$e;de++)ne=me[de],be?Ze&&t.texSubImage2D(i.TEXTURE_2D,de,0,0,Se,N,ne):t.texImage2D(i.TEXTURE_2D,de,ce,Se,N,ne);b.generateMipmaps=!1}else if(be){if(Re){let de=nt(he);t.texStorage2D(i.TEXTURE_2D,mt,ce,de.width,de.height)}Ze&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Se,N,he)}else t.texImage2D(i.TEXTURE_2D,0,ce,Se,N,he);I(b)&&b.mipmapsAutoUpdate===!0&&y(Me),_e.__version=Te.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function Ee(P,b,q){if(b.image.length!==6)return;let Me=Et(P,b),ue=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+q);let Te=n.get(ue);if(ue.version!==Te.__version||Me===!0){t.activeTexture(i.TEXTURE0+q);let _e=Rt.getPrimaries(Rt.workingColorSpace),j=b.colorSpace===Di?null:Rt.getPrimaries(b.colorSpace),he=b.colorSpace===Di||_e===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Se=b.isCompressedTexture||b.image[0].isCompressedTexture,N=b.image[0]&&b.image[0].isDataTexture,ce=[];for(let Oe=0;Oe<6;Oe++)!Se&&!N?ce[Oe]=c(b.image[Oe],!0,s.maxCubemapSize):ce[Oe]=N?b.image[Oe].image:b.image[Oe],ce[Oe]=Je(b,ce[Oe]);let ne=ce[0],me=r.convert(b.format,b.colorSpace),be=r.convert(b.type),Re=E(b.internalFormat,me,be,b.normalized,b.colorSpace),Ze=b.isVideoTexture!==!0,mt=Te.__version===void 0||Me===!0,de=ue.dataReady,$e=R(b,ne);Mt(i.TEXTURE_CUBE_MAP,b);let st;if(b.isDepthTexture){if(Re=_(b.format===Li,b.type),mt)if(Ze)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ne.width,ne.height);else for(let Oe=0;Oe<6;Oe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,ne.width,ne.height,0,me,be,null)}else if(Se){Ze&&mt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Re,ne.width,ne.height);for(let Oe=0;Oe<6;Oe++){st=ce[Oe].mipmaps;for(let Dt=0;Dt<st.length;Dt++){let nn=st[Dt];b.format!==ai?me!==null?Ze?de&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,0,0,nn.width,nn.height,me,nn.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,Re,nn.width,nn.height,0,nn.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,0,0,nn.width,nn.height,me,be,nn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt,Re,nn.width,nn.height,0,me,be,nn.data)}}}else{if(st=b.mipmaps,Ze&&mt){st.length>0&&$e++;let Oe=nt(ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,$e,Re,Oe.width,Oe.height)}for(let Oe=0;Oe<6;Oe++)if(N){Ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,ce[Oe].width,ce[Oe].height,me,be,ce[Oe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,ce[Oe].width,ce[Oe].height,0,me,be,ce[Oe].data);for(let Dt=0;Dt<st.length;Dt++){let $t=st[Dt].image[Oe].image;Ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,0,0,$t.width,$t.height,me,be,$t.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,Re,$t.width,$t.height,0,me,be,$t.data)}}else{Ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,0,0,me,be,ce[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,0,Re,me,be,ce[Oe]);for(let Dt=0;Dt<st.length;Dt++){let nn=st[Dt];Ze?de&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,0,0,me,be,nn.image[Oe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Oe,Dt+1,Re,me,be,nn.image[Oe])}}}I(b)&&b.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),Te.__version=ue.version,b.onUpdate&&b.onUpdate(b)}P.__version=b.version}function ve(P,b,q,Me,ue,Te){let _e=r.convert(q.format,q.colorSpace),j=r.convert(q.type),he=E(q.internalFormat,_e,j,q.normalized,q.colorSpace),Se=n.get(b),N=n.get(q);if(N.__renderTarget=b,!Se.__hasExternalTextures){let ce=Math.max(1,b.width>>Te),ne=Math.max(1,b.height>>Te);ue===i.TEXTURE_3D||ue===i.TEXTURE_2D_ARRAY?t.texImage3D(ue,Te,he,ce,ne,b.depth,0,_e,j,null):t.texImage2D(ue,Te,he,ce,ne,0,_e,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,P),we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Me,ue,N.__webglTexture,0,pt(b)):(ue===i.TEXTURE_2D||ue>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Me,ue,N.__webglTexture,Te),t.bindFramebuffer(i.FRAMEBUFFER,null)}function it(P,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,P),b.depthBuffer){let Me=b.depthTexture,ue=Me&&Me.isDepthTexture?Me.type:null,Te=_(b.stencilBuffer,ue),_e=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;we(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),Te,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),Te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Te,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,_e,i.RENDERBUFFER,P)}else{let Me=b.textures;for(let ue=0;ue<Me.length;ue++){let Te=Me[ue],_e=r.convert(Te.format,Te.colorSpace),j=r.convert(Te.type),he=E(Te.internalFormat,_e,j,Te.normalized,Te.colorSpace);we(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt(b),he,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt(b),he,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,he,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ae(P,b,q){let Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,P),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ue=n.get(b.depthTexture);ue.__renderTarget=b;let Te=Me?b.depthTexture.image[0]:b.depthTexture.image;(!ue.__webglTexture||Te.width!==b.width||Te.height!==b.height)&&(Te.width=b.width,Te.height=b.height,b.depthTexture.needsUpdate=!0),Me?Be(b.depthTexture,0):Fe(b.depthTexture,0);let _e=ue.__webglTexture,j=pt(b),he=Me?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,Se=b.depthTexture.format===Li?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ri)we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,he,_e,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,he,_e,0);else if(b.depthTexture.format===Li)we(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Se,he,_e,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,Se,he,_e,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function gt(P){let b=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==P.depthTexture){let Me=P.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){let ue=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",ue)};Me.addEventListener("dispose",ue),b.__depthDisposeCallback=ue}b.__boundDepthTexture=Me}if(P.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let Me=0;Me<6;Me++)ae(b.__webglFramebuffer[Me],P,Me);else P.texture.mipmaps.length>0?ae(b.__webglFramebuffer[0],P,0):ae(b.__webglFramebuffer,P,0);else if(q){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=i.createRenderbuffer(),it(b.__webglDepthbuffer[Me],P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer[Me];i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Te)}}else if(P.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),it(b.__webglDepthbuffer,P,!1);else{let ue=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Te),i.framebufferRenderbuffer(i.FRAMEBUFFER,ue,i.RENDERBUFFER,Te)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xt(P,b,q){let Me=n.get(P);b!==void 0&&ve(Me.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&gt(P)}function Ct(P){let b=P.texture,q=n.get(P),Me=n.get(b);P.addEventListener("dispose",W),G(P);let ue=P.textures,Te=P.isWebGLCubeRenderTarget===!0,_e=ue.length>1;if(_e||(Me.__webglTexture===void 0&&(Me.__webglTexture=i.createTexture()),Me.__version=b.version,a.memory.textures++),Te){q.__webglFramebuffer=[];for(let j=0;j<6;j++)if(b.mipmaps.length>0){q.__webglFramebuffer[j]=[];for(let he=0;he<b.mipmaps.length;he++)q.__webglFramebuffer[j][he]=i.createFramebuffer()}else q.__webglFramebuffer[j]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let j=0;j<b.mipmaps.length;j++)q.__webglFramebuffer[j]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(_e)for(let j=0,he=ue.length;j<he;j++){let Se=n.get(ue[j]);Se.__webglTexture===void 0&&(Se.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&we(P)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let j=0;j<ue.length;j++){let he=ue[j];q.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[j]);let Se=r.convert(he.format,he.colorSpace),N=r.convert(he.type),ce=E(he.internalFormat,Se,N,he.normalized,he.colorSpace,P.isXRRenderTarget===!0),ne=pt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,ce,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,q.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),it(q.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Te){t.bindTexture(i.TEXTURE_CUBE_MAP,Me.__webglTexture),Mt(i.TEXTURE_CUBE_MAP,b);for(let j=0;j<6;j++)if(b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ve(q.__webglFramebuffer[j][he],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,he);else ve(q.__webglFramebuffer[j],P,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);I(b)?y(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(_e){for(let j=0,he=ue.length;j<he;j++){let Se=ue[j],N=n.get(Se),ce=i.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ce=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,N.__webglTexture),Mt(ce,Se),ve(q.__webglFramebuffer,P,Se,i.COLOR_ATTACHMENT0+j,ce,0),I(Se)&&y(ce)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(j=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,Me.__webglTexture),Mt(j,b),b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)ve(q.__webglFramebuffer[he],P,b,i.COLOR_ATTACHMENT0,j,he);else ve(q.__webglFramebuffer,P,b,i.COLOR_ATTACHMENT0,j,0);I(b)?y(j):b.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}P.depthBuffer&&gt(P)}function z(P){let b=P.textures;for(let q=0,Me=b.length;q<Me;q++){let ue=b[q];if(I(ue)&&ue.mipmapsAutoUpdate===!0){let Te=T(P),_e=n.get(ue).__webglTexture;t.bindTexture(Te,_e),y(Te),t.unbindTexture()}}}let Yt=[];function yt(P){if(P.samples>0){if(we(P)===!1){let b=P.textures,q=P.width,Me=P.height,ue=i.COLOR_BUFFER_BIT,Te=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_e=n.get(P),j=b.length>1;if(j)for(let Se=0;Se<b.length;Se++)t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,_e.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglFramebuffer);for(let Se=0;Se<b.length;Se++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ue|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ue|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);let N=n.get(b[Se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,q,Me,0,0,q,Me,ue,i.NEAREST),u===!0&&(Yt.length=0,Yt.push(i.COLOR_ATTACHMENT0+Se),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&Yt.push(Te),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Yt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let Se=0;Se<b.length;Se++){t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.RENDERBUFFER,_e.__webglColorRenderbuffer[Se]);let N=n.get(b[Se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,_e.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Se,i.TEXTURE_2D,N,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,_e.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&u){let b=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function pt(P){return Math.min(s.maxSamples,P.samples)}function we(P){let b=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Xt(P){let b=a.render.frame;p.get(P)!==b&&(p.set(P,b),P.update())}function Je(P,b){let q=P.colorSpace,Me=P.format,ue=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==Lr&&q!==Di&&(Rt.getTransfer(q)===Bt?(Me!==ai||ue!==Ln)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ht("WebGLTextures: Unsupported texture color space:",q)),b}function nt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=Qe,this.resetTextureUnits=fe,this.getTextureUnits=ge,this.setTextureUnits=We,this.setTexture2D=Fe,this.setTexture2DArray=xe,this.setTexture3D=je,this.setTextureCube=Be,this.rebindTextures=xt,this.setupRenderTarget=Ct,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=we,this.dispose=J}function m_(i,e){function t(n,s=Di){let r,a=Rt.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===jo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===th)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===nh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===jc)return i.BYTE;if(n===eh)return i.SHORT;if(n===sr)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Zn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===ih)return i.ALPHA;if(n===sh)return i.RGB;if(n===ai)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Li)return i.DEPTH_STENCIL;if(n===tl)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===ca||n===ha||n===ua||n===fa)if(a===Bt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===rl||n===al||n===ol||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===rl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===cl||n===hl||n===ul||n===fl||n===dl||n===da||n===pl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===cl||n===hl)return a===Bt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ul)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===fl)return r.COMPRESSED_R11_EAC;if(n===dl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===da)return r.COMPRESSED_RG11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ml||n===gl||n===xl||n===_l||n===vl||n===yl||n===Ml||n===Sl||n===bl||n===El||n===wl||n===Tl||n===Al||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ml)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===gl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===yl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===wl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Tl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Al)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return a===Bt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Cl||n===Il||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Cl)return a===Bt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ll||n===Dl||n===pa||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ll)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Dl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===pa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var g_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,x_=`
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

}`,Eh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new mi({vertexShader:g_,fragmentShader:x_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new ls(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wh=class extends fi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",u=1,h=null,p=null,x=null,m=null,g=null,S=null,A=typeof XRWebGLBinding<"u",M=new Eh,v={},c=t.getContextAttributes(),I=null,y=null,T=[],E=[],_=new Ne,R=null,G=null,D=new pn;D.viewport=new Jt;let F=new pn;F.viewport=new Jt;let W=[D,F],ee=new Yo,O=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(le){let Fe=T[le];return Fe===void 0&&(Fe=new qs,T[le]=Fe),Fe.getTargetRaySpace()},this.getControllerGrip=function(le){let Fe=T[le];return Fe===void 0&&(Fe=new qs,T[le]=Fe),Fe.getGripSpace()},this.getHand=function(le){let Fe=T[le];return Fe===void 0&&(Fe=new qs,T[le]=Fe),Fe.getHandSpace()};function re(le){let Fe=E.indexOf(le.inputSource);if(Fe===-1)return;let xe=T[Fe];xe!==void 0&&(xe.update(le.inputSource,le.frame,h||a),xe.dispatchEvent({type:le.type,data:le.inputSource}))}function $(){s.removeEventListener("select",re),s.removeEventListener("selectstart",re),s.removeEventListener("selectend",re),s.removeEventListener("squeeze",re),s.removeEventListener("squeezestart",re),s.removeEventListener("squeezeend",re),s.removeEventListener("end",$),s.removeEventListener("inputsourceschange",ye);for(let le=0;le<T.length;le++){let Fe=E[le];Fe!==null&&(E[le]=null,T[le].disconnect(Fe))}O=null,J=null,M.reset();for(let le in v)delete v[le];if(e.setRenderTarget(I),g=null,m=null,x=null,s=null,y=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(_.width,_.height,!1),G!==null){let le=G.camera;le.fov=G.fov,le.zoom=G.zoom,le.updateProjectionMatrix(),G=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(le){r=le,n.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(le){o=le,n.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(le){h=le},this.getBaseLayer=function(){return m!==null?m:g},this.getBinding=function(){return x===null&&A&&(x=new XRWebGLBinding(s,t)),x},this.getFrame=function(){return S},this.getSession=function(){return s},this.setSession=async function(le){if(s=le,s!==null){if(I=e.getRenderTarget(),s.addEventListener("select",re),s.addEventListener("selectstart",re),s.addEventListener("selectend",re),s.addEventListener("squeeze",re),s.addEventListener("squeezestart",re),s.addEventListener("squeezeend",re),s.addEventListener("end",$),s.addEventListener("inputsourceschange",ye),c.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(_),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let xe=null,je=null,Be=null;c.depth&&(Be=c.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,xe=c.stencil?Li:Ri,je=c.stencil?ps:si);let et={colorFormat:t.RGBA8,depthFormat:Be,scaleFactor:r};x=this.getBinding(),m=x.createProjectionLayer(et),s.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),y=new Cn(m.textureWidth,m.textureHeight,{format:ai,type:Ln,depthTexture:new Ii(m.textureWidth,m.textureHeight,je,void 0,void 0,void 0,void 0,void 0,void 0,xe),stencilBuffer:c.stencil,colorSpace:e.outputColorSpace,samples:c.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}else{let xe={antialias:c.antialias,alpha:!0,depth:c.depth,stencil:c.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,xe),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),y=new Cn(g.framebufferWidth,g.framebufferHeight,{format:ai,type:Ln,colorSpace:e.outputColorSpace,stencilBuffer:c.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(u),h=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function ye(le){for(let Fe=0;Fe<le.removed.length;Fe++){let xe=le.removed[Fe],je=E.indexOf(xe);je>=0&&(E[je]=null,T[je].disconnect(xe))}for(let Fe=0;Fe<le.added.length;Fe++){let xe=le.added[Fe],je=E.indexOf(xe);if(je===-1){for(let et=0;et<T.length;et++)if(et>=E.length){E.push(xe),je=et;break}else if(E[et]===null){E[et]=xe,je=et;break}if(je===-1)break}let Be=T[je];Be&&Be.connect(xe)}}function te(le,Fe){Fe===null?le.matrixWorld.copy(le.matrix):le.matrixWorld.multiplyMatrices(Fe.matrixWorld,le.matrix),le.matrixWorldInverse.copy(le.matrixWorld).invert()}this.updateCamera=function(le){if(s===null)return;let Fe=le.near,xe=le.far;M.texture!==null&&(M.depthNear>0&&(Fe=M.depthNear),M.depthFar>0&&(xe=M.depthFar)),ee.near=F.near=D.near=Fe,ee.far=F.far=D.far=xe,(O!==ee.near||J!==ee.far)&&(s.updateRenderState({depthNear:ee.near,depthFar:ee.far}),O=ee.near,J=ee.far),ee.layers.mask=le.layers.mask|6,D.layers.mask=ee.layers.mask&-5,F.layers.mask=ee.layers.mask&-3;let je=le.parent,Be=ee.cameras;te(ee,je);for(let et=0;et<Be.length;et++)te(Be[et],je);ee.projectionMatrix.copy(D.projectionMatrix),ee.projectionMatrixInverse.copy(D.projectionMatrixInverse),G===null&&le.isPerspectiveCamera&&(G={camera:le,fov:le.fov,zoom:le.zoom}),fe(le,ee,je)};function fe(le,Fe,xe){xe===null?le.matrix.copy(Fe.matrixWorld):(le.matrix.copy(xe.matrixWorld),le.matrix.invert(),le.matrix.multiply(Fe.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(Fe.projectionMatrix),le.projectionMatrixInverse.copy(Fe.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=So*2*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)}this.getCamera=function(){return ee},this.getFoveation=function(){if(!(m===null&&g===null))return u},this.setFoveation=function(le){u=le,m!==null&&(m.fixedFoveation=le),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=le)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(ee)},this.getCameraTexture=function(le){return v[le]};let ge=null;function We(le,Fe){if(p=Fe.getViewerPose(h||a),S=Fe,p!==null){let xe=p.views;g!==null&&(e.setRenderTargetFramebuffer(y,g.framebuffer),e.setRenderTarget(y));let je=!1;xe.length!==ee.cameras.length&&(ee.cameras.length=0,je=!0);for(let tt=0;tt<xe.length;tt++){let Mt=xe[tt],Et=null;if(g!==null)Et=g.getViewport(Mt);else{let Le=x.getViewSubImage(m,Mt);Et=Le.viewport,tt===0&&(e.setRenderTargetTextures(y,Le.colorTexture,Le.depthStencilTexture),e.setRenderTarget(y))}let pe=W[tt];pe===void 0&&(pe=new pn,pe.layers.enable(tt),pe.viewport=new Jt,W[tt]=pe),pe.matrix.fromArray(Mt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(Mt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(Et.x,Et.y,Et.width,Et.height),tt===0&&(ee.matrix.copy(pe.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale)),je===!0&&ee.cameras.push(pe)}let Be=s.enabledFeatures;if(Be&&Be.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){x=n.getBinding();let tt=x.getDepthInformation(xe[0]);tt&&tt.isValid&&tt.texture&&M.init(tt,s.renderState)}if(Be&&Be.includes("camera-access")&&A){e.state.unbindTexture(),x=n.getBinding();for(let tt=0;tt<xe.length;tt++){let Mt=xe[tt].camera;if(Mt){let Et=v[Mt];Et||(Et=new Wr,v[Mt]=Et);let pe=x.getCameraImage(Mt);Et.sourceTexture=pe}}}}for(let xe=0;xe<T.length;xe++){let je=E[xe],Be=T[xe];je!==null&&Be!==void 0&&Be.update(je,Fe,h||a)}ge&&ge(le,Fe),Fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Fe}),S=null}let Qe=new Xf;Qe.setAnimationLoop(We),this.setAnimationLoop=function(le){ge=le},this.dispose=function(){}}},__=new Ot,td=new ft;td.set(-1,0,0,0,1,0,0,0,1);function v_(i,e){function t(M,v){M.matrixAutoUpdate===!0&&M.updateMatrix(),v.value.copy(M.matrix)}function n(M,v){v.color.getRGB(M.fogColor.value,fh(i)),v.isFog?(M.fogNear.value=v.near,M.fogFar.value=v.far):v.isFogExp2&&(M.fogDensity.value=v.density)}function s(M,v,c,I,y){v.isNodeMaterial?v.uniformsNeedUpdate=!1:v.isMeshBasicMaterial?r(M,v):v.isMeshLambertMaterial?(r(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshToonMaterial?(r(M,v),x(M,v)):v.isMeshPhongMaterial?(r(M,v),p(M,v),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)):v.isMeshStandardMaterial?(r(M,v),m(M,v),v.isMeshPhysicalMaterial&&g(M,v,y)):v.isMeshMatcapMaterial?(r(M,v),S(M,v)):v.isMeshDepthMaterial?r(M,v):v.isMeshDistanceMaterial?(r(M,v),A(M,v)):v.isMeshNormalMaterial?r(M,v):v.isLineBasicMaterial?(a(M,v),v.isLineDashedMaterial&&o(M,v)):v.isPointsMaterial?u(M,v,c,I):v.isSpriteMaterial?h(M,v):v.isShadowMaterial?(M.color.value.copy(v.color),M.opacity.value=v.opacity):v.isShaderMaterial&&(v.uniformsNeedUpdate=!1)}function r(M,v){M.opacity.value=v.opacity,v.color&&M.diffuse.value.copy(v.color),v.emissive&&M.emissive.value.copy(v.emissive).multiplyScalar(v.emissiveIntensity),v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.bumpMap&&(M.bumpMap.value=v.bumpMap,t(v.bumpMap,M.bumpMapTransform),M.bumpScale.value=v.bumpScale,v.side===xn&&(M.bumpScale.value*=-1)),v.normalMap&&(M.normalMap.value=v.normalMap,t(v.normalMap,M.normalMapTransform),M.normalScale.value.copy(v.normalScale),v.side===xn&&M.normalScale.value.negate()),v.displacementMap&&(M.displacementMap.value=v.displacementMap,t(v.displacementMap,M.displacementMapTransform),M.displacementScale.value=v.displacementScale,M.displacementBias.value=v.displacementBias),v.emissiveMap&&(M.emissiveMap.value=v.emissiveMap,t(v.emissiveMap,M.emissiveMapTransform)),v.specularMap&&(M.specularMap.value=v.specularMap,t(v.specularMap,M.specularMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest);let c=e.get(v),I=c.envMap,y=c.envMapRotation;I&&(M.envMap.value=I,M.envMapRotation.value.setFromMatrix4(__.makeRotationFromEuler(y)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(td),M.reflectivity.value=v.reflectivity,M.ior.value=v.ior,M.refractionRatio.value=v.refractionRatio),v.lightMap&&(M.lightMap.value=v.lightMap,M.lightMapIntensity.value=v.lightMapIntensity,t(v.lightMap,M.lightMapTransform)),v.aoMap&&(M.aoMap.value=v.aoMap,M.aoMapIntensity.value=v.aoMapIntensity,t(v.aoMap,M.aoMapTransform))}function a(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform))}function o(M,v){M.dashSize.value=v.dashSize,M.totalSize.value=v.dashSize+v.gapSize,M.scale.value=v.scale}function u(M,v,c,I){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.size.value=v.size*c,M.scale.value=I*.5,v.map&&(M.map.value=v.map,t(v.map,M.uvTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function h(M,v){M.diffuse.value.copy(v.color),M.opacity.value=v.opacity,M.rotation.value=v.rotation,v.map&&(M.map.value=v.map,t(v.map,M.mapTransform)),v.alphaMap&&(M.alphaMap.value=v.alphaMap,t(v.alphaMap,M.alphaMapTransform)),v.alphaTest>0&&(M.alphaTest.value=v.alphaTest)}function p(M,v){M.specular.value.copy(v.specular),M.shininess.value=Math.max(v.shininess,1e-4)}function x(M,v){v.gradientMap&&(M.gradientMap.value=v.gradientMap)}function m(M,v){M.metalness.value=v.metalness,v.metalnessMap&&(M.metalnessMap.value=v.metalnessMap,t(v.metalnessMap,M.metalnessMapTransform)),M.roughness.value=v.roughness,v.roughnessMap&&(M.roughnessMap.value=v.roughnessMap,t(v.roughnessMap,M.roughnessMapTransform)),v.envMap&&(M.envMapIntensity.value=v.envMapIntensity)}function g(M,v,c){M.ior.value=v.ior,v.diffuseRoughness>0&&(M.diffuseRoughness.value=v.diffuseRoughness,v.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=v.diffuseRoughnessMap,t(v.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),v.sheen>0&&(M.sheenColor.value.copy(v.sheenColor).multiplyScalar(v.sheen),M.sheenRoughness.value=v.sheenRoughness,v.sheenColorMap&&(M.sheenColorMap.value=v.sheenColorMap,t(v.sheenColorMap,M.sheenColorMapTransform)),v.sheenRoughnessMap&&(M.sheenRoughnessMap.value=v.sheenRoughnessMap,t(v.sheenRoughnessMap,M.sheenRoughnessMapTransform))),v.clearcoat>0&&(M.clearcoat.value=v.clearcoat,M.clearcoatRoughness.value=v.clearcoatRoughness,v.clearcoatMap&&(M.clearcoatMap.value=v.clearcoatMap,t(v.clearcoatMap,M.clearcoatMapTransform)),v.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=v.clearcoatRoughnessMap,t(v.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),v.clearcoatNormalMap&&(M.clearcoatNormalMap.value=v.clearcoatNormalMap,t(v.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(v.clearcoatNormalScale),v.side===xn&&M.clearcoatNormalScale.value.negate())),v.dispersion>0&&(M.dispersion.value=v.dispersion),v.retroreflectivity>0&&(M.retroreflectivity.value=v.retroreflectivity),v.iridescence>0&&(M.iridescence.value=v.iridescence,M.iridescenceIOR.value=v.iridescenceIOR,M.iridescenceThicknessMinimum.value=v.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=v.iridescenceThicknessMaximum,v.iridescenceMap&&(M.iridescenceMap.value=v.iridescenceMap,t(v.iridescenceMap,M.iridescenceMapTransform)),v.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=v.iridescenceThicknessMap,t(v.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),v.transmission>0&&(M.transmission.value=v.transmission,M.transmissionSamplerMap.value=c.texture,M.transmissionSamplerSize.value.set(c.width,c.height),v.transmissionMap&&(M.transmissionMap.value=v.transmissionMap,t(v.transmissionMap,M.transmissionMapTransform)),M.thickness.value=v.thickness,v.thicknessMap&&(M.thicknessMap.value=v.thicknessMap,t(v.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=v.attenuationDistance,M.attenuationColor.value.copy(v.attenuationColor)),v.anisotropy>0&&(M.anisotropyVector.value.set(v.anisotropy*Math.cos(v.anisotropyRotation),v.anisotropy*Math.sin(v.anisotropyRotation)),v.anisotropyMap&&(M.anisotropyMap.value=v.anisotropyMap,t(v.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=v.specularIntensity,M.specularColor.value.copy(v.specularColor),v.specularColorMap&&(M.specularColorMap.value=v.specularColorMap,t(v.specularColorMap,M.specularColorMapTransform)),v.specularIntensityMap&&(M.specularIntensityMap.value=v.specularIntensityMap,t(v.specularIntensityMap,M.specularIntensityMapTransform))}function S(M,v){v.matcap&&(M.matcap.value=v.matcap)}function A(M,v){let c=e.get(v).light;M.referencePosition.value.setFromMatrixPosition(c.matrixWorld),M.nearDistance.value=c.shadow.camera.near,M.farDistance.value=c.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function y_(i,e,t,n){let s={},r={};function a(c,I){let y=I.program;n.uniformBlockBinding(c,y,s[c.id])}function o(c,I){let y=s[c.id];y===void 0&&(S(c),y=u(c),s[c.id]=y,c.addEventListener("dispose",M));let T=I.program;n.updateUBOMapping(c,T);let E=e.render.frame;r[c.id]!==E&&(h(c),r[c.id]=E)}function u(c){let I=i.createBuffer(),y=c.__size,T=c.usage;return i.bindBuffer(i.UNIFORM_BUFFER,I),i.bufferData(i.UNIFORM_BUFFER,y,T),i.bindBuffer(i.UNIFORM_BUFFER,null),I}function h(c){let I=s[c.id],y=c.uniforms,T=c.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let E=0,_=y.length;E<_;E++){let R=y[E];if(Array.isArray(R))for(let G=0,D=R.length;G<D;G++)p(R[G],E,G,T);else p(R,E,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(c,I,y,T){if(m(c,I,y,T)===!0){let E=c.__offset,_=c.value;if(Array.isArray(_)){let R=0;for(let G=0;G<_.length;G++){let D=_[G],F=A(D,!0);x(D,c.__data,R),R+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else x(_,c.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,E,c.__data)}}function x(c,I,y){typeof c=="number"||typeof c=="boolean"?I[y]=c:c.isMatrix3?(I[y]=c.elements[0],I[y+1]=c.elements[1],I[y+2]=c.elements[2],I[y+3]=0,I[y+4]=c.elements[3],I[y+5]=c.elements[4],I[y+6]=c.elements[5],I[y+7]=0,I[y+8]=c.elements[6],I[y+9]=c.elements[7],I[y+10]=c.elements[8],I[y+11]=0):ArrayBuffer.isView(c)?I.set(c.subarray(0,I.length-y),y):c.toArray(I,y)}function m(c,I,y,T){let E=c.value,_=I+"_"+y;if(Array.isArray(E)){T[_]===void 0&&(T[_]=[]);let R=T[_],G=!1;for(let D=0;D<E.length;D++)g(E[D],R,D)===!0&&(G=!0);return G}return g(E,T,_)}function g(c,I,y){if(I[y]===void 0)return typeof c=="number"||typeof c=="boolean"?I[y]=c:ArrayBuffer.isView(c)?I[y]=c.slice():I[y]=c.clone(),!0;{let T=I[y];if(typeof c=="number"||typeof c=="boolean"){if(T!==c)return I[y]=c,!0}else{if(ArrayBuffer.isView(c))return!0;if(T.equals(c)===!1)return T.copy(c),!0}}return!1}function S(c){let I=c.uniforms,y=0,T=16;for(let _=0,R=I.length;_<R;_++){let G=Array.isArray(I[_])?I[_]:[I[_]];for(let D=0,F=G.length;D<F;D++){let W=G[D],ee=Array.isArray(W.value)?W.value:[W.value],O=Array.isArray(I[_])||Array.isArray(W.value),J=y;for(let $=0,ye=ee.length;$<ye;$++){let te=ee[$],fe=A(te,O),ge=y%T,We=ge%fe.boundary,Qe=ge+We;y+=We,Qe!==0&&T-Qe<fe.storage&&(y+=T-Qe),$===0&&(J=y),y+=fe.storage}let re=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new re((y-J)/Float32Array.BYTES_PER_ELEMENT),W.__offset=J}}let E=y%T;return E>0&&(y+=T-E),c.__size=y,c.__cache={},this}function A(c,I){let y={boundary:0,storage:0};return typeof c=="number"||typeof c=="boolean"?(y.boundary=4,y.storage=4):c.isVector2?(y.boundary=8,y.storage=8):c.isVector3||c.isColor?(y.boundary=16,y.storage=12):c.isVector4?(y.boundary=16,y.storage=16):c.isMatrix3?(y.boundary=16,y.storage=48):c.isMatrix4?(y.boundary=16,y.storage=64):c.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(c)?(y.boundary=16,y.storage=c.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",c),I===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function M(c){let I=c.target;I.removeEventListener("dispose",M),i.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function v(){for(let c in s)i.deleteBuffer(s[c]);s={},r={}}return{bind:a,update:o,dispose:v}}var M_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),xi=null;function S_(){return xi===null&&(xi=new kr(M_,16,16,Ji,ri),xi.name="DFG_LUT",xi.minFilter=An,xi.magFilter=An,xi.wrapS=ui,xi.wrapT=ui,xi.generateMipmaps=!1,xi.needsUpdate=!0),xi}var Ol=class{constructor(e={}){let{canvas:t=uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:m=!1,outputBufferType:g=Ln}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=n.getContextAttributes().alpha}else S=a;let A=g,M=new Set([sl,il,nl]),v=new Set([Ln,si,sr,ps,jo,el]),c=new Uint32Array(4),I=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},T=null,E=null,_=[],R=[],G=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,F=!1,W=null,ee=null,O=null,J=null;this._outputColorSpace=bn;let re=0,$=0,ye=null,te=-1,fe=null,ge=new Jt,We=new Jt,Qe=null,le=new dt(0),Fe=0,xe=t.width,je=t.height,Be=1,et=null,kt=null,tt=new Jt(0,0,xe,je),Mt=new Jt(0,0,xe,je),Et=!1,pe=new Wi,Le=new Ro,Ie=!1,Ee=!1,ve=new Ot,it=new H,ae=new Jt,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xt=!1;function Ct(){return ye===null?Be:1}let z=n;function Yt(w,B){return t.getContext(w,B)}let yt,pt,we,Xt,Je,nt,P,b,q,Me,ue,Te,_e,j,he,Se,N,ce,ne,me,be,Re,Ze;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:u,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",$e,!1),t.addEventListener("webglcontextrestored",st,!1),t.addEventListener("webglcontextcreationerror",Oe,!1),z===null){let B="webgl2";if(z=Yt(B,w),z===null)throw Yt(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mt()}catch(w){throw t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),ht("WebGLRenderer: "+w.message),w}function mt(){yt=new Dg(z),yt.init(),be=new m_(z,yt),pt=new Sg(z,yt,e,be),we=new d_(z,yt),pt.reversedDepthBuffer&&m&&we.buffers.depth.setReversed(!0),ee=z.createFramebuffer(),O=z.createFramebuffer(),J=z.createFramebuffer(),Xt=new Fg(z),Je=new jx,nt=new p_(z,yt,we,Je,pt,be,Xt),P=new Lg(D),b=new Bp(z),Re=new yg(z,b),q=new Ng(z,b,Xt,Re),Me=new Bg(z,q,b,Re,Xt),ce=new Og(z,pt,nt),he=new bg(Je),ue=new Qx(D,P,yt,pt,Re,he),Te=new v_(D,Je),_e=new t_,j=new o_(yt),N=new vg(D,P,we,Me,S,u),Se=new f_(D,Me,pt),Ze=new y_(z,Xt,pt,we),ne=new Mg(z,yt,Xt),me=new Ug(z,yt,Xt),Xt.programs=ue.programs,D.capabilities=pt,D.extensions=yt,D.properties=Je,D.renderLists=_e,D.shadowMap=Se,D.state=we,D.info=Xt}A!==Ln&&(G=new kg(A,t.width,t.height,o,s,r));let de=new wh(D,z);this.xr=de,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let w=yt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=yt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Be},this.setPixelRatio=function(w){w!==void 0&&(Be=w,this.setSize(xe,je,!1))},this.getSize=function(w){return w.set(xe,je)},this.setSize=function(w,B,K=!0){if(de.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}xe=w,je=B,t.width=Math.floor(w*Be),t.height=Math.floor(B*Be),K===!0&&(t.style.width=w+"px",t.style.height=B+"px"),G!==null&&G.setSize(t.width,t.height),this.setViewport(0,0,w,B)},this.getDrawingBufferSize=function(w){return w.set(xe*Be,je*Be).floor()},this.setDrawingBufferSize=function(w,B,K){xe=w,je=B,Be=K,t.width=Math.floor(w*K),t.height=Math.floor(B*K),this.setViewport(0,0,w,B)},this.setEffects=function(w){if(A===Ln){ht("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let B=0;B<w.length;B++)if(w[B].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}G.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(ge)},this.getViewport=function(w){return w.copy(tt)},this.setViewport=function(w,B,K,X){w.isVector4?tt.set(w.x,w.y,w.z,w.w):tt.set(w,B,K,X),we.viewport(ge.copy(tt).multiplyScalar(Ct()).round())},this.getScissor=function(w){return w.copy(Mt)},this.setScissor=function(w,B,K,X){w.isVector4?Mt.set(w.x,w.y,w.z,w.w):Mt.set(w,B,K,X),we.scissor(We.copy(Mt).multiplyScalar(Ct()).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){we.setScissorTest(Et=w)},this.setOpaqueSort=function(w){et=w},this.setTransparentSort=function(w){kt=w},this.getClearColor=function(w){return w.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(w=!0,B=!0,K=!0){let X=0;if(w){let Y=!1;if(ye!==null){let Ue=ye.texture.format;Y=M.has(Ue)}if(Y){let Ue=ye.texture.type,Ve=v.has(Ue),Ce=N.getClearColor(),se=N.getClearAlpha(),Xe=Ce.r,ot=Ce.g,ct=Ce.b;Ve?(c[0]=Xe,c[1]=ot,c[2]=ct,c[3]=se,z.clearBufferuiv(z.COLOR,0,c)):(I[0]=Xe,I[1]=ot,I[2]=ct,I[3]=se,z.clearBufferiv(z.COLOR,0,I))}else X|=z.COLOR_BUFFER_BIT}B&&(X|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(X|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&z.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),W=w},this.dispose=function(){t.removeEventListener("webglcontextlost",$e,!1),t.removeEventListener("webglcontextrestored",st,!1),t.removeEventListener("webglcontextcreationerror",Oe,!1),N.dispose(),_e.dispose(),j.dispose(),nt.dispose(),Je.dispose(),P.dispose(),Me.dispose(),q.dispose(),Re.dispose(),Ze.dispose(),ue.dispose(),de.dispose(),de.removeEventListener("sessionstart",Sa),de.removeEventListener("sessionend",ba),oi.stop()};function $e(w){w.preventDefault(),ch("WebGLRenderer: Context Lost."),F=!0}function st(){ch("WebGLRenderer: Context Restored."),F=!1;let w=Xt.autoReset,B=Se.enabled,K=Se.autoUpdate,X=Se.needsUpdate,Y=Se.type;mt(),Xt.autoReset=w,Se.enabled=B,Se.autoUpdate=K,Se.needsUpdate=X,Se.type=Y}function Oe(w){ht("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Dt(w){let B=w.target;B.removeEventListener("dispose",Dt),nn(B)}function nn(w){$t(w),Je.remove(w)}function $t(w){let B=Je.get(w).programs;B!==void 0&&(B.forEach(function(K){ue.releaseProgram(K)}),w.isShaderMaterial&&ue.releaseShaderCache(w))}this.renderBufferDirect=function(w,B,K,X,Y,Ue){B===null&&(B=gt);let Ve=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,Ce=Ta(w,B,K,X,Y);we.setMaterial(X,Ve);let se=K.index,Xe=1;if(X.wireframe===!0){if(se=q.getWireframeAttribute(K),se===void 0)return;Xe=2}let ot=K.drawRange,ct=K.attributes.position,qe=ot.start*Xe,_t=(ot.start+ot.count)*Xe;Ue!==null&&(qe=Math.max(qe,Ue.start*Xe),_t=Math.min(_t,(Ue.start+Ue.count)*Xe)),se!==null?(qe=Math.max(qe,0),_t=Math.min(_t,se.count)):ct!=null&&(qe=Math.max(qe,0),_t=Math.min(_t,ct.count));let en=_t-qe;if(en<0||en===1/0)return;Re.setup(Y,X,Ce,K,se);let wt,ut=ne;if(se!==null&&(wt=b.get(se),ut=me,ut.setIndex(wt)),Y.isMesh)X.wireframe===!0?(we.setLineWidth(X.wireframeLinewidth*Ct()),ut.setMode(z.LINES)):ut.setMode(z.TRIANGLES);else if(Y.isLine){let qt=X.linewidth;qt===void 0&&(qt=1),we.setLineWidth(qt*Ct()),Y.isLineSegments?ut.setMode(z.LINES):Y.isLineLoop?ut.setMode(z.LINE_LOOP):ut.setMode(z.LINE_STRIP)}else Y.isPoints?ut.setMode(z.POINTS):Y.isSprite&&ut.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(yt.get("WEBGL_multi_draw"))ut.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let qt=Y._multiDrawStarts,Ye=Y._multiDrawCounts,sn=Y._multiDrawCount,It=se?b.get(se).bytesPerElement:1,vi=Je.get(X).currentProgram.getUniforms();for(let tn=0;tn<sn;tn++)vi.setValue(z,"_gl_DrawID",tn),ut.render(qt[tn]/It,Ye[tn])}else if(Y.isInstancedMesh)ut.renderInstances(qe,en,Y.count);else if(K.isInstancedBufferGeometry){let qt=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,Ye=Math.min(K.instanceCount,qt);ut.renderInstances(qe,en,Ye)}else ut.render(qe,en)};function xs(w,B,K,X){W!==null&&w.isNodeMaterial&&W.setObject(X,w),Ie===!0&&he.setState(w,K,!1),w.transparent===!0&&w.side===Pn&&w.forceSinglePass===!1?(w.side=xn,w.needsUpdate=!0,Qi(w,B,X),w.side=Zi,w.needsUpdate=!0,Qi(w,B,X),w.side=Pn):Qi(w,B,X)}this.compile=function(w,B,K=null){K===null&&(K=w),W!==null&&W.renderStart(w,B,K),E=j.get(K),E.init(B),R.push(E),K.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),w!==K&&w.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(E.pushLight(Y),Y.castShadow&&E.pushShadow(Y))}),E.setupLights(),W!==null&&W.updateLights(E.state.lightsArray),Ee=this.localClippingEnabled,Ie=he.init(this.clippingPlanes,Ee),Ie===!0&&he.setGlobalState(this.clippingPlanes,B),W!==null&&Se.render(E.state.shadowsArray,K,B);let X=new Set;return w.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let Ue=Y.material;if(Ue)if(Array.isArray(Ue))for(let Ve=0;Ve<Ue.length;Ve++){let Ce=Ue[Ve];xs(Ce,K,B,Y),X.add(Ce)}else xs(Ue,K,B,Y),X.add(Ue)}),E=R.pop(),W!==null&&W.renderEnd(),X},this.compileAsync=function(w,B,K=null){let X=this.compile(w,B,K);return new Promise(Y=>{function Ue(){if(X.forEach(function(Ve){let se=Je.get(Ve).currentProgram;(se===void 0||se.isReady())&&X.delete(Ve)}),X.size===0){Y(w);return}setTimeout(Ue,10)}yt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let _s=null;function hr(w){_s&&_s(w)}function Sa(){oi.stop()}function ba(){oi.start()}let oi=new Xf;oi.setAnimationLoop(hr),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(w){_s=w,de.setAnimationLoop(w),w===null?oi.stop():oi.start()},de.addEventListener("sessionstart",Sa),de.addEventListener("sessionend",ba),this.render=function(w,B){if(B!==void 0&&B.isCamera!==!0){ht("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;W!==null&&W.renderStart(w,B);let K=de.enabled===!0&&de.isPresenting===!0,X=G!==null&&(ye===null||K)&&G.begin(D,ye);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),de.enabled===!0&&de.isPresenting===!0&&(G===null||G.isCompositing()===!1)&&(de.cameraAutoUpdate===!0&&de.updateCamera(B),B=de.getCamera()),w.isScene===!0&&w.onBeforeRender(D,w,B,ye),E=j.get(w,R.length),E.init(B),E.state.textureUnits=nt.getTextureUnits(),R.push(E),ve.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Le.setFromArrayCamera(B):pe.setFromProjectionMatrix(ve,Wn,B.reversedDepth),Ee=this.localClippingEnabled,Ie=he.init(this.clippingPlanes,Ee),T=_e.get(w,_.length),T.init(),_.push(T),this.info.render.frame++,de.enabled===!0&&de.isPresenting===!0){let Ve=D.xr.getDepthSensingMesh();Ve!==null&&$i(Ve,B,-1/0,D.sortObjects)}$i(w,B,0,D.sortObjects),T.finish(),W!==null&&W.updateLights(E.state.lightsArray),D.sortObjects===!0&&T.sort(et,kt),xt=de.enabled===!1||de.isPresenting===!1||de.hasDepthSensing()===!1,xt&&N.addToRenderList(T,w),this.info.autoReset===!0&&this.info.reset(),Ie===!0&&he.beginShadows();let Y=E.state.shadowsArray;if(Se.render(Y,w,B),Ie===!0&&he.endShadows(),(X&&G.hasRenderPass())===!1){let Ve=T.opaque,Ce=T.transmissive;if(E.setupLights(),B.isArrayCamera){let se=B.cameras;if(Ce.length>0)for(let Xe=0,ot=se.length;Xe<ot;Xe++){let ct=se[Xe];vs(Ve,Ce,w,ct)}xt&&N.render(w);for(let Xe=0,ot=se.length;Xe<ot;Xe++){let ct=se[Xe];Ea(T,w,ct,ct.viewport)}}else Ce.length>0&&vs(Ve,Ce,w,B),xt&&N.render(w),Ea(T,w,B)}ye!==null&&$===0&&(nt.updateMultisampleRenderTarget(ye),nt.updateRenderTargetMipmap(ye)),X&&G.end(D),w.isScene===!0&&w.onAfterRender(D,w,B),Re.resetDefaultState(),te=-1,fe=null,R.pop(),R.length>0?(E=R[R.length-1],nt.setTextureUnits(E.state.textureUnits),Ie===!0&&he.setGlobalState(D.clippingPlanes,E.state.camera)):E=null,_.pop(),_.length>0?T=_[_.length-1]:T=null,W!==null&&W.renderEnd()};function $i(w,B,K,X){if(w.visible===!1)return;if(w.layers.test(B.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(B);else if(w.isLight)E.pushLight(w),w.castShadow&&E.pushShadow(w);else if(w.isSprite){let Ve=B.isArrayCamera?Le:pe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){X&&ae.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ve);let Ce=Me.update(w),se=w.material;se.visible&&T.push(w,Ce,se,K,ae.z,null,B)}}else if(w.isMesh||w.isLine||w.isPoints){let Ve=B.isArrayCamera?Le:pe;if(!w.frustumCulled||w.intersectsFrustum(Ve)){let Ce=Me.update(w),se=w.material;if(X&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ae.copy(w.boundingSphere.center)):(Ce.boundingSphere===null&&Ce.computeBoundingSphere(),ae.copy(Ce.boundingSphere.center)),ae.applyMatrix4(w.matrixWorld).applyMatrix4(ve)),Array.isArray(se)){let Xe=Ce.groups;for(let ot=0,ct=Xe.length;ot<ct;ot++){let qe=Xe[ot],_t=se[qe.materialIndex];_t&&_t.visible&&T.push(w,Ce,_t,K,ae.z,qe,B)}}else se.visible&&T.push(w,Ce,se,K,ae.z,null,B)}}}let Ue=w.children;for(let Ve=0,Ce=Ue.length;Ve<Ce;Ve++)$i(Ue[Ve],B,K,X)}function Ea(w,B,K,X){let{opaque:Y,transmissive:Ue,transparent:Ve}=w;E.setupLightsView(K),Ie===!0&&he.setGlobalState(D.clippingPlanes,K),X&&we.viewport(ge.copy(X)),Y.length>0&&Ki(Y,B,K),Ue.length>0&&Ki(Ue,B,K),Ve.length>0&&Ki(Ve,B,K),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function vs(w,B,K,X){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[X.id]===void 0){let qe=yt.has("EXT_color_buffer_half_float")||yt.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[X.id]=new Cn(1,1,{generateMipmaps:!0,type:qe?ri:Ln,minFilter:Pi,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Rt.workingColorSpace})}let Ue=E.state.transmissionRenderTarget[X.id],Ve=X.viewport||ge;Ue.setSize(Ve.z*D.transmissionResolutionScale,Ve.w*D.transmissionResolutionScale);let Ce=D.getRenderTarget(),se=D.getActiveCubeFace(),Xe=D.getActiveMipmapLevel();D.setRenderTarget(Ue),D.getClearColor(le),Fe=D.getClearAlpha(),Fe<1&&D.setClearColor(16777215,.5),D.clear(),xt&&N.render(K);let ot=D.toneMapping;D.toneMapping=gi;let ct=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),E.setupLightsView(X),Ie===!0&&he.setGlobalState(D.clippingPlanes,X),Ki(w,K,X),nt.updateMultisampleRenderTarget(Ue),nt.updateRenderTargetMipmap(Ue),yt.has("WEBGL_multisampled_render_to_texture")===!1){let qe=!1;for(let _t=0,en=B.length;_t<en;_t++){let wt=B[_t],{object:ut,geometry:qt,material:Ye,group:sn}=wt;if(Ye.side===Pn&&ut.layers.test(X.layers)){let It=Ye.side;Ye.side=xn,Ye.needsUpdate=!0,ys(ut,K,X,qt,Ye,sn),Ye.side=It,Ye.needsUpdate=!0,qe=!0}}qe===!0&&(nt.updateMultisampleRenderTarget(Ue),nt.updateRenderTargetMipmap(Ue))}D.setRenderTarget(Ce,se,Xe),D.setClearColor(le,Fe),ct!==void 0&&(X.viewport=ct),D.toneMapping=ot}function Ki(w,B,K){let X=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,Ue=w.length;Y<Ue;Y++){let Ve=w[Y],{object:Ce,geometry:se,group:Xe}=Ve,ot=Ve.material;ot.allowOverride===!0&&X!==null&&(ot=X),Ce.layers.test(K.layers)&&ys(Ce,B,K,se,ot,Xe)}}function ys(w,B,K,X,Y,Ue){W!==null&&Y.isNodeMaterial&&W.setObject(w,Y),w.onBeforeRender(D,B,K,X,Y,Ue),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),Y.onBeforeRender(D,B,K,X,w,Ue),Y.transparent===!0&&Y.side===Pn&&Y.forceSinglePass===!1?(Y.side=xn,Y.needsUpdate=!0,D.renderBufferDirect(K,B,X,Y,w,Ue),Y.side=Zi,Y.needsUpdate=!0,D.renderBufferDirect(K,B,X,Y,w,Ue),Y.side=Pn):D.renderBufferDirect(K,B,X,Y,w,Ue),w.onAfterRender(D,B,K,X,Y,Ue)}function Ms(w){let B=0;for(let K of w)K.texture!==null&&B++;return B}function Qi(w,B,K){B.isScene!==!0&&(B=gt);let X=Je.get(w),Y=E.state.lights,Ue=E.state.shadowsArray,Ve=Y.state.version,Ce=ue.getParameters(w,Y.state,Ue,B,K,E.state.lightProbeGridArray),se=ue.getProgramCacheKey(Ce),Xe=X.programs;X.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?B.environment:null,X.fog=B.fog;let ot=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;X.envMap=P.get(w.envMap||X.environment,ot),X.envMapRotation=X.environment!==null&&w.envMap===null?B.environmentRotation:w.envMapRotation,Xe===void 0&&(w.addEventListener("dispose",Dt),Xe=new Map,X.programs=Xe,X.programVariants=new Map);let ct=Xe.get(se);if(ct!==void 0){if(X.currentProgram===ct&&X.lightsStateVersion===Ve)return wn(w,Ce),ct}else Ce.uniforms=ue.getUniforms(w),W!==null&&w.isNodeMaterial&&W.build(w,K,Ce),w.onBeforeCompile(Ce,D),ct=ue.acquireProgram(Ce,se),Xe.set(se,ct),X.uniforms=Ce.uniforms;let qe=X.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(qe.clippingPlanes=he.uniform),wn(w,Ce),X.needsLights=at(w),X.lightsStateVersion=Ve,X.needsLights&&(qe.ambientLightColor.value=Y.state.ambient,qe.lightProbe.value=Y.state.probe,qe.sunLights.value=Y.state.sun,qe.sunLightShadows.value=Y.state.sunShadow,qe.directionalLights.value=Y.state.directional,qe.directionalLightShadows.value=Y.state.directionalShadow,qe.spotLights.value=Y.state.spot,qe.spotLightShadows.value=Y.state.spotShadow,qe.rectAreaLights.value=Y.state.rectArea,qe.ltc_1.value=Y.state.rectAreaLTC1,qe.ltc_2.value=Y.state.rectAreaLTC2,qe.pointLights.value=Y.state.point,qe.pointLightShadows.value=Y.state.pointShadow,qe.hemisphereLights.value=Y.state.hemi,qe.sunShadowMatrix.value=Y.state.sunShadowMatrix,qe.sunShadowCascade.value=Y.state.sunShadowCascade,qe.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,qe.spotLightMatrix.value=Y.state.spotLightMatrix,qe.spotLightMap.value=Y.state.spotLightMap,qe.pointShadowMatrix.value=Y.state.pointShadowMatrix),X.numLightProbeGrids=Ms(E.state.lightProbeGridArray),X.currentProgram=ct,X.uniformsList=null,ct}function wa(w,B,K,X,Y){let Ue=Je.get(w),Ve=Ue.currentProgram.id+","+X+","+Y,Ce=Ue.programVariants.get(Ve);return Ce===void 0?(Ce=Qi(w,B,K),Ue.programVariants.set(Ve,Ce)):(Ue.currentProgram=Ce,Ue.uniformsList=null,Ue.outputColorSpace=X,Ue.toneMapping=Y),Ce}function Ss(w){if(w.uniformsList===null){let B=w.currentProgram.getUniforms();w.uniformsList=ar.seqWithValue(B.seq,w.uniforms)}return w.uniformsList}function wn(w,B){let K=Je.get(w);K.outputColorSpace=B.outputColorSpace,K.batching=B.batching,K.batchingColor=B.batchingColor,K.instancing=B.instancing,K.instancingColor=B.instancingColor,K.instancingMorph=B.instancingMorph,K.skinning=B.skinning,K.morphTargets=B.morphTargets,K.morphNormals=B.morphNormals,K.morphColors=B.morphColors,K.morphTargetsCount=B.morphTargetsCount,K.numClippingPlanes=B.numClippingPlanes,K.numIntersection=B.numClipIntersection,K.vertexAlphas=B.vertexAlphas,K.vertexTangents=B.vertexTangents,K.toneMapping=B.toneMapping}function Ta(w,B,K,X,Y){B.isScene!==!0&&(B=gt),nt.resetTextureUnits();let Ue=B.fog,Ve=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?B.environment:null,Ce=ye===null?D.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Rt.workingColorSpace,se=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Xe=P.get(X.envMap||Ve,se),ot=X.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,ct=!!K.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),qe=!!K.morphAttributes.position,_t=!!K.morphAttributes.normal,en=!!K.morphAttributes.color,wt=gi;X.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(wt=D.toneMapping);let ut=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,qt=ut!==void 0?ut.length:0,Ye=Je.get(X),sn=E.state.lights;if(Ie===!0&&(Ee===!0||w!==fe)){let Gt=w===fe&&X.id===te;he.setState(X,w,Gt)}let It=!1,vi=!1;X.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==sn.state.version||Y.isBatchedMesh&&Ye.batching===!1||!Y.isBatchedMesh&&Ye.batching===!0||Y.isBatchedMesh&&Ye.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Ye.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Ye.instancing===!1||!Y.isInstancedMesh&&Ye.instancing===!0||Y.isSkinnedMesh&&Ye.skinning===!1||!Y.isSkinnedMesh&&Ye.skinning===!0||Y.isInstancedMesh&&Ye.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Ye.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Ye.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Ye.instancingMorph===!1&&Y.morphTexture!==null||Ye.envMap!==Xe||X.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==he.numPlanes||Ye.numIntersection!==he.numIntersection)||Ye.vertexAlphas!==ot||Ye.vertexTangents!==ct||Ye.morphTargets!==qe||Ye.morphNormals!==_t||Ye.morphColors!==en||Ye.morphTargetsCount!==qt||Ye.numLightProbeGrids!==Ms(E.state.lightProbeGridArray)?It=!0:(Ye.outputColorSpace!==Ce||Ye.toneMapping!==wt)&&(vi=!0):(It=!0,Ye.__version=X.version);let tn=Ye.currentProgram;(It===!0||vi===!0)&&(tn=vi===!0?wa(X,B,Y,Ce,wt):Qi(X,B,Y),W&&X.isNodeMaterial&&W.onUpdateProgram(X,tn,Ye));let yi=!1,kn=!1,rt=!1,He=tn.getUniforms(),St=Ye.uniforms;if(we.useProgram(tn.program)&&(yi=!0,kn=!0,rt=!0),X.id!==te&&(te=X.id,kn=!0),yi||fe!==w){we.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),He.setValue(z,"projectionMatrix",w.projectionMatrix),He.setValue(z,"viewMatrix",w.matrixWorldInverse);let Pt=He.map.cameraPosition;Pt!==void 0&&Pt.setValue(z,it.setFromMatrixPosition(w.matrixWorld)),pt.logarithmicDepthBuffer&&He.setValue(z,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&He.setValue(z,"isOrthographic",w.isOrthographicCamera===!0),fe!==w&&(fe=w,kn=!0,rt=!0)}if(Ye.needsLights&&(sn.state.sunShadowMap.length>0&&He.setValue(z,"sunShadowMap",sn.state.sunShadowMap,nt),sn.state.directionalShadowMap.length>0&&He.setValue(z,"directionalShadowMap",sn.state.directionalShadowMap,nt),sn.state.spotShadowMap.length>0&&He.setValue(z,"spotShadowMap",sn.state.spotShadowMap,nt),sn.state.pointShadowMap.length>0&&He.setValue(z,"pointShadowMap",sn.state.pointShadowMap,nt)),Y.isSkinnedMesh){He.setOptional(z,Y,"bindMatrix"),He.setOptional(z,Y,"bindMatrixInverse");let Gt=Y.skeleton;Gt&&(Gt.boneTexture===null&&Gt.computeBoneTexture(),He.setValue(z,"boneTexture",Gt.boneTexture,nt))}Y.isBatchedMesh&&(He.setOptional(z,Y,"batchingTexture"),He.setValue(z,"batchingTexture",Y._matricesTexture,nt),He.setOptional(z,Y,"batchingIdTexture"),He.setValue(z,"batchingIdTexture",Y._indirectTexture,nt),He.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&He.setValue(z,"batchingColorTexture",Y._colorsTexture,nt));let Vt=K.morphAttributes;if((Vt.position!==void 0||Vt.normal!==void 0||Vt.color!==void 0)&&ce.update(Y,K,tn),(kn||Ye.receiveShadow!==Y.receiveShadow)&&(Ye.receiveShadow=Y.receiveShadow,He.setValue(z,"receiveShadow",Y.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&B.environment!==null&&(St.envMapIntensity.value=B.environmentIntensity),St.dfgLUT!==void 0&&(St.dfgLUT.value=S_()),kn){if(He.setValue(z,"toneMappingExposure",D.toneMappingExposure),Ye.needsLights&&_n(St,rt),Ue&&X.fog===!0&&Te.refreshFogUniforms(St,Ue),Te.refreshMaterialUniforms(St,X,Be,je,E.state.transmissionRenderTarget[w.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let Gt=y,Pt=0;for(let Tt of E.state.lightProbeGridArray)Tt.texture!==null&&(Gt.textures[Pt]=Tt.texture,Gt.min[Pt]=Tt.boundingBox.min,Gt.max[Pt]=Tt.boundingBox.max,Gt.resolution[Pt]=Tt.resolution,Pt++);for(let Tt in Gt)Gt[Tt].length=Pt;St.probesSH.value=Gt.textures,St.probesMin.value=Gt.min,St.probesMax.value=Gt.max,St.probesResolution.value=Gt.resolution}ar.upload(z,Ss(Ye),St,nt)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ar.upload(z,Ss(Ye),St,nt),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&He.setValue(z,"center",Y.center),He.setValue(z,"modelViewMatrix",Y.modelViewMatrix),He.setValue(z,"normalMatrix",Y.normalMatrix),He.setValue(z,"modelMatrix",Y.matrixWorld),X.uniformsGroups!==void 0){let Gt=X.uniformsGroups;for(let Pt=0,Tt=Gt.length;Pt<Tt;Pt++){let Ke=Gt[Pt];Ze.update(Ke,tn),Ze.bind(Ke,tn)}}return tn}function _n(w,B){w.ambientLightColor.needsUpdate=B,w.lightProbe.needsUpdate=B,w.sunLights.needsUpdate=B,w.sunLightShadows.needsUpdate=B,w.directionalLights.needsUpdate=B,w.directionalLightShadows.needsUpdate=B,w.pointLights.needsUpdate=B,w.pointLightShadows.needsUpdate=B,w.spotLights.needsUpdate=B,w.spotLightShadows.needsUpdate=B,w.rectAreaLights.needsUpdate=B,w.hemisphereLights.needsUpdate=B}function at(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return $},this.getRenderTarget=function(){return ye},this.setRenderTargetTextures=function(w,B,K){let X=Je.get(w);X.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Je.get(w.texture).__webglTexture=B,Je.get(w.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:K,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,B){let K=Je.get(w);K.__webglFramebuffer=B,K.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(w,B=0,K=0){ye=w,re=B,$=K;let X=null,Y=!1,Ue=!1;if(w){let Ce=Je.get(w);if(Ce.__useDefaultFramebuffer!==void 0){we.bindFramebuffer(z.FRAMEBUFFER,Ce.__webglFramebuffer),ge.copy(w.viewport),We.copy(w.scissor),Qe=w.scissorTest,we.viewport(ge),we.scissor(We),we.setScissorTest(Qe),te=-1;return}else if(Ce.__webglFramebuffer===void 0)nt.setupRenderTarget(w);else if(Ce.__hasExternalTextures)nt.rebindTextures(w,Je.get(w.texture).__webglTexture,Je.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let ot=w.depthTexture;if(Ce.__boundDepthTexture!==ot){if(ot!==null&&Je.has(ot)&&(w.width!==ot.image.width||w.height!==ot.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");nt.setupDepthRenderbuffer(w)}}let se=w.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(Ue=!0);let Xe=Je.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xe[B])?X=Xe[B][K]:X=Xe[B],Y=!0):w.samples>0&&nt.useMultisampledRTT(w)===!1?X=Je.get(w).__webglMultisampledFramebuffer:Array.isArray(Xe)?X=Xe[K]:X=Xe,ge.copy(w.viewport),We.copy(w.scissor),Qe=w.scissorTest}else ge.copy(tt).multiplyScalar(Be).floor(),We.copy(Mt).multiplyScalar(Be).floor(),Qe=Et;if(K!==0&&(X=ee),we.bindFramebuffer(z.FRAMEBUFFER,X)&&we.drawBuffers(w,X),we.viewport(ge),we.scissor(We),we.setScissorTest(Qe),Y){let Ce=Je.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ce.__webglTexture,K)}else if(Ue){let Ce=B;for(let se=0;se<w.textures.length;se++){let Xe=Je.get(w.textures[se]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+se,Xe.__webglTexture,K,Ce)}}else if(w!==null&&K!==0){let Ce=Je.get(w.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Ce.__webglTexture,K)}te=-1};function Aa(w){let B=Je.get(w);return(B.__readFormat!==w.format||B.__readType!==w.type)&&(B.__readFormat=w.format,B.__readType=w.type,B.__formatReadable=pt.textureFormatReadable(w.format),B.__typeReadable=pt.textureTypeReadable(w.type)),B}this.readRenderTargetPixels=function(w,B,K,X,Y,Ue,Ve,Ce=0){if(!(w&&w.isWebGLRenderTarget)){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let se=Je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(se=se[Ve],Array.isArray(se)&&(se=se[0])),se){we.bindFramebuffer(z.FRAMEBUFFER,se);try{let Xe=w.textures[Ce],ot=Xe.format,ct=Xe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let qe=Aa(Xe);if(qe.__formatReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(qe.__typeReadable===!1){ht("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=w.width-X&&K>=0&&K<=w.height-Y&&z.readPixels(B,K,X,Y,be.convert(ot),be.convert(ct),Ue)}finally{let Xe=ye!==null?Je.get(ye).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,Xe)}}},this.readRenderTargetPixelsAsync=async function(w,B,K,X,Y,Ue,Ve,Ce=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let se=Je.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ve!==void 0&&(se=se[Ve],Array.isArray(se)&&(se=se[0])),se)if(B>=0&&B<=w.width-X&&K>=0&&K<=w.height-Y){we.bindFramebuffer(z.FRAMEBUFFER,se);let Xe=w.textures[Ce],ot=Xe.format,ct=Xe.type;w.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Ce);let qe=Aa(Xe);if(qe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(qe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let _t=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.bufferData(z.PIXEL_PACK_BUFFER,Ue.byteLength,z.STREAM_READ),z.readPixels(B,K,X,Y,be.convert(ot),be.convert(ct),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let en=ye!==null?Je.get(ye).__webglFramebuffer:null;we.bindFramebuffer(z.FRAMEBUFFER,en);let wt=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await df(z,wt,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,_t),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,Ue),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(_t),z.deleteSync(wt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,B=null,K=0){let X=Math.pow(2,-K),Y=Math.floor(w.image.width*X),Ue=Math.floor(w.image.height*X),Ve=B!==null?B.x:0,Ce=B!==null?B.y:0;nt.setTexture2D(w,0),z.copyTexSubImage2D(z.TEXTURE_2D,K,0,0,Ve,Ce,Y,Ue),we.unbindTexture()},this.copyTextureToTexture=function(w,B,K=null,X=null,Y=0,Ue=0){let Ve,Ce,se,Xe,ot,ct,qe,_t,en,wt=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(K!==null)Ve=K.max.x-K.min.x,Ce=K.max.y-K.min.y,se=K.isBox3?K.max.z-K.min.z:1,Xe=K.min.x,ot=K.min.y,ct=K.isBox3?K.min.z:0;else{let He=Math.pow(2,-Y);Ve=Math.floor(wt.width*He),Ce=Math.floor(wt.height*He),w.isDataArrayTexture?se=wt.depth:w.isData3DTexture?se=Math.floor(wt.depth*He):se=1,Xe=0,ot=0,ct=0}X!==null?(qe=X.x,_t=X.y,en=X.z):(qe=0,_t=0,en=0);let ut=be.convert(B.format),qt=be.convert(B.type),Ye;B.isData3DTexture?(nt.setTexture3D(B,0),Ye=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(nt.setTexture2DArray(B,0),Ye=z.TEXTURE_2D_ARRAY):(nt.setTexture2D(B,0),Ye=z.TEXTURE_2D),we.activeTexture(z.TEXTURE0),we.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),we.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),we.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let sn=we.getParameter(z.UNPACK_ROW_LENGTH),It=we.getParameter(z.UNPACK_IMAGE_HEIGHT),vi=we.getParameter(z.UNPACK_SKIP_PIXELS),tn=we.getParameter(z.UNPACK_SKIP_ROWS),yi=we.getParameter(z.UNPACK_SKIP_IMAGES);we.pixelStorei(z.UNPACK_ROW_LENGTH,wt.width),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,wt.height),we.pixelStorei(z.UNPACK_SKIP_PIXELS,Xe),we.pixelStorei(z.UNPACK_SKIP_ROWS,ot),we.pixelStorei(z.UNPACK_SKIP_IMAGES,ct);let kn=w.isDataArrayTexture||w.isData3DTexture,rt=B.isDataArrayTexture||B.isData3DTexture;if(w.isDepthTexture){let He=Je.get(w),St=Je.get(B),Vt=Je.get(He.__renderTarget),Gt=Je.get(St.__renderTarget);we.bindFramebuffer(z.READ_FRAMEBUFFER,Vt.__webglFramebuffer),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Pt=0;Pt<se;Pt++)kn&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.get(w).__webglTexture,Y,ct+Pt),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Je.get(B).__webglTexture,Ue,en+Pt)),z.blitFramebuffer(Xe,ot,Xe+Ve,ot+Ce,qe,_t,qe+Ve,_t+Ce,z.DEPTH_BUFFER_BIT,z.NEAREST);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||w.isRenderTargetTexture||Je.has(w)){let He=Je.get(w),St=Je.get(B);we.bindFramebuffer(z.READ_FRAMEBUFFER,O),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,J);for(let Vt=0;Vt<se;Vt++)kn?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,He.__webglTexture,Y,ct+Vt):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,He.__webglTexture,Y),rt?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,St.__webglTexture,Ue,en+Vt):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,Ue),Y!==0?z.blitFramebuffer(Xe,ot,Xe+Ve,ot+Ce,qe,_t,qe+Ve,_t+Ce,z.COLOR_BUFFER_BIT,z.NEAREST):rt?z.copyTexSubImage3D(Ye,Ue,qe,_t,en+Vt,Xe,ot,Ve,Ce):z.copyTexSubImage2D(Ye,Ue,qe,_t,Xe,ot,Ve,Ce);we.bindFramebuffer(z.READ_FRAMEBUFFER,null),we.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else rt?w.isDataTexture||w.isData3DTexture?z.texSubImage3D(Ye,Ue,qe,_t,en,Ve,Ce,se,ut,qt,wt.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Ye,Ue,qe,_t,en,Ve,Ce,se,ut,wt.data):z.texSubImage3D(Ye,Ue,qe,_t,en,Ve,Ce,se,ut,qt,wt):w.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,Ue,qe,_t,Ve,Ce,ut,qt,wt.data):w.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,Ue,qe,_t,wt.width,wt.height,ut,wt.data):z.texSubImage2D(z.TEXTURE_2D,Ue,qe,_t,Ve,Ce,ut,qt,wt);we.pixelStorei(z.UNPACK_ROW_LENGTH,sn),we.pixelStorei(z.UNPACK_IMAGE_HEIGHT,It),we.pixelStorei(z.UNPACK_SKIP_PIXELS,vi),we.pixelStorei(z.UNPACK_SKIP_ROWS,tn),we.pixelStorei(z.UNPACK_SKIP_IMAGES,yi),Ue===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Ye),we.unbindTexture()},this.initRenderTarget=function(w){Je.get(w).__webglFramebuffer===void 0&&nt.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?nt.setTextureCube(w,0):w.isData3DTexture?nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?nt.setTexture2DArray(w,0):nt.setTexture2D(w,0),we.unbindTexture()},this.resetState=function(){re=0,$=0,ye=null,we.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Rt._getUnpackColorSpace()}};var ya=new H;function Jn(i,e,t,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),u=Math.PI/4;ya.copy(e),ya[n]=0,ya.normalize();let h=.5*a/(a+o),p=1-ya.angleTo(i)/u;return Math.sign(ya[t])===1?p*h:o/(a+o)+h+h*(1-p)}var kl=class i extends di{constructor(e=1,t=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let u=new H,h=new H,p=new H(e,t,n).divideScalar(2).subScalar(r),x=this.attributes.position.array,m=this.attributes.normal.array,g=this.attributes.uv.array,S=x.length/6,A=new H,M=.5/a;for(let v=0,c=0;v<x.length;v+=3,c+=2)switch(u.fromArray(x,v),h.copy(u),h.x-=Math.sign(h.x)*M,h.y-=Math.sign(h.y)*M,h.z-=Math.sign(h.z)*M,h.normalize(),x[v+0]=p.x*Math.sign(u.x)+h.x*r,x[v+1]=p.y*Math.sign(u.y)+h.y*r,x[v+2]=p.z*Math.sign(u.z)+h.z*r,m[v+0]=h.x,m[v+1]=h.y,m[v+2]=h.z,Math.floor(v/S)){case 0:A.set(1,0,0),g[c+0]=Jn(A,h,"z","y",r,n),g[c+1]=1-Jn(A,h,"y","z",r,t);break;case 1:A.set(-1,0,0),g[c+0]=1-Jn(A,h,"z","y",r,n),g[c+1]=1-Jn(A,h,"y","z",r,t);break;case 2:A.set(0,1,0),g[c+0]=1-Jn(A,h,"x","z",r,e),g[c+1]=Jn(A,h,"z","x",r,n);break;case 3:A.set(0,-1,0),g[c+0]=1-Jn(A,h,"x","z",r,e),g[c+1]=1-Jn(A,h,"z","x",r,n);break;case 4:A.set(0,0,1),g[c+0]=1-Jn(A,h,"x","y",r,e),g[c+1]=1-Jn(A,h,"y","x",r,t);break;case 5:A.set(0,0,-1),g[c+0]=Jn(A,h,"x","y",r,e),g[c+1]=1-Jn(A,h,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Gl=class extends Gi{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let e=new di;e.deleteAttribute("uv");let t=new gn({side:xn}),n=new gn,s=new ra(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Ht(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Vi(e,n,6),o=new fn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let u=new Ht(e,cr(50));u.position.set(-16.116,14.37,8.208),u.scale.set(.1,2.428,2.739),this.add(u);let h=new Ht(e,cr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let p=new Ht(e,cr(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new Ht(e,cr(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let m=new Ht(e,cr(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);let g=new Ht(e,cr(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function cr(i){return new ea({color:0,emissive:16777215,emissiveIntensity:i})}function Ma(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,u=new mn;u.morphTargetsRelative=o;let h=0;for(let p=0;p<i.length;++p){let x=i[p],m=0,g=0;if(t!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let S in x.attributes){if(!n.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+S+'" attribute exists among all geometries, or in none of them.'),null;r[S]===void 0&&(r[S]=[]),r[S].push(x.attributes[S]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let S in x.morphAttributes){if(!s.has(S))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[S].length!==i[0].morphAttributes[S].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+S+'" morph attribute.'),null;a[S]===void 0&&(a[S]=[]),a[S].push(x.morphAttributes[S]),g++}if(g!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(e){let S;if(t)S=x.index.count;else if(x.attributes.position!==void 0)S=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;u.addGroup(h,S,p),h+=S}}if(t){let p=0,x=[];for(let m=0;m<i.length;++m){let g=i[m].index;for(let S=0;S<g.count;++S)x.push(g.getX(S)+p);p+=i[m].attributes.position.count}u.setIndex(x)}for(let p in r){let x=nd(r[p]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;u.setAttribute(p,x)}for(let p in a){let x=a[p][0].length;if(x!==0){u.morphAttributes=u.morphAttributes||{},u.morphAttributes[p]=[];for(let m=0;m<x;++m){let g=[];for(let A=0;A<a[p].length;++A)g.push(a[p][A][m]);let S=nd(g);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;u.morphAttributes[p].push(S)}}}return u}function nd(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let p=i[h];if(e===void 0&&(e=p.array.constructor),e!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=p.itemSize),t!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*t}let a=new e(r),o=new Tn(a,t,n),u=0;for(let h=0;h<i.length;++h){let p=i[h];if(p.isInterleavedBufferAttribute){let x=u/t;for(let m=0,g=p.count;m<g;m++)for(let S=0;S<t;S++){let A=p.getComponent(m,S);o.setComponent(m+x,S,A)}}else a.set(p.array,u);u+=p.count*t}return s!==void 0&&(o.gpuType=s),o}var E_=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#3b9fd6;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#3b9fd6;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(72px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(18px,8vmin,90px)}@media (orientation:landscape){#fork{gap:26vw;bottom:clamp(96px,26vmin,230px)}}#fork button{width:clamp(118px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#who{position:fixed;left:50%;bottom:clamp(108px,23vmin,176px);translate:-50% 0;display:grid;gap:6px;justify-items:center;width:max-content;max-width:calc(100vw - 16px)}#who b{background:#fff;border-radius:16px;padding:6px 16px;font-size:clamp(18px,3.4vmin,28px);box-shadow:0 4px 0 #0003}#faces{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#faces button{position:relative;width:clamp(76px,15vmin,116px);aspect-ratio:1;padding:0;border-radius:24px;background:#fff;border:5px solid #fff;box-shadow:0 6px 0 #0004}#faces canvas{width:100%;height:100%}#faces svg{position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;padding:5px;border-radius:50%;background:#d8342b;color:#fff}#faces .on svg{background:#38a04e}#faces .wish{background:var(--signal);animation:h .5s infinite alternate}@media (orientation:landscape){#who{bottom:14px;max-width:calc(100vw - 2*clamp(100px,17vmin,150px) - clamp(90px,17vmin,150px))}#faces{gap:7px}#faces button{width:clamp(62px,12.500vmin,104px)}}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{z-index:3;position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#3b9fd6;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{z-index:1;position:fixed;inset:0;display:grid;place-items:center;background:#1d5d8a66;text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:206px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,#faces .wish,.hot,#tap,#flash{animation:none}}',w_=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="row"><button id="mapb" aria-label="Open the map"><canvas id="mini" width="260" height="260"></canvas><span>Map</span></button><div id="col"><div class="pill" id="found"></div><div class="pill" id="pals"></div><div class="pill" id="stars"></div></div></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div><div id="flash" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<button id="tap" hidden></button><div id="who" hidden><b id="whot"></b><div id="faces"></div></div>
<div id="bot"><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="map" hidden><div><canvas id="big"></canvas><button id="mapx">Back to the train</button></div></div>
<div id="cover"><div><h1>Explore the world</h1><p>11 lands, one winding railway. Can you find every place and every hidden friend, and take them where they want to go?</p><button id="start">Play</button></div></div>
`,gs=null;function T_(i,e){let t=document.createElement("div");(i||document.body).append(t);let n=t.attachShadow({mode:"open"});n.innerHTML="<style>"+E_+"</style>"+w_;let s={host:t},r=l=>n.getElementById(l),a=(l,d,f)=>new H(l,d,f),o=7,u=()=>(o=o*16807%2147483647)/2147483647,h=new Gi;function p(l,d,f,C){let L=document.createElement("canvas");L.width=l,L.height=d,f(L.getContext("2d"),l,d);let U=new Hr(L);return U.colorSpace=bn,U.anisotropy=4,C&&(U.wrapS=U.wrapT=Hs,U.repeat.set(...C)),U}let m=p(512,256,((l,d,f)=>(C,L,U)=>{C.fillStyle=l,C.fillRect(0,0,L,U);for(let oe=0;oe<f;oe++){let k=u()*U,Z=2+u()*7,Q=u()*6;C.strokeStyle=d,C.globalAlpha=.05+u()*.17,C.lineWidth=.6+u()*2.2,C.beginPath();for(let ze=0;ze<=L;ze+=16)C.lineTo(ze,k+Math.sin(ze/L*Math.PI*2+Q)*Z);C.stroke()}C.globalAlpha=1})("#e8c08a","#8d5a28",150),[1,1]),g=new gn({vertexColors:!0,roughness:.36,metalness:0}),S=new gn({color:"#f2b632",roughness:.24,metalness:.75}),A=new Ot,M=new In,v=new Xn;function c(l,d,f=0,C=0,L=0,U=0,oe=0,k=0,Z=1,Q=Z,ze=Z){let De=l.index?l.toNonIndexed():l.clone();De.applyMatrix4(A.compose(a(f,C,L),M.setFromEuler(v.set(U,oe,k)),a(Z,Q,ze)));let ie=new dt(d),Ae=De.attributes.position.count,V=new Float32Array(Ae*3);for(let Pe=0;Pe<Ae;Pe++)ie.toArray(V,Pe*3);De.setAttribute("color",new Tn(V,3));for(let Pe in De.attributes)["position","normal","color"].includes(Pe)||De.deleteAttribute(Pe);return De}function I(l,d=g){let f=new Ht(Ma(l),d);return f.castShadow=f.receiveShadow=!0,f}let y=(l,d,f,C=.12)=>new kl(l,d,f,1,Math.min(C,l/2.1,d/2.1,f/2.1)),T=(l,d,f,C=20)=>new pi(l,d,f,Math.min(C,18)),E=(l,d=16)=>(d=Math.min(d,11),new cs(l,d,Math.ceil(d*.7))),_=Math.PI/2,R=(l,d,f)=>{let C=new Yn([[-d/2,0],[d/2,0],[d/2,.18],[0,f],[-d/2,.18]].map(U=>new Ne(...U))),L=new ni(C,{depth:l,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return L.translate(0,0,-l/2),L.rotateY(_),L},G=(l,d,f=.24)=>[c(E(.085,10),"#1a1210",f,l,d),c(E(.085,10),"#1a1210",-f,l,d)],D=4.5,F=.5,W=.78,ee=h,O=[[-1.3,.02],[-1.3,F-.07],[-1.23,F],[-W-.2,F],[-W-.17,F-.16],[-W+.17,F-.16],[-W+.2,F],[W-.2,F],[W-.17,F-.16],[W+.17,F-.16],[W+.2,F],[1.23,F],[1.3,F-.07],[1.3,.02]],J=[[-1.3,.02],[-1.3,F-.07],[-1.23,F],[1.23,F],[1.3,F-.07],[1.3,.02]],re=new gn({map:m,roughness:.5,side:Pn}),$=new gn({color:"#8a5c2c",roughness:.7,side:Pn}),ye=new gn({color:"#d9432f",roughness:.36,side:Pn});function te(l,d,f=!0){let C=[],L=[],U=[],oe=d.length,k=(Q,ze)=>[Q.p.x+Q.s.x*ze[0],Q.p.y+ze[1],Q.p.z+Q.s.z*ze[0]];for(let Q=0;Q<(f?oe:oe-1);Q++){let ze=d[Q],De=d[(Q+1)%oe],ie=C.length/3;l.forEach(Ae=>{C.push(...k(Ae,ze),...k(Ae,De));let V=(Math.abs(Ae.t.x)>.7?Ae.p.x:Ae.p.z)/9;L.push(V,ze[0]*.22+ze[1]*.2,V,De[0]*.22+De[1]*.2)});for(let Ae=0;Ae<l.length-1;Ae++,ie+=2)U.push(ie,ie+2,ie+1,ie+1,ie+2,ie+3)}let Z=new mn;return Z.setAttribute("position",new zt(C,3)),Z.setAttribute("uv",new zt(L,2)),Z.setIndex(U),Z.computeVertexNormals(),Z}let fe=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],ge=["red","blue","yellow","purple","orange","white","black"],We=(l,d,f,C=1)=>[c(T(.26*C,.34*C,1.5*C,10),"#9a6435",d,.75*C,f),c(E(1.35*C,12),l,d,2.5*C,f),c(E(.85*C,10),l,d+.75*C,2*C,f+.3*C),c(E(.8*C,10),l,d-.7*C,2.1*C,f-.2*C)],Qe=(l,d,f,C=1)=>[c(T(.07*C,.07*C,1*C,6),"#3f8a3a",d,.5*C,f),...[0,1,2,3,4].map(L=>c(E(.24*C,8),l,d+Math.cos(L*1.257)*.3*C,1.05*C,f+Math.sin(L*1.257)*.3*C,0,0,0,1,.6,1)),c(E(.2*C,8),"#ffd23f",d,1.12*C,f)],le=(l,d,f,C)=>[c(T(.2,.32,f,8),"#a87442",l,f/2,d,0,0,.06),...[0,1,2,3,4,5].map(L=>c(E(1,8),L%2?C:"#4da24a",l+Math.cos(L*1.047)*1.15,f-.12,d+Math.sin(L*1.047)*1.15,0,-L*1.047,-.38,1.3,.16,.42)),c(E(.3,8),"#7a4a22",l,f-.25,d)],Fe=(l,d,f=3.6,C=2.6)=>[c(y(f,C,3),l,0,C/2,0),c(R(f+.7,3.9,1.7),d,0,C,0),c(y(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),c(y(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),c(y(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],xe={tree:()=>[...We("#5ba33f",-1.1,.4,1.15),...We("#6fb04a",1.6,-1,.9),...We("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([l,d,f])=>[c(T(.28*f,.34*f,f,8),"#9a6435",l,.5*f,d),c(new ti(1.45*f,1.9*f,14),"#2f7a3f",l,1.7*f,d),c(new ti(1.1*f,1.7*f,14),"#3a8c4a",l,2.8*f,d)]),jungle:()=>[...le(-1.2,.2,4.4,"#2f8a3c"),...le(1.5,-1,3.4,"#3b9a45"),c(E(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...le(0,0,4.9,"#58b04a"),c(E(.26,8),"#8a5a2c",.35,4.5,.2),c(E(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([l,d,f])=>Qe(f,l,d,1.15)),bloom:()=>[...Qe("#ff5fa2",-1,.2,2.3),...Qe("#f2902f",1.5,-.7,1.8),...Qe("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([l,d,f])=>[c(T(.35*f,.5*f,1.4*f,12),"#f6ecd8",l,.7*f,d),c(new cs(1.15*f,16,8,0,Math.PI*2,0,_),"#d9322a",l,1.3*f,d),...[0,1,2,3].map(C=>c(E(.2*f,8),"#ffffff",l+Math.cos(C*1.57+.4)*.72*f,2.05*f,d+Math.sin(C*1.57+.4)*.72*f))]),house:()=>Fe("#f7e3b0","#c33a2a"),barn:()=>[...Fe("#c8372b","#7a4a35",4.6,3),c(y(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...Fe("#a9d3e8","#2f77b8"),c(y(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[c(T(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),c(new ti(2,1.9,8),"#d9432f",0,7.1,0),c(y(1.1,1.8,.3),"#2f77b8",0,.9,2),c(T(.5,.5,.4),"#f2b632",0,5.7,1.6,_)],boat:()=>[c(y(1.7,.7,3.4,.3),"#d9432f",0,.5,0),c(y(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),c(T(.08,.08,3.6,8),"#9a6435",0,2.5,.2),c(new ti(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[c(y(1.6,1.6,1.6),"#d9432f",-.9,.8,0),c(y(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),c(y(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),c(new ti(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},je=Ma([c(T(.5,.5,.26,24),"#23262b",0,0,0,0,0,_),c(T(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,_),c(T(.13,.13,.36,12),"#23262b",0,0,0,0,0,_),c(y(.33,.65,.14,.02),"#23262b"),c(y(.33,.14,.65,.02),"#23262b")]),Be=l=>c(T(.2,.2,.3,10),"#c9ccd1",0,.62,l,_),et=(l,d)=>[c(y(1.8,.36,d,.12),"#23262b",0,.75,0),c(y(1.95,.3,d,.1),l,0,1.05,0),c(y(.18,.75,d,.07),l,.9,1.45,0),c(y(.18,.75,d,.07),l,-.9,1.45,0),c(y(1.95,.75,.18,.07),l,0,1.45,d/2-.09),c(y(1.95,.75,.18,.07),l,0,1.45,-d/2+.09),Be(d/2+.05),Be(-d/2-.05)],kt=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],tt=(l,d=11,f=.42)=>[...Array(d)].map((C,L)=>c(E(f,8),Array.isArray(l)?l[L%l.length]:l,Math.sin(L*2.4)*.5,1.45+L%3*.17,(L/(d-1)-.5)*2.5)),Mt={1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(l=>[c(T(.26,.26,2.9,14),"#9a6435",l[0],l[1],0,_),c(T(.21,.21,2.94,14),"#ecc78f",l[0],l[1],0,_)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([l,d,f,C])=>[c(y(.95,.95,.95),C,l,d,f,0,.2),c(y(1,.98,.22,.03),"#ffd23f",l,d,f,0,.2),c(E(.18,8),"#ffd23f",l+.12,d+.55,f),c(E(.18,8),"#ffd23f",l-.12,d+.55,f)]),3:()=>[0,1,2,3,4].flatMap(l=>[c(T(.025,.025,2,4),"#7a5a40",Math.sin(l*2.5)*.35,2.3,(l-2)*.5),c(E(.55,12),kt[l],Math.sin(l*2.5)*.5,3.5+l%2*.55,(l-2)*.62,0,0,0,1,1.18,1)]),4:()=>tt("#22252b"),6:()=>[-.95,0,.95].flatMap(l=>[c(E(.42,10),"#ffd23f",0,1.6,l,0,0,0,1,.85,1.25),c(E(.3,10),"#ffd23f",0,2.12,l+.25),c(new ti(.13,.3,8),"#f2902f",0,2.08,l+.62,_),...G(2.2,l+.5,.13)]),7:()=>tt(kt,13,.36),8:()=>tt("#f2b632"),9:()=>[c(y(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),c(new ii(.42,.17,8,18),"#e2382c",.1,1.88,.6,_),c(E(.35,10),"#ffd23f",-.25,1.95,-.75)]},Et=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function pe(l,d){let f=new On,C=I(l);f.add(C),f.userData={body:C,half:d},f.wheels=[];for(let L of[d*.6,-d*.6])for(let U of[-W,W]){let oe=new Ht(je,g);oe.castShadow=!0,oe.position.set(U,.4,L),f.add(oe),f.wheels.push(oe)}return ee.add(f),f}function Le(l){let d=l===fe[6]?"#d3203a":"#23262b",f=pe([c(y(1.75,.42,4.5,.14),d,0,.75,0),c(T(.86,.86,2.7,32),l,0,1.72,.55,_),c(T(.9,.9,.5,32),"#23262b",0,1.72,1.85,_),c(T(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,_),c(y(1.8,.32,.4,.1),l,0,.72,2.25),c(y(1.85,2,1.5,.14),l,0,1.9,-1.35),c(y(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),c(y(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),c(T(.36,.26,.95,22),"#23262b",0,2.85,1.55),c(E(.13,10),"#1a1210",.27,1.88,2.17),c(E(.13,10),"#1a1210",-.27,1.88,2.17),c(new ii(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),Be(-2.35)],2.25),C=new Ht(Ma([c(new ii(.87,.07,8,30),"#fff",0,1.72,1.55),c(new ii(.87,.07,8,30),"#fff",0,1.72,-.3),c(new ii(.7,.07,8,28),"#fff",0,1.72,2.12),c(E(.4),"#fff",0,2.55,.5),c(new ii(.36,.06,8,22),"#fff",0,3.3,1.55,_)]),S);return C.castShadow=!0,f.add(C),f}let Ie=()=>[0,1,2,3].flatMap(l=>[c(y(.24,4,.16,.05),"#9a6435",Math.sin(l*_)*2,Math.cos(l*_)*2,0,0,0,-l*_),c(y(1,2.9,.08,.03),l%2?"#ffffff":"#f2b632",Math.sin(l*_)*2.35+Math.cos(l*_)*.52,Math.cos(l*_)*2.35-Math.sin(l*_)*.52,.02,0,0,-l*_)]).concat(c(E(.38),"#d9432f",0,0,.15)),Ee=(l,d,f=16)=>new ti(l,d,f),ve=(l,d,f=Math.PI*2)=>new ii(l,d,10,24,f),it=(l,d=0)=>new jr(l,d),ae={lighthouse:()=>[c(T(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(l=>c(T(1.5-l*.14,1.64-l*.14,1.5,24),l%2?"#ffffff":"#d9322a",0,1.6+l*1.5,0)),c(T(1.35,1.35,.3,24),"#33373f",0,8.5,0),c(T(.75,.75,1.3,16),"#ffe27a",0,9.3,0),c(Ee(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(l=4)=>[c(T(.62,.7,l,14),"#3f9a4c",0,l/2,0),c(E(.62,12),"#3f9a4c",0,l,0),...[[1,.45],[-1,.62]].flatMap(([d,f])=>[c(T(.36,.36,1.3,10),"#3f9a4c",d*.95,l*f,0,0,0,_),c(T(.36,.36,1.6,10),"#46a854",d*1.5,l*f+.75,0),c(E(.36,10),"#46a854",d*1.5,l*f+1.55,0)]),c(E(.32,8),"#f06aa0",.1,l+.62,0)],snowman:()=>[c(E(1.5),"#ffffff",0,1.3,0),c(E(1.1),"#ffffff",0,3.2,0),c(E(.8),"#ffffff",0,4.7,0),c(Ee(.17,.8,10),"#f2802f",0,4.7,1.05,_),c(ve(.78,.2),"#d9322a",0,4.02,0,_),c(y(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),c(T(.95,.95,.14,20),"#22262e",0,5.32,0),c(T(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(l=>c(E(.13,8),"#22262e",0,l,1.05)),...G(4.95,.68,.27).map(l=>l)],rocket:()=>[c(T(1.35,1.1,5,24),"#ffffff",0,3.9,0),c(Ee(1.35,2.4,24),"#d9322a",0,7.6,0),c(ve(.62,.16),"#2f77b8",0,4.8,1.28),c(E(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),c(T(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(l=>c(y(.3,2.4,1.7,.1),"#2f77b8",Math.sin(l*_+.78)*1.55,1.6,Math.cos(l*_+.78)*1.55,0,l*_+.78)),c(T(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(l=1.6)=>[c(ve(l,.38),"#8f929c",0,.12,0,_),c(T(l,l,.1,24),"#72757f",0,.08,0)],volcano:()=>[c(new pi(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),c(T(1.15,1.3,.5,12),"#e2401f",0,5.6,0),c(E(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([l,d])=>c(y(.7,d*2.4,.4,.15),"#f0561f",Math.sin(l)*(1.6+d*.55),5-d*1.2,Math.cos(l)*(1.6+d*.55),-.5*Math.cos(l),0,.5*Math.sin(l))),...[0,1,2].map(l=>c(E(.8+l*.25,10),"#d8d3d0",.3+l*.6,7.2+l*1.1,-l*.3))],dino:(l="#55b04a",d="#f2d35a")=>[c(E(1.7),l,0,2.5,0,0,0,0,.95,1,1.5),c(T(.6,1,3.2,14),l,0,4.4,2.6,.5),c(E(1.05),l,0,6.1,3.5,0,0,0,.9,.85,1.25),c(Ee(.8,3.6,14),l,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(f=>c(T(.52,.6,1.9,12),l,f[0],.95,f[1])),...[-2.6,-1.5,-.4,.7,1.7].map((f,C)=>c(Ee(.5,1.1,4),d,0,[2.9,4.1,4.45,4.4,4.7][C],f)),...[.5,-.5].flatMap(f=>[c(E(.24,10),"#ffffff",f,6.5,4.1),c(E(.14,8),"#1a1210",f*1.05,6.52,4.3)]),c(ve(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(l="#ff5f9e",d="#ffffff",f=4)=>[c(T(.17,.17,f,10),"#ffffff",0,f/2,0),c(T(1.5,1.5,.6,30),l,0,f+1.2,0,_),c(ve(1.02,.17),d,0,f+1.2,.25),c(ve(.48,.17),d,0,f+1.2,.28),c(ve(1.02,.17),d,0,f+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(l=>c(T(.34,.34,.85,14),l%2?"#ffffff":"#e02f45",0,.42+l*.85,0)),...[0,1,2,3,4].map(l=>c(T(.34,.34,.72,14),l%2?"#e02f45":"#ffffff",.85-Math.cos(l*.7+.3)*.85,4.3+Math.sin(l*.7+.3)*.95,0,0,0,-(l*.7+.3)))],cupcake:()=>[c(T(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),c(E(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),c(E(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),c(E(.62),"#ffd0e2",0,3.35,0),c(E(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((l,d)=>c(E(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][d%3],Math.sin(d*2.4)*1.35,2.35+d%3*.12,Math.cos(d*2.4)*1.35))],coral:(l="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([d,f,C,L])=>[c(T(.24,.36,C,10),l,d-L*C*.4,C/2,f,0,0,L),c(E(.42,10),l,d-L*C*.95,C,f)]).concat(c(E(.9,10),l,0,.2,0,0,0,0,1.3,.5,1)),fish:(l="#ff9b2f",d="#ffffff")=>[c(E(1),l,0,0,0,0,0,0,.55,.9,1.35),c(E(.92),d,0,0,.25,0,0,0,.6,.97,.24),c(E(.8),d,0,0,-.62,0,0,0,.56,.85,.2),c(Ee(.8,1.1,4),l,0,0,-1.65,_,0,0,.35,1,1),c(Ee(.45,.8,4),l,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(f=>[c(E(.2,8),"#ffffff",f,.22,.92),c(E(.12,8),"#1a1210",f*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(l=>[0,1,2].map(d=>c(E(.42,8),l%2?"#2f9a5a":"#49b86c",Math.sin(l*1.9)*.8+Math.sin(d*1.6+l)*.25,.6+d*1.05,Math.cos(l*1.9)*.6,0,0,Math.sin(d*2+l)*.35,.55,1.7,.4))),tower:(l,d,f=2.6)=>[c(y(f,l,f,.12),d,0,l/2,0),c(y(f*.7,.5,f*.7,.1),"#5a6070",0,l+.2,0),...[...Array(Math.floor(l/1.25)-0)].flatMap((C,L)=>[-1,0,1].flatMap(U=>[c(y(.44,.6,.08,.02),(L*3+U*5+l|0)%4?"#ffe58a":"#9fdcf3",U*f*.29,.95+L*1.2,f/2+.01),c(y(.08,.6,.44,.02),(L+U+l|0)%3?"#ffe58a":"#9fdcf3",f/2+.01,.95+L*1.2,U*f*.29)])).filter((C,L)=>!0)],lamp:()=>[c(T(.13,.2,4.2,10),"#22262e",0,2.1,0),c(E(.55,12),"#fff0b0",0,4.5,0),c(Ee(.6,.45,12),"#22262e",0,5.05,0)],rock:(l="#c9773f")=>[c(it(1.5,1),l,0,.9,0,.3,.4,0,1.2,1,1),c(it(.9,1),l,1.6,.5,.7,.9,0,0)],mesa:()=>[c(T(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),c(T(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),c(T(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>xe.palm(),boat:()=>xe.boat(),moonball:()=>[c(E(1.5,20),"#fff3c2",0,0,0),c(E(.35,8),"#ead89a",.5,.5,1.2),c(E(.25,8),"#ead89a",-.5,-.2,1.35)],car:(l="#ffd23f")=>[c(y(1.7,.8,3.4,.25),l,0,.75,0),c(y(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),c(y(1.52,.2,1.6,.08),l,0,1.9,-.1),...[-1,1].flatMap(d=>[-.8,.8].map(f=>c(T(.42,.42,.3,14),"#1d1e22",f,.42,d*1.05,0,0,_)))]},gt=(l,d,f,C,L)=>{let U=new Yn;U.absarc(0,0,d,f,C,!1),U.absarc(0,0,l,C,f,!0);let oe=new ni(U,{depth:L,bevelEnabled:!1,curveSegments:16});return oe.rotateX(-_),oe},xt=(l,d,f)=>{let C=new Yn;C.absarc(0,0,d,0,Math.PI,!1),C.absarc(0,0,l,Math.PI,0,!0);let L=new ni(C,{depth:f,bevelEnabled:!1,curveSegments:20});return L.translate(0,0,-f/2),L};Object.assign(xe,{turntable:()=>[c(T(4,4.15,.45,36),"#7f858c",0,.22,0),c(T(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((l,d)=>c(y(.7,.14,.9,.04),"#686e75",Math.cos(d*.5236)*3.5,.46,Math.sin(d*.5236)*3.5,0,-d*.5236+_)),c(y(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-W,W].map(l=>c(y(.32,.03,6,.01),"#a8763c",l,.69,0)),c(T(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),c(E(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let l=_-.95,d=_+.95,f=5.4,C=[c(gt(3.2,8.6,l,d,3.6),"#c5bfb5",0,0,f),c(gt(2.9,5.1,l-.04,d+.04,.5),"#1f63c9",0,3.6,f),c(gt(4.8,7,l-.04,d+.04,.5),"#2f77d8",0,4.1,f),c(gt(6.7,8.9,l-.04,d+.04,.5),"#1f63c9",0,4.6,f)];for(let L of[-1,0,1]){let U=_+L*.6;C.push(c(y(.3,2.7,1.7,.05),"#c8202c",Math.cos(U)*3.15,1.4,f-Math.sin(U)*3.15,0,U),c(y(.36,.2,1.5,.03),"#f3e9dc",Math.cos(U)*3.1,1.5,f-Math.sin(U)*3.1,0,U))}return C.map(L=>(L.rotateY(Math.PI),L))},peak:()=>[c(new pi(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),c(new pi(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),c(Ee(1.62,3,10),"#ffffff",0,6.3,0),c(it(.8,0),"#8b9096",-2.6,1.6,2,.4),c(it(.6,0),"#8b9096",2.7,1.4,1.7,.9),c(Ee(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),c(Ee(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...G(5.9,1.28,.32).slice(0,0)],crane:()=>[c(y(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(l=>[-1.7,1.7].map(d=>c(T(.34,.34,4.2,12),"#e3b57a",l,2.4,d))),c(y(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),c(y(2,2,2.2,.15),"#f5c518",0,5.9,0),c(y(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(l=>[c(y(.24,.24,7.4,.03),"#f5c518",l,7,3.4,-.22),c(y(.24,.24,7.4,.03),"#f5c518",l,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(l=>[-.5,.5].map(d=>c(y(.13,1.35,.13,.02),l%2?"#2b2c31":"#f5c518",d,6.9+l*.33,.7+l*1.4,l%2?.6:-.6))),c(T(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),c(E(.42,12),"#d9322a",0,3.1,6.6),c(ve(.42,.12),"#2b2c31",0,2.4,6.6)].map(l=>l.translate(0,0,-1.6)),rainbow:()=>[c(xt(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),c(xt(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),c(xt(2.25,2.85,1.8),"#ffd45e",0,1.2,0),c(xt(1.7,2.3,1.85),"#5fc36b",0,1.2,0),c(xt(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(l=>[c(y(2.9,1.3,1.9,.15),"#e8c08a",l*2.55,.6,0),c(E(.8,12),"#ffffff",l*3.4,1.5,.7),c(E(.95,12),"#eaf6fd",l*2.5,1.6,.8),c(E(.7,12),"#ffffff",l*1.7,1.4,.7)])],helipad:()=>[c(y(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(l=>c(T(.36,.36,2.4,12),"#e3b57a",l[0],1.2,l[1])),c(ve(2.5,.16),"#ffffff",0,2.74,0,_,0,0,1,1,.35),...[-.8,.8].map(l=>c(y(.42,.06,2.6,.02),"#ffffff",l,2.78,0)),c(y(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(l=>[-3.4,3.4].map(d=>c(E(.2,8),"#ffd23f",l,2.95,d)))],chopper:()=>[c(E(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),c(E(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),c(T(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,_),c(y(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),c(y(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),c(T(.14,.14,.8,10),"#23262b",0,3.3,.2),c(y(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),c(y(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+_),c(E(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(l=>[c(T(.1,.1,3,8),"#c9ccd1",l,.2,.3,_),c(T(.08,.08,.8,8),"#c9ccd1",l*.9,.6,1),c(T(.08,.08,.8,8),"#c9ccd1",l*.9,.6,-.4)])],logs:()=>{let l=(d,f,C,L,U=.6,oe=6)=>[c(T(U,U,oe,14),L,d,f,C,_),c(T(U*.8,U*.8,oe+.05,14),"#e6b98a",d,f,C,_)];return[c(y(4.6,.4,5,.1),"#efcb95",0,.2,0),...l(-1.3,1,0,"#b06a3a"),...l(0,1,0,"#9c4f28"),...l(1.3,1,0,"#a85c30"),...l(-.65,2.05,0,"#9c4f28"),...l(.65,2.05,0,"#b06a3a"),...l(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(d=>[-1.6,1.6].map(f=>c(T(.18,.18,2.6,8),"#e3b57a",d,1.3,f)))]},dumper:()=>[c(y(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),c(y(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),c(y(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),c(y(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),c(y(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),c(y(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),c(y(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((l,d)=>c(E(.55,8),d%2?"#9a7048":"#7a5636",Math.sin(d*2.4)*.7,1.85+d%3*.15,-1.1+Math.cos(d*2.4)*1)),...[-1.7,1.7].flatMap(l=>[-1.2,1.2].map(d=>c(T(.7,.7,.5,18),"#1d1e22",d,.7,l,0,0,_)))],blackbridge:()=>{let l=[c(y(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let d of[-1.5,1.5]){l.push(c(y(8.2,.4,.3,.03),"#202126",0,.8,d),c(y(5.4,.36,.3,.03),"#202126",0,4,d));for(let f of[-1,1])l.push(c(y(.3,3.6,.3,.03),"#202126",f*3.3,2.4,d,0,0,f*.42));for(let[f,C]of[[-1.8,.5],[0,-.5],[1.8,.5]])l.push(c(y(.2,3.7,.2,.02),"#202126",f,2.4,d,0,0,C))}for(let d of[-2.4,0,2.4])l.push(c(y(.25,.25,3.2,.03),"#202126",d,4,0));for(let d of[-3.4,3.4])l.push(c(y(.8,.9,3,.08),"#33353b",d,.45,0));return l},cactus:()=>[...ae.cactus(4)],pond:()=>[c(T(3.3,3.4,.16,30),"#e3c587",0,.08,0),c(T(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([l,d,f])=>[c(T(f,f,.06,14),"#3f9a4c",l,.24,d)]),c(E(.22,8),"#ff8fc0",1.2,.4,.8),c(it(.55),"#8f949c",2.6,.3,-1.5),c(it(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>ae.rock("#9aa0a8"),volcano:()=>ae.volcano(),coral:()=>[...ae.coral("#f0567a"),...ae.coral("#ff9b4f").map(l=>l.scale(.7,.7,.7).translate(2,0,1.2)),...ae.weed().map(l=>l.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>ae.tower(8.4,"#6f8fb5",3),lighthouse:()=>ae.lighthouse(),snowman:()=>ae.snowman(),rocket:()=>ae.rocket(),lolly:()=>[...ae.lolly(),...ae.lolly("#5cb8ff","#ffffff",2.4).map(l=>l.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...ae.cane(),...ae.cane().map(l=>l.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>ae.cupcake(),auto:()=>ae.car("#e8433c"),lamp:()=>ae.lamp(),castle:()=>[c(y(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(l=>[-1.7,1.7].flatMap(d=>[c(T(.85,.95,4.6,14),"#b7bbc8",l,2.3,d),c(Ee(1.15,1.9,14),"#7a3aa3",l,5.5,d)])),...[-1.6,-.55,.55,1.6].map(l=>c(y(.6,.6,3.7,.05),"#c9ccd6",l,3.2,0)),c(y(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),c(T(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),c(y(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[c(T(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),c(T(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),c(T(.35,.5,2,14),"#c5bfb5",0,1.6,0),c(T(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),c(Ee(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(l=>c(E(.17,8),"#cdeefa",Math.cos(l*1.05)*1.5,2+l%2*.4,Math.sin(l*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(l=>[c(ve(3,.14),"#e2382c",0,4.1,l),c(y(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,l*1.7,0,0,-.5),c(y(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,l*1.7,0,0,.5),...[0,1,2,3].map(d=>c(y(.12,6,.12,.02),"#ffd23f",0,4.1,l,0,0,d*Math.PI/4))]),c(T(.35,.35,2.2,14),"#2f77b8",0,4.1,0,_),...[...Array(8)].map((l,d)=>c(y(.95,.8,1,.18),kt[d%5],Math.cos(d*.785)*3,4.1+Math.sin(d*.785)*3-.35,0)),c(y(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[c(T(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((l,d)=>c(y(1.05,2.42,.12,.02),"#e2382c",Math.sin(d*.785)*2.86,1.2,Math.cos(d*.785)*2.86,0,d*.785)),c(Ee(3.4,2.3,16),"#e2382c",0,3.5,0),c(Ee(1.5,1.05,16),"#ffd23f",0,4.3,0),c(T(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),c(y(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),c(y(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[c(E(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),c(ve(2.17,.16),"#ffd23f",0,6.4,0,_),c(ve(1.8,.13),"#ffffff",0,7.7,0,_),c(ve(1.8,.13),"#ffffff",0,5.1,0,_),c(y(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(l=>c(T(.035,.035,2.2,5),"#6b4a2a",l[0],3.4,l[1])),c(T(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[c(new cs(2.9,20,10,0,Math.PI*2,0,_),"#cfe9f7",0,.2,0),c(ve(2.9,.24),"#8d99a5",0,.25,0,_),c(y(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),c(y(.9,1.1,.12,.04),"#23303b",0,.7,3.42),c(T(.05,.05,1.5,6),"#8d99a5",0,3.6,0),c(E(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[c(T(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),c(Ee(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),c(Ee(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),c(y(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),c(E(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[c(T(1.6,1.9,.5,14),"#a87442",0,.25,0),c(E(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((l,d)=>c(E(.26,8),d%2?"#5fc36b":"#ff9b2f",...l))],chest:()=>[c(y(3,1.4,2,.12),"#9a5a2a",0,.7,0),c(T(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,_),...[-1,1].map(l=>c(y(.28,1.5,2.1,.04),"#f2b632",l,.75,0)),c(y(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((l,d)=>c(E(.22,8),d%3?"#ffd23f":"#e2382c",-1.1+d*.27,1.55,.72))],rug:()=>[c(y(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),c(y(5.8,.13,5.8,.04),"#7d4137",0,.09,0),c(y(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([l,d,f])=>[...[0,1,2,3,4,5].map(C=>c(E(.4,8),f,l+Math.cos(C*1.05)*.5,.18,d+Math.sin(C*1.05)*.5,0,0,0,1,.12,1)),c(E(.25,8),"#b98a3c",l,.2,d,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(l=>[c(y(2.6,.4,6,.06),"#26272c",0,.22+l*.42,0,0,l*.5-.4),...[-W,W].map(d=>c(y(.18,.1,5.8,.02),"#8b9096",d*Math.cos(l*.5-.4),.46+l*.42,-d*Math.sin(l*.5-.4),0,l*.5-.4))])});let Ct=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],z=l=>{let[d,f,C]=Ct[l]||Ct[1],L=[],U=(...V)=>L.push(...V),oe="#1a1210",k=(V,Pe,ke,vt,Ft,Nt=1,Wt=1,yn=1,dn=12)=>U(c(E(V,dn),Pe,ke,vt,Ft,0,0,0,Nt,Wt,yn)),Z=(V,Pe,ke,vt,Ft,Nt,Wt=0,yn=0,dn=10)=>U(c(Ee(V,Pe,dn),ke,vt,Ft,Nt,Wt,0,yn)),Q=V=>[1,-1].forEach(V),ze=(V=f)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(Pe=>U(c(T(.18,.18,.55,10),V,Pe[0],.27,Pe[1]))),De=(V=1.98,Pe=.95,ke=.24)=>U(...G(V,Pe,ke)),ie=(V=f,Pe=C)=>{k(.8,V,0,.95,0,1,1,1.2,14),k(.6,f,0,1.8,.45,1,1,1,14),k(.36,Pe,0,1.62,.85,1.1,.8,.8),ze(),De()},Ae=(V=C,Pe="#ffffff")=>{k(.68,f,0,.95,0,.95,1.15,1,14),k(.48,Pe,0,.85,.28,.95,1.15,.9),k(.5,f,0,1.85,.1,1,1,1,14),Z(.17,.42,V,0,1.82,.68,_),Q(ke=>{k(.36,f,ke*.68,1,-.05,.35,1.3,1),k(.18,V,ke*.24,.08,.2,1,.5,1.4,8)}),De(2,.5,.19)};switch(d){case"Cow":ie(),Q(V=>{Z(.11,.4,"#e8d2a4",V*.3,2.4,.4),k(.2,f,V*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(V=>k(.32,"#3a2b26",...V,1,1,1,8));break;case"Pig":ie(),Q(V=>Z(.2,.36,C,V*.36,2.32,.4,0,-V*.4));break;case"Sheep":k(.8,"#ffffff",0,1,0,1,1,1.2);for(let V=0;V<10;V++)k(.42,"#ffffff",Math.cos(V*2.4)*.6,1.15+Math.sin(V*1.7)*.4,Math.sin(V*2.4)*.75,1,1,1,8);k(.52,f,0,1.8,.6),k(.42,"#ffffff",0,2.25,.4,1,.8,1,8),Q(V=>k(.2,f,V*.55,1.9,.5,1.5,.6,.6,8)),ze(),De(1.95,1.06,.2);break;case"Crab":k(.95,f,0,.75,0,1.25,.7,.9,14),Q(V=>{k(.12,f,V*.35,1.5,.35,1,2.4,1,8),k(.2,"#ffffff",V*.35,1.8,.4,1,1,1,8),k(.11,oe,V*.36,1.82,.55,1,1,1,8),k(.42,f,V*1.5,1.05,.6,1,.8,.9),Z(.2,.6,f,V*1.62,1.5,.65,.2,-V*.3),[-.5,0,.5].forEach(Pe=>U(c(T(.09,.09,.9,6),f,V*1.15,.35,Pe,0,0,V*.9)))}),U(c(ve(.3,.05,Math.PI),oe,0,.8,.86,0,0,Math.PI));break;case"Seal":k(.75,f,0,.7,-.3,1,.85,1.7,14),k(.6,f,0,1.4,.65,1,1.15,1,14),k(.3,C,0,1.3,1.12,1.2,.75,.7),k(.1,oe,0,1.42,1.32),Q(V=>{k(.4,f,V*.85,.25,.4,1.2,.25,.7),k(.35,f,V*.35,.35,-1.7,.8,.25,1.2)}),De(1.68,1.14,.22);break;case"Duck":Ae(C,f);break;case"Pigeon":Ae(C,"#c3cddd");break;case"Parrot":Ae(C,C),Q(V=>k(.3,"#2f77b8",V*.78,.85,-.1,.35,1.3,1.1)),U(c(y(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Ae(C);break;case"Owl":Ae(C,"#e9d2b0"),Q(V=>{k(.24,"#fff3d6",V*.2,1.98,.42,1,1,.5),Z(.13,.35,f,V*.3,2.4,.05)}),De(2,.58,.2);break;case"Camel":ie(),k(.42,f,0,1.75,-.3,1,1,.9),k(.38,f,0,1.65,-.85,1,1,.9),Q(V=>k(.14,f,V*.35,2.35,.35));break;case"Lizard":ie(),Z(.42,1.9,f,0,.75,-1.5,-_),[.1,-.4,-.9].forEach((V,Pe)=>Z(.18,.4,C,0,1.85-Pe*.12,V,0,0,4));break;case"Desert fox":ie(),Q(V=>Z(.24,.85,f,V*.36,2.55,.35,0,-V*.25)),k(.32,f,0,1.1,-1.3,.9,.9,1.7),k(.24,C,0,1.15,-1.8),k(.1,oe,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":ie(),Q(V=>k(.22,f,V*.42,2.3,.35)),k(.1,d[0]==="P"?oe:"#c93350",0,1.7,1.14);break;case"Reindeer":ie(),Q(V=>{U(c(T(.06,.07,.9,6),"#6b4526",V*.35,2.65,.3,0,0,-V*.3),c(T(.05,.05,.5,6),"#6b4526",V*.62,2.85,.3,0,0,-V*1)),k(.17,f,V*.6,2.05,.35,1.5,.7,.6,8)}),k(.14,"#e2382c",0,1.72,1.14);break;case"Cat":ie(),Q(V=>Z(.2,.45,f,V*.36,2.38,.4,0,-V*.15,4)),U(c(T(.1,.12,1.3,8),f,0,1.6,-1.15,-.5)),k(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":ie(),Q(V=>{k(.4,f,V*.5,2.35,.3,1,1,.35),k(.27,C,V*.5,2.35,.4,1,1,.35)}),U(c(T(.05,.07,1.4,6),C,0,.9,-1.5,-1.2)),k(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":k(.7,f,0,.8,0,1,1.1,1,14),k(.75,f,0,1.9,.1,1.1,.9,1,14),Q(V=>{U(c(T(.04,.04,.7,6),f,V*.35,2.75,.1,0,0,-V*.3)),k(.15,C,V*.46,3.1,.1,1,1,1,8),k(.25,"#ffffff",V*.3,2.02,.68,1,1.2,.6),k(.13,oe,V*.3,2.02,.84,1,1.2,.6,8),k(.2,f,V*.3,.12,.15)});break;case"Robot":U(c(y(1.2,1.2,1,.15),f,0,.95,0),c(y(1.05,.85,.9,.15),f,0,2.05,0),c(y(.8,.4,.1,.04),"#23303b",0,2.1,.46),c(y(.6,.45,.1,.04),C,0,1,.52),c(T(.04,.04,.5,6),"#6b7680",0,2.7,0)),k(.14,"#e2382c",0,3,0),Q(V=>{k(.09,C,V*.2,2.1,.52,1,1,1,8),U(c(y(.3,.9,.35,.08),"#8d99a5",V*.82,.95,0),c(y(.4,.4,.6,.08),"#8d99a5",V*.32,.2,.05))});break;case"Space dog":case"Puppy":ie(),Q(V=>k(.24,d==="Puppy"?C:"#8a5a3a",V*.6,1.85,.3,.5,1.5,.9)),k(.12,oe,0,1.74,1.14),U(c(T(.08,.1,.7,8),f,0,1.5,-1,-.7)),d[0]==="S"?U(c(ve(.55,.12),"#e6ecf1",0,1.42,.25,_+.2)):k(.3,C,.4,1.3,-.4);break;case"Monkey":ie(),Q(V=>k(.28,C,V*.62,1.9,.35,.5,1,1)),k(.42,C,0,1.9,.72,1,.9,.5),De(1.98,.97,.2),U(c(ve(.4,.08,4),f,0,1.4,-1.2,0,_));break;case"Tiger":ie(),Q(V=>k(.2,f,V*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(V=>U(c(ve(.79-Math.abs(V)*.16,.07),"#2a1a12",0,.97,V))),k(.1,oe,0,1.72,1.13);break;case"T. rex":k(.8,f,0,1.3,0,.9,1.15,1,14),k(.5,C,0,1.2,.42,.9,1.3,.7),k(.7,f,0,2.45,.45,.95,.8,1.25,14),U(c(y(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),Z(.45,1.9,f,0,.9,-1.4,-_-.2),Q(V=>{U(c(T(.26,.3,.9,10),f,V*.42,.42,0)),U(c(T(.08,.08,.5,6),f,V*.62,1.6,.6,1))}),De(2.75,1.05,.32);break;case"Triceratops":ie(),U(c(T(.95,.95,.16,18),C,0,2.05,.1,_-.2)),k(.62,f,0,1.8,.5),Q(V=>Z(.11,.7,"#fff6df",V*.3,2.4,.95,.9)),Z(.1,.4,"#fff6df",0,1.85,1.3,.9),Z(.35,1.1,f,0,.8,-1.3,-_),De(2,1.02,.26);break;case"Baby dino":ie(),Z(.4,1.4,f,0,.75,-1.3,-_),[.35,-.1,-.55].forEach((V,Pe)=>Z(.2,.45,"#ff6f9f",0,1.9-Pe*.05,V-.1,0,0,4));break;case"Gingerbread":k(.7,f,0,1,0,1,1.15,.4,14),k(.6,f,0,2.05,0,1,1,.42,14),Q(V=>{k(.28,f,V*.8,1.25,0,1.5,.8,.7),k(.3,f,V*.36,.3,0,.9,1.3,.8),k(.09,oe,V*.22,2.15,.24,1,1,1,8),k(.12,C,V*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(V=>k(.1,C,0,V,.28,1,1,1,8)),U(c(ve(.24,.045,Math.PI),C,0,2,.26,0,0,Math.PI));break;case"Unicorn":ie(),Z(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([V,Pe],ke)=>k(.27,["#ff86bd","#c58bff","#5cc8ff"][ke],0,V,Pe,.8,1,1)),Q(V=>Z(.13,.35,f,V*.3,2.42,.35)),k(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":k(.95,f,0,1.5,0,1,1.1,1,16);for(let V=0;V<8;V++){let Pe=V*.785+.39;k(.26,V%2?f:C,Math.cos(Pe)*.95,.24,Math.sin(Pe)*.95,1.3,.9,1.3),k(.26,f,Math.cos(Pe)*.65,.5,Math.sin(Pe)*.65)}De(1.65,.9,.3),U(c(ve(.24,.045,Math.PI),oe,0,1.38,.94,0,0,Math.PI));break;case"Fish":U(...ae.fish(f,C).map(V=>V.translate(0,1.3,0)),c(T(.5,.6,.25,14),"#e8c08a",0,.12,0),c(T(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":k(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),U(c(ve(.92,.12),C,0,.7,-.1,_,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(V=>k(.2,C,...V,1,.5,1,8)),k(.45,f,0,1.15,1.15),ze(),De(1.3,1.52,.17);break;case"Raccoon":ie(),Q(V=>{k(.2,f,V*.42,2.3,.35),k(.22,"#2f333b",V*.25,1.97,.85,1.2,.8,.5,8)}),De(1.98,1,.24),[0,1,2,3].forEach(V=>k(.27,V%2?"#2f333b":f,0,1+V*.2,-1.1-V*.22)),k(.1,oe,0,1.68,1.15);break;default:ie()}return L},Yt="Meadow,Seaside,Desert,Snow,Night town,Moon,Jungle,Dino valley,Candy land,Under the sea,Big city".split(","),yt=230,pt=[[0,0],[1,0],[1.5,-1],[-1,-2],[1,-2],[0,-2],[-1,0],[-.5,-1],[-1.5,-1],[.5,1],[.5,-1]].map(([l,d])=>[l*yt,d*yt*.866]),we=[[0,6,"logs"],[0,1,"sheep"],[0,10,"rocks"],[0,7,"trex"],[1,9,"octopus"],[1,2,"bridge"],[2,4,"boulder"],[4,5,"ufo"],[10,5,"meteor"],[7,3,"snowball"],[3,5,"drift"],[6,8,"gumball"],[8,3,"canes"],[10,2,"jam"]],Xt=[["Windmill","Roundhouse"],["Lighthouse","Treasure ship"],["Red rocks","Oasis"],["Ice castle","Snowy mountain"],["Night circus","Balloon"],["Rocket","Space dome"],["Lost temple","Monkey trees"],["Volcano","Dino nest"],["Giant cupcake","Candy castle"],["Coral garden","Sunken ship"],["Big wheel","Tall towers"]],Je=[1,4,6,9,13,15,18,23,26,27,32],nt=["Pig","Seal","Camel","Penguin","Owl","Alien","Monkey","Baby dino","Unicorn","Octopus","Puppy"],P=Math.PI*2,b=99,q=8;function Me(){let l=97,d=()=>(l=l*16807%2147483647)/2147483647,f=[],C=[],L=(Q,ze,De,ie)=>(f.push({id:f.length,x:Q,z:ze,land:De,kind:ie,legs:[]}),f[f.length-1]),U=(Q,ze)=>(Q.legs.push({dx:Math.cos(ze),dz:Math.sin(ze),edge:-1}),Q.legs.length-1),oe=(Q,ze,De,ie,Ae,V={})=>{let Pe=Q.legs[ze],ke=De.legs[ie],vt=Q.r??q,Ft=De.r??q,Nt=[Q.x+Pe.dx*vt,Q.z+Pe.dz*vt],Wt=[De.x+ke.dx*Ft,De.z+ke.dz*Ft],yn=!Ae.length&&Math.hypot(Nt[0]-Wt[0],Nt[1]-Wt[1])<11,dn=yn?[Nt,[(Nt[0]+Wt[0])/2,(Nt[1]+Wt[1])/2],Wt]:[Nt,[Q.x+Pe.dx*(vt+3.5),Q.z+Pe.dz*(vt+3.5)],...Ae,[De.x+ke.dx*(Ft+3.5),De.z+ke.dz*(Ft+3.5)],Wt],Qt={id:C.length,a:Q.id,la:ze,b:De.id,lb:ie,pts:dn,kind:"plain",...V};return Pe.edge=ke.edge=Qt.id,C.push(Qt),Qt},k=pt.map(()=>[]);we.forEach(([Q,ze],De)=>{let ie=Math.atan2(pt[ze][1]-pt[Q][1],pt[ze][0]-pt[Q][0]);k[Q].push({t:ie,link:De,end:0}),k[ze].push({t:ie+Math.PI,link:De,end:1})});let Z=we.map(()=>[]);return pt.forEach(([Q,ze],De)=>{let ie=k[De].map(ke=>({...ke,t:(ke.t%P+P)%P,k:"exit"}));for(let ke of["place0","place1","dead"]){ie.sort((Nt,Wt)=>Nt.t-Wt.t);let vt=-1,Ft=0;ie.forEach((Nt,Wt)=>{let yn=ie[(Wt+1)%ie.length],dn=((yn.t-Nt.t)%P+P)%P||P;dn>vt+.01&&(vt=dn,Ft=Nt.t+dn/2)}),ie.push({t:(Ft%P+P)%P,k:ke})}ie.sort((ke,vt)=>ke.t-vt.t);let Ae=ie.map(ke=>{let vt=37+d()*5-2.5,Ft=L(Q+Math.cos(ke.t)*vt,ze+Math.sin(ke.t)*vt,De,"junction");return Ft.t=ke.t,Ft.rr=vt,U(Ft,ke.t),Ft}),V=Ae.length,Pe=V>=5?(De*2+1)%V:-1;Ae.forEach((ke,vt)=>{if(vt===Pe)return;let Ft=Ae[(vt+1)%V],Nt=((Ft.t-ke.t)%P+P)%P,Wt=U(ke,ke.t+Math.PI/2),yn=U(Ft,Ft.t-Math.PI/2),dn=[],Qt=Nt>1?Math.round(Nt/.5):1;for(let Es=1;Es<Qt;Es++){let ws=Es/Qt,Nn=ke.t+Nt*ws,Hn=ke.rr+(Ft.rr-ke.rr)*ws+(Nt>1.2?Math.sin(ws*Math.PI)*-5:0);dn.push([Q+Math.cos(Nn)*Hn,ze+Math.sin(Nn)*Hn])}oe(ke,Wt,Ft,yn,dn,{land:De,kind:"ring"})}),ie.forEach((ke,vt)=>{let Ft=Ae[vt],Nt=Math.cos(ke.t),Wt=Math.sin(ke.t),yn=-Wt,dn=Nt;if(ke.k==="exit"){Z[ke.link][ke.end]=Ft;return}if(ke.k==="dead"){let Nn=(d()<.5?-1:1)*8,Hn=(Qh,jh)=>[Q+Nt*Qh+yn*jh,ze+Wt*Qh+dn*jh],Kh=Hn(87,Nn),nc=L(Kh[0],Kh[1],De,"dead");nc.r=0,nc.legs.push({dx:-Nt,dz:-Wt,edge:-1}),oe(Ft,0,nc,0,[Hn(57,Nn*.35),Hn(66,Nn*.96),Hn(71,Nn),Hn(77,Nn)],{land:De,kind:"dead"});return}let Qt=L(Q+Nt*63,ze+Wt*63,De,"loop");Qt.place=De*2+(ke.k==="place1"?1:0),U(Qt,ke.t+Math.PI),U(Qt,ke.t+.95),U(Qt,ke.t-.95),oe(Ft,0,Qt,0,[],{land:De,kind:"spoke",place:Qt.place}),Qt.cx=Q+Nt*81,Qt.cz=ze+Wt*81;let Es=12.5,ws=[];for(let Nn=-.68;Nn<=.681;Nn+=.17){let Hn=ke.t+Nn*Math.PI*-1;ws.push([Qt.cx+Math.cos(Hn)*Es,Qt.cz+Math.sin(Hn)*Es])}oe(Qt,1,Qt,2,[...ws].sort((Nn,Hn)=>0),{land:De,kind:"loop",place:Qt.place})})}),we.forEach(([Q,ze,De],ie)=>{let Ae=Z[ie][0],V=Z[ie][1],Pe=V.x-Ae.x,ke=V.z-Ae.z,vt=Math.hypot(Pe,ke),Ft=-ke/vt,Nt=Pe/vt,Wt=(ie%2?1:-1)*(12+d()*6),yn=(dn,Qt)=>[Ae.x+Pe*dn+Ft*Qt,Ae.z+ke*dn+Nt*Qt];oe(Ae,0,V,0,[yn(.24,Wt),yn(.4,Wt*.45),yn(.6,-Wt*.45),yn(.76,-Wt)],{kind:"link",link:ie,hazard:De})}),f.forEach(Q=>{Q.kind==="junction"&&Q.legs.length===2&&(Q.kind="through")}),{N:f,E:C}}let ue=Me();function Te(l,d){let f=l.legs[d],C=-f.dx,L=-f.dz;return l.legs.map((U,oe)=>({leg:oe,a:Math.atan2(C*U.dz-L*U.dx,C*U.dx+L*U.dz)})).filter(U=>U.leg!==d).sort((U,oe)=>U.a-oe.a).map(({leg:U,a:oe})=>({leg:U,a:oe}))}let{N:_e,E:j}=ue,he=(l,d,f)=>Math.max(d,Math.min(f,l)),Se=(l,d,f)=>l+(d-l)*f,N=new URLSearchParams(e.test||""),ce=e.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,ne=!1,me=(l,...d)=>{try{return e[l]?.(...d)}catch(f){console.warn("explorer",l,f)}},be=l=>me("talk",l),Re=0,Ze=0,mt=0,de;try{de=new Ol({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return t.remove(),null}let $e=Math.min(devicePixelRatio||1,1.5);de.setPixelRatio($e),de.shadowMap.enabled=!0,de.shadowMap.type=hs,de.toneMapping=oa,de.toneMappingExposure=.84;let st=new pn(58,1,.3,420);{let l=new or(de);h.environment=l.fromScene(new Gl,.04).texture,h.environmentIntensity=.45,l.dispose()}let Oe=["#bfe6fb","#c6eefb","#ffe0ae","#e6f0f8","#232c5e","#12142c","#bfe6c0","#ffd9a8","#ffd8ea","#2f8fb8","#d3dee8"].map(l=>new dt(l)),Dt=["#6fb04a","#ecd08c","#e3b062","#f4f8fc","#33456e","#a3a6b0","#3f8a3f","#8fae52","#f7b4cf","#e6cf94","#93a09a"],nn=[1,1,1,1,.42,.6,.9,1,1,.8,1];h.background=Oe[0].clone(),h.fog=new Or(Oe[0].clone(),80,250);let $t=new js("#fff0d4",3);$t.castShadow=!0,$t.shadow.mapSize.set(1024,1024),$t.shadow.bias=-6e-4,$t.shadow.normalBias=.08,Object.assign($t.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:150});let xs=new na("#fff6e6","#7a6a50",.55);h.add($t,$t.target,xs);let _s=(l,d={})=>new gn({color:l,roughness:.95,...d}),hr=.5,Sa=l=>{let d=new Js(l.map(L=>a(L[0],L[2]||0,L[1])),!1,"centripetal");d.arcLengthDivisions=l.length*24;let f=d.getLength(),C=Math.max(2,Math.round(f/hr));return{len:f,n:C,p:d.getSpacedPoints(C)}},ba=(l,d)=>!pt.some(f=>Math.hypot(f[0]-l,f[1]-d)<b-3);for(let l of j)if(l.t=Sa(l.pts),l.len=l.t.len,l.kind==="link"){let d=l.t.p.map(oe=>ba(oe.x,oe.z)),f=d.indexOf(!0),C=d.lastIndexOf(!0);l.wet=[f,C];let L=(f+C)/2,U=(C-f)/2+34;l.t.p.forEach((oe,k)=>{let Z=(k-L)/U;Math.abs(Z)<1&&(oe.y=6*Math.cos(Z*Math.PI/2)**2)})}let oi={},$i=(l,d,f)=>oi[l.id+":"+d+":"+f]||(oi[l.id+":"+d+":"+f]=(()=>{let C=l.legs[d],L=l.legs[f],U=q,oe=U*.42,k=new $s(a(l.x+C.dx*U,0,l.z+C.dz*U),a(l.x+C.dx*oe,0,l.z+C.dz*oe),a(l.x+L.dx*oe,0,l.z+L.dz*oe),a(l.x+L.dx*U,0,l.z+L.dz*U)),Z=k.getLength(),Q=Math.max(4,Math.round(Z/hr));return{len:Z,n:Q,p:k.getSpacedPoints(Q)}})()),Ea=(l,d=1)=>{let f=[];for(let C=0;C<l.length;C+=d){let L=l[Math.max(0,C-1)],U=l[Math.min(l.length-1,C+1)],oe=a(U.x-L.x,0,U.z-L.z).normalize();f.push({p:l[C],t:oe,s:a(oe.z,0,-oe.x)}),C+d>=l.length&&C<l.length-1&&(C=l.length-1-d)}return f},vs=(l,d,f=2,C=0)=>{let L=new Ht(te(Ea(l,f),O),re);return L.receiveShadow=!0,L.castShadow=C>0,L.position.y=C,d.add(L),L},Ki=pt.map(()=>{let l=new On;return h.add(l),l}),ys=j.map(()=>null),Ms=new Ht(new ls(3e3,3e3),new gn({color:"#3b9fd6",roughness:.35}));Ms.rotation.x=-_,Ms.position.y=-2.2,h.add(Ms);let Qi=(l,d,f)=>{let C=1e9;for(let L of j)if(L.land===f||L.kind==="link"&&we[L.link].includes(f))for(let U=0;U<L.t.p.length;U+=5){let oe=L.t.p[U],k=(oe.x-l)**2+(oe.z-d)**2;k<C&&(C=k)}for(let L of _e)if(L.land===f){let U=(L.x-l)**2+(L.z-d)**2;U<C&&(C=U)}return Math.sqrt(C)},wa=l=>l.concat(c(y(.74,.74,.24,.04),"#ffe27a",-1.1,1.6,1.5),c(y(.74,.74,.24,.04),"#ffe27a",1.1,1.6,1.5)),Ss=()=>xe.pine().concat([[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].map(([l,d,f])=>c(Ee(.75*f,1*f,10),"#ffffff",l,3.35*f,d))),wn=l=>()=>z(l),Ta=[[xe.tree,xe.tree,xe.tree,xe.flower,xe.flower,xe.house,xe.barn,wn(0),wn(2)],[xe.palm,xe.palm,xe.palm,xe.parasol,xe.boat,wn(3),()=>ae.rock("#b9b2a4")],[()=>ae.cactus(4),()=>ae.cactus(3),()=>ae.rock(),()=>ae.mesa(),xe.palm,wn(8)],[Ss,Ss,Ss,()=>ae.snowman(),()=>ae.rock("#c3ccd6"),wn(11)],[()=>ae.lamp(),()=>ae.lamp(),()=>wa(xe.house()),()=>wa(Fe("#8fa3d8","#4a3b86")),xe.tree,wn(12)],[()=>ae.crater(1.6),()=>ae.crater(2.4),()=>ae.rock("#8f929c"),()=>ae.rock("#8f929c"),wn(16)],[xe.jungle,xe.jungle,xe.jungle,xe.palm,xe.mushroom,xe.bloom,wn(19)],[xe.jungle,xe.palm,()=>ae.rock("#9a8a72"),xe.egg||(()=>ae.egg()),()=>ae.dino("#6f8fd0"),wn(22)],[()=>ae.lolly(),()=>ae.lolly("#5cb8ff","#ffffff",4.6),()=>ae.cane(),()=>ae.cupcake(),xe.lolly||(()=>ae.lolly()),wn(24)],[()=>ae.coral(),()=>ae.coral("#ff9b4a"),()=>ae.coral("#b06fd0"),()=>ae.weed(),()=>ae.weed(),wn(28),wn(29)],[()=>ae.tower(10,"#4d7fc0"),()=>ae.tower(7.6,"#e0705a"),()=>ae.tower(5.4,"#f0c04a",2.4),()=>ae.lamp(),()=>ae.car(),xe.tree]],_n=l=>xe[l]?xe[l]():ae[l](),at=(l,d,f=0,C=0,L=0)=>l.map(U=>U.clone().scale(d,d,d).translate(f,C,L)),Aa=[()=>at([...xe.windmill(),...Ie().map(l=>l.clone().translate(0,5.7,2.05))],1.5),()=>at(_n("roundhouse"),1),()=>at(ae.lighthouse(),1.35),()=>[...at(xe.boat(),2.6),...at(_n("chest"),.8,4.6,0,2)],()=>[...at(ae.mesa(),1.6,-1.5,0,0),...at(ae.mesa(),1,4,0,2)],()=>[...at(xe.pond(),1.7),...at(xe.palm(),1.3,-4.5,0,-3),...at(xe.palm(),1.1,4.6,0,-3.4)],()=>at(_n("castle"),1.5),()=>at(_n("peak"),1.1),()=>at(_n("circus"),1.7),()=>at(_n("balloon"),1.5),()=>at(ae.rocket(),1.5),()=>[...at(_n("dome"),1.7),...at(ae.crater(1.2),1,6,0,3)],()=>[...[0,1,2,3].map(l=>c(y(9-l*2.1,1.8,9-l*2.1,.12),l%2?"#c3b68e":"#a99c74",0,.9+l*1.8,0)),c(y(1.9,2.6,1.9,.1),"#7a6f50",0,8.4,0),c(y(2,7,1,.05),"#d8cca2",0,3,3.6,-.55),...at(xe.jungle(),.9,6,0,-4)],()=>[...at(xe.jungle(),1.9),...at(z(18),1,3.4,0,3.6),...at(z(18),.8,-3.6,0,3.4),...at(z(20),.8,0,7.6,1)],()=>at(ae.volcano(),1.5),()=>[...at(_n("egg"),1.5,-2,0,0),...at(_n("egg"),1.1,2.6,0,1.6),...at(ae.dino(),.95,1.6,0,-4)],()=>at(ae.cupcake(),2.4),()=>[...at(_n("castle").map(l=>{let d=l.attributes.color,f=d.array;for(let C=0;C<f.length;C+=3)f[C]=Math.min(1,f[C]*1.5+.25),f[C+1]*=.75,f[C+2]=Math.min(1,f[C+2]*1.05+.1);return l}),1.4),...at(ae.lolly(),1,-6,0,3),...at(ae.lolly("#5cb8ff"),1,6,0,3)],()=>[...at(ae.coral(),1.8,-2),...at(ae.coral("#ff9b4a"),1.5,3,0,-1.5),...at(ae.coral("#b06fd0"),1.2,1.5,0,3.8),...at(ae.fish(),1.2,0,7.5,1)],()=>[...at(xe.boat(),2.7).map(l=>l.rotateZ(.35).translate(0,.4,0)),...at(_n("chest"),1,5,0,2.5),...at(ae.weed(),1.3,-5,0,1)],()=>at(_n("ferris"),1.5),()=>[...at(ae.tower(13,"#6f8fd0",3.4),1,-3),...at(ae.tower(9.6,"#e8a23c",3),1,2.6,0,-1),...at(ae.tower(6.6,"#5fb08a",2.6),1,1.4,0,3.4)]],w=[],B=[],K=new Set;function X(l){let d=Ki[l],[f,C]=pt[l];K.add(l),o=31+l*17;let L=[];L.push(()=>{let k=new Yn,Z=new Yn,Q=u()*6;for(let ie=0;ie<=72;ie++){let Ae=ie/72*P,V=Math.sin(Ae*3+Q)*2+Math.sin(Ae*5+Q*2)*1.6,Pe=b+1+V;k[ie?"lineTo":"moveTo"](Math.cos(Ae)*Pe,Math.sin(Ae)*Pe),Z[ie?"lineTo":"moveTo"](Math.cos(Ae)*(Pe+6),Math.sin(Ae)*(Pe+6))}let ze=new Ht(new ni(k,{depth:2.4,bevelEnabled:!1}),_s(Dt[l])),De=new Ht(new ni(Z,{depth:1.2,bevelEnabled:!1}),_s([4,5].includes(l)?"#6c7188":"#f0dca4"));for(let[ie,Ae]of[[ze,-2.38],[De,-2.6]])ie.rotation.x=-_,ie.position.set(f,Ae,C),ie.receiveShadow=!0,d.add(ie)}),L.push(()=>{for(let k of j)k.land===l&&vs(k.t.p,d)}),L.push(()=>{for(let k of _e)if(k.land===l){if(k.kind==="dead")continue;for(let Z=0;Z<k.legs.length;Z++)for(let Q=Z+1;Q<k.legs.length;Q++)vs($i(k,Z,Q).p,d,1,.012*(Z+Q))}});for(let k of _e)k.land===l&&k.kind==="loop"&&L.push(()=>{let Z=I(Aa[k.place]());Z.position.set(k.cx,0,k.cz),Z.rotation.y=Math.atan2(k.x-k.cx,k.z-k.cz),d.add(Z),w[k.place]=Z});for(let k of _e)k.land===l&&k.kind==="dead"&&L.push(()=>{let Z=k.legs[0],Q=[c(T(8.2,8.4,.36,40),"#8a5a33",0,0,0),c(T(7.6,7.6,.4,40),"#d9b07a",0,.02,0)],ze=I(Q);ze.position.set(k.x+Z.dx*6.5,-.02,k.z+Z.dz*6.5),d.add(ze);let De=I([c(y(3.6,.5,.5,.1),"#d8342b",0,1.5,0),c(y(.4,1.6,.4,.05),"#f4f1ea",-1.2,.8,.1),c(y(.4,1.6,.4,.05),"#f4f1ea",1.2,.8,.1),c(E(.32),"#ffd23f",-1.7,2,0),c(E(.32),"#ffd23f",1.7,2,0)]);De.position.set(k.x-Z.dx*2.4,0,k.z-Z.dz*2.4),De.rotation.y=Math.atan2(Z.dx,Z.dz),d.add(De);let ie=I(at(_n("chest"),.9)),Ae=-Z.dz,V=Z.dx;ie.position.set(k.x-Z.dx*4+Ae*6.5,0,k.z-Z.dz*4+V*6.5),ie.rotation.y=Math.atan2(Z.dx,Z.dz)-.4,d.add(ie);let Pe=I(z(Je[l]));Pe.scale.setScalar(1.5),Pe.position.set(k.x-Z.dx*7,0,k.z-Z.dz*7),Pe.rotation.y=Math.atan2(Z.dx,Z.dz),d.add(Pe),k.pal=Pe,Pe.visible=!se.friends[l]});let U=[];L.push(()=>{let k=0;for(;U.length<46&&k++<900;){let Z=u()*P,Q=Math.sqrt(u())*(b-7),ze=f+Math.cos(Z)*Q,De=C+Math.sin(Z)*Q,ie=u()*Ta[l].length|0,Ae=6.2;U.some(V=>Math.hypot(V.x-ze,V.z-De)<6.4)||_e.some(V=>V.land===l&&V.kind==="loop"&&Math.hypot(V.cx-ze,V.cz-De)<14.5)||_e.some(V=>V.land===l&&V.kind==="dead"&&Math.hypot(V.x-ze,V.z-De)<15)||Qi(ze,De,l)<Ae||U.push({x:ze,z:De,k:ie,r:u()*P,s:.95+u()*.7})}});let oe={};for(let k=0;k<5;k++)L.push(()=>{let Z=[];U.forEach((Q,ze)=>{if(ze%5!==k)return;let De=oe[Q.k]||(oe[Q.k]=Ma(Ta[l][Q.k]()));Z.push(De.clone().applyMatrix4(A.compose(a(Q.x,-.02,Q.z),M.setFromEuler(v.set(0,Q.r,0)),a(Q.s,Q.s,Q.s))))}),Z.length&&d.add(I(Z))});B.push(...L)}function Y(l){let d=new On;ys[l.id]=d,h.add(d),vs(l.t.p,d);let f=[];for(let L=l.wet[0]-6;L<=l.wet[1]+6;L+=7){let U=l.t.p[L],oe=l.t.p[L-1],k=l.t.p[L+1];if(!U)continue;let Z=Math.atan2(k.x-oe.x,k.z-oe.z);if(f.push(c(y(3.6,.4,4.2,.05),"#c98a4e",U.x,U.y-.2,U.z,0,Z)),(L-l.wet[0]+6)/7%3===0)for(let Q of[-1.4,1.4])f.push(c(T(.28,.36,U.y+3,8),"#8a5a33",U.x+Math.cos(Z)*Q,(U.y-3)/2,U.z-Math.sin(Z)*Q));for(let Q of[-1.75,1.75])f.push(c(y(.18,.9,.18,.02),"#d8342b",U.x+Math.cos(Z)*Q,U.y+.4,U.z-Math.sin(Z)*Q),c(y(.16,.16,3.9,.02),"#fff6e4",U.x+Math.cos(Z)*Q,U.y+.85,U.z-Math.sin(Z)*Q,0,Z))}let C=[];l.t.p.forEach((L,U)=>{if(U%5||L.y<.25||U>l.wet[0]-3&&U<l.wet[1]+3)return;let oe=pt.findIndex(k=>Math.hypot(k[0]-L.x,k[1]-L.z)<b+3);C.push(c(new pi(1.9,2.4+L.y*.8,L.y+.1,10),Dt[Math.max(0,oe)],L.x,(L.y-.1)/2-.03,L.z))}),f.length&&d.add(I(f)),C.length&&d.add(I(C))}let Ue=(()=>{let l=new Yn;for(let f=0;f<10;f++){let C=f*Math.PI/5-_,L=f%2?.42:.95;l[f?"lineTo":"moveTo"](Math.cos(C)*L,Math.sin(C)*L)}l.closePath();let d=new ni(l,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return d.rotateZ(Math.PI),d})(),Ve=[];for(let l of j){let d=l.kind==="link"?17:l.kind==="loop"?13:14;for(let f=d*.6;f<l.len-2;f+=d){let C=l.t.p[Math.round(f/hr)];C&&Ve.push({x:C.x,y:C.y+3.1,z:C.z,e:l.id,i:Ve.length})}}let Ce=new Vi(Ue,new gn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.55,roughness:.35}),Ve.length);Ce.frustumCulled=!1,h.add(Ce);let se={places:{},friends:{},stars:{},edges:{},lands:{0:1},seen:{},off:{},happy:{}},Xe=()=>me("save",JSON.parse(JSON.stringify(se)));for(let[l,d]of Object.entries(me("load")||{}))l in se&&d&&typeof d=="object"?se[l]={...se[l],...d}:l==="bonus"&&(se.bonus=+d||0);let ot=l=>Object.keys(l).length;ee=h;let ct=[[Le(e.color||fe[0]),0],[pe([...et(e.color||fe[0],2.6),...tt("#22252b",7,.4).map(l=>l.scale(1,1,.75))],1.3),4]],qe=[2.25,1.3],_t=3.9,en=["#2f77b8","#ffc814","#3a9a4c","#f26a1b","#7a3aa3","#e8639a","#19a7a0","#d3203a","#8bbf3a","#5b6fd6","#c98a4e"],wt=11.45,ut=[],qt=[2,18,20,17,10,6,0,7,12,3,5],Ye=l=>Xt[l>>1][l%2],sn=()=>ut.filter(l=>l.L!==null&&!l.gone).map(l=>l.L),It=l=>Object.keys(se.off).filter(d=>se.off[d]===l+1).map(Number),vi=l=>[-1,1].flatMap(d=>[-1.02,1.02].map(f=>je.clone().translate(f,.5,d*l*.62)));function tn(l,d){let C=ut.find(L=>L.L===null&&!L.gone);if(!C){let L=[0,1,2,3,4,5,6,7,8,9,10].find(U=>!ut.some(oe=>oe.k===U));C={k:L,v:I([...et(en[L],3.4),...vi(1.7)]),o:7.5+_t*ut.length,L:null,pop:d?1:0},h.add(C.v),ut.push(C)}return l!==null&&(C.L=l,C.m=I(z(Je[l])),C.m.scale.setScalar(1.05),C.m.position.set(0,1.02,0),C.v.add(C.m),d&&(C.hop=1)),kn(),C}let yi=()=>ut.filter(l=>!l.gone),kn=()=>{wt=2.25+7.5+_t*(Math.max(1,yi().length)-1)+1.7,rt.length&&Vl()},rt=[],He=0,St=0,Vt=0,Gt=0,Pt=null,Tt=null,Ke=null,an="ride",Dn=0,li=0,Ra=0,Lt=null,A_=null,Hl=_e.find(l=>l.land===0&&l.kind==="junction"),ur=(l,d)=>{let f=d?[...l.t.p].reverse():l.t.p;rt.push({p:f,len:l.len,n:l.t.n,e:l,dir:d}),rt.length>26&&rt.shift(),se.edges[l.id]||(se.edges[l.id]=1,fr=!0);let C=_e[d?l.a:l.b];se.seen[C.id]=1,ad(l,d),Pt=null,Tt=null},Th=()=>{let l=rt[rt.length-1];return l.e?{n:_e[l.dir?l.e.a:l.e.b],l:l.dir?l.e.la:l.e.lb}:null},fr=!0,ci=(l,d)=>{let f=rt.length-1;for(;l<0&&f>0;)f--,l+=rt[f].len;let C=rt[f],L=he(l/C.len,0,1)*C.n,U=Math.min(C.n-1,Math.floor(L)),oe=C.p[U],k=C.p[U+1];return d.lerpVectors(oe,k,L-U)},Ut=a(),Kt=a(),Gn=a(),ji=a(0,0,1);function Ah(){id(Rh)}let Rh=0;function Vl(){let l=He;for(let d=0;d<rt.length-1;d++)l+=rt[d].len;for(let d=0;d<24&&l<wt+4;d++){let f=rt[0],C;if(f.e){let L=_e[f.dir?f.e.b:f.e.a],U=f.dir?f.e.lb:f.e.la,oe=L.kind==="dead"?[]:Te(L,U).map(Q=>Q.leg),k=oe.find(Q=>j[L.legs[Q].edge].kind==="ring")??oe.find(Q=>j[L.legs[Q].edge].kind!=="dead")??oe[0];if(k===void 0)break;let Z=$i(L,k,U);C={p:Z.p,len:Z.len,n:Z.n,arc:1,next:f.e.id,from:L,o:U,in:k}}else{let L=j[f.from.legs[f.in].edge],U=L.b===f.from.id&&L.lb===f.in?0:1;C={p:U?[...L.t.p].reverse():L.t.p,len:L.len,n:L.t.n,e:L,dir:U}}rt.unshift(C),l+=C.len}}let R_=a(),C_=a(),I_=new In,P_=a(0,1,0);function id(l){let d=[...ct.map(([L,U],oe)=>({v:L,d:qe[0]+U,h:qe[oe],fly:11-oe})),...ut.map(L=>({v:L.v,d:qe[0]+L.o,h:1.7,c:L,fly:2.4}))],f=Ke&&Ke.long&&Ke.f||0,C=0;for(let L of ut){if(L.gone)continue;let U=7.5+_t*C++;L.o+=(U-L.o)*Math.min(1,l*3)}if(d.forEach((L,U)=>{let oe=L.d;if(f){let Z=he(f*1.25-(L.c?Math.min(U,8)*.03:0),0,1),Q=Z*Z*(3-2*Z);L.e=Q,oe=Se(oe,L.c?oe-(qe[0]+7.5-1.7):wt-oe,Q)}if(ci(He-oe+L.h*.6,Ut),ci(He-oe-L.h*.6,Kt),Ke&&!Ke.long)for(let Z of[Ut,Kt]){let Q=Ke.c,ze=Z.x-Q.x,De=Z.z-Q.z,ie=Ke.a;Z.set(Q.x+ze*Math.cos(ie)+De*Math.sin(ie),Z.y,Q.z-ze*Math.sin(ie)+De*Math.cos(ie))}let k=L.v;if(k.position.addVectors(Ut,Kt).multiplyScalar(.5),k.position.y+=F-.06,Gn.copy(Ut),Gn.y=k.position.y+(Ut.y-Kt.y)*.5,k.lookAt(Gn),U||ji.subVectors(Ut,Kt).normalize(),f&&(k.position.y+=Math.sin(L.e*Math.PI)*L.fly,k.rotateY(L.e*Math.PI)),k.wheels)for(let Z of k.wheels)Z.rotation.x+=St*l*2;if(L.c){let Z=L.c;Z.pop>0&&(Z.pop=Math.max(0,Z.pop-l*1.6)),Z.gone&&(Z.gone+=l*2.2),k.scale.setScalar(Math.max(.01,Z.gone?1-Math.min(1,Z.gone-1):1-Z.pop**2*(1+Math.sin(Z.pop*9)*.2))),Z.m&&(Z.hop>0&&(Z.hop=Math.max(0,Z.hop-l*1.3)),Z.m.position.y=1.02+(ce?0:Math.sin(Z.hop*Math.PI||0)*2.2+Math.abs(Math.sin(li*3+Z.k*1.7))*.1*Math.min(1,St/6)))}}),ut.some(L=>L.gone>=2)){for(let L of ut)L.gone>=2&&(h.remove(L.v),L.v.geometry.dispose());ut=ut.filter(L=>!(L.gone>=2)),kn()}}function sd(){let l=rt.length-1,d=He-wt;for(;d<0&&l>0;)l--,d+=rt[l].len;d=Math.max(0,d),rt=rt.slice(l).reverse().map(f=>({...f,p:[...f.p].reverse(),...f.e?{dir:1-f.dir}:{in:f.o,o:f.in,next:f.from.legs[f.in].edge}})),He=rt[rt.length-1].len-d,yi().forEach((f,C,L)=>f.o=7.5+_t*(L.length-1-C)),ut.reverse(),Pt=null,Tt=null,Vl()}let Ch={logs:["stop","Logs on the track! Stop!","Tap the logs!",()=>at(xe.logs?_n("logs"):ae.rock(),1)],rocks:["stop","Rocks on the track! Stop!","Tap the rocks!",()=>[...ae.rock("#8f979f"),...at(ae.rock("#aab0b8"),.8,-1.6,0,1.4)]],drift:["stop","Deep snow ahead! Stop!","Tap the snow!",()=>[[-1.6,0,1.6],[.2,.6,2],[1.9,-.2,1.5],[.4,-1.4,1.5]].map(([l,d,f])=>c(E(f),"#ffffff",l,f*.55,d))],canes:["stop","Candy canes on the track! Stop!","Tap the candy!",()=>[...ae.cane().map(l=>l.clone().rotateZ(1.4).translate(2.6,.7,0)),...ae.cane().map(l=>l.clone().rotateZ(1.45).translate(2.4,1.5,1))]],bridge:["stop","The bridge is broken! Stop!","Tap to mend it!",()=>[c(y(4.4,.5,.5,.1),"#d8342b",0,1.6,0),c(y(4.4,.5,.52,.1),"#ffffff",0,2.3,0),c(y(.4,3,.4,.05),"#5a3a20",-1.9,1.5,0),c(y(.4,3,.4,.05),"#5a3a20",1.9,1.5,0),c(E(.4),"#ffb300",-1.9,3.2,0),c(E(.4),"#ffb300",1.9,3.2,0)]],meteor:["stop","Space rocks! Stop!","Tap the space rocks!",()=>[...at(ae.rock("#7a5fa8"),1.1),c(E(.5),"#ff8a2a",1,2.2,.4)]],jam:["stop","A car on the track! Stop!","Tap to push it!",()=>at(ae.car("#ffd23f"),1.25)],sheep:["toot","A sheep on the track! Blow the whistle!","",()=>at(z(2),1.5)],trex:["toot","A dinosaur! Blow the whistle!","",()=>ae.dino("#e0633a","#ffd23f")],octopus:["toot","A giant octopus! Blow the whistle!","",()=>at(z(27),2.6)],ufo:["toot","A flying saucer! Blow the whistle!","",()=>[c(E(1.5),"#9fdcf3",0,3.6,0),c(E(3),"#b8c4cf",0,3,0,0,0,0,1,.28,1),...[0,1,2,3,4,5].map(l=>c(E(.3),l%2?"#ffd23f":"#e2382c",Math.cos(l*1.047)*2.6,3,Math.sin(l*1.047)*2.6))]],boulder:["run","A giant boulder! Go fast!","",()=>[c(it(3,1),"#b9743f",0,0,0),c(it(2.6,1),"#a5632f",.7,.5,.3)]],snowball:["run","A giant snowball! Go fast!","",()=>[c(E(3.1),"#ffffff",0,0,0),c(E(.5),"#cfe0ea",2.6,1,1),c(E(.6),"#cfe0ea",-1,2.6,-1)]],gumball:["run","A giant gumball! Go fast!","",()=>[c(E(3),"#ff5f9e",0,0,0),c(ve(2.7,.45),"#ffffff",0,0,0)]]},Wl={},rd=l=>{if(!Wl[l]){let d=I(Ch[l][3]());d.visible=!1;let f=new On;f.add(d),f.m=d,h.add(f),Wl[l]=f}return Wl[l]};function ad(l,d){if(Lt&&(Lt.stage==="chase"&&pr("You got away!"),Lt.g.m.visible=!1,Lt=null,r("tap").hidden=!0),es(),l.kind!=="link")return;let[f,...C]=Ch[l.hazard];if(l.times=(l.times||0)+1,l.times>1&&u()<.35)return;let L=rd(l.hazard);Lt={kind:f,name:l.hazard,g:L,stage:"wait",warn:C[0],tap:C[1],d:l.len*(f==="run"?.18:.62),hits:0,t:0,seg:rt[rt.length-1],brave:!0},L.scale.setScalar(1),L.rotation.set(0,0,0),L.m.rotation.set(0,0,0),f!=="run"&&(ci(Lt.d,Ut),ci(Lt.d+1,Kt),L.position.copy(Ut),L.position.y+=F,L.lookAt(Kt.x,L.position.y,Kt.z),f==="toot"&&Lt.name!=="ufo"&&L.rotateY(Math.PI),L.m.visible=!0)}function od(l){let d=Lt;if(!d)return;if(rt[rt.length-1]!==d.seg){d.stage==="chase"&&pr("You got away!"),d.g.m.visible=!1,Lt=null,es(),r("tap").hidden=!0;return}let f=d.d-He;if(d.t+=l,d.kind==="run"){if(d.stage==="wait"&&He>d.d&&(d.stage="chase",d.b=He-wt-22.5,cn(d.warn,"danger",3),d.g.m.visible=!0,r("flash").hidden=!1,r("fast").classList.add("hot")),d.stage==="chase"){let C=Math.min(16.5,8+d.t*4);d.b+=(an==="ride"?C:0)*l,ci(d.b,Ut),d.g.position.copy(Ut),d.g.position.y+=3.3,ci(d.b+1,Kt),d.g.lookAt(Kt.x,d.g.position.y,Kt.z),d.g.m.rotation.x+=C*l/3,(Ze-=l)<0&&(Ze=.45,me("air","lowpass",150,.6,.06,.12,.3,.25));let L=He-wt-3;d.b>L?(d.brave=!1,d.stage="gone",d.g.m.visible=!1,Da(Ut,d.name==="snowball"?"#ffffff":d.name==="gumball"?"#ff8fc0":"#b9743f"),Ca=1.4,Vt=1,me("clunk"),cn("Bump! What a push!","",2),es()):(He>d.seg.len-12||d.t>11&&d.d-d.b>30)&&(d.stage="gone",d.g.m.visible=!1,Da(d.g.position,"#ffffff"),es(),pr("You got away!"))}return}if(d.stage==="wait"&&!vn&&f<58&&f>0&&(d.stage="warn",cn(d.warn,"danger",6),r("flash").hidden=!1,(d.kind==="toot"?r("toot"):r("go")).classList.add("hot")),d.again>0&&d.stage==="warn"&&(d.again-=l)<=0&&cn("Blow the whistle!","danger",5),d.stage==="warn"&&(!ce&&d.kind==="toot"&&(d.g.m.position.y=Math.abs(Math.sin(li*5))*.6),f<qe[0]*.4+3.2&&St>.4?ld(d):d.kind==="stop"&&St<.3&&f<57&&(d.stage="tap",es(),Ih(d.tap))),d.stage==="flee"){d.f+=l;let C=d.f;d.name==="ufo"?d.g.position.y+=l*(8+C*20):d.name==="octopus"?d.g.position.y-=l*5:(d.g.position.addScaledVector(d.away,l*11),d.g.position.y=Math.max(0,d.g.position.y-l*2)*1+(ce?0:Math.abs(Math.sin(C*12))*.25)),C>2.4&&(d.g.m.visible=!1,d.stage="gone")}d.stage==="clear"&&(d.f+=l,d.g.scale.setScalar(Math.max(.01,1-d.f*2.2)),d.g.rotation.y+=l*6,d.f>.45&&(d.g.m.visible=!1,d.stage="gone"))}let Xl=l=>Math.max(0,Math.min(1,+e.up?.[l]||0)),Ni={engine:Xl("engine"),magnet:Xl("magnet"),springs:Xl("springs")},Ca=0,es=()=>{r("flash").hidden=!0;for(let l of["toot","go","fast"])r(l).classList.remove("hot")};function ld(l){l.brave=!1,St=-7+4.5*Ni.springs,bs=.9-.45*Ni.springs,Vt=0,dr=.5*(1-.7*Ni.springs),me("clunk"),ci(l.d,Ut),Ut.y+=2,Da(Ut,"#ffd23f"),cn("Bonk! No harm done.","",2.2),l.kind==="stop"?(l.stage="tap",es(),Ih(l.tap)):l.again=2.3,Mi()}let bs=0,dr=0;function Ih(l){let d=r("tap");d.textContent=l,d.hidden=!1}function ql(){let l=Lt;!l||l.stage!=="tap"||(l.hits++,me("knock"),Da(l.g.position,"#d9c7a8"),l.g.scale.setScalar(1-l.hits*.2),l.hits>=3&&(l.stage="clear",l.f=0,r("tap").hidden=!0,pr("All clear! Press Go!"),r("go").classList.add("hot")))}function pr(l){me("good");let d=Lt?.brave?5:2;se.bonus=(se.bonus||0)+d,cn(l+" +"+d,"big",2.4),mr(),Xe()}function Yl(){me("toot",2),Zl(6);let l=Lt;if(l&&l.kind==="toot"&&l.stage==="warn"||l&&l.kind==="toot"&&l.stage==="wait"&&l.d-He<70){l.stage="flee",l.f=0;let d=l.g.rotation;ci(l.d+1,Ut),ci(l.d,Kt);let f=Ut.x-Kt.x,C=Ut.z-Kt.z;l.away=a(C,0,-f).normalize(),l.name!=="octopus"&&l.name!=="ufo"&&l.g.lookAt(l.g.position.x+l.away.x,l.g.position.y,l.g.position.z+l.away.z),me("cry",{sheep:"Sheep",trex:"T. rex",octopus:"Octopus",ufo:"Alien"}[l.name]),es(),pr({sheep:"Thank you, sheep!",trex:"It ran away!",octopus:"Bye bye, octopus!",ufo:"Bye bye, aliens!"}[l.name])}}let Ia=90,ts=new Vi(E(.5,8),new gn({roughness:1,transparent:!0,opacity:.9}),Ia),Ph=[...Array(Ia)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),Pa=0;ts.frustumCulled=!1,h.add(ts);for(let l=0;l<Ia;l++)ts.setColorAt(l,new dt("#fff"));let Lh=new dt,La=(l,d,f,C,L,U,oe,k,Z,Q)=>{let ze=Ph[Pa];Object.assign(ze,{x:l,y:d,z:f,vx:C,vy:L,vz:U,l:k,m:k,s:Z,g:Q}),ts.setColorAt(Pa,Lh.set(oe)),ts.instanceColor.needsUpdate=!0,Pa=(Pa+1)%Ia},Da=(l,d)=>{for(let f=0;f<16;f++){let C=f*2.4;La(l.x,l.y+1,l.z,Math.cos(C)*(4+f%4),6+f%5,Math.sin(C)*(4+f%4),f%3?d:"#ffffff",1,.9,14)}},Zl=l=>{let d=ct[0][0];for(let f=0;f<l;f++)Ut.set(0,3.6,1.55).applyMatrix4(d.matrixWorld),La(Ut.x,Ut.y,Ut.z,(u()-.5)*1.5,3+u()*2,(u()-.5)*1.5,"#ffffff",1.3,.7+u()*.5,-.5)},Na=l=>{for(let d=0;d<44;d++)La(l.x+(u()-.5)*5,l.y+4,l.z+(u()-.5)*5,(u()-.5)*13,7+u()*8,(u()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][d%5],1.9,.62,11)},Jl=0;function cn(l,d="",f=2.6,C){C||be(l.replace(/ \+\d+$/,""));let L=r("say");L.textContent=l,L.className=d,L.hidden=!1,Jl=f}let cd='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',hd='<svg viewBox="0 0 24 24" style="fill:#d8342b;stroke:none"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/></svg>',ud='<svg viewBox="0 0 24 24" style="fill:#8a5a2b;stroke:none"><circle cx="6" cy="9" r="2.300"/><circle cx="10" cy="5.500" r="2.400"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="18.500" cy="9" r="2.300"/><path d="M12 10.500c-3 0-6 3.600-6 6.500 0 2 1.500 3 3.200 3 1 0 1.900-.5 2.800-.5s1.800.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.500-6-6.500z"/></svg>';function mr(){r("found").innerHTML=hd+ot(se.places)+" of 22",r("pals").innerHTML=ud+ot(se.friends)+" of 11",r("stars").innerHTML=cd+(ot(se.stars)+(se.bonus||0))}function Mi(){let l=r("go");l.className="rb"+(Vt?" stop":""),l.innerHTML=Vt?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'}function fd(l,d){let f=j[l.legs[d].edge];if(f.kind==="link"){let C=we[f.link],L=C[0]===l.land?C[1]:C[0];return se.lands[L]?Yt[L]:"New land?"}return f.kind==="spoke"?se.places[f.place]?Xt[l.land][f.place%2]:"???":f.kind==="dead"?se.friends[l.land]?"Dead end":"???":se.edges[f.id]?"":"New track"}let $l=["#2f74d0","#ff8a2a"].map(l=>{let d=new Yn([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(L=>new Ne(...L))),f=new Ht(new ni(d,{depth:.3,bevelEnabled:!1}),new gn({color:l,emissive:l,emissiveIntensity:.6}));f.geometry.rotateX(_);let C=new On;return C.add(f),C.visible=!1,h.add(C),C});function dd(){let l=r("fork");if(!Tt||Lt&&["warn","tap","clear","chase"].includes(Lt.stage)){l.hidden=!0,$l.forEach(d=>d.visible=!1);return}(l.hidden||l.k!==Tt.n.id+"/"+Tt.l)&&(l.hidden=!1,l.k=Tt.n.id+"/"+Tt.l,["L","R"].forEach((d,f)=>{let C=fd(Tt.n,Tt.w[f].leg);r(d).lastElementChild.textContent=C,r(d).setAttribute("aria-label",(f?"Right":"Left")+(C?", "+C:""));let L=Tt.n.legs[Tt.w[f].leg],U=$l[f];U.position.set(Tt.n.x+L.dx*9,1.1,Tt.n.z+L.dz*9),U.rotation.y=Math.atan2(L.dx,L.dz),U.visible=!0})),r("L").className=Pt===null?"":Pt===0?"on":"off",r("R").className=Pt===null?"":Pt===1?"on":"off",$l.forEach((d,f)=>{let C=Pt===null?1+(ce?0:Math.sin(li*6)*.12):Pt===f?1.35:.55;d.scale.setScalar(C)})}let gr=l=>{Tt&&(Pt=l,an==="ride"&&!Vt&&!Lt&&(Vt=1,Mi()))};function Dh(l,d){let f=l.getContext("2d"),C=-455,L=455,U=-500,oe=305,k=l.width,Z=l.height,Q=d?Math.min(k/(L-C),Z/(oe-U)):k/250,ze=ct[0][0].position;f.setTransform(1,0,0,1,0,0),f.fillStyle="#3b9fd6",f.fillRect(0,0,k,Z),d?f.setTransform(Q,0,0,Q,k/2-(C+L)/2*Q,Z/2-(U+oe)/2*Q):f.setTransform(Q,0,0,Q,k/2-ze.x*Q,Z/2-ze.z*Q),pt.forEach(([ie,Ae],V)=>{f.beginPath(),f.arc(ie,Ae,b,0,7),f.fillStyle=se.lands[V]?Dt[V]:"#7fb9da",f.fill(),se.lands[V]||(f.fillStyle="#ffffffcc",f.font='800 90px "Baloo 2","Trebuchet MS",sans-serif',f.textAlign="center",f.textBaseline="middle",f.fillText("?",ie,Ae+6))}),f.lineCap="round",f.lineJoin="round";let De=(ie,Ae,V,Pe)=>{f.setLineDash(Pe||[]),f.lineWidth=Ae,f.strokeStyle=V,f.beginPath(),ie.forEach((ke,vt)=>{vt%6&&vt<ie.length-1||f.lineTo(ke.x,ke.z)}),f.stroke(),f.setLineDash([])};for(let ie of j)if(se.edges[ie.id])De(ie.t.p,9,"#6b431d"),De(ie.t.p,5,"#f6dcae");else for(let[Ae,V,Pe]of[[ie.a,ie.la,0],[ie.b,ie.lb,1]])if(se.seen[Ae]&&_e[Ae].kind!=="dead"){let ke=Pe?[...ie.t.p].reverse():ie.t.p;De(ke.slice(0,Math.min(ke.length,ie.kind==="link"?50:34)),6,"#fff",[1,11])}for(let ie of _e)se.seen[ie.id]&&ie.kind!=="dead"&&(f.fillStyle="#6b431d",f.beginPath(),f.arc(ie.x,ie.z,7,0,7),f.fill(),f.fillStyle="#f6dcae",f.beginPath(),f.arc(ie.x,ie.z,4.5,0,7),f.fill());for(let ie of _e){let Ae=ie.kind==="loop",V=Ae?se.places[ie.place]:ie.kind==="dead"?se.friends[ie.land]:0;if(!Ae&&ie.kind!=="dead"||!V)continue;let Pe=Ae?ie.cx:ie.x,ke=Ae?ie.cz:ie.z;f.fillStyle=Ae?"#d8342b":"#8a5a2b",f.beginPath(),f.arc(Pe,ke,15,0,7),f.fill(),f.strokeStyle="#fff",f.lineWidth=4,f.stroke(),f.beginPath(),f.moveTo(Pe-7,ke),f.lineTo(Pe-2,ke+5),f.lineTo(Pe+7,ke-6),f.stroke()}for(let ie of sn()){let Ae=qt[ie],V=_e.find(ke=>ke.place===Ae);if(!se.lands[Ae>>1])continue;let Pe=d?46:36;f.fillStyle="#ffd23f",f.strokeStyle="#2a1520",f.lineWidth=4,f.beginPath(),f.arc(V.cx,V.cz,Pe/2+3,0,7),f.fill(),f.stroke(),f.drawImage(zh(ie),V.cx-Pe/2,V.cz-Pe/2,Pe,Pe)}d&&(f.font='800 27px "Baloo 2","Trebuchet MS",sans-serif',f.textAlign="center",f.textBaseline="middle",pt.forEach(([ie,Ae],V)=>{if(!se.lands[V])return;let Pe=[0,1].filter(ke=>se.places[V*2+ke]).length+(se.friends[V]?1:0);f.lineWidth=7,f.strokeStyle="#fff",f.fillStyle="#2a1520";for(let[ke,vt]of[[Yt[V],-10],[Pe+" of 3",18]])f.strokeText(ke,ie,Ae+vt),f.fillText(ke,ie,Ae+vt)})),f.save(),f.translate(ze.x,ze.z),f.rotate(Math.atan2(ji.z,ji.x)),f.scale(d?1.35:.8,d?1.35:.8),f.fillStyle="#fff",f.strokeStyle="#2a1520",f.lineWidth=4,f.beginPath(),f.moveTo(24,0),f.lineTo(-14,15),f.lineTo(-7,0),f.lineTo(-14,-15),f.closePath(),f.fillStyle="#ffd23f",f.fill(),f.stroke(),f.restore()}function Ua(){an="map",r("map").hidden=!1;let l=Math.min(innerWidth-32,1100),d=Math.min(innerHeight-104,900),f=Math.min(l/910,d/805),C=r("big"),L=Math.min(devicePixelRatio||1,2);C.style.width=910*f+"px",C.style.height=805*f+"px",C.width=910*f*L,C.height=805*f*L,Dh(C,!0)}function Nh(l,d,f){if(l==="place"){if(se.places[d])return;se.places[d]=1,cn("You found the "+Xt[d>>1][d%2]+"!","big",4)}else{if(se.friends[d])return;se.friends[d]=1,cn(nt[d]+" wants a ride! You found a friend!","big",4),tn(d,1),me("clunk")}me("hooray"),me("prize",2),l==="friend"&&(me("cry",nt[d]),me("meet",Je[d])),Ut.copy(f),Ut.y=1,Na(Ut),se.bonus=(se.bonus||0)+10,mr(),Xe(),fr=!0,ot(se.places)===22&&l==="place"&&setTimeout(()=>{ne||(cn("You found every place in the world!","big",9),Na(ct[0][0].position))},4200)}let Uh=l=>cn(nt[l]+" wants to go to the "+Ye(qt[l])+"!","",4),pd=(l,d)=>{let f=_e.find(L=>L.place===l),C=Math.atan2(f.cz-f.z,f.cx-f.x)+[0,.42,-.42,.84,-.84,1.26,-1.26,1.6,-1.6,1.9,-1.9][d%11];return a(f.cx+Math.cos(C)*16.4,0,f.cz+Math.sin(C)*16.4)},$n={};function Fh(l,d){let f=se.off[l]-1,C=Object.values($n).filter(Z=>Z.i===f).map(Z=>Z.k),L=0;for(;C.includes(L);)L++;let U=I(z(Je[l])),oe=pd(f,L),k=_e.find(Z=>Z.place===f);U.scale.setScalar(1.5),U.position.copy(oe),U.rotation.y=Math.atan2(k.cx-oe.x,k.cz-oe.z),h.add(U),$n[l]={m:U,i:f,k:L,p:oe,from:d,t:d?0:1}}let vn=null;function Oh(l){if(vn||Ke||an!=="ride")return;let d=ut.find(f=>f.L===l&&!f.gone);if(d){if(vn={L:l,c:d,t:0,off:1,i:_e[rt[rt.length-1].e?.a]?.place},!(vn.i>=0)){vn=null;return}me("brakes"),r("who").hidden=!0}}function Bh(l){vn||Ke||an!=="ride"||!$n[l]||(vn={L:l,t:0,off:0,i:$n[l].i},me("brakes"),r("who").hidden=!0)}function md(l){let d=vn;if(!(St>.05&&!d.go)){if(!d.go)if(d.go=1,St=0,d.off){let f=d.c;f.m.getWorldPosition(Ut),se.off[d.L]=d.i+1,Fh(d.L,Ut.clone()),f.v.remove(f.m),f.m.geometry.dispose(),f.m=null,f.L=null,me("cry",nt[d.L])}else{let f=$n[d.L];f.back=1,f.t=0,me("cry",nt[d.L])}if(d.t+=l,d.off&&d.t>1.1&&!d.said){d.said=1;let f=qt[d.L]===d.i;yi().length>1&&(d.c.gone=1),f&&!se.happy[d.L]?(se.happy[d.L]=1,se.bonus=(se.bonus||0)+20,me("hooray"),me("prize",2),cn("Just the right place! Thank you! +20","big",3.4),Na($n[d.L].p)):(me("good"),cn("Bye bye, "+nt[d.L]+"!","",2.6)),mr(),Xe(),fr=!0}if(!d.off&&d.t>1.1&&!d.said){d.said=1;let f=$n[d.L];h.remove(f.m),f.m.geometry.dispose(),delete $n[d.L],delete se.off[d.L],tn(d.L,1),me("clunk"),cn("All aboard!","big",2.4),Xe(),fr=!0}if(d.t>(d.off?3.2:2.6)){let f=d.off&&se.happy[d.L]&&ot(se.happy)===11&&!se.happy.all;vn=null,Vt=1,Mi(),f&&(se.happy.all=1,cn("Every friend is in the right place!","big",7),me("hooray"),Na(ct[0][0].position),Xe())}}}function gd(l){for(let d in $n){let f=$n[d];f.t<1&&!f.back?(f.t=Math.min(1,f.t+l*1.1),f.m.position.lerpVectors(f.from,f.p,f.t),f.m.position.y+=Math.sin(f.t*Math.PI)*5,f.m.scale.setScalar(Se(1.05,1.5,f.t))):f.back?(f.t=Math.min(1,f.t+l*1.1),Ut.copy(ct[0][0].position),f.m.position.lerpVectors(f.p,Ut,f.t),f.m.position.y+=Math.sin(f.t*Math.PI)*5+f.t*2,f.m.scale.setScalar(Se(1.5,.5,f.t))):f.m.position.y=ce?0:Math.max(0,Math.sin(li*4+f.k*2+f.i))*.35}}let Kl={};function zh(l){if(Kl[l])return Kl[l];let d=112,f=new Cn(d,d,{samples:4});f.texture.colorSpace=bn;let C=new Gi,L=new pn(30,1,.5,60);C.environment=h.environment,C.environmentIntensity=.7;let U=new js("#fff",2.4);U.position.set(-3,6,8);let oe=I(z(Je[l]));oe.rotation.y=-.35,C.add(U,oe),oe.updateMatrixWorld(!0);let k=new qn().setFromObject(oe),Z=k.getCenter(a()),Q=k.getSize(a()).length();L.position.set(Z.x,Z.y+Q*.3,Z.z+Q*1.75),L.lookAt(Z);let ze=new Uint8Array(d*d*4),De=document.createElement("canvas");De.width=De.height=d;let ie=De.getContext("2d"),Ae=ie.createImageData(d,d),V=de.getClearColor(new dt),Pe=de.getClearAlpha(),ke=de.toneMappingExposure;de.setClearColor("#000",0),de.setRenderTarget(f),de.clear(),de.render(C,L),de.readRenderTargetPixels(f,0,0,d,d,ze),de.setRenderTarget(null),de.setClearColor(V,Pe);for(let vt=0;vt<d;vt++)Ae.data.set(ze.subarray((d-1-vt)*d*4,(d-vt)*d*4),vt*d*4);for(let vt=0;vt<Ae.data.length;vt+=4){let Ft=Ae.data[vt+3]/255;if(Ft>0)for(let Nt=0;Nt<3;Nt++)Ae.data[vt+Nt]/=Ft}return ie.putImageData(Ae,0,0),oe.geometry.dispose(),f.dispose(),Kl[l]=De}function xd(){let l=r("who"),d=rt[rt.length-1];if(!(an==="ride"&&!vn&&!Ke&&d.e&&d.e.kind==="loop"&&He>6&&He<d.len-9)){l.hidden||(l.hidden=!0),l.k="";return}let C=d.e.place,L=sn().sort((ie,Ae)=>(qt[Ae]===C)-(qt[ie]===C)),U=It(C),oe=6,k=U.slice(0,Math.max(1,oe-L.length)),Z=L.slice(0,oe-k.length),Q=C+":"+Z+":"+k;if(!Z.length&&!k.length){l.hidden=!0;return}if(l.k===Q){l.hidden=!1;return}l.k=Q,l.hidden=!1;let ze=r("faces");ze.innerHTML="";let De=(ie,Ae)=>{let V=document.createElement("button"),Pe=document.createElement("canvas"),ke=zh(ie);Pe.width=Pe.height=ke.width,Pe.getContext("2d").drawImage(ke,0,0),V.append(Pe),V.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24"><path d="'+(Ae?"M12 3 4 12h5v9h6v-9h5z":"M12 21l8-9h-5V3H9v9H4z")+'"/></svg>'),V.className=Ae?"on":qt[ie]===C?"wish":"",V.dataset.f=ie,V.setAttribute("aria-label",Ae?nt[ie]+", get on":nt[ie]+", get off"),V.onclick=()=>Ae?Bh(ie):Oh(ie),ze.append(V)};Z.forEach(ie=>De(ie,0)),k.forEach(ie=>De(ie,1)),r("whot").textContent=Z.length?"Who gets off here?":"Who wants a ride?",se.places[C]&&be(r("whot").textContent)}function _d(){let{n:l,l:d}=Th(),f=rt[rt.length-1],C=He-f.len;if(l.kind==="dead"){He=f.len,St=0;let k=l.legs[0];Ke={c:a(l.x+k.dx*6.5,0,l.z+k.dz*6.5),a:0,t:0,n:l};return}let L,U=Te(l,d);if(l.kind==="through")L=U[0].leg;else if(l.kind==="loop")L=d===0?(f.e.flip=!f.e.flip)?1:2:0;else{if(Pt===null)return!1;L=U[Pt].leg}let oe=$i(l,d,L);rt.push({p:oe.p,len:oe.len,n:oe.n,arc:1,next:l.legs[L].edge,from:l,o:L,in:d}),He=C,Tt=null}function vd(){let l=rt[rt.length-1];He-=l.len;let d=j[l.next];ur(d,d.a===l.from.id&&d.la===l.o?0:1)}let Ql=0,xr,kh=a(),Gh=a(),jl=!0,ec=0,_r=60,Fa=0,vr=0;function Hh(l){li+=l,Rh=l;let d=rt[rt.length-1];if(Ke){if(Ke.t+=l,!(Ke.t<.9)){!Ke.cl&&Ke.said&&Ke.t>.9+Ke.hold&&(Ke.cl=1,me("clunk")),Ke.said||(Ke.said=1,!se.friends[Ke.n.land]?(Nh("friend",Ke.n.land,Ke.n.pal?Ke.n.pal.position:Ke.c),Ke.n.pal&&(Ke.n.pal.visible=!1),Ke.hold=6.2,Ke.wish=Ke.n.land):(cn("Dead end! Turn around.","",2.4),Ke.hold=.5)),Ke.wish!==void 0&&Ke.t>4.1&&(Uh(Ke.wish),Ke.wish=void 0),Ke.long=yi().length>1;let U=he((Ke.t-.9-Ke.hold)/(Ke.long?3:2.6),0,1);if(Ke.f=U,Ke.a=Math.PI*(U*U*(3-2*U)),U>=1){let oe=d.e,k=Ke.long;Ke=null,k?sd():(rt.length=0,ur(oe,d.dir?0:1),He=13.05),Vt=1,Mi()}}}else if(an==="ride"){if(bs>0)bs-=l,St+=l*8,(bs<=0||St>0)&&(St=0,bs=0);else{let oe=Vt?Gt>0?19+4*Ni.engine:11+4*Ni.engine:0;if(Ca>0&&(Ca-=l,oe=24),Gt>0&&(Gt-=l),d.e){let k=Th(),Z=d.len-He;k.n.kind==="junction"&&(Z<70&&!Tt&&(Tt={n:k.n,l:k.l,w:Te(k.n,k.l)}),Pt===null&&Z<34&&(oe=Math.min(oe,Math.max(0,(Z-1.5)*.55)))),k.n.kind==="dead"&&(oe=Math.min(oe,Math.max(1.2,Z*.5))),(k.n.kind==="loop"&&Z<20||d.e.kind==="loop")&&(oe=Math.min(oe,d.e.kind==="loop"&&!se.places[d.e.place]?7.5:12))}Lt&&Lt.stage==="tap"&&Lt.d-He>13&&(oe=Math.min(9,1+(Lt.d-He-13)*.5)),d.e&&d.e.kind==="loop"&&(sn().length||It(d.e.place).length)&&(oe=Math.min(oe,6.5)),vn&&(oe=0),St+=he(oe-St,-l*(oe<St?13:0),l*7),St<.02&&!oe&&(St=0),Tt&&Pt===null&&!Lt&&St<.6&&mt!==Tt.n.id&&(mt=Tt.n.id,be("Which way?")),Tt||(mt=-1)}vn&&md(l),He+=St*l,He<0&&(He=Math.max(He,-2));let U=rt[rt.length-1];U.e?(U.e.kind==="loop"&&He>U.len*.3&&Nh("place",U.e.place,a(_e[U.e.a].cx,0,_e[U.e.a].cz)),He>=U.len&&_d()===!1&&(He=Math.min(He,U.len-.01))):He>=U.len&&vd(),od(l)}Ah(),gd(l),xd();let f=ct[0][0].position;St>.6&&(ec+=l*St,ec>3.4&&(ec=0,me("chuff",++Re),Re%2&&Zl(1)));for(let U of Ve)se.stars[U.i]||(U.x-f.x)**2+(U.z-f.z)**2<(3+7*Ni.magnet)**2&&(se.stars[U.i]=1,me("strike",1047,.035,.7,0,"bell"),La(U.x,U.y,U.z,(f.x-U.x)*1.6*Ni.magnet,6,(f.z-U.z)*1.6*Ni.magnet,"#ffd23f",.6,1.1,0),mr());let C=0,L=1e9;if(pt.forEach((U,oe)=>{let k=Math.hypot(U[0]-f.x,U[1]-f.z);k<L&&(L=k,C=oe)}),C!==Ra&&L<b){Ra=C;let U=!se.lands[C];se.lands[C]=1,fr=!0,cn(U?"New land! "+Yt[C]+"!":Yt[C]+"!",U?"big":"",3),U&&me("strike",690,.07,1.5),Xe(),Ql=2.6,xr=sn().find(oe=>qt[oe]>>1===C)}Ql>0&&!Lt&&!Ke&&!vn&&(Ql-=l)<=0&&xr!==void 0&&Ra===qt[xr]>>1&&ut.some(U=>U.L===xr)&&Uh(xr),Jl>0&&(Jl-=l)<=0&&(r("say").hidden=!0),dd()}function Vh(l){let d=ct[0][0].position,f=Ut.copy(ji).setY(0).normalize(),C=innerHeight>innerWidth;if(Dn===1)Kt.set(d.x+f.x*2.5,d.y+3,d.z+f.z*2.5),Gn.set(d.x+f.x*30,d.y+1.2+ji.y*22,d.z+f.z*30);else{let Q=(wt-11.45)*.42,ze=(Dn===2?26:Tt&&Pt===null?17:15)+Q,De=(Dn===2?44:Tt?12:8.2)+Q*.72;Kt.set(d.x-f.x*(ze+(C?5:0)),d.y+De+(C?3:0),d.z-f.z*(ze+(C?5:0))),Gn.set(d.x+f.x*(Dn===2?8:11),d.y+1.5,d.z+f.z*(Dn===2?8:11));let ie=rt[rt.length-1].e;if(Lt&&Lt.stage==="chase"&&Dn!==2)Kt.set(d.x+f.x*15+f.z*5,d.y+8+(wt-11.4)*.16,d.z+f.z*15-f.x*5),Gn.set(d.x-f.x*9,d.y+2,d.z-f.z*9);else if(ie&&ie.kind==="loop"&&Dn===0){let Ae=_e[ie.a],V=d.x-Ae.cx,Pe=d.z-Ae.cz,ke=Math.hypot(V,Pe)||1;Kt.set(Ae.cx+V/ke*(C?38:31),13,Ae.cz+Pe/ke*(C?38:31)),Gn.set(Se(Ae.cx,d.x,.35),4.5,Se(Ae.cz,d.z,.35))}if(an==="cover"&&(Kt.set(d.x+Math.cos(li*.12)*22,10,d.z+Math.sin(li*.12)*22),Gn.copy(d)),Ke){let Ae=wt-11.45,V=Ke.n.legs[0],Pe=Ke.long?Math.min(20,Ae*.42):0,ke=24+Ae*.55;Gn.set(Ke.c.x+V.dx*Pe,0,Ke.c.z+V.dz*Pe),Kt.set(Gn.x+Math.cos(Ke.t*.25)*ke,13+Ae*.45,Gn.z+Math.sin(Ke.t*.25)*ke)}}let L=jl?1:1-Math.exp(-l*(Dn===1?9:Ke?2:3.6));jl=!1,kh.lerp(Kt,L),Gh.lerp(Gn,1-Math.exp(-l*(Dn===1?9:5))*(L<1?1:0)),st.position.copy(kh),dr>0&&!ce&&(dr-=l,st.position.x+=Math.sin(li*70)*dr*.7,st.position.y+=Math.cos(li*60)*dr*.5),st.lookAt(Gh);let U=0,oe=h.background,k=Lh.set(0,0,0),Z=0;if(pt.forEach((Q,ze)=>{let De=Math.hypot(Q[0]-d.x,Q[1]-d.z),ie=Math.max(0,1-De/150)**3;U+=ie,k.r+=Oe[ze].r*ie,k.g+=Oe[ze].g*ie,k.b+=Oe[ze].b*ie,Z+=nn[ze]*ie}),U){k.multiplyScalar(1/U),Z/=U;let Q=1-Math.exp(-l*1.6);oe.lerp(k,Q),h.fog.color.copy(oe),$t.intensity=Se($t.intensity,3*Z,Q),xs.intensity=Se(xs.intensity,.35+.3*Z,Q),h.environmentIntensity=Se(h.environmentIntensity,.22+.24*Z,Q)}$t.target.position.set(d.x+f.x*12,0,d.z+f.z*12),$t.position.set($t.target.position.x-26,58,$t.target.position.z+24),Ki.forEach((Q,ze)=>{Q.visible=Math.hypot(pt[ze][0]-d.x,pt[ze][1]-d.z)<275}),ys.forEach((Q,ze)=>{if(Q){let De=j[ze].t.p[j[ze].t.p.length>>1];Q.visible=Math.hypot(De.x-d.x,De.z-d.z)<240}})}let Oa=new Ot,tc=new In,yd=a(0,1,0);function Wh(l){let d=ct[0][0].position;tc.setFromAxisAngle(yd,ce?.6:li*2.2),Ve.forEach((f,C)=>{let L=!se.stars[C]&&Math.abs(f.x-d.x)<170&&Math.abs(f.z-d.z)<170;Oa.compose(Ut.set(f.x,f.y,f.z),tc,Kt.setScalar(L?1:0)),Ce.setMatrixAt(C,Oa)}),Ce.instanceMatrix.needsUpdate=!0,Ph.forEach((f,C)=>{f.l>0&&(f.l-=l,f.vy-=f.g*l,f.x+=f.vx*l,f.y+=f.vy*l,f.z+=f.vz*l);let L=f.l>0?f.s*(f.g<0?1.6-f.l/f.m*.8:Math.min(1,f.l*2.5)):0;Oa.compose(Ut.set(f.x,f.y,f.z),tc,Kt.setScalar(L)),ts.setMatrixAt(C,Oa)}),ts.instanceMatrix.needsUpdate=!0}function Ba(){if(B.length){B.shift()();return}let l=ct[0][0].position;for(let C of j)if(C.kind==="link"&&!ys[C.id]){let L=C.t.p[C.t.p.length>>1];if(Math.hypot(L.x-l.x,L.z-l.z)<300){Y(C);return}}let d=-1,f=330;pt.forEach((C,L)=>{let U=Math.hypot(C[0]-l.x,C[1]-l.z);!K.has(L)&&U<f&&(f=U,d=L)}),d>=0&&X(d)}let yr=0,Xh=0;function qh(l){if(ne)return;Xh=requestAnimationFrame(qh);let d=Math.min(.05,(l-yr)/1e3||.016);if(yr){let C=(l-yr)/1e3;C<.5&&an==="ride"&&!B.length&&(_r=Se(_r,1/Math.max(C,.001),.04),_r<27?(Fa+=C,Fa>2.5&&vr<4&&!N.has("hold")&&(Fa=0,vr++,_r=45,vr===1?$e=1:vr===2?(de.shadowMap.enabled=!1,$t.castShadow=!1,h.traverse(L=>{if(L.material)for(let U of[].concat(L.material))U.needsUpdate=!0})):$e*=.75,de.setPixelRatio($e),za())):Fa=0)}if(yr=l,an==="map"){Ba();return}let f=+N.get("sp")||1;for(let C=0;C<f;C++)Hh(d);Ba(),Vh(d*Math.min(f,3)),Wh(d),de.render(h,st),(Yh+=d)>.12&&(Yh=0,Dh(r("mini")))}let Yh=1,za=()=>{de.setSize(innerWidth,innerHeight,!1),st.aspect=innerWidth/innerHeight,st.fov=innerHeight>innerWidth?72:56,st.updateProjectionMatrix(),an==="map"&&Ua()};addEventListener("resize",za),za(),r("go").onclick=()=>{if(!vn){if(r("go").classList.remove("hot"),Lt&&Lt.stage==="tap"){cn(Lt.tap,"",2);return}Vt=Vt?0:1,me(Vt?"clunk":"brakes"),Mi()}},r("fast").onclick=()=>{vn||(Gt=4,Lt&&Lt.stage==="tap"||(Vt=1,Mi()),Zl(3))},r("toot").onclick=Yl,r("L").onclick=()=>gr(0),r("R").onclick=()=>gr(1),r("tap").onclick=ql,r("c").onpointerdown=ql,r("view").onclick=()=>{Dn=(Dn+1)%3,r("view").textContent=["View","Driver","Sky"][Dn]},r("mapb").onclick=Ua,r("mapx").onclick=()=>{r("map").hidden=!0,an="ride"},r("start").onclick=()=>{r("cover").hidden=!0,an="ride",Vt=1,Mi(),cn("Explore! Find every place.","",4)};let Zh=l=>{let d=l.key,f=n.activeElement;if(d==="Escape"){l.stopPropagation(),an==="map"?r("mapx").click():ka();return}if(d==="ArrowLeft")gr(0);else if(d==="ArrowRight")gr(1);else if(d===" ")f?.tagName!=="BUTTON"&&r("go").click();else if(d==="ArrowUp")r("fast").click();else if(d==="w")Yl();else if(d==="m")an==="map"?r("mapx").click():Ua();else return;(d!==" "||f?.tagName!=="BUTTON")&&l.preventDefault()},Jh=()=>{yr=0};addEventListener("keydown",Zh,!0),document.addEventListener("visibilitychange",Jh);let $h=()=>{if(!ne){ne=!0,cancelAnimationFrame(Xh),Xe(),removeEventListener("resize",za),removeEventListener("keydown",Zh,!0),document.removeEventListener("visibilitychange",Jh);try{h.traverse(l=>{l.geometry?.dispose();for(let d of[].concat(l.material||[]))d.map?.dispose(),d.dispose()}),h.environment?.dispose(),de.dispose(),de.forceContextLoss()}catch{}t.remove()}},ka=(l="done",d)=>{$h(),gs=null,me(l,d)};r("back").onclick=()=>{me("knock"),ka()},r("home").onclick=()=>{me("knock"),ka("home")},r("c").addEventListener("webglcontextlost",l=>{l.preventDefault(),ne||ka("done","no3d")});{let l=Hl.legs.findIndex(L=>j[L.edge].kind==="ring"),d=j[Hl.legs[l].edge],f=d.a===Hl.id&&d.la===l?1:0,C=f?d.a:d.b;if(ur(d,f?0:1),He=13,He>d.len*.9){rt.length=0;let L=j.find(U=>U.kind==="ring"&&U.land===0&&U.len>16)||d;ur(L,0),He=Math.min(L.len*.6,13)}}{let l=Object.keys(se.friends).filter(d=>!se.off[d]);l.length||tn(null);for(let d of l)tn(+d);for(let d in se.off)Fh(+d);kn(),ut.forEach((d,f)=>d.o=7.5+_t*f)}an="cover",mr(),Mi(),Ah(),X(0);for(let l=0;l<9;l++)Ba();return requestAnimationFrame(qh),s.X={ang:()=>Math.atan2(ji.x,ji.z),pos:()=>ct[0][0].position.clone(),get st(){return{state:an,s:He,sp:St,want:Vt,ask:Tt&&{n:Tt.n.id,l:Tt.l,w:Tt.w},choice:Pt,turn:!!Ke,haz:Lt&&{k:Lt.kind,n:Lt.name,st:Lt.stage,gap:Lt.d-He},land:Ra,e:rt.at(-1).e?.id,len:rt.at(-1).len,jobs:B.length,q3:vr,fps:_r}},S:se,N:_e,E:j,LINKS:we,step:l=>{for(let d=0;d<l;d++)Hh(1/30),d%6===0&&Ba()},pick:gr,whistle:Yl,tapHaz:ql,render(){Vh(.5),Wh(0),de.render(h,st)},info:()=>de.info.render,view:l=>{Dn=l},go(l){Vt=l,Mi()},fast(){Gt=4},openMap:Ua,hold(){an="hold"},ride(){an="ride",r("cover").hidden=!0},jump(l,d,f){rt.length=0,Ke=null,bs=0,Ca=0,ur(j[l],d),He=f,St=0,jl=!0,vn=null,Vl()},get TL(){return wt},get cars(){return ut.map(l=>l.L)},ends:()=>[ct[0][0].position.clone(),ut.at(-1).v.position.clone()],at:l=>ci(He-l,a(0,0,0)).clone(),getOff:Oh,getOn:Bh,homes:$n,WISH:qt,addCar(l){se.friends[l]=1,tn(l),Xe()}},s.close=$h,s}window.RayExplorer={open(i,e={}){return gs?.close(),gs=T_(i,e),!!gs},close(){gs?.close(),gs=null},get now(){return gs}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
