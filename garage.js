(()=>{var $RB=new Map;var $f=0,Zh=1,Zf=2;var tr=1,Jf=2,ta=3,Ns=0,Vn=1,pi=2,er=0,ea=1,Jh=2,Kh=3,Qh=4,Kf=5;var nr=100,Qf=101,jf=102,td=103,ed=104,nd=200,id=201,sd=202,rd=203,jh=204,tu=205,ad=206,od=207,ld=208,cd=209,hd=210,ud=211,fd=212,dd=213,pd=214,vl=0,yl=1,Ml=2,Or=3,bl=4,Sl=5,El=6,Tl=7,Kl=0,md=1,gd=2,Ki=0,eu=1,nu=2,iu=3,uo=4,su=5,ru=6,au=7;var ou=300,ir=301,na=302,Ql=303,jl=304,Br=1e3,Xi=1001,wl=1002,kn=1003,xd=1004;var fo=1005;var ei=1006,tc=1007;var xs=1008;var ri=1009,lu=1010,cu=1011,ia=1012,ec=1013,Oi=1014,Ri=1015,Bi=1016,nc=1017,ic=1018,sr=1020,hu=35902,uu=35899,fu=1021,du=1022,zi=1023,ps=1026,_s=1027,sc=1028,rc=1029,Ds=1030,ac=1031;var oc=1033,po=33776,mo=33777,go=33778,xo=33779,lc=35840,cc=35841,hc=35842,uc=35843,fc=36196,dc=37492,pc=37496,mc=37488,gc=37489,_o=37490,xc=37491,_c=37808,vc=37809,yc=37810,Mc=37811,bc=37812,Sc=37813,Ec=37814,Tc=37815,wc=37816,Ac=37817,Rc=37818,Cc=37819,Ic=37820,Pc=37821,Lc=36492,Nc=36494,Dc=36495,Uc=36283,Fc=36284,vo=36285,Oc=36286;var Pa=2300,Al=2301,xl=2302,Oh=2303,Bh=2400,zh=2401,kh=2402;var _d=3200;var yo=0,vd=1,vs="",Dn="srgb",La="srgb-linear",Na="linear",hn="srgb";var _l=7680;var yd=519,Md=512,bd=513,Sd=514,pu=515,Ed=516,Td=517,mu=518,gu=519,xu=35044;var _u="300 es",Mi=2e3,zr=2001;function $p(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Zp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Da(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function wd(){let i=Da("canvas");return i.style.display="block",i}var ff={},kr=null;function Ua(...i){let t="THREE."+i.shift();kr?kr("log",t,...i):console.log(t,...i)}function Ad(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function be(...i){i=Ad(i);let t="THREE."+i.shift();if(kr)kr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Me(...i){i=Ad(i);let t="THREE."+i.shift();if(kr)kr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function $s(...i){let t=i.join(" ");t in ff||(ff[t]=!0,be(...i))}function Rd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Cd={[vl]:vl,[Ml]:El,[bl]:bl,[Or]:Sl,[yl]:yl,[El]:Ml,[Tl]:Tl,[Sl]:Or},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uh=Math.PI/180,Rl=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xn[i&255]+Xn[i>>8&255]+Xn[i>>16&255]+Xn[i>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[e&63|128]+Xn[e>>8&255]+"-"+Xn[e>>16&255]+Xn[e>>24&255]+Xn[n&255]+Xn[n>>8&255]+Xn[n>>16&255]+Xn[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function Jp(i,t){return(i%t+t)%t}function fh(i,t,e){return(1-e)*i+e*t}function Id(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Bc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pd(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Ld(i,t){if(t.constructor===Float32Array)return i;let e=Bc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Eu=class Eu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Eu.prototype.isVector2=!0;var bt=Eu,hi=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let h=n[s+0],u=n[s+1],p=n[s+2],g=n[s+3],f=r[a+0],m=r[a+1],y=r[a+2],R=r[a+3];if(g!==R||h!==f||u!==m||p!==y){let M=h*f+u*m+p*y+g*R;M<0&&(f=-f,m=-m,y=-y,R=-R,M=-M);let _=1-o;if(M<.9995){let I=Math.acos(M),N=Math.sin(I);_=Math.sin(_*I)/N,o=Math.sin(o*I)/N,h=h*_+f*o,u=u*_+m*o,p=p*_+y*o,g=g*_+R*o}else{h=h*_+f*o,u=u*_+m*o,p=p*_+y*o,g=g*_+R*o;let I=1/Math.sqrt(h*h+u*u+p*p+g*g);h*=I,u*=I,p*=I,g*=I}}t[e]=h,t[e+1]=u,t[e+2]=p,t[e+3]=g}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],h=n[s+1],u=n[s+2],p=n[s+3],g=r[a],f=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+p*g+h*m-u*f,t[e+1]=h*y+p*f+u*g-o*m,t[e+2]=u*y+p*m+o*f-h*g,t[e+3]=p*y-o*g-h*f-u*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,u=o(n/2),p=o(s/2),g=o(r/2),f=h(n/2),m=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=f*p*g+u*m*y,this._y=u*m*g-f*p*y,this._z=u*p*y+f*m*g,this._w=u*p*g-f*m*y;break;case"YXZ":this._x=f*p*g+u*m*y,this._y=u*m*g-f*p*y,this._z=u*p*y-f*m*g,this._w=u*p*g+f*m*y;break;case"ZXY":this._x=f*p*g-u*m*y,this._y=u*m*g+f*p*y,this._z=u*p*y+f*m*g,this._w=u*p*g-f*m*y;break;case"ZYX":this._x=f*p*g-u*m*y,this._y=u*m*g+f*p*y,this._z=u*p*y-f*m*g,this._w=u*p*g+f*m*y;break;case"YZX":this._x=f*p*g+u*m*y,this._y=u*m*g+f*p*y,this._z=u*p*y-f*m*g,this._w=u*p*g-f*m*y;break;case"XZY":this._x=f*p*g-u*m*y,this._y=u*m*g-f*p*y,this._z=u*p*y+f*m*g,this._w=u*p*g+f*m*y;break;default:be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],u=e[2],p=e[6],g=e[10],f=n+o+g;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(p-h)*m,this._y=(r-u)*m,this._z=(a-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(p-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+u)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(r-u)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+p)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(a-s)/m,this._x=(r+u)/m,this._y=(h+p)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,u=e._z,p=e._w;return this._x=n*p+a*o+s*u-r*h,this._y=s*p+a*h+r*o-n*u,this._z=r*p+a*u+n*h-s*o,this._w=a*p-n*o-s*h-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let h=1-e;if(o<.9995){let u=Math.acos(o),p=Math.sin(u);h=Math.sin(h*u)/p,e=Math.sin(e*u)/p,this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this._onChangeCallback()}else this._x=this._x*h+n*e,this._y=this._y*h+s*e,this._z=this._z*h+r*e,this._w=this._w*h+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Tu=class Tu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(df.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(df.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,u=2*(a*s-o*n),p=2*(o*e-r*s),g=2*(r*n-a*e);return this.x=e+h*u+a*g-o*p,this.y=n+h*p+o*u-r*g,this.z=s+h*g+r*p-a*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this.z=Ye(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this.z=Ye(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-n*h,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dh.copy(this).projectOnVector(t),this.sub(dh)}reflect(t){return this.sub(dh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Tu.prototype.isVector3=!0;var k=Tu,dh=new k,df=new hi,wu=class wu{constructor(t,e,n,s,r,a,o,h,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,u)}set(t,e,n,s,r,a,o,h,u){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=h,p[6]=n,p[7]=a,p[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],h=n[6],u=n[1],p=n[4],g=n[7],f=n[2],m=n[5],y=n[8],R=s[0],M=s[3],_=s[6],I=s[1],N=s[4],C=s[7],c=s[2],P=s[5],S=s[8];return r[0]=a*R+o*I+h*c,r[3]=a*M+o*N+h*P,r[6]=a*_+o*C+h*S,r[1]=u*R+p*I+g*c,r[4]=u*M+p*N+g*P,r[7]=u*_+p*C+g*S,r[2]=f*R+m*I+y*c,r[5]=f*M+m*N+y*P,r[8]=f*_+m*C+y*S,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],u=t[7],p=t[8];return e*a*p-e*o*u-n*r*p+n*o*h+s*r*u-s*a*h}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],u=t[7],p=t[8],g=p*a-o*u,f=o*h-p*r,m=u*r-a*h,y=e*g+n*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let R=1/y;return t[0]=g*R,t[1]=(s*u-p*n)*R,t[2]=(o*n-s*a)*R,t[3]=f*R,t[4]=(p*e-s*h)*R,t[5]=(s*r-o*e)*R,t[6]=m*R,t[7]=(n*h-u*e)*R,t[8]=(a*e-n*r)*R,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let h=Math.cos(r),u=Math.sin(r);return this.set(n*h,n*u,-n*(h*a+u*o)+a+t,-s*u,s*h,-s*(-u*a+h*o)+o+e,0,0,1),this}scale(t,e){return $s("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(t,e)),this}rotate(t){return $s("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-t)),this}translate(t,e){return $s("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};wu.prototype.isMatrix3=!0;var Le=wu,ph=new Le,pf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mf=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let i={enabled:!0,workingColorSpace:La,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===hn&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===hn&&(s.r=Fr(s.r),s.g=Fr(s.g),s.b=Fr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===vs?Na:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[La]:{primaries:t,whitePoint:n,transfer:Na,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:t,whitePoint:n,transfer:hn,toXYZ:pf,fromXYZ:mf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}}),i}var Qe=Kp();function ds(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Fr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _r,Cl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_r===void 0&&(_r=Da("canvas")),_r.width=t.width,_r.height=t.height;let s=_r.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=_r}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Da("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ds(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ds(e[n]/255)*255):e[n]=ds(e[n]);return{data:e,width:t.width,height:t.height}}else return be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mh(s[a].image)):r.push(mh(s[a]))}else r=mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(be("Texture: Unable to serialize Texture."),{})}var jp=0,gh=new k,ni=class i extends Yi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Xi,s=Xi,r=ei,a=xs,o=zi,h=ri,u=i.DEFAULT_ANISOTROPY,p=vs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Us(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=h,this.offset=new bt(0,0),this.repeat=new bt(1,1),this.center=new bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==ou)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Br:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case wl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Br:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case wl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null;ni.DEFAULT_MAPPING=ou;ni.DEFAULT_ANISOTROPY=1;var Au=class Au{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,h=t.elements,u=h[0],p=h[4],g=h[8],f=h[1],m=h[5],y=h[9],R=h[2],M=h[6],_=h[10];if(Math.abs(p-f)<.01&&Math.abs(g-R)<.01&&Math.abs(y-M)<.01){if(Math.abs(p+f)<.1&&Math.abs(g+R)<.1&&Math.abs(y+M)<.1&&Math.abs(u+m+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(u+1)/2,C=(m+1)/2,c=(_+1)/2,P=(p+f)/4,S=(g+R)/4,x=(y+M)/4;return N>C&&N>c?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=P/n,r=S/n):C>c?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=P/s,r=x/s):c<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(c),n=S/r,s=x/r),this.set(n,s,r,e),this}let I=Math.sqrt((M-y)*(M-y)+(g-R)*(g-R)+(f-p)*(f-p));return Math.abs(I)<.001&&(I=1),this.x=(M-y)/I,this.y=(g-R)/I,this.z=(f-p)/I,this.w=Math.acos((u+m+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ye(this.x,t.x,e.x),this.y=Ye(this.y,t.y,e.y),this.z=Ye(this.z,t.z,e.z),this.w=Ye(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ye(this.x,t,e),this.y=Ye(this.y,t,e),this.z=Ye(this.z,t,e),this.w=Ye(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Au.prototype.isVector4=!0;var Mn=Au,Il=class extends Yi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ei,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Mn(0,0,t,e),this.scissorTest=!1,this.viewport=new Mn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ni({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ei,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ui=class extends Il{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Fa=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pl=class extends ni{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jl=class Jl{constructor(t,e,n,s,r,a,o,h,u,p,g,f,m,y,R,M){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,h,u,p,g,f,m,y,R,M)}set(t,e,n,s,r,a,o,h,u,p,g,f,m,y,R,M){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=h,_[2]=u,_[6]=p,_[10]=g,_[14]=f,_[3]=m,_[7]=y,_[11]=R,_[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),a=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(s),u=Math.sin(s),p=Math.cos(r),g=Math.sin(r);if(t.order==="XYZ"){let f=a*p,m=a*g,y=o*p,R=o*g;e[0]=h*p,e[4]=-h*g,e[8]=u,e[1]=m+y*u,e[5]=f-R*u,e[9]=-o*h,e[2]=R-f*u,e[6]=y+m*u,e[10]=a*h}else if(t.order==="YXZ"){let f=h*p,m=h*g,y=u*p,R=u*g;e[0]=f+R*o,e[4]=y*o-m,e[8]=a*u,e[1]=a*g,e[5]=a*p,e[9]=-o,e[2]=m*o-y,e[6]=R+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*p,m=h*g,y=u*p,R=u*g;e[0]=f-R*o,e[4]=-a*g,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*p,e[9]=R-f*o,e[2]=-a*u,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*p,m=a*g,y=o*p,R=o*g;e[0]=h*p,e[4]=y*u-m,e[8]=f*u+R,e[1]=h*g,e[5]=R*u+f,e[9]=m*u-y,e[2]=-u,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,m=a*u,y=o*h,R=o*u;e[0]=h*p,e[4]=R-f*g,e[8]=y*g+m,e[1]=g,e[5]=a*p,e[9]=-o*p,e[2]=-u*p,e[6]=m*g+y,e[10]=f-R*g}else if(t.order==="XZY"){let f=a*h,m=a*u,y=o*h,R=o*u;e[0]=h*p,e[4]=-g,e[8]=u*p,e[1]=f*g+R,e[5]=a*p,e[9]=m*g-y,e[2]=y*g-m,e[6]=o*p,e[10]=R*g+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,n){let s=this.elements;return li.subVectors(t,e),li.lengthSq()===0&&(li.z=1),li.normalize(),bs.crossVectors(n,li),bs.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),bs.crossVectors(n,li)),bs.normalize(),qo.crossVectors(li,bs),s[0]=bs.x,s[4]=qo.x,s[8]=li.x,s[1]=bs.y,s[5]=qo.y,s[9]=li.y,s[2]=bs.z,s[6]=qo.z,s[10]=li.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],h=n[8],u=n[12],p=n[1],g=n[5],f=n[9],m=n[13],y=n[2],R=n[6],M=n[10],_=n[14],I=n[3],N=n[7],C=n[11],c=n[15],P=s[0],S=s[4],x=s[8],A=s[12],E=s[1],H=s[5],Z=s[9],it=s[13],B=s[2],X=s[6],at=s[10],nt=s[14],Mt=s[3],st=s[7],rt=s[11],mt=s[15];return r[0]=a*P+o*E+h*B+u*Mt,r[4]=a*S+o*H+h*X+u*st,r[8]=a*x+o*Z+h*at+u*rt,r[12]=a*A+o*it+h*nt+u*mt,r[1]=p*P+g*E+f*B+m*Mt,r[5]=p*S+g*H+f*X+m*st,r[9]=p*x+g*Z+f*at+m*rt,r[13]=p*A+g*it+f*nt+m*mt,r[2]=y*P+R*E+M*B+_*Mt,r[6]=y*S+R*H+M*X+_*st,r[10]=y*x+R*Z+M*at+_*rt,r[14]=y*A+R*it+M*nt+_*mt,r[3]=I*P+N*E+C*B+c*Mt,r[7]=I*S+N*H+C*X+c*st,r[11]=I*x+N*Z+C*at+c*rt,r[15]=I*A+N*it+C*nt+c*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],u=t[13],p=t[2],g=t[6],f=t[10],m=t[14],y=t[3],R=t[7],M=t[11],_=t[15],I=h*m-u*f,N=o*m-u*g,C=o*f-h*g,c=a*m-u*p,P=a*f-h*p,S=a*g-o*p;return e*(R*I-M*N+_*C)-n*(y*I-M*c+_*P)+s*(y*N-R*c+_*S)-r*(y*C-R*P+M*S)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],h=t[2],u=t[6],p=t[10];return e*(a*p-o*u)-n*(r*p-o*h)+s*(r*u-a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],u=t[7],p=t[8],g=t[9],f=t[10],m=t[11],y=t[12],R=t[13],M=t[14],_=t[15],I=e*o-n*a,N=e*h-s*a,C=e*u-r*a,c=n*h-s*o,P=n*u-r*o,S=s*u-r*h,x=p*R-g*y,A=p*M-f*y,E=p*_-m*y,H=g*M-f*R,Z=g*_-m*R,it=f*_-m*M,B=I*it-N*Z+C*H+c*E-P*A+S*x;if(B===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/B;return t[0]=(o*it-h*Z+u*H)*X,t[1]=(s*Z-n*it-r*H)*X,t[2]=(R*S-M*P+_*c)*X,t[3]=(f*P-g*S-m*c)*X,t[4]=(h*E-a*it-u*A)*X,t[5]=(e*it-s*E+r*A)*X,t[6]=(M*C-y*S-_*N)*X,t[7]=(p*S-f*C+m*N)*X,t[8]=(a*Z-o*E+u*x)*X,t[9]=(n*E-e*Z-r*x)*X,t[10]=(y*P-R*C+_*I)*X,t[11]=(g*C-p*P-m*I)*X,t[12]=(o*A-a*H-h*x)*X,t[13]=(e*H-n*A+s*x)*X,t[14]=(R*N-y*c-M*I)*X,t[15]=(p*c-g*N+f*I)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,h=t.z,u=r*a,p=r*o;return this.set(u*a+n,u*o-s*h,u*h+s*o,0,u*o+s*h,p*o+n,p*h-s*a,0,u*h-s*o,p*h+s*a,r*h*h+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,u=r+r,p=a+a,g=o+o,f=r*u,m=r*p,y=r*g,R=a*p,M=a*g,_=o*g,I=h*u,N=h*p,C=h*g,c=n.x,P=n.y,S=n.z;return s[0]=(1-(R+_))*c,s[1]=(m+C)*c,s[2]=(y-N)*c,s[3]=0,s[4]=(m-C)*P,s[5]=(1-(f+_))*P,s[6]=(M+I)*P,s[7]=0,s[8]=(y+N)*S,s[9]=(M-I)*S,s[10]=(1-(f+R))*S,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=vr.set(s[0],s[1],s[2]).length(),o=vr.set(s[4],s[5],s[6]).length(),h=vr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Li.copy(this);let u=1/a,p=1/o,g=1/h;return Li.elements[0]*=u,Li.elements[1]*=u,Li.elements[2]*=u,Li.elements[4]*=p,Li.elements[5]*=p,Li.elements[6]*=p,Li.elements[8]*=g,Li.elements[9]*=g,Li.elements[10]*=g,e.setFromRotationMatrix(Li),n.x=a,n.y=o,n.z=h,this}makePerspective(t,e,n,s,r,a,o=Mi,h=!1){let u=this.elements,p=2*r/(e-t),g=2*r/(n-s),f=(e+t)/(e-t),m=(n+s)/(n-s),y,R;if(h)y=r/(a-r),R=a*r/(a-r);else if(o===Mi)y=-(a+r)/(a-r),R=-2*a*r/(a-r);else if(o===zr)y=-a/(a-r),R=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=p,u[4]=0,u[8]=f,u[12]=0,u[1]=0,u[5]=g,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=y,u[14]=R,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Mi,h=!1){let u=this.elements,p=2/(e-t),g=2/(n-s),f=-(e+t)/(e-t),m=-(n+s)/(n-s),y,R;if(h)y=1/(a-r),R=a/(a-r);else if(o===Mi)y=-2/(a-r),R=-(a+r)/(a-r);else if(o===zr)y=-1/(a-r),R=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=p,u[4]=0,u[8]=0,u[12]=f,u[1]=0,u[5]=g,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=y,u[14]=R,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Jl.prototype.isMatrix4=!0;var ln=Jl,vr=new k,Li=new ln,tm=new k(0,0,0),em=new k(1,1,1),bs=new k,qo=new k,li=new k,gf=new ln,xf=new hi,bi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],u=s[5],p=s[9],g=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,u)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-p,u),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,m),this._y=0);break;default:be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xf.setFromEuler(this),this.setFromQuaternion(xf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bi.DEFAULT_ORDER="XYZ";var Hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,_f=new k,yr=new hi,os=new ln,Xo=new k,va=new k,im=new k,sm=new hi,vf=new k(1,0,0),yf=new k(0,1,0),Mf=new k(0,0,1),bf={type:"added"},rm={type:"removed"},Mr={type:"childadded",child:null},xh={type:"childremoved",child:null},Un=class i extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new bi,n=new hi,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ln},normalMatrix:{value:new Le}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.multiply(yr),this}rotateOnWorldAxis(t,e){return yr.setFromAxisAngle(t,e),this.quaternion.premultiply(yr),this}rotateX(t){return this.rotateOnAxis(vf,t)}rotateY(t){return this.rotateOnAxis(yf,t)}rotateZ(t){return this.rotateOnAxis(Mf,t)}translateOnAxis(t,e){return _f.copy(t).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(vf,t)}translateY(t){return this.translateOnAxis(yf,t)}translateZ(t){return this.translateOnAxis(Mf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(os.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xo.copy(t):Xo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?os.lookAt(va,Xo,this.up):os.lookAt(Xo,va,this.up),this.quaternion.setFromRotationMatrix(os),s&&(os.extractRotation(s.matrixWorld),yr.setFromRotationMatrix(os),this.quaternion.premultiply(yr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Me("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null):Me("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),xh.child=t,this.dispatchEvent(xh),xh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),os.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),os.multiply(t.parent.matrixWorld)),t.applyMatrix4(os),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bf),Mr.child=t,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let u=0,p=h.length;u<p;u++){let g=h[u];r(t.shapes,g)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,u=this.material.length;h<u;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),u=a(t.textures),p=a(t.images),g=a(t.shapes),f=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),u.length>0&&(n.textures=u),p.length>0&&(n.images=p),g.length>0&&(n.shapes=g),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let h=[];for(let u in o){let p=o[u];delete p.metadata,h.push(p)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Un.DEFAULT_UP=new k(0,1,0);Un.DEFAULT_MATRIX_AUTO_UPDATE=!0;Un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var _n=class extends Un{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){a=!0;for(let R of t.hand.values()){let M=e.getJointPose(R,n),_=this._getHandJoint(u,R);M!==null&&(_.matrix.fromArray(M.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=M.radius),_.visible=M!==null}let p=u.joints["index-finger-tip"],g=u.joints["thumb-tip"],f=p.position.distanceTo(g.position),m=.02,y=.005;u.inputState.pinching&&f>m+y?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&f<=m-y&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new _n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Yo={h:0,s:0,l:0};function _h(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qe.workingColorSpace){if(t=Jp(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=_h(a,r,t+1/3),this.g=_h(a,r,t),this.b=_h(a,r,t-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(t,e=Dn){function n(r){r!==void 0&&parseFloat(r)<1&&be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){let n=Nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}copyLinearToSRGB(t){return this.r=Fr(t.r),this.g=Fr(t.g),this.b=Fr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return Qe.workingToColorSpace(Yn.copy(this),t),Math.round(Ye(Yn.r*255,0,255))*65536+Math.round(Ye(Yn.g*255,0,255))*256+Math.round(Ye(Yn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qe.workingColorSpace){Qe.workingToColorSpace(Yn.copy(this),e);let n=Yn.r,s=Yn.g,r=Yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),h,u,p=(o+a)/2;if(o===a)h=0,u=0;else{let g=a-o;switch(u=p<=.5?g/(a+o):g/(2-a-o),a){case n:h=(s-r)/g+(s<r?6:0);break;case s:h=(r-n)/g+2;break;case r:h=(n-s)/g+4;break}h/=6}return t.h=h,t.s=u,t.l=p,t}getRGB(t,e=Qe.workingColorSpace){return Qe.workingToColorSpace(Yn.copy(this),e),t.r=Yn.r,t.g=Yn.g,t.b=Yn.b,t}getStyle(t=Dn){Qe.workingToColorSpace(Yn.copy(this),t);let e=Yn.r,n=Yn.g,s=Yn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ss),this.setHSL(Ss.h+t,Ss.s+e,Ss.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ss),t.getHSL(Yo);let n=fh(Ss.h,Yo.h,e),s=fh(Ss.s,Yo.s,e),r=fh(Ss.l,Yo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yn=new Se;Se.NAMES=Nd;var Zs=class extends Un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bi,this.environmentIntensity=1,this.environmentRotation=new bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ni=new k,ls=new k,vh=new k,cs=new k,br=new k,Sr=new k,Sf=new k,yh=new k,Mh=new k,bh=new k,Sh=new Mn,Eh=new Mn,Th=new Mn,fs=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ni.subVectors(t,e),s.cross(Ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Ni.subVectors(s,e),ls.subVectors(n,e),vh.subVectors(t,e);let a=Ni.dot(Ni),o=Ni.dot(ls),h=Ni.dot(vh),u=ls.dot(ls),p=ls.dot(vh),g=a*u-o*o;if(g===0)return r.set(0,0,0),null;let f=1/g,m=(u*h-o*p)*f,y=(a*p-o*h)*f;return r.set(1-m-y,y,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,cs)===null?!1:cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(t,e,n,s,r,a,o,h){return this.getBarycoord(t,e,n,s,cs)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,cs.x),h.addScaledVector(a,cs.y),h.addScaledVector(o,cs.z),h)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sh.setScalar(0),Eh.setScalar(0),Th.setScalar(0),Sh.fromBufferAttribute(t,e),Eh.fromBufferAttribute(t,n),Th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sh,r.x),a.addScaledVector(Eh,r.y),a.addScaledVector(Th,r.z),a}static isFrontFacing(t,e,n,s){return Ni.subVectors(n,e),ls.subVectors(t,e),Ni.cross(ls).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ni.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),Ni.cross(ls).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;br.subVectors(s,n),Sr.subVectors(r,n),yh.subVectors(t,n);let h=br.dot(yh),u=Sr.dot(yh);if(h<=0&&u<=0)return e.copy(n);Mh.subVectors(t,s);let p=br.dot(Mh),g=Sr.dot(Mh);if(p>=0&&g<=p)return e.copy(s);let f=h*g-p*u;if(f<=0&&h>=0&&p<=0&&h-p>0)return a=h/(h-p),e.copy(n).addScaledVector(br,a);bh.subVectors(t,r);let m=br.dot(bh),y=Sr.dot(bh);if(y>=0&&m<=y)return e.copy(r);let R=m*u-h*y;if(R<=0&&u>=0&&y<=0)return o=u/(u-y),e.copy(n).addScaledVector(Sr,o);let M=p*y-m*g;if(M<=0&&g-p>=0&&m-y>=0)return Sf.subVectors(r,s),o=(g-p)/(g-p+(m-y)),e.copy(s).addScaledVector(Sf,o);let _=1/(M+R+f);return a=R*_,o=f*_,e.copy(n).addScaledVector(br,a).addScaledVector(Sr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Si=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(r,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),$o.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$o.copy(n.boundingBox)),$o.applyMatrix4(t.matrixWorld),this.union($o)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ya),Zo.subVectors(this.max,ya),Er.subVectors(t.a,ya),Tr.subVectors(t.b,ya),wr.subVectors(t.c,ya),Es.subVectors(Tr,Er),Ts.subVectors(wr,Tr),Vs.subVectors(Er,wr);let e=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Vs.z,Vs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Vs.z,0,-Vs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Vs.y,Vs.x,0];return!wh(e,Er,Tr,wr,Zo)||(e=[1,0,0,0,1,0,0,0,1],!wh(e,Er,Tr,wr,Zo))?!1:(Jo.crossVectors(Es,Ts),e=[Jo.x,Jo.y,Jo.z],wh(e,Er,Tr,wr,Zo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hs=[new k,new k,new k,new k,new k,new k,new k,new k],Di=new k,$o=new Si,Er=new k,Tr=new k,wr=new k,Es=new k,Ts=new k,Vs=new k,ya=new k,Zo=new k,Jo=new k,Ws=new k;function wh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ws.fromArray(i,r);let o=s.x*Math.abs(Ws.x)+s.y*Math.abs(Ws.y)+s.z*Math.abs(Ws.z),h=t.dot(Ws),u=e.dot(Ws),p=n.dot(Ws);if(Math.max(-Math.max(h,u,p),Math.min(h,u,p))>o)return!1}return!0}var Pn=new k,Ko=new bt,om=0,Zn=class extends Yi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xu,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?Bc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ko.fromBufferAttribute(this,e),Ko.applyMatrix3(t),this.setXY(e,Ko.x,Ko.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix3(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyMatrix4(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.applyNormalMatrix(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pn.fromBufferAttribute(this,e),Pn.transformDirection(t),this.setXYZ(e,Pn.x,Pn.y,Pn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.array)}};var Oa=class extends Zn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ba=class extends Zn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var an=class extends Zn{constructor(t,e,n){super(new Float32Array(t),e,n)}},lm=new Si,Ma=new k,Ah=new k,As=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):lm.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ma.subVectors(t,this.center);let e=Ma.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ma,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ah.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ma.copy(t.center).add(Ah)),this.expandByPoint(Ma.copy(t.center).sub(Ah))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cm=0,yi=new ln,Rh=new Un,Ar=new k,ci=new Si,ba=new Si,zn=new k,Gn=class i extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new($p(t)?Ba:Oa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yi.makeRotationFromQuaternion(t),this.applyMatrix4(yi),this}rotateX(t){return yi.makeRotationX(t),this.applyMatrix4(yi),this}rotateY(t){return yi.makeRotationY(t),this.applyMatrix4(yi),this}rotateZ(t){return yi.makeRotationZ(t),this.applyMatrix4(yi),this}translate(t,e,n){return yi.makeTranslation(t,e,n),this.applyMatrix4(yi),this}scale(t,e,n){return yi.makeScale(t,e,n),this.applyMatrix4(yi),this}lookAt(t){return Rh.lookAt(t),Rh.updateMatrix(),this.applyMatrix4(Rh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new an(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ci.setFromBufferAttribute(r),this.morphTargetsRelative?(zn.addVectors(this.boundingBox.min,ci.min),this.boundingBox.expandByPoint(zn),zn.addVectors(this.boundingBox.max,ci.max),this.boundingBox.expandByPoint(zn)):(this.boundingBox.expandByPoint(ci.min),this.boundingBox.expandByPoint(ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Me('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Me("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ba.setFromBufferAttribute(o),this.morphTargetsRelative?(zn.addVectors(ci.min,ba.min),ci.expandByPoint(zn),zn.addVectors(ci.max,ba.max),ci.expandByPoint(zn)):(ci.expandByPoint(ba.min),ci.expandByPoint(ba.max))}ci.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let u=0,p=o.count;u<p;u++)zn.fromBufferAttribute(o,u),h&&(Ar.fromBufferAttribute(t,u),zn.add(Ar)),s=Math.max(s,n.distanceToSquared(zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Me('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Me("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Zn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],h=[],u=new Uint8Array(n.count);for(let A=0;A<n.count;A++)o[A]=new k,h[A]=new k;let p=new k,g=new k,f=new k,m=new bt,y=new bt,R=new bt,M=new k,_=new k;function I(A,E,H){u[A]=u[E]=u[H]=1,p.fromBufferAttribute(n,A),g.fromBufferAttribute(n,E),f.fromBufferAttribute(n,H),m.fromBufferAttribute(r,A),y.fromBufferAttribute(r,E),R.fromBufferAttribute(r,H),g.sub(p),f.sub(p),y.sub(m),R.sub(m);let Z=1/(y.x*R.y-R.x*y.y);isFinite(Z)&&(M.copy(g).multiplyScalar(R.y).addScaledVector(f,-y.y).multiplyScalar(Z),_.copy(f).multiplyScalar(y.x).addScaledVector(g,-R.x).multiplyScalar(Z),o[A].add(M),o[E].add(M),o[H].add(M),h[A].add(_),h[E].add(_),h[H].add(_))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let A=0,E=N.length;A<E;++A){let H=N[A],Z=H.start,it=H.count;for(let B=Z,X=Z+it;B<X;B+=3)I(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let C=new k,c=new k,P=new k,S=new k;function x(A){P.fromBufferAttribute(s,A),S.copy(P);let E=o[A];C.copy(E),C.sub(P.multiplyScalar(P.dot(E))).normalize(),c.crossVectors(S,E);let Z=c.dot(h[A])<0?-1:1;a.setXYZW(A,C.x,C.y,C.z,Z)}for(let A=0,E=n.count;A<E;++A)u[A]&&x(A);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Zn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,h=new k,u=new k,p=new k,g=new k;if(t)for(let f=0,m=t.count;f<m;f+=3){let y=t.getX(f+0),R=t.getX(f+1),M=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,R),a.fromBufferAttribute(e,M),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),o.fromBufferAttribute(n,y),h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,M),o.add(p),h.add(p),u.add(p),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(R,h.x,h.y,h.z),n.setXYZ(M,u.x,u.y,u.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),p.subVectors(a,r),g.subVectors(s,r),p.cross(g),n.setXYZ(f+0,p.x,p.y,p.z),n.setXYZ(f+1,p.x,p.y,p.z),n.setXYZ(f+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)zn.fromBufferAttribute(t,e),zn.normalize(),t.setXYZ(e,zn.x,zn.y,zn.z)}toNonIndexed(){function t(o,h){let u=o.array,p=o.itemSize,g=o.normalized,f=new u.constructor(h.length*p),m=0,y=0;for(let R=0,M=h.length;R<M;R++){o.isInterleavedBufferAttribute?m=h[R]*o.data.stride+o.offset:m=h[R]*p;for(let _=0;_<p;_++)f[y++]=u[m++]}return new Zn(f,p,g)}if(this.index===null)return be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let h=s[o],u=t(h,n);e.setAttribute(o,u)}let r=this.morphAttributes;for(let o in r){let h=[],u=r[o];for(let p=0,g=u.length;p<g;p++){let f=u[p],m=t(f,n);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let u=a[o];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let h=this.parameters;for(let u in h)h[u]!==void 0&&(t[u]=h[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let h in n){let u=n[h];t.data.attributes[h]=u.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let u=this.morphAttributes[h],p=[];for(let g=0,f=u.length;g<f;g++){let m=u[g];p.push(m.toJSON(t.data))}p.length>0&&(s[h]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let p=s[u];this.setAttribute(u,p.clone(e))}let r=t.morphAttributes;for(let u in r){let p=[],g=r[u];for(let f=0,m=g.length;f<m;f++)p.push(g[f].clone(e));this.morphAttributes[u]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let u=0,p=a.length;u<p;u++){let g=a[u];this.addGroup(g.start,g.count,g.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},za=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=xu,this.updateRanges=[],this.version=0,this.uuid=Us()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Ef(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ef(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ti=new k,Wr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Bc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyMatrix4(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.applyNormalMatrix(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ti.fromBufferAttribute(this,e),ti.transformDirection(t),this.setXYZ(e,ti.x,ti.y,ti.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ua("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Zn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ua("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Pd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Ld(t,this.data.array)}},Ch=new k,hm=new k,um=new Le,Ui=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ch.subVectors(n,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ch),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||um.getNormalMatrix(t),s=this.coplanarPoint(Ch).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},fm=0,$i=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:fm++}),this.uuid=Us(),this.name="",this.type="Material",this.blending=ea,this.side=Ns,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=tu,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Se(0,0,0),this.blendAlpha=0,this.depthFunc=Or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_l,this.stencilZFail=_l,this.stencilZPass=_l,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Se().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ui().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qr=class extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rr,Sa=new k,Cr=new k,Ir=new k,Pr=new bt,Ea=new bt,Dd=new ln,Qo=new k,Ta=new k,jo=new k,Tf=new bt,Ih=new bt,wf=new bt,ka=class extends Un{constructor(t=new qr){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new Gn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new za(e,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new Wr(n,3,0,!1)),Rr.setAttribute("uv",new Wr(n,2,3,!1))}this.geometry=Rr,this.material=t,this.center=new bt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Me('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Cr.setFromMatrixScale(this.matrixWorld),Dd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cr.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;tl(Qo.set(-.5,-.5,0),Ir,a,Cr,s,r),tl(Ta.set(.5,-.5,0),Ir,a,Cr,s,r),tl(jo.set(.5,.5,0),Ir,a,Cr,s,r),Tf.set(0,0),Ih.set(1,0),wf.set(1,1);let o=t.ray.intersectTriangle(Qo,Ta,jo,!1,Sa);if(o===null&&(tl(Ta.set(-.5,.5,0),Ir,a,Cr,s,r),Ih.set(0,1),o=t.ray.intersectTriangle(Qo,jo,Ta,!1,Sa),o===null))return;let h=t.ray.origin.distanceTo(Sa);h<t.near||h>t.far||e.push({distance:h,point:Sa.clone(),uv:fs.getInterpolation(Sa,Qo,Ta,jo,Tf,Ih,wf,new bt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function tl(i,t,e,n,s,r){Pr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ea.x=r*Pr.x-s*Pr.y,Ea.y=s*Pr.x+r*Pr.y):Ea.copy(Pr),i.copy(t),i.x+=Ea.x,i.y+=Ea.y,i.applyMatrix4(Dd)}var us=new k,Ph=new k,el=new k,nl=new k,Ga=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,us)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=us.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(us.copy(this.origin).addScaledVector(this.direction,e),us.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ph.copy(t).add(e).multiplyScalar(.5),el.copy(e).sub(t).normalize(),nl.copy(this.origin).sub(Ph);let r=t.distanceTo(e)*.5,a=-this.direction.dot(el),o=nl.dot(this.direction),h=-nl.dot(el),u=nl.lengthSq(),p=Math.abs(1-a*a),g,f,m,y;if(p>0)if(g=a*h-o,f=a*o-h,y=r*p,g>=0)if(f>=-y)if(f<=y){let R=1/p;g*=R,f*=R,m=g*(g+a*f+2*o)+f*(a*g+f+2*h)+u}else f=r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*h)+u;else f=-r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*h)+u;else f<=-y?(g=Math.max(0,-(-a*r+o)),f=g>0?-r:Math.min(Math.max(-r,-h),r),m=-g*g+f*(f+2*h)+u):f<=y?(g=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+u):(g=Math.max(0,-(a*r+o)),f=g>0?r:Math.min(Math.max(-r,-h),r),m=-g*g+f*(f+2*h)+u);else f=a>0?-r:r,g=Math.max(0,-(a*f+o)),m=-g*g+f*(f+2*h)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Ph).addScaledVector(el,f),m}intersectSphere(t,e){if(t.radius<0)return null;us.subVectors(t.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,h=n+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,h,u=1/this.direction.x,p=1/this.direction.y,g=1/this.direction.z,f=this.origin;return u>=0?(n=(t.min.x-f.x)*u,s=(t.max.x-f.x)*u):(n=(t.max.x-f.x)*u,s=(t.min.x-f.x)*u),p>=0?(r=(t.min.y-f.y)*p,a=(t.max.y-f.y)*p):(r=(t.max.y-f.y)*p,a=(t.min.y-f.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(t.min.z-f.z)*g,h=(t.max.z-f.z)*g):(o=(t.max.z-f.z)*g,h=(t.min.z-f.z)*g),n>h||o>s)||((o>n||n!==n)&&(n=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,us)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,h=o.x,u=o.y,p=o.z,g=t.x-a.x,f=t.y-a.y,m=t.z-a.z,y=e.x-a.x,R=e.y-a.y,M=e.z-a.z,_=n.x-a.x,I=n.y-a.y,N=n.z-a.z,C=Math.abs(h),c=Math.abs(u),P=Math.abs(p),S,x,A,E,H,Z,it,B,X,at,nt,Mt;if(C>=c&&C>=P?(A=h,Z=g,X=y,Mt=_,h>=0?(S=u,x=p,E=f,H=m,it=R,B=M,at=I,nt=N):(S=p,x=u,E=m,H=f,it=M,B=R,at=N,nt=I)):c>=P?(A=u,Z=f,X=R,Mt=I,u>=0?(S=p,x=h,E=m,H=g,it=M,B=y,at=N,nt=_):(S=h,x=p,E=g,H=m,it=y,B=M,at=_,nt=N)):(A=p,Z=m,X=M,Mt=N,p>=0?(S=h,x=u,E=g,H=f,it=y,B=R,at=_,nt=I):(S=u,x=h,E=f,H=g,it=R,B=y,at=I,nt=_)),A===0)return null;let st=S/A,rt=x/A,mt=1/A,Qt=E-st*Z,ae=H-rt*Z,lt=it-st*X,Vt=B-rt*X,Ft=at-st*Mt,fe=nt-rt*Mt,Wt=Ft*Vt-fe*lt,pe=Qt*fe-ae*Ft,dn=lt*ae-Vt*Qt;if(s){if(Wt<0||pe<0||dn<0)return null}else if((Wt<0||pe<0||dn<0)&&(Wt>0||pe>0||dn>0))return null;let ge=Wt+pe+dn;if(ge===0)return null;let Ge=mt*(Wt*Z+pe*X+dn*Mt);return(ge>0?Ge<0:Ge>0)?null:this.at(Ge/ge,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fi=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Af=new ln,qs=new Ga,il=new As,Rf=new k,sl=new k,rl=new k,al=new k,Lh=new k,ol=new k,Cf=new k,ll=new k,We=class extends Un{constructor(t=new Gn,e=new Fi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ol.set(0,0,0);for(let h=0,u=r.length;h<u;h++){let p=o[h],g=r[h];p!==0&&(Lh.fromBufferAttribute(g,t),a?ol.addScaledVector(Lh,p):ol.addScaledVector(Lh.sub(e),p))}e.add(ol)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),il.copy(n.boundingSphere),il.applyMatrix4(r),qs.copy(t.ray).recast(t.near),!(il.containsPoint(qs.origin)===!1&&(qs.intersectSphere(il,Rf)===null||qs.origin.distanceToSquared(Rf)>(t.far-t.near)**2))&&(Af.copy(r).invert(),qs.copy(t.ray).applyMatrix4(Af),!(n.boundingBox!==null&&qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,u=r.attributes.uv,p=r.attributes.uv1,g=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,R=f.length;y<R;y++){let M=f[y],_=a[M.materialIndex],I=Math.max(M.start,m.start),N=Math.min(o.count,Math.min(M.start+M.count,m.start+m.count));for(let C=I,c=N;C<c;C+=3){let P=o.getX(C),S=o.getX(C+1),x=o.getX(C+2);s=cl(this,_,t,n,u,p,g,P,S,x),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),R=Math.min(o.count,m.start+m.count);for(let M=y,_=R;M<_;M+=3){let I=o.getX(M),N=o.getX(M+1),C=o.getX(M+2);s=cl(this,a,t,n,u,p,g,I,N,C),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,R=f.length;y<R;y++){let M=f[y],_=a[M.materialIndex],I=Math.max(M.start,m.start),N=Math.min(h.count,Math.min(M.start+M.count,m.start+m.count));for(let C=I,c=N;C<c;C+=3){let P=C,S=C+1,x=C+2;s=cl(this,_,t,n,u,p,g,P,S,x),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=M.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),R=Math.min(h.count,m.start+m.count);for(let M=y,_=R;M<_;M+=3){let I=M,N=M+1,C=M+2;s=cl(this,a,t,n,u,p,g,I,N,C),s&&(s.faceIndex=Math.floor(M/3),e.push(s))}}}};function dm(i,t,e,n,s,r,a,o){let h;if(t.side===Vn?h=n.intersectTriangle(a,r,s,!0,o):h=n.intersectTriangle(s,r,a,t.side===Ns,o),h===null)return null;ll.copy(o),ll.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(ll);return u<e.near||u>e.far?null:{distance:u,point:ll.clone(),object:i}}function cl(i,t,e,n,s,r,a,o,h,u){i.getVertexPosition(o,sl),i.getVertexPosition(h,rl),i.getVertexPosition(u,al);let p=dm(i,t,e,n,sl,rl,al,Cf);if(p){let g=new k;fs.getBarycoord(Cf,sl,rl,al,g),s&&(p.uv=fs.getInterpolatedAttribute(s,o,h,u,g,new bt)),r&&(p.uv1=fs.getInterpolatedAttribute(r,o,h,u,g,new bt)),a&&(p.normal=fs.getInterpolatedAttribute(a,o,h,u,g,new k),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let f={a:o,b:h,c:u,normal:new k,materialIndex:0};fs.getNormal(sl,rl,al,f.normal),p.face=f,p.barycoord=g}return p}var Ha=class extends ni{constructor(t=null,e=1,n=1,s,r,a,o,h,u=kn,p=kn,g,f){super(null,a,o,h,u,p,s,r,g,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Zn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Lr=new ln,If=new ln,hl=[],Pf=new Si,pm=new ln,wa=new We,Aa=new As,Va=class extends We{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Si),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Pf.copy(t.boundingBox).applyMatrix4(Lr),this.boundingBox.union(Pf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new As),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Lr),Aa.copy(t.boundingSphere).applyMatrix4(Lr),this.boundingSphere.union(Aa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Aa.copy(this.boundingSphere),Aa.applyMatrix4(n),t.ray.intersectsSphere(Aa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Lr),If.multiplyMatrices(n,Lr),wa.matrixWorld=If,wa.raycast(t,hl);for(let a=0,o=hl.length;a<o;a++){let h=hl[a];h.instanceId=r,h.object=this,e.push(h)}hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ha(new Float32Array(s*this.count),s,this.count,sc,Ri));let r=this.morphTexture.source.data.data,a=0;for(let u=0;u<n.length;u++)a+=n[u];let o=this.geometry.morphTargetsRelative?1:1-a,h=s*t;return r[h]=o,r.set(n,h+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Xs=new As,mm=new bt(.5,.5),ul=new k,Rs=class{constructor(t=new Ui,e=new Ui,n=new Ui,s=new Ui,r=new Ui,a=new Ui){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Mi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],h=r[2],u=r[3],p=r[4],g=r[5],f=r[6],m=r[7],y=r[8],R=r[9],M=r[10],_=r[11],I=r[12],N=r[13],C=r[14],c=r[15];if(s[0].setComponents(u-a,m-p,_-y,c-I).normalize(),s[1].setComponents(u+a,m+p,_+y,c+I).normalize(),s[2].setComponents(u+o,m+g,_+R,c+N).normalize(),s[3].setComponents(u-o,m-g,_-R,c-N).normalize(),n)s[4].setComponents(h,f,M,C).normalize(),s[5].setComponents(u-h,m-f,_-M,c-C).normalize();else if(s[4].setComponents(u-h,m-f,_-M,c-C).normalize(),e===Mi)s[5].setComponents(u+h,m+f,_+M,c+C).normalize();else if(e===zr)s[5].setComponents(h,f,M,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Xs)}intersectsSprite(t){Xs.center.set(0,0,0);let e=mm.distanceTo(t.center);return Xs.radius=.7071067811865476+e,Xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Xs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ul.x=s.normal.x>0?t.max.x:t.min.x,ul.y=s.normal.y>0?t.max.y:t.min.y,ul.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ul)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lf=new ln,Ll=class i{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Lf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Rs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Wa=class extends ni{constructor(t=[],e=ir,n,s,r,a,o,h,u,p){super(t,e,n,s,r,a,o,h,u,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ms=class extends ni{constructor(t,e,n,s,r,a,o,h,u){super(t,e,n,s,r,a,o,h,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var gs=class extends ni{constructor(t,e,n=Oi,s,r,a,o=kn,h=kn,u,p=ps,g=1){if(p!==ps&&p!==_s)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:g};super(f,s,r,a,o,h,p,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},qa=class extends gs{constructor(t,e=Oi,n=ir,s,r,a=kn,o=kn,h,u=ps){let p={width:t,height:t,depth:1},g=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,h,u),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xa=class extends ni{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Zi=class i extends Gn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],u=[],p=[],g=[],f=0,m=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(h),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(g,2));function y(R,M,_,I,N,C,c,P,S,x,A){let E=C/S,H=c/x,Z=C/2,it=c/2,B=P/2,X=S+1,at=x+1,nt=0,Mt=0,st=new k;for(let rt=0;rt<at;rt++){let mt=rt*H-it;for(let Qt=0;Qt<X;Qt++){let ae=Qt*E-Z;st[R]=ae*I,st[M]=mt*N,st[_]=B,u.push(st.x,st.y,st.z),st[R]=0,st[M]=0,st[_]=P>0?1:-1,p.push(st.x,st.y,st.z),g.push(Qt/S),g.push(1-rt/x),nt+=1}}for(let rt=0;rt<x;rt++)for(let mt=0;mt<S;mt++){let Qt=f+mt+X*rt,ae=f+mt+X*(rt+1),lt=f+(mt+1)+X*(rt+1),Vt=f+(mt+1)+X*rt;h.push(Qt,ae,Vt),h.push(ae,lt,Vt),Mt+=6}o.addGroup(m,Mt,A),m+=Mt,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ya=class i extends Gn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],h=[],u=new k,p=new bt;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let g=0,f=3;g<=e;g++,f+=3){let m=n+g/e*s;u.x=t*Math.cos(m),u.y=t*Math.sin(m),a.push(u.x,u.y,u.z),o.push(0,0,1),p.x=(a[f]/t+1)/2,p.y=(a[f+1]/t+1)/2,h.push(p.x,p.y)}for(let g=1;g<=e;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new an(a,3)),this.setAttribute("normal",new an(o,3)),this.setAttribute("uv",new an(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ei=class i extends Gn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let u=this;s=Math.floor(s),r=Math.floor(r);let p=[],g=[],f=[],m=[],y=0,R=[],M=n/2,_=0;I(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(m,2));function I(){let C=new k,c=new k,P=0,S=(e-t)/n;for(let x=0;x<=r;x++){let A=[],E=x/r,H=E*(e-t)+t;for(let Z=0;Z<=s;Z++){let it=Z/s,B=it*h+o,X=Math.sin(B),at=Math.cos(B);c.x=H*X,c.y=-E*n+M,c.z=H*at,g.push(c.x,c.y,c.z),C.set(X,S,at).normalize(),f.push(C.x,C.y,C.z),m.push(it,1-E),A.push(y++)}R.push(A)}for(let x=0;x<s;x++)for(let A=0;A<r;A++){let E=R[A][x],H=R[A+1][x],Z=R[A+1][x+1],it=R[A][x+1];(t>0||A!==0)&&(p.push(E,H,it),P+=3),(e>0||A!==r-1)&&(p.push(H,Z,it),P+=3)}u.addGroup(_,P,0),_+=P}function N(C){let c=y,P=new bt,S=new k,x=0,A=C===!0?t:e,E=C===!0?1:-1;for(let Z=1;Z<=s;Z++)g.push(0,M*E,0),f.push(0,E,0),m.push(.5,.5),y++;let H=y;for(let Z=0;Z<=s;Z++){let B=Z/s*h+o,X=Math.cos(B),at=Math.sin(B);S.x=A*at,S.y=M*E,S.z=A*X,g.push(S.x,S.y,S.z),f.push(0,E,0),P.x=X*.5+.5,P.y=at*.5*E+.5,m.push(P.x,P.y),y++}for(let Z=0;Z<s;Z++){let it=c+Z,B=H+Z;C===!0?p.push(B,B+1,it):p.push(B+1,B,it),x+=3}u.addGroup(_,x,C===!0?1:2),_+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bn=class i extends Ei{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,h=r-1,u;for(;o<=h;)if(s=Math.floor(o+(h-o)/2),u=n[s]-a,u<0)o=s+1;else if(u>0)h=s-1;else{h=s;break}if(s=h,n[s]===a)return s/(r-1);let p=n[s],f=n[s+1]-p,m=(a-p)/f;return(s+m)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),h=e||(a.isVector2?new bt:new k);return h.copy(o).sub(a).normalize(),h}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,h=new ln;for(let m=0;m<=t;m++){let y=m/t;s[m]=this.getTangentAt(y,new k)}r[0]=new k,a[0]=new k;let u=Number.MAX_VALUE,p=Math.abs(s[0].x),g=Math.abs(s[0].y),f=Math.abs(s[0].z);p<=u&&(u=p,n.set(1,0,0)),g<=u&&(u=g,n.set(0,1,0)),f<=u&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let m=1;m<=t;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(s[m-1],s[m]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(Ye(s[m-1].dot(s[m]),-1,1));r[m].applyMatrix4(h.makeRotationAxis(o,y))}a[m].crossVectors(s[m],r[m])}if(e===!0){let m=Math.acos(Ye(r[0].dot(r[t]),-1,1));m/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(m=-m);for(let y=1;y<=t;y++)r[y].applyMatrix4(h.makeRotationAxis(s[y],m*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Yr=class extends fi{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,h=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=h}getPoint(t,e=new bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,h=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),g=Math.sin(this.aRotation),f=h-this.aX,m=u-this.aY;h=f*p-m*g+this.aX,u=f*g+m*p+this.aY}return n.set(h,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Nl=class extends Yr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function vu(){let i=0,t=0,e=0,n=0;function s(r,a,o,h){i=r,t=o,e=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,u){s(a,o,u*(o-r),u*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,u,p,g){let f=(a-r)/u-(o-r)/(u+p)+(o-a)/p,m=(o-a)/p-(h-a)/(p+g)+(h-o)/g;f*=p,m*=p,s(a,o,f,m)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Nf=new k,Df=new k,Nh=new vu,Dh=new vu,Uh=new vu,$r=class extends fi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let u,p;this.closed||o>0?u=s[(o-1)%r]:(Df.subVectors(s[0],s[1]).add(s[0]),u=Df);let g=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Nf.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Nf),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,y=Math.pow(u.distanceToSquared(g),m),R=Math.pow(g.distanceToSquared(f),m),M=Math.pow(f.distanceToSquared(p),m);R<1e-4&&(R=1),y<1e-4&&(y=R),M<1e-4&&(M=R),Nh.initNonuniformCatmullRom(u.x,g.x,f.x,p.x,y,R,M),Dh.initNonuniformCatmullRom(u.y,g.y,f.y,p.y,y,R,M),Uh.initNonuniformCatmullRom(u.z,g.z,f.z,p.z,y,R,M)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(u.x,g.x,f.x,p.x,this.tension),Dh.initCatmullRom(u.y,g.y,f.y,p.y,this.tension),Uh.initCatmullRom(u.z,g.z,f.z,p.z,this.tension));return n.set(Nh.calc(h),Dh.calc(h),Uh.calc(h)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Uf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,h=i*o;return(2*e-2*n+r+a)*h+(-3*e+3*n-2*r-a)*o+r*i+e}function gm(i,t){let e=1-i;return e*e*t}function xm(i,t){return 2*(1-i)*i*t}function _m(i,t){return i*i*t}function Ca(i,t,e,n){return gm(i,t)+xm(i,e)+_m(i,n)}function vm(i,t){let e=1-i;return e*e*e*t}function ym(i,t){let e=1-i;return 3*e*e*i*t}function Mm(i,t){return 3*(1-i)*i*i*t}function bm(i,t){return i*i*i*t}function Ia(i,t,e,n,s){return vm(i,t)+ym(i,e)+Mm(i,n)+bm(i,s)}var $a=class extends fi{constructor(t=new bt,e=new bt,n=new bt,s=new bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Zr=class extends fi{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Ia(t,s.x,r.x,a.x,o.x),Ia(t,s.y,r.y,a.y,o.y),Ia(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Za=class extends fi{constructor(t=new bt,e=new bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jr=class extends fi{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ja=class extends fi{constructor(t=new bt,e=new bt,n=new bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends fi{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ca(t,s.x,r.x,a.x),Ca(t,s.y,r.y,a.y),Ca(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ka=class extends fi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,h=s[a===0?a:a-1],u=s[a],p=s[a>s.length-2?s.length-1:a+1],g=s[a>s.length-3?s.length-1:a+2];return n.set(Uf(o,h.x,u.x,p.x,g.x),Uf(o,h.y,u.y,p.y,g.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new bt().fromArray(s))}return this}},Dl=Object.freeze({__proto__:null,ArcCurve:Nl,CatmullRomCurve3:$r,CubicBezierCurve:$a,CubicBezierCurve3:Zr,EllipseCurve:Yr,LineCurve:Za,LineCurve3:Jr,QuadraticBezierCurve:Ja,QuadraticBezierCurve3:Js,SplineCurve:Ka}),Ul=class extends fi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],h=o.getLength(),u=h===0?0:1-a/h;return o.getPointAt(u,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,h=a.getPoints(o);for(let u=0;u<h.length;u++){let p=h[u];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Dl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Cs=class extends Ul{constructor(t){super(),this.type="Path",this.currentPoint=new bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Za(this.currentPoint.clone(),new bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Ja(this.currentPoint.clone(),new bt(t,e),new bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new $a(this.currentPoint.clone(),new bt(t,e),new bt(n,s),new bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ka(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,h=this.currentPoint.y;return this.absarc(t+o,e+h,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,h){let u=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+u,e+p,n,s,r,a,o,h),this}absellipse(t,e,n,s,r,a,o,h){let u=new Yr(t,e,n,s,r,a,o,h);if(this.curves.length>0){let g=u.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(u);let p=u.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ii=class extends Cs{constructor(t){super(t),this.uuid=Us(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Cs().fromJSON(s))}return this}};function Sm(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Ud(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,h,u;if(n&&(r=Rm(i,t,r,e)),i.length>80*e){o=i[0],h=i[1];let p=o,g=h;for(let f=e;f<s;f+=e){let m=i[f],y=i[f+1];m<o&&(o=m),y<h&&(h=y),m>p&&(p=m),y>g&&(g=y)}u=Math.max(p-o,g-h),u=u!==0?32767/u:0}return Qa(r,a,e,o,h,u,0),a}function Ud(i,t,e,n,s){let r;if(s===zm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Ff(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Ff(a/n|0,i[a],i[a+1],r);return r&&Kr(r,r.next)&&(to(r),r=r.next),r}function Ks(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Kr(e,e.next)||En(e.prev,e,e.next)===0)){if(to(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Qa(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Nm(i,n,s,r);let o=i;for(;i.prev!==i.next;){let h=i.prev,u=i.next;if(r?Tm(i,n,s,r):Em(i)){t.push(h.i,i.i,u.i),to(i),i=u.next,o=u.next;continue}if(i=u,i===o){a?a===1?(i=wm(Ks(i),t),Qa(i,t,e,n,s,r,2)):a===2&&Am(i,t,e,n,s,r):Qa(Ks(i),t,e,n,s,r,1);break}}}function Em(i){let t=i.prev,e=i,n=i.next;if(En(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,h=e.y,u=n.y,p=Math.min(s,r,a),g=Math.min(o,h,u),f=Math.max(s,r,a),m=Math.max(o,h,u),y=n.next;for(;y!==t;){if(y.x>=p&&y.x<=f&&y.y>=g&&y.y<=m&&Ra(s,o,r,h,a,u,y.x,y.y)&&En(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Tm(i,t,e,n){let s=i.prev,r=i,a=i.next;if(En(s,r,a)>=0)return!1;let o=s.x,h=r.x,u=a.x,p=s.y,g=r.y,f=a.y,m=Math.min(o,h,u),y=Math.min(p,g,f),R=Math.max(o,h,u),M=Math.max(p,g,f),_=Gh(m,y,t,e,n),I=Gh(R,M,t,e,n),N=i.prevZ,C=i.nextZ;for(;N&&N.z>=_&&C&&C.z<=I;){if(N.x>=m&&N.x<=R&&N.y>=y&&N.y<=M&&N!==s&&N!==a&&Ra(o,p,h,g,u,f,N.x,N.y)&&En(N.prev,N,N.next)>=0||(N=N.prevZ,C.x>=m&&C.x<=R&&C.y>=y&&C.y<=M&&C!==s&&C!==a&&Ra(o,p,h,g,u,f,C.x,C.y)&&En(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;N&&N.z>=_;){if(N.x>=m&&N.x<=R&&N.y>=y&&N.y<=M&&N!==s&&N!==a&&Ra(o,p,h,g,u,f,N.x,N.y)&&En(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;C&&C.z<=I;){if(C.x>=m&&C.x<=R&&C.y>=y&&C.y<=M&&C!==s&&C!==a&&Ra(o,p,h,g,u,f,C.x,C.y)&&En(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function wm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Kr(n,s)&&Od(n,e,e.next,s)&&ja(n,s)&&ja(s,n)&&(t.push(n.i,e.i,s.i),to(e),to(e.next),e=i=s),e=e.next}while(e!==i);return Ks(e)}function Am(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fm(a,o)){let h=Bd(a,o);a=Ks(a,a.next),h=Ks(h,h.next),Qa(a,t,e,n,s,r,0),Qa(h,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Rm(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,h=r<a-1?t[r+1]*n:i.length,u=Ud(i,o,h,n,!1);u===u.next&&(u.steiner=!0),s.push(Um(u))}s.sort(Cm);for(let r=0;r<s.length;r++)e=Im(s[r],e);return e}function Cm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Im(i,t){let e=Pm(i,t);if(!e)return t;let n=Bd(e,i);return Ks(n,n.next),Ks(e,e.next)}function Pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Kr(i,e))return e;do{if(Kr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let g=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(g<=n&&g>r&&(r=g,a=e.x<e.next.x?e:e.next,g===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,h=a.x,u=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=h&&n!==e.x&&Fd(s<u?n:r,s,h,u,s<u?r:n,s,e.x,e.y)){let g=Math.abs(s-e.y)/(n-e.x);ja(e,i)&&(g<p||g===p&&(e.x>a.x||e.x===a.x&&Lm(a,e)))&&(a=e,p=g)}e=e.next}while(e!==o);return a}function Lm(i,t){return En(i.prev,i,t.prev)<0&&En(t.next,i,i.next)<0}function Nm(i,t,e,n){let s=i;do s.z===0&&(s.z=Gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dm(s)}function Dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let u=0;u<e&&(o++,a=a.nextZ,!!a);u++);let h=e;for(;o>0||h>0&&a;)o!==0&&(h===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,h--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Um(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Fd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ra(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Fd(i,t,e,n,s,r,a,o)}function Fm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Om(i,t)&&(ja(i,t)&&ja(t,i)&&Bm(i,t)&&(En(i.prev,i,t.prev)||En(i,t.prev,t))||Kr(i,t)&&En(i.prev,i,i.next)>0&&En(t.prev,t,t.next)>0)}function En(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Kr(i,t){return i.x===t.x&&i.y===t.y}function Od(i,t,e,n){let s=dl(En(i,t,e)),r=dl(En(i,t,n)),a=dl(En(e,n,i)),o=dl(En(e,n,t));return!!(s!==r&&a!==o||s===0&&fl(i,e,t)||r===0&&fl(i,n,t)||a===0&&fl(e,i,n)||o===0&&fl(e,t,n))}function fl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function dl(i){return i>0?1:i<0?-1:0}function Om(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Od(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ja(i,t){return En(i.prev,i,i.next)<0?En(i,t,i.next)>=0&&En(i,i.prev,t)>=0:En(i,t,i.prev)<0||En(i,i.next,t)<0}function Bm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Bd(i,t){let e=Hh(i.i,i.x,i.y),n=Hh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Ff(i,t,e,n){let s=Hh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function to(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Hh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Vh=class{static triangulate(t,e,n=2){return Sm(t,e,n)}},Ys=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Of(t),Bf(n,t);let a=t.length;e.forEach(Of);for(let h=0;h<e.length;h++)s.push(a),a+=e[h].length,Bf(n,e[h]);let o=Vh.triangulate(n,s);for(let h=0;h<o.length;h+=3)r.push(o.slice(h,h+3));return r}};function Of(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Bf(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ti=class i extends Gn{constructor(t=new ii([new bt(.5,.5),new bt(-.5,.5),new bt(-.5,-.5),new bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,h=t.length;o<h;o++){let u=t[o];a(u)}this.setAttribute("position",new an(s,3)),this.setAttribute("uv",new an(r,2)),this.computeVertexNormals();function a(o){let h=[],u=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,g=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,m=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:m-.1,R=e.bevelOffset!==void 0?e.bevelOffset:0,M=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:km,N,C=!1,c,P,S,x;if(_){N=_.getSpacedPoints(p),C=!0,f=!1;let gt=_.isCatmullRomCurve3?_.closed:!1;c=_.computeFrenetFrames(p,gt),P=new k,S=new k,x=new k}f||(M=0,m=0,y=0,R=0);let A=o.extractPoints(u),E=A.shape,H=A.holes;if(!Ys.isClockWise(E)){E=E.reverse();for(let gt=0,zt=H.length;gt<zt;gt++){let Ct=H[gt];Ys.isClockWise(Ct)&&(H[gt]=Ct.reverse())}}function it(gt){let Ct=10000000000000001e-36,Gt=gt[0];for(let xt=1;xt<=gt.length;xt++){let ot=xt%gt.length,Ut=gt[ot],Ie=Ut.x-Gt.x,ze=Ut.y-Gt.y,we=Ie*Ie+ze*ze,G=Math.max(Math.abs(Ut.x),Math.abs(Ut.y),Math.abs(Gt.x),Math.abs(Gt.y)),Tn=Ct*G*G;if(we<=Tn){gt.splice(ot,1),xt--;continue}Gt=Ut}}it(E),H.forEach(it);let B=H.length,X=E;for(let gt=0;gt<B;gt++){let zt=H[gt];E=E.concat(zt)}function at(gt,zt,Ct){return zt||Me("ExtrudeGeometry: vec does not exist"),gt.clone().addScaledVector(zt,Ct)}let nt=E.length;function Mt(gt,zt,Ct){let Gt,xt,ot,Ut=gt.x-zt.x,Ie=gt.y-zt.y,ze=Ct.x-gt.x,we=Ct.y-gt.y,G=Ut*Ut+Ie*Ie,Tn=Ut*we-Ie*ze;if(Math.abs(Tn)>Number.EPSILON){let ke=Math.sqrt(G),un=Math.sqrt(ze*ze+we*we),kt=zt.x-Ie/ke,mn=zt.y+Ut/ke,ce=Ct.x-we/un,ye=Ct.y+ze/un,D=((ce-kt)*we-(ye-mn)*ze)/(Ut*we-Ie*ze);Gt=kt+Ut*D-gt.x,xt=mn+Ie*D-gt.y;let T=Gt*Gt+xt*xt;if(T<=2)return new bt(Gt,xt);ot=Math.sqrt(T/2)}else{let ke=!1;Ut>Number.EPSILON?ze>Number.EPSILON&&(ke=!0):Ut<-Number.EPSILON?ze<-Number.EPSILON&&(ke=!0):Math.sign(Ie)===Math.sign(we)&&(ke=!0),ke?(Gt=-Ie,xt=Ut,ot=Math.sqrt(G)):(Gt=Ut,xt=Ie,ot=Math.sqrt(G/2))}return new bt(Gt/ot,xt/ot)}let st=[];for(let gt=0,zt=X.length,Ct=zt-1,Gt=gt+1;gt<zt;gt++,Ct++,Gt++)Ct===zt&&(Ct=0),Gt===zt&&(Gt=0),st[gt]=Mt(X[gt],X[Ct],X[Gt]);let rt=[],mt,Qt=st.concat();for(let gt=0,zt=B;gt<zt;gt++){let Ct=H[gt];mt=[];for(let Gt=0,xt=Ct.length,ot=xt-1,Ut=Gt+1;Gt<xt;Gt++,ot++,Ut++)ot===xt&&(ot=0),Ut===xt&&(Ut=0),mt[Gt]=Mt(Ct[Gt],Ct[ot],Ct[Ut]);rt.push(mt),Qt=Qt.concat(mt)}let ae;if(M===0)ae=Ys.triangulateShape(X,H);else{let gt=[],zt=[];for(let Ct=0;Ct<M;Ct++){let Gt=Ct/M,xt=m*Math.cos(Gt*Math.PI/2),ot=y*Math.sin(Gt*Math.PI/2)+R;for(let Ut=0,Ie=X.length;Ut<Ie;Ut++){let ze=at(X[Ut],st[Ut],ot);pe(ze.x,ze.y,-xt),Gt===0&&gt.push(ze)}for(let Ut=0,Ie=B;Ut<Ie;Ut++){let ze=H[Ut];mt=rt[Ut];let we=[];for(let G=0,Tn=ze.length;G<Tn;G++){let ke=at(ze[G],mt[G],ot);pe(ke.x,ke.y,-xt),Gt===0&&we.push(ke)}Gt===0&&zt.push(we)}}ae=Ys.triangulateShape(gt,zt)}let lt=ae.length,Vt=y+R;for(let gt=0;gt<nt;gt++){let zt=f?at(E[gt],Qt[gt],Vt):E[gt];C?(S.copy(c.normals[0]).multiplyScalar(zt.x),P.copy(c.binormals[0]).multiplyScalar(zt.y),x.copy(N[0]).add(S).add(P),pe(x.x,x.y,x.z)):pe(zt.x,zt.y,0)}for(let gt=1;gt<=p;gt++)for(let zt=0;zt<nt;zt++){let Ct=f?at(E[zt],Qt[zt],Vt):E[zt];C?(S.copy(c.normals[gt]).multiplyScalar(Ct.x),P.copy(c.binormals[gt]).multiplyScalar(Ct.y),x.copy(N[gt]).add(S).add(P),pe(x.x,x.y,x.z)):pe(Ct.x,Ct.y,g/p*gt)}for(let gt=M-1;gt>=0;gt--){let zt=gt/M,Ct=m*Math.cos(zt*Math.PI/2),Gt=y*Math.sin(zt*Math.PI/2)+R;for(let xt=0,ot=X.length;xt<ot;xt++){let Ut=at(X[xt],st[xt],Gt);pe(Ut.x,Ut.y,g+Ct)}for(let xt=0,ot=H.length;xt<ot;xt++){let Ut=H[xt];mt=rt[xt];for(let Ie=0,ze=Ut.length;Ie<ze;Ie++){let we=at(Ut[Ie],mt[Ie],Gt);C?pe(we.x,we.y+N[p-1].y,N[p-1].x+Ct):pe(we.x,we.y,g+Ct)}}}Ft(),fe();function Ft(){let gt=s.length/3;if(f){let zt=0,Ct=nt*zt;for(let Gt=0;Gt<lt;Gt++){let xt=ae[Gt];dn(xt[2]+Ct,xt[1]+Ct,xt[0]+Ct)}zt=p+M*2,Ct=nt*zt;for(let Gt=0;Gt<lt;Gt++){let xt=ae[Gt];dn(xt[0]+Ct,xt[1]+Ct,xt[2]+Ct)}}else{for(let zt=0;zt<lt;zt++){let Ct=ae[zt];dn(Ct[2],Ct[1],Ct[0])}for(let zt=0;zt<lt;zt++){let Ct=ae[zt];dn(Ct[0]+nt*p,Ct[1]+nt*p,Ct[2]+nt*p)}}n.addGroup(gt,s.length/3-gt,0)}function fe(){let gt=s.length/3,zt=0;Wt(X,zt),zt+=X.length;for(let Ct=0,Gt=H.length;Ct<Gt;Ct++){let xt=H[Ct];Wt(xt,zt),zt+=xt.length}n.addGroup(gt,s.length/3-gt,1)}function Wt(gt,zt){let Ct=gt.length;for(;--Ct>=0;){let Gt=Ct,xt=Ct-1;xt<0&&(xt=gt.length-1);for(let ot=0,Ut=p+M*2;ot<Ut;ot++){let Ie=nt*ot,ze=nt*(ot+1),we=zt+Gt+Ie,G=zt+xt+Ie,Tn=zt+xt+ze,ke=zt+Gt+ze;ge(we,G,Tn,ke)}}}function pe(gt,zt,Ct){h.push(gt),h.push(zt),h.push(Ct)}function dn(gt,zt,Ct){Ge(gt),Ge(zt),Ge(Ct);let Gt=s.length/3,xt=I.generateTopUV(n,s,Gt-3,Gt-2,Gt-1);Xe(xt[0]),Xe(xt[1]),Xe(xt[2])}function ge(gt,zt,Ct,Gt){Ge(gt),Ge(zt),Ge(Gt),Ge(zt),Ge(Ct),Ge(Gt);let xt=s.length/3,ot=I.generateSideWallUV(n,s,xt-6,xt-3,xt-2,xt-1);Xe(ot[0]),Xe(ot[1]),Xe(ot[3]),Xe(ot[1]),Xe(ot[2]),Xe(ot[3])}function Ge(gt){s.push(h[gt*3+0]),s.push(h[gt*3+1]),s.push(h[gt*3+2])}function Xe(gt){r.push(gt.x),r.push(gt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Dl[s.type]().fromJSON(s)),new i(n,t.options)}},km={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],h=t[n*3+1],u=t[s*3],p=t[s*3+1];return[new bt(r,a),new bt(o,h),new bt(u,p)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],h=t[e*3+2],u=t[n*3],p=t[n*3+1],g=t[n*3+2],f=t[s*3],m=t[s*3+1],y=t[s*3+2],R=t[r*3],M=t[r*3+1],_=t[r*3+2];return Math.abs(o-p)<Math.abs(a-u)?[new bt(a,1-h),new bt(u,1-g),new bt(f,1-y),new bt(R,1-_)]:[new bt(o,1-h),new bt(p,1-g),new bt(m,1-y),new bt(M,1-_)]}};function Gm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Qs=class i extends Gn{constructor(t=[new bt(0,-.5),new bt(.5,0),new bt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ye(s,0,Math.PI*2);let r=[],a=[],o=[],h=[],u=[],p=1/e,g=new k,f=new bt,m=new k,y=new k,R=new k,M=0,_=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:M=t[I+1].x-t[I].x,_=t[I+1].y-t[I].y,m.x=_*1,m.y=-M,m.z=_*0,R.copy(m),m.normalize(),h.push(m.x,m.y,m.z);break;case t.length-1:R.normalize(),h.push(R.x,R.y,R.z);break;default:M=t[I+1].x-t[I].x,_=t[I+1].y-t[I].y,m.x=_*1,m.y=-M,m.z=_*0,y.copy(m),m.x+=R.x,m.y+=R.y,m.z+=R.z,m.normalize(),h.push(m.x,m.y,m.z),R.copy(y)}for(let I=0;I<=e;I++){let N=n+I*p*s,C=Math.sin(N),c=Math.cos(N);for(let P=0;P<=t.length-1;P++){g.x=t[P].x*C,g.y=t[P].y,g.z=t[P].x*c,a.push(g.x,g.y,g.z),f.x=I/e,f.y=P/(t.length-1),o.push(f.x,f.y);let S=h[3*P+0]*C,x=h[3*P+1],A=h[3*P+0]*c;u.push(S,x,A)}}for(let I=0;I<e;I++)for(let N=0;N<t.length-1;N++){let C=N+I*t.length,c=C,P=C+t.length,S=C+t.length+1,x=C+1;r.push(c,P,x),r.push(S,x,P)}this.setIndex(r),this.setAttribute("position",new an(a,3)),this.setAttribute("uv",new an(o,2)),this.setAttribute("normal",new an(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var wi=class i extends Gn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),h=Math.floor(s),u=o+1,p=h+1,g=t/o,f=e/h,m=[],y=[],R=[],M=[];for(let _=0;_<p;_++){let I=_*f-a;for(let N=0;N<u;N++){let C=N*g-r;y.push(C,-I,0),R.push(0,0,1),M.push(N/o),M.push(1-_/h)}}for(let _=0;_<h;_++)for(let I=0;I<o;I++){let N=I+u*_,C=I+u*(_+1),c=I+1+u*(_+1),P=I+1+u*_;m.push(N,C,P),m.push(C,c,P)}this.setIndex(m),this.setAttribute("position",new an(y,3)),this.setAttribute("normal",new an(R,3)),this.setAttribute("uv",new an(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ai=class i extends Gn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let h=Math.min(a+o,Math.PI),u=0,p=[],g=new k,f=new k,m=[],y=[],R=[],M=[];for(let _=0;_<=n;_++){let I=[],N=_/n,C=a+N*o,c=t*Math.cos(C),P=Math.sqrt(t*t-c*c),S=0;_===0&&a===0?S=.5/e:_===n&&h===Math.PI&&(S=-.5/e);for(let x=0;x<=e;x++){let A=x/e,E=s+A*r;g.x=-P*Math.cos(E),g.y=c,g.z=P*Math.sin(E),y.push(g.x,g.y,g.z),f.copy(g).normalize(),R.push(f.x,f.y,f.z),M.push(A+S,1-N),I.push(u++)}p.push(I)}for(let _=0;_<n;_++)for(let I=0;I<e;I++){let N=p[_][I+1],C=p[_][I],c=p[_+1][I],P=p[_+1][I+1];(_!==0||a>0)&&m.push(N,C,P),(_!==n-1||h<Math.PI)&&m.push(C,c,P)}this.setIndex(m),this.setAttribute("position",new an(y,3)),this.setAttribute("normal",new an(R,3)),this.setAttribute("uv",new an(M,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var en=class i extends Gn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let h=[],u=[],p=[],g=[],f=new k,m=new k,y=new k;for(let R=0;R<=n;R++){let M=a+R/n*o;for(let _=0;_<=s;_++){let I=_/s*r;m.x=(t+e*Math.cos(M))*Math.cos(I),m.y=(t+e*Math.cos(M))*Math.sin(I),m.z=e*Math.sin(M),u.push(m.x,m.y,m.z),f.x=t*Math.cos(I),f.y=t*Math.sin(I),y.subVectors(m,f).normalize(),p.push(y.x,y.y,y.z),g.push(_/s),g.push(R/n)}}for(let R=1;R<=n;R++)for(let M=1;M<=s;M++){let _=(s+1)*R+M-1,I=(s+1)*(R-1)+M-1,N=(s+1)*(R-1)+M,C=(s+1)*R+M;h.push(_,I,C),h.push(I,N,C)}this.setIndex(h),this.setAttribute("position",new an(u,3)),this.setAttribute("normal",new an(p,3)),this.setAttribute("uv",new an(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var js=class i extends Gn{constructor(t=new Js(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,h=new k,u=new bt,p=new k,g=[],f=[],m=[],y=[];R(),this.setIndex(y),this.setAttribute("position",new an(g,3)),this.setAttribute("normal",new an(f,3)),this.setAttribute("uv",new an(m,2));function R(){for(let N=0;N<e;N++)M(N);M(r===!1?e:0),I(),_()}function M(N){p=t.getPointAt(N/e,p);let C=a.normals[N],c=a.binormals[N];for(let P=0;P<=s;P++){let S=P/s*Math.PI*2,x=Math.sin(S),A=-Math.cos(S);h.x=A*C.x+x*c.x,h.y=A*C.y+x*c.y,h.z=A*C.z+x*c.z,h.normalize(),f.push(h.x,h.y,h.z),o.x=p.x+n*h.x,o.y=p.y+n*h.y,o.z=p.z+n*h.z,g.push(o.x,o.y,o.z)}}function _(){for(let N=1;N<=e;N++)for(let C=1;C<=s;C++){let c=(s+1)*(N-1)+(C-1),P=(s+1)*N+(C-1),S=(s+1)*N+C,x=(s+1)*(N-1)+C;y.push(c,P,x),y.push(P,S,x)}}function I(){for(let N=0;N<=e;N++)for(let C=0;C<=s;C++)u.x=N/e,u.y=C/s,m.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Dl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function rr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(zf(s))s.isRenderTargetTexture?(be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(zf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=rr(i[e]);for(let s in n)t[s]=n[s]}return t}function zf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Hm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function yu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var zd={clone:rr,merge:Jn},Vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ji=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Vm,this.fragmentShader=Wm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Hm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Se().setHex(s.value);break;case"v2":this.uniforms[n].value=new bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Mn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ln().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Fl=class extends Ji{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ln=class extends $i{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},eo=class extends Ln{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new bt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ye(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Se(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Se(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Se(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return $s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){$s('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var no=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yo,this.normalScale=new bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bi,this.combine=Kl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ol=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_d,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Bl=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Nr(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function pl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zl=class extends Is{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bh,endingEnd:Bh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zh:r=t,o=2*e-n;break;case kh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case zh:a=t,h=2*n-e;break;case kh:a=1,h=n+s[1]-s[0];break;default:a=t-1,h=e}let u=(n-e)*.5,p=this.valueSize;this._weightPrev=u/(e-o),this._weightNext=u/(h-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,u=h-o,p=this._offsetPrev,g=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(n-e)/(s-e),R=y*y,M=R*y,_=-f*M+2*f*R-f*y,I=(1+f)*M+(-1.5-2*f)*R+(-.5+f)*y+1,N=(-1-m)*M+(1.5+m)*R+.5*y,C=m*M-m*R;for(let c=0;c!==o;++c)r[c]=_*a[p+c]+I*a[u+c]+N*a[h+c]+C*a[g+c];return r}},kl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,u=h-o,p=(n-e)/(s-e),g=1-p;for(let f=0;f!==o;++f)r[f]=a[u+f]*g+a[h+f]*p;return r}},Gl=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Hl=class extends Is{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,u=h-o,p=this.inTangents,g=this.outTangents;if(!p||!g){let y=(n-e)/(s-e),R=1-y;for(let M=0;M!==o;++M)r[M]=a[u+M]*R+a[h+M]*y;return r}let f=o*2,m=t-1;for(let y=0;y!==o;++y){let R=a[u+y],M=a[h+y],_=m*f+y*2,I=g[_],N=g[_+1],C=t*f+y*2,c=p[C],P=p[C+1],S=Xm(n,e,I,c,s);r[y]=kd(S,R,N,P,M)}return r}};function kd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function qm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Xm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=kd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let h=qm(r,t,e,n,s);if(Math.abs(h)<1e-10)break;r=Math.max(0,Math.min(1,r-o/h))}return r}var di=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Nr(e,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Nr(t.times,Array),values:Nr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),pl(t.settings)&&(n.settings={inTangents:Nr(t.settings.inTangents,Array),outTangents:Nr(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Gl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new kl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Hl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Pa:e=this.InterpolantFactoryMethodDiscrete;break;case Al:e=this.InterpolantFactoryMethodLinear;break;case xl:e=this.InterpolantFactoryMethodSmooth;break;case Oh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pa;case this.InterpolantFactoryMethodLinear:return Al;case this.InterpolantFactoryMethodSmooth:return xl;case this.InterpolantFactoryMethodBezier:return Oh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;pl(this.settings)&&(kf(this.settings.inTangents,t),kf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;pl(this.settings)&&(Gf(this.settings.inTangents,t),Gf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Me("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Me("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){Me("KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){Me("KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Zp(s))for(let o=0,h=s.length;o!==h;++o){let u=s[o];if(isNaN(u)){Me("KeyframeTrack: Value is not a valid number.",this,o,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===xl,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,u=t[o],p=t[o+1];if(u!==p&&(o!==1||u!==t[0]))if(s)h=!0;else{let g=o*n,f=g-n,m=g+n;for(let y=0;y!==n;++y){let R=e[g+y];if(R!==e[f+y]||R!==e[m+y]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let g=o*n,f=a*n;for(let m=0;m!==n;++m)e[f+m]=e[g+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,h=a*n,u=0;u!==n;++u)e[h+u]=e[o+u];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,pl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function kf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Gf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}di.prototype.ValueTypeName="";di.prototype.TimeBufferType=Float32Array;di.prototype.ValueBufferType=Float32Array;di.prototype.DefaultInterpolation=Al;var Ps=class extends di{constructor(t,e,n){super(t,e,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Pa;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Vl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Vl.prototype.ValueTypeName="color";var Wl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Wl.prototype.ValueTypeName="number";var ql=class extends Is{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-e)/(s-e),u=t*o;for(let p=u+o;u!==p;u+=4)hi.slerpFlat(r,0,a,u-o,a,u,h);return r}},io=class extends di{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ql(this.times,this.values,this.getValueSize(),t)}};io.prototype.ValueTypeName="quaternion";io.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends di{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Pa;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends di{constructor(t,e,n,s){super(t,e,n,s)}};Xl.prototype.ValueTypeName="vector";var Yl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,h,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),h?h(p):p},this.setURLModifier=function(p){return h=p,this},this.addHandler=function(p,g){return u.push(p,g),this},this.removeHandler=function(p){let g=u.indexOf(p);return g!==-1&&u.splice(g,2),this},this.getHandler=function(p){for(let g=0,f=u.length;g<f;g+=2){let m=u[g],y=u[g+1];if(m.global&&(m.lastIndex=0),m.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gd=new Yl,$l=class{constructor(t){this.manager=t!==void 0?t:Gd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qr=class extends Un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Se(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},so=class extends Qr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Fh=new ln,Hf=new k,Vf=new k,ro=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new bt(512,512),this.mapType=ri,this.map=null,this.mapPass=null,this.matrix=new ln,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new bt(1,1),this._viewportCount=1,this._viewports=[new Mn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Hf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hf),Vf.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vf),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,h=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===zr||t.reversedDepth?e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+h,0,.5*o,0,.5*o+u,0,0,.5,.5,0,0,0,1),e.multiply(Fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ml=new k,gl=new hi,qi=new k,ao=class extends Un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ml,gl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,qi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(ml,gl,qi),qi.x===1&&qi.y===1&&qi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ml,gl,qi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new k,Wf=new bt,qf=new bt,$n=class extends ao{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rl*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ws.x,ws.y).multiplyScalar(-t/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-t/ws.z)}getViewSize(t,e){return this.getViewBounds(t,Wf,qf),e.subVectors(qf,Wf)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,u=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*n/u,s*=a.width/h,n*=a.height/u}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Wh=class extends ro{constructor(){super(new $n(90,1,.5,500)),this.isPointLightShadow=!0}},oo=class extends Qr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Wh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},lo=class extends ao{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,a=r+u*this.view.width,o-=p*this.view.offsetY,h=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},qh=class extends ro{constructor(){super(new lo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},co=class extends Qr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Un.DEFAULT_UP),this.updateMatrix(),this.target=new Un,this.shadow=new qh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Dr=-90,Ur=1,jr=class extends Un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $n(Dr,Ur,t,e);s.layers=this.layers,this.add(s);let r=new $n(Dr,Ur,t,e);r.layers=this.layers,this.add(r);let a=new $n(Dr,Ur,t,e);a.layers=this.layers,this.add(a);let o=new $n(Dr,Ur,t,e);o.layers=this.layers,this.add(o);let h=new $n(Dr,Ur,t,e);h.layers=this.layers,this.add(h);let u=new $n(Dr,Ur,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,h]=e;for(let u of e)this.remove(u);if(t===Mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===zr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,u,p]=this.children,g=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let R=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let M=!1;t.isWebGLRenderer===!0?M=t.state.buffers.depth.getReversed():M=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(n,4,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=R,t.setRenderTarget(n,5,s),M&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(g,f,m),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},Zl=class extends $n{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Mu="\\[\\]\\.:\\/",Ym=new RegExp("["+Mu+"]","g"),bu="[^"+Mu+"]",$m="[^"+Mu.replace("\\.","")+"]",Zm=/((?:WC+[\/:])*)/.source.replace("WC",bu),Jm=/(WCOD+)?/.source.replace("WCOD",$m),Km=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),Qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),jm=new RegExp("^"+Zm+Jm+Km+Qm+"$"),t0=["material","materials","bones","map"],Xh=class{constructor(t,e,n){let s=n||xn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ym,"")}static parseTrackName(t){let e=jm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);t0.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=n(o.children);if(h)return h}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){be("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Me("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Me("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===u){u=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Me("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Me("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Me("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Me("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let a=t[s];if(a===void 0){let u=e.nodeName;Me("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Me("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xn.Composite=Xh;xn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xn.prototype.GetterByBindingType=[xn.prototype._getValue_direct,xn.prototype._getValue_array,xn.prototype._getValue_arrayElement,xn.prototype._getValue_toArray];xn.prototype.SetterByBindingTypeAndVersioning=[[xn.prototype._setValue_direct,xn.prototype._setValue_direct_setNeedsUpdate,xn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_array,xn.prototype._setValue_array_setNeedsUpdate,xn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_arrayElement,xn.prototype._setValue_arrayElement_setNeedsUpdate,xn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xn.prototype._setValue_fromArray,xn.prototype._setValue_fromArray_setNeedsUpdate,xn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Xf=new ln,ho=class{constructor(t,e,n=0,s=1/0){this.ray=new Ga(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Me("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Xf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Xf),this}intersectObject(t,e=!0,n=[]){return Yh(t,this,n,e),n.sort(Yf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Yh(t[s],this,n,e);return n.sort(Yf),n}};function Yf(i,t){return i.distance-t.distance}function Yh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Yh(r[a],t,e,!0)}}var Ru=class Ru{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ru.prototype.isMatrix2=!0;var $h=Ru;function Su(i,t,e,n){let s=e0(n);switch(e){case fu:return i*t;case sc:return i*t/s.components*s.byteLength;case rc:return i*t/s.components*s.byteLength;case Ds:return i*t*2/s.components*s.byteLength;case ac:return i*t*2/s.components*s.byteLength;case du:return i*t*3/s.components*s.byteLength;case zi:return i*t*4/s.components*s.byteLength;case oc:return i*t*4/s.components*s.byteLength;case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case go:case xo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cc:case uc:return Math.max(i,16)*Math.max(t,8)/4;case lc:case hc:return Math.max(i,8)*Math.max(t,8)/2;case fc:case dc:case mc:case gc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case pc:case _o:case xc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case bc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ac:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ic:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Pc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lc:case Nc:case Dc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uc:case Fc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vo:case Oc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function e0(i){switch(i){case ri:case lu:return{byteLength:1,components:1};case ia:case cu:case Bi:return{byteLength:2,components:1};case nc:case ic:return{byteLength:2,components:4};case Oi:case ec:case Ri:return{byteLength:4,components:1};case hu:case uu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function cp(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function o0(i){let t=new WeakMap;function e(o,h){let u=o.array,p=o.usage,g=u.byteLength,f=i.createBuffer();i.bindBuffer(h,f),i.bufferData(h,u,p),o.onUploadCallback();let m;if(u instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)m=i.HALF_FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=i.SHORT;else if(u instanceof Uint32Array)m=i.UNSIGNED_INT;else if(u instanceof Int32Array)m=i.INT;else if(u instanceof Int8Array)m=i.BYTE;else if(u instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:g}}function n(o,h,u){let p=h.array,g=h.updateRanges;if(i.bindBuffer(u,o),g.length===0)i.bufferSubData(u,0,p);else{g.sort((m,y)=>m.start-y.start);let f=0;for(let m=1;m<g.length;m++){let y=g[f],R=g[m];R.start<=y.start+y.count+1?y.count=Math.max(y.count,R.start+R.count-y.start):(++f,g[f]=R)}g.length=f+1;for(let m=0,y=g.length;m<y;m++){let R=g[m];i.bufferSubData(u,R.start*p.BYTES_PER_ELEMENT,p,R.start,R.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let h=t.get(o);h&&(i.deleteBuffer(h.buffer),t.delete(o))}function a(o,h){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let u=t.get(o);if(u===void 0)t.set(o,e(o,h));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,o,h),u.version=o.version}}return{get:s,remove:r,update:a}}var l0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,c0=`#ifdef USE_ALPHAHASH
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
#endif`,h0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,u0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,f0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,d0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,p0=`#ifdef USE_AOMAP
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
#endif`,m0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,g0=`#ifdef USE_BATCHING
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
#endif`,x0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,v0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,y0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,M0=`#ifdef USE_IRIDESCENCE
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
#endif`,b0=`#ifdef USE_BUMPMAP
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
#endif`,S0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,w0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,A0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,R0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,C0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,I0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,P0=`#define PI 3.141592653589793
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
} // validated`,L0=`vec3 transformedNormal = objectNormal;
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
#endif`,N0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,D0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,U0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,F0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,O0="gl_FragColor = linearToOutputTexel( gl_FragColor );",B0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,z0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,G0=`#ifdef USE_ENVMAP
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
#endif`,H0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,V0=`#ifdef USE_ENVMAP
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
#endif`,W0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,q0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,X0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Y0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$0=`#ifdef USE_GRADIENTMAP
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
}`,Z0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,J0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Q0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,j0=`#ifdef USE_ENVMAP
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
#endif`,tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sg=`PhysicalMaterial material;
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
#endif`,rg=`uniform sampler2D dfgLUT;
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
}`,ag=`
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
#endif`,og=`#if defined( RE_IndirectDiffuse )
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
#endif`,lg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,hg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xg=`#if defined( USE_POINTS_UV )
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
#endif`,_g=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mg=`#if defined( USE_MORPHCOLORS )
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
#endif`,bg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Pg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Lg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ng=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ug=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Fg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Og=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xg=`float getShadowMask() {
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
}`,Yg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Zg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,t1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,e1=`#ifdef USE_TRANSMISSION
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
#endif`,n1=`#ifdef USE_TRANSMISSION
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
#endif`,i1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,l1=`uniform sampler2D t2D;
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
}`,c1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,h1=`uniform float backgroundBlurriness;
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
}`,u1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d1=`#include <common>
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
}`,p1=`#if DEPTH_PACKING == 3200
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
}`,m1=`#define DISTANCE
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
}`,g1=`#define DISTANCE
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
}`,x1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,v1=`uniform float scale;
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
}`,y1=`uniform vec3 diffuse;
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
}`,M1=`#include <common>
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
}`,b1=`uniform vec3 diffuse;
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
}`,S1=`#define LAMBERT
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
}`,E1=`#define LAMBERT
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
}`,T1=`#define MATCAP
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
}`,w1=`#define MATCAP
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
}`,A1=`#define NORMAL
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
}`,R1=`#define NORMAL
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
}`,C1=`#define PHONG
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
}`,I1=`#define PHONG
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
}`,P1=`#define STANDARD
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
}`,L1=`#define STANDARD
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
}`,N1=`#define TOON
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
}`,D1=`#define TOON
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
}`,U1=`uniform float size;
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
}`,F1=`uniform vec3 diffuse;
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
}`,O1=`#include <common>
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
}`,B1=`uniform vec3 color;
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
}`,z1=`uniform float rotation;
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
}`,k1=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:l0,alphahash_pars_fragment:c0,alphamap_fragment:h0,alphamap_pars_fragment:u0,alphatest_fragment:f0,alphatest_pars_fragment:d0,aomap_fragment:p0,aomap_pars_fragment:m0,batching_pars_vertex:g0,batching_vertex:x0,begin_vertex:_0,beginnormal_vertex:v0,bsdfs:y0,iridescence_fragment:M0,bumpmap_pars_fragment:b0,clipping_planes_fragment:S0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:T0,clipping_planes_vertex:w0,color_fragment:A0,color_pars_fragment:R0,color_pars_vertex:C0,color_vertex:I0,common:P0,defaultnormal_vertex:L0,displacementmap_pars_vertex:N0,displacementmap_vertex:D0,emissivemap_fragment:U0,emissivemap_pars_fragment:F0,colorspace_fragment:O0,colorspace_pars_fragment:B0,envmap_fragment:z0,envmap_common_pars_fragment:k0,envmap_pars_fragment:G0,envmap_pars_vertex:H0,envmap_physical_pars_fragment:j0,envmap_vertex:V0,fog_vertex:W0,fog_pars_vertex:q0,fog_fragment:X0,fog_pars_fragment:Y0,gradientmap_pars_fragment:$0,lightmap_pars_fragment:Z0,lights_lambert_fragment:J0,lights_lambert_pars_fragment:K0,lights_pars_begin:Q0,lights_toon_fragment:tg,lights_toon_pars_fragment:eg,lights_phong_fragment:ng,lights_phong_pars_fragment:ig,lights_physical_fragment:sg,lights_physical_pars_fragment:rg,lights_fragment_begin:ag,lights_fragment_maps:og,lights_fragment_end:lg,lightprobes_pars_fragment:cg,logdepthbuf_fragment:hg,logdepthbuf_pars_fragment:ug,logdepthbuf_pars_vertex:fg,logdepthbuf_vertex:dg,map_fragment:pg,map_pars_fragment:mg,map_particle_fragment:gg,map_particle_pars_fragment:xg,metalnessmap_fragment:_g,metalnessmap_pars_fragment:vg,morphinstance_vertex:yg,morphcolor_vertex:Mg,morphnormal_vertex:bg,morphtarget_pars_vertex:Sg,morphtarget_vertex:Eg,normal_fragment_begin:Tg,normal_fragment_maps:wg,normal_pars_fragment:Ag,normal_pars_vertex:Rg,normal_vertex:Cg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Pg,clearcoat_normal_fragment_maps:Lg,clearcoat_pars_fragment:Ng,iridescence_pars_fragment:Dg,opaque_fragment:Ug,packing:Fg,premultiplied_alpha_fragment:Og,project_vertex:Bg,dithering_fragment:zg,dithering_pars_fragment:kg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Hg,shadowmap_pars_fragment:Vg,shadowmap_pars_vertex:Wg,shadowmap_vertex:qg,shadowmask_pars_fragment:Xg,skinbase_vertex:Yg,skinning_pars_vertex:$g,skinning_vertex:Zg,skinnormal_vertex:Jg,specularmap_fragment:Kg,specularmap_pars_fragment:Qg,tonemapping_fragment:jg,tonemapping_pars_fragment:t1,transmission_fragment:e1,transmission_pars_fragment:n1,uv_pars_fragment:i1,uv_pars_vertex:s1,uv_vertex:r1,worldpos_vertex:a1,background_vert:o1,background_frag:l1,backgroundCube_vert:c1,backgroundCube_frag:h1,cube_vert:u1,cube_frag:f1,depth_vert:d1,depth_frag:p1,distance_vert:m1,distance_frag:g1,equirect_vert:x1,equirect_frag:_1,linedashed_vert:v1,linedashed_frag:y1,meshbasic_vert:M1,meshbasic_frag:b1,meshlambert_vert:S1,meshlambert_frag:E1,meshmatcap_vert:T1,meshmatcap_frag:w1,meshnormal_vert:A1,meshnormal_frag:R1,meshphong_vert:C1,meshphong_frag:I1,meshphysical_vert:P1,meshphysical_frag:L1,meshtoon_vert:N1,meshtoon_frag:D1,points_vert:U1,points_frag:F1,shadow_vert:O1,shadow_frag:B1,sprite_vert:z1,sprite_frag:k1},Yt={common:{diffuse:{value:new Se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new Se(16777215)},opacity:{value:1},center:{value:new bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},ji={basic:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Se(0)},envMapIntensity:{value:1}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Jn([Yt.common,Yt.specularmap,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,Yt.lights,{emissive:{value:new Se(0)},specular:{value:new Se(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Jn([Yt.common,Yt.envmap,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.roughnessmap,Yt.metalnessmap,Yt.fog,Yt.lights,{emissive:{value:new Se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Jn([Yt.common,Yt.aomap,Yt.lightmap,Yt.emissivemap,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.gradientmap,Yt.fog,Yt.lights,{emissive:{value:new Se(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,Yt.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Jn([Yt.points,Yt.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Jn([Yt.common,Yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Jn([Yt.common,Yt.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Jn([Yt.common,Yt.bumpmap,Yt.normalmap,Yt.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Jn([Yt.sprite,Yt.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distance:{uniforms:Jn([Yt.common,Yt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distance_vert,fragmentShader:qe.distance_frag},shadow:{uniforms:Jn([Yt.lights,Yt.fog,{color:{value:new Se(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};ji.physical={uniforms:Jn([ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new Se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new Se(0)},specularColor:{value:new Se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};var zc={r:0,b:0,g:0},G1=new ln,hp=new Le;hp.set(-1,0,0,0,1,0,0,0,1);function H1(i,t,e,n,s,r){let a=new Se(0),o=s===!0?0:1,h,u,p=null,g=0,f=null;function m(I){let N=I.isScene===!0?I.background:null;if(N&&N.isTexture){let C=I.backgroundBlurriness>0;N=t.get(N,C)}return N}function y(I){let N=!1,C=m(I);C===null?M(a,o):C&&C.isColor&&(M(C,1),N=!0);let c=i.xr.getEnvironmentBlendMode();c==="additive"?e.buffers.color.setClear(0,0,0,1,r):c==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function R(I,N){let C=m(N);C&&C.isCubeTexture?(u===void 0&&(u=new We(new Zi(1,1,1),new Ji({name:"BackgroundCubeMaterial",uniforms:rr(ji.backgroundCube.uniforms),vertexShader:ji.backgroundCube.vertexShader,fragmentShader:ji.backgroundCube.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(c,P,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=C,u.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(G1.makeRotationFromEuler(N.backgroundRotation)).transpose(),C.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(hp),u.material.toneMapped=Qe.getTransfer(C.colorSpace)!==hn,(p!==C||g!==C.version||f!==i.toneMapping)&&(u.material.needsUpdate=!0,p=C,g=C.version,f=i.toneMapping),u.layers.enableAll(),I.unshift(u,u.geometry,u.material,0,0,null)):C&&C.isTexture&&(h===void 0&&(h=new We(new wi(2,2),new Ji({name:"BackgroundMaterial",uniforms:rr(ji.background.uniforms),vertexShader:ji.background.vertexShader,fragmentShader:ji.background.fragmentShader,side:Ns,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(h)),h.material.uniforms.t2D.value=C,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.toneMapped=Qe.getTransfer(C.colorSpace)!==hn,C.matrixAutoUpdate===!0&&C.updateMatrix(),h.material.uniforms.uvTransform.value.copy(C.matrix),(p!==C||g!==C.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,p=C,g=C.version,f=i.toneMapping),h.layers.enableAll(),I.unshift(h,h.geometry,h.material,0,0,null))}function M(I,N){I.getRGB(zc,yu(i)),e.buffers.color.setClear(zc.r,zc.g,zc.b,N,r)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return a},setClearColor:function(I,N=1){a.set(I),o=N,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(I){o=I,M(a,o)},render:y,addToRenderList:R,dispose:_}}function V1(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(H,Z,it,B,X){let at=!1,nt=g(H,B,it,Z);r!==nt&&(r=nt,u(r.object)),at=m(H,B,it,X),at&&y(H,B,it,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(at||a)&&(a=!1,C(H,Z,it,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function h(){return i.createVertexArray()}function u(H){return i.bindVertexArray(H)}function p(H){return i.deleteVertexArray(H)}function g(H,Z,it,B){let X=B.wireframe===!0,at=n[Z.id];at===void 0&&(at={},n[Z.id]=at);let nt=H.isInstancedMesh===!0?H.id:0,Mt=at[nt];Mt===void 0&&(Mt={},at[nt]=Mt);let st=Mt[it.id];st===void 0&&(st={},Mt[it.id]=st);let rt=st[X];return rt===void 0&&(rt=f(h()),st[X]=rt),rt}function f(H){let Z=[],it=[],B=[];for(let X=0;X<e;X++)Z[X]=0,it[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:it,attributeDivisors:B,object:H,attributes:{},index:null}}function m(H,Z,it,B){let X=r.attributes,at=Z.attributes,nt=0,Mt=it.getAttributes();for(let st in Mt)if(Mt[st].location>=0){let mt=X[st],Qt=at[st];if(Qt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(Qt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(Qt=H.instanceColor)),mt===void 0||mt.attribute!==Qt||Qt&&mt.data!==Qt.data)return!0;nt++}return r.attributesNum!==nt||r.index!==B}function y(H,Z,it,B){let X={},at=Z.attributes,nt=0,Mt=it.getAttributes();for(let st in Mt)if(Mt[st].location>=0){let mt=at[st];mt===void 0&&(st==="instanceMatrix"&&H.instanceMatrix&&(mt=H.instanceMatrix),st==="instanceColor"&&H.instanceColor&&(mt=H.instanceColor));let Qt={};Qt.attribute=mt,mt&&mt.data&&(Qt.data=mt.data),X[st]=Qt,nt++}r.attributes=X,r.attributesNum=nt,r.index=B}function R(){let H=r.newAttributes;for(let Z=0,it=H.length;Z<it;Z++)H[Z]=0}function M(H){_(H,0)}function _(H,Z){let it=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;it[H]=1,B[H]===0&&(i.enableVertexAttribArray(H),B[H]=1),X[H]!==Z&&(i.vertexAttribDivisor(H,Z),X[H]=Z)}function I(){let H=r.newAttributes,Z=r.enabledAttributes;for(let it=0,B=Z.length;it<B;it++)Z[it]!==H[it]&&(i.disableVertexAttribArray(it),Z[it]=0)}function N(H,Z,it,B,X,at,nt){nt===!0?i.vertexAttribIPointer(H,Z,it,X,at):i.vertexAttribPointer(H,Z,it,B,X,at)}function C(H,Z,it,B){R();let X=B.attributes,at=it.getAttributes(),nt=Z.defaultAttributeValues;for(let Mt in at){let st=at[Mt];if(st.location>=0){let rt=X[Mt];if(rt===void 0&&(Mt==="instanceMatrix"&&H.instanceMatrix&&(rt=H.instanceMatrix),Mt==="instanceColor"&&H.instanceColor&&(rt=H.instanceColor)),rt!==void 0){let mt=rt.normalized,Qt=rt.itemSize,ae=t.get(rt);if(ae===void 0)continue;let lt=ae.buffer,Vt=ae.type,Ft=ae.bytesPerElement,fe=Vt===i.INT||Vt===i.UNSIGNED_INT||rt.gpuType===ec;if(rt.isInterleavedBufferAttribute){let Wt=rt.data,pe=Wt.isInterleavedBuffer===!0?Wt.stride:Wt.itemSize,dn=rt.offset;if(Wt.isInstancedInterleavedBuffer||Wt.isInstancedBufferAttribute){for(let ge=0;ge<st.locationSize;ge++)_(st.location+ge,Wt.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let ge=0;ge<st.locationSize;ge++)M(st.location+ge);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let ge=0;ge<st.locationSize;ge++)N(st.location+ge,Qt/st.locationSize,Vt,mt,pe*Ft,(dn+Qt/st.locationSize*ge)*Ft,fe)}else{if(rt.isInstancedBufferAttribute){for(let Wt=0;Wt<st.locationSize;Wt++)_(st.location+Wt,rt.meshPerAttribute);H.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Wt=0;Wt<st.locationSize;Wt++)M(st.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,lt);for(let Wt=0;Wt<st.locationSize;Wt++)N(st.location+Wt,Qt/st.locationSize,Vt,mt,Qt*Ft,Qt/st.locationSize*Wt*Ft,fe)}}else if(nt!==void 0){let mt=nt[Mt];if(mt!==void 0)switch(mt.length){case 2:i.vertexAttrib2fv(st.location,mt);break;case 3:i.vertexAttrib3fv(st.location,mt);break;case 4:i.vertexAttrib4fv(st.location,mt);break;default:i.vertexAttrib1fv(st.location,mt)}}}}I()}function c(){A();for(let H in n){let Z=n[H];for(let it in Z){let B=Z[it];for(let X in B){let at=B[X];for(let nt in at)p(at[nt].object),delete at[nt];delete B[X]}}delete n[H]}}function P(H){if(n[H.id]===void 0)return;let Z=n[H.id];for(let it in Z){let B=Z[it];for(let X in B){let at=B[X];for(let nt in at)p(at[nt].object),delete at[nt];delete B[X]}}delete n[H.id]}function S(H){for(let Z in n){let it=n[Z];for(let B in it){let X=it[B];if(X[H.id]===void 0)continue;let at=X[H.id];for(let nt in at)p(at[nt].object),delete at[nt];delete X[H.id]}}}function x(H){for(let Z in n){let it=n[Z],B=H.isInstancedMesh===!0?H.id:0,X=it[B];if(X!==void 0){for(let at in X){let nt=X[at];for(let Mt in nt)p(nt[Mt].object),delete nt[Mt];delete X[at]}delete it[B],Object.keys(it).length===0&&delete n[Z]}}}function A(){E(),a=!0,r!==s&&(r=s,u(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:E,dispose:c,releaseStatesOfGeometry:P,releaseStatesOfObject:x,releaseStatesOfProgram:S,initAttributes:R,enableAttribute:M,disableUnusedAttributes:I}}function W1(i,t,e){let n;function s(h){n=h}function r(h,u){i.drawArrays(n,h,u),e.update(u,n,1)}function a(h,u,p){p!==0&&(i.drawArraysInstanced(n,h,u,p),e.update(u,n,p))}function o(h,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,u,0,p);let f=0;for(let m=0;m<p;m++)f+=u[m];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function q1(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let S=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(S){return!(S!==zi&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(S){let x=S===Bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(S!==ri&&S!==Ri&&!x&&n.convert(S)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function h(S){if(S==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",p=h(u);p!==u&&(be("WebGLRenderer:",u,"not supported, using",p,"instead."),u=p);let g=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&g===!1;e.reversedDepthBuffer===!0&&g===!1&&be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&g===!0&&be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=i.getParameter(i.MAX_TEXTURE_SIZE),M=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),c=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:h,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:f,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:y,maxTextureSize:R,maxCubemapSize:M,maxAttributes:_,maxVertexUniforms:I,maxVaryings:N,maxFragmentUniforms:C,maxSamples:c,samples:P}}function X1(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ui,o=new Le,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(g,f){let m=g.length!==0||f||n!==0||s;return s=f,n=g.length,m},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,f){e=p(g,f,0)},this.setState=function(g,f,m){let y=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,_=i.get(g);if(!s||y===null||y.length===0||r&&!M)r?p(null):u();else{let I=r?0:n,N=I*4,C=_.clippingState||null;h.value=C,C=p(y,f,N,m);for(let c=0;c!==N;++c)C[c]=e[c];_.clippingState=C,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function u(){h.value!==e&&(h.value=e,h.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(g,f,m,y){let R=g!==null?g.length:0,M=null;if(R!==0){if(M=h.value,y!==!0||M===null){let _=m+R*4,I=f.matrixWorldInverse;o.getNormalMatrix(I),(M===null||M.length<_)&&(M=new Float32Array(_));for(let N=0,C=m;N!==R;++N,C+=4)a.copy(g[N]).applyMatrix4(I,o),a.normal.toArray(M,C),M[C+3]=a.constant}h.value=M,h.needsUpdate=!0}return t.numPlanes=R,t.numIntersection=0,M}}var So=class extends ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Wa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zi(5,5,5),r=new Ji({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Vn,blending:er});r.uniforms.tEquirect.value=e;let a=new We(s,r),o=e.minFilter;return e.minFilter===xs&&(e.minFilter=ei),new jr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Hd=256,Y1=3,$1=20,up=256,fp=16,Z1=3,J1=new k,K1=new Se,ra=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new jr(1,10,null),this._boxMesh=new We(new Zi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=J1}=r,h=this._renderer;this._setSize(a);let u=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let g=h.autoClear,f=h.autoClearColor,m=h.autoClearDepth,y=h.autoClearStencil,R=t.background;h.autoClear=!0,h.autoClearColor=!0,h.autoClearDepth=!0,h.autoClearStencil=!0,R===null&&(t.background=h.getClearColor(K1));let M=new jr(n,s,p);return M.position.copy(o),M.update(h,t),h.autoClear=g,h.autoClearColor=f,h.autoClearDepth=m,h.autoClearStencil=y,t.background=R,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=qd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Hd,Id(t))}_fromTexture(t,e){t.mapping===ir||t.mapping===na?this._setSize(t.image.length===0?Hd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vd(t,!1,!1),n=Math.log2(t)-Y1;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ir||t.mapping===na?(this._cubemapMaterial===null&&(this._cubemapMaterial=qd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Wd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Q1(),this._integrationMaterial=j1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/fp);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Z1)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let h=o>0?Math.log2(e)+.5*Math.log2(6/(up*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=h,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=tx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Vd(i,t,e){return new So(i,{minFilter:xs,generateMipmaps:t,type:Bi,colorSpace:La,depthBuffer:e})}function Eo(i,t,e){return new Ji({name:i,uniforms:t,vertexShader:qe.cube_vert,fragmentShader:e,side:Vn,blending:er,depthTest:!1,depthWrite:!1})}function Q1(){return Eo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${up}u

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
	`)}function j1(){return Eo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fp}},`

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
	`)}function tx(){return Eo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${$1}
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
	`)}function Wd(){return Eo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function qd(){return Eo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ex(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,m=!1){return f==null?null:m?a(f):r(f)}function r(f){if(f&&f.isTexture){let m=f.mapping;if(m===Ql||m===jl)if(t.has(f)){let y=t.get(f).texture;return o(y,f.mapping)}else{let y=f.image;if(y&&y.height>0){let R=new So(y.height);return R.fromEquirectangularTexture(i,f),t.set(f,R),f.addEventListener("dispose",u),o(R.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let m=f.mapping,y=m===Ql||m===jl,R=m===ir||m===na;if(y||R){let M=e.get(f),_=M!==void 0?M.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==_)return n===null&&(n=new ra(i)),M=y?n.fromEquirectangular(f,M):n.fromCubemap(f,M),M.texture.pmremVersion=f.pmremVersion,e.set(f,M),M.texture;if(M!==void 0)return M.texture;{let I=f.image;return y&&I&&I.height>0||R&&I&&h(I)?(n===null&&(n=new ra(i)),M=y?n.fromEquirectangular(f):n.fromCubemap(f),M.texture.pmremVersion=f.pmremVersion,e.set(f,M),f.addEventListener("dispose",p),M.texture):null}}}return f}function o(f,m){return m===Ql?f.mapping=ir:m===jl&&(f.mapping=na),f}function h(f){let m=0,y=6;for(let R=0;R<y;R++)f[R]!==void 0&&m++;return m===y}function u(f){let m=f.target;m.removeEventListener("dispose",u);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function p(f){let m=f.target;m.removeEventListener("dispose",p);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function g(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function nx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$s("WebGLRenderer: "+n+" extension not supported."),s}}}function ix(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){h(y.target)}function h(y){y.index!==null&&t.remove(y.index);for(let M in y.attributes)t.remove(y.attributes[M]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let R=r.get(y);R&&(t.remove(R),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function u(y,R){return s[R.id]!==void 0||(R.addEventListener("dispose",o),s[R.id]=new WeakRef(R),a.register(R,R.id,R),e.memory.geometries++),R}function p(y){let R=y.attributes;for(let M in R)t.update(R[M],i.ARRAY_BUFFER)}function g(y){let R=y.index,M=y.attributes.position,_=0;if(M===void 0)return;let I=R!==null?R.array.length:M.array.length/3-1,N=M.count>=65535?Ba:Oa,C=new N(Math.ceil(I/3)*6,1),c=C.array;if(R!==null){let S=R.array;_=R.version;for(let x=0,A=0;x<I;x+=3){let E=S[x+0],H=S[x+1],Z=S[x+2];c[A++]=E,c[A++]=H,c[A++]=H,c[A++]=Z,c[A++]=Z,c[A++]=E}}else{_=M.version;for(let S=0,x=0;S<I;S+=3){let A=S+0,E=S+1,H=S+2;c[x++]=A,c[x++]=E,c[x++]=E,c[x++]=H,c[x++]=H,c[x++]=A}}C.version=_;let P=r.get(y);P&&t.remove(P),r.set(y,C)}function f(y){let R=r.get(y);if(R){let M=y.index;M!==null&&R.version<M.version&&g(y)}else g(y);return r.get(y)}function m(){for(let y in s){let R=s[y].deref();R!==void 0&&h(R)}}return{get:u,update:p,getWireframeAttribute:f,dispose:m}}function sx(i,t,e){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function h(g,f){i.drawElements(n,f,r,g*a),e.update(f,n,1)}function u(g,f,m){m!==0&&(i.drawElementsInstanced(n,f,r,g*a,m),e.update(f,n,m))}function p(g,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,g,0,m);let R=0;for(let M=0;M<m;M++)R+=f[M];e.update(R,n,1)}this.setMode=s,this.setIndex=o,this.render=h,this.renderInstances=u,this.renderMultiDraw=p}function rx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Me("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ax(i,t,e){let n=new WeakMap,s=new Mn;function r(a,o,h){let u=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=p!==void 0?p.length:0,f=n.get(o);if(f===void 0||f.count!==g){let A=function(){S.dispose(),n.delete(o),o.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,R=o.morphAttributes.color!==void 0,M=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],I=o.morphAttributes.color||[],N=0;m===!0&&(N=1),y===!0&&(N=2),R===!0&&(N=3);let C=o.attributes.position.count*N,c=1;C>t.maxTextureSize&&(c=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let P=new Float32Array(C*c*4*g),S=new Fa(P,C,c,g);S.type=Ri,S.needsUpdate=!0;let x=N*4;for(let E=0;E<g;E++){let H=M[E],Z=_[E],it=I[E],B=C*c*4*E;for(let X=0;X<H.count;X++){let at=X*x;m===!0&&(s.fromBufferAttribute(H,X),P[B+at+0]=s.x,P[B+at+1]=s.y,P[B+at+2]=s.z,P[B+at+3]=0),y===!0&&(s.fromBufferAttribute(Z,X),P[B+at+4]=s.x,P[B+at+5]=s.y,P[B+at+6]=s.z,P[B+at+7]=0),R===!0&&(s.fromBufferAttribute(it,X),P[B+at+8]=s.x,P[B+at+9]=s.y,P[B+at+10]=s.z,P[B+at+11]=it.itemSize===4?s.w:1)}}f={count:g,texture:S,size:new bt(C,c)},n.set(o,f),o.addEventListener("dispose",A)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let m=0;for(let R=0;R<u.length;R++)m+=u[R];let y=o.morphTargetsRelative?1:1-m;h.getUniforms().setValue(i,"morphTargetBaseInfluence",y),h.getUniforms().setValue(i,"morphTargetInfluences",u)}h.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),h.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ox(i,t,e,n,s){let r=new WeakMap;function a(u){let p=s.render.frame,g=u.geometry,f=t.get(u,g);if(r.get(f)!==p&&(t.update(f),r.set(f,p)),u.isInstancedMesh&&(u.hasEventListener("dispose",h)===!1&&u.addEventListener("dispose",h),r.get(u)!==p&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,p))),u.isSkinnedMesh){let m=u.skeleton;r.get(m)!==p&&(m.update(),r.set(m,p))}return f}function o(){r=new WeakMap}function h(u){let p=u.target;p.removeEventListener("dispose",h),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var lx={[eu]:"LINEAR_TONE_MAPPING",[nu]:"REINHARD_TONE_MAPPING",[iu]:"CINEON_TONE_MAPPING",[uo]:"ACES_FILMIC_TONE_MAPPING",[ru]:"AGX_TONE_MAPPING",[au]:"NEUTRAL_TONE_MAPPING",[su]:"CUSTOM_TONE_MAPPING"};function cx(i,t,e,n,s,r){let a=new ui(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,h=null,u=null,p=new Gn;p.setAttribute("position",new an([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new an([0,2,0,0,2,0],2));let g=new Fl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new We(p,g),m=new lo(-1,1,1,-1,0,1),y=null,R=null,M=!1,_,I=null,N=[],C=!1;this.setSize=function(c,P){a.setSize(c,P),o!==null&&o.setSize(c,P),h!==null&&h.setSize(c,P);for(let S=0;S<N.length;S++){let x=N[S];x.setSize&&x.setSize(c,P)}},this.setEffects=function(c){N=c,C=N.length>0&&N[0].isRenderPass===!0;let P=a.width,S=a.height;N.length>0&&o===null&&(o=new ui(P,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}),h=new ui(P,S,{type:Bi,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&N.some(A=>A.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&u===null&&(u=new gs(P,S),r===!0&&(u.format=_s,u.type=sr)),a.dispose(),a.depthTexture=x?u:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let A=0;A<N.length;A++){let E=N[A];E.setSize&&E.setSize(P,S),x&&E.needsDepthTexture===!0&&E.setDepthTexture&&E.setDepthTexture(u)}},this.begin=function(c,P){if(M||c.toneMapping===Ki&&N.length===0)return!1;if(I=P,P!==null){let S=P.width,x=P.height;(a.width!==S||a.height!==x)&&this.setSize(S,x)}return C===!1&&c.setRenderTarget(a),_=c.toneMapping,c.toneMapping=Ki,!0},this.hasRenderPass=function(){return C},this.end=function(c,P){c.toneMapping=_,M=!0;let S=a,x=o;for(let A=0;A<N.length;A++){let E=N[A];E.enabled!==!1&&(E.render(c,x,S,P),E.needsSwap!==!1&&(S=x,x=x===o?h:o))}if(y!==c.outputColorSpace||R!==c.toneMapping){y=c.outputColorSpace,R=c.toneMapping,g.defines={},Qe.getTransfer(y)===hn&&(g.defines.SRGB_TRANSFER="");let A=lx[R];A&&(g.defines[A]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=S.texture,c.setRenderTarget(I),c.render(f,m),I=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),h!==null&&h.dispose(),p.dispose(),g.dispose()}}var dp=new ni,pp=new gs(1,1),mp=new qa(1),gp=new Fa,xp=new Pl,_p=new Wa,Xd=[],Yd=[],$d=new Float32Array(16),Zd=new Float32Array(9),Jd=new Float32Array(4);function aa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Xd[s];if(r===void 0&&(r=new Float32Array(s),Xd[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Fn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function On(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hc(i,t){let e=Yd[t];e===void 0&&(e=new Int32Array(t),Yd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function hx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function ux(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2fv(this.addr,t),On(e,t)}}function fx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fn(e,t))return;i.uniform3fv(this.addr,t),On(e,t)}}function dx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4fv(this.addr,t),On(e,t)}}function px(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;Jd.set(n),i.uniformMatrix2fv(this.addr,!1,Jd),On(e,n)}}function mx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;Zd.set(n),i.uniformMatrix3fv(this.addr,!1,Zd),On(e,n)}}function gx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Fn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),On(e,t)}else{if(Fn(e,n))return;$d.set(n),i.uniformMatrix4fv(this.addr,!1,$d),On(e,n)}}function xx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2iv(this.addr,t),On(e,t)}}function vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3iv(this.addr,t),On(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4iv(this.addr,t),On(e,t)}}function Mx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fn(e,t))return;i.uniform2uiv(this.addr,t),On(e,t)}}function Sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fn(e,t))return;i.uniform3uiv(this.addr,t),On(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fn(e,t))return;i.uniform4uiv(this.addr,t),On(e,t)}}function Vc(i){return i.version===0&&(i.compareFunction=gu,i.needsUpdate=!0),i}function Tx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Vc(pp):r=dp,e.setTexture2D(t||r,s)}function wx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||xp,s)}function Ax(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Vc(mp):r=_p,e.setTextureCube(t||r,s)}function Rx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gp,s)}function Cx(i){switch(i){case 5126:return hx;case 35664:return ux;case 35665:return fx;case 35666:return dx;case 35674:return px;case 35675:return mx;case 35676:return gx;case 5124:case 35670:return xx;case 35667:case 35671:return _x;case 35668:case 35672:return vx;case 35669:case 35673:return yx;case 5125:return Mx;case 36294:return bx;case 36295:return Sx;case 36296:return Ex;case 35678:case 36198:case 36298:case 36306:case 35682:return Tx;case 35679:case 36299:case 36307:return wx;case 35680:case 36300:case 36308:case 36293:return Ax;case 36289:case 36303:case 36311:case 36292:return Rx}}function Ix(i,t){i.uniform1fv(this.addr,t)}function Px(i,t){let e=aa(t,this.size,2);i.uniform2fv(this.addr,e)}function Lx(i,t){let e=aa(t,this.size,3);i.uniform3fv(this.addr,e)}function Nx(i,t){let e=aa(t,this.size,4);i.uniform4fv(this.addr,e)}function Dx(i,t){let e=aa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ux(i,t){let e=aa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Fx(i,t){let e=aa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ox(i,t){i.uniform1iv(this.addr,t)}function Bx(i,t){i.uniform2iv(this.addr,t)}function zx(i,t){i.uniform3iv(this.addr,t)}function kx(i,t){i.uniform4iv(this.addr,t)}function Gx(i,t){i.uniform1uiv(this.addr,t)}function Hx(i,t){i.uniform2uiv(this.addr,t)}function Vx(i,t){i.uniform3uiv(this.addr,t)}function Wx(i,t){i.uniform4uiv(this.addr,t)}function qx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Vc(pp):a=dp;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Xx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xp,r[a])}function Yx(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Vc(mp):a=_p;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function $x(i,t,e){let n=this.cache,s=t.length,r=Hc(e,s);Fn(n,r)||(i.uniform1iv(this.addr,r),On(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gp,r[a])}function Zx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Nx;case 35674:return Dx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}var Pu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Cx(e.type)}},Lu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Zx(e.type)}},Nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Cu=/(\w+)(\])?(\[|\.)?/g;function Kd(i,t){i.seq.push(t),i.map[t.id]=t}function Jx(i,t,e){let n=i.name,s=n.length;for(Cu.lastIndex=0;;){let r=Cu.exec(n),a=Cu.lastIndex,o=r[1],h=r[2]==="]",u=r[3];if(h&&(o=o|0),u===void 0||u==="["&&a+2===s){Kd(e,u===void 0?new Pu(o,i,t):new Lu(o,i,t));break}else{let g=e.map[o];g===void 0&&(g=new Nu(o),Kd(e,g)),e=g}}}var sa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),h=t.getUniformLocation(e,o.name);Jx(o,h,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qd(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Kx=37297,Qx=0;function jx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var jd=new Le;function t_(i){Qe._getMatrix(jd,Qe.workingColorSpace,i);let t=`mat3( ${jd.elements.map(e=>e.toFixed(4))} )`;switch(Qe.getTransfer(i)){case Na:return[t,"LinearTransferOETF"];case hn:return[t,"sRGBTransferOETF"];default:return be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function tp(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+jx(i.getShaderSource(t),o)}else return r}function e_(i,t){let e=t_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var n_={[eu]:"Linear",[nu]:"Reinhard",[iu]:"Cineon",[uo]:"ACESFilmic",[ru]:"AgX",[au]:"Neutral",[su]:"Custom"};function i_(i,t){let e=n_[t];return e===void 0?(be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kc=new k;function s_(){Qe.getLuminanceCoefficients(kc);let i=kc.x.toFixed(4),t=kc.y.toFixed(4),e=kc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function r_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function a_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function o_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function bo(i){return i!==""}function ep(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function np(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var l_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Du(i){return i.replace(l_,c_)}function c_(i,t){let e=qe[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Du(e)}var h_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ip(i){return i.replace(h_,u_)}function u_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function sp(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var f_={[tr]:"SHADOWMAP_TYPE_PCF",[ta]:"SHADOWMAP_TYPE_VSM"};function d_(i){return f_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var p_={[na]:"ENVMAP_MODE_REFRACTION"};function m_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":p_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var g_={[Kl]:"ENVMAP_BLENDING_MULTIPLY",[md]:"ENVMAP_BLENDING_MIX",[gd]:"ENVMAP_BLENDING_ADD"};function x_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":g_[i.combine]||"ENVMAP_BLENDING_NONE"}function __(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=d_(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=m_(e),g=x_(e),f=r_(e),m=a_(r),y=s.createProgram(),R,M,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(R=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),R.length>0&&(R+=`
`),M=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(bo).join(`
`),M.length>0&&(M+=`
`)):(R=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),M=[sp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+p:"",e.envMap?"#define "+g:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ki?"#define TONE_MAPPING":"",e.toneMapping!==Ki?qe.tonemapping_pars_fragment:"",e.toneMapping!==Ki?i_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,e_("linearToOutputTexel",e.outputColorSpace),s_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(bo).join(`
`)),a=Du(a),a=ep(a,e),a=np(a,e),o=Du(o),o=ep(o,e),o=np(o,e),a=ip(a),o=ip(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,R=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+R,M=["#define varying in",e.glslVersion===_u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===_u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+M);let I=_+R+a,N=_+M+o,C=Qd(s,s.VERTEX_SHADER,I),c=Qd(s,s.FRAGMENT_SHADER,N);s.attachShader(y,C),s.attachShader(y,c),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function P(E){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(y)||"",Z=s.getShaderInfoLog(C)||"",it=s.getShaderInfoLog(c)||"",B=H.trim(),X=Z.trim(),at=it.trim(),nt=!0,Mt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(nt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,C,c);else{let st=tp(s,C,"vertex"),rt=tp(s,c,"fragment");Me("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+st+`
`+rt)}else B!==""?be("WebGLProgram: Program Info Log:",B):(X===""||at==="")&&(Mt=!1);Mt&&(E.diagnostics={runnable:nt,programLog:B,vertexShader:{log:X,prefix:R},fragmentShader:{log:at,prefix:M}})}s.deleteShader(C),s.deleteShader(c),S=new sa(s,y),x=o_(s,y)}let S;this.getUniforms=function(){return S===void 0&&P(this),S};let x;this.getAttributes=function(){return x===void 0&&P(this),x};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(y,Kx)),A},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Qx++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=C,this.fragmentShader=c,this}var v_=0,Uu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Fu(t),e.set(t,n)),n}},Fu=class{constructor(t){this.id=v_++,this.code=t,this.usedTimes=0}};function y_(i){return i===Ds||i===_o||i===vo}function M_(i,t,e,n,s,r){let a=new Hr,o=new Uu,h=new Set,u=[],p=new Map,g=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(S){return h.add(S),S===0?"uv":`uv${S}`}function y(S,x,A,E,H,Z){let it=E.fog,B=H.geometry,X=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?E.environment:null,at=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap,nt=t.get(S.envMap||X,at),Mt=f[S.type],st=n.precision;S.precision!==null&&(st=n.getMaxPrecision(S.precision),st!==S.precision&&be("WebGLProgram.getParameters:",S.precision,"not supported, using",st,"instead."));let rt=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,mt=rt!==void 0?rt.length:0,Qt=0;B.morphAttributes.position!==void 0&&(Qt=1),B.morphAttributes.normal!==void 0&&(Qt=2),B.morphAttributes.color!==void 0&&(Qt=3);let ae,lt,Vt,Ft;if(Mt){let qt=ji[Mt];ae=qt.vertexShader,lt=qt.fragmentShader}else{ae=S.vertexShader,lt=S.fragmentShader;let qt=o.getVertexShaderStage(S),nn=o.getFragmentShaderStage(S);o.update(S,qt,nn),Vt=qt.id,Ft=nn.id}let fe=i.getRenderTarget(),Wt=i.state.buffers.depth.getReversed(),pe=H.isInstancedMesh===!0,dn=H.isBatchedMesh===!0,ge=!!S.map,Ge=!!S.matcap,Xe=!!nt,gt=Xe&&nt.isPMREMTexture===!0,zt=!!S.aoMap,Ct=!!S.lightMap,Gt=!!S.bumpMap&&S.wireframe===!1,xt=!!S.normalMap,ot=!!S.displacementMap,Ut=!!S.emissiveMap,Ie=!!S.metalnessMap,ze=!!S.roughnessMap,we=S.anisotropy>0,G=S.clearcoat>0,Tn=S.diffuseRoughness>0,ke=S.dispersion>0,un=S.retroreflectivity>0,kt=S.iridescence>0,mn=S.sheen>0,ce=S.transmission>0,ye=we&&!!S.anisotropyMap,D=G&&!!S.clearcoatMap,T=G&&!!S.clearcoatNormalMap,J=G&&!!S.clearcoatRoughnessMap,St=Tn&&!!S.diffuseRoughnessMap,dt=kt&&!!S.iridescenceMap,Nt=kt&&!!S.iridescenceThicknessMap,Ot=mn&&!!S.sheenColorMap,ct=mn&&!!S.sheenRoughnessMap,ut=!!S.specularMap,_t=!!S.specularColorMap,F=!!S.specularIntensityMap,et=ce&&!!S.transmissionMap,j=ce&&!!S.thicknessMap,It=!!S.gradientMap,vt=!!S.alphaMap,Tt=S.alphaTest>0,re=!!S.alphaHash,Oe=!!S.extensions,Et=Ki;S.toneMapped&&(fe===null||fe.isXRRenderTarget===!0)&&(Et=i.toneMapping);let he=gt?nt.isCompressedCubeTexture?nt.image[0].mipmaps:nt.mipmaps:null,Pe={shaderID:Mt,shaderType:S.type,shaderName:S.name,vertexShader:ae,fragmentShader:lt,defines:S.defines,customVertexShaderID:Vt,customFragmentShaderID:Ft,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:st,batching:dn,batchingColor:dn&&H._colorsTexture!==null,instancing:pe,instancingColor:pe&&H.instanceColor!==null,instancingMorph:pe&&H.morphTexture!==null,outputColorSpace:fe===null?i.outputColorSpace:fe.isXRRenderTarget===!0?fe.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!S.alphaToCoverage,map:ge,matcap:Ge,envMap:Xe,envMapMode:Xe&&nt.mapping,envMapPMREM:gt,envMapMaxLod:gt?he.length-1:null,envMapSize:gt?he[0].width:null,aoMap:zt,lightMap:Ct,bumpMap:Gt,normalMap:xt,displacementMap:ot,emissiveMap:Ut,normalMapObjectSpace:xt&&S.normalMapType===vd,normalMapTangentSpace:xt&&S.normalMapType===yo,packedNormalMap:xt&&S.normalMapType===yo&&y_(S.normalMap.format),metalnessMap:Ie,roughnessMap:ze,anisotropy:we,anisotropyMap:ye,clearcoat:G,clearcoatMap:D,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:Tn,diffuseRoughnessMap:St,dispersion:ke,retroreflection:un,iridescence:kt,iridescenceMap:dt,iridescenceThicknessMap:Nt,sheen:mn,sheenColorMap:Ot,sheenRoughnessMap:ct,specularMap:ut,specularColorMap:_t,specularIntensityMap:F,transmission:ce,transmissionMap:et,thicknessMap:j,gradientMap:It,opaque:S.transparent===!1&&S.blending===ea&&S.alphaToCoverage===!1,alphaMap:vt,alphaTest:Tt,alphaHash:re,combine:S.combine,mapUv:ge&&m(S.map.channel),aoMapUv:zt&&m(S.aoMap.channel),lightMapUv:Ct&&m(S.lightMap.channel),bumpMapUv:Gt&&m(S.bumpMap.channel),normalMapUv:xt&&m(S.normalMap.channel),displacementMapUv:ot&&m(S.displacementMap.channel),emissiveMapUv:Ut&&m(S.emissiveMap.channel),metalnessMapUv:Ie&&m(S.metalnessMap.channel),roughnessMapUv:ze&&m(S.roughnessMap.channel),anisotropyMapUv:ye&&m(S.anisotropyMap.channel),clearcoatMapUv:D&&m(S.clearcoatMap.channel),clearcoatNormalMapUv:T&&m(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&m(S.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&m(S.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&m(S.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&m(S.sheenColorMap.channel),sheenRoughnessMapUv:ct&&m(S.sheenRoughnessMap.channel),specularMapUv:ut&&m(S.specularMap.channel),specularColorMapUv:_t&&m(S.specularColorMap.channel),specularIntensityMapUv:F&&m(S.specularIntensityMap.channel),transmissionMapUv:et&&m(S.transmissionMap.channel),thicknessMapUv:j&&m(S.thicknessMap.channel),alphaMapUv:vt&&m(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(xt||we),vertexNormals:!!B.attributes.normal,vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!B.attributes.uv&&(ge||vt),fog:!!it,useFog:S.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:S.wireframe===!1&&(S.flatShading===!0||B.attributes.normal===void 0&&xt===!1&&(S.isMeshLambertMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isMeshPhysicalMaterial)),sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Wt,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Qt,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:Z.filter(qt=>qt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&A.length>0,shadowMapType:i.shadowMap.type,toneMapping:Et,decodeVideoTexture:ge&&S.map.isVideoTexture===!0&&Qe.getTransfer(S.map.colorSpace)===hn,decodeVideoTextureEmissive:Ut&&S.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(S.emissiveMap.colorSpace)===hn,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pi,flipSided:S.side===Vn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Oe&&S.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&S.extensions.multiDraw===!0||dn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Pe.vertexUv1s=h.has(1),Pe.vertexUv2s=h.has(2),Pe.vertexUv3s=h.has(3),h.clear(),Pe}function R(S){let x=[];if(S.shaderID?x.push(S.shaderID):(x.push(S.customVertexShaderID),x.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)x.push(A),x.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(M(x,S),_(x,S),x.push(i.outputColorSpace)),x.push(S.customProgramCacheKey),x.join()}function M(S,x){S.push(x.precision),S.push(x.outputColorSpace),S.push(x.envMapMode),S.push(x.envMapPMREM),S.push(x.envMapMaxLod),S.push(x.envMapSize),S.push(x.mapUv),S.push(x.alphaMapUv),S.push(x.lightMapUv),S.push(x.aoMapUv),S.push(x.bumpMapUv),S.push(x.normalMapUv),S.push(x.displacementMapUv),S.push(x.emissiveMapUv),S.push(x.metalnessMapUv),S.push(x.roughnessMapUv),S.push(x.anisotropyMapUv),S.push(x.clearcoatMapUv),S.push(x.clearcoatNormalMapUv),S.push(x.clearcoatRoughnessMapUv),S.push(x.diffuseRoughnessMapUv),S.push(x.iridescenceMapUv),S.push(x.iridescenceThicknessMapUv),S.push(x.sheenColorMapUv),S.push(x.sheenRoughnessMapUv),S.push(x.specularMapUv),S.push(x.specularColorMapUv),S.push(x.specularIntensityMapUv),S.push(x.transmissionMapUv),S.push(x.thicknessMapUv),S.push(x.combine),S.push(x.fogExp2),S.push(x.sizeAttenuation),S.push(x.morphTargetsCount),S.push(x.numSunLights),S.push(x.numDirLights),S.push(x.numPointLights),S.push(x.numSpotLights),S.push(x.numSpotLightMaps),S.push(x.numHemiLights),S.push(x.numRectAreaLights),S.push(x.numSunLightShadows),S.push(x.numDirLightShadows),S.push(x.numPointLightShadows),S.push(x.numSpotLightShadows),S.push(x.numSpotLightShadowsWithMaps),S.push(x.numLightProbes),S.push(x.numLightProbeGrids),S.push(x.shadowMapType),S.push(x.toneMapping),S.push(x.numClippingPlanes),S.push(x.numClipIntersection),S.push(x.depthPacking)}function _(S,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),S.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),S.push(a.mask)}function I(S){let x=f[S.type],A;if(x){let E=ji[x];A=zd.clone(E.uniforms)}else A=S.uniforms;return A}function N(S,x){let A=p.get(x);return A!==void 0?++A.usedTimes:(A=new __(i,x,S,s),u.push(A),p.set(x,A)),A}function C(S){if(--S.usedTimes===0){let x=u.indexOf(S);u[x]=u[u.length-1],u.pop(),p.delete(S.cacheKey),S.destroy()}}function c(S){o.remove(S)}function P(){o.dispose()}return{getParameters:y,getProgramCacheKey:R,getUniforms:I,acquireProgram:N,releaseProgram:C,releaseShaderCache:c,programs:u,dispose:P}}function b_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,h){i.get(a)[o]=h}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function rp(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function ap(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let m=0;return f.isInstancedMesh&&(m+=2),f.isSkinnedMesh&&(m+=1),m}function o(f,m,y,R,M,_){let I=i[t];return I===void 0?(I={id:f.id,object:f,geometry:m,material:y,materialVariant:a(f),groupOrder:R,renderOrder:f.renderOrder,z:M,group:_},i[t]=I):(I.id=f.id,I.object=f,I.geometry=m,I.material=y,I.materialVariant=a(f),I.groupOrder=R,I.renderOrder=f.renderOrder,I.z=M,I.group=_),t++,I}function h(f,m,y,R,M,_,I){I.reversedDepth===!0&&(M=-M);let N=o(f,m,y,R,M,_);y.transmission>0?n.push(N):y.transparent===!0?s.push(N):e.push(N)}function u(f,m,y,R,M,_){let I=o(f,m,y,R,M,_);y.transmission>0?n.unshift(I):y.transparent===!0?s.unshift(I):e.unshift(I)}function p(f,m){e.length>1&&e.sort(f||S_),n.length>1&&n.sort(m||rp),s.length>1&&s.sort(m||rp)}function g(){for(let f=t,m=i.length;f<m;f++){let y=i[f];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:h,unshift:u,finish:g,sort:p}}function E_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new ap,i.set(n,[a])):s>=r.length?(a=new ap,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function T_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Se};break;case"SpotLight":e={position:new k,direction:new k,color:new Se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Se,groundColor:new Se};break;case"RectAreaLight":e={color:new Se,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function w_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A_=0;function R_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C_(i){let t=new T_,e=w_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)n.probe.push(new k);let s=new k,r=new ln,a=new ln;function o(u){let p=0,g=0,f=0;for(let Z=0;Z<9;Z++)n.probe[Z].set(0,0,0);let m=0,y=0,R=0,M=0,_=0,I=0,N=0,C=0,c=0,P=0,S=0,x=0,A=0,E=0;u.sort(R_);for(let Z=0,it=u.length;Z<it;Z++){let B=u[Z],X=B.color,at=B.intensity,nt=B.distance,Mt=null;if(B.shadow&&B.shadow.map&&(B.shadow.map.texture.format===Ds?Mt=B.shadow.map.texture:Mt=B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)p+=X.r*at,g+=X.g*at,f+=X.b*at;else if(B.isLightProbe){for(let st=0;st<9;st++)n.probe[st].addScaledVector(B.sh.coefficients[st],at);E++}else if(B.isSunLight){let st=t.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let rt=B.shadow,mt=e.get(B);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize.copy(rt.mapSize).multiply(rt.getFrameExtents()),n.sunShadow[y]=mt,n.sunShadowMap[y]=Mt;let Qt=rt.getViewportCount();for(let ae=0;ae<Qt;ae++)n.sunShadowMatrix[R+ae]=rt.getMatrix(ae),n.sunShadowCascade[R+ae]=rt._cascadeData[ae];R+=Qt,y++}n.sun[m]=st,m++}else if(B.isDirectionalLight){let st=t.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let rt=B.shadow,mt=e.get(B);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.directionalShadow[M]=mt,n.directionalShadowMap[M]=Mt,n.directionalShadowMatrix[M]=B.shadow.matrix,c++}n.directional[M]=st,M++}else if(B.isSpotLight){let st=t.get(B);st.position.setFromMatrixPosition(B.matrixWorld),st.color.copy(X).multiplyScalar(at),st.distance=nt,st.coneCos=Math.cos(B.angle),st.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),st.decay=B.decay,n.spot[I]=st;let rt=B.shadow;if(B.map&&(n.spotLightMap[x]=B.map,x++,rt.updateMatrices(B),B.castShadow&&A++),n.spotLightMatrix[I]=rt.matrix,B.castShadow){let mt=e.get(B);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,n.spotShadow[I]=mt,n.spotShadowMap[I]=Mt,S++}I++}else if(B.isRectAreaLight){let st=t.get(B);st.color.copy(X).multiplyScalar(at),st.halfWidth.set(B.width*.5,0,0),st.halfHeight.set(0,B.height*.5,0),n.rectArea[N]=st,N++}else if(B.isPointLight){let st=t.get(B);if(st.color.copy(B.color).multiplyScalar(B.intensity),st.distance=B.distance,st.decay=B.decay,B.castShadow){let rt=B.shadow,mt=e.get(B);mt.shadowIntensity=rt.intensity,mt.shadowBias=rt.bias,mt.shadowNormalBias=rt.normalBias,mt.shadowRadius=rt.radius,mt.shadowMapSize=rt.mapSize,mt.shadowCameraNear=rt.camera.near,mt.shadowCameraFar=rt.camera.far,n.pointShadow[_]=mt,n.pointShadowMap[_]=Mt,n.pointShadowMatrix[_]=B.shadow.matrix,P++}n.point[_]=st,_++}else if(B.isHemisphereLight){let st=t.get(B);st.skyColor.copy(B.color).multiplyScalar(at),st.groundColor.copy(B.groundColor).multiplyScalar(at),n.hemi[C]=st,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Yt.LTC_FLOAT_1,n.rectAreaLTC2=Yt.LTC_FLOAT_2):(n.rectAreaLTC1=Yt.LTC_HALF_1,n.rectAreaLTC2=Yt.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=g,n.ambient[2]=f;let H=n.hash;(H.sunLength!==m||H.directionalLength!==M||H.pointLength!==_||H.spotLength!==I||H.rectAreaLength!==N||H.hemiLength!==C||H.numSunShadows!==y||H.numDirectionalShadows!==c||H.numPointShadows!==P||H.numSpotShadows!==S||H.numSpotMaps!==x||H.numLightProbes!==E)&&(n.sun.length=m,n.directional.length=M,n.spot.length=I,n.rectArea.length=N,n.point.length=_,n.hemi.length=C,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=R,n.sunShadowCascade.length=R,n.directionalShadow.length=c,n.directionalShadowMap.length=c,n.directionalShadowMatrix.length=c,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=E,H.sunLength=m,H.directionalLength=M,H.pointLength=_,H.spotLength=I,H.rectAreaLength=N,H.hemiLength=C,H.numSunShadows=y,H.numDirectionalShadows=c,H.numPointShadows=P,H.numSpotShadows=S,H.numSpotMaps=x,H.numLightProbes=E,n.version=A_++)}function h(u,p){let g=0,f=0,m=0,y=0,R=0,M=0,_=p.matrixWorldInverse;for(let I=0,N=u.length;I<N;I++){let C=u[I];if(C.isSunLight){let c=n.sun[g];c.direction.setFromMatrixPosition(C.matrixWorld),c.direction.transformDirection(_),g++}else if(C.isDirectionalLight){let c=n.directional[f];c.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),c.direction.sub(s),c.direction.transformDirection(_),f++}else if(C.isSpotLight){let c=n.spot[y];c.position.setFromMatrixPosition(C.matrixWorld),c.position.applyMatrix4(_),c.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),c.direction.sub(s),c.direction.transformDirection(_),y++}else if(C.isRectAreaLight){let c=n.rectArea[R];c.position.setFromMatrixPosition(C.matrixWorld),c.position.applyMatrix4(_),a.identity(),r.copy(C.matrixWorld),r.premultiply(_),a.extractRotation(r),c.halfWidth.set(C.width*.5,0,0),c.halfHeight.set(0,C.height*.5,0),c.halfWidth.applyMatrix4(a),c.halfHeight.applyMatrix4(a),R++}else if(C.isPointLight){let c=n.point[m];c.position.setFromMatrixPosition(C.matrixWorld),c.position.applyMatrix4(_),m++}else if(C.isHemisphereLight){let c=n.hemi[M];c.direction.setFromMatrixPosition(C.matrixWorld),c.direction.transformDirection(_),M++}}}return{setup:o,setupView:h,state:n}}function op(i){let t=new C_(i),e=[],n=[],s=[];function r(g){p.camera=g,e.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):e.push(g)}function o(g){n.push(g)}function h(){t.setup(e),s.sort((g,f)=>g.priority-f.priority||g.id-f.id)}function u(g){t.setupView(e,g)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o}}function I_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new op(i),t.set(s,[o])):r>=a.length?(o=new op(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var P_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L_=`uniform sampler2D shadow_pass;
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
}`,N_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],D_=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],lp=new ln,Mo=new k,Iu=new k;function U_(i,t,e){let n=new Rs,s=new bt,r=new bt,a=new Mn,o=new Ol,h=new Bl,u={},p=e.maxTextureSize,g={[Ns]:Vn,[Vn]:Ns,[pi]:pi},f=new Ji({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new bt},radius:{value:4}},vertexShader:P_,fragmentShader:L_}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new Gn;y.setAttribute("position",new Zn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let R=new We(y,f),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tr;let _=this.type;this.render=function(P,S,x){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||P.length===0)return;this.type===Jf&&(be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tr);let A=i.getRenderTarget(),E=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(er),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);let it=_!==this.type;it&&S.traverse(function(B){B.material&&(Array.isArray(B.material)?B.material.forEach(X=>X.needsUpdate=!0):B.material.needsUpdate=!0)});for(let B=0,X=P.length;B<X;B++){let at=P[B],nt=at.shadow;if(nt===void 0){be("WebGLShadowMap:",at,"has no shadow.");continue}if(nt.autoUpdate===!1&&nt.needsUpdate===!1)continue;s.copy(nt.mapSize);let Mt=nt.getFrameExtents();s.multiply(Mt),r.copy(nt.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Mt.x),s.x=r.x*Mt.x,nt.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Mt.y),s.y=r.y*Mt.y,nt.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(nt.camera._reversedDepth=st,nt.map===null||it===!0){if(nt.map!==null&&(nt.map.depthTexture!==null&&(nt.map.depthTexture.dispose(),nt.map.depthTexture=null),nt.map.dispose()),this.type===ta){if(at.isPointLight){be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}nt.map=new ui(s.x,s.y,{format:Ds,type:Bi,minFilter:ei,magFilter:ei,generateMipmaps:!1}),nt.map.texture.name=at.name+".shadowMap",nt.map.depthTexture=new gs(s.x,s.y,Ri),nt.map.depthTexture.name=at.name+".shadowMapDepth",nt.map.depthTexture.format=ps,nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=kn,nt.map.depthTexture.magFilter=kn}else at.isPointLight?(nt.map=new So(s.x),nt.map.depthTexture=new qa(s.x,Oi)):(nt.map=new ui(s.x,s.y),nt.map.depthTexture=new gs(s.x,s.y,Oi)),nt.map.depthTexture.name=at.name+".shadowMap",nt.map.depthTexture.format=ps,this.type===tr?(nt.map.depthTexture.compareFunction=st?mu:pu,nt.map.depthTexture.minFilter=ei,nt.map.depthTexture.magFilter=ei):(nt.map.depthTexture.compareFunction=null,nt.map.depthTexture.minFilter=kn,nt.map.depthTexture.magFilter=kn);nt.camera.updateProjectionMatrix()}nt.map.isWebGLCubeRenderTarget!==!0&&(nt.map.width!==s.x||nt.map.height!==s.y)&&nt.map.setSize(s.x,s.y);let rt=nt.map.isWebGLCubeRenderTarget?6:nt.getViewportCount();at.isPointLight!==!0&&nt.updateMatrices(at,x);let mt=(nt.camera.layers.mask&4294967294)!==0?nt.camera.layers:x.layers;for(let Qt=0;Qt<rt;Qt++){let ae=nt.getCamera(Qt);if(at.isPointLight){let lt=nt.camera,Vt=nt.matrix,Ft=at.distance||lt.far;Ft!==lt.far&&(lt.far=Ft,lt.updateProjectionMatrix()),Mo.setFromMatrixPosition(at.matrixWorld),lt.position.copy(Mo),Iu.copy(lt.position),Iu.add(N_[Qt]),lt.up.copy(D_[Qt]),lt.lookAt(Iu),lt.updateMatrixWorld(),Vt.makeTranslation(-Mo.x,-Mo.y,-Mo.z),lp.multiplyMatrices(lt.projectionMatrix,lt.matrixWorldInverse),nt._frustum.setFromProjectionMatrix(lp,lt.coordinateSystem,lt.reversedDepth)}if(nt.map.isWebGLCubeRenderTarget)i.setRenderTarget(nt.map,Qt),i.clear();else{Qt===0&&(i.setRenderTarget(nt.map),i.clear());let lt=nt.getViewport(Qt);a.set(r.x*lt.x,r.y*lt.y,r.x*lt.z,r.y*lt.w),Z.viewport(a)}n=nt.getFrustum(Qt),C(S,x,ae,at,mt,this.type)}nt.isPointLightShadow!==!0&&this.type===ta&&I(nt,x),nt.needsUpdate=!1}_=this.type,M.needsUpdate=!1,i.setRenderTarget(A,E,H)};function I(P,S){let x=t.update(R);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,m.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),P.mapPass===null?P.mapPass=new ui(s.x,s.y,{format:Ds,type:Bi}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),f.uniforms.shadow_pass.value=P.map.depthTexture,f.uniforms.resolution.value.set(P.map.width,P.map.height),f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(S,null,x,f,R,null),m.uniforms.shadow_pass.value=P.mapPass.texture,m.uniforms.resolution.value.set(P.map.width,P.map.height),m.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(S,null,x,m,R,null)}function N(P,S,x,A){let E=null,H=x.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(H!==void 0)E=H;else if(E=x.isPointLight===!0?h:o,i.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let Z=E.uuid,it=S.uuid,B=u[Z];B===void 0&&(B={},u[Z]=B);let X=B[it];X===void 0&&(X=E.clone(),B[it]=X,S.addEventListener("dispose",c)),E=X}if(E.visible=S.visible,E.wireframe=S.wireframe,A===ta?E.side=S.shadowSide!==null?S.shadowSide:S.side:E.side=S.shadowSide!==null?S.shadowSide:g[S.side],E.alphaMap=S.alphaMap,E.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,E.map=S.map,E.clipShadows=S.clipShadows,E.clippingPlanes=S.clippingPlanes,E.clipIntersection=S.clipIntersection,E.displacementMap=S.displacementMap,E.displacementScale=S.displacementScale,E.displacementBias=S.displacementBias,E.wireframeLinewidth=S.wireframeLinewidth,E.linewidth=S.linewidth,x.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let Z=i.properties.get(E);Z.light=x}return E}function C(P,S,x,A,E,H){if(P.visible===!1)return;if(P.layers.test(E)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&H===ta)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,P.matrixWorld);let B=t.update(P),X=P.material;if(Array.isArray(X)){let at=B.groups;for(let nt=0,Mt=at.length;nt<Mt;nt++){let st=at[nt],rt=X[st.materialIndex];if(rt&&rt.visible){let mt=N(P,rt,A,H);P.onBeforeShadow(i,P,S,x,B,mt,st),i.renderBufferDirect(x,null,B,mt,P,st),P.onAfterShadow(i,P,S,x,B,mt,st)}}}else if(X.visible){let at=N(P,X,A,H);P.onBeforeShadow(i,P,S,x,B,at,null),i.renderBufferDirect(x,null,B,at,P,null),P.onAfterShadow(i,P,S,x,B,at,null)}}let it=P.children;for(let B=0,X=it.length;B<X;B++)C(it[B],S,x,A,E,H)}function c(P){P.target.removeEventListener("dispose",c);for(let x in u){let A=u[x],E=P.target.uuid;E in A&&(A[E].dispose(),delete A[E])}}}function F_(i,t){function e(){let F=!1,et=new Mn,j=null,It=new Mn(0,0,0,0);return{setMask:function(vt){j!==vt&&!F&&(i.colorMask(vt,vt,vt,vt),j=vt)},setLocked:function(vt){F=vt},setClear:function(vt,Tt,re,Oe,Et){Et===!0&&(vt*=Oe,Tt*=Oe,re*=Oe),et.set(vt,Tt,re,Oe),It.equals(et)===!1&&(i.clearColor(vt,Tt,re,Oe),It.copy(et))},reset:function(){F=!1,j=null,It.set(-1,0,0,0)}}}function n(){let F=!1,et=!1,j=null,It=null,vt=null;return{setReversed:function(Tt){if(et!==Tt){let re=t.get("EXT_clip_control");Tt?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),et=Tt;let Oe=vt;vt=null,this.setClear(Oe)}},getReversed:function(){return et},setTest:function(Tt){Tt?Wt(i.DEPTH_TEST):pe(i.DEPTH_TEST)},setMask:function(Tt){j!==Tt&&!F&&(i.depthMask(Tt),j=Tt)},setFunc:function(Tt){if(et&&(Tt=Cd[Tt]),It!==Tt){switch(Tt){case vl:i.depthFunc(i.NEVER);break;case yl:i.depthFunc(i.ALWAYS);break;case Ml:i.depthFunc(i.LESS);break;case Or:i.depthFunc(i.LEQUAL);break;case bl:i.depthFunc(i.EQUAL);break;case Sl:i.depthFunc(i.GEQUAL);break;case El:i.depthFunc(i.GREATER);break;case Tl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Tt}},setLocked:function(Tt){F=Tt},setClear:function(Tt){vt!==Tt&&(vt=Tt,et&&(Tt=1-Tt),i.clearDepth(Tt))},reset:function(){F=!1,j=null,It=null,vt=null,et=!1}}}function s(){let F=!1,et=null,j=null,It=null,vt=null,Tt=null,re=null,Oe=null,Et=null;return{setTest:function(he){F||(he?Wt(i.STENCIL_TEST):pe(i.STENCIL_TEST))},setMask:function(he){et!==he&&!F&&(i.stencilMask(he),et=he)},setFunc:function(he,Pe,qt){(j!==he||It!==Pe||vt!==qt)&&(i.stencilFunc(he,Pe,qt),j=he,It=Pe,vt=qt)},setOp:function(he,Pe,qt){(Tt!==he||re!==Pe||Oe!==qt)&&(i.stencilOp(he,Pe,qt),Tt=he,re=Pe,Oe=qt)},setLocked:function(he){F=he},setClear:function(he){Et!==he&&(i.clearStencil(he),Et=he)},reset:function(){F=!1,et=null,j=null,It=null,vt=null,Tt=null,re=null,Oe=null,Et=null}}}let r=new e,a=new n,o=new s,h={},u=new WeakMap,p={},g={},f={},m=new WeakMap,y=[],R=null,M=!1,_=null,I=null,N=null,C=null,c=null,P=null,S=null,x=new Se(0,0,0),A=0,E=!1,H=null,Z=null,it=null,B=null,X=null,at=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),nt=!1,Mt=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(st)[1]),nt=Mt>=1):st.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),nt=Mt>=2);let rt=null,mt={},Qt=i.getParameter(i.SCISSOR_BOX),ae=i.getParameter(i.VIEWPORT),lt=new Mn().fromArray(Qt),Vt=new Mn().fromArray(ae);function Ft(F,et,j,It){let vt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(F,Tt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<j;re++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(et,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(et+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return Tt}let fe={};fe[i.TEXTURE_2D]=Ft(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=Ft(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=Ft(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=Ft(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Wt(i.DEPTH_TEST),a.setFunc(Or),Gt(!1),xt(Zh),Wt(i.CULL_FACE),zt(er);function Wt(F){p[F]!==!0&&(i.enable(F),p[F]=!0)}function pe(F){p[F]!==!1&&(i.disable(F),p[F]=!1)}function dn(F,et){return f[F]!==et?(i.bindFramebuffer(F,et),f[F]=et,F===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=et),F===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=et),!0):!1}function ge(F,et){let j=y,It=!1;if(F){j=m.get(et),j===void 0&&(j=[],m.set(et,j));let vt=F.textures;if(j.length!==vt.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,re=vt.length;Tt<re;Tt++)j[Tt]=i.COLOR_ATTACHMENT0+Tt;j.length=vt.length,It=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,It=!0);It&&i.drawBuffers(j)}function Ge(F){return R!==F?(i.useProgram(F),R=F,!0):!1}let Xe={[nr]:i.FUNC_ADD,[Qf]:i.FUNC_SUBTRACT,[jf]:i.FUNC_REVERSE_SUBTRACT};Xe[td]=i.MIN,Xe[ed]=i.MAX;let gt={[nd]:i.ZERO,[id]:i.ONE,[sd]:i.SRC_COLOR,[jh]:i.SRC_ALPHA,[hd]:i.SRC_ALPHA_SATURATE,[ld]:i.DST_COLOR,[ad]:i.DST_ALPHA,[rd]:i.ONE_MINUS_SRC_COLOR,[tu]:i.ONE_MINUS_SRC_ALPHA,[cd]:i.ONE_MINUS_DST_COLOR,[od]:i.ONE_MINUS_DST_ALPHA,[ud]:i.CONSTANT_COLOR,[fd]:i.ONE_MINUS_CONSTANT_COLOR,[dd]:i.CONSTANT_ALPHA,[pd]:i.ONE_MINUS_CONSTANT_ALPHA};function zt(F,et,j,It,vt,Tt,re,Oe,Et,he){if(F===er){M===!0&&(pe(i.BLEND),M=!1);return}if(M===!1&&(Wt(i.BLEND),M=!0),F!==Kf){if(F!==_||he!==E){if((I!==nr||c!==nr)&&(i.blendEquation(i.FUNC_ADD),I=nr,c=nr),he)switch(F){case ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFunc(i.ONE,i.ONE);break;case Kh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Qh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Me("WebGLState: Invalid blending: ",F);break}else switch(F){case ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Kh:Me("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qh:Me("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Me("WebGLState: Invalid blending: ",F);break}N=null,C=null,P=null,S=null,x.set(0,0,0),A=0,_=F,E=he}return}vt=vt||et,Tt=Tt||j,re=re||It,(et!==I||vt!==c)&&(i.blendEquationSeparate(Xe[et],Xe[vt]),I=et,c=vt),(j!==N||It!==C||Tt!==P||re!==S)&&(i.blendFuncSeparate(gt[j],gt[It],gt[Tt],gt[re]),N=j,C=It,P=Tt,S=re),(Oe.equals(x)===!1||Et!==A)&&(i.blendColor(Oe.r,Oe.g,Oe.b,Et),x.copy(Oe),A=Et),_=F,E=!1}function Ct(F,et){F.side===pi?pe(i.CULL_FACE):Wt(i.CULL_FACE);let j=F.side===Vn;et&&(j=!j),Gt(j),F.blending===ea&&F.transparent===!1?zt(er):zt(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let It=F.stencilWrite;o.setTest(It),It&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Wt(i.SAMPLE_ALPHA_TO_COVERAGE):pe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Gt(F){H!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),H=F)}function xt(F){F!==$f?(Wt(i.CULL_FACE),F!==Z&&(F===Zh?i.cullFace(i.BACK):F===Zf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pe(i.CULL_FACE),Z=F}function ot(F){F!==it&&(nt&&i.lineWidth(F),it=F)}function Ut(F,et,j){F?(Wt(i.POLYGON_OFFSET_FILL),(B!==et||X!==j)&&(B=et,X=j,a.getReversed()&&(et=-et,j=-j),i.polygonOffset(et,j))):pe(i.POLYGON_OFFSET_FILL)}function Ie(F){F?Wt(i.SCISSOR_TEST):pe(i.SCISSOR_TEST)}function ze(F){F===void 0&&(F=i.TEXTURE0+at-1),rt!==F&&(i.activeTexture(F),rt=F)}function we(F,et,j){j===void 0&&(rt===null?j=i.TEXTURE0+at-1:j=rt);let It=mt[j];It===void 0&&(It={type:void 0,texture:void 0},mt[j]=It),(It.type!==F||It.texture!==et)&&(rt!==j&&(i.activeTexture(j),rt=j),i.bindTexture(F,et||fe[F]),It.type=F,It.texture=et)}function G(){let F=mt[rt];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Tn(){try{i.compressedTexImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function ke(){try{i.compressedTexImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function un(){try{i.texSubImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function kt(){try{i.texSubImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function mn(){try{i.compressedTexSubImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function ce(){try{i.compressedTexSubImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function ye(){try{i.texStorage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function D(){try{i.texStorage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){Me("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){Me("WebGLState:",F)}}function St(F){return g[F]!==void 0?g[F]:i.getParameter(F)}function dt(F,et){g[F]!==et&&(i.pixelStorei(F,et),g[F]=et)}function Nt(F){lt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),lt.copy(F))}function Ot(F){Vt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Vt.copy(F))}function ct(F,et){let j=u.get(et);j===void 0&&(j=new WeakMap,u.set(et,j));let It=j.get(F);It===void 0&&(It=i.getUniformBlockIndex(et,F.name),i.uniformBlockBinding(et,It,It),j.set(F,It))}function ut(F,et,j){let vt=u.get(et).get(F);h[vt]!==j&&(i.bindBufferBase(i.UNIFORM_BUFFER,vt,j),h[vt]=j)}function _t(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},g={},rt=null,mt={},f={},h={},m=new WeakMap,y=[],R=null,M=!1,_=null,I=null,N=null,C=null,c=null,P=null,S=null,x=new Se(0,0,0),A=0,E=!1,H=null,Z=null,it=null,B=null,X=null,lt.set(0,0,i.canvas.width,i.canvas.height),Vt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Wt,disable:pe,bindFramebuffer:dn,drawBuffers:ge,useProgram:Ge,setBlending:zt,setMaterial:Ct,setFlipSided:Gt,setCullFace:xt,setLineWidth:ot,setPolygonOffset:Ut,setScissorTest:Ie,activeTexture:ze,bindTexture:we,unbindTexture:G,compressedTexImage2D:Tn,compressedTexImage3D:ke,texImage2D:T,texImage3D:J,pixelStorei:dt,getParameter:St,updateUBOMapping:ct,uniformBlockBinding:ut,texStorage2D:ye,texStorage3D:D,texSubImage2D:un,texSubImage3D:kt,compressedTexSubImage2D:mn,compressedTexSubImage3D:ce,scissor:Nt,viewport:Ot,reset:_t}}function O_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new bt,p=new WeakMap,g=new Set,f,m=new WeakMap,y=new Set,R=new FinalizationRegistry(D=>y.delete(D)),M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,T){return M?new OffscreenCanvas(D,T):Da("canvas")}function I(D,T,J){let St=1,dt=ye(D);if((dt.width>J||dt.height>J)&&(St=J/Math.max(dt.width,dt.height)),St<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let Nt=Math.floor(St*dt.width),Ot=Math.floor(St*dt.height);f===void 0&&(f=_(Nt,Ot));let ct=T?_(Nt,Ot):f;return ct.width=Nt,ct.height=Ot,ct.getContext("2d").drawImage(D,0,0,Nt,Ot),be("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+Nt+"x"+Ot+")."),ct}else return"data"in D&&be("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),D;return D}function N(D){return D.generateMipmaps}function C(D){i.generateMipmap(D)}function c(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(D,T,J,St,dt,Nt=!1){if(D!==null){if(i[D]!==void 0)return i[D];be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Ot;St&&(Ot=t.get("EXT_texture_norm16"),Ot||be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ct=T;if(T===i.RED&&(J===i.FLOAT&&(ct=i.R32F),J===i.HALF_FLOAT&&(ct=i.R16F),J===i.UNSIGNED_BYTE&&(ct=i.R8),J===i.UNSIGNED_SHORT&&Ot&&(ct=Ot.R16_EXT),J===i.SHORT&&Ot&&(ct=Ot.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.R8UI),J===i.UNSIGNED_SHORT&&(ct=i.R16UI),J===i.UNSIGNED_INT&&(ct=i.R32UI),J===i.BYTE&&(ct=i.R8I),J===i.SHORT&&(ct=i.R16I),J===i.INT&&(ct=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ct=i.RG32F),J===i.HALF_FLOAT&&(ct=i.RG16F),J===i.UNSIGNED_BYTE&&(ct=i.RG8),J===i.UNSIGNED_SHORT&&Ot&&(ct=Ot.RG16_EXT),J===i.SHORT&&Ot&&(ct=Ot.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RG8UI),J===i.UNSIGNED_SHORT&&(ct=i.RG16UI),J===i.UNSIGNED_INT&&(ct=i.RG32UI),J===i.BYTE&&(ct=i.RG8I),J===i.SHORT&&(ct=i.RG16I),J===i.INT&&(ct=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGB16UI),J===i.UNSIGNED_INT&&(ct=i.RGB32UI),J===i.BYTE&&(ct=i.RGB8I),J===i.SHORT&&(ct=i.RGB16I),J===i.INT&&(ct=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ct=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ct=i.RGBA16UI),J===i.UNSIGNED_INT&&(ct=i.RGBA32UI),J===i.BYTE&&(ct=i.RGBA8I),J===i.SHORT&&(ct=i.RGBA16I),J===i.INT&&(ct=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Ot&&(ct=Ot.RGB16_EXT),J===i.SHORT&&Ot&&(ct=Ot.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ct=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ct=i.R11F_G11F_B10F)),T===i.RGBA){let ut=Nt?Na:Qe.getTransfer(dt);J===i.FLOAT&&(ct=i.RGBA32F),J===i.HALF_FLOAT&&(ct=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ct=ut===hn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Ot&&(ct=Ot.RGBA16_EXT),J===i.SHORT&&Ot&&(ct=Ot.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ct=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ct=i.RGB5_A1)}return(ct===i.R16F||ct===i.R32F||ct===i.RG16F||ct===i.RG32F||ct===i.RGBA16F||ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ct}function S(D,T){let J;return D?T===null||T===Oi||T===sr?J=i.DEPTH24_STENCIL8:T===Ri?J=i.DEPTH32F_STENCIL8:T===ia&&(J=i.DEPTH24_STENCIL8,be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Oi||T===sr?J=i.DEPTH_COMPONENT24:T===Ri?J=i.DEPTH_COMPONENT32F:T===ia&&(J=i.DEPTH_COMPONENT16),J}function x(D,T){return N(D)===!0||D.isFramebufferTexture&&D.minFilter!==kn&&D.minFilter!==ei?Math.log2(Math.max(T.width,T.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?T.mipmaps.length:1}function A(D){let T=new WeakRef(D);n.get(D).__ref=T,y.add(T),R.register(D,T,T)}function E(D){let T=n.get(D).__ref;T!==void 0&&(y.delete(T),R.unregister(T))}function H(D){it(D.target)}function Z(D){B(D.target)}function it(D){D.removeEventListener("dispose",H),E(D),at(D),D.isVideoTexture&&p.delete(D),D.isHTMLTexture&&g.delete(D)}function B(D){D.removeEventListener("dispose",Z),E(D),Mt(D)}function X(){for(let D of y){let T=D.deref();T!==void 0&&(T.isRenderTarget===!0?B(T):it(T))}y.clear(),g.clear()}function at(D){let T=n.get(D);if(T.__webglInit===void 0)return;let J=D.source,St=m.get(J);if(St){let dt=St[T.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&nt(D),Object.keys(St).length===0&&m.delete(J)}n.remove(D)}function nt(D){let T=n.get(D);i.deleteTexture(T.__webglTexture);let J=D.source,St=m.get(J);delete St[T.__cacheKey],a.memory.textures--}function Mt(D){let T=n.get(D);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=D.depthTexture;if(J&&J.renderTarget===D&&it(J),D.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(T.__webglFramebuffer[dt]))for(let Nt=0;Nt<T.__webglFramebuffer[dt].length;Nt++)i.deleteFramebuffer(T.__webglFramebuffer[dt][Nt]);else i.deleteFramebuffer(T.__webglFramebuffer[dt]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[dt])}else{if(Array.isArray(T.__webglFramebuffer))for(let dt=0;dt<T.__webglFramebuffer.length;dt++)i.deleteFramebuffer(T.__webglFramebuffer[dt]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let dt=0;dt<T.__webglColorRenderbuffer.length;dt++)T.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[dt]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=D.textures;for(let dt=0,Nt=St.length;dt<Nt;dt++){let Ot=n.get(St[dt]);Ot.__webglTexture&&(i.deleteTexture(Ot.__webglTexture),a.memory.textures--),n.remove(St[dt])}n.remove(D)}let st=0;function rt(){st=0}function mt(){return st}function Qt(D){st=D}function ae(){let D=st;return D>=s.maxTextures&&be("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,D}function lt(D){let T=[];return T.push(D.wrapS),T.push(D.wrapT),T.push(D.wrapR||0),T.push(D.magFilter),T.push(D.minFilter),T.push(D.anisotropy),T.push(D.internalFormat),T.push(D.format),T.push(D.type),T.push(D.generateMipmaps),T.push(D.mipmapsAutoUpdate),T.push(D.premultiplyAlpha),T.push(D.flipY),T.push(D.unpackAlignment),T.push(D.colorSpace),T.join()}function Vt(D,T){let J=n.get(D);if(D.isVideoTexture&&mn(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&J.__version!==D.version){let St=D.image;if(St===null)be("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(J,D,T);return}}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function Ft(D,T){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Ct(J,D,T);return}else D.isExternalTexture&&(J.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function fe(D,T){let J=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&J.__version!==D.version){Ct(J,D,T);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Wt(D,T){let J=n.get(D);if(D.version>0&&J.__version!==D.version){Gt(J,D,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let pe={[Br]:i.REPEAT,[Xi]:i.CLAMP_TO_EDGE,[wl]:i.MIRRORED_REPEAT},dn={[kn]:i.NEAREST,[xd]:i.NEAREST_MIPMAP_NEAREST,[fo]:i.NEAREST_MIPMAP_LINEAR,[ei]:i.LINEAR,[tc]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},ge={[Md]:i.NEVER,[gu]:i.ALWAYS,[bd]:i.LESS,[pu]:i.LEQUAL,[Sd]:i.EQUAL,[mu]:i.GEQUAL,[Ed]:i.GREATER,[Td]:i.NOTEQUAL};function Ge(D,T){if(T.type===Ri&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===ei||T.magFilter===tc||T.magFilter===fo||T.magFilter===xs||T.minFilter===ei||T.minFilter===tc||T.minFilter===fo||T.minFilter===xs)&&be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(D,i.TEXTURE_WRAP_S,pe[T.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,pe[T.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,pe[T.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,dn[T.magFilter]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,dn[T.minFilter]),T.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===kn||T.minFilter!==fo&&T.minFilter!==xs||T.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Xe(D,T){let J=!1;D.__webglInit===void 0&&(D.__webglInit=!0,T.addEventListener("dispose",H),A(T));let St=T.source,dt=m.get(St);dt===void 0&&(dt={},m.set(St,dt));let Nt=lt(T);if(Nt!==D.__cacheKey){dt[Nt]===void 0&&(dt[Nt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),dt[Nt].usedTimes++;let Ot=dt[D.__cacheKey];Ot!==void 0&&(dt[D.__cacheKey].usedTimes--,Ot.usedTimes===0&&nt(T)),D.__cacheKey=Nt,D.__webglTexture=dt[Nt].texture}return J}function gt(D,T,J){return Math.floor(Math.floor(D/J)/T)}function zt(D,T,J,St){let Nt=D.updateRanges;if(Nt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,St,T.data);else{Nt.sort((F,et)=>F.start-et.start);let Ot=0;for(let F=1;F<Nt.length;F++){let et=Nt[Ot],j=Nt[F],It=et.start+et.count,vt=gt(j.start,T.width,4),Tt=gt(et.start,T.width,4);j.start<=It+1&&vt===Tt&&gt(j.start+j.count-1,T.width,4)===vt?et.count=Math.max(et.count,j.start+j.count-et.start):(++Ot,Nt[Ot]=j)}Nt.length=Ot+1;let ct=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),_t=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,et=Nt.length;F<et;F++){let j=Nt[F],It=Math.floor(j.start/4),vt=Math.ceil(j.count/4),Tt=It%T.width,re=Math.floor(It/T.width),Oe=vt,Et=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Tt),e.pixelStorei(i.UNPACK_SKIP_ROWS,re),e.texSubImage2D(i.TEXTURE_2D,0,Tt,re,Oe,Et,J,St,T.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t)}}function Ct(D,T,J){let St=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=i.TEXTURE_3D);let dt=Xe(D,T),Nt=T.source;e.bindTexture(St,D.__webglTexture,i.TEXTURE0+J);let Ot=n.get(Nt);if(Nt.version!==Ot.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Et=Qe.getPrimaries(Qe.workingColorSpace),he=T.colorSpace===vs?null:Qe.getPrimaries(T.colorSpace),Pe=T.colorSpace===vs||Et===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let ut=I(T.image,!1,s.maxTextureSize);ut=ce(T,ut);let _t=r.convert(T.format,T.colorSpace),F=r.convert(T.type),et=P(T.internalFormat,_t,F,T.normalized,T.colorSpace,T.isVideoTexture);Ge(St,T);let j,It=T.mipmaps,vt=T.isVideoTexture!==!0,Tt=Ot.__version===void 0||dt===!0,re=Nt.dataReady,Oe=x(T,ut);if(T.isDepthTexture)et=S(T.format===_s,T.type),Tt&&(vt?e.texStorage2D(i.TEXTURE_2D,1,et,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,et,ut.width,ut.height,0,_t,F,null));else if(T.isDataTexture)if(It.length>0){vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Oe,et,It[0].width,It[0].height);for(let Et=0,he=It.length;Et<he;Et++)j=It[Et],vt?re&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,j.width,j.height,_t,F,j.data):e.texImage2D(i.TEXTURE_2D,Et,et,j.width,j.height,0,_t,F,j.data);T.generateMipmaps=!1}else vt?(Tt&&e.texStorage2D(i.TEXTURE_2D,Oe,et,ut.width,ut.height),re&&zt(T,ut,_t,F)):e.texImage2D(i.TEXTURE_2D,0,et,ut.width,ut.height,0,_t,F,ut.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){vt&&Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,et,It[0].width,It[0].height,ut.depth);for(let Et=0,he=It.length;Et<he;Et++)if(j=It[Et],T.format!==zi)if(_t!==null)if(vt){if(re)if(T.layerUpdates.size>0){let Pe=Su(j.width,j.height,T.format,T.type);for(let qt of T.layerUpdates){let nn=j.data.subarray(qt*Pe/j.data.BYTES_PER_ELEMENT,(qt+1)*Pe/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,qt,j.width,j.height,1,_t,nn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,j.width,j.height,ut.depth,_t,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Et,et,j.width,j.height,ut.depth,0,j.data,0,0);else be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else vt?re&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Et,0,0,0,j.width,j.height,ut.depth,_t,F,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Et,et,j.width,j.height,ut.depth,0,_t,F,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{vt&&Tt&&e.texStorage2D(i.TEXTURE_2D,Oe,et,It[0].width,It[0].height);for(let Et=0,he=It.length;Et<he;Et++)j=It[Et],T.format!==zi?_t!==null?vt?re&&e.compressedTexSubImage2D(i.TEXTURE_2D,Et,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(i.TEXTURE_2D,Et,et,j.width,j.height,0,j.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):vt?re&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,j.width,j.height,_t,F,j.data):e.texImage2D(i.TEXTURE_2D,Et,et,j.width,j.height,0,_t,F,j.data)}else if(T.isDataArrayTexture)if(vt){if(Tt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,et,ut.width,ut.height,ut.depth),re)if(T.layerUpdates.size>0){let Et=Su(ut.width,ut.height,T.format,T.type);for(let he of T.layerUpdates){let Pe=ut.data.subarray(he*Et/ut.data.BYTES_PER_ELEMENT,(he+1)*Et/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,he,ut.width,ut.height,1,_t,F,Pe)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,_t,F,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,et,ut.width,ut.height,ut.depth,0,_t,F,ut.data);else if(T.isData3DTexture)vt?(Tt&&e.texStorage3D(i.TEXTURE_3D,Oe,et,ut.width,ut.height,ut.depth),re&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,_t,F,ut.data)):e.texImage3D(i.TEXTURE_3D,0,et,ut.width,ut.height,ut.depth,0,_t,F,ut.data);else if(T.isFramebufferTexture){if(Tt)if(vt)e.texStorage2D(i.TEXTURE_2D,Oe,et,ut.width,ut.height);else{let Et=ut.width,he=ut.height;for(let Pe=0;Pe<Oe;Pe++)e.texImage2D(i.TEXTURE_2D,Pe,et,Et,he,0,_t,F,null),Et>>=1,he>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Et=i.canvas;if(Et.hasAttribute("layoutsubtree")||Et.setAttribute("layoutsubtree","true"),ut.parentNode!==Et){Et.appendChild(ut),g.add(T),Et.onpaint=he=>{let Pe=he.changedElements;for(let qt of g)Pe.includes(qt.image)&&(qt.needsUpdate=!0)},Et.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let Pe=i.RGBA,qt=i.RGBA,nn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Pe,qt,nn,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(vt&&Tt){let Et=ye(It[0]);e.texStorage2D(i.TEXTURE_2D,Oe,et,Et.width,Et.height)}for(let Et=0,he=It.length;Et<he;Et++)j=It[Et],vt?re&&e.texSubImage2D(i.TEXTURE_2D,Et,0,0,_t,F,j):e.texImage2D(i.TEXTURE_2D,Et,et,_t,F,j);T.generateMipmaps=!1}else if(vt){if(Tt){let Et=ye(ut);e.texStorage2D(i.TEXTURE_2D,Oe,et,Et.width,Et.height)}re&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,F,ut)}else e.texImage2D(i.TEXTURE_2D,0,et,_t,F,ut);N(T)&&T.mipmapsAutoUpdate===!0&&C(St),Ot.__version=Nt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function Gt(D,T,J){if(T.image.length!==6)return;let St=Xe(D,T),dt=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+J);let Nt=n.get(dt);if(dt.version!==Nt.__version||St===!0){e.activeTexture(i.TEXTURE0+J);let Ot=Qe.getPrimaries(Qe.workingColorSpace),ct=T.colorSpace===vs?null:Qe.getPrimaries(T.colorSpace),ut=T.colorSpace===vs||Ot===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let _t=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,et=[];for(let qt=0;qt<6;qt++)!_t&&!F?et[qt]=I(T.image[qt],!0,s.maxCubemapSize):et[qt]=F?T.image[qt].image:T.image[qt],et[qt]=ce(T,et[qt]);let j=et[0],It=r.convert(T.format,T.colorSpace),vt=r.convert(T.type),Tt=P(T.internalFormat,It,vt,T.normalized,T.colorSpace),re=T.isVideoTexture!==!0,Oe=Nt.__version===void 0||St===!0,Et=dt.dataReady,he=x(T,j);Ge(i.TEXTURE_CUBE_MAP,T);let Pe;if(T.isDepthTexture){if(Tt=S(T.format===_s,T.type),Oe)if(re)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Tt,j.width,j.height);else for(let qt=0;qt<6;qt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Tt,j.width,j.height,0,It,vt,null)}else if(_t){re&&Oe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Tt,j.width,j.height);for(let qt=0;qt<6;qt++){Pe=et[qt].mipmaps;for(let nn=0;nn<Pe.length;nn++){let Cn=Pe[nn];T.format!==zi?It!==null?re?Et&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn,0,0,Cn.width,Cn.height,It,Cn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn,Tt,Cn.width,Cn.height,0,Cn.data):be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn,0,0,Cn.width,Cn.height,It,vt,Cn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn,Tt,Cn.width,Cn.height,0,It,vt,Cn.data)}}}else{if(Pe=T.mipmaps,re&&Oe){Pe.length>0&&he++;let qt=ye(et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,he,Tt,qt.width,qt.height)}for(let qt=0;qt<6;qt++)if(F){re?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,et[qt].width,et[qt].height,It,vt,et[qt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Tt,et[qt].width,et[qt].height,0,It,vt,et[qt].data);for(let nn=0;nn<Pe.length;nn++){let ki=Pe[nn].image[qt].image;re?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn+1,0,0,ki.width,ki.height,It,vt,ki.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn+1,Tt,ki.width,ki.height,0,It,vt,ki.data)}}else{re?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,0,0,It,vt,et[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,0,Tt,It,vt,et[qt]);for(let nn=0;nn<Pe.length;nn++){let Cn=Pe[nn];re?Et&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn+1,0,0,It,vt,Cn.image[qt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+qt,nn+1,Tt,It,vt,Cn.image[qt])}}}N(T)&&T.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),Nt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}D.__version=T.version}function xt(D,T,J,St,dt,Nt){let Ot=r.convert(J.format,J.colorSpace),ct=r.convert(J.type),ut=P(J.internalFormat,Ot,ct,J.normalized,J.colorSpace),_t=n.get(T),F=n.get(J);if(F.__renderTarget=T,!_t.__hasExternalTextures){let et=Math.max(1,T.width>>Nt),j=Math.max(1,T.height>>Nt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,Nt,ut,et,j,T.depth,0,Ot,ct,null):e.texImage2D(dt,Nt,ut,et,j,0,Ot,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,dt,F.__webglTexture,0,un(T)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,dt,F.__webglTexture,Nt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(D,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,D),T.depthBuffer){let St=T.depthTexture,dt=St&&St.isDepthTexture?St.type:null,Nt=S(T.stencilBuffer,dt),Ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;kt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,un(T),Nt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,un(T),Nt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,D)}else{let St=T.textures;for(let dt=0;dt<St.length;dt++){let Nt=St[dt],Ot=r.convert(Nt.format,Nt.colorSpace),ct=r.convert(Nt.type),ut=P(Nt.internalFormat,Ot,ct,Nt.normalized,Nt.colorSpace);kt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,un(T),ut,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,un(T),ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(D,T,J){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(T.depthTexture);dt.__renderTarget=T;let Nt=St?T.depthTexture.image[0]:T.depthTexture.image;(!dt.__webglTexture||Nt.width!==T.width||Nt.height!==T.height)&&(Nt.width=T.width,Nt.height=T.height,T.depthTexture.needsUpdate=!0),St?Wt(T.depthTexture,0):Vt(T.depthTexture,0);let Ot=dt.__webglTexture,ct=un(T),ut=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,_t=T.depthTexture.format===_s?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===ps)kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ut,Ot,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ut,Ot,0);else if(T.depthTexture.format===_s)kt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,_t,ut,Ot,0,ct):i.framebufferTexture2D(i.FRAMEBUFFER,_t,ut,Ot,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ie(D){let T=n.get(D),J=D.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==D.depthTexture){let St=D.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let dt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",dt)};St.addEventListener("dispose",dt),T.__depthDisposeCallback=dt}T.__boundDepthTexture=St}if(D.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let St=0;St<6;St++)Ut(T.__webglFramebuffer[St],D,St);else D.texture.mipmaps.length>0?Ut(T.__webglFramebuffer[0],D,0):Ut(T.__webglFramebuffer,D,0);else if(J){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=i.createRenderbuffer(),ot(T.__webglDepthbuffer[St],D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Nt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ot(T.__webglDepthbuffer,D,!1);else{let dt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Nt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Nt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,Nt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(D,T,J){let St=n.get(D);T!==void 0&&xt(St.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ie(D)}function we(D){let T=D.texture,J=n.get(D),St=n.get(T);D.addEventListener("dispose",Z),A(D);let dt=D.textures,Nt=D.isWebGLCubeRenderTarget===!0,Ot=dt.length>1;if(Ot||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=T.version,a.memory.textures++),Nt){J.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0){J.__webglFramebuffer[ct]=[];for(let ut=0;ut<T.mipmaps.length;ut++)J.__webglFramebuffer[ct][ut]=i.createFramebuffer()}else J.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ct=0;ct<T.mipmaps.length;ct++)J.__webglFramebuffer[ct]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let ct=0,ut=dt.length;ct<ut;ct++){let _t=n.get(dt[ct]);_t.__webglTexture===void 0&&(_t.__webglTexture=i.createTexture(),a.memory.textures++)}if(D.samples>0&&kt(D)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ct=0;ct<dt.length;ct++){let ut=dt[ct];J.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ct]);let _t=r.convert(ut.format,ut.colorSpace),F=r.convert(ut.type),et=P(ut.internalFormat,_t,F,ut.normalized,ut.colorSpace,D.isXRRenderTarget===!0),j=un(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,et,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,J.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),ot(J.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Nt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),Ge(i.TEXTURE_CUBE_MAP,T);for(let ct=0;ct<6;ct++)if(T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(J.__webglFramebuffer[ct][ut],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,ut);else xt(J.__webglFramebuffer[ct],D,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);N(T)?C(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Ot){for(let ct=0,ut=dt.length;ct<ut;ct++){let _t=dt[ct],F=n.get(_t),et=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(et=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,F.__webglTexture),Ge(et,_t),xt(J.__webglFramebuffer,D,_t,i.COLOR_ATTACHMENT0+ct,et,0),N(_t)&&C(et)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ct=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,St.__webglTexture),Ge(ct,T),T.mipmaps.length>0)for(let ut=0;ut<T.mipmaps.length;ut++)xt(J.__webglFramebuffer[ut],D,T,i.COLOR_ATTACHMENT0,ct,ut);else xt(J.__webglFramebuffer,D,T,i.COLOR_ATTACHMENT0,ct,0);N(T)?C(ct):T.mipmaps.length>0&&i.texParameteri(ct,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Ie(D)}function G(D){let T=D.textures;for(let J=0,St=T.length;J<St;J++){let dt=T[J];if(N(dt)&&dt.mipmapsAutoUpdate===!0){let Nt=c(D),Ot=n.get(dt).__webglTexture;e.bindTexture(Nt,Ot),C(Nt),e.unbindTexture()}}}let Tn=[];function ke(D){if(D.samples>0){if(kt(D)===!1){let T=D.textures,J=D.width,St=D.height,dt=i.COLOR_BUFFER_BIT,Nt=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=n.get(D),ct=T.length>1;if(ct)for(let _t=0;_t<T.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let _t=0;_t<T.length;_t++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[_t]);let F=n.get(T[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,J,St,0,0,J,St,dt,i.NEAREST),h===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+_t),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Tn.push(Nt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let _t=0;_t<T.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[_t]);let F=n.get(T[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&h){let T=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function un(D){return Math.min(s.maxSamples,D.samples)}function kt(D){let T=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function mn(D){let T=a.render.frame;p.get(D)!==T&&(p.set(D,T),D.update())}function ce(D,T){let J=D.colorSpace,St=D.format,dt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||J!==La&&J!==vs&&(Qe.getTransfer(J)===hn?(St!==zi||dt!==ri)&&be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Me("WebGLTextures: Unsupported texture color space:",J)),T}function ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(u.width=D.naturalWidth||D.width,u.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(u.width=D.displayWidth,u.height=D.displayHeight):(u.width=D.width,u.height=D.height),u}this.allocateTextureUnit=ae,this.resetTextureUnits=rt,this.getTextureUnits=mt,this.setTextureUnits=Qt,this.setTexture2D=Vt,this.setTexture2DArray=Ft,this.setTexture3D=fe,this.setTextureCube=Wt,this.rebindTextures=ze,this.setupRenderTarget=we,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=ke,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=xt,this.useMultisampledRTT=kt,this.dispose=X}function B_(i,t){function e(n,s=vs){let r,a=Qe.getTransfer(s);if(n===ri)return i.UNSIGNED_BYTE;if(n===nc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ic)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lu)return i.BYTE;if(n===cu)return i.SHORT;if(n===ia)return i.UNSIGNED_SHORT;if(n===ec)return i.INT;if(n===Oi)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===Bi)return i.HALF_FLOAT;if(n===fu)return i.ALPHA;if(n===du)return i.RGB;if(n===zi)return i.RGBA;if(n===ps)return i.DEPTH_COMPONENT;if(n===_s)return i.DEPTH_STENCIL;if(n===sc)return i.RED;if(n===rc)return i.RED_INTEGER;if(n===Ds)return i.RG;if(n===ac)return i.RG_INTEGER;if(n===oc)return i.RGBA_INTEGER;if(n===po||n===mo||n===go||n===xo)if(a===hn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===po)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===po)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===go)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===lc||n===cc||n===hc||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===lc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===cc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fc||n===dc||n===pc||n===mc||n===gc||n===_o||n===xc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fc||n===dc)return a===hn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===mc)return r.COMPRESSED_R11_EAC;if(n===gc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_o)return r.COMPRESSED_RG11_EAC;if(n===xc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_c||n===vc||n===yc||n===Mc||n===bc||n===Sc||n===Ec||n===Tc||n===wc||n===Ac||n===Rc||n===Cc||n===Ic||n===Pc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_c)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===vc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Mc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===bc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ec)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ac)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ic)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Pc)return a===hn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lc||n===Nc||n===Dc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lc)return a===hn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Dc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uc||n===Fc||n===vo||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Uc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,k_=`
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

}`,Ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xa(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ji({vertexShader:z_,fragmentShader:k_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new We(new wi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bu=class extends Yi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",h=1,u=null,p=null,g=null,f=null,m=null,y=null,R=typeof XRWebGLBinding<"u",M=new Ou,_={},I=e.getContextAttributes(),N=null,C=null,c=[],P=[],S=new bt,x=null,A=null,E=new $n;E.viewport=new Mn;let H=new $n;H.viewport=new Mn;let Z=[E,H],it=new Zl,B=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(lt){let Vt=c[lt];return Vt===void 0&&(Vt=new Vr,c[lt]=Vt),Vt.getTargetRaySpace()},this.getControllerGrip=function(lt){let Vt=c[lt];return Vt===void 0&&(Vt=new Vr,c[lt]=Vt),Vt.getGripSpace()},this.getHand=function(lt){let Vt=c[lt];return Vt===void 0&&(Vt=new Vr,c[lt]=Vt),Vt.getHandSpace()};function at(lt){let Vt=P.indexOf(lt.inputSource);if(Vt===-1)return;let Ft=c[Vt];Ft!==void 0&&(Ft.update(lt.inputSource,lt.frame,u||a),Ft.dispatchEvent({type:lt.type,data:lt.inputSource}))}function nt(){s.removeEventListener("select",at),s.removeEventListener("selectstart",at),s.removeEventListener("selectend",at),s.removeEventListener("squeeze",at),s.removeEventListener("squeezestart",at),s.removeEventListener("squeezeend",at),s.removeEventListener("end",nt),s.removeEventListener("inputsourceschange",Mt);for(let lt=0;lt<c.length;lt++){let Vt=P[lt];Vt!==null&&(P[lt]=null,c[lt].disconnect(Vt))}B=null,X=null,M.reset();for(let lt in _)delete _[lt];if(t.setRenderTarget(N),m=null,f=null,g=null,s=null,C=null,ae.stop(),n.isPresenting=!1,t.setPixelRatio(x),t.setSize(S.width,S.height,!1),A!==null){let lt=A.camera;lt.fov=A.fov,lt.zoom=A.zoom,lt.updateProjectionMatrix(),A=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(lt){r=lt,n.isPresenting===!0&&be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(lt){o=lt,n.isPresenting===!0&&be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(lt){u=lt},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return g===null&&R&&(g=new XRWebGLBinding(s,e)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(lt){if(s=lt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",at),s.addEventListener("selectstart",at),s.addEventListener("selectend",at),s.addEventListener("squeeze",at),s.addEventListener("squeezestart",at),s.addEventListener("squeezeend",at),s.addEventListener("end",nt),s.addEventListener("inputsourceschange",Mt),I.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(S),R&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ft=null,fe=null,Wt=null;I.depth&&(Wt=I.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Ft=I.stencil?_s:ps,fe=I.stencil?sr:Oi);let pe={colorFormat:e.RGBA8,depthFormat:Wt,scaleFactor:r};g=this.getBinding(),f=g.createProjectionLayer(pe),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new ui(f.textureWidth,f.textureHeight,{format:zi,type:ri,depthTexture:new gs(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,Ft),stencilBuffer:I.stencil,colorSpace:t.outputColorSpace,samples:I.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Ft={antialias:I.antialias,alpha:!0,depth:I.depth,stencil:I.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Ft),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new ui(m.framebufferWidth,m.framebufferHeight,{format:zi,type:ri,colorSpace:t.outputColorSpace,stencilBuffer:I.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(h),u=null,a=await s.requestReferenceSpace(o),ae.setContext(s),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return M.getDepthTexture()};function Mt(lt){for(let Vt=0;Vt<lt.removed.length;Vt++){let Ft=lt.removed[Vt],fe=P.indexOf(Ft);fe>=0&&(P[fe]=null,c[fe].disconnect(Ft))}for(let Vt=0;Vt<lt.added.length;Vt++){let Ft=lt.added[Vt],fe=P.indexOf(Ft);if(fe===-1){for(let pe=0;pe<c.length;pe++)if(pe>=P.length){P.push(Ft),fe=pe;break}else if(P[pe]===null){P[pe]=Ft,fe=pe;break}if(fe===-1)break}let Wt=c[fe];Wt&&Wt.connect(Ft)}}function st(lt,Vt){Vt===null?lt.matrixWorld.copy(lt.matrix):lt.matrixWorld.multiplyMatrices(Vt.matrixWorld,lt.matrix),lt.matrixWorldInverse.copy(lt.matrixWorld).invert()}this.updateCamera=function(lt){if(s===null)return;let Vt=lt.near,Ft=lt.far;M.texture!==null&&(M.depthNear>0&&(Vt=M.depthNear),M.depthFar>0&&(Ft=M.depthFar)),it.near=H.near=E.near=Vt,it.far=H.far=E.far=Ft,(B!==it.near||X!==it.far)&&(s.updateRenderState({depthNear:it.near,depthFar:it.far}),B=it.near,X=it.far),it.layers.mask=lt.layers.mask|6,E.layers.mask=it.layers.mask&-5,H.layers.mask=it.layers.mask&-3;let fe=lt.parent,Wt=it.cameras;st(it,fe);for(let pe=0;pe<Wt.length;pe++)st(Wt[pe],fe);it.projectionMatrix.copy(E.projectionMatrix),it.projectionMatrixInverse.copy(E.projectionMatrixInverse),A===null&&lt.isPerspectiveCamera&&(A={camera:lt,fov:lt.fov,zoom:lt.zoom}),rt(lt,it,fe)};function rt(lt,Vt,Ft){Ft===null?lt.matrix.copy(Vt.matrixWorld):(lt.matrix.copy(Ft.matrixWorld),lt.matrix.invert(),lt.matrix.multiply(Vt.matrixWorld)),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.updateMatrixWorld(!0),lt.projectionMatrix.copy(Vt.projectionMatrix),lt.projectionMatrixInverse.copy(Vt.projectionMatrixInverse),lt.isPerspectiveCamera&&(lt.fov=Rl*2*Math.atan(1/lt.projectionMatrix.elements[5]),lt.zoom=1)}this.getCamera=function(){return it},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(lt){h=lt,f!==null&&(f.fixedFoveation=lt),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=lt)},this.hasDepthSensing=function(){return M.texture!==null},this.getDepthSensingMesh=function(){return M.getMesh(it)},this.getCameraTexture=function(lt){return _[lt]};let mt=null;function Qt(lt,Vt){if(p=Vt.getViewerPose(u||a),y=Vt,p!==null){let Ft=p.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let fe=!1;Ft.length!==it.cameras.length&&(it.cameras.length=0,fe=!0);for(let ge=0;ge<Ft.length;ge++){let Ge=Ft[ge],Xe=null;if(m!==null)Xe=m.getViewport(Ge);else{let zt=g.getViewSubImage(f,Ge);Xe=zt.viewport,ge===0&&(t.setRenderTargetTextures(C,zt.colorTexture,zt.depthStencilTexture),t.setRenderTarget(C))}let gt=Z[ge];gt===void 0&&(gt=new $n,gt.layers.enable(ge),gt.viewport=new Mn,Z[ge]=gt),gt.matrix.fromArray(Ge.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(Ge.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),ge===0&&(it.matrix.copy(gt.matrix),it.matrix.decompose(it.position,it.quaternion,it.scale)),fe===!0&&it.cameras.push(gt)}let Wt=s.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&R){g=n.getBinding();let ge=g.getDepthInformation(Ft[0]);ge&&ge.isValid&&ge.texture&&M.init(ge,s.renderState)}if(Wt&&Wt.includes("camera-access")&&R){t.state.unbindTexture(),g=n.getBinding();for(let ge=0;ge<Ft.length;ge++){let Ge=Ft[ge].camera;if(Ge){let Xe=_[Ge];Xe||(Xe=new Xa,_[Ge]=Xe);let gt=g.getCameraImage(Ge);Xe.sourceTexture=gt}}}}for(let Ft=0;Ft<c.length;Ft++){let fe=P[Ft],Wt=c[Ft];fe!==null&&Wt!==void 0&&Wt.update(fe,Vt,u||a)}mt&&mt(lt,Vt),Vt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Vt}),y=null}let ae=new cp;ae.setAnimationLoop(Qt),this.setAnimationLoop=function(lt){mt=lt},this.dispose=function(){}}},G_=new ln,vp=new Le;vp.set(-1,0,0,0,1,0,0,0,1);function H_(i,t){function e(M,_){M.matrixAutoUpdate===!0&&M.updateMatrix(),_.value.copy(M.matrix)}function n(M,_){_.color.getRGB(M.fogColor.value,yu(i)),_.isFog?(M.fogNear.value=_.near,M.fogFar.value=_.far):_.isFogExp2&&(M.fogDensity.value=_.density)}function s(M,_,I,N,C){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(M,_):_.isMeshLambertMaterial?(r(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(M,_),g(M,_)):_.isMeshPhongMaterial?(r(M,_),p(M,_),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(M,_),f(M,_),_.isMeshPhysicalMaterial&&m(M,_,C)):_.isMeshMatcapMaterial?(r(M,_),y(M,_)):_.isMeshDepthMaterial?r(M,_):_.isMeshDistanceMaterial?(r(M,_),R(M,_)):_.isMeshNormalMaterial?r(M,_):_.isLineBasicMaterial?(a(M,_),_.isLineDashedMaterial&&o(M,_)):_.isPointsMaterial?h(M,_,I,N):_.isSpriteMaterial?u(M,_):_.isShadowMaterial?(M.color.value.copy(_.color),M.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(M,_){M.opacity.value=_.opacity,_.color&&M.diffuse.value.copy(_.color),_.emissive&&M.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(M.map.value=_.map,e(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,e(_.alphaMap,M.alphaMapTransform)),_.bumpMap&&(M.bumpMap.value=_.bumpMap,e(_.bumpMap,M.bumpMapTransform),M.bumpScale.value=_.bumpScale,_.side===Vn&&(M.bumpScale.value*=-1)),_.normalMap&&(M.normalMap.value=_.normalMap,e(_.normalMap,M.normalMapTransform),M.normalScale.value.copy(_.normalScale),_.side===Vn&&M.normalScale.value.negate()),_.displacementMap&&(M.displacementMap.value=_.displacementMap,e(_.displacementMap,M.displacementMapTransform),M.displacementScale.value=_.displacementScale,M.displacementBias.value=_.displacementBias),_.emissiveMap&&(M.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,M.emissiveMapTransform)),_.specularMap&&(M.specularMap.value=_.specularMap,e(_.specularMap,M.specularMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest);let I=t.get(_),N=I.envMap,C=I.envMapRotation;N&&(M.envMap.value=N,M.envMapRotation.value.setFromMatrix4(G_.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&M.envMapRotation.value.premultiply(vp),M.reflectivity.value=_.reflectivity,M.ior.value=_.ior,M.refractionRatio.value=_.refractionRatio),_.lightMap&&(M.lightMap.value=_.lightMap,M.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,M.lightMapTransform)),_.aoMap&&(M.aoMap.value=_.aoMap,M.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,M.aoMapTransform))}function a(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,_.map&&(M.map.value=_.map,e(_.map,M.mapTransform))}function o(M,_){M.dashSize.value=_.dashSize,M.totalSize.value=_.dashSize+_.gapSize,M.scale.value=_.scale}function h(M,_,I,N){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.size.value=_.size*I,M.scale.value=N*.5,_.map&&(M.map.value=_.map,e(_.map,M.uvTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,e(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function u(M,_){M.diffuse.value.copy(_.color),M.opacity.value=_.opacity,M.rotation.value=_.rotation,_.map&&(M.map.value=_.map,e(_.map,M.mapTransform)),_.alphaMap&&(M.alphaMap.value=_.alphaMap,e(_.alphaMap,M.alphaMapTransform)),_.alphaTest>0&&(M.alphaTest.value=_.alphaTest)}function p(M,_){M.specular.value.copy(_.specular),M.shininess.value=Math.max(_.shininess,1e-4)}function g(M,_){_.gradientMap&&(M.gradientMap.value=_.gradientMap)}function f(M,_){M.metalness.value=_.metalness,_.metalnessMap&&(M.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,M.metalnessMapTransform)),M.roughness.value=_.roughness,_.roughnessMap&&(M.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,M.roughnessMapTransform)),_.envMap&&(M.envMapIntensity.value=_.envMapIntensity)}function m(M,_,I){M.ior.value=_.ior,_.diffuseRoughness>0&&(M.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(M.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,M.diffuseRoughnessMapTransform))),_.sheen>0&&(M.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),M.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(M.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,M.sheenColorMapTransform)),_.sheenRoughnessMap&&(M.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,M.sheenRoughnessMapTransform))),_.clearcoat>0&&(M.clearcoat.value=_.clearcoat,M.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(M.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,M.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(M.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Vn&&M.clearcoatNormalScale.value.negate())),_.dispersion>0&&(M.dispersion.value=_.dispersion),_.retroreflectivity>0&&(M.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(M.iridescence.value=_.iridescence,M.iridescenceIOR.value=_.iridescenceIOR,M.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,M.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(M.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,M.iridescenceMapTransform)),_.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),_.transmission>0&&(M.transmission.value=_.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),_.transmissionMap&&(M.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,M.transmissionMapTransform)),M.thickness.value=_.thickness,_.thicknessMap&&(M.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=_.attenuationDistance,M.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(M.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(M.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=_.specularIntensity,M.specularColor.value.copy(_.specularColor),_.specularColorMap&&(M.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,M.specularColorMapTransform)),_.specularIntensityMap&&(M.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,M.specularIntensityMapTransform))}function y(M,_){_.matcap&&(M.matcap.value=_.matcap)}function R(M,_){let I=t.get(_).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function V_(i,t,e,n){let s={},r={};function a(I,N){let C=N.program;n.uniformBlockBinding(I,C,s[I.id])}function o(I,N){let C=s[I.id];C===void 0&&(y(I),C=h(I),s[I.id]=C,I.addEventListener("dispose",M));let c=N.program;n.updateUBOMapping(I,c);let P=t.render.frame;r[I.id]!==P&&(u(I),r[I.id]=P)}function h(I){let N=i.createBuffer(),C=I.__size,c=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,c),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function u(I){let N=s[I.id],C=I.uniforms,c=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let P=0,S=C.length;P<S;P++){let x=C[P];if(Array.isArray(x))for(let A=0,E=x.length;A<E;A++)p(x[A],P,A,c);else p(x,P,0,c)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(I,N,C,c){if(f(I,N,C,c)===!0){let P=I.__offset,S=I.value;if(Array.isArray(S)){let x=0;for(let A=0;A<S.length;A++){let E=S[A],H=R(E,!0);g(E,I.__data,x),x+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else g(S,I.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,I.__data)}}function g(I,N,C){typeof I=="number"||typeof I=="boolean"?N[C]=I:I.isMatrix3?(N[C]=I.elements[0],N[C+1]=I.elements[1],N[C+2]=I.elements[2],N[C+3]=0,N[C+4]=I.elements[3],N[C+5]=I.elements[4],N[C+6]=I.elements[5],N[C+7]=0,N[C+8]=I.elements[6],N[C+9]=I.elements[7],N[C+10]=I.elements[8],N[C+11]=0):ArrayBuffer.isView(I)?N.set(I.subarray(0,N.length-C),C):I.toArray(N,C)}function f(I,N,C,c){let P=I.value,S=N+"_"+C;if(Array.isArray(P)){c[S]===void 0&&(c[S]=[]);let x=c[S],A=!1;for(let E=0;E<P.length;E++)m(P[E],x,E)===!0&&(A=!0);return A}return m(P,c,S)}function m(I,N,C){if(N[C]===void 0)return typeof I=="number"||typeof I=="boolean"?N[C]=I:ArrayBuffer.isView(I)?N[C]=I.slice():N[C]=I.clone(),!0;{let c=N[C];if(typeof I=="number"||typeof I=="boolean"){if(c!==I)return N[C]=I,!0}else{if(ArrayBuffer.isView(I))return!0;if(c.equals(I)===!1)return c.copy(I),!0}}return!1}function y(I){let N=I.uniforms,C=0,c=16;for(let S=0,x=N.length;S<x;S++){let A=Array.isArray(N[S])?N[S]:[N[S]];for(let E=0,H=A.length;E<H;E++){let Z=A[E],it=Array.isArray(Z.value)?Z.value:[Z.value],B=Array.isArray(N[S])||Array.isArray(Z.value),X=C;for(let nt=0,Mt=it.length;nt<Mt;nt++){let st=it[nt],rt=R(st,B),mt=C%c,Qt=mt%rt.boundary,ae=mt+Qt;C+=Qt,ae!==0&&c-ae<rt.storage&&(C+=c-ae),nt===0&&(X=C),C+=rt.storage}let at=Z.type==="int"?Int32Array:Z.type==="uint"?Uint32Array:Float32Array;Z.__data=new at((C-X)/Float32Array.BYTES_PER_ELEMENT),Z.__offset=X}}let P=C%c;return P>0&&(C+=c-P),I.__size=C,I.__cache={},this}function R(I,N){let C={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(C.boundary=4,C.storage=4):I.isVector2?(C.boundary=8,C.storage=8):I.isVector3||I.isColor?(C.boundary=16,C.storage=12):I.isVector4?(C.boundary=16,C.storage=16):I.isMatrix3?(C.boundary=16,C.storage=48):I.isMatrix4?(C.boundary=16,C.storage=64):I.isTexture?be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(I)?(C.boundary=16,C.storage=I.byteLength):be("WebGLRenderer: Unsupported uniform value type.",I),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function M(I){let N=I.target;N.removeEventListener("dispose",M),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function _(){for(let I in s)i.deleteBuffer(s[I]);s={},r={}}return{bind:a,update:o,dispose:_}}var W_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qi=null;function q_(){return Qi===null&&(Qi=new Ha(W_,16,16,Ds,Bi),Qi.name="DFG_LUT",Qi.minFilter=ei,Qi.magFilter=ei,Qi.wrapS=Xi,Qi.wrapT=Xi,Qi.generateMipmaps=!1,Qi.needsUpdate=!0),Qi}var Gc=class{constructor(t={}){let{canvas:e=wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:u=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:f=!1,outputBufferType:m=ri}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let R=m,M=new Set([oc,ac,rc]),_=new Set([ri,Oi,ia,sr,nc,ic]),I=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[]},c=null,P=null,S=[],x=[],A=null;this.domElement=e,this.debug={checkShaderErrors:!1,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ki,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,H=!1,Z=null,it=null,B=null,X=null;this._outputColorSpace=Dn;let at=0,nt=0,Mt=null,st=-1,rt=null,mt=new Mn,Qt=new Mn,ae=null,lt=new Se(0),Vt=0,Ft=e.width,fe=e.height,Wt=1,pe=null,dn=null,ge=new Mn(0,0,Ft,fe),Ge=new Mn(0,0,Ft,fe),Xe=!1,gt=new Rs,zt=new Ll,Ct=!1,Gt=!1,xt=new ln,ot=new k,Ut=new Mn,Ie={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ze=!1;function we(){return Mt===null?Wt:1}let G=n;function Tn(w,z){return e.getContext(w,z)}let ke,un,kt,mn,ce,ye,D,T,J,St,dt,Nt,Ot,ct,ut,_t,F,et,j,It,vt,Tt,re;try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:u,powerPreference:p,failIfMajorPerformanceCaveat:g};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Pe,!1),e.addEventListener("webglcontextcreationerror",qt,!1),G===null){let z="webgl2";if(G=Tn(z,w),G===null)throw Tn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(w){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),Me("WebGLRenderer: "+w.message),w}function Oe(){ke=new nx(G),ke.init(),vt=new B_(G,ke),un=new q1(G,ke,t,vt),kt=new F_(G,ke),un.reversedDepthBuffer&&f&&kt.buffers.depth.setReversed(!0),it=G.createFramebuffer(),B=G.createFramebuffer(),X=G.createFramebuffer(),mn=new rx(G),ce=new b_,ye=new O_(G,ke,kt,ce,un,vt,mn),D=new ex(E),T=new o0(G),Tt=new V1(G,T),J=new ix(G,T,mn,Tt),St=new ox(G,J,T,Tt,mn),et=new ax(G,un,ye),ut=new X1(ce),dt=new M_(E,D,ke,un,Tt,ut),Nt=new H_(E,ce),Ot=new E_,ct=new I_(ke),F=new H1(E,D,kt,St,y,h),_t=new U_(E,St,un),re=new V_(G,mn,un,kt),j=new W1(G,ke,mn),It=new sx(G,ke,mn),mn.programs=dt.programs,E.capabilities=un,E.extensions=ke,E.properties=ce,E.renderLists=Ot,E.shadowMap=_t,E.state=kt,E.info=mn}R!==ri&&(A=new cx(R,e.width,e.height,o,s,r));let Et=new Bu(E,G);this.xr=Et,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=ke.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=ke.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Wt},this.setPixelRatio=function(w){w!==void 0&&(Wt=w,this.setSize(Ft,fe,!1))},this.getSize=function(w){return w.set(Ft,fe)},this.setSize=function(w,z,tt=!0){if(Et.isPresenting){be("WebGLRenderer: Can't change size while VR device is presenting.");return}Ft=w,fe=z,e.width=Math.floor(w*Wt),e.height=Math.floor(z*Wt),tt===!0&&(e.style.width=w+"px",e.style.height=z+"px"),A!==null&&A.setSize(e.width,e.height),this.setViewport(0,0,w,z)},this.getDrawingBufferSize=function(w){return w.set(Ft*Wt,fe*Wt).floor()},this.setDrawingBufferSize=function(w,z,tt){Ft=w,fe=z,Wt=tt,e.width=Math.floor(w*tt),e.height=Math.floor(z*tt),this.setViewport(0,0,w,z)},this.setEffects=function(w){if(R===ri){Me("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let z=0;z<w.length;z++)if(w[z].isOutputPass===!0){be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(mt)},this.getViewport=function(w){return w.copy(ge)},this.setViewport=function(w,z,tt,W){w.isVector4?ge.set(w.x,w.y,w.z,w.w):ge.set(w,z,tt,W),kt.viewport(mt.copy(ge).multiplyScalar(we()).round())},this.getScissor=function(w){return w.copy(Ge)},this.setScissor=function(w,z,tt,W){w.isVector4?Ge.set(w.x,w.y,w.z,w.w):Ge.set(w,z,tt,W),kt.scissor(Qt.copy(Ge).multiplyScalar(we()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(w){kt.setScissorTest(Xe=w)},this.setOpaqueSort=function(w){pe=w},this.setTransparentSort=function(w){dn=w},this.getClearColor=function(w){return w.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(w=!0,z=!0,tt=!0){let W=0;if(w){let $=!1;if(Mt!==null){let Dt=Mt.texture.format;$=M.has(Dt)}if($){let Dt=Mt.texture.type,Zt=_.has(Dt),At=F.getClearColor(),Xt=F.getClearAlpha(),se=At.r,Ae=At.g,de=At.b;Zt?(I[0]=se,I[1]=Ae,I[2]=de,I[3]=Xt,G.clearBufferuiv(G.COLOR,0,I)):(N[0]=se,N[1]=Ae,N[2]=de,N[3]=Xt,G.clearBufferiv(G.COLOR,0,N))}else W|=G.COLOR_BUFFER_BIT}z&&(W|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),tt&&(W|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&G.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Z=w},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Pe,!1),e.removeEventListener("webglcontextcreationerror",qt,!1),F.dispose(),Ot.dispose(),ct.dispose(),ye.dispose(),ce.dispose(),D.dispose(),St.dispose(),J.dispose(),Tt.dispose(),re.dispose(),dt.dispose(),Et.dispose(),Et.removeEventListener("sessionstart",Ro),Et.removeEventListener("sessionend",Co),ts.stop()};function he(w){w.preventDefault(),Ua("WebGLRenderer: Context Lost."),H=!0}function Pe(){Ua("WebGLRenderer: Context Restored."),H=!1;let w=mn.autoReset,z=_t.enabled,tt=_t.autoUpdate,W=_t.needsUpdate,$=_t.type;Oe(),mn.autoReset=w,_t.enabled=z,_t.autoUpdate=tt,_t.needsUpdate=W,_t.type=$}function qt(w){Me("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function nn(w){let z=w.target;z.removeEventListener("dispose",nn),Cn(z)}function Cn(w){ki(w),ce.remove(w)}function ki(w){let z=ce.get(w).programs;z!==void 0&&(z.forEach(function(tt){dt.releaseProgram(tt)}),w.isShaderMaterial&&dt.releaseShaderCache(w))}this.renderBufferDirect=function(w,z,tt,W,$,Dt){z===null&&(z=Ie);let Zt=$.isMesh&&$.matrixWorld.determinantAffine()<0,At=Xc(w,z,tt,W,$);kt.setMaterial(W,Zt);let Xt=tt.index,se=1;if(W.wireframe===!0){if(Xt=J.getWireframeAttribute(tt),Xt===void 0)return;se=2}let Ae=tt.drawRange,de=tt.attributes.position,Rt=Ae.start*se,ve=(Ae.start+Ae.count)*se;Dt!==null&&(Rt=Math.max(Rt,Dt.start*se),ve=Math.min(ve,(Dt.start+Dt.count)*se)),Xt!==null?(Rt=Math.max(Rt,0),ve=Math.min(ve,Xt.count)):de!=null&&(Rt=Math.max(Rt,0),ve=Math.min(ve,de.count));let cn=ve-Rt;if(cn<0||cn===1/0)return;Tt.setup($,W,At,tt,Xt);let Be,Ee=j;if(Xt!==null&&(Be=T.get(Xt),Ee=It,Ee.setIndex(Be)),$.isMesh)W.wireframe===!0?(kt.setLineWidth(W.wireframeLinewidth*we()),Ee.setMode(G.LINES)):Ee.setMode(G.TRIANGLES);else if($.isLine){let je=W.linewidth;je===void 0&&(je=1),kt.setLineWidth(je*we()),$.isLineSegments?Ee.setMode(G.LINES):$.isLineLoop?Ee.setMode(G.LINE_LOOP):Ee.setMode(G.LINE_STRIP)}else $.isPoints?Ee.setMode(G.POINTS):$.isSprite&&Ee.setMode(G.TRIANGLES);if($.isBatchedMesh)if(ke.get("WEBGL_multi_draw"))Ee.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{let je=$._multiDrawStarts,ee=$._multiDrawCounts,Nn=$._multiDrawCount,De=Xt?T.get(Xt).bytesPerElement:1,mi=ce.get(W).currentProgram.getUniforms();for(let In=0;In<Nn;In++)mi.setValue(G,"_gl_DrawID",In),Ee.render(je[In]/De,ee[In])}else if($.isInstancedMesh)Ee.renderInstances(Rt,cn,$.count);else if(tt.isInstancedBufferGeometry){let je=tt._maxInstanceCount!==void 0?tt._maxInstanceCount:1/0,ee=Math.min(tt.instanceCount,je);Ee.renderInstances(Rt,cn,ee)}else Ee.render(Rt,cn)};function la(w,z,tt,W){Z!==null&&w.isNodeMaterial&&Z.setObject(W,w),Ct===!0&&ut.setState(w,tt,!1),w.transparent===!0&&w.side===pi&&w.forceSinglePass===!1?(w.side=Vn,w.needsUpdate=!0,Os(w,z,W),w.side=Ns,w.needsUpdate=!0,Os(w,z,W),w.side=pi):Os(w,z,W)}this.compile=function(w,z,tt=null){tt===null&&(tt=w),Z!==null&&Z.renderStart(w,z,tt),P=ct.get(tt),P.init(z),x.push(P),tt.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(P.pushLight($),$.castShadow&&P.pushShadow($))}),w!==tt&&w.traverseVisible(function($){$.isLight&&$.layers.test(z.layers)&&(P.pushLight($),$.castShadow&&P.pushShadow($))}),P.setupLights(),Z!==null&&Z.updateLights(P.state.lightsArray),Gt=this.localClippingEnabled,Ct=ut.init(this.clippingPlanes,Gt),Ct===!0&&ut.setGlobalState(this.clippingPlanes,z),Z!==null&&_t.render(P.state.shadowsArray,tt,z);let W=new Set;return w.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;let Dt=$.material;if(Dt)if(Array.isArray(Dt))for(let Zt=0;Zt<Dt.length;Zt++){let At=Dt[Zt];la(At,tt,z,$),W.add(At)}else la(Dt,tt,z,$),W.add(Dt)}),P=x.pop(),Z!==null&&Z.renderEnd(),W},this.compileAsync=function(w,z,tt=null){let W=this.compile(w,z,tt);return new Promise($=>{function Dt(){if(W.forEach(function(Zt){let Xt=ce.get(Zt).currentProgram;(Xt===void 0||Xt.isReady())&&W.delete(Zt)}),W.size===0){$(w);return}setTimeout(Dt,10)}ke.get("KHR_parallel_shader_compile")!==null?Dt():setTimeout(Dt,10)})};let ca=null;function Ao(w){ca&&ca(w)}function Ro(){ts.stop()}function Co(){ts.start()}let ts=new cp;ts.setAnimationLoop(Ao),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(w){ca=w,Et.setAnimationLoop(w),w===null?ts.stop():ts.start()},Et.addEventListener("sessionstart",Ro),Et.addEventListener("sessionend",Co),this.render=function(w,z){if(z!==void 0&&z.isCamera!==!0){Me("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;Z!==null&&Z.renderStart(w,z);let tt=Et.enabled===!0&&Et.isPresenting===!0,W=A!==null&&(Mt===null||tt)&&A.begin(E,Mt);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Et.enabled===!0&&Et.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Et.cameraAutoUpdate===!0&&Et.updateCamera(z),z=Et.getCamera()),w.isScene===!0&&w.onBeforeRender(E,w,z,Mt),P=ct.get(w,x.length),P.init(z),P.state.textureUnits=ye.getTextureUnits(),x.push(P),xt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?zt.setFromArrayCamera(z):gt.setFromProjectionMatrix(xt,Mi,z.reversedDepth),Gt=this.localClippingEnabled,Ct=ut.init(this.clippingPlanes,Gt),c=Ot.get(w,S.length),c.init(),S.push(c),this.info.render.frame++,Et.enabled===!0&&Et.isPresenting===!0){let Zt=E.xr.getDepthSensingMesh();Zt!==null&&ha(Zt,z,-1/0,E.sortObjects)}ha(w,z,0,E.sortObjects),c.finish(),Z!==null&&Z.updateLights(P.state.lightsArray),E.sortObjects===!0&&c.sort(pe,dn),ze=Et.enabled===!1||Et.isPresenting===!1||Et.hasDepthSensing()===!1,ze&&F.addToRenderList(c,w),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&ut.beginShadows();let $=P.state.shadowsArray;if(_t.render($,w,z),Ct===!0&&ut.endShadows(),(W&&A.hasRenderPass())===!1){let Zt=c.opaque,At=c.transmissive;if(P.setupLights(),z.isArrayCamera){let Xt=z.cameras;if(At.length>0)for(let se=0,Ae=Xt.length;se<Ae;se++){let de=Xt[se];Io(Zt,At,w,de)}ze&&F.render(w);for(let se=0,Ae=Xt.length;se<Ae;se++){let de=Xt[se];Fs(c,w,de,de.viewport)}}else At.length>0&&Io(Zt,At,w,z),ze&&F.render(w),Fs(c,w,z)}Mt!==null&&nt===0&&(ye.updateMultisampleRenderTarget(Mt),ye.updateRenderTargetMipmap(Mt)),W&&A.end(E),w.isScene===!0&&w.onAfterRender(E,w,z),Tt.resetDefaultState(),st=-1,rt=null,x.pop(),x.length>0?(P=x[x.length-1],ye.setTextureUnits(P.state.textureUnits),Ct===!0&&ut.setGlobalState(E.clippingPlanes,P.state.camera)):P=null,S.pop(),S.length>0?c=S[S.length-1]:c=null,Z!==null&&Z.renderEnd()};function ha(w,z,tt,W){if(w.visible===!1)return;if(w.layers.test(z.layers)){if(w.isGroup)tt=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(z);else if(w.isLight)P.pushLight(w),w.castShadow&&P.pushShadow(w);else if(w.isSprite){let Zt=z.isArrayCamera?zt:gt;if(!w.frustumCulled||w.intersectsFrustum(Zt)){W&&Ut.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let At=St.update(w),Xt=w.material;Xt.visible&&c.push(w,At,Xt,tt,Ut.z,null,z)}}else if(w.isMesh||w.isLine||w.isPoints){let Zt=z.isArrayCamera?zt:gt;if(!w.frustumCulled||w.intersectsFrustum(Zt)){let At=St.update(w),Xt=w.material;if(W&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Ut.copy(w.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),Ut.copy(At.boundingSphere.center)),Ut.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(Xt)){let se=At.groups;for(let Ae=0,de=se.length;Ae<de;Ae++){let Rt=se[Ae],ve=Xt[Rt.materialIndex];ve&&ve.visible&&c.push(w,At,ve,tt,Ut.z,Rt,z)}}else Xt.visible&&c.push(w,At,Xt,tt,Ut.z,null,z)}}}let Dt=w.children;for(let Zt=0,At=Dt.length;Zt<At;Zt++)ha(Dt[Zt],z,tt,W)}function Fs(w,z,tt,W){let{opaque:$,transmissive:Dt,transparent:Zt}=w;P.setupLightsView(tt),Ct===!0&&ut.setGlobalState(E.clippingPlanes,tt),W&&kt.viewport(mt.copy(W)),$.length>0&&Gi($,z,tt),Dt.length>0&&Gi(Dt,z,tt),Zt.length>0&&Gi(Zt,z,tt),kt.buffers.depth.setTest(!0),kt.buffers.depth.setMask(!0),kt.buffers.color.setMask(!0),kt.setPolygonOffset(!1)}function Io(w,z,tt,W){if((tt.isScene===!0?tt.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[W.id]===void 0){let Rt=ke.has("EXT_color_buffer_half_float")||ke.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[W.id]=new ui(1,1,{generateMipmaps:!0,type:Rt?Bi:ri,minFilter:xs,samples:Math.max(4,un.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let Dt=P.state.transmissionRenderTarget[W.id],Zt=W.viewport||mt;Dt.setSize(Zt.z*E.transmissionResolutionScale,Zt.w*E.transmissionResolutionScale);let At=E.getRenderTarget(),Xt=E.getActiveCubeFace(),se=E.getActiveMipmapLevel();E.setRenderTarget(Dt),E.getClearColor(lt),Vt=E.getClearAlpha(),Vt<1&&E.setClearColor(16777215,.5),E.clear(),ze&&F.render(tt);let Ae=E.toneMapping;E.toneMapping=Ki;let de=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),P.setupLightsView(W),Ct===!0&&ut.setGlobalState(E.clippingPlanes,W),Gi(w,tt,W),ye.updateMultisampleRenderTarget(Dt),ye.updateRenderTargetMipmap(Dt),ke.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let ve=0,cn=z.length;ve<cn;ve++){let Be=z[ve],{object:Ee,geometry:je,material:ee,group:Nn}=Be;if(ee.side===pi&&Ee.layers.test(W.layers)){let De=ee.side;ee.side=Vn,ee.needsUpdate=!0,ua(Ee,tt,W,je,ee,Nn),ee.side=De,ee.needsUpdate=!0,Rt=!0}}Rt===!0&&(ye.updateMultisampleRenderTarget(Dt),ye.updateRenderTargetMipmap(Dt))}E.setRenderTarget(At,Xt,se),E.setClearColor(lt,Vt),de!==void 0&&(W.viewport=de),E.toneMapping=Ae}function Gi(w,z,tt){let W=z.isScene===!0?z.overrideMaterial:null;for(let $=0,Dt=w.length;$<Dt;$++){let Zt=w[$],{object:At,geometry:Xt,group:se}=Zt,Ae=Zt.material;Ae.allowOverride===!0&&W!==null&&(Ae=W),At.layers.test(tt.layers)&&ua(At,z,tt,Xt,Ae,se)}}function ua(w,z,tt,W,$,Dt){Z!==null&&$.isNodeMaterial&&Z.setObject(w,$),w.onBeforeRender(E,z,tt,W,$,Dt),w.modelViewMatrix.multiplyMatrices(tt.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),$.onBeforeRender(E,z,tt,W,w,Dt),$.transparent===!0&&$.side===pi&&$.forceSinglePass===!1?($.side=Vn,$.needsUpdate=!0,E.renderBufferDirect(tt,z,W,$,w,Dt),$.side=Ns,$.needsUpdate=!0,E.renderBufferDirect(tt,z,W,$,w,Dt),$.side=pi):E.renderBufferDirect(tt,z,W,$,w,Dt),w.onAfterRender(E,z,tt,W,$,Dt)}function Po(w){let z=0;for(let tt of w)tt.texture!==null&&z++;return z}function Os(w,z,tt){z.isScene!==!0&&(z=Ie);let W=ce.get(w),$=P.state.lights,Dt=P.state.shadowsArray,Zt=$.state.version,At=dt.getParameters(w,$.state,Dt,z,tt,P.state.lightProbeGridArray),Xt=dt.getProgramCacheKey(At),se=W.programs;W.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?z.environment:null,W.fog=z.fog;let Ae=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;W.envMap=D.get(w.envMap||W.environment,Ae),W.envMapRotation=W.environment!==null&&w.envMap===null?z.environmentRotation:w.envMapRotation,se===void 0&&(w.addEventListener("dispose",nn),se=new Map,W.programs=se,W.programVariants=new Map);let de=se.get(Xt);if(de!==void 0){if(W.currentProgram===de&&W.lightsStateVersion===Zt)return Do(w,At),de}else At.uniforms=dt.getUniforms(w),Z!==null&&w.isNodeMaterial&&Z.build(w,tt,At),w.onBeforeCompile(At,E),de=dt.acquireProgram(At,Xt),se.set(Xt,de),W.uniforms=At.uniforms;let Rt=W.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Rt.clippingPlanes=ut.uniform),Do(w,At),W.needsLights=Yc(w),W.lightsStateVersion=Zt,W.needsLights&&(Rt.ambientLightColor.value=$.state.ambient,Rt.lightProbe.value=$.state.probe,Rt.sunLights.value=$.state.sun,Rt.sunLightShadows.value=$.state.sunShadow,Rt.directionalLights.value=$.state.directional,Rt.directionalLightShadows.value=$.state.directionalShadow,Rt.spotLights.value=$.state.spot,Rt.spotLightShadows.value=$.state.spotShadow,Rt.rectAreaLights.value=$.state.rectArea,Rt.ltc_1.value=$.state.rectAreaLTC1,Rt.ltc_2.value=$.state.rectAreaLTC2,Rt.pointLights.value=$.state.point,Rt.pointLightShadows.value=$.state.pointShadow,Rt.hemisphereLights.value=$.state.hemi,Rt.sunShadowMatrix.value=$.state.sunShadowMatrix,Rt.sunShadowCascade.value=$.state.sunShadowCascade,Rt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Rt.spotLightMatrix.value=$.state.spotLightMatrix,Rt.spotLightMap.value=$.state.spotLightMap,Rt.pointShadowMatrix.value=$.state.pointShadowMatrix),W.numLightProbeGrids=Po(P.state.lightProbeGridArray),W.currentProgram=de,W.uniformsList=null,de}function Lo(w,z,tt,W,$){let Dt=ce.get(w),Zt=Dt.currentProgram.id+","+W+","+$,At=Dt.programVariants.get(Zt);return At===void 0?(At=Os(w,z,tt),Dt.programVariants.set(Zt,At)):(Dt.currentProgram=At,Dt.uniformsList=null,Dt.outputColorSpace=W,Dt.toneMapping=$),At}function No(w){if(w.uniformsList===null){let z=w.currentProgram.getUniforms();w.uniformsList=sa.seqWithValue(z.seq,w.uniforms)}return w.uniformsList}function Do(w,z){let tt=ce.get(w);tt.outputColorSpace=z.outputColorSpace,tt.batching=z.batching,tt.batchingColor=z.batchingColor,tt.instancing=z.instancing,tt.instancingColor=z.instancingColor,tt.instancingMorph=z.instancingMorph,tt.skinning=z.skinning,tt.morphTargets=z.morphTargets,tt.morphNormals=z.morphNormals,tt.morphColors=z.morphColors,tt.morphTargetsCount=z.morphTargetsCount,tt.numClippingPlanes=z.numClippingPlanes,tt.numIntersection=z.numClipIntersection,tt.vertexAlphas=z.vertexAlphas,tt.vertexTangents=z.vertexTangents,tt.toneMapping=z.toneMapping}function Xc(w,z,tt,W,$){z.isScene!==!0&&(z=Ie),ye.resetTextureUnits();let Dt=z.fog,Zt=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?z.environment:null,At=Mt===null?E.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:Qe.workingColorSpace,Xt=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,se=D.get(W.envMap||Zt,Xt),Ae=W.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,de=!!tt.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!tt.morphAttributes.position,ve=!!tt.morphAttributes.normal,cn=!!tt.morphAttributes.color,Be=Ki;W.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(Be=E.toneMapping);let Ee=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,je=Ee!==void 0?Ee.length:0,ee=ce.get(W),Nn=P.state.lights;if(Ct===!0&&(Gt===!0||w!==rt)){let sn=w===rt&&W.id===st;ut.setState(W,w,sn)}let De=!1,mi=!1;W.version===ee.__version?ee.needsLights&&ee.lightsStateVersion!==Nn.state.version||$.isBatchedMesh&&ee.batching===!1||!$.isBatchedMesh&&ee.batching===!0||$.isBatchedMesh&&ee.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&ee.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&ee.instancing===!1||!$.isInstancedMesh&&ee.instancing===!0||$.isSkinnedMesh&&ee.skinning===!1||!$.isSkinnedMesh&&ee.skinning===!0||$.isInstancedMesh&&ee.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ee.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ee.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ee.instancingMorph===!1&&$.morphTexture!==null||ee.envMap!==se||W.fog===!0&&ee.fog!==Dt||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==ut.numPlanes||ee.numIntersection!==ut.numIntersection)||ee.vertexAlphas!==Ae||ee.vertexTangents!==de||ee.morphTargets!==Rt||ee.morphNormals!==ve||ee.morphColors!==cn||ee.morphTargetsCount!==je||ee.numLightProbeGrids!==Po(P.state.lightProbeGridArray)?De=!0:(ee.outputColorSpace!==At||ee.toneMapping!==Be)&&(mi=!0):(De=!0,ee.__version=W.version);let In=ee.currentProgram;(De===!0||mi===!0)&&(In=mi===!0?Lo(W,z,$,At,Be):Os(W,z,$),Z&&W.isNodeMaterial&&Z.onUpdateProgram(W,In,ee));let lr=!1,Hi=!1,es=!1,Je=In.getUniforms(),pn=ee.uniforms;if(kt.useProgram(In.program)&&(lr=!0,Hi=!0,es=!0),W.id!==st&&(st=W.id,Hi=!0),lr||rt!==w){kt.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),Je.setValue(G,"projectionMatrix",w.projectionMatrix),Je.setValue(G,"viewMatrix",w.matrixWorldInverse);let Re=Je.map.cameraPosition;Re!==void 0&&Re.setValue(G,ot.setFromMatrixPosition(w.matrixWorld)),un.logarithmicDepthBuffer&&Je.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Je.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),rt!==w&&(rt=w,Hi=!0,es=!0)}if(ee.needsLights&&(Nn.state.sunShadowMap.length>0&&Je.setValue(G,"sunShadowMap",Nn.state.sunShadowMap,ye),Nn.state.directionalShadowMap.length>0&&Je.setValue(G,"directionalShadowMap",Nn.state.directionalShadowMap,ye),Nn.state.spotShadowMap.length>0&&Je.setValue(G,"spotShadowMap",Nn.state.spotShadowMap,ye),Nn.state.pointShadowMap.length>0&&Je.setValue(G,"pointShadowMap",Nn.state.pointShadowMap,ye)),$.isSkinnedMesh){Je.setOptional(G,$,"bindMatrix"),Je.setOptional(G,$,"bindMatrixInverse");let sn=$.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),Je.setValue(G,"boneTexture",sn.boneTexture,ye))}$.isBatchedMesh&&(Je.setOptional(G,$,"batchingTexture"),Je.setValue(G,"batchingTexture",$._matricesTexture,ye),Je.setOptional(G,$,"batchingIdTexture"),Je.setValue(G,"batchingIdTexture",$._indirectTexture,ye),Je.setOptional(G,$,"batchingColorTexture"),$._colorsTexture!==null&&Je.setValue(G,"batchingColorTexture",$._colorsTexture,ye));let ai=tt.morphAttributes;if((ai.position!==void 0||ai.normal!==void 0||ai.color!==void 0)&&et.update($,tt,In),(Hi||ee.receiveShadow!==$.receiveShadow)&&(ee.receiveShadow=$.receiveShadow,Je.setValue(G,"receiveShadow",$.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&z.environment!==null&&(pn.envMapIntensity.value=z.environmentIntensity),pn.dfgLUT!==void 0&&(pn.dfgLUT.value=q_()),Hi){if(Je.setValue(G,"toneMappingExposure",E.toneMappingExposure),ee.needsLights&&Uo(pn,es),Dt&&W.fog===!0&&Nt.refreshFogUniforms(pn,Dt),Nt.refreshMaterialUniforms(pn,W,Wt,fe,P.state.transmissionRenderTarget[w.id]),ee.needsLights&&ee.numLightProbeGrids>0){let sn=C,Re=0;for(let Ii of P.state.lightProbeGridArray)Ii.texture!==null&&(sn.textures[Re]=Ii.texture,sn.min[Re]=Ii.boundingBox.min,sn.max[Re]=Ii.boundingBox.max,sn.resolution[Re]=Ii.resolution,Re++);for(let Ii in sn)sn[Ii].length=Re;pn.probesSH.value=sn.textures,pn.probesMin.value=sn.min,pn.probesMax.value=sn.max,pn.probesResolution.value=sn.resolution}sa.upload(G,No(ee),pn,ye)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(sa.upload(G,No(ee),pn,ye),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Je.setValue(G,"center",$.center),Je.setValue(G,"modelViewMatrix",$.modelViewMatrix),Je.setValue(G,"normalMatrix",$.normalMatrix),Je.setValue(G,"modelMatrix",$.matrixWorld),W.uniformsGroups!==void 0){let sn=W.uniformsGroups;for(let Re=0,Ii=sn.length;Re<Ii;Re++){let vn=sn[Re];re.update(vn,In),re.bind(vn,In)}}return In}function Uo(w,z){w.ambientLightColor.needsUpdate=z,w.lightProbe.needsUpdate=z,w.sunLights.needsUpdate=z,w.sunLightShadows.needsUpdate=z,w.directionalLights.needsUpdate=z,w.directionalLightShadows.needsUpdate=z,w.pointLights.needsUpdate=z,w.pointLightShadows.needsUpdate=z,w.spotLights.needsUpdate=z,w.spotLightShadows.needsUpdate=z,w.rectAreaLights.needsUpdate=z,w.hemisphereLights.needsUpdate=z}function Yc(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return at},this.getActiveMipmapLevel=function(){return nt},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(w,z,tt){let W=ce.get(w);W.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),ce.get(w.texture).__webglTexture=z,ce.get(w.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:tt,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,z){let tt=ce.get(w);tt.__webglFramebuffer=z,tt.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(w,z=0,tt=0){Mt=w,at=z,nt=tt;let W=null,$=!1,Dt=!1;if(w){let At=ce.get(w);if(At.__useDefaultFramebuffer!==void 0){kt.bindFramebuffer(G.FRAMEBUFFER,At.__webglFramebuffer),mt.copy(w.viewport),Qt.copy(w.scissor),ae=w.scissorTest,kt.viewport(mt),kt.scissor(Qt),kt.setScissorTest(ae),st=-1;return}else if(At.__webglFramebuffer===void 0)ye.setupRenderTarget(w);else if(At.__hasExternalTextures)ye.rebindTextures(w,ce.get(w.texture).__webglTexture,ce.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Ae=w.depthTexture;if(At.__boundDepthTexture!==Ae){if(Ae!==null&&ce.has(Ae)&&(w.width!==Ae.image.width||w.height!==Ae.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ye.setupDepthRenderbuffer(w)}}let Xt=w.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(Dt=!0);let se=ce.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(se[z])?W=se[z][tt]:W=se[z],$=!0):w.samples>0&&ye.useMultisampledRTT(w)===!1?W=ce.get(w).__webglMultisampledFramebuffer:Array.isArray(se)?W=se[tt]:W=se,mt.copy(w.viewport),Qt.copy(w.scissor),ae=w.scissorTest}else mt.copy(ge).multiplyScalar(Wt).floor(),Qt.copy(Ge).multiplyScalar(Wt).floor(),ae=Xe;if(tt!==0&&(W=it),kt.bindFramebuffer(G.FRAMEBUFFER,W)&&kt.drawBuffers(w,W),kt.viewport(mt),kt.scissor(Qt),kt.setScissorTest(ae),$){let At=ce.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,At.__webglTexture,tt)}else if(Dt){let At=z;for(let Xt=0;Xt<w.textures.length;Xt++){let se=ce.get(w.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,se.__webglTexture,tt,At)}}else if(w!==null&&tt!==0){let At=ce.get(w.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,At.__webglTexture,tt)}st=-1};function or(w){let z=ce.get(w);return(z.__readFormat!==w.format||z.__readType!==w.type)&&(z.__readFormat=w.format,z.__readType=w.type,z.__formatReadable=un.textureFormatReadable(w.format),z.__typeReadable=un.textureTypeReadable(w.type)),z}this.readRenderTargetPixels=function(w,z,tt,W,$,Dt,Zt,At=0){if(!(w&&w.isWebGLRenderTarget)){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){kt.bindFramebuffer(G.FRAMEBUFFER,Xt);try{let se=w.textures[At],Ae=se.format,de=se.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Rt=or(se);if(Rt.__formatReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Rt.__typeReadable===!1){Me("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=w.width-W&&tt>=0&&tt<=w.height-$&&G.readPixels(z,tt,W,$,vt.convert(Ae),vt.convert(de),Dt)}finally{let se=Mt!==null?ce.get(Mt).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(w,z,tt,W,$,Dt,Zt,At=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=ce.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Zt!==void 0&&(Xt=Xt[Zt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(z>=0&&z<=w.width-W&&tt>=0&&tt<=w.height-$){kt.bindFramebuffer(G.FRAMEBUFFER,Xt);let se=w.textures[At],Ae=se.format,de=se.type;w.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+At);let Rt=or(se);if(Rt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Rt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,ve),G.bufferData(G.PIXEL_PACK_BUFFER,Dt.byteLength,G.STREAM_READ),G.readPixels(z,tt,W,$,vt.convert(Ae),vt.convert(de),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let cn=Mt!==null?ce.get(Mt).__webglFramebuffer:null;kt.bindFramebuffer(G.FRAMEBUFFER,cn);let Be=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Rd(G,Be,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,ve),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Dt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(ve),G.deleteSync(Be),Dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,z=null,tt=0){let W=Math.pow(2,-tt),$=Math.floor(w.image.width*W),Dt=Math.floor(w.image.height*W),Zt=z!==null?z.x:0,At=z!==null?z.y:0;ye.setTexture2D(w,0),G.copyTexSubImage2D(G.TEXTURE_2D,tt,0,0,Zt,At,$,Dt),kt.unbindTexture()},this.copyTextureToTexture=function(w,z,tt=null,W=null,$=0,Dt=0){let Zt,At,Xt,se,Ae,de,Rt,ve,cn,Be=w.isCompressedTexture?w.mipmaps[Dt]:w.image;if(tt!==null)Zt=tt.max.x-tt.min.x,At=tt.max.y-tt.min.y,Xt=tt.isBox3?tt.max.z-tt.min.z:1,se=tt.min.x,Ae=tt.min.y,de=tt.isBox3?tt.min.z:0;else{let Je=Math.pow(2,-$);Zt=Math.floor(Be.width*Je),At=Math.floor(Be.height*Je),w.isDataArrayTexture?Xt=Be.depth:w.isData3DTexture?Xt=Math.floor(Be.depth*Je):Xt=1,se=0,Ae=0,de=0}W!==null?(Rt=W.x,ve=W.y,cn=W.z):(Rt=0,ve=0,cn=0);let Ee=vt.convert(z.format),je=vt.convert(z.type),ee;z.isData3DTexture?(ye.setTexture3D(z,0),ee=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ye.setTexture2DArray(z,0),ee=G.TEXTURE_2D_ARRAY):(ye.setTexture2D(z,0),ee=G.TEXTURE_2D),kt.activeTexture(G.TEXTURE0),kt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),kt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),kt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let Nn=kt.getParameter(G.UNPACK_ROW_LENGTH),De=kt.getParameter(G.UNPACK_IMAGE_HEIGHT),mi=kt.getParameter(G.UNPACK_SKIP_PIXELS),In=kt.getParameter(G.UNPACK_SKIP_ROWS),lr=kt.getParameter(G.UNPACK_SKIP_IMAGES);kt.pixelStorei(G.UNPACK_ROW_LENGTH,Be.width),kt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Be.height),kt.pixelStorei(G.UNPACK_SKIP_PIXELS,se),kt.pixelStorei(G.UNPACK_SKIP_ROWS,Ae),kt.pixelStorei(G.UNPACK_SKIP_IMAGES,de);let Hi=w.isDataArrayTexture||w.isData3DTexture,es=z.isDataArrayTexture||z.isData3DTexture;if(w.isDepthTexture){let Je=ce.get(w),pn=ce.get(z),ai=ce.get(Je.__renderTarget),sn=ce.get(pn.__renderTarget);kt.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,sn.__webglFramebuffer);for(let Re=0;Re<Xt;Re++)Hi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ce.get(w).__webglTexture,$,de+Re),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,ce.get(z).__webglTexture,Dt,cn+Re)),G.blitFramebuffer(se,Ae,se+Zt,Ae+At,Rt,ve,Rt+Zt,ve+At,G.DEPTH_BUFFER_BIT,G.NEAREST);kt.bindFramebuffer(G.READ_FRAMEBUFFER,null),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if($!==0||w.isRenderTargetTexture||ce.has(w)){let Je=ce.get(w),pn=ce.get(z);kt.bindFramebuffer(G.READ_FRAMEBUFFER,B),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,X);for(let ai=0;ai<Xt;ai++)Hi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Je.__webglTexture,$,de+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Je.__webglTexture,$),es?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,pn.__webglTexture,Dt,cn+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,pn.__webglTexture,Dt),$!==0?G.blitFramebuffer(se,Ae,se+Zt,Ae+At,Rt,ve,Rt+Zt,ve+At,G.COLOR_BUFFER_BIT,G.NEAREST):es?G.copyTexSubImage3D(ee,Dt,Rt,ve,cn+ai,se,Ae,Zt,At):G.copyTexSubImage2D(ee,Dt,Rt,ve,se,Ae,Zt,At);kt.bindFramebuffer(G.READ_FRAMEBUFFER,null),kt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else es?w.isDataTexture||w.isData3DTexture?G.texSubImage3D(ee,Dt,Rt,ve,cn,Zt,At,Xt,Ee,je,Be.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ee,Dt,Rt,ve,cn,Zt,At,Xt,Ee,Be.data):G.texSubImage3D(ee,Dt,Rt,ve,cn,Zt,At,Xt,Ee,je,Be):w.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Dt,Rt,ve,Zt,At,Ee,je,Be.data):w.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Dt,Rt,ve,Be.width,Be.height,Ee,Be.data):G.texSubImage2D(G.TEXTURE_2D,Dt,Rt,ve,Zt,At,Ee,je,Be);kt.pixelStorei(G.UNPACK_ROW_LENGTH,Nn),kt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,De),kt.pixelStorei(G.UNPACK_SKIP_PIXELS,mi),kt.pixelStorei(G.UNPACK_SKIP_ROWS,In),kt.pixelStorei(G.UNPACK_SKIP_IMAGES,lr),Dt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ee),kt.unbindTexture()},this.initRenderTarget=function(w){ce.get(w).__webglFramebuffer===void 0&&ye.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?ye.setTextureCube(w,0):w.isData3DTexture?ye.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ye.setTexture2DArray(w,0):ye.setTexture2D(w,0),kt.unbindTexture()},this.resetState=function(){at=0,nt=0,Mt=null,kt.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qe._getUnpackColorSpace()}};var To=new k;function Ci(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),h=Math.PI/4;To.copy(t),To[n]=0,To.normalize();let u=.5*a/(a+o),p=1-To.angleTo(i)/h;return Math.sign(To[e])===1?p*u:o/(a+o)+u+u*(1-p)}var Wc=class i extends Zi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;r=Math.min(t/2,e/2,n/2,r);let $k=t+","+e+","+n+","+s+","+r,$c=$RB.get($k);if($c){super(1,1,1);this.type="RoundedBoxGeometry";this.parameters={width:t,height:e,depth:n,segments:s,radius:r};this.index=null;for(let $n of["position","normal","uv"])this.attributes[$n]=$c[$n].clone();this.groups=$c.g.map($g=>({...$g}));return}if(super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let h=new k,u=new k,p=new k(t,e,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,f=this.attributes.normal.array,m=this.attributes.uv.array,y=g.length/6,R=new k,M=.5/a;for(let _=0,I=0;_<g.length;_+=3,I+=2)switch(h.fromArray(g,_),u.copy(h),u.x-=Math.sign(u.x)*M,u.y-=Math.sign(u.y)*M,u.z-=Math.sign(u.z)*M,u.normalize(),g[_+0]=p.x*Math.sign(h.x)+u.x*r,g[_+1]=p.y*Math.sign(h.y)+u.y*r,g[_+2]=p.z*Math.sign(h.z)+u.z*r,f[_+0]=u.x,f[_+1]=u.y,f[_+2]=u.z,Math.floor(_/y)){case 0:R.set(1,0,0),m[I+0]=Ci(R,u,"z","y",r,n),m[I+1]=1-Ci(R,u,"y","z",r,e);break;case 1:R.set(-1,0,0),m[I+0]=1-Ci(R,u,"z","y",r,n),m[I+1]=1-Ci(R,u,"y","z",r,e);break;case 2:R.set(0,1,0),m[I+0]=1-Ci(R,u,"x","z",r,t),m[I+1]=Ci(R,u,"z","x",r,n);break;case 3:R.set(0,-1,0),m[I+0]=1-Ci(R,u,"x","z",r,t),m[I+1]=1-Ci(R,u,"z","x",r,n);break;case 4:R.set(0,0,1),m[I+0]=1-Ci(R,u,"x","y",r,t),m[I+1]=1-Ci(R,u,"y","x",r,e);break;case 5:R.set(0,0,-1),m[I+0]=Ci(R,u,"x","y",r,t),m[I+1]=1-Ci(R,u,"y","x",r,e);break};if($RB.size<300){let $s={g:this.groups.map($g=>({...$g}))};for(let $n of["position","normal","uv"])$s[$n]=this.attributes[$n].clone();$RB.set($k,$s)}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var qc=class extends Zs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Zi;t.deleteAttribute("uv");let e=new Ln({side:Vn}),n=new Ln,s=new oo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new We(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Va(t,n,6),o=new Un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let h=new We(t,oa(50));h.position.set(-16.116,14.37,8.208),h.scale.set(.1,2.428,2.739),this.add(h);let u=new We(t,oa(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);let p=new We(t,oa(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let g=new We(t,oa(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);let f=new We(t,oa(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let m=new We(t,oa(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function oa(i){return new no({color:0,emissive:16777215,emissiveIntensity:i})}function wo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,h=new Gn;h.morphTargetsRelative=o;let u=0;for(let p=0;p<i.length;++p){let g=i[p],f=0,m=0;if(e!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in g.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;r[y]===void 0&&(r[y]=[]),r[y].push(g.attributes[y]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in g.morphAttributes){if(!s.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[y].length!==i[0].morphAttributes[y].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+y+'" morph attribute.'),null;a[y]===void 0&&(a[y]=[]),a[y].push(g.morphAttributes[y]),m++}if(m!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let y;if(e)y=g.index.count;else if(g.attributes.position!==void 0)y=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;h.addGroup(u,y,p),u+=y}}if(e){let p=0,g=[];for(let f=0;f<i.length;++f){let m=i[f].index;for(let y=0;y<m.count;++y)g.push(m.getX(y)+p);p+=i[f].attributes.position.count}h.setIndex(g)}for(let p in r){let g=yp(r[p]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;h.setAttribute(p,g)}for(let p in a){let g=a[p][0].length;if(g!==0){h.morphAttributes=h.morphAttributes||{},h.morphAttributes[p]=[];for(let f=0;f<g;++f){let m=[];for(let R=0;R<a[p].length;++R)m.push(a[p][R][f]);let y=yp(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;h.morphAttributes[p].push(y)}}}return h}function yp(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let p=i[u];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let a=new t(r),o=new Zn(a,e,n),h=0;for(let u=0;u<i.length;++u){let p=i[u];if(p.isInterleavedBufferAttribute){let g=h/e;for(let f=0,m=p.count;f<m;f++)for(let y=0;y<e;y++){let R=p.getComponent(f,y);o.setComponent(f+g,y,R)}}else a.set(p.array,h);h+=p.count*e}return s!==void 0&&(o.gpuType=s),o}var Y_='.garage{position:absolute;inset:0;overflow:hidden;background:#cfa777;color:#2a1520;font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;user-select:none;-webkit-user-select:none}.garage [hidden]{display:none!important}.garage canvas{position:absolute;left:0;top:0;display:block;touch-action:none}.garage button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:0;padding:0;border:0;border-radius:16px;background:#fff;color:inherit;font:inherit;touch-action:manipulation}.garage button:hover{background:#fff3c4}.garage button:active{translate:0 2px}.garage button:focus-visible{outline:4px solid #fff;outline-offset:2px;box-shadow:0 0 0 3px #2a1520}.garage svg{stroke:none;fill:initial;width:auto;height:auto;flex:none}#q-top{position:absolute;left:10px;right:10px;top:max(8px,env(safe-area-inset-top));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:3}#q-top>*{pointer-events:auto}#q-top .ib{width:54px;height:50px;box-shadow:0 4px 0 #0003;flex:none}#q-home{background:#ffd23f!important}#q-back{background:#7a1830!important;color:#fff!important}#q-top .ib svg{width:28px;height:28px}.garage .pl{display:flex;align-items:center;gap:5px;min-height:46px;padding:0 13px 0 8px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:22px;white-space:nowrap}.garage .pl svg{width:30px;height:30px}#q-modes{display:flex;gap:4px;padding:4px;border-radius:18px;background:#fff;box-shadow:0 4px 0 #0003}#q-modes button{min-height:44px;padding:0 16px;border-radius:14px;font-size:20px;background:none}#q-modes [aria-pressed=true]{background:#7a1830;color:#fff}#q-sp{flex:1;pointer-events:none!important}#q-side{position:absolute;display:flex;flex-direction:column;gap:9px;padding:10px;background:#fff6e4;box-shadow:0 0 0 4px #0002;overflow:hidden}#q-cols{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}#q-cols button{height:48px;border:4px solid #0002;font-size:24px}#q-cols [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#q-tabs button{min-height:46px;padding:0 3px;font-size:16px;line-height:1;background:#f1dfc3;border-radius:13px}#q-tabs [aria-pressed=true]{background:#7a1830;color:#fff}#q-tiles{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start;padding:4px}#q-tiles button{flex-direction:column;gap:0;min-height:96px;padding:5px 3px 7px;font-size:16px;line-height:1.05;border:4px solid transparent}#q-tiles svg{width:100%;height:56px}#q-tiles [aria-pressed=true]{background:#ffd23f;border-color:#2a1520}#q-tiles [aria-disabled]{background:#efe5d6}#q-tiles [aria-disabled] svg{filter:grayscale(1);opacity:.35}#q-tiles .no,.garage .no{animation:qno .3s}@keyframes qno{25%{translate:-7px 0}75%{translate:7px 0}}#q-ex{display:grid;grid-template-columns:1.3fr .8fr 1fr 1fr;gap:6px}#q-ex button{min-height:48px;font-size:17px;line-height:1;background:#f1dfc3}#q-go{background:#5fdc78!important}#q-ex input{min-width:0;height:48px;padding:0 12px;border:3px solid #d9bd93;border-radius:14px;font:inherit;color:inherit;background:#fff;user-select:text;-webkit-user-select:text}#q-say{position:absolute;left:50%;top:70px;translate:-50% 0;max-width:min(92vw,720px);padding:9px 22px;border-radius:20px;background:#fff;box-shadow:0 5px 0 #0003;font-size:clamp(20px,3.7vmin,32px);text-align:center;pointer-events:none;z-index:2;width:max-content}#q-say.good{background:#5fdc78}#q-spin{position:absolute;width:64px;height:64px;border-radius:50%!important;box-shadow:0 5px 0 #0003;z-index:2}#q-spin svg{width:38px;height:38px}#q-tray{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));translate:-50% 0;display:flex;gap:10px;padding:10px;border-radius:26px;background:#2a1520d9;z-index:2;max-width:calc(100vw - 16px)}#q-tray button{width:clamp(66px,15vmin,112px);height:clamp(66px,15vmin,112px);flex:0 1 auto;min-width:0;border-radius:18px;flex-direction:column;gap:0;font-size:clamp(14px,2.4vmin,18px);line-height:1}#q-tray svg{width:78%;height:72%;max-height:78%}#q-tray .used{opacity:.25}#q-tray .on{background:#ffd23f}#q-tray .big{width:auto;padding:0 26px;font-size:clamp(22px,4vmin,32px);height:clamp(60px,11vmin,84px);background:#5fdc78}#q-help{position:absolute;right:12px;bottom:max(14px,env(safe-area-inset-bottom));min-height:60px;padding:0 16px!important;box-shadow:0 5px 0 #0003;z-index:3;font-size:19px!important}#q-help svg{width:30px;height:30px}#q-steps{display:flex;gap:6px;align-items:center;min-height:46px;padding:2px 9px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003}#q-steps span{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#efe5d6}#q-steps svg{width:27px;height:27px}#q-steps .now{background:#ffd23f}#q-steps .ok{background:#bff0c8}#q-steps .hid{font-size:24px}#q-list,#q-ups,#q-done{position:absolute;inset:0;background:#d9a65cf2;overflow:auto;overscroll-behavior:contain;padding:76px clamp(10px,3vw,40px) 20px;z-index:2}#q-list h2,#q-ups h2{font-size:clamp(22px,4vmin,32px);margin:0 auto 10px;max-width:1080px}.qrows{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:1080px;margin:0 auto 18px}.qrows button{position:relative;flex-direction:column;gap:3px;min-height:112px;padding:8px 4px;border-radius:20px;box-shadow:0 5px 0 #0002;font-size:clamp(24px,4.600vmin,34px);line-height:1}.qrows em{display:flex;gap:2px;font-style:normal}.qrows em svg{width:30px;height:28px}.qrows i{display:flex;gap:2px;height:22px}.qrows i svg{width:20px;height:20px;fill:#2a152026}.qrows .y svg{fill:#f2a900}.qrows .next{background:#ffd23f;animation:qb .8s infinite alternate ease-in-out}@keyframes qb{to{scale:1.05}}.qrows [aria-disabled]{background:#e6cfa8;box-shadow:none;color:#2a152080}#q-go2{max-width:1080px;margin:0 auto 14px;display:grid;grid-template-columns:1fr 1fr;gap:12px}#q-go2 button{min-height:74px;font-size:clamp(20px,3.600vmin,28px);line-height:1.05;box-shadow:0 5px 0 #0002;padding:0 10px}#q-go2 svg{width:46px;height:42px}#q-surp{background:#a8dc7c!important}.qups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:900px;margin:0 auto}.qups button{flex-direction:column;gap:3px;padding:12px 8px;border-radius:22px;box-shadow:0 5px 0 #0002;font-size:clamp(18px,3.200vmin,25px);line-height:1.05}.qups small{font-size:clamp(15px,2.500vmin,19px)}.qups>button>svg{width:100%;height:clamp(60px,13vmin,100px)}.qups em{display:flex;gap:5px;margin:4px 0}.qups u{width:26px;height:13px;border-radius:7px;border:2px solid #2a1520}.qups u.on{background:#3fc27a}.qups strong{display:flex;align-items:center;gap:6px;font-size:1.1em}.qups strong svg{width:30px;height:30px}.qups [aria-disabled]{background:#ecdcc2}#q-done{background:#2a152080;display:grid;place-items:safe center;padding:14px}#q-done>div{width:min(460px,100%);padding:clamp(14px,3vmin,26px);border-radius:28px;background:#fff6e4;text-align:center;display:grid;gap:10px}#q-done h2{font-size:clamp(26px,5vmin,38px);margin:0}#q-ds{display:flex;justify-content:center}#q-ds svg{width:clamp(56px,12vmin,86px);height:auto;fill:#2a152020}#q-ds .y{fill:#f2a900;animation:qp .45s backwards}#q-ds .y:nth-child(2){animation-delay:.2s}#q-ds .y:nth-child(3){animation-delay:.4s}@keyframes qp{from{scale:0;rotate:-60deg}70%{scale:1.25}}#q-dg{display:flex;justify-content:center;align-items:center;gap:8px;font-size:28px}#q-dg svg{width:44px;height:44px}#q-done button{min-height:62px;font-size:24px;box-shadow:0 4px 0 #0002}#q-dn{background:#5fdc78!important}@media(max-width:760px){#q-modes button{padding:0 7px;font-size:16px}#q-top{gap:5px;left:6px;right:6px}#q-top .ib{width:46px}.garage .pl{padding:0 8px 0 4px;font-size:18px;gap:2px}.garage .pl svg{width:24px;height:24px}.qrows{gap:7px}.qrows em svg{width:18px;height:18px}.qrows em{gap:0;flex-wrap:wrap;justify-content:center}.qrows i svg{width:18px;height:18px}.qrows button{padding:8px 1px}#q-modes button{white-space:nowrap}#q-md{letter-spacing:-.3px}.qups{gap:8px}.qups button{padding:10px 4px}#q-help{bottom:auto;top:150px;right:8px}#q-steps{padding:2px 5px;gap:3px}#q-steps span{width:30px;height:30px}#q-steps svg{width:22px;height:22px}#q-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-height:480px){#q-side{padding:58px 8px 6px;gap:5px}#q-cols button{height:40px;font-size:19px}#q-tabs{grid-template-columns:repeat(6,1fr);gap:4px}#q-tabs button{min-height:40px;font-size:13px}#q-tiles button{min-height:80px}#q-tiles svg{height:42px}#q-ex button,#q-ex input{min-height:40px;height:40px;font-size:15px}#q-say{top:60px;font-size:19px;padding:5px 16px}#q-tray{padding:6px}#q-help{min-height:50px}.qrows button{min-height:84px}#q-go2 button{min-height:56px}}@media(prefers-reduced-motion:reduce){.qrows .next{animation:none}}#q-uc{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;max-width:900px;margin:0 auto 14px}#q-uc button{height:52px;border:4px solid #0002;font-size:24px}#q-uc [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-side{padding-top:70px}.garage.port #q-side{padding-top:10px}.qpop{position:absolute;left:50%;top:34%;translate:-50% 0;display:flex;align-items:center;gap:6px;padding:6px 20px;border-radius:22px;background:#fff;font-size:34px;pointer-events:none;z-index:4;animation:qpop 1.5s ease-out forwards}.qpop svg{width:44px;height:44px}@keyframes qpop{0%{scale:.4;opacity:0}20%{scale:1.15;opacity:1}75%{opacity:1}to{translate:-50% -60px;opacity:0}}#q-dl{background:#f1dfc3!important}.garage:has(#q-tray:not([hidden])) #q-help{bottom:auto;top:128px}#q-tiles.kinds button:nth-child(n+11){order:-1}@media(max-width:600px){#q-list h2,#q-ups h2{padding-left:52px;margin-bottom:18px}}@media(max-width:600px),(max-height:480px){#q-tabs{display:grid;grid-template-columns:none;grid-template-rows:repeat(2,auto);grid-auto-flow:column;grid-auto-columns:calc((100% - 20px)/3.5);overflow-x:auto;overscroll-behavior-x:contain;scrollbar-width:none;flex:none}#q-tabs::-webkit-scrollbar{display:none}#q-tabs button{white-space:nowrap}}@media(max-height:480px){#q-tabs{grid-template-rows:auto;grid-auto-columns:calc((100% - 20px)/4.5)}}#q-cl.un{background:#ffd23f!important}',$_='<canvas id="q-c" aria-label="The garage"></canvas><div id="q-top"><button class="ib" id="q-home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z" fill="currentColor"/></svg></button><button class="ib" id="q-back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-modes"><button id="q-md">Dress up</button><button id="q-mm">Mechanic</button></div><div id="q-steps" hidden></div><i id="q-sp"></i><div class="pl" id="q-st"></div><div class="pl" id="q-ge"></div></div><div id="q-side"><div id="q-cols" role="group" aria-label="Which train?"></div><div id="q-tabs" role="group" aria-label="Which part?"></div><div id="q-tiles" role="group" aria-label="Choices"></div><div id="q-ex"><input id="q-nm" maxlength="12" placeholder="Name" aria-label="Train name" autocomplete="off"><button id="q-cl" aria-label="Clear: take everything off this train">Clear</button><button id="q-lk">Surprise me!</button><button id="q-go">Drive it!</button></div></div><div id="q-say" role="status" hidden></div><button id="q-spin" aria-label="Turn the train round"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.500-5.800M20 12A8 8 0 0 1 6.500 17.800M18 2v5h-5M6 22v-5h5" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-tray" hidden></div><button id="q-help" hidden><svg viewBox="0 0 24 24"><path d="M9 21h6M9.500 18h5M8 14a6 6 0 1 1 8 0l-1.500 2h-5z" fill="#ffd23f" stroke="#2a1520" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"/></svg>Help</button><div id="q-list" hidden></div><div id="q-ups" hidden></div><div id="q-done" hidden></div>';function Z_(i,t){i.classList.add("garage"),i.innerHTML="<style>"+Y_+"</style>"+$_;let e={host:{shadowRoot:i}},n=l=>i.querySelector("#"+l),s=(l=0,d=0,v=0)=>new k(l,d,v),r=7,a=()=>(r=r*16807%2147483647)/2147483647,o=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,h=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,u=new URLSearchParams(t.test||""),p=!1,g=null,f=(l,...d)=>{try{return t[l]?.(...d)}catch(v){console.warn("garage",l,v)}},m;try{m=new Gc({canvas:n("q-c"),antialias:!0,powerPreference:"high-performance"})}catch{return null}m.setPixelRatio(u.has("lo")?.4:Math.min(devicePixelRatio||1,h?1.3:1.75));let y=new Zs;y.background=new Se("#d9b98f");function R(l,d,v,L){let b=document.createElement("canvas");b.width=l,b.height=d,v(b.getContext("2d"),l,d);let U=new ms(b);return U.colorSpace=Dn,U.anisotropy=4,L&&(U.wrapS=U.wrapT=Br,U.repeat.set(...L)),U}let M=new Ln({vertexColors:!0,roughness:.36,metalness:0}),_=new Ln({color:"#f2b632",roughness:.24,metalness:.75}),I=new ln,N=new hi,C=new bi;function c(l,d,v=0,L=0,b=0,U=0,O=0,q=0,K=1,V=K,ht=K){let Pt=l.index?l.toNonIndexed():l.clone();Pt.applyMatrix4(I.compose(s(v,L,b),N.setFromEuler(C.set(U,O,q)),s(K,V,ht)));let le=new Se(d),ue=Pt.attributes.position.count,oe=new Float32Array(ue*3);for(let Bt=0;Bt<ue;Bt++)le.toArray(oe,Bt*3);Pt.setAttribute("color",new Zn(oe,3));for(let Bt in Pt.attributes)["position","normal","color"].includes(Bt)||Pt.deleteAttribute(Bt);return Pt}function P(l,d=M){let v=new We(wo(l),d);return v.castShadow=v.receiveShadow=!0,v}let S=(l,d,v,L=.12)=>new Wc(l,d,v,1,Math.min(L,l/2.1,d/2.1,v/2.1)),x=(l,d,v,L=20)=>new Ei(l,d,v,L),A=(l,d=16)=>new Ai(l,d,Math.ceil(d*.7)),E=Math.PI/2,H=(l,d,v)=>{let L=new ii([[-d/2,0],[d/2,0],[d/2,.18],[0,v],[-d/2,.18]].map(U=>new bt(...U))),b=new Ti(L,{depth:l,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return b.translate(0,0,-l/2),b.rotateY(E),b},Z=(l,d,v=.24)=>[c(A(.085,10),"#1a1210",v,l,d),c(A(.085,10),"#1a1210",-v,l,d)],it=.78,B=y,X=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],at=(l,d,v,L=1)=>[c(x(.07*L,.07*L,1*L,6),"#3f8a3a",d,.5*L,v),...[0,1,2,3,4].map(b=>c(A(.24*L,8),l,d+Math.cos(b*1.257)*.3*L,1.05*L,v+Math.sin(b*1.257)*.3*L,0,0,0,1,.6,1)),c(A(.2*L,8),"#ffd23f",d,1.12*L,v)],nt={0:["#ffffff","#f2b3b3","horn","#3a2b26"],1:["#f29bb0","#f6aabd","ear"],2:["#f4efe4","#4a3b36","wool"],18:["#8a5a33","#e8c79a","big"],19:["#f0932b","#ffffff","ear","#2a1a12"],20:["#2fa84f","#ffd23f","beak"]},Mt=l=>{let[d,v,L,b]=nt[l]||nt[1];return[c(A(.8,14),d,0,.95,0,0,0,0,1,1,1.2),c(A(.6,14),L==="wool"?v:d,0,1.8,.45),c(A(.36,12),v,0,1.62,.85,0,0,0,1.1,.8,.8),...[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].map(U=>c(x(.18,.18,.55,10),L==="wool"?v:d,U[0],.27,U[1])),...L==="wool"?[...Array(9)].map((U,O)=>c(A(.42,8),d,Math.cos(O*2.4)*.6,1.1+Math.sin(O*1.7)*.4,Math.sin(O*2.4)*.75)).concat(c(A(.4,8),d,0,2.25,.35)):[],...L==="horn"?[.3,-.3].map(U=>c(new bn(.11,.4,8),"#e8d2a4",U,2.4,.4)):[],...L==="big"?[.62,-.62].map(U=>c(A(.28,10),v,U,1.9,.35,0,0,0,.5,1,1)):[.42,-.42].map(U=>c(A(.2,8),d,U,2.3,.35)),...L==="beak"?[c(new bn(.22,.5,10),"#f2932c",0,1.7,1.25,E),c(A(.4,10),"#e2382c",.75,1.1,-.1,0,0,0,.35,1.3,1.4),c(A(.4,10),"#2f77b8",-.75,1.1,-.1,0,0,0,.35,1.3,1.4)]:[],...b?[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].map(U=>c(A(.32,8),b,...U,0,0,0,L==="ear"?.35:1,1,L==="ear"?.35:1)):[],...Z(1.98,.95,.24)]},st=wo([c(x(.5,.5,.26,24),"#23262b",0,0,0,0,0,E),c(x(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,E),c(x(.13,.13,.36,12),"#23262b",0,0,0,0,0,E),c(S(.33,.65,.14,.02),"#23262b"),c(S(.33,.14,.65,.02),"#23262b")]),rt=l=>c(x(.2,.2,.3,10),"#c9ccd1",0,.62,l,E),mt=(l,d)=>[c(S(1.8,.36,d,.12),"#23262b",0,.75,0),c(S(1.95,.3,d,.1),l,0,1.05,0),c(S(.18,.75,d,.07),l,.9,1.45,0),c(S(.18,.75,d,.07),l,-.9,1.45,0),c(S(1.95,.75,.18,.07),l,0,1.45,d/2-.09),c(S(1.95,.75,.18,.07),l,0,1.45,-d/2+.09),rt(d/2+.05),rt(-d/2-.05)],Qt=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],ae=(l,d=11,v=.42)=>[...Array(d)].map((L,b)=>c(A(v,8),Array.isArray(l)?l[b%l.length]:l,Math.sin(b*2.4)*.5,1.45+b%3*.17,(b/(d-1)-.5)*2.5)),lt={0:l=>[...Mt(1).map(d=>d.clone().translate(0,.95,.75)),...Mt(2).map(d=>d.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(l=>[c(x(.26,.26,2.9,14),"#9a6435",l[0],l[1],0,E),c(x(.21,.21,2.94,14),"#ecc78f",l[0],l[1],0,E)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([l,d,v,L])=>[c(S(.95,.95,.95),L,l,d,v,0,.2),c(S(1,.98,.22,.03),"#ffd23f",l,d,v,0,.2),c(A(.18,8),"#ffd23f",l+.12,d+.55,v),c(A(.18,8),"#ffd23f",l-.12,d+.55,v)]),3:()=>[0,1,2,3,4].flatMap(l=>[c(x(.025,.025,2,4),"#7a5a40",Math.sin(l*2.5)*.35,2.3,(l-2)*.5),c(A(.55,12),Qt[l],Math.sin(l*2.5)*.5,3.5+l%2*.55,(l-2)*.62,0,0,0,1,1.18,1)]),4:()=>ae("#22252b"),6:()=>[-.95,0,.95].flatMap(l=>[c(A(.42,10),"#ffd23f",0,1.6,l,0,0,0,1,.85,1.25),c(A(.3,10),"#ffd23f",0,2.12,l+.25),c(new bn(.13,.3,8),"#f2902f",0,2.08,l+.62,E),...Z(2.2,l+.5,.13)]),7:()=>ae(Qt,13,.36),8:()=>ae("#f2b632"),9:()=>[c(S(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),c(new en(.42,.17,8,18),"#e2382c",.1,1.88,.6,E),c(A(.35,10),"#ffd23f",-.25,1.95,-.75)]},Vt=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function Ft(l,d){let v=new _n,L=P(l);v.add(L),v.userData={body:L,half:d},v.wheels=[];for(let b of[d*.6,-d*.6])for(let U of[-it,it]){let O=new We(st,M);O.castShadow=!0,O.position.set(U,.4,b),v.add(O),v.wheels.push(O)}return B.add(v),v}function fe(l){let d=l===X[6]?"#d3203a":"#23262b",v=Ft([c(S(1.75,.42,4.5,.14),d,0,.75,0),c(x(.86,.86,2.7,32),l,0,1.72,.55,E),c(x(.9,.9,.5,32),"#23262b",0,1.72,1.85,E),c(x(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,E),c(S(1.8,.32,.4,.1),l,0,.72,2.25),c(S(1.85,2,1.5,.14),l,0,1.9,-1.35),c(S(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),c(S(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),c(x(.36,.26,.95,22),"#23262b",0,2.85,1.55),c(A(.13,10),"#1a1210",.27,1.88,2.17),c(A(.13,10),"#1a1210",-.27,1.88,2.17),c(new en(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),rt(-2.35)],2.25),L=new We(wo([c(new en(.87,.07,8,30),"#fff",0,1.72,1.55),c(new en(.87,.07,8,30),"#fff",0,1.72,-.3),c(new en(.7,.07,8,28),"#fff",0,1.72,2.12),c(A(.4),"#fff",0,2.55,.5),c(new en(.36,.06,8,22),"#fff",0,3.3,1.55,E)]),_);return L.castShadow=!0,v.add(L),v}let Wt=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"],["Fire train",2,1.55,3.6,"steam"],["Lightning train",0,0,0,"electric"],["Golden train",2,1.55,3.6,"steam"],["Stars and Stripes",1,-1.2,3.2,"diesel"],["Monster truck",1,-.9,3.9,"diesel"],["Rocket train",0,0,0,"electric"],["Crystal train",0,0,0,"electric"]],pe=[0,4,1,2,1,3,0,2,4,2,0,1,2,1,4,5,3],{engineK:dn,tenderK:ge,upsK:Ge,liveK:Xe,flame3:gt,lick:zt}=(()=>{let l="#25445c",d="#bfe9f7",v="#1a1210",L="#fff3d6",b=(yt,Q,jt,Ht,pt,Lt,ft,Y,te=0,me=0,Ne=0)=>c(S(yt,Q,jt,Ht),pt,Lt,ft,Y,te,me,Ne),U=yt=>[-1,1].flatMap(Q=>yt(Q)),O=(yt,Q,jt=.3,Ht=.14)=>[...U(pt=>[c(A(Ht*1.75,14),"#ffffff",pt*jt,yt,Q-.06),c(A(Ht,10),v,pt*jt,yt-.01,Q+.12)]),c(new en(.27,.05,8,16,Math.PI),v,0,yt-.42,Q+.05,0,0,Math.PI)],q=(yt,Q,jt=.62)=>U(Ht=>[c(x(.12,.12,.12,14),"#fff6c9",Ht*jt,yt,Q,E)]),K=(yt="#23262b",Q=4.4)=>b(1.75,.42,Q,.14,yt,0,.75,0),V=(yt,Q,jt,Ht,pt,Lt,ft=d,Y=1.9)=>[...Array(yt)].map((te,me)=>b(Y,jt,Lt,.07,ft,0,Q,Ht+me*pt)),ht=(yt,Q,jt,Ht,pt,Lt,ft,Y=24,te=0)=>c(x(yt,Q,jt,Y),Ht,pt,Lt,ft,0,te),Pt=(yt,Q,jt,Ht,pt,Lt,ft,Y=28)=>{let te=new Ai(1,Y,18);return te.scale(yt,Q,jt),c(te,Ht,pt,Lt,ft)},le=(yt,Q,jt=1.7,Ht=6)=>[...Array(Ht)].map((pt,Lt)=>b(jt/Ht*.98,.34,.12,.02,Lt%2?"#23262b":"#ffd23f",(Lt-(Ht-1)/2)*jt/Ht,yt,Q)),ue=new Fi({vertexColors:!0,toneMapped:!1}),oe=new Fi({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.5,depthWrite:!1}),Bt=()=>{try{return o}catch{return!1}},Ue=new eo({vertexColors:!0,roughness:.06,metalness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:620,envMapIntensity:1.5,emissive:"#5a3f9a",emissiveIntensity:.35}),He=(yt,Q)=>{let jt=P(yt);return jt.material=Q,jt.castShadow=Q!==oe&&Q!==ue,jt},Fe=(yt,Q,jt=12)=>new Qs([[0,0],[.62,.05],[.96,.2],[1,.34],[.8,.54],[.45,.76],[.16,.93],[0,1]].map(([Ht,pt])=>new bt(Ht*yt,pt*Q)),jt),Jt=(yt,Q,jt,Ht,pt,Lt=0,ft=0,Y=0,te=["#ff5a1f","#ffd23f"])=>{let me=new _n;return me.add(He([c(Fe(yt*.62,Q*.7),te[1],0,.02,0)],ue),He([c(Fe(yt,Q),te[0],0,0,0)],oe)),me.position.set(jt,Ht,pt),me.rotation.set(Lt,ft,Y),me.ph=jt*3+pt*5,me},ne=(yt,Q,jt=1)=>yt.forEach((Ht,pt)=>{let Lt=Bt()?.1:Math.sin(Q*17+Ht.ph*7+pt*1.7)*.16+Math.sin(Q*29+pt*2.3)*.1;Ht.scale.set((1-Lt*.4)*Math.min(1.25,.85+jt*.15),(1+Lt)*jt,(1-Lt*.4)*Math.min(1.25,.85+jt*.15))}),$t=(yt,Q,jt,Ht,pt,Lt)=>{let ft=new ii;return ft.moveTo(0,-Lt),ft.lineTo(0,Lt),ft.quadraticCurveTo(pt*.3,Lt*1.15,pt*.72,Lt*.95),ft.quadraticCurveTo(pt*.5,Lt*.72,pt*.42,Lt*.5),ft.quadraticCurveTo(pt*.7,Lt*.5,pt,Lt*.12),ft.quadraticCurveTo(pt*.68,Lt*.06,pt*.5,-Lt*.14),ft.quadraticCurveTo(pt*.66,-Lt*.3,pt*.84,-Lt*.72),ft.quadraticCurveTo(pt*.4,-Lt*.62,0,-Lt),U(Y=>{let te=new Ti(ft,{depth:.04,bevelEnabled:!1,curveSegments:7});return te.translate(0,0,-.02),te.rotateY(E),c(te,yt,Y*Q,jt,Ht)})},wt=(yt,Q,jt,Ht,pt,Lt)=>{let ft=[yt];for(let Y=1;Y<jt;Y++){let te=Y/jt;ft.push([0,1,2].map(me=>yt[me]+(Q[me]-yt[me])*te+(a()-.5)*pt))}return ft.push(Q),ft.slice(1).map((Y,te)=>{let me=ft[te],Ne=new k(Y[0]-me[0],Y[1]-me[1],Y[2]-me[2]),_e=Ne.length(),gn=new Ei(Ht,Ht,_e*1.06,5);return gn.applyQuaternion(new hi().setFromUnitVectors(new k(0,1,0),Ne.normalize())),c(gn,Lt,(me[0]+Y[0])/2,(me[1]+Y[1])/2,(me[2]+Y[2])/2)})},Kt=(yt,Q,jt=.5)=>[0,1,2].map(()=>{let Ht=new _n,pt=6,Lt=wt(yt,Q,pt,.035,jt,"#f2fdff");Ht.add(He(Lt,ue));let ft=He(Lt.map(Y=>Y.clone()),oe);return Ht.add(He(wt(yt,Q,pt,.07,jt,"#58c8ff"),oe)),ft.geometry.dispose(),Ht}),xe=(yt,Q)=>yt.forEach((jt,Ht)=>{let pt=Bt()?0:Math.floor(Q*6+Ht*.37)%4;jt.forEach((Lt,ft)=>{Lt.visible=pt===ft||pt===3&&ft===0&&Ht%2===0})}),$e=(yt,Q,jt,Ht,pt,Lt=0,ft=0,Y=0,te=.06)=>{let me=new ii;for(let _e=0;_e<10;_e++){let gn=_e*Math.PI/5,ie=_e%2?yt*.42:yt;me[_e?"lineTo":"moveTo"](Math.sin(gn)*ie,Math.cos(gn)*ie)}me.closePath();let Ne=new Ti(me,{depth:te,bevelEnabled:!1});return Ne.translate(0,0,-te/2),c(Ne,Q,jt,Ht,pt,Lt,ft,Y)},Ve=(yt=1.02,Q=.62)=>P([c(x(yt,yt,Q,26),"#1d1f23",0,0,0,0,0,E),...[...Array(14)].flatMap((jt,Ht)=>[-.17,.17].map((pt,Lt)=>{let ft=(Ht+Lt*.5)*Math.PI/7;return c(S(Q*.5,.14,.22,.02),"#2c2f35",pt,Math.cos(ft)*yt,Math.sin(ft)*yt,ft)})),c(x(yt*.58,yt*.58,Q+.06,20),"#e6ebef",0,0,0,0,0,E),c(x(yt*.4,yt*.4,Q+.1,18),"#d3203a",0,0,0,0,0,E),c(x(yt*.16,yt*.16,Q+.18,10),"#ffd23f",0,0,0,0,0,E)]);function fn(yt,Q){let jt=Q===X[6]?"#d3203a":"#23262b",Ht=Q===X[0]||Q===X[4],pt;if(yt===10){pt=Ft([K("#17181c"),c(x(.86,.86,2.7,32),Q,0,1.72,.55,E),c(x(.9,.9,.5,32),"#17181c",0,1.72,1.85,E),c(x(.62,.62,.12,28),"#ff7a1f",0,1.72,2.12,E),c(x(.45,.45,.14,24),"#ffd23f",0,1.72,2.13,E),b(1.85,2,1.5,.14,Q,0,1.9,-1.35),b(1.89,.75,.8,.08,"#ffe9a8",0,2.25,-1.35),b(2.2,.26,1.95,.12,"#17181c",0,3.02,-1.35),ht(.44,.28,.85,"#17181c",0,2.85,1.55),ht(.5,.5,.12,"#ff7a1f",0,3.28,1.55),...[1.45,.2,-.45].map(ft=>c(x(.89,.89,.1,32),"#ffb02e",0,1.72,ft,E)),...$t("#ffb02e",.9,1.72,1.5,2.3,.42).flatMap(ft=>ft),...$t("#ffb02e",.95,1.55,-.62,1.45,.5),...[-2,-1,0,1,2].map(ft=>c(Fe(.15,.5+(ft%2?0:.14)),ft%2?"#ffd23f":"#ff7a1f",ft*.34,.72,2.4,.25)),b(1.9,.2,.3,.05,"#17181c",0,.78,2.25),...U(ft=>[c(x(.13,.13,2.5,14),"#c7ced5",ft*1,1.02,-.55,E),c(x(.2,.13,.3,14),"#c7ced5",ft*1,1.02,-1.9,E)]),...U(ft=>[c(A(.2,14),"#fff6c9",ft*.3,1.92,2.14),c(A(.1,10),v,ft*.28,1.92,2.3),b(.46,.1,.12,.03,"#17181c",ft*.3,2.14,2.24,0,0,ft*.42)]),c(new en(.27,.05,8,16,Math.PI),v,0,1.5,2.24,0,0,Math.PI),rt(-2.35)],2.25);let Lt=[Jt(.34,1.25,0,3.28,1.55),Jt(.22,.8,.16,3.26,1.5,-.35,0,-.3),Jt(.22,.8,-.16,3.26,1.5,-.35,0,.3),...[-1,1].map(ft=>Jt(.17,.95,ft*1,1.02,-2.02,-E-.05))];Lt.forEach(ft=>pt.add(ft)),pt.live=(ft,Y,te)=>ne(Lt,ft,.8+Math.min(1,te/26)*.9),pt.live(0,0,0)}else if(yt===11){pt=Ft([K("#17181c"),b(1.86,1.6,2.6,.4,"#1c2a4a",0,1.7,-.85),Pt(.93,.9,2.1,"#1c2a4a",0,1.66,.25),Pt(.945,.26,2.12,Q,0,1.25,.25),b(1.9,.26,2.5,.08,Q,0,1.25,-.9),Pt(.66,.44,1,"#7fe3ff",0,2.12,.85),...V(3,2.05,.36,-1.85,.6,.4,"#7fe3ff"),b(1.5,.14,2.9,.06,"#3a3f46",0,2.55,-.75),...U(Y=>{let te=new ii([[-.9,.1],[-.1,.42],[-.16,.1],[.9,.02],[.02,-.42],[.1,-.08]].map(Ne=>new bt(...Ne))),me=new Ti(te,{depth:.05,bevelEnabled:!1});return me.translate(0,0,-.025),me.rotateY(E),[c(me,"#ffe23f",Y*.96,1.78,-.85)]}),...[.35,-1.75].flatMap(Y=>[ht(.34,.42,.2,"#3a3f46",0,2.68,Y),...[0,1,2,3].map(te=>c(new en(.24,.07,8,18),te%2?"#e08a3a":"#c8702a",0,2.84+te*.15,Y,E)),ht(.09,.09,.75,"#aab3bb",0,3.1,Y),c(A(.3,18),"#dfe6ec",0,3.62,Y)]),...U(Y=>[Pt(.15,.09,.3,"#dff8ff",Y*.5,1.5,2,14)]),...O(1.5,2.24,.26,.11),rt(-2.35)],2.25);let Lt=[Kt([0,3.66,.1],[0,3.66,-1.5],.55),Kt([.15,3.5,.35],[.9,1.2,1.1],.35),Kt([-.15,3.5,-1.75],[-.95,1.15,-1.1],.35)];Lt.flat().forEach(Y=>pt.add(Y));let ft=He([c(A(.34,16),"#8fe6ff",0,3.62,.35),c(A(.34,16),"#8fe6ff",0,3.62,-1.75)],oe);pt.add(ft),pt.live=Y=>{xe(Lt,Y),ft.visible=Bt()||Math.sin(Y*5)>-.4},pt.live(0)}else if(yt===12){let Lt=fe(Q),ft=Lt.userData.body;pt=Lt;let Y=He([c(x(.87,.87,2.72,36),"#fff",0,1.72,.55,E),b(1.87,2.02,1.52,.14,"#fff",0,1.9,-1.35),b(2.24,.28,1.98,.12,"#fff",0,3.02,-1.35),b(1.82,.34,.42,.1,"#fff",0,.72,2.25),c(x(.37,.27,.97,24),"#fff",0,2.85,1.55),c(x(.3,.34,.2,24),"#fff",0,3.26,-1.35),...[...Array(8)].map((Ne,_e)=>c(new bn(.11,.5,8),"#fff",Math.cos(_e*.785)*.44,3.62,-1.35+Math.sin(_e*.785)*.44)),c(new Ei(.5,.44,.3,24,1,!1),"#fff",0,3.36,-1.35),...[...Array(8)].map((Ne,_e)=>c(A(.07,8),"#fff",Math.cos(_e*.785)*.44,3.9,-1.35+Math.sin(_e*.785)*.44))],_),te=P([b(1.9,.3,1.55,.05,Q,0,1.25,-1.35),...[1.15,.2].map(Ne=>c(x(.89,.89,.2,36),Q,0,1.72,Ne,E)),b(1.9,.7,.8,.08,"#bfe9f7",0,2.28,-1.35),...[...Array(8)].map((Ne,_e)=>c(A(.08,10),["#e2382c","#2f77b8","#3a9a4c","#b06fd0"][_e%4],Math.cos(_e*.785+.39)*.5,3.38,-1.35+Math.sin(_e*.785+.39)*.5))]);pt.add(Y,te);let me=[[.7,2.6,1.2],[-.8,2.2,.3],[.95,2.9,-1],[-.95,1.9,-1.9],[.2,3.5,1.6],[-.5,3.9,-1.2]].map((Ne,_e)=>{let gn=He([$e(.17,"#fffbe0",0,0,0,0,0,0,.02),$e(.17,"#fffbe0",0,0,0,0,E,0,.02)],ue);return gn.position.set(...Ne),gn.ph=_e*1.1,pt.add(gn),gn});pt.live=Ne=>me.forEach(_e=>{let gn=Bt()?.6:Math.max(0,Math.sin(Ne*2.6+_e.ph*2))**3;_e.scale.setScalar(.01+gn*1.25),_e.rotation.y=Ne*1.5}),pt.live(1)}else if(yt===13){let Lt="#f7f5ef",ft="#c9252f",Y="#25408f";pt=Ft([K("#23262b"),b(1.86,1.95,3.3,.42,Lt,0,1.85,-.5),Pt(.93,.98,1.35,Y,0,1.84,1),Pt(.8,.6,.95,Y,0,1.35,1.5),...[1.05,1.52,1.99,2.46].map(ie=>b(1.9,.235,2.5,.04,ft,0,ie,-.9)),b(1.91,1.1,1.5,.1,Y,0,2.2,.3),...U(ie=>[[.72,2.5],[.2,2.5],[-.25,2.5],[.46,2.14],[-.05,2.14],[.72,1.8],[.2,1.8],[-.25,1.8]].map(([Ce,Ke])=>$e(.15,"#ffffff",ie*.96,Ke,Ce,0,E))),b(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),b(1.3,.2,2.9,.08,ft,0,2.86,-.6),b(1.9,.16,3.4,.04,Q,0,.98,-.5),$e(.34,"#ffffff",0,2.02,2.2,-.12),...[-1.4,-.7].map(ie=>ht(.18,.18,.24,"#23262b",0,3,ie)),...O(1.5,2.36,.32,.13),ht(.05,.05,1.5,"#e2b548",0,3.5,-1.95),c(A(.1,10),"#ffd23f",0,4.28,-1.95),rt(-2.35)],2.25);let te=document.createElement("canvas");te.width=128,te.height=80;{let ie=te.getContext("2d");for(let Ce=0;Ce<7;Ce++)ie.fillStyle=Ce%2?"#f7f5ef":"#c9252f",ie.fillRect(0,Ce*80/7,128,12);ie.fillStyle="#25408f",ie.fillRect(0,0,56,46),ie.fillStyle="#fff";for(let Ce=0;Ce<4;Ce++)for(let Ke=0;Ke<5-Ce%2;Ke++)ie.beginPath(),ie.arc(7+Ke*10.5+Ce%2*5,7+Ce*10.5,2.4,0,7),ie.fill()}let me=new ms(te);me.colorSpace=Dn;let Ne=new wi(1.5,.94,8,1);{let ie=Ne.attributes.uv;for(let Ce=0;Ce<ie.count;Ce++)ie.setX(Ce,1-ie.getX(Ce))}Ne.translate(-.75,0,0),Ne.rotateY(-E);let _e=new We(Ne,new Ln({map:me,side:pi,roughness:.8}));_e.position.set(0,3.78,-1.98),_e.castShadow=!0,pt.add(_e);let gn=Ne.attributes.position.array.slice();pt.live=(ie,Ce,Ke)=>{let Ze=Ne.attributes.position,rn=Bt()?0:1;for(let Sn=0;Sn<Ze.count;Sn++){let qn=gn[Sn*3+2];Ze.setX(Sn,gn[Sn*3]+Math.sin(ie*(5+Math.min(8,Ke*.3))+qn*4.2)*.16*rn*Math.abs(qn))}Ze.needsUpdate=!0},pt.live(0,0,0)}else if(yt===14){pt=Ft([b(1.2,.3,4,.08,"#33373d",0,1.05,0),...[-1.35,1.35].map(Y=>c(x(.16,.16,2.2,12),"#8b9096",0,1.02,Y,0,0,E)),...U(Y=>[-1.35,1.35].flatMap(te=>[b(.12,.95,.12,.02,"#ffd23f",Y*.62,1.45,te-.22,.35),b(.12,.95,.12,.02,"#ffd23f",Y*.62,1.45,te+.22,-.35)])),b(1.8,.62,4.3,.16,Q,0,2.02,0),b(1.72,.34,1.35,.12,Q,0,2.42,1.3),b(1.66,.95,1.5,.22,Q,0,2.75,-.1),b(1.7,.5,1.05,.08,d,0,2.85,-.1),b(1.4,.5,.1,.05,d,0,2.84,.66,-.18),...U(Y=>b(.16,.42,1.5,.05,Q,Y*.8,2.46,-1.4)),b(1.7,.42,.16,.05,Q,0,2.46,-2.08),b(1.76,.3,.24,.06,"#c7ced5",0,1.84,2.2),b(1.1,.3,.1,.03,"#23262b",0,2.18,2.16),...[-.36,-.12,.12,.36].map(Y=>b(.1,.24,.12,.02,"#c7ced5",Y,2.18,2.18)),...U(Y=>[c(x(.18,.18,.12,16),"#fff6c9",Y*.7,2.2,2.15,E)]),...[-.54,-.18,.18,.54].map(Y=>c(x(.13,.13,.14,12),"#fff3b0",Y,3.34,.42,E)),b(1.5,.1,.12,.03,"#33373d",0,3.22,.38),...U(Y=>[ht(.1,.1,1.5,"#c7ced5",Y*.62,3.05,-.98),ht(.13,.1,.2,"#c7ced5",Y*.62,3.8,-.98)]),...$t(Q===X[2]||Q===X[4]?"#d3203a":"#ffb02e",.9,2.05,2,2.6,.26),...U(Y=>[c(A(.2,14),"#fff",Y*.34,2.72,1.98),c(A(.1,10),v,Y*.33,2.72,2.14)]),rt(-2.35)],2.25);let Lt=[];for(let Y of[-1.35,1.35])for(let te of[-1,1]){let me=Ve();me.position.set(te*1.2,1.02,Y),pt.add(me),Lt.push(me)}let ft=[-1,1].map(Y=>Jt(.13,.55,Y*.62,3.88,-.98));ft.forEach(Y=>pt.add(Y)),pt.big=Lt,pt.live=(Y,te,me)=>{Lt.forEach(_e=>_e.rotation.x+=te*me/1.02);let Ne=Math.max(0,Math.min(1.5,(me-9)/14));ft.forEach(_e=>_e.visible=Ne>.05),ne(ft,Y,Math.max(.05,Ne))},pt.live(0,0,0)}else if(yt===15){pt=Ft([K("#3a3f46"),c(x(.92,.92,2.9,32),"#f4f6f8",0,1.85,-.45,E),c(new Qs([[.92,0],[.86,.4],[.68,.85],[.4,1.25],[.14,1.5],[0,1.56]].map(Y=>new bt(...Y)),32),Q===X[5]?"#d3203a":Q,0,1.85,1,E),c(x(.95,.95,.3,32),Q===X[5]?"#d3203a":Q,0,1.85,.75,E),c(x(.95,.95,.3,32),Q===X[5]?"#d3203a":Q,0,1.85,-1.55,E),c(x(.62,.8,.5,24),"#5b6068",0,1.85,-2.05,E),...U(Y=>[-.9,-.1,.5].slice(0,2).flatMap(te=>[c(new en(.3,.07,8,20),"#aab3bb",Y*.9,2.05,te,0,E),c(x(.28,.28,.08,20),"#5cc8ff",Y*.9,2.05,te,0,0,E)])),...[[0,1],[-1,0],[1,0]].map(([Y,te])=>{let me=new ii([[0,0],[1.35,0],[1.7,.85],[1.15,.85]].map(_e=>new bt(..._e))),Ne=new Ti(me,{depth:.12,bevelEnabled:!1});return Ne.translate(0,0,-.06),Ne.rotateY(E),Ne.translate(0,.88,0),Y&&Ne.rotateZ(-Y*1.25),c(Ne,Q===X[5]?"#d3203a":Q,0,1.85,-.75)}),...U(Y=>[c(x(.24,.24,1.7,16),"#dfe6ec",Y*1.02,1,-.9,E),c(new bn(.24,.5,16),Q===X[5]?"#d3203a":Q,Y*1.02,1,.2,E),c(x(.17,.24,.2,14),"#5b6068",Y*1.02,1,-1.84,E)]),...O(1.85,2.28,.24,.11).slice(0,4),rt(-2.35)],2.25);let ft=[...[-1,1].map(Y=>Jt(.21,1.1,Y*1.02,1,-1.9,-E)),...[-1,1].map(Y=>Jt(.11,.7,Y*1.02,1,-1.9,-E,0,0,["#4aa8ff","#dff8ff"]))];ft.forEach(Y=>pt.add(Y)),pt.live=(Y,te,me)=>ne(ft,Y,.55+Math.min(1.6,me/15)),pt.live(0,0,0)}else{let Lt=Ue||M,ft=(_e,gn,ie,Ce,Ke,Ze,rn=0,Sn=0,qn=0)=>c(new Ei(0,_e,gn,6).toNonIndexed(),ie,Ce,Ke,Ze,rn,Sn,qn),Y=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];pt=Ft([K("#4a3f78"),b(1.9,.26,4.2,.06,Q,0,1.02,0),b(1.7,.5,2.9,.1,"#d9ccff",0,1.3,-.5),...O(1.5,2.12,.28,.12),rt(-2.35)],2.25);let te=He([c(new Ei(.92,.92,3.1,8).toNonIndexed(),"#cfe9ff",0,1.9,-.45,E,0,0),c(new Ei(.3,.92,.95,8).toNonIndexed(),"#ffd0ea",0,1.9,1.57,E),ft(.4,1.5,Y[2],0,3.1,.6),ft(.3,1.1,Y[0],.42,2.9,-.1,0,0,-.4),ft(.3,1.1,Y[1],-.42,2.9,-.1,0,0,.4),ft(.36,1.3,Y[3],0,3.05,-.9,-.25),ft(.3,1,Y[4],.4,2.85,-1.6,-.2,0,-.35),ft(.3,1,Y[0],-.4,2.85,-1.6,-.2,0,.35)].map(_e=>(_e.computeVertexNormals(),_e)),Lt);te.castShadow=!0,pt.add(te);let me=[[1,2.4,.9],[-1,2.1,.1],[1,1.8,-.9],[-.9,2.8,-1.7],[0,3.9,.6],[0,2.5,1.9]].map((_e,gn)=>{let ie=He([$e(.16,Y[gn%5],0,0,0,0,0,0,.02),$e(.16,"#ffffff",0,0,0,0,E,0,.02)],ue);return ie.position.set(..._e),ie.ph=gn,pt.add(ie),ie}),Ne=new Se;pt.live=_e=>{Lt!==M&&(Ne.setHSL((Bt()?.1:_e*.09)%1,.55,.8),Lt.color.copy(Ne)),me.forEach(gn=>{let ie=Bt()?.6:Math.max(0,Math.sin(_e*2.3+gn.ph*1.9))**3;gn.scale.setScalar(.01+ie*1.3),gn.rotation.y=_e})},pt.live(1)}return pt}function Rn(yt,Q){let jt=[rt(-1.4)],Ht=(ft="#23262b")=>b(1.7,.36,2.5,.12,ft,0,.75,0),pt;if(yt===10){pt=Ft([...mt(Q,2.6),...$t("#ffb02e",1,1.45,1.2,1.9,.3),...ae("#22252b",9,.4),...[0,1,2,3].map(Y=>c(A(.24,8),Y%2?"#ff7a1f":"#ffd23f",Math.sin(Y*2.4)*.4,1.82,(Y-1.5)*.55))],1.3);let ft=[-.7,0,.7].map((Y,te)=>Jt(.2,.62,(te-1)*.3,1.85,Y));return ft.forEach(Y=>pt.add(Y)),pt.live=(Y,te,me)=>ne(ft,Y,.8+Math.min(.8,me/30)),pt.live(0,0,0),pt}if(yt===11){pt=Ft([Ht("#17181c"),b(1.84,.5,2.5,.12,"#1c2a4a",0,1.15,0),b(1.88,.16,2.45,.04,Q,0,1.15,0),...[-.72,0,.72].flatMap(Y=>[c(x(.5,.5,1.1,22),"#3a3f46",0,1.9,Y),c(x(.52,.52,.5,22),"#ffe23f",0,1.9,Y),c(x(.16,.16,.26,12),"#dfe6ec",0,2.55,Y)]),...jt],1.3);let ft=[Kt([0,2.68,.72],[0,2.68,0],.35),Kt([0,2.68,0],[0,2.68,-.72],.35)];return ft.flat().forEach(Y=>pt.add(Y)),pt.live=Y=>xe(ft,Y+.4),pt.live(0),pt}if(yt===12)return pt=Ft([...mt(Q,2.6)],1.3),pt.add(He([...ae("#fff",13,.34),...[-.5,.4].map(ft=>b(.9,.3,.45,.06,"#fff",ft>0?.2:-.2,2.02,ft,0,.4)),b(.24,.8,2.66,.07,"#fff",.9,1.45,0),b(.24,.8,2.66,.07,"#fff",-.9,1.45,0),...[-1.3,1.3].map(ft=>b(2,.8,.24,.07,"#fff",0,1.45,ft))],_),P([b(2.06,.26,2.4,.05,Q,0,1.3,0)])),pt;if(yt===13)return Ft([Ht(),b(1.84,1.85,2.5,.3,"#f7f5ef",0,1.8,0),...[1.05,1.52,1.99,2.46].map(ft=>b(1.88,.235,2.44,.04,"#c9252f",0,ft,0)),...V(3,2.2,.5,-.72,.72,.48),b(1.3,.18,2.2,.08,"#25408f",0,2.76,0),b(1.9,.14,2.4,.03,Q,0,.98,0),...jt],1.3);if(yt===14){pt=Ft([b(1.2,.3,2.3,.08,"#33373d",0,1,0),b(1.8,.5,2.5,.14,Q,0,1.75,0),...U(Y=>b(.16,.5,2.5,.05,Q,Y*.82,2.15,0)),...[-1.17,1.17].map(Y=>b(1.8,.5,.16,.05,Q,0,2.15,Y)),c(A(.42,14),"#ffd23f",.25,2.3,.5),c(A(.42,14),"#e2382c",-.3,2.3,-.1),c(A(.42,14),"#2f77b8",.25,2.3,-.6),...jt],1.3);let ft=[-1,1].map(Y=>{let te=Ve(.86,.56);return te.position.set(Y*1.16,.86,0),pt.add(te),te});return pt.live=(Y,te,me)=>ft.forEach(Ne=>Ne.rotation.x+=te*me/.86),pt}if(yt===15)return Ft([Ht("#3a3f46"),...U(ft=>[c(x(.44,.44,2.1,22),ft>0?"#dfe6ec":"#f4f6f8",ft*.47,1.42,0,E),c(A(.44,18),ft>0?"#dfe6ec":"#f4f6f8",ft*.47,1.42,1.02),c(x(.46,.46,.2,22),Q===X[5]?"#d3203a":Q,ft*.47,1.42,-.3,E)]),c(x(.44,.44,2.1,22),Q===X[5]?"#d3203a":Q,0,2.15,0,E),c(A(.44,18),Q===X[5]?"#d3203a":Q,0,2.15,1.02),...jt],1.3);let Lt=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];return pt=Ft([...mt(Q,2.6)],1.3),pt.add(He([...Array(8)].map((ft,Y)=>{let te=c(new Ei(0,.34,1.15-Y%3*.2,6).toNonIndexed(),Lt[Y%5],(Y%2-.5)*.75,1.85,(Y>>1)*.62-.93,(Y%3-1)*.25,0,(Y%2-.5)*-.5);return te.computeVertexNormals(),te}),Ue||M)),pt}function Wo(yt,Q,jt=0){yt.ups?.removeFromParent();let Ht=yt.ups=new _n;yt.add(Ht);let pt=jt===14?.98:1.02,Lt=jt===14?2.55:jt===15?1.75:jt===10?1.5:.85,ft=jt===14?-1.6:-1.95,Y=[],te=[];for(let ie=0;ie<Q[0];ie++)for(let Ce of[-1,1]){let Ke=P([c(x(.13,.17,.75,14),"#c3cbd2",0,0,0,E),c(new en(.16,.04,8,16),"#e2b548",0,0,-.36)]);Ke.position.set(Ce*pt,Lt+ie*.36,ft),Ht.add(Ke);let Ze=Jt(.13+Q[0]*.012,.62+Q[0]*.1,Ce*pt,Lt+ie*.36,ft-.36,-E);Y.push(Ze),Ht.add(Ze)}if(Q[1]){let ie=.85+Q[1]*.28,Ce=P([c(new en(.26,.1,10,18,Math.PI),"#e8433c",0,0,0,E,0,0),...U(Ke=>[c(x(.1,.1,.22,12),"#e8433c",Ke*.26,0,.1,E),c(x(.105,.105,.14,12),"#ffffff",Ke*.26,0,.26,E)])]);Ce.scale.setScalar(ie),Ce.position.set(0,.58,2.62),Ht.add(Ce);for(let Ke=0;Ke<Q[1];Ke++){let Ze=He([c(new en(.34,.035,6,20,Math.PI),"#7fd8ff",0,0,0,E)],oe);Ze.position.set(0,.58,3),Ht.add(Ze),te.push(Ze)}}if(Q[2])for(let ie of yt.wheels||[]){let Ce=P([...Array(2+Q[2])].map((Ke,Ze)=>c(new en(.15+Q[2]*.02,.045,6,14),"#3fc27a",0,Ze*.1,0,E)));Ce.position.set(ie.position.x*1.34,.74,ie.position.z),Ht.add(Ce)}let me=null,Ne=null,_e=null,gn=jt===14?2.75:jt===15?2.3:1.95;if(Q[3]){let ie=1.55+Q[3]*.5,Ce=(Ke,Ze,rn,Sn,qn)=>{let _a=new ii;_a.moveTo(0,-Ze*.5),_a.bezierCurveTo(Ke*.4,-Ze*.75,Ke*.85,-Ze*.6,Ke,0),_a.bezierCurveTo(Ke*.9,Ze*.5,Ke*.4,Ze*.6,0,Ze*.5),_a.closePath();let uf=new Ti(_a,{depth:.07,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:8});return uf.rotateX(-E),c(uf,rn,0,Sn,qn)};me=[-1,1].map(Ke=>{let Ze=new _n,rn=P([Ce(ie,.95,"#ffffff",.1,.25),Ce(ie*.86,.8,"#bfe6ff",.03,-.3),Ce(ie*.68,.7,"#ffffff",-.04,-.75),...Q[3]>1?[Ce(ie*.5,.3,"#ffc933",.2,.3)]:[],...Q[3]>2?[c(A(.14,10),"#ffc933",ie*.97,.16,.25)]:[]]);return Ke<0&&(rn.scale.x=-1),rn.traverse(Sn=>{Sn.material&&Ke<0&&(Sn.material=Sn.material.clone(),Sn.material.side=pi)}),Ze.add(rn),Ze.position.set(Ke*.86,gn,-.15),Ze.s=Ke,Ht.add(Ze),Ze})}if(Q[4]){let ie=.72+Q[4]*.14,Ce=P([c(x(.1,.1,.9,12),"#e2b548",0,0,-.35,E),c(x(.34,.1,.5,20),"#ff86bd",0,0,.3,E),c(new en(.34,.05,8,22),"#ffffff",0,0,.55),c(x(.3,.3,.03,18),"#a8375f",0,0,.5,E),c(A(.24,14),"#5cc8ff",0,.02,-.8),b(.08,.5,.1,.02,"#8b9096",-.05,-.28,-.3)]);Ce.scale.setScalar(ie),Ce.position.set(jt===14?.72:.92,jt===14?2.95:jt===15?2.75:2.3,jt===14?.9:1.2),Ce.rotation.x=-.12,Ht.add(Ce),_e=[...Array(Q[4])].map((Ke,Ze)=>{let rn=He([c(A(.15,10),Ze%2?"#ffd0ea":"#dff4ff",0,0,0)],oe);return Ht.add(rn),rn}),_e.at9=[Ce.position.x,Ce.position.y+.1,Ce.position.z+.6]}if(Q[5]){let ie=new _n,Ce=-.72,Ke=jt===14?-1.2:-1.75,Ze=jt===14?2.6:1.6;Ht.add(P([c(x(.05,.06,2,8),"#8b9096",Ce,Ze+1,Ke)]));let rn=.42+Q[5]*.1;ie.add(P([c(new Ai(rn,18,8,0,Math.PI*2,0,1.15).scale(1,-1,1).rotateX(E),"#ffffff",0,0,rn*.2),c(new Ai(rn*1.03,18,8,0,Math.PI*2,0,1.15).rotateX(-E),"#e2b548",0,0,rn*.16),c(new en(rn*.93,.05,8,24),"#e2b548",0,0,-rn*.2),c(x(.025,.025,rn*.9,6),"#8b9096",0,0,-rn*.3,E)]));let Sn=He([c(A(.13,10),"#ffd23f",0,0,-rn*.75)],ue);ie.add(Sn),ie.position.set(Ce,Ze+2.1,Ke),ie.rotation.x=.25,ie.lamp=Sn,Ne=ie,Ht.add(ie)}return Ht.live=(ie,Ce,Ke)=>{let Ze=Bt();if(me)for(let rn of me)rn.rotation.z=rn.s*(Ht.fly?.18+(Ze?0:Math.sin(ie*7)*.34):.42+(Ze?0:Math.sin(ie*2)*.05));Ne&&(Ne.rotation.y=Ze?.6:ie*1.1,Ne.lamp.scale.setScalar(Ze?1:.75+.45*Math.max(0,Math.sin(ie*5)))),_e&&_e.forEach((rn,Sn)=>{let qn=Ze?.3+Sn*.2:(ie*.45+Sn/_e.length)%1;rn.position.set(_e.at9[0]+Math.sin(qn*7+Sn)*.15,_e.at9[1]+qn*1.1,_e.at9[2]+qn*.5),rn.scale.setScalar(.4+qn),rn.visible=qn<.93}),ne(Y,ie,.35+Math.min(1.5,Ke/16)),te.forEach((rn,Sn)=>{let qn=Bt()?.5:(ie*.9+Sn/te.length)%1;rn.scale.setScalar((.8+qn*1.5)*(1+Q[1]*.12)),rn.position.z=2.95+qn*1.5,rn.visible=qn<.92})},Ht.live(0,0,0),Ht}let qp=(yt,Q,jt,Ht)=>{yt.live?.(Q,jt,Ht),yt.ups?.live?.(Q,jt,Ht)};function Xp(yt,Q){if(!yt)return fe(Q);if(yt>9)return fn(yt,Q);let jt=Q===X[5],Ht=g||(jt?"#d3203a":"#fff7e6"),pt=Q===X[6]?"#d3203a":"#23262b",Lt;return yt===1?Lt=[K(pt),c(x(.8,.8,2.7,32),Q,0,1.68,.55,E),c(x(.84,.84,.45,32),"#23262b",0,1.68,1.85,E),c(x(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,E),b(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),b(1.84,.7,.8,.08,d,0,2.2,-1.35),b(2.25,.2,2,.09,Q,0,2.95,-1.35),b(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),ht(.24,.24,.55,"#23262b",0,2.6,1.5),ht(.62,.22,.62,"#23262b",0,3.15,1.5),ht(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Y=>c(x(.83,.83,.12,32),"#e2b548",0,1.68,Y,E)),c(A(.34,16),"#e2b548",0,2.5,.6),ht(.05,.05,.4,"#e2b548",0,2.6,-.2),c(A(.2,12),"#ffd23f",0,2.55,-.2),b(.5,.5,.42,.06,Q,0,2.35,2.02),c(x(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,E),...[-3,-2,-1,0,1,2,3].map(Y=>b(.13,1.05,.13,.03,Q,Y*.25,.52,2.42-Math.abs(Y)*.07,.62,0,Y*-.05)),b(1.75,.16,.2,.04,Q,0,.95,2.2),...O(1.86,2.08,.24,.12),rt(-2.35)]:yt===2?Lt=[K(pt),b(1.52,1.2,1,.22,Q,0,1.5,1.72),b(1.86,2.05,1.15,.16,Q,0,1.95,.75),b(1.9,.62,.62,.06,l,0,2.42,.75),b(1.45,.62,.1,.05,l,0,2.42,1.32),b(1.95,.2,1.35,.08,pt,0,3.02,.75),b(1.5,1.72,2.35,.14,Q,0,1.78,-1.02),b(1.54,.26,2.3,.05,Ht,0,1.42,-1.02),b(1.56,.26,.9,.05,Ht,0,1.42,1.72),b(1.9,.26,1.17,.05,Ht,0,1.42,.75),...[-.5,-1.05,-1.6].map(Y=>b(1.56,.5,.36,.04,"#3a3f46",0,2.1,Y)),b(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),ht(.16,.16,.3,"#23262b",0,2.85,-.4),...U(Y=>[b(.07,.07,4.3,.02,"#e6ebef",Y*.88,1.42,-.05),...[-1.9,-.9,1.4].map(te=>b(.06,.62,.06,.02,"#e6ebef",Y*.88,1.12,te))]),...le(.72,2.24),c(x(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,E),...O(1.72,2.2,.3,.12),...U(Y=>c(x(.07,.13,.4,10),"#e2b548",Y*.3,3.2,1.05,E)),rt(-2.35)]:yt===3?Lt=[K(pt),b(1.86,1.95,3.3,.42,Q,0,1.85,-.5),Pt(.93,.98,1.35,Q,0,1.84,1),Pt(.8,.6,.95,Q,0,1.35,1.5),b(1.89,.2,3.2,.05,Ht,0,1.32,-.5),b(1.89,.1,3.2,.03,Ht,0,1.6,-.5),b(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),...V(4,2.24,.52,-1.85,.72,.46),b(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Y=>ht(.18,.18,.24,"#23262b",0,3,Y)),c(x(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,E),...O(1.6,2.36,.32,.13),rt(-2.35)]:yt===4?Lt=[K("#5b6068",3.9),b(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),Pt(.93,.98,2.35,"#f7f9fb",0,1.72,.12),Pt(.945,.3,2.36,Q,0,1.3,.12),b(1.9,.3,2.45,.1,Q,0,1.3,-.95),Pt(.62,.46,1.05,l,0,2.2,.72),...V(4,2.1,.34,-1.95,.52,.34,l),b(1.1,.1,2.2,.05,Q,0,2.72,-.95),...U(Y=>Pt(.16,.1,.3,"#fff6c9",Y*.5,1.55,1.98,14)),...O(1.5,2.32,.26,.11),rt(-2.35)]:yt===5?Lt=[K(pt),b(1.86,1.75,4.1,.2,Q,0,1.82,0),b(1.7,.75,4.3,.22,Q,0,1.4,0),b(1.89,.22,4.12,.05,Ht,0,1.5,0),b(1.5,.6,.12,.06,l,0,2.3,2.05,-.08),b(1.9,.46,.5,.06,l,0,2.32,1.5),...[-1.5,-.75,0].map(Y=>b(1.9,.42,.5,.05,"#3a3f46",0,2.28,Y)),b(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...U(Y=>[ht(.13,.13,.3,"#a5623c",Y*.45,2.95,-.9),b(.08,1.15,.08,.02,"#3a3f46",Y*.42,3.2,-.55,.75),b(.08,1.15,.08,.02,"#3a3f46",Y*.42,3.9,-.55,-.75)]),b(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...q(1.32,2.18,.6),...O(1.78,2.12,.32,.13),rt(-2.35)]:yt===6?Lt=[K(pt,4),b(1.86,1,4.1,.3,Q,0,1.35,0),b(1.89,.14,4,.04,"#e2b548",0,1.82,0),b(1.76,1.05,3.9,.22,L,0,2.3,0),...V(5,2.34,.66,-1.5,.75,.54,d,1.82),b(1.3,.68,.12,.06,d,0,2.36,1.95),b(1.98,.2,4.25,.09,Q,0,2.94,0),b(1.2,.26,2.6,.1,L,0,3.12,0),b(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),c(A(.14,10),"#e2b548",0,4.42,-1.85),c(x(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,E),b(1.1,.28,.14,.04,v,0,3.12,1.35),...O(1.58,2.08,.32,.13),rt(-2.35)]:yt===7?Lt=[K("#3a3f46"),b(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),b(1.9,.3,4.22,.04,Q,0,1.42,0),...[.95,1.12,2.72].map(Y=>b(1.89,.05,4.2,.02,"#98a2ab",0,Y,0)),...V(3,2.22,.62,-1.5,1.05,.62,l),...[-.98,.07].map(Y=>b(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Y)),b(1.72,.85,.12,.08,l,0,2.3,2.08),b(.95,.26,.1,.04,v,0,2.78,2.1),c(x(.14,.14,.12,18),Q,-.28,2.78,2.13,E),b(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),b(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...q(1.1,2.14,.62),...O(1.62,2.12,.32,.13),rt(-2.35)]:yt===8?Lt=[K(pt,4.2),b(1.42,1.15,2.3,.2,Q,0,1.52,.85),b(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),b(1.86,2.3,1.45,.15,Q,0,2.05,-1.2),b(1.9,.72,.85,.07,d,0,2.6,-1.2),b(1.4,.6,.1,.05,d,0,2.62,-.46),b(2.1,.22,1.75,.1,pt,0,3.26,-1.2),c(x(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),ht(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Y=>b(1.45,.5,.24,.03,"#3a3f46",0,1.6,Y)),...le(.74,2.16),...O(1.56,2.02,.26,.12),rt(-2.3)]:Lt=[K(pt),b(1.8,1.75,2.4,.15,Q,0,1.8,-1),b(1.86,2,1.2,.16,Q,0,1.95,.65),b(1.9,.62,.7,.06,d,0,2.42,.65),b(1.45,.62,.1,.05,d,0,2.42,1.24),b(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),b(1.84,.24,2.4,.05,Ht,0,1.45,-1),...[-.5,-1.1,-1.7].map(Y=>b(1.84,.5,.34,.04,"#3a3f46",0,2.1,Y)),b(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),ht(.16,.16,.3,"#23262b",0,2.9,-.5),c(x(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),c(x(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),c(x(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),c(x(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...U(Y=>[c(A(.3,10),"#ffffff",Y*1.15,.42,1.9),c(A(.22,10),"#eef6fb",Y*1.3,.62,1.5)]),...O(1.9,1.56,.34,.14),rt(-2.35)],Ft(Lt,2.25)}function Yp(yt,Q){if(yt>9)return Rn(yt,Q);let jt=g||(Q===X[5]?"#d3203a":"#fff7e6"),Ht=(ft=2.5)=>b(1.7,.36,ft,.12,"#23262b",0,.75,0),pt=[rt(-1.4)],Lt;if(yt===1)Lt=[...mt(Q,2.6),...[-.45,0,.45].flatMap(ft=>[c(x(.22,.22,2.1,14),"#a5673f",ft,1.5,0,E),c(x(.17,.17,2.14,14),"#ecc899",ft,1.5,0,E)]),...[-.22,.22].map(ft=>c(x(.22,.22,2.1,14),"#8d5a34",ft,1.86,0,E))];else if(yt===2||yt===9)Lt=[Ht(),c(x(.78,.78,2.3,30),yt===9?"#f7f9fb":"#d7dde2",0,1.7,0,E),...[-.75,.75].map(ft=>c(x(.81,.81,.16,30),Q,0,1.7,ft,E)),ht(.26,.26,.26,"#5b6068",0,2.5,0),...pt];else if(yt===3)Lt=[Ht(),b(1.84,1.85,2.5,.3,Q,0,1.8,0),b(1.88,.2,2.4,.05,jt,0,1.32,0),...V(3,2.15,.54,-.72,.72,.48),b(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...pt];else if(yt===4)Lt=[Ht(2.3),b(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),b(1.9,.3,2.5,.08,Q,0,1.3,0),...V(4,2.1,.34,-.8,.53,.34,l),b(1.1,.1,2.1,.05,Q,0,2.72,0),...pt];else if(yt===5)Lt=[Ht(),b(1.84,1.7,2.5,.14,Q,0,1.8,0),b(1.88,.2,2.48,.04,jt,0,1.5,0),...[-.7,0,.7].map(ft=>b(1.88,.7,.4,.04,"#e9edf0",0,2,ft)),b(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...pt];else if(yt===6)Lt=[Ht(),b(1.84,.8,2.5,.2,Q,0,1.25,0),b(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...U(ft=>[-1.05,-.35,.35,1.05].map(Y=>b(.12,1.2,.12,.03,L,ft*.8,2.2,Y))),b(1.98,.2,2.65,.09,Q,0,2.86,0),...U(ft=>[c(A(.4,14),ft>0?"#ffb3c1":"#ffe06b",0,1.95,ft*.62),c(A(.07,8),v,.14,2.02,ft*.62+.36),c(A(.07,8),v,-.14,2.02,ft*.62+.36)]),...pt];else if(yt===7)Lt=[Ht(),b(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),b(1.9,.3,2.52,.04,Q,0,1.42,0),...V(2,2.2,.6,-.72,1.44,.6,l),b(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),b(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...pt];else if(yt===8)Lt=[Ht(),b(1.75,.24,2.5,.06,"#c98d5c",0,1,0),b(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),b(.8,.75,.8,.06,Q,.35,1.5,-.6),b(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...pt];else return Ft([...mt(Q,2.6),...ae("#22252b",7,.4).map(ft=>ft.scale(1,1,.75))],1.3);return Ft(Lt,1.3)}return{engineK:Xp,tenderK:Yp,upsK:Wo,liveK:qp,flame3:Jt,lick:ne}})(),Ct=["#e2b548","#dfe6ec","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff5c5c"],Gt=["#ff5c5c","#ffb03f","#5fdc78","#5cb8ff","#c58bff"],xt=l=>[-1,1].flatMap(d=>l(d)),ot=(l,d,v,L,b,U,O,q,K=0,V=0,ht=0)=>c(S(l,d,v,L),b,U,O,q,K,V,ht),Ut="#1a1210",Ie=(l,d=.45,v=5)=>{let L=new ii;for(let b=0;b<v*2;b++){let U=b*Math.PI/v,O=b%2?l*d:l;L[b?"lineTo":"moveTo"](Math.sin(U)*O,Math.cos(U)*O)}return L.closePath(),L},ze=l=>{let d=new ii;return d.moveTo(0,-l),d.bezierCurveTo(-1.6*l,.1*l,-l,1.2*l,-.45*l,l),d.quadraticCurveTo(-.1*l,.9*l,0,.5*l),d.quadraticCurveTo(.1*l,.9*l,.45*l,l),d.bezierCurveTo(l,1.2*l,1.6*l,.1*l,0,-l),d},we=(l,d=.12)=>{let v=new Ti(l,{depth:d,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10});return v.translate(0,0,-d/2),v},G=(l,d=1)=>[...[0,1,2,3,4,5].map(v=>c(A(.2*d,10),l,Math.sin(v*1.047)*.3*d,Math.cos(v*1.047)*.3*d,0,0,0,0,1,1,.5)),c(A(.2*d,10),"#ffd23f",0,0,.06*d)],Tn=[3.16,3.2,3.12,2.95,2.75,2.84,3.24,3.02,3.36,3.12,3.15,2.62,3.16,2.96,3.24,2.77,2.15],ke=[-1.35,-1.35,.75,.55,-1.2,1.3,1,.7,-1.45,.65,-1.35,-.75,-1,.35,-.2,.2,-1.85],un=[2.3,2.3,2.3,2.3,2.42,2.25,2.2,2.2,2.12,2.35,2.3,2.42,2.3,2.3,2.35,2.5,2.2],kt=[1.55,1.5,-.4,-1.2,0,0,0,0,1.2,-.5,1.55,0,1.55,-1.2,-.9,0,0],mn=[null,l=>[...[-3,-2,-1,0,1,2,3].map(d=>ot(.13,.85,.12,.03,l,d*.24,-.45,.1-Math.abs(d)*.07,.6,0,d*-.05)),ot(1.6,.14,.16,.04,l,0,-.05,-.08)],()=>xt(l=>[c(A(.34,16),"#ffffff",l*.4,1.5,.02),c(A(.18,12),Ut,l*.38,1.5,.27),c(A(.06,8),"#ffffff",l*.38+.06,1.58,.43)]),()=>G("#ff86bd",1.25),()=>[c(we(Ie(.5)),"#ffd23f")],()=>[c(new bn(.55,.9,20),"#7d93a8",0,.1,.2,E,0,0,1,1,.7),...[-2,-1,0,1,2].map(l=>c(new bn(.08,.2,6),"#ffffff",l*.16,-.12,.38-Math.abs(l)*.07,Math.PI)),c(new bn(.3,.6,4),"#7d93a8",0,.6,-.1,0,0,0,.3,1,1),...xt(l=>[c(A(.1,8),"#ffffff",l*.3,.28,.2),c(A(.05,8),Ut,l*.33,.28,.28)])],()=>[c(A(.42,16),"#f2a65a",0,0,.05),...xt(l=>[c(new bn(.16,.32,4),"#f2a65a",l*.25,.4,.05,0,.8,-l*.2),c(A(.06,8),Ut,l*.15,.08,.44),c(x(.012,.012,.5,4),Ut,l*.42,-.06,.38,0,0,E+l*.15),c(x(.012,.012,.5,4),Ut,l*.42,-.14,.38,0,0,E-l*.1)]),c(A(.07,8),"#ff6f91",0,-.05,.48)],()=>[...xt(l=>[c(new bn(.32,.6,12),"#ff5fa2",l*.32,0,0,0,0,l*E,1,1,.55)]),c(A(.17,10),"#ffb3d2",0,0,.06)]],ce=[null,l=>[c(x(.62,.34,.55,24),l,0,.2,0),c(x(.5,.5,.06,20),Ut,0,.47,0)],()=>[c(we(ze(.42),.22),"#ff5c8a",0,.45,0)],()=>[c(x(.3,.3,.2,16),"#ffd23f",0,.1,0),...[...Array(8)].map((l,d)=>c(A(.2,10),"#ffffff",Math.cos(d*.785)*.42,.14,Math.sin(d*.785)*.42,0,0,0,1,.45,1))],()=>[c(x(.5,.42,.34,20,1,!0),"#ffc933",0,.14,0),c(x(.41,.41,.3,20),"#ffc933",0,.13,0),...[...Array(8)].map((l,d)=>c(new bn(.13,.34,6),"#ffc933",Math.cos(d*.785)*.44,.42,Math.sin(d*.785)*.44)),...[...Array(8)].map((l,d)=>c(A(.06,8),d%2?"#d3203a":"#2f77b8",Math.cos(d*.785+.39)*.47,.14,Math.sin(d*.785+.39)*.47))]],ye=(l,d=.2,v="#f2b632",L=Math.round(l*17))=>{let b=new ii,U=Math.PI*2/L;for(let K=0;K<L;K++)for(let[V,ht]of[[-.29,-.075],[-.16,.085],[.16,.085],[.29,-.075]]){let Pt=(K+V)*U;b[K||V>-.29?"lineTo":"moveTo"](Math.cos(Pt)*(l+ht),Math.sin(Pt)*(l+ht))}b.closePath();let O=new Cs;if(O.absarc(0,0,.085,0,Math.PI*2,!0),b.holes.push(O),l>.5)for(let K=0;K<4;K++){let V=new Cs;V.absarc(Math.cos(K*E+.785)*l*.55,Math.sin(K*E+.785)*l*.55,l*.17,0,Math.PI*2,!0),b.holes.push(V)}let q=new Ti(b,{depth:d,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});return q.translate(0,0,-d/2),c(q,v)},D=[null,()=>[c(x(.05,.05,1.1,8),"#8a5a33",0,.55,0),ot(.05,.45,.75,.02,"#3fc27a",0,.85,-.38)],()=>[c(x(.3,.36,.14,18),"#8a5a33",0,.07,0),c(A(.46,20),"#4aa3e0",0,.6,0),...[[.3,.75,.25],[-.3,.7,.22],[0,.4,-.4],[.3,.45,-.25],[-.1,.95,.15]].map(l=>c(A(.2,10),"#5fc46a",...l,0,0,0,1,.8,1))],()=>[c(x(.3,.34,.14,16),"#d3203a",0,.07,0),c(x(.24,.24,.55,12),"#fff1a8",0,.42,0),...[0,1,2,3].map(l=>ot(.05,.58,.05,.01,Ut,Math.cos(l*E+.78)*.26,.42,Math.sin(l*E+.78)*.26)),c(new bn(.36,.28,12),"#d3203a",0,.83,0),c(new en(.12,.03,6,14),Ut,0,1.03,0)],()=>[ot(.8,.6,.7,.04,"#fff3d6",0,.3,0),c(H(.85,1,.5).rotateY(E),"#d9432f",0,.58,0),ot(.2,.36,.05,.02,"#6b3f1f",0,.2,.36)],()=>{let l=new ii;return l.moveTo(-.4,-.35),l.lineTo(.4,-.35),l.lineTo(.4,-.1),l.absarc(.5,.02,.15,-2.3,2.3,!1),l.lineTo(.4,.4),l.lineTo(.1,.4),l.absarc(0,.5,.15,-.8,3.94,!1),l.lineTo(-.4,.4),l.closePath(),[c(we(l,.24),"#a66bdb",0,.4,0)]},()=>[c(x(.42,.46,.16,20),"#33373d",0,.08,0),c(x(.32,.34,.36,18),"#3aa0ff",0,.32,0),c(A(.32,16),"#3aa0ff",0,.5,0)],()=>[ot(.75,.75,.75,.08,"#ffd23f",0,.38,0)],()=>[ot(.75,.75,.75,.08,"#8fd3f4",0,.38,0)],()=>[c(x(.02,.02,1.1,4),"#ffffff",-.12,.5,0,0,0,.2),c(x(.02,.02,1.1,4),"#ffffff",.12,.55,0,0,0,-.2),c(A(.38,16),"#ff86bd",-.32,1.25,0,0,0,0,1,1.18,1),c(A(.38,16),"#5cc8ff",.34,1.4,.05,0,0,0,1,1.18,1)],()=>[ot(.85,.68,.75,.03,"#d99a57",0,.34,0),...[.1,.58].map(l=>ot(.9,.1,.8,.02,"#a5713a",0,l,0)),ot(.9,.1,.8,.02,"#a5713a",0,.34,0,0,0,.6)],()=>[ye(.5,.2).translate(0,.62,0)],()=>[c(x(.05,.05,.2,6),"#8a5a33",0,.95,0),c(new Qs([[.02,.9],[.2,.85],[.27,.6],[.3,.4],[.45,.2],[.44,.16]].map(l=>new bt(...l)),20),"#ffc933",0,0,0),c(A(.1,10),"#c98a12",0,.16,0)]],T={7:["A","#d3203a"],8:["3","#1c4f8f"]},J=[()=>ae("#22252b",9,.4),()=>lt[1](),()=>lt[2](),()=>lt[6](),()=>ae(Qt,11,.34),()=>ae("#f2b632",9,.38),()=>[-.75,0,.75].flatMap((l,d)=>[c(A(.44,12),"#ef7a1a",(d%2-.5)*.3,1.6,l,0,0,0,1,.8,1),c(x(.05,.07,.2,6),"#3f8a3f",(d%2-.5)*.3,2,l)]),()=>[-.7,0,.7].flatMap((l,d)=>{let v=["#b5794a","#e8c49a","#8a5636"][d];return[c(A(.36,10),v,0,1.55,l),c(A(.28,10),v,0,2.05,l),...xt(L=>[c(A(.11,8),v,L*.22,2.27,l),c(A(.04,6),Ut,.27,2.1,l+L*.1)]),c(A(.12,8),"#fff0dc",.24,2,l)]})],St=[null,null,null,()=>lt[0](),()=>lt[3](),()=>lt[9](),()=>[c(x(.42,.42,1.9,18),"#ffffff",0,1.75,-.1,E),c(new bn(.42,.8,18),"#d3203a",0,1.75,1.24,E),...[0,1,2,3].map(l=>ot(.07,.5,.55,.02,"#d3203a",Math.cos(l*E+.78)*.5,1.75+Math.sin(l*E+.78)*.5,-.9,0,0,l*E-.78)),c(A(.17,10),"#4aa3cf",0,2.12,.4)],()=>[c(A(.7,14),"#5fae4f",0,1.7,-.2,0,0,0,.8,.8,1.3),c(x(.2,.32,.95,12),"#5fae4f",0,2.35,.65,.45),c(A(.34,12),"#5fae4f",0,2.85,.95,0,0,0,.9,.85,1.3),c(new bn(.24,1,10),"#5fae4f",0,1.7,-1.3,-E),...[-.8,-.35,.1,.5].map((l,d)=>c(new bn(.16,.34,4),"#ffd23f",0,2.35+(d===3?.25:0)-Math.abs(l+.2)*.16,l)),...xt(l=>[c(A(.06,8),Ut,l*.2,2.95,1.2)])],()=>[ot(1.55,.3,2.5,.05,"#7a5230",0,1.35,0),...[[-.4,.8,"#ff5fa2"],[.4,.5,"#ffd23f"],[-.35,-.1,"#ffffff"],[.4,-.4,"#b06fd0"],[-.4,-.9,"#f2902f"],[.35,-1,"#e2382c"]].flatMap(([l,d,v])=>at(v,l,d,.8).map(L=>L.translate(0,1.4,0)))],()=>[c(x(.78,.78,.6,26),"#ffe1ec",0,1.6,0),c(x(.8,.8,.14,26),"#ff86bd",0,1.88,0),c(x(.5,.5,.5,24),"#ffe1ec",0,2.15,0),c(x(.52,.52,.12,24),"#ff86bd",0,2.4,0),...[0,1,2].map(l=>c(x(.04,.04,.35,8),Gt[l],Math.cos(l*2.1)*.25,2.6,Math.sin(l*2.1)*.25)),...[0,1,2].map(l=>c(A(.07,8),"#ffb020",Math.cos(l*2.1)*.25,2.84,Math.sin(l*2.1)*.25)),...[...Array(8)].map((l,d)=>c(A(.1,8),"#e2382c",Math.cos(d*.785)*.66,1.98,Math.sin(d*.785)*.66))]],dt=(l,d="-13 -13 26 26")=>{let v=document.createElement("canvas");v.width=v.height=128;let L=new ms(v);L.colorSpace=Dn,L.anisotropy=4;let b=new Image;return b.onload=()=>{p||(v.getContext("2d").drawImage(b,0,0,128,128),L.needsUpdate=!0,Ee=2)},b.src="data:image/svg+xml;charset=utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="${d}">${l}</svg>`),L},Nt=(l,d,v)=>{let L=document.createElement("canvas");L.width=256,L.height=80;let b=L.getContext("2d");v&&(b.fillStyle=v,b.beginPath(),b.roundRect(3,3,250,74,18),b.fill(),b.lineWidth=5,b.strokeStyle="#2a1520",b.stroke()),b.fillStyle=d,b.textAlign="center",b.textBaseline="middle";let U=54;do b.font=`800 ${U}px "Baloo 2","Trebuchet MS",sans-serif`,U-=3;while(b.measureText(l).width>226&&U>16);b.fillText(l,128,44);let O=new ms(L);return O.colorSpace=Dn,O},Ot=(l,d,v,L,b,U)=>{let O=new We(new wi(d,v),new Ln({map:l,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));return O.position.set(L,b,U),O.rotation.y=L>0?E:-E,O},ct=new ho,ut=[null,["#e23b32","#ffd3cc"],["#e2b548","#fff3bd"],["#ffffff","#8b939b"],null],_t=(l,d,v=16)=>new bn(l,d,v),F=(l,d,v=Math.PI*2,L=22)=>new en(l,d,8,L,v),et=(l,d,v=0,L=0,b=0)=>l.map(U=>U.scale(d,d,d).translate(v,L,b)),j=(l,d,v,L)=>l.map(b=>b.translate(d,v,L)),It=(l,d)=>l.map(v=>v.rotateY(d)),vt=(l,d)=>[...Array(l)].flatMap((v,L)=>d(L,L/l*Math.PI*2)),Tt=(l,d,v,L=.065)=>xt(b=>[c(A(L,8),Ut,b*l,d,v)]),re=(l="#ff5fa2",d="#ffb3d2")=>[...xt(v=>[c(_t(.32,.6,12),l,v*.32,0,0,0,0,v*E,1,1,.55),ot(.17,.5,.07,.03,l,v*.17,-.34,-.02,0,0,v*.4)]),c(A(.17,10),d,0,0,.06)],Oe=()=>[c(F(.46,.06,Math.PI),"#ffd23f",0,0,0,-E+.25),...[-2,-1,0,1,2].flatMap(l=>{let d=l*.5,v=.7-Math.abs(l)*.13,L=Math.sin(d)*.46,b=Math.cos(d)*.46-.02;return[c(_t(.11,v,8),"#ffd23f",L,v/2,b),c(A(.065,8),l%2?"#5cc8ff":"#ff5fa2",L,v+.02,b)]}),c(A(.1,10),"#ff4f86",0,.16,.53)],Et=()=>[c(x(.12,.12,.3,8),"#8a5a33",0,.15,0),...[[.58,.62,.5],[.45,.55,.85],[.3,.5,1.18]].map(([l,d,v])=>c(_t(l,d,14),"#2f9e52",0,v,0)),...vt(9,(l,d)=>{let v=l%3,L=[.5,.38,.24][v],b=[.32,.68,1.05][v];return[c(A(.07,8),Gt[l%5],Math.cos(d*2.3)*L,b,Math.sin(d*2.3)*L)]}),c(we(Ie(.2),.07),"#ffd23f",0,1.5,0)],he=(l=!0)=>[c(A(.42,16),"#ffffff",0,.38,0),c(A(.31,14),"#ffffff",0,.92,0),c(F(.25,.07),"#e2382c",0,.7,0,E),c(_t(.06,.3,8),"#ff9a3c",0,.92,.42,E),...Tt(.12,1,.27,.045),c(A(.045,6),Ut,0,.5,.41),c(A(.045,6),Ut,0,.3,.41),...l?[c(x(.3,.3,.05,16),Ut,0,1.16,0),c(x(.2,.2,.3,16),Ut,0,1.3,0),c(x(.21,.21,.08,16),"#e2382c",0,1.21,0)]:[]],Pe=(l=!0)=>[...vt(7,(d,v)=>[c(A(.3,10),d%2?"#ef7a1a":"#ff9a3c",Math.cos(v)*.22,.38,Math.sin(v)*.22,0,0,0,.85,1.15,.85)]),c(x(.05,.08,.24,8),"#3f8a3f",.03,.78,0,0,0,-.2),...l?[...xt(d=>[c(new bn(.1,.14,3),"#3a1a08",d*.17,.48,.47,0,0,0,1,1,.4)]),ot(.34,.09,.06,.02,"#3a1a08",0,.26,.48),...[-.1,.1].map(d=>ot(.07,.07,.07,.01,"#ff9a3c",d,.3,.49))]:[]],qt=()=>[c(A(.4,16),"#ffffff",0,.05,0,0,0,0,.85,1,.95),c(A(.27,12),"#ffe6ef",0,-.14,.32),...xt(l=>[c(_t(.1,.28,8),"#ffffff",l*.2,.46,-.02),c(A(.03,6),"#c98aa0",l*.09,-.1,.57)]),c(_t(.09,.62,10),"#ffc933",0,.66,.2,.32),...Tt(.27,.1,.27,.07),...["#ff86bd","#b57bea","#5cc8ff","#ffd23f"].map((l,d)=>c(A(.16,8),l,(d%2-.5)*.12,.44-d*.17,-.2-d*.07))],nn=()=>[c(A(.36,14),"#ffffff",0,.62,-.05,0,0,0,.85,.85,1.35),...[[-.18,.24],[.18,.24],[-.18,-.34],[.18,-.34]].map(([l,d])=>c(x(.08,.09,.45,8),"#ffffff",l,.22,d)),...et(qt(),.72,0,1.12,.42),...["#ff86bd","#b57bea","#5cc8ff"].map((l,d)=>c(A(.13,8),l,(d-1)*.07,.68-d*.13,-.58-d*.03,0,0,0,1,1.3,1))],Cn=(l,d="#ffffff",v=!1)=>[c(A(.34,12),l,0,.3,-.06),c(A(.28,14),l,0,.76,.08),...xt(L=>[v?c(A(.13,8),"#8a5636",L*.28,.74,.05,0,0,0,.6,1.5,1):c(_t(.1,.22,4),l,L*.16,1.05,.05),c(A(.1,8),d,L*.17,.1,.25)]),c(A(.1,8),d,0,.69,.31),c(A(.04,6),v?Ut:"#ff6f91",0,.73,.41),...Tt(.11,.83,.33,.045)],ki=()=>[c(A(.38,16),"#ffffff",0,0,0),...xt(l=>[c(A(.13,10),"#ffffff",l*.17,.55,-.05,0,0,-l*.12,1,2.5,.7),c(A(.07,8),"#ffb3d2",l*.17,.55,.05,0,0,-l*.12,1,3,.5),c(A(.13,8),"#ffffff",l*.1,-.12,.3)]),c(A(.06,8),"#ff86bd",0,-.03,.41),...Tt(.16,.1,.33),ot(.13,.13,.04,.01,"#ffffff",0,-.26,.34)],la=()=>[ot(.8,.6,.8,.04,"#d9c8ff",0,.3,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].flatMap(([l,d])=>[c(x(.17,.17,.85,12),"#c9b2ff",l*.4,.42,d*.4),c(_t(.24,.42,12),"#ff86bd",l*.4,1.05,d*.4)]),c(x(.2,.2,.5,12),"#efe6ff",0,.8,0),c(_t(.29,.5,12),"#ff5fa2",0,1.28,0),c(x(.015,.015,.3,4),"#8a5a33",0,1.62,0),ot(.02,.12,.2,.01,"#ffd23f",0,1.7,.1),ot(.24,.34,.06,.03,"#8a5a33",0,.17,.42),...xt(l=>[ot(.1,.14,.04,.02,"#5cc8ff",l*.26,.36,.41)])],ca=()=>[c(x(.34,.38,.1,20),"#ffd9e8",0,.05,0),c(x(.045,.04,.6,8),"#ffe0c2",0,.38,0),c(x(.045,.04,.42,8),"#ffe0c2",.16,.5,0,0,0,1.1),c(x(.44,.5,.07,22),"#ff9fcb",0,.72,0),c(x(.34,.42,.06,22),"#ffc2dd",0,.78,0),c(x(.11,.13,.3,12),"#ff5fa2",0,.92,0),c(A(.15,12),"#ffe0c2",0,1.2,0),c(A(.155,12),"#7a4a2a",0,1.23,-.03),c(A(.08,8),"#7a4a2a",0,1.41,-.03),...xt(l=>[c(x(.035,.035,.34,8),"#ffe0c2",l*.2,1.16,0,0,0,-l*.75),c(x(.03,.03,.28,8),"#ffe0c2",l*.2,1.42,0,0,0,l*.7)]),...Tt(.06,1.2,.14,.022)],Ao=(l="#c58bff",d="#ffd23f")=>xt(v=>[c(A(.4,12),l,v*.42,.24,0,0,0,-v*.55,1.25,.8,.14),c(A(.3,12),l,v*.33,-.26,0,0,0,v*.5,1.15,.85,.14),c(A(.15,8),d,v*.5,.3,.05,0,0,0,1,1,.3),c(A(.1,8),"#ff86bd",v*.38,-.3,.05,0,0,0,1,1,.3)]),Ro=()=>[...vt(6,l=>[c(x(.075,.075,.14,10),l%2?"#ffffff":"#e2382c",0,.07+l*.14,0)]),...vt(5,l=>{let d=l/4*Math.PI;return[c(A(.08,8),l%2?"#e2382c":"#ffffff",.17-Math.cos(d)*.17,.86+Math.sin(d)*.17,0)]})],Co=()=>[c(_t(.3,.75,14),"#e0a45c",0,.37,0,Math.PI),...[["#ff9fcb",-.17,.85,0],["#a8e6cf",.17,.85,.02],["#fff3d6",0,1.1,0]].map(([l,d,v,L])=>c(A(.27,12),l,d,v,L)),c(A(.09,8),"#e2382c",0,1.4,0)],ts=(l,d)=>[c(A(.25,14),l,0,.3,0,0,0,0,1,1.28,1),c(F(.235,.035),d,0,.34,0,E),c(F(.2,.03),d,0,.17,0,E)],ha=()=>[c(A(.3,14),"#ffffff",0,.62,0),c(x(.3,.36,.5,16),"#ffffff",0,.36,0),...vt(6,(l,d)=>[c(A(.12,8),"#ffffff",Math.cos(d)*.27,.12,Math.sin(d)*.27)]),...Tt(.11,.66,.27,.055),c(A(.06,8),"#ff86bd",0,.5,.31)],Fs=(l="#b57bea",d=1)=>et([ot(.75,.6,.75,.05,l,0,.3,0),ot(.82,.16,.82,.04,l,0,.62,0),ot(.16,.72,.84,.02,"#ffd23f",0,.35,0),ot(.84,.72,.16,.02,"#ffd23f",0,.35,0),...j(et(re("#ffd23f","#ffe58a"),.7),0,.9,0)],d),Io=()=>xt(l=>[c(x(.035,.05,.55,6),"#8a5a33",l*.22,.52,-.05,0,0,-l*.5),c(x(.03,.03,.28,6),"#8a5a33",l*.42,.66,-.05,0,0,-l*1.2),c(x(.03,.03,.24,6),"#8a5a33",l*.3,.78,-.05,0,0,l*.3)]);mn.push(()=>j(et(qt(),1.3),0,-.12,.22),()=>[c(A(.38,16),"#a8743f",0,.05,0,0,0,0,.9,1,.95),c(A(.25,12),"#d3a473",0,-.12,.27),c(A(.13,12),"#ff2f2f",0,-.03,.53),...Io(),...xt(l=>[c(A(.12,8),"#a8743f",l*.4,.24,-.05,0,0,-l*.5,1.5,.7,.5)]),...Tt(.17,.19,.32)],()=>et(Oe(),1,0,-.1,-.3),()=>[...Ao(),c(A(.09,8),"#3a2b4a",0,0,.06,0,0,0,1,4,1),...xt(l=>[c(x(.015,.015,.3,4),Ut,l*.1,.48,.06,0,0,-l*.4),c(A(.04,6),Ut,l*.17,.63,.06)])],()=>et(Pe(),1.15,0,-.45,-.1),()=>[c(F(.42,.15),"#2f9e52",0,.05,.02),...vt(8,(l,d)=>[c(A(.07,8),l%2?"#e2382c":"#ffd23f",Math.cos(d)*.42,.05+Math.sin(d)*.42,.16)]),...j(et(re("#e2382c","#ff6a5a"),.7),0,-.36,.17)],()=>j(ki(),0,0,.05),()=>[c(we(ze(.46),.2),"#ff4f86")],()=>[c(A(.42,16),"#3fb56a",0,.08,0),c(A(.3,12),"#57cf80",0,-.1,.34,0,0,0,1.1,.75,1),...xt(l=>[c(A(.12,10),"#ffffff",l*.2,.36,.2),c(A(.06,8),Ut,l*.2,.38,.3),c(_t(.09,.36,8),"#ffd23f",l*.3,.56,-.12,0,0,-l*.35),c(A(.045,6),Ut,l*.1,0,.62),c(_t(.05,.13,6),"#ffffff",l*.17,-.3,.5,Math.PI)]),...[0,1,2].map(l=>c(_t(.1,.24,4),"#ffd23f",0,.56-l*.1,-.1-l*.14))]),ce.push(()=>[c(F(.42,.14),"#ffffff",0,.1,0,E),c(_t(.42,.75,16),"#e2382c",0,.48,0),c(_t(.2,.5,10),"#e2382c",.17,.84,0,0,0,-1.1),c(A(.14,10),"#ffffff",.42,.76,0)],()=>[c(x(.8,.8,.07,22),"#4a2f73",0,.05,0),c(_t(.45,.85,16),"#5b3a8c",0,.48,0),c(_t(.16,.42,10),"#5b3a8c",.07,.98,0,0,0,-.5),c(x(.45,.47,.14,18),"#ff9a3c",0,.15,0),ot(.24,.2,.06,.03,"#ffd23f",0,.15,.45)],()=>[...["#5cc8ff","#ffd23f","#ff86bd","#5fdc78"].map((l,d)=>c(x(.4-.1*(d+1)+.001,.4-.1*d,.25,16),l,0,.14+d*.25,0)),c(A(.15,10),"#ff5c8a",0,1.14,0)],()=>j(et(re(),1.35),0,.45,0),()=>j(et(Co(),.85),0,0,0),()=>[c(x(.55,.55,.06,20),Ut,0,.06,0,0,0,0,1.25,1,.8),c(A(.5,16),"#23262b",0,.16,0,0,0,0,1.3,1,.55),c(F(.62,.045,Math.PI),"#ffd23f",0,.14,.27,0,0,0,1.02,.8,1),c(A(.15,10),"#ffffff",0,.36,.28),ot(.17,.12,.1,.02,"#ffffff",0,.22,.31),...Tt(.06,.37,.41,.035)],()=>et(Oe(),1.1,0,.05,-.1),()=>[c(x(.62,.62,.07,22),Ut,0,.05,0),c(x(.42,.38,.7,20),"#33373d",0,.42,0),c(x(.4,.4,.16,20),"#e2382c",0,.18,0)]),Ct.push("#f2a6a0","#2fd0c4","#e8433c","#3a3f46","#ffffff"),J.push(()=>[["#ff86bd",-.45,.9],["#ffffff",.4,.8],["#c58bff",0,.35],["#ffd23f",-.5,-.1],["#ff5c5c",.5,-.05],["#ff86bd",0,-.5],["#5cc8ff",-.45,-.95],["#ffffff",.45,-.9]].flatMap(([l,d,v])=>j(at(l,d,v,.85),0,1.15,0)),()=>[[-.4,.75,"#ff9fcb"],[.4,.75,"#fff3d6"],[-.4,0,"#c9a2ff"],[.4,0,"#ff9fcb"],[-.4,-.75,"#a8e6cf"],[.4,-.75,"#ffd23f"]].flatMap(([l,d,v])=>[c(x(.3,.22,.34,12),"#8a5636",l,1.5,d),c(A(.33,12),v,l,1.74,d,0,0,0,1,.7,1),c(A(.2,10),v,l,1.96,d,0,0,0,1,.8,1),c(A(.08,8),"#e2382c",l,2.14,d)]),()=>[["#8fd3f4","#ff86bd"],["#ffd23f","#a66bdb"],["#ff9fcb","#ffffff"],["#a8e6cf","#ff7a2e"],["#c9a2ff","#ffd23f"],["#ffb37a","#5cc8ff"]].flatMap(([l,d],v)=>j(et(ts(l,d),1.2),(v%2-.5)*.8,1.25,(1-(v>>1))*.8)),()=>[-.9,-.3,.3,.9].flatMap((l,d)=>j(et(Ro(),1.05),(d%2-.5)*.7-.1,1.25,l)),()=>[["#ff4f86",-.35,.75],["#ffb3d2",.35,.4],["#ff86bd",-.3,0],["#ff4f86",.35,-.4],["#ffb3d2",-.3,-.8]].map(([l,d,v])=>c(we(ze(.34),.24),l,d,1.75,v,0,.25)),()=>["#f2a65a","#8b8f99","#ffffff"].flatMap((l,d)=>j(Cn(l,d===2?"#ffe0ea":"#ffffff"),0,1.25,(1-d)*.85)),()=>[["#ffb3c7",-.35,.75],["#fff0d9",.35,.4],["#c9a2ff",-.3,-.05],["#8fe0d4",.35,-.45],["#ffb3c7",-.3,-.85]].flatMap(([l,d,v],L)=>j(et(It(vt(5,b=>{let U=(b-2)*.42;return[c(A(.12,8),l,Math.sin(U)*.22,Math.cos(U)*.24,0,0,0,-U,1,2.4,.8)]}),E+(L-2)*.3),1.45),d,1.58,v)),()=>[.75,-.1,-.95].flatMap((l,d)=>j(et(he(d!==1),.85),0,1.2,l)),()=>[...[.6,-.6].flatMap((l,d)=>[c(x(.72,.72,.14,24),"#d99a4b",0,1.62,l,.35),c(x(.63,.63,.15,24),"#ffcf4a",0,1.64,l,.35),...vt(5,(v,L)=>[c(x(.12,.12,.06,10),"#d3352b",Math.cos(L+d)*.38,1.73-Math.sin(L+d)*.13,l+Math.sin(L+d)*.36,.35)])])]),St.push(()=>j(et(la(),1.45),0,1.15,0),()=>[...j(et(Et(),1.25),0,1.15,0),...j(Fs("#e2382c",.6),0,1.2,1.05),...j(Fs("#3a9ad9",.6),0,1.2,-1.05)],()=>j(et(he(),1.35),0,1.15,0),()=>[c(x(.85,.9,.2,26),"#b57bea",0,1.35,0),c(x(.1,.1,1.5,10),"#ffc933",0,2.1,0),...vt(8,(l,d)=>[c(new bn(1,.6,3,1,!1,0,Math.PI/4).rotateY(d),l%2?"#ffffff":"#ff86bd",0,3.05,0)]),c(A(.13,10),"#ffd23f",0,3.4,0),...vt(4,(l,d)=>[c(x(.03,.03,1.3,6),"#ffc933",Math.cos(d)*.62,2.1,Math.sin(d)*.62),...j(It(et(nn(),.55),-d),Math.cos(d)*.62,1.6+l%2*.2,Math.sin(d)*.62)])],()=>[c(x(.7,.5,.5,20),"#8fe0ff",0,1.5,0),c(x(.74,.74,.1,20),"#ffffff",0,1.78,0),...[["#ff9fcb",-.35,.25],["#8a5636",.35,.25],["#fff3d6",0,-.32]].map(([l,d,v])=>c(A(.46,14),l,d,2.05,v)),c(A(.4,14),"#a8e6cf",0,2.5,.02),c(A(.14,10),"#e2382c",0,2.95,0),c(x(.08,.08,.9,10),"#e0a45c",.38,2.6,-.2,0,0,-.4),...[1.25,-1.25].map(l=>c(A(.28,10),l>0?"#ffd23f":"#ff86bd",0,1.55,l))],()=>[ot(1.3,1.1,1.5,.05,"#5b4a8c",0,1.75,0),c(H(1.5,1.55,.85).rotateY(E),"#2f2547",0,2.28,0),ot(.3,.55,.06,.03,"#2a1a40",0,1.5,.76),...xt(l=>[ot(.26,.3,.06,.02,"#ffd23f",l*.42,1.95,.76),ot(.06,.3,.3,.02,"#ffd23f",l*.66,1.95,-.3),ot(.06,.3,.3,.02,"#ffd23f",l*.66,1.95,.35)]),ot(.22,.6,.22,.03,"#3a2f57",.4,2.95,-.45),...j(et(ha(),.85),0,1.2,1.2),...j(et(Pe(),.75),0,1.2,-1.15)],()=>[ot(1,.55,2,.14,"#8a5636",0,1.5,0),c(_t(.52,.9,4),"#8a5636",0,1.55,1.25,E,E/2,0,1,1,.8),ot(1.05,.4,.5,.06,"#a8683f",0,1.9,-.8),ot(1.06,.1,2.05,.03,"#ffd23f",0,1.72,0),c(x(.06,.06,1.9,8),"#6b431d",0,2.5,.1),c(x(.75,.75,1,16,1,!0,-.7,1.4),"#ffffff",0,2.55,-.4),c(x(.76,.76,.16,16,1,!0,-.7,1.4),"#e2382c",0,2.72,-.4),c(x(.76,.76,.16,16,1,!0,-.7,1.4),"#e2382c",0,2.38,-.4),ot(.04,.3,.5,.01,Ut,0,3.3,-.15),c(A(.09,8),"#ffffff",.03,3.31,-.15)],()=>j(et(nn(),1.45),0,1.1,0)),D.push(()=>Fs(),Et,()=>et(Pe(),1.15),ca,()=>[c(x(.05,.05,.3,6),"#8b959e",0,.12,0),c(A(.45,18),"#cfd8de",0,.66,0),...vt(26,l=>{let d=1-2*(l+.5)/26,v=Math.sqrt(1-d*d),L=l*2.4;return[c(A(.085,6),Gt[l%5],Math.cos(L)*v*.43,.66+d*.43,Math.sin(L)*v*.43)]})],()=>et(Cn("#e8c49a","#ffffff",!0),.95),()=>et(he(),.8),()=>et(la(),.72),()=>[c(x(.05,.05,1.3,8),"#8a5a33",0,.65,0),ot(.05,.6,.95,.02,"#23262b",0,1,-.5),...xt(l=>[c(A(.15,10),"#ffffff",l*.03,1.08,-.5,0,0,0,.35,1,1),ot(.03,.07,.5,.01,"#ffffff",l*.035,.86,-.5,.5),ot(.03,.07,.5,.01,"#ffffff",l*.035,.86,-.5,-.5)])],()=>et(nn(),.8));for(let l of[["#ff6fa8","#ffe0ee"],["#2fc4b8","#d9fff9"],["#5fae4f","#ffffff"],["#ff4f86","#ffffff"],["#5b3a8c","#ffffff"],["#ff86bd","#ffffff"],["#3d8fc4","#ffffff"]])ut.push(l);let Gi=l=>xt(d=>l().map(v=>v.rotateY(d*E).translate(d*.17,0,0))),ua={7:()=>Gi(()=>G("#ff86bd",.75)),8:()=>Gi(()=>[c(we(ze(.24),.05),"#ff4f86")]),9:()=>Gi(()=>[c(we(Ie(.33),.05),"#ffc933")]),10:()=>Gi(()=>vt(6,(l,d)=>[c(A(.1,8),Gt[l%5],Math.cos(d)*.24,Math.sin(d)*.24,0,0,0,0,1,1,.5)]).concat(c(A(.11,8),"#ff4f86",0,0,0,0,0,0,1,1,.6))),11:()=>Gi(()=>[0,1,2].map(l=>ot(.08,.64,.05,.02,"#3d8fc4",0,0,.01,0,0,l*Math.PI/3)))},Po=[,,,,,(l,d)=>[c(A(.13,10),["#e2382c","#3fc25f","#ffd23f"][(l+6)%3],0,0,.03)],(l,d)=>[0,1,2].map(v=>c(_t(.07,[.42,.3,.5][v],6),"#d6f0ff",(v-1)*.17,-[.42,.3,.5][v]/2+.08,.02,Math.PI)),()=>[c(we(ze(.15),.05),"#ff4f86")],()=>[c(we(Ie(.2),.05),"#ffd23f")],()=>et(Pe(),.34,0,-.13,.02),()=>G("#ff86bd",.42),(l,d)=>vt(5,v=>[c(A(.065,8),"#ffffff",(v-2)*.14,-Math.cos((v-2)*.75)*.1+.03,.03)]),()=>et(re(),.34)],Os=(l,d,v,L)=>{let b=Po[l.lights];if(b)for(let U of[-1,1])for(let O=-2;O<=2;O++)L.push(...b(O,U).map(q=>q.rotateY(U*E).translate(U*(v+.06),1.82,O*d*.42)))},Lo=[null,()=>[[-.55,2.5,"#ff86bd"],[0,3,"#ffd23f"],[.55,2.55,"#5cc8ff"]].flatMap(([l,d,v])=>[c(x(.015,.015,d-.6,4),"#ffffff",l*.5,d/2+.25,-.35,0,0,-l*.35),c(A(.4,14),v,l,d,-.45,0,0,0,1,1.18,1)]),()=>j(It(et(re(),2),Math.PI),0,.75,-.12),()=>Gt.flatMap((l,d)=>vt(9,v=>[ot(.16,.05,.34,.02,l,(d-2)*.24+Math.sin(v*.8+d)*.07,.75-v*.05+Math.sin(v*.9+d*1.3)*.12,-.15-v*.3,Math.cos(v*.9+d*1.3)*.3)])),()=>[[-.45,-.75],[.1,-1.15],[.5,-.8]].flatMap(([l,d],v)=>[c(x(.015,.015,-d,4),"#8a7a6a",l/2,.22,d/2,E-.35,0,0),c(x(.17,.17,.38,14),"#cfd8de",l,-.5,d,E,0,.3),c(x(.176,.176,.18,14),Gt[v*2],l,-.5,d,E,0,.3)]),()=>[[.16,0,.3],[.24,-.25,.42],[.3,-.55,.6],[.33,-.85,.85],[.27,-1.08,1.1]].map(([l,d,v])=>c(A(l,12),"#f0842b",0,v,d)).concat(c(A(.2,12),"#ffffff",0,1.34,-1.2),c(_t(.14,.3,10),"#ffffff",0,1.55,-1.24)),()=>[...[[.5,-.1,.35],[.42,-.45,.32],[.33,-.8,.36],[.24,-1.1,.5],[.17,-1.33,.7]].map(([l,d,v],L)=>c(A(l,14),L%2?"#36cdbb":"#2fb8a8",0,v,d,0,0,0,1,.8,1)),...xt(l=>[c(A(.34,12),"#4fe0cd",l*.34,1.05,-1.45,0,0,-l*.7,.75,1.35,.22)])],()=>j(It(et(Ao("#ff9fcb","#ffffff"),2.3),Math.PI),0,1.15,-.15),()=>[-2,-1,0,1,2].flatMap(l=>[c(x(.02,.02,1.2,4),"#8a7a6a",l*.28,1.05,-.2-Math.abs(l)*.03,0,0,-l*.28),c(we(Ie(.26),.06),Gt[l+2],l*.46,1.75-Math.abs(l)*.14,-.2),c(we(Ie(.14),.1),"#ffffff",l*.46,1.75-Math.abs(l)*.14,-.2)]),()=>j(Fs("#3a9a4c",1.25),0,.05,-.5)],No=(l,d)=>{if(!Lo[d.tail])return;let v=P(Lo[d.tail]());v.position.set(0,.95,-1.72),v.name="tail",l.add(v)};function Do(l,d){let v=l.userData.body;v.updateWorldMatrix(!0,!1);let L=s(0,9,d),b=s(0,-1,0);v.localToWorld(L),b.transformDirection(v.matrixWorld),ct.set(L,b);let U=ct.intersectObject(v,!1)[0];return U?v.worldToLocal(U.point.clone()).y:0}let Xc=(l,d)=>P([c(x(.5,.5,.26,24),l,0,0,0,0,0,E),c(x(.36,.36,.3,24),d,0,0,0,0,0,E),c(x(.13,.13,.36,12),l,0,0,0,0,0,E),c(S(.33,.65,.14,.02),l),c(S(.33,.14,.65,.02),l)]);function Uo(l,d,v=[0,0,0],L=!1){let b=X[d],U=Ct[l.trim];g=l.trim?U:null;let O=dn(l.kind,b);O.kn=l.kind,g=null;let q=l.kind<2||l.kind===12;if(!l.kind&&l.trim){let V=O.children.find(ht=>ht.material===_);V&&(V.material=_.clone(),V.material.color.set(U))}if(or(O,l.wheels),L)return O;let K=new _n;if(O.add(K),mn[l.front]){let V=P(mn[l.front](l.trim?U:"#e2b548"));V.position.set(0,l.front===2?1:.98,un[l.kind]+.12),K.add(V)}if(!q&&ce[l.chimney]){let V=ke[l.kind]+(ke[l.kind]>0?-1.25:1.25),ht=Do(O,V);if(ht>1){let Pt=P(ce[l.chimney](l.trim?U:"#e2b548"));Pt.position.set(0,ht-.03,V),K.add(Pt)}}if(q&&ce[l.chimney]){let V=P(ce[l.chimney](l.trim?U:"#e2b548"));V.position.set(0,l.kind===1?3.72:3.25,kt[l.kind]),K.add(V)}if(D[l.top]){let V=P(D[l.top]());V.position.set(0,Tn[l.kind],ke[l.kind]);let ht=T[l.top];if(ht){let Pt=dt(`<text y="1" text-anchor="middle" dominant-baseline="central" style="font:800 24px 'Trebuchet MS',sans-serif" fill="${ht[1]}">${ht[0]}</text>`);for(let le=0;le<4;le++){let ue=Ot(Pt,.7,.7,0,.38,0);ue.rotation.y=le*E,ue.position.set(Math.sin(le*E)*.381,.38,Math.cos(le*E)*.381),V.add(ue)}}V.name="top",K.add(V)}if(l.name){let V=Nt(l.name,"#2a1520","#fff");for(let ht of[-1,1]){let Pt=tt(O,1.2,-1.35,ht)||{x:ht*.95};K.add(Ot(V,1.3,.4,Pt.x+ht*.015,1.22,-1.35))}}return Yc(O,v),O}let Yc=(l,d)=>Ge(l,d,l.kn||0);function or(l,d){d&&l.wheels.forEach((v,L)=>{let[b,U]=ut[d]||[Gt[L%5],"#ffffff"],O=ua[d]?P([c(x(.5,.5,.26,24),b,0,0,0,0,0,E),c(x(.41,.41,.3,24),U,0,0,0,0,0,E),...ua[d]()]):Xc(b,U);v.geometry=O.geometry})}let w=(l,d,v,L)=>{let b=new _n;if(l.add(b),d.side&&t.sidePic){let U=dt(t.sidePic(d.side));for(let O of[-1,1])for(let q of[-.5,.5])b.add(Ot(U,.62,.62,O*(L+.012),1.44,q*v))}if(d.lights){let U=[];for(let O of[-1,1])for(let q=-2;q<=2;q++){let K=q*v*.42,V=O*(L+.06);d.lights===1&&U.push(c(A(.1,10),Gt[q+2],V,1.86,K)),d.lights===2&&U.push(c(new bn(.2,.32,3),Gt[q+2],V,1.72,K,Math.PI,0,0,.25,1,1)),d.lights===3&&q%2===0&&U.push(c(x(.12,.12,.26,10),"#fff3b0",V+O*.06,1.8,K),c(new bn(.16,.14,10),"#8a6114",V+O*.06,2,K))}if(d.lights===4)for(let O of[-1,1])for(let q=0;q<12;q++)U.push(c(x(.07,.07,v*2/12,10),q%2?"#e23b32":"#ffffff",O*(L+.05),1.86,(q-5.5)*v*2/12,E));Os(d,v,L,U),U.length&&b.add(P(U))}};function z(l,d,v){let L=X[d],b=new _n,U=([3,4,6,7].includes(l.kind)||l.kind>9)&&!l.load,O=Uo(l,d,v),q;U?(g=l.trim?Ct[l.trim]:null,q=ge(l.kind,L),g=null):q=Ft([...mt(L,2.6),...J[l.load]().map(Pt=>l.load&&l.load<3||l.load===3?Pt.scale(.9,1,.82):Pt.scale(1,1,.78))],1.3),or(q,l.wheels),w(q,l,1.2,U?.95:.99);let K,V=l.car;V<3?K=[ot(1.75,.36,3.2,.12,"#23262b",0,.75,0),ot(1.8,1.75,3.3,.16,"#fff2c2",0,1.8,0),ot(1.84,.55,3.3,.05,L,0,1.22,0),...[-1.1,-.37,.37,1.1].map(Pt=>ot(1.86,.55,.5,.06,"#bfe9f7",0,2.1,Pt)),ot(2,.2,3.5,.1,V===2?"#ffffff":L,0,2.76,0),...V===2?[-1.35,-.45,.45,1.35].map(Pt=>ot(2.03,.22,.42,.06,L,0,2.76,Pt)):[],...V===1?[-1.1,0,1.1].map(Pt=>c(we(Ie(.42)).rotateX(-E),"#ffd23f",0,2.92,Pt)):[],rt(1.72),rt(-1.72)]:K=[...mt(Vt[V]||L,3.3),...St[V]()];let ht=Ft(K,1.65);return or(ht,l.wheels),w(ht,l,1.5,V<3?.94:.99),No(ht,l),O.position.z=3.1,q.position.z=3.1-2.25-1.3-.35,ht.position.z=q.position.z-1.3-1.65-.35,b.add(O,q,ht),b.eng=O,b.wheels=[...O.wheels,...q.wheels,...ht.wheels],b}function tt(l,d,v,L,b=!1){let U=l.userData.body;U.updateWorldMatrix(!0,!1);let O=b?s(v,d,6):s(L*4,d,v),q=b?s(0,0,-1):s(-L,0,0);U.localToWorld(O),q.transformDirection(U.matrixWorld),ct.set(O,q);let K=ct.intersectObject(U,!1)[0];if(!K)return null;let V=U.worldToLocal(K.point.clone());return V.n=K.face.normal.clone(),V}m.shadowMap.enabled=!0,m.shadowMap.type=tr,m.toneMapping=uo,m.toneMappingExposure=.95;let W=new $n(40,1,.2,120);{let l=new ra(m);y.environment=l.fromScene(new qc,.04).texture,y.environmentIntensity=.55,l.dispose()}let $=new co("#fff0d8",2.6);$.position.set(7,13,8),$.castShadow=!0,$.shadow.mapSize.set(h?1024:1536,h?1024:1536),$.shadow.normalBias=.04,Object.assign($.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:2,far:34}),y.add($,$.target,new so("#fff8ec","#9a7a58",.9));let Dt=l=>new Ln({roughness:.8,...l}),Zt=new _n,At=-.14,Xt=(l,d)=>{let v=P(l,d);return Zt.add(v),v},se=[];Zt.position.y=At,y.add(Zt);{let l=R(256,256,(b,U)=>{b.fillStyle="#c9bfb2",b.fillRect(0,0,U,U);for(let O=0;O<2;O++)for(let q=0;q<2;q++)b.fillStyle=(O+q)%2?"#bdb2a4":"#cfc6ba",b.fillRect(O*128+2,q*128+2,124,124);for(let O=0;O<900;O++)b.globalAlpha=.06,b.fillStyle=O%2?"#fff":"#5a4a3a",b.fillRect(a()*U,a()*U,3,2)},[9,9]),d=new We(new wi(40,40),Dt({map:l,roughness:.55}));d.rotation.x=-E,d.receiveShadow=!0,Zt.add(d);let v=R(512,512,(b,U)=>{b.fillStyle="#e8d3b4",b.fillRect(0,0,U,U);for(let O=0;O<16;O++)for(let q=-1;q<9;q++)b.fillStyle=["#d9a878","#d29c6b","#deb084","#cf9562"][(q*7+O*3+64)%4],b.fillRect(q*64+O%2*32+2,O*32+2,60,28)},[7,2.5]);for(let b=0;b<4;b++){let U=new We(new wi(40,13),Dt({map:v}));U.position.set(Math.sin(b*E)*-20,6.5,Math.cos(b*E)*-20),U.rotation.y=b*E,Zt.add(U);let O=new _n;O.position.copy(U.position),O.rotation.y=U.rotation.y,Zt.add(O);let q=[ot(40,.9,.3,.02,"#7a4a35",0,-6,.15),ot(40,.4,.5,.02,"#7a4a35",0,6.3,.2)];for(let V of[-11,11])q.push(ot(6,4.4,.2,.05,"#ffffff",V,1,.1),ot(5.4,3.8,.25,.03,b%2?"#a9dcf5":"#bfe9f7",V,1,.12),ot(.2,4,.3,.02,"#ffffff",V,1,.14),ot(5.6,.2,.3,.02,"#ffffff",V,1,.14),ot(6.4,.3,.7,.05,"#ffffff",V,-1.3,.3));if(b%2){q.push(ot(9,3.4,.2,.05,"#8d5a34",0,1.6,.1),ot(9.6,.35,2.2,.06,"#b57a49",0,-2.4,1.2));for(let V=0;V<6;V++)q.push(ot(1.45,1,.12,.04,Gt[V%5],-4+V*1.6,-3.5,2.1),c(A(.12,8),"#ffffff",-4+V*1.6,-3.5,2.22));q.push(ot(9.3,2,2,.05,"#7a5236",0,-3.6,1.05));for(let V=0;V<5;V++)q.push(c(x(.1,.1,1.7,10),V%2?"#c9ccd1":"#d9432f",-3.4+V*1.7,1.5,.3,0,0,.12),V%2?c(new en(.28,.12,8,14,4.6),"#c9ccd1",-3.3+V*1.7,2.5,.3,0,0,2.4):ot(.9,.42,.4,.05,"#7f878e",-3.35+V*1.7,2.4,.35,0,0,.12));for(let V=0;V<7;V++)q.push(c(x(.32,.32,.6,14),X[V],-3.6+V*.9,-1.9,1.3),c(x(.34,.34,.08,14),"#e6ebef",-3.6+V*.9,-1.57,1.3))}else{q.push(ot(.5,8.8,.5,.06,"#ffd23f",-3.4,-2.1,.25),ot(.5,8.8,.5,.06,"#ffd23f",3.4,-2.1,.25),ot(7.3,.6,.5,.06,"#ffd23f",0,2.5,.25));let V=new We(new wi(6.4,8.8),new Fi({map:R(64,128,(Pt,le,ue)=>{let oe=Pt.createLinearGradient(0,0,0,ue);oe.addColorStop(0,"#7fc8f0"),oe.addColorStop(.62,"#d7f1ff"),oe.addColorStop(.63,"#8ccb62"),oe.addColorStop(1,"#6fae4b"),Pt.fillStyle=oe,Pt.fillRect(0,0,le,ue)}),toneMapped:!1}));V.position.set(0,-2.1,.05),O.add(V);let ht=P([ot(6.4,8.8,.16,.04,"#4f8fbd",0,0,0),...[0,1,2,3,4,5].map(Pt=>ot(6.2,.12,.26,.02,"#3a6f97",0,-3.6+Pt*1.45,0))]);ht.castShadow=!1,ht.position.set(0,-2.1,.16),O.add(ht),se[b/2]=ht}let K=P(q);K.castShadow=!1,O.add(K)}let L=[c(x(6.6,6.7,.1,64),"#8d949b",0,0,0),c(x(6.2,6.2,.1,64),"#b98a5c",0,.01,0)];Xt(L).receiveShadow=!0,Xt([...xt(b=>[ot(.16,.14,39.6,.03,"#8a939b",b*it,.02,0)]),...[...Array(30)].map((b,U)=>ot(2.6,.1,.42,.03,"#7a4a2c",0,.02,(U-14.5)*1.3))])}let Ae={x:0,y:1.7,z:0,d:13,a:.8,p:.3},de={...Ae},Rt={...Ae},ve={x:0,y:0,w:1,h:1},cn=1,Be=1,Ee=3,je=l=>{Object.assign(de,l);let d=Math.PI*2;if(l.a!==void 0)for(;de.a-Rt.a>Math.PI;)de.a-=d;for(;Rt.a-de.a>Math.PI;)de.a+=d};function ee(l){let d=o?1:1-Math.exp(-l*5.5),v=0;for(let b in Rt){let U=de[b]-Rt[b];v+=Math.abs(U),Rt[b]+=U*d}let L=Math.cos(Rt.p);return W.position.set(Rt.x+Math.sin(Rt.a)*L*Rt.d,Math.max(.5,Rt.y+Math.sin(Rt.p)*Rt.d),Rt.z+Math.cos(Rt.a)*L*Rt.d),W.lookAt(Rt.x,Rt.y,Rt.z),v}let Nn=[8,6],De=(l,d)=>{Nn[0]=l,Nn[1]=d;let v=Math.tan(W.fov*Math.PI/360);return Math.min(18.5,Math.max(d/2/v,l/2/(v*W.aspect))*1.08)};function mi(){let l=i.getBoundingClientRect();cn=l.width||1,Be=l.height||1,Pp();let d=n("q-c");d.style.left=ve.x+"px",d.style.top=ve.y+"px",m.setSize(ve.w,ve.h),W.aspect=ve.w/ve.h,W.updateProjectionMatrix(),Lp(),Ee=3}let In=[],lr=new Ai(1,8,6),Hi={},es=h?50:110;function Je(l,d,v="#ffffff",L=.2,b=.8,U=0,O=1){if(o&&L<.3)return;let q=In.find(K=>K.t<=0);if(!q){if(In.length>=es)return;q={o:new We(lr,null)},q.o.castShadow=!1,y.add(q.o),In.push(q)}q.o.material=Hi[v]||=new Ln({color:v,roughness:.6,emissive:v,emissiveIntensity:.25,transparent:!0,opacity:v==="#ffffff"?.8:.95}),q.o.position.copy(l),q.v=d,q.t=q.L=b,q.s=L,q.g=U,q.w=O,q.o.visible=!0}let pn=(l,d,v=9,L=3,b=.12,U=7)=>{for(let O=0;O<v;O++)Je(l.clone(),s((a()-.5)*L,a()*L*.8+.6,(a()-.5)*L),Array.isArray(d)?d[O%d.length]:d,b*(.7+a()*.7),.55+a()*.4,U)};function ai(l){let d=0;for(let v of In)if(v.t>0){d++,v.t-=l,v.v.y-=v.g*l,v.o.position.addScaledVector(v.v,l);let L=1-v.t/v.L;v.o.scale.setScalar(v.s*(1+L*v.w)*(v.t<v.L*.3?v.t/v.L/.3:1)),v.t<=0&&(v.o.visible=!1)}return d}let sn=[],Re=(l,d,v)=>{o&&(l=Math.min(l,1));let L={t:0,ms:l,f:d,end:v};return sn.push(L),L},Ii=l=>l<.5?4*l*l*l:1-(-2*l+2)**3/2,vn=(l,d)=>{let v={t:0,ms:l,f(){},end:d};return sn.push(v),v};function Mp(l){for(let d of[...sn]){d.t+=l*1e3;let v=Math.min(1,d.t/d.ms);d.f(Ii(v)),v>=1&&(sn.splice(sn.indexOf(d),1),d.end?.())}return sn.length}let Te=null,J_=null,tn=1,yn=[],Kn=null,Vi=null,K_=0,on=!1,Fo=0,$c=0,Wi=0,wn=null,cr=l=>l[Wn()*l.length|0],Wn=()=>Math.random(),si=l=>{l=[...l];for(let d=l.length-1;d>0;d--){let v=Wn()*(d+1)|0;[l[d],l[v]]=[l[v],l[d]]}return l},zu=new Fi({color:"#ffd23f",transparent:!0,depthTest:!1}),bp=new en(1,.13,8,28),Oo=[...Array(14)].map(()=>{let l=new We(bp,zu);return l.visible=!1,l.renderOrder=9,y.add(l),l}),Qn=(l,d,v,L={})=>{let b={at:l,n:d,tap:v,r:.3,on:Te,ring:!0,...L};return yn.push(b),b},gi=l=>{let d=yn.indexOf(l);d>=0&&yn.splice(d,1)},ku=new k,Zc=new k,Jc=l=>(l.on.updateWorldMatrix(!0,!1),ku.copy(l.at),l.on.localToWorld(ku)),Bs=l=>{if(!l.n)return!0;let d=Jc(l);return Zc.copy(l.n).transformDirection(l.on.matrixWorld),Zc.dot(Zc.clone().subVectors(W.position,d).normalize())>.12},Gu=l=>{let d=Jc(l).clone().project(W);return[ve.x+(d.x+1)/2*ve.w,ve.y+(1-d.y)/2*ve.h]},Hu=()=>tn<3||Wi>9;function Sp(l){let d=0;if(on&&Hu()){for(let v of yn)if(v.ring&&Bs(v)&&d<Oo.length){let L=Oo[d++];L.visible=!0,L.position.copy(Jc(v)),L.quaternion.copy(W.quaternion),L.scale.setScalar(v.r*(1+Math.sin(l*5)*.08))}}for(;d<Oo.length;d++)Oo[d].visible=!1;zu.opacity=.65+Math.sin(l*5)*.3}function Kc(l,d,v){if(!on)return!1;let L=null;for(let b of yn){if(v&&!b.rub||!Bs(b))continue;let[U,O]=Gu(b),q=Math.hypot(U-l,O-d);q<(v?44:Math.max(46,Math.min(74,Be*.1)))&&(!L||q<L.d)&&(L={t:b,d:q})}return L?(Wi=0,Ee=3,L.t.tap(L.t),!0):!1}let ns=l=>{Fo++,f("no"),An(l)},hr=l=>s(l.x,l.y,l.z),fa=(l,d=Te)=>d.localToWorld(l.clone()),ur=l=>l>0?E:-E,Vu="#aab3bb",Wu=()=>[c(x(.1,.1,.09,6),"#e2b548",0,0,0,0,0,E),c(x(.045,.045,.12,8),"#7f878e",0,0,0,0,0,E)],is=(l,d)=>{let v=n("q-tray");v.hidden=!l,l&&(vn(30,()=>Kn&&th()),v.innerHTML=l.map((L,b)=>`<button data-i="${b}" ${L.l?`aria-label="${L.l}"`:""} ${L.c?`class="${L.c}"`:""}>${L.h}</button>`).join(""),v.onclick=L=>{let b=L.target.closest("button");b&&on&&(Wi=0,Ee=3,d(+b.dataset.i,b))})},zs=l=>{l?.classList.remove("no"),l?.offsetWidth,l?.classList.add("no")},Bo=(l,d="-26 -24 52 48")=>`<svg viewBox="${d}" aria-hidden="true">${l}</svg>`,Qc='stroke="#2a1520" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"',Hn=(l,d=Te)=>(d.add(l),(Vi||=[]).push(l),l),jc=()=>{nh=0,yn=[],Vi?.forEach(l=>l.removeFromParent()),Vi=null,is(null),wn=null},xi=l=>{on=!1,Ee=3,kp(l)},Ep=(l,d,v,L,b=1)=>{let U=l.position.clone();Re(v,O=>{l.position.lerpVectors(U,d,O),l.position.y+=Math.sin(O*Math.PI)*b},L)};function zo(l,d,v){let L=Kn=new _n;L.position.set(3.1,2.05,0),L.rotation.y=E;let b=Math.min(1,3.6/l);L.scale.setScalar(b);let U=P([ot(l+.5,d+.5,.3,.12,"#5b6068",0,0,-.32),ot(l+.1,d+.1,.1,.03,"#26303a",0,0,-.16),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(K=>c(x(.09,.09,.1,10),"#e2b548",K[0]*(l/2+.12),K[1]*(d/2+.12),-.14,E)),ot(.5,.18,1.9/b,.05,"#5b6068",-l/4,-d/2+.1,-1.2/b),ot(.5,.18,1.9/b,.05,"#5b6068",l/4,-d/2+.1,-1.2/b)]);L.add(U);let O=P([ot(l+.5,d+.5,.14,.1,X[ys],(l+.5)/2,0,0),ot(.16,.5,.2,.04,"#e2b548",l+.15,0,.1),...[-1,1].map(K=>ot(l-.3,.07,.05,.02,"#fff7e6",(l+.5)/2,K*(d/2-.05),.08))]),q=new _n;return q.position.set(-(l+.5)/2,0,.06),q.add(O),L.add(q),Te.add(L),L.w=l,L.h=d,th(),f("clunk"),on=!1,vn(500,()=>{Re(700,K=>{q.rotation.y=-2.7*K},()=>{q.visible=!1,on=!0,v(L)})}),L}let th=()=>{let l=Kn.scale.x,d=Ms()?150:Be<481?104:128,v=n("q-tray").hidden?16:n("q-tray").offsetHeight+24,L=Math.tan(W.fov*Math.PI/360),b=(Kn.h+.7)*l,U=(Kn.w+.9)*l,O=Math.max(b/2/L*Be/Math.max(80,Be-d-v),U/2/(L*cn/Be)),q=(d+Be-v)/2-Be/2;je({x:3.1,y:Te.position.y+2.05+(Ms()?.25:1)*q/Be*2*L*O,z:0,a:E,p:.015,d:O})},qu=()=>{Kn?.removeFromParent(),Kn=null},Tp=()=>[[.9,-1.9],[.9,-1],[.9,.1],[.9,1.2],[.9,1.95]],eh=(l,d=.2,v="#fff6c9")=>l==="star"?c(we(Ie(d*1.35),.16),v):l==="square"?ot(d*1.8,d*1.8,.2,.04,v,0,0,0):c(x(d*1.05,d*1.05,.2,22),v,0,0,0,E),wp=l=>Bo(l==="star"?`<path d="M0 -22L6.500 -7L22 -6L10 4.500L14 20L0 11.500L-14 20L-10 4.500L-22 -6L-6.500 -7Z" fill="#fff6c9" ${Qc}/>`:l==="square"?`<rect x="-16" y="-16" width="32" height="32" rx="3" fill="#fff6c9" ${Qc}/>`:`<circle r="18" fill="#fff6c9" ${Qc}/>`),_i={wheel:{n:"Wheel",s:"Tap the jack to lift the engine!",clue:"It goes bump, bump, bump!",i:'<circle r="17" fill="#33373d" stroke="#2a1520" stroke-width="2.500"/><circle r="11" fill="#f7e6c4"/><path d="M0 -14V14M-14 0H14" stroke="#33373d" stroke-width="4"/>',start(){let l=tn>2&&Wn()<.5?-1:1,d=Te.wheels.find(oe=>oe.position.x*l>0&&oe.position.z*(Wn()<.5?1:-1)>0)||Te.wheels[1],v=d.position.z,L=d.position.clone(),b=l*(it+.24);d.rotation.z=.16,d.scale.set(1,.88,1.05),je({x:l*.8,y:.9,z:v*.8,a:ur(l)+.25*l,p:.2,d:De(5.4,4.4)});let U=P([ot(.9,.14,.7,.04,"#d3203a",0,.07,0),c(x(.16,.2,.35,12),"#d3203a",0,.26,0)]),O=P([c(x(.1,.1,.6,12),Vu,0,.2,0),ot(.5,.1,.4,.03,"#33373d",0,.52,0)]),q=v>0?-.2:.2;U.position.set(l*.95,At,q),O.position.set(l*.95,At,q),y.add(U,O),Vi=[U,O];let K=0,V=[0,1,2].map(oe=>{let Bt=P(Wu());return Bt.position.set(b-l*.02,L.y+Math.cos(oe*2.09)*.24,v+Math.sin(oe*2.09)*.24),Hn(Bt)}),ht=Qn(s(l*1.05,.3,q),null,()=>{K++,f("ratchet");let oe=Te.position.y;Re(260,Bt=>{Te.position.y=oe+.16*Bt,O.position.y=At+Te.position.y*.98}),K>2&&(gi(ht),An("Take off the nuts!"),V.forEach(Pt))},{on:y,r:.42}),Pt=(oe,Bt)=>{let Ue=Qn(oe.position.clone(),s(l,0,0),()=>{gi(Ue),f("ratchet");let He=oe.position.clone();Re(420,Fe=>{oe.position.x=He.x+l*Fe*.9,oe.rotation.x=Fe*14,oe.position.y=He.y-Fe*Fe*.5},()=>{oe.visible=!1,V.every(Fe=>!Fe.visible)&&le()})},{r:.13})},le=()=>{on=!1,f("clunk");let oe=d.position.clone();Re(900,Bt=>{d.position.set(oe.x+l*Bt*2.4,oe.y-Te.position.y*Math.min(1,Bt*2.5),oe.z+Bt*1.2),d.rotation.x=Bt*6},()=>{d.visible=!1,on=!0,An("Which wheel is the right size?");let Bt=new We(new en(.5,.04,8,30),new Fi({color:"#ffffff"}));Bt.rotation.y=E,Bt.position.copy(L),Bt.position.x=b,Hn(Bt);let Ue=si(tn>2?[.68,.84,1,1.18]:[.6,1,1.4]);wn=()=>ue(Ue.indexOf(1)),is(Ue.map(He=>({l:"Wheel",h:Bo(`<g transform="scale(${He*.92})">${_i.wheel.i}</g>`,"-25 -25 50 50")})),(He,Fe)=>{if(Ue[He]===1)return ue(He);zs(Fe),ns(Ue[He]>1?"Too big! Try another one.":"Too small! Try another one.")})})},ue=()=>{is(null),wn=null,on=!1,d.visible=!0,d.rotation.set(0,0,0),d.scale.set(1,1,1);let oe=s(l*3,.5-Te.position.y,v+.5);Re(800,Bt=>{d.position.lerpVectors(oe,L,Bt),d.rotation.x=-Bt*5},()=>{Vi.at(-1).visible=!1,f("clunk"),on=!0,An("Put the nuts back on!");let Bt=0;V.forEach((Ue,He)=>{let Fe=s(b-l*.02,L.y+Math.cos(He*2.09)*.24,v+Math.sin(He*2.09)*.24),Jt=Qn(Fe,s(l,0,0),()=>{gi(Jt),Ue.visible=!0,Ue.position.copy(Fe),f("ratchet"),Re(350,ne=>{Ue.rotation.x=-ne*10,Ue.position.x=Fe.x+l*.5*(1-ne)},()=>{if(++Bt>2){V.forEach($t=>{d.attach($t)});let ne=Te.position.y;on=!1,Re(500,$t=>{Te.position.y=ne*(1-$t),O.position.y=At+Te.position.y*.98},()=>{V.forEach($t=>$t.removeFromParent()),f("clunk"),xi("A new wheel!")})}})},{r:.13})})})}}},wash:{n:"Wash",s:"So muddy! Rub the mud away!",clue:"It is brown and sticky all over!",i:'<rect x="-19" y="-7" width="32" height="21" rx="6" fill="#ffd23f" stroke="#2a1520" stroke-width="2.500"/><circle cx="10" cy="-12" r="7" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/><circle cx="-4" cy="-14" r="5" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/>',start(){let l=tn>1?[1,-1]:[1];je({x:0,y:1.6,z:0,a:E-.35,p:.2,d:De(6,4.6)});let d=0;for(let v of l)for(let L=0;L<(tn>1?6:8);L++){let b=-1.8+L%4*1.12+Wn()*.4,U=[1.35,2.05,1.7,1.25,2.2,1.5,1.9,1.4][L]+Wn()*.15,O=tt(Te,U,b,v);if(!O)continue;let q=P([c(A(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1),c(A(.17,8),"#93683f",.02*v,.12,.2,0,0,0,.4,1,1),c(A(.13,8),"#7a5230",0,-.24,-.24,0,0,0,.4,1,1)]);q.position.copy(O),q.rotation.x=Wn()*6,Hn(q),d++;let K=tn>2?3:2,V=Qn(hr(O),s(v,0,0),()=>{let ht=performance.now();ht-(V.last||0)<110||(V.last=ht,K--,f("scrub"),pn(fa(O),["#d5f1ff","#ffffff"],5,2,.13,2),q.scale.multiplyScalar(.72),K<1&&(q.visible=!1,gi(V),--d?l.length>1&&!yn.some(Bs)&&!V.told&&An("Turn the train round!"):xi("Sparkling clean!")))},{r:.36,rub:!0,ring:tn<2})}wn=()=>{let v=yn[0];je({a:ur(v.n.x)-.3*v.n.x}),vn(500,()=>{let L=yn[0];if(L)for(let b=0;b<4;b++)L.last=0,L.tap()})}}},oil:{n:"Oil",s:"The wheels squeak! Give each one some oil!",clue:"Squeak, squeak! What a noise!",i:'<path d="M-18 14V-3H4V14Z" fill="#e8433c" stroke="#2a1520" stroke-width="2.500"/><path d="M4 2L20 -14M-14 -3Q-7 -14 0 -3" fill="none" stroke="#2a1520" stroke-width="3.500" stroke-linecap="round"/><path d="M19 -6Q26 3 19 5Q12 3 19 -6Z" fill="#2a1520"/>',start(){je({x:0,y:1.1,z:0,a:E-.3,p:.22,d:De(6,4.4)});let l=4;Te.wheels.forEach((d,v)=>{let L=Math.sign(d.position.x),b=s(L*(it+.24),d.position.y,d.position.z),U=P([c(A(.15,12),"#b5642c")]);U.position.copy(b),Hn(U);let O=2,q=Qn(b,s(L,0,0),()=>{O--,f("drip");for(let K=0;K<4;K++)Je(fa(s(b.x+L*.1,b.y+.3+K*.08,b.z)),s(0,-1.5,0),"#3a2a18",.06,.4,6);if(O<1){gi(q);let K=P([c(A(.15,12),"#ffd23f")]);K.position.copy(b),U.visible=!1,Hn(K),d.squeak=0,--l?yn.some(Bs)||An("Turn the train round!"):xi("No more squeaks!")}},{r:.3})}),wn=()=>{let d=yn[0];je({a:ur(d.n.x)-.3*d.n.x}),vn(500,()=>{d.tap(),yn.includes(d)&&d.tap()})}}},leak:{n:"Leaks",s:"Steam is leaking! Tap the holes to patch them!",clue:"Hiss! Steam comes out of the sides!",i:'<path d="M-15 6Q-26 4 -22 -6Q-22 -15 -12 -14Q-6 -24 4 -17Q16 -20 16 -8Q16 0 8 2Z" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2.500"/><rect x="-6" y="-2" width="24" height="18" rx="3" fill="#aab3bb" stroke="#2a1520" stroke-width="2.500"/>',start(){je({x:0,y:1.6,z:.1,a:E-.35,p:.2,d:De(6,4.4)});let l=si([[2.05,-1.3,1],[1.5,.2,1],[1.9,1.2,1],[1.35,-.6,1],[1.9,-.9,-1],[1.6,.6,-1],[1.4,1.4,-1]].filter(v=>tn>1||v[2]>0)).slice(0,tn>1?5:3),d=l.length;ss=[],l.forEach(([v,L,b])=>{let U=tt(Te,v,L,b)||s(b*.95,v,L),O={p:hr(U),s:b};ss.push(O);let q=P([c(A(.13,10),"#141014",0,0,0,0,0,0,.3,1,1)]);q.position.copy(U),Hn(q);let K=Qn(hr(U),s(b,0,0),()=>{gi(K),ss.splice(ss.indexOf(O),1);let V=P([ot(.07,.46,.52,.03,Vu,0,0,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(Pt=>c(A(.045,8),"#5b6068",b*.045,Pt[0]*.16,Pt[1]*.19))]);V.position.copy(U),V.position.x+=b*.02,Hn(V);let ht=V.position.x;Re(220,Pt=>{V.position.x=ht+b*(1-Pt)*.8},()=>f("hammer")),--d?yn.some(Bs)||An("Turn the train round!"):(ss=[],xi("No more leaks!"))},{r:.32})}),wn=()=>{let v=yn[0];je({a:ur(v.n.x)-.3*v.n.x}),vn(450,()=>v.tap())}}},bolts:{n:"Bolts",s:"Loose bolts! Tap them until they are tight!",clue:"Rattle, rattle! Something is loose!",i:'<path d="M16 0L8 14H-8L-16 0L-8 -14H8Z" fill="#c9d0d6" stroke="#2a1520" stroke-width="2.500"/><circle r="6.500" fill="#7f8890"/>',start(){je({x:0,y:1,z:0,a:E-.25,p:.16,d:De(6,4)});let l=tn>1?[1,-1]:[1],d=[];for(let b of l)for(let[U,O]of Tp()){let q=P(Wu().map(V=>V.scale(1.25,1.25,1.25))),K=tt(Te,U-.12,O,b)||s(b*.9,U-.12,O);q.position.copy(K),Hn(q),d.push({m:q,p:K,s:b,loose:!0})}let v=tn>2?si(d).slice(0,5):d;for(let b of d)v.includes(b)||(b.loose=!1);let L=v.length;tn>2&&An("Some bolts wobble. Find them!"),fr=v,d.forEach(b=>{let U=b.p.x;b.loose&&(b.m.position.x=U+b.s*.17);let O=2,q=Qn(hr(b.p),s(b.s,0,0),()=>{if(!b.loose){ns("That one is tight already!");return}O--,f("ratchet");let K=b.m.position.x;Re(240,V=>{b.m.rotation.x+=.35,b.m.position.x=K-b.s*.085*V}),O<1&&(b.loose=!1,gi(q),--L?fr.some(V=>V.loose&&Math.sign(V.s)===Math.sign(Math.sin(Rt.a)))||An("Turn the train round!"):(fr=[],xi("Nice and tight!")))},{r:.2,ring:b.loose})}),wn=()=>{let b=v.find(O=>O.loose),U=yn.find(O=>O.at.distanceTo(b.p)<.01);je({a:ur(b.s)-.25*b.s}),vn(450,()=>{U.tap(),yn.includes(U)&&U.tap()})}}},dents:{n:"Dents",s:"Bang out the bumps with the hammer!",clue:"Bonk! It drove into a tree!",i:'<g transform="rotate(-40)"><rect x="-3" y="-8" width="6" height="28" rx="2" fill="#bd8856" stroke="#2a1520" stroke-width="2.500"/><rect x="-14" y="-18" width="28" height="13" rx="3" fill="#8d969e" stroke="#2a1520" stroke-width="2.500"/></g>',start(){je({x:0,y:1.6,z:0,a:E-.3,p:.2,d:De(6,4.4)});let l=[[1.9,-1.5,1],[1.7,.3,1],[1.6,1.3,1],[1.9,-1,-1],[1.6,.9,-1]].filter(v=>tn>1||v[2]>0),d=l.length;l.forEach(([v,L,b])=>{let U=tt(Te,v,L,b)||s(b*.95,v,L),O=new We(new Ai(.34,18,12),Dt({color:new Se(X[ys]).multiplyScalar(.32),roughness:.5}));O.scale.set(.07,1,1.15),O.position.copy(U),Hn(O);let q=3,K=Qn(hr(U),s(b,0,0),()=>{q--,f("hammer"),pn(fa(U),"#ffd23f",5,3,.07,6);let V=O.scale.y;Re(130,ht=>{O.scale.y=V-.3*ht,O.scale.z=(V-.3*ht)*1.15}),q<1&&(gi(K),vn(140,()=>O.visible=!1),--d?yn.some(Bs)||An("Turn the train round!"):xi("Smooth again!"))},{r:.36})}),wn=()=>{let v=yn[0];je({a:ur(v.n.x)-.3*v.n.x}),vn(450,()=>{for(let L=0;L<3&&yn.includes(v);L++)v.tap()})}}},lamp:{n:"Lamp",s:"The lamp is broken! Tap it to take it out!",clue:"It cannot see in the dark!",i:'<circle r="19" fill="#ffe27a" opacity=".6"/><circle r="12" fill="#fff6c9" stroke="#2a1520" stroke-width="2.500"/>',start(){let l=tt(Te,1.02,0,1,!0),d=(l?l.z:2.2)+.1,v=cr(["round","star","square"]),L=P([ot(.7,.6,.24,.08,"#33373d",0,0,0)]),b=P([eh(v,.2,"#5b6068"),ot(.05,.3,.22,.01,Ut,.03,.02,.01,0,0,.6)]);L.position.set(0,1.05,d),b.position.set(0,1.05,d+.12),Hn(L),Hn(b),je({x:0,y:1.35,z:1.6,a:.35,p:.12,d:De(3.6,3.4)});let U=3,O=Qn(s(0,1.05,d+.2),null,()=>{if(U--,f("ratchet"),Re(200,()=>{b.rotation.z+=.09}),U<1){gi(O),on=!1,f("clunk");let q=b.position.clone();Re(700,K=>{b.position.set(q.x+K*2,q.y+K-K*K*2.4,q.z+K*1.2),b.rotation.z=K*7},()=>{b.visible=!1,on=!0;let K=P([eh(v,.2,"#0c0a0c")]);K.position.set(0,1.05,d+.035),Hn(K),An("Which lamp fits the hole?");let V=si(["round","star","square"]);wn=()=>ht();let ht=()=>{wn=null,is(null),on=!1;let Pt=P([eh(v,.2)],new Ln({color:"#fff6c9",emissive:"#ffd76a",emissiveIntensity:1.3}));Pt.position.set(1.4,2.2,d+1),Hn(Pt),Ep(Pt,s(0,1.05,d+.12),600,()=>{f("clunk"),f("ding"),xi("Shine a light!")},.3)};is(V.map(Pt=>({l:Pt+" lamp",h:wp(Pt)})),(Pt,le)=>{V[Pt]===v?ht():(zs(le),ns("That one doesn’t fit. Try another!"))})})}},{r:.34})}},pipes:{n:"Pipes",s:"Turn the pipes so the steam gets across!",clue:"The whistle has no steam!",i:'<path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#2a1520" stroke-width="15"/><path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#e08a5a" stroke-width="10"/>',start(){let[l,d]=[[3,2],[4,3],[5,4]][tn>2?2:tn>1?1:0],v=[[1,0],[0,1],[-1,0],[0,-1]],L=(K,V)=>K>=0&&V>=0&&K<l&&V<d?V*l+K:-1,b=null,U=Wn()*d|0;for(let K=0;K<400&&!b;K++){let V=[[0,U]],ht={[L(0,U)]:1};for(;V.length<30;){let[Pt,le]=V.at(-1),ue=v.map(([Bt,Ue])=>[Pt+Bt,le+Ue]).filter(([Bt,Ue])=>L(Bt,Ue)>=0&&!ht[L(Bt,Ue)]);if(Pt===l-1&&V.length>=l+(tn>1?2:1)&&Wn()<.6){b=V;break}if(!ue.length)break;let oe=cr(ue);V.push(oe),ht[L(...oe)]=1}}b||=[...Array(l)].map((K,V)=>[V,U]);let O=b.map(([K,V],ht)=>{let Pt=ht?b[ht-1]:[-1,V],le=ht<b.length-1?b[ht+1]:[l,V];return[v.findIndex(ue=>ue[0]===Pt[0]-K&&ue[1]===Pt[1]-V),v.findIndex(ue=>ue[0]===le[0]-K&&ue[1]===le[1]-V)]}),q=[...Array(l*d)].map(()=>Wn()<.45?[0,2]:[0,1]);b.forEach(([K,V],ht)=>{q[L(K,V)]=O[ht]}),zo(l+1.3,d+.3,K=>{let V=wt=>wt-(l-1)/2,ht=wt=>wt-(d-1)/2,Pt=new Ln({color:"#d98a5a",roughness:.35,metalness:.35}),le=new Ln({color:"#7fd6ff",emissive:"#3aa0ff",emissiveIntensity:.7,roughness:.3}),ue=b.at(-1)[1],oe=(wt,Kt)=>{let xe=fn=>s(v[fn][0]*.5,v[fn][1]*.5,0),$e=new Js(xe(wt),s(0,0,0),xe(Kt)),Ve=[new js((wt+2)%4===Kt?new Jr(xe(wt),xe(Kt)):$e,14,.15,10),...[wt,Kt].map(fn=>{let Rn=new en(.17,.05,8,16);return v[fn][0]?Rn.rotateY(E):Rn.rotateX(E),Rn.translate(v[fn][0]*.43,v[fn][1]*.43,0),Rn})];return new We(wo(Ve.map(fn=>{let Rn=fn.index?fn.toNonIndexed():fn;for(let Wo in Rn.attributes)["position","normal"].includes(Wo)||Rn.deleteAttribute(Wo);return Rn})),Pt)},Bt=q.map((wt,Kt)=>{let xe=oe(...wt),$e=Kt%l,Ve=Kt/l|0,fn=P([ot(.94,.94,.08,.06,"#3b4854",0,0,-.1)]);return fn.position.set(V($e),ht(Ve),0),xe.position.set(V($e),ht(Ve),.1),K.add(fn,xe),{m:xe,t:wt,r:0,x:$e,y:Ve}}),Ue=P([c(x(.42,.42,.5,18),"#d3203a",-(l+1)/2+.12,ht(U),.1,E),ot(.5,.18,.18,.04,"#e2b548",-(l+1)/2+.42,ht(U),.1)]),He=P([c(x(.16,.2,.6,14),"#ffc933",(l+1)/2-.08,ht(ue)+.16,.1),c(A(.18,12),"#ffc933",(l+1)/2-.08,ht(ue)+.5,.1),ot(.4,.18,.18,.04,"#e2b548",(l+1)/2-.36,ht(ue),.1)]);K.add(Ue,He);let Fe=wt=>wt.t.map(Kt=>(Kt+wt.r)%4),Jt=()=>{let wt=0,Kt=U,xe=2,$e=new Set;for(;;){let Ve=Bt[L(wt,Kt)];if(!Ve||$e.has(Ve))break;let fn=Fe(Ve);if(!fn.includes(xe))break;$e.add(Ve);let Rn=fn[0]===xe?fn[1]:fn[0];if(wt+=v[Rn][0],Kt+=v[Rn][1],xe=(Rn+2)%4,wt===l&&Kt===ue)return{wet:$e,ok:!0};if(L(wt,Kt)<0)break}return{wet:$e,ok:!1}},ne=()=>{let wt=Jt();return Bt.forEach(Kt=>Kt.m.material=wt.wet.has(Kt)?le:Pt),Ee=3,wt.ok&&on&&(on=!1,f("air"),vn(500,()=>{f("toot"),pn(He.localToWorld(s((l+1)/2-.08,ht(ue)+.6,.1)),"#ffffff",12,2.4,.2,-1),xi("Full steam!")})),wt};for(let wt of Bt){let Kt=wt.t;wt.r=0;do wt.r=Wn()*4|0;while(b.some(([xe,$e])=>xe===wt.x&&$e===wt.y)&&Fe(wt).every(xe=>Kt.includes(xe)));wt.m.rotation.z=wt.r*E}let $t=wt=>{wt.r=(wt.r+1)%4;let Kt=Math.round(wt.m.rotation.z/E)*E;f("knock"),Re(150,xe=>{wt.m.rotation.z=Kt+E*xe},ne)};Bt.forEach(wt=>{let Kt=s(V(wt.x),ht(wt.y),.2);Qn(Kt,null,()=>$t(wt),{on:K,ring:!1})}),ne(),wn=()=>{let wt=b.map(([xe,$e])=>Bt[L(xe,$e)]).find(xe=>{let $e=Fe(xe);return!xe.t.every(Ve=>$e.includes(Ve))});if(!wt)return;let Kt=()=>{let xe=Fe(wt);wt.t.every($e=>xe.includes($e))||($t(wt),vn(200,Kt))};Kt()}})}},cogs:{n:"Cogs",s:"Pick the cog that fits each gap!",clue:"The engine runs, but nothing turns!",i:'<g transform="translate(-7 4)scale(1.15)">@COG@</g><g transform="translate(13 -9)scale(.7)">@COG@</g>',start(){let l=tn>2?6:tn>1?5:3,d,v,L=tn>2?[.3,.42,.56,.72]:[.32,.5,.72];for(let b=0;b<4e3;b++){if(d=[...Array(l)].map(()=>cr(L)),tn<3&&d[0]===d[1]&&d[1]===d[2])continue;v=[[0,0]];let U=!0;for(let K=1;K<l&&U;K++){U=!1;for(let V=0;V<14;V++){let ht=(Wn()-.5)*2.3,[Pt,le]=v.at(-1),ue=d[K-1]+d[K],oe=[Pt+Math.cos(ht)*ue,le+Math.sin(ht)*ue];if(v.every((Bt,Ue)=>Ue===K-1||Math.hypot(Bt[0]-oe[0],Bt[1]-oe[1])>d[Ue]+d[K]+.16)){v.push(oe),U=!0;break}}}if(!U)continue;let O=v.flatMap((K,V)=>[K[0]-d[V],K[0]+d[V]]),q=v.flatMap((K,V)=>[K[1]-d[V],K[1]+d[V]]);if(Math.max(...q)-Math.min(...q)<2.6&&Math.max(...O)-Math.min(...O)<5.2){let K=(Math.max(...O)+Math.min(...O))/2,V=(Math.max(...q)+Math.min(...q))/2;v=v.map(ht=>[ht[0]-K,ht[1]-V]);break}}zo(5.6,3.1,b=>{let U=[],O=(Jt,ne)=>{let $t=new _n,wt=P([ye(d[Jt],.2,ne)]);$t.add(wt),$t.position.set(v[Jt][0],v[Jt][1],.05),$t.i=Jt;let Kt=Jt?U[Jt-1]:null;return $t.phase=0,b.add($t),$t},q=v.map(Jt=>{let ne=P([c(x(.075,.075,.5,12),"#e6ebef",Jt[0],Jt[1],.05,E)]);return b.add(ne),ne});U[0]=O(0,"#5fc46a"),U[l-1]=O(l-1,"#e8433c");let K=Jt=>(Jt%2?-1:1)*d[0]/d[Jt],V=d.map(Jt=>Math.round(Jt*17)),ht=[0];for(let Jt=1;Jt<l;Jt++){let ne=Math.atan2(v[Jt][1]-v[Jt-1][1],v[Jt][0]-v[Jt-1][0]),$t=(ne-ht[Jt-1])*V[Jt-1]/(Math.PI*2);ht[Jt]=ne+Math.PI-(.5-$t)*Math.PI*2/V[Jt]}U[0].rotation.z=ht[0],U[l-1].rotation.z=ht[l-1];let Pt=[...Array(l-2)].map((Jt,ne)=>ne+1),le=Pt[0],ue=Pt.map(Jt=>d[Jt]),oe=si([...new Set([...ue,...L])]),Bt=P([c(new en(.2,.05,8,22),"#ffd23f")]);b.add(Bt);let Ue=Jt=>{le=Jt,Bt.visible=Jt!==void 0,Jt!==void 0&&Bt.position.set(v[Jt][0],v[Jt][1],.2),Ee=3},He=()=>{let Jt=Pt.find(ne=>!U[ne]);Ue(Jt),Jt===void 0&&(is(null),on=!1,wn=null,f("cogs"),ks={S:U,ph:ht,ang:K},vn(1500,()=>xi("Round and round they go!")))},Fe=Jt=>{let ne=le;if(ne===void 0)return;let $t=O(ne,"#f2b632");$t.rotation.z=ht[ne],U[ne]=$t,$t.position.z=1.6,on=!1,Re(330,wt=>{$t.position.z=1.6-1.55*wt},()=>{f("clunk"),on=!0,He()})};Pt.forEach(Jt=>Qn(s(v[Jt][0],v[Jt][1],.2),null,()=>{U[Jt]||(Ue(Jt),f("knock"))},{on:b,ring:!1,r:.3})),wn=()=>Fe(d[le]),is(oe.map(Jt=>({l:"Cog",h:Bo(`<g transform="scale(${(Jt/.72*2).toFixed(2)})">${t.cog||'<circle r="9" fill="#ffc21a"/>'}</g>`)})),(Jt,ne)=>{le!==void 0&&(Math.abs(oe[Jt]-d[le])<.001?Fe(oe[Jt]):(zs(ne),ns(oe[Jt]>d[le]?"Too big! Try another one.":"Too small! Try another one.")))}),Ue(le)})}},wires:{n:"Wires",s:"Plug each wire into its own color!",clue:"No lights and no bell!",i:'<path d="M-22 -10C0 -10 0 10 22 10M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#2a1520" stroke-width="8"/><path d="M-22 -10C0 -10 0 10 22 10" fill="none" stroke="#e8433c" stroke-width="4.500"/><path d="M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#3aa0ff" stroke-width="4.500"/>',start(){let l=tn>2||tn>1?5:3,d=tn>2,v=si(["#e8433c","#3aa0ff","#ffd23f","#5fc46a","#b57bea"]).slice(0,l),L=si([...Array(l)].map((U,O)=>O)),b=d?6:4.6;d&&An("Follow each gray wire to find its color!"),zo(b,3.2,U=>{let O=$t=>($t-(l-1)/2)*(2.9/l),q=-b/2+.35,K=d?-.1:b/2-.4,V=b/2-.3,ht=$t=>new Ln({color:$t,roughness:.4}),Pt=-1,le=l,ue=[],oe=v.map(($t,wt)=>{let Kt=P([c(x(.2,.2,.3,16),$t,q,O(wt),.05,E),c(x(.1,.1,.4,10),"#e6ebef",q,O(wt),.12,E)]);return U.add(Kt),Kt}),Bt=L.map(($t,wt)=>{let Kt=P([c(x(.22,.22,.22,16),d?"#8b939b":v[$t],K,O(wt),.02,E),c(x(.11,.11,.26,12),"#0c0a0c",K,O(wt),.03,E)]);return U.add(Kt),Kt});if(d){let $t=si([...Array(l)].map((wt,Kt)=>Kt));L.forEach((wt,Kt)=>{let xe=$t[Kt],$e=(Wn()-.5)*2,Ve=new $r([s(K+.2,O(Kt),.02),s(K+.7,O(Kt),.03+Kt*.05),s((K+V)/2,(O(Kt)+O(xe))/2+$e*.5,.06+Kt*.07),s(V-.65,O(xe),.03+Kt*.05),s(V-.15,O(xe),.02)]);U.add(new We(new js(Ve,40,.052,8),ht(["#d7dde2","#aeb7bf","#8c969f","#eef2f5","#c2cad1"][Kt])),P([c(A(.2,14),v[wt],V,O(xe),.06)]))})}let Ue=P([c(new en(.3,.05,8,24),"#ffffff")]);Ue.visible=!1,U.add(Ue);let He=$t=>{Pt=$t,Ue.visible=$t>=0,$t>=0&&Ue.position.set(q,O($t),.12),Ee=3},Fe=($t,wt)=>{ue[$t]=1;let Kt=s(q,O($t),.25),xe=s(K,O(wt),.2),$e=new Zr(Kt,s(Kt.x+.8,Kt.y-.1,.75),s(xe.x-.8,xe.y-.1,.75),xe),Ve=new We(new js($e,26,.07,8),ht(v[$t]));Ve.castShadow=!0,U.add(Ve),f("zap"),pn(U.localToWorld(xe.clone()),["#ffd23f","#ffffff"],7,2,.07,3),gi(Jt[$t]),gi(ne[wt]),He(-1),--le||xi("Lights on!")},Jt=v.map(($t,wt)=>Qn(s(q,O(wt),.2),null,()=>{f("knock"),He(wt),Ip("Now where does it go?",1)},{on:U,r:.3})),ne=L.map(($t,wt)=>Qn(s(K,O(wt),.2),null,()=>{if(Pt<0){f("knock"),An("First tap a wire on the left!");return}L[wt]===Pt?Fe(Pt,wt):ns("Not that one. Try again!")},{on:U,ring:!1,r:.3}));wn=()=>{let $t=v.findIndex((wt,Kt)=>!ue[Kt]);$t>=0&&Fe($t,L.indexOf($t))}})}},gauge:{n:"Steam",s:"",clue:"It is huffing, but it has no puff!",i:'<circle r="19" fill="#fff" stroke="#2a1520" stroke-width="3"/><path d="M-13 6A14 14 0 0 1 13 6" fill="none" stroke="#5fc46a" stroke-width="5"/><path d="M0 5L9 -8" stroke="#d3203a" stroke-width="4" stroke-linecap="round"/>',start(){let l=tn>2?20:tn>1?12:8,d=tn>2?si([[2,5,7],[3,4,7],[3,5,-2],[4,6,-1]])[0]:tn>1?si([[1,3,5],[2,3,5],[1,4,6]])[0]:[1,2,3],v=tn>2?4:tn>1?3:0,L=0;for(let q=0;q<200;q++)if(v){let K=0,V=!0;for(let ht=0;ht<v;ht++)K+=cr(d),(K<0||K>l)&&(V=!1);if(V&&K>3){L=K;break}}else{L=5+(Wn()*4|0);break}L||=d[0]*v;let b=0,U=0;n("q-say").dataset.x="";let O=()=>v?`Make ${L} with ${v} turns!`:`Make the needle point to ${L}!`;zo(5,3.3,q=>{let K=ne=>2.25-4.5*ne/l,V=document.createElement("canvas");V.width=V.height=512;let ht=V.getContext("2d");(()=>{ht.fillStyle="#fffbe9",ht.beginPath(),ht.arc(256,256,250,0,7),ht.fill(),ht.textAlign="center",ht.textBaseline="middle";for(let ne=0;ne<=l;ne++){let $t=K(ne)+Math.PI/2,wt=Math.cos($t),Kt=-Math.sin($t),xe=ne===L;xe&&(ht.fillStyle="#5fdc78",ht.beginPath(),ht.arc(256+wt*182,256+Kt*182,l>12?34:44,0,7),ht.fill()),ht.strokeStyle="#2a1520",ht.lineWidth=ne%5?5:9,ht.beginPath(),ht.moveTo(256+wt*246,256+Kt*246),ht.lineTo(256+wt*226,256+Kt*226),ht.stroke(),(xe||l<13||ne%5===0)&&(ht.fillStyle="#2a1520",ht.font=`800 ${xe?l>12?46:58:l>12?34:44}px "Baloo 2","Trebuchet MS",sans-serif`,ht.fillText(ne,256+wt*182,256+Kt*182+4))}})();let le=new ms(V);le.colorSpace=Dn;let ue=new We(new Ya(1.35,48),Dt({map:le,roughness:.4}));ue.position.set(-.95,.1,.02);let oe=P([c(new en(1.4,.1,12,44),"#e2b548",-.95,.1,.02)]),Bt=new _n;Bt.add(P([ot(.09,1,.05,.02,"#d3203a",0,.42,0),c(x(.15,.15,.12,18),"#d3203a",0,0,0,E)])),Bt.position.set(-.95,.1,.1),Bt.rotation.z=K(0),q.add(ue,oe,Bt);let Ue=[...Array(v)].map((ne,$t)=>{let wt=new We(new Ai(.11,14,10),new Ln({color:"#ffd23f",emissive:"#ffb020",emissiveIntensity:1}));return wt.position.set(-.95+($t-(v-1)/2)*.32,-.62,.12),q.add(wt),wt}),He=ne=>{let $t=Bt.rotation.z;b=ne,Re(420,wt=>{Bt.rotation.z=$t+(K(Math.max(0,Math.min(l,ne)))-$t)*wt},Jt)},Fe=()=>{f("air"),U=0,Ue.forEach($t=>$t.visible=!0);let ne=Bt.rotation.z;b=0,on=!1,Re(700,$t=>{Bt.rotation.z=ne+(K(0)-ne)*$t},()=>{on=!0})},Jt=()=>{if(on){if(b===L&&(!v||U===v)){f("toot"),xi("Just right!");return}(v?U>=v:b>L)&&(ns(b>L?"Too much steam! Let it out and try again.":"Not enough! Let it out and try again."),Fe())}};d.forEach((ne,$t)=>{let wt=(1-$t)*1.02+.05,Kt=new _n;Kt.position.set(1.55,wt,.12);let xe=P([c(new en(.33,.075,10,26),"#e8433c"),...[0,1,2].map(Ve=>ot(.6,.08,.08,.03,"#e8433c",0,0,0,0,0,Ve*Math.PI/3)),c(x(.1,.1,.2,12),"#ffd23f",0,0,.05,E)]);Kt.add(xe);let $e=new We(new wi(1,.52),new Fi({map:Nt((ne>0?"+":"−")+Math.abs(ne),"#2a1520","#fff"),transparent:!0}));$e.position.set(.72,0,.14),Kt.add($e),q.add(Kt),Qn(s(1.75,wt,.2),null,()=>{if(sn.length)return;if(b+ne<0){ns("It is empty already!");return}U++,Ue[v-U]&&(Ue[v-U].visible=!1),f("valve");let Ve=xe.rotation.z;Re(400,fn=>{xe.rotation.z=Ve-1.6*fn}),He(b+ne)},{on:q,ring:!1,r:.4})}),An(O()),wn=()=>{let ne=(xe,$e,Ve)=>{if(xe===L&&(!v||$e===0))return Ve;if($e<1||Ve.length>8)return null;for(let fn of d){if(xe+fn<0||xe+fn>l)continue;let Rn=ne(xe+fn,$e-1,[...Ve,fn]);if(Rn)return Rn}return null},$t=ne(b,v?v-U:8,[]);if(!$t){Fe(),vn(800,()=>wn?.());return}let wt=$t[0];yn[d.indexOf(wt)].tap()}})}},build:{n:"Build it",s:"Build the engine! What goes on first?",clue:"It is all in pieces!",i:'<rect x="-20" y="6" width="40" height="6" rx="2" fill="#33373d"/><rect x="-8" y="-8" width="26" height="13" rx="6" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><rect x="-20" y="-18" width="13" height="23" rx="2" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><circle cx="-11" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/><circle cx="10" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/>',start(){let l=X[ys],d=l===X[6]?"#d3203a":"#23262b",v=[["frame",[c(S(1.75,.42,4.5,.14),d,0,.75,0),ot(1.8,.32,.4,.1,l,0,.72,2.25),rt(-2.35)],"the frame"],["wheels",Te.wheels.flatMap(le=>[c(x(.5,.5,.26,24),"#23262b",le.position.x,.4,le.position.z,0,0,E),c(x(.36,.36,.3,24),"#f7e6c4",le.position.x,.4,le.position.z,0,0,E),ot(.33,.65,.14,.02,"#23262b",le.position.x,.4,le.position.z),ot(.33,.14,.65,.02,"#23262b",le.position.x,.4,le.position.z)]),"the wheels"],["boiler",[c(x(.86,.86,2.7,32),l,0,1.72,.55,E),c(new en(.87,.07,8,30),"#e2b548",0,1.72,-.3),c(new en(.87,.07,8,30),"#e2b548",0,1.72,1.45)],"the boiler"],["cab",[ot(1.85,2,1.5,.14,l,0,1.9,-1.35),ot(1.89,.75,.8,.08,"#bfe9f7",0,2.25,-1.35)],"the cab"],["roof",[ot(2.2,.26,1.95,.12,"#23262b",0,3.02,-1.35)],"the roof"],["front",[c(x(.9,.9,.5,32),"#23262b",0,1.72,1.85,E),c(x(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,E),c(A(.13,10),Ut,.27,1.88,2.17),c(A(.13,10),Ut,-.27,1.88,2.17),c(new en(.27,.05,8,16,Math.PI),Ut,0,1.62,2.18,0,0,Math.PI)],"the front"],["chimney",[c(x(.36,.26,.95,22),"#23262b",0,2.85,1.55),c(new en(.36,.06,8,22),"#e2b548",0,3.3,1.55,E)],"the chimney"],["dome",[c(A(.4),"#e2b548",0,2.55,.5)],"the shiny dome"]],L={frame:[],wheels:["frame"],boiler:["frame","wheels"],cab:["frame","wheels"],roof:["cab"],front:["boiler"],chimney:["front"],dome:["boiler"]},b={};Te.children.forEach(le=>le.visible=!1);let U=si(v);nh=1;let O=E-.4,q=[Math.sin(O),Math.cos(O)];Xu(),Vi=[];let K=P(v.flatMap(le=>le[1]),new Ln({color:"#ffffff",transparent:!0,opacity:.13,depthWrite:!1}));K.castShadow=K.receiveShadow=!1,tn<3&&Hn(K);let V=[...Array(8)].map((le,ue)=>{let[oe,Bt]=Ms()?[ue%3-1+(ue>5?.5:0),2.9+(ue/3|0)*2.1]:[(ue-3.5)*.93,3.5],Ue=oe*1.75;return s(q[0]*Bt+q[1]*Ue,0,q[1]*Bt-q[0]*Ue)}),ht=8,Pt={};U.forEach((le,ue)=>{let oe=P(le[1]),Bt=new Si().setFromObject(oe),Ue=(Bt.min.x+Bt.max.x)/2,He=(Bt.min.z+Bt.max.z)/2,Fe=new _n;oe.position.set(-Ue,-Bt.min.y,-He),Fe.add(oe);let Jt=Math.max(Bt.max.x-Bt.min.x,Bt.max.z-Bt.min.z,Bt.max.y-Bt.min.y),ne=Math.min(1,1.4/Jt);Fe.scale.setScalar(ne),Fe.position.copy(V[ue]),Fe.position.y=At,Fe.rotation.y=.95,Hn(Fe);let $t=s(V[ue].x,At+(Bt.max.y-Bt.min.y)*ne/2,V[ue].z),wt=Pt[le[0]]=Qn($t,null,()=>{let Kt=L[le[0]].find(Ve=>!b[Ve]);if(Kt){let Ve=v.find(Rn=>Rn[0]===Kt);ns(`First we need ${Ve[2]}!`);let fn=Fe.position.x;Re(260,Rn=>{Fe.position.x=fn+Math.sin(Rn*18)*.1*(1-Rn)});return}gi(wt),b[le[0]]=1;let xe=Fe.position.clone(),$e=s(Ue,Bt.min.y,He);f("air"),Re(750,Ve=>{Fe.position.lerpVectors(xe,$e,Ve),Fe.position.y+=Math.sin(Ve*Math.PI)*2.2,Fe.scale.setScalar(ne+(1-ne)*Ve),Fe.rotation.y=.95*(1-Ve)},()=>{f("clunk"),pn(fa(s(Ue,(Bt.min.y+Bt.max.y)/2,He)),"#ffd23f",6,3,.09,5),--ht||(on=!1,Te.children.forEach(Ve=>Ve.visible=!0),Vi.forEach(Ve=>Ve.visible=!1),xi("You built an engine!"))}),f("knock")},{on:y,ring:!1,r:.6})}),wn=()=>{let le=v.find(ue=>!b[ue[0]]&&L[ue[0]].every(oe=>b[oe]));le&&Pt[le[0]].tap()}}}},nh=0,Xu=()=>{let l=Ms()?3:1.5;je({x:Math.sin(E-.4)*l,y:.6,z:Math.cos(E-.4)*l,a:E-.4,p:Ms()?.72:.5,d:Ms()?17:Math.max(12.6,Math.min(16,14.2/(2*Math.tan(W.fov*Math.PI/360)*W.aspect)))})},ss=[],fr=[],ks=null,dr=[[0,0,1,["wheel","wash"]],[2,1,1,["oil","bolts"]],[3,2,1,["leak","lamp"]],[8,4,1,["dents","pipes"]],[1,4,1,["cogs","wash","oil"]],[6,3,1,["wires","lamp","bolts"]],[5,3,1,["gauge","leak","wheel"]],[0,1,1,["build"]],[7,6,2,["pipes","wires","wash"]],[4,0,2,["cogs","dents","leak"]],[9,2,2,["gauge","bolts","wheel"]],[0,2,2,["build","pipes","oil"]],[2,0,2,["wheel","cogs","wires","leak"]],[3,1,2,["gauge","pipes","lamp","oil"]],[1,0,2,["wires","cogs","dents","wash"]],[6,4,2,["pipes","gauge","bolts","wheel"]],[8,2,3,["cogs","leak","pipes"]],[5,1,3,["wires","bolts","gauge"]],[7,0,3,["pipes","wheel","cogs","lamp"]],[0,3,3,["build","wires","gauge"]],[9,4,3,["cogs","bolts","pipes","leak"]],[4,1,3,["gauge","wires","dents","cogs"]],[1,3,3,["pipes","cogs","wires","gauge","wheel"]],[0,6,3,["build","cogs","pipes","wires","gauge"]]],Ap='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.star+"</svg>",da='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.cog+"</svg>",Rp=l=>_i[l].i.replaceAll("@COG@",t.cog),pa=l=>Bo(Rp(l),"-27 -25 54 50"),Bn="",ys=0,vi=null,Pi=0,Cp="",ih=0,ma=0,Yu=0,rs=(l,d)=>{let v=n("q-say");Cp=l,v.hidden=!l,v.textContent=l,v.className=d?"good":"",ih=Bn==="dress"?2.6:0},An=(l,d)=>{rs(l,d),f("talk",l)},Ip=l=>rs(l),pr=()=>{n("q-st").innerHTML=Ap+t.stars(),n("q-ge").innerHTML=da+t.gears(),n("q-st").setAttribute("aria-label",t.stars()+" stars"),n("q-ge").setAttribute("aria-label",t.gears()+" gears")},Ms=()=>Be>cn;function Pp(){let l=n("q-side"),d=Bn==="dress";if(i.classList.toggle("port",Ms()),l.hidden=!d,n("q-spin").hidden=d?!1:!!Kn||!on&&!Te,!d){ve={x:0,y:0,w:cn,h:Be},Object.assign(n("q-spin").style,{left:"12px",right:"",top:"",bottom:"max(14px,env(safe-area-inset-bottom))"});return}if(Ms()){let v=Math.round(Be*.53);Object.assign(l.style,{left:0,top:Be-v+"px",width:cn+"px",height:v+"px"}),ve={x:0,y:0,w:cn,h:Be-v}}else{let v=Math.round(Math.min(580,cn*.47));Object.assign(l.style,{left:cn-v+"px",top:0,width:v+"px",height:Be+"px"}),ve={x:0,y:0,w:cn-v,h:Be}}Object.assign(n("q-spin").style,{left:ve.w-76+"px",right:"",top:ve.h-76+"px",bottom:""})}let Lp=()=>{Bn==="dress"?Gs():Kn?th():nh?Xu():de.d=De(...Nn)},sh=l=>{l&&(l.removeFromParent(),l.traverse(d=>{d.isMesh&&d.geometry!==st&&d.geometry.dispose(),d.material?.map&&(d.material.map.dispose(),d.material.dispose())}))},Np=()=>({...t.look(t.mine())}),$u=()=>t.ups().map(l=>l.v),Dp={front:[0,1.5,4.6,.42,.12,4.6,4],load:[0,1.6,-.6,1.2,.35,5.4,4],car:[0,1.7,-3.9,1.2,.25,5.6,4.4],chimney:[0,2.7,4,.8,.12,5,4],top:[0,2.9,2.6,.95,.16,5.4,4.4],wheels:[0,1.1,1.6,1.25,.08,7,4],lights:[0,1.6,-2.3,1.25,.15,7,4.4],side:[0,1.5,-2.3,E-.15,.1,7,4]};function Gs(l){let d=t.parts()[Pi]?.id,L=Dp[d]||[0,1.7,1.5,.68,.2,11.4,5];je({x:L[0],y:L[1],z:L[2],...l===void 0?{}:{a:L[3]},p:L[4],d:De(L[5],L[6])})}function mr(l){sh(vi),ys=t.mine(),vi=z(Np(),ys,$u()),y.add(vi),Ee=4,l&&!o&&Re(260,d=>{vi.position.y=Math.sin(d*Math.PI)*.35})}function gr(l){let d=t.parts(),v=t.mine();Pi>=d.length&&(Pi=0);let L=i.contains(document.activeElement)&&document.activeElement.closest("#q-cols,#q-tabs,#q-tiles"),b=L&&[...L.children].indexOf(document.activeElement),U=n("q-tiles").scrollTop;n("q-cols").innerHTML=t.cols.map(([q,K,V],ht)=>`<button data-i="${ht}" aria-pressed="${ht===v}" aria-label="Train ${q}" style="background:${K};color:${V}">${q}</button>`).join(""),n("q-tabs").innerHTML=d.map((q,K)=>`<button data-i="${K}" aria-pressed="${K===Pi}">${q.name}</button>`).join("");{let q=n("q-tabs"),K=q.children[Pi];q.scrollLeft=l&&q.was!==void 0?q.was:K.offsetLeft-q.offsetLeft-q.clientWidth/2+K.offsetWidth/2,q.was=q.scrollLeft,q.onscroll=()=>{q.was=q.scrollLeft}}let O=t.look(v)[d[Pi].id];n("q-tiles").classList.toggle("kinds",d[Pi].id==="kind"),n("q-tiles").innerHTML=d[Pi].opts().map((q,K)=>`<button data-i="${K}" aria-pressed="${K===O}" ${q.lock?`aria-disabled="true" aria-label="${q.n}. ${q.say}"`:""}>${q.pic}<span>${q.lock||q.n}</span></button>`).join(""),document.activeElement!==n("q-nm")&&(n("q-nm").value=t.look(v).name),n("q-tiles").scrollTop=l?U:0,L&&b>=0&&L.children[b]?.focus({preventScroll:!0}),pr()}function rh(l){oh(),Bn="dress",n("q-modes").hidden=!1,n("q-steps").hidden=!0;for(let d of["q-list","q-ups","q-done","q-help","q-tray"])n(d).hidden=!0;if(n("q-md").setAttribute("aria-pressed",!0),n("q-mm").setAttribute("aria-pressed",!1),rs(""),l){let d=t.parts().findIndex(v=>v.id===l);d>=0&&(Pi=d)}gr(),mr(),mi(),Gs(1)}let ga=(l,d)=>n(l).addEventListener("click",v=>{let L=v.target.closest("button");L&&(Wi=0,d(+L.dataset.i,L,v))});ga("q-cols",l=>{ko(0),f("pick",l),f("knock"),f("toot"),gr(),mr(1),Gs(1)}),ga("q-tabs",l=>{Pi=l,f("knock"),gr(),Gs(1)}),ga("q-tiles",(l,d)=>{let v=t.parts()[Pi],L=v.opts()[l];if(L.lock){zs(d),f("no"),An(L.say);return}if(ko(0),f("set",v.id,l),gr(1),mr(1),Gs(),v.id==="outfit"&&(f("talk",L.n+"!"),pn(s(0,3.4,2),Gt,18,5,.14,7)),v.id==="horn"?f("toot"):v.id==="kind"?(f("toot"),vn(900,()=>f("talk",L.n+"!"))):f("good2"),v.id==="steam"||v.id==="horn")for(let b=0;b<7;b++)vn(b*130,()=>as(1))}),n("q-nm").addEventListener("input",()=>f("name",n("q-nm").value)),n("q-nm").addEventListener("keydown",l=>{l.key==="Enter"&&n("q-nm").blur()}),n("q-nm").addEventListener("change",()=>{mr(1);let l=t.look(t.mine()).name;l&&f("talk",`Hello, ${l}!`)});let Zu=0,ko=l=>{Zu=l,n("q-cl").textContent=l?"Undo":"Clear",n("q-cl").setAttribute("aria-label",l?"Undo: put everything back on":"Clear: take everything off this train"),n("q-cl").classList.toggle("un",!!l)};n("q-cl").addEventListener("click",()=>{let l=Zu;f(l?"unclear":"clear"),gr(1),mr(1),Gs(),f("good2"),l&&pn(s(0,3.4,2),Gt,14,5,.14,7),ko(l?0:1)}),n("q-lk").addEventListener("click",()=>{ko(0),f("lucky"),gr(1),mr(1),f("toot"),pn(s(0,3.4,2),Gt,14,5,.14,7),Gs(1)}),n("q-go").addEventListener("click",()=>{f("knock"),Vo("drive")}),n("q-md").addEventListener("click",()=>{Bn!=="dress"&&(f("knock"),rh())}),n("q-mm").addEventListener("click",()=>{Bn!=="list"&&(f("knock"),Hs())}),n("q-home").addEventListener("click",()=>{f("knock"),Vo("home")}),n("q-back").addEventListener("click",()=>{f("knock"),Bn==="job"?Hs():n("q-ups").hidden?Vo("done"):Hs()}),n("q-spin").addEventListener("click",()=>{Wi=0,f("knock"),de.a=Rt.a+Math.PI,Ee=3});let Go=[],Ju={};function as(l){let d=Bn==="dress"?vi?.eng:Te,v=Bn==="dress"?t.look(t.mine()):{kind:ah,steam:0};if(!d||o)return;let L=kt[v.kind];if(!L&&!l||(v.kind>3&&v.kind<8||v.kind===11||v.kind>14)&&!v.steam)return;let b=v.steam*6+(a()*6|0),U=Ju[b];U||(U=Ju[b]=new qr({map:dt(t.puff(v.steam,b%6),"-15 -15 30 30"),transparent:!0,depthWrite:!1,toneMapped:!1}));let O=Go.find(q=>q.t<=0);if(!O){if(Go.length>26)return;O={o:new ka(U)},Go.push(O),y.add(O.o)}O.o.material=U,O.o.position.set(0,Wt[v.kind][3]?Math.max(3.4,Wt[v.kind][3]+.1):3.4,L||1).applyMatrix4(d.matrixWorld),v.kind===1&&(O.o.position.y+=.4),O.vx=(a()-.5)*.5,O.t=O.L=1.7,O.o.visible=!0}let Up=l=>{let d=0;for(let v of Go)if(v.t>0){d++,v.t-=l,v.o.position.y+=l*1.5,v.o.position.z-=l*.9,v.o.position.x+=v.vx*l;let L=1-v.t/v.L;v.o.scale.setScalar((.5+L*1.3)*(v.t<.5?v.t*2:1)),v.t<=0&&(v.o.visible=!1)}return d},oi=null,ah=0,jn=0,xr=[],Ku=0,Qu=()=>{let l=t.mech();return dr.reduce((d,v,L)=>d+(l[L]?1:0),0)},ju=()=>Qu()+3;function oh(){jc(),qu(),ss=[],fr=[],ks=null,sn.length=0,on=!1,Yu=0,sh(Te),Te=null,sh(vi),vi=null,Ku=0;for(let l of se)l.position.y=-2.1;for(let l of Ho)l.visible=!1}let Fp=l=>"<i>"+[1,2,3].map(d=>`<svg viewBox="-13 -13 26 26" ${d<=l?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")+"</i>";function Hs(){oh(),Bn="list",n("q-modes").hidden=!1;for(let b of["q-steps","q-ups","q-done","q-help","q-tray","q-spin"])n(b).hidden=!0;n("q-md").setAttribute("aria-pressed",!1),n("q-mm").setAttribute("aria-pressed",!0),rs("");let l=t.mech(),d=ju(),v=dr.findIndex((b,U)=>!l[U]),L=[["Easy jobs",0,8],["Tricky jobs",8,16],["Expert jobs",16,24]];n("q-list").innerHTML=`<div id="q-go2"><button id="q-surp">${pa("wheel")}<span>Surprise job!</span></button><button id="q-up">${da}<span>Upgrades</span></button></div>`+L.map(([b,U,O])=>`<h2>${b}</h2><div class="qrows">${dr.slice(U,O).map((q,K)=>{let V=U+K,ht=V>=d&&!l[V];return`<button data-i="${V}" class="${V===v?"next":""}" ${ht?'aria-disabled="true"':""} aria-label="Job ${V+1}${ht?", not open yet":`, ${l[V]||0} of 3 stars`}"><span>${V+1}</span><em>${q[3].slice(0,4).map(Pt=>pa(Pt)).join("")}</em>${Fp(l[V]||0)}</button>`}).join("")}</div>`).join(""),n("q-list").hidden=!1,n("q-list").scrollTop=0,v>5&&n("q-list").querySelector(".next")?.scrollIntoView({block:"center"}),pr(),mi()}ga("q-list",(l,d)=>{if(d.id==="q-surp"){f("knock"),xa(-1);return}if(d.id==="q-up"){f("knock"),lh();return}if(d.hasAttribute("aria-disabled")){zs(d),f("no"),An("Do the yellow one first!");return}f("knock"),xa(l)});function lh(){let l=t.ups(),d=t.gears(),v=t.mine();n("q-ups").innerHTML=`<h2>Upgrades for train ${t.cols[v][0]}</h2><div id="q-uc">${t.cols.map(([L,b,U],O)=>`<button data-c="${O}" aria-pressed="${O===v}" aria-label="Train ${L}" style="background:${b};color:${U}">${L}</button>`).join("")}</div><div class="qups">${l.map((L,b)=>`<button data-i="${b}" ${L.v>2||d<L.price?'aria-disabled="true"':""}><svg viewBox="-27 -24 54 48" aria-hidden="true">${L.pic}</svg><span>${L.n}</span><small>${L.d}</small><em aria-label="Level ${L.v} of 3">${[0,1,2].map(U=>`<u ${U<L.v?'class="on"':""}></u>`).join("")}</em><strong>${L.v>2?"All done!":da+L.price}</strong></button>`).join("")}</div>`,n("q-ups").hidden=!1,n("q-list").hidden=!0,pr()}ga("q-ups",(l,d)=>{if(d.dataset.c!==void 0){f("pick",+d.dataset.c),f("knock"),lh();return}let v=t.ups()[l];if(v.v>2){f("good2");return}if(!t.buy(l)){zs(d),f("no"),An("Fix more things to win gears!"),vn(2600,()=>rs(""));return}f("hooray"),An(`${v.n}! ${v.d}`,1),vn(2600,()=>rs("")),lh()});let Ho=[-1.35,-.75,.75,1.35].map(l=>{let d=P([c(x(.2,.2,2.3,18),"#5b6068",0,0,0,0,0,E),c(x(.21,.21,.18,18),"#ffd23f",-.95,0,0,0,0,E),c(x(.21,.21,.18,18),"#ffd23f",.95,0,0,0,0,E)]);return d.position.set(0,-.24,l*1.35),d.visible=!1,y.add(d),d});function xa(l){oh(),Bn="job",n("q-list").hidden=!0,n("q-done").hidden=!0,n("q-modes").hidden=!0;let d=Math.min(3,1+(Qu()/8|0));oi=l<0?[cr([0,1,2,3,4,5,6,7,8,9]),Wn()*7|0,d,si(Object.keys(_i).filter(b=>b!=="build")).slice(0,3)]:Array.isArray(l)?l:dr[l],oi.i=Array.isArray(l)?-2:l,[ah,ys,tn]=oi,jn=0,Fo=$c=0,xr=[],g=null;let v={kind:ah,trim:Wn()*7|0,wheels:cr([0,0,1,2,3]),front:0,chimney:0,top:0,name:""};Te=Uo(v,ys,[0,0,0],!0),y.add(Te),Te.position.z=-26,ch(),rs(""),pr(),mi(),je({x:0,y:1.6,z:0,a:.75,p:.22,d:De(8,6)}),Rt.d=de.d+2,Ee=9;let L=se[0];f("air"),Re(700,b=>{L.position.y=-2.1+b*8},()=>{f("roll");let b=0;Re(2400,U=>{let O=-26*(1-U);Ku=(O-Te.position.z)*60/.5*.3,Te.wheels.forEach(q=>q.rotation.x+=(O-Te.position.z)/.5),Te.position.z=O,U>b*.2&&(b++,as())},()=>{f("clunk"),Re(500,U=>{L.position.y=-2.1+(1-U)*8}),jn=-1,ef()})})}let tf=l=>oi.i===-2?!1:oi.i<0?tn>1&&l%2===0:oi.i>=16||oi.i>=12&&l<2;function ch(){let l=n("q-steps");l.hidden=!1,l.innerHTML=oi[3].map((d,v)=>`<span class="${v<jn||xr[v]?"ok":v===jn?"now":""}">${tf(v)&&v>=jn&&!xr[v]?'<b class="hid">?</b>':pa(d)}</span>`).join(""),l.setAttribute("aria-label",`Job ${Math.max(1,jn+1)} of ${oi[3].length}`)}function ef(){if(jn++,jc(),qu(),ks=null,Wi=0,jn>=oi[3].length){Hp();return}ch();let l=oi[3][jn];tf(jn)&&!xr[jn]?Op(l):nf(l)}function Op(l){je({x:0,y:1.6,z:0,a:.9,p:.2,d:De(7.4,5.6)}),n("q-help").hidden=!1,on=!0,zp(l),An(_i[l].clue);let d=si([l,...si(Object.keys(_i).filter(L=>L!==l&&L!=="build"&&!(Bp[l]||[]).includes(L))).slice(0,tn>2?3:2)]),v=()=>{xr[jn]=0,n("q-tray").hidden=!0,f("good2"),on=!1;let L=n("q-steps").children[jn];L.innerHTML=pa(l),vn(500,()=>{jc(),nf(l)})};wn=v,is(d.map(L=>({l:_i[L].n,h:pa(L)+`<span>${_i[L].n}</span>`})),(L,b)=>{d[L]===l?(b.classList.add("on"),v()):(zs(b),b.classList.add("used"),ns("Hmm, not that one. "+_i[l].clue))})}let Bp={leak:["pipes","gauge"],pipes:["leak","gauge"],gauge:["pipes","leak"],wires:["lamp"],lamp:["wires"],cogs:["wheel","oil"],bolts:["wheel"]};function zp(l){if(l==="wash")for(let[d,v]of[[1.5,-1.2],[2,.2],[1.6,1]]){let L=tt(Te,d,v,1);if(L){let b=P([c(A(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1)]);b.position.copy(L),Hn(b)}}if(l==="leak"&&(ss=[[1.9,-.9],[1.5,.6]].map(([d,v])=>({p:hr(tt(Te,d,v,1)||s(.95,d,v)),s:1}))),l==="oil"&&f("squeak"),l==="wheel"){let d=Te.wheels.find(L=>L.position.x>0);d.rotation.z=.16,Vi=Vi||[];let v=d;wn=null,Vi.push({removeFromParent(){v.rotation.z=0}})}if(l==="dents"){let d=tt(Te,1.7,.4,1);if(d){let v=new We(new Ai(.34,18,12),Dt({color:new Se(X[ys]).multiplyScalar(.32)}));v.scale.set(.07,1,1.15),v.position.copy(d),Hn(v)}}if(l==="gauge"||l==="pipes")for(let d=0;d<4;d++)vn(d*350,()=>as())}function nf(l){n("q-help").hidden=!1,on=!0,Wi=0,_i[l].s&&An(_i[l].s),_i[l].start(),n("q-spin").hidden=!!Kn||l==="build",Ee=4}function kp(l){n("q-help").hidden=!0,is(null),xr[jn]=1,An(l,1),f("good"),f("prize",1),pr(),ch(),Gp();let d=Kn?Kn.localToWorld(s(0,0,.6)):s(0,2.6,1.4);pn(d,["#ffd23f","#5fdc78","#5cb8ff"],12,4,.12,6),vn(1700,ef)}let Gp=()=>{let l=document.createElement("div");l.className="qpop",l.innerHTML="+1"+da,i.append(l),setTimeout(()=>l.remove(),1500)};function Hp(){on=!1,n("q-help").hidden=n("q-spin").hidden=!0,je({x:0,y:1.5,z:0,a:.95,p:.16,d:De(8,5.6)}),An("All fixed! Let’s test it!",1),Ho.forEach(d=>d.visible=!0),f("roll");let l=0;Re(2600,d=>{Te.wheels.forEach(v=>v.rotation.x+=.05+d*.22),Ho.forEach(v=>v.rotation.x-=.1+d*.4),Te.position.y=o?0:Math.sin(d*90)*.018,d*9>l&&(l++,as(1),l%2&&f("chuff",l))},()=>{Te.position.y=0,f("toot");let d=se[1];Ho.forEach(v=>v.visible=!1),Re(600,v=>{d.position.y=-2.1+v*8}),Re(2300,v=>{let L=v*v*30;Te.wheels.forEach(b=>b.rotation.x+=(L-Te.position.z)/.5),Te.position.z=L,Math.random()<.12&&as()},()=>{d.position.y=-2.1,Vp()})})}function Vp(){let l=Fo+$c,d=l<=(tn>2?2:1)?3:l<=(tn>2?5:4)?2:1,v=oi.i,L=v<0?0:t.mech()[v]||0;v>=0&&f("win",v,d),pr();let b=v<0?-1:dr.findIndex((O,q)=>q>v&&!t.mech()[q]),U=b>=0&&b<ju();rs(""),Te.visible=!1,n("q-done").innerHTML=`<div role="dialog" aria-label="All fixed"><h2>${d>2?"What a great mechanic!":"All fixed!"}</h2><div id="q-ds" aria-label="${d} of 3 stars">${[1,2,3].map(O=>`<svg viewBox="-13 -13 26 26" ${O<=d?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")}</div><div id="q-dg">+${oi[3].length}${da}</div><button id="q-dn">${U||v<0?"Next job":"More jobs"}</button><button id="q-dl">All the jobs</button></div>`,n("q-done").hidden=!1,f("hooray"),f("talk",d>2?"What a great mechanic!":"All fixed!"),n("q-dn").focus({preventScroll:!0}),n("q-dn").onclick=()=>{f("knock"),v<0?xa(-1):U?xa(b):Hs()},n("q-dl").onclick=()=>{f("knock"),Hs()}}n("q-help").addEventListener("click",()=>{!on||Yu||(f("knock"),$c++,Wi=0,Ee=3,wn?wn():yn[0]?.tap(yn[0]))});{let l=n("q-c"),d=null,v=b=>{let U=i.getBoundingClientRect();return[b.clientX-U.left,b.clientY-U.top]};l.addEventListener("pointerdown",b=>{if(d)return;let[U,O]=v(b);try{l.setPointerCapture(b.pointerId)}catch{}d={id:b.pointerId,x:U,y:O,sx:U,sy:O},d.rub=yn.some(q=>q.rub)&&Kc(U,O,!0),b.preventDefault()}),l.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id)return;let[U,O]=v(b);if(d.rub){Kc(U,O,!0);return}if(!(!d.go&&Math.hypot(U-d.sx,O-d.sy)<12)){if(d.go=1,Kn||Bn==="list"){d.x=U,d.y=O;return}de.a-=(U-d.x)*.0085,Rt.a=de.a,de.p=Math.max(.02,Math.min(.75,de.p+(O-d.y)*.004)),Rt.p=de.p,d.x=U,d.y=O,Wi=0,Ee=3}});let L=b=>{if(!d||b.pointerId!==d.id)return;let U=d;d=null,!(U.rub||U.go||b.type==="pointercancel")&&(Bn==="job"?Kc(U.sx,U.sy):Bn==="dress"&&(f("toot"),as(1),vn(150,()=>as(1)),vn(300,()=>as(1)),o||Re(260,O=>{vi&&(vi.position.y=Math.sin(O*Math.PI)*.3)})))};l.addEventListener("pointerup",L),l.addEventListener("pointercancel",L)}let sf=l=>{l.key==="Escape"?(l.stopPropagation(),n("q-back").click()):(l.target===document.body||l.target===i||l.target.tagName==="BUTTON")&&(l.key==="ArrowLeft"&&(de.a+=.4,Ee=3),l.key==="ArrowRight"&&(de.a-=.4,Ee=3))};i.addEventListener("keydown",sf);let rf=0,hh=0,af=0;function of(l){hh=requestAnimationFrame(of);let d=Math.min(.05,(l-rf)/1e3||0);rf=l,!document.hidden&&lf(d)}function lf(l){ma+=l,Wi+=l;let d=Mp(l);if(d+=ai(l)+Up(l),p)return;if(ih>0&&(ih-=l)<=0&&rs(""),ss.length&&Te&&!o&&(d++,(af-=l)<0)){af=.05;for(let L of ss)Je(fa(L.p),s(L.s*(2+a()),.6+a()*.7,(a()-.5)*.8),"#ffffff",.12,.6,-1,3)}if(fr.length&&!o&&(d++,fr.forEach(L=>{L.loose&&(L.m.rotation.z=Math.sin(ma*22+L.p.z)*.12)})),ks){d++;let L=o?0:ma*1.6;ks.S.forEach((b,U)=>{b.rotation.z=ks.ph[U]+L*ks.ang(U)})}if(Bn==="dress"&&vi&&!vi.parked){for(let L of vi.children)Xe(L,ma,0,14);!o&&(t.look(t.mine()).kind>9||$u().some(L=>L))&&d++}if(Bn==="dress"&&(cf-=l)<0&&(cf=.75,as()),Bn==="list")return;let v=ee(l);Sp(ma),on&&(Hu()||Kn)&&d++,(d||v>.004)&&(Ee=Math.max(Ee,2)),Ee>0&&(Ee--,e.t.fast||m.render(y,W))}let cf=1,hf=new ResizeObserver(()=>{p||mi()}),Vo=l=>{window.RayGarage.close(),t[l]()};function Wp(){p||(p=!0,cancelAnimationFrame(hh),hf.disconnect(),i.removeEventListener("keydown",sf),y.traverse(l=>{l.geometry?.dispose?.();for(let d of[].concat(l.material||[]))d.map?.dispose?.(),d.dispose?.()}),m.dispose(),m.forceContextLoss(),i.innerHTML="",i.classList.remove("garage"))}return t.start==="mech"?Hs():rh(t.part),ee(9),Object.assign(Rt,de),hf.observe(i),hh=requestAnimationFrame(of),n("q-c").addEventListener("webglcontextlost",l=>{l.preventDefault(),p||Vo("done")}),e.close=Wp,e.t={fast:!1,get mode(){return Bn},get live(){return on},get aims(){return yn},get board(){return Kn},get help(){return wn},screen:Gu,seen:Bs,tick:lf,startOrder:xa,list:Hs,dress:rh,ORDERS:dr,JOBSG:_i,get step(){return jn},get missed(){return Fo},get E(){return Te},CN:Rt,CT:de,gl:m,scene:y,render:()=>m.render(y,W),get moves(){return sn.length}},e}var ar=null;window.RayGarage={open(i,t){this.close();try{ar=Z_(i,t)}catch(e){console.error("garage",e),ar=null}return ar||(i.innerHTML=""),!!ar},close(){ar?.close?.(),ar=null},get now(){return ar}};})();
