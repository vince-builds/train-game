(()=>{var $RB=new Map;var r0=0,Bu=1,a0=2;var xa=1,o0=2,Mo=3,Qr=0,$i=1,zi=2,Tr=0,bo=1,zu=2,ku=3,Hu=4,l0=5;var _a=100,c0=101,f0=102,h0=103,u0=104,d0=200,p0=201,m0=202,g0=203,Gu=204,Vu=205,x0=206,_0=207,y0=208,v0=209,M0=210,b0=211,S0=212,E0=213,w0=214,Qc=0,tf=1,ef=2,no=3,nf=4,sf=5,rf=6,af=7,Df=0,T0=1,A0=2,ar=0,Wu=1,Xu=2,Yu=3,Hl=4,qu=5,Zu=6,Ju=7;var $u=300,ya=301,So=302,Nf=303,Uf=304,io=1e3,js=1001,of=1002,Pi=1003,R0=1004;var Gl=1005;var os=1006,Ff=1007;var Ar=1008;var hs=1009,Ku=1010,ju=1011,Eo=1012,Of=1013,ks=1014,Cs=1015,Hs=1016,Bf=1017,zf=1018,va=1020,Qu=35902,td=35899,ed=1021,nd=1022,Gs=1023,Sr=1026,Rr=1027,kf=1028,Hf=1029,ta=1030,Gf=1031;var Vf=1033,Vl=33776,Wl=33777,Xl=33778,Yl=33779,Wf=35840,Xf=35841,Yf=35842,qf=35843,Zf=36196,Jf=37492,$f=37496,Kf=37488,jf=37489,ql=37490,Qf=37491,th=37808,eh=37809,nh=37810,ih=37811,sh=37812,rh=37813,ah=37814,oh=37815,lh=37816,ch=37817,fh=37818,hh=37819,uh=37820,dh=37821,ph=36492,mh=36494,gh=36495,xh=36283,_h=36284,Zl=36285,yh=36286;var cl=2300,lf=2301,Kc=2302,wu=2303,Tu=2400,Au=2401,Ru=2402;var C0=3200;var Jl=0,I0=1,Cr="",Bi="srgb",fl="srgb-linear",hl="linear",ti="srgb";var jc=7680;var P0=519,L0=512,D0=513,N0=514,id=515,U0=516,F0=517,sd=518,rd=519,ad=35044;var od="300 es",ws=2e3,so=2001;function z1(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function k1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ul(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function O0(){let i=ul("canvas");return i.style.display="block",i}var Sp={},ro=null;function dl(...i){let t="THREE."+i.shift();ro?ro("log",t,...i):console.log(t,...i)}function B0(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function dn(...i){i=B0(i);let t="THREE."+i.shift();if(ro)ro("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function un(...i){i=B0(i);let t="THREE."+i.shift();if(ro)ro("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function da(...i){let t=i.join(" ");t in Sp||(Sp[t]=!0,dn(...i))}function z0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var k0={[Qc]:Qc,[ef]:rf,[nf]:nf,[no]:sf,[tf]:tf,[rf]:ef,[af]:af,[sf]:no},tr=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Qi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Qh=Math.PI/180,cf=180/Math.PI;function ea(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qi[i&255]+Qi[i>>8&255]+Qi[i>>16&255]+Qi[i>>24&255]+"-"+Qi[t&255]+Qi[t>>8&255]+"-"+Qi[t>>16&15|64]+Qi[t>>24&255]+"-"+Qi[e&63|128]+Qi[e>>8&255]+"-"+Qi[e>>16&255]+Qi[e>>24&255]+Qi[n&255]+Qi[n>>8&255]+Qi[n>>16&255]+Qi[n>>24&255]).toLowerCase()}function Nn(i,t,e){return Math.max(t,Math.min(e,i))}function H1(i,t){return(i%t+t)%t}function tu(i,t,e){return(1-e)*i+e*t}function H0(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function G0(i,t){if(t.constructor===Float32Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function V0(i,t){if(t.constructor===Float32Array)return i;let e=vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Nn(this.x,t.x,e.x),this.y=Nn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Nn(this.x,t,e),this.y=Nn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},es=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,c){let f=n[s+0],h=n[s+1],g=n[s+2],S=n[s+3],b=r[o+0],M=r[o+1],T=r[o+2],P=r[o+3];if(S!==P||f!==b||h!==M||g!==T){let w=f*b+h*M+g*T+S*P;w<0&&(b=-b,M=-M,T=-T,P=-P,w=-w);let E=1-c;if(w<.9995){let a=Math.acos(w),D=Math.sin(a);E=Math.sin(E*a)/D,c=Math.sin(c*a)/D,f=f*E+b*c,h=h*E+M*c,g=g*E+T*c,S=S*E+P*c}else{f=f*E+b*c,h=h*E+M*c,g=g*E+T*c,S=S*E+P*c;let a=1/Math.sqrt(f*f+h*h+g*g+S*S);f*=a,h*=a,g*=a,S*=a}}t[e]=f,t[e+1]=h,t[e+2]=g,t[e+3]=S}static multiplyQuaternionsFlat(t,e,n,s,r,o){let c=n[s],f=n[s+1],h=n[s+2],g=n[s+3],S=r[o],b=r[o+1],M=r[o+2],T=r[o+3];return t[e]=c*T+g*S+f*M-h*b,t[e+1]=f*T+g*b+h*S-c*M,t[e+2]=h*T+g*M+c*b-f*S,t[e+3]=g*T-c*S-f*b-h*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,c=Math.cos,f=Math.sin,h=c(n/2),g=c(s/2),S=c(r/2),b=f(n/2),M=f(s/2),T=f(r/2);switch(o){case"XYZ":this._x=b*g*S+h*M*T,this._y=h*M*S-b*g*T,this._z=h*g*T+b*M*S,this._w=h*g*S-b*M*T;break;case"YXZ":this._x=b*g*S+h*M*T,this._y=h*M*S-b*g*T,this._z=h*g*T-b*M*S,this._w=h*g*S+b*M*T;break;case"ZXY":this._x=b*g*S-h*M*T,this._y=h*M*S+b*g*T,this._z=h*g*T+b*M*S,this._w=h*g*S-b*M*T;break;case"ZYX":this._x=b*g*S-h*M*T,this._y=h*M*S+b*g*T,this._z=h*g*T-b*M*S,this._w=h*g*S+b*M*T;break;case"YZX":this._x=b*g*S+h*M*T,this._y=h*M*S+b*g*T,this._z=h*g*T-b*M*S,this._w=h*g*S-b*M*T;break;case"XZY":this._x=b*g*S-h*M*T,this._y=h*M*S-b*g*T,this._z=h*g*T+b*M*S,this._w=h*g*S+b*M*T;break;default:dn("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],c=e[5],f=e[9],h=e[2],g=e[6],S=e[10],b=n+c+S;if(b>0){let M=.5/Math.sqrt(b+1);this._w=.25/M,this._x=(g-f)*M,this._y=(r-h)*M,this._z=(o-s)*M}else if(n>c&&n>S){let M=2*Math.sqrt(1+n-c-S);this._w=(g-f)/M,this._x=.25*M,this._y=(s+o)/M,this._z=(r+h)/M}else if(c>S){let M=2*Math.sqrt(1+c-n-S);this._w=(r-h)/M,this._x=(s+o)/M,this._y=.25*M,this._z=(f+g)/M}else{let M=2*Math.sqrt(1+S-n-c);this._w=(o-s)/M,this._x=(r+h)/M,this._y=(f+g)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=e._x,f=e._y,h=e._z,g=e._w;return this._x=n*g+o*c+s*h-r*f,this._y=s*g+o*f+r*c-n*h,this._z=r*g+o*h+n*f-s*c,this._w=o*g-n*c-s*f-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,c=this.dot(t);c<0&&(n=-n,s=-s,r=-r,o=-o,c=-c);let f=1-e;if(c<.9995){let h=Math.acos(c),g=Math.sin(h);f=Math.sin(f*h)/g,e=Math.sin(e*h)/g,this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+r*e,this._w=this._w*f+o*e,this._onChangeCallback()}else this._x=this._x*f+n*e,this._y=this._y*f+s*e,this._z=this._z*f+r*e,this._w=this._w*f+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Q=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ep.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ep.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,c=t.z,f=t.w,h=2*(o*s-c*n),g=2*(c*e-r*s),S=2*(r*n-o*e);return this.x=e+f*h+o*S-c*g,this.y=n+f*g+c*h-r*S,this.z=s+f*S+r*g-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Nn(this.x,t.x,e.x),this.y=Nn(this.y,t.y,e.y),this.z=Nn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Nn(this.x,t,e),this.y=Nn(this.y,t,e),this.z=Nn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,c=e.y,f=e.z;return this.x=s*f-r*c,this.y=r*o-n*f,this.z=n*c-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return eu.copy(this).projectOnVector(t),this.sub(eu)}reflect(t){return this.sub(eu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},eu=new Q,Ep=new es,xn=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,c,f,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,f,h)}set(t,e,n,s,r,o,c,f,h){let g=this.elements;return g[0]=t,g[1]=s,g[2]=c,g[3]=e,g[4]=r,g[5]=f,g[6]=n,g[7]=o,g[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[3],f=n[6],h=n[1],g=n[4],S=n[7],b=n[2],M=n[5],T=n[8],P=s[0],w=s[3],E=s[6],a=s[1],D=s[4],y=s[7],x=s[2],_=s[5],m=s[8];return r[0]=o*P+c*a+f*x,r[3]=o*w+c*D+f*_,r[6]=o*E+c*y+f*m,r[1]=h*P+g*a+S*x,r[4]=h*w+g*D+S*_,r[7]=h*E+g*y+S*m,r[2]=b*P+M*a+T*x,r[5]=b*w+M*D+T*_,r[8]=b*E+M*y+T*m,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],h=t[7],g=t[8];return e*o*g-e*c*h-n*r*g+n*c*f+s*r*h-s*o*f}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],h=t[7],g=t[8],S=g*o-c*h,b=c*f-g*r,M=h*r-o*f,T=e*S+n*b+s*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);let P=1/T;return t[0]=S*P,t[1]=(s*h-g*n)*P,t[2]=(c*n-s*o)*P,t[3]=b*P,t[4]=(g*e-s*f)*P,t[5]=(s*r-c*e)*P,t[6]=M*P,t[7]=(n*f-h*e)*P,t[8]=(o*e-n*r)*P,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,c){let f=Math.cos(r),h=Math.sin(r);return this.set(n*f,n*h,-n*(f*o+h*c)+o+t,-s*h,s*f,-s*(-h*o+f*c)+c+e,0,0,1),this}scale(t,e){return da("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(t,e)),this}rotate(t){return da("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-t)),this}translate(t,e){return da("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nu=new xn,wp=new xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G1(){let i={enabled:!0,workingColorSpace:fl,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ti&&(s.r=br(s.r),s.g=br(s.g),s.b=br(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ti&&(s.r=eo(s.r),s.g=eo(s.g),s.b=eo(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cr?hl:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fl]:{primaries:t,whitePoint:n,transfer:hl,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Bi},outputColorSpaceConfig:{drawingBufferColorSpace:Bi}},[Bi]:{primaries:t,whitePoint:n,transfer:ti,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Bi}}}),i}var Xn=G1();function br(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Oa,ff=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Oa===void 0&&(Oa=ul("canvas")),Oa.width=t.width,Oa.height=t.height;let s=Oa.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Oa}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ul("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=br(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(br(e[n]/255)*255):e[n]=br(e[n]);return{data:e,width:t.width,height:t.height}}else return dn("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},V1=0,ao=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:V1++}),this.uuid=ea(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,c=s.length;o<c;o++)s[o].isDataTexture?r.push(iu(s[o].image)):r.push(iu(s[o]))}else r=iu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ff.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(dn("Texture: Unable to serialize Texture."),{})}var W1=0,su=new Q,ls=class i extends tr{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=js,s=js,r=os,o=Ar,c=Gs,f=hs,h=i.DEFAULT_ANISOTROPY,g=Cr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=ea(),this.name="",this.source=new ao(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=c,this.internalFormat=null,this.type=f,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xn,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){dn(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){dn(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case io:t.x=t.x-Math.floor(t.x);break;case js:t.x=t.x<0?0:1;break;case of:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case io:t.y=t.y-Math.floor(t.y);break;case js:t.y=t.y<0?0:1;break;case of:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ls.DEFAULT_IMAGE=null;ls.DEFAULT_MAPPING=$u;ls.DEFAULT_ANISOTROPY=1;var gi=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,f=t.elements,h=f[0],g=f[4],S=f[8],b=f[1],M=f[5],T=f[9],P=f[2],w=f[6],E=f[10];if(Math.abs(g-b)<.01&&Math.abs(S-P)<.01&&Math.abs(T-w)<.01){if(Math.abs(g+b)<.1&&Math.abs(S+P)<.1&&Math.abs(T+w)<.1&&Math.abs(h+M+E-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let D=(h+1)/2,y=(M+1)/2,x=(E+1)/2,_=(g+b)/4,m=(S+P)/4,U=(T+w)/4;return D>y&&D>x?D<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(D),s=_/n,r=m/n):y>x?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=_/s,r=U/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=m/r,s=U/r),this.set(n,s,r,e),this}let a=Math.sqrt((w-T)*(w-T)+(S-P)*(S-P)+(b-g)*(b-g));return Math.abs(a)<.001&&(a=1),this.x=(w-T)/a,this.y=(S-P)/a,this.z=(b-g)/a,this.w=Math.acos((h+M+E-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Nn(this.x,t.x,e.x),this.y=Nn(this.y,t.y,e.y),this.z=Nn(this.z,t.z,e.z),this.w=Nn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Nn(this.x,t,e),this.y=Nn(this.y,t,e),this.z=Nn(this.z,t,e),this.w=Nn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hf=class extends tr{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:os,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new gi(0,0,t,e),this.scissorTest=!1,this.viewport=new gi(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ls({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:os,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ao(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},ns=class extends hf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},pl=class extends ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uf=class extends ls{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Pi,this.minFilter=Pi,this.wrapR=js,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Jn=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,c,f,h,g,S,b,M,T,P,w){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,c,f,h,g,S,b,M,T,P,w)}set(t,e,n,s,r,o,c,f,h,g,S,b,M,T,P,w){let E=this.elements;return E[0]=t,E[4]=e,E[8]=n,E[12]=s,E[1]=r,E[5]=o,E[9]=c,E[13]=f,E[2]=h,E[6]=g,E[10]=S,E[14]=b,E[3]=M,E[7]=T,E[11]=P,E[15]=w,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ba.setFromMatrixColumn(t,0).length(),r=1/Ba.setFromMatrixColumn(t,1).length(),o=1/Ba.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),c=Math.sin(n),f=Math.cos(s),h=Math.sin(s),g=Math.cos(r),S=Math.sin(r);if(t.order==="XYZ"){let b=o*g,M=o*S,T=c*g,P=c*S;e[0]=f*g,e[4]=-f*S,e[8]=h,e[1]=M+T*h,e[5]=b-P*h,e[9]=-c*f,e[2]=P-b*h,e[6]=T+M*h,e[10]=o*f}else if(t.order==="YXZ"){let b=f*g,M=f*S,T=h*g,P=h*S;e[0]=b+P*c,e[4]=T*c-M,e[8]=o*h,e[1]=o*S,e[5]=o*g,e[9]=-c,e[2]=M*c-T,e[6]=P+b*c,e[10]=o*f}else if(t.order==="ZXY"){let b=f*g,M=f*S,T=h*g,P=h*S;e[0]=b-P*c,e[4]=-o*S,e[8]=T+M*c,e[1]=M+T*c,e[5]=o*g,e[9]=P-b*c,e[2]=-o*h,e[6]=c,e[10]=o*f}else if(t.order==="ZYX"){let b=o*g,M=o*S,T=c*g,P=c*S;e[0]=f*g,e[4]=T*h-M,e[8]=b*h+P,e[1]=f*S,e[5]=P*h+b,e[9]=M*h-T,e[2]=-h,e[6]=c*f,e[10]=o*f}else if(t.order==="YZX"){let b=o*f,M=o*h,T=c*f,P=c*h;e[0]=f*g,e[4]=P-b*S,e[8]=T*S+M,e[1]=S,e[5]=o*g,e[9]=-c*g,e[2]=-h*g,e[6]=M*S+T,e[10]=b-P*S}else if(t.order==="XZY"){let b=o*f,M=o*h,T=c*f,P=c*h;e[0]=f*g,e[4]=-S,e[8]=h*g,e[1]=b*S+P,e[5]=o*g,e[9]=M*S-T,e[2]=T*S-M,e[6]=c*g,e[10]=P*S+b}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(X1,t,Y1)}lookAt(t,e,n){let s=this.elements;return gs.subVectors(t,e),gs.lengthSq()===0&&(gs.z=1),gs.normalize(),Hr.crossVectors(n,gs),Hr.lengthSq()===0&&(Math.abs(n.z)===1?gs.x+=1e-4:gs.z+=1e-4,gs.normalize(),Hr.crossVectors(n,gs)),Hr.normalize(),wc.crossVectors(gs,Hr),s[0]=Hr.x,s[4]=wc.x,s[8]=gs.x,s[1]=Hr.y,s[5]=wc.y,s[9]=gs.y,s[2]=Hr.z,s[6]=wc.z,s[10]=gs.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],c=n[4],f=n[8],h=n[12],g=n[1],S=n[5],b=n[9],M=n[13],T=n[2],P=n[6],w=n[10],E=n[14],a=n[3],D=n[7],y=n[11],x=n[15],_=s[0],m=s[4],U=s[8],st=s[12],X=s[1],J=s[5],ot=s[9],St=s[13],$=s[2],pt=s[6],Tt=s[10],mt=s[14],Qt=s[3],Et=s[7],wt=s[11],Ht=s[15];return r[0]=o*_+c*X+f*$+h*Qt,r[4]=o*m+c*J+f*pt+h*Et,r[8]=o*U+c*ot+f*Tt+h*wt,r[12]=o*st+c*St+f*mt+h*Ht,r[1]=g*_+S*X+b*$+M*Qt,r[5]=g*m+S*J+b*pt+M*Et,r[9]=g*U+S*ot+b*Tt+M*wt,r[13]=g*st+S*St+b*mt+M*Ht,r[2]=T*_+P*X+w*$+E*Qt,r[6]=T*m+P*J+w*pt+E*Et,r[10]=T*U+P*ot+w*Tt+E*wt,r[14]=T*st+P*St+w*mt+E*Ht,r[3]=a*_+D*X+y*$+x*Qt,r[7]=a*m+D*J+y*pt+x*Et,r[11]=a*U+D*ot+y*Tt+x*wt,r[15]=a*st+D*St+y*mt+x*Ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],c=t[5],f=t[9],h=t[13],g=t[2],S=t[6],b=t[10],M=t[14],T=t[3],P=t[7],w=t[11],E=t[15],a=f*M-h*b,D=c*M-h*S,y=c*b-f*S,x=o*M-h*g,_=o*b-f*g,m=o*S-c*g;return e*(P*a-w*D+E*y)-n*(T*a-w*x+E*_)+s*(T*D-P*x+E*m)-r*(T*y-P*_+w*m)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],c=t[9],f=t[2],h=t[6],g=t[10];return e*(o*g-c*h)-n*(r*g-c*f)+s*(r*h-o*f)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],c=t[5],f=t[6],h=t[7],g=t[8],S=t[9],b=t[10],M=t[11],T=t[12],P=t[13],w=t[14],E=t[15],a=e*c-n*o,D=e*f-s*o,y=e*h-r*o,x=n*f-s*c,_=n*h-r*c,m=s*h-r*f,U=g*P-S*T,st=g*w-b*T,X=g*E-M*T,J=S*w-b*P,ot=S*E-M*P,St=b*E-M*w,$=a*St-D*ot+y*J+x*X-_*st+m*U;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let pt=1/$;return t[0]=(c*St-f*ot+h*J)*pt,t[1]=(s*ot-n*St-r*J)*pt,t[2]=(P*m-w*_+E*x)*pt,t[3]=(b*_-S*m-M*x)*pt,t[4]=(f*X-o*St-h*st)*pt,t[5]=(e*St-s*X+r*st)*pt,t[6]=(w*y-T*m-E*D)*pt,t[7]=(g*m-b*y+M*D)*pt,t[8]=(o*ot-c*X+h*U)*pt,t[9]=(n*X-e*ot-r*U)*pt,t[10]=(T*_-P*y+E*a)*pt,t[11]=(S*y-g*_-M*a)*pt,t[12]=(c*st-o*J-f*U)*pt,t[13]=(e*J-n*st+s*U)*pt,t[14]=(P*D-T*x-w*a)*pt,t[15]=(g*x-S*D+b*a)*pt,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,c=t.y,f=t.z,h=r*o,g=r*c;return this.set(h*o+n,h*c-s*f,h*f+s*c,0,h*c+s*f,g*c+n,g*f-s*o,0,h*f-s*c,g*f+s*o,r*f*f+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,c=e._z,f=e._w,h=r+r,g=o+o,S=c+c,b=r*h,M=r*g,T=r*S,P=o*g,w=o*S,E=c*S,a=f*h,D=f*g,y=f*S,x=n.x,_=n.y,m=n.z;return s[0]=(1-(P+E))*x,s[1]=(M+y)*x,s[2]=(T-D)*x,s[3]=0,s[4]=(M-y)*_,s[5]=(1-(b+E))*_,s[6]=(w+a)*_,s[7]=0,s[8]=(T+D)*m,s[9]=(w-a)*m,s[10]=(1-(b+P))*m,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=Ba.set(s[0],s[1],s[2]).length(),c=Ba.set(s[4],s[5],s[6]).length(),f=Ba.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Us.copy(this);let h=1/o,g=1/c,S=1/f;return Us.elements[0]*=h,Us.elements[1]*=h,Us.elements[2]*=h,Us.elements[4]*=g,Us.elements[5]*=g,Us.elements[6]*=g,Us.elements[8]*=S,Us.elements[9]*=S,Us.elements[10]*=S,e.setFromRotationMatrix(Us),n.x=o,n.y=c,n.z=f,this}makePerspective(t,e,n,s,r,o,c=ws,f=!1){let h=this.elements,g=2*r/(e-t),S=2*r/(n-s),b=(e+t)/(e-t),M=(n+s)/(n-s),T,P;if(f)T=r/(o-r),P=o*r/(o-r);else if(c===ws)T=-(o+r)/(o-r),P=-2*o*r/(o-r);else if(c===so)T=-o/(o-r),P=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=b,h[12]=0,h[1]=0,h[5]=S,h[9]=M,h[13]=0,h[2]=0,h[6]=0,h[10]=T,h[14]=P,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,c=ws,f=!1){let h=this.elements,g=2/(e-t),S=2/(n-s),b=-(e+t)/(e-t),M=-(n+s)/(n-s),T,P;if(f)T=1/(o-r),P=o/(o-r);else if(c===ws)T=-2/(o-r),P=-(o+r)/(o-r);else if(c===so)T=-1/(o-r),P=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+c);return h[0]=g,h[4]=0,h[8]=0,h[12]=b,h[1]=0,h[5]=S,h[9]=0,h[13]=M,h[2]=0,h[6]=0,h[10]=T,h[14]=P,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ba=new Q,Us=new Jn,X1=new Q(0,0,0),Y1=new Q(1,1,1),Hr=new Q,wc=new Q,gs=new Q,Ap=new Jn,Rp=new es,Ts=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],c=s[8],f=s[1],h=s[5],g=s[9],S=s[2],b=s[6],M=s[10];switch(e){case"XYZ":this._y=Math.asin(Nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-g,M),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(b,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Nn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(c,M),this._z=Math.atan2(f,h)):(this._y=Math.atan2(-S,r),this._z=0);break;case"ZXY":this._x=Math.asin(Nn(b,-1,1)),Math.abs(b)<.9999999?(this._y=Math.atan2(-S,M),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(f,r));break;case"ZYX":this._y=Math.asin(-Nn(S,-1,1)),Math.abs(S)<.9999999?(this._x=Math.atan2(b,M),this._z=Math.atan2(f,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Nn(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,h),this._y=Math.atan2(-S,r)):(this._x=0,this._y=Math.atan2(c,M));break;case"XZY":this._z=Math.asin(-Nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(b,h),this._y=Math.atan2(c,r)):(this._x=Math.atan2(-g,M),this._y=0);break;default:dn("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ap.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ap,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rp.setFromEuler(this),this.setFromQuaternion(Rp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ts.DEFAULT_ORDER="XYZ";var oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},q1=0,Cp=new Q,za=new es,gr=new Jn,Tc=new Q,Ko=new Q,Z1=new Q,J1=new es,Ip=new Q(1,0,0),Pp=new Q(0,1,0),Lp=new Q(0,0,1),Dp={type:"added"},$1={type:"removed"},ka={type:"childadded",child:null},ru={type:"childremoved",child:null},Li=class i extends tr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:q1++}),this.uuid=ea(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new Q,e=new Ts,n=new es,s=new Q(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jn},normalMatrix:{value:new xn}}),this.matrix=new Jn,this.matrixWorld=new Jn,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return za.setFromAxisAngle(t,e),this.quaternion.multiply(za),this}rotateOnWorldAxis(t,e){return za.setFromAxisAngle(t,e),this.quaternion.premultiply(za),this}rotateX(t){return this.rotateOnAxis(Ip,t)}rotateY(t){return this.rotateOnAxis(Pp,t)}rotateZ(t){return this.rotateOnAxis(Lp,t)}translateOnAxis(t,e){return Cp.copy(t).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ip,t)}translateY(t){return this.translateOnAxis(Pp,t)}translateZ(t){return this.translateOnAxis(Lp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Tc.copy(t):Tc.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gr.lookAt(Ko,Tc,this.up):gr.lookAt(Tc,Ko,this.up),this.quaternion.setFromRotationMatrix(gr),s&&(gr.extractRotation(s.matrixWorld),za.setFromRotationMatrix(gr),this.quaternion.premultiply(za.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(un("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dp),ka.child=t,this.dispatchEvent(ka),ka.child=null):un("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($1),ru.child=t,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gr.multiply(t.parent.matrixWorld)),t.applyMatrix4(gr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dp),ka.child=t,this.dispatchEvent(ka),ka.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,t,Z1),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,J1,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,c=r.length;o<c;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(c=>({...c,boundingBox:c.boundingBox?c.boundingBox.toJSON():void 0,boundingSphere:c.boundingSphere?c.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(c=>({...c})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(c,f){return c[f.uuid]===void 0&&(c[f.uuid]=f.toJSON(t)),f.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let c=this.geometry.parameters;if(c!==void 0&&c.shapes!==void 0){let f=c.shapes;if(Array.isArray(f))for(let h=0,g=f.length;h<g;h++){let S=f[h];r(t.shapes,S)}else r(t.shapes,f)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let c=[];for(let f=0,h=this.material.length;f<h;f++)c.push(r(t.materials,this.material[f]));s.material=c}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let c=0;c<this.children.length;c++)s.children.push(this.children[c].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let c=0;c<this.animations.length;c++){let f=this.animations[c];s.animations.push(r(t.animations,f))}}if(e){let c=o(t.geometries),f=o(t.materials),h=o(t.textures),g=o(t.images),S=o(t.shapes),b=o(t.skeletons),M=o(t.animations),T=o(t.nodes);c.length>0&&(n.geometries=c),f.length>0&&(n.materials=f),h.length>0&&(n.textures=h),g.length>0&&(n.images=g),S.length>0&&(n.shapes=S),b.length>0&&(n.skeletons=b),M.length>0&&(n.animations=M),T.length>0&&(n.nodes=T)}return n.object=s,n;function o(c){let f=[];for(let h in c){let g=c[h];delete g.metadata,f.push(g)}return f}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Li.DEFAULT_UP=new Q(0,1,0);Li.DEFAULT_MATRIX_AUTO_UPDATE=!0;Li.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var zn=class extends Li{constructor(){super(),this.isGroup=!0,this.type="Group"}},K1={type:"move"},lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,c=this._targetRay,f=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let P of t.hand.values()){let w=e.getJointPose(P,n),E=this._getHandJoint(h,P);w!==null&&(E.matrix.fromArray(w.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=w.radius),E.visible=w!==null}let g=h.joints["index-finger-tip"],S=h.joints["thumb-tip"],b=g.position.distanceTo(S.position),M=.02,T=.005;h.inputState.pinching&&b>M+T?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&b<=M-T&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else f!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(f.matrix.fromArray(r.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,r.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(r.linearVelocity)):f.hasLinearVelocity=!1,r.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(r.angularVelocity)):f.hasAngularVelocity=!1,f.eventsEnabled&&f.dispatchEvent({type:"gripUpdated",data:t,target:this})));c!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,this.dispatchEvent(K1)))}return c!==null&&(c.visible=s!==null),f!==null&&(f.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},W0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gr={h:0,s:0,l:0},Ac={h:0,s:0,l:0};function au(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var je=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Bi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Xn.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Xn.workingColorSpace){if(t=H1(t,1),e=Nn(e,0,1),n=Nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=au(o,r,t+1/3),this.g=au(o,r,t),this.b=au(o,r,t-1/3)}return Xn.colorSpaceToWorking(this,s),this}setStyle(t,e=Bi){function n(r){r!==void 0&&parseFloat(r)<1&&dn("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],c=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(c))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:dn("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);dn("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Bi){let n=W0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):dn("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=br(t.r),this.g=br(t.g),this.b=br(t.b),this}copyLinearToSRGB(t){return this.r=eo(t.r),this.g=eo(t.g),this.b=eo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Bi){return Xn.workingToColorSpace(ts.copy(this),t),Math.round(Nn(ts.r*255,0,255))*65536+Math.round(Nn(ts.g*255,0,255))*256+Math.round(Nn(ts.b*255,0,255))}getHexString(t=Bi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xn.workingColorSpace){Xn.workingToColorSpace(ts.copy(this),e);let n=ts.r,s=ts.g,r=ts.b,o=Math.max(n,s,r),c=Math.min(n,s,r),f,h,g=(c+o)/2;if(c===o)f=0,h=0;else{let S=o-c;switch(h=g<=.5?S/(o+c):S/(2-o-c),o){case n:f=(s-r)/S+(s<r?6:0);break;case s:f=(r-n)/S+2;break;case r:f=(n-s)/S+4;break}f/=6}return t.h=f,t.s=h,t.l=g,t}getRGB(t,e=Xn.workingColorSpace){return Xn.workingToColorSpace(ts.copy(this),e),t.r=ts.r,t.g=ts.g,t.b=ts.b,t}getStyle(t=Bi){Xn.workingToColorSpace(ts.copy(this),t);let e=ts.r,n=ts.g,s=ts.b;return t!==Bi?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gr),this.setHSL(Gr.h+t,Gr.s+e,Gr.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gr),t.getHSL(Ac);let n=tu(Gr.h,Ac.h,e),s=tu(Gr.s,Ac.s,e),r=tu(Gr.l,Ac.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ts=new je;je.NAMES=W0;var ml=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new je(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Yr=class extends Li{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ts,this.environmentIntensity=1,this.environmentRotation=new Ts,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fs=new Q,xr=new Q,ou=new Q,_r=new Q,Ha=new Q,Ga=new Q,Np=new Q,lu=new Q,cu=new Q,fu=new Q,hu=new gi,uu=new gi,du=new gi,Mr=class i{constructor(t=new Q,e=new Q,n=new Q){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Fs.subVectors(t,e),s.cross(Fs);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Fs.subVectors(s,e),xr.subVectors(n,e),ou.subVectors(t,e);let o=Fs.dot(Fs),c=Fs.dot(xr),f=Fs.dot(ou),h=xr.dot(xr),g=xr.dot(ou),S=o*h-c*c;if(S===0)return r.set(0,0,0),null;let b=1/S,M=(h*f-c*g)*b,T=(o*g-c*f)*b;return r.set(1-M-T,T,M)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_r)===null?!1:_r.x>=0&&_r.y>=0&&_r.x+_r.y<=1}static getInterpolation(t,e,n,s,r,o,c,f){return this.getBarycoord(t,e,n,s,_r)===null?(f.x=0,f.y=0,"z"in f&&(f.z=0),"w"in f&&(f.w=0),null):(f.setScalar(0),f.addScaledVector(r,_r.x),f.addScaledVector(o,_r.y),f.addScaledVector(c,_r.z),f)}static getInterpolatedAttribute(t,e,n,s,r,o){return hu.setScalar(0),uu.setScalar(0),du.setScalar(0),hu.fromBufferAttribute(t,e),uu.fromBufferAttribute(t,n),du.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(hu,r.x),o.addScaledVector(uu,r.y),o.addScaledVector(du,r.z),o}static isFrontFacing(t,e,n,s){return Fs.subVectors(n,e),xr.subVectors(t,e),Fs.cross(xr).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fs.subVectors(this.c,this.b),xr.subVectors(this.a,this.b),Fs.cross(xr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,c;Ha.subVectors(s,n),Ga.subVectors(r,n),lu.subVectors(t,n);let f=Ha.dot(lu),h=Ga.dot(lu);if(f<=0&&h<=0)return e.copy(n);cu.subVectors(t,s);let g=Ha.dot(cu),S=Ga.dot(cu);if(g>=0&&S<=g)return e.copy(s);let b=f*S-g*h;if(b<=0&&f>=0&&g<=0&&f-g>0)return o=f/(f-g),e.copy(n).addScaledVector(Ha,o);fu.subVectors(t,r);let M=Ha.dot(fu),T=Ga.dot(fu);if(T>=0&&M<=T)return e.copy(r);let P=M*h-f*T;if(P<=0&&h>=0&&T<=0)return c=h/(h-T),e.copy(n).addScaledVector(Ga,c);let w=g*T-M*S;if(w<=0&&S-g>=0&&M-T>=0)return Np.subVectors(r,s),c=(S-g)/(S-g+(M-T)),e.copy(s).addScaledVector(Np,c);let E=1/(w+P+b);return o=P*E,c=b*E,e.copy(n).addScaledVector(Ha,o).addScaledVector(Ga,c)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},As=class{constructor(t=new Q(1/0,1/0,1/0),e=new Q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Os.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Os.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Os.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,c=r.count;o<c;o++)t.isMesh===!0?t.getVertexPosition(o,Os):Os.fromBufferAttribute(r,o),Os.applyMatrix4(t.matrixWorld),this.expandByPoint(Os);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rc.copy(n.boundingBox)),Rc.applyMatrix4(t.matrixWorld),this.union(Rc)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Os),Os.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(jo),Cc.subVectors(this.max,jo),Va.subVectors(t.a,jo),Wa.subVectors(t.b,jo),Xa.subVectors(t.c,jo),Vr.subVectors(Wa,Va),Wr.subVectors(Xa,Wa),ca.subVectors(Va,Xa);let e=[0,-Vr.z,Vr.y,0,-Wr.z,Wr.y,0,-ca.z,ca.y,Vr.z,0,-Vr.x,Wr.z,0,-Wr.x,ca.z,0,-ca.x,-Vr.y,Vr.x,0,-Wr.y,Wr.x,0,-ca.y,ca.x,0];return!pu(e,Va,Wa,Xa,Cc)||(e=[1,0,0,0,1,0,0,0,1],!pu(e,Va,Wa,Xa,Cc))?!1:(Ic.crossVectors(Vr,Wr),e=[Ic.x,Ic.y,Ic.z],pu(e,Va,Wa,Xa,Cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Os).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Os).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yr),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},yr=[new Q,new Q,new Q,new Q,new Q,new Q,new Q,new Q],Os=new Q,Rc=new As,Va=new Q,Wa=new Q,Xa=new Q,Vr=new Q,Wr=new Q,ca=new Q,jo=new Q,Cc=new Q,Ic=new Q,fa=new Q;function pu(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fa.fromArray(i,r);let c=s.x*Math.abs(fa.x)+s.y*Math.abs(fa.y)+s.z*Math.abs(fa.z),f=t.dot(fa),h=e.dot(fa),g=n.dot(fa);if(Math.max(-Math.max(f,h,g),Math.min(f,h,g))>c)return!1}return!0}var Oi=new Q,Pc=new Yt,j1=0,Xi=class extends tr{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j1++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ad,this.updateRanges=[],this.gpuType=Cs,this.version=0,this._normalizationScale=t!==void 0?vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Pc.fromBufferAttribute(this,e),Pc.applyMatrix3(t),this.setXY(e,Pc.x,Pc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix3(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.applyMatrix4(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.applyNormalMatrix(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oi.fromBufferAttribute(this,e),Oi.transformDirection(t),this.setXYZ(e,Oi.x,Oi.y,Oi.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):G0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):V0(t,this.array)}};var gl=class extends Xi{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xl=class extends Xi{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Rn=class extends Xi{constructor(t,e,n){super(new Float32Array(t),e,n)}},Q1=new As,Qo=new Q,mu=new Q,qr=class{constructor(t=new Q,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Q1.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Qo.subVectors(t,this.center);let e=Qo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Qo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(mu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Qo.copy(t.center).add(mu)),this.expandByPoint(Qo.copy(t.center).sub(mu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},tg=0,Es=new Jn,gu=new Li,Ya=new Q,xs=new As,tl=new As,Wi=new Q,Ei=class i extends tr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tg++}),this.uuid=ea(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(z1(t)?xl:gl)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xn().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Es.makeRotationFromQuaternion(t),this.applyMatrix4(Es),this}rotateX(t){return Es.makeRotationX(t),this.applyMatrix4(Es),this}rotateY(t){return Es.makeRotationY(t),this.applyMatrix4(Es),this}rotateZ(t){return Es.makeRotationZ(t),this.applyMatrix4(Es),this}translate(t,e,n){return Es.makeTranslation(t,e,n),this.applyMatrix4(Es),this}scale(t,e,n){return Es.makeScale(t,e,n),this.applyMatrix4(Es),this}lookAt(t){return gu.lookAt(t),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ya).negate(),this.translate(Ya.x,Ya.y,Ya.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Rn(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&dn("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new As);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){un("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Q(-1/0,-1/0,-1/0),new Q(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];xs.setFromBufferAttribute(r),this.morphTargetsRelative?(Wi.addVectors(this.boundingBox.min,xs.min),this.boundingBox.expandByPoint(Wi),Wi.addVectors(this.boundingBox.max,xs.max),this.boundingBox.expandByPoint(Wi)):(this.boundingBox.expandByPoint(xs.min),this.boundingBox.expandByPoint(xs.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&un('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){un("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Q,1/0);return}if(t){let n=this.boundingSphere.center;if(xs.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let c=e[r];tl.setFromBufferAttribute(c),this.morphTargetsRelative?(Wi.addVectors(xs.min,tl.min),xs.expandByPoint(Wi),Wi.addVectors(xs.max,tl.max),xs.expandByPoint(Wi)):(xs.expandByPoint(tl.min),xs.expandByPoint(tl.max))}xs.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Wi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Wi));if(e)for(let r=0,o=e.length;r<o;r++){let c=e[r],f=this.morphTargetsRelative;for(let h=0,g=c.count;h<g;h++)Wi.fromBufferAttribute(c,h),f&&(Ya.fromBufferAttribute(t,h),Wi.add(Ya)),s=Math.max(s,n.distanceToSquared(Wi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&un('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){un("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new Xi(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let c=[],f=[],h=new Uint8Array(n.count);for(let st=0;st<n.count;st++)c[st]=new Q,f[st]=new Q;let g=new Q,S=new Q,b=new Q,M=new Yt,T=new Yt,P=new Yt,w=new Q,E=new Q;function a(st,X,J){h[st]=h[X]=h[J]=1,g.fromBufferAttribute(n,st),S.fromBufferAttribute(n,X),b.fromBufferAttribute(n,J),M.fromBufferAttribute(r,st),T.fromBufferAttribute(r,X),P.fromBufferAttribute(r,J),S.sub(g),b.sub(g),T.sub(M),P.sub(M);let ot=1/(T.x*P.y-P.x*T.y);isFinite(ot)&&(w.copy(S).multiplyScalar(P.y).addScaledVector(b,-T.y).multiplyScalar(ot),E.copy(b).multiplyScalar(T.x).addScaledVector(S,-P.x).multiplyScalar(ot),c[st].add(w),c[X].add(w),c[J].add(w),f[st].add(E),f[X].add(E),f[J].add(E))}let D=this.groups;D.length===0&&(D=[{start:0,count:t.count}]);for(let st=0,X=D.length;st<X;++st){let J=D[st],ot=J.start,St=J.count;for(let $=ot,pt=ot+St;$<pt;$+=3)a(t.getX($+0),t.getX($+1),t.getX($+2))}let y=new Q,x=new Q,_=new Q,m=new Q;function U(st){_.fromBufferAttribute(s,st),m.copy(_);let X=c[st];y.copy(X),y.sub(_.multiplyScalar(_.dot(X))).normalize(),x.crossVectors(m,X);let ot=x.dot(f[st])<0?-1:1;o.setXYZW(st,y.x,y.y,y.z,ot)}for(let st=0,X=n.count;st<X;++st)h[st]&&U(st);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xi(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let b=0,M=n.count;b<M;b++)n.setXYZ(b,0,0,0);let s=new Q,r=new Q,o=new Q,c=new Q,f=new Q,h=new Q,g=new Q,S=new Q;if(t)for(let b=0,M=t.count;b<M;b+=3){let T=t.getX(b+0),P=t.getX(b+1),w=t.getX(b+2);s.fromBufferAttribute(e,T),r.fromBufferAttribute(e,P),o.fromBufferAttribute(e,w),g.subVectors(o,r),S.subVectors(s,r),g.cross(S),c.fromBufferAttribute(n,T),f.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),c.add(g),f.add(g),h.add(g),n.setXYZ(T,c.x,c.y,c.z),n.setXYZ(P,f.x,f.y,f.z),n.setXYZ(w,h.x,h.y,h.z)}else for(let b=0,M=e.count;b<M;b+=3)s.fromBufferAttribute(e,b+0),r.fromBufferAttribute(e,b+1),o.fromBufferAttribute(e,b+2),g.subVectors(o,r),S.subVectors(s,r),g.cross(S),n.setXYZ(b+0,g.x,g.y,g.z),n.setXYZ(b+1,g.x,g.y,g.z),n.setXYZ(b+2,g.x,g.y,g.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Wi.fromBufferAttribute(t,e),Wi.normalize(),t.setXYZ(e,Wi.x,Wi.y,Wi.z)}toNonIndexed(){function t(c,f){let h=c.array,g=c.itemSize,S=c.normalized,b=new h.constructor(f.length*g),M=0,T=0;for(let P=0,w=f.length;P<w;P++){c.isInterleavedBufferAttribute?M=f[P]*c.data.stride+c.offset:M=f[P]*g;for(let E=0;E<g;E++)b[T++]=h[M++]}return new Xi(b,g,S)}if(this.index===null)return dn("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let c in s){let f=s[c],h=t(f,n);e.setAttribute(c,h)}let r=this.morphAttributes;for(let c in r){let f=[],h=r[c];for(let g=0,S=h.length;g<S;g++){let b=h[g],M=t(b,n);f.push(M)}e.morphAttributes[c]=f}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let c=0,f=o.length;c<f;c++){let h=o[c];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let f=this.parameters;for(let h in f)f[h]!==void 0&&(t[h]=f[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let f in n){let h=n[f];t.data.attributes[f]=h.toJSON(t.data)}let s={},r=!1;for(let f in this.morphAttributes){let h=this.morphAttributes[f],g=[];for(let S=0,b=h.length;S<b;S++){let M=h[S];g.push(M.toJSON(t.data))}g.length>0&&(s[f]=g,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let c=this.boundingSphere;return c!==null&&(t.data.boundingSphere=c.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let g=s[h];this.setAttribute(h,g.clone(e))}let r=t.morphAttributes;for(let h in r){let g=[],S=r[h];for(let b=0,M=S.length;b<M;b++)g.push(S[b].clone(e));this.morphAttributes[h]=g}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,g=o.length;h<g;h++){let S=o[h];this.addGroup(S.start,S.count,S.materialIndex)}let c=t.boundingBox;c!==null&&(this.boundingBox=c.clone());let f=t.boundingSphere;return f!==null&&(this.boundingSphere=f.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_l=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ad,this.updateRanges=[],this.version=0,this.uuid=ea()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Up(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Up(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ea()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var as=new Q,co=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?vh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyMatrix4(t),this.setXYZ(e,as.x,as.y,as.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.applyNormalMatrix(t),this.setXYZ(e,as.x,as.y,as.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)as.fromBufferAttribute(this,e),as.transformDirection(t),this.setXYZ(e,as.x,as.y,as.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){dl("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xi(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){dl("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):G0(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):V0(t,this.data.array)}},xu=new Q,eg=new Q,ng=new xn,Bs=class{constructor(t=new Q(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xu.subVectors(n,e).cross(eg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(xu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ng.getNormalMatrix(t),s=this.coplanarPoint(xu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},ig=0,er=class extends tr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=ea(),this.name="",this.type="Material",this.blending=bo,this.side=Qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gu,this.blendDst=Vu,this.blendEquation=_a,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=no,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=P0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=jc,this.stencilZFail=jc,this.stencilZPass=jc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){dn(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){dn(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let c in r){let f=r[c];delete f.metadata,o.push(f)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new je().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Bs().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},fo=class extends er{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qa,el=new Q,Za=new Q,Ja=new Q,$a=new Yt,nl=new Yt,X0=new Jn,Lc=new Q,il=new Q,Dc=new Q,Fp=new Yt,_u=new Yt,Op=new Yt,ho=class extends Li{constructor(t=new fo){if(super(),this.isSprite=!0,this.type="Sprite",qa===void 0){qa=new Ei;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _l(e,5);qa.setIndex([0,1,2,0,2,3]),qa.setAttribute("position",new co(n,3,0,!1)),qa.setAttribute("uv",new co(n,2,3,!1))}this.geometry=qa,this.material=t,this.center=new Yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&un('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Za.setFromMatrixScale(this.matrixWorld),X0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ja.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Za.multiplyScalar(-Ja.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Nc(Lc.set(-.5,-.5,0),Ja,o,Za,s,r),Nc(il.set(.5,-.5,0),Ja,o,Za,s,r),Nc(Dc.set(.5,.5,0),Ja,o,Za,s,r),Fp.set(0,0),_u.set(1,0),Op.set(1,1);let c=t.ray.intersectTriangle(Lc,il,Dc,!1,el);if(c===null&&(Nc(il.set(-.5,.5,0),Ja,o,Za,s,r),_u.set(0,1),c=t.ray.intersectTriangle(Lc,Dc,il,!1,el),c===null))return;let f=t.ray.origin.distanceTo(el);f<t.near||f>t.far||e.push({distance:f,point:el.clone(),uv:Mr.getInterpolation(el,Lc,il,Dc,Fp,_u,Op,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Nc(i,t,e,n,s,r){$a.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(nl.x=r*$a.x-s*$a.y,nl.y=s*$a.x+r*$a.y):nl.copy($a),i.copy(t),i.x+=nl.x,i.y+=nl.y,i.applyMatrix4(X0)}var vr=new Q,yu=new Q,Uc=new Q,Fc=new Q,yl=class{constructor(t=new Q,e=new Q(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vr)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vr.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vr.copy(this.origin).addScaledVector(this.direction,e),vr.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){yu.copy(t).add(e).multiplyScalar(.5),Uc.copy(e).sub(t).normalize(),Fc.copy(this.origin).sub(yu);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Uc),c=Fc.dot(this.direction),f=-Fc.dot(Uc),h=Fc.lengthSq(),g=Math.abs(1-o*o),S,b,M,T;if(g>0)if(S=o*f-c,b=o*c-f,T=r*g,S>=0)if(b>=-T)if(b<=T){let P=1/g;S*=P,b*=P,M=S*(S+o*b+2*c)+b*(o*S+b+2*f)+h}else b=r,S=Math.max(0,-(o*b+c)),M=-S*S+b*(b+2*f)+h;else b=-r,S=Math.max(0,-(o*b+c)),M=-S*S+b*(b+2*f)+h;else b<=-T?(S=Math.max(0,-(-o*r+c)),b=S>0?-r:Math.min(Math.max(-r,-f),r),M=-S*S+b*(b+2*f)+h):b<=T?(S=0,b=Math.min(Math.max(-r,-f),r),M=b*(b+2*f)+h):(S=Math.max(0,-(o*r+c)),b=S>0?r:Math.min(Math.max(-r,-f),r),M=-S*S+b*(b+2*f)+h);else b=o>0?-r:r,S=Math.max(0,-(o*b+c)),M=-S*S+b*(b+2*f)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,S),s&&s.copy(yu).addScaledVector(Uc,b),M}intersectSphere(t,e){if(t.radius<0)return null;vr.subVectors(t.center,this.origin);let n=vr.dot(this.direction),s=vr.dot(vr)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),c=n-o,f=n+o;return f<0?null:c<0?this.at(f,e):this.at(c,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,c,f,h=1/this.direction.x,g=1/this.direction.y,S=1/this.direction.z,b=this.origin;return h>=0?(n=(t.min.x-b.x)*h,s=(t.max.x-b.x)*h):(n=(t.max.x-b.x)*h,s=(t.min.x-b.x)*h),g>=0?(r=(t.min.y-b.y)*g,o=(t.max.y-b.y)*g):(r=(t.max.y-b.y)*g,o=(t.min.y-b.y)*g),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),S>=0?(c=(t.min.z-b.z)*S,f=(t.max.z-b.z)*S):(c=(t.max.z-b.z)*S,f=(t.min.z-b.z)*S),n>f||c>s)||((c>n||n!==n)&&(n=c),(f<s||s!==s)&&(s=f),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,vr)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,c=this.direction,f=c.x,h=c.y,g=c.z,S=t.x-o.x,b=t.y-o.y,M=t.z-o.z,T=e.x-o.x,P=e.y-o.y,w=e.z-o.z,E=n.x-o.x,a=n.y-o.y,D=n.z-o.z,y=Math.abs(f),x=Math.abs(h),_=Math.abs(g),m,U,st,X,J,ot,St,$,pt,Tt,mt,Qt;if(y>=x&&y>=_?(st=f,ot=S,pt=T,Qt=E,f>=0?(m=h,U=g,X=b,J=M,St=P,$=w,Tt=a,mt=D):(m=g,U=h,X=M,J=b,St=w,$=P,Tt=D,mt=a)):x>=_?(st=h,ot=b,pt=P,Qt=a,h>=0?(m=g,U=f,X=M,J=S,St=w,$=T,Tt=D,mt=E):(m=f,U=g,X=S,J=M,St=T,$=w,Tt=E,mt=D)):(st=g,ot=M,pt=w,Qt=D,g>=0?(m=f,U=h,X=S,J=b,St=T,$=P,Tt=E,mt=a):(m=h,U=f,X=b,J=S,St=P,$=T,Tt=a,mt=E)),st===0)return null;let Et=m/st,wt=U/st,Ht=1/st,Oe=X-Et*ot,Ze=J-wt*ot,Dt=St-Et*pt,be=$-wt*pt,Gt=Tt-Et*Qt,Qe=mt-wt*Qt,Kt=Gt*be-Qe*Dt,Xe=Oe*Qe-Ze*Gt,jn=Dt*Ze-be*Oe;if(s){if(Kt<0||Xe<0||jn<0)return null}else if((Kt<0||Xe<0||jn<0)&&(Kt>0||Xe>0||jn>0))return null;let Ye=Kt+Xe+jn;if(Ye===0)return null;let gn=Ht*(Kt*ot+Xe*pt+jn*Qt);return(Ye>0?gn<0:gn>0)?null:this.at(gn/Ye,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},zs=class extends er{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Df,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Bp=new Jn,ha=new yl,Oc=new qr,zp=new Q,Bc=new Q,zc=new Q,kc=new Q,vu=new Q,Hc=new Q,kp=new Q,Gc=new Q,Un=class extends Li{constructor(t=new Ei,e=new zs){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let c=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[c]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let c=this.morphTargetInfluences;if(r&&c){Hc.set(0,0,0);for(let f=0,h=r.length;f<h;f++){let g=c[f],S=r[f];g!==0&&(vu.fromBufferAttribute(S,t),o?Hc.addScaledVector(vu,g):Hc.addScaledVector(vu.sub(e),g))}e.add(Hc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oc.copy(n.boundingSphere),Oc.applyMatrix4(r),ha.copy(t.ray).recast(t.near),!(Oc.containsPoint(ha.origin)===!1&&(ha.intersectSphere(Oc,zp)===null||ha.origin.distanceToSquared(zp)>(t.far-t.near)**2))&&(Bp.copy(r).invert(),ha.copy(t.ray).applyMatrix4(Bp),!(n.boundingBox!==null&&ha.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ha)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,c=r.index,f=r.attributes.position,h=r.attributes.uv,g=r.attributes.uv1,S=r.attributes.normal,b=r.groups,M=r.drawRange;if(c!==null)if(Array.isArray(o))for(let T=0,P=b.length;T<P;T++){let w=b[T],E=o[w.materialIndex],a=Math.max(w.start,M.start),D=Math.min(c.count,Math.min(w.start+w.count,M.start+M.count));for(let y=a,x=D;y<x;y+=3){let _=c.getX(y),m=c.getX(y+1),U=c.getX(y+2);s=Vc(this,E,t,n,h,g,S,_,m,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=w.materialIndex,e.push(s))}}else{let T=Math.max(0,M.start),P=Math.min(c.count,M.start+M.count);for(let w=T,E=P;w<E;w+=3){let a=c.getX(w),D=c.getX(w+1),y=c.getX(w+2);s=Vc(this,o,t,n,h,g,S,a,D,y),s&&(s.faceIndex=Math.floor(w/3),e.push(s))}}else if(f!==void 0)if(Array.isArray(o))for(let T=0,P=b.length;T<P;T++){let w=b[T],E=o[w.materialIndex],a=Math.max(w.start,M.start),D=Math.min(f.count,Math.min(w.start+w.count,M.start+M.count));for(let y=a,x=D;y<x;y+=3){let _=y,m=y+1,U=y+2;s=Vc(this,E,t,n,h,g,S,_,m,U),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=w.materialIndex,e.push(s))}}else{let T=Math.max(0,M.start),P=Math.min(f.count,M.start+M.count);for(let w=T,E=P;w<E;w+=3){let a=w,D=w+1,y=w+2;s=Vc(this,o,t,n,h,g,S,a,D,y),s&&(s.faceIndex=Math.floor(w/3),e.push(s))}}}};function sg(i,t,e,n,s,r,o,c){let f;if(t.side===$i?f=n.intersectTriangle(o,r,s,!0,c):f=n.intersectTriangle(s,r,o,t.side===Qr,c),f===null)return null;Gc.copy(c),Gc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Gc);return h<e.near||h>e.far?null:{distance:h,point:Gc.clone(),object:i}}function Vc(i,t,e,n,s,r,o,c,f,h){i.getVertexPosition(c,Bc),i.getVertexPosition(f,zc),i.getVertexPosition(h,kc);let g=sg(i,t,e,n,Bc,zc,kc,kp);if(g){let S=new Q;Mr.getBarycoord(kp,Bc,zc,kc,S),s&&(g.uv=Mr.getInterpolatedAttribute(s,c,f,h,S,new Yt)),r&&(g.uv1=Mr.getInterpolatedAttribute(r,c,f,h,S,new Yt)),o&&(g.normal=Mr.getInterpolatedAttribute(o,c,f,h,S,new Q),g.normal.dot(n.direction)>0&&g.normal.multiplyScalar(-1));let b={a:c,b:f,c:h,normal:new Q,materialIndex:0};Mr.getNormal(Bc,zc,kc,b.normal),g.face=b,g.barycoord=S}return g}var vl=class extends ls{constructor(t=null,e=1,n=1,s,r,o,c,f,h=Pi,g=Pi,S,b){super(null,o,c,f,h,g,s,r,S,b),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var uo=class extends Xi{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ka=new Jn,Hp=new Jn,Wc=[],Gp=new As,rg=new Jn,sl=new Un,rl=new qr,nr=class extends Un{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uo(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new As),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ka),Gp.copy(t.boundingBox).applyMatrix4(Ka),this.boundingBox.union(Gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ka),rl.copy(t.boundingSphere).applyMatrix4(Ka),this.boundingSphere.union(rl)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let c=0;c<n.length;c++)n[c]=s[o+c]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(sl.geometry=this.geometry,sl.material=this.material,sl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),t.ray.intersectsSphere(rl)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ka),Hp.multiplyMatrices(n,Ka),sl.matrixWorld=Hp,sl.raycast(t,Wc);for(let o=0,c=Wc.length;o<c;o++){let f=Wc[o];f.instanceId=r,f.object=this,e.push(f)}Wc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new uo(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(s*this.count),s,this.count,kf,Cs));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let c=this.geometry.morphTargetsRelative?1:1-o,f=s*t;return r[f]=c,r.set(n,f+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ua=new qr,ag=new Yt(.5,.5),Xc=new Q,Zr=class{constructor(t=new Bs,e=new Bs,n=new Bs,s=new Bs,r=new Bs,o=new Bs){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let c=this.planes;return c[0].copy(t),c[1].copy(e),c[2].copy(n),c[3].copy(s),c[4].copy(r),c[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ws,n=!1){let s=this.planes,r=t.elements,o=r[0],c=r[1],f=r[2],h=r[3],g=r[4],S=r[5],b=r[6],M=r[7],T=r[8],P=r[9],w=r[10],E=r[11],a=r[12],D=r[13],y=r[14],x=r[15];if(s[0].setComponents(h-o,M-g,E-T,x-a).normalize(),s[1].setComponents(h+o,M+g,E+T,x+a).normalize(),s[2].setComponents(h+c,M+S,E+P,x+D).normalize(),s[3].setComponents(h-c,M-S,E-P,x-D).normalize(),n)s[4].setComponents(f,b,w,y).normalize(),s[5].setComponents(h-f,M-b,E-w,x-y).normalize();else if(s[4].setComponents(h-f,M-b,E-w,x-y).normalize(),e===ws)s[5].setComponents(h+f,M+b,E+w,x+y).normalize();else if(e===so)s[5].setComponents(f,b,w,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ua.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ua.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ua)}intersectsSprite(t){ua.center.set(0,0,0);let e=ag.distanceTo(t.center);return ua.radius=.7071067811865476+e,ua.applyMatrix4(t.matrixWorld),this.intersectsSphere(ua)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xc.x=s.normal.x>0?t.max.x:t.min.x,Xc.y=s.normal.y>0?t.max.y:t.min.y,Xc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Vp=new Jn,df=class i{constructor(){this.coordinateSystem=ws,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Vp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zr),n[s].setFromProjectionMatrix(Vp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ml=class extends ls{constructor(t=[],e=ya,n,s,r,o,c,f,h,g){super(t,e,n,s,r,o,c,f,h,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Er=class extends ls{constructor(t,e,n,s,r,o,c,f,h){super(t,e,n,s,r,o,c,f,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wr=class extends ls{constructor(t,e,n=ks,s,r,o,c=Pi,f=Pi,h,g=Sr,S=1){if(g!==Sr&&g!==Rr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let b={width:t,height:e,depth:S};super(b,s,r,o,c,f,g,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ao(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},bl=class extends wr{constructor(t,e=ks,n=ya,s,r,o=Pi,c=Pi,f,h=Sr){let g={width:t,height:t,depth:1},S=[g,g,g,g,g,g];super(t,t,e,n,s,r,o,c,f,h),this.image=S,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Sl=class extends ls{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ir=class i extends Ei{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let c=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let f=[],h=[],g=[],S=[],b=0,M=0;T("z","y","x",-1,-1,n,e,t,o,r,0),T("z","y","x",1,-1,n,e,-t,o,r,1),T("x","z","y",1,1,t,n,e,s,o,2),T("x","z","y",1,-1,t,n,-e,s,o,3),T("x","y","z",1,-1,t,e,n,s,r,4),T("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(f),this.setAttribute("position",new Rn(h,3)),this.setAttribute("normal",new Rn(g,3)),this.setAttribute("uv",new Rn(S,2));function T(P,w,E,a,D,y,x,_,m,U,st){let X=y/m,J=x/U,ot=y/2,St=x/2,$=_/2,pt=m+1,Tt=U+1,mt=0,Qt=0,Et=new Q;for(let wt=0;wt<Tt;wt++){let Ht=wt*J-St;for(let Oe=0;Oe<pt;Oe++){let Ze=Oe*X-ot;Et[P]=Ze*a,Et[w]=Ht*D,Et[E]=$,h.push(Et.x,Et.y,Et.z),Et[P]=0,Et[w]=0,Et[E]=_>0?1:-1,g.push(Et.x,Et.y,Et.z),S.push(Oe/m),S.push(1-wt/U),mt+=1}}for(let wt=0;wt<U;wt++)for(let Ht=0;Ht<m;Ht++){let Oe=b+Ht+pt*wt,Ze=b+Ht+pt*(wt+1),Dt=b+(Ht+1)+pt*(wt+1),be=b+(Ht+1)+pt*wt;f.push(Oe,Ze,be),f.push(Ze,Dt,be),Qt+=6}c.addGroup(M,Qt,st),M+=Qt,b+=mt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ni=class i extends Ei{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,c=0,f=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:c,thetaLength:f};let h=this;s=Math.floor(s),r=Math.floor(r);let g=[],S=[],b=[],M=[],T=0,P=[],w=n/2,E=0;a(),o===!1&&(t>0&&D(!0),e>0&&D(!1)),this.setIndex(g),this.setAttribute("position",new Rn(S,3)),this.setAttribute("normal",new Rn(b,3)),this.setAttribute("uv",new Rn(M,2));function a(){let y=new Q,x=new Q,_=0,m=(e-t)/n;for(let U=0;U<=r;U++){let st=[],X=U/r,J=X*(e-t)+t;for(let ot=0;ot<=s;ot++){let St=ot/s,$=St*f+c,pt=Math.sin($),Tt=Math.cos($);x.x=J*pt,x.y=-X*n+w,x.z=J*Tt,S.push(x.x,x.y,x.z),y.set(pt,m,Tt).normalize(),b.push(y.x,y.y,y.z),M.push(St,1-X),st.push(T++)}P.push(st)}for(let U=0;U<s;U++)for(let st=0;st<r;st++){let X=P[st][U],J=P[st+1][U],ot=P[st+1][U+1],St=P[st][U+1];(t>0||st!==0)&&(g.push(X,J,St),_+=3),(e>0||st!==r-1)&&(g.push(J,ot,St),_+=3)}h.addGroup(E,_,0),E+=_}function D(y){let x=T,_=new Yt,m=new Q,U=0,st=y===!0?t:e,X=y===!0?1:-1;for(let ot=1;ot<=s;ot++)S.push(0,w*X,0),b.push(0,X,0),M.push(.5,.5),T++;let J=T;for(let ot=0;ot<=s;ot++){let $=ot/s*f+c,pt=Math.cos($),Tt=Math.sin($);m.x=st*Tt,m.y=w*X,m.z=st*pt,S.push(m.x,m.y,m.z),b.push(0,X,0),_.x=pt*.5+.5,_.y=Tt*.5*X+.5,M.push(_.x,_.y),T++}for(let ot=0;ot<s;ot++){let St=x+ot,$=J+ot;y===!0?g.push($,$+1,St):g.push($+1,$,St),U+=3}h.addGroup(E,U,y===!0?1:2),E+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},$n=class i extends ni{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,c=Math.PI*2){super(0,t,e,n,s,r,o,c),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:c}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pf=class i extends Ei{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];c(s),h(n),g(),this.setAttribute("position",new Rn(r,3)),this.setAttribute("normal",new Rn(r.slice(),3)),this.setAttribute("uv",new Rn(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function c(a){let D=new Q,y=new Q,x=new Q;for(let _=0;_<e.length;_+=3)M(e[_+0],D),M(e[_+1],y),M(e[_+2],x),f(D,y,x,a)}function f(a,D,y,x){let _=x+1,m=[];for(let U=0;U<=_;U++){m[U]=[];let st=a.clone().lerp(y,U/_),X=D.clone().lerp(y,U/_),J=_-U;for(let ot=0;ot<=J;ot++)ot===0&&U===_?m[U][ot]=st:m[U][ot]=st.clone().lerp(X,ot/J)}for(let U=0;U<_;U++)for(let st=0;st<2*(_-U)-1;st++){let X=Math.floor(st/2);st%2===0?(b(m[U][X+1]),b(m[U+1][X]),b(m[U][X])):(b(m[U][X+1]),b(m[U+1][X+1]),b(m[U+1][X]))}}function h(a){let D=new Q;for(let y=0;y<r.length;y+=3)D.x=r[y+0],D.y=r[y+1],D.z=r[y+2],D.normalize().multiplyScalar(a),r[y+0]=D.x,r[y+1]=D.y,r[y+2]=D.z}function g(){let a=new Q;for(let D=0;D<r.length;D+=3){a.x=r[D+0],a.y=r[D+1],a.z=r[D+2];let y=w(a)/2/Math.PI+.5,x=E(a)/Math.PI+.5;o.push(y,1-x)}T(),S()}function S(){for(let a=0;a<o.length;a+=6){let D=o[a+0],y=o[a+2],x=o[a+4],_=Math.max(D,y,x),m=Math.min(D,y,x);_>.9&&m<.1&&(D<.2&&(o[a+0]+=1),y<.2&&(o[a+2]+=1),x<.2&&(o[a+4]+=1))}}function b(a){r.push(a.x,a.y,a.z)}function M(a,D){let y=a*3;D.x=t[y+0],D.y=t[y+1],D.z=t[y+2]}function T(){let a=new Q,D=new Q,y=new Q,x=new Q,_=new Yt,m=new Yt,U=new Yt;for(let st=0,X=0;st<r.length;st+=9,X+=6){a.set(r[st+0],r[st+1],r[st+2]),D.set(r[st+3],r[st+4],r[st+5]),y.set(r[st+6],r[st+7],r[st+8]),_.set(o[X+0],o[X+1]),m.set(o[X+2],o[X+3]),U.set(o[X+4],o[X+5]),x.copy(a).add(D).add(y).divideScalar(3);let J=w(x);P(_,X+0,a,J),P(m,X+2,D,J),P(U,X+4,y,J)}}function P(a,D,y,x){x<0&&a.x===1&&(o[D]=a.x-1),y.x===0&&y.z===0&&(o[D]=x/2/Math.PI+.5)}function w(a){return Math.atan2(a.z,-a.x)}function E(a){return Math.atan2(-a.y,Math.sqrt(a.x*a.x+a.z*a.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var _s=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){dn("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let c=0,f=r-1,h;for(;c<=f;)if(s=Math.floor(c+(f-c)/2),h=n[s]-o,h<0)c=s+1;else if(h>0)f=s-1;else{f=s;break}if(s=f,n[s]===o)return s/(r-1);let g=n[s],b=n[s+1]-g,M=(o-g)/b;return(s+M)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),c=this.getPoint(r),f=e||(o.isVector2?new Yt:new Q);return f.copy(c).sub(o).normalize(),f}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new Q,s=[],r=[],o=[],c=new Q,f=new Jn;for(let M=0;M<=t;M++){let T=M/t;s[M]=this.getTangentAt(T,new Q)}r[0]=new Q,o[0]=new Q;let h=Number.MAX_VALUE,g=Math.abs(s[0].x),S=Math.abs(s[0].y),b=Math.abs(s[0].z);g<=h&&(h=g,n.set(1,0,0)),S<=h&&(h=S,n.set(0,1,0)),b<=h&&n.set(0,0,1),c.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],c),o[0].crossVectors(s[0],r[0]);for(let M=1;M<=t;M++){if(r[M]=r[M-1].clone(),o[M]=o[M-1].clone(),c.crossVectors(s[M-1],s[M]),c.length()>Number.EPSILON){c.normalize();let T=Math.acos(Nn(s[M-1].dot(s[M]),-1,1));r[M].applyMatrix4(f.makeRotationAxis(c,T))}o[M].crossVectors(s[M],r[M])}if(e===!0){let M=Math.acos(Nn(r[0].dot(r[t]),-1,1));M/=t,s[0].dot(c.crossVectors(r[0],r[t]))>0&&(M=-M);for(let T=1;T<=t;T++)r[T].applyMatrix4(f.makeRotationAxis(s[T],M*T)),o[T].crossVectors(s[T],r[T])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},po=class extends _s{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,c=!1,f=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=c,this.aRotation=f}getPoint(t,e=new Yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let c=this.aStartAngle+t*r,f=this.aX+this.xRadius*Math.cos(c),h=this.aY+this.yRadius*Math.sin(c);if(this.aRotation!==0){let g=Math.cos(this.aRotation),S=Math.sin(this.aRotation),b=f-this.aX,M=h-this.aY;f=b*g-M*S+this.aX,h=b*S+M*g+this.aY}return n.set(f,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},mf=class extends po{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ld(){let i=0,t=0,e=0,n=0;function s(r,o,c,f){i=r,t=c,e=-3*r+3*o-2*c-f,n=2*r-2*o+c+f}return{initCatmullRom:function(r,o,c,f,h){s(o,c,h*(c-r),h*(f-o))},initNonuniformCatmullRom:function(r,o,c,f,h,g,S){let b=(o-r)/h-(c-r)/(h+g)+(c-o)/g,M=(c-o)/g-(f-o)/(g+S)+(f-c)/S;b*=g,M*=g,s(o,c,b,M)},calc:function(r){let o=r*r,c=o*r;return i+t*r+e*o+n*c}}}var Wp=new Q,Xp=new Q,Mu=new ld,bu=new ld,Su=new ld,mo=class extends _s{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new Q){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,c=Math.floor(o),f=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:f===0&&c===r-1&&(c=r-2,f=1);let h,g;this.closed||c>0?h=s[(c-1)%r]:(Xp.subVectors(s[0],s[1]).add(s[0]),h=Xp);let S=s[c%r],b=s[(c+1)%r];if(this.closed||c+2<r?g=s[(c+2)%r]:(Wp.subVectors(s[r-1],s[r-2]).add(s[r-1]),g=Wp),this.curveType==="centripetal"||this.curveType==="chordal"){let M=this.curveType==="chordal"?.5:.25,T=Math.pow(h.distanceToSquared(S),M),P=Math.pow(S.distanceToSquared(b),M),w=Math.pow(b.distanceToSquared(g),M);P<1e-4&&(P=1),T<1e-4&&(T=P),w<1e-4&&(w=P),Mu.initNonuniformCatmullRom(h.x,S.x,b.x,g.x,T,P,w),bu.initNonuniformCatmullRom(h.y,S.y,b.y,g.y,T,P,w),Su.initNonuniformCatmullRom(h.z,S.z,b.z,g.z,T,P,w)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(h.x,S.x,b.x,g.x,this.tension),bu.initCatmullRom(h.y,S.y,b.y,g.y,this.tension),Su.initCatmullRom(h.z,S.z,b.z,g.z,this.tension));return n.set(Mu.calc(f),bu.calc(f),Su.calc(f)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Q().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yp(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,c=i*i,f=i*c;return(2*e-2*n+r+o)*f+(-3*e+3*n-2*r-o)*c+r*i+e}function og(i,t){let e=1-i;return e*e*t}function lg(i,t){return 2*(1-i)*i*t}function cg(i,t){return i*i*t}function ol(i,t,e,n){return og(i,t)+lg(i,e)+cg(i,n)}function fg(i,t){let e=1-i;return e*e*e*t}function hg(i,t){let e=1-i;return 3*e*e*i*t}function ug(i,t){return 3*(1-i)*i*i*t}function dg(i,t){return i*i*i*t}function ll(i,t,e,n,s){return fg(i,t)+hg(i,e)+ug(i,n)+dg(i,s)}var El=class extends _s{constructor(t=new Yt,e=new Yt,n=new Yt,s=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(ll(t,s.x,r.x,o.x,c.x),ll(t,s.y,r.y,o.y,c.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},go=class extends _s{constructor(t=new Q,e=new Q,n=new Q,s=new Q){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2,c=this.v3;return n.set(ll(t,s.x,r.x,o.x,c.x),ll(t,s.y,r.y,o.y,c.y),ll(t,s.z,r.z,o.z,c.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wl=class extends _s{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gf=class extends _s{constructor(t=new Q,e=new Q){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new Q){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Tl=class extends _s{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ol(t,s.x,r.x,o.x),ol(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xf=class extends _s{constructor(t=new Q,e=new Q,n=new Q){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Q){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(ol(t,s.x,r.x,o.x),ol(t,s.y,r.y,o.y),ol(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Al=class extends _s{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),c=r-o,f=s[o===0?o:o-1],h=s[o],g=s[o>s.length-2?s.length-1:o+1],S=s[o>s.length-3?s.length-1:o+2];return n.set(Yp(c,f.x,h.x,g.x,S.x),Yp(c,f.y,h.y,g.y,S.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Yt().fromArray(s))}return this}},Cu=Object.freeze({__proto__:null,ArcCurve:mf,CatmullRomCurve3:mo,CubicBezierCurve:El,CubicBezierCurve3:go,EllipseCurve:po,LineCurve:wl,LineCurve3:gf,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:xf,SplineCurve:Al}),_f=class extends _s{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cu[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,c=this.curves[r],f=c.getLength(),h=f===0?0:1-o/f;return c.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],c=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,f=o.getPoints(c);for(let h=0;h<f.length;h++){let g=f[h];n&&n.equals(g)||(e.push(g),n=g)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cu[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Jr=class extends _f{constructor(t){super(),this.type="Path",this.currentPoint=new Yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new wl(this.currentPoint.clone(),new Yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Tl(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let c=new El(this.currentPoint.clone(),new Yt(t,e),new Yt(n,s),new Yt(r,o));return this.curves.push(c),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Al(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absarc(t+c,e+f,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,c,f){let h=this.currentPoint.x,g=this.currentPoint.y;return this.absellipse(t+h,e+g,n,s,r,o,c,f),this}absellipse(t,e,n,s,r,o,c,f){let h=new po(t,e,n,s,r,o,c,f);if(this.curves.length>0){let S=h.getPoint(0);S.equals(this.currentPoint)||this.lineTo(S.x,S.y)}this.curves.push(h);let g=h.getPoint(1);return this.currentPoint.copy(g),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends Jr{constructor(t){super(t),this.uuid=ea(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Jr().fromJSON(s))}return this}};function pg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Y0(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let c,f,h;if(n&&(r=yg(i,t,r,e)),i.length>80*e){c=i[0],f=i[1];let g=c,S=f;for(let b=e;b<s;b+=e){let M=i[b],T=i[b+1];M<c&&(c=M),T<f&&(f=T),M>g&&(g=M),T>S&&(S=T)}h=Math.max(g-c,S-f),h=h!==0?32767/h:0}return Rl(r,o,e,c,f,h,0),o}function Y0(i,t,e,n,s){let r;if(s===Ig(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=qp(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=qp(o/n|0,i[o],i[o+1],r);return r&&xo(r,r.next)&&(Il(r),r=r.next),r}function pa(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(xo(e,e.next)||Si(e.prev,e,e.next)===0)){if(Il(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Rl(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Eg(i,n,s,r);let c=i;for(;i.prev!==i.next;){let f=i.prev,h=i.next;if(r?gg(i,n,s,r):mg(i)){t.push(f.i,i.i,h.i),Il(i),i=h.next,c=h.next;continue}if(i=h,i===c){o?o===1?(i=xg(pa(i),t),Rl(i,t,e,n,s,r,2)):o===2&&_g(i,t,e,n,s,r):Rl(pa(i),t,e,n,s,r,1);break}}}function mg(i){let t=i.prev,e=i,n=i.next;if(Si(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,c=t.y,f=e.y,h=n.y,g=Math.min(s,r,o),S=Math.min(c,f,h),b=Math.max(s,r,o),M=Math.max(c,f,h),T=n.next;for(;T!==t;){if(T.x>=g&&T.x<=b&&T.y>=S&&T.y<=M&&al(s,c,r,f,o,h,T.x,T.y)&&Si(T.prev,T,T.next)>=0)return!1;T=T.next}return!0}function gg(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Si(s,r,o)>=0)return!1;let c=s.x,f=r.x,h=o.x,g=s.y,S=r.y,b=o.y,M=Math.min(c,f,h),T=Math.min(g,S,b),P=Math.max(c,f,h),w=Math.max(g,S,b),E=Iu(M,T,t,e,n),a=Iu(P,w,t,e,n),D=i.prevZ,y=i.nextZ;for(;D&&D.z>=E&&y&&y.z<=a;){if(D.x>=M&&D.x<=P&&D.y>=T&&D.y<=w&&D!==s&&D!==o&&al(c,g,f,S,h,b,D.x,D.y)&&Si(D.prev,D,D.next)>=0||(D=D.prevZ,y.x>=M&&y.x<=P&&y.y>=T&&y.y<=w&&y!==s&&y!==o&&al(c,g,f,S,h,b,y.x,y.y)&&Si(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;D&&D.z>=E;){if(D.x>=M&&D.x<=P&&D.y>=T&&D.y<=w&&D!==s&&D!==o&&al(c,g,f,S,h,b,D.x,D.y)&&Si(D.prev,D,D.next)>=0)return!1;D=D.prevZ}for(;y&&y.z<=a;){if(y.x>=M&&y.x<=P&&y.y>=T&&y.y<=w&&y!==s&&y!==o&&al(c,g,f,S,h,b,y.x,y.y)&&Si(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!xo(n,s)&&Z0(n,e,e.next,s)&&Cl(n,s)&&Cl(s,n)&&(t.push(n.i,e.i,s.i),Il(e),Il(e.next),e=i=s),e=e.next}while(e!==i);return pa(e)}function _g(i,t,e,n,s,r){let o=i;do{let c=o.next.next;for(;c!==o.prev;){if(o.i!==c.i&&Ag(o,c)){let f=J0(o,c);o=pa(o,o.next),f=pa(f,f.next),Rl(o,t,e,n,s,r,0),Rl(f,t,e,n,s,r,0);return}c=c.next}o=o.next}while(o!==i)}function yg(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let c=t[r]*n,f=r<o-1?t[r+1]*n:i.length,h=Y0(i,c,f,n,!1);h===h.next&&(h.steiner=!0),s.push(Tg(h))}s.sort(vg);for(let r=0;r<s.length;r++)e=Mg(s[r],e);return e}function vg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Mg(i,t){let e=bg(i,t);if(!e)return t;let n=J0(e,i);return pa(n,n.next),pa(e,e.next)}function bg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(xo(i,e))return e;do{if(xo(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let S=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(S<=n&&S>r&&(r=S,o=e.x<e.next.x?e:e.next,S===n))return o}e=e.next}while(e!==t);if(!o)return null;let c=o,f=o.x,h=o.y,g=1/0;e=o;do{if(n>=e.x&&e.x>=f&&n!==e.x&&q0(s<h?n:r,s,f,h,s<h?r:n,s,e.x,e.y)){let S=Math.abs(s-e.y)/(n-e.x);Cl(e,i)&&(S<g||S===g&&(e.x>o.x||e.x===o.x&&Sg(o,e)))&&(o=e,g=S)}e=e.next}while(e!==c);return o}function Sg(i,t){return Si(i.prev,i,t.prev)<0&&Si(t.next,i,i.next)<0}function Eg(i,t,e,n){let s=i;do s.z===0&&(s.z=Iu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,wg(s)}function wg(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,c=0;for(let h=0;h<e&&(c++,o=o.nextZ,!!o);h++);let f=e;for(;c>0||f>0&&o;)c!==0&&(f===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,c--):(s=o,o=o.nextZ,f--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Iu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Tg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function q0(i,t,e,n,s,r,o,c){return(s-o)*(t-c)>=(i-o)*(r-c)&&(i-o)*(n-c)>=(e-o)*(t-c)&&(e-o)*(r-c)>=(s-o)*(n-c)}function al(i,t,e,n,s,r,o,c){return!(i===o&&t===c)&&q0(i,t,e,n,s,r,o,c)}function Ag(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Rg(i,t)&&(Cl(i,t)&&Cl(t,i)&&Cg(i,t)&&(Si(i.prev,i,t.prev)||Si(i,t.prev,t))||xo(i,t)&&Si(i.prev,i,i.next)>0&&Si(t.prev,t,t.next)>0)}function Si(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function xo(i,t){return i.x===t.x&&i.y===t.y}function Z0(i,t,e,n){let s=qc(Si(i,t,e)),r=qc(Si(i,t,n)),o=qc(Si(e,n,i)),c=qc(Si(e,n,t));return!!(s!==r&&o!==c||s===0&&Yc(i,e,t)||r===0&&Yc(i,n,t)||o===0&&Yc(e,i,n)||c===0&&Yc(e,t,n))}function Yc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qc(i){return i>0?1:i<0?-1:0}function Rg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Z0(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Cl(i,t){return Si(i.prev,i,i.next)<0?Si(i,t,i.next)>=0&&Si(i,i.prev,t)>=0:Si(i,t,i.prev)<0||Si(i,i.next,t)<0}function Cg(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function J0(i,t){let e=Pu(i.i,i.x,i.y),n=Pu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function qp(i,t,e,n){let s=Pu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Il(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ig(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Lu=class{static triangulate(t,e,n=2){return pg(t,e,n)}},Qs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];Zp(t),Jp(n,t);let o=t.length;e.forEach(Zp);for(let f=0;f<e.length;f++)s.push(o),o+=e[f].length,Jp(n,e[f]);let c=Lu.triangulate(n,s);for(let f=0;f<c.length;f+=3)r.push(c.slice(f,f+3));return r}};function Zp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Yi=class i extends Ei{constructor(t=new wi([new Yt(.5,.5),new Yt(-.5,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let c=0,f=t.length;c<f;c++){let h=t[c];o(h)}this.setAttribute("position",new Rn(s,3)),this.setAttribute("uv",new Rn(r,2)),this.computeVertexNormals();function o(c){let f=[],h=e.curveSegments!==void 0?e.curveSegments:12,g=e.steps!==void 0?e.steps:1,S=e.depth!==void 0?e.depth:1,b=e.bevelEnabled!==void 0?e.bevelEnabled:!0,M=e.bevelThickness!==void 0?e.bevelThickness:.2,T=e.bevelSize!==void 0?e.bevelSize:M-.1,P=e.bevelOffset!==void 0?e.bevelOffset:0,w=e.bevelSegments!==void 0?e.bevelSegments:3,E=e.extrudePath,a=e.UVGenerator!==void 0?e.UVGenerator:Pg,D,y=!1,x,_,m,U;if(E){D=E.getSpacedPoints(g),y=!0,b=!1;let It=E.isCatmullRomCurve3?E.closed:!1;x=E.computeFrenetFrames(g,It),_=new Q,m=new Q,U=new Q}b||(w=0,M=0,T=0,P=0);let st=c.extractPoints(h),X=st.shape,J=st.holes;if(!Qs.isClockWise(X)){X=X.reverse();for(let It=0,ge=J.length;It<ge;It++){let xe=J[It];Qs.isClockWise(xe)&&(J[It]=xe.reverse())}}function St(It){let xe=10000000000000001e-36,he=It[0];for(let Jt=1;Jt<=It.length;Jt++){let ln=Jt%It.length,Rt=It[ln],Mn=Rt.x-he.x,bn=Rt.y-he.y,Yn=Mn*Mn+bn*bn,j=Math.max(Math.abs(Rt.x),Math.abs(Rt.y),Math.abs(he.x),Math.abs(he.y)),ci=xe*j*j;if(Yn<=ci){It.splice(ln,1),Jt--;continue}he=Rt}}St(X),J.forEach(St);let $=J.length,pt=X;for(let It=0;It<$;It++){let ge=J[It];X=X.concat(ge)}function Tt(It,ge,xe){return ge||un("ExtrudeGeometry: vec does not exist"),It.clone().addScaledVector(ge,xe)}let mt=X.length;function Qt(It,ge,xe){let he,Jt,ln,Rt=It.x-ge.x,Mn=It.y-ge.y,bn=xe.x-It.x,Yn=xe.y-It.y,j=Rt*Rt+Mn*Mn,ci=Rt*Yn-Mn*bn;if(Math.abs(ci)>Number.EPSILON){let wn=Math.sqrt(j),He=Math.sqrt(bn*bn+Yn*Yn),re=ge.x-Mn/wn,li=ge.y+Rt/wn,Je=xe.x-Yn/He,sn=xe.y+bn/He,O=((Je-re)*Yn-(sn-li)*bn)/(Rt*Yn-Mn*bn);he=re+Rt*O-It.x,Jt=li+Mn*O-It.y;let C=he*he+Jt*Jt;if(C<=2)return new Yt(he,Jt);ln=Math.sqrt(C/2)}else{let wn=!1;Rt>Number.EPSILON?bn>Number.EPSILON&&(wn=!0):Rt<-Number.EPSILON?bn<-Number.EPSILON&&(wn=!0):Math.sign(Mn)===Math.sign(Yn)&&(wn=!0),wn?(he=-Mn,Jt=Rt,ln=Math.sqrt(j)):(he=Rt,Jt=Mn,ln=Math.sqrt(j/2))}return new Yt(he/ln,Jt/ln)}let Et=[];for(let It=0,ge=pt.length,xe=ge-1,he=It+1;It<ge;It++,xe++,he++)xe===ge&&(xe=0),he===ge&&(he=0),Et[It]=Qt(pt[It],pt[xe],pt[he]);let wt=[],Ht,Oe=Et.concat();for(let It=0,ge=$;It<ge;It++){let xe=J[It];Ht=[];for(let he=0,Jt=xe.length,ln=Jt-1,Rt=he+1;he<Jt;he++,ln++,Rt++)ln===Jt&&(ln=0),Rt===Jt&&(Rt=0),Ht[he]=Qt(xe[he],xe[ln],xe[Rt]);wt.push(Ht),Oe=Oe.concat(Ht)}let Ze;if(w===0)Ze=Qs.triangulateShape(pt,J);else{let It=[],ge=[];for(let xe=0;xe<w;xe++){let he=xe/w,Jt=M*Math.cos(he*Math.PI/2),ln=T*Math.sin(he*Math.PI/2)+P;for(let Rt=0,Mn=pt.length;Rt<Mn;Rt++){let bn=Tt(pt[Rt],Et[Rt],ln);Xe(bn.x,bn.y,-Jt),he===0&&It.push(bn)}for(let Rt=0,Mn=$;Rt<Mn;Rt++){let bn=J[Rt];Ht=wt[Rt];let Yn=[];for(let j=0,ci=bn.length;j<ci;j++){let wn=Tt(bn[j],Ht[j],ln);Xe(wn.x,wn.y,-Jt),he===0&&Yn.push(wn)}he===0&&ge.push(Yn)}}Ze=Qs.triangulateShape(It,ge)}let Dt=Ze.length,be=T+P;for(let It=0;It<mt;It++){let ge=b?Tt(X[It],Oe[It],be):X[It];y?(m.copy(x.normals[0]).multiplyScalar(ge.x),_.copy(x.binormals[0]).multiplyScalar(ge.y),U.copy(D[0]).add(m).add(_),Xe(U.x,U.y,U.z)):Xe(ge.x,ge.y,0)}for(let It=1;It<=g;It++)for(let ge=0;ge<mt;ge++){let xe=b?Tt(X[ge],Oe[ge],be):X[ge];y?(m.copy(x.normals[It]).multiplyScalar(xe.x),_.copy(x.binormals[It]).multiplyScalar(xe.y),U.copy(D[It]).add(m).add(_),Xe(U.x,U.y,U.z)):Xe(xe.x,xe.y,S/g*It)}for(let It=w-1;It>=0;It--){let ge=It/w,xe=M*Math.cos(ge*Math.PI/2),he=T*Math.sin(ge*Math.PI/2)+P;for(let Jt=0,ln=pt.length;Jt<ln;Jt++){let Rt=Tt(pt[Jt],Et[Jt],he);Xe(Rt.x,Rt.y,S+xe)}for(let Jt=0,ln=J.length;Jt<ln;Jt++){let Rt=J[Jt];Ht=wt[Jt];for(let Mn=0,bn=Rt.length;Mn<bn;Mn++){let Yn=Tt(Rt[Mn],Ht[Mn],he);y?Xe(Yn.x,Yn.y+D[g-1].y,D[g-1].x+xe):Xe(Yn.x,Yn.y,S+xe)}}}Gt(),Qe();function Gt(){let It=s.length/3;if(b){let ge=0,xe=mt*ge;for(let he=0;he<Dt;he++){let Jt=Ze[he];jn(Jt[2]+xe,Jt[1]+xe,Jt[0]+xe)}ge=g+w*2,xe=mt*ge;for(let he=0;he<Dt;he++){let Jt=Ze[he];jn(Jt[0]+xe,Jt[1]+xe,Jt[2]+xe)}}else{for(let ge=0;ge<Dt;ge++){let xe=Ze[ge];jn(xe[2],xe[1],xe[0])}for(let ge=0;ge<Dt;ge++){let xe=Ze[ge];jn(xe[0]+mt*g,xe[1]+mt*g,xe[2]+mt*g)}}n.addGroup(It,s.length/3-It,0)}function Qe(){let It=s.length/3,ge=0;Kt(pt,ge),ge+=pt.length;for(let xe=0,he=J.length;xe<he;xe++){let Jt=J[xe];Kt(Jt,ge),ge+=Jt.length}n.addGroup(It,s.length/3-It,1)}function Kt(It,ge){let xe=It.length;for(;--xe>=0;){let he=xe,Jt=xe-1;Jt<0&&(Jt=It.length-1);for(let ln=0,Rt=g+w*2;ln<Rt;ln++){let Mn=mt*ln,bn=mt*(ln+1),Yn=ge+he+Mn,j=ge+Jt+Mn,ci=ge+Jt+bn,wn=ge+he+bn;Ye(Yn,j,ci,wn)}}}function Xe(It,ge,xe){f.push(It),f.push(ge),f.push(xe)}function jn(It,ge,xe){gn(It),gn(ge),gn(xe);let he=s.length/3,Jt=a.generateTopUV(n,s,he-3,he-2,he-1);Dn(Jt[0]),Dn(Jt[1]),Dn(Jt[2])}function Ye(It,ge,xe,he){gn(It),gn(ge),gn(he),gn(ge),gn(xe),gn(he);let Jt=s.length/3,ln=a.generateSideWallUV(n,s,Jt-6,Jt-3,Jt-2,Jt-1);Dn(ln[0]),Dn(ln[1]),Dn(ln[3]),Dn(ln[1]),Dn(ln[2]),Dn(ln[3])}function gn(It){s.push(f[It*3+0]),s.push(f[It*3+1]),s.push(f[It*3+2])}function Dn(It){r.push(It.x),r.push(It.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Lg(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let c=e[t.shapes[r]];n.push(c)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cu[s.type]().fromJSON(s)),new i(n,t.options)}},Pg={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],c=t[n*3],f=t[n*3+1],h=t[s*3],g=t[s*3+1];return[new Yt(r,o),new Yt(c,f),new Yt(h,g)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],c=t[e*3+1],f=t[e*3+2],h=t[n*3],g=t[n*3+1],S=t[n*3+2],b=t[s*3],M=t[s*3+1],T=t[s*3+2],P=t[r*3],w=t[r*3+1],E=t[r*3+2];return Math.abs(c-g)<Math.abs(o-h)?[new Yt(o,1-f),new Yt(h,1-S),new Yt(b,1-T),new Yt(P,1-E)]:[new Yt(c,1-f),new Yt(g,1-S),new Yt(M,1-T),new Yt(w,1-E)]}};function Lg(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var sr=class i extends pf{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ma=class i extends Ei{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Nn(s,0,Math.PI*2);let r=[],o=[],c=[],f=[],h=[],g=1/e,S=new Q,b=new Yt,M=new Q,T=new Q,P=new Q,w=0,E=0;for(let a=0;a<=t.length-1;a++)switch(a){case 0:w=t[a+1].x-t[a].x,E=t[a+1].y-t[a].y,M.x=E*1,M.y=-w,M.z=E*0,P.copy(M),M.normalize(),f.push(M.x,M.y,M.z);break;case t.length-1:P.normalize(),f.push(P.x,P.y,P.z);break;default:w=t[a+1].x-t[a].x,E=t[a+1].y-t[a].y,M.x=E*1,M.y=-w,M.z=E*0,T.copy(M),M.x+=P.x,M.y+=P.y,M.z+=P.z,M.normalize(),f.push(M.x,M.y,M.z),P.copy(T)}for(let a=0;a<=e;a++){let D=n+a*g*s,y=Math.sin(D),x=Math.cos(D);for(let _=0;_<=t.length-1;_++){S.x=t[_].x*y,S.y=t[_].y,S.z=t[_].x*x,o.push(S.x,S.y,S.z),b.x=a/e,b.y=_/(t.length-1),c.push(b.x,b.y);let m=f[3*_+0]*y,U=f[3*_+1],st=f[3*_+0]*x;h.push(m,U,st)}}for(let a=0;a<e;a++)for(let D=0;D<t.length-1;D++){let y=D+a*t.length,x=y,_=y+t.length,m=y+t.length+1,U=y+1;r.push(x,_,U),r.push(m,U,_)}this.setIndex(r),this.setAttribute("position",new Rn(o,3)),this.setAttribute("uv",new Rn(c,2)),this.setAttribute("normal",new Rn(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var rr=class i extends Ei{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,c=Math.floor(n),f=Math.floor(s),h=c+1,g=f+1,S=t/c,b=e/f,M=[],T=[],P=[],w=[];for(let E=0;E<g;E++){let a=E*b-o;for(let D=0;D<h;D++){let y=D*S-r;T.push(y,-a,0),P.push(0,0,1),w.push(D/c),w.push(1-E/f)}}for(let E=0;E<f;E++)for(let a=0;a<c;a++){let D=a+h*E,y=a+h*(E+1),x=a+1+h*(E+1),_=a+1+h*E;M.push(D,y,_),M.push(y,x,_)}this.setIndex(M),this.setAttribute("position",new Rn(T,3)),this.setAttribute("normal",new Rn(P,3)),this.setAttribute("uv",new Rn(w,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Pl=class i extends Ei{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let c=[],f=[],h=[],g=[],S=t,b=(e-t)/s,M=new Q,T=new Yt;for(let P=0;P<=s;P++){for(let w=0;w<=n;w++){let E=r+w/n*o;M.x=S*Math.cos(E),M.y=S*Math.sin(E),f.push(M.x,M.y,M.z),h.push(0,0,1),T.x=(M.x/e+1)/2,T.y=(M.y/e+1)/2,g.push(T.x,T.y)}S+=b}for(let P=0;P<s;P++){let w=P*(n+1);for(let E=0;E<n;E++){let a=E+w,D=a,y=a+n+1,x=a+n+2,_=a+1;c.push(D,y,_),c.push(y,x,_)}}this.setIndex(c),this.setAttribute("position",new Rn(f,3)),this.setAttribute("normal",new Rn(h,3)),this.setAttribute("uv",new Rn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ll=class i extends Ei{constructor(t=new wi([new Yt(0,.5),new Yt(-.5,-.5),new Yt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],c=0,f=0;if(Array.isArray(t)===!1)h(t);else for(let g=0;g<t.length;g++)h(t[g]),this.addGroup(c,f,g),c+=f,f=0;this.setIndex(n),this.setAttribute("position",new Rn(s,3)),this.setAttribute("normal",new Rn(r,3)),this.setAttribute("uv",new Rn(o,2));function h(g){let S=s.length/3,b=g.extractPoints(e),M=b.shape,T=b.holes;Qs.isClockWise(M)===!1&&(M=M.reverse());for(let w=0,E=T.length;w<E;w++){let a=T[w];Qs.isClockWise(a)===!0&&(T[w]=a.reverse())}let P=Qs.triangulateShape(M,T);for(let w=0,E=T.length;w<E;w++){let a=T[w];M=M.concat(a)}for(let w=0,E=M.length;w<E;w++){let a=M[w];s.push(a.x,a.y,0),r.push(0,0,1),o.push(a.x,a.y)}for(let w=0,E=P.length;w<E;w++){let a=P[w],D=a[0]+S,y=a[1]+S,x=a[2]+S;n.push(D,y,x),f+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Dg(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Dg(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Rs=class i extends Ei{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,c=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:c},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let f=Math.min(o+c,Math.PI),h=0,g=[],S=new Q,b=new Q,M=[],T=[],P=[],w=[];for(let E=0;E<=n;E++){let a=[],D=E/n,y=o+D*c,x=t*Math.cos(y),_=Math.sqrt(t*t-x*x),m=0;E===0&&o===0?m=.5/e:E===n&&f===Math.PI&&(m=-.5/e);for(let U=0;U<=e;U++){let st=U/e,X=s+st*r;S.x=-_*Math.cos(X),S.y=x,S.z=_*Math.sin(X),T.push(S.x,S.y,S.z),b.copy(S).normalize(),P.push(b.x,b.y,b.z),w.push(st+m,1-D),a.push(h++)}g.push(a)}for(let E=0;E<n;E++)for(let a=0;a<e;a++){let D=g[E][a+1],y=g[E][a],x=g[E+1][a],_=g[E+1][a+1];(E!==0||o>0)&&M.push(D,y,_),(E!==n-1||f<Math.PI)&&M.push(y,x,_)}this.setIndex(M),this.setAttribute("position",new Rn(T,3)),this.setAttribute("normal",new Rn(P,3)),this.setAttribute("uv",new Rn(w,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Fn=class i extends Ei{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,c=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:c},n=Math.floor(n),s=Math.floor(s);let f=[],h=[],g=[],S=[],b=new Q,M=new Q,T=new Q;for(let P=0;P<=n;P++){let w=o+P/n*c;for(let E=0;E<=s;E++){let a=E/s*r;M.x=(t+e*Math.cos(w))*Math.cos(a),M.y=(t+e*Math.cos(w))*Math.sin(a),M.z=e*Math.sin(w),h.push(M.x,M.y,M.z),b.x=t*Math.cos(a),b.y=t*Math.sin(a),T.subVectors(M,b).normalize(),g.push(T.x,T.y,T.z),S.push(E/s),S.push(P/n)}}for(let P=1;P<=n;P++)for(let w=1;w<=s;w++){let E=(s+1)*P+w-1,a=(s+1)*(P-1)+w-1,D=(s+1)*(P-1)+w,y=(s+1)*P+w;f.push(E,a,y),f.push(a,D,y)}this.setIndex(f),this.setAttribute("position",new Rn(h,3)),this.setAttribute("normal",new Rn(g,3)),this.setAttribute("uv",new Rn(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Ma(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if($p(s))s.isRenderTargetTexture?(dn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if($p(s[0])){let r=[];for(let o=0,c=s.length;o<c;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function is(i){let t={};for(let e=0;e<i.length;e++){let n=Ma(i[e]);for(let s in n)t[s]=n[s]}return t}function $p(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Ng(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function cd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xn.workingColorSpace}var $0={clone:Ma,merge:is},Ug=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ys=class extends er{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ug,this.fragmentShader=Fg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ma(t.uniforms),this.uniformsGroups=Ng(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new Yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Q().fromArray(s.value);break;case"v4":this.uniforms[n].value=new gi().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xn().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Jn().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},yf=class extends ys{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},oi=class extends er{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Dl=class extends oi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new je(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new je(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new je(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){da('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Nl=class extends er{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jl,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ts,this.combine=Df,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},vf=class extends er{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=C0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mf=class extends er{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ja(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Zc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var $r=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let c=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===c)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let c=e[1];t<c&&(n=2,r=c);for(let f=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===f)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let c=n+o>>>1;t<e[c]?o=c:n=c+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bf=class extends $r{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Tu,endingEnd:Tu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,c=s[r],f=s[o];if(c===void 0)switch(this.getSettings_().endingStart){case Au:r=t,c=2*e-n;break;case Ru:r=s.length-2,c=e+s[r]-s[r+1];break;default:r=t,c=n}if(f===void 0)switch(this.getSettings_().endingEnd){case Au:o=t,f=2*n-e;break;case Ru:o=1,f=n+s[1]-s[0];break;default:o=t-1,f=e}let h=(n-e)*.5,g=this.valueSize;this._weightPrev=h/(e-c),this._weightNext=h/(f-n),this._offsetPrev=r*g,this._offsetNext=o*g}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=this._offsetPrev,S=this._offsetNext,b=this._weightPrev,M=this._weightNext,T=(n-e)/(s-e),P=T*T,w=P*T,E=-b*w+2*b*P-b*T,a=(1+b)*w+(-1.5-2*b)*P+(-.5+b)*T+1,D=(-1-M)*w+(1.5+M)*P+.5*T,y=M*w-M*P;for(let x=0;x!==c;++x)r[x]=E*o[g+x]+a*o[h+x]+D*o[f+x]+y*o[S+x];return r}},Sf=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=(n-e)/(s-e),S=1-g;for(let b=0;b!==c;++b)r[b]=o[h+b]*S+o[f+b]*g;return r}},Ef=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},wf=class extends $r{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=t*c,h=f-c,g=this.inTangents,S=this.outTangents;if(!g||!S){let T=(n-e)/(s-e),P=1-T;for(let w=0;w!==c;++w)r[w]=o[h+w]*P+o[f+w]*T;return r}let b=c*2,M=t-1;for(let T=0;T!==c;++T){let P=o[h+T],w=o[f+T],E=M*b+T*2,a=S[E],D=S[E+1],y=t*b+T*2,x=g[y],_=g[y+1],m=Bg(n,e,a,x,s);r[T]=K0(m,P,D,_,w)}return r}};function K0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Og(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Bg(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let c=K0(r,t,e,n,s)-i;if(Math.abs(c)<1e-10)break;let f=Og(r,t,e,n,s);if(Math.abs(f)<1e-10)break;r=Math.max(0,Math.min(1,r-c/f))}return r}var vs=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ja(e,this.TimeBufferType),this.values=ja(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ja(t.times,Array),values:ja(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Zc(t.settings)&&(n.settings={inTangents:ja(t.settings.inTangents,Array),outTangents:ja(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ef(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new wf(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case cl:e=this.InterpolantFactoryMethodDiscrete;break;case lf:e=this.InterpolantFactoryMethodLinear;break;case Kc:e=this.InterpolantFactoryMethodSmooth;break;case wu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return dn("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cl;case this.InterpolantFactoryMethodLinear:return lf;case this.InterpolantFactoryMethodSmooth:return Kc;case this.InterpolantFactoryMethodBezier:return wu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Zc(this.settings)&&(Kp(this.settings.inTangents,t),Kp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Zc(this.settings)&&(jp(this.settings.inTangents,t),jp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let c=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*c,o*c)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(un("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(un("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let c=0;c!==r;c++){let f=n[c];if(typeof f=="number"&&isNaN(f)){un("KeyframeTrack: Time is not a valid number.",this,c,f),t=!1;break}if(o!==null&&o>f){un("KeyframeTrack: Out of order keys.",this,c,f,o),t=!1;break}o=f}if(s!==void 0&&k1(s))for(let c=0,f=s.length;c!==f;++c){let h=s[c];if(isNaN(h)){un("KeyframeTrack: Value is not a valid number.",this,c,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Kc,r=t.length-1,o=1;for(let c=1;c<r;++c){let f=!1,h=t[c],g=t[c+1];if(h!==g&&(c!==1||h!==t[0]))if(s)f=!0;else{let S=c*n,b=S-n,M=S+n;for(let T=0;T!==n;++T){let P=e[S+T];if(P!==e[b+T]||P!==e[M+T]){f=!0;break}}}if(f){if(c!==o){t[o]=t[c];let S=c*n,b=o*n;for(let M=0;M!==n;++M)e[b+M]=e[S+M]}++o}}if(r>0){t[o]=t[r];for(let c=r*n,f=o*n,h=0;h!==n;++h)e[f+h]=e[c+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Zc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}vs.prototype.ValueTypeName="";vs.prototype.TimeBufferType=Float32Array;vs.prototype.ValueBufferType=Float32Array;vs.prototype.DefaultInterpolation=lf;var Kr=class extends vs{constructor(t,e,n){super(t,e,n)}};Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=cl;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Tf=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};Tf.prototype.ValueTypeName="color";var Af=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};Af.prototype.ValueTypeName="number";var Rf=class extends $r{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,c=this.valueSize,f=(n-e)/(s-e),h=t*c;for(let g=h+c;h!==g;h+=4)es.slerpFlat(r,0,o,h-c,o,h,f);return r}},Ul=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rf(this.times,this.values,this.getValueSize(),t)}};Ul.prototype.ValueTypeName="quaternion";Ul.prototype.InterpolantFactoryMethodSmooth=void 0;var jr=class extends vs{constructor(t,e,n){super(t,e,n)}};jr.prototype.ValueTypeName="string";jr.prototype.ValueBufferType=Array;jr.prototype.DefaultInterpolation=cl;jr.prototype.InterpolantFactoryMethodLinear=void 0;jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Cf=class extends vs{constructor(t,e,n,s){super(t,e,n,s)}};Cf.prototype.ValueTypeName="vector";var If=class{constructor(t,e,n){let s=this,r=!1,o=0,c=0,f,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(g){c++,r===!1&&s.onStart!==void 0&&s.onStart(g,o,c),r=!0},this.itemEnd=function(g){o++,s.onProgress!==void 0&&s.onProgress(g,o,c),o===c&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(g){s.onError!==void 0&&s.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),f?f(g):g},this.setURLModifier=function(g){return f=g,this},this.addHandler=function(g,S){return h.push(g,S),this},this.removeHandler=function(g){let S=h.indexOf(g);return S!==-1&&h.splice(S,2),this},this.getHandler=function(g){for(let S=0,b=h.length;S<b;S+=2){let M=h[S],T=h[S+1];if(M.global&&(M.lastIndex=0),M.test(g))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},j0=new If,Pf=class{constructor(t){this.manager=t!==void 0?t:j0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pf.DEFAULT_MATERIAL_NAME="__DEFAULT";var _o=class extends Li{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new je(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Fl=class extends _o{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Li.DEFAULT_UP),this.updateMatrix(),this.groundColor=new je(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Eu=new Jn,Qp=new Q,t0=new Q,Ol=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=hs,this.map=null,this.mapPass=null,this.matrix=new Jn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zr,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new gi(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Qp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Qp),t0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(t0),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Eu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Eu,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,c=s?s.w/r.y:1,f=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===so||t.reversedDepth?e.set(.5*o,0,0,.5*o+f,0,.5*c,0,.5*c+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+f,0,.5*c,0,.5*c+h,0,0,.5,.5,0,0,0,1),e.multiply(Eu)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Jc=new Q,$c=new es,Ks=new Q,Bl=class extends Li{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jn,this.projectionMatrix=new Jn,this.projectionMatrixInverse=new Jn,this.coordinateSystem=ws,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Jc,$c,Ks),Ks.x===1&&Ks.y===1&&Ks.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,$c,Ks.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Jc,$c,Ks),Ks.x===1&&Ks.y===1&&Ks.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jc,$c,Ks.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Xr=new Q,e0=new Yt,n0=new Yt,Ji=class extends Bl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cf*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cf*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Xr.x,Xr.y).multiplyScalar(-t/Xr.z)}getViewSize(t,e){return this.getViewBounds(t,e0,n0),e.subVectors(n0,e0)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qh*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let f=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/f,e-=o.offsetY*n/h,s*=o.width/f,n*=o.height/h}let c=this.filmOffset;c!==0&&(r+=t*c/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Du=class extends Ol{constructor(){super(new Ji(90,1,.5,500)),this.isPointLightShadow=!0}},zl=class extends _o{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Du}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ga=class extends Bl{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,c=s+e,f=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,c-=g*this.view.offsetY,f=c-g*this.view.height}this.projectionMatrix.makeOrthographic(r,o,c,f,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Nu=class extends Ol{constructor(){super(new ga(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},yo=class extends _o{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Li.DEFAULT_UP),this.updateMatrix(),this.target=new Li,this.shadow=new Nu}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Qa=-90,to=1,vo=class extends Li{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ji(Qa,to,t,e);s.layers=this.layers,this.add(s);let r=new Ji(Qa,to,t,e);r.layers=this.layers,this.add(r);let o=new Ji(Qa,to,t,e);o.layers=this.layers,this.add(o);let c=new Ji(Qa,to,t,e);c.layers=this.layers,this.add(c);let f=new Ji(Qa,to,t,e);f.layers=this.layers,this.add(f);let h=new Ji(Qa,to,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,c,f]=e;for(let h of e)this.remove(h);if(t===ws)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),c.up.set(0,1,0),c.lookAt(0,0,1),f.up.set(0,1,0),f.lookAt(0,0,-1);else if(t===so)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),c.up.set(0,-1,0),c.lookAt(0,0,1),f.up.set(0,-1,0),f.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,c,f,h,g]=this.children,S=t.getRenderTarget(),b=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;let P=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let w=!1;t.isWebGLRenderer===!0?w=t.state.buffers.depth.getReversed():w=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,3,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(n,4,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=P,t.setRenderTarget(n,5,s),w&&t.autoClear===!1&&t.clearDepth(),t.render(e,g),t.setRenderTarget(S,b,M),t.xr.enabled=T,n.texture.needsPMREMUpdate=!0}},Lf=class extends Ji{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fd="\\[\\]\\.:\\/",zg=new RegExp("["+fd+"]","g"),hd="[^"+fd+"]",kg="[^"+fd.replace("\\.","")+"]",Hg=/((?:WC+[\/:])*)/.source.replace("WC",hd),Gg=/(WCOD+)?/.source.replace("WCOD",kg),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hd),Wg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hd),Xg=new RegExp("^"+Hg+Gg+Vg+Wg+"$"),Yg=["material","materials","bones","map"],Uu=class{constructor(t,e,n){let s=n||ui.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ui=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(zg,"")}static parseTrackName(t){let e=Xg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Yg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let c=r[o];if(c.name===e||c.uuid===e)return c;let f=n(c.children);if(f)return f}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){dn("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){un("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){un("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){un("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let g=0;g<t.length;g++)if(t[g].name===h){h=g;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){un("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){un("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){un("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){un("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;un("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let c=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?c=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(c=this.Versioning.MatrixWorldNeedsUpdate);let f=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){un("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){un("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}f=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(f=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(f=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[f],this.setValue=this.SetterByBindingTypeAndVersioning[f][c]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ui.Composite=Uu;ui.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ui.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ui.prototype.GetterByBindingType=[ui.prototype._getValue_direct,ui.prototype._getValue_array,ui.prototype._getValue_arrayElement,ui.prototype._getValue_toArray];ui.prototype.SetterByBindingTypeAndVersioning=[[ui.prototype._setValue_direct,ui.prototype._setValue_direct_setNeedsUpdate,ui.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_array,ui.prototype._setValue_array_setNeedsUpdate,ui.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_arrayElement,ui.prototype._setValue_arrayElement_setNeedsUpdate,ui.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ui.prototype._setValue_fromArray,ui.prototype._setValue_fromArray_setNeedsUpdate,ui.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qv=new Float32Array(1);var i0=new Jn,kl=class{constructor(t,e,n=0,s=1/0){this.ray=new yl(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):un("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return i0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(i0),this}intersectObject(t,e=!0,n=[]){return Fu(t,this,n,e),n.sort(s0),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Fu(t[s],this,n,e);return n.sort(s0),n}};function s0(i,t){return i.distance-t.distance}function Fu(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,c=r.length;o<c;o++)Fu(r[o],t,e,!0)}}var Ou=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function ud(i,t,e,n){let s=qg(n);switch(e){case ed:return i*t;case kf:return i*t/s.components*s.byteLength;case Hf:return i*t/s.components*s.byteLength;case ta:return i*t*2/s.components*s.byteLength;case Gf:return i*t*2/s.components*s.byteLength;case nd:return i*t*3/s.components*s.byteLength;case Gs:return i*t*4/s.components*s.byteLength;case Vf:return i*t*4/s.components*s.byteLength;case Vl:case Wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:case Yl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Xf:case qf:return Math.max(i,16)*Math.max(t,8)/4;case Wf:case Yf:return Math.max(i,8)*Math.max(t,8)/2;case Zf:case Jf:case Kf:case jf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case $f:case ql:case Qf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case eh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case nh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ih:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ah:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case oh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case hh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case dh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ph:case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xh:case _h:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zl:case yh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qg(i){switch(i){case hs:case Ku:return{byteLength:1,components:1};case Eo:case ju:case Hs:return{byteLength:2,components:1};case Bf:case zf:return{byteLength:2,components:4};case ks:case Of:case Cs:return{byteLength:4,components:1};case Qu:case td:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?dn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function vm(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Qg(i){let t=new WeakMap;function e(c,f){let h=c.array,g=c.usage,S=h.byteLength,b=i.createBuffer();i.bindBuffer(f,b),i.bufferData(f,h,g),c.onUploadCallback();let M;if(h instanceof Float32Array)M=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)M=i.HALF_FLOAT;else if(h instanceof Uint16Array)c.isFloat16BufferAttribute?M=i.HALF_FLOAT:M=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)M=i.SHORT;else if(h instanceof Uint32Array)M=i.UNSIGNED_INT;else if(h instanceof Int32Array)M=i.INT;else if(h instanceof Int8Array)M=i.BYTE;else if(h instanceof Uint8Array)M=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)M=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:b,type:M,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:S}}function n(c,f,h){let g=f.array,S=f.updateRanges;if(i.bindBuffer(h,c),S.length===0)i.bufferSubData(h,0,g);else{S.sort((M,T)=>M.start-T.start);let b=0;for(let M=1;M<S.length;M++){let T=S[b],P=S[M];P.start<=T.start+T.count+1?T.count=Math.max(T.count,P.start+P.count-T.start):(++b,S[b]=P)}S.length=b+1;for(let M=0,T=S.length;M<T;M++){let P=S[M];i.bufferSubData(h,P.start*g.BYTES_PER_ELEMENT,g,P.start,P.count)}f.clearUpdateRanges()}f.onUploadCallback()}function s(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function r(c){c.isInterleavedBufferAttribute&&(c=c.data);let f=t.get(c);f&&(i.deleteBuffer(f.buffer),t.delete(c))}function o(c,f){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let g=t.get(c);(!g||g.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,f));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,f),h.version=c.version}}return{get:s,remove:r,update:o}}var t2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,e2=`#ifdef USE_ALPHAHASH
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
#endif`,n2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,i2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,s2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,r2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,a2=`#ifdef USE_AOMAP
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
#endif`,o2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,l2=`#ifdef USE_BATCHING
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
#endif`,c2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,f2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,h2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,u2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,d2=`#ifdef USE_IRIDESCENCE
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
#endif`,p2=`#ifdef USE_BUMPMAP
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
#endif`,m2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,g2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,x2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,y2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,v2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,M2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,b2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,S2=`#define PI 3.141592653589793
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
} // validated`,E2=`vec3 transformedNormal = objectNormal;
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
#endif`,w2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,T2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,A2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,C2="gl_FragColor = linearToOutputTexel( gl_FragColor );",I2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P2=`#ifdef USE_ENVMAP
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
#endif`,L2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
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
#endif`,N2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,U2=`#ifdef USE_ENVMAP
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
#endif`,F2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,B2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,k2=`#ifdef USE_GRADIENTMAP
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
}`,H2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,G2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,V2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,W2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,X2=`#ifdef USE_ENVMAP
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
#endif`,Y2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,q2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,J2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$2=`PhysicalMaterial material;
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
#endif`,K2=`uniform sampler2D dfgLUT;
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
}`,j2=`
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
#endif`,Q2=`#if defined( RE_IndirectDiffuse )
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
#endif`,tx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,nx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ix=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ax=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ox=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cx=`#if defined( USE_POINTS_UV )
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
#endif`,fx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ux=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,dx=`#if defined( USE_MORPHCOLORS )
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
#endif`,px=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mx=`#ifdef USE_MORPHTARGETS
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
#endif`,gx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_x=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,yx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Mx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,bx=`#ifdef USE_NORMALMAP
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
#endif`,Sx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ex=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Tx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Rx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ix=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Lx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Nx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ux=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Fx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ox=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Bx=`float getShadowMask() {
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
}`,zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,kx=`#ifdef USE_SKINNING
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
#endif`,Hx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gx=`#ifdef USE_SKINNING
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
#endif`,Vx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qx=`#ifdef USE_TRANSMISSION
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
#endif`,Zx=`#ifdef USE_TRANSMISSION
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
#endif`,Jx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$x=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t_=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,n_=`uniform float backgroundBlurriness;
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
}`,i_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,a_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,l_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,f_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,d_=`#include <common>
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define LAMBERT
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
}`,x_=`#define MATCAP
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
}`,__=`#define MATCAP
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
}`,y_=`#define NORMAL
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
}`,v_=`#define NORMAL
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
}`,M_=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,S_=`#define STANDARD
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
}`,E_=`#define STANDARD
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
}`,w_=`#define TOON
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
}`,T_=`#define TOON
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
}`,A_=`uniform float size;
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
}`,R_=`uniform vec3 diffuse;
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
}`,C_=`#include <common>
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
}`,I_=`uniform vec3 color;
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
}`,P_=`uniform float rotation;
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
}`,L_=`uniform vec3 diffuse;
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
}`,Ln={alphahash_fragment:t2,alphahash_pars_fragment:e2,alphamap_fragment:n2,alphamap_pars_fragment:i2,alphatest_fragment:s2,alphatest_pars_fragment:r2,aomap_fragment:a2,aomap_pars_fragment:o2,batching_pars_vertex:l2,batching_vertex:c2,begin_vertex:f2,beginnormal_vertex:h2,bsdfs:u2,iridescence_fragment:d2,bumpmap_pars_fragment:p2,clipping_planes_fragment:m2,clipping_planes_pars_fragment:g2,clipping_planes_pars_vertex:x2,clipping_planes_vertex:_2,color_fragment:y2,color_pars_fragment:v2,color_pars_vertex:M2,color_vertex:b2,common:S2,defaultnormal_vertex:E2,displacementmap_pars_vertex:w2,displacementmap_vertex:T2,emissivemap_fragment:A2,emissivemap_pars_fragment:R2,colorspace_fragment:C2,colorspace_pars_fragment:I2,envmap_fragment:P2,envmap_common_pars_fragment:L2,envmap_pars_fragment:D2,envmap_pars_vertex:N2,envmap_physical_pars_fragment:X2,envmap_vertex:U2,fog_vertex:F2,fog_pars_vertex:O2,fog_fragment:B2,fog_pars_fragment:z2,gradientmap_pars_fragment:k2,lightmap_pars_fragment:H2,lights_lambert_fragment:G2,lights_lambert_pars_fragment:V2,lights_pars_begin:W2,lights_toon_fragment:Y2,lights_toon_pars_fragment:q2,lights_phong_fragment:Z2,lights_phong_pars_fragment:J2,lights_physical_fragment:$2,lights_physical_pars_fragment:K2,lights_fragment_begin:j2,lights_fragment_maps:Q2,lights_fragment_end:tx,lightprobes_pars_fragment:ex,logdepthbuf_fragment:nx,logdepthbuf_pars_fragment:ix,logdepthbuf_pars_vertex:sx,logdepthbuf_vertex:rx,map_fragment:ax,map_pars_fragment:ox,map_particle_fragment:lx,map_particle_pars_fragment:cx,metalnessmap_fragment:fx,metalnessmap_pars_fragment:hx,morphinstance_vertex:ux,morphcolor_vertex:dx,morphnormal_vertex:px,morphtarget_pars_vertex:mx,morphtarget_vertex:gx,normal_fragment_begin:xx,normal_fragment_maps:_x,normal_pars_fragment:yx,normal_pars_vertex:vx,normal_vertex:Mx,normalmap_pars_fragment:bx,clearcoat_normal_fragment_begin:Sx,clearcoat_normal_fragment_maps:Ex,clearcoat_pars_fragment:wx,iridescence_pars_fragment:Tx,opaque_fragment:Ax,packing:Rx,premultiplied_alpha_fragment:Cx,project_vertex:Ix,dithering_fragment:Px,dithering_pars_fragment:Lx,roughnessmap_fragment:Dx,roughnessmap_pars_fragment:Nx,shadowmap_pars_fragment:Ux,shadowmap_pars_vertex:Fx,shadowmap_vertex:Ox,shadowmask_pars_fragment:Bx,skinbase_vertex:zx,skinning_pars_vertex:kx,skinning_vertex:Hx,skinnormal_vertex:Gx,specularmap_fragment:Vx,specularmap_pars_fragment:Wx,tonemapping_fragment:Xx,tonemapping_pars_fragment:Yx,transmission_fragment:qx,transmission_pars_fragment:Zx,uv_pars_fragment:Jx,uv_pars_vertex:$x,uv_vertex:Kx,worldpos_vertex:jx,background_vert:Qx,background_frag:t_,backgroundCube_vert:e_,backgroundCube_frag:n_,cube_vert:i_,cube_frag:s_,depth_vert:r_,depth_frag:a_,distance_vert:o_,distance_frag:l_,equirect_vert:c_,equirect_frag:f_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:d_,meshbasic_frag:p_,meshlambert_vert:m_,meshlambert_frag:g_,meshmatcap_vert:x_,meshmatcap_frag:__,meshnormal_vert:y_,meshnormal_frag:v_,meshphong_vert:M_,meshphong_frag:b_,meshphysical_vert:S_,meshphysical_frag:E_,meshtoon_vert:w_,meshtoon_frag:T_,points_vert:A_,points_frag:R_,shadow_vert:C_,shadow_frag:I_,sprite_vert:P_,sprite_frag:L_},Pe={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xn}},envmap:{envMap:{value:null},envMapRotation:{value:new xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xn},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0},uvTransform:{value:new xn}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}}},lr={basic:{uniforms:is([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:Ln.meshbasic_vert,fragmentShader:Ln.meshbasic_frag},lambert:{uniforms:is([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ln.meshlambert_vert,fragmentShader:Ln.meshlambert_frag},phong:{uniforms:is([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphong_vert,fragmentShader:Ln.meshphong_frag},standard:{uniforms:is([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag},toon:{uniforms:is([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new je(0)}}]),vertexShader:Ln.meshtoon_vert,fragmentShader:Ln.meshtoon_frag},matcap:{uniforms:is([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:Ln.meshmatcap_vert,fragmentShader:Ln.meshmatcap_frag},points:{uniforms:is([Pe.points,Pe.fog]),vertexShader:Ln.points_vert,fragmentShader:Ln.points_frag},dashed:{uniforms:is([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ln.linedashed_vert,fragmentShader:Ln.linedashed_frag},depth:{uniforms:is([Pe.common,Pe.displacementmap]),vertexShader:Ln.depth_vert,fragmentShader:Ln.depth_frag},normal:{uniforms:is([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:Ln.meshnormal_vert,fragmentShader:Ln.meshnormal_frag},sprite:{uniforms:is([Pe.sprite,Pe.fog]),vertexShader:Ln.sprite_vert,fragmentShader:Ln.sprite_frag},background:{uniforms:{uvTransform:{value:new xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ln.background_vert,fragmentShader:Ln.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xn}},vertexShader:Ln.backgroundCube_vert,fragmentShader:Ln.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ln.cube_vert,fragmentShader:Ln.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ln.equirect_vert,fragmentShader:Ln.equirect_frag},distance:{uniforms:is([Pe.common,Pe.displacementmap,{referencePosition:{value:new Q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ln.distance_vert,fragmentShader:Ln.distance_frag},shadow:{uniforms:is([Pe.lights,Pe.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ln.shadow_vert,fragmentShader:Ln.shadow_frag}};lr.physical={uniforms:is([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xn},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xn},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xn},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xn},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xn},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xn},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xn}}]),vertexShader:Ln.meshphysical_vert,fragmentShader:Ln.meshphysical_frag};var Mh={r:0,b:0,g:0},D_=new Jn,Mm=new xn;Mm.set(-1,0,0,0,1,0,0,0,1);function N_(i,t,e,n,s,r){let o=new je(0),c=s===!0?0:1,f,h,g=null,S=0,b=null;function M(a){let D=a.isScene===!0?a.background:null;if(D&&D.isTexture){let y=a.backgroundBlurriness>0;D=t.get(D,y)}return D}function T(a){let D=!1,y=M(a);y===null?w(o,c):y&&y.isColor&&(w(y,1),D=!0);let x=i.xr.getEnvironmentBlendMode();x==="additive"?e.buffers.color.setClear(0,0,0,1,r):x==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||D)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function P(a,D){let y=M(D);y&&y.isCubeTexture?(h===void 0&&(h=new Un(new ir(1,1,1),new ys({name:"BackgroundCubeMaterial",uniforms:Ma(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(x,_,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(D_.makeRotationFromEuler(D.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Mm),h.material.toneMapped=Xn.getTransfer(y.colorSpace)!==ti,(g!==y||S!==y.version||b!==i.toneMapping)&&(h.material.needsUpdate=!0,g=y,S=y.version,b=i.toneMapping),h.layers.enableAll(),a.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(f===void 0&&(f=new Un(new rr(2,2),new ys({name:"BackgroundMaterial",uniforms:Ma(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(f)),f.material.uniforms.t2D.value=y,f.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,f.material.toneMapped=Xn.getTransfer(y.colorSpace)!==ti,y.matrixAutoUpdate===!0&&y.updateMatrix(),f.material.uniforms.uvTransform.value.copy(y.matrix),(g!==y||S!==y.version||b!==i.toneMapping)&&(f.material.needsUpdate=!0,g=y,S=y.version,b=i.toneMapping),f.layers.enableAll(),a.unshift(f,f.geometry,f.material,0,0,null))}function w(a,D){a.getRGB(Mh,cd(i)),e.buffers.color.setClear(Mh.r,Mh.g,Mh.b,D,r)}function E(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0)}return{getClearColor:function(){return o},setClearColor:function(a,D=1){o.set(a),c=D,w(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(a){c=a,w(o,c)},render:T,addToRenderList:P,dispose:E}}function U_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=b(null),r=s,o=!1;function c(J,ot,St,$,pt){let Tt=!1,mt=S(J,$,St,ot);r!==mt&&(r=mt,h(r.object)),Tt=M(J,$,St,pt),Tt&&T(J,$,St,pt),pt!==null&&t.update(pt,i.ELEMENT_ARRAY_BUFFER),(Tt||o)&&(o=!1,y(J,ot,St,$),pt!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(pt).buffer))}function f(){return i.createVertexArray()}function h(J){return i.bindVertexArray(J)}function g(J){return i.deleteVertexArray(J)}function S(J,ot,St,$){let pt=$.wireframe===!0,Tt=n[ot.id];Tt===void 0&&(Tt={},n[ot.id]=Tt);let mt=J.isInstancedMesh===!0?J.id:0,Qt=Tt[mt];Qt===void 0&&(Qt={},Tt[mt]=Qt);let Et=Qt[St.id];Et===void 0&&(Et={},Qt[St.id]=Et);let wt=Et[pt];return wt===void 0&&(wt=b(f()),Et[pt]=wt),wt}function b(J){let ot=[],St=[],$=[];for(let pt=0;pt<e;pt++)ot[pt]=0,St[pt]=0,$[pt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:ot,enabledAttributes:St,attributeDivisors:$,object:J,attributes:{},index:null}}function M(J,ot,St,$){let pt=r.attributes,Tt=ot.attributes,mt=0,Qt=St.getAttributes();for(let Et in Qt)if(Qt[Et].location>=0){let Ht=pt[Et],Oe=Tt[Et];if(Oe===void 0&&(Et==="instanceMatrix"&&J.instanceMatrix&&(Oe=J.instanceMatrix),Et==="instanceColor"&&J.instanceColor&&(Oe=J.instanceColor)),Ht===void 0||Ht.attribute!==Oe||Oe&&Ht.data!==Oe.data)return!0;mt++}return r.attributesNum!==mt||r.index!==$}function T(J,ot,St,$){let pt={},Tt=ot.attributes,mt=0,Qt=St.getAttributes();for(let Et in Qt)if(Qt[Et].location>=0){let Ht=Tt[Et];Ht===void 0&&(Et==="instanceMatrix"&&J.instanceMatrix&&(Ht=J.instanceMatrix),Et==="instanceColor"&&J.instanceColor&&(Ht=J.instanceColor));let Oe={};Oe.attribute=Ht,Ht&&Ht.data&&(Oe.data=Ht.data),pt[Et]=Oe,mt++}r.attributes=pt,r.attributesNum=mt,r.index=$}function P(){let J=r.newAttributes;for(let ot=0,St=J.length;ot<St;ot++)J[ot]=0}function w(J){E(J,0)}function E(J,ot){let St=r.newAttributes,$=r.enabledAttributes,pt=r.attributeDivisors;St[J]=1,$[J]===0&&(i.enableVertexAttribArray(J),$[J]=1),pt[J]!==ot&&(i.vertexAttribDivisor(J,ot),pt[J]=ot)}function a(){let J=r.newAttributes,ot=r.enabledAttributes;for(let St=0,$=ot.length;St<$;St++)ot[St]!==J[St]&&(i.disableVertexAttribArray(St),ot[St]=0)}function D(J,ot,St,$,pt,Tt,mt){mt===!0?i.vertexAttribIPointer(J,ot,St,pt,Tt):i.vertexAttribPointer(J,ot,St,$,pt,Tt)}function y(J,ot,St,$){P();let pt=$.attributes,Tt=St.getAttributes(),mt=ot.defaultAttributeValues;for(let Qt in Tt){let Et=Tt[Qt];if(Et.location>=0){let wt=pt[Qt];if(wt===void 0&&(Qt==="instanceMatrix"&&J.instanceMatrix&&(wt=J.instanceMatrix),Qt==="instanceColor"&&J.instanceColor&&(wt=J.instanceColor)),wt!==void 0){let Ht=wt.normalized,Oe=wt.itemSize,Ze=t.get(wt);if(Ze===void 0)continue;let Dt=Ze.buffer,be=Ze.type,Gt=Ze.bytesPerElement,Qe=be===i.INT||be===i.UNSIGNED_INT||wt.gpuType===Of;if(wt.isInterleavedBufferAttribute){let Kt=wt.data,Xe=Kt.isInterleavedBuffer===!0?Kt.stride:Kt.itemSize,jn=wt.offset;if(Kt.isInstancedInterleavedBuffer||Kt.isInstancedBufferAttribute){for(let Ye=0;Ye<Et.locationSize;Ye++)E(Et.location+Ye,Kt.meshPerAttribute);J.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Kt.meshPerAttribute*Kt.count)}else for(let Ye=0;Ye<Et.locationSize;Ye++)w(Et.location+Ye);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Ye=0;Ye<Et.locationSize;Ye++)D(Et.location+Ye,Oe/Et.locationSize,be,Ht,Xe*Gt,(jn+Oe/Et.locationSize*Ye)*Gt,Qe)}else{if(wt.isInstancedBufferAttribute){for(let Kt=0;Kt<Et.locationSize;Kt++)E(Et.location+Kt,wt.meshPerAttribute);J.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let Kt=0;Kt<Et.locationSize;Kt++)w(Et.location+Kt);i.bindBuffer(i.ARRAY_BUFFER,Dt);for(let Kt=0;Kt<Et.locationSize;Kt++)D(Et.location+Kt,Oe/Et.locationSize,be,Ht,Oe*Gt,Oe/Et.locationSize*Kt*Gt,Qe)}}else if(mt!==void 0){let Ht=mt[Qt];if(Ht!==void 0)switch(Ht.length){case 2:i.vertexAttrib2fv(Et.location,Ht);break;case 3:i.vertexAttrib3fv(Et.location,Ht);break;case 4:i.vertexAttrib4fv(Et.location,Ht);break;default:i.vertexAttrib1fv(Et.location,Ht)}}}}a()}function x(){st();for(let J in n){let ot=n[J];for(let St in ot){let $=ot[St];for(let pt in $){let Tt=$[pt];for(let mt in Tt)g(Tt[mt].object),delete Tt[mt];delete $[pt]}}delete n[J]}}function _(J){if(n[J.id]===void 0)return;let ot=n[J.id];for(let St in ot){let $=ot[St];for(let pt in $){let Tt=$[pt];for(let mt in Tt)g(Tt[mt].object),delete Tt[mt];delete $[pt]}}delete n[J.id]}function m(J){for(let ot in n){let St=n[ot];for(let $ in St){let pt=St[$];if(pt[J.id]===void 0)continue;let Tt=pt[J.id];for(let mt in Tt)g(Tt[mt].object),delete Tt[mt];delete pt[J.id]}}}function U(J){for(let ot in n){let St=n[ot],$=J.isInstancedMesh===!0?J.id:0,pt=St[$];if(pt!==void 0){for(let Tt in pt){let mt=pt[Tt];for(let Qt in mt)g(mt[Qt].object),delete mt[Qt];delete pt[Tt]}delete St[$],Object.keys(St).length===0&&delete n[ot]}}}function st(){X(),o=!0,r!==s&&(r=s,h(r.object))}function X(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:c,reset:st,resetDefaultState:X,dispose:x,releaseStatesOfGeometry:_,releaseStatesOfObject:U,releaseStatesOfProgram:m,initAttributes:P,enableAttribute:w,disableUnusedAttributes:a}}function F_(i,t,e){let n;function s(f){n=f}function r(f,h){i.drawArrays(n,f,h),e.update(h,n,1)}function o(f,h,g){g!==0&&(i.drawArraysInstanced(n,f,h,g),e.update(h,n,g))}function c(f,h,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,f,0,h,0,g);let b=0;for(let M=0;M<g;M++)b+=h[M];e.update(b,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=c}function O_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let m=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Gs&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function c(m){let U=m===Hs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==hs&&m!==Cs&&!U&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function f(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",g=f(h);g!==h&&(dn("WebGLRenderer:",h,"not supported, using",g,"instead."),h=g);let S=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),b=e.logarithmicDepthBuffer===!0&&S===!1;e.reversedDepthBuffer===!0&&S===!1&&dn("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&S===!0&&dn("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let M=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),T=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),P=i.getParameter(i.MAX_TEXTURE_SIZE),w=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),E=i.getParameter(i.MAX_VERTEX_ATTRIBS),a=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),D=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),x=i.getParameter(i.MAX_SAMPLES),_=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:f,textureFormatReadable:o,textureTypeReadable:c,precision:h,logarithmicDepthBuffer:b,reversedDepthBuffer:S,maxTextures:M,maxVertexTextures:T,maxTextureSize:P,maxCubemapSize:w,maxAttributes:E,maxVertexUniforms:a,maxVaryings:D,maxFragmentUniforms:y,maxSamples:x,samples:_}}function B_(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Bs,c=new xn,f={value:null,needsUpdate:!1};this.uniform=f,this.numPlanes=0,this.numIntersection=0,this.init=function(S,b){let M=S.length!==0||b||n!==0||s;return s=b,n=S.length,M},this.beginShadows=function(){r=!0,g(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(S,b){e=g(S,b,0)},this.setState=function(S,b,M){let T=S.clippingPlanes,P=S.clipIntersection,w=S.clipShadows,E=i.get(S);if(!s||T===null||T.length===0||r&&!w)r?g(null):h();else{let a=r?0:n,D=a*4,y=E.clippingState||null;f.value=y,y=g(T,b,D,M);for(let x=0;x!==D;++x)y[x]=e[x];E.clippingState=y,this.numIntersection=P?this.numPlanes:0,this.numPlanes+=a}};function h(){f.value!==e&&(f.value=e,f.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function g(S,b,M,T){let P=S!==null?S.length:0,w=null;if(P!==0){if(w=f.value,T!==!0||w===null){let E=M+P*4,a=b.matrixWorldInverse;c.getNormalMatrix(a),(w===null||w.length<E)&&(w=new Float32Array(E));for(let D=0,y=M;D!==P;++D,y+=4)o.copy(S[D]).applyMatrix4(a,c),o.normal.toArray(w,y),w[y+3]=o.constant}f.value=w,f.needsUpdate=!0}return t.numPlanes=P,t.numIntersection=0,w}}var jl=class extends ns{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ml(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ir(5,5,5),r=new ys({name:"CubemapFromEquirect",uniforms:Ma(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$i,blending:Tr});r.uniforms.tEquirect.value=e;let o=new Un(s,r),c=e.minFilter;return e.minFilter===Ar&&(e.minFilter=os),new vo(1,10,this).update(t,o),e.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Q0=256,z_=3,k_=20,bm=256,Sm=16,H_=3,G_=new Q,V_=new je,To=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new vo(1,10,null),this._boxMesh=new Un(new ir(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:c=G_}=r,f=this._renderer;this._setSize(o);let h=this._allocateTarget(),g=this._getSourceTarget(!0);e>0&&(g.texture.mipmapsAutoUpdate=!1);let S=f.autoClear,b=f.autoClearColor,M=f.autoClearDepth,T=f.autoClearStencil,P=t.background;f.autoClear=!0,f.autoClearColor=!0,f.autoClearDepth=!0,f.autoClearStencil=!0,P===null&&(t.background=f.getClearColor(V_));let w=new vo(n,s,g);return w.position.copy(c),w.update(f,t),f.autoClear=S,f.autoClearColor=b,f.autoClearDepth=M,f.autoClearStencil=T,t.background=P,e>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=em(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Q0,H0(t))}_fromTexture(t,e){t.mapping===ya||t.mapping===So?this._setSize(t.image.length===0?Q0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=tm(t,!1,!1),n=Math.log2(t)-z_;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=tm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===ya||t.mapping===So?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=em()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=W_(),this._integrationMaterial=X_());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Sm);for(let o=0;o<=n;o++){let c=i.lodToRoughness(o,n);if(o>n-H_)r.roughness.value=c,this._renderCube(t,o,this._integrationMaterial);else{let f=c>0?Math.log2(e)+.5*Math.log2(6/(bm*Math.pow(c,4)))+.5:0;s.roughness.value=c,s.lodBias.value=f,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Y_());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function tm(i,t,e){return new jl(i,{minFilter:Ar,generateMipmaps:t,type:Hs,colorSpace:fl,depthBuffer:e})}function Ql(i,t,e){return new ys({name:i,uniforms:t,vertexShader:Ln.cube_vert,fragmentShader:e,side:$i,blending:Tr,depthTest:!1,depthWrite:!1})}function W_(){return Ql("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${bm}u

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
	`)}function X_(){return Ql("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Sm}},`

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
	`)}function Y_(){return Ql("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${k_}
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
	`)}function em(){return Ql("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function nm(){return Ql("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function q_(i){let t=new WeakMap,e=new WeakMap,n=null;function s(b,M=!1){return b==null?null:M?o(b):r(b)}function r(b){if(b&&b.isTexture){let M=b.mapping;if(M===Nf||M===Uf)if(t.has(b)){let T=t.get(b).texture;return c(T,b.mapping)}else{let T=b.image;if(T&&T.height>0){let P=new jl(T.height);return P.fromEquirectangularTexture(i,b),t.set(b,P),b.addEventListener("dispose",h),c(P.texture,b.mapping)}else return null}}return b}function o(b){if(b&&b.isTexture&&b.isPMREMTexture!==!0){let M=b.mapping,T=M===Nf||M===Uf,P=M===ya||M===So;if(T||P){let w=e.get(b),E=w!==void 0?w.texture.pmremVersion:0;if(b.isRenderTargetTexture&&b.pmremVersion!==E)return n===null&&(n=new To(i)),w=T?n.fromEquirectangular(b,w):n.fromCubemap(b,w),w.texture.pmremVersion=b.pmremVersion,e.set(b,w),w.texture;if(w!==void 0)return w.texture;{let a=b.image;return T&&a&&a.height>0||P&&a&&f(a)?(n===null&&(n=new To(i)),w=T?n.fromEquirectangular(b):n.fromCubemap(b),w.texture.pmremVersion=b.pmremVersion,e.set(b,w),b.addEventListener("dispose",g),w.texture):null}}}return b}function c(b,M){return M===Nf?b.mapping=ya:M===Uf&&(b.mapping=So),b}function f(b){let M=0,T=6;for(let P=0;P<T;P++)b[P]!==void 0&&M++;return M===T}function h(b){let M=b.target;M.removeEventListener("dispose",h);let T=t.get(M);T!==void 0&&(t.delete(M),T.dispose())}function g(b){let M=b.target;M.removeEventListener("dispose",g);let T=e.get(M);T!==void 0&&(e.delete(M),T.dispose())}function S(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:S}}function Z_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&da("WebGLRenderer: "+n+" extension not supported."),s}}}function J_(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(T=>delete s[T]);function c(T){f(T.target)}function f(T){T.index!==null&&t.remove(T.index);for(let w in T.attributes)t.remove(T.attributes[w]);T.removeEventListener("dispose",c),delete s[T.id],o.unregister(T);let P=r.get(T);P&&(t.remove(P),r.delete(T)),n.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,e.memory.geometries--}function h(T,P){return s[P.id]!==void 0||(P.addEventListener("dispose",c),s[P.id]=new WeakRef(P),o.register(P,P.id,P),e.memory.geometries++),P}function g(T){let P=T.attributes;for(let w in P)t.update(P[w],i.ARRAY_BUFFER)}function S(T){let P=T.index,w=T.attributes.position,E=0;if(w===void 0)return;let a=P!==null?P.array.length:w.array.length/3-1,D=w.count>=65535?xl:gl,y=new D(Math.ceil(a/3)*6,1),x=y.array;if(P!==null){let m=P.array;E=P.version;for(let U=0,st=0;U<a;U+=3){let X=m[U+0],J=m[U+1],ot=m[U+2];x[st++]=X,x[st++]=J,x[st++]=J,x[st++]=ot,x[st++]=ot,x[st++]=X}}else{E=w.version;for(let m=0,U=0;m<a;m+=3){let st=m+0,X=m+1,J=m+2;x[U++]=st,x[U++]=X,x[U++]=X,x[U++]=J,x[U++]=J,x[U++]=st}}y.version=E;let _=r.get(T);_&&t.remove(_),r.set(T,y)}function b(T){let P=r.get(T);if(P){let w=T.index;w!==null&&P.version<w.version&&S(T)}else S(T);return r.get(T)}function M(){for(let T in s){let P=s[T].deref();P!==void 0&&f(P)}}return{get:h,update:g,getWireframeAttribute:b,dispose:M}}function $_(i,t,e){let n;function s(S){n=S}let r,o;function c(S){r=S.type,o=S.bytesPerElement}function f(S,b){i.drawElements(n,b,r,S*o),e.update(b,n,1)}function h(S,b,M){M!==0&&(i.drawElementsInstanced(n,b,r,S*o,M),e.update(b,n,M))}function g(S,b,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,b,0,r,S,0,M);let P=0;for(let w=0;w<M;w++)P+=b[w];e.update(P,n,1)}this.setMode=s,this.setIndex=c,this.render=f,this.renderInstances=h,this.renderMultiDraw=g}function K_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,c){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=c*(r/3);break;case i.LINES:e.lines+=c*(r/2);break;case i.LINE_STRIP:e.lines+=c*(r-1);break;case i.LINE_LOOP:e.lines+=c*r;break;case i.POINTS:e.points+=c*r;break;default:un("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function j_(i,t,e){let n=new WeakMap,s=new gi;function r(o,c,f){let h=o.morphTargetInfluences,g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,S=g!==void 0?g.length:0,b=n.get(c);if(b===void 0||b.count!==S){let st=function(){m.dispose(),n.delete(c),c.removeEventListener("dispose",st)};b!==void 0&&b.texture.dispose();let M=c.morphAttributes.position!==void 0,T=c.morphAttributes.normal!==void 0,P=c.morphAttributes.color!==void 0,w=c.morphAttributes.position||[],E=c.morphAttributes.normal||[],a=c.morphAttributes.color||[],D=0;M===!0&&(D=1),T===!0&&(D=2),P===!0&&(D=3);let y=c.attributes.position.count*D,x=1;y>t.maxTextureSize&&(x=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let _=new Float32Array(y*x*4*S),m=new pl(_,y,x,S);m.type=Cs,m.needsUpdate=!0;let U=D*4;for(let X=0;X<S;X++){let J=w[X],ot=E[X],St=a[X],$=y*x*4*X;for(let pt=0;pt<J.count;pt++){let Tt=pt*U;M===!0&&(s.fromBufferAttribute(J,pt),_[$+Tt+0]=s.x,_[$+Tt+1]=s.y,_[$+Tt+2]=s.z,_[$+Tt+3]=0),T===!0&&(s.fromBufferAttribute(ot,pt),_[$+Tt+4]=s.x,_[$+Tt+5]=s.y,_[$+Tt+6]=s.z,_[$+Tt+7]=0),P===!0&&(s.fromBufferAttribute(St,pt),_[$+Tt+8]=s.x,_[$+Tt+9]=s.y,_[$+Tt+10]=s.z,_[$+Tt+11]=St.itemSize===4?s.w:1)}}b={count:S,texture:m,size:new Yt(y,x)},n.set(c,b),c.addEventListener("dispose",st)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)f.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let M=0;for(let P=0;P<h.length;P++)M+=h[P];let T=c.morphTargetsRelative?1:1-M;f.getUniforms().setValue(i,"morphTargetBaseInfluence",T),f.getUniforms().setValue(i,"morphTargetInfluences",h)}f.getUniforms().setValue(i,"morphTargetsTexture",b.texture,e),f.getUniforms().setValue(i,"morphTargetsTextureSize",b.size)}return{update:r}}function Q_(i,t,e,n,s){let r=new WeakMap;function o(h){let g=s.render.frame,S=h.geometry,b=t.get(h,S);if(r.get(b)!==g&&(t.update(b),r.set(b,g)),h.isInstancedMesh&&(h.hasEventListener("dispose",f)===!1&&h.addEventListener("dispose",f),r.get(h)!==g&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,g))),h.isSkinnedMesh){let M=h.skeleton;r.get(M)!==g&&(M.update(),r.set(M,g))}return b}function c(){r=new WeakMap}function f(h){let g=h.target;g.removeEventListener("dispose",f),n.releaseStatesOfObject(g),e.remove(g.instanceMatrix),g.instanceColor!==null&&e.remove(g.instanceColor)}return{update:o,dispose:c}}var ty={[Wu]:"LINEAR_TONE_MAPPING",[Xu]:"REINHARD_TONE_MAPPING",[Yu]:"CINEON_TONE_MAPPING",[Hl]:"ACES_FILMIC_TONE_MAPPING",[Zu]:"AGX_TONE_MAPPING",[Ju]:"NEUTRAL_TONE_MAPPING",[qu]:"CUSTOM_TONE_MAPPING"};function ey(i,t,e,n,s,r){let o=new ns(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,f=null,h=null,g=new Ei;g.setAttribute("position",new Rn([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new Rn([0,2,0,0,2,0],2));let S=new yf({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),b=new Un(g,S),M=new ga(-1,1,1,-1,0,1),T=null,P=null,w=!1,E,a=null,D=[],y=!1;this.setSize=function(x,_){o.setSize(x,_),c!==null&&c.setSize(x,_),f!==null&&f.setSize(x,_);for(let m=0;m<D.length;m++){let U=D[m];U.setSize&&U.setSize(x,_)}},this.setEffects=function(x){D=x,y=D.length>0&&D[0].isRenderPass===!0;let _=o.width,m=o.height;D.length>0&&c===null&&(c=new ns(_,m,{type:Hs,depthBuffer:!1,stencilBuffer:!1}),f=new ns(_,m,{type:Hs,depthBuffer:!1,stencilBuffer:!1}));let U=s===!0&&D.some(st=>st.needsDepthTexture===!0);U!==(o.depthTexture!==null)&&(U===!0&&h===null&&(h=new wr(_,m),r===!0&&(h.format=Rr,h.type=va)),o.dispose(),o.depthTexture=U?h:null,o.resolveDepthBuffer=U,o.storeMultisampledDepthBuffer=U);for(let st=0;st<D.length;st++){let X=D[st];X.setSize&&X.setSize(_,m),U&&X.needsDepthTexture===!0&&X.setDepthTexture&&X.setDepthTexture(h)}},this.begin=function(x,_){if(w||x.toneMapping===ar&&D.length===0)return!1;if(a=_,_!==null){let m=_.width,U=_.height;(o.width!==m||o.height!==U)&&this.setSize(m,U)}return y===!1&&x.setRenderTarget(o),E=x.toneMapping,x.toneMapping=ar,!0},this.hasRenderPass=function(){return y},this.end=function(x,_){x.toneMapping=E,w=!0;let m=o,U=c;for(let st=0;st<D.length;st++){let X=D[st];X.enabled!==!1&&(X.render(x,U,m,_),X.needsSwap!==!1&&(m=U,U=U===c?f:c))}if(T!==x.outputColorSpace||P!==x.toneMapping){T=x.outputColorSpace,P=x.toneMapping,S.defines={},Xn.getTransfer(T)===ti&&(S.defines.SRGB_TRANSFER="");let st=ty[P];st&&(S.defines[st]=""),S.needsUpdate=!0}S.uniforms.tDiffuse.value=m.texture,x.setRenderTarget(a),x.render(b,M),a=null,w=!1},this.isCompositing=function(){return w},this.dispose=function(){o.dispose(),c!==null&&c.dispose(),f!==null&&f.dispose(),g.dispose(),S.dispose()}}var Em=new ls,wm=new wr(1,1),Tm=new bl(1),Am=new pl,Rm=new uf,Cm=new Ml,im=[],sm=[],rm=new Float32Array(16),am=new Float32Array(9),om=new Float32Array(4);function Ao(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=im[s];if(r===void 0&&(r=new Float32Array(s),im[s]=r),t!==0){n.toArray(r,0);for(let o=1,c=0;o!==t;++o)c+=e,i[o].toArray(r,c)}return r}function Hi(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Gi(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=sm[t];e===void 0&&(e=new Int32Array(t),sm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function ny(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function iy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;i.uniform2fv(this.addr,t),Gi(e,t)}}function sy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Hi(e,t))return;i.uniform3fv(this.addr,t),Gi(e,t)}}function ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;i.uniform4fv(this.addr,t),Gi(e,t)}}function ay(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hi(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,n))return;om.set(n),i.uniformMatrix2fv(this.addr,!1,om),Gi(e,n)}}function oy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hi(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,n))return;am.set(n),i.uniformMatrix3fv(this.addr,!1,am),Gi(e,n)}}function ly(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Hi(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Gi(e,t)}else{if(Hi(e,n))return;rm.set(n),i.uniformMatrix4fv(this.addr,!1,rm),Gi(e,n)}}function cy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;i.uniform2iv(this.addr,t),Gi(e,t)}}function hy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hi(e,t))return;i.uniform3iv(this.addr,t),Gi(e,t)}}function uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;i.uniform4iv(this.addr,t),Gi(e,t)}}function dy(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function py(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Hi(e,t))return;i.uniform2uiv(this.addr,t),Gi(e,t)}}function my(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Hi(e,t))return;i.uniform3uiv(this.addr,t),Gi(e,t)}}function gy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Hi(e,t))return;i.uniform4uiv(this.addr,t),Gi(e,t)}}function wh(i){return i.version===0&&(i.compareFunction=rd,i.needsUpdate=!0),i}function xy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wh(wm):r=Em,e.setTexture2D(t||r,s)}function _y(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Rm,s)}function yy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wh(Tm):r=Cm,e.setTextureCube(t||r,s)}function vy(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Am,s)}function My(i){switch(i){case 5126:return ny;case 35664:return iy;case 35665:return sy;case 35666:return ry;case 35674:return ay;case 35675:return oy;case 35676:return ly;case 5124:case 35670:return cy;case 35667:case 35671:return fy;case 35668:case 35672:return hy;case 35669:case 35673:return uy;case 5125:return dy;case 36294:return py;case 36295:return my;case 36296:return gy;case 35678:case 36198:case 36298:case 36306:case 35682:return xy;case 35679:case 36299:case 36307:return _y;case 35680:case 36300:case 36308:case 36293:return yy;case 36289:case 36303:case 36311:case 36292:return vy}}function by(i,t){i.uniform1fv(this.addr,t)}function Sy(i,t){let e=Ao(t,this.size,2);i.uniform2fv(this.addr,e)}function Ey(i,t){let e=Ao(t,this.size,3);i.uniform3fv(this.addr,e)}function wy(i,t){let e=Ao(t,this.size,4);i.uniform4fv(this.addr,e)}function Ty(i,t){let e=Ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ay(i,t){let e=Ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Ry(i,t){let e=Ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Cy(i,t){i.uniform1iv(this.addr,t)}function Iy(i,t){i.uniform2iv(this.addr,t)}function Py(i,t){i.uniform3iv(this.addr,t)}function Ly(i,t){i.uniform4iv(this.addr,t)}function Dy(i,t){i.uniform1uiv(this.addr,t)}function Ny(i,t){i.uniform2uiv(this.addr,t)}function Uy(i,t){i.uniform3uiv(this.addr,t)}function Fy(i,t){i.uniform4uiv(this.addr,t)}function Oy(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Hi(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=wh(wm):o=Em;for(let c=0;c!==s;++c)e.setTexture2D(t[c]||o,r[c])}function By(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Hi(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Rm,r[o])}function zy(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Hi(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=wh(Tm):o=Cm;for(let c=0;c!==s;++c)e.setTextureCube(t[c]||o,r[c])}function ky(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);Hi(n,r)||(i.uniform1iv(this.addr,r),Gi(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Am,r[o])}function Hy(i){switch(i){case 5126:return by;case 35664:return Sy;case 35665:return Ey;case 35666:return wy;case 35674:return Ty;case 35675:return Ay;case 35676:return Ry;case 5124:case 35670:return Cy;case 35667:case 35671:return Iy;case 35668:case 35672:return Py;case 35669:case 35673:return Ly;case 5125:return Dy;case 36294:return Ny;case 36295:return Uy;case 36296:return Fy;case 35678:case 36198:case 36298:case 36306:case 35682:return Oy;case 35679:case 36299:case 36307:return By;case 35680:case 36300:case 36308:case 36293:return zy;case 36289:case 36303:case 36311:case 36292:return ky}}var md=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=My(e.type)}},gd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Hy(e.type)}},xd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let c=s[r];c.setValue(t,e[c.id],n)}}},dd=/(\w+)(\])?(\[|\.)?/g;function lm(i,t){i.seq.push(t),i.map[t.id]=t}function Gy(i,t,e){let n=i.name,s=n.length;for(dd.lastIndex=0;;){let r=dd.exec(n),o=dd.lastIndex,c=r[1],f=r[2]==="]",h=r[3];if(f&&(c=c|0),h===void 0||h==="["&&o+2===s){lm(e,h===void 0?new md(c,i,t):new gd(c,i,t));break}else{let S=e.map[c];S===void 0&&(S=new xd(c),lm(e,S)),e=S}}}var wo=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let c=t.getActiveUniform(e,o),f=t.getUniformLocation(e,c.name);Gy(c,f,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let c=e[r],f=n[c.id];f.needsUpdate!==!1&&c.setValue(t,f.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function cm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Vy=37297,Wy=0;function Xy(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let c=o+1;n.push(`${c===t?">":" "} ${c}: ${e[o]}`)}return n.join(`
`)}var fm=new xn;function Yy(i){Xn._getMatrix(fm,Xn.workingColorSpace,i);let t=`mat3( ${fm.elements.map(e=>e.toFixed(4))} )`;switch(Xn.getTransfer(i)){case hl:return[t,"LinearTransferOETF"];case ti:return[t,"sRGBTransferOETF"];default:return dn("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function hm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let c=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Xy(i.getShaderSource(t),c)}else return r}function qy(i,t){let e=Yy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Zy={[Wu]:"Linear",[Xu]:"Reinhard",[Yu]:"Cineon",[Hl]:"ACESFilmic",[Zu]:"AgX",[Ju]:"Neutral",[qu]:"Custom"};function Jy(i,t){let e=Zy[t];return e===void 0?(dn("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var bh=new Q;function $y(){Xn.getLuminanceCoefficients(bh);let i=bh.x.toFixed(4),t=bh.y.toFixed(4),e=bh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ky(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Kl).join(`
`)}function jy(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Qy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,c=1;r.type===i.FLOAT_MAT2&&(c=2),r.type===i.FLOAT_MAT3&&(c=3),r.type===i.FLOAT_MAT4&&(c=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:c}}return e}function Kl(i){return i!==""}function um(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function _d(i){return i.replace(tv,ev)}function ev(i,t){let e=Ln[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _d(e)}var nv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function pm(i){return i.replace(nv,iv)}function iv(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mm(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var sv={[xa]:"SHADOWMAP_TYPE_PCF",[Mo]:"SHADOWMAP_TYPE_VSM"};function rv(i){return sv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var av={[So]:"ENVMAP_MODE_REFRACTION"};function ov(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":av[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var lv={[Df]:"ENVMAP_BLENDING_MULTIPLY",[T0]:"ENVMAP_BLENDING_MIX",[A0]:"ENVMAP_BLENDING_ADD"};function cv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":lv[i.combine]||"ENVMAP_BLENDING_NONE"}function fv(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,c=e.fragmentShader,f=rv(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=ov(e),S=cv(e),b=Ky(e),M=jy(r),T=s.createProgram(),P,w,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(P=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Kl).join(`
`),P.length>0&&(P+=`
`),w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M].filter(Kl).join(`
`),w.length>0&&(w+=`
`)):(P=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+g:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Kl).join(`
`),w=[mm(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,M,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+g:"",e.envMap?"#define "+S:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+f:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ar?"#define TONE_MAPPING":"",e.toneMapping!==ar?Ln.tonemapping_pars_fragment:"",e.toneMapping!==ar?Jy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ln.colorspace_pars_fragment,qy("linearToOutputTexel",e.outputColorSpace),$y(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Kl).join(`
`)),o=_d(o),o=um(o,e),o=dm(o,e),c=_d(c),c=um(c,e),c=dm(c,e),o=pm(o),c=pm(c),e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,P=[b,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+P,w=["#define varying in",e.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let a=E+P+o,D=E+w+c,y=cm(s,s.VERTEX_SHADER,a),x=cm(s,s.FRAGMENT_SHADER,D);s.attachShader(T,y),s.attachShader(T,x),e.index0AttributeName!==void 0?s.bindAttribLocation(T,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(T,0,"position"),s.linkProgram(T);function _(X){if(i.debug.checkShaderErrors){let J=s.getProgramInfoLog(T)||"",ot=s.getShaderInfoLog(y)||"",St=s.getShaderInfoLog(x)||"",$=J.trim(),pt=ot.trim(),Tt=St.trim(),mt=!0,Qt=!0;if(s.getProgramParameter(T,s.LINK_STATUS)===!1)if(mt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,T,y,x);else{let Et=hm(s,y,"vertex"),wt=hm(s,x,"fragment");un("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(T,s.VALIDATE_STATUS)+`

Material Name: `+X.name+`
Material Type: `+X.type+`

Program Info Log: `+$+`
`+Et+`
`+wt)}else $!==""?dn("WebGLProgram: Program Info Log:",$):(pt===""||Tt==="")&&(Qt=!1);Qt&&(X.diagnostics={runnable:mt,programLog:$,vertexShader:{log:pt,prefix:P},fragmentShader:{log:Tt,prefix:w}})}s.deleteShader(y),s.deleteShader(x),m=new wo(s,T),U=Qy(s,T)}let m;this.getUniforms=function(){return m===void 0&&_(this),m};let U;this.getAttributes=function(){return U===void 0&&_(this),U};let st=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return st===!1&&(st=s.getProgramParameter(T,Vy)),st},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(T),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Wy++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=y,this.fragmentShader=x,this}var hv=0,yd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new vd(t),e.set(t,n)),n}},vd=class{constructor(t){this.id=hv++,this.code=t,this.usedTimes=0}};function uv(i){return i===ta||i===ql||i===Zl}function dv(i,t,e,n,s,r){let o=new oo,c=new yd,f=new Set,h=[],g=new Map,S=n.logarithmicDepthBuffer,b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return f.add(m),m===0?"uv":`uv${m}`}function T(m,U,st,X,J,ot){let St=X.fog,$=J.geometry,pt=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?X.environment:null,Tt=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,mt=t.get(m.envMap||pt,Tt),Qt=b[m.type],Et=n.precision;m.precision!==null&&(Et=n.getMaxPrecision(m.precision),Et!==m.precision&&dn("WebGLProgram.getParameters:",m.precision,"not supported, using",Et,"instead."));let wt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Ht=wt!==void 0?wt.length:0,Oe=0;$.morphAttributes.position!==void 0&&(Oe=1),$.morphAttributes.normal!==void 0&&(Oe=2),$.morphAttributes.color!==void 0&&(Oe=3);let Ze,Dt,be,Gt;if(Qt){let jt=lr[Qt];Ze=jt.vertexShader,Dt=jt.fragmentShader}else{Ze=m.vertexShader,Dt=m.fragmentShader;let jt=c.getVertexShaderStage(m),cn=c.getFragmentShaderStage(m);c.update(m,jt,cn),be=jt.id,Gt=cn.id}let Qe=i.getRenderTarget(),Kt=i.state.buffers.depth.getReversed(),Xe=J.isInstancedMesh===!0,jn=J.isBatchedMesh===!0,Ye=!!m.map,gn=!!m.matcap,Dn=!!mt,It=Dn&&mt.isPMREMTexture===!0,ge=!!m.aoMap,xe=!!m.lightMap,he=!!m.bumpMap&&m.wireframe===!1,Jt=!!m.normalMap,ln=!!m.displacementMap,Rt=!!m.emissiveMap,Mn=!!m.metalnessMap,bn=!!m.roughnessMap,Yn=m.anisotropy>0,j=m.clearcoat>0,ci=m.diffuseRoughness>0,wn=m.dispersion>0,He=m.retroreflectivity>0,re=m.iridescence>0,li=m.sheen>0,Je=m.transmission>0,sn=Yn&&!!m.anisotropyMap,O=j&&!!m.clearcoatMap,C=j&&!!m.clearcoatNormalMap,ht=j&&!!m.clearcoatRoughnessMap,$t=ci&&!!m.diffuseRoughnessMap,Bt=re&&!!m.iridescenceMap,ue=re&&!!m.iridescenceThicknessMap,kt=li&&!!m.sheenColorMap,Ct=li&&!!m.sheenRoughnessMap,Nt=!!m.specularMap,ie=!!m.specularColorMap,Y=!!m.specularIntensityMap,Ut=Je&&!!m.transmissionMap,bt=Je&&!!m.thicknessMap,_e=!!m.gradientMap,ce=!!m.alphaMap,me=m.alphaTest>0,qe=!!m.alphaHash,_n=!!m.extensions,ee=ar;m.toneMapped&&(Qe===null||Qe.isXRRenderTarget===!0)&&(ee=i.toneMapping);let tn=It?mt.isCompressedCubeTexture?mt.image[0].mipmaps:mt.mipmaps:null,yn={shaderID:Qt,shaderType:m.type,shaderName:m.name,vertexShader:Ze,fragmentShader:Dt,defines:m.defines,customVertexShaderID:be,customFragmentShaderID:Gt,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:Et,batching:jn,batchingColor:jn&&J._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&J.instanceColor!==null,instancingMorph:Xe&&J.morphTexture!==null,outputColorSpace:Qe===null?i.outputColorSpace:Qe.isXRRenderTarget===!0?Qe.texture.colorSpace:Xn.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Ye,matcap:gn,envMap:Dn,envMapMode:Dn&&mt.mapping,envMapPMREM:It,envMapMaxLod:It?tn.length-1:null,envMapSize:It?tn[0].width:null,aoMap:ge,lightMap:xe,bumpMap:he,normalMap:Jt,displacementMap:ln,emissiveMap:Rt,normalMapObjectSpace:Jt&&m.normalMapType===I0,normalMapTangentSpace:Jt&&m.normalMapType===Jl,packedNormalMap:Jt&&m.normalMapType===Jl&&uv(m.normalMap.format),metalnessMap:Mn,roughnessMap:bn,anisotropy:Yn,anisotropyMap:sn,clearcoat:j,clearcoatMap:O,clearcoatNormalMap:C,clearcoatRoughnessMap:ht,diffuseRoughness:ci,diffuseRoughnessMap:$t,dispersion:wn,retroreflection:He,iridescence:re,iridescenceMap:Bt,iridescenceThicknessMap:ue,sheen:li,sheenColorMap:kt,sheenRoughnessMap:Ct,specularMap:Nt,specularColorMap:ie,specularIntensityMap:Y,transmission:Je,transmissionMap:Ut,thicknessMap:bt,gradientMap:_e,opaque:m.transparent===!1&&m.blending===bo&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:me,alphaHash:qe,combine:m.combine,mapUv:Ye&&M(m.map.channel),aoMapUv:ge&&M(m.aoMap.channel),lightMapUv:xe&&M(m.lightMap.channel),bumpMapUv:he&&M(m.bumpMap.channel),normalMapUv:Jt&&M(m.normalMap.channel),displacementMapUv:ln&&M(m.displacementMap.channel),emissiveMapUv:Rt&&M(m.emissiveMap.channel),metalnessMapUv:Mn&&M(m.metalnessMap.channel),roughnessMapUv:bn&&M(m.roughnessMap.channel),anisotropyMapUv:sn&&M(m.anisotropyMap.channel),clearcoatMapUv:O&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:C&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&M(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$t&&M(m.diffuseRoughnessMap.channel),iridescenceMapUv:Bt&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&M(m.sheenRoughnessMap.channel),specularMapUv:Nt&&M(m.specularMap.channel),specularColorMapUv:ie&&M(m.specularColorMap.channel),specularIntensityMapUv:Y&&M(m.specularIntensityMap.channel),transmissionMapUv:Ut&&M(m.transmissionMap.channel),thicknessMapUv:bt&&M(m.thicknessMap.channel),alphaMapUv:ce&&M(m.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Jt||Yn),vertexNormals:!!$.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:J.isPoints===!0&&!!$.attributes.uv&&(Ye||ce),fog:!!St,useFog:m.fog===!0,fogExp2:!!St&&St.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||$.attributes.normal===void 0&&Jt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:S,reversedDepthBuffer:Kt,skinning:J.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:Oe,numSunLights:U.sun.length,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numSunLightShadows:U.sunShadowMap.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numLightProbeGrids:ot.filter(jt=>jt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&st.length>0,shadowMapType:i.shadowMap.type,toneMapping:ee,decodeVideoTexture:Ye&&m.map.isVideoTexture===!0&&Xn.getTransfer(m.map.colorSpace)===ti,decodeVideoTextureEmissive:Rt&&m.emissiveMap.isVideoTexture===!0&&Xn.getTransfer(m.emissiveMap.colorSpace)===ti,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===zi,flipSided:m.side===$i,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:_n&&m.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_n&&m.extensions.multiDraw===!0||jn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return yn.vertexUv1s=f.has(1),yn.vertexUv2s=f.has(2),yn.vertexUv3s=f.has(3),f.clear(),yn}function P(m){let U=[];if(m.shaderID?U.push(m.shaderID):(U.push(m.customVertexShaderID),U.push(m.customFragmentShaderID)),m.defines!==void 0)for(let st in m.defines)U.push(st),U.push(m.defines[st]);return m.isRawShaderMaterial===!1&&(w(U,m),E(U,m),U.push(i.outputColorSpace)),U.push(m.customProgramCacheKey),U.join()}function w(m,U){m.push(U.precision),m.push(U.outputColorSpace),m.push(U.envMapMode),m.push(U.envMapPMREM),m.push(U.envMapMaxLod),m.push(U.envMapSize),m.push(U.mapUv),m.push(U.alphaMapUv),m.push(U.lightMapUv),m.push(U.aoMapUv),m.push(U.bumpMapUv),m.push(U.normalMapUv),m.push(U.displacementMapUv),m.push(U.emissiveMapUv),m.push(U.metalnessMapUv),m.push(U.roughnessMapUv),m.push(U.anisotropyMapUv),m.push(U.clearcoatMapUv),m.push(U.clearcoatNormalMapUv),m.push(U.clearcoatRoughnessMapUv),m.push(U.diffuseRoughnessMapUv),m.push(U.iridescenceMapUv),m.push(U.iridescenceThicknessMapUv),m.push(U.sheenColorMapUv),m.push(U.sheenRoughnessMapUv),m.push(U.specularMapUv),m.push(U.specularColorMapUv),m.push(U.specularIntensityMapUv),m.push(U.transmissionMapUv),m.push(U.thicknessMapUv),m.push(U.combine),m.push(U.fogExp2),m.push(U.sizeAttenuation),m.push(U.morphTargetsCount),m.push(U.numSunLights),m.push(U.numDirLights),m.push(U.numPointLights),m.push(U.numSpotLights),m.push(U.numSpotLightMaps),m.push(U.numHemiLights),m.push(U.numRectAreaLights),m.push(U.numSunLightShadows),m.push(U.numDirLightShadows),m.push(U.numPointLightShadows),m.push(U.numSpotLightShadows),m.push(U.numSpotLightShadowsWithMaps),m.push(U.numLightProbes),m.push(U.numLightProbeGrids),m.push(U.shadowMapType),m.push(U.toneMapping),m.push(U.numClippingPlanes),m.push(U.numClipIntersection),m.push(U.depthPacking)}function E(m,U){o.disableAll(),U.instancing&&o.enable(0),U.instancingColor&&o.enable(1),U.instancingMorph&&o.enable(2),U.matcap&&o.enable(3),U.envMap&&o.enable(4),U.normalMapObjectSpace&&o.enable(5),U.normalMapTangentSpace&&o.enable(6),U.clearcoat&&o.enable(7),U.iridescence&&o.enable(8),U.alphaTest&&o.enable(9),U.vertexColors&&o.enable(10),U.vertexAlphas&&o.enable(11),U.vertexUv1s&&o.enable(12),U.vertexUv2s&&o.enable(13),U.vertexUv3s&&o.enable(14),U.vertexTangents&&o.enable(15),U.anisotropy&&o.enable(16),U.alphaHash&&o.enable(17),U.batching&&o.enable(18),U.dispersion&&o.enable(19),U.retroreflection&&o.enable(24),U.diffuseRoughness&&o.enable(25),U.batchingColor&&o.enable(20),U.gradientMap&&o.enable(21),U.packedNormalMap&&o.enable(22),U.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),U.fog&&o.enable(0),U.useFog&&o.enable(1),U.flatShading&&o.enable(2),U.logarithmicDepthBuffer&&o.enable(3),U.reversedDepthBuffer&&o.enable(4),U.skinning&&o.enable(5),U.morphTargets&&o.enable(6),U.morphNormals&&o.enable(7),U.morphColors&&o.enable(8),U.premultipliedAlpha&&o.enable(9),U.shadowMapEnabled&&o.enable(10),U.doubleSided&&o.enable(11),U.flipSided&&o.enable(12),U.useDepthPacking&&o.enable(13),U.dithering&&o.enable(14),U.transmission&&o.enable(15),U.sheen&&o.enable(16),U.opaque&&o.enable(17),U.pointsUvs&&o.enable(18),U.decodeVideoTexture&&o.enable(19),U.decodeVideoTextureEmissive&&o.enable(20),U.alphaToCoverage&&o.enable(21),U.numLightProbeGrids>0&&o.enable(22),U.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function a(m){let U=b[m.type],st;if(U){let X=lr[U];st=$0.clone(X.uniforms)}else st=m.uniforms;return st}function D(m,U){let st=g.get(U);return st!==void 0?++st.usedTimes:(st=new fv(i,U,m,s),h.push(st),g.set(U,st)),st}function y(m){if(--m.usedTimes===0){let U=h.indexOf(m);h[U]=h[h.length-1],h.pop(),g.delete(m.cacheKey),m.destroy()}}function x(m){c.remove(m)}function _(){c.dispose()}return{getParameters:T,getProgramCacheKey:P,getUniforms:a,acquireProgram:D,releaseProgram:y,releaseShaderCache:x,programs:h,dispose:_}}function pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let c=i.get(o);return c===void 0&&(c={},i.set(o,c)),c}function n(o){i.delete(o)}function s(o,c,f){i.get(o)[c]=f}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function mv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function gm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function xm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(b){let M=0;return b.isInstancedMesh&&(M+=2),b.isSkinnedMesh&&(M+=1),M}function c(b,M,T,P,w,E){let a=i[t];return a===void 0?(a={id:b.id,object:b,geometry:M,material:T,materialVariant:o(b),groupOrder:P,renderOrder:b.renderOrder,z:w,group:E},i[t]=a):(a.id=b.id,a.object=b,a.geometry=M,a.material=T,a.materialVariant=o(b),a.groupOrder=P,a.renderOrder=b.renderOrder,a.z=w,a.group=E),t++,a}function f(b,M,T,P,w,E,a){a.reversedDepth===!0&&(w=-w);let D=c(b,M,T,P,w,E);T.transmission>0?n.push(D):T.transparent===!0?s.push(D):e.push(D)}function h(b,M,T,P,w,E){let a=c(b,M,T,P,w,E);T.transmission>0?n.unshift(a):T.transparent===!0?s.unshift(a):e.unshift(a)}function g(b,M){e.length>1&&e.sort(b||mv),n.length>1&&n.sort(M||gm),s.length>1&&s.sort(M||gm)}function S(){for(let b=t,M=i.length;b<M;b++){let T=i[b];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:f,unshift:h,finish:S,sort:g}}function gv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new xm,i.set(n,[o])):s>=r.length?(o=new xm,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function xv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new Q,color:new je};break;case"SpotLight":e={position:new Q,direction:new Q,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new Q,color:new je,distance:0,decay:0};break;case"HemisphereLight":e={direction:new Q,skyColor:new je,groundColor:new je};break;case"RectAreaLight":e={color:new je,position:new Q,halfWidth:new Q,halfHeight:new Q};break}return i[t.id]=e,e}}}function _v(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var yv=0;function vv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Mv(i){let t=new xv,e=_v(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new Q);let s=new Q,r=new Jn,o=new Jn;function c(h){let g=0,S=0,b=0;for(let ot=0;ot<9;ot++)n.probe[ot].set(0,0,0);let M=0,T=0,P=0,w=0,E=0,a=0,D=0,y=0,x=0,_=0,m=0,U=0,st=0,X=0;h.sort(vv);for(let ot=0,St=h.length;ot<St;ot++){let $=h[ot],pt=$.color,Tt=$.intensity,mt=$.distance,Qt=null;if($.shadow&&$.shadow.map&&($.shadow.map.texture.format===ta?Qt=$.shadow.map.texture:Qt=$.shadow.map.depthTexture||$.shadow.map.texture),$.isAmbientLight)g+=pt.r*Tt,S+=pt.g*Tt,b+=pt.b*Tt;else if($.isLightProbe){for(let Et=0;Et<9;Et++)n.probe[Et].addScaledVector($.sh.coefficients[Et],Tt);X++}else if($.isSunLight){let Et=t.get($);if(Et.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let wt=$.shadow,Ht=e.get($);Ht.shadowIntensity=wt.intensity,Ht.shadowBias=wt.bias,Ht.shadowNormalBias=wt.normalBias,Ht.shadowRadius=wt.radius,Ht.shadowMapSize.copy(wt.mapSize).multiply(wt.getFrameExtents()),n.sunShadow[T]=Ht,n.sunShadowMap[T]=Qt;let Oe=wt.getViewportCount();for(let Ze=0;Ze<Oe;Ze++)n.sunShadowMatrix[P+Ze]=wt.getMatrix(Ze),n.sunShadowCascade[P+Ze]=wt._cascadeData[Ze];P+=Oe,T++}n.sun[M]=Et,M++}else if($.isDirectionalLight){let Et=t.get($);if(Et.color.copy($.color).multiplyScalar($.intensity),$.castShadow){let wt=$.shadow,Ht=e.get($);Ht.shadowIntensity=wt.intensity,Ht.shadowBias=wt.bias,Ht.shadowNormalBias=wt.normalBias,Ht.shadowRadius=wt.radius,Ht.shadowMapSize=wt.mapSize,n.directionalShadow[w]=Ht,n.directionalShadowMap[w]=Qt,n.directionalShadowMatrix[w]=$.shadow.matrix,x++}n.directional[w]=Et,w++}else if($.isSpotLight){let Et=t.get($);Et.position.setFromMatrixPosition($.matrixWorld),Et.color.copy(pt).multiplyScalar(Tt),Et.distance=mt,Et.coneCos=Math.cos($.angle),Et.penumbraCos=Math.cos($.angle*(1-$.penumbra)),Et.decay=$.decay,n.spot[a]=Et;let wt=$.shadow;if($.map&&(n.spotLightMap[U]=$.map,U++,wt.updateMatrices($),$.castShadow&&st++),n.spotLightMatrix[a]=wt.matrix,$.castShadow){let Ht=e.get($);Ht.shadowIntensity=wt.intensity,Ht.shadowBias=wt.bias,Ht.shadowNormalBias=wt.normalBias,Ht.shadowRadius=wt.radius,Ht.shadowMapSize=wt.mapSize,n.spotShadow[a]=Ht,n.spotShadowMap[a]=Qt,m++}a++}else if($.isRectAreaLight){let Et=t.get($);Et.color.copy(pt).multiplyScalar(Tt),Et.halfWidth.set($.width*.5,0,0),Et.halfHeight.set(0,$.height*.5,0),n.rectArea[D]=Et,D++}else if($.isPointLight){let Et=t.get($);if(Et.color.copy($.color).multiplyScalar($.intensity),Et.distance=$.distance,Et.decay=$.decay,$.castShadow){let wt=$.shadow,Ht=e.get($);Ht.shadowIntensity=wt.intensity,Ht.shadowBias=wt.bias,Ht.shadowNormalBias=wt.normalBias,Ht.shadowRadius=wt.radius,Ht.shadowMapSize=wt.mapSize,Ht.shadowCameraNear=wt.camera.near,Ht.shadowCameraFar=wt.camera.far,n.pointShadow[E]=Ht,n.pointShadowMap[E]=Qt,n.pointShadowMatrix[E]=$.shadow.matrix,_++}n.point[E]=Et,E++}else if($.isHemisphereLight){let Et=t.get($);Et.skyColor.copy($.color).multiplyScalar(Tt),Et.groundColor.copy($.groundColor).multiplyScalar(Tt),n.hemi[y]=Et,y++}}D>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=g,n.ambient[1]=S,n.ambient[2]=b;let J=n.hash;(J.sunLength!==M||J.directionalLength!==w||J.pointLength!==E||J.spotLength!==a||J.rectAreaLength!==D||J.hemiLength!==y||J.numSunShadows!==T||J.numDirectionalShadows!==x||J.numPointShadows!==_||J.numSpotShadows!==m||J.numSpotMaps!==U||J.numLightProbes!==X)&&(n.sun.length=M,n.directional.length=w,n.spot.length=a,n.rectArea.length=D,n.point.length=E,n.hemi.length=y,n.sunShadow.length=T,n.sunShadowMap.length=T,n.sunShadowMatrix.length=P,n.sunShadowCascade.length=P,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.directionalShadowMatrix.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.pointShadowMatrix.length=_,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+U-st,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=st,n.numLightProbes=X,J.sunLength=M,J.directionalLength=w,J.pointLength=E,J.spotLength=a,J.rectAreaLength=D,J.hemiLength=y,J.numSunShadows=T,J.numDirectionalShadows=x,J.numPointShadows=_,J.numSpotShadows=m,J.numSpotMaps=U,J.numLightProbes=X,n.version=yv++)}function f(h,g){let S=0,b=0,M=0,T=0,P=0,w=0,E=g.matrixWorldInverse;for(let a=0,D=h.length;a<D;a++){let y=h[a];if(y.isSunLight){let x=n.sun[S];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(E),S++}else if(y.isDirectionalLight){let x=n.directional[b];x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(E),b++}else if(y.isSpotLight){let x=n.spot[T];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(E),x.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(E),T++}else if(y.isRectAreaLight){let x=n.rectArea[P];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(E),o.identity(),r.copy(y.matrixWorld),r.premultiply(E),o.extractRotation(r),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),P++}else if(y.isPointLight){let x=n.point[M];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(E),M++}else if(y.isHemisphereLight){let x=n.hemi[w];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(E),w++}}}return{setup:c,setupView:f,state:n}}function _m(i){let t=new Mv(i),e=[],n=[],s=[];function r(S){g.camera=S,e.length=0,n.length=0,s.length=0}function o(S){S.isLightProbeGrid?s.push(S):e.push(S)}function c(S){n.push(S)}function f(){t.setup(e),s.sort((S,b)=>S.priority-b.priority||S.id-b.id)}function h(S){t.setupView(e,S)}let g={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:g,setupLights:f,setupLightsView:h,pushLight:o,pushShadow:c}}function bv(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),c;return o===void 0?(c=new _m(i),t.set(s,[c])):r>=o.length?(c=new _m(i),o.push(c)):c=o[r],c}function n(){t=new WeakMap}return{get:e,dispose:n}}var Sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ev=`uniform sampler2D shadow_pass;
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
}`,wv=[new Q(1,0,0),new Q(-1,0,0),new Q(0,1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1)],Tv=[new Q(0,-1,0),new Q(0,-1,0),new Q(0,0,1),new Q(0,0,-1),new Q(0,-1,0),new Q(0,-1,0)],ym=new Jn,$l=new Q,pd=new Q;function Av(i,t,e){let n=new Zr,s=new Yt,r=new Yt,o=new gi,c=new vf,f=new Mf,h={},g=e.maxTextureSize,S={[Qr]:$i,[$i]:Qr,[zi]:zi},b=new ys({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:Sv,fragmentShader:Ev}),M=b.clone();M.defines.HORIZONTAL_PASS=1;let T=new Ei;T.setAttribute("position",new Xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let P=new Un(T,b),w=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xa;let E=this.type;this.render=function(_,m,U){if(w.enabled===!1||w.autoUpdate===!1&&w.needsUpdate===!1||_.length===0)return;this.type===o0&&(dn("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xa);let st=i.getRenderTarget(),X=i.getActiveCubeFace(),J=i.getActiveMipmapLevel(),ot=i.state;ot.setBlending(Tr),ot.buffers.depth.getReversed()===!0?ot.buffers.color.setClear(0,0,0,0):ot.buffers.color.setClear(1,1,1,1),ot.buffers.depth.setTest(!0),ot.setScissorTest(!1);let St=E!==this.type;St&&m.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(pt=>pt.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,pt=_.length;$<pt;$++){let Tt=_[$],mt=Tt.shadow;if(mt===void 0){dn("WebGLShadowMap:",Tt,"has no shadow.");continue}if(mt.autoUpdate===!1&&mt.needsUpdate===!1)continue;s.copy(mt.mapSize);let Qt=mt.getFrameExtents();s.multiply(Qt),r.copy(mt.mapSize),(s.x>g||s.y>g)&&(s.x>g&&(r.x=Math.floor(g/Qt.x),s.x=r.x*Qt.x,mt.mapSize.x=r.x),s.y>g&&(r.y=Math.floor(g/Qt.y),s.y=r.y*Qt.y,mt.mapSize.y=r.y));let Et=i.state.buffers.depth.getReversed();if(mt.camera._reversedDepth=Et,mt.map===null||St===!0){if(mt.map!==null&&(mt.map.depthTexture!==null&&(mt.map.depthTexture.dispose(),mt.map.depthTexture=null),mt.map.dispose()),this.type===Mo){if(Tt.isPointLight){dn("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}mt.map=new ns(s.x,s.y,{format:ta,type:Hs,minFilter:os,magFilter:os,generateMipmaps:!1}),mt.map.texture.name=Tt.name+".shadowMap",mt.map.depthTexture=new wr(s.x,s.y,Cs),mt.map.depthTexture.name=Tt.name+".shadowMapDepth",mt.map.depthTexture.format=Sr,mt.map.depthTexture.compareFunction=null,mt.map.depthTexture.minFilter=Pi,mt.map.depthTexture.magFilter=Pi}else Tt.isPointLight?(mt.map=new jl(s.x),mt.map.depthTexture=new bl(s.x,ks)):(mt.map=new ns(s.x,s.y),mt.map.depthTexture=new wr(s.x,s.y,ks)),mt.map.depthTexture.name=Tt.name+".shadowMap",mt.map.depthTexture.format=Sr,this.type===xa?(mt.map.depthTexture.compareFunction=Et?sd:id,mt.map.depthTexture.minFilter=os,mt.map.depthTexture.magFilter=os):(mt.map.depthTexture.compareFunction=null,mt.map.depthTexture.minFilter=Pi,mt.map.depthTexture.magFilter=Pi);mt.camera.updateProjectionMatrix()}mt.map.isWebGLCubeRenderTarget!==!0&&(mt.map.width!==s.x||mt.map.height!==s.y)&&mt.map.setSize(s.x,s.y);let wt=mt.map.isWebGLCubeRenderTarget?6:mt.getViewportCount();Tt.isPointLight!==!0&&mt.updateMatrices(Tt,U);let Ht=(mt.camera.layers.mask&4294967294)!==0?mt.camera.layers:U.layers;for(let Oe=0;Oe<wt;Oe++){let Ze=mt.getCamera(Oe);if(Tt.isPointLight){let Dt=mt.camera,be=mt.matrix,Gt=Tt.distance||Dt.far;Gt!==Dt.far&&(Dt.far=Gt,Dt.updateProjectionMatrix()),$l.setFromMatrixPosition(Tt.matrixWorld),Dt.position.copy($l),pd.copy(Dt.position),pd.add(wv[Oe]),Dt.up.copy(Tv[Oe]),Dt.lookAt(pd),Dt.updateMatrixWorld(),be.makeTranslation(-$l.x,-$l.y,-$l.z),ym.multiplyMatrices(Dt.projectionMatrix,Dt.matrixWorldInverse),mt._frustum.setFromProjectionMatrix(ym,Dt.coordinateSystem,Dt.reversedDepth)}if(mt.map.isWebGLCubeRenderTarget)i.setRenderTarget(mt.map,Oe),i.clear();else{Oe===0&&(i.setRenderTarget(mt.map),i.clear());let Dt=mt.getViewport(Oe);o.set(r.x*Dt.x,r.y*Dt.y,r.x*Dt.z,r.y*Dt.w),ot.viewport(o)}n=mt.getFrustum(Oe),y(m,U,Ze,Tt,Ht,this.type)}mt.isPointLightShadow!==!0&&this.type===Mo&&a(mt,U),mt.needsUpdate=!1}E=this.type,w.needsUpdate=!1,i.setRenderTarget(st,X,J)};function a(_,m){let U=t.update(P);b.defines.VSM_SAMPLES!==_.blurSamples&&(b.defines.VSM_SAMPLES=_.blurSamples,M.defines.VSM_SAMPLES=_.blurSamples,b.needsUpdate=!0,M.needsUpdate=!0),_.mapPass===null?_.mapPass=new ns(s.x,s.y,{format:ta,type:Hs}):(_.mapPass.width!==_.map.width||_.mapPass.height!==_.map.height)&&_.mapPass.setSize(_.map.width,_.map.height),b.uniforms.shadow_pass.value=_.map.depthTexture,b.uniforms.resolution.value.set(_.map.width,_.map.height),b.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(m,null,U,b,P,null),M.uniforms.shadow_pass.value=_.mapPass.texture,M.uniforms.resolution.value.set(_.map.width,_.map.height),M.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(m,null,U,M,P,null)}function D(_,m,U,st){let X=null,J=U.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(J!==void 0)X=J;else if(X=U.isPointLight===!0?f:c,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let ot=X.uuid,St=m.uuid,$=h[ot];$===void 0&&($={},h[ot]=$);let pt=$[St];pt===void 0&&(pt=X.clone(),$[St]=pt,m.addEventListener("dispose",x)),X=pt}if(X.visible=m.visible,X.wireframe=m.wireframe,st===Mo?X.side=m.shadowSide!==null?m.shadowSide:m.side:X.side=m.shadowSide!==null?m.shadowSide:S[m.side],X.alphaMap=m.alphaMap,X.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,X.map=m.map,X.clipShadows=m.clipShadows,X.clippingPlanes=m.clippingPlanes,X.clipIntersection=m.clipIntersection,X.displacementMap=m.displacementMap,X.displacementScale=m.displacementScale,X.displacementBias=m.displacementBias,X.wireframeLinewidth=m.wireframeLinewidth,X.linewidth=m.linewidth,U.isPointLight===!0&&X.isMeshDistanceMaterial===!0){let ot=i.properties.get(X);ot.light=U}return X}function y(_,m,U,st,X,J){if(_.visible===!1)return;if(_.layers.test(X)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&J===Mo)&&(!_.frustumCulled||_.intersectsFrustum(n))){_.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,_.matrixWorld);let $=t.update(_),pt=_.material;if(Array.isArray(pt)){let Tt=$.groups;for(let mt=0,Qt=Tt.length;mt<Qt;mt++){let Et=Tt[mt],wt=pt[Et.materialIndex];if(wt&&wt.visible){let Ht=D(_,wt,st,J);_.onBeforeShadow(i,_,m,U,$,Ht,Et),i.renderBufferDirect(U,null,$,Ht,_,Et),_.onAfterShadow(i,_,m,U,$,Ht,Et)}}}else if(pt.visible){let Tt=D(_,pt,st,J);_.onBeforeShadow(i,_,m,U,$,Tt,null),i.renderBufferDirect(U,null,$,Tt,_,null),_.onAfterShadow(i,_,m,U,$,Tt,null)}}let St=_.children;for(let $=0,pt=St.length;$<pt;$++)y(St[$],m,U,st,X,J)}function x(_){_.target.removeEventListener("dispose",x);for(let U in h){let st=h[U],X=_.target.uuid;X in st&&(st[X].dispose(),delete st[X])}}}function Rv(i,t){function e(){let Y=!1,Ut=new gi,bt=null,_e=new gi(0,0,0,0);return{setMask:function(ce){bt!==ce&&!Y&&(i.colorMask(ce,ce,ce,ce),bt=ce)},setLocked:function(ce){Y=ce},setClear:function(ce,me,qe,_n,ee){ee===!0&&(ce*=_n,me*=_n,qe*=_n),Ut.set(ce,me,qe,_n),_e.equals(Ut)===!1&&(i.clearColor(ce,me,qe,_n),_e.copy(Ut))},reset:function(){Y=!1,bt=null,_e.set(-1,0,0,0)}}}function n(){let Y=!1,Ut=!1,bt=null,_e=null,ce=null;return{setReversed:function(me){if(Ut!==me){let qe=t.get("EXT_clip_control");me?qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.ZERO_TO_ONE_EXT):qe.clipControlEXT(qe.LOWER_LEFT_EXT,qe.NEGATIVE_ONE_TO_ONE_EXT),Ut=me;let _n=ce;ce=null,this.setClear(_n)}},getReversed:function(){return Ut},setTest:function(me){me?Kt(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(me){bt!==me&&!Y&&(i.depthMask(me),bt=me)},setFunc:function(me){if(Ut&&(me=k0[me]),_e!==me){switch(me){case Qc:i.depthFunc(i.NEVER);break;case tf:i.depthFunc(i.ALWAYS);break;case ef:i.depthFunc(i.LESS);break;case no:i.depthFunc(i.LEQUAL);break;case nf:i.depthFunc(i.EQUAL);break;case sf:i.depthFunc(i.GEQUAL);break;case rf:i.depthFunc(i.GREATER);break;case af:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}_e=me}},setLocked:function(me){Y=me},setClear:function(me){ce!==me&&(ce=me,Ut&&(me=1-me),i.clearDepth(me))},reset:function(){Y=!1,bt=null,_e=null,ce=null,Ut=!1}}}function s(){let Y=!1,Ut=null,bt=null,_e=null,ce=null,me=null,qe=null,_n=null,ee=null;return{setTest:function(tn){Y||(tn?Kt(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(tn){Ut!==tn&&!Y&&(i.stencilMask(tn),Ut=tn)},setFunc:function(tn,yn,jt){(bt!==tn||_e!==yn||ce!==jt)&&(i.stencilFunc(tn,yn,jt),bt=tn,_e=yn,ce=jt)},setOp:function(tn,yn,jt){(me!==tn||qe!==yn||_n!==jt)&&(i.stencilOp(tn,yn,jt),me=tn,qe=yn,_n=jt)},setLocked:function(tn){Y=tn},setClear:function(tn){ee!==tn&&(i.clearStencil(tn),ee=tn)},reset:function(){Y=!1,Ut=null,bt=null,_e=null,ce=null,me=null,qe=null,_n=null,ee=null}}}let r=new e,o=new n,c=new s,f={},h=new WeakMap,g={},S={},b={},M=new WeakMap,T=[],P=null,w=!1,E=null,a=null,D=null,y=null,x=null,_=null,m=null,U=new je(0,0,0),st=0,X=!1,J=null,ot=null,St=null,$=null,pt=null,Tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),mt=!1,Qt=0,Et=i.getParameter(i.VERSION);Et.indexOf("WebGL")!==-1?(Qt=parseFloat(/^WebGL (\d)/.exec(Et)[1]),mt=Qt>=1):Et.indexOf("OpenGL ES")!==-1&&(Qt=parseFloat(/^OpenGL ES (\d)/.exec(Et)[1]),mt=Qt>=2);let wt=null,Ht={},Oe=i.getParameter(i.SCISSOR_BOX),Ze=i.getParameter(i.VIEWPORT),Dt=new gi().fromArray(Oe),be=new gi().fromArray(Ze);function Gt(Y,Ut,bt,_e){let ce=new Uint8Array(4),me=i.createTexture();i.bindTexture(Y,me),i.texParameteri(Y,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Y,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qe=0;qe<bt;qe++)Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?i.texImage3D(Ut,0,i.RGBA,1,1,_e,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(Ut+qe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return me}let Qe={};Qe[i.TEXTURE_2D]=Gt(i.TEXTURE_2D,i.TEXTURE_2D,1),Qe[i.TEXTURE_CUBE_MAP]=Gt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Qe[i.TEXTURE_2D_ARRAY]=Gt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Qe[i.TEXTURE_3D]=Gt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),c.setClear(0),Kt(i.DEPTH_TEST),o.setFunc(no),he(!1),Jt(Bu),Kt(i.CULL_FACE),ge(Tr);function Kt(Y){g[Y]!==!0&&(i.enable(Y),g[Y]=!0)}function Xe(Y){g[Y]!==!1&&(i.disable(Y),g[Y]=!1)}function jn(Y,Ut){return b[Y]!==Ut?(i.bindFramebuffer(Y,Ut),b[Y]=Ut,Y===i.DRAW_FRAMEBUFFER&&(b[i.FRAMEBUFFER]=Ut),Y===i.FRAMEBUFFER&&(b[i.DRAW_FRAMEBUFFER]=Ut),!0):!1}function Ye(Y,Ut){let bt=T,_e=!1;if(Y){bt=M.get(Ut),bt===void 0&&(bt=[],M.set(Ut,bt));let ce=Y.textures;if(bt.length!==ce.length||bt[0]!==i.COLOR_ATTACHMENT0){for(let me=0,qe=ce.length;me<qe;me++)bt[me]=i.COLOR_ATTACHMENT0+me;bt.length=ce.length,_e=!0}}else bt[0]!==i.BACK&&(bt[0]=i.BACK,_e=!0);_e&&i.drawBuffers(bt)}function gn(Y){return P!==Y?(i.useProgram(Y),P=Y,!0):!1}let Dn={[_a]:i.FUNC_ADD,[c0]:i.FUNC_SUBTRACT,[f0]:i.FUNC_REVERSE_SUBTRACT};Dn[h0]=i.MIN,Dn[u0]=i.MAX;let It={[d0]:i.ZERO,[p0]:i.ONE,[m0]:i.SRC_COLOR,[Gu]:i.SRC_ALPHA,[M0]:i.SRC_ALPHA_SATURATE,[y0]:i.DST_COLOR,[x0]:i.DST_ALPHA,[g0]:i.ONE_MINUS_SRC_COLOR,[Vu]:i.ONE_MINUS_SRC_ALPHA,[v0]:i.ONE_MINUS_DST_COLOR,[_0]:i.ONE_MINUS_DST_ALPHA,[b0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[E0]:i.CONSTANT_ALPHA,[w0]:i.ONE_MINUS_CONSTANT_ALPHA};function ge(Y,Ut,bt,_e,ce,me,qe,_n,ee,tn){if(Y===Tr){w===!0&&(Xe(i.BLEND),w=!1);return}if(w===!1&&(Kt(i.BLEND),w=!0),Y!==l0){if(Y!==E||tn!==X){if((a!==_a||x!==_a)&&(i.blendEquation(i.FUNC_ADD),a=_a,x=_a),tn)switch(Y){case bo:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zu:i.blendFunc(i.ONE,i.ONE);break;case ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:un("WebGLState: Invalid blending: ",Y);break}else switch(Y){case bo:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case zu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ku:un("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hu:un("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:un("WebGLState: Invalid blending: ",Y);break}D=null,y=null,_=null,m=null,U.set(0,0,0),st=0,E=Y,X=tn}return}ce=ce||Ut,me=me||bt,qe=qe||_e,(Ut!==a||ce!==x)&&(i.blendEquationSeparate(Dn[Ut],Dn[ce]),a=Ut,x=ce),(bt!==D||_e!==y||me!==_||qe!==m)&&(i.blendFuncSeparate(It[bt],It[_e],It[me],It[qe]),D=bt,y=_e,_=me,m=qe),(_n.equals(U)===!1||ee!==st)&&(i.blendColor(_n.r,_n.g,_n.b,ee),U.copy(_n),st=ee),E=Y,X=!1}function xe(Y,Ut){Y.side===zi?Xe(i.CULL_FACE):Kt(i.CULL_FACE);let bt=Y.side===$i;Ut&&(bt=!bt),he(bt),Y.blending===bo&&Y.transparent===!1?ge(Tr):ge(Y.blending,Y.blendEquation,Y.blendSrc,Y.blendDst,Y.blendEquationAlpha,Y.blendSrcAlpha,Y.blendDstAlpha,Y.blendColor,Y.blendAlpha,Y.premultipliedAlpha),o.setFunc(Y.depthFunc),o.setTest(Y.depthTest),o.setMask(Y.depthWrite),r.setMask(Y.colorWrite);let _e=Y.stencilWrite;c.setTest(_e),_e&&(c.setMask(Y.stencilWriteMask),c.setFunc(Y.stencilFunc,Y.stencilRef,Y.stencilFuncMask),c.setOp(Y.stencilFail,Y.stencilZFail,Y.stencilZPass)),Rt(Y.polygonOffset,Y.polygonOffsetFactor,Y.polygonOffsetUnits),Y.alphaToCoverage===!0?Kt(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(Y){J!==Y&&(Y?i.frontFace(i.CW):i.frontFace(i.CCW),J=Y)}function Jt(Y){Y!==r0?(Kt(i.CULL_FACE),Y!==ot&&(Y===Bu?i.cullFace(i.BACK):Y===a0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),ot=Y}function ln(Y){Y!==St&&(mt&&i.lineWidth(Y),St=Y)}function Rt(Y,Ut,bt){Y?(Kt(i.POLYGON_OFFSET_FILL),($!==Ut||pt!==bt)&&($=Ut,pt=bt,o.getReversed()&&(Ut=-Ut,bt=-bt),i.polygonOffset(Ut,bt))):Xe(i.POLYGON_OFFSET_FILL)}function Mn(Y){Y?Kt(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function bn(Y){Y===void 0&&(Y=i.TEXTURE0+Tt-1),wt!==Y&&(i.activeTexture(Y),wt=Y)}function Yn(Y,Ut,bt){bt===void 0&&(wt===null?bt=i.TEXTURE0+Tt-1:bt=wt);let _e=Ht[bt];_e===void 0&&(_e={type:void 0,texture:void 0},Ht[bt]=_e),(_e.type!==Y||_e.texture!==Ut)&&(wt!==bt&&(i.activeTexture(bt),wt=bt),i.bindTexture(Y,Ut||Qe[Y]),_e.type=Y,_e.texture=Ut)}function j(){let Y=Ht[wt];Y!==void 0&&Y.type!==void 0&&(i.bindTexture(Y.type,null),Y.type=void 0,Y.texture=void 0)}function ci(){try{i.compressedTexImage2D(...arguments)}catch(Y){un("WebGLState:",Y)}}function wn(){try{i.compressedTexImage3D(...arguments)}catch(Y){un("WebGLState:",Y)}}function He(){try{i.texSubImage2D(...arguments)}catch(Y){un("WebGLState:",Y)}}function re(){try{i.texSubImage3D(...arguments)}catch(Y){un("WebGLState:",Y)}}function li(){try{i.compressedTexSubImage2D(...arguments)}catch(Y){un("WebGLState:",Y)}}function Je(){try{i.compressedTexSubImage3D(...arguments)}catch(Y){un("WebGLState:",Y)}}function sn(){try{i.texStorage2D(...arguments)}catch(Y){un("WebGLState:",Y)}}function O(){try{i.texStorage3D(...arguments)}catch(Y){un("WebGLState:",Y)}}function C(){try{i.texImage2D(...arguments)}catch(Y){un("WebGLState:",Y)}}function ht(){try{i.texImage3D(...arguments)}catch(Y){un("WebGLState:",Y)}}function $t(Y){return S[Y]!==void 0?S[Y]:i.getParameter(Y)}function Bt(Y,Ut){S[Y]!==Ut&&(i.pixelStorei(Y,Ut),S[Y]=Ut)}function ue(Y){Dt.equals(Y)===!1&&(i.scissor(Y.x,Y.y,Y.z,Y.w),Dt.copy(Y))}function kt(Y){be.equals(Y)===!1&&(i.viewport(Y.x,Y.y,Y.z,Y.w),be.copy(Y))}function Ct(Y,Ut){let bt=h.get(Ut);bt===void 0&&(bt=new WeakMap,h.set(Ut,bt));let _e=bt.get(Y);_e===void 0&&(_e=i.getUniformBlockIndex(Ut,Y.name),i.uniformBlockBinding(Ut,_e,_e),bt.set(Y,_e))}function Nt(Y,Ut,bt){let ce=h.get(Ut).get(Y);f[ce]!==bt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,bt),f[ce]=bt)}function ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),g={},S={},wt=null,Ht={},b={},f={},M=new WeakMap,T=[],P=null,w=!1,E=null,a=null,D=null,y=null,x=null,_=null,m=null,U=new je(0,0,0),st=0,X=!1,J=null,ot=null,St=null,$=null,pt=null,Dt.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),c.reset()}return{buffers:{color:r,depth:o,stencil:c},enable:Kt,disable:Xe,bindFramebuffer:jn,drawBuffers:Ye,useProgram:gn,setBlending:ge,setMaterial:xe,setFlipSided:he,setCullFace:Jt,setLineWidth:ln,setPolygonOffset:Rt,setScissorTest:Mn,activeTexture:bn,bindTexture:Yn,unbindTexture:j,compressedTexImage2D:ci,compressedTexImage3D:wn,texImage2D:C,texImage3D:ht,pixelStorei:Bt,getParameter:$t,updateUBOMapping:Ct,uniformBlockBinding:Nt,texStorage2D:sn,texStorage3D:O,texSubImage2D:He,texSubImage3D:re,compressedTexSubImage2D:li,compressedTexSubImage3D:Je,scissor:ue,viewport:kt,reset:ie}}function Cv(i,t,e,n,s,r,o){let c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,f=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Yt,g=new WeakMap,S=new Set,b,M=new WeakMap,T=new Set,P=new FinalizationRegistry(O=>T.delete(O)),w=!1;try{w=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,C){return w?new OffscreenCanvas(O,C):ul("canvas")}function a(O,C,ht){let $t=1,Bt=sn(O);if((Bt.width>ht||Bt.height>ht)&&($t=ht/Math.max(Bt.width,Bt.height)),$t<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let ue=Math.floor($t*Bt.width),kt=Math.floor($t*Bt.height);b===void 0&&(b=E(ue,kt));let Ct=C?E(ue,kt):b;return Ct.width=ue,Ct.height=kt,Ct.getContext("2d").drawImage(O,0,0,ue,kt),dn("WebGLRenderer: Texture has been resized from ("+Bt.width+"x"+Bt.height+") to ("+ue+"x"+kt+")."),Ct}else return"data"in O&&dn("WebGLRenderer: Image in DataTexture is too big ("+Bt.width+"x"+Bt.height+")."),O;return O}function D(O){return O.generateMipmaps}function y(O){i.generateMipmap(O)}function x(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(O,C,ht,$t,Bt,ue=!1){if(O!==null){if(i[O]!==void 0)return i[O];dn("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let kt;$t&&(kt=t.get("EXT_texture_norm16"),kt||dn("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Ct=C;if(C===i.RED&&(ht===i.FLOAT&&(Ct=i.R32F),ht===i.HALF_FLOAT&&(Ct=i.R16F),ht===i.UNSIGNED_BYTE&&(Ct=i.R8),ht===i.UNSIGNED_SHORT&&kt&&(Ct=kt.R16_EXT),ht===i.SHORT&&kt&&(Ct=kt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(Ct=i.R8UI),ht===i.UNSIGNED_SHORT&&(Ct=i.R16UI),ht===i.UNSIGNED_INT&&(Ct=i.R32UI),ht===i.BYTE&&(Ct=i.R8I),ht===i.SHORT&&(Ct=i.R16I),ht===i.INT&&(Ct=i.R32I)),C===i.RG&&(ht===i.FLOAT&&(Ct=i.RG32F),ht===i.HALF_FLOAT&&(Ct=i.RG16F),ht===i.UNSIGNED_BYTE&&(Ct=i.RG8),ht===i.UNSIGNED_SHORT&&kt&&(Ct=kt.RG16_EXT),ht===i.SHORT&&kt&&(Ct=kt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(Ct=i.RG8UI),ht===i.UNSIGNED_SHORT&&(Ct=i.RG16UI),ht===i.UNSIGNED_INT&&(Ct=i.RG32UI),ht===i.BYTE&&(Ct=i.RG8I),ht===i.SHORT&&(Ct=i.RG16I),ht===i.INT&&(Ct=i.RG32I)),C===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(Ct=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(Ct=i.RGB16UI),ht===i.UNSIGNED_INT&&(Ct=i.RGB32UI),ht===i.BYTE&&(Ct=i.RGB8I),ht===i.SHORT&&(Ct=i.RGB16I),ht===i.INT&&(Ct=i.RGB32I)),C===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(Ct=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(Ct=i.RGBA16UI),ht===i.UNSIGNED_INT&&(Ct=i.RGBA32UI),ht===i.BYTE&&(Ct=i.RGBA8I),ht===i.SHORT&&(Ct=i.RGBA16I),ht===i.INT&&(Ct=i.RGBA32I)),C===i.RGB&&(ht===i.UNSIGNED_SHORT&&kt&&(Ct=kt.RGB16_EXT),ht===i.SHORT&&kt&&(Ct=kt.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(Ct=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(Ct=i.R11F_G11F_B10F)),C===i.RGBA){let Nt=ue?hl:Xn.getTransfer(Bt);ht===i.FLOAT&&(Ct=i.RGBA32F),ht===i.HALF_FLOAT&&(Ct=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(Ct=Nt===ti?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&kt&&(Ct=kt.RGBA16_EXT),ht===i.SHORT&&kt&&(Ct=kt.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(Ct=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(Ct=i.RGB5_A1)}return(Ct===i.R16F||Ct===i.R32F||Ct===i.RG16F||Ct===i.RG32F||Ct===i.RGBA16F||Ct===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Ct}function m(O,C){let ht;return O?C===null||C===ks||C===va?ht=i.DEPTH24_STENCIL8:C===Cs?ht=i.DEPTH32F_STENCIL8:C===Eo&&(ht=i.DEPTH24_STENCIL8,dn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ks||C===va?ht=i.DEPTH_COMPONENT24:C===Cs?ht=i.DEPTH_COMPONENT32F:C===Eo&&(ht=i.DEPTH_COMPONENT16),ht}function U(O,C){return D(O)===!0||O.isFramebufferTexture&&O.minFilter!==Pi&&O.minFilter!==os?Math.log2(Math.max(C.width,C.height))+1:O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?C.mipmaps.length:1}function st(O){let C=new WeakRef(O);n.get(O).__ref=C,T.add(C),P.register(O,C,C)}function X(O){let C=n.get(O).__ref;C!==void 0&&(T.delete(C),P.unregister(C))}function J(O){St(O.target)}function ot(O){$(O.target)}function St(O){O.removeEventListener("dispose",J),X(O),Tt(O),O.isVideoTexture&&g.delete(O),O.isHTMLTexture&&S.delete(O)}function $(O){O.removeEventListener("dispose",ot),X(O),Qt(O)}function pt(){for(let O of T){let C=O.deref();C!==void 0&&(C.isRenderTarget===!0?$(C):St(C))}T.clear(),S.clear()}function Tt(O){let C=n.get(O);if(C.__webglInit===void 0)return;let ht=O.source,$t=M.get(ht);if($t){let Bt=$t[C.__cacheKey];Bt.usedTimes--,Bt.usedTimes===0&&mt(O),Object.keys($t).length===0&&M.delete(ht)}n.remove(O)}function mt(O){let C=n.get(O);i.deleteTexture(C.__webglTexture);let ht=O.source,$t=M.get(ht);delete $t[C.__cacheKey],o.memory.textures--}function Qt(O){let C=n.get(O);C.__depthDisposeCallback&&C.__depthDisposeCallback();let ht=O.depthTexture;if(ht&&ht.renderTarget===O&&St(ht),O.isWebGLCubeRenderTarget)for(let Bt=0;Bt<6;Bt++){if(Array.isArray(C.__webglFramebuffer[Bt]))for(let ue=0;ue<C.__webglFramebuffer[Bt].length;ue++)i.deleteFramebuffer(C.__webglFramebuffer[Bt][ue]);else i.deleteFramebuffer(C.__webglFramebuffer[Bt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[Bt])}else{if(Array.isArray(C.__webglFramebuffer))for(let Bt=0;Bt<C.__webglFramebuffer.length;Bt++)i.deleteFramebuffer(C.__webglFramebuffer[Bt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Bt=0;Bt<C.__webglColorRenderbuffer.length;Bt++)C.__webglColorRenderbuffer[Bt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[Bt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let $t=O.textures;for(let Bt=0,ue=$t.length;Bt<ue;Bt++){let kt=n.get($t[Bt]);kt.__webglTexture&&(i.deleteTexture(kt.__webglTexture),o.memory.textures--),n.remove($t[Bt])}n.remove(O)}let Et=0;function wt(){Et=0}function Ht(){return Et}function Oe(O){Et=O}function Ze(){let O=Et;return O>=s.maxTextures&&dn("WebGLTextures: Trying to use "+(O+1)+" texture units while this GPU supports only "+s.maxTextures),Et+=1,O}function Dt(O){let C=[];return C.push(O.wrapS),C.push(O.wrapT),C.push(O.wrapR||0),C.push(O.magFilter),C.push(O.minFilter),C.push(O.anisotropy),C.push(O.internalFormat),C.push(O.format),C.push(O.type),C.push(O.generateMipmaps),C.push(O.mipmapsAutoUpdate),C.push(O.premultiplyAlpha),C.push(O.flipY),C.push(O.unpackAlignment),C.push(O.colorSpace),C.join()}function be(O,C){let ht=n.get(O);if(O.isVideoTexture&&li(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&ht.__version!==O.version){let $t=O.image;if($t===null)dn("WebGLRenderer: Texture marked for update but no image data found.");else if($t.complete===!1)dn("WebGLRenderer: Texture marked for update but image is incomplete");else{xe(ht,O,C);return}}else O.isExternalTexture&&(ht.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+C)}function Gt(O,C){let ht=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ht.__version!==O.version){xe(ht,O,C);return}else O.isExternalTexture&&(ht.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+C)}function Qe(O,C){let ht=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&ht.__version!==O.version){xe(ht,O,C);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+C)}function Kt(O,C){let ht=n.get(O);if(O.version>0&&ht.__version!==O.version){he(ht,O,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+C)}let Xe={[io]:i.REPEAT,[js]:i.CLAMP_TO_EDGE,[of]:i.MIRRORED_REPEAT},jn={[Pi]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[Gl]:i.NEAREST_MIPMAP_LINEAR,[os]:i.LINEAR,[Ff]:i.LINEAR_MIPMAP_NEAREST,[Ar]:i.LINEAR_MIPMAP_LINEAR},Ye={[L0]:i.NEVER,[rd]:i.ALWAYS,[D0]:i.LESS,[id]:i.LEQUAL,[N0]:i.EQUAL,[sd]:i.GEQUAL,[U0]:i.GREATER,[F0]:i.NOTEQUAL};function gn(O,C){if(C.type===Cs&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===os||C.magFilter===Ff||C.magFilter===Gl||C.magFilter===Ar||C.minFilter===os||C.minFilter===Ff||C.minFilter===Gl||C.minFilter===Ar)&&dn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Xe[C.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Xe[C.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Xe[C.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,jn[C.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,jn[C.minFilter]),C.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Ye[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Pi||C.minFilter!==Gl&&C.minFilter!==Ar||C.type===Cs&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dn(O,C){let ht=!1;O.__webglInit===void 0&&(O.__webglInit=!0,C.addEventListener("dispose",J),st(C));let $t=C.source,Bt=M.get($t);Bt===void 0&&(Bt={},M.set($t,Bt));let ue=Dt(C);if(ue!==O.__cacheKey){Bt[ue]===void 0&&(Bt[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ht=!0),Bt[ue].usedTimes++;let kt=Bt[O.__cacheKey];kt!==void 0&&(Bt[O.__cacheKey].usedTimes--,kt.usedTimes===0&&mt(C)),O.__cacheKey=ue,O.__webglTexture=Bt[ue].texture}return ht}function It(O,C,ht){return Math.floor(Math.floor(O/ht)/C)}function ge(O,C,ht,$t){let ue=O.updateRanges;if(ue.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,ht,$t,C.data);else{ue.sort((Y,Ut)=>Y.start-Ut.start);let kt=0;for(let Y=1;Y<ue.length;Y++){let Ut=ue[kt],bt=ue[Y],_e=Ut.start+Ut.count,ce=It(bt.start,C.width,4),me=It(Ut.start,C.width,4);bt.start<=_e+1&&ce===me&&It(bt.start+bt.count-1,C.width,4)===ce?Ut.count=Math.max(Ut.count,bt.start+bt.count-Ut.start):(++kt,ue[kt]=bt)}ue.length=kt+1;let Ct=e.getParameter(i.UNPACK_ROW_LENGTH),Nt=e.getParameter(i.UNPACK_SKIP_PIXELS),ie=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let Y=0,Ut=ue.length;Y<Ut;Y++){let bt=ue[Y],_e=Math.floor(bt.start/4),ce=Math.ceil(bt.count/4),me=_e%C.width,qe=Math.floor(_e/C.width),_n=ce,ee=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,me),e.pixelStorei(i.UNPACK_SKIP_ROWS,qe),e.texSubImage2D(i.TEXTURE_2D,0,me,qe,_n,ee,ht,$t,C.data)}O.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,Ct),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,ie)}}function xe(O,C,ht){let $t=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&($t=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&($t=i.TEXTURE_3D);let Bt=Dn(O,C),ue=C.source;e.bindTexture($t,O.__webglTexture,i.TEXTURE0+ht);let kt=n.get(ue);if(ue.version!==kt.__version||Bt===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let ee=Xn.getPrimaries(Xn.workingColorSpace),tn=C.colorSpace===Cr?null:Xn.getPrimaries(C.colorSpace),yn=C.colorSpace===Cr||ee===tn?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yn)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let Nt=a(C.image,!1,s.maxTextureSize);Nt=Je(C,Nt);let ie=r.convert(C.format,C.colorSpace),Y=r.convert(C.type),Ut=_(C.internalFormat,ie,Y,C.normalized,C.colorSpace,C.isVideoTexture);gn($t,C);let bt,_e=C.mipmaps,ce=C.isVideoTexture!==!0,me=kt.__version===void 0||Bt===!0,qe=ue.dataReady,_n=U(C,Nt);if(C.isDepthTexture)Ut=m(C.format===Rr,C.type),me&&(ce?e.texStorage2D(i.TEXTURE_2D,1,Ut,Nt.width,Nt.height):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,ie,Y,null));else if(C.isDataTexture)if(_e.length>0){ce&&me&&e.texStorage2D(i.TEXTURE_2D,_n,Ut,_e[0].width,_e[0].height);for(let ee=0,tn=_e.length;ee<tn;ee++)bt=_e[ee],ce?qe&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,bt.width,bt.height,ie,Y,bt.data):e.texImage2D(i.TEXTURE_2D,ee,Ut,bt.width,bt.height,0,ie,Y,bt.data);C.generateMipmaps=!1}else ce?(me&&e.texStorage2D(i.TEXTURE_2D,_n,Ut,Nt.width,Nt.height),qe&&ge(C,Nt,ie,Y)):e.texImage2D(i.TEXTURE_2D,0,Ut,Nt.width,Nt.height,0,ie,Y,Nt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){ce&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_n,Ut,_e[0].width,_e[0].height,Nt.depth);for(let ee=0,tn=_e.length;ee<tn;ee++)if(bt=_e[ee],C.format!==Gs)if(ie!==null)if(ce){if(qe)if(C.layerUpdates.size>0){let yn=ud(bt.width,bt.height,C.format,C.type);for(let jt of C.layerUpdates){let cn=bt.data.subarray(jt*yn/bt.data.BYTES_PER_ELEMENT,(jt+1)*yn/bt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,jt,bt.width,bt.height,1,ie,cn)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,bt.width,bt.height,Nt.depth,ie,bt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ee,Ut,bt.width,bt.height,Nt.depth,0,bt.data,0,0);else dn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?qe&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ee,0,0,0,bt.width,bt.height,Nt.depth,ie,Y,bt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ee,Ut,bt.width,bt.height,Nt.depth,0,ie,Y,bt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{ce&&me&&e.texStorage2D(i.TEXTURE_2D,_n,Ut,_e[0].width,_e[0].height);for(let ee=0,tn=_e.length;ee<tn;ee++)bt=_e[ee],C.format!==Gs?ie!==null?ce?qe&&e.compressedTexSubImage2D(i.TEXTURE_2D,ee,0,0,bt.width,bt.height,ie,bt.data):e.compressedTexImage2D(i.TEXTURE_2D,ee,Ut,bt.width,bt.height,0,bt.data):dn("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?qe&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,bt.width,bt.height,ie,Y,bt.data):e.texImage2D(i.TEXTURE_2D,ee,Ut,bt.width,bt.height,0,ie,Y,bt.data)}else if(C.isDataArrayTexture)if(ce){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,_n,Ut,Nt.width,Nt.height,Nt.depth),qe)if(C.layerUpdates.size>0){let ee=ud(Nt.width,Nt.height,C.format,C.type);for(let tn of C.layerUpdates){let yn=Nt.data.subarray(tn*ee/Nt.data.BYTES_PER_ELEMENT,(tn+1)*ee/Nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tn,Nt.width,Nt.height,1,ie,Y,yn)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Nt.width,Nt.height,Nt.depth,ie,Y,Nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ut,Nt.width,Nt.height,Nt.depth,0,ie,Y,Nt.data);else if(C.isData3DTexture)ce?(me&&e.texStorage3D(i.TEXTURE_3D,_n,Ut,Nt.width,Nt.height,Nt.depth),qe&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Nt.width,Nt.height,Nt.depth,ie,Y,Nt.data)):e.texImage3D(i.TEXTURE_3D,0,Ut,Nt.width,Nt.height,Nt.depth,0,ie,Y,Nt.data);else if(C.isFramebufferTexture){if(me)if(ce)e.texStorage2D(i.TEXTURE_2D,_n,Ut,Nt.width,Nt.height);else{let ee=Nt.width,tn=Nt.height;for(let yn=0;yn<_n;yn++)e.texImage2D(i.TEXTURE_2D,yn,Ut,ee,tn,0,ie,Y,null),ee>>=1,tn>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let ee=i.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),Nt.parentNode!==ee){ee.appendChild(Nt),S.add(C),ee.onpaint=tn=>{let yn=tn.changedElements;for(let jt of S)yn.includes(jt.image)&&(jt.needsUpdate=!0)},ee.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,Nt);else{let yn=i.RGBA,jt=i.RGBA,cn=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,yn,jt,cn,Nt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(_e.length>0){if(ce&&me){let ee=sn(_e[0]);e.texStorage2D(i.TEXTURE_2D,_n,Ut,ee.width,ee.height)}for(let ee=0,tn=_e.length;ee<tn;ee++)bt=_e[ee],ce?qe&&e.texSubImage2D(i.TEXTURE_2D,ee,0,0,ie,Y,bt):e.texImage2D(i.TEXTURE_2D,ee,Ut,ie,Y,bt);C.generateMipmaps=!1}else if(ce){if(me){let ee=sn(Nt);e.texStorage2D(i.TEXTURE_2D,_n,Ut,ee.width,ee.height)}qe&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ie,Y,Nt)}else e.texImage2D(i.TEXTURE_2D,0,Ut,ie,Y,Nt);D(C)&&C.mipmapsAutoUpdate===!0&&y($t),kt.__version=ue.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function he(O,C,ht){if(C.image.length!==6)return;let $t=Dn(O,C),Bt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+ht);let ue=n.get(Bt);if(Bt.version!==ue.__version||$t===!0){e.activeTexture(i.TEXTURE0+ht);let kt=Xn.getPrimaries(Xn.workingColorSpace),Ct=C.colorSpace===Cr?null:Xn.getPrimaries(C.colorSpace),Nt=C.colorSpace===Cr||kt===Ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Nt);let ie=C.isCompressedTexture||C.image[0].isCompressedTexture,Y=C.image[0]&&C.image[0].isDataTexture,Ut=[];for(let jt=0;jt<6;jt++)!ie&&!Y?Ut[jt]=a(C.image[jt],!0,s.maxCubemapSize):Ut[jt]=Y?C.image[jt].image:C.image[jt],Ut[jt]=Je(C,Ut[jt]);let bt=Ut[0],_e=r.convert(C.format,C.colorSpace),ce=r.convert(C.type),me=_(C.internalFormat,_e,ce,C.normalized,C.colorSpace),qe=C.isVideoTexture!==!0,_n=ue.__version===void 0||$t===!0,ee=Bt.dataReady,tn=U(C,bt);gn(i.TEXTURE_CUBE_MAP,C);let yn;if(C.isDepthTexture){if(me=m(C.format===Rr,C.type),_n)if(qe)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,me,bt.width,bt.height);else for(let jt=0;jt<6;jt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,me,bt.width,bt.height,0,_e,ce,null)}else if(ie){qe&&_n&&e.texStorage2D(i.TEXTURE_CUBE_MAP,tn,me,bt.width,bt.height);for(let jt=0;jt<6;jt++){yn=Ut[jt].mipmaps;for(let cn=0;cn<yn.length;cn++){let ri=yn[cn];C.format!==Gs?_e!==null?qe?ee&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn,0,0,ri.width,ri.height,_e,ri.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn,me,ri.width,ri.height,0,ri.data):dn("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qe?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn,0,0,ri.width,ri.height,_e,ce,ri.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn,me,ri.width,ri.height,0,_e,ce,ri.data)}}}else{if(yn=C.mipmaps,qe&&_n){yn.length>0&&tn++;let jt=sn(Ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,tn,me,jt.width,jt.height)}for(let jt=0;jt<6;jt++)if(Y){qe?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,Ut[jt].width,Ut[jt].height,_e,ce,Ut[jt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,me,Ut[jt].width,Ut[jt].height,0,_e,ce,Ut[jt].data);for(let cn=0;cn<yn.length;cn++){let Di=yn[cn].image[jt].image;qe?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn+1,0,0,Di.width,Di.height,_e,ce,Di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn+1,me,Di.width,Di.height,0,_e,ce,Di.data)}}else{qe?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,0,0,_e,ce,Ut[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,0,me,_e,ce,Ut[jt]);for(let cn=0;cn<yn.length;cn++){let ri=yn[cn];qe?ee&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn+1,0,0,_e,ce,ri.image[jt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+jt,cn+1,me,_e,ce,ri.image[jt])}}}D(C)&&C.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ue.__version=Bt.version,C.onUpdate&&C.onUpdate(C)}O.__version=C.version}function Jt(O,C,ht,$t,Bt,ue){let kt=r.convert(ht.format,ht.colorSpace),Ct=r.convert(ht.type),Nt=_(ht.internalFormat,kt,Ct,ht.normalized,ht.colorSpace),ie=n.get(C),Y=n.get(ht);if(Y.__renderTarget=C,!ie.__hasExternalTextures){let Ut=Math.max(1,C.width>>ue),bt=Math.max(1,C.height>>ue);Bt===i.TEXTURE_3D||Bt===i.TEXTURE_2D_ARRAY?e.texImage3D(Bt,ue,Nt,Ut,bt,C.depth,0,kt,Ct,null):e.texImage2D(Bt,ue,Nt,Ut,bt,0,kt,Ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),re(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$t,Bt,Y.__webglTexture,0,He(C)):(Bt===i.TEXTURE_2D||Bt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Bt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$t,Bt,Y.__webglTexture,ue),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ln(O,C,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,O),C.depthBuffer){let $t=C.depthTexture,Bt=$t&&$t.isDepthTexture?$t.type:null,ue=m(C.stencilBuffer,Bt),kt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;re(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(C),ue,C.width,C.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(C),ue,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,ue,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,kt,i.RENDERBUFFER,O)}else{let $t=C.textures;for(let Bt=0;Bt<$t.length;Bt++){let ue=$t[Bt],kt=r.convert(ue.format,ue.colorSpace),Ct=r.convert(ue.type),Nt=_(ue.internalFormat,kt,Ct,ue.normalized,ue.colorSpace);re(C)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(C),Nt,C.width,C.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(C),Nt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,Nt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(O,C,ht){let $t=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Bt=n.get(C.depthTexture);Bt.__renderTarget=C;let ue=$t?C.depthTexture.image[0]:C.depthTexture.image;(!Bt.__webglTexture||ue.width!==C.width||ue.height!==C.height)&&(ue.width=C.width,ue.height=C.height,C.depthTexture.needsUpdate=!0),$t?Kt(C.depthTexture,0):be(C.depthTexture,0);let kt=Bt.__webglTexture,Ct=He(C),Nt=$t?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,ie=C.depthTexture.format===Rr?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Sr)re(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Nt,kt,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ie,Nt,kt,0);else if(C.depthTexture.format===Rr)re(C)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ie,Nt,kt,0,Ct):i.framebufferTexture2D(i.FRAMEBUFFER,ie,Nt,kt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mn(O){let C=n.get(O),ht=O.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==O.depthTexture){let $t=O.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),$t){let Bt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,$t.removeEventListener("dispose",Bt)};$t.addEventListener("dispose",Bt),C.__depthDisposeCallback=Bt}C.__boundDepthTexture=$t}if(O.depthTexture&&!C.__autoAllocateDepthBuffer)if(ht)for(let $t=0;$t<6;$t++)Rt(C.__webglFramebuffer[$t],O,$t);else O.texture.mipmaps.length>0?Rt(C.__webglFramebuffer[0],O,0):Rt(C.__webglFramebuffer,O,0);else if(ht){C.__webglDepthbuffer=[];for(let $t=0;$t<6;$t++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[$t]),C.__webglDepthbuffer[$t]===void 0)C.__webglDepthbuffer[$t]=i.createRenderbuffer(),ln(C.__webglDepthbuffer[$t],O,!1);else{let Bt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer[$t];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,ue)}}else if(O.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),ln(C.__webglDepthbuffer,O,!1);else{let Bt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,Bt,i.RENDERBUFFER,ue)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bn(O,C,ht){let $t=n.get(O);C!==void 0&&Jt($t.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&Mn(O)}function Yn(O){let C=O.texture,ht=n.get(O),$t=n.get(C);O.addEventListener("dispose",ot),st(O);let Bt=O.textures,ue=O.isWebGLCubeRenderTarget===!0,kt=Bt.length>1;if(kt||($t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture()),$t.__version=C.version,o.memory.textures++),ue){ht.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(C.mipmaps.length>0){ht.__webglFramebuffer[Ct]=[];for(let Nt=0;Nt<C.mipmaps.length;Nt++)ht.__webglFramebuffer[Ct][Nt]=i.createFramebuffer()}else ht.__webglFramebuffer[Ct]=i.createFramebuffer()}else{if(C.mipmaps.length>0){ht.__webglFramebuffer=[];for(let Ct=0;Ct<C.mipmaps.length;Ct++)ht.__webglFramebuffer[Ct]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(kt)for(let Ct=0,Nt=Bt.length;Ct<Nt;Ct++){let ie=n.get(Bt[Ct]);ie.__webglTexture===void 0&&(ie.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&re(O)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let Ct=0;Ct<Bt.length;Ct++){let Nt=Bt[Ct];ht.__webglColorRenderbuffer[Ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[Ct]);let ie=r.convert(Nt.format,Nt.colorSpace),Y=r.convert(Nt.type),Ut=_(Nt.internalFormat,ie,Y,Nt.normalized,Nt.colorSpace,O.isXRRenderTarget===!0),bt=He(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,Ut,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,ht.__webglColorRenderbuffer[Ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),ln(ht.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){e.bindTexture(i.TEXTURE_CUBE_MAP,$t.__webglTexture),gn(i.TEXTURE_CUBE_MAP,C);for(let Ct=0;Ct<6;Ct++)if(C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)Jt(ht.__webglFramebuffer[Ct][Nt],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Nt);else Jt(ht.__webglFramebuffer[Ct],O,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);D(C)?y(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(kt){for(let Ct=0,Nt=Bt.length;Ct<Nt;Ct++){let ie=Bt[Ct],Y=n.get(ie),Ut=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ut=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ut,Y.__webglTexture),gn(Ut,ie),Jt(ht.__webglFramebuffer,O,ie,i.COLOR_ATTACHMENT0+Ct,Ut,0),D(ie)&&y(Ut)}e.unbindTexture()}else{let Ct=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ct=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(Ct,$t.__webglTexture),gn(Ct,C),C.mipmaps.length>0)for(let Nt=0;Nt<C.mipmaps.length;Nt++)Jt(ht.__webglFramebuffer[Nt],O,C,i.COLOR_ATTACHMENT0,Ct,Nt);else Jt(ht.__webglFramebuffer,O,C,i.COLOR_ATTACHMENT0,Ct,0);D(C)?y(Ct):C.mipmaps.length>0&&i.texParameteri(Ct,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}O.depthBuffer&&Mn(O)}function j(O){let C=O.textures;for(let ht=0,$t=C.length;ht<$t;ht++){let Bt=C[ht];if(D(Bt)&&Bt.mipmapsAutoUpdate===!0){let ue=x(O),kt=n.get(Bt).__webglTexture;e.bindTexture(ue,kt),y(ue),e.unbindTexture()}}}let ci=[];function wn(O){if(O.samples>0){if(re(O)===!1){let C=O.textures,ht=O.width,$t=O.height,Bt=i.COLOR_BUFFER_BIT,ue=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,kt=n.get(O),Ct=C.length>1;if(Ct)for(let ie=0;ie<C.length;ie++)e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),O.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let ie=0;ie<C.length;ie++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(Bt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(Bt|=i.STENCIL_BUFFER_BIT)),Ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);let Y=n.get(C[ie]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,ht,$t,0,0,ht,$t,Bt,i.NEAREST),f===!0&&(ci.length=0,ci.push(i.COLOR_ATTACHMENT0+ie),O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&ci.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ci))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Ct)for(let ie=0;ie<C.length;ie++){e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.RENDERBUFFER,kt.__webglColorRenderbuffer[ie]);let Y=n.get(C[ie]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,kt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ie,i.TEXTURE_2D,Y,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.storeMultisampledDepthBuffer===!1&&f){let C=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function He(O){return Math.min(s.maxSamples,O.samples)}function re(O){let C=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function li(O){let C=o.render.frame;g.get(O)!==C&&(g.set(O,C),O.update())}function Je(O,C){let ht=O.colorSpace,$t=O.format,Bt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||ht!==fl&&ht!==Cr&&(Xn.getTransfer(ht)===ti?($t!==Gs||Bt!==hs)&&dn("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):un("WebGLTextures: Unsupported texture color space:",ht)),C}function sn(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(h.width=O.naturalWidth||O.width,h.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(h.width=O.displayWidth,h.height=O.displayHeight):(h.width=O.width,h.height=O.height),h}this.allocateTextureUnit=Ze,this.resetTextureUnits=wt,this.getTextureUnits=Ht,this.setTextureUnits=Oe,this.setTexture2D=be,this.setTexture2DArray=Gt,this.setTexture3D=Qe,this.setTextureCube=Kt,this.rebindTextures=bn,this.setupRenderTarget=Yn,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=wn,this.setupDepthRenderbuffer=Mn,this.setupFrameBufferTexture=Jt,this.useMultisampledRTT=re,this.dispose=pt}function Iv(i,t){function e(n,s=Cr){let r,o=Xn.getTransfer(s);if(n===hs)return i.UNSIGNED_BYTE;if(n===Bf)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===td)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ku)return i.BYTE;if(n===ju)return i.SHORT;if(n===Eo)return i.UNSIGNED_SHORT;if(n===Of)return i.INT;if(n===ks)return i.UNSIGNED_INT;if(n===Cs)return i.FLOAT;if(n===Hs)return i.HALF_FLOAT;if(n===ed)return i.ALPHA;if(n===nd)return i.RGB;if(n===Gs)return i.RGBA;if(n===Sr)return i.DEPTH_COMPONENT;if(n===Rr)return i.DEPTH_STENCIL;if(n===kf)return i.RED;if(n===Hf)return i.RED_INTEGER;if(n===ta)return i.RG;if(n===Gf)return i.RG_INTEGER;if(n===Vf)return i.RGBA_INTEGER;if(n===Vl||n===Wl||n===Xl||n===Yl)if(o===ti)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vl)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vl)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Wf||n===Xf||n===Yf||n===qf)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Wf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Xf)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===qf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zf||n===Jf||n===$f||n===Kf||n===jf||n===ql||n===Qf)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zf||n===Jf)return o===ti?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===$f)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Kf)return r.COMPRESSED_R11_EAC;if(n===jf)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ql)return r.COMPRESSED_RG11_EAC;if(n===Qf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===fh||n===hh||n===uh||n===dh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===th)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===eh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ih)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===rh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ah)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===oh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===lh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ch)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===hh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===uh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===dh)return o===ti?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ph||n===mh||n===gh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ph)return o===ti?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xh||n===_h||n===Zl||n===yh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_h)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===va?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Pv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lv=`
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

}`,Md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Sl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ys({vertexShader:Pv,fragmentShader:Lv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Un(new rr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bd=class extends tr{constructor(t,e){super();let n=this,s=null,r=1,o=null,c="local-floor",f=1,h=null,g=null,S=null,b=null,M=null,T=null,P=typeof XRWebGLBinding<"u",w=new Md,E={},a=e.getContextAttributes(),D=null,y=null,x=[],_=[],m=new Yt,U=null,st=null,X=new Ji;X.viewport=new gi;let J=new Ji;J.viewport=new gi;let ot=[X,J],St=new Lf,$=null,pt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Dt){let be=x[Dt];return be===void 0&&(be=new lo,x[Dt]=be),be.getTargetRaySpace()},this.getControllerGrip=function(Dt){let be=x[Dt];return be===void 0&&(be=new lo,x[Dt]=be),be.getGripSpace()},this.getHand=function(Dt){let be=x[Dt];return be===void 0&&(be=new lo,x[Dt]=be),be.getHandSpace()};function Tt(Dt){let be=_.indexOf(Dt.inputSource);if(be===-1)return;let Gt=x[be];Gt!==void 0&&(Gt.update(Dt.inputSource,Dt.frame,h||o),Gt.dispatchEvent({type:Dt.type,data:Dt.inputSource}))}function mt(){s.removeEventListener("select",Tt),s.removeEventListener("selectstart",Tt),s.removeEventListener("selectend",Tt),s.removeEventListener("squeeze",Tt),s.removeEventListener("squeezestart",Tt),s.removeEventListener("squeezeend",Tt),s.removeEventListener("end",mt),s.removeEventListener("inputsourceschange",Qt);for(let Dt=0;Dt<x.length;Dt++){let be=_[Dt];be!==null&&(_[Dt]=null,x[Dt].disconnect(be))}$=null,pt=null,w.reset();for(let Dt in E)delete E[Dt];if(t.setRenderTarget(D),M=null,b=null,S=null,s=null,y=null,Ze.stop(),n.isPresenting=!1,t.setPixelRatio(U),t.setSize(m.width,m.height,!1),st!==null){let Dt=st.camera;Dt.fov=st.fov,Dt.zoom=st.zoom,Dt.updateProjectionMatrix(),st=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Dt){r=Dt,n.isPresenting===!0&&dn("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Dt){c=Dt,n.isPresenting===!0&&dn("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(Dt){h=Dt},this.getBaseLayer=function(){return b!==null?b:M},this.getBinding=function(){return S===null&&P&&(S=new XRWebGLBinding(s,e)),S},this.getFrame=function(){return T},this.getSession=function(){return s},this.setSession=async function(Dt){if(s=Dt,s!==null){if(D=t.getRenderTarget(),s.addEventListener("select",Tt),s.addEventListener("selectstart",Tt),s.addEventListener("selectend",Tt),s.addEventListener("squeeze",Tt),s.addEventListener("squeezestart",Tt),s.addEventListener("squeezeend",Tt),s.addEventListener("end",mt),s.addEventListener("inputsourceschange",Qt),a.xrCompatible!==!0&&await e.makeXRCompatible(),U=t.getPixelRatio(),t.getSize(m),P&&"createProjectionLayer"in XRWebGLBinding.prototype){let Gt=null,Qe=null,Kt=null;a.depth&&(Kt=a.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Gt=a.stencil?Rr:Sr,Qe=a.stencil?va:ks);let Xe={colorFormat:e.RGBA8,depthFormat:Kt,scaleFactor:r};S=this.getBinding(),b=S.createProjectionLayer(Xe),s.updateRenderState({layers:[b]}),t.setPixelRatio(1),t.setSize(b.textureWidth,b.textureHeight,!1),y=new ns(b.textureWidth,b.textureHeight,{format:Gs,type:hs,depthTexture:new wr(b.textureWidth,b.textureHeight,Qe,void 0,void 0,void 0,void 0,void 0,void 0,Gt),stencilBuffer:a.stencil,colorSpace:t.outputColorSpace,samples:a.antialias?4:0,resolveDepthBuffer:b.ignoreDepthValues===!1,resolveStencilBuffer:b.ignoreDepthValues===!1,storeMultisampledDepthBuffer:b.ignoreDepthValues===!1,storeMultisampledStencilBuffer:b.ignoreDepthValues===!1})}else{let Gt={antialias:a.antialias,alpha:!0,depth:a.depth,stencil:a.stencil,framebufferScaleFactor:r};M=new XRWebGLLayer(s,e,Gt),s.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),y=new ns(M.framebufferWidth,M.framebufferHeight,{format:Gs,type:hs,colorSpace:t.outputColorSpace,stencilBuffer:a.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(f),h=null,o=await s.requestReferenceSpace(c),Ze.setContext(s),Ze.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function Qt(Dt){for(let be=0;be<Dt.removed.length;be++){let Gt=Dt.removed[be],Qe=_.indexOf(Gt);Qe>=0&&(_[Qe]=null,x[Qe].disconnect(Gt))}for(let be=0;be<Dt.added.length;be++){let Gt=Dt.added[be],Qe=_.indexOf(Gt);if(Qe===-1){for(let Xe=0;Xe<x.length;Xe++)if(Xe>=_.length){_.push(Gt),Qe=Xe;break}else if(_[Xe]===null){_[Xe]=Gt,Qe=Xe;break}if(Qe===-1)break}let Kt=x[Qe];Kt&&Kt.connect(Gt)}}function Et(Dt,be){be===null?Dt.matrixWorld.copy(Dt.matrix):Dt.matrixWorld.multiplyMatrices(be.matrixWorld,Dt.matrix),Dt.matrixWorldInverse.copy(Dt.matrixWorld).invert()}this.updateCamera=function(Dt){if(s===null)return;let be=Dt.near,Gt=Dt.far;w.texture!==null&&(w.depthNear>0&&(be=w.depthNear),w.depthFar>0&&(Gt=w.depthFar)),St.near=J.near=X.near=be,St.far=J.far=X.far=Gt,($!==St.near||pt!==St.far)&&(s.updateRenderState({depthNear:St.near,depthFar:St.far}),$=St.near,pt=St.far),St.layers.mask=Dt.layers.mask|6,X.layers.mask=St.layers.mask&-5,J.layers.mask=St.layers.mask&-3;let Qe=Dt.parent,Kt=St.cameras;Et(St,Qe);for(let Xe=0;Xe<Kt.length;Xe++)Et(Kt[Xe],Qe);St.projectionMatrix.copy(X.projectionMatrix),St.projectionMatrixInverse.copy(X.projectionMatrixInverse),st===null&&Dt.isPerspectiveCamera&&(st={camera:Dt,fov:Dt.fov,zoom:Dt.zoom}),wt(Dt,St,Qe)};function wt(Dt,be,Gt){Gt===null?Dt.matrix.copy(be.matrixWorld):(Dt.matrix.copy(Gt.matrixWorld),Dt.matrix.invert(),Dt.matrix.multiply(be.matrixWorld)),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.updateMatrixWorld(!0),Dt.projectionMatrix.copy(be.projectionMatrix),Dt.projectionMatrixInverse.copy(be.projectionMatrixInverse),Dt.isPerspectiveCamera&&(Dt.fov=cf*2*Math.atan(1/Dt.projectionMatrix.elements[5]),Dt.zoom=1)}this.getCamera=function(){return St},this.getFoveation=function(){if(!(b===null&&M===null))return f},this.setFoveation=function(Dt){f=Dt,b!==null&&(b.fixedFoveation=Dt),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=Dt)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(St)},this.getCameraTexture=function(Dt){return E[Dt]};let Ht=null;function Oe(Dt,be){if(g=be.getViewerPose(h||o),T=be,g!==null){let Gt=g.views;M!==null&&(t.setRenderTargetFramebuffer(y,M.framebuffer),t.setRenderTarget(y));let Qe=!1;Gt.length!==St.cameras.length&&(St.cameras.length=0,Qe=!0);for(let Ye=0;Ye<Gt.length;Ye++){let gn=Gt[Ye],Dn=null;if(M!==null)Dn=M.getViewport(gn);else{let ge=S.getViewSubImage(b,gn);Dn=ge.viewport,Ye===0&&(t.setRenderTargetTextures(y,ge.colorTexture,ge.depthStencilTexture),t.setRenderTarget(y))}let It=ot[Ye];It===void 0&&(It=new Ji,It.layers.enable(Ye),It.viewport=new gi,ot[Ye]=It),It.matrix.fromArray(gn.transform.matrix),It.matrix.decompose(It.position,It.quaternion,It.scale),It.projectionMatrix.fromArray(gn.projectionMatrix),It.projectionMatrixInverse.copy(It.projectionMatrix).invert(),It.viewport.set(Dn.x,Dn.y,Dn.width,Dn.height),Ye===0&&(St.matrix.copy(It.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale)),Qe===!0&&St.cameras.push(It)}let Kt=s.enabledFeatures;if(Kt&&Kt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&P){S=n.getBinding();let Ye=S.getDepthInformation(Gt[0]);Ye&&Ye.isValid&&Ye.texture&&w.init(Ye,s.renderState)}if(Kt&&Kt.includes("camera-access")&&P){t.state.unbindTexture(),S=n.getBinding();for(let Ye=0;Ye<Gt.length;Ye++){let gn=Gt[Ye].camera;if(gn){let Dn=E[gn];Dn||(Dn=new Sl,E[gn]=Dn);let It=S.getCameraImage(gn);Dn.sourceTexture=It}}}}for(let Gt=0;Gt<x.length;Gt++){let Qe=_[Gt],Kt=x[Gt];Qe!==null&&Kt!==void 0&&Kt.update(Qe,be,h||o)}Ht&&Ht(Dt,be),be.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:be}),T=null}let Ze=new vm;Ze.setAnimationLoop(Oe),this.setAnimationLoop=function(Dt){Ht=Dt},this.dispose=function(){}}},Dv=new Jn,Im=new xn;Im.set(-1,0,0,0,1,0,0,0,1);function Nv(i,t){function e(w,E){w.matrixAutoUpdate===!0&&w.updateMatrix(),E.value.copy(w.matrix)}function n(w,E){E.color.getRGB(w.fogColor.value,cd(i)),E.isFog?(w.fogNear.value=E.near,w.fogFar.value=E.far):E.isFogExp2&&(w.fogDensity.value=E.density)}function s(w,E,a,D,y){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?r(w,E):E.isMeshLambertMaterial?(r(w,E),E.envMap&&(w.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(r(w,E),S(w,E)):E.isMeshPhongMaterial?(r(w,E),g(w,E),E.envMap&&(w.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(r(w,E),b(w,E),E.isMeshPhysicalMaterial&&M(w,E,y)):E.isMeshMatcapMaterial?(r(w,E),T(w,E)):E.isMeshDepthMaterial?r(w,E):E.isMeshDistanceMaterial?(r(w,E),P(w,E)):E.isMeshNormalMaterial?r(w,E):E.isLineBasicMaterial?(o(w,E),E.isLineDashedMaterial&&c(w,E)):E.isPointsMaterial?f(w,E,a,D):E.isSpriteMaterial?h(w,E):E.isShadowMaterial?(w.color.value.copy(E.color),w.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function r(w,E){w.opacity.value=E.opacity,E.color&&w.diffuse.value.copy(E.color),E.emissive&&w.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(w.map.value=E.map,e(E.map,w.mapTransform)),E.alphaMap&&(w.alphaMap.value=E.alphaMap,e(E.alphaMap,w.alphaMapTransform)),E.bumpMap&&(w.bumpMap.value=E.bumpMap,e(E.bumpMap,w.bumpMapTransform),w.bumpScale.value=E.bumpScale,E.side===$i&&(w.bumpScale.value*=-1)),E.normalMap&&(w.normalMap.value=E.normalMap,e(E.normalMap,w.normalMapTransform),w.normalScale.value.copy(E.normalScale),E.side===$i&&w.normalScale.value.negate()),E.displacementMap&&(w.displacementMap.value=E.displacementMap,e(E.displacementMap,w.displacementMapTransform),w.displacementScale.value=E.displacementScale,w.displacementBias.value=E.displacementBias),E.emissiveMap&&(w.emissiveMap.value=E.emissiveMap,e(E.emissiveMap,w.emissiveMapTransform)),E.specularMap&&(w.specularMap.value=E.specularMap,e(E.specularMap,w.specularMapTransform)),E.alphaTest>0&&(w.alphaTest.value=E.alphaTest);let a=t.get(E),D=a.envMap,y=a.envMapRotation;D&&(w.envMap.value=D,w.envMapRotation.value.setFromMatrix4(Dv.makeRotationFromEuler(y)).transpose(),D.isCubeTexture&&D.isRenderTargetTexture===!1&&w.envMapRotation.value.premultiply(Im),w.reflectivity.value=E.reflectivity,w.ior.value=E.ior,w.refractionRatio.value=E.refractionRatio),E.lightMap&&(w.lightMap.value=E.lightMap,w.lightMapIntensity.value=E.lightMapIntensity,e(E.lightMap,w.lightMapTransform)),E.aoMap&&(w.aoMap.value=E.aoMap,w.aoMapIntensity.value=E.aoMapIntensity,e(E.aoMap,w.aoMapTransform))}function o(w,E){w.diffuse.value.copy(E.color),w.opacity.value=E.opacity,E.map&&(w.map.value=E.map,e(E.map,w.mapTransform))}function c(w,E){w.dashSize.value=E.dashSize,w.totalSize.value=E.dashSize+E.gapSize,w.scale.value=E.scale}function f(w,E,a,D){w.diffuse.value.copy(E.color),w.opacity.value=E.opacity,w.size.value=E.size*a,w.scale.value=D*.5,E.map&&(w.map.value=E.map,e(E.map,w.uvTransform)),E.alphaMap&&(w.alphaMap.value=E.alphaMap,e(E.alphaMap,w.alphaMapTransform)),E.alphaTest>0&&(w.alphaTest.value=E.alphaTest)}function h(w,E){w.diffuse.value.copy(E.color),w.opacity.value=E.opacity,w.rotation.value=E.rotation,E.map&&(w.map.value=E.map,e(E.map,w.mapTransform)),E.alphaMap&&(w.alphaMap.value=E.alphaMap,e(E.alphaMap,w.alphaMapTransform)),E.alphaTest>0&&(w.alphaTest.value=E.alphaTest)}function g(w,E){w.specular.value.copy(E.specular),w.shininess.value=Math.max(E.shininess,1e-4)}function S(w,E){E.gradientMap&&(w.gradientMap.value=E.gradientMap)}function b(w,E){w.metalness.value=E.metalness,E.metalnessMap&&(w.metalnessMap.value=E.metalnessMap,e(E.metalnessMap,w.metalnessMapTransform)),w.roughness.value=E.roughness,E.roughnessMap&&(w.roughnessMap.value=E.roughnessMap,e(E.roughnessMap,w.roughnessMapTransform)),E.envMap&&(w.envMapIntensity.value=E.envMapIntensity)}function M(w,E,a){w.ior.value=E.ior,E.diffuseRoughness>0&&(w.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(w.diffuseRoughnessMap.value=E.diffuseRoughnessMap,e(E.diffuseRoughnessMap,w.diffuseRoughnessMapTransform))),E.sheen>0&&(w.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),w.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(w.sheenColorMap.value=E.sheenColorMap,e(E.sheenColorMap,w.sheenColorMapTransform)),E.sheenRoughnessMap&&(w.sheenRoughnessMap.value=E.sheenRoughnessMap,e(E.sheenRoughnessMap,w.sheenRoughnessMapTransform))),E.clearcoat>0&&(w.clearcoat.value=E.clearcoat,w.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(w.clearcoatMap.value=E.clearcoatMap,e(E.clearcoatMap,w.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(w.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,e(E.clearcoatRoughnessMap,w.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(w.clearcoatNormalMap.value=E.clearcoatNormalMap,e(E.clearcoatNormalMap,w.clearcoatNormalMapTransform),w.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===$i&&w.clearcoatNormalScale.value.negate())),E.dispersion>0&&(w.dispersion.value=E.dispersion),E.retroreflectivity>0&&(w.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(w.iridescence.value=E.iridescence,w.iridescenceIOR.value=E.iridescenceIOR,w.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,w.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(w.iridescenceMap.value=E.iridescenceMap,e(E.iridescenceMap,w.iridescenceMapTransform)),E.iridescenceThicknessMap&&(w.iridescenceThicknessMap.value=E.iridescenceThicknessMap,e(E.iridescenceThicknessMap,w.iridescenceThicknessMapTransform))),E.transmission>0&&(w.transmission.value=E.transmission,w.transmissionSamplerMap.value=a.texture,w.transmissionSamplerSize.value.set(a.width,a.height),E.transmissionMap&&(w.transmissionMap.value=E.transmissionMap,e(E.transmissionMap,w.transmissionMapTransform)),w.thickness.value=E.thickness,E.thicknessMap&&(w.thicknessMap.value=E.thicknessMap,e(E.thicknessMap,w.thicknessMapTransform)),w.attenuationDistance.value=E.attenuationDistance,w.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(w.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(w.anisotropyMap.value=E.anisotropyMap,e(E.anisotropyMap,w.anisotropyMapTransform))),w.specularIntensity.value=E.specularIntensity,w.specularColor.value.copy(E.specularColor),E.specularColorMap&&(w.specularColorMap.value=E.specularColorMap,e(E.specularColorMap,w.specularColorMapTransform)),E.specularIntensityMap&&(w.specularIntensityMap.value=E.specularIntensityMap,e(E.specularIntensityMap,w.specularIntensityMapTransform))}function T(w,E){E.matcap&&(w.matcap.value=E.matcap)}function P(w,E){let a=t.get(E).light;w.referencePosition.value.setFromMatrixPosition(a.matrixWorld),w.nearDistance.value=a.shadow.camera.near,w.farDistance.value=a.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Uv(i,t,e,n){let s={},r={};function o(a,D){let y=D.program;n.uniformBlockBinding(a,y,s[a.id])}function c(a,D){let y=s[a.id];y===void 0&&(T(a),y=f(a),s[a.id]=y,a.addEventListener("dispose",w));let x=D.program;n.updateUBOMapping(a,x);let _=t.render.frame;r[a.id]!==_&&(h(a),r[a.id]=_)}function f(a){let D=i.createBuffer(),y=a.__size,x=a.usage;return i.bindBuffer(i.UNIFORM_BUFFER,D),i.bufferData(i.UNIFORM_BUFFER,y,x),i.bindBuffer(i.UNIFORM_BUFFER,null),D}function h(a){let D=s[a.id],y=a.uniforms,x=a.__cache;i.bindBuffer(i.UNIFORM_BUFFER,D);for(let _=0,m=y.length;_<m;_++){let U=y[_];if(Array.isArray(U))for(let st=0,X=U.length;st<X;st++)g(U[st],_,st,x);else g(U,_,0,x)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function g(a,D,y,x){if(b(a,D,y,x)===!0){let _=a.__offset,m=a.value;if(Array.isArray(m)){let U=0;for(let st=0;st<m.length;st++){let X=m[st],J=P(X,!0);S(X,a.__data,U),U+=J.storage/Float32Array.BYTES_PER_ELEMENT}}else S(m,a.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,_,a.__data)}}function S(a,D,y){typeof a=="number"||typeof a=="boolean"?D[y]=a:a.isMatrix3?(D[y]=a.elements[0],D[y+1]=a.elements[1],D[y+2]=a.elements[2],D[y+3]=0,D[y+4]=a.elements[3],D[y+5]=a.elements[4],D[y+6]=a.elements[5],D[y+7]=0,D[y+8]=a.elements[6],D[y+9]=a.elements[7],D[y+10]=a.elements[8],D[y+11]=0):ArrayBuffer.isView(a)?D.set(a.subarray(0,D.length-y),y):a.toArray(D,y)}function b(a,D,y,x){let _=a.value,m=D+"_"+y;if(Array.isArray(_)){x[m]===void 0&&(x[m]=[]);let U=x[m],st=!1;for(let X=0;X<_.length;X++)M(_[X],U,X)===!0&&(st=!0);return st}return M(_,x,m)}function M(a,D,y){if(D[y]===void 0)return typeof a=="number"||typeof a=="boolean"?D[y]=a:ArrayBuffer.isView(a)?D[y]=a.slice():D[y]=a.clone(),!0;{let x=D[y];if(typeof a=="number"||typeof a=="boolean"){if(x!==a)return D[y]=a,!0}else{if(ArrayBuffer.isView(a))return!0;if(x.equals(a)===!1)return x.copy(a),!0}}return!1}function T(a){let D=a.uniforms,y=0,x=16;for(let m=0,U=D.length;m<U;m++){let st=Array.isArray(D[m])?D[m]:[D[m]];for(let X=0,J=st.length;X<J;X++){let ot=st[X],St=Array.isArray(ot.value)?ot.value:[ot.value],$=Array.isArray(D[m])||Array.isArray(ot.value),pt=y;for(let mt=0,Qt=St.length;mt<Qt;mt++){let Et=St[mt],wt=P(Et,$),Ht=y%x,Oe=Ht%wt.boundary,Ze=Ht+Oe;y+=Oe,Ze!==0&&x-Ze<wt.storage&&(y+=x-Ze),mt===0&&(pt=y),y+=wt.storage}let Tt=ot.type==="int"?Int32Array:ot.type==="uint"?Uint32Array:Float32Array;ot.__data=new Tt((y-pt)/Float32Array.BYTES_PER_ELEMENT),ot.__offset=pt}}let _=y%x;return _>0&&(y+=x-_),a.__size=y,a.__cache={},this}function P(a,D){let y={boundary:0,storage:0};return typeof a=="number"||typeof a=="boolean"?(y.boundary=4,y.storage=4):a.isVector2?(y.boundary=8,y.storage=8):a.isVector3||a.isColor?(y.boundary=16,y.storage=12):a.isVector4?(y.boundary=16,y.storage=16):a.isMatrix3?(y.boundary=16,y.storage=48):a.isMatrix4?(y.boundary=16,y.storage=64):a.isTexture?dn("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(a)?(y.boundary=16,y.storage=a.byteLength):dn("WebGLRenderer: Unsupported uniform value type.",a),D===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function w(a){let D=a.target;D.removeEventListener("dispose",w),i.deleteBuffer(s[D.id]),delete s[D.id],delete r[D.id]}function E(){for(let a in s)i.deleteBuffer(s[a]);s={},r={}}return{bind:o,update:c,dispose:E}}var Fv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),or=null;function Ov(){return or===null&&(or=new vl(Fv,16,16,ta,Hs),or.name="DFG_LUT",or.minFilter=os,or.magFilter=os,or.wrapS=js,or.wrapT=js,or.generateMipmaps=!1,or.needsUpdate=!0),or}var Sh=class{constructor(t={}){let{canvas:e=O0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:c=!1,premultipliedAlpha:f=!0,preserveDrawingBuffer:h=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:S=!1,reversedDepthBuffer:b=!1,outputBufferType:M=hs}=t;this.isWebGLRenderer=!0;let T;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=n.getContextAttributes().alpha}else T=o;let P=M,w=new Set([Vf,Gf,Hf]),E=new Set([hs,ks,Eo,va,Bf,zf]),a=new Uint32Array(4),D=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},x=null,_=null,m=[],U=[],st=null;this.domElement=e,this.debug={checkShaderErrors:!1,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ar,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let X=this,J=!1,ot=null,St=null,$=null,pt=null;this._outputColorSpace=Bi;let Tt=0,mt=0,Qt=null,Et=-1,wt=null,Ht=new gi,Oe=new gi,Ze=null,Dt=new je(0),be=0,Gt=e.width,Qe=e.height,Kt=1,Xe=null,jn=null,Ye=new gi(0,0,Gt,Qe),gn=new gi(0,0,Gt,Qe),Dn=!1,It=new Zr,ge=new df,xe=!1,he=!1,Jt=new Jn,ln=new Q,Rt=new gi,Mn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bn=!1;function Yn(){return Qt===null?Kt:1}let j=n;function ci(L,tt){return e.getContext(L,tt)}let wn,He,re,li,Je,sn,O,C,ht,$t,Bt,ue,kt,Ct,Nt,ie,Y,Ut,bt,_e,ce,me,qe;try{let L={alpha:!0,depth:s,stencil:r,antialias:c,premultipliedAlpha:f,preserveDrawingBuffer:h,powerPreference:g,failIfMajorPerformanceCaveat:S};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",tn,!1),e.addEventListener("webglcontextrestored",yn,!1),e.addEventListener("webglcontextcreationerror",jt,!1),j===null){let tt="webgl2";if(j=ci(tt,L),j===null)throw ci(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_n()}catch(L){throw e.removeEventListener("webglcontextlost",tn,!1),e.removeEventListener("webglcontextrestored",yn,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),un("WebGLRenderer: "+L.message),L}function _n(){wn=new Z_(j),wn.init(),ce=new Iv(j,wn),He=new O_(j,wn,t,ce),re=new Rv(j,wn),He.reversedDepthBuffer&&b&&re.buffers.depth.setReversed(!0),St=j.createFramebuffer(),$=j.createFramebuffer(),pt=j.createFramebuffer(),li=new K_(j),Je=new pv,sn=new Cv(j,wn,re,Je,He,ce,li),O=new q_(X),C=new Qg(j),me=new U_(j,C),ht=new J_(j,C,li,me),$t=new Q_(j,ht,C,me,li),Ut=new j_(j,He,sn),Nt=new B_(Je),Bt=new dv(X,O,wn,He,me,Nt),ue=new Nv(X,Je),kt=new gv,Ct=new bv(wn),Y=new N_(X,O,re,$t,T,f),ie=new Av(X,$t,He),qe=new Uv(j,li,He,re),bt=new F_(j,wn,li),_e=new $_(j,wn,li),li.programs=Bt.programs,X.capabilities=He,X.extensions=wn,X.properties=Je,X.renderLists=kt,X.shadowMap=ie,X.state=re,X.info=li}P!==hs&&(st=new ey(P,e.width,e.height,c,s,r));let ee=new bd(X,j);this.xr=ee,this.getContext=function(){return j},this.getContextAttributes=function(){return j.getContextAttributes()},this.forceContextLoss=function(){let L=wn.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=wn.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return Kt},this.setPixelRatio=function(L){L!==void 0&&(Kt=L,this.setSize(Gt,Qe,!1))},this.getSize=function(L){return L.set(Gt,Qe)},this.setSize=function(L,tt,gt=!0){if(ee.isPresenting){dn("WebGLRenderer: Can't change size while VR device is presenting.");return}Gt=L,Qe=tt,e.width=Math.floor(L*Kt),e.height=Math.floor(tt*Kt),gt===!0&&(e.style.width=L+"px",e.style.height=tt+"px"),st!==null&&st.setSize(e.width,e.height),this.setViewport(0,0,L,tt)},this.getDrawingBufferSize=function(L){return L.set(Gt*Kt,Qe*Kt).floor()},this.setDrawingBufferSize=function(L,tt,gt){Gt=L,Qe=tt,Kt=gt,e.width=Math.floor(L*gt),e.height=Math.floor(tt*gt),this.setViewport(0,0,L,tt)},this.setEffects=function(L){if(P===hs){un("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(L){for(let tt=0;tt<L.length;tt++)if(L[tt].isOutputPass===!0){dn("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}st.setEffects(L||[])},this.getCurrentViewport=function(L){return L.copy(Ht)},this.getViewport=function(L){return L.copy(Ye)},this.setViewport=function(L,tt,gt,ut){L.isVector4?Ye.set(L.x,L.y,L.z,L.w):Ye.set(L,tt,gt,ut),re.viewport(Ht.copy(Ye).multiplyScalar(Yn()).round())},this.getScissor=function(L){return L.copy(gn)},this.setScissor=function(L,tt,gt,ut){L.isVector4?gn.set(L.x,L.y,L.z,L.w):gn.set(L,tt,gt,ut),re.scissor(Oe.copy(gn).multiplyScalar(Yn()).round())},this.getScissorTest=function(){return Dn},this.setScissorTest=function(L){re.setScissorTest(Dn=L)},this.setOpaqueSort=function(L){Xe=L},this.setTransparentSort=function(L){jn=L},this.getClearColor=function(L){return L.copy(Y.getClearColor())},this.setClearColor=function(){Y.setClearColor(...arguments)},this.getClearAlpha=function(){return Y.getClearAlpha()},this.setClearAlpha=function(){Y.setClearAlpha(...arguments)},this.clear=function(L=!0,tt=!0,gt=!0){let ut=0;if(L){let ft=!1;if(Qt!==null){let ye=Qt.texture.format;ft=w.has(ye)}if(ft){let ye=Qt.texture.type,Be=E.has(ye),Me=Y.getClearColor(),Ce=Y.getClearAlpha(),Ge=Me.r,en=Me.g,Cn=Me.b;Be?(a[0]=Ge,a[1]=en,a[2]=Cn,a[3]=Ce,j.clearBufferuiv(j.COLOR,0,a)):(D[0]=Ge,D[1]=en,D[2]=Cn,D[3]=Ce,j.clearBufferiv(j.COLOR,0,D))}else ut|=j.COLOR_BUFFER_BIT}tt&&(ut|=j.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),gt&&(ut|=j.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&j.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(L){L.setRenderer(this),ot=L},this.dispose=function(){e.removeEventListener("webglcontextlost",tn,!1),e.removeEventListener("webglcontextrestored",yn,!1),e.removeEventListener("webglcontextcreationerror",jt,!1),Y.dispose(),kt.dispose(),Ct.dispose(),sn.dispose(),Je.dispose(),O.dispose(),$t.dispose(),ht.dispose(),me.dispose(),qe.dispose(),Bt.dispose(),ee.dispose(),ee.removeEventListener("sessionstart",De),ee.removeEventListener("sessionend",us),Ws.stop()};function tn(L){L.preventDefault(),dl("WebGLRenderer: Context Lost."),J=!0}function yn(){dl("WebGLRenderer: Context Restored."),J=!1;let L=li.autoReset,tt=ie.enabled,gt=ie.autoUpdate,ut=ie.needsUpdate,ft=ie.type;_n(),li.autoReset=L,ie.enabled=tt,ie.autoUpdate=gt,ie.needsUpdate=ut,ie.type=ft}function jt(L){un("WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function cn(L){let tt=L.target;tt.removeEventListener("dispose",cn),ri(tt)}function ri(L){Di(L),Je.remove(L)}function Di(L){let tt=Je.get(L).programs;tt!==void 0&&(tt.forEach(function(gt){Bt.releaseProgram(gt)}),L.isShaderMaterial&&Bt.releaseShaderCache(L))}this.renderBufferDirect=function(L,tt,gt,ut,ft,ye){tt===null&&(tt=Mn);let Be=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,Me=Sd(L,tt,gt,ut,ft);re.setMaterial(ut,Be);let Ce=gt.index,Ge=1;if(ut.wireframe===!0){if(Ce=ht.getWireframeAttribute(gt),Ce===void 0)return;Ge=2}let en=gt.drawRange,Cn=gt.attributes.position,Te=en.start*Ge,ve=(en.start+en.count)*Ge;ye!==null&&(Te=Math.max(Te,ye.start*Ge),ve=Math.min(ve,(ye.start+ye.count)*Ge)),Ce!==null?(Te=Math.max(Te,0),ve=Math.min(ve,Ce.count)):Cn!=null&&(Te=Math.max(Te,0),ve=Math.min(ve,Cn.count));let Ti=ve-Te;if(Ti<0||Ti===1/0)return;me.setup(ft,ut,Me,gt,Ce);let ii,Kn=bt;if(Ce!==null&&(ii=C.get(Ce),Kn=_e,Kn.setIndex(ii)),ft.isMesh)ut.wireframe===!0?(re.setLineWidth(ut.wireframeLinewidth*Yn()),Kn.setMode(j.LINES)):Kn.setMode(j.TRIANGLES);else if(ft.isLine){let Ni=ut.linewidth;Ni===void 0&&(Ni=1),re.setLineWidth(Ni*Yn()),ft.isLineSegments?Kn.setMode(j.LINES):ft.isLineLoop?Kn.setMode(j.LINE_LOOP):Kn.setMode(j.LINE_STRIP)}else ft.isPoints?Kn.setMode(j.POINTS):ft.isSprite&&Kn.setMode(j.TRIANGLES);if(ft.isBatchedMesh)if(wn.get("WEBGL_multi_draw"))Kn.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Ni=ft._multiDrawStarts,ze=ft._multiDrawCounts,Zi=ft._multiDrawCount,kn=Ce?C.get(Ce).bytesPerElement:1,fr=Je.get(ut).currentProgram.getUniforms();for(let xi=0;xi<Zi;xi++)fr.setValue(j,"_gl_DrawID",xi),Kn.render(Ni[xi]/kn,ze[xi])}else if(ft.isInstancedMesh)Kn.renderInstances(Te,Ti,ft.count);else if(gt.isInstancedBufferGeometry){let Ni=gt._maxInstanceCount!==void 0?gt._maxInstanceCount:1/0,ze=Math.min(gt.instanceCount,Ni);Kn.renderInstances(Te,Ti,ze)}else Kn.render(Te,Ti)};function Co(L,tt,gt,ut){ot!==null&&L.isNodeMaterial&&ot.setObject(ut,L),xe===!0&&Nt.setState(L,gt,!1),L.transparent===!0&&L.side===zi&&L.forceSinglePass===!1?(L.side=$i,L.needsUpdate=!0,Xs(L,tt,ut),L.side=Qr,L.needsUpdate=!0,Xs(L,tt,ut),L.side=zi):Xs(L,tt,ut)}this.compile=function(L,tt,gt=null){gt===null&&(gt=L),ot!==null&&ot.renderStart(L,tt,gt),_=Ct.get(gt),_.init(tt),U.push(_),gt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(_.pushLight(ft),ft.castShadow&&_.pushShadow(ft))}),L!==gt&&L.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(_.pushLight(ft),ft.castShadow&&_.pushShadow(ft))}),_.setupLights(),ot!==null&&ot.updateLights(_.state.lightsArray),he=this.localClippingEnabled,xe=Nt.init(this.clippingPlanes,he),xe===!0&&Nt.setGlobalState(this.clippingPlanes,tt),ot!==null&&ie.render(_.state.shadowsArray,gt,tt);let ut=new Set;return L.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let ye=ft.material;if(ye)if(Array.isArray(ye))for(let Be=0;Be<ye.length;Be++){let Me=ye[Be];Co(Me,gt,tt,ft),ut.add(Me)}else Co(ye,gt,tt,ft),ut.add(ye)}),_=U.pop(),ot!==null&&ot.renderEnd(),ut},this.compileAsync=function(L,tt,gt=null){let ut=this.compile(L,tt,gt);return new Promise(ft=>{function ye(){if(ut.forEach(function(Be){let Ce=Je.get(Be).currentProgram;(Ce===void 0||Ce.isReady())&&ut.delete(Be)}),ut.size===0){ft(L);return}setTimeout(ye,10)}wn.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let On=null;function Vs(L){On&&On(L)}function De(){Ws.stop()}function us(){Ws.start()}let Ws=new vm;Ws.setAnimationLoop(Vs),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(L){On=L,ee.setAnimationLoop(L),L===null?Ws.stop():Ws.start()},ee.addEventListener("sessionstart",De),ee.addEventListener("sessionend",us),this.render=function(L,tt){if(tt!==void 0&&tt.isCamera!==!0){un("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(J===!0)return;ot!==null&&ot.renderStart(L,tt);let gt=ee.enabled===!0&&ee.isPresenting===!0,ut=st!==null&&(Qt===null||gt)&&st.begin(X,Qt);if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),ee.enabled===!0&&ee.isPresenting===!0&&(st===null||st.isCompositing()===!1)&&(ee.cameraAutoUpdate===!0&&ee.updateCamera(tt),tt=ee.getCamera()),L.isScene===!0&&L.onBeforeRender(X,L,tt,Qt),_=Ct.get(L,U.length),_.init(tt),_.state.textureUnits=sn.getTextureUnits(),U.push(_),Jt.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?ge.setFromArrayCamera(tt):It.setFromProjectionMatrix(Jt,ws,tt.reversedDepth),he=this.localClippingEnabled,xe=Nt.init(this.clippingPlanes,he),x=kt.get(L,m.length),x.init(),m.push(x),this.info.render.frame++,ee.enabled===!0&&ee.isPresenting===!0){let Be=X.xr.getDepthSensingMesh();Be!==null&&Ea(Be,tt,-1/0,X.sortObjects)}Ea(L,tt,0,X.sortObjects),x.finish(),ot!==null&&ot.updateLights(_.state.lightsArray),X.sortObjects===!0&&x.sort(Xe,jn),bn=ee.enabled===!1||ee.isPresenting===!1||ee.hasDepthSensing()===!1,bn&&Y.addToRenderList(x,L),this.info.autoReset===!0&&this.info.reset(),xe===!0&&Nt.beginShadows();let ft=_.state.shadowsArray;if(ie.render(ft,L,tt),xe===!0&&Nt.endShadows(),(ut&&st.hasRenderPass())===!1){let Be=x.opaque,Me=x.transmissive;if(_.setupLights(),tt.isArrayCamera){let Ce=tt.cameras;if(Me.length>0)for(let Ge=0,en=Ce.length;Ge<en;Ge++){let Cn=Ce[Ge];Sn(Be,Me,L,Cn)}bn&&Y.render(L);for(let Ge=0,en=Ce.length;Ge<en;Ge++){let Cn=Ce[Ge];wa(x,L,Cn,Cn.viewport)}}else Me.length>0&&Sn(Be,Me,L,tt),bn&&Y.render(L),wa(x,L,tt)}Qt!==null&&mt===0&&(sn.updateMultisampleRenderTarget(Qt),sn.updateRenderTargetMipmap(Qt)),ut&&st.end(X),L.isScene===!0&&L.onAfterRender(X,L,tt),me.resetDefaultState(),Et=-1,wt=null,U.pop(),U.length>0?(_=U[U.length-1],sn.setTextureUnits(_.state.textureUnits),xe===!0&&Nt.setGlobalState(X.clippingPlanes,_.state.camera)):_=null,m.pop(),m.length>0?x=m[m.length-1]:x=null,ot!==null&&ot.renderEnd()};function Ea(L,tt,gt,ut){if(L.visible===!1)return;if(L.layers.test(tt.layers)){if(L.isGroup)gt=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(tt);else if(L.isLight)_.pushLight(L),L.castShadow&&_.pushShadow(L);else if(L.isSprite){let Be=tt.isArrayCamera?ge:It;if(!L.frustumCulled||L.intersectsFrustum(Be)){ut&&Rt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Jt);let Me=$t.update(L),Ce=L.material;Ce.visible&&x.push(L,Me,Ce,gt,Rt.z,null,tt)}}else if(L.isMesh||L.isLine||L.isPoints){let Be=tt.isArrayCamera?ge:It;if(!L.frustumCulled||L.intersectsFrustum(Be)){let Me=$t.update(L),Ce=L.material;if(ut&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Rt.copy(L.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Rt.copy(Me.boundingSphere.center)),Rt.applyMatrix4(L.matrixWorld).applyMatrix4(Jt)),Array.isArray(Ce)){let Ge=Me.groups;for(let en=0,Cn=Ge.length;en<Cn;en++){let Te=Ge[en],ve=Ce[Te.materialIndex];ve&&ve.visible&&x.push(L,Me,ve,gt,Rt.z,Te,tt)}}else Ce.visible&&x.push(L,Me,Ce,gt,Rt.z,null,tt)}}}let ye=L.children;for(let Be=0,Me=ye.length;Be<Me;Be++)Ea(ye[Be],tt,gt,ut)}function wa(L,tt,gt,ut){let{opaque:ft,transmissive:ye,transparent:Be}=L;_.setupLightsView(gt),xe===!0&&Nt.setGlobalState(X.clippingPlanes,gt),ut&&re.viewport(Ht.copy(ut)),ft.length>0&&cr(ft,tt,gt),ye.length>0&&cr(ye,tt,gt),Be.length>0&&cr(Be,tt,gt),re.buffers.depth.setTest(!0),re.buffers.depth.setMask(!0),re.buffers.color.setMask(!0),re.setPolygonOffset(!1)}function Sn(L,tt,gt,ut){if((gt.isScene===!0?gt.overrideMaterial:null)!==null)return;if(_.state.transmissionRenderTarget[ut.id]===void 0){let Te=wn.has("EXT_color_buffer_half_float")||wn.has("EXT_color_buffer_float");_.state.transmissionRenderTarget[ut.id]=new ns(1,1,{generateMipmaps:!0,type:Te?Hs:hs,minFilter:Ar,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Xn.workingColorSpace})}let ye=_.state.transmissionRenderTarget[ut.id],Be=ut.viewport||Ht;ye.setSize(Be.z*X.transmissionResolutionScale,Be.w*X.transmissionResolutionScale);let Me=X.getRenderTarget(),Ce=X.getActiveCubeFace(),Ge=X.getActiveMipmapLevel();X.setRenderTarget(ye),X.getClearColor(Dt),be=X.getClearAlpha(),be<1&&X.setClearColor(16777215,.5),X.clear(),bn&&Y.render(gt);let en=X.toneMapping;X.toneMapping=ar;let Cn=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),_.setupLightsView(ut),xe===!0&&Nt.setGlobalState(X.clippingPlanes,ut),cr(L,gt,ut),sn.updateMultisampleRenderTarget(ye),sn.updateRenderTargetMipmap(ye),wn.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let ve=0,Ti=tt.length;ve<Ti;ve++){let ii=tt[ve],{object:Kn,geometry:Ni,material:ze,group:Zi}=ii;if(ze.side===zi&&Kn.layers.test(ut.layers)){let kn=ze.side;ze.side=$i,ze.needsUpdate=!0,Tn(Kn,gt,ut,Ni,ze,Zi),ze.side=kn,ze.needsUpdate=!0,Te=!0}}Te===!0&&(sn.updateMultisampleRenderTarget(ye),sn.updateRenderTargetMipmap(ye))}X.setRenderTarget(Me,Ce,Ge),X.setClearColor(Dt,be),Cn!==void 0&&(ut.viewport=Cn),X.toneMapping=en}function cr(L,tt,gt){let ut=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,ye=L.length;ft<ye;ft++){let Be=L[ft],{object:Me,geometry:Ce,group:Ge}=Be,en=Be.material;en.allowOverride===!0&&ut!==null&&(en=ut),Me.layers.test(gt.layers)&&Tn(Me,tt,gt,Ce,en,Ge)}}function Tn(L,tt,gt,ut,ft,ye){ot!==null&&ft.isNodeMaterial&&ot.setObject(L,ft),L.onBeforeRender(X,tt,gt,ut,ft,ye),L.modelViewMatrix.multiplyMatrices(gt.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),ft.onBeforeRender(X,tt,gt,ut,L,ye),ft.transparent===!0&&ft.side===zi&&ft.forceSinglePass===!1?(ft.side=$i,ft.needsUpdate=!0,X.renderBufferDirect(gt,tt,ut,ft,L,ye),ft.side=Qr,ft.needsUpdate=!0,X.renderBufferDirect(gt,tt,ut,ft,L,ye),ft.side=zi):X.renderBufferDirect(gt,tt,ut,ft,L,ye),L.onAfterRender(X,tt,gt,ut,ft,ye)}function Ir(L){let tt=0;for(let gt of L)gt.texture!==null&&tt++;return tt}function Xs(L,tt,gt){tt.isScene!==!0&&(tt=Mn);let ut=Je.get(L),ft=_.state.lights,ye=_.state.shadowsArray,Be=ft.state.version,Me=Bt.getParameters(L,ft.state,ye,tt,gt,_.state.lightProbeGridArray),Ce=Bt.getProgramCacheKey(Me),Ge=ut.programs;ut.environment=L.isMeshStandardMaterial||L.isMeshLambertMaterial||L.isMeshPhongMaterial?tt.environment:null,ut.fog=tt.fog;let en=L.isMeshStandardMaterial||L.isMeshLambertMaterial&&!L.envMap||L.isMeshPhongMaterial&&!L.envMap;ut.envMap=O.get(L.envMap||ut.environment,en),ut.envMapRotation=ut.environment!==null&&L.envMap===null?tt.environmentRotation:L.envMapRotation,Ge===void 0&&(L.addEventListener("dispose",cn),Ge=new Map,ut.programs=Ge,ut.programVariants=new Map);let Cn=Ge.get(Ce);if(Cn!==void 0){if(ut.currentProgram===Cn&&ut.lightsStateVersion===Be)return Ta(L,Me),Cn}else Me.uniforms=Bt.getUniforms(L),ot!==null&&L.isNodeMaterial&&ot.build(L,gt,Me),L.onBeforeCompile(Me,X),Cn=Bt.acquireProgram(Me,Ce),Ge.set(Ce,Cn),ut.uniforms=Me.uniforms;let Te=ut.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Te.clippingPlanes=Nt.uniform),Ta(L,Me),ut.needsLights=Ch(L),ut.lightsStateVersion=Be,ut.needsLights&&(Te.ambientLightColor.value=ft.state.ambient,Te.lightProbe.value=ft.state.probe,Te.sunLights.value=ft.state.sun,Te.sunLightShadows.value=ft.state.sunShadow,Te.directionalLights.value=ft.state.directional,Te.directionalLightShadows.value=ft.state.directionalShadow,Te.spotLights.value=ft.state.spot,Te.spotLightShadows.value=ft.state.spotShadow,Te.rectAreaLights.value=ft.state.rectArea,Te.ltc_1.value=ft.state.rectAreaLTC1,Te.ltc_2.value=ft.state.rectAreaLTC2,Te.pointLights.value=ft.state.point,Te.pointLightShadows.value=ft.state.pointShadow,Te.hemisphereLights.value=ft.state.hemi,Te.sunShadowMatrix.value=ft.state.sunShadowMatrix,Te.sunShadowCascade.value=ft.state.sunShadowCascade,Te.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,Te.spotLightMatrix.value=ft.state.spotLightMatrix,Te.spotLightMap.value=ft.state.spotLightMap,Te.pointShadowMatrix.value=ft.state.pointShadowMatrix),ut.numLightProbeGrids=Ir(_.state.lightProbeGridArray),ut.currentProgram=Cn,ut.uniformsList=null,Cn}function Rh(L,tt,gt,ut,ft){let ye=Je.get(L),Be=ye.currentProgram.id+","+ut+","+ft,Me=ye.programVariants.get(Be);return Me===void 0?(Me=Xs(L,tt,gt),ye.programVariants.set(Be,Me)):(ye.currentProgram=Me,ye.uniformsList=null,ye.outputColorSpace=ut,ye.toneMapping=ft),Me}function qi(L){if(L.uniformsList===null){let tt=L.currentProgram.getUniforms();L.uniformsList=wo.seqWithValue(tt.seq,L.uniforms)}return L.uniformsList}function Ta(L,tt){let gt=Je.get(L);gt.outputColorSpace=tt.outputColorSpace,gt.batching=tt.batching,gt.batchingColor=tt.batchingColor,gt.instancing=tt.instancing,gt.instancingColor=tt.instancingColor,gt.instancingMorph=tt.instancingMorph,gt.skinning=tt.skinning,gt.morphTargets=tt.morphTargets,gt.morphNormals=tt.morphNormals,gt.morphColors=tt.morphColors,gt.morphTargetsCount=tt.morphTargetsCount,gt.numClippingPlanes=tt.numClippingPlanes,gt.numIntersection=tt.numClipIntersection,gt.vertexAlphas=tt.vertexAlphas,gt.vertexTangents=tt.vertexTangents,gt.toneMapping=tt.toneMapping}function Sd(L,tt,gt,ut,ft){tt.isScene!==!0&&(tt=Mn),sn.resetTextureUnits();let ye=tt.fog,Be=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?tt.environment:null,Me=Qt===null?X.outputColorSpace:Qt.isXRRenderTarget===!0?Qt.texture.colorSpace:Xn.workingColorSpace,Ce=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,Ge=O.get(ut.envMap||Be,Ce),en=ut.vertexColors===!0&&!!gt.attributes.color&&gt.attributes.color.itemSize===4,Cn=!!gt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),Te=!!gt.morphAttributes.position,ve=!!gt.morphAttributes.normal,Ti=!!gt.morphAttributes.color,ii=ar;ut.toneMapped&&(Qt===null||Qt.isXRRenderTarget===!0)&&(ii=X.toneMapping);let Kn=gt.morphAttributes.position||gt.morphAttributes.normal||gt.morphAttributes.color,Ni=Kn!==void 0?Kn.length:0,ze=Je.get(ut),Zi=_.state.lights;if(xe===!0&&(he===!0||L!==wt)){let fi=L===wt&&ut.id===Et;Nt.setState(ut,L,fi)}let kn=!1,fr=!1;ut.version===ze.__version?ze.needsLights&&ze.lightsStateVersion!==Zi.state.version||ft.isBatchedMesh&&ze.batching===!1||!ft.isBatchedMesh&&ze.batching===!0||ft.isBatchedMesh&&ze.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&ze.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&ze.instancing===!1||!ft.isInstancedMesh&&ze.instancing===!0||ft.isSkinnedMesh&&ze.skinning===!1||!ft.isSkinnedMesh&&ze.skinning===!0||ft.isInstancedMesh&&ze.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&ze.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&ze.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&ze.instancingMorph===!1&&ft.morphTexture!==null||ze.envMap!==Ge||ut.fog===!0&&ze.fog!==ye||ze.numClippingPlanes!==void 0&&(ze.numClippingPlanes!==Nt.numPlanes||ze.numIntersection!==Nt.numIntersection)||ze.vertexAlphas!==en||ze.vertexTangents!==Cn||ze.morphTargets!==Te||ze.morphNormals!==ve||ze.morphColors!==Ti||ze.morphTargetsCount!==Ni||ze.numLightProbeGrids!==Ir(_.state.lightProbeGridArray)?kn=!0:(ze.outputColorSpace!==Me||ze.toneMapping!==ii)&&(fr=!0):(kn=!0,ze.__version=ut.version);let xi=ze.currentProgram;(kn===!0||fr===!0)&&(xi=fr===!0?Rh(ut,tt,ft,Me,ii):Xs(ut,tt,ft),ot&&ut.isNodeMaterial&&ot.onUpdateProgram(ut,xi,ze));let na=!1,Ys=!1,hr=!1,qn=xi.getUniforms(),Ui=ze.uniforms;if(re.useProgram(xi.program)&&(na=!0,Ys=!0,hr=!0),ut.id!==Et&&(Et=ut.id,Ys=!0),na||wt!==L){re.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),qn.setValue(j,"projectionMatrix",L.projectionMatrix),qn.setValue(j,"viewMatrix",L.matrixWorldInverse);let di=qn.map.cameraPosition;di!==void 0&&di.setValue(j,ln.setFromMatrixPosition(L.matrixWorld)),He.logarithmicDepthBuffer&&qn.setValue(j,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&qn.setValue(j,"isOrthographic",L.isOrthographicCamera===!0),wt!==L&&(wt=L,Ys=!0,hr=!0)}if(ze.needsLights&&(Zi.state.sunShadowMap.length>0&&qn.setValue(j,"sunShadowMap",Zi.state.sunShadowMap,sn),Zi.state.directionalShadowMap.length>0&&qn.setValue(j,"directionalShadowMap",Zi.state.directionalShadowMap,sn),Zi.state.spotShadowMap.length>0&&qn.setValue(j,"spotShadowMap",Zi.state.spotShadowMap,sn),Zi.state.pointShadowMap.length>0&&qn.setValue(j,"pointShadowMap",Zi.state.pointShadowMap,sn)),ft.isSkinnedMesh){qn.setOptional(j,ft,"bindMatrix"),qn.setOptional(j,ft,"bindMatrixInverse");let fi=ft.skeleton;fi&&(fi.boneTexture===null&&fi.computeBoneTexture(),qn.setValue(j,"boneTexture",fi.boneTexture,sn))}ft.isBatchedMesh&&(qn.setOptional(j,ft,"batchingTexture"),qn.setValue(j,"batchingTexture",ft._matricesTexture,sn),qn.setOptional(j,ft,"batchingIdTexture"),qn.setValue(j,"batchingIdTexture",ft._indirectTexture,sn),qn.setOptional(j,ft,"batchingColorTexture"),ft._colorsTexture!==null&&qn.setValue(j,"batchingColorTexture",ft._colorsTexture,sn));let ds=gt.morphAttributes;if((ds.position!==void 0||ds.normal!==void 0||ds.color!==void 0)&&Ut.update(ft,gt,xi),(Ys||ze.receiveShadow!==ft.receiveShadow)&&(ze.receiveShadow=ft.receiveShadow,qn.setValue(j,"receiveShadow",ft.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&tt.environment!==null&&(Ui.envMapIntensity.value=tt.environmentIntensity),Ui.dfgLUT!==void 0&&(Ui.dfgLUT.value=Ov()),Ys){if(qn.setValue(j,"toneMappingExposure",X.toneMappingExposure),ze.needsLights&&ec(Ui,hr),ye&&ut.fog===!0&&ue.refreshFogUniforms(Ui,ye),ue.refreshMaterialUniforms(Ui,ut,Kt,Qe,_.state.transmissionRenderTarget[L.id]),ze.needsLights&&ze.numLightProbeGrids>0){let fi=y,di=0;for(let Ps of _.state.lightProbeGridArray)Ps.texture!==null&&(fi.textures[di]=Ps.texture,fi.min[di]=Ps.boundingBox.min,fi.max[di]=Ps.boundingBox.max,fi.resolution[di]=Ps.resolution,di++);for(let Ps in fi)fi[Ps].length=di;Ui.probesSH.value=fi.textures,Ui.probesMin.value=fi.min,Ui.probesMax.value=fi.max,Ui.probesResolution.value=fi.resolution}wo.upload(j,qi(ze),Ui,sn)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(wo.upload(j,qi(ze),Ui,sn),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&qn.setValue(j,"center",ft.center),qn.setValue(j,"modelViewMatrix",ft.modelViewMatrix),qn.setValue(j,"normalMatrix",ft.normalMatrix),qn.setValue(j,"modelMatrix",ft.matrixWorld),ut.uniformsGroups!==void 0){let fi=ut.uniformsGroups;for(let di=0,Ps=fi.length;di<Ps;di++){let Pr=fi[di];qe.update(Pr,xi),qe.bind(Pr,xi)}}return xi}function ec(L,tt){L.ambientLightColor.needsUpdate=tt,L.lightProbe.needsUpdate=tt,L.sunLights.needsUpdate=tt,L.sunLightShadows.needsUpdate=tt,L.directionalLights.needsUpdate=tt,L.directionalLightShadows.needsUpdate=tt,L.pointLights.needsUpdate=tt,L.pointLightShadows.needsUpdate=tt,L.spotLights.needsUpdate=tt,L.spotLightShadows.needsUpdate=tt,L.rectAreaLights.needsUpdate=tt,L.hemisphereLights.needsUpdate=tt}function Ch(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return Tt},this.getActiveMipmapLevel=function(){return mt},this.getRenderTarget=function(){return Qt},this.setRenderTargetTextures=function(L,tt,gt){let ut=Je.get(L);ut.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Je.get(L.texture).__webglTexture=tt,Je.get(L.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:gt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,tt){let gt=Je.get(L);gt.__webglFramebuffer=tt,gt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(L,tt=0,gt=0){Qt=L,Tt=tt,mt=gt;let ut=null,ft=!1,ye=!1;if(L){let Me=Je.get(L);if(Me.__useDefaultFramebuffer!==void 0){re.bindFramebuffer(j.FRAMEBUFFER,Me.__webglFramebuffer),Ht.copy(L.viewport),Oe.copy(L.scissor),Ze=L.scissorTest,re.viewport(Ht),re.scissor(Oe),re.setScissorTest(Ze),Et=-1;return}else if(Me.__webglFramebuffer===void 0)sn.setupRenderTarget(L);else if(Me.__hasExternalTextures)sn.rebindTextures(L,Je.get(L.texture).__webglTexture,Je.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let en=L.depthTexture;if(Me.__boundDepthTexture!==en){if(en!==null&&Je.has(en)&&(L.width!==en.image.width||L.height!==en.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");sn.setupDepthRenderbuffer(L)}}let Ce=L.texture;(Ce.isData3DTexture||Ce.isDataArrayTexture||Ce.isCompressedArrayTexture)&&(ye=!0);let Ge=Je.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Ge[tt])?ut=Ge[tt][gt]:ut=Ge[tt],ft=!0):L.samples>0&&sn.useMultisampledRTT(L)===!1?ut=Je.get(L).__webglMultisampledFramebuffer:Array.isArray(Ge)?ut=Ge[gt]:ut=Ge,Ht.copy(L.viewport),Oe.copy(L.scissor),Ze=L.scissorTest}else Ht.copy(Ye).multiplyScalar(Kt).floor(),Oe.copy(gn).multiplyScalar(Kt).floor(),Ze=Dn;if(gt!==0&&(ut=St),re.bindFramebuffer(j.FRAMEBUFFER,ut)&&re.drawBuffers(L,ut),re.viewport(Ht),re.scissor(Oe),re.setScissorTest(Ze),ft){let Me=Je.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Me.__webglTexture,gt)}else if(ye){let Me=tt;for(let Ce=0;Ce<L.textures.length;Ce++){let Ge=Je.get(L.textures[Ce]);j.framebufferTextureLayer(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0+Ce,Ge.__webglTexture,gt,Me)}}else if(L!==null&&gt!==0){let Me=Je.get(L.texture);j.framebufferTexture2D(j.FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Me.__webglTexture,gt)}Et=-1};function nc(L){let tt=Je.get(L);return(tt.__readFormat!==L.format||tt.__readType!==L.type)&&(tt.__readFormat=L.format,tt.__readType=L.type,tt.__formatReadable=He.textureFormatReadable(L.format),tt.__typeReadable=He.textureTypeReadable(L.type)),tt}this.readRenderTargetPixels=function(L,tt,gt,ut,ft,ye,Be,Me=0){if(!(L&&L.isWebGLRenderTarget)){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ce=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Ce=Ce[Be],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){re.bindFramebuffer(j.FRAMEBUFFER,Ce);try{let Ge=L.textures[Me],en=Ge.format,Cn=Ge.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Me);let Te=nc(Ge);if(Te.__formatReadable===!1){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){un("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=L.width-ut&&gt>=0&&gt<=L.height-ft&&j.readPixels(tt,gt,ut,ft,ce.convert(en),ce.convert(Cn),ye)}finally{let Ge=Qt!==null?Je.get(Qt).__webglFramebuffer:null;re.bindFramebuffer(j.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(L,tt,gt,ut,ft,ye,Be,Me=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=Je.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Be!==void 0&&(Ce=Ce[Be],Array.isArray(Ce)&&(Ce=Ce[0])),Ce)if(tt>=0&&tt<=L.width-ut&&gt>=0&&gt<=L.height-ft){re.bindFramebuffer(j.FRAMEBUFFER,Ce);let Ge=L.textures[Me],en=Ge.format,Cn=Ge.type;L.textures.length>1&&j.readBuffer(j.COLOR_ATTACHMENT0+Me);let Te=nc(Ge);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ve=j.createBuffer();j.bindBuffer(j.PIXEL_PACK_BUFFER,ve),j.bufferData(j.PIXEL_PACK_BUFFER,ye.byteLength,j.STREAM_READ),j.readPixels(tt,gt,ut,ft,ce.convert(en),ce.convert(Cn),0),j.bindBuffer(j.PIXEL_PACK_BUFFER,null);let Ti=Qt!==null?Je.get(Qt).__webglFramebuffer:null;re.bindFramebuffer(j.FRAMEBUFFER,Ti);let ii=j.fenceSync(j.SYNC_GPU_COMMANDS_COMPLETE,0);return j.flush(),await z0(j,ii,4),j.bindBuffer(j.PIXEL_PACK_BUFFER,ve),j.getBufferSubData(j.PIXEL_PACK_BUFFER,0,ye),j.bindBuffer(j.PIXEL_PACK_BUFFER,null),j.deleteBuffer(ve),j.deleteSync(ii),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,tt=null,gt=0){let ut=Math.pow(2,-gt),ft=Math.floor(L.image.width*ut),ye=Math.floor(L.image.height*ut),Be=tt!==null?tt.x:0,Me=tt!==null?tt.y:0;sn.setTexture2D(L,0),j.copyTexSubImage2D(j.TEXTURE_2D,gt,0,0,Be,Me,ft,ye),re.unbindTexture()},this.copyTextureToTexture=function(L,tt,gt=null,ut=null,ft=0,ye=0){let Be,Me,Ce,Ge,en,Cn,Te,ve,Ti,ii=L.isCompressedTexture?L.mipmaps[ye]:L.image;if(gt!==null)Be=gt.max.x-gt.min.x,Me=gt.max.y-gt.min.y,Ce=gt.isBox3?gt.max.z-gt.min.z:1,Ge=gt.min.x,en=gt.min.y,Cn=gt.isBox3?gt.min.z:0;else{let qn=Math.pow(2,-ft);Be=Math.floor(ii.width*qn),Me=Math.floor(ii.height*qn),L.isDataArrayTexture?Ce=ii.depth:L.isData3DTexture?Ce=Math.floor(ii.depth*qn):Ce=1,Ge=0,en=0,Cn=0}ut!==null?(Te=ut.x,ve=ut.y,Ti=ut.z):(Te=0,ve=0,Ti=0);let Kn=ce.convert(tt.format),Ni=ce.convert(tt.type),ze;tt.isData3DTexture?(sn.setTexture3D(tt,0),ze=j.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(sn.setTexture2DArray(tt,0),ze=j.TEXTURE_2D_ARRAY):(sn.setTexture2D(tt,0),ze=j.TEXTURE_2D),re.activeTexture(j.TEXTURE0),re.pixelStorei(j.UNPACK_FLIP_Y_WEBGL,tt.flipY),re.pixelStorei(j.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),re.pixelStorei(j.UNPACK_ALIGNMENT,tt.unpackAlignment);let Zi=re.getParameter(j.UNPACK_ROW_LENGTH),kn=re.getParameter(j.UNPACK_IMAGE_HEIGHT),fr=re.getParameter(j.UNPACK_SKIP_PIXELS),xi=re.getParameter(j.UNPACK_SKIP_ROWS),na=re.getParameter(j.UNPACK_SKIP_IMAGES);re.pixelStorei(j.UNPACK_ROW_LENGTH,ii.width),re.pixelStorei(j.UNPACK_IMAGE_HEIGHT,ii.height),re.pixelStorei(j.UNPACK_SKIP_PIXELS,Ge),re.pixelStorei(j.UNPACK_SKIP_ROWS,en),re.pixelStorei(j.UNPACK_SKIP_IMAGES,Cn);let Ys=L.isDataArrayTexture||L.isData3DTexture,hr=tt.isDataArrayTexture||tt.isData3DTexture;if(L.isDepthTexture){let qn=Je.get(L),Ui=Je.get(tt),ds=Je.get(qn.__renderTarget),fi=Je.get(Ui.__renderTarget);re.bindFramebuffer(j.READ_FRAMEBUFFER,ds.__webglFramebuffer),re.bindFramebuffer(j.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let di=0;di<Ce;di++)Ys&&(j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Je.get(L).__webglTexture,ft,Cn+di),j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Je.get(tt).__webglTexture,ye,Ti+di)),j.blitFramebuffer(Ge,en,Ge+Be,en+Me,Te,ve,Te+Be,ve+Me,j.DEPTH_BUFFER_BIT,j.NEAREST);re.bindFramebuffer(j.READ_FRAMEBUFFER,null),re.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else if(ft!==0||L.isRenderTargetTexture||Je.has(L)){let qn=Je.get(L),Ui=Je.get(tt);re.bindFramebuffer(j.READ_FRAMEBUFFER,$),re.bindFramebuffer(j.DRAW_FRAMEBUFFER,pt);for(let ds=0;ds<Ce;ds++)Ys?j.framebufferTextureLayer(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,qn.__webglTexture,ft,Cn+ds):j.framebufferTexture2D(j.READ_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,qn.__webglTexture,ft),hr?j.framebufferTextureLayer(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,Ui.__webglTexture,ye,Ti+ds):j.framebufferTexture2D(j.DRAW_FRAMEBUFFER,j.COLOR_ATTACHMENT0,j.TEXTURE_2D,Ui.__webglTexture,ye),ft!==0?j.blitFramebuffer(Ge,en,Ge+Be,en+Me,Te,ve,Te+Be,ve+Me,j.COLOR_BUFFER_BIT,j.NEAREST):hr?j.copyTexSubImage3D(ze,ye,Te,ve,Ti+ds,Ge,en,Be,Me):j.copyTexSubImage2D(ze,ye,Te,ve,Ge,en,Be,Me);re.bindFramebuffer(j.READ_FRAMEBUFFER,null),re.bindFramebuffer(j.DRAW_FRAMEBUFFER,null)}else hr?L.isDataTexture||L.isData3DTexture?j.texSubImage3D(ze,ye,Te,ve,Ti,Be,Me,Ce,Kn,Ni,ii.data):tt.isCompressedArrayTexture?j.compressedTexSubImage3D(ze,ye,Te,ve,Ti,Be,Me,Ce,Kn,ii.data):j.texSubImage3D(ze,ye,Te,ve,Ti,Be,Me,Ce,Kn,Ni,ii):L.isDataTexture?j.texSubImage2D(j.TEXTURE_2D,ye,Te,ve,Be,Me,Kn,Ni,ii.data):L.isCompressedTexture?j.compressedTexSubImage2D(j.TEXTURE_2D,ye,Te,ve,ii.width,ii.height,Kn,ii.data):j.texSubImage2D(j.TEXTURE_2D,ye,Te,ve,Be,Me,Kn,Ni,ii);re.pixelStorei(j.UNPACK_ROW_LENGTH,Zi),re.pixelStorei(j.UNPACK_IMAGE_HEIGHT,kn),re.pixelStorei(j.UNPACK_SKIP_PIXELS,fr),re.pixelStorei(j.UNPACK_SKIP_ROWS,xi),re.pixelStorei(j.UNPACK_SKIP_IMAGES,na),ye===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&j.generateMipmap(ze),re.unbindTexture()},this.initRenderTarget=function(L){Je.get(L).__webglFramebuffer===void 0&&sn.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?sn.setTextureCube(L,0):L.isData3DTexture?sn.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?sn.setTexture2DArray(L,0):sn.setTexture2D(L,0),re.unbindTexture()},this.resetState=function(){Tt=0,mt=0,Qt=null,re.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ws}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Xn._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xn._getUnpackColorSpace()}};var tc=new Q;function Is(i,t,e,n,s,r){let o=2*Math.PI*s/4,c=Math.max(r-2*s,0),f=Math.PI/4;tc.copy(t),tc[n]=0,tc.normalize();let h=.5*o/(o+c),g=1-tc.angleTo(i)/f;return Math.sign(tc[e])===1?g*h:c/(o+c)+h+h*(1-g)}var Th=class i extends ir{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;r=Math.min(t/2,e/2,n/2,r);let $k=t+","+e+","+n+","+s+","+r,$c=$RB.get($k);if($c){super(1,1,1);this.type="RoundedBoxGeometry";this.parameters={width:t,height:e,depth:n,segments:s,radius:r};this.index=null;for(let $n of["position","normal","uv"])this.attributes[$n]=$c[$n].clone();this.groups=$c.g.map($g=>({...$g}));return}if(super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;let f=new Q,h=new Q,g=new Q(t,e,n).divideScalar(2).subScalar(r),S=this.attributes.position.array,b=this.attributes.normal.array,M=this.attributes.uv.array,T=S.length/6,P=new Q,w=.5/o;for(let E=0,a=0;E<S.length;E+=3,a+=2)switch(f.fromArray(S,E),h.copy(f),h.x-=Math.sign(h.x)*w,h.y-=Math.sign(h.y)*w,h.z-=Math.sign(h.z)*w,h.normalize(),S[E+0]=g.x*Math.sign(f.x)+h.x*r,S[E+1]=g.y*Math.sign(f.y)+h.y*r,S[E+2]=g.z*Math.sign(f.z)+h.z*r,b[E+0]=h.x,b[E+1]=h.y,b[E+2]=h.z,Math.floor(E/T)){case 0:P.set(1,0,0),M[a+0]=Is(P,h,"z","y",r,n),M[a+1]=1-Is(P,h,"y","z",r,e);break;case 1:P.set(-1,0,0),M[a+0]=1-Is(P,h,"z","y",r,n),M[a+1]=1-Is(P,h,"y","z",r,e);break;case 2:P.set(0,1,0),M[a+0]=1-Is(P,h,"x","z",r,t),M[a+1]=Is(P,h,"z","x",r,n);break;case 3:P.set(0,-1,0),M[a+0]=1-Is(P,h,"x","z",r,t),M[a+1]=1-Is(P,h,"z","x",r,n);break;case 4:P.set(0,0,1),M[a+0]=1-Is(P,h,"x","y",r,t),M[a+1]=1-Is(P,h,"y","x",r,e);break;case 5:P.set(0,0,-1),M[a+0]=Is(P,h,"x","y",r,t),M[a+1]=1-Is(P,h,"y","x",r,e);break};if($RB.size<300){let $s={g:this.groups.map($g=>({...$g}))};for(let $n of["position","normal","uv"])$s[$n]=this.attributes[$n].clone();$RB.set($k,$s)}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Ah=class extends Yr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ir;t.deleteAttribute("uv");let e=new oi({side:$i}),n=new oi,s=new zl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Un(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let o=new nr(t,n,6),c=new Li;c.position.set(-10.906,2.009,1.846),c.rotation.set(0,-.195,0),c.scale.set(2.328,7.905,4.651),c.updateMatrix(),o.setMatrixAt(0,c.matrix),c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),c.updateMatrix(),o.setMatrixAt(1,c.matrix),c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),c.updateMatrix(),o.setMatrixAt(2,c.matrix),c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),c.updateMatrix(),o.setMatrixAt(3,c.matrix),c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),c.updateMatrix(),o.setMatrixAt(4,c.matrix),c.position.set(-2.193,-.369,-5.547),c.rotation.set(0,.516,0),c.scale.set(3.875,3.487,2.986),c.updateMatrix(),o.setMatrixAt(5,c.matrix),this.add(o);let f=new Un(t,Ro(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);let h=new Un(t,Ro(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let g=new Un(t,Ro(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let S=new Un(t,Ro(43));S.position.set(-.462,8.89,14.52),S.scale.set(4.38,5.441,.088),this.add(S);let b=new Un(t,Ro(20));b.position.set(3.235,11.486,-12.541),b.scale.set(2.5,2,.1),this.add(b);let M=new Un(t,Ro(100));M.position.set(0,20,0),M.scale.set(1,.1,1),this.add(M)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Ro(i){return new Nl({color:0,emissive:16777215,emissiveIntensity:i})}function ba(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},c=i[0].morphTargetsRelative,f=new Ei;f.morphTargetsRelative=c;let h=0;for(let g=0;g<i.length;++g){let S=i[g],b=0,M=0;if(e!==(S.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let T in S.attributes){if(!n.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have compatible attributes; make sure "'+T+'" attribute exists among all geometries, or in none of them.'),null;r[T]===void 0&&(r[T]=[]),r[T].push(S.attributes[T]),b++}if(b!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of attributes."),null;if(c!==S.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let T in S.morphAttributes){if(!s.has(T))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+".  .morphAttributes must be consistent throughout all geometries."),null;if(S.morphAttributes[T].length!==i[0].morphAttributes[T].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+'. All geometries must have the same number of morph targets for the "'+T+'" morph attribute.'),null;o[T]===void 0&&(o[T]=[]),o[T].push(S.morphAttributes[T]),M++}if(M!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". Make sure all geometries have the same number of morph attributes."),null;if(t){let T;if(e)T=S.index.count;else if(S.attributes.position!==void 0)T=S.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+g+". The geometry must have either an index or a position attribute"),null;f.addGroup(h,T,g),h+=T}}if(e){let g=0,S=[];for(let b=0;b<i.length;++b){let M=i[b].index;for(let T=0;T<M.count;++T)S.push(M.getX(T)+g);g+=i[b].attributes.position.count}f.setIndex(S)}for(let g in r){let S=Pm(r[g]);if(!S)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" attribute."),null;f.setAttribute(g,S)}for(let g in o){let S=o[g][0].length;if(S!==0){f.morphAttributes=f.morphAttributes||{},f.morphAttributes[g]=[];for(let b=0;b<S;++b){let M=[];for(let P=0;P<o[g].length;++P)M.push(o[g][P][b]);let T=Pm(M);if(!T)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+g+" morphAttribute."),null;f.morphAttributes[g].push(T)}}}return f}function Pm(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let g=i[h];if(t===void 0&&(t=g.array.constructor),t!==g.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=g.itemSize),e!==g.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=g.normalized),n!==g.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=g.gpuType),s!==g.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=g.count*e}let o=new t(r),c=new Xi(o,e,n),f=0;for(let h=0;h<i.length;++h){let g=i[h];if(g.isInterleavedBufferAttribute){let S=f/e;for(let b=0,M=g.count;b<M;b++)for(let T=0;T<e;T++){let P=g.getComponent(b,T);c.setComponent(b+S,T,P)}}else o.set(g.array,f);f+=g.count*e}return s!==void 0&&(c.gpuType=s),c}var zv=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#3b9fd6;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#3b9fd6;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(72px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(18px,8vmin,90px)}@media (orientation:landscape){#fork{gap:26vw;bottom:clamp(96px,26vmin,230px)}}#fork button{width:clamp(118px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#who{position:fixed;left:50%;bottom:clamp(108px,23vmin,176px);translate:-50% 0;display:grid;gap:6px;justify-items:center;width:max-content;max-width:calc(100vw - 16px)}#who b{background:#fff;border-radius:16px;padding:6px 16px;font-size:clamp(18px,3.4vmin,28px);box-shadow:0 4px 0 #0003}#faces{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}#faces button{position:relative;width:clamp(76px,15vmin,116px);aspect-ratio:1;padding:0;border-radius:24px;background:#fff;border:5px solid #fff;box-shadow:0 6px 0 #0004}#faces canvas{width:100%;height:100%}#faces svg{position:absolute;right:-6px;bottom:-6px;width:32px;height:32px;padding:5px;border-radius:50%;background:#d8342b;color:#fff}#faces .on svg{background:#38a04e}#faces .wish{background:var(--signal);animation:h .5s infinite alternate}@media (orientation:landscape){#who{bottom:14px;max-width:calc(100vw - 2*clamp(100px,17vmin,150px) - clamp(90px,17vmin,150px))}#faces{gap:7px}#faces button{width:clamp(62px,12.500vmin,104px)}}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{z-index:3;position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#3b9fd6;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{z-index:1;position:fixed;inset:0;display:grid;place-items:center;background:#1d5d8a66;text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:206px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,#faces .wish,.hot,#tap,#flash{animation:none}}',kv=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="row"><button id="mapb" aria-label="Open the map"><canvas id="mini" width="260" height="260"></canvas><span>Map</span></button><div id="col"><div class="pill" id="found"></div><div class="pill" id="pals"></div><div class="pill" id="stars"></div></div></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div><div id="flash" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<button id="tap" hidden></button><div id="who" hidden><b id="whot"></b><div id="faces"></div></div>
<div id="bot"><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="map" hidden><div><canvas id="big"></canvas><button id="mapx">Back to the train</button></div></div>
<div id="cover"><div><h1>Explore the world</h1><p>11 lands, one winding railway. Can you find every place and every hidden friend, and take them where they want to go?</p><button id="start">Play</button></div></div>
`,Sa=null;function Hv(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+zv+"</style>"+kv;let s={host:e},r=l=>n.getElementById(l),o=(l,u,d)=>new Q(l,u,d),c=7,f=()=>(c=c*16807%2147483647)/2147483647,h=new Yr;function g(l,u,d,A){let v=document.createElement("canvas");v.width=l,v.height=u,d(v.getContext("2d"),l,u);let z=new Er(v);return z.colorSpace=Bi,z.anisotropy=4,A&&(z.wrapS=z.wrapT=io,z.repeat.set(...A)),z}let b=g(512,256,((l,u,d)=>(A,v,z)=>{A.fillStyle=l,A.fillRect(0,0,v,z);for(let k=0;k<d;k++){let H=f()*z,Z=2+f()*7,nt=f()*6;A.strokeStyle=u,A.globalAlpha=.05+f()*.17,A.lineWidth=.6+f()*2.2,A.beginPath();for(let xt=0;xt<=v;xt+=16)A.lineTo(xt,H+Math.sin(xt/v*Math.PI*2+nt)*Z);A.stroke()}A.globalAlpha=1})("#e8c08a","#8d5a28",150),[1,1]),M=new oi({vertexColors:!0,roughness:.36,metalness:0}),T=new oi({color:"#f2b632",roughness:.24,metalness:.75}),P=new Jn,w=new es,E=new Ts;function a(l,u,d=0,A=0,v=0,z=0,k=0,H=0,Z=1,nt=Z,xt=Z){let K=l.index?l.toNonIndexed():l.clone();K.applyMatrix4(P.compose(o(d,A,v),w.setFromEuler(E.set(z,k,H)),o(Z,nt,xt)));let N=new je(u),q=K.attributes.position.count,F=new Float32Array(q*3);for(let rt=0;rt<q;rt++)N.toArray(F,rt*3);K.setAttribute("color",new Xi(F,3));for(let rt in K.attributes)["position","normal","color"].includes(rt)||K.deleteAttribute(rt);return K}function D(l,u=M){let d=new Un(ba(l),u);return d.castShadow=d.receiveShadow=!0,d}let y=(l,u,d,A=.12)=>new Th(l,u,d,1,Math.min(A,l/2.1,u/2.1,d/2.1)),x=(l,u,d,A=20)=>new ni(l,u,d,Math.min(A,18)),_=(l,u=16)=>(u=Math.min(u,11),new Rs(l,u,Math.ceil(u*.7))),m=Math.PI/2,U=(l,u,d)=>{let A=new wi([[-u/2,0],[u/2,0],[u/2,.18],[0,d],[-u/2,.18]].map(z=>new Yt(...z))),v=new Yi(A,{depth:l,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return v.translate(0,0,-l/2),v.rotateY(m),v},st=(l,u,d=.24)=>[a(_(.085,10),"#1a1210",d,l,u),a(_(.085,10),"#1a1210",-d,l,u)],X=4.5,J=.5,ot=.78,St=h,$=[[-1.3,.02],[-1.3,J-.07],[-1.23,J],[-ot-.2,J],[-ot-.17,J-.16],[-ot+.17,J-.16],[-ot+.2,J],[ot-.2,J],[ot-.17,J-.16],[ot+.17,J-.16],[ot+.2,J],[1.23,J],[1.3,J-.07],[1.3,.02]],pt=[[-1.3,.02],[-1.3,J-.07],[-1.23,J],[1.23,J],[1.3,J-.07],[1.3,.02]],Tt=new oi({map:b,roughness:.5,side:zi}),mt=new oi({color:"#8a5c2c",roughness:.7,side:zi}),Qt=new oi({color:"#d9432f",roughness:.36,side:zi});function Et(l,u,d=!0){let A=[],v=[],z=[],k=u.length,H=(nt,xt)=>[nt.p.x+nt.s.x*xt[0],nt.p.y+xt[1],nt.p.z+nt.s.z*xt[0]];for(let nt=0;nt<(d?k:k-1);nt++){let xt=u[nt],K=u[(nt+1)%k],N=A.length/3;l.forEach(q=>{A.push(...H(q,xt),...H(q,K));let F=(Math.abs(q.t.x)>.7?q.p.x:q.p.z)/9;v.push(F,xt[0]*.22+xt[1]*.2,F,K[0]*.22+K[1]*.2)});for(let q=0;q<l.length-1;q++,N+=2)z.push(N,N+2,N+1,N+1,N+2,N+3)}let Z=new Ei;return Z.setAttribute("position",new Rn(A,3)),Z.setAttribute("uv",new Rn(v,2)),Z.setIndex(z),Z.computeVertexNormals(),Z}let wt=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],Ht=["red","blue","yellow","purple","orange","white","black"],Oe=(l,u,d,A=1)=>[a(x(.26*A,.34*A,1.5*A,10),"#9a6435",u,.75*A,d),a(_(1.35*A,12),l,u,2.5*A,d),a(_(.85*A,10),l,u+.75*A,2*A,d+.3*A),a(_(.8*A,10),l,u-.7*A,2.1*A,d-.2*A)],Ze=(l,u,d,A=1)=>[a(x(.07*A,.07*A,1*A,6),"#3f8a3a",u,.5*A,d),...[0,1,2,3,4].map(v=>a(_(.24*A,8),l,u+Math.cos(v*1.257)*.3*A,1.05*A,d+Math.sin(v*1.257)*.3*A,0,0,0,1,.6,1)),a(_(.2*A,8),"#ffd23f",u,1.12*A,d)],Dt=(l,u,d,A)=>[a(x(.2,.32,d,8),"#a87442",l,d/2,u,0,0,.06),...[0,1,2,3,4,5].map(v=>a(_(1,8),v%2?A:"#4da24a",l+Math.cos(v*1.047)*1.15,d-.12,u+Math.sin(v*1.047)*1.15,0,-v*1.047,-.38,1.3,.16,.42)),a(_(.3,8),"#7a4a22",l,d-.25,u)],be=(l,u,d=3.6,A=2.6)=>[a(y(d,A,3),l,0,A/2,0),a(U(d+.7,3.9,1.7),u,0,A,0),a(y(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),a(y(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),a(y(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],Gt={tree:()=>[...Oe("#5ba33f",-1.1,.4,1.15),...Oe("#6fb04a",1.6,-1,.9),...Oe("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([l,u,d])=>[a(x(.28*d,.34*d,d,8),"#9a6435",l,.5*d,u),a(new $n(1.45*d,1.9*d,14),"#2f7a3f",l,1.7*d,u),a(new $n(1.1*d,1.7*d,14),"#3a8c4a",l,2.8*d,u)]),jungle:()=>[...Dt(-1.2,.2,4.4,"#2f8a3c"),...Dt(1.5,-1,3.4,"#3b9a45"),a(_(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...Dt(0,0,4.9,"#58b04a"),a(_(.26,8),"#8a5a2c",.35,4.5,.2),a(_(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([l,u,d])=>Ze(d,l,u,1.15)),bloom:()=>[...Ze("#ff5fa2",-1,.2,2.3),...Ze("#f2902f",1.5,-.7,1.8),...Ze("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([l,u,d])=>[a(x(.35*d,.5*d,1.4*d,12),"#f6ecd8",l,.7*d,u),a(new Rs(1.15*d,16,8,0,Math.PI*2,0,m),"#d9322a",l,1.3*d,u),...[0,1,2,3].map(A=>a(_(.2*d,8),"#ffffff",l+Math.cos(A*1.57+.4)*.72*d,2.05*d,u+Math.sin(A*1.57+.4)*.72*d))]),house:()=>be("#f7e3b0","#c33a2a"),barn:()=>[...be("#c8372b","#7a4a35",4.6,3),a(y(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...be("#a9d3e8","#2f77b8"),a(y(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[a(x(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),a(new $n(2,1.9,8),"#d9432f",0,7.1,0),a(y(1.1,1.8,.3),"#2f77b8",0,.9,2),a(x(.5,.5,.4),"#f2b632",0,5.7,1.6,m)],boat:()=>[a(y(1.7,.7,3.4,.3),"#d9432f",0,.5,0),a(y(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),a(x(.08,.08,3.6,8),"#9a6435",0,2.5,.2),a(new $n(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[a(y(1.6,1.6,1.6),"#d9432f",-.9,.8,0),a(y(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),a(y(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),a(new $n(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Qe=ba([a(x(.5,.5,.26,24),"#23262b",0,0,0,0,0,m),a(x(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,m),a(x(.13,.13,.36,12),"#23262b",0,0,0,0,0,m),a(y(.33,.65,.14,.02),"#23262b"),a(y(.33,.14,.65,.02),"#23262b")]),Kt=l=>a(x(.2,.2,.3,10),"#c9ccd1",0,.62,l,m),Xe=(l,u)=>[a(y(1.8,.36,u,.12),"#23262b",0,.75,0),a(y(1.95,.3,u,.1),l,0,1.05,0),a(y(.18,.75,u,.07),l,.9,1.45,0),a(y(.18,.75,u,.07),l,-.9,1.45,0),a(y(1.95,.75,.18,.07),l,0,1.45,u/2-.09),a(y(1.95,.75,.18,.07),l,0,1.45,-u/2+.09),Kt(u/2+.05),Kt(-u/2-.05)],jn=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],Ye=(l,u=11,d=.42)=>[...Array(u)].map((A,v)=>a(_(d,8),Array.isArray(l)?l[v%l.length]:l,Math.sin(v*2.4)*.5,1.45+v%3*.17,(v/(u-1)-.5)*2.5)),gn={1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(l=>[a(x(.26,.26,2.9,14),"#9a6435",l[0],l[1],0,m),a(x(.21,.21,2.94,14),"#ecc78f",l[0],l[1],0,m)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([l,u,d,A])=>[a(y(.95,.95,.95),A,l,u,d,0,.2),a(y(1,.98,.22,.03),"#ffd23f",l,u,d,0,.2),a(_(.18,8),"#ffd23f",l+.12,u+.55,d),a(_(.18,8),"#ffd23f",l-.12,u+.55,d)]),3:()=>[0,1,2,3,4].flatMap(l=>[a(x(.025,.025,2,4),"#7a5a40",Math.sin(l*2.5)*.35,2.3,(l-2)*.5),a(_(.55,12),jn[l],Math.sin(l*2.5)*.5,3.5+l%2*.55,(l-2)*.62,0,0,0,1,1.18,1)]),4:()=>Ye("#22252b"),6:()=>[-.95,0,.95].flatMap(l=>[a(_(.42,10),"#ffd23f",0,1.6,l,0,0,0,1,.85,1.25),a(_(.3,10),"#ffd23f",0,2.12,l+.25),a(new $n(.13,.3,8),"#f2902f",0,2.08,l+.62,m),...st(2.2,l+.5,.13)]),7:()=>Ye(jn,13,.36),8:()=>Ye("#f2b632"),9:()=>[a(y(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),a(new Fn(.42,.17,8,18),"#e2382c",.1,1.88,.6,m),a(_(.35,10),"#ffd23f",-.25,1.95,-.75)]},Dn=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function It(l,u){let d=new zn,A=D(l);d.add(A),d.userData={body:A,half:u},d.wheels=[];for(let v of[u*.6,-u*.6])for(let z of[-ot,ot]){let k=new Un(Qe,M);k.castShadow=!0,k.position.set(z,.4,v),d.add(k),d.wheels.push(k)}return St.add(d),d}function ge(l){let u=l===wt[6]?"#d3203a":"#23262b",d=It([a(y(1.75,.42,4.5,.14),u,0,.75,0),a(x(.86,.86,2.7,32),l,0,1.72,.55,m),a(x(.9,.9,.5,32),"#23262b",0,1.72,1.85,m),a(x(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,m),a(y(1.8,.32,.4,.1),l,0,.72,2.25),a(y(1.85,2,1.5,.14),l,0,1.9,-1.35),a(y(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),a(y(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),a(x(.36,.26,.95,22),"#23262b",0,2.85,1.55),a(_(.13,10),"#1a1210",.27,1.88,2.17),a(_(.13,10),"#1a1210",-.27,1.88,2.17),a(new Fn(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),Kt(-2.35)],2.25),A=new Un(ba([a(new Fn(.87,.07,8,30),"#fff",0,1.72,1.55),a(new Fn(.87,.07,8,30),"#fff",0,1.72,-.3),a(new Fn(.7,.07,8,28),"#fff",0,1.72,2.12),a(_(.4),"#fff",0,2.55,.5),a(new Fn(.36,.06,8,22),"#fff",0,3.3,1.55,m)]),T);return A.castShadow=!0,d.add(A),d}let xe=()=>[0,1,2,3].flatMap(l=>[a(y(.24,4,.16,.05),"#9a6435",Math.sin(l*m)*2,Math.cos(l*m)*2,0,0,0,-l*m),a(y(1,2.9,.08,.03),l%2?"#ffffff":"#f2b632",Math.sin(l*m)*2.35+Math.cos(l*m)*.52,Math.cos(l*m)*2.35-Math.sin(l*m)*.52,.02,0,0,-l*m)]).concat(a(_(.38),"#d9432f",0,0,.15)),he=(l,u,d=16)=>new $n(l,u,d),Jt=(l,u,d=Math.PI*2)=>new Fn(l,u,10,24,d),ln=(l,u=0)=>new sr(l,u),Rt={lighthouse:()=>[a(x(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(l=>a(x(1.5-l*.14,1.64-l*.14,1.5,24),l%2?"#ffffff":"#d9322a",0,1.6+l*1.5,0)),a(x(1.35,1.35,.3,24),"#33373f",0,8.5,0),a(x(.75,.75,1.3,16),"#ffe27a",0,9.3,0),a(he(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(l=4)=>[a(x(.62,.7,l,14),"#3f9a4c",0,l/2,0),a(_(.62,12),"#3f9a4c",0,l,0),...[[1,.45],[-1,.62]].flatMap(([u,d])=>[a(x(.36,.36,1.3,10),"#3f9a4c",u*.95,l*d,0,0,0,m),a(x(.36,.36,1.6,10),"#46a854",u*1.5,l*d+.75,0),a(_(.36,10),"#46a854",u*1.5,l*d+1.55,0)]),a(_(.32,8),"#f06aa0",.1,l+.62,0)],snowman:()=>[a(_(1.5),"#ffffff",0,1.3,0),a(_(1.1),"#ffffff",0,3.2,0),a(_(.8),"#ffffff",0,4.7,0),a(he(.17,.8,10),"#f2802f",0,4.7,1.05,m),a(Jt(.78,.2),"#d9322a",0,4.02,0,m),a(y(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),a(x(.95,.95,.14,20),"#22262e",0,5.32,0),a(x(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(l=>a(_(.13,8),"#22262e",0,l,1.05)),...st(4.95,.68,.27).map(l=>l)],rocket:()=>[a(x(1.35,1.1,5,24),"#ffffff",0,3.9,0),a(he(1.35,2.4,24),"#d9322a",0,7.6,0),a(Jt(.62,.16),"#2f77b8",0,4.8,1.28),a(_(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),a(x(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(l=>a(y(.3,2.4,1.7,.1),"#2f77b8",Math.sin(l*m+.78)*1.55,1.6,Math.cos(l*m+.78)*1.55,0,l*m+.78)),a(x(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(l=1.6)=>[a(Jt(l,.38),"#8f929c",0,.12,0,m),a(x(l,l,.1,24),"#72757f",0,.08,0)],volcano:()=>[a(new ni(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),a(x(1.15,1.3,.5,12),"#e2401f",0,5.6,0),a(_(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([l,u])=>a(y(.7,u*2.4,.4,.15),"#f0561f",Math.sin(l)*(1.6+u*.55),5-u*1.2,Math.cos(l)*(1.6+u*.55),-.5*Math.cos(l),0,.5*Math.sin(l))),...[0,1,2].map(l=>a(_(.8+l*.25,10),"#d8d3d0",.3+l*.6,7.2+l*1.1,-l*.3))],dino:(l="#55b04a",u="#f2d35a")=>[a(_(1.7),l,0,2.5,0,0,0,0,.95,1,1.5),a(x(.6,1,3.2,14),l,0,4.4,2.6,.5),a(_(1.05),l,0,6.1,3.5,0,0,0,.9,.85,1.25),a(he(.8,3.6,14),l,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(d=>a(x(.52,.6,1.9,12),l,d[0],.95,d[1])),...[-2.6,-1.5,-.4,.7,1.7].map((d,A)=>a(he(.5,1.1,4),u,0,[2.9,4.1,4.45,4.4,4.7][A],d)),...[.5,-.5].flatMap(d=>[a(_(.24,10),"#ffffff",d,6.5,4.1),a(_(.14,8),"#1a1210",d*1.05,6.52,4.3)]),a(Jt(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(l="#ff5f9e",u="#ffffff",d=4)=>[a(x(.17,.17,d,10),"#ffffff",0,d/2,0),a(x(1.5,1.5,.6,30),l,0,d+1.2,0,m),a(Jt(1.02,.17),u,0,d+1.2,.25),a(Jt(.48,.17),u,0,d+1.2,.28),a(Jt(1.02,.17),u,0,d+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(l=>a(x(.34,.34,.85,14),l%2?"#ffffff":"#e02f45",0,.42+l*.85,0)),...[0,1,2,3,4].map(l=>a(x(.34,.34,.72,14),l%2?"#e02f45":"#ffffff",.85-Math.cos(l*.7+.3)*.85,4.3+Math.sin(l*.7+.3)*.95,0,0,0,-(l*.7+.3)))],cupcake:()=>[a(x(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),a(_(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),a(_(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),a(_(.62),"#ffd0e2",0,3.35,0),a(_(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((l,u)=>a(_(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][u%3],Math.sin(u*2.4)*1.35,2.35+u%3*.12,Math.cos(u*2.4)*1.35))],coral:(l="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([u,d,A,v])=>[a(x(.24,.36,A,10),l,u-v*A*.4,A/2,d,0,0,v),a(_(.42,10),l,u-v*A*.95,A,d)]).concat(a(_(.9,10),l,0,.2,0,0,0,0,1.3,.5,1)),fish:(l="#ff9b2f",u="#ffffff")=>[a(_(1),l,0,0,0,0,0,0,.55,.9,1.35),a(_(.92),u,0,0,.25,0,0,0,.6,.97,.24),a(_(.8),u,0,0,-.62,0,0,0,.56,.85,.2),a(he(.8,1.1,4),l,0,0,-1.65,m,0,0,.35,1,1),a(he(.45,.8,4),l,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(d=>[a(_(.2,8),"#ffffff",d,.22,.92),a(_(.12,8),"#1a1210",d*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(l=>[0,1,2].map(u=>a(_(.42,8),l%2?"#2f9a5a":"#49b86c",Math.sin(l*1.9)*.8+Math.sin(u*1.6+l)*.25,.6+u*1.05,Math.cos(l*1.9)*.6,0,0,Math.sin(u*2+l)*.35,.55,1.7,.4))),tower:(l,u,d=2.6)=>[a(y(d,l,d,.12),u,0,l/2,0),a(y(d*.7,.5,d*.7,.1),"#5a6070",0,l+.2,0),...[...Array(Math.floor(l/1.25)-0)].flatMap((A,v)=>[-1,0,1].flatMap(z=>[a(y(.44,.6,.08,.02),(v*3+z*5+l|0)%4?"#ffe58a":"#9fdcf3",z*d*.29,.95+v*1.2,d/2+.01),a(y(.08,.6,.44,.02),(v+z+l|0)%3?"#ffe58a":"#9fdcf3",d/2+.01,.95+v*1.2,z*d*.29)])).filter((A,v)=>!0)],lamp:()=>[a(x(.13,.2,4.2,10),"#22262e",0,2.1,0),a(_(.55,12),"#fff0b0",0,4.5,0),a(he(.6,.45,12),"#22262e",0,5.05,0)],rock:(l="#c9773f")=>[a(ln(1.5,1),l,0,.9,0,.3,.4,0,1.2,1,1),a(ln(.9,1),l,1.6,.5,.7,.9,0,0)],mesa:()=>[a(x(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),a(x(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),a(x(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>Gt.palm(),boat:()=>Gt.boat(),moonball:()=>[a(_(1.5,20),"#fff3c2",0,0,0),a(_(.35,8),"#ead89a",.5,.5,1.2),a(_(.25,8),"#ead89a",-.5,-.2,1.35)],car:(l="#ffd23f")=>[a(y(1.7,.8,3.4,.25),l,0,.75,0),a(y(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),a(y(1.52,.2,1.6,.08),l,0,1.9,-.1),...[-1,1].flatMap(u=>[-.8,.8].map(d=>a(x(.42,.42,.3,14),"#1d1e22",d,.42,u*1.05,0,0,m)))]},Mn=(l,u,d,A,v)=>{let z=new wi;z.absarc(0,0,u,d,A,!1),z.absarc(0,0,l,A,d,!0);let k=new Yi(z,{depth:v,bevelEnabled:!1,curveSegments:16});return k.rotateX(-m),k},bn=(l,u,d)=>{let A=new wi;A.absarc(0,0,u,0,Math.PI,!1),A.absarc(0,0,l,Math.PI,0,!0);let v=new Yi(A,{depth:d,bevelEnabled:!1,curveSegments:20});return v.translate(0,0,-d/2),v};Object.assign(Gt,{turntable:()=>[a(x(4,4.15,.45,36),"#7f858c",0,.22,0),a(x(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((l,u)=>a(y(.7,.14,.9,.04),"#686e75",Math.cos(u*.5236)*3.5,.46,Math.sin(u*.5236)*3.5,0,-u*.5236+m)),a(y(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-ot,ot].map(l=>a(y(.32,.03,6,.01),"#a8763c",l,.69,0)),a(x(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),a(_(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let l=m-.95,u=m+.95,d=5.4,A=[a(Mn(3.2,8.6,l,u,3.6),"#c5bfb5",0,0,d),a(Mn(2.9,5.1,l-.04,u+.04,.5),"#1f63c9",0,3.6,d),a(Mn(4.8,7,l-.04,u+.04,.5),"#2f77d8",0,4.1,d),a(Mn(6.7,8.9,l-.04,u+.04,.5),"#1f63c9",0,4.6,d)];for(let v of[-1,0,1]){let z=m+v*.6;A.push(a(y(.3,2.7,1.7,.05),"#c8202c",Math.cos(z)*3.15,1.4,d-Math.sin(z)*3.15,0,z),a(y(.36,.2,1.5,.03),"#f3e9dc",Math.cos(z)*3.1,1.5,d-Math.sin(z)*3.1,0,z))}return A.map(v=>(v.rotateY(Math.PI),v))},peak:()=>[a(new ni(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),a(new ni(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),a(he(1.62,3,10),"#ffffff",0,6.3,0),a(ln(.8,0),"#8b9096",-2.6,1.6,2,.4),a(ln(.6,0),"#8b9096",2.7,1.4,1.7,.9),a(he(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),a(he(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...st(5.9,1.28,.32).slice(0,0)],crane:()=>[a(y(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(l=>[-1.7,1.7].map(u=>a(x(.34,.34,4.2,12),"#e3b57a",l,2.4,u))),a(y(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),a(y(2,2,2.2,.15),"#f5c518",0,5.9,0),a(y(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(l=>[a(y(.24,.24,7.4,.03),"#f5c518",l,7,3.4,-.22),a(y(.24,.24,7.4,.03),"#f5c518",l,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(l=>[-.5,.5].map(u=>a(y(.13,1.35,.13,.02),l%2?"#2b2c31":"#f5c518",u,6.9+l*.33,.7+l*1.4,l%2?.6:-.6))),a(x(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),a(_(.42,12),"#d9322a",0,3.1,6.6),a(Jt(.42,.12),"#2b2c31",0,2.4,6.6)].map(l=>l.translate(0,0,-1.6)),rainbow:()=>[a(bn(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),a(bn(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),a(bn(2.25,2.85,1.8),"#ffd45e",0,1.2,0),a(bn(1.7,2.3,1.85),"#5fc36b",0,1.2,0),a(bn(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(l=>[a(y(2.9,1.3,1.9,.15),"#e8c08a",l*2.55,.6,0),a(_(.8,12),"#ffffff",l*3.4,1.5,.7),a(_(.95,12),"#eaf6fd",l*2.5,1.6,.8),a(_(.7,12),"#ffffff",l*1.7,1.4,.7)])],helipad:()=>[a(y(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(l=>a(x(.36,.36,2.4,12),"#e3b57a",l[0],1.2,l[1])),a(Jt(2.5,.16),"#ffffff",0,2.74,0,m,0,0,1,1,.35),...[-.8,.8].map(l=>a(y(.42,.06,2.6,.02),"#ffffff",l,2.78,0)),a(y(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(l=>[-3.4,3.4].map(u=>a(_(.2,8),"#ffd23f",l,2.95,u)))],chopper:()=>[a(_(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),a(_(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),a(x(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,m),a(y(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),a(y(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),a(x(.14,.14,.8,10),"#23262b",0,3.3,.2),a(y(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),a(y(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+m),a(_(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(l=>[a(x(.1,.1,3,8),"#c9ccd1",l,.2,.3,m),a(x(.08,.08,.8,8),"#c9ccd1",l*.9,.6,1),a(x(.08,.08,.8,8),"#c9ccd1",l*.9,.6,-.4)])],logs:()=>{let l=(u,d,A,v,z=.6,k=6)=>[a(x(z,z,k,14),v,u,d,A,m),a(x(z*.8,z*.8,k+.05,14),"#e6b98a",u,d,A,m)];return[a(y(4.6,.4,5,.1),"#efcb95",0,.2,0),...l(-1.3,1,0,"#b06a3a"),...l(0,1,0,"#9c4f28"),...l(1.3,1,0,"#a85c30"),...l(-.65,2.05,0,"#9c4f28"),...l(.65,2.05,0,"#b06a3a"),...l(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(u=>[-1.6,1.6].map(d=>a(x(.18,.18,2.6,8),"#e3b57a",u,1.3,d)))]},dumper:()=>[a(y(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),a(y(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),a(y(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),a(y(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),a(y(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),a(y(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),a(y(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((l,u)=>a(_(.55,8),u%2?"#9a7048":"#7a5636",Math.sin(u*2.4)*.7,1.85+u%3*.15,-1.1+Math.cos(u*2.4)*1)),...[-1.7,1.7].flatMap(l=>[-1.2,1.2].map(u=>a(x(.7,.7,.5,18),"#1d1e22",u,.7,l,0,0,m)))],blackbridge:()=>{let l=[a(y(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let u of[-1.5,1.5]){l.push(a(y(8.2,.4,.3,.03),"#202126",0,.8,u),a(y(5.4,.36,.3,.03),"#202126",0,4,u));for(let d of[-1,1])l.push(a(y(.3,3.6,.3,.03),"#202126",d*3.3,2.4,u,0,0,d*.42));for(let[d,A]of[[-1.8,.5],[0,-.5],[1.8,.5]])l.push(a(y(.2,3.7,.2,.02),"#202126",d,2.4,u,0,0,A))}for(let u of[-2.4,0,2.4])l.push(a(y(.25,.25,3.2,.03),"#202126",u,4,0));for(let u of[-3.4,3.4])l.push(a(y(.8,.9,3,.08),"#33353b",u,.45,0));return l},cactus:()=>[...Rt.cactus(4)],pond:()=>[a(x(3.3,3.4,.16,30),"#e3c587",0,.08,0),a(x(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([l,u,d])=>[a(x(d,d,.06,14),"#3f9a4c",l,.24,u)]),a(_(.22,8),"#ff8fc0",1.2,.4,.8),a(ln(.55),"#8f949c",2.6,.3,-1.5),a(ln(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>Rt.rock("#9aa0a8"),volcano:()=>Rt.volcano(),coral:()=>[...Rt.coral("#f0567a"),...Rt.coral("#ff9b4f").map(l=>l.scale(.7,.7,.7).translate(2,0,1.2)),...Rt.weed().map(l=>l.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>Rt.tower(8.4,"#6f8fb5",3),lighthouse:()=>Rt.lighthouse(),snowman:()=>Rt.snowman(),rocket:()=>Rt.rocket(),lolly:()=>[...Rt.lolly(),...Rt.lolly("#5cb8ff","#ffffff",2.4).map(l=>l.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...Rt.cane(),...Rt.cane().map(l=>l.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>Rt.cupcake(),auto:()=>Rt.car("#e8433c"),lamp:()=>Rt.lamp(),castle:()=>[a(y(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(l=>[-1.7,1.7].flatMap(u=>[a(x(.85,.95,4.6,14),"#b7bbc8",l,2.3,u),a(he(1.15,1.9,14),"#7a3aa3",l,5.5,u)])),...[-1.6,-.55,.55,1.6].map(l=>a(y(.6,.6,3.7,.05),"#c9ccd6",l,3.2,0)),a(y(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),a(x(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),a(y(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[a(x(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),a(x(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),a(x(.35,.5,2,14),"#c5bfb5",0,1.6,0),a(x(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),a(he(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(l=>a(_(.17,8),"#cdeefa",Math.cos(l*1.05)*1.5,2+l%2*.4,Math.sin(l*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(l=>[a(Jt(3,.14),"#e2382c",0,4.1,l),a(y(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,l*1.7,0,0,-.5),a(y(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,l*1.7,0,0,.5),...[0,1,2,3].map(u=>a(y(.12,6,.12,.02),"#ffd23f",0,4.1,l,0,0,u*Math.PI/4))]),a(x(.35,.35,2.2,14),"#2f77b8",0,4.1,0,m),...[...Array(8)].map((l,u)=>a(y(.95,.8,1,.18),jn[u%5],Math.cos(u*.785)*3,4.1+Math.sin(u*.785)*3-.35,0)),a(y(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[a(x(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((l,u)=>a(y(1.05,2.42,.12,.02),"#e2382c",Math.sin(u*.785)*2.86,1.2,Math.cos(u*.785)*2.86,0,u*.785)),a(he(3.4,2.3,16),"#e2382c",0,3.5,0),a(he(1.5,1.05,16),"#ffd23f",0,4.3,0),a(x(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),a(y(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),a(y(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[a(_(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),a(Jt(2.17,.16),"#ffd23f",0,6.4,0,m),a(Jt(1.8,.13),"#ffffff",0,7.7,0,m),a(Jt(1.8,.13),"#ffffff",0,5.1,0,m),a(y(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(l=>a(x(.035,.035,2.2,5),"#6b4a2a",l[0],3.4,l[1])),a(x(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[a(new Rs(2.9,20,10,0,Math.PI*2,0,m),"#cfe9f7",0,.2,0),a(Jt(2.9,.24),"#8d99a5",0,.25,0,m),a(y(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),a(y(.9,1.1,.12,.04),"#23303b",0,.7,3.42),a(x(.05,.05,1.5,6),"#8d99a5",0,3.6,0),a(_(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[a(x(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),a(he(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),a(he(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),a(y(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),a(_(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[a(x(1.6,1.9,.5,14),"#a87442",0,.25,0),a(_(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((l,u)=>a(_(.26,8),u%2?"#5fc36b":"#ff9b2f",...l))],chest:()=>[a(y(3,1.4,2,.12),"#9a5a2a",0,.7,0),a(x(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,m),...[-1,1].map(l=>a(y(.28,1.5,2.1,.04),"#f2b632",l,.75,0)),a(y(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((l,u)=>a(_(.22,8),u%3?"#ffd23f":"#e2382c",-1.1+u*.27,1.55,.72))],rug:()=>[a(y(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),a(y(5.8,.13,5.8,.04),"#7d4137",0,.09,0),a(y(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([l,u,d])=>[...[0,1,2,3,4,5].map(A=>a(_(.4,8),d,l+Math.cos(A*1.05)*.5,.18,u+Math.sin(A*1.05)*.5,0,0,0,1,.12,1)),a(_(.25,8),"#b98a3c",l,.2,u,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(l=>[a(y(2.6,.4,6,.06),"#26272c",0,.22+l*.42,0,0,l*.5-.4),...[-ot,ot].map(u=>a(y(.18,.1,5.8,.02),"#8b9096",u*Math.cos(l*.5-.4),.46+l*.42,-u*Math.sin(l*.5-.4),0,l*.5-.4))])});let Yn=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],j=l=>{let[u,d,A]=Yn[l]||Yn[1],v=[],z=(...F)=>v.push(...F),k="#1a1210",H=(F,rt,ct,_t,de,zt=1,ae=1,ke=1,Ve=12)=>z(a(_(F,Ve),rt,ct,_t,de,0,0,0,zt,ae,ke)),Z=(F,rt,ct,_t,de,zt,ae=0,ke=0,Ve=10)=>z(a(he(F,rt,Ve),ct,_t,de,zt,ae,0,ke)),nt=F=>[1,-1].forEach(F),xt=(F=d)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(rt=>z(a(x(.18,.18,.55,10),F,rt[0],.27,rt[1]))),K=(F=1.98,rt=.95,ct=.24)=>z(...st(F,rt,ct)),N=(F=d,rt=A)=>{H(.8,F,0,.95,0,1,1,1.2,14),H(.6,d,0,1.8,.45,1,1,1,14),H(.36,rt,0,1.62,.85,1.1,.8,.8),xt(),K()},q=(F=A,rt="#ffffff")=>{H(.68,d,0,.95,0,.95,1.15,1,14),H(.48,rt,0,.85,.28,.95,1.15,.9),H(.5,d,0,1.85,.1,1,1,1,14),Z(.17,.42,F,0,1.82,.68,m),nt(ct=>{H(.36,d,ct*.68,1,-.05,.35,1.3,1),H(.18,F,ct*.24,.08,.2,1,.5,1.4,8)}),K(2,.5,.19)};switch(u){case"Cow":N(),nt(F=>{Z(.11,.4,"#e8d2a4",F*.3,2.4,.4),H(.2,d,F*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach(F=>H(.32,"#3a2b26",...F,1,1,1,8));break;case"Pig":N(),nt(F=>Z(.2,.36,A,F*.36,2.32,.4,0,-F*.4));break;case"Sheep":H(.8,"#ffffff",0,1,0,1,1,1.2);for(let F=0;F<10;F++)H(.42,"#ffffff",Math.cos(F*2.4)*.6,1.15+Math.sin(F*1.7)*.4,Math.sin(F*2.4)*.75,1,1,1,8);H(.52,d,0,1.8,.6),H(.42,"#ffffff",0,2.25,.4,1,.8,1,8),nt(F=>H(.2,d,F*.55,1.9,.5,1.5,.6,.6,8)),xt(),K(1.95,1.06,.2);break;case"Crab":H(.95,d,0,.75,0,1.25,.7,.9,14),nt(F=>{H(.12,d,F*.35,1.5,.35,1,2.4,1,8),H(.2,"#ffffff",F*.35,1.8,.4,1,1,1,8),H(.11,k,F*.36,1.82,.55,1,1,1,8),H(.42,d,F*1.5,1.05,.6,1,.8,.9),Z(.2,.6,d,F*1.62,1.5,.65,.2,-F*.3),[-.5,0,.5].forEach(rt=>z(a(x(.09,.09,.9,6),d,F*1.15,.35,rt,0,0,F*.9)))}),z(a(Jt(.3,.05,Math.PI),k,0,.8,.86,0,0,Math.PI));break;case"Seal":H(.75,d,0,.7,-.3,1,.85,1.7,14),H(.6,d,0,1.4,.65,1,1.15,1,14),H(.3,A,0,1.3,1.12,1.2,.75,.7),H(.1,k,0,1.42,1.32),nt(F=>{H(.4,d,F*.85,.25,.4,1.2,.25,.7),H(.35,d,F*.35,.35,-1.7,.8,.25,1.2)}),K(1.68,1.14,.22);break;case"Duck":q(A,d);break;case"Pigeon":q(A,"#c3cddd");break;case"Parrot":q(A,A),nt(F=>H(.3,"#2f77b8",F*.78,.85,-.1,.35,1.3,1.1)),z(a(y(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":q(A);break;case"Owl":q(A,"#e9d2b0"),nt(F=>{H(.24,"#fff3d6",F*.2,1.98,.42,1,1,.5),Z(.13,.35,d,F*.3,2.4,.05)}),K(2,.58,.2);break;case"Camel":N(),H(.42,d,0,1.75,-.3,1,1,.9),H(.38,d,0,1.65,-.85,1,1,.9),nt(F=>H(.14,d,F*.35,2.35,.35));break;case"Lizard":N(),Z(.42,1.9,d,0,.75,-1.5,-m),[.1,-.4,-.9].forEach((F,rt)=>Z(.18,.4,A,0,1.85-rt*.12,F,0,0,4));break;case"Desert fox":N(),nt(F=>Z(.24,.85,d,F*.36,2.55,.35,0,-F*.25)),H(.32,d,0,1.1,-1.3,.9,.9,1.7),H(.24,A,0,1.15,-1.8),H(.1,k,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":N(),nt(F=>H(.22,d,F*.42,2.3,.35)),H(.1,u[0]==="P"?k:"#c93350",0,1.7,1.14);break;case"Reindeer":N(),nt(F=>{z(a(x(.06,.07,.9,6),"#6b4526",F*.35,2.65,.3,0,0,-F*.3),a(x(.05,.05,.5,6),"#6b4526",F*.62,2.85,.3,0,0,-F*1)),H(.17,d,F*.6,2.05,.35,1.5,.7,.6,8)}),H(.14,"#e2382c",0,1.72,1.14);break;case"Cat":N(),nt(F=>Z(.2,.45,d,F*.36,2.38,.4,0,-F*.15,4)),z(a(x(.1,.12,1.3,8),d,0,1.6,-1.15,-.5)),H(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":N(),nt(F=>{H(.4,d,F*.5,2.35,.3,1,1,.35),H(.27,A,F*.5,2.35,.4,1,1,.35)}),z(a(x(.05,.07,1.4,6),A,0,.9,-1.5,-1.2)),H(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":H(.7,d,0,.8,0,1,1.1,1,14),H(.75,d,0,1.9,.1,1.1,.9,1,14),nt(F=>{z(a(x(.04,.04,.7,6),d,F*.35,2.75,.1,0,0,-F*.3)),H(.15,A,F*.46,3.1,.1,1,1,1,8),H(.25,"#ffffff",F*.3,2.02,.68,1,1.2,.6),H(.13,k,F*.3,2.02,.84,1,1.2,.6,8),H(.2,d,F*.3,.12,.15)});break;case"Robot":z(a(y(1.2,1.2,1,.15),d,0,.95,0),a(y(1.05,.85,.9,.15),d,0,2.05,0),a(y(.8,.4,.1,.04),"#23303b",0,2.1,.46),a(y(.6,.45,.1,.04),A,0,1,.52),a(x(.04,.04,.5,6),"#6b7680",0,2.7,0)),H(.14,"#e2382c",0,3,0),nt(F=>{H(.09,A,F*.2,2.1,.52,1,1,1,8),z(a(y(.3,.9,.35,.08),"#8d99a5",F*.82,.95,0),a(y(.4,.4,.6,.08),"#8d99a5",F*.32,.2,.05))});break;case"Space dog":case"Puppy":N(),nt(F=>H(.24,u==="Puppy"?A:"#8a5a3a",F*.6,1.85,.3,.5,1.5,.9)),H(.12,k,0,1.74,1.14),z(a(x(.08,.1,.7,8),d,0,1.5,-1,-.7)),u[0]==="S"?z(a(Jt(.55,.12),"#e6ecf1",0,1.42,.25,m+.2)):H(.3,A,.4,1.3,-.4);break;case"Monkey":N(),nt(F=>H(.28,A,F*.62,1.9,.35,.5,1,1)),H(.42,A,0,1.9,.72,1,.9,.5),K(1.98,.97,.2),z(a(Jt(.4,.08,4),d,0,1.4,-1.2,0,m));break;case"Tiger":N(),nt(F=>H(.2,d,F*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach(F=>z(a(Jt(.79-Math.abs(F)*.16,.07),"#2a1a12",0,.97,F))),H(.1,k,0,1.72,1.13);break;case"T. rex":H(.8,d,0,1.3,0,.9,1.15,1,14),H(.5,A,0,1.2,.42,.9,1.3,.7),H(.7,d,0,2.45,.45,.95,.8,1.25,14),z(a(y(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),Z(.45,1.9,d,0,.9,-1.4,-m-.2),nt(F=>{z(a(x(.26,.3,.9,10),d,F*.42,.42,0)),z(a(x(.08,.08,.5,6),d,F*.62,1.6,.6,1))}),K(2.75,1.05,.32);break;case"Triceratops":N(),z(a(x(.95,.95,.16,18),A,0,2.05,.1,m-.2)),H(.62,d,0,1.8,.5),nt(F=>Z(.11,.7,"#fff6df",F*.3,2.4,.95,.9)),Z(.1,.4,"#fff6df",0,1.85,1.3,.9),Z(.35,1.1,d,0,.8,-1.3,-m),K(2,1.02,.26);break;case"Baby dino":N(),Z(.4,1.4,d,0,.75,-1.3,-m),[.35,-.1,-.55].forEach((F,rt)=>Z(.2,.45,"#ff6f9f",0,1.9-rt*.05,F-.1,0,0,4));break;case"Gingerbread":H(.7,d,0,1,0,1,1.15,.4,14),H(.6,d,0,2.05,0,1,1,.42,14),nt(F=>{H(.28,d,F*.8,1.25,0,1.5,.8,.7),H(.3,d,F*.36,.3,0,.9,1.3,.8),H(.09,k,F*.22,2.15,.24,1,1,1,8),H(.12,A,F*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach(F=>H(.1,A,0,F,.28,1,1,1,8)),z(a(Jt(.24,.045,Math.PI),A,0,2,.26,0,0,Math.PI));break;case"Unicorn":N(),Z(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([F,rt],ct)=>H(.27,["#ff86bd","#c58bff","#5cc8ff"][ct],0,F,rt,.8,1,1)),nt(F=>Z(.13,.35,d,F*.3,2.42,.35)),H(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":H(.95,d,0,1.5,0,1,1.1,1,16);for(let F=0;F<8;F++){let rt=F*.785+.39;H(.26,F%2?d:A,Math.cos(rt)*.95,.24,Math.sin(rt)*.95,1.3,.9,1.3),H(.26,d,Math.cos(rt)*.65,.5,Math.sin(rt)*.65)}K(1.65,.9,.3),z(a(Jt(.24,.045,Math.PI),k,0,1.38,.94,0,0,Math.PI));break;case"Fish":z(...Rt.fish(d,A).map(F=>F.translate(0,1.3,0)),a(x(.5,.6,.25,14),"#e8c08a",0,.12,0),a(x(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":H(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),z(a(Jt(.92,.12),A,0,.7,-.1,m,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach(F=>H(.2,A,...F,1,.5,1,8)),H(.45,d,0,1.15,1.15),xt(),K(1.3,1.52,.17);break;case"Raccoon":N(),nt(F=>{H(.2,d,F*.42,2.3,.35),H(.22,"#2f333b",F*.25,1.97,.85,1.2,.8,.5,8)}),K(1.98,1,.24),[0,1,2,3].forEach(F=>H(.27,F%2?"#2f333b":d,0,1+F*.2,-1.1-F*.22)),H(.1,k,0,1.68,1.15);break;default:N()}return v},ci="Meadow,Seaside,Desert,Snow,Night town,Moon,Jungle,Dino valley,Candy land,Under the sea,Big city".split(","),wn=230,He=[[0,0],[1,0],[1.5,-1],[-1,-2],[1,-2],[0,-2],[-1,0],[-.5,-1],[-1.5,-1],[.5,1],[.5,-1]].map(([l,u])=>[l*wn,u*wn*.866]),re=[[0,6,"logs"],[0,1,"sheep"],[0,10,"rocks"],[0,7,"trex"],[1,9,"octopus"],[1,2,"bridge"],[2,4,"boulder"],[4,5,"ufo"],[10,5,"meteor"],[7,3,"snowball"],[3,5,"drift"],[6,8,"gumball"],[8,3,"canes"],[10,2,"jam"]],li=[["Windmill","Roundhouse"],["Lighthouse","Treasure ship"],["Red rocks","Oasis"],["Ice castle","Snowy mountain"],["Night circus","Balloon"],["Rocket","Space dome"],["Lost temple","Monkey trees"],["Volcano","Dino nest"],["Giant cupcake","Candy castle"],["Coral garden","Sunken ship"],["Big wheel","Tall towers"]],Je=[1,4,6,9,13,15,18,23,26,27,32],sn=["Pig","Seal","Camel","Penguin","Owl","Alien","Monkey","Baby dino","Unicorn","Octopus","Puppy"],O=Math.PI*2,C=8,ht=l=>{let u=(l*7919+13)%2147483647;for(let d=0;d<5;d++)u=u*16807%2147483647;return()=>(u=u*16807%2147483647)/2147483647},$t=(l,u)=>[l+17*Math.sin(u/110+1.1)+7*Math.sin(l/75+u/140+.4),u+16*Math.sin(l/115+2.3)+7*Math.cos(u/80-l/150)];function Bt(){let l=97,u=()=>(l=l*16807%2147483647)/2147483647,d=[],A=[],v=(K,N,q,F)=>(d.push({id:d.length,x:K,z:N,land:q,kind:F,legs:[]}),d[d.length-1]),z=(K,N)=>(K.legs.push({dx:Math.cos(N),dz:Math.sin(N),edge:-1}),K.legs.length-1),k=(K,N,q,F,rt,ct={})=>{let _t=K.legs[N],de=q.legs[F],zt=K.r??C,ae=q.r??C,ke=[K.x+_t.dx*zt,K.z+_t.dz*zt],Ve=[q.x+de.dx*ae,q.z+de.dz*ae],$e=!rt.length&&Math.hypot(ke[0]-Ve[0],ke[1]-Ve[1])<11,Ue=$e?[ke,[(ke[0]+Ve[0])/2,(ke[1]+Ve[1])/2],Ve]:[ke,[K.x+_t.dx*(zt+3.5),K.z+_t.dz*(zt+3.5)],...rt,[q.x+de.dx*(ae+3.5),q.z+de.dz*(ae+3.5)],Ve],Vt={id:A.length,a:K.id,la:N,b:q.id,lb:F,pts:Ue,kind:"plain",...ct};return _t.edge=de.edge=Vt.id,A.push(Vt),Vt},H=He.map(()=>[]);re.forEach(([K,N],q)=>{let F=Math.atan2(He[N][1]-He[K][1],He[N][0]-He[K][0]);H[K].push({t:F,link:q,end:0}),H[N].push({t:F+Math.PI,link:q,end:1})});let Z=re.map(()=>[]);He.forEach(([K,N],q)=>{let F=ht(q+3),rt=H[q].map(zt=>({...zt,t:(zt.t%O+O)%O,k:"exit"}));for(let zt of["place0","place1","dead"]){rt.sort((Ve,$e)=>Ve.t-$e.t);let ae=-1,ke=0;rt.forEach((Ve,$e)=>{let Ue=rt[($e+1)%rt.length],Vt=((Ue.t-Ve.t)%O+O)%O||O;Vt>ae+.01&&(ae=Vt,ke=Ve.t+Vt/2)}),rt.push({t:(ke%O+O)%O,k:zt})}rt.sort((zt,ae)=>zt.t-ae.t);let ct=rt.map(zt=>{u();let ae=34.5+F()*6,ke=v(K+Math.cos(zt.t)*ae,N+Math.sin(zt.t)*ae,q,"junction");return ke.t=zt.t,ke.rr=ae,z(ke,zt.t),ke}),_t=ct.length,de=_t>=5?(q*2+1)%_t:-1;ct.forEach((zt,ae)=>{if(ae===de)return;let ke=ct[(ae+1)%_t],Ve=((ke.t-zt.t)%O+O)%O,$e=z(zt,zt.t+Math.PI/2),Ue=z(ke,ke.t-Math.PI/2),Vt=[],Ne=Ve>1?Math.round(Ve/.5):1;for(let Ft=1;Ft<Ne;Ft++){let Wt=Ft/Ne,fe=zt.t+Ve*Wt,Fe=zt.rr+(ke.rr-zt.rr)*Wt+(Ve>1.2?Math.sin(Wt*Math.PI)*-5:0);Vt.push([K+Math.cos(fe)*Fe,N+Math.sin(fe)*Fe])}k(zt,$e,ke,Ue,Vt,{land:q,kind:"ring"})}),rt.forEach((zt,ae)=>{let ke=ct[ae],Ve=Math.cos(zt.t),$e=Math.sin(zt.t),Ue=-$e,Vt=Ve;if(zt.k==="exit"){Z[zt.link][zt.end]=ke;return}if(zt.k==="dead"){let Fe=(u()<.5?-1:1)*8,oe=(it,ne)=>[K+Ve*it+Ue*ne,N+$e*it+Vt*ne],An=oe(87,Fe),Lt=v(An[0],An[1],q,"dead");Lt.r=0,Lt.legs.push({dx:-Ve,dz:-$e,edge:-1}),k(ke,0,Lt,0,[oe(57,Fe*.35),oe(66,Fe*.96),oe(71,Fe),oe(77,Fe)],{land:q,kind:"dead"});return}let Ne=Math.max(ke.rr+28,62+F()*9),Ft=v(K+Ve*Ne,N+$e*Ne,q,"loop");Ft.place=q*2+(zt.k==="place1"?1:0),z(Ft,zt.t+Math.PI),z(Ft,zt.t+.95),z(Ft,zt.t-.95),k(ke,0,Ft,0,[],{land:q,kind:"spoke",place:Ft.place}),Ft.cx=K+Ve*(Ne+18),Ft.cz=N+$e*(Ne+18);let Wt=12.5,fe=[];for(let Fe=-.68;Fe<=.681;Fe+=.17){let oe=zt.t+Fe*Math.PI*-1;fe.push([Ft.cx+Math.cos(oe)*Wt,Ft.cz+Math.sin(oe)*Wt])}k(Ft,1,Ft,2,[...fe].sort((Fe,oe)=>0),{land:q,kind:"loop",place:Ft.place})})}),re.forEach(([K,N,q],F)=>{let rt=Z[F][0],ct=Z[F][1],_t=ct.x-rt.x,de=ct.z-rt.z,zt=Math.hypot(_t,de),ae=-de/zt,ke=_t/zt,Ve=(F%2?1:-1)*(12+u()*6),$e=(Ue,Vt)=>[rt.x+_t*Ue+ae*Vt,rt.z+de*Ue+ke*Vt];k(rt,0,ct,0,[$e(.24,Ve),$e(.4,Ve*.45),$e(.6,-Ve*.45),$e(.76,-Ve)],{kind:"link",link:F,hazard:q})});let nt=(K,N,q)=>{let[rt,ct]=$t(K.x-N*.5,K.z-q*.5),[_t,de]=$t(K.x+N*.5,K.z+q*.5),zt=Math.hypot(_t-rt,de-ct);return[(_t-rt)/zt,(de-ct)/zt]},xt=d.map(K=>{let[N,q]=$t(K.x,K.z),F=K.legs[0],[rt,ct]=nt(K,F.dx,F.dz),_t=Math.atan2(ct,rt)-Math.atan2(F.dz,F.dx),de=Math.cos(_t),zt=Math.sin(_t),ae=K.kind==="loop"||K.kind==="dead";return{x:N,z:q,rot:(Ve,$e)=>[N+(Ve-K.x)*de-($e-K.z)*zt,q+(Ve-K.x)*zt+($e-K.z)*de],legs:K.legs.map(Ve=>ae?[Ve.dx*de-Ve.dz*zt,Ve.dx*zt+Ve.dz*de]:nt(K,Ve.dx,Ve.dz))}});for(let K of A){let N=K.pts.map(([ct,_t])=>K.kind==="loop"?xt[K.a].rot(ct,_t):$t(ct,_t)),q=(ct,_t,de)=>{let zt=xt[ct],ae=zt.legs[_t];return[zt.x+ae[0]*de,zt.z+ae[1]*de]},F=d[K.a].r??C,rt=d[K.b].r??C;if(K.kind==="spoke"){let ct=q(K.a,K.la,F),_t=q(K.b,K.lb,rt);N.splice(0,N.length,ct,[(ct[0]+_t[0])/2,(ct[1]+_t[1])/2],_t)}else K.kind!=="loop"&&(N[0]=q(K.a,K.la,F),N[N.length-1]=q(K.b,K.lb,rt),N.length>3?(N[1]=q(K.a,K.la,F+3.5),N[N.length-2]=q(K.b,K.lb,rt+3.5)):N.length===3&&(N[1]=[(N[0][0]+N[2][0])/2,(N[0][1]+N[2][1])/2]));if(K.kind==="ring"){let ct=q(K.a,K.la,F),_t=q(K.b,K.lb,rt),de=xt[K.a].legs[K.la],zt=xt[K.b].legs[K.lb],ae=Math.hypot(ct[0]-_t[0],ct[1]-_t[1])*.38,ke=[ct,[ct[0]+de[0]*ae,ct[1]+de[1]*ae],[_t[0]+zt[0]*ae,_t[1]+zt[1]*ae],_t],Ve=Math.max(3,Math.round(ae/2));N.length=0;for(let $e=0;$e<=Ve;$e++){let Ue=$e/Ve,Vt=1-Ue;N.push([0,1].map(Ne=>Vt*Vt*Vt*ke[0][Ne]+3*Vt*Vt*Ue*ke[1][Ne]+3*Vt*Ue*Ue*ke[2][Ne]+Ue*Ue*Ue*ke[3][Ne]))}}K.pts=N}return d.forEach((K,N)=>{K.cx!==void 0&&([K.cx,K.cz]=xt[N].rot(K.cx,K.cz)),K.x=xt[N].x,K.z=xt[N].z,K.legs.forEach((q,F)=>[q.dx,q.dz]=xt[N].legs[F])}),He.forEach(K=>{[K[0],K[1]]=$t(K[0],K[1])}),d.forEach(K=>{K.kind==="junction"&&K.legs.length===2&&(K.kind="through")}),{N:d,E:A}}let ue=Bt(),kt=180,Ct=He.map(([l,u],d)=>{let A=ht(d+41),v=[[1,10],[2,9],[3,7],[4,5],[5,4],[7,3],[9,2.4]].map(([Z,nt])=>[Z,nt*(.6+A()*.8),A()*O]),z=[[13,1.3],[19,1],[29,.7]].map(([Z,nt])=>[Z,nt,A()*O]),k=[],H=(Z,nt,xt)=>k.push([Z-l,nt-u,xt]);for(let Z of ue.E){let nt=Z.kind==="link";if(!(!nt&&Z.land!==d||nt&&!re[Z.link].includes(d)))for(let xt=1;xt<Z.pts.length;xt++){let[K,N]=Z.pts[xt-1],[q,F]=Z.pts[xt];for(let rt=0;rt<1;rt+=.1){let ct=K+(q-K)*rt,_t=N+(F-N)*rt;(!nt||Math.hypot(ct-l,_t-u)<61)&&H(ct,_t,nt?10:9.5)}}}for(let Z of ue.N)Z.land===d&&(Z.kind==="loop"&&H(Z.cx,Z.cz,22),Z.kind==="dead"&&H(Z.x+Z.legs[0].dx*6.5,Z.z+Z.legs[0].dz*6.5,14));return[...Array(kt)].map((Z,nt)=>{let xt=nt/kt*O,K=Math.cos(xt),N=Math.sin(xt),q=Math.max(50,v.reduce((rt,[ct,_t,de])=>rt+_t*Math.sin(ct*xt+de),60)),F=0;for(let[rt,ct,_t]of k){let de=rt*K+ct*N,zt=Math.abs(-rt*N+ct*K);de>0&&zt<_t&&(F=Math.max(F,de+Math.sqrt(_t*_t-zt*zt)))}return q=Math.log(Math.exp(q/5)+Math.exp(F/5))*5,q+z.reduce((rt,[ct,_t,de])=>rt+_t*(1+Math.sin(ct*xt+de)),0)})});{let l=[1,3,4,3,1];Ct.forEach((u,d)=>{Ct[d]=u.map((A,v)=>l.reduce((z,k,H)=>z+k*u[(v+H-2+kt)%kt],0)/12)})}let Nt=(l,u,d)=>{let A=(Math.atan2(d-He[l][1],u-He[l][0])/O+1)%1*kt,v=A|0,z=A-v,k=Ct[l];return k[v%kt]*(1-z)+k[(v+1)%kt]*z},ie=(l,u,d)=>Nt(l,u,d)-Math.hypot(u-He[l][0],d-He[l][1]),Y=(l,u,d=0)=>{let A=-1,v=1e9;He.forEach((z,k)=>{let H=Math.hypot(z[0]-l,z[1]-u);H<v&&(v=H,A=k)});for(let z of[A,...He.keys()])if(Math.hypot(He[z][0]-l,He[z][1]-u)<130&&ie(z,l,u)>-d)return z;return-1};function Ut(l,u){let d=l.legs[u],A=-d.dx,v=-d.dz;return l.legs.map((z,k)=>({leg:k,a:Math.atan2(A*z.dz-v*z.dx,A*z.dx+v*z.dz)})).filter(z=>z.leg!==u).sort((z,k)=>z.a-k.a).map(({leg:z,a:k})=>({leg:z,a:k}))}let bt=null,_e=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"],["Fire train",2,1.55,3.6,"steam"],["Lightning train",0,0,0,"electric"],["Golden train",2,1.55,3.6,"steam"],["Stars and Stripes",1,-1.2,3.2,"diesel"],["Monster truck",1,-.9,3.9,"diesel"],["Rocket train",0,0,0,"electric"],["Crystal train",0,0,0,"electric"]],ce=[0,4,1,2,1,3,0,2,4,2,0,1,2,1,4,5,3],{engineK:me,tenderK:qe,upsK:_n,liveK:ee,flame3:tn,lick:yn}=(()=>{let l="#25445c",u="#bfe9f7",d="#1a1210",A="#fff3d6",v=(Lt,it,ne,qt,At,Zt,yt,et,te=0,Le=0,Ke=0)=>a(y(Lt,it,ne,qt),At,Zt,yt,et,te,Le,Ke),z=Lt=>[-1,1].flatMap(it=>Lt(it)),k=(Lt,it,ne=.3,qt=.14)=>[...z(At=>[a(_(qt*1.75,14),"#ffffff",At*ne,Lt,it-.06),a(_(qt,10),d,At*ne,Lt-.01,it+.12)]),a(new Fn(.27,.05,8,16,Math.PI),d,0,Lt-.42,it+.05,0,0,Math.PI)],H=(Lt,it,ne=.62)=>z(qt=>[a(x(.12,.12,.12,14),"#fff6c9",qt*ne,Lt,it,m)]),Z=(Lt="#23262b",it=4.4)=>v(1.75,.42,it,.14,Lt,0,.75,0),nt=(Lt,it,ne,qt,At,Zt,yt=u,et=1.9)=>[...Array(Lt)].map((te,Le)=>v(et,ne,Zt,.07,yt,0,it,qt+Le*At)),xt=(Lt,it,ne,qt,At,Zt,yt,et=24,te=0)=>a(x(Lt,it,ne,et),qt,At,Zt,yt,0,te),K=(Lt,it,ne,qt,At,Zt,yt,et=28)=>{let te=new Rs(1,et,18);return te.scale(Lt,it,ne),a(te,qt,At,Zt,yt)},N=(Lt,it,ne=1.7,qt=6)=>[...Array(qt)].map((At,Zt)=>v(ne/qt*.98,.34,.12,.02,Zt%2?"#23262b":"#ffd23f",(Zt-(qt-1)/2)*ne/qt,Lt,it)),q=new zs({vertexColors:!0,toneMapped:!1}),F=new zs({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.5,depthWrite:!1}),rt=()=>{try{return On}catch{return!1}},ct=new Dl({vertexColors:!0,roughness:.06,metalness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:620,envMapIntensity:1.5,emissive:"#5a3f9a",emissiveIntensity:.35}),_t=(Lt,it)=>{let ne=D(Lt);return ne.material=it,ne.castShadow=it!==F&&it!==q,ne},de=(Lt,it,ne=12)=>new ma([[0,0],[.62,.05],[.96,.2],[1,.34],[.8,.54],[.45,.76],[.16,.93],[0,1]].map(([qt,At])=>new Yt(qt*Lt,At*it)),ne),zt=(Lt,it,ne,qt,At,Zt=0,yt=0,et=0,te=["#ff5a1f","#ffd23f"])=>{let Le=new zn;return Le.add(_t([a(de(Lt*.62,it*.7),te[1],0,.02,0)],q),_t([a(de(Lt,it),te[0],0,0,0)],F)),Le.position.set(ne,qt,At),Le.rotation.set(Zt,yt,et),Le.ph=ne*3+At*5,Le},ae=(Lt,it,ne=1)=>Lt.forEach((qt,At)=>{let Zt=rt()?.1:Math.sin(it*17+qt.ph*7+At*1.7)*.16+Math.sin(it*29+At*2.3)*.1;qt.scale.set((1-Zt*.4)*Math.min(1.25,.85+ne*.15),(1+Zt)*ne,(1-Zt*.4)*Math.min(1.25,.85+ne*.15))}),ke=(Lt,it,ne,qt,At,Zt)=>{let yt=new wi;return yt.moveTo(0,-Zt),yt.lineTo(0,Zt),yt.quadraticCurveTo(At*.3,Zt*1.15,At*.72,Zt*.95),yt.quadraticCurveTo(At*.5,Zt*.72,At*.42,Zt*.5),yt.quadraticCurveTo(At*.7,Zt*.5,At,Zt*.12),yt.quadraticCurveTo(At*.68,Zt*.06,At*.5,-Zt*.14),yt.quadraticCurveTo(At*.66,-Zt*.3,At*.84,-Zt*.72),yt.quadraticCurveTo(At*.4,-Zt*.62,0,-Zt),z(et=>{let te=new Yi(yt,{depth:.04,bevelEnabled:!1,curveSegments:7});return te.translate(0,0,-.02),te.rotateY(m),a(te,Lt,et*it,ne,qt)})},Ve=(Lt,it,ne,qt,At,Zt)=>{let yt=[Lt];for(let et=1;et<ne;et++){let te=et/ne;yt.push([0,1,2].map(Le=>Lt[Le]+(it[Le]-Lt[Le])*te+(f()-.5)*At))}return yt.push(it),yt.slice(1).map((et,te)=>{let Le=yt[te],Ke=new Q(et[0]-Le[0],et[1]-Le[1],et[2]-Le[2]),Re=Ke.length(),Bn=new ni(qt,qt,Re*1.06,5);return Bn.applyQuaternion(new es().setFromUnitVectors(new Q(0,1,0),Ke.normalize())),a(Bn,Zt,(Le[0]+et[0])/2,(Le[1]+et[1])/2,(Le[2]+et[2])/2)})},$e=(Lt,it,ne=.5)=>[0,1,2].map(()=>{let qt=new zn,At=6,Zt=Ve(Lt,it,At,.035,ne,"#f2fdff");qt.add(_t(Zt,q));let yt=_t(Zt.map(et=>et.clone()),F);return qt.add(_t(Ve(Lt,it,At,.07,ne,"#58c8ff"),F)),yt.geometry.dispose(),qt}),Ue=(Lt,it)=>Lt.forEach((ne,qt)=>{let At=rt()?0:Math.floor(it*6+qt*.37)%4;ne.forEach((Zt,yt)=>{Zt.visible=At===yt||At===3&&yt===0&&qt%2===0})}),Vt=(Lt,it,ne,qt,At,Zt=0,yt=0,et=0,te=.06)=>{let Le=new wi;for(let Re=0;Re<10;Re++){let Bn=Re*Math.PI/5,pe=Re%2?Lt*.42:Lt;Le[Re?"lineTo":"moveTo"](Math.sin(Bn)*pe,Math.cos(Bn)*pe)}Le.closePath();let Ke=new Yi(Le,{depth:te,bevelEnabled:!1});return Ke.translate(0,0,-te/2),a(Ke,it,ne,qt,At,Zt,yt,et)},Ne=(Lt=1.02,it=.62)=>D([a(x(Lt,Lt,it,26),"#1d1f23",0,0,0,0,0,m),...[...Array(14)].flatMap((ne,qt)=>[-.17,.17].map((At,Zt)=>{let yt=(qt+Zt*.5)*Math.PI/7;return a(y(it*.5,.14,.22,.02),"#2c2f35",At,Math.cos(yt)*Lt,Math.sin(yt)*Lt,yt)})),a(x(Lt*.58,Lt*.58,it+.06,20),"#e6ebef",0,0,0,0,0,m),a(x(Lt*.4,Lt*.4,it+.1,18),"#d3203a",0,0,0,0,0,m),a(x(Lt*.16,Lt*.16,it+.18,10),"#ffd23f",0,0,0,0,0,m)]);function Ft(Lt,it){let ne=it===wt[6]?"#d3203a":"#23262b",qt=it===wt[0]||it===wt[4],At;if(Lt===10){At=It([Z("#17181c"),a(x(.86,.86,2.7,32),it,0,1.72,.55,m),a(x(.9,.9,.5,32),"#17181c",0,1.72,1.85,m),a(x(.62,.62,.12,28),"#ff7a1f",0,1.72,2.12,m),a(x(.45,.45,.14,24),"#ffd23f",0,1.72,2.13,m),v(1.85,2,1.5,.14,it,0,1.9,-1.35),v(1.89,.75,.8,.08,"#ffe9a8",0,2.25,-1.35),v(2.2,.26,1.95,.12,"#17181c",0,3.02,-1.35),xt(.44,.28,.85,"#17181c",0,2.85,1.55),xt(.5,.5,.12,"#ff7a1f",0,3.28,1.55),...[1.45,.2,-.45].map(yt=>a(x(.89,.89,.1,32),"#ffb02e",0,1.72,yt,m)),...ke("#ffb02e",.9,1.72,1.5,2.3,.42).flatMap(yt=>yt),...ke("#ffb02e",.95,1.55,-.62,1.45,.5),...[-2,-1,0,1,2].map(yt=>a(de(.15,.5+(yt%2?0:.14)),yt%2?"#ffd23f":"#ff7a1f",yt*.34,.72,2.4,.25)),v(1.9,.2,.3,.05,"#17181c",0,.78,2.25),...z(yt=>[a(x(.13,.13,2.5,14),"#c7ced5",yt*1,1.02,-.55,m),a(x(.2,.13,.3,14),"#c7ced5",yt*1,1.02,-1.9,m)]),...z(yt=>[a(_(.2,14),"#fff6c9",yt*.3,1.92,2.14),a(_(.1,10),d,yt*.28,1.92,2.3),v(.46,.1,.12,.03,"#17181c",yt*.3,2.14,2.24,0,0,yt*.42)]),a(new Fn(.27,.05,8,16,Math.PI),d,0,1.5,2.24,0,0,Math.PI),Kt(-2.35)],2.25);let Zt=[zt(.34,1.25,0,3.28,1.55),zt(.22,.8,.16,3.26,1.5,-.35,0,-.3),zt(.22,.8,-.16,3.26,1.5,-.35,0,.3),...[-1,1].map(yt=>zt(.17,.95,yt*1,1.02,-2.02,-m-.05))];Zt.forEach(yt=>At.add(yt)),At.live=(yt,et,te)=>ae(Zt,yt,.8+Math.min(1,te/26)*.9),At.live(0,0,0)}else if(Lt===11){At=It([Z("#17181c"),v(1.86,1.6,2.6,.4,"#1c2a4a",0,1.7,-.85),K(.93,.9,2.1,"#1c2a4a",0,1.66,.25),K(.945,.26,2.12,it,0,1.25,.25),v(1.9,.26,2.5,.08,it,0,1.25,-.9),K(.66,.44,1,"#7fe3ff",0,2.12,.85),...nt(3,2.05,.36,-1.85,.6,.4,"#7fe3ff"),v(1.5,.14,2.9,.06,"#3a3f46",0,2.55,-.75),...z(et=>{let te=new wi([[-.9,.1],[-.1,.42],[-.16,.1],[.9,.02],[.02,-.42],[.1,-.08]].map(Ke=>new Yt(...Ke))),Le=new Yi(te,{depth:.05,bevelEnabled:!1});return Le.translate(0,0,-.025),Le.rotateY(m),[a(Le,"#ffe23f",et*.96,1.78,-.85)]}),...[.35,-1.75].flatMap(et=>[xt(.34,.42,.2,"#3a3f46",0,2.68,et),...[0,1,2,3].map(te=>a(new Fn(.24,.07,8,18),te%2?"#e08a3a":"#c8702a",0,2.84+te*.15,et,m)),xt(.09,.09,.75,"#aab3bb",0,3.1,et),a(_(.3,18),"#dfe6ec",0,3.62,et)]),...z(et=>[K(.15,.09,.3,"#dff8ff",et*.5,1.5,2,14)]),...k(1.5,2.24,.26,.11),Kt(-2.35)],2.25);let Zt=[$e([0,3.66,.1],[0,3.66,-1.5],.55),$e([.15,3.5,.35],[.9,1.2,1.1],.35),$e([-.15,3.5,-1.75],[-.95,1.15,-1.1],.35)];Zt.flat().forEach(et=>At.add(et));let yt=_t([a(_(.34,16),"#8fe6ff",0,3.62,.35),a(_(.34,16),"#8fe6ff",0,3.62,-1.75)],F);At.add(yt),At.live=et=>{Ue(Zt,et),yt.visible=rt()||Math.sin(et*5)>-.4},At.live(0)}else if(Lt===12){let Zt=ge(it),yt=Zt.userData.body;At=Zt;let et=_t([a(x(.87,.87,2.72,36),"#fff",0,1.72,.55,m),v(1.87,2.02,1.52,.14,"#fff",0,1.9,-1.35),v(2.24,.28,1.98,.12,"#fff",0,3.02,-1.35),v(1.82,.34,.42,.1,"#fff",0,.72,2.25),a(x(.37,.27,.97,24),"#fff",0,2.85,1.55),a(x(.3,.34,.2,24),"#fff",0,3.26,-1.35),...[...Array(8)].map((Ke,Re)=>a(new $n(.11,.5,8),"#fff",Math.cos(Re*.785)*.44,3.62,-1.35+Math.sin(Re*.785)*.44)),a(new ni(.5,.44,.3,24,1,!1),"#fff",0,3.36,-1.35),...[...Array(8)].map((Ke,Re)=>a(_(.07,8),"#fff",Math.cos(Re*.785)*.44,3.9,-1.35+Math.sin(Re*.785)*.44))],T),te=D([v(1.9,.3,1.55,.05,it,0,1.25,-1.35),...[1.15,.2].map(Ke=>a(x(.89,.89,.2,36),it,0,1.72,Ke,m)),v(1.9,.7,.8,.08,"#bfe9f7",0,2.28,-1.35),...[...Array(8)].map((Ke,Re)=>a(_(.08,10),["#e2382c","#2f77b8","#3a9a4c","#b06fd0"][Re%4],Math.cos(Re*.785+.39)*.5,3.38,-1.35+Math.sin(Re*.785+.39)*.5))]);At.add(et,te);let Le=[[.7,2.6,1.2],[-.8,2.2,.3],[.95,2.9,-1],[-.95,1.9,-1.9],[.2,3.5,1.6],[-.5,3.9,-1.2]].map((Ke,Re)=>{let Bn=_t([Vt(.17,"#fffbe0",0,0,0,0,0,0,.02),Vt(.17,"#fffbe0",0,0,0,0,m,0,.02)],q);return Bn.position.set(...Ke),Bn.ph=Re*1.1,At.add(Bn),Bn});At.live=Ke=>Le.forEach(Re=>{let Bn=rt()?.6:Math.max(0,Math.sin(Ke*2.6+Re.ph*2))**3;Re.scale.setScalar(.01+Bn*1.25),Re.rotation.y=Ke*1.5}),At.live(1)}else if(Lt===13){let Zt="#f7f5ef",yt="#c9252f",et="#25408f";At=It([Z("#23262b"),v(1.86,1.95,3.3,.42,Zt,0,1.85,-.5),K(.93,.98,1.35,et,0,1.84,1),K(.8,.6,.95,et,0,1.35,1.5),...[1.05,1.52,1.99,2.46].map(pe=>v(1.9,.235,2.5,.04,yt,0,pe,-.9)),v(1.91,1.1,1.5,.1,et,0,2.2,.3),...z(pe=>[[.72,2.5],[.2,2.5],[-.25,2.5],[.46,2.14],[-.05,2.14],[.72,1.8],[.2,1.8],[-.25,1.8]].map(([Se,Ot])=>Vt(.15,"#ffffff",pe*.96,Ot,Se,0,m))),v(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),v(1.3,.2,2.9,.08,yt,0,2.86,-.6),v(1.9,.16,3.4,.04,it,0,.98,-.5),Vt(.34,"#ffffff",0,2.02,2.2,-.12),...[-1.4,-.7].map(pe=>xt(.18,.18,.24,"#23262b",0,3,pe)),...k(1.5,2.36,.32,.13),xt(.05,.05,1.5,"#e2b548",0,3.5,-1.95),a(_(.1,10),"#ffd23f",0,4.28,-1.95),Kt(-2.35)],2.25);let te=document.createElement("canvas");te.width=128,te.height=80;{let pe=te.getContext("2d");for(let Se=0;Se<7;Se++)pe.fillStyle=Se%2?"#f7f5ef":"#c9252f",pe.fillRect(0,Se*80/7,128,12);pe.fillStyle="#25408f",pe.fillRect(0,0,56,46),pe.fillStyle="#fff";for(let Se=0;Se<4;Se++)for(let Ot=0;Ot<5-Se%2;Ot++)pe.beginPath(),pe.arc(7+Ot*10.5+Se%2*5,7+Se*10.5,2.4,0,7),pe.fill()}let Le=new Er(te);Le.colorSpace=Bi;let Ke=new rr(1.5,.94,8,1);{let pe=Ke.attributes.uv;for(let Se=0;Se<pe.count;Se++)pe.setX(Se,1-pe.getX(Se))}Ke.translate(-.75,0,0),Ke.rotateY(-m);let Re=new Un(Ke,new oi({map:Le,side:zi,roughness:.8}));Re.position.set(0,3.78,-1.98),Re.castShadow=!0,At.add(Re);let Bn=Ke.attributes.position.array.slice();At.live=(pe,Se,Ot)=>{let se=Ke.attributes.position,Ie=rt()?0:1;for(let Ee=0;Ee<se.count;Ee++){let rn=Bn[Ee*3+2];se.setX(Ee,Bn[Ee*3]+Math.sin(pe*(5+Math.min(8,Ot*.3))+rn*4.2)*.16*Ie*Math.abs(rn))}se.needsUpdate=!0},At.live(0,0,0)}else if(Lt===14){At=It([v(1.2,.3,4,.08,"#33373d",0,1.05,0),...[-1.35,1.35].map(et=>a(x(.16,.16,2.2,12),"#8b9096",0,1.02,et,0,0,m)),...z(et=>[-1.35,1.35].flatMap(te=>[v(.12,.95,.12,.02,"#ffd23f",et*.62,1.45,te-.22,.35),v(.12,.95,.12,.02,"#ffd23f",et*.62,1.45,te+.22,-.35)])),v(1.8,.62,4.3,.16,it,0,2.02,0),v(1.72,.34,1.35,.12,it,0,2.42,1.3),v(1.66,.95,1.5,.22,it,0,2.75,-.1),v(1.7,.5,1.05,.08,u,0,2.85,-.1),v(1.4,.5,.1,.05,u,0,2.84,.66,-.18),...z(et=>v(.16,.42,1.5,.05,it,et*.8,2.46,-1.4)),v(1.7,.42,.16,.05,it,0,2.46,-2.08),v(1.76,.3,.24,.06,"#c7ced5",0,1.84,2.2),v(1.1,.3,.1,.03,"#23262b",0,2.18,2.16),...[-.36,-.12,.12,.36].map(et=>v(.1,.24,.12,.02,"#c7ced5",et,2.18,2.18)),...z(et=>[a(x(.18,.18,.12,16),"#fff6c9",et*.7,2.2,2.15,m)]),...[-.54,-.18,.18,.54].map(et=>a(x(.13,.13,.14,12),"#fff3b0",et,3.34,.42,m)),v(1.5,.1,.12,.03,"#33373d",0,3.22,.38),...z(et=>[xt(.1,.1,1.5,"#c7ced5",et*.62,3.05,-.98),xt(.13,.1,.2,"#c7ced5",et*.62,3.8,-.98)]),...ke(it===wt[2]||it===wt[4]?"#d3203a":"#ffb02e",.9,2.05,2,2.6,.26),...z(et=>[a(_(.2,14),"#fff",et*.34,2.72,1.98),a(_(.1,10),d,et*.33,2.72,2.14)]),Kt(-2.35)],2.25);let Zt=[];for(let et of[-1.35,1.35])for(let te of[-1,1]){let Le=Ne();Le.position.set(te*1.2,1.02,et),At.add(Le),Zt.push(Le)}let yt=[-1,1].map(et=>zt(.13,.55,et*.62,3.88,-.98));yt.forEach(et=>At.add(et)),At.big=Zt,At.live=(et,te,Le)=>{Zt.forEach(Re=>Re.rotation.x+=te*Le/1.02);let Ke=Math.max(0,Math.min(1.5,(Le-9)/14));yt.forEach(Re=>Re.visible=Ke>.05),ae(yt,et,Math.max(.05,Ke))},At.live(0,0,0)}else if(Lt===15){At=It([Z("#3a3f46"),a(x(.92,.92,2.9,32),"#f4f6f8",0,1.85,-.45,m),a(new ma([[.92,0],[.86,.4],[.68,.85],[.4,1.25],[.14,1.5],[0,1.56]].map(et=>new Yt(...et)),32),it===wt[5]?"#d3203a":it,0,1.85,1,m),a(x(.95,.95,.3,32),it===wt[5]?"#d3203a":it,0,1.85,.75,m),a(x(.95,.95,.3,32),it===wt[5]?"#d3203a":it,0,1.85,-1.55,m),a(x(.62,.8,.5,24),"#5b6068",0,1.85,-2.05,m),...z(et=>[-.9,-.1,.5].slice(0,2).flatMap(te=>[a(new Fn(.3,.07,8,20),"#aab3bb",et*.9,2.05,te,0,m),a(x(.28,.28,.08,20),"#5cc8ff",et*.9,2.05,te,0,0,m)])),...[[0,1],[-1,0],[1,0]].map(([et,te])=>{let Le=new wi([[0,0],[1.35,0],[1.7,.85],[1.15,.85]].map(Re=>new Yt(...Re))),Ke=new Yi(Le,{depth:.12,bevelEnabled:!1});return Ke.translate(0,0,-.06),Ke.rotateY(m),Ke.translate(0,.88,0),et&&Ke.rotateZ(-et*1.25),a(Ke,it===wt[5]?"#d3203a":it,0,1.85,-.75)}),...z(et=>[a(x(.24,.24,1.7,16),"#dfe6ec",et*1.02,1,-.9,m),a(new $n(.24,.5,16),it===wt[5]?"#d3203a":it,et*1.02,1,.2,m),a(x(.17,.24,.2,14),"#5b6068",et*1.02,1,-1.84,m)]),...k(1.85,2.28,.24,.11).slice(0,4),Kt(-2.35)],2.25);let yt=[...[-1,1].map(et=>zt(.21,1.1,et*1.02,1,-1.9,-m)),...[-1,1].map(et=>zt(.11,.7,et*1.02,1,-1.9,-m,0,0,["#4aa8ff","#dff8ff"]))];yt.forEach(et=>At.add(et)),At.live=(et,te,Le)=>ae(yt,et,.55+Math.min(1.6,Le/15)),At.live(0,0,0)}else{let Zt=ct||M,yt=(Re,Bn,pe,Se,Ot,se,Ie=0,Ee=0,rn=0)=>a(new ni(0,Re,Bn,6).toNonIndexed(),pe,Se,Ot,se,Ie,Ee,rn),et=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];At=It([Z("#4a3f78"),v(1.9,.26,4.2,.06,it,0,1.02,0),v(1.7,.5,2.9,.1,"#d9ccff",0,1.3,-.5),...k(1.5,2.12,.28,.12),Kt(-2.35)],2.25);let te=_t([a(new ni(.92,.92,3.1,8).toNonIndexed(),"#cfe9ff",0,1.9,-.45,m,0,0),a(new ni(.3,.92,.95,8).toNonIndexed(),"#ffd0ea",0,1.9,1.57,m),yt(.4,1.5,et[2],0,3.1,.6),yt(.3,1.1,et[0],.42,2.9,-.1,0,0,-.4),yt(.3,1.1,et[1],-.42,2.9,-.1,0,0,.4),yt(.36,1.3,et[3],0,3.05,-.9,-.25),yt(.3,1,et[4],.4,2.85,-1.6,-.2,0,-.35),yt(.3,1,et[0],-.4,2.85,-1.6,-.2,0,.35)].map(Re=>(Re.computeVertexNormals(),Re)),Zt);te.castShadow=!0,At.add(te);let Le=[[1,2.4,.9],[-1,2.1,.1],[1,1.8,-.9],[-.9,2.8,-1.7],[0,3.9,.6],[0,2.5,1.9]].map((Re,Bn)=>{let pe=_t([Vt(.16,et[Bn%5],0,0,0,0,0,0,.02),Vt(.16,"#ffffff",0,0,0,0,m,0,.02)],q);return pe.position.set(...Re),pe.ph=Bn,At.add(pe),pe}),Ke=new je;At.live=Re=>{Zt!==M&&(Ke.setHSL((rt()?.1:Re*.09)%1,.55,.8),Zt.color.copy(Ke)),Le.forEach(Bn=>{let pe=rt()?.6:Math.max(0,Math.sin(Re*2.3+Bn.ph*1.9))**3;Bn.scale.setScalar(.01+pe*1.3),Bn.rotation.y=Re})},At.live(1)}return At}function Wt(Lt,it){let ne=[Kt(-1.4)],qt=(yt="#23262b")=>v(1.7,.36,2.5,.12,yt,0,.75,0),At;if(Lt===10){At=It([...Xe(it,2.6),...ke("#ffb02e",1,1.45,1.2,1.9,.3),...Ye("#22252b",9,.4),...[0,1,2,3].map(et=>a(_(.24,8),et%2?"#ff7a1f":"#ffd23f",Math.sin(et*2.4)*.4,1.82,(et-1.5)*.55))],1.3);let yt=[-.7,0,.7].map((et,te)=>zt(.2,.62,(te-1)*.3,1.85,et));return yt.forEach(et=>At.add(et)),At.live=(et,te,Le)=>ae(yt,et,.8+Math.min(.8,Le/30)),At.live(0,0,0),At}if(Lt===11){At=It([qt("#17181c"),v(1.84,.5,2.5,.12,"#1c2a4a",0,1.15,0),v(1.88,.16,2.45,.04,it,0,1.15,0),...[-.72,0,.72].flatMap(et=>[a(x(.5,.5,1.1,22),"#3a3f46",0,1.9,et),a(x(.52,.52,.5,22),"#ffe23f",0,1.9,et),a(x(.16,.16,.26,12),"#dfe6ec",0,2.55,et)]),...ne],1.3);let yt=[$e([0,2.68,.72],[0,2.68,0],.35),$e([0,2.68,0],[0,2.68,-.72],.35)];return yt.flat().forEach(et=>At.add(et)),At.live=et=>Ue(yt,et+.4),At.live(0),At}if(Lt===12)return At=It([...Xe(it,2.6)],1.3),At.add(_t([...Ye("#fff",13,.34),...[-.5,.4].map(yt=>v(.9,.3,.45,.06,"#fff",yt>0?.2:-.2,2.02,yt,0,.4)),v(.24,.8,2.66,.07,"#fff",.9,1.45,0),v(.24,.8,2.66,.07,"#fff",-.9,1.45,0),...[-1.3,1.3].map(yt=>v(2,.8,.24,.07,"#fff",0,1.45,yt))],T),D([v(2.06,.26,2.4,.05,it,0,1.3,0)])),At;if(Lt===13)return It([qt(),v(1.84,1.85,2.5,.3,"#f7f5ef",0,1.8,0),...[1.05,1.52,1.99,2.46].map(yt=>v(1.88,.235,2.44,.04,"#c9252f",0,yt,0)),...nt(3,2.2,.5,-.72,.72,.48),v(1.3,.18,2.2,.08,"#25408f",0,2.76,0),v(1.9,.14,2.4,.03,it,0,.98,0),...ne],1.3);if(Lt===14){At=It([v(1.2,.3,2.3,.08,"#33373d",0,1,0),v(1.8,.5,2.5,.14,it,0,1.75,0),...z(et=>v(.16,.5,2.5,.05,it,et*.82,2.15,0)),...[-1.17,1.17].map(et=>v(1.8,.5,.16,.05,it,0,2.15,et)),a(_(.42,14),"#ffd23f",.25,2.3,.5),a(_(.42,14),"#e2382c",-.3,2.3,-.1),a(_(.42,14),"#2f77b8",.25,2.3,-.6),...ne],1.3);let yt=[-1,1].map(et=>{let te=Ne(.86,.56);return te.position.set(et*1.16,.86,0),At.add(te),te});return At.live=(et,te,Le)=>yt.forEach(Ke=>Ke.rotation.x+=te*Le/.86),At}if(Lt===15)return It([qt("#3a3f46"),...z(yt=>[a(x(.44,.44,2.1,22),yt>0?"#dfe6ec":"#f4f6f8",yt*.47,1.42,0,m),a(_(.44,18),yt>0?"#dfe6ec":"#f4f6f8",yt*.47,1.42,1.02),a(x(.46,.46,.2,22),it===wt[5]?"#d3203a":it,yt*.47,1.42,-.3,m)]),a(x(.44,.44,2.1,22),it===wt[5]?"#d3203a":it,0,2.15,0,m),a(_(.44,18),it===wt[5]?"#d3203a":it,0,2.15,1.02),...ne],1.3);let Zt=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];return At=It([...Xe(it,2.6)],1.3),At.add(_t([...Array(8)].map((yt,et)=>{let te=a(new ni(0,.34,1.15-et%3*.2,6).toNonIndexed(),Zt[et%5],(et%2-.5)*.75,1.85,(et>>1)*.62-.93,(et%3-1)*.25,0,(et%2-.5)*-.5);return te.computeVertexNormals(),te}),ct||M)),At}function fe(Lt,it,ne=0){Lt.ups?.removeFromParent();let qt=Lt.ups=new zn;Lt.add(qt);let At=ne===14?.98:1.02,Zt=ne===14?2.55:ne===15?1.75:ne===10?1.5:.85,yt=ne===14?-1.6:-1.95,et=[],te=[];for(let pe=0;pe<it[0];pe++)for(let Se of[-1,1]){let Ot=D([a(x(.13,.17,.75,14),"#c3cbd2",0,0,0,m),a(new Fn(.16,.04,8,16),"#e2b548",0,0,-.36)]);Ot.position.set(Se*At,Zt+pe*.36,yt),qt.add(Ot);let se=zt(.13+it[0]*.012,.62+it[0]*.1,Se*At,Zt+pe*.36,yt-.36,-m);et.push(se),qt.add(se)}if(it[1]){let pe=.85+it[1]*.28,Se=D([a(new Fn(.26,.1,10,18,Math.PI),"#e8433c",0,0,0,m,0,0),...z(Ot=>[a(x(.1,.1,.22,12),"#e8433c",Ot*.26,0,.1,m),a(x(.105,.105,.14,12),"#ffffff",Ot*.26,0,.26,m)])]);Se.scale.setScalar(pe),Se.position.set(0,.58,2.62),qt.add(Se);for(let Ot=0;Ot<it[1];Ot++){let se=_t([a(new Fn(.34,.035,6,20,Math.PI),"#7fd8ff",0,0,0,m)],F);se.position.set(0,.58,3),qt.add(se),te.push(se)}}if(it[2])for(let pe of Lt.wheels||[]){let Se=D([...Array(2+it[2])].map((Ot,se)=>a(new Fn(.15+it[2]*.02,.045,6,14),"#3fc27a",0,se*.1,0,m)));Se.position.set(pe.position.x*1.34,.74,pe.position.z),qt.add(Se)}let Le=null,Ke=null,Re=null,Bn=ne===14?2.75:ne===15?2.3:1.95;if(it[3]){let pe=1.55+it[3]*.5,Se=(Ot,se,Ie,Ee,rn)=>{let pn=new wi;pn.moveTo(0,-se*.5),pn.bezierCurveTo(Ot*.4,-se*.75,Ot*.85,-se*.6,Ot,0),pn.bezierCurveTo(Ot*.9,se*.5,Ot*.4,se*.6,0,se*.5),pn.closePath();let ei=new Yi(pn,{depth:.07,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:1,curveSegments:8});return ei.rotateX(-m),a(ei,Ie,0,Ee,rn)};Le=[-1,1].map(Ot=>{let se=new zn,Ie=D([Se(pe,.95,"#ffffff",.1,.25),Se(pe*.86,.8,"#bfe6ff",.03,-.3),Se(pe*.68,.7,"#ffffff",-.04,-.75),...it[3]>1?[Se(pe*.5,.3,"#ffc933",.2,.3)]:[],...it[3]>2?[a(_(.14,10),"#ffc933",pe*.97,.16,.25)]:[]]);return Ot<0&&(Ie.scale.x=-1),Ie.traverse(Ee=>{Ee.material&&Ot<0&&(Ee.material=Ee.material.clone(),Ee.material.side=zi)}),se.add(Ie),se.position.set(Ot*.86,Bn,-.15),se.s=Ot,qt.add(se),se})}if(it[4]){let pe=.72+it[4]*.14,Se=D([a(x(.1,.1,.9,12),"#e2b548",0,0,-.35,m),a(x(.34,.1,.5,20),"#ff86bd",0,0,.3,m),a(new Fn(.34,.05,8,22),"#ffffff",0,0,.55),a(x(.3,.3,.03,18),"#a8375f",0,0,.5,m),a(_(.24,14),"#5cc8ff",0,.02,-.8),v(.08,.5,.1,.02,"#8b9096",-.05,-.28,-.3)]);Se.scale.setScalar(pe),Se.position.set(ne===14?.72:.92,ne===14?2.95:ne===15?2.75:2.3,ne===14?.9:1.2),Se.rotation.x=-.12,qt.add(Se),Re=[...Array(it[4])].map((Ot,se)=>{let Ie=_t([a(_(.15,10),se%2?"#ffd0ea":"#dff4ff",0,0,0)],F);return qt.add(Ie),Ie}),Re.at9=[Se.position.x,Se.position.y+.1,Se.position.z+.6]}if(it[5]){let pe=new zn,Se=-.72,Ot=ne===14?-1.2:-1.75,se=ne===14?2.6:1.6;qt.add(D([a(x(.05,.06,2,8),"#8b9096",Se,se+1,Ot)]));let Ie=.42+it[5]*.1;pe.add(D([a(new Rs(Ie,18,8,0,Math.PI*2,0,1.15).scale(1,-1,1).rotateX(m),"#ffffff",0,0,Ie*.2),a(new Rs(Ie*1.03,18,8,0,Math.PI*2,0,1.15).rotateX(-m),"#e2b548",0,0,Ie*.16),a(new Fn(Ie*.93,.05,8,24),"#e2b548",0,0,-Ie*.2),a(x(.025,.025,Ie*.9,6),"#8b9096",0,0,-Ie*.3,m)]));let Ee=_t([a(_(.13,10),"#ffd23f",0,0,-Ie*.75)],q);pe.add(Ee),pe.position.set(Se,se+2.1,Ot),pe.rotation.x=.25,pe.lamp=Ee,Ke=pe,qt.add(pe)}return qt.live=(pe,Se,Ot)=>{let se=rt();if(Le)for(let Ie of Le)Ie.rotation.z=Ie.s*(qt.fly?.18+(se?0:Math.sin(pe*7)*.34):.42+(se?0:Math.sin(pe*2)*.05));Ke&&(Ke.rotation.y=se?.6:pe*1.1,Ke.lamp.scale.setScalar(se?1:.75+.45*Math.max(0,Math.sin(pe*5)))),Re&&Re.forEach((Ie,Ee)=>{let rn=se?.3+Ee*.2:(pe*.45+Ee/Re.length)%1;Ie.position.set(Re.at9[0]+Math.sin(rn*7+Ee)*.15,Re.at9[1]+rn*1.1,Re.at9[2]+rn*.5),Ie.scale.setScalar(.4+rn),Ie.visible=rn<.93}),ae(et,pe,.35+Math.min(1.5,Ot/16)),te.forEach((Ie,Ee)=>{let rn=rt()?.5:(pe*.9+Ee/te.length)%1;Ie.scale.setScalar((.8+rn*1.5)*(1+it[1]*.12)),Ie.position.z=2.95+rn*1.5,Ie.visible=rn<.92})},qt.live(0,0,0),qt}let Fe=(Lt,it,ne,qt)=>{Lt.live?.(it,ne,qt),Lt.ups?.live?.(it,ne,qt)};function oe(Lt,it){if(!Lt)return ge(it);if(Lt>9)return Ft(Lt,it);let ne=it===wt[5],qt=bt||(ne?"#d3203a":"#fff7e6"),At=it===wt[6]?"#d3203a":"#23262b",Zt;return Lt===1?Zt=[Z(At),a(x(.8,.8,2.7,32),it,0,1.68,.55,m),a(x(.84,.84,.45,32),"#23262b",0,1.68,1.85,m),a(x(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,m),v(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),v(1.84,.7,.8,.08,u,0,2.2,-1.35),v(2.25,.2,2,.09,it,0,2.95,-1.35),v(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),xt(.24,.24,.55,"#23262b",0,2.6,1.5),xt(.62,.22,.62,"#23262b",0,3.15,1.5),xt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(et=>a(x(.83,.83,.12,32),"#e2b548",0,1.68,et,m)),a(_(.34,16),"#e2b548",0,2.5,.6),xt(.05,.05,.4,"#e2b548",0,2.6,-.2),a(_(.2,12),"#ffd23f",0,2.55,-.2),v(.5,.5,.42,.06,it,0,2.35,2.02),a(x(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,m),...[-3,-2,-1,0,1,2,3].map(et=>v(.13,1.05,.13,.03,it,et*.25,.52,2.42-Math.abs(et)*.07,.62,0,et*-.05)),v(1.75,.16,.2,.04,it,0,.95,2.2),...k(1.86,2.08,.24,.12),Kt(-2.35)]:Lt===2?Zt=[Z(At),v(1.52,1.2,1,.22,it,0,1.5,1.72),v(1.86,2.05,1.15,.16,it,0,1.95,.75),v(1.9,.62,.62,.06,l,0,2.42,.75),v(1.45,.62,.1,.05,l,0,2.42,1.32),v(1.95,.2,1.35,.08,At,0,3.02,.75),v(1.5,1.72,2.35,.14,it,0,1.78,-1.02),v(1.54,.26,2.3,.05,qt,0,1.42,-1.02),v(1.56,.26,.9,.05,qt,0,1.42,1.72),v(1.9,.26,1.17,.05,qt,0,1.42,.75),...[-.5,-1.05,-1.6].map(et=>v(1.56,.5,.36,.04,"#3a3f46",0,2.1,et)),v(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),xt(.16,.16,.3,"#23262b",0,2.85,-.4),...z(et=>[v(.07,.07,4.3,.02,"#e6ebef",et*.88,1.42,-.05),...[-1.9,-.9,1.4].map(te=>v(.06,.62,.06,.02,"#e6ebef",et*.88,1.12,te))]),...N(.72,2.24),a(x(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,m),...k(1.72,2.2,.3,.12),...z(et=>a(x(.07,.13,.4,10),"#e2b548",et*.3,3.2,1.05,m)),Kt(-2.35)]:Lt===3?Zt=[Z(At),v(1.86,1.95,3.3,.42,it,0,1.85,-.5),K(.93,.98,1.35,it,0,1.84,1),K(.8,.6,.95,it,0,1.35,1.5),v(1.89,.2,3.2,.05,qt,0,1.32,-.5),v(1.89,.1,3.2,.03,qt,0,1.6,-.5),v(1.2,.5,.75,.1,l,0,2.38,1.12,-.5),...nt(4,2.24,.52,-1.85,.72,.46),v(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(et=>xt(.18,.18,.24,"#23262b",0,3,et)),a(x(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,m),...k(1.6,2.36,.32,.13),Kt(-2.35)]:Lt===4?Zt=[Z("#5b6068",3.9),v(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),K(.93,.98,2.35,"#f7f9fb",0,1.72,.12),K(.945,.3,2.36,it,0,1.3,.12),v(1.9,.3,2.45,.1,it,0,1.3,-.95),K(.62,.46,1.05,l,0,2.2,.72),...nt(4,2.1,.34,-1.95,.52,.34,l),v(1.1,.1,2.2,.05,it,0,2.72,-.95),...z(et=>K(.16,.1,.3,"#fff6c9",et*.5,1.55,1.98,14)),...k(1.5,2.32,.26,.11),Kt(-2.35)]:Lt===5?Zt=[Z(At),v(1.86,1.75,4.1,.2,it,0,1.82,0),v(1.7,.75,4.3,.22,it,0,1.4,0),v(1.89,.22,4.12,.05,qt,0,1.5,0),v(1.5,.6,.12,.06,l,0,2.3,2.05,-.08),v(1.9,.46,.5,.06,l,0,2.32,1.5),...[-1.5,-.75,0].map(et=>v(1.9,.42,.5,.05,"#3a3f46",0,2.28,et)),v(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...z(et=>[xt(.13,.13,.3,"#a5623c",et*.45,2.95,-.9),v(.08,1.15,.08,.02,"#3a3f46",et*.42,3.2,-.55,.75),v(.08,1.15,.08,.02,"#3a3f46",et*.42,3.9,-.55,-.75)]),v(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...H(1.32,2.18,.6),...k(1.78,2.12,.32,.13),Kt(-2.35)]:Lt===6?Zt=[Z(At,4),v(1.86,1,4.1,.3,it,0,1.35,0),v(1.89,.14,4,.04,"#e2b548",0,1.82,0),v(1.76,1.05,3.9,.22,A,0,2.3,0),...nt(5,2.34,.66,-1.5,.75,.54,u,1.82),v(1.3,.68,.12,.06,u,0,2.36,1.95),v(1.98,.2,4.25,.09,it,0,2.94,0),v(1.2,.26,2.6,.1,A,0,3.12,0),v(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),a(_(.14,10),"#e2b548",0,4.42,-1.85),a(x(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,m),v(1.1,.28,.14,.04,d,0,3.12,1.35),...k(1.58,2.08,.32,.13),Kt(-2.35)]:Lt===7?Zt=[Z("#3a3f46"),v(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),v(1.9,.3,4.22,.04,it,0,1.42,0),...[.95,1.12,2.72].map(et=>v(1.89,.05,4.2,.02,"#98a2ab",0,et,0)),...nt(3,2.22,.62,-1.5,1.05,.62,l),...[-.98,.07].map(et=>v(1.91,1.35,.34,.03,"#e9edf0",0,1.85,et)),v(1.72,.85,.12,.08,l,0,2.3,2.08),v(.95,.26,.1,.04,d,0,2.78,2.1),a(x(.14,.14,.12,18),it,-.28,2.78,2.13,m),v(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),v(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...H(1.1,2.14,.62),...k(1.62,2.12,.32,.13),Kt(-2.35)]:Lt===8?Zt=[Z(At,4.2),v(1.42,1.15,2.3,.2,it,0,1.52,.85),v(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),v(1.86,2.3,1.45,.15,it,0,2.05,-1.2),v(1.9,.72,.85,.07,u,0,2.6,-1.2),v(1.4,.6,.1,.05,u,0,2.62,-.46),v(2.1,.22,1.75,.1,At,0,3.26,-1.2),a(x(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),xt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(et=>v(1.45,.5,.24,.03,"#3a3f46",0,1.6,et)),...N(.74,2.16),...k(1.56,2.02,.26,.12),Kt(-2.3)]:Zt=[Z(At),v(1.8,1.75,2.4,.15,it,0,1.8,-1),v(1.86,2,1.2,.16,it,0,1.95,.65),v(1.9,.62,.7,.06,u,0,2.42,.65),v(1.45,.62,.1,.05,u,0,2.42,1.24),v(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),v(1.84,.24,2.4,.05,qt,0,1.45,-1),...[-.5,-1.1,-1.7].map(et=>v(1.84,.5,.34,.04,"#3a3f46",0,2.1,et)),v(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),xt(.16,.16,.3,"#23262b",0,2.9,-.5),a(x(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),a(x(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),a(x(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),a(x(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...z(et=>[a(_(.3,10),"#ffffff",et*1.15,.42,1.9),a(_(.22,10),"#eef6fb",et*1.3,.62,1.5)]),...k(1.9,1.56,.34,.14),Kt(-2.35)],It(Zt,2.25)}function An(Lt,it){if(Lt>9)return Wt(Lt,it);let ne=bt||(it===wt[5]?"#d3203a":"#fff7e6"),qt=(yt=2.5)=>v(1.7,.36,yt,.12,"#23262b",0,.75,0),At=[Kt(-1.4)],Zt;if(Lt===1)Zt=[...Xe(it,2.6),...[-.45,0,.45].flatMap(yt=>[a(x(.22,.22,2.1,14),"#a5673f",yt,1.5,0,m),a(x(.17,.17,2.14,14),"#ecc899",yt,1.5,0,m)]),...[-.22,.22].map(yt=>a(x(.22,.22,2.1,14),"#8d5a34",yt,1.86,0,m))];else if(Lt===2||Lt===9)Zt=[qt(),a(x(.78,.78,2.3,30),Lt===9?"#f7f9fb":"#d7dde2",0,1.7,0,m),...[-.75,.75].map(yt=>a(x(.81,.81,.16,30),it,0,1.7,yt,m)),xt(.26,.26,.26,"#5b6068",0,2.5,0),...At];else if(Lt===3)Zt=[qt(),v(1.84,1.85,2.5,.3,it,0,1.8,0),v(1.88,.2,2.4,.05,ne,0,1.32,0),...nt(3,2.15,.54,-.72,.72,.48),v(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...At];else if(Lt===4)Zt=[qt(2.3),v(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),v(1.9,.3,2.5,.08,it,0,1.3,0),...nt(4,2.1,.34,-.8,.53,.34,l),v(1.1,.1,2.1,.05,it,0,2.72,0),...At];else if(Lt===5)Zt=[qt(),v(1.84,1.7,2.5,.14,it,0,1.8,0),v(1.88,.2,2.48,.04,ne,0,1.5,0),...[-.7,0,.7].map(yt=>v(1.88,.7,.4,.04,"#e9edf0",0,2,yt)),v(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...At];else if(Lt===6)Zt=[qt(),v(1.84,.8,2.5,.2,it,0,1.25,0),v(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...z(yt=>[-1.05,-.35,.35,1.05].map(et=>v(.12,1.2,.12,.03,A,yt*.8,2.2,et))),v(1.98,.2,2.65,.09,it,0,2.86,0),...z(yt=>[a(_(.4,14),yt>0?"#ffb3c1":"#ffe06b",0,1.95,yt*.62),a(_(.07,8),d,.14,2.02,yt*.62+.36),a(_(.07,8),d,-.14,2.02,yt*.62+.36)]),...At];else if(Lt===7)Zt=[qt(),v(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),v(1.9,.3,2.52,.04,it,0,1.42,0),...nt(2,2.2,.6,-.72,1.44,.6,l),v(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),v(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...At];else if(Lt===8)Zt=[qt(),v(1.75,.24,2.5,.06,"#c98d5c",0,1,0),v(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),v(.8,.75,.8,.06,it,.35,1.5,-.6),v(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...At];else return It([...Xe(it,2.6),...Ye("#22252b",7,.4).map(yt=>yt.scale(1,1,.75))],1.3);return It(Zt,1.3)}return{engineK:oe,tenderK:An,upsK:fe,liveK:Fe,flame3:zt,lick:ae}})(),{N:jt,E:cn}=ue,ri=(l,u,d)=>Math.max(u,Math.min(d,l)),Di=(l,u,d)=>l+(u-l)*d,Co=new URLSearchParams(t.test||""),On=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,Vs=!1,De=(l,...u)=>{try{return t[l]?.(...u)}catch(d){console.warn("explorer",l,d)}},us=l=>De("talk",l),Ws=0,Ea=0,wa=0,Sn;try{Sn=new Sh({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}let cr=Math.min(devicePixelRatio||1,1.5);Sn.setPixelRatio(cr),Sn.shadowMap.enabled=!0,Sn.shadowMap.type=xa,Sn.toneMapping=Hl,Sn.toneMappingExposure=.84;let Tn=new Ji(58,1,.3,420);{let l=new To(Sn);h.environment=l.fromScene(new Ah,.04).texture,h.environmentIntensity=.45,l.dispose()}let Ir=["#bfe6fb","#c6eefb","#ffe0ae","#e6f0f8","#232c5e","#12142c","#bfe6c0","#ffd9a8","#ffd8ea","#2f8fb8","#d3dee8"].map(l=>new je(l)),Xs=["#6fb04a","#ecd08c","#e3b062","#f4f8fc","#33456e","#a3a6b0","#3f8a3f","#8fae52","#f7b4cf","#e6cf94","#93a09a"],Rh=[1,1,1,1,.42,.6,.9,1,1,.8,1];h.background=Ir[0].clone(),h.fog=new ml(Ir[0].clone(),80,250);let qi=new yo("#fff0d4",3);qi.castShadow=!0,qi.shadow.mapSize.set(1024,1024),qi.shadow.bias=-6e-4,qi.shadow.normalBias=.08,Object.assign(qi.shadow.camera,{left:-42,right:42,top:42,bottom:-42,near:5,far:150});let Ta=new Fl("#fff6e6","#7a6a50",.55);h.add(qi,qi.target,Ta);let Sd=(l,u={})=>new oi({color:l,roughness:.95,...u}),ec=.5,Ch=l=>{let u=new mo(l.map(v=>o(v[0],v[2]||0,v[1])),!1,"centripetal");u.arcLengthDivisions=l.length*24;let d=u.getLength(),A=Math.max(2,Math.round(d/ec));return{len:d,n:A,p:u.getSpacedPoints(A)}},nc=(l,u)=>Y(l,u,-3)<0;for(let l of cn)if(l.t=Ch(l.pts),l.len=l.t.len,l.kind==="link"){let u=l.t.p.map(k=>nc(k.x,k.z)),d=u.indexOf(!0),A=u.lastIndexOf(!0);l.wet=[d,A];let v=(d+A)/2,z=(A-d)/2+34;l.t.p.forEach((k,H)=>{let Z=(H-v)/z;Math.abs(Z)<1&&(k.y=6*Math.cos(Z*Math.PI/2)**2)})}let L={},tt=(l,u,d)=>L[l.id+":"+u+":"+d]||(L[l.id+":"+u+":"+d]=(()=>{let A=l.legs[u],v=l.legs[d],z=C,k=z*.42,H=new go(o(l.x+A.dx*z,0,l.z+A.dz*z),o(l.x+A.dx*k,0,l.z+A.dz*k),o(l.x+v.dx*k,0,l.z+v.dz*k),o(l.x+v.dx*z,0,l.z+v.dz*z)),Z=H.getLength(),nt=Math.max(4,Math.round(Z/ec));return{len:Z,n:nt,p:H.getSpacedPoints(nt)}})()),gt=(l,u=1)=>{let d=[];for(let A=0;A<l.length;A+=u){let v=l[Math.max(0,A-1)],z=l[Math.min(l.length-1,A+1)],k=o(z.x-v.x,0,z.z-v.z).normalize();d.push({p:l[A],t:k,s:o(k.z,0,-k.x)}),A+u>=l.length&&A<l.length-1&&(A=l.length-1-u)}return d},ut=(l,u,d=2,A=0)=>{let v=new Un(Et(gt(l,d),$),Tt);return v.receiveShadow=!0,v.castShadow=A>0,v.position.y=A,u.add(v),v},ft=He.map(()=>{let l=new zn;return h.add(l),l}),ye=cn.map(()=>null),Be=new Un(new rr(3e3,3e3),new oi({color:"#3b9fd6",roughness:.35}));Be.rotation.x=-m,Be.position.y=-2.2,h.add(Be);let Me=(l,u,d)=>{let A=1e9;for(let v of cn)if(v.land===d||v.kind==="link"&&re[v.link].includes(d))for(let z=0;z<v.t.p.length;z+=5){let k=v.t.p[z],H=(k.x-l)**2+(k.z-u)**2;H<A&&(A=H)}for(let v of jt)if(v.land===d){let z=(v.x-l)**2+(v.z-u)**2;z<A&&(A=z)}return Math.sqrt(A)},Ce=l=>l.concat(a(y(.74,.74,.24,.04),"#ffe27a",-1.1,1.6,1.5),a(y(.74,.74,.24,.04),"#ffe27a",1.1,1.6,1.5)),Ge=()=>Gt.pine().concat([[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].map(([l,u,d])=>a(he(.75*d,1*d,10),"#ffffff",l,3.35*d,u))),en=l=>()=>j(l),Cn=[[Gt.tree,Gt.tree,Gt.tree,Gt.flower,Gt.flower,Gt.house,Gt.barn,en(0),en(2)],[Gt.palm,Gt.palm,Gt.palm,Gt.parasol,Gt.boat,en(3),()=>Rt.rock("#b9b2a4")],[()=>Rt.cactus(4),()=>Rt.cactus(3),()=>Rt.rock(),()=>Rt.mesa(),Gt.palm,en(8)],[Ge,Ge,Ge,()=>Rt.snowman(),()=>Rt.rock("#c3ccd6"),en(11)],[()=>Rt.lamp(),()=>Rt.lamp(),()=>Ce(Gt.house()),()=>Ce(be("#8fa3d8","#4a3b86")),Gt.tree,en(12)],[()=>Rt.crater(1.6),()=>Rt.crater(2.4),()=>Rt.rock("#8f929c"),()=>Rt.rock("#8f929c"),en(16)],[Gt.jungle,Gt.jungle,Gt.jungle,Gt.palm,Gt.mushroom,Gt.bloom,en(19)],[Gt.jungle,Gt.palm,()=>Rt.rock("#9a8a72"),Gt.egg||(()=>Rt.egg()),()=>Rt.dino("#6f8fd0"),en(22)],[()=>Rt.lolly(),()=>Rt.lolly("#5cb8ff","#ffffff",4.6),()=>Rt.cane(),()=>Rt.cupcake(),Gt.lolly||(()=>Rt.lolly()),en(24)],[()=>Rt.coral(),()=>Rt.coral("#ff9b4a"),()=>Rt.coral("#b06fd0"),()=>Rt.weed(),()=>Rt.weed(),en(28),en(29)],[()=>Rt.tower(10,"#4d7fc0"),()=>Rt.tower(7.6,"#e0705a"),()=>Rt.tower(5.4,"#f0c04a",2.4),()=>Rt.lamp(),()=>Rt.car(),Gt.tree]],Te=l=>Gt[l]?Gt[l]():Rt[l](),ve=(l,u,d=0,A=0,v=0)=>l.map(z=>z.clone().scale(u,u,u).translate(d,A,v)),Ti=[()=>ve([...Gt.windmill(),...xe().map(l=>l.clone().translate(0,5.7,2.05))],1.5),()=>ve(Te("roundhouse"),1),()=>ve(Rt.lighthouse(),1.35),()=>[...ve(Gt.boat(),2.6),...ve(Te("chest"),.8,4.6,0,2)],()=>[...ve(Rt.mesa(),1.6,-1.5,0,0),...ve(Rt.mesa(),1,4,0,2)],()=>[...ve(Gt.pond(),1.7),...ve(Gt.palm(),1.3,-4.5,0,-3),...ve(Gt.palm(),1.1,4.6,0,-3.4)],()=>ve(Te("castle"),1.5),()=>ve(Te("peak"),1.1),()=>ve(Te("circus"),1.7),()=>ve(Te("balloon"),1.5),()=>ve(Rt.rocket(),1.5),()=>[...ve(Te("dome"),1.7),...ve(Rt.crater(1.2),1,6,0,3)],()=>[...[0,1,2,3].map(l=>a(y(9-l*2.1,1.8,9-l*2.1,.12),l%2?"#c3b68e":"#a99c74",0,.9+l*1.8,0)),a(y(1.9,2.6,1.9,.1),"#7a6f50",0,8.4,0),a(y(2,7,1,.05),"#d8cca2",0,3,3.6,-.55),...ve(Gt.jungle(),.9,6,0,-4)],()=>[...ve(Gt.jungle(),1.9),...ve(j(18),1,3.4,0,3.6),...ve(j(18),.8,-3.6,0,3.4),...ve(j(20),.8,0,7.6,1)],()=>ve(Rt.volcano(),1.5),()=>[...ve(Te("egg"),1.5,-2,0,0),...ve(Te("egg"),1.1,2.6,0,1.6),...ve(Rt.dino(),.95,1.6,0,-4)],()=>ve(Rt.cupcake(),2.4),()=>[...ve(Te("castle").map(l=>{let u=l.attributes.color,d=u.array;for(let A=0;A<d.length;A+=3)d[A]=Math.min(1,d[A]*1.5+.25),d[A+1]*=.75,d[A+2]=Math.min(1,d[A+2]*1.05+.1);return l}),1.4),...ve(Rt.lolly(),1,-6,0,3),...ve(Rt.lolly("#5cb8ff"),1,6,0,3)],()=>[...ve(Rt.coral(),1.8,-2),...ve(Rt.coral("#ff9b4a"),1.5,3,0,-1.5),...ve(Rt.coral("#b06fd0"),1.2,1.5,0,3.8),...ve(Rt.fish(),1.2,0,7.5,1)],()=>[...ve(Gt.boat(),2.7).map(l=>l.rotateZ(.35).translate(0,.4,0)),...ve(Te("chest"),1,5,0,2.5),...ve(Rt.weed(),1.3,-5,0,1)],()=>ve(Te("ferris"),1.5),()=>[...ve(Rt.tower(13,"#6f8fd0",3.4),1,-3),...ve(Rt.tower(9.6,"#e8a23c",3),1,2.6,0,-1),...ve(Rt.tower(6.6,"#5fb08a",2.6),1,1.4,0,3.4)]],ii=[],Kn=[],Ni=new Set,ze=["#efdca2","#f6e3ab","#e6c183","#e9f0f5","#59648f","#8d91a1","#e3cf94","#d2b87f","#fff1f6","#f2e4b8","#cfc7b3"],Zi=["#8cc25c","#f0dba0","#c98d4c","#ffffff","#41567f","#b9bcc9","#57a24e","#a9b85e","#fbd0e1","#efd9a0","#a9b3a8"],kn=[0,.13,.25,.36,.46,.56,.65,.73,.8,.86,.91,.95,.98,1,1.04,1.1],fr=(l,u,d)=>{let A=l*1.7;return ri(.5+.34*Math.sin(u/13+A)*Math.cos(d/15-A)+.26*Math.sin((u+d)/9.5+A*2)+.14*Math.cos((u-d)/6.3+A),0,1)},xi=(l,u,d)=>{let A=ri((l-u)/(d-u),0,1);return A*A*(3-2*A)},na=[5,4.2,6,7,4.5,4,6.5,6.5,6,4,2.4];function Ys(l){let[u,d]=He[l],A=[],v=[],z=[],k={mark(){for(let H of cn)if(H.land===l||H.kind==="link"&&re[H.link].includes(l))for(let Z=0;Z<H.t.p.length;Z+=5){let nt=H.t.p[Z];Math.hypot(nt.x-u,nt.z-d)<135&&A.push([nt.x,nt.z,0])}for(let H of jt)H.land===l&&(A.push([H.x,H.z,0]),H.kind==="loop"&&A.push([H.cx,H.cz,9]),H.kind==="dead"&&A.push([H.x+H.legs[0].dx*6.5,H.z+H.legs[0].dz*6.5,9],[H.x-H.legs[0].dx*4,H.z-H.legs[0].dz*4,6]))},near(H,Z){let nt=1e9;for(let xt of A){let $x=xt[0]-H,$z=xt[1]-Z,$m=nt+xt[2];if($m>0&&$x*$x+$z*$z<$m*$m*1.000001){let K=Math.hypot($x,$z)-xt[2];K<nt&&(nt=K)}}return nt},at(H,Z,nt=k.near(H,Z)){let xt=ie(l,H,Z);return .02+fr(l,H,Z)*na[l]*xi(nt,8.5,21)*xi(xt,3,17)-(xt<5?1.3*xi(5-xt,0,5)+(xt<0?-xt*.32:0):0)},high(H){for(let Z=H*kn.length/2;Z<(H+1)*kn.length/2;Z++)for(let nt=0;nt<kt;nt++){let xt=nt/kt*O,K=Ct[l][nt],N=kn[Z],q=N>1?K+(N-1)*70:K*N,F=u+Math.cos(xt)*q,rt=d+Math.sin(xt)*q,ct=k.near(F,rt);z.push(ct),v.push([F,N>1?-1.3-(q-K)*.33:k.at(F,rt,ct),rt])}},mesh(){let H=kn.length,Z=new Float32Array(v.flat()),nt=new Float32Array(Z.length),xt=[],K=new je(Xs[l]),N=new je(Zi[l]),q=new je(ze[l]),F=q.clone().multiplyScalar(.72),rt=new je;v.forEach(([Ue,Vt,Ne],Ft)=>{let Wt=ie(l,Ue,Ne),fe=Math.sin(Ue/7+Ne/11)*1.3+Math.sin(Ue/3.1-Ne/4.3)*.7;rt.copy(K).lerp(N,ri(Vt/na[l]*.9+.28*Math.sin(Ue/17)*Math.sin(Ne/14)+.12,0,1)),rt.lerp(q,xi(Wt,9.5+fe,5+fe)===0?0:1-xi(Wt,5+fe,9.5+fe)),Vt<-1&&rt.lerp(F,xi(-Vt,1,2)),rt.toArray(nt,Ft*3)});for(let Ue=0;Ue<H-1;Ue++)for(let Vt=0;Vt<kt;Vt++){let Ne=Ue*kt+Vt,Ft=Ue*kt+(Vt+1)%kt;Ue&&xt.push(Ne,Ft,Ne+kt),xt.push(Ft,Ft+kt,Ne+kt)}let ct=new Ei;ct.setAttribute("position",new Xi(Z,3)),ct.setAttribute("color",new Xi(nt,3)),ct.setIndex(xt),ct.computeVertexNormals();let _t=new Un(ct,hr);_t.receiveShadow=!0;let de=[],zt=[],ae=[],ke=new je([4,5].includes(l)?"#5f8fd0":"#7fd8dc"),Ve=new je("#3b9fd6");for(let[Ue,Vt]of[[-1,0],[7,.35],[17,1]])for(let Ne=0;Ne<kt;Ne++){let Ft=Ne/kt*O,Wt=Ct[l][Ne]+Ue;de.push(u+Math.cos(Ft)*Wt,Ue>16?-2.19:-2.12,d+Math.sin(Ft)*Wt),rt.copy(ke).lerp(Ve,Vt).toArray(zt,zt.length)}for(let Ue=0;Ue<2;Ue++)for(let Vt=0;Vt<kt;Vt++){let Ne=Ue*kt+Vt,Ft=Ue*kt+(Vt+1)%kt;ae.push(Ne,Ft,Ne+kt,Ft,Ft+kt,Ne+kt)}let $e=new Ei;return $e.setAttribute("position",new Rn(de,3)),$e.setAttribute("color",new Rn(zt,3)),$e.setIndex(ae),$e.computeVertexNormals(),[_t,new Un($e,qn)]}};return k}let hr=new oi({vertexColors:!0,roughness:.95}),qn=new oi({vertexColors:!0,roughness:.35});function Ui(l){let u=ft[l],[d,A]=He[l];Ni.add(l),c=31+l*17;let v=[],z=Ys(l);v.push(()=>z.mark(),()=>z.high(0),()=>z.high(1),()=>{for(let N of z.mesh())u.add(N)}),v.push(()=>{for(let N of cn)N.land===l&&ut(N.t.p,u)}),v.push(()=>{for(let N of jt)if(N.land===l){if(N.kind==="dead")continue;for(let q=0;q<N.legs.length;q++)for(let F=q+1;F<N.legs.length;F++)ut(tt(N,q,F).p,u,1,.012*(q+F))}});for(let N of jt)N.land===l&&N.kind==="loop"&&v.push(()=>{let q=D(Ti[N.place]());q.position.set(N.cx,0,N.cz),q.rotation.y=Math.atan2(N.x-N.cx,N.z-N.cz),u.add(q),ii[N.place]=q});for(let N of jt)N.land===l&&N.kind==="dead"&&v.push(()=>{let q=N.legs[0],F=[a(x(8.2,8.4,.36,40),"#8a5a33",0,0,0),a(x(7.6,7.6,.4,40),"#d9b07a",0,.02,0)],rt=D(F);rt.position.set(N.x+q.dx*6.5,-.02,N.z+q.dz*6.5),u.add(rt);let ct=D([a(y(3.6,.5,.5,.1),"#d8342b",0,1.5,0),a(y(.4,1.6,.4,.05),"#f4f1ea",-1.2,.8,.1),a(y(.4,1.6,.4,.05),"#f4f1ea",1.2,.8,.1),a(_(.32),"#ffd23f",-1.7,2,0),a(_(.32),"#ffd23f",1.7,2,0)]);ct.position.set(N.x-q.dx*2.4,0,N.z-q.dz*2.4),ct.rotation.y=Math.atan2(q.dx,q.dz),u.add(ct);let _t=D(ve(Te("chest"),.9)),de=-q.dz,zt=q.dx;_t.position.set(N.x-q.dx*4+de*6.5,0,N.z-q.dz*4+zt*6.5),_t.rotation.y=Math.atan2(q.dx,q.dz)-.4,u.add(_t);let ae=D(j(Je[l]));ae.scale.setScalar(1.5),ae.position.set(N.x-q.dx*7,0,N.z-q.dz*7),ae.rotation.y=Math.atan2(q.dx,q.dz),u.add(ae),N.pal=ae,ae.visible=!Ae.friends[l]});let k=ht(l+77),H=(N,q,F=6.2)=>z.near(N,q)>F&&!Z.some(rt=>Math.hypot(rt.x-N,rt.z-q)<6.2),Z=[],nt=[],xt=[];v.push(()=>{let N=0;for(;Z.length<46&&N++<900;){let q=k()*O,F=Math.sqrt(k())*112,rt=d+Math.cos(q)*F,ct=A+Math.sin(q)*F,_t=k()*Cn[l].length|0;ie(l,rt,ct)<8||!H(rt,ct)||Z.push({x:rt,z:ct,y:z.at(rt,ct)-.12,k:_t,r:k()*O,s:.95+k()*.7})}});let K={};for(let N=0;N<7;N++)v.push(()=>{let q=[];Z.forEach(F=>{if(((Math.atan2(F.z-A,F.x-d)/O+1)%1*7|0)!==N)return;let rt=K[F.k]||(K[F.k]=ba(Cn[l][F.k]()));q.push(rt.clone().applyMatrix4(P.compose(o(F.x,F.y,F.z),w.setFromEuler(E.set(0,F.r,0)),o(F.s,F.s,F.s))))}),q.length&&u.add(D(q))});v.push(()=>{let N=[],q=[4,5].includes(l)?"#767c94":l===8?"#e9a6c4":l===2?"#b9743f":l===3?"#c3ccd6":"#a9a596";for(let F=0;F<12;F++){let rt=k()*O,ct=Nt(l,d+Math.cos(rt),A+Math.sin(rt))-1+k()*6,_t=d+Math.cos(rt)*ct,de=A+Math.sin(rt)*ct;if(!(z.near(_t,de)<7)){xt.push({x:_t,z:de,y:-2.4,s:.95});for(let zt=0;zt<2+k()*2;zt++){let ae=.7+k()*1.5;N.push(a(ln(ae,1),q,_t+(k()-.5)*4,-2.2+ae*.25,de+(k()-.5)*4,k()*3,k()*3,0,1,.8,1))}}}for(let F=0;F<40&&nt.length<2;F++){let rt=k()*O,ct=3.4+k()*3.2,_t=Nt(l,d+Math.cos(rt),A+Math.sin(rt))+ct+7+k()*9,de=d+Math.cos(rt)*_t,zt=A+Math.sin(rt)*_t;if(z.near(de,zt)<ct+7||Y(de,zt,ct+5)>=0||nt.some(Ue=>Math.hypot(Ue.x-de,Ue.z-zt)<24))continue;nt.push({x:de,z:zt,q:ct});let ae=9,ke=new ni(ct,ct*1.35,1.7,ae,1),Ve=new ni(ct*1.3,ct*1.8,1,ae,1);for(let Ue of[ke,Ve]){let Vt=Ue.attributes.position;for(let Ne=0;Ne<Vt.count;Ne++){let Ft=1+.17*Math.sin(Math.atan2(Vt.getZ(Ne),Vt.getX(Ne))*3+F);Vt.setX(Ne,Vt.getX(Ne)*Ft),Vt.setZ(Ne,Vt.getZ(Ne)*Ft)}Ue.computeVertexNormals()}N.push(a(ke,Xs[l],de,-1.35,zt),a(Ve,ze[l],de,-2.05,zt));let $e=K.isle||(K.isle=ba(Cn[l][0]()));N.push($e.clone().applyMatrix4(P.compose(o(de-ct*.3,-.55,zt),w.setFromEuler(E.set(0,k()*O,0)),o(1,1,1))))}if(N.length){let F=D(N);F.castShadow=!1,u.add(F)}}),v.push(()=>Fm(l,z,[...Z,...xt],nt)),v.push(()=>Om(l,z,[...Z,...xt],nt)),v.push(()=>Gm(l,z,[...Z,...xt])),Kn.push(...v)}function ds(l){let u=new zn;ye[l.id]=u,h.add(u),ut(l.t.p,u);let d=[];for(let v=l.wet[0]-6;v<=l.wet[1]+6;v+=7){let z=l.t.p[v],k=l.t.p[v-1],H=l.t.p[v+1];if(!z)continue;let Z=Math.atan2(H.x-k.x,H.z-k.z);if(d.push(a(y(3.6,.4,4.2,.05),"#c98a4e",z.x,z.y-.2,z.z,0,Z)),(v-l.wet[0]+6)/7%3===0)for(let nt of[-1.4,1.4])d.push(a(x(.28,.36,z.y+3,8),"#8a5a33",z.x+Math.cos(Z)*nt,(z.y-3)/2,z.z-Math.sin(Z)*nt));for(let nt of[-1.75,1.75])d.push(a(y(.18,.9,.18,.02),"#d8342b",z.x+Math.cos(Z)*nt,z.y+.4,z.z-Math.sin(Z)*nt),a(y(.16,.16,3.9,.02),"#fff6e4",z.x+Math.cos(Z)*nt,z.y+.85,z.z-Math.sin(Z)*nt,0,Z))}let A=[];l.t.p.forEach((v,z)=>{if(z%5||v.y<.25||z>l.wet[0]-3&&z<l.wet[1]+3)return;let k=Y(v.x,v.z,4);A.push(a(new ni(1.9,2.4+v.y*.8,v.y+.1,10),Xs[Math.max(0,k)],v.x,(v.y-.1)/2-.03,v.z))}),d.length&&u.add(D(d)),A.length&&u.add(D(A))}let fi=(()=>{let l=new wi;for(let d=0;d<10;d++){let A=d*Math.PI/5-m,v=d%2?.42:.95;l[d?"lineTo":"moveTo"](Math.cos(A)*v,Math.sin(A)*v)}l.closePath();let u=new Yi(l,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return u.rotateZ(Math.PI),u})(),di=[],Ps="111111051531111305305111111515311221150531222153052111115305111415153133331515211415153333330515222120505399999999999999";for(let l of cn){let u=+Ps[l.id];for(let d=0;d<u;d++){let A=l.t.p[Math.round((d+.6)/(u+.2)*l.t.n)];di.push({x:A.x,y:A.y+3.1,z:A.z,e:l.id,i:di.length})}}let Pr=new nr(fi,new oi({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.55,roughness:.35}),di.length);Pr.frustumCulled=!1,h.add(Pr);let Ih=new Path2D("M-12 -7H4A8 8 0 1 1 -3.500 1.500L-4 0H-12Q-13 0 -13 -1V-6Q-13 -7 -12 -7Z"),ia=new Set(De("whistles")||[]),Lr=[],Lm=new oi({color:"#ffc21f",emissive:"#c98200",emissiveIntensity:.45,roughness:.22,metalness:.55}),Dm=(()=>{let l=[x(.8,.8,.8,18).rotateX(m),y(1.7,.62,.8,.08).translate(-1.05,.49,0),new Fn(.3,.09,6,12).translate(.95,.62,0)].map(u=>{u=u.index?u.toNonIndexed():u;for(let d in u.attributes)["position","normal"].includes(d)||u.deleteAttribute(d);return u});return ba(l)})(),Nm=(()=>{let l=new wi;for(let u=0;u<8;u++){let d=u*Math.PI/4,A=u%2?.2:1.05;l[u?"lineTo":"moveTo"](Math.cos(d)*A,Math.sin(d)*A)}return new Ll(l)})(),Um=new zs({color:"#fffbe0",transparent:!0,depthWrite:!1,side:zi});function Fm(l,u,d,A){let v=ht(l+131),z=[];for(let N of cn)if(N.land===l||N.kind==="link"&&re[N.link].includes(l))for(let q=0;q<N.t.p.length-1;q+=6){let F=N.t.p[q],rt=N.t.p[q+1],ct=Math.hypot(rt.x-F.x,rt.z-F.z)||1;z.push({x:F.x,z:F.z,dx:(rt.x-F.x)/ct,dz:(rt.z-F.z)/ct})}let k=(N,q)=>z.reduce((F,rt)=>{let ct=Math.hypot(rt.x-N,rt.z-q);return ct<F.d?{d:ct,p:rt}:F},{d:1e9}),H=(N,q,F,rt)=>{let ct=l*3+N,_t=new Un(Dm,Lm),de=new Un(Nm,Um);_t.position.set(q,F,rt),_t.castShadow=!0,_t.rotation.y=v()*O,de.position.set(0,.9,0),_t.add(de),ft[l].add(_t),_t.visible=!ia.has(ct),Lr.push({i:ct,m:_t,s:de,L:l,y:F,t:0,near:0})},Z=(N,q,F)=>{let rt=0;for(let ct of z){let _t=Math.hypot(ct.x-N,ct.z-F);if(_t>38||Math.abs((N-ct.x)*ct.dx+(F-ct.z)*ct.dz)<_t*.72||d.some(ae=>{let ke=ri(((ae.x-N)*(ct.x-N)+(ae.z-F)*(ct.z-F))/(_t*_t),0,1);return ke>.02&&Math.hypot(N+(ct.x-N)*ke-ae.x,F+(ct.z-F)*ke-ae.z)<1.9*ae.s&&q+(8-q)*ke<ae.y+4.2*ae.s}))continue;let zt=!1;for(let ae=.12;ae<.9&&!zt;ae+=.13)zt=u.at(N+(ct.x-N)*ae,F+(ct.z-F)*ae)>q+(8-q)*ae;zt||rt++}return rt},nt=d.filter(N=>N.k!==void 0).map(N=>({o:N,...k(N.x,N.z)})).filter(N=>N.d>8.5&&N.d<21).map(N=>{let q=Math.atan2(N.o.z-N.p.z,N.o.x-N.p.x)+(v()<.5?-1:1)*1.02,F=2.1*N.o.s;return{x:N.o.x+Math.cos(q)*F,z:N.o.z+Math.sin(q)*F,w:v()}}).filter(N=>ie(l,N.x,N.z)>5&&!d.some(q=>Math.hypot(q.x-N.x,q.z-N.z)<1.8)).map(N=>({...N,n:Z(N.x,u.at(N.x,N.z)+.8,N.z)})).filter(N=>N.n>4).sort((N,q)=>N.w*8+Math.abs(N.n-7)-q.w*8-Math.abs(q.n-7))[0]||{x:He[l][0],z:He[l][1]};H(0,nt.x,u.at(nt.x,nt.z)+.8,nt.z);let xt=null;for(let N=0;N<kt;N+=2){let q=N/kt*O,F=Ct[l][N]-2.6,rt=He[l][0]+Math.cos(q)*F,ct=He[l][1]+Math.sin(q)*F,_t=k(rt,ct).d,de=Math.abs(_t-22)+v()*12+(d.some(zt=>Math.hypot(zt.x-rt,zt.z-ct)<2.5)?20:0)+(Math.hypot(rt-nt.x,ct-nt.z)<34?40:0)+(Z(rt,.9,ct)>7?0:80);(!xt||de<xt.w)&&(xt={x:rt,z:ct,w:de})}H(1,xt.x,u.at(xt.x,xt.z)+.85,xt.z);let K=A.map(N=>({...N,d:k(N.x,N.z).d})).filter(N=>N.d<40&&Z(N.x+N.q*.5,.4,N.z)>7).sort((N,q)=>N.d-q.d)[0];if(K)H(2,K.x+K.q*.5,.35,K.z);else{let N=null;for(let q=0;q<260;q++){let F=v()*O,rt=Math.sqrt(v())*100,ct=He[l][0]+Math.cos(F)*rt,_t=He[l][1]+Math.sin(F)*rt;if(ie(l,ct,_t)<8||d.some(zt=>Math.hypot(zt.x-ct,zt.z-_t)<3)||Math.hypot(ct-nt.x,_t-nt.z)<26||Math.hypot(ct-xt.x,_t-xt.z)<26)continue;let de=u.at(ct,_t)-(Z(ct,u.at(ct,_t)+.9,_t)>5?0:20);(!N||de>N.y)&&(N={x:ct,y:de,z:_t})}N.y=u.at(N.x,N.z),H(2,N.x,N.y+.9,N.z)}}function Om(l,u,d,A){let v=ht(l+211),z=["chest","barrel","present","toolbox","cupboard","jar"],k=[],H=Lr.filter(nt=>nt.L===l).map(nt=>nt.m.position),Z=(nt,xt,K)=>!d.some(N=>Math.hypot(N.x-nt,N.z-xt)<(N.k===void 0?3:4.2*(N.s||1)))&&!k.some(N=>Math.hypot(N[0]-nt,N[1]-xt)<K)&&!H.some(N=>Math.hypot(N.x-nt,N.z-xt)<5)&&!jt.some(N=>N.land===l&&(N.kind==="loop"&&Math.hypot(N.cx-nt,N.cz-xt)<15||N.kind==="dead"&&Math.hypot(N.x-nt,N.z-xt)<17));for(let nt=0;nt<1600&&k.length<3;nt++){let xt=v()*O,K=Math.sqrt(v())*112,N=He[l][0]+Math.cos(xt)*K,q=He[l][1]+Math.sin(xt)*K,F=u.near(N,q);if(F<7||F>(nt<1e3?19:30)||ie(l,N,q)<6||!Z(N,q,nt<1e3?42:20))continue;k.push([N,q]);let rt=k.length-1,ct=l*3+rt;mi.addBox(ct,z[(l*2+rt*5+(l>>1))%6],N,u.at(N,q)-.05,q,v()*O,1.15,!!Ae.gold[ct],ft[l])}}let Bm,Ph=()=>Bm??=Math.min(...[...Array(33).keys()].map(l=>Ae.jobs[l]||0)),zm=[[2,2,.85,1.6,"Carry the lamb to its mom!"],[28,4,1,1.6,"Bring the fish to the seal!"],["bucket",6,1.15,1.6,"Bring water to the thirsty camel!"],[9,9,.8,1.7,"Carry the baby penguin to its mom!"],["cheese",14,1,1.7,"Bring the cheese to the mouse!"],["battery",16,1.15,1.6,"Bring the battery to the robot!"],["banana",18,1.25,1.6,"Bring the banana to the monkey!"],["egg",21,1.25,1.8,"Carry the egg to the dinosaur!"],["candy",24,1.15,1.6,"Bring the candy to the gingerbread man!"],[29,29,.75,1.8,"Carry the baby turtle to its mom!"],["bone",32,1.2,1.7,"Bring the bone to the puppy!"]],km=[["carousel"],["bell"],["fountain","water"],["lamps"],["fireworks"],["rocket"],["cage"],["fountain","lava"],["fountain","choc"],["pinwheel"],["popcorn"]],Hm=[["log"],["ball","net"],["rock"],["snow","snowman"],["box","pad","lamps"],["meteor"],["log"],["rock"],["gum","net"],["box","pad","fountain","bubble"],["ball","net"]];function Gm(l,u,d){let A=ht(l+307),[v,z]=He[l],k=[],H=Lr.filter(Ft=>Ft.L===l).map(Ft=>Ft.m.position),Z=mi.BOX.filter(Ft=>Ft.g.parent===ft[l]).map(Ft=>Ft.g.position),nt=jt.filter(Ft=>Ft.land===l&&(Ft.kind==="loop"||Ft.kind==="dead")).map(Ft=>Ft.kind==="loop"?[Ft.cx,Ft.cz,17]:[Ft.x+Ft.legs[0].dx*3,Ft.z+Ft.legs[0].dz*3,18]),xt=(Ft,Wt,fe,Fe=0)=>ie(l,Ft,Wt)>6+fe*.5&&u.near(Ft,Wt)>fe+4.2&&!d.some(oe=>Math.hypot(oe.x-Ft,oe.z-Wt)<fe+(oe.k===void 0?1.6:2.6*(oe.s||1)))&&!H.some(oe=>Math.hypot(oe.x-Ft,oe.z-Wt)<fe+2)&&!Z.some(oe=>Math.hypot(oe.x-Ft,oe.z-Wt)<fe+2.4)&&!nt.some(oe=>Math.hypot(oe[0]-Ft,oe[1]-Wt)<fe+oe[2])&&!k.some(oe=>Math.hypot(oe[0]-Ft,oe[1]-Wt)<fe+oe[2]+Fe),K=()=>{let Ft=A()*O,Wt=Math.sqrt(A())*108;return[v+Math.cos(Ft)*Wt,z+Math.sin(Ft)*Wt]},N=(Ft,Wt)=>[Ft,u.at(Ft,Wt)-.05,Wt],q=(Ft,Wt,fe)=>{let Fe=u.at(Ft,Wt);for(let oe=0;oe<8;oe++)if(Math.abs(u.at(Ft+Math.cos(oe*.785)*fe,Wt+Math.sin(oe*.785)*fe)-Fe)>fe*.3)return!1;return!0},F=(Ft,Wt)=>{let fe=1e9,Fe=[0,1];for(let oe of cn)if(oe.land===l)for(let An=0;An<oe.t.p.length;An+=4){let Lt=oe.t.p[An],it=Math.hypot(Lt.x-Ft,Lt.z-Wt);it<fe&&(fe=it,Fe=[(Lt.x-Ft)/it,(Lt.z-Wt)/it])}return Fe},rt=(Ft,Wt,fe)=>{let Fe=null;for(let oe=0;oe<=1.001;oe+=.1){let An=Di(Ft[0],Wt[0],oe),Lt=Di(Ft[1],Wt[1],oe),it=u.at(An,Lt);if(!xt(An,Lt,fe)||Fe!==null&&Math.abs(it-Fe)>.75)return!1;Fe=it}return!0},[ct,_t,de,zt]=Hm[l];if(_t)for(let Ft=0;Ft<5e3;Ft++){let Wt=K(),fe=A()*O,Fe=13+A()*5,oe=[Wt[0]+Math.cos(fe)*Fe,Wt[1]+Math.sin(fe)*Fe],An=u.near(Wt[0],Wt[1]),Lt=Ft>3e3?1.6:2.1;if(An>30||!xt(...oe,3.4)||!rt(Wt,oe,Lt)||Math.abs(u.at(...Wt)-u.at(...oe))>2.2||!q(...oe,2.6))continue;let it;if(de){for(let At=0;At<24&&!it;At++){let Zt=A()*O,yt=[oe[0]+Math.cos(Zt)*9.5,oe[1]+Math.sin(Zt)*9.5];xt(...yt,de==="lamps"?4.6:3.4)&&Math.hypot(yt[0]-Wt[0],yt[1]-Wt[1])>9&&(it=yt)}if(!it)continue;k.push([...it,4.5]);let[ne,qt]=[oe[0]-it[0],oe[1]-it[1]];it=[de,N(...it),Math.atan2(ne,qt),1.15,zt]}k.push([...Wt,5],[...oe,5],[(Wt[0]+oe[0])/2,(Wt[1]+oe[1])/2,5]),mi.addPush(l*3+2,{what:ct,goal:_t,r:ct==="ball"||ct==="gum"?1.7:1.6,p:N(...Wt),to:N(...oe),m:it},ft[l]);break}else{let Ft=[];for(let et of cn)if(et.land===l&&(et.kind==="ring"||et.kind==="dead")&&et.len>18){let te=et.t.p,Le=et.len/et.t.n,Ke=Math.ceil(8.5/Le);for(let Re=Ke;Re<te.length-Ke-(et.kind==="dead"?Math.ceil(9/Le):0);Re+=2){if(l===Pa.land&&Math.hypot(te[Re].x-Pa.x,te[Re].z-Pa.z)<52)continue;let Bn=0;for(let pe of[1,-1]){let Se=te[Re-1],Ot=te[Re+1],se=Math.hypot(Ot.x-Se.x,Ot.z-Se.z),Ie=-(Ot.z-Se.z)/se*pe,Ee=(Ot.x-Se.x)/se*pe;!d.some(rn=>Math.hypot(rn.x-te[Re].x-Ie*6,rn.z-te[Re].z-Ee*6)<4.4)&&u.near(te[Re].x+Ie*6.6,te[Re].z+Ee*6.6)>5.4&&Math.abs(u.at(te[Re].x+Ie*6,te[Re].z+Ee*6)-te[Re].y)<1.2&&Bn++}Math.abs(te[Re].y)<.2&&Bn&&Ft.push([et,Re,Bn,(et.kind==="ring"?0:.8)+A()*.6-Bn])}}Ft.sort((et,te)=>et[3]-te[3]);let[Wt,fe]=Ft[0],Fe=Wt.t.p,oe=[],An=Wt.len/Wt.t.n,Lt=Math.ceil(16/An);for(let et=Math.max(1,fe-Lt);et<Math.min(Fe.length-1,fe+Lt);et+=2){let te=Fe[et-1],Le=Fe[et+1],Ke=Math.hypot(Le.x-te.x,Le.z-te.z);oe.push([Fe[et].x,Fe[et].z,-(Le.z-te.z)/Ke,(Le.x-te.x)/Ke])}let it=Fe[fe-1],ne=Fe[fe+1],qt=Math.hypot(ne.x-it.x,ne.z-it.z),At=-(ne.z-it.z)/qt,Zt=(ne.x-it.x)/qt,yt=d.some(et=>Math.hypot(et.x-Fe[fe].x-At*6,et.z-Fe[fe].z-Zt*6)<4.4)||u.near(Fe[fe].x+At*6.6,Fe[fe].z+Zt*6.6)<5.4?-1:1;k.push([Fe[fe].x,Fe[fe].z,9]),mi.addPush(l*3+2,{what:ct,r:ct==="log"?1.15:1.6,p:[Fe[fe].x,Fe[fe].y+.5,Fe[fe].z],ry:Math.atan2(ne.x-it.x,ne.z-it.z)+.3,pts:oe,rest:N(Fe[fe].x+At*yt*6.6,Fe[fe].z+Zt*yt*6.6)},ft[l])}let[ae,ke]=km[l];for(let Ft=0;Ft<5e3;Ft++){let Wt=K(),fe=Ft<3e3?5:4,[Fe,oe]=F(...Wt),An=[Wt[0]+Fe*7.4,Wt[1]+oe*7.4];if(!(u.near(...Wt)>(Ft<2500?26:40)||!xt(...Wt,fe,6)||!xt(...An,1.6)||!q(...Wt,3.4))){k.push([...Wt,6],[...An,3]),mi.addLever(l*3+1,{p:N(An[0]+oe*2.4,An[1]-Fe*2.4),ry:Math.atan2(Fe,oe),m:[ae,N(...Wt),Math.atan2(Fe,oe),1.25,ke]},ft[l]);break}}let[Ve,$e,Ue,Vt,Ne]=zm[l];for(let Ft=0;Ft<6e3;Ft++){let Wt=K(),fe=K(),Fe=Math.hypot(Wt[0]-fe[0],Wt[1]-fe[1]),oe=Ft<4e3?0:14;if(!(Fe<24-oe||Fe>58+oe||u.near(...Wt)>17+oe||u.near(...fe)>24+oe||!xt(...Wt,2.2,Ft<3e3?8:1)||!xt(...fe,3.4,4))){mi.addCarry(l*3,{item:Ve,who:$e,s:Ue,gs:Vt,say:Ne,p:N(...Wt),to:N(...fe),at:(An,Lt)=>u.at(An,Lt)-.05},ft[l]);break}}}function Ed(l,u){let d=null,A=innerWidth,v=innerHeight;for(let k of Lr){if(!k.m.visible||k.t||k.near<=0||(Hn.copy(k.m.position).project(Tn),Hn.z>1))continue;let H=Math.hypot((Hn.x+1)/2*A-l,(1-Hn.y)/2*v-u);H<Math.max(44,1.6*v/k.near)&&(!d||H<d.d)&&(d={o:k,d:H})}if(!d)return!1;d.o.t=.001,ia.add(d.o.i),De("good"),Ae.bonus=(Ae.bonus||0)+10,Fr(),Ls();let z=[0,1,2].filter(k=>ia.has(d.o.L*3+k)).length;return Ri(z===3?"All 3 golden whistles! +10":"A golden whistle! "+z+" of 3 +10","big",3.4,!0),zo(d.o.m.position),De("whistle",d.o.i),Nr=!0,!0}function wd(l){let u=Tn.position;for(let d of Lr){if(!d.m.visible)continue;let A=d.m.position.distanceTo(u);if(d.near=A<62?A:0,d.t){d.t+=l,d.m.position.y=d.y+d.t*9,d.m.rotation.y+=l*14,d.m.scale.setScalar(Math.max(.01,1+d.t*1.4-Math.max(0,d.t-.55)*5)),d.t>1&&(d.m.visible=!1);continue}if(!d.near){d.s.visible=!1;continue}let v=(pi*.42+d.i*.37)%1,z=On?.5:v<.22?Math.sin(v/.22*Math.PI):0;d.s.visible=z>.02,d.m.rotation.z=On?0:v<.3?Math.sin(v*62)*.16:0,d.s.scale.setScalar(Math.max(.01,z*1.5)),d.s.quaternion.copy(d.m.quaternion).invert().multiply(Tn.quaternion)}}let Ae={places:{},friends:{},stars:{},edges:{},lands:{0:1},seen:{},off:{},happy:{},gold:{},jobs:{}},Td=()=>mi.on?mi.p:Ai[0][0].position,Ls=()=>De("save",JSON.parse(JSON.stringify(Ae)));for(let[l,u]of Object.entries(De("load")||{}))l in Ae&&u&&typeof u=="object"?Ae[l]={...Ae[l],...u}:l==="bonus"&&(Ae.bonus=+u||0);let Aa=l=>Object.keys(l).length,Ad=(()=>{let l=0,u=["#e2b548","#dfe6ec","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff5c5c"],d=["#ff5c5c","#ffb03f","#5fdc78","#5cb8ff","#c58bff"],A=I=>[-1,1].flatMap(R=>I(R)),v=(I,R,dt,le,Xt,We,on,Pn,Wn=0,mn=0,si=0)=>a(y(I,R,dt,le),Xt,We,on,Pn,Wn,mn,si),z="#1a1210",k=(I,R=.45,dt=5)=>{let le=new wi;for(let Xt=0;Xt<dt*2;Xt++){let We=Xt*Math.PI/dt,on=Xt%2?I*R:I;le[Xt?"lineTo":"moveTo"](Math.sin(We)*on,Math.cos(We)*on)}return le.closePath(),le},H=I=>{let R=new wi;return R.moveTo(0,-I),R.bezierCurveTo(-1.6*I,.1*I,-I,1.2*I,-.45*I,I),R.quadraticCurveTo(-.1*I,.9*I,0,.5*I),R.quadraticCurveTo(.1*I,.9*I,.45*I,I),R.bezierCurveTo(I,1.2*I,1.6*I,.1*I,0,-I),R},Z=(I,R=.12)=>{let dt=new Yi(I,{depth:R,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10});return dt.translate(0,0,-R/2),dt},nt=(I,R=1)=>[...[0,1,2,3,4,5].map(dt=>a(_(.2*R,10),I,Math.sin(dt*1.047)*.3*R,Math.cos(dt*1.047)*.3*R,0,0,0,0,1,1,.5)),a(_(.2*R,10),"#ffd23f",0,0,.06*R)],xt=[3.16,3.2,3.12,2.95,2.75,2.84,3.24,3.02,3.36,3.12,3.15,2.62,3.16,2.96,3.24,2.77,2.15],K=[-1.35,-1.35,.75,.55,-1.2,1.3,1,.7,-1.45,.65,-1.35,-.75,-1,.35,-.2,.2,-1.85],N=[2.3,2.3,2.3,2.3,2.42,2.25,2.2,2.2,2.12,2.35,2.3,2.42,2.3,2.3,2.35,2.5,2.2],q=[1.55,1.5,-.4,-1.2,0,0,0,0,1.2,-.5,1.55,0,1.55,-1.2,-.9,0,0],F=[null,I=>[...[-3,-2,-1,0,1,2,3].map(R=>v(.13,.85,.12,.03,I,R*.24,-.45,.1-Math.abs(R)*.07,.6,0,R*-.05)),v(1.6,.14,.16,.04,I,0,-.05,-.08)],()=>A(I=>[a(_(.34,16),"#ffffff",I*.4,1.5,.02),a(_(.18,12),z,I*.38,1.5,.27),a(_(.06,8),"#ffffff",I*.38+.06,1.58,.43)]),()=>nt("#ff86bd",1.25),()=>[a(Z(k(.5)),"#ffd23f")],()=>[a(new $n(.55,.9,20),"#7d93a8",0,.1,.2,m,0,0,1,1,.7),...[-2,-1,0,1,2].map(I=>a(new $n(.08,.2,6),"#ffffff",I*.16,-.12,.38-Math.abs(I)*.07,Math.PI)),a(new $n(.3,.6,4),"#7d93a8",0,.6,-.1,0,0,0,.3,1,1),...A(I=>[a(_(.1,8),"#ffffff",I*.3,.28,.2),a(_(.05,8),z,I*.33,.28,.28)])],()=>[a(_(.42,16),"#f2a65a",0,0,.05),...A(I=>[a(new $n(.16,.32,4),"#f2a65a",I*.25,.4,.05,0,.8,-I*.2),a(_(.06,8),z,I*.15,.08,.44),a(x(.012,.012,.5,4),z,I*.42,-.06,.38,0,0,m+I*.15),a(x(.012,.012,.5,4),z,I*.42,-.14,.38,0,0,m-I*.1)]),a(_(.07,8),"#ff6f91",0,-.05,.48)],()=>[...A(I=>[a(new $n(.32,.6,12),"#ff5fa2",I*.32,0,0,0,0,I*m,1,1,.55)]),a(_(.17,10),"#ffb3d2",0,0,.06)]],rt=[null,I=>[a(x(.62,.34,.55,24),I,0,.2,0),a(x(.5,.5,.06,20),z,0,.47,0)],()=>[a(Z(H(.42),.22),"#ff5c8a",0,.45,0)],()=>[a(x(.3,.3,.2,16),"#ffd23f",0,.1,0),...[...Array(8)].map((I,R)=>a(_(.2,10),"#ffffff",Math.cos(R*.785)*.42,.14,Math.sin(R*.785)*.42,0,0,0,1,.45,1))],()=>[a(x(.5,.42,.34,20,1,!0),"#ffc933",0,.14,0),a(x(.41,.41,.3,20),"#ffc933",0,.13,0),...[...Array(8)].map((I,R)=>a(new $n(.13,.34,6),"#ffc933",Math.cos(R*.785)*.44,.42,Math.sin(R*.785)*.44)),...[...Array(8)].map((I,R)=>a(_(.06,8),R%2?"#d3203a":"#2f77b8",Math.cos(R*.785+.39)*.47,.14,Math.sin(R*.785+.39)*.47))]],ct=(I,R=.2,dt="#f2b632",le=Math.round(I*17))=>{let Xt=new wi,We=Math.PI*2/le;for(let Wn=0;Wn<le;Wn++)for(let[mn,si]of[[-.29,-.075],[-.16,.085],[.16,.085],[.29,-.075]]){let Ii=(Wn+mn)*We;Xt[Wn||mn>-.29?"lineTo":"moveTo"](Math.cos(Ii)*(I+si),Math.sin(Ii)*(I+si))}Xt.closePath();let on=new Jr;if(on.absarc(0,0,.085,0,Math.PI*2,!0),Xt.holes.push(on),I>.5)for(let Wn=0;Wn<4;Wn++){let mn=new Jr;mn.absarc(Math.cos(Wn*m+.785)*I*.55,Math.sin(Wn*m+.785)*I*.55,I*.17,0,Math.PI*2,!0),Xt.holes.push(mn)}let Pn=new Yi(Xt,{depth:R,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});return Pn.translate(0,0,-R/2),a(Pn,dt)},_t=[null,()=>[a(x(.05,.05,1.1,8),"#8a5a33",0,.55,0),v(.05,.45,.75,.02,"#3fc27a",0,.85,-.38)],()=>[a(x(.3,.36,.14,18),"#8a5a33",0,.07,0),a(_(.46,20),"#4aa3e0",0,.6,0),...[[.3,.75,.25],[-.3,.7,.22],[0,.4,-.4],[.3,.45,-.25],[-.1,.95,.15]].map(I=>a(_(.2,10),"#5fc46a",...I,0,0,0,1,.8,1))],()=>[a(x(.3,.34,.14,16),"#d3203a",0,.07,0),a(x(.24,.24,.55,12),"#fff1a8",0,.42,0),...[0,1,2,3].map(I=>v(.05,.58,.05,.01,z,Math.cos(I*m+.78)*.26,.42,Math.sin(I*m+.78)*.26)),a(new $n(.36,.28,12),"#d3203a",0,.83,0),a(new Fn(.12,.03,6,14),z,0,1.03,0)],()=>[v(.8,.6,.7,.04,"#fff3d6",0,.3,0),a(U(.85,1,.5).rotateY(m),"#d9432f",0,.58,0),v(.2,.36,.05,.02,"#6b3f1f",0,.2,.36)],()=>{let I=new wi;return I.moveTo(-.4,-.35),I.lineTo(.4,-.35),I.lineTo(.4,-.1),I.absarc(.5,.02,.15,-2.3,2.3,!1),I.lineTo(.4,.4),I.lineTo(.1,.4),I.absarc(0,.5,.15,-.8,3.94,!1),I.lineTo(-.4,.4),I.closePath(),[a(Z(I,.24),"#a66bdb",0,.4,0)]},()=>[a(x(.42,.46,.16,20),"#33373d",0,.08,0),a(x(.32,.34,.36,18),"#3aa0ff",0,.32,0),a(_(.32,16),"#3aa0ff",0,.5,0)],()=>[v(.75,.75,.75,.08,"#ffd23f",0,.38,0)],()=>[v(.75,.75,.75,.08,"#8fd3f4",0,.38,0)],()=>[a(x(.02,.02,1.1,4),"#ffffff",-.12,.5,0,0,0,.2),a(x(.02,.02,1.1,4),"#ffffff",.12,.55,0,0,0,-.2),a(_(.38,16),"#ff86bd",-.32,1.25,0,0,0,0,1,1.18,1),a(_(.38,16),"#5cc8ff",.34,1.4,.05,0,0,0,1,1.18,1)],()=>[v(.85,.68,.75,.03,"#d99a57",0,.34,0),...[.1,.58].map(I=>v(.9,.1,.8,.02,"#a5713a",0,I,0)),v(.9,.1,.8,.02,"#a5713a",0,.34,0,0,0,.6)],()=>[ct(.5,.2).translate(0,.62,0)],()=>[a(x(.05,.05,.2,6),"#8a5a33",0,.95,0),a(new ma([[.02,.9],[.2,.85],[.27,.6],[.3,.4],[.45,.2],[.44,.16]].map(I=>new Yt(...I)),20),"#ffc933",0,0,0),a(_(.1,10),"#c98a12",0,.16,0)]],de={7:["A","#d3203a"],8:["3","#1c4f8f"]},zt=[()=>Ye("#22252b",9,.4),()=>gn[1](),()=>gn[2](),()=>gn[6](),()=>Ye(jn,11,.34),()=>Ye("#f2b632",9,.38),()=>[-.75,0,.75].flatMap((I,R)=>[a(_(.44,12),"#ef7a1a",(R%2-.5)*.3,1.6,I,0,0,0,1,.8,1),a(x(.05,.07,.2,6),"#3f8a3f",(R%2-.5)*.3,2,I)]),()=>[-.7,0,.7].flatMap((I,R)=>{let dt=["#b5794a","#e8c49a","#8a5636"][R];return[a(_(.36,10),dt,0,1.55,I),a(_(.28,10),dt,0,2.05,I),...A(le=>[a(_(.11,8),dt,le*.22,2.27,I),a(_(.04,6),z,.27,2.1,I+le*.1)]),a(_(.12,8),"#fff0dc",.24,2,I)]})],ae=[null,null,null,()=>gn[0](),()=>gn[3](),()=>gn[9](),()=>[a(x(.42,.42,1.9,18),"#ffffff",0,1.75,-.1,m),a(new $n(.42,.8,18),"#d3203a",0,1.75,1.24,m),...[0,1,2,3].map(I=>v(.07,.5,.55,.02,"#d3203a",Math.cos(I*m+.78)*.5,1.75+Math.sin(I*m+.78)*.5,-.9,0,0,I*m-.78)),a(_(.17,10),"#4aa3cf",0,2.12,.4)],()=>[a(_(.7,14),"#5fae4f",0,1.7,-.2,0,0,0,.8,.8,1.3),a(x(.2,.32,.95,12),"#5fae4f",0,2.35,.65,.45),a(_(.34,12),"#5fae4f",0,2.85,.95,0,0,0,.9,.85,1.3),a(new $n(.24,1,10),"#5fae4f",0,1.7,-1.3,-m),...[-.8,-.35,.1,.5].map((I,R)=>a(new $n(.16,.34,4),"#ffd23f",0,2.35+(R===3?.25:0)-Math.abs(I+.2)*.16,I)),...A(I=>[a(_(.06,8),z,I*.2,2.95,1.2)])],()=>[v(1.55,.3,2.5,.05,"#7a5230",0,1.35,0),...[[-.4,.8,"#ff5fa2"],[.4,.5,"#ffd23f"],[-.35,-.1,"#ffffff"],[.4,-.4,"#b06fd0"],[-.4,-.9,"#f2902f"],[.35,-1,"#e2382c"]].flatMap(([I,R,dt])=>Ze(dt,I,R,.8).map(le=>le.translate(0,1.4,0)))],()=>[a(x(.78,.78,.6,26),"#ffe1ec",0,1.6,0),a(x(.8,.8,.14,26),"#ff86bd",0,1.88,0),a(x(.5,.5,.5,24),"#ffe1ec",0,2.15,0),a(x(.52,.52,.12,24),"#ff86bd",0,2.4,0),...[0,1,2].map(I=>a(x(.04,.04,.35,8),d[I],Math.cos(I*2.1)*.25,2.6,Math.sin(I*2.1)*.25)),...[0,1,2].map(I=>a(_(.07,8),"#ffb020",Math.cos(I*2.1)*.25,2.84,Math.sin(I*2.1)*.25)),...[...Array(8)].map((I,R)=>a(_(.1,8),"#e2382c",Math.cos(R*.785)*.66,1.98,Math.sin(R*.785)*.66))]],ke=(I,R="-13 -13 26 26")=>{let dt=document.createElement("canvas");dt.width=dt.height=128;let le=new Er(dt);le.colorSpace=Bi,le.anisotropy=4;let Xt=new Image;return Xt.onload=()=>{Vs||(dt.getContext("2d").drawImage(Xt,0,0,128,128),le.needsUpdate=!0,l=2)},Xt.src="data:image/svg+xml;charset=utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="${R}">${I}</svg>`),le},Ve=(I,R,dt)=>{let le=document.createElement("canvas");le.width=256,le.height=80;let Xt=le.getContext("2d");dt&&(Xt.fillStyle=dt,Xt.beginPath(),Xt.roundRect(3,3,250,74,18),Xt.fill(),Xt.lineWidth=5,Xt.strokeStyle="#2a1520",Xt.stroke()),Xt.fillStyle=R,Xt.textAlign="center",Xt.textBaseline="middle";let We=54;do Xt.font=`800 ${We}px "Baloo 2","Trebuchet MS",sans-serif`,We-=3;while(Xt.measureText(I).width>226&&We>16);Xt.fillText(I,128,44);let on=new Er(le);return on.colorSpace=Bi,on},$e=(I,R,dt,le,Xt,We)=>{let on=new Un(new rr(R,dt),new oi({map:I,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));return on.position.set(le,Xt,We),on.rotation.y=le>0?m:-m,on},Ue=new kl,Vt=[null,["#e23b32","#ffd3cc"],["#e2b548","#fff3bd"],["#ffffff","#8b939b"],null],Ne=(I,R,dt=16)=>new $n(I,R,dt),Ft=(I,R,dt=Math.PI*2,le=22)=>new Fn(I,R,8,le,dt),Wt=(I,R,dt=0,le=0,Xt=0)=>I.map(We=>We.scale(R,R,R).translate(dt,le,Xt)),fe=(I,R,dt,le)=>I.map(Xt=>Xt.translate(R,dt,le)),Fe=(I,R)=>I.map(dt=>dt.rotateY(R)),oe=(I,R)=>[...Array(I)].flatMap((dt,le)=>R(le,le/I*Math.PI*2)),An=(I,R,dt,le=.065)=>A(Xt=>[a(_(le,8),z,Xt*I,R,dt)]),Lt=(I="#ff5fa2",R="#ffb3d2")=>[...A(dt=>[a(Ne(.32,.6,12),I,dt*.32,0,0,0,0,dt*m,1,1,.55),v(.17,.5,.07,.03,I,dt*.17,-.34,-.02,0,0,dt*.4)]),a(_(.17,10),R,0,0,.06)],it=()=>[a(Ft(.46,.06,Math.PI),"#ffd23f",0,0,0,-m+.25),...[-2,-1,0,1,2].flatMap(I=>{let R=I*.5,dt=.7-Math.abs(I)*.13,le=Math.sin(R)*.46,Xt=Math.cos(R)*.46-.02;return[a(Ne(.11,dt,8),"#ffd23f",le,dt/2,Xt),a(_(.065,8),I%2?"#5cc8ff":"#ff5fa2",le,dt+.02,Xt)]}),a(_(.1,10),"#ff4f86",0,.16,.53)],ne=()=>[a(x(.12,.12,.3,8),"#8a5a33",0,.15,0),...[[.58,.62,.5],[.45,.55,.85],[.3,.5,1.18]].map(([I,R,dt])=>a(Ne(I,R,14),"#2f9e52",0,dt,0)),...oe(9,(I,R)=>{let dt=I%3,le=[.5,.38,.24][dt],Xt=[.32,.68,1.05][dt];return[a(_(.07,8),d[I%5],Math.cos(R*2.3)*le,Xt,Math.sin(R*2.3)*le)]}),a(Z(k(.2),.07),"#ffd23f",0,1.5,0)],qt=(I=!0)=>[a(_(.42,16),"#ffffff",0,.38,0),a(_(.31,14),"#ffffff",0,.92,0),a(Ft(.25,.07),"#e2382c",0,.7,0,m),a(Ne(.06,.3,8),"#ff9a3c",0,.92,.42,m),...An(.12,1,.27,.045),a(_(.045,6),z,0,.5,.41),a(_(.045,6),z,0,.3,.41),...I?[a(x(.3,.3,.05,16),z,0,1.16,0),a(x(.2,.2,.3,16),z,0,1.3,0),a(x(.21,.21,.08,16),"#e2382c",0,1.21,0)]:[]],At=(I=!0)=>[...oe(7,(R,dt)=>[a(_(.3,10),R%2?"#ef7a1a":"#ff9a3c",Math.cos(dt)*.22,.38,Math.sin(dt)*.22,0,0,0,.85,1.15,.85)]),a(x(.05,.08,.24,8),"#3f8a3f",.03,.78,0,0,0,-.2),...I?[...A(R=>[a(new $n(.1,.14,3),"#3a1a08",R*.17,.48,.47,0,0,0,1,1,.4)]),v(.34,.09,.06,.02,"#3a1a08",0,.26,.48),...[-.1,.1].map(R=>v(.07,.07,.07,.01,"#ff9a3c",R,.3,.49))]:[]],Zt=()=>[a(_(.4,16),"#ffffff",0,.05,0,0,0,0,.85,1,.95),a(_(.27,12),"#ffe6ef",0,-.14,.32),...A(I=>[a(Ne(.1,.28,8),"#ffffff",I*.2,.46,-.02),a(_(.03,6),"#c98aa0",I*.09,-.1,.57)]),a(Ne(.09,.62,10),"#ffc933",0,.66,.2,.32),...An(.27,.1,.27,.07),...["#ff86bd","#b57bea","#5cc8ff","#ffd23f"].map((I,R)=>a(_(.16,8),I,(R%2-.5)*.12,.44-R*.17,-.2-R*.07))],yt=()=>[a(_(.36,14),"#ffffff",0,.62,-.05,0,0,0,.85,.85,1.35),...[[-.18,.24],[.18,.24],[-.18,-.34],[.18,-.34]].map(([I,R])=>a(x(.08,.09,.45,8),"#ffffff",I,.22,R)),...Wt(Zt(),.72,0,1.12,.42),...["#ff86bd","#b57bea","#5cc8ff"].map((I,R)=>a(_(.13,8),I,(R-1)*.07,.68-R*.13,-.58-R*.03,0,0,0,1,1.3,1))],et=(I,R="#ffffff",dt=!1)=>[a(_(.34,12),I,0,.3,-.06),a(_(.28,14),I,0,.76,.08),...A(le=>[dt?a(_(.13,8),"#8a5636",le*.28,.74,.05,0,0,0,.6,1.5,1):a(Ne(.1,.22,4),I,le*.16,1.05,.05),a(_(.1,8),R,le*.17,.1,.25)]),a(_(.1,8),R,0,.69,.31),a(_(.04,6),dt?z:"#ff6f91",0,.73,.41),...An(.11,.83,.33,.045)],te=()=>[a(_(.38,16),"#ffffff",0,0,0),...A(I=>[a(_(.13,10),"#ffffff",I*.17,.55,-.05,0,0,-I*.12,1,2.5,.7),a(_(.07,8),"#ffb3d2",I*.17,.55,.05,0,0,-I*.12,1,3,.5),a(_(.13,8),"#ffffff",I*.1,-.12,.3)]),a(_(.06,8),"#ff86bd",0,-.03,.41),...An(.16,.1,.33),v(.13,.13,.04,.01,"#ffffff",0,-.26,.34)],Le=()=>[v(.8,.6,.8,.04,"#d9c8ff",0,.3,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].flatMap(([I,R])=>[a(x(.17,.17,.85,12),"#c9b2ff",I*.4,.42,R*.4),a(Ne(.24,.42,12),"#ff86bd",I*.4,1.05,R*.4)]),a(x(.2,.2,.5,12),"#efe6ff",0,.8,0),a(Ne(.29,.5,12),"#ff5fa2",0,1.28,0),a(x(.015,.015,.3,4),"#8a5a33",0,1.62,0),v(.02,.12,.2,.01,"#ffd23f",0,1.7,.1),v(.24,.34,.06,.03,"#8a5a33",0,.17,.42),...A(I=>[v(.1,.14,.04,.02,"#5cc8ff",I*.26,.36,.41)])],Ke=()=>[a(x(.34,.38,.1,20),"#ffd9e8",0,.05,0),a(x(.045,.04,.6,8),"#ffe0c2",0,.38,0),a(x(.045,.04,.42,8),"#ffe0c2",.16,.5,0,0,0,1.1),a(x(.44,.5,.07,22),"#ff9fcb",0,.72,0),a(x(.34,.42,.06,22),"#ffc2dd",0,.78,0),a(x(.11,.13,.3,12),"#ff5fa2",0,.92,0),a(_(.15,12),"#ffe0c2",0,1.2,0),a(_(.155,12),"#7a4a2a",0,1.23,-.03),a(_(.08,8),"#7a4a2a",0,1.41,-.03),...A(I=>[a(x(.035,.035,.34,8),"#ffe0c2",I*.2,1.16,0,0,0,-I*.75),a(x(.03,.03,.28,8),"#ffe0c2",I*.2,1.42,0,0,0,I*.7)]),...An(.06,1.2,.14,.022)],Re=(I="#c58bff",R="#ffd23f")=>A(dt=>[a(_(.4,12),I,dt*.42,.24,0,0,0,-dt*.55,1.25,.8,.14),a(_(.3,12),I,dt*.33,-.26,0,0,0,dt*.5,1.15,.85,.14),a(_(.15,8),R,dt*.5,.3,.05,0,0,0,1,1,.3),a(_(.1,8),"#ff86bd",dt*.38,-.3,.05,0,0,0,1,1,.3)]),Bn=()=>[...oe(6,I=>[a(x(.075,.075,.14,10),I%2?"#ffffff":"#e2382c",0,.07+I*.14,0)]),...oe(5,I=>{let R=I/4*Math.PI;return[a(_(.08,8),I%2?"#e2382c":"#ffffff",.17-Math.cos(R)*.17,.86+Math.sin(R)*.17,0)]})],pe=()=>[a(Ne(.3,.75,14),"#e0a45c",0,.37,0,Math.PI),...[["#ff9fcb",-.17,.85,0],["#a8e6cf",.17,.85,.02],["#fff3d6",0,1.1,0]].map(([I,R,dt,le])=>a(_(.27,12),I,R,dt,le)),a(_(.09,8),"#e2382c",0,1.4,0)],Se=(I,R)=>[a(_(.25,14),I,0,.3,0,0,0,0,1,1.28,1),a(Ft(.235,.035),R,0,.34,0,m),a(Ft(.2,.03),R,0,.17,0,m)],Ot=()=>[a(_(.3,14),"#ffffff",0,.62,0),a(x(.3,.36,.5,16),"#ffffff",0,.36,0),...oe(6,(I,R)=>[a(_(.12,8),"#ffffff",Math.cos(R)*.27,.12,Math.sin(R)*.27)]),...An(.11,.66,.27,.055),a(_(.06,8),"#ff86bd",0,.5,.31)],se=(I="#b57bea",R=1)=>Wt([v(.75,.6,.75,.05,I,0,.3,0),v(.82,.16,.82,.04,I,0,.62,0),v(.16,.72,.84,.02,"#ffd23f",0,.35,0),v(.84,.72,.16,.02,"#ffd23f",0,.35,0),...fe(Wt(Lt("#ffd23f","#ffe58a"),.7),0,.9,0)],R),Ie=()=>A(I=>[a(x(.035,.05,.55,6),"#8a5a33",I*.22,.52,-.05,0,0,-I*.5),a(x(.03,.03,.28,6),"#8a5a33",I*.42,.66,-.05,0,0,-I*1.2),a(x(.03,.03,.24,6),"#8a5a33",I*.3,.78,-.05,0,0,I*.3)]);F.push(()=>fe(Wt(Zt(),1.3),0,-.12,.22),()=>[a(_(.38,16),"#a8743f",0,.05,0,0,0,0,.9,1,.95),a(_(.25,12),"#d3a473",0,-.12,.27),a(_(.13,12),"#ff2f2f",0,-.03,.53),...Ie(),...A(I=>[a(_(.12,8),"#a8743f",I*.4,.24,-.05,0,0,-I*.5,1.5,.7,.5)]),...An(.17,.19,.32)],()=>Wt(it(),1,0,-.1,-.3),()=>[...Re(),a(_(.09,8),"#3a2b4a",0,0,.06,0,0,0,1,4,1),...A(I=>[a(x(.015,.015,.3,4),z,I*.1,.48,.06,0,0,-I*.4),a(_(.04,6),z,I*.17,.63,.06)])],()=>Wt(At(),1.15,0,-.45,-.1),()=>[a(Ft(.42,.15),"#2f9e52",0,.05,.02),...oe(8,(I,R)=>[a(_(.07,8),I%2?"#e2382c":"#ffd23f",Math.cos(R)*.42,.05+Math.sin(R)*.42,.16)]),...fe(Wt(Lt("#e2382c","#ff6a5a"),.7),0,-.36,.17)],()=>fe(te(),0,0,.05),()=>[a(Z(H(.46),.2),"#ff4f86")],()=>[a(_(.42,16),"#3fb56a",0,.08,0),a(_(.3,12),"#57cf80",0,-.1,.34,0,0,0,1.1,.75,1),...A(I=>[a(_(.12,10),"#ffffff",I*.2,.36,.2),a(_(.06,8),z,I*.2,.38,.3),a(Ne(.09,.36,8),"#ffd23f",I*.3,.56,-.12,0,0,-I*.35),a(_(.045,6),z,I*.1,0,.62),a(Ne(.05,.13,6),"#ffffff",I*.17,-.3,.5,Math.PI)]),...[0,1,2].map(I=>a(Ne(.1,.24,4),"#ffd23f",0,.56-I*.1,-.1-I*.14))]),rt.push(()=>[a(Ft(.42,.14),"#ffffff",0,.1,0,m),a(Ne(.42,.75,16),"#e2382c",0,.48,0),a(Ne(.2,.5,10),"#e2382c",.17,.84,0,0,0,-1.1),a(_(.14,10),"#ffffff",.42,.76,0)],()=>[a(x(.8,.8,.07,22),"#4a2f73",0,.05,0),a(Ne(.45,.85,16),"#5b3a8c",0,.48,0),a(Ne(.16,.42,10),"#5b3a8c",.07,.98,0,0,0,-.5),a(x(.45,.47,.14,18),"#ff9a3c",0,.15,0),v(.24,.2,.06,.03,"#ffd23f",0,.15,.45)],()=>[...["#5cc8ff","#ffd23f","#ff86bd","#5fdc78"].map((I,R)=>a(x(.4-.1*(R+1)+.001,.4-.1*R,.25,16),I,0,.14+R*.25,0)),a(_(.15,10),"#ff5c8a",0,1.14,0)],()=>fe(Wt(Lt(),1.35),0,.45,0),()=>fe(Wt(pe(),.85),0,0,0),()=>[a(x(.55,.55,.06,20),z,0,.06,0,0,0,0,1.25,1,.8),a(_(.5,16),"#23262b",0,.16,0,0,0,0,1.3,1,.55),a(Ft(.62,.045,Math.PI),"#ffd23f",0,.14,.27,0,0,0,1.02,.8,1),a(_(.15,10),"#ffffff",0,.36,.28),v(.17,.12,.1,.02,"#ffffff",0,.22,.31),...An(.06,.37,.41,.035)],()=>Wt(it(),1.1,0,.05,-.1),()=>[a(x(.62,.62,.07,22),z,0,.05,0),a(x(.42,.38,.7,20),"#33373d",0,.42,0),a(x(.4,.4,.16,20),"#e2382c",0,.18,0)]),u.push("#f2a6a0","#2fd0c4","#e8433c","#3a3f46","#ffffff"),zt.push(()=>[["#ff86bd",-.45,.9],["#ffffff",.4,.8],["#c58bff",0,.35],["#ffd23f",-.5,-.1],["#ff5c5c",.5,-.05],["#ff86bd",0,-.5],["#5cc8ff",-.45,-.95],["#ffffff",.45,-.9]].flatMap(([I,R,dt])=>fe(Ze(I,R,dt,.85),0,1.15,0)),()=>[[-.4,.75,"#ff9fcb"],[.4,.75,"#fff3d6"],[-.4,0,"#c9a2ff"],[.4,0,"#ff9fcb"],[-.4,-.75,"#a8e6cf"],[.4,-.75,"#ffd23f"]].flatMap(([I,R,dt])=>[a(x(.3,.22,.34,12),"#8a5636",I,1.5,R),a(_(.33,12),dt,I,1.74,R,0,0,0,1,.7,1),a(_(.2,10),dt,I,1.96,R,0,0,0,1,.8,1),a(_(.08,8),"#e2382c",I,2.14,R)]),()=>[["#8fd3f4","#ff86bd"],["#ffd23f","#a66bdb"],["#ff9fcb","#ffffff"],["#a8e6cf","#ff7a2e"],["#c9a2ff","#ffd23f"],["#ffb37a","#5cc8ff"]].flatMap(([I,R],dt)=>fe(Wt(Se(I,R),1.2),(dt%2-.5)*.8,1.25,(1-(dt>>1))*.8)),()=>[-.9,-.3,.3,.9].flatMap((I,R)=>fe(Wt(Bn(),1.05),(R%2-.5)*.7-.1,1.25,I)),()=>[["#ff4f86",-.35,.75],["#ffb3d2",.35,.4],["#ff86bd",-.3,0],["#ff4f86",.35,-.4],["#ffb3d2",-.3,-.8]].map(([I,R,dt])=>a(Z(H(.34),.24),I,R,1.75,dt,0,.25)),()=>["#f2a65a","#8b8f99","#ffffff"].flatMap((I,R)=>fe(et(I,R===2?"#ffe0ea":"#ffffff"),0,1.25,(1-R)*.85)),()=>[["#ffb3c7",-.35,.75],["#fff0d9",.35,.4],["#c9a2ff",-.3,-.05],["#8fe0d4",.35,-.45],["#ffb3c7",-.3,-.85]].flatMap(([I,R,dt],le)=>fe(Wt(Fe(oe(5,Xt=>{let We=(Xt-2)*.42;return[a(_(.12,8),I,Math.sin(We)*.22,Math.cos(We)*.24,0,0,0,-We,1,2.4,.8)]}),m+(le-2)*.3),1.45),R,1.58,dt)),()=>[.75,-.1,-.95].flatMap((I,R)=>fe(Wt(qt(R!==1),.85),0,1.2,I)),()=>[...[.6,-.6].flatMap((I,R)=>[a(x(.72,.72,.14,24),"#d99a4b",0,1.62,I,.35),a(x(.63,.63,.15,24),"#ffcf4a",0,1.64,I,.35),...oe(5,(dt,le)=>[a(x(.12,.12,.06,10),"#d3352b",Math.cos(le+R)*.38,1.73-Math.sin(le+R)*.13,I+Math.sin(le+R)*.36,.35)])])]),ae.push(()=>fe(Wt(Le(),1.45),0,1.15,0),()=>[...fe(Wt(ne(),1.25),0,1.15,0),...fe(se("#e2382c",.6),0,1.2,1.05),...fe(se("#3a9ad9",.6),0,1.2,-1.05)],()=>fe(Wt(qt(),1.35),0,1.15,0),()=>[a(x(.85,.9,.2,26),"#b57bea",0,1.35,0),a(x(.1,.1,1.5,10),"#ffc933",0,2.1,0),...oe(8,(I,R)=>[a(new $n(1,.6,3,1,!1,0,Math.PI/4).rotateY(R),I%2?"#ffffff":"#ff86bd",0,3.05,0)]),a(_(.13,10),"#ffd23f",0,3.4,0),...oe(4,(I,R)=>[a(x(.03,.03,1.3,6),"#ffc933",Math.cos(R)*.62,2.1,Math.sin(R)*.62),...fe(Fe(Wt(yt(),.55),-R),Math.cos(R)*.62,1.6+I%2*.2,Math.sin(R)*.62)])],()=>[a(x(.7,.5,.5,20),"#8fe0ff",0,1.5,0),a(x(.74,.74,.1,20),"#ffffff",0,1.78,0),...[["#ff9fcb",-.35,.25],["#8a5636",.35,.25],["#fff3d6",0,-.32]].map(([I,R,dt])=>a(_(.46,14),I,R,2.05,dt)),a(_(.4,14),"#a8e6cf",0,2.5,.02),a(_(.14,10),"#e2382c",0,2.95,0),a(x(.08,.08,.9,10),"#e0a45c",.38,2.6,-.2,0,0,-.4),...[1.25,-1.25].map(I=>a(_(.28,10),I>0?"#ffd23f":"#ff86bd",0,1.55,I))],()=>[v(1.3,1.1,1.5,.05,"#5b4a8c",0,1.75,0),a(U(1.5,1.55,.85).rotateY(m),"#2f2547",0,2.28,0),v(.3,.55,.06,.03,"#2a1a40",0,1.5,.76),...A(I=>[v(.26,.3,.06,.02,"#ffd23f",I*.42,1.95,.76),v(.06,.3,.3,.02,"#ffd23f",I*.66,1.95,-.3),v(.06,.3,.3,.02,"#ffd23f",I*.66,1.95,.35)]),v(.22,.6,.22,.03,"#3a2f57",.4,2.95,-.45),...fe(Wt(Ot(),.85),0,1.2,1.2),...fe(Wt(At(),.75),0,1.2,-1.15)],()=>[v(1,.55,2,.14,"#8a5636",0,1.5,0),a(Ne(.52,.9,4),"#8a5636",0,1.55,1.25,m,m/2,0,1,1,.8),v(1.05,.4,.5,.06,"#a8683f",0,1.9,-.8),v(1.06,.1,2.05,.03,"#ffd23f",0,1.72,0),a(x(.06,.06,1.9,8),"#6b431d",0,2.5,.1),a(x(.75,.75,1,16,1,!0,-.7,1.4),"#ffffff",0,2.55,-.4),a(x(.76,.76,.16,16,1,!0,-.7,1.4),"#e2382c",0,2.72,-.4),a(x(.76,.76,.16,16,1,!0,-.7,1.4),"#e2382c",0,2.38,-.4),v(.04,.3,.5,.01,z,0,3.3,-.15),a(_(.09,8),"#ffffff",.03,3.31,-.15)],()=>fe(Wt(yt(),1.45),0,1.1,0)),_t.push(()=>se(),ne,()=>Wt(At(),1.15),Ke,()=>[a(x(.05,.05,.3,6),"#8b959e",0,.12,0),a(_(.45,18),"#cfd8de",0,.66,0),...oe(26,I=>{let R=1-2*(I+.5)/26,dt=Math.sqrt(1-R*R),le=I*2.4;return[a(_(.085,6),d[I%5],Math.cos(le)*dt*.43,.66+R*.43,Math.sin(le)*dt*.43)]})],()=>Wt(et("#e8c49a","#ffffff",!0),.95),()=>Wt(qt(),.8),()=>Wt(Le(),.72),()=>[a(x(.05,.05,1.3,8),"#8a5a33",0,.65,0),v(.05,.6,.95,.02,"#23262b",0,1,-.5),...A(I=>[a(_(.15,10),"#ffffff",I*.03,1.08,-.5,0,0,0,.35,1,1),v(.03,.07,.5,.01,"#ffffff",I*.035,.86,-.5,.5),v(.03,.07,.5,.01,"#ffffff",I*.035,.86,-.5,-.5)])],()=>Wt(yt(),.8));for(let I of[["#ff6fa8","#ffe0ee"],["#2fc4b8","#d9fff9"],["#5fae4f","#ffffff"],["#ff4f86","#ffffff"],["#5b3a8c","#ffffff"],["#ff86bd","#ffffff"],["#3d8fc4","#ffffff"]])Vt.push(I);let Ee=I=>A(R=>I().map(dt=>dt.rotateY(R*m).translate(R*.17,0,0))),rn={7:()=>Ee(()=>nt("#ff86bd",.75)),8:()=>Ee(()=>[a(Z(H(.24),.05),"#ff4f86")]),9:()=>Ee(()=>[a(Z(k(.33),.05),"#ffc933")]),10:()=>Ee(()=>oe(6,(I,R)=>[a(_(.1,8),d[I%5],Math.cos(R)*.24,Math.sin(R)*.24,0,0,0,0,1,1,.5)]).concat(a(_(.11,8),"#ff4f86",0,0,0,0,0,0,1,1,.6))),11:()=>Ee(()=>[0,1,2].map(I=>v(.08,.64,.05,.02,"#3d8fc4",0,0,.01,0,0,I*Math.PI/3)))},pn=[,,,,,(I,R)=>[a(_(.13,10),["#e2382c","#3fc25f","#ffd23f"][(I+6)%3],0,0,.03)],(I,R)=>[0,1,2].map(dt=>a(Ne(.07,[.42,.3,.5][dt],6),"#d6f0ff",(dt-1)*.17,-[.42,.3,.5][dt]/2+.08,.02,Math.PI)),()=>[a(Z(H(.15),.05),"#ff4f86")],()=>[a(Z(k(.2),.05),"#ffd23f")],()=>Wt(At(),.34,0,-.13,.02),()=>nt("#ff86bd",.42),(I,R)=>oe(5,dt=>[a(_(.065,8),"#ffffff",(dt-2)*.14,-Math.cos((dt-2)*.75)*.1+.03,.03)]),()=>Wt(Lt(),.34)],ei=(I,R,dt,le)=>{let Xt=pn[I.lights];if(Xt)for(let We of[-1,1])for(let on=-2;on<=2;on++)le.push(...Xt(on,We).map(Pn=>Pn.rotateY(We*m).translate(We*(dt+.06),1.82,on*R*.42)))},Gn=[null,()=>[[-.55,2.5,"#ff86bd"],[0,3,"#ffd23f"],[.55,2.55,"#5cc8ff"]].flatMap(([I,R,dt])=>[a(x(.015,.015,R-.6,4),"#ffffff",I*.5,R/2+.25,-.35,0,0,-I*.35),a(_(.4,14),dt,I,R,-.45,0,0,0,1,1.18,1)]),()=>fe(Fe(Wt(Lt(),2),Math.PI),0,.75,-.12),()=>d.flatMap((I,R)=>oe(9,dt=>[v(.16,.05,.34,.02,I,(R-2)*.24+Math.sin(dt*.8+R)*.07,.75-dt*.05+Math.sin(dt*.9+R*1.3)*.12,-.15-dt*.3,Math.cos(dt*.9+R*1.3)*.3)])),()=>[[-.45,-.75],[.1,-1.15],[.5,-.8]].flatMap(([I,R],dt)=>[a(x(.015,.015,-R,4),"#8a7a6a",I/2,.22,R/2,m-.35,0,0),a(x(.17,.17,.38,14),"#cfd8de",I,-.5,R,m,0,.3),a(x(.176,.176,.18,14),d[dt*2],I,-.5,R,m,0,.3)]),()=>[[.16,0,.3],[.24,-.25,.42],[.3,-.55,.6],[.33,-.85,.85],[.27,-1.08,1.1]].map(([I,R,dt])=>a(_(I,12),"#f0842b",0,dt,R)).concat(a(_(.2,12),"#ffffff",0,1.34,-1.2),a(Ne(.14,.3,10),"#ffffff",0,1.55,-1.24)),()=>[...[[.5,-.1,.35],[.42,-.45,.32],[.33,-.8,.36],[.24,-1.1,.5],[.17,-1.33,.7]].map(([I,R,dt],le)=>a(_(I,14),le%2?"#36cdbb":"#2fb8a8",0,dt,R,0,0,0,1,.8,1)),...A(I=>[a(_(.34,12),"#4fe0cd",I*.34,1.05,-1.45,0,0,-I*.7,.75,1.35,.22)])],()=>fe(Fe(Wt(Re("#ff9fcb","#ffffff"),2.3),Math.PI),0,1.15,-.15),()=>[-2,-1,0,1,2].flatMap(I=>[a(x(.02,.02,1.2,4),"#8a7a6a",I*.28,1.05,-.2-Math.abs(I)*.03,0,0,-I*.28),a(Z(k(.26),.06),d[I+2],I*.46,1.75-Math.abs(I)*.14,-.2),a(Z(k(.14),.1),"#ffffff",I*.46,1.75-Math.abs(I)*.14,-.2)]),()=>fe(se("#3a9a4c",1.25),0,.05,-.5)],Vn=(I,R)=>{if(!Gn[R.tail])return;let dt=D(Gn[R.tail]());dt.position.set(0,.95,-1.72),dt.name="tail",I.add(dt)};function Qn(I,R){let dt=I.userData.body;dt.updateWorldMatrix(!0,!1);let le=o(0,9,R),Xt=o(0,-1,0);dt.localToWorld(le),Xt.transformDirection(dt.matrixWorld),Ue.set(le,Xt);let We=Ue.intersectObject(dt,!1)[0];return We?dt.worldToLocal(We.point.clone()).y:0}let Mi=(I,R)=>D([a(x(.5,.5,.26,24),I,0,0,0,0,0,m),a(x(.36,.36,.3,24),R,0,0,0,0,0,m),a(x(.13,.13,.36,12),I,0,0,0,0,0,m),a(y(.33,.65,.14,.02),I),a(y(.33,.14,.65,.02),I)]);function rs(I,R,dt=[0,0,0],le=!1){let Xt=wt[R],We=u[I.trim];bt=I.trim?We:null;let on=me(I.kind,Xt);on.kn=I.kind,bt=null;let Pn=I.kind<2||I.kind===12;if(!I.kind&&I.trim){let mn=on.children.find(si=>si.material===T);mn&&(mn.material=T.clone(),mn.material.color.set(We))}if(ji(on,I.wheels),le)return on;let Wn=new zn;if(on.add(Wn),F[I.front]){let mn=D(F[I.front](I.trim?We:"#e2b548"));mn.position.set(0,I.front===2?1:.98,N[I.kind]+.12),Wn.add(mn)}if(!Pn&&rt[I.chimney]){let mn=K[I.kind]+(K[I.kind]>0?-1.25:1.25),si=Qn(on,mn);if(si>1){let Ii=D(rt[I.chimney](I.trim?We:"#e2b548"));Ii.position.set(0,si-.03,mn),Wn.add(Ii)}}if(Pn&&rt[I.chimney]){let mn=D(rt[I.chimney](I.trim?We:"#e2b548"));mn.position.set(0,I.kind===1?3.72:3.25,q[I.kind]),Wn.add(mn)}if(_t[I.top]){let mn=D(_t[I.top]());mn.position.set(0,xt[I.kind],K[I.kind]);let si=de[I.top];if(si){let Ii=ke(`<text y="1" text-anchor="middle" dominant-baseline="central" style="font:800 24px 'Trebuchet MS',sans-serif" fill="${si[1]}">${si[0]}</text>`);for(let Zs=0;Zs<4;Zs++){let Ss=$e(Ii,.7,.7,0,.38,0);Ss.rotation.y=Zs*m,Ss.position.set(Math.sin(Zs*m)*.381,.38,Math.cos(Zs*m)*.381),mn.add(Ss)}}mn.name="top",Wn.add(mn)}if(I.name){let mn=Ve(I.name,"#2a1520","#fff");for(let si of[-1,1]){let Ii=Or(on,1.2,-1.35,si)||{x:si*.95};Wn.add($e(mn,1.3,.4,Ii.x+si*.015,1.22,-1.35))}}return bs(on,dt),on}let bs=(I,R)=>_n(I,R,I.kn||0);function ji(I,R){R&&I.wheels.forEach((dt,le)=>{let[Xt,We]=Vt[R]||[d[le%5],"#ffffff"],on=rn[R]?D([a(x(.5,.5,.26,24),Xt,0,0,0,0,0,m),a(x(.41,.41,.3,24),We,0,0,0,0,0,m),...rn[R]()]):Mi(Xt,We);dt.geometry=on.geometry})}let pc=(I,R,dt,le)=>{let Xt=new zn;if(I.add(Xt),R.side&&t.sidePic){let We=ke(t.sidePic(R.side));for(let on of[-1,1])for(let Pn of[-.5,.5])Xt.add($e(We,.62,.62,on*(le+.012),1.44,Pn*dt))}if(R.lights){let We=[];for(let on of[-1,1])for(let Pn=-2;Pn<=2;Pn++){let Wn=Pn*dt*.42,mn=on*(le+.06);R.lights===1&&We.push(a(_(.1,10),d[Pn+2],mn,1.86,Wn)),R.lights===2&&We.push(a(new $n(.2,.32,3),d[Pn+2],mn,1.72,Wn,Math.PI,0,0,.25,1,1)),R.lights===3&&Pn%2===0&&We.push(a(x(.12,.12,.26,10),"#fff3b0",mn+on*.06,1.8,Wn),a(new $n(.16,.14,10),"#8a6114",mn+on*.06,2,Wn))}if(R.lights===4)for(let on of[-1,1])for(let Pn=0;Pn<12;Pn++)We.push(a(x(.07,.07,dt*2/12,10),Pn%2?"#e23b32":"#ffffff",on*(le+.05),1.86,(Pn-5.5)*dt*2/12,m));ei(R,dt,le,We),We.length&&Xt.add(D(We))}};function mc(I,R,dt){let le=wt[R],Xt=new zn,We=([3,4,6,7].includes(I.kind)||I.kind>9)&&!I.load,on=rs(I,R,dt),Pn;We?(bt=I.trim?u[I.trim]:null,Pn=qe(I.kind,le),bt=null):Pn=It([...Xe(le,2.6),...zt[I.load]().map(Ii=>I.load&&I.load<3||I.load===3?Ii.scale(.9,1,.82):Ii.scale(1,1,.78))],1.3),ji(Pn,I.wheels),pc(Pn,I,1.2,We?.95:.99);let Wn,mn=I.car;mn<3?Wn=[v(1.75,.36,3.2,.12,"#23262b",0,.75,0),v(1.8,1.75,3.3,.16,"#fff2c2",0,1.8,0),v(1.84,.55,3.3,.05,le,0,1.22,0),...[-1.1,-.37,.37,1.1].map(Ii=>v(1.86,.55,.5,.06,"#bfe9f7",0,2.1,Ii)),v(2,.2,3.5,.1,mn===2?"#ffffff":le,0,2.76,0),...mn===2?[-1.35,-.45,.45,1.35].map(Ii=>v(2.03,.22,.42,.06,le,0,2.76,Ii)):[],...mn===1?[-1.1,0,1.1].map(Ii=>a(Z(k(.42)).rotateX(-m),"#ffd23f",0,2.92,Ii)):[],Kt(1.72),Kt(-1.72)]:Wn=[...Xe(Dn[mn]||le,3.3),...ae[mn]()];let si=It(Wn,1.65);return ji(si,I.wheels),pc(si,I,1.5,mn<3?.94:.99),Vn(si,I),on.position.z=3.1,Pn.position.z=3.1-2.25-1.3-.35,si.position.z=Pn.position.z-1.3-1.65-.35,Xt.add(on,Pn,si),Xt.eng=on,Xt.wheels=[...on.wheels,...Pn.wheels,...si.wheels],Xt}function Or(I,R,dt,le,Xt=!1){let We=I.userData.body;We.updateWorldMatrix(!0,!1);let on=Xt?o(dt,R,6):o(le*4,R,dt),Pn=Xt?o(0,0,-1):o(-le,0,0);We.localToWorld(on),Pn.transformDirection(We.matrixWorld),Ue.set(on,Pn);let Wn=Ue.intersectObject(We,!1)[0];if(!Wn)return null;let mn=We.worldToLocal(Wn.point.clone());return mn.n=Wn.face.normal.clone(),mn}return{buildTrain:mc,tail3:Vn}})();St=h;let Ra=_e[t.kind]?t.kind:0,sa=_e[Ra],Io=t.look?{top:0,side:0,front:0,trim:0,load:0,car:0,steam:0,horn:0,chimney:0,wheels:0,lights:0,tail:0,...t.look,kind:Ra}:null,Ai=Io?(()=>{let l=Ad.buildTrain(Io,t.mine|0,[0,0,0,0,0,0]),[u,d,A]=[...l.children];A.traverse(v=>{v.isMesh&&v.geometry!==Qe&&v.geometry.dispose()});for(let v of[u,d])v.position.set(0,0,0),h.add(v);return[[u,0],[d,4]]})():[[me(Ra,t.color||wt[0]),0],[qe(Ra,t.color||wt[0]),4]],Ca=[2.25,1.3],Po=3.9,Vm=["#2f77b8","#ffc814","#3a9a4c","#f26a1b","#7a3aa3","#e8639a","#19a7a0","#d3203a","#8bbf3a","#5b6fd6","#c98a4e"],Ds=11.45,Fi=[],ur=[2,18,20,17,10,6,0,7,12,3,5],Wm=l=>li[l>>1][l%2],ic=()=>Fi.filter(l=>l.L!==null&&!l.gone).map(l=>l.L),Rd=l=>Object.keys(Ae.off).filter(u=>Ae.off[u]===l+1).map(Number),Xm=l=>[-1,1].flatMap(u=>[-1.02,1.02].map(d=>Qe.clone().translate(d,.5,u*l*.62)));function Lo(l,u){let A=Fi.find(v=>v.L===null&&!v.gone);if(!A){let v=[0,1,2,3,4,5,6,7,8,9,10].find(z=>!Fi.some(k=>k.k===z));A={k:v,v:D([...Xe(Vm[v],3.4),...Xm(1.7)]),o:7.5+Po*Fi.length,L:null,pop:u?1:0},h.add(A.v),Fi.push(A)}return l!==null&&(A.L=l,A.m=D(j(Je[l])),A.m.scale.setScalar(1.05),A.m.position.set(0,1.02,0),A.v.add(A.m),u&&(A.hop=1)),Lh(),A}let sc=()=>Fi.filter(l=>!l.gone),Lh=()=>{Ds=2.25+7.5+Po*(Math.max(1,sc().length)-1)+1.7,vn.length&&Nh()},In=(()=>{let l=0,u=0,d=0,A=0,v=1,z=0,k=null,H=0,Z=0,nt=0,xt=0,K=0,N=1,q=0,F=0,rt=null,ct=0,_t=null,de=null,zt=0,ae=null,ke=null,Ve=0,$e=[],Ue=null,Vt=[0,0,0,0,0,0],Ne=r("fast"),Ft=document.createElement("button"),Wt=document.createElement("div"),fe=document.createElement("style");fe.textContent="#fast{position:relative;overflow:visible;background:linear-gradient(to top,#ff6a1f var(--f,0%),var(--signal) var(--f,0%))!important}#fast i{position:absolute;left:50%;bottom:100%;translate:-50% 0;display:flex;gap:2px;padding-bottom:6px;pointer-events:none}#fast i b{box-sizing:border-box;width:13px;height:13px;border-radius:50%;background:#fff;border:2px solid #2a1520}#fast i b.on{background:#ff6a1f;box-shadow:0 0 0 1px #fff}#bot div:has(>#sky){position:relative}#bot #sky{position:absolute;right:0;bottom:calc(100% + 18px);display:grid;justify-items:end;gap:10px}#bot #sky:not(:has(:not([hidden]))){display:none}@media (max-height:450px){#bot #sky{grid-template-columns:auto auto;direction:rtl}#sky>*{direction:ltr}#bot #sky{bottom:calc(100% + 11px);gap:7px}#sky .rb{width:54px;font-size:12px}}#jump{background:#5fdc78;color:#12351c}#wing{background:#8fd6ff;color:#10324a}#bubb{background:#ffb3da;color:#4a1036}#sky .rest{opacity:.45}#spl{position:fixed;inset:-20%;pointer-events:none;opacity:0;background:repeating-conic-gradient(from 0deg,#fff 0 .5deg,transparent .9deg 5deg,#fff 5.300deg 5.600deg,transparent 6deg 13deg);-webkit-mask:radial-gradient(closest-side,transparent 52%,#000 96%);mask:radial-gradient(closest-side,transparent 52%,#000 96%)}",Ft.className="rb",Ft.id="jump",Ft.hidden=!0,Ft.innerHTML='<svg viewBox="0 0 24 24"><path d="m12 2 8 9h-5v4H9v-4H4z"/><path d="M7 17h10v2H7zm1 3.500h8v2H8z"/></svg>Jump';let Fe=document.createElement("div");Fe.id="sky",Ne.before(Fe);let oe=(Ot,se,Ie)=>{let Ee=document.createElement("button");return Ee.className="rb",Ee.id=Ot,Ee.hidden=!0,Ee.innerHTML='<svg viewBox="0 0 24 24">'+Ie+"</svg>"+se,Fe.append(Ee),Ee},An=oe("bubb","Bubbles",'<circle cx="9" cy="14" r="6.500" fill="none" stroke="currentColor" stroke-width="2"/><path d="M6 13a3 3 0 0 1 3-3" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><circle cx="18" cy="7" r="3.700" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="19" cy="18" r="2" fill="none" stroke="currentColor" stroke-width="1.800"/>'),Lt=oe("wing","Fly",'<path d="M12 13Q7 3 1 5q0 4 3 5-1 3 3 4 0 3 5 2zM12 13q5-10 11-8 0 4-3 5 1 3-3 4 0 3-5 2z"/>');Fe.append(Ft),n.append(fe),r("c").after(Wt),Wt.id="spl";let it=document.createElement("i");Ne.append(it);let ne=()=>5+Vt[0],qt=()=>{it.childElementCount!==ne()&&(it.innerHTML="<b></b>".repeat(ne())),[...it.children].forEach((Ot,se)=>Ot.classList.toggle("on",se<Math.ceil(l-.01))),Ne.style.setProperty("--f",Math.round(l/ne()*100)+"%")},At=()=>K>.55&&N-K>.45,Zt=Ot=>(Ot=Math.max(0,Math.min(1,Ot)),Ot*Ot*(3-2*Ot)),yt=Ot=>Ot>0&&Ot<N?Math.min(Zt(Ot/.9),Zt((N-Ot)/1)):0,et=new ys({transparent:!0,depthWrite:!1,vertexShader:"varying vec3 n9,v9; void main(){ vec4 p=modelViewMatrix*instanceMatrix*vec4(position,1.); n9=normalize(normalMatrix*mat3(instanceMatrix)*normal); v9=normalize(-p.xyz); gl_Position=projectionMatrix*p; }",fragmentShader:"varying vec3 n9,v9; void main(){ vec3 n=normalize(n9); float f=1.-max(0.,dot(n,normalize(v9))); vec3 c=.72+.28*cos(6.283*(f*1.1+n.y*.35+vec3(0.,.33,.67))); float h=smoothstep(.955,.985,dot(n,normalize(vec3(-.45,.6,.66))))+.7*smoothstep(.975,.99,dot(n,normalize(vec3(.4,-.5,.77)))); gl_FragColor=vec4(mix(c,vec3(1.),min(1.,h)),min(1.,.1+.85*pow(f,1.9)+h)); }"}),te=new Rs(1,14,10),Le=new Li,Ke=34,Re=(Ot,se,Ie)=>{let Ee=new Q(0,0,1).applyQuaternion(Ot.quaternion),rn=Ot.localToWorld(new Q(.95,2.2,2.6));$e.length>=Ke&&$e.shift(),$e.push({x:rn.x,y:rn.y,z:rn.z,vx:Ee.x*(se+20*Ie)+(f()-.5)*5,vy:(f()-.2)*2.5,vz:Ee.z*(se+20*Ie)+(f()-.5)*5,l:1.1+Vt[4]*.45+f()*.5,r:(.3+f()*.45)*(1+Vt[4]*.12)*Math.sqrt(Ie),w:f()*6,t:0})},Bn=(Ot,se,Ie,Ee)=>{if(F>0)for(F-=Ot,Ve+=Ot*(9+Vt[4]*4);Ve>1;)Ve--,Re(se,Ie,Ee);if(!$e.length){Ue&&(Ue.visible=!1);return}Ue||(Ue=new nr(te,et,Ke),Ue.frustumCulled=!1,Ue.renderOrder=3,h.add(Ue)),Ue.visible=!0;for(let rn=$e.length-1;rn>=0;rn--){let pn=$e[rn];if(pn.t+=Ot,pn.l-=Ot,rt){let ei=rt.p();if(ei){let Gn=ei.x-pn.x,Vn=ei.y+1.6-pn.y,Qn=ei.z-pn.z,Mi=Math.hypot(Gn,Vn,Qn)||1,rs=Ie+30*Ee;if(pn.t>.15){let bs=1-Math.exp(-Ot*5);pn.vx+=(Gn/Mi*rs-pn.vx)*bs,pn.vy+=(Vn/Mi*rs-pn.vy)*bs,pn.vz+=(Qn/Mi*rs-pn.vz)*bs,pn.l=Math.max(pn.l,.3)}if(Mi<3.6*Ee){let bs=rt;rt=null;for(let ji=0;ji<14;ji++)cs(ei.x+(f()-.5)*3,ei.y+1+f()*2,ei.z+(f()-.5)*3,(f()-.5)*8,3+f()*5,(f()-.5)*8,ji%2?"#dff4ff":"#ffb3da",.7,.5,2);De("air","bandpass",1500,1.5,.03,.004,.03,.05),bs.pop()}}else rt=null}else pn.vx*=1-Ot*.5,pn.vz*=1-Ot*.5,pn.vy+=Ot*1.3;pn.x+=pn.vx*Ot,pn.y=Math.max(pn.y+pn.vy*Ot,.2),pn.z+=pn.vz*Ot,pn.l<=0&&(cs(pn.x,pn.y,pn.z,0,1,0,"#ffffff",.25,.35,0),f()<.4&&De("air","bandpass",1100+f()*900,3,.012,.002,.012,.03),$e.splice(rn,1))}$e.forEach((rn,pn)=>{Le.position.set(rn.x+Math.sin(nt*3+rn.w)*.15,rn.y,rn.z);let ei=rn.r*Math.min(1,rn.t*6+.2),Gn=Math.sin(nt*9+rn.w)*.06;Le.scale.set(ei*(1+Gn),ei*(1-Gn),ei*(1+Gn)),Le.updateMatrix(),Ue.setMatrixAt(pn,Le.matrix)}),Ue.count=$e.length,Ue.instanceMatrix.needsUpdate=!0},pe=(Ot,se,Ie)=>{if(!Vt[5])return;let Ee=Se.G.who?.(),rn=Ee||se.position;if((ct-=Ot)<0){ct=.3;let Gn=null,Vn=[0,70,115,175][Vt[5]];for(let Qn of Se.G.find?.()||[]){let Mi=Math.hypot(Qn.x-rn.x,Qn.z-rn.z);Mi<Vn&&(Vn=Mi,Gn=Qn)}Gn&&(!de||Math.hypot(Gn.x-de.x,Gn.z-de.z)>3)&&(de={x:Gn.x,z:Gn.z},Se.G.tell?.("Something golden is hiding near here!"),[1047,1319].forEach((Qn,Mi)=>De("strike",Qn,.02,.5,Mi*.1,"bell"))),_t=Gn&&{x:Gn.x,y:Gn.y,z:Gn.z,d:Vn}}if(!ae){let Gn=new wi([[0,1],[.72,.1],[.28,.1],[.28,-.85],[-.28,-.85],[-.28,.1],[-.72,.1]].map(Qn=>new Yt(...Qn))),Vn=new Yi(Gn,{depth:.26,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});Vn.translate(0,0,-.13),Vn.rotateX(m),ae=new Un(Vn,new oi({color:"#ffc21f",emissive:"#c98200",emissiveIntensity:.5,roughness:.25,metalness:.5})),h.add(ae),ke=new Un(new ni(.9,1.5,40,16,1,!0).translate(0,20,0),new zs({color:"#ffe27a",transparent:!0,opacity:.2,depthWrite:!1,side:zi,toneMapped:!1})),h.add(ke)}if(ae.visible=!!_t,ke.visible=!!_t&&Vt[5]>2,!_t)return;let pn=1-Math.min(1,_t.d/120),ei=On?0:Math.sin(nt*(3+pn*6))*.22;ae.scale.setScalar((Ee?.7:1.15)*Math.sqrt(Ie)),ae.position.set(rn.x,rn.y+(Ee?4.4:6.1*Ie)+ei,rn.z),ae.lookAt(_t.x,ae.position.y+Math.max(-2.5,Math.min(2.5,(_t.y-rn.y)*.15))+(_t.d<9?-3:0),_t.z),ke.position.set(_t.x,_t.y-1,_t.z),ke.material.opacity=.16+(On?0:Math.sin(nt*4)*.05),(zt-=Ot)<0&&(zt=2.6-pn*1.9,De("strike",2093,.007,.3,0,"bell"))},Se={up:Vt,fly9(){return!Vt[3]||K>0||q>0?!1:(K=N=2.6+Vt[3]*1.7,Se.G.go?.(),De("air","lowpass",420,.6,.07,.12,.25,.5),!0)},shoot(){return!Vt[4]||F>0?!1:(F=.5+Vt[4]*.25,Ve=1,rt=Se.G.aim?.([0,55,80,110][Vt[4]])||null,De("air","bandpass",700,1.2,.04,.03,.12,.3),!0)},bub(Ot,se,Ie){for(let Ee of $e)if((Ee.x-Ot)**2+(Ee.z-Ie)**2<11&&Math.abs(Ee.y-se)<4.5)return!0;return!1},get n(){return l},set n(Ot){l=Ot},get lv(){return u},get air(){return z},most:ne,set(Ot){for(let se=0;se<6;se++)Vt[se]=Math.max(0,Math.min(3,Math.round(+Ot?.[se]||0)));Ft.hidden=!Vt[2],Lt.hidden=!Vt[3],An.hidden=!Vt[4],_t=null,ae&&(ae.visible=!1),ke&&(ke.visible=!1),l=Math.min(l,ne()),qt()},tap(){return l=Math.min(ne(),Math.floor(l+.999)+1),De("air","bandpass",320+l*70,.7,.035+l*.006,.04,.1,.3),qt(),3.2},boost(Ot){return l=Math.max(l,Ot),qt(),3.2},v(Ot,se,Ie,Ee,rn){return!Ie||se===0?l=0:se<0&&l>0&&(l=Math.max(0,l-Ot*1.05)),Ie?(Ee*(1+.11*Vt[0])+l*rn*(1+.07*Vt[0]))*(K>0?1.15:1):0},brake:Ot=>13+Math.max(0,Ot-12)*.75,pull:(Ot,se,Ie)=>{let Ee=Ie+[0,1.45,2.6,4][Vt[1]]*Ie;return Ot*Ot+se*se<Ee*Ee},lift:()=>Vt[1]*2.5,fly(Ot,se){if(Vt[1])for(let Ie=0;Ie<3;Ie++){let Ee=.34+Ie*.07;cs(Ot.x,Ot.y,Ot.z,(se.x-Ot.x)/Ee,(se.y+2-Ot.y)/Ee,(se.z-Ot.z)/Ee,Ie?"#7fd8ff":"#ffd23f",Ee,.8-Ie*.15,0)}},jump(Ot){return!Vt[2]||A>0?!1:(v=.75+Vt[2]*.16,A=v,z=1.1+Vt[2]*1.15,De("strike",220,.05,.3,0,"wood"),De("strike",330,.05,.3,.07,"wood"),!0)},get dy(){return xt},get up2(){return A>0||At()},get wingOn(){return K>0},get bubbles(){return $e.length},get gold(){return _t},G:{},after(Ot,se,Ie,Ee=1){nt+=Ot,u+=(Math.max(0,Math.min(1,(Ie-13*Ee**.5)/24))-u)*(1-Math.exp(-Ot*4));let rn=A;if(xt=0,K>0){K<1.2&&Ie>.5&&Se.G.hold?.()&&(N+=1.2-K,K=1.2);let Gn=N-K;if(K-=Ot,se.forEach((Vn,Qn)=>{let Mi=Gn-Qn*.06,rs=yt(Mi)*(2.3+Vt[3]*1.15)*Ee*(1+(On?0:Math.sin(nt*2.1-Qn*.5)*.05));Vn.position.y+=rs,Qn||(xt+=rs),Vn.rotateX(-(yt(Mi+.05)-yt(Mi-.05))*1.5),On||Vn.rotateZ(Math.sin(nt*1.7-Qn*.4)*.05*yt(Mi))}),K<=0){q=2.5,De("clunk");let Vn=se[0].position;for(let Qn=0;Qn<10;Qn++)cs(Vn.x+(f()-.5)*3,Vn.y+.4,Vn.z+(f()-.5)*3,(f()-.5)*7,1+f()*2,(f()-.5)*7,"#ffffff",.6,.55,3)}else if(!On&&f()<.3){let Vn=se[0].position;cs(Vn.x+(f()-.5)*5,Vn.y+1.5,Vn.z+(f()-.5)*5,0,-1,0,"#ffffff",.6,.3,0)}}else q>0&&(q-=Ot);if(A>0){A-=Ot;let Gn=v-A;if(se.forEach((Vn,Qn)=>{let Mi=(Gn-Qn*.05)/(v-se.length*.05);if(Mi>0&&Mi<1){let rs=Math.sin(Mi*Math.PI)*z*Ee;Vn.position.y+=rs,Qn||(xt+=rs),(Vn.ups||Qn<1)&&Vn.rotateX(-Math.cos(Mi*Math.PI)*.2)}}),A<=0&&rn>0){De("clunk");let Vn=se[0].position;for(let Qn=0;Qn<10;Qn++)cs(Vn.x+(f()-.5)*3,Vn.y+.4,Vn.z+(f()-.5)*3,(f()-.5)*7,1+f()*2,(f()-.5)*7,"#e9dcc4",.6,.55,3)}}se[0].ups&&(se[0].ups.fly=K>0);for(let Gn of se)ee(Gn,nt,Ot,Ie);Bn(Ot,se[0],Ie,Ee),pe(Ot,se[0],Ee),k||(k=new zn,k.F=[tn(.42,2.3,-.5,1.1,0,-m),tn(.42,2.3,.5,1.1,0,-m)],k.add(...k.F),h.add(k));let pn=Math.max(0,l-1.6)/Math.max(1,ne()-1.6),ei=se.filter(Gn=>Gn.visible).at(-1);k.visible=pn>0&&!!ei&&Ie>3,k.visible&&(k.position.copy(ei.position),k.quaternion.copy(ei.quaternion),k.scale.setScalar(Ee),k.translateZ(-((ei.userData.half||1.7)+.25)*Ee),yn(k.F,nt,.35+pn*.95),!On&&f()<pn*.5&&cs(k.position.x,k.position.y+1.1*Ee,k.position.z,(f()-.5)*3,1+f()*2,(f()-.5)*3,f()<.5?"#ffb02e":"#ff6a1f",.5,.35,0)),(nt*8|0)!==((nt-Ot)*8|0)&&(qt(),Lt.classList.toggle("rest",K>0||q>0),An.classList.toggle("rest",F>0)),Wt.style.opacity=On?0:(u*.42).toFixed(2),u>.02&&!On&&(nt*14|0)!==((nt-Ot)*14|0)&&(Wt.style.transform=`rotate(${f()*360|0}deg)`)},cam(){let Ot=Tn.fov===Z?Tn.fov-H:Tn.fov;H=On?0:u*15,Tn.fov=Z=Ot+H,Tn.updateProjectionMatrix()},btn:Ft,wb:Lt,bb:An};return Lt.onclick=()=>{(!Se.G.ok||Se.G.ok())&&Se.fly9()},An.onclick=()=>{(!Se.G.ok||Se.G.ok())&&Se.shoot()},Se})();In.set(t.ups||[t.up?.engine*3,t.up?.magnet*3,t.up?.springs*3]),_n(Ai[0][0],In.up,Ra);let Dr=Io&&Io.tail?new zn:null;Dr&&(Ad.tail3(Dr,Io),h.add(Dr)),In.btn.onclick=()=>{yi==="ride"&&!Ci&&In.jump()};let vn=[],En=0,Zn=0,_i=0,Ia=0,ss=null,ai=null,nn=null,yi="ride",Ki=0,pi=0,Do=0,hn=null,Gv=null,Pa=jt.find(l=>l.land===0&&l.kind==="junction"),No=(l,u)=>{let d=u?[...l.t.p].reverse():l.t.p;vn.push({p:d,len:l.len,n:l.t.n,e:l,dir:u}),vn.length>26&&vn.shift(),Ae.edges[l.id]||(Ae.edges[l.id]=1,Nr=!0);let A=jt[u?l.a:l.b];Ae.seen[A.id]=1,Jm(l,u),ss=null,ai=null},Cd=()=>{let l=vn[vn.length-1];return l.e?{n:jt[l.dir?l.e.a:l.e.b],l:l.dir?l.e.la:l.e.lb}:null},Nr=!0,qs=(l,u)=>{let d=vn.length-1;for(;l<0&&d>0;)d--,l+=vn[d].len;let A=vn[d],v=ri(l/A.len,0,1)*A.n,z=Math.min(A.n-1,Math.floor(v)),k=A.p[z],H=A.p[z+1];return u.lerpVectors(k,H,v-z)},Hn=o(),vi=o(),Ms=o(),ra=o(0,0,1);function Id(){if(Ym(Dh),In.after(Dh,[Ai[0][0],Ai[1][0],...Fi.map(l=>l.v)],Zn),Dr){let l=Fi.filter(d=>!d.gone&&d.v.visible).at(-1)?.v,u=l||Ai[1][0];Dr.visible=!Ci,Dr.position.copy(u.position),Dr.quaternion.copy(u.quaternion),Dr.translateZ(l?0:.38)}}let Dh=0;function Nh(){let l=En;for(let u=0;u<vn.length-1;u++)l+=vn[u].len;for(let u=0;u<24&&l<Ds+4;u++){let d=vn[0],A;if(d.e){let v=jt[d.dir?d.e.b:d.e.a],z=d.dir?d.e.lb:d.e.la,k=v.kind==="dead"?[]:Ut(v,z).map(nt=>nt.leg),H=k.find(nt=>cn[v.legs[nt].edge].kind==="ring")??k.find(nt=>cn[v.legs[nt].edge].kind!=="dead")??k[0];if(H===void 0)break;let Z=tt(v,H,z);A={p:Z.p,len:Z.len,n:Z.n,arc:1,next:d.e.id,from:v,o:z,in:H}}else{let v=cn[d.from.legs[d.in].edge],z=v.b===d.from.id&&v.lb===d.in?0:1;A={p:z?[...v.t.p].reverse():v.t.p,len:v.len,n:v.t.n,e:v,dir:z}}vn.unshift(A),l+=A.len}}let Vv=o(),Wv=o(),Xv=new es,Yv=o(0,1,0);function Ym(l){let u=[...Ai.map(([v,z],k)=>({v,d:Ca[0]+z,h:Ca[k],fly:11-k})),...Fi.map(v=>({v:v.v,d:Ca[0]+v.o,h:1.7,c:v,fly:2.4}))],d=nn&&nn.long&&nn.f||0,A=0;for(let v of Fi){if(v.gone)continue;let z=7.5+Po*A++;v.o+=(z-v.o)*Math.min(1,l*3)}if(u.forEach((v,z)=>{let k=v.d;if(d){let Z=ri(d*1.25-(v.c?Math.min(z,8)*.03:0),0,1),nt=Z*Z*(3-2*Z);v.e=nt,k=Di(k,v.c?k-(Ca[0]+7.5-1.7):Ds-k,nt)}if(qs(En-k+v.h*.6,Hn),qs(En-k-v.h*.6,vi),nn&&!nn.long)for(let Z of[Hn,vi]){let nt=nn.c,xt=Z.x-nt.x,K=Z.z-nt.z,N=nn.a;Z.set(nt.x+xt*Math.cos(N)+K*Math.sin(N),Z.y,nt.z-xt*Math.sin(N)+K*Math.cos(N))}let H=v.v;if(H.position.addVectors(Hn,vi).multiplyScalar(.5),H.position.y+=J-.06,Ms.copy(Hn),Ms.y=H.position.y+(Hn.y-vi.y)*.5,H.lookAt(Ms),z||ra.subVectors(Hn,vi).normalize(),d&&(H.position.y+=Math.sin(v.e*Math.PI)*v.fly,H.rotateY(v.e*Math.PI)),H.wheels)for(let Z of H.wheels)Z.rotation.x+=Zn*l*2;if(v.c){let Z=v.c;Z.pop>0&&(Z.pop=Math.max(0,Z.pop-l*1.6)),Z.gone&&(Z.gone+=l*2.2),H.scale.setScalar(Math.max(.01,Z.gone?1-Math.min(1,Z.gone-1):1-Z.pop**2*(1+Math.sin(Z.pop*9)*.2))),Z.m&&(Z.hop>0&&(Z.hop=Math.max(0,Z.hop-l*1.3)),Z.m.position.y=1.02+(On?0:Math.sin(Z.hop*Math.PI||0)*2.2+Math.abs(Math.sin(pi*3+Z.k*1.7))*.1*Math.min(1,Zn/6)))}}),Fi.some(v=>v.gone>=2)){for(let v of Fi)v.gone>=2&&(h.remove(v.v),v.v.geometry.dispose());Fi=Fi.filter(v=>!(v.gone>=2)),Lh()}}function qm(){let l=vn.length-1,u=En-Ds;for(;u<0&&l>0;)l--,u+=vn[l].len;u=Math.max(0,u),vn=vn.slice(l).reverse().map(d=>({...d,p:[...d.p].reverse(),...d.e?{dir:1-d.dir}:{in:d.o,o:d.in,next:d.from.legs[d.in].edge}})),En=vn[vn.length-1].len-u,sc().forEach((d,A,v)=>d.o=7.5+Po*(v.length-1-A)),Fi.reverse(),ss=null,ai=null,Nh()}let Pd={logs:["stop","Logs on the track! Stop!","Tap the logs!",()=>ve(Gt.logs?Te("logs"):Rt.rock(),1)],rocks:["stop","Rocks on the track! Stop!","Tap the rocks!",()=>[...Rt.rock("#8f979f"),...ve(Rt.rock("#aab0b8"),.8,-1.6,0,1.4)]],drift:["stop","Deep snow ahead! Stop!","Tap the snow!",()=>[[-1.6,0,1.6],[.2,.6,2],[1.9,-.2,1.5],[.4,-1.4,1.5]].map(([l,u,d])=>a(_(d),"#ffffff",l,d*.55,u))],canes:["stop","Candy canes on the track! Stop!","Tap the candy!",()=>[...Rt.cane().map(l=>l.clone().rotateZ(1.4).translate(2.6,.7,0)),...Rt.cane().map(l=>l.clone().rotateZ(1.45).translate(2.4,1.5,1))]],bridge:["stop","The bridge is broken! Stop!","Tap to mend it!",()=>[a(y(4.4,.5,.5,.1),"#d8342b",0,1.6,0),a(y(4.4,.5,.52,.1),"#ffffff",0,2.3,0),a(y(.4,3,.4,.05),"#5a3a20",-1.9,1.5,0),a(y(.4,3,.4,.05),"#5a3a20",1.9,1.5,0),a(_(.4),"#ffb300",-1.9,3.2,0),a(_(.4),"#ffb300",1.9,3.2,0)]],meteor:["stop","Space rocks! Stop!","Tap the space rocks!",()=>[...ve(Rt.rock("#7a5fa8"),1.1),a(_(.5),"#ff8a2a",1,2.2,.4)]],jam:["stop","A car on the track! Stop!","Tap to push it!",()=>ve(Rt.car("#ffd23f"),1.25)],sheep:["toot","A sheep on the track! Blow the whistle!","",()=>ve(j(2),1.5)],trex:["toot","A dinosaur! Blow the whistle!","",()=>Rt.dino("#e0633a","#ffd23f")],octopus:["toot","A giant octopus! Blow the whistle!","",()=>ve(j(27),2.6)],ufo:["toot","A flying saucer! Blow the whistle!","",()=>[a(_(1.5),"#9fdcf3",0,3.6,0),a(_(3),"#b8c4cf",0,3,0,0,0,0,1,.28,1),...[0,1,2,3,4,5].map(l=>a(_(.3),l%2?"#ffd23f":"#e2382c",Math.cos(l*1.047)*2.6,3,Math.sin(l*1.047)*2.6))]],boulder:["run","A giant boulder! Go fast!","",()=>[a(ln(3,1),"#b9743f",0,0,0),a(ln(2.6,1),"#a5632f",.7,.5,.3)]],snowball:["run","A giant snowball! Go fast!","",()=>[a(_(3.1),"#ffffff",0,0,0),a(_(.5),"#cfe0ea",2.6,1,1),a(_(.6),"#cfe0ea",-1,2.6,-1)]],gumball:["run","A giant gumball! Go fast!","",()=>[a(_(3),"#ff5f9e",0,0,0),a(Jt(2.7,.45),"#ffffff",0,0,0)]]},Uh={},Zm=l=>{if(!Uh[l]){let u=D(Pd[l][3]());u.visible=!1;let d=new zn;d.add(u),d.m=u,h.add(d),Uh[l]=d}return Uh[l]};function Jm(l,u){if(hn&&(hn.stage==="chase"&&oa("You got away!"),hn.g.m.visible=!1,hn=null,r("tap").hidden=!0),dr(),l.kind!=="link")return;let[d,...A]=Pd[l.hazard];if(l.times=(l.times||0)+1,l.times>1&&f()<.35)return;let v=Zm(l.hazard);hn={kind:d,name:l.hazard,g:v,stage:"wait",warn:A[0],tap:A[1],d:l.len*(d==="run"?.18:.62),hits:0,t:0,seg:vn[vn.length-1],brave:!0},v.scale.setScalar(1),v.rotation.set(0,0,0),v.m.rotation.set(0,0,0),d!=="run"&&(qs(hn.d,Hn),qs(hn.d+1,vi),v.position.copy(Hn),v.position.y+=J,v.lookAt(vi.x,v.position.y,vi.z),d==="toot"&&hn.name!=="ufo"&&v.rotateY(Math.PI),v.m.visible=!0)}function $m(l){let u=hn;if(!u)return;if(vn[vn.length-1]!==u.seg){u.stage==="chase"&&oa("You got away!"),u.g.m.visible=!1,hn=null,dr(),r("tap").hidden=!0;return}let d=u.d-En;if(u.t+=l,u.kind==="run"){if(u.stage==="wait"&&En>u.d&&(u.stage="chase",u.b=En-Ds-22.5,Ri(u.warn,"danger",3),u.g.m.visible=!0,r("flash").hidden=!1,r("fast").classList.add("hot")),u.stage==="chase"){let A=Math.min(16.5,8+u.t*4);u.b+=(yi==="ride"?A:0)*l,qs(u.b,Hn),u.g.position.copy(Hn),u.g.position.y+=3.3,qs(u.b+1,vi),u.g.lookAt(vi.x,u.g.position.y,vi.z),u.g.m.rotation.x+=A*l/3,(Ea-=l)<0&&(Ea=.45,De("air","lowpass",150,.6,.06,.12,.3,.25));let v=En-Ds-3;u.b>v?(u.brave=!1,u.stage="gone",u.g.m.visible=!1,Bo(Hn,u.name==="snowball"?"#ffffff":u.name==="gumball"?"#ff8fc0":"#b9743f"),Uo=1.4,_i=1,De("clunk"),Ri("Bump! What a push!","",2),dr()):(En>u.seg.len-12||u.t>11&&u.d-u.b>30)&&(u.stage="gone",u.g.m.visible=!1,Bo(u.g.position,"#ffffff"),dr(),oa("You got away!"))}return}if(u.stage==="wait"&&!Ci&&d<58+Zn*1.1&&d>0&&(u.stage="warn",In.up[2]<3&&(In.n=Math.min(In.n,1)),In.up[2]&&In.btn.classList.add("hot"),In.up[3]&&u.kind==="stop"&&In.wb.classList.add("hot"),In.up[4]&&In.bb.classList.add("hot"),Ri(u.warn,"danger",6),r("flash").hidden=!1,(u.kind==="toot"?r("toot"):r("go")).classList.add("hot")),u.again>0&&u.stage==="warn"&&(u.again-=l)<=0&&Ri("Blow the whistle!","danger",5),u.stage==="warn"&&(!On&&u.kind==="toot"&&(u.g.m.position.y=Math.abs(Math.sin(pi*5))*.6),In.up[2]>2&&d<9+Zn*.22&&Zn>2&&!In.up2&&In.jump(1),d<Ca[0]*.4+3.2&&Zn>.4&&In.up2?(u.stage="over",dr(),oa(In.wingOn?"Whee! Right over it!":"Boing! Right over it!")):d<Ca[0]*.4+3.2&&Zn>.4?Km(u):u.kind==="stop"&&Zn<.3&&d<57&&(u.stage="tap",dr(),Ld(u.tap))),u.stage==="flee"){u.f+=l;let A=u.f;u.name==="ufo"?u.g.position.y+=l*(8+A*20):u.name==="octopus"?u.g.position.y-=l*5:(u.g.position.addScaledVector(u.away,l*11),u.g.position.y=Math.max(0,u.g.position.y-l*2)*1+(On?0:Math.abs(Math.sin(A*12))*.25)),A>2.4&&(u.g.m.visible=!1,u.stage="gone")}u.stage==="clear"&&(u.f+=l,u.g.scale.setScalar(Math.max(.01,1-u.f*2.2)),u.g.rotation.y+=l*6,u.f>.45&&(u.g.m.visible=!1,u.stage="gone"))}let Fh=l=>Math.max(0,Math.min(1,+t.up?.[l]||0)),Oh={engine:Fh("engine"),magnet:Fh("magnet"),springs:Fh("springs")},Uo=0,dr=()=>{r("flash").hidden=!0;for(let l of["toot","go","fast","jump","wing","bubb"])r(l).classList.remove("hot")};function Km(l){l.brave=!1,Zn=-7+4.5*Oh.springs,aa=.9-.45*Oh.springs,_i=0,Fo=.5*(1-.7*Oh.springs),De("clunk"),qs(l.d,Hn),Hn.y+=2,Bo(Hn,"#ffd23f"),Ri("Bonk! No harm done.","",2.2),l.kind==="stop"?(l.stage="tap",dr(),Ld(l.tap)):l.again=2.3,fs()}let aa=0,Fo=0;function Ld(l){let u=r("tap");u.textContent=l,u.hidden=!1}function Bh(){let l=hn;!l||l.stage!=="tap"||(l.hits++,De("knock"),Bo(l.g.position,"#d9c7a8"),l.g.scale.setScalar(1-l.hits*.2),l.hits>=3&&(l.stage="clear",l.f=0,r("tap").hidden=!0,oa("All clear! Press Go!"),r("go").classList.add("hot")))}function oa(l){De("good");let u=hn?.brave?5:2;Ae.bonus=(Ae.bonus||0)+u,Ri(l+" +"+u,"big",2.4),Fr(),Ls()}function Oo(){De("toot",2),zh(6);let l=hn;if(l&&l.kind==="toot"&&l.stage==="warn"||l&&l.kind==="toot"&&l.stage==="wait"&&l.d-En<70){l.stage="flee",l.f=0;let u=l.g.rotation;qs(l.d+1,Hn),qs(l.d,vi);let d=Hn.x-vi.x,A=Hn.z-vi.z;l.away=o(A,0,-d).normalize(),l.name!=="octopus"&&l.name!=="ufo"&&l.g.lookAt(l.g.position.x+l.away.x,l.g.position.y,l.g.position.z+l.away.z),De("cry",{sheep:"Sheep",trex:"T. rex",octopus:"Octopus",ufo:"Alien"}[l.name]),dr(),oa({sheep:"Thank you, sheep!",trex:"It ran away!",octopus:"Bye bye, octopus!",ufo:"Bye bye, aliens!"}[l.name])}}let rc=90,Ur=new nr(_(.5,8),new oi({roughness:1,transparent:!0,opacity:.9}),rc),Dd=[...Array(rc)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),ac=0;Ur.frustumCulled=!1,h.add(Ur);for(let l=0;l<rc;l++)Ur.setColorAt(l,new je("#fff"));let Nd=new je,cs=(l,u,d,A,v,z,k,H,Z,nt)=>{let xt=Dd[ac];Object.assign(xt,{x:l,y:u,z:d,vx:A,vy:v,vz:z,l:H,m:H,s:Z,g:nt}),Ur.setColorAt(ac,Nd.set(k)),Ur.instanceColor.needsUpdate=!0,ac=(ac+1)%rc},Bo=(l,u)=>{for(let d=0;d<16;d++){let A=d*2.4;cs(l.x,l.y+1,l.z,Math.cos(A)*(4+d%4),6+d%5,Math.sin(A)*(4+d%4),d%3?u:"#ffffff",1,.9,14)}},zh=l=>{let u=Ai[0][0];if(sa[1]){sa[1]===1&&(l=Math.ceil(l/3));for(let d=0;d<l;d++)Hn.set(0,sa[3],sa[2]).applyMatrix4(u.matrixWorld),cs(Hn.x,Hn.y,Hn.z,(f()-.5)*1.5,3+f()*2,(f()-.5)*1.5,sa[1]===1?"#c9ced4":"#ffffff",1.3,(sa[1]===1?.45:.7)+f()*.5,-.5)}},zo=l=>{for(let u=0;u<44;u++)cs(l.x+(f()-.5)*5,l.y+4,l.z+(f()-.5)*5,(f()-.5)*13,7+f()*8,(f()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][u%5],1.9,.62,11)},kh=0;function Ri(l,u="",d=2.6,A){A||us(l.replace(/ \+\d+$/,""));let v=r("say");v.textContent=l,v.className=u,v.hidden=!1,kh=d}let jm='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',Qm='<svg viewBox="0 0 24 24" style="fill:#d8342b;stroke:none"><path d="M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/></svg>',t1='<svg viewBox="0 0 24 24" style="fill:#8a5a2b;stroke:none"><circle cx="6" cy="9" r="2.300"/><circle cx="10" cy="5.500" r="2.400"/><circle cx="14.500" cy="5.500" r="2.400"/><circle cx="18.500" cy="9" r="2.300"/><path d="M12 10.500c-3 0-6 3.600-6 6.500 0 2 1.500 3 3.200 3 1 0 1.900-.5 2.800-.5s1.800.5 2.800.5c1.700 0 3.200-1 3.200-3 0-2.900-3-6.500-6-6.500z"/></svg>';function Fr(){r("found").innerHTML=Qm+Aa(Ae.places)+" of 22",r("pals").innerHTML=t1+Aa(Ae.friends)+" of 11",r("stars").innerHTML=jm+(Aa(Ae.stars)+(Ae.bonus||0))}function fs(){let l=r("go");l.className="rb"+(_i?" stop":""),l.innerHTML=_i?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'}function e1(l,u){let d=cn[l.legs[u].edge];if(d.kind==="link"){let A=re[d.link],v=A[0]===l.land?A[1]:A[0];return Ae.lands[v]?ci[v]:"New land?"}return d.kind==="spoke"?Ae.places[d.place]?li[l.land][d.place%2]:"???":d.kind==="dead"?Ae.friends[l.land]?"Dead end":"???":Ae.edges[d.id]?"":"New track"}let ko=["#2f74d0","#ff8a2a"].map(l=>{let u=new wi([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(v=>new Yt(...v))),d=new Un(new Yi(u,{depth:.3,bevelEnabled:!1}),new oi({color:l,emissive:l,emissiveIntensity:.6}));d.geometry.rotateX(m);let A=new zn;return A.add(d),A.visible=!1,h.add(A),A});function n1(){let l=r("fork");if(!ai||hn&&["warn","tap","clear","chase"].includes(hn.stage)){l.hidden=!0,ko.forEach(u=>u.visible=!1);return}(l.hidden||l.k!==ai.n.id+"/"+ai.l)&&(l.hidden=!1,l.k=ai.n.id+"/"+ai.l,["L","R"].forEach((u,d)=>{let A=e1(ai.n,ai.w[d].leg);r(u).lastElementChild.textContent=A,r(u).setAttribute("aria-label",(d?"Right":"Left")+(A?", "+A:""));let v=ai.n.legs[ai.w[d].leg],z=ko[d];z.position.set(ai.n.x+v.dx*9,1.1,ai.n.z+v.dz*9),z.rotation.y=Math.atan2(v.dx,v.dz),z.visible=!0})),r("L").className=ss===null?"":ss===0?"on":"off",r("R").className=ss===null?"":ss===1?"on":"off",ko.forEach((u,d)=>{let A=ss===null?1+(On?0:Math.sin(pi*6)*.12):ss===d?1.35:.55;u.scale.setScalar(A)})}let Ho=l=>{ai&&(ss=l,yi==="ride"&&!_i&&!hn&&(_i=1,fs()))},i1=Ct.map((l,u)=>{let d=new Path2D;return l.forEach((A,v)=>{let z=v/kt*O;d.lineTo(He[u][0]+Math.cos(z)*A,He[u][1]+Math.sin(z)*A)}),d.closePath(),d});function Ud(l,u){let d=l.getContext("2d"),A=-484,v=452,z=-526,k=306,H=l.width,Z=l.height,nt=u?Math.min(H/(v-A),Z/(k-z)):H/250,xt=Ai[0][0].position;d.setTransform(1,0,0,1,0,0),d.fillStyle="#3b9fd6",d.fillRect(0,0,H,Z),u?d.setTransform(nt,0,0,nt,H/2-(A+v)/2*nt,Z/2-(z+k)/2*nt):d.setTransform(nt,0,0,nt,H/2-xt.x*nt,Z/2-xt.z*nt),He.forEach(([N,q],F)=>{let rt=i1[F];Ae.lands[F]&&(d.lineJoin="round",d.lineWidth=17,d.strokeStyle="#6cc3e2",d.stroke(rt),d.lineWidth=7,d.strokeStyle=ze[F],d.stroke(rt)),d.fillStyle=Ae.lands[F]?Xs[F]:"#7fb9da",d.fill(rt),Ae.lands[F]||(d.fillStyle="#ffffffcc",d.font='800 90px "Baloo 2","Trebuchet MS",sans-serif',d.textAlign="center",d.textBaseline="middle",d.fillText("?",N,q+6))}),d.lineCap="round",d.lineJoin="round";let K=(N,q,F,rt)=>{d.setLineDash(rt||[]),d.lineWidth=q,d.strokeStyle=F,d.beginPath(),N.forEach((ct,_t)=>{_t%6&&_t<N.length-1||d.lineTo(ct.x,ct.z)}),d.stroke(),d.setLineDash([])};for(let N of cn)if(Ae.edges[N.id])K(N.t.p,9,"#6b431d"),K(N.t.p,5,"#f6dcae");else for(let[q,F,rt]of[[N.a,N.la,0],[N.b,N.lb,1]])if(Ae.seen[q]&&jt[q].kind!=="dead"){let ct=rt?[...N.t.p].reverse():N.t.p;K(ct.slice(0,Math.min(ct.length,N.kind==="link"?50:34)),6,"#fff",[1,11])}for(let N of jt)Ae.seen[N.id]&&N.kind!=="dead"&&(d.fillStyle="#6b431d",d.beginPath(),d.arc(N.x,N.z,7,0,7),d.fill(),d.fillStyle="#f6dcae",d.beginPath(),d.arc(N.x,N.z,4.5,0,7),d.fill());for(let N of jt){let q=N.kind==="loop",F=q?Ae.places[N.place]:N.kind==="dead"?Ae.friends[N.land]:0;if(!q&&N.kind!=="dead"||!F)continue;let rt=q?N.cx:N.x,ct=q?N.cz:N.z;d.fillStyle=q?"#d8342b":"#8a5a2b",d.beginPath(),d.arc(rt,ct,15,0,7),d.fill(),d.strokeStyle="#fff",d.lineWidth=4,d.stroke(),d.beginPath(),d.moveTo(rt-7,ct),d.lineTo(rt-2,ct+5),d.lineTo(rt+7,ct-6),d.stroke()}for(let N of ic()){let q=ur[N],F=jt.find(ct=>ct.place===q);if(!Ae.lands[q>>1])continue;let rt=u?46:36;d.fillStyle="#ffd23f",d.strokeStyle="#2a1520",d.lineWidth=4,d.beginPath(),d.arc(F.cx,F.cz,rt/2+3,0,7),d.fill(),d.stroke(),d.drawImage(Hd(N),F.cx-rt/2,F.cz-rt/2,rt,rt)}u&&(d.font='800 27px "Baloo 2","Trebuchet MS",sans-serif',d.textAlign="center",d.textBaseline="middle",He.forEach(([N,q],F)=>{if(!Ae.lands[F])return;let rt=[0,1].filter(ct=>Ae.places[F*2+ct]).length+(Ae.friends[F]?1:0);d.lineWidth=7,d.strokeStyle="#fff",d.fillStyle="#2a1520";for(let[ct,_t]of[[ci[F],-22],[rt+" of 3",6]])d.strokeText(ct,N,q+_t),d.fillText(ct,N,q+_t);for(let ct=0;ct<3;ct++)d.save(),d.translate(N+(ct-1)*31,q+34),d.scale(1.05,1.05),d.lineWidth=5,d.lineJoin="round",d.strokeStyle="#fff",d.stroke(Ih),d.fillStyle=ia.has(F*3+ct)?"#ffb400":"#8a93a0",d.fill(Ih),ia.has(F*3+ct)&&(d.lineWidth=1.6,d.strokeStyle="#6b3f0c",d.stroke(Ih)),d.restore()})),d.save(),d.translate(xt.x,xt.z),d.rotate(Math.atan2(ra.z,ra.x)),d.scale(u?1.35:.8,u?1.35:.8),d.fillStyle="#fff",d.strokeStyle="#2a1520",d.lineWidth=4,d.beginPath(),d.moveTo(24,0),d.lineTo(-14,15),d.lineTo(-7,0),d.lineTo(-14,-15),d.closePath(),d.fillStyle="#ffd23f",d.fill(),d.stroke(),d.restore()}function oc(){yi="map",r("map").hidden=!1;let l=Math.min(innerWidth-32,1100),u=Math.min(innerHeight-104,900),d=Math.min(l/936,u/832),A=r("big"),v=Math.min(devicePixelRatio||1,2);A.style.width=936*d+"px",A.style.height=832*d+"px",A.width=936*d*v,A.height=832*d*v,Ud(A,!0)}function Fd(l,u,d){if(l==="place"){if(Ae.places[u])return;Ae.places[u]=1,Ri("You found the "+li[u>>1][u%2]+"!","big",4)}else{if(Ae.friends[u])return;Ae.friends[u]=1,Ri(sn[u]+" wants a ride! You found a friend!","big",4),Lo(u,1),De("clunk")}De("hooray"),De("prize",2),l==="friend"&&(De("cry",sn[u]),De("meet",Je[u])),Hn.copy(d),Hn.y=1,zo(Hn),Ae.bonus=(Ae.bonus||0)+10,Fr(),Ls(),Nr=!0,Aa(Ae.places)===22&&l==="place"&&setTimeout(()=>{Vs||(Ri("You found every place in the world!","big",9),zo(Ai[0][0].position))},4200)}let Od=l=>Ri(sn[l]+" wants to go to the "+Wm(ur[l])+"!","",4),s1=(l,u)=>{let d=jt.find(v=>v.place===l),A=Math.atan2(d.cz-d.z,d.cx-d.x)+[0,.42,-.42,.84,-.84,1.26,-1.26,1.6,-1.6,1.9,-1.9][u%11];return o(d.cx+Math.cos(A)*16.4,0,d.cz+Math.sin(A)*16.4)},Ns={};function Bd(l,u){let d=Ae.off[l]-1,A=Object.values(Ns).filter(Z=>Z.i===d).map(Z=>Z.k),v=0;for(;A.includes(v);)v++;let z=D(j(Je[l])),k=s1(d,v),H=jt.find(Z=>Z.place===d);z.scale.setScalar(1.5),z.position.copy(k),z.rotation.y=Math.atan2(H.cx-k.x,H.cz-k.z),h.add(z),Ns[l]={m:z,i:d,k:v,p:k,from:u,t:u?0:1}}let Ci=null;function zd(l){if(Ci||nn||yi!=="ride")return;let u=Fi.find(d=>d.L===l&&!d.gone);if(u){if(Ci={L:l,c:u,t:0,off:1,i:jt[vn[vn.length-1].e?.a]?.place},!(Ci.i>=0)){Ci=null;return}De("brakes"),r("who").hidden=!0}}function kd(l){Ci||nn||yi!=="ride"||!Ns[l]||(Ci={L:l,t:0,off:0,i:Ns[l].i},De("brakes"),r("who").hidden=!0)}function r1(l){let u=Ci;if(!(Zn>.05&&!u.go)){if(!u.go)if(u.go=1,Zn=0,u.off){let d=u.c;d.m.getWorldPosition(Hn),Ae.off[u.L]=u.i+1,Bd(u.L,Hn.clone()),d.v.remove(d.m),d.m.geometry.dispose(),d.m=null,d.L=null,De("cry",sn[u.L])}else{let d=Ns[u.L];d.back=1,d.t=0,De("cry",sn[u.L])}if(u.t+=l,u.off&&u.t>1.1&&!u.said){u.said=1;let d=ur[u.L]===u.i;sc().length>1&&(u.c.gone=1),d&&!Ae.happy[u.L]?(Ae.happy[u.L]=1,Ae.bonus=(Ae.bonus||0)+20,De("hooray"),De("prize",2),Ri("Just the right place! Thank you! +20","big",3.4),zo(Ns[u.L].p)):(De("good"),Ri("Bye bye, "+sn[u.L]+"!","",2.6)),Fr(),Ls(),Nr=!0}if(!u.off&&u.t>1.1&&!u.said){u.said=1;let d=Ns[u.L];h.remove(d.m),d.m.geometry.dispose(),delete Ns[u.L],delete Ae.off[u.L],Lo(u.L,1),De("clunk"),Ri("All aboard!","big",2.4),Ls(),Nr=!0}if(u.t>(u.off?3.2:2.6)){let d=u.off&&Ae.happy[u.L]&&Aa(Ae.happy)===11&&!Ae.happy.all;Ci=null,_i=1,fs(),d&&(Ae.happy.all=1,Ri("Every friend is in the right place!","big",7),De("hooray"),zo(Ai[0][0].position),Ls())}}}function a1(l){for(let u in Ns){let d=Ns[u];d.t<1&&!d.back?(d.t=Math.min(1,d.t+l*1.1),d.m.position.lerpVectors(d.from,d.p,d.t),d.m.position.y+=Math.sin(d.t*Math.PI)*5,d.m.scale.setScalar(Di(1.05,1.5,d.t))):d.back?(d.t=Math.min(1,d.t+l*1.1),Hn.copy(Ai[0][0].position),d.m.position.lerpVectors(d.p,Hn,d.t),d.m.position.y+=Math.sin(d.t*Math.PI)*5+d.t*2,d.m.scale.setScalar(Di(1.5,.5,d.t))):d.m.position.y=On?0:Math.max(0,Math.sin(pi*4+d.k*2+d.i))*.35}}let Hh={};function Hd(l){if(Hh[l])return Hh[l];let u=112,d=new ns(u,u,{samples:4});d.texture.colorSpace=Bi;let A=new Yr,v=new Ji(30,1,.5,60);A.environment=h.environment,A.environmentIntensity=.7;let z=new yo("#fff",2.4);z.position.set(-3,6,8);let k=D(j(Je[l]));k.rotation.y=-.35,A.add(z,k),k.updateMatrixWorld(!0);let H=new As().setFromObject(k),Z=H.getCenter(o()),nt=H.getSize(o()).length();v.position.set(Z.x,Z.y+nt*.3,Z.z+nt*1.75),v.lookAt(Z);let xt=new Uint8Array(u*u*4),K=document.createElement("canvas");K.width=K.height=u;let N=K.getContext("2d"),q=N.createImageData(u,u),F=Sn.getClearColor(new je),rt=Sn.getClearAlpha(),ct=Sn.toneMappingExposure;Sn.setClearColor("#000",0),Sn.setRenderTarget(d),Sn.clear(),Sn.render(A,v),Sn.readRenderTargetPixels(d,0,0,u,u,xt),Sn.setRenderTarget(null),Sn.setClearColor(F,rt);for(let _t=0;_t<u;_t++)q.data.set(xt.subarray((u-1-_t)*u*4,(u-_t)*u*4),_t*u*4);for(let _t=0;_t<q.data.length;_t+=4){let de=q.data[_t+3]/255;if(de>0)for(let zt=0;zt<3;zt++)q.data[_t+zt]/=de}return N.putImageData(q,0,0),k.geometry.dispose(),d.dispose(),Hh[l]=K}function o1(){let l=r("who"),u=vn[vn.length-1];if(!(yi==="ride"&&!Ci&&!nn&&u.e&&u.e.kind==="loop"&&En>6&&En<u.len-9)){l.hidden||(l.hidden=!0),l.k="";return}let A=u.e.place,v=ic().sort((N,q)=>(ur[q]===A)-(ur[N]===A)),z=Rd(A),k=6,H=z.slice(0,Math.max(1,k-v.length)),Z=v.slice(0,k-H.length),nt=A+":"+Z+":"+H;if(!Z.length&&!H.length){l.hidden=!0;return}if(l.k===nt){l.hidden=!1;return}l.k=nt,l.hidden=!1;let xt=r("faces");xt.innerHTML="";let K=(N,q)=>{let F=document.createElement("button"),rt=document.createElement("canvas"),ct=Hd(N);rt.width=rt.height=ct.width,rt.getContext("2d").drawImage(ct,0,0),F.append(rt),F.insertAdjacentHTML("beforeend",'<svg viewBox="0 0 24 24"><path d="'+(q?"M12 3 4 12h5v9h6v-9h5z":"M12 21l8-9h-5V3H9v9H4z")+'"/></svg>'),F.className=q?"on":ur[N]===A?"wish":"",F.dataset.f=N,F.setAttribute("aria-label",q?sn[N]+", get on":sn[N]+", get off"),F.onclick=()=>q?kd(N):zd(N),xt.append(F)};Z.forEach(N=>K(N,0)),H.forEach(N=>K(N,1)),r("whot").textContent=Z.length?"Who gets off here?":"Who wants a ride?",Ae.places[A]&&us(r("whot").textContent)}function l1(){let{n:l,l:u}=Cd(),d=vn[vn.length-1],A=En-d.len;if(l.kind==="dead"){En=d.len,Zn=0;let H=l.legs[0];nn={c:o(l.x+H.dx*6.5,0,l.z+H.dz*6.5),a:0,t:0,n:l};return}let v,z=Ut(l,u);if(l.kind==="through")v=z[0].leg;else if(l.kind==="loop")v=u===0?(d.e.flip=!d.e.flip)?1:2:0;else{if(ss===null)return!1;v=z[ss].leg}let k=tt(l,u,v);vn.push({p:k.p,len:k.len,n:k.n,arc:1,next:l.legs[v].edge,from:l,o:v,in:u}),En=A,ai=null}function c1(){let l=vn[vn.length-1];En-=l.len;let u=cn[l.next];No(u,u.a===l.from.id&&u.la===l.o?0:1)}let Gh=0,Go,Gd=o(),Vd=o(),lc=!0,Vh=0,Vo=60,cc=0,Wo=0;function Wd(l){pi+=l,Dh=l;let u=vn[vn.length-1];if(nn){if(nn.t+=l,!(nn.t<.9)){!nn.cl&&nn.said&&nn.t>.9+nn.hold&&(nn.cl=1,De("clunk")),nn.said||(nn.said=1,!Ae.friends[nn.n.land]?(Fd("friend",nn.n.land,nn.n.pal?nn.n.pal.position:nn.c),nn.n.pal&&(nn.n.pal.visible=!1),nn.hold=6.2,nn.wish=nn.n.land):(Ri("Dead end! Turn around.","",2.4),nn.hold=.5)),nn.wish!==void 0&&nn.t>4.1&&(Od(nn.wish),nn.wish=void 0),nn.long=sc().length>1;let k=ri((nn.t-.9-nn.hold)/(nn.long?3:2.6),0,1);if(nn.f=k,nn.a=Math.PI*(k*k*(3-2*k)),k>=1){let H=u.e,Z=nn.long;nn=null,Z?qm():(vn.length=0,No(H,u.dir?0:1),En=13.05),_i=1,fs()}}}else if(yi==="ride"){if(aa>0)aa-=l,Zn+=l*8,(aa<=0||Zn>0)&&(Zn=0,aa=0);else{let H=In.v(l,Ia,_i,11,3.4);if(Uo>0&&(Uo-=l,H=24),Ia>0&&(Ia-=l),u.e){let Z=Cd(),nt=u.len-En;Z.n.kind==="junction"&&(nt<70+Zn*1.3&&!ai&&(ai={n:Z.n,l:Z.l,w:Ut(Z.n,Z.l)}),ss===null&&nt<34+Zn*1.2&&(H=Math.min(H,Math.max(0,(nt-1.5)*.55)))),Z.n.kind==="dead"&&(H=Math.min(H,Math.max(1.2,nt*.5))),(Z.n.kind==="loop"&&nt<20+Zn||u.e.kind==="loop")&&(H=Math.min(H,u.e.kind==="loop"?Ae.places[u.e.place]?14:9:Math.max(14,nt*.7)))}hn&&hn.stage==="tap"&&hn.d-En>13&&(H=Math.min(9,1+(hn.d-En-13)*.5)),u.e&&u.e.kind==="loop"&&(ic().length||Rd(u.e.place).length)&&(H=Math.min(H,6.5)),Ci&&(H=0),Zn+=ri(H-Zn,-l*(H<Zn?In.brake(Zn):0),l*(8+In.n*1.6)),Zn<.02&&!H&&(Zn=0),ai&&ss===null&&!hn&&Zn<.6&&wa!==ai.n.id&&(wa=ai.n.id,us("Which way?")),ai||(wa=-1)}Ci&&r1(l),En+=Zn*l,En<0&&(En=Math.max(En,-2));let k=vn[vn.length-1];k.e?(k.e.kind==="loop"&&En>k.len*.3&&Fd("place",k.e.place,o(jt[k.e.a].cx,0,jt[k.e.a].cz)),En>=k.len&&l1()===!1&&(En=Math.min(En,k.len-.01))):En>=k.len&&c1(),$m(l)}Id(),a1(l),o1();let d=Ai[0][0].position;Zn>.6&&(Vh+=l*Zn,Vh>3.4&&(Vh=0,De("chuff",++Ws),Ws%2&&zh(1))),mi.step(l);let A=Td();for(let k of di)if(!Ae.stars[k.i]){let H=Math.min((k.x-d.x)**2+(k.z-d.z)**2,mi.on&&Math.abs(k.y-A.y-2.4)<2.6?(k.x-A.x)**2+(k.z-A.z)**2+2:1e9);(mi.on?H<10:In.pull(k.x-d.x,k.z-d.z,3.2)||In.bub(k.x,k.y,k.z))&&(Ae.stars[k.i]=1,mi.on||In.fly(k,d),De("strike",1047,.035,.7,0,"bell"),In.up[1]||cs(k.x,k.y,k.z,0,6,0,"#ffd23f",.6,1.1,0),Fr())}let v=0,z=1e9;if(He.forEach((k,H)=>{let Z=Math.hypot(k[0]-d.x,k[1]-d.z);Z<z&&(z=Z,v=H)}),v!==Do&&ie(v,d.x,d.z)>0){Do=v;let k=!Ae.lands[v];Ae.lands[v]=1,Nr=!0,Ri(k?"New land! "+ci[v]+"!":ci[v]+"!",k?"big":"",3),k&&De("strike",690,.07,1.5),Ls(),Gh=2.6,Go=ic().find(H=>ur[H]>>1===v)}Gh>0&&!hn&&!nn&&!Ci&&(Gh-=l)<=0&&Go!==void 0&&Do===ur[Go]>>1&&Fi.some(k=>k.L===Go)&&Od(Go),kh>0&&(kh-=l)<=0&&(r("say").hidden=!0),n1()}function Xd(l){let u=Td(),d=mi.on?Hn.set(Math.sin(mi.w.yaw),0,Math.cos(mi.w.yaw)):Hn.copy(ra).setY(0).normalize(),A=innerHeight>innerWidth;if(Ki===1)vi.set(u.x+d.x*2.5,u.y+3,u.z+d.z*2.5),Ms.set(u.x+d.x*30,u.y+1.2+ra.y*22,u.z+d.z*30);else{let nt=(Ds-11.45)*.42,xt=(Ki===2?26:ai&&ss===null?17:15)+nt,K=(Ki===2?44:ai?12:8.2)+nt*.72;vi.set(u.x-d.x*(xt+(A?5:0)),u.y+K+(A?3:0),u.z-d.z*(xt+(A?5:0))),Ms.set(u.x+d.x*(Ki===2?8:11),u.y+1.5,u.z+d.z*(Ki===2?8:11));let N=vn[vn.length-1].e;if(hn&&hn.stage==="chase"&&Ki!==2)vi.set(u.x+d.x*15+d.z*5,u.y+8+(Ds-11.4)*.16,u.z+d.z*15-d.x*5),Ms.set(u.x-d.x*9,u.y+2,u.z-d.z*9);else if(N&&N.kind==="loop"&&Ki===0){let q=jt[N.a],F=u.x-q.cx,rt=u.z-q.cz,ct=Math.hypot(F,rt)||1;vi.set(q.cx+F/ct*(A?38:31),13,q.cz+rt/ct*(A?38:31)),Ms.set(Di(q.cx,u.x,.35),4.5,Di(q.cz,u.z,.35))}if(yi==="cover"&&(vi.set(u.x+Math.cos(pi*.12)*22,10,u.z+Math.sin(pi*.12)*22),Ms.copy(u)),nn){let q=Ds-11.45,F=nn.n.legs[0],rt=nn.long?Math.min(20,q*.42):0,ct=24+q*.55;Ms.set(nn.c.x+F.dx*rt,0,nn.c.z+F.dz*rt),vi.set(Ms.x+Math.cos(nn.t*.25)*ct,13+q*.45,Ms.z+Math.sin(nn.t*.25)*ct)}}let v=lc?1:1-Math.exp(-l*(Ki===1?9:nn?2:3.6+In.lv*5));lc=!1,Gd.lerp(vi,v),Vd.lerp(Ms,1-Math.exp(-l*(Ki===1?9:5))*(v<1?1:0)),Tn.position.copy(Gd),Fo>0&&!On&&(Fo-=l,Tn.position.x+=Math.sin(pi*70)*Fo*.7,Tn.position.y+=Math.cos(pi*60)*Fo*.5),Tn.lookAt(Vd);let z=0,k=h.background,H=Nd.set(0,0,0),Z=0;if(He.forEach((nt,xt)=>{let K=Math.hypot(nt[0]-u.x,nt[1]-u.z),N=Math.max(0,1-K/150)**3;z+=N,H.r+=Ir[xt].r*N,H.g+=Ir[xt].g*N,H.b+=Ir[xt].b*N,Z+=Rh[xt]*N}),z){H.multiplyScalar(1/z),Z/=z;let nt=1-Math.exp(-l*1.6);k.lerp(H,nt),h.fog.color.copy(k),qi.intensity=Di(qi.intensity,3*Z,nt),Ta.intensity=Di(Ta.intensity,.35+.3*Z,nt),h.environmentIntensity=Di(h.environmentIntensity,.22+.24*Z,nt)}qi.target.position.set(u.x+d.x*12,0,u.z+d.z*12),qi.position.set(qi.target.position.x-26,58,qi.target.position.z+24),ft.forEach((nt,xt)=>{nt.visible=Math.hypot(He[xt][0]-u.x,He[xt][1]-u.z)<275}),ye.forEach((nt,xt)=>{if(nt){let K=cn[xt].t.p[cn[xt].t.p.length>>1];nt.visible=Math.hypot(K.x-u.x,K.z-u.z)<240}}),mi.camera(l)}let fc=new Jn,Wh=new es,f1=o(0,1,0);function Yd(l){let u=Ai[0][0].position;Wh.setFromAxisAngle(f1,On?.6:pi*2.2),di.forEach((d,A)=>{let v=!Ae.stars[A]&&Math.abs(d.x-u.x)<170&&Math.abs(d.z-u.z)<170;fc.compose(Hn.set(d.x,d.y,d.z),Wh,vi.setScalar(v?1:0)),Pr.setMatrixAt(A,fc)}),Pr.instanceMatrix.needsUpdate=!0,Dd.forEach((d,A)=>{d.l>0&&(d.l-=l,d.vy-=d.g*l,d.x+=d.vx*l,d.y+=d.vy*l,d.z+=d.vz*l);let v=d.l>0?d.s*(d.g<0?1.6-d.l/d.m*.8:Math.min(1,d.l*2.5)):0;fc.compose(Hn.set(d.x,d.y,d.z),Wh,vi.setScalar(v)),Ur.setMatrixAt(A,fc)}),Ur.instanceMatrix.needsUpdate=!0}function hc(){if(Kn.length){Kn.shift()();return}let l=Ai[0][0].position;for(let A of cn)if(A.kind==="link"&&!ye[A.id]){let v=A.t.p[A.t.p.length>>1];if(Math.hypot(v.x-l.x,v.z-l.z)<300){ds(A);return}}let u=-1,d=330;He.forEach((A,v)=>{let z=Math.hypot(A[0]-l.x,A[1]-l.z);!Ni.has(v)&&z<d&&(d=z,u=v)}),u>=0&&Ui(u)}let Xo=0,qd=0;function Zd(l){if(Vs)return;qd=requestAnimationFrame(Zd);let u=Math.min(.05,(l-Xo)/1e3||.016);if(Xo){let A=(l-Xo)/1e3;A<.5&&yi==="ride"&&!Kn.length&&(Vo=Di(Vo,1/Math.max(A,.001),.04),Vo<27?(cc+=A,cc>2.5&&Wo<4&&!Co.has("hold")&&(cc=0,Wo++,Vo=45,Wo===1?cr=1:Wo===2?(Sn.shadowMap.enabled=!1,qi.castShadow=!1,h.traverse(v=>{if(v.material)for(let z of[].concat(v.material))z.needsUpdate=!0})):cr*=.75,Sn.setPixelRatio(cr),uc())):cc=0)}if(Xo=l,yi==="map"){hc();return}let d=+Co.get("sp")||1;for(let A=0;A<d;A++)Wd(u);hc(),Xd(u*Math.min(d,3)),wd(u),Yd(u),In.cam(),Sn.render(h,Tn),(Jd+=u)>.12&&(Jd=0,Ud(r("mini")))}let Jd=1,uc=()=>{Sn.setSize(innerWidth,innerHeight,!1),Tn.aspect=innerWidth/innerHeight,Tn.fov=innerHeight>innerWidth?72:56,Tn.updateProjectionMatrix(),yi==="map"&&oc()};addEventListener("resize",uc),uc();let mi=(l=>{let u=Math.PI,d=(p,B,V)=>Math.max(B,Math.min(V,p)),A=(p,B,V)=>p+(B-p)*V,v=o(),z=o(),k=o(),H={},Z=p=>Math.atan2(Math.sin(p),Math.cos(p)),nt=document.createElement("style");nt.textContent="#xout{position:fixed;right:10px;top:74px;z-index:2;min-height:50px;padding:0 15px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(17px,3vmin,24px);display:flex;align-items:center;gap:6px;touch-action:manipulation}#xout svg{width:1.4em;height:1.5em;fill:#2f74d0}#xwalk{position:fixed;inset:auto 0 0 0;height:0;z-index:3}#xstick{position:absolute;left:16px;bottom:16px;width:clamp(128px,30vmin,190px);aspect-ratio:1;border-radius:50%;background:#ffffffa8;border:5px solid #fff;box-shadow:0 5px 0 #0003;touch-action:none}#xstick svg{position:absolute;inset:0;width:100%;height:100%;fill:#2a152099;pointer-events:none}#xknob{position:absolute;left:50%;top:50%;width:44%;aspect-ratio:1;margin:-22% 0 0 -22%;border-radius:50%;background:var(--maroon,#7a1830);box-shadow:0 4px 0 #0004;pointer-events:none}#xright{position:absolute;right:14px;bottom:16px;display:flex;gap:12px;align-items:flex-end}#xright button{width:clamp(84px,18vmin,136px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(16px,3vmin,24px);background:#fff;box-shadow:0 6px 0 #0004;display:flex;align-items:center;justify-content:center;touch-action:manipulation}#xright svg{width:1.8em;height:1.8em;fill:currentColor}@media (max-width:600px){#xopen{position:absolute;right:0;bottom:calc(100% + 14px)}}:host(.xb) #fork{display:none!important}#xjobs{position:fixed;right:10px;top:12px;z-index:3;min-height:44px;padding:0 15px 0 11px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(17px,3vmin,24px);display:flex;align-items:center;gap:7px}#xjobs[hidden]{display:none}#xjobs svg{width:1.4em;height:1.4em;fill:#2a1520}#xout.hot{background:#ffd23f}@media (prefers-reduced-motion:no-preference){#xout.hot{animation:xhot .8s ease-in-out infinite alternate}}@keyframes xhot{to{transform:scale(1.13)}}#xin{background:#38a04e!important;color:#fff}#xopen{background:#ffd23f!important}:host(.xw) :is(#bot,#fork,#who,#trains,#view,#xout,#tap,#parts){display:none!important}:host(.xp) #xout{visibility:hidden}",nt.textContent+=l.css||"",n.append(nt);let xt=document.createElement("div");xt.innerHTML='<button id="xout" hidden><svg viewBox="0 0 24 26"><circle cx="12" cy="5" r="4.500"/><path d="M6 11h12v8h-2.500v7h-3v-6h-1v6h-3v-7H6z"/></svg>Get out</button><div id="xjobs" hidden aria-label="Jobs done"><svg viewBox="0 0 24 24"><path d="M9.500 16.500 4.800 11.800 2.700 14l6.800 6.700L21.500 8.600 19.400 6.400z"/></svg><span></span></div><div id="xwalk" hidden><div id="xstick" aria-label="Walk"><svg viewBox="0 0 100 100"><path d="m50 5 8 11H42zM50 95l8-11H42zM5 50l11-8v16zM95 50l-11-8v16z"/></svg><i id="xknob"></i></div><div id="xright"><button id="xopen" hidden><svg viewBox="0 0 24 24"><path d="M3 11h18v9H3zM3.500 9 20 3l1 2.800L8 9.500z"/></svg>Open</button><button id="xjump"><svg viewBox="0 0 24 24"><path d="m12 3 8 9h-5v8H9v-8H4z"/></svg>Jump</button><button id="xin"><svg viewBox="0 0 24 24"><path d="M4 5h7v6h6V7h3v9h1v2H3v-2h1zM6 7v3h3V7z"/><circle cx="8" cy="19" r="2.600"/><circle cx="16.500" cy="19" r="2.600"/></svg>Get in</button></div></div>',n.append(...xt.children);let K=0,N=0,q=0,F=null,rt=!1,ct=7,_t=0,de=r("c"),zt=()=>l.ride();de.addEventListener("contextmenu",p=>{zt()&&p.preventDefault()});let ae=p=>{if(!(!zt()||F)){F={id:p.pointerId,x:p.clientX,y:p.clientY,on:p.button===2,sx:p.clientX,sy:p.clientY};try{de.setPointerCapture(p.pointerId)}catch{}(p.button===2||Ke(p.clientX,p.clientY)||R1(p.clientX,p.clientY)||oe(p.clientX,p.clientY))&&p.stopImmediatePropagation()}},ke=p=>{if(!(!F||F.id!==p.pointerId)){if(!F.on&&Math.hypot(p.clientX-F.sx,p.clientY-F.sy)>9&&(F.on=!0),F.on){let B=4.2/Math.max(420,Math.min(innerWidth,innerHeight*1.3));$e(-(p.clientX-F.x)*B,(p.clientY-F.y)*B*.8)}F.x=p.clientX,F.y=p.clientY}},Ve=p=>{F&&F.id===p.pointerId&&(F=null,q=1.5)};de.addEventListener("pointerdown",ae),de.addEventListener("pointermove",ke);for(let p of["pointerup","pointercancel","lostpointercapture"])de.addEventListener(p,Ve);function $e(p,B){rt=!0,R.on?(R.yaw+=p,R.pit=d(R.pit+B,-.25,1.25),R.hand=1.2):(K=Z(K+p),N=d(N+B,-1.1,1.1))}let Ue=(p,B,V,W=.17)=>[a(x(W,W,.07,20),"#d6a83a",p,B,V,m),a(x(W*.8,W*.8,.02,20),"#fffdf2",p,B,V-.045,m),...[...Array(7)].map((at,G)=>{let lt=-2.1+G*.7;return a(y(.014,.035,.01,.002),G>4?"#d3203a":"#23262b",p-Math.sin(lt)*W*.66,B+Math.cos(lt)*W*.66,V-.058,0,0,lt)})],Vt=null,Ne="",Ft=null;function Wt(){let p=l.kind(),B=l.color(),V=p+B;if(V===Ne&&Vt)return;Vt&&(h.remove(Vt),Vt.traverse(Pt=>Pt.geometry?.dispose())),Ne=V,Vt=new zn;let W=l.steam(),at=W?"#8a5a33":"#d5dade",G=[a(y(2.5,.14,2.7,.03),W?"#6b431d":"#5b6068",0,.95,-.75),a(y(2.7,.14,3,.06),B,0,4.02,-.75),a(y(2.5,.06,2.8,.02),W?"#f3e2bd":"#eef2f4",0,3.93,-.75)];for(let Pt of[-1,1]){G.push(a(y(.12,1.6,2.6,.03),at,Pt*1.24,1.8,-.75),a(y(.13,.12,2.7,.03),B,Pt*1.24,2.62,-.75));for(let vt of[.5,-2])G.push(a(y(.14,1.5,.14,.03),B,Pt*1.24,3.3,vt))}G.push(a(y(2.5,1.6,.12,.03),at,0,1.8,-2.02),a(y(2.5,.34,.14,.03),B,0,3.8,.5),a(y(2.5,.1,.16,.03),B,0,2.66,.5),a(y(2.4,1.75,.12,.03),at,0,1.8,.5)),W?G.push(a(x(.72,.72,.16,28),"#33363c",0,1.95,.38,m),a(new Fn(.72,.05,8,30),"#d6a83a",0,1.95,.3),...Ue(-.34,2.36,.3),...Ue(.34,2.36,.3),...Ue(0,2.5,.3,.14),a(y(.7,.44,.06,.03),"#1b1c21",0,1.6,.29),a(x(.035,.035,1.9,8),"#c77b3a",-.9,2.1,.36),a(x(.035,.035,1.9,8),"#c77b3a",.9,2.1,.36),a(new Fn(.13,.03,6,16),"#d3203a",.9,2.3,.28),a(new Fn(.1,.03,6,16),"#2f74d0",-.9,2.25,.28),a(x(.66,.66,2.5,24),B,0,2.02,1.75,m),...[.75,1.7,2.7].map(Pt=>a(new Fn(.68,.045,6,26),"#d6a83a",0,2.02,Pt)),a(x(.3,.2,.95,16),"#23262b",0,3,2.55),a(x(.2,.24,.35,14),"#d6a83a",0,2.82,1.5)):G.push(a(y(2.2,.5,.55,.08),"#4a4f57",0,2.3,.2,-.42),a(y(2.1,.9,.3,.05),"#3d4249",0,1.7,.32),a(y(.62,.34,.03,.02),"#7fe0ff",-.02,2.47,-.06,-.42),...Ue(-.62,2.62,-.16,.18),...["#e2382c","#3fbf5a","#ffc814","#2f9bff"].map((Pt,vt)=>a(x(.06,.06,.07,12),Pt,.5+vt%2*.2,2.5-(vt>>1)*.15,-.05-(vt>>1)*.07,1.15)),a(y(1.9,.6,1.7,.25),B,0,2.15,1.5),a(_(.13),"#fff6cf",-.6,2.2,2.35),a(_(.13),"#fff6cf",.6,2.2,2.35));let lt=D(G);lt.castShadow=lt.receiveShadow=!1,Vt.add(lt);let Mt=(Pt,vt,we,fn)=>{let an=new zn,hi=D(Pt);return hi.castShadow=!1,an.add(hi),an.position.set(vt,we,fn),Vt.add(an),an};Ft={needle:W?[Mt([a(y(.02,.12,.02,.004),"#d3203a",0,.05,0)],-.34,2.36,.24),Mt([a(y(.02,.12,.02,.004),"#d3203a",0,.05,0)],.34,2.36,.24)]:[Mt([a(y(.022,.14,.02,.004),"#d3203a",0,.06,0)],-.62,2.62,-.23)],lever:Mt([a(x(.035,.035,.75,8),"#cfd3d8",0,.37,0),a(_(.11),"#d3203a",0,.78,0)],-.72,2.02,W?.16:-.18),cord:Mt([a(x(.014,.014,.4,6),"#e8dcc0",0,-.2,0),a(_(.075),"#ffc814",0,-.43,0)],.78,3.9,.34),fire:W?(()=>{let Pt=new Un(new rr(.5,.26),new zs({color:"#ff8a2a"}));return Pt.rotation.y=u,Pt.position.set(0,1.6,.25),Vt.add(Pt),Pt})():null},Vt.visible=!1,h.add(Vt)}let fe=0,Fe=p=>(v.copy(p).project(Tn),v.z>1||v.z<-1?null:[(v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight]);function oe(p,B){if(!Vt?.visible)return!1;let V=(W,at)=>{k.set(0,at,0),W.localToWorld(k);let G=Fe(k);return G&&Math.hypot(G[0]-p,G[1]-B)<Math.max(46,innerHeight*.09)};return V(Ft.cord,-.4)?(fe=.5,l.horn(),!0):V(Ft.lever,.7)?(l.toggle(),!0):!1}let An=(()=>{let p=new wi;p.moveTo(-.5,0),p.lineTo(.5,0),p.lineTo(.36,.42),p.lineTo(-.36,.42),p.closePath();let B=new Yi(p,{depth:1.5,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:1});return B.translate(0,.05,-.75),B.rotateY(m),B})(),Lt=new oi({color:"#ffc62e",emissive:"#c77e00",emissiveIntensity:.45,roughness:.22,metalness:.6}),it=(p,B,V,W,at)=>[a(y(p,.2,V,.04),W,0,.1,0),a(y(.2,B,V,.04),W,-p/2+.1,B/2,0),a(y(.2,B,V,.04),W,p/2-.1,B/2,0),a(y(p,B,.2,.04),W,0,B/2,-V/2+.1),a(y(p-.3,.06,V-.3,.02),at,0,.22,0)],ne={chest:()=>({b:[...it(2.8,1.3,1.8,"#9a5f2c","#4a2c14"),a(y(2.8,1.3,.2,.04),"#9a5f2c",0,.65,.8),...[-1,1].map(p=>a(y(.24,1.36,1.9,.03),"#d6a83a",p*.95,.68,0))],l:[a(new ni(.92,.92,2.8,18,1,!1,0,u).rotateZ(m).rotateX(-m).scale(1,.72,1),"#a86a34",0,0,.9),a(y(.5,.5,.16,.05),"#ffd23f",0,-.05,1.82)],h:[0,1.3,-.9],ax:"x",to:-1.9}),present:()=>({b:[...it(2.2,1.7,2.2,"#d9344a","#7a1830"),a(y(2.2,1.7,.2,.04),"#d9344a",0,.85,1),...[[0,.85,1.11,.4,1.7,.04],[0,.85,-1.11,.4,1.7,.04]].map(p=>a(y(p[3],p[4],p[5],.01),"#ffe27a",p[0],p[1],p[2]))],l:[a(y(2.4,.4,2.4,.08),"#e8495e",0,.2,1.1),a(y(.42,.43,2.44,.02),"#ffe27a",0,.2,1.1),a(y(2.44,.43,.42,.02),"#ffe27a",0,.2,1.1),...[-1,1].map(p=>a(new Fn(.34,.11,8,16),"#ffe27a",p*.36,.72,1.1,0,0,p*.5))],h:[0,1.7,-1.1],ax:"x",to:-2}),barrel:()=>({b:[a(new ni(1,1,.2,20),"#4a2c14",0,.14,0),...[...Array(14)].map((p,B)=>{let V=B/14*u*2;return a(y(.46,2,.14,.03),B%2?"#b97c3c":"#a86a34",Math.sin(V),1,Math.cos(V),0,V)}),...[.4,1.6].map(p=>a(new Fn(1.09,.07,6,24),"#5b6068",0,p,0,m))],l:[a(x(1.1,1.1,.2,22),"#c98a4e",0,.1,1.05),a(_(.2),"#5b6068",0,.3,1.05)],h:[0,2,-1.05],ax:"x",to:-2}),cupboard:()=>({b:[...it(2.6,3.2,1.6,"#5f8f84","#3f655c"),a(y(2.8,.2,1.8,.05),"#f1ece0",0,3.3,0),a(y(2.3,.1,1.3,.02),"#4f7c72",0,1.7,-.05)],l:[a(y(2.4,2.9,.16,.05),"#74a69a",1.2,1.5,.06),a(y(1.7,2.1,.06,.03),"#8fc0b4",1.2,1.5,.15),a(_(.15),"#e2b548",2.15,1.5,.26)],h:[-1.2,.15,.78],ax:"y",to:-2}),toolbox:()=>({b:[...it(3,1.1,1.5,"#2f74d0","#1c3f70"),a(y(3,1.1,.2,.04),"#2f74d0",0,.55,.65)],l:[a(y(3.05,.45,1.55,.1),"#3f86e6",0,.22,.75),a(y(1.3,.14,.16,.05),"#23262b",0,.72,.75),...[-1,1].map(p=>a(y(.14,.4,.16,.04),"#23262b",p*.6,.55,.75)),a(y(.4,.34,.1,.03),"#cfd3d8",0,0,1.56)],h:[0,1.1,-.75],ax:"x",to:-1.9}),jar:()=>({b:[a(new ni(1,1,.2,20),"#5a3a1c",0,.14,0),a(new ni(1.15,.95,1.9,24,1,!0),"#f4f1ea",0,1,0),a(new ni(1.02,.88,1.86,24,1,!0).scale(-1,1,1),"#cdbf9f",0,1,0),a(new Fn(1.1,.09,8,26),"#2f77b8",0,1.95,0,m),a(new Fn(1.06,.07,8,26),"#2f77b8",0,.9,0,m)],l:[a(x(.9,1.2,.3,24),"#2f77b8",0,.15,1.1),a(_(.26),"#ffd23f",0,.45,1.1)],h:[0,1.95,-1.1],ax:"x",to:-2})},qt=[];function At(p,B,V,W,at,G,lt=1,Mt=!1,Pt=h){let vt=ne[B](),we=new zn,fn=new zn,an=new Un(An,Lt);we.add(D(vt.b)),fn.add(D(vt.l)),fn.position.set(...vt.h),we.add(fn,an),an.position.y=.3,an.castShadow=!0,an.visible=!Mt,we.position.set(V,W,at),we.rotation.y=G,we.scale.setScalar(lt),Pt.add(we);let hi={id:p,g:we,l:fn,bar:an,ax:vt.ax,to:vt.to,got:Mt,t:Mt?1:0,s:lt,sz:lt*2.2,w:0,tw:p%5};return Mt&&(fn.rotation[vt.ax]=vt.to),qt.push(hi),hi}function Zt(p,B,V,W,at,G){let lt={id:p,g:V,l:B,bar:V,ax:"y",to:W,got:G,t:G?1:0,s:1,sz:at,w:0,tw:0,door:1};return G&&(B.rotation.y=W,V.visible=!1),qt.push(lt),lt}let yt=p=>{let B=p.g;for(;B;){if(B!==p.bar&&!B.visible)return!1;B=B.parent}return!0},et=p=>(p.g.getWorldPosition(z),z.y+=p.door?1:p.sz*.45,z),te=()=>R.on?R.p:l.cars()[0][0].position;function Le(p){if(p.got)return;p.got=!0,p.t=.001,De("clunk");let B=et(p).clone();setTimeout(()=>{if(Vs)return;for(let at=0;at<22;at++)cs(B.x+(f()-.5)*3,B.y+1,B.z+(f()-.5)*3,(f()-.5)*9,4+f()*7,(f()-.5)*9,at%3?"#ffd23f":"#fff",1,.5,10);[1047,1319,1568].forEach((at,G)=>De("strike",at,.035,.8,G*.09,"bell"));let[V,W]=l.found(p.id);l.tell(V>=W?"You found all the gold!":"A gold bar! "+V+" of "+W,3),us(V>=W?"You found all the gold!":"You found a gold bar!"),V>=W&&De("hooray")},420)}function Ke(p,B){let V=null;for(let W of qt){if(W.got||!yt(W))continue;let at=et(W),G=at.distanceTo(Tn.position);if(G>Math.max(95,W.sz*6)||at.distanceTo(te())>Math.max(80,W.sz*5))continue;let lt=Fe(at);if(!lt)continue;let Mt=Math.max(40,innerHeight*W.sz*.75/G),Pt=Math.hypot(lt[0]-p,lt[1]-B);Pt<Mt&&(!V||Pt<V.e)&&(V={q:W,e:Pt})}return V&&Le(V.q),!!V}let Re=()=>{let p=null;for(let B of qt){if(B.got||!yt(B))continue;let V=et(B),W=Math.hypot(V.x-R.p.x,V.z-R.p.z);W<Math.max(6,B.sz*(B.door?1.35:.8)+3.5)&&Math.abs(V.y-R.p.y)<Math.max(7,B.sz)&&(!p||W<p.d)&&(p={q:B,d:W})}return p&&p.q};function Bn(p){let B=te();for(let V of qt)if(V.t>0&&V.t<1){V.t=Math.min(1,V.t+p*1.25);let W=d(V.t*1.7,0,1),at=W<1?1+2.2*(W-1)**3+1.2*(W-1)**2:1;if(V.l.rotation[V.ax]=V.to*at,V.t>.32){let G=(V.t-.32)/.68,lt=V.door?5:1;V.bar.position.y+=p*5*lt*(1-G*.6),V.bar.rotation.y+=p*9,V.bar.scale.setScalar((V.door?6:1)*Math.max(.01,1+G*.7-Math.max(0,G-.75)*6.6)),V.t>=1&&(V.bar.visible=!1)}}else if(!V.got&&!V.door&&(V.g.getWorldPosition(z),z.distanceTo(B)<48&&yt(V)&&(V.tw-=p,V.tw<0&&(V.tw=3.2+V.id%3*.7,V.w=.7,cs(z.x+(f()-.5)*2,z.y+V.sz,z.z+(f()-.5)*2,0,2.4,0,"#ffe27a",.9,.45,0))),V.w>0)){V.w-=p;let at=On?0:Math.sin(V.w*34)*.07*Math.min(1,V.w*3);V.l.rotation[V.ax]=-Math.abs(at)*Math.sign(-V.to)*1.5,V.w<=0&&(V.l.rotation[V.ax]=0)}}let pe=(()=>{let p=new zn,B="#eab88a",V=(Mt,Pt,vt=0)=>{let we=new zn;return we.add(D(Mt)),we.position.set(vt,Pt,0),p.add(we),we};V([a(y(.82,.95,.52,.16),"#2f6fc4",0,.32,0),a(y(.84,.42,.54,.14),"#e2382c",0,.72,0),...[-1,1].map(Mt=>a(y(.13,.62,.56,.03),"#2f6fc4",Mt*.24,.62,0)),...[-1,1].map(Mt=>a(_(.06),"#ffd23f",Mt*.24,.5,.29))],.75);let W=V([a(_(.47),B,0,.35,0),a(_(.07),"#23262b",-.16,.42,.43),a(_(.07),"#23262b",.16,.42,.43),a(_(.08),"#dc9a6c",0,.32,.48),a(new Fn(.14,.03,6,12,u),"#8a3b2c",0,.25,.43,0,0,u),a(x(.47,.49,.3,20),"#2f6fc4",0,.72,0),a(x(.56,.47,.16,20),"#3f86e6",0,.93,0),a(y(.6,.07,.36,.03),"#23262b",0,.6,.5)],1.55),at=(Mt,Pt,vt,we,fn)=>V([a(y(.26,we,.28,.09),vt,0,-we/2+.05,0),a(_(.16),fn,0,-we+.02,.03,0,0,0,1,.8,1.25)],Pt,Mt),G=[at(-.21,.72,"#2f6fc4",.68,"#3a2a20"),at(.21,.72,"#2f6fc4",.68,"#3a2a20")],lt=[at(-.54,1.5,"#e2382c",.66,B),at(.54,1.5,"#e2382c",.66,B)];return p.visible=!1,h.add(p),{g:p,legs:G,arms:lt,head:W}})(),Se=96,Ot=26,se=44,Ie=new ns(Se,Se,{magFilter:Pi,minFilter:Pi}),Ee=new ga(-Ot/2,Ot/2,Ot/2,-Ot/2,0,se),rn=new Uint8Array(Se*Se*4),pn=new Float32Array(Se*Se),ei=0,Gn=0,Vn=0,Qn=0,Mi=!1;Ee.up.set(0,0,-1);let rs=new ys({side:zi,blending:Tr,uniforms:{y0:{value:0}},vertexShader:`varying float vy; void main(){ vec4 p=vec4(position,1.); 
#ifdef USE_INSTANCING
 p=instanceMatrix*p;
#endif
 p=modelMatrix*p; vy=p.y; gl_Position=projectionMatrix*viewMatrix*p; }`,fragmentShader:`varying float vy; uniform float y0; void main(){ float h=clamp((vy-y0)/${se}.,0.,1.)*255.; float a=floor(h); gl_FragColor=vec4(a/255.,h-a,gl_FrontFacing?1.:.5,1.); }`});function bs(){let p=R.p.y+2.9,B=[pe.g,...U1(),...l.hide?.()||[]].filter(Pt=>Pt&&Pt.visible);ei=R.p.x,Gn=R.p.z,Vn=R.p.y,Qn=pi,Mi=!0,Ee.position.set(ei,p,Gn),Ee.lookAt(ei,p-10,Gn),Ee.updateMatrixWorld(),rs.uniforms.y0.value=p-se;for(let Pt of B)Pt.visible=!1;let V=h.background,W=h.overrideMaterial,at=h.fog,G=Sn.shadowMap.autoUpdate,lt=Sn.getClearColor(new je),Mt=Sn.getClearAlpha();h.background=null,h.fog=null,h.overrideMaterial=rs,Sn.shadowMap.autoUpdate=!1,Sn.setClearColor("#000",0),Sn.setRenderTarget(Ie),Sn.clear(),Sn.render(h,Ee),Sn.readRenderTargetPixels(Ie,0,0,Se,Se,rn),Sn.setRenderTarget(null),Sn.setClearColor(lt,Mt),Sn.shadowMap.autoUpdate=G,h.overrideMaterial=W,h.background=V,h.fog=at;for(let Pt of B)Pt.visible=!0;for(let Pt=0,vt=0;Pt<pn.length;Pt++,vt+=4)pn[Pt]=rn[vt+2]>200?p-se+(rn[vt]+rn[vt+1]/255)/255*se:NaN}let ji=(p,B)=>{let V=Math.floor((p-ei+Ot/2)/Ot*Se),W=Math.floor((Gn-B+Ot/2)/Ot*Se);return V<0||W<0||V>=Se||W>=Se?NaN:pn[W*Se+V]},pc=[[0,0],[.5,0],[-.5,0],[0,.5],[0,-.5],[.36,.36],[-.36,.36],[.36,-.36],[-.36,-.36]],mc=1.05,Or=(p,B,V)=>{let W=-1e9;for(let[at,G]of pc){let lt=ji(p+at,B+G);if(lt!==lt||lt>V+mc||lt<(l.wet??-1e9))return null;lt>W&&(W=lt)}return W},I=(p,B,V,W,at)=>{for(let G of l.walls||[]){if(at>G.y+G.h||at<G.y-4)continue;let lt=Math.hypot(G.b[0]-G.a[0],G.b[1]-G.a[1]),Mt=(G.b[0]-G.a[0])/lt,Pt=(G.b[1]-G.a[1])/lt,vt=(hi,Vi)=>(hi-G.a[0])*-Pt+(Vi-G.a[1])*Mt,we=vt(p,B),fn=vt(V,W),an=(V-G.a[0])*Mt+(W-G.a[1])*Pt;if(!(an<-.7||an>lt+.7||Math.abs(fn)>=.8&&we*fn>0)&&!(Math.abs(fn)>Math.abs(we)&&we*fn>0)&&!G.holes.some(hi=>!(hi[3]>0)&&an>hi[0]+.7&&an<hi[1]-.7))return!0}return!1},R={on:!1,p:o(),vy:0,face:0,yaw:0,pit:.42,hand:0,sx:0,sz:0,go:0,air:0,ph:0},dt=[],le=[],Xt=null,We=null,on=0,Pn=4,Wn=0,mn=0,si="",Ii=0,Zs=96,Ss=new nr(new sr(.5,1),new oi({roughness:.5}),Zs),Xh=[...Array(Zs)].map(()=>({l:0})),tp=new Jn,ep=new je,gc=0,Yo=1;Ss.frustumCulled=!1,h.add(Ss);for(let p=0;p<Zs;p++)Ss.setColorAt(p,ep.set("#fff"));let La=(p,B,V,W,at,G,lt,Mt,Pt,vt=0)=>{Object.assign(Xh[gc],{x:p,y:B,z:V,vx:W,vy:at,vz:G,l:Mt,m:Mt,s:Pt,g:vt}),Ss.setColorAt(gc,ep.set(lt)),Ss.instanceColor.needsUpdate=!0,gc=(gc+1)%Zs,Yo=1};function p1(p){Yo&&(Yo=0,Xh.forEach((B,V)=>{let W=0;B.l>0&&(Yo=1,B.l-=p,B.vy-=B.g*p,B.x+=B.vx*p,B.y+=B.vy*p,B.z+=B.vz*p,W=B.s*d(B.l*4,0,1)*d((B.m-B.l)*12,.2,1)),tp.makeScale(W,W,W).setPosition(B.x||0,B.y||0,B.z||0),Ss.setMatrixAt(V,tp)}),Ss.instanceMatrix.needsUpdate=!0)}let qo=p=>p[Math.random()*p.length|0],np=["#ff5c7a","#ffd23f","#5cc8ff","#7be07a","#c58bff","#ffffff"],Yh=typeof ZOO4>"u"?j:ZOO4,m1={pinwheel(p,B){B([a(x(1.2,1.3,.3,20),"#c9b38a",0,.15,0),a(x(.26,.42,6.4,14),"#fff6e4",0,3.3,0),a(_(.36),"#d3203a",0,6.6,0)]);let V=B([...[0,1,2,3].flatMap(at=>{let G=at*m;return[a(y(1.05,2.5,.1,.04),["#e2382c","#ffc814","#2f9bff","#3fbf5a"][at],-Math.sin(G)*1.55+Math.cos(G)*.35,Math.cos(G)*1.55+Math.sin(G)*.35,0,0,0,G)]}),a(_(.34),"#fff",0,0,.1)],0,6.1,.5),W=0;p.tick=at=>{W=A(W,p.on?6:0,1-Math.exp(-at*1.2)),V.rotation.z-=W*at}},bell(p,B){B([a(y(4.4,.3,1.8,.06),"#8a5a33",0,.15,0),...[-1,1].map(lt=>a(y(.42,5.2,.5,.06),"#a86a34",lt*1.7,2.8,0)),a(y(4.6,.4,1,.08),"#d3203a",0,5.5,0),a(y(3.4,.3,.8,.08),"#e8495e",0,5.8,0)]);let V=B([a(new ni(.42,1.15,1.6,22),"#f2b92c",0,-1.1,0),a(_(.44),"#f2b92c",0,-.35,0),a(new Fn(1.13,.13,8,24),"#d6992a",0,-1.9,0,m),a(_(.26),"#7a4f1c",0,-2.05,0)],0,5.3,0),W=0,at=0,G=0;p.tick=lt=>{at=A(at,p.on?.55:0,1-Math.exp(-lt*1.6)),W+=lt*3,V.rotation.z=Math.sin(W)*at;let Mt=Math.floor(W/u);Mt!==G&&(G=Mt,p.on&&p.t<9&&p.near<60&&De("strike",Mt%2?392:523,.045,1.8,0,"bell"))}},fountain(p,B,V,W,at){let G=at||"water",lt={water:["#bfe9ff","#7fd0f5","#ffffff"],choc:["#6b3a1e","#8a4a26","#a8623a"],lava:["#ff5a1e","#ffb02e","#ffe27a"],bubble:["#d9f6ff","#aee6ff","#ffffff"]}[G];B(G==="lava"?[a(new ni(.8,2.9,3,11),"#5b4a46",0,1.5,0),a(new ni(.62,.62,.2,14),"#ff6a1e",0,3,0)]:[a(x(2.5,2.7,.8,26),G==="choc"?"#ff9fc0":G==="bubble"?"#e9a6c4":"#b9b3a6",0,.4,0),a(x(2.2,2.2,.1,24),lt[0],0,.8,0),a(x(.34,.5,2.2,14),G==="choc"?"#fff1d8":"#d8d2c4",0,1.7,0),a(x(1.1,.4,.4,18),G==="choc"?"#ffd1e0":"#d8d2c4",0,2.7,0)]);let Mt=0;p.tick=Pt=>{if(!(!p.on||p.near>95))for(Mt+=Pt*(On?9:24);Mt>1;){Mt--;let vt=V((Math.random()-.5)*.4,3,(Math.random()-.5)*.4),we=Math.random()*6.28,fn=(G==="bubble"?.9:1.9)*W*(.4+Math.random()*.6);La(vt.x,vt.y,vt.z,Math.cos(we)*fn,G==="bubble"?2.6*W:7.4*Math.sqrt(W),Math.sin(we)*fn,qo(lt),G==="bubble"?2.2:1.15*Math.sqrt(W),(G==="bubble"?.5:.36)*W,G==="bubble"?-.3:13)}}},lamps(p,B){let V=[],W=[];for(let G=0;G<5;G++){let lt=(G-2)*.42,Mt=Math.sin(lt)*5,Pt=-5+Math.cos(lt)*5;V.push(a(x(.13,.2,3.6,10),"#3a3f46",Mt,1.8,Pt),a(x(.5,.6,.25,14),"#3a3f46",Mt,.12,Pt));let vt=new oi({color:["#ff5c5c","#ffd23f","#6fe07a","#5cc8ff","#d08bff"][G],roughness:.3,emissive:["#ff3030","#ffb300","#30d050","#2fa0ff","#b050ff"][G],emissiveIntensity:0}),we=new Un(_(.62,14),vt);we.position.set(Mt,3.9,Pt),p.g.add(we),W.push(vt)}B(V);let at=0;p.tick=G=>{at=A(at,p.on?1:0,1-Math.exp(-G*5)),W.forEach((lt,Mt)=>{lt.emissiveIntensity=at*(On?1:.75+.6*Math.sin(p.t*4-Mt*1.25))})}},fireworks(p,B,V,W){B([a(y(3.2,.9,1.7,.1),"#2f74d0",0,.45,0),a(y(3.3,.24,1.8,.04),"#ffd23f",0,.72,0),...[-1,0,1].map(lt=>a(x(.32,.32,1.6,14),["#e2382c","#fff","#3fbf5a"][lt+1],lt*.95,1.4,0)),...[-1,0,1].map(lt=>a(x(.25,.25,.05,12),"#1b1c21",lt*.95,2.21,0))]);let at=.1,G=[];p.tick=lt=>{if(p.on&&p.near<130&&(at-=lt)<0){at=p.t<9?.75:3.4;let Mt=V((Math.random()*3|0)*.95-.95,2.2,0);G.push({x:Mt.x,y:Mt.y,z:Mt.z,vx:(Math.random()-.5)*5,vz:(Math.random()-.5)*5,t:0,c:qo(np)}),p.t<12&&De("knock")}G=G.filter(Mt=>{if(Mt.t+=lt,Mt.y+=15*Math.sqrt(W)*(1-Mt.t*.55)*lt,Mt.x+=Mt.vx*lt,Mt.z+=Mt.vz*lt,Mt.t<.95)return Math.random()<.6&&La(Mt.x,Mt.y,Mt.z,0,-1,0,"#ffe9a8",.35,.3*W),!0;for(let Pt=0;Pt<15;Pt++){let vt=Pt*2.4,we=Math.acos(1-2*(Pt+.5)/15),fn=6.4*W;La(Mt.x,Mt.y,Mt.z,Math.sin(we)*Math.cos(vt)*fn,Math.cos(we)*fn,Math.sin(we)*Math.sin(vt)*fn,Pt%4?Mt.c:"#fff",1.1,.42*W,4)}return!1})}},rocket(p,B,V,W){B([a(x(2.4,2.7,.5,24),"#8b95a5",0,.25,0),a(new Fn(2.1,.14,8,30),"#ffd23f",0,.52,0,m),a(y(.5,6.4,.5,.05),"#d3203a",-2.5,3.2,0),...[1.6,3.2,4.8].map(lt=>a(y(1.1,.16,.3,.03),"#d3203a",-1.9,lt,0))]);let at=B([a(x(.85,.95,3.2,20),"#fff",0,2.5,0),a(new $n(.86,1.7,20),"#e2382c",0,4.95,0),a(x(.98,.7,.5,18),"#5b6068",0,.7,0),a(_(.4),"#5cc8ff",0,3.1,.68,0,0,0,1,1,.5),a(new Fn(.42,.09,8,18),"#ffd23f",0,3.1,.8),...[0,1,2,3].map(lt=>a(y(.14,1.5,1,.05),"#e2382c",Math.sin(lt*m)*1.15,1.2,Math.cos(lt*m)*1.15,0,lt*m))],0,.4,0),G=0;p.tick=lt=>{if(!p.on&&G===0)return;G+=lt,G>7.5&&(G=(p.on,0));let Pt=G<.9?0:G<3.6?((G-.9)/2.7)**2:G<4.4?1:G<6.9?1-(G-4.4)/2.5*(2-(G-4.4)/2.5):0;if(at.position.y=.4+Pt*19,G>.2&&G<6.9&&p.near<130&&Math.random()<lt*34){let vt=V((Math.random()-.5)*.6,at.position.y+.4,(Math.random()-.5)*.6);La(vt.x,vt.y,vt.z,(Math.random()-.5)*3,-5*W,(Math.random()-.5)*3,qo(["#ffb02e","#ff6a1e","#fff1c0","#c9ced4"]),.55,.55*W)}G>.2&&G-lt<=.2&&p.t<20&&p.near<90&&De("air")}},cage(p,B){B([a(x(1.9,2,.35,22),"#8a5a33",0,.17,0),...[...Array(12)].filter((lt,Mt)=>Mt>1).map((lt,Mt)=>a(x(.06,.06,3.2,6),"#d6a83a",Math.sin((Mt+2)*.5236-.26)*1.6,1.9,Math.cos((Mt+2)*.5236-.26)*1.6)),a(new Fn(1.6,.1,8,26),"#d6a83a",0,3.5,0,m),a(new Rs(1.62,16,6,0,6.3,0,m),"#3fbf5a",0,3.5,0),a(_(.25),"#ffd23f",0,5.2,0)]);let V=B([a(y(1.5,2.9,.1,.03),"#f1c95a",.75,0,0),a(y(1,2.2,.12,.03),"#fbe7b0",.75,0,0)],-.75,1.9,1.5),W=B(Yh(20).map(lt=>lt),0,.4,0);W.scale.setScalar(.62);let at=0,G=0;p.tick=lt=>{at=d(at+(p.on?lt*.7:-lt*.7),0,1),V.rotation.y=-2*Math.min(1,at*2.5);let Mt=d(at*1.6-.6,0,1);Mt>0?(G+=lt*1.15,W.position.set(Math.sin(G)*5.4*Mt,.4+(5+Math.sin(G*2.3)*.8)*Mt,Math.cos(G)*5.4*Mt),W.rotation.set(0,G+m,On?0:Math.sin(p.t*9)*.16)):(W.position.set(0,.4,0),W.rotation.set(0,0,0))}},carousel(p,B){B([a(x(3.2,3.4,.4,30),"#d3203a",0,.2,0)]);let V=B([a(x(3,3,.2,30),"#fff1d8",0,.1,0),a(x(.3,.3,4.4,14),"#ffd23f",0,2.3,0),a(new $n(3.5,1.5,16),"#e2382c",0,5.1,0),a(new $n(2.3,1.06,16),"#fff6e4",0,5.42,0),a(new $n(1.1,.6,14),"#e2382c",0,5.75,0),a(_(.3),"#ffd23f",0,6.1,0),a(new Fn(3.4,.14,8,30),"#ffd23f",0,4.35,0,m),...[0,1,2,3].map(G=>a(x(.07,.07,4,8),"#ffd23f",Math.sin(G*m)*2.1,2.2,Math.cos(G*m)*2.1))],0,.4,0),W=[26,11,3,10].map((G,lt)=>{let Mt=B(Yh(G),Math.sin(lt*m)*2.1,.9,Math.cos(lt*m)*2.1,V);return Mt.scale.setScalar(.62),Mt.rotation.y=lt*m+m,Mt}),at=0;p.tick=G=>{at=A(at,p.on?1.1:0,1-Math.exp(-G*1.2)),V.rotation.y+=at*G,W.forEach((lt,Mt)=>{lt.position.y=.9+Math.sin(p.t*2.6+Mt*m)*.45*Math.min(1,at)})},p.song=1},popcorn(p,B,V,W){B([a(y(2.6,1.9,2,.1),"#d3203a",0,1.3,0),...[-.9,0,.9].map(G=>a(y(.42,1.92,2.04,.03),"#fff6e4",G,1.3,0)),a(y(2.9,.3,2.3,.08),"#ffd23f",0,2.35,0),...[-1,1].map(G=>a(new ni(.45,.45,.22,16),"#23262b",G*1.05,.42,1.05,m)),a(x(.95,.6,.9,18),"#aeb9c0",0,2.9,0)]);let at=0;p.tick=G=>{if(!(!p.on||p.near>90)){for(at+=G*(On?7:p.t<10?20:9);at>1;){at--;let lt=V(0,3.3,0),Mt=Math.random()*6.28,Pt=(1+Math.random()*2.6)*W;La(lt.x,lt.y,lt.z,Math.cos(Mt)*Pt,(6+Math.random()*4)*Math.sqrt(W),Math.sin(Mt)*Pt,qo(["#fff8e0","#ffffff","#ffe9a0"]),1.3*Math.sqrt(W),.5*W,15)}p.p=(p.p||0)-G,p.p<0&&p.t<8&&(p.p=.16+Math.random()*.2,De("knock"))}}},radio(p,B,V,W){B([a(y(3.6,2.2,1.1,.2),"#c9603a",0,1.3,0),a(y(3.2,.5,1.14,.06),"#fff1d8",0,1.95,.02),a(y(1,.3,1.18,.04),"#2b2c31",0,1.95,.02),a(x(.05,.05,2.2,6),"#cfd3d8",1.4,3.2,0,0,0,-.4),...[-1,1].map(lt=>a(x(.14,.14,.2,12),"#ffd23f",lt*1.2,1.95,.6,m))]);let at=[-1,1].map(lt=>B([a(x(.66,.66,.14,20),"#23262b",0,0,0,m),a(x(.34,.2,.18,16),"#8b95a5",0,0,.04,m)],lt*.95,1.05,.58)),G=0;p.tick=lt=>{if(at.forEach((Mt,Pt)=>Mt.scale.setScalar(p.on&&!On?1+.13*Math.abs(Math.sin(p.t*5.2+Pt)):1)),p.on&&p.near<80&&(G-=lt)<0){G=.55;let Mt=V((Math.random()-.5)*2,2.8,0);La(Mt.x,Mt.y,Mt.z,(Math.random()-.5)*1.6,2.4*W,(Math.random()-.5)*1.6,qo(np),1.7,.55*W,.4)}},p.song=2}},g1=[null,[[392,0],[523,.3],[659,.6],[784,.9],[659,1.2],[523,1.5],[587,1.8],[698,2.1],[880,2.4],[784,3],[659,3.3],[523,3.9]],[[523,0],[523,.22],[659,.44],[784,.88],[880,1.1],[784,1.32],[659,1.76],[587,2.2],[587,2.42],[698,2.64],[880,3.08],[784,3.3],[659,3.52],[523,3.96]]],ip=([p,B,V=0,W=1,at],G,lt)=>{let Mt=new zn,Pt={g:Mt,kind:p,on:0,t:0,near:1e9,tick(){},set(we,fn){if(Pt.on=we?1:0,Pt.t=fn?99:0,we&&!fn&&Pt.song)for(let[an,hi]of g1[Pt.song])De("strike",an,.035,.6,hi,"bell")}};Mt.position.set(...B),Mt.rotation.y=V,Mt.scale.setScalar(W),G.add(Mt);let vt=(we,fn=0,an=0,hi=0,Vi=Mt)=>{let bi=new zn;return bi.add(D(we)),bi.position.set(fn,an,hi),Vi.add(bi),bi};return m1[p](Pt,vt,(we,fn,an)=>Mt.localToWorld(k.set(we,fn,an)),W,at),lt&&Pt.set(1,!0),le.push(Pt),Pt},pr=(p,B,V=6.2832)=>new Fn(p,B,8,18,V),x1={banana:()=>[a(pr(.95,.24,2.3),"#ffd23f",0,.2,0,0,0,.42),a(_(.2),"#6b431d",.87,.58,0),a(_(.16),"#6b431d",-.85,.55,0)],bucket:()=>[a(x(.8,.58,1.15,20),"#2f74d0",0,.58,0),a(pr(.8,.07),"#8fbaf0",0,1.15,0,m),a(x(.72,.72,.06,18),"#8fdcff",0,1.08,0),a(pr(.78,.06,u),"#cfd3d8",0,1.15,0)],cheese:()=>[a(new ni(1.2,1.2,.85,3),"#ffd23f",0,.43,0),...[[.2,.87,.3],[-.35,.87,-.1],[.1,.87,-.5]].map(p=>a(_(.16),"#e0a91c",...p,0,0,0,1,.3,1))],battery:()=>[a(x(.5,.5,1,18),"#23262b",0,.5,0),a(x(.5,.5,.5,18),"#d6883a",0,1.25,0),a(x(.2,.2,.16,12),"#cfd3d8",0,1.58,0),a(y(.3,.1,.06,.01),"#ffd23f",0,.6,.5),a(y(.1,.3,.06,.01),"#ffd23f",0,.6,.5)],egg:()=>[a(_(.72,14),"#fff3d6",0,.88,0,0,0,0,1,1.24,1),...[[.3,1.2,.52],[-.4,.8,.5],[.5,.6,.3],[-.2,1.4,-.4],[-.55,1,-.3],[.3,.7,-.58]].map(p=>a(_(.16),"#7fc46a",...p,0,0,0,1,1,.6))],candy:()=>[a(x(.17,.17,1.5,12),"#fff",0,.75,0),a(pr(.4,.17,u),"#fff",.4,1.5,0),a(_(.17),"#e2382c",.8,1.48,0),...[.2,.6,1,1.4].map(p=>a(x(.185,.185,.17,12),"#e2382c",0,p,0,0,0,.35)),...[.7,1.6,2.4].map(p=>a(_(.2),"#e2382c",.4-Math.cos(p)*.4,1.5+Math.sin(p)*.4,0,0,0,0,.8,.9,1))],bone:()=>[a(x(.24,.24,1.5,12),"#fff6e6",0,.45,0,0,0,m),...[-1,1].flatMap(p=>[a(_(.33),"#fff6e6",p*.8,.45,.25),a(_(.33),"#fff6e6",p*.8,.45,-.25)])],sock:()=>[a(x(.42,.42,1.3,14),"#ffffff",0,1.1,0),a(_(.44),"#e2382c",0,.44,0),a(_(.44),"#ffffff",0,.42,.4),a(_(.45),"#e2382c",0,.4,.75),...[1.1,1.5].map(p=>a(x(.435,.435,.2,14),"#e2382c",0,p,0))]},sp=p=>typeof p=="number"?Yh(p):x1[p](),xc=(p,B)=>{let V=document.createElement("canvas");V.width=V.height=128;let W=V.getContext("2d");W.fillStyle="#fff",W.beginPath(),W.arc(64,64,62,0,7),W.fill(),W.fillStyle=p,W.beginPath(),W.arc(64,64,52,0,7),W.fill(),W.fillStyle=W.strokeStyle="#2a1520",W.lineWidth=10,W.lineCap=W.lineJoin="round",B(W);let at=new Er(V);return at.colorSpace=Bi,new fo({map:at,depthTest:!1,depthWrite:!1,toneMapped:!1,fog:!1,transparent:!0})},la={carry:xc("#ffd23f",p=>{p.beginPath(),p.roundRect(42,62,42,36,14),p.fill();for(let B=0;B<4;B++)p.beginPath(),p.roundRect(42+B*11,[40,32,34,42][B],9.5,36,5),p.fill();p.save(),p.translate(40,82),p.rotate(-.75),p.beginPath(),p.roundRect(-6,-24,11,30,5),p.fill(),p.restore()}),lever:xc("#ffd23f",p=>{p.beginPath(),p.moveTo(58,88),p.lineTo(82,46),p.stroke(),p.fillStyle="#d3203a",p.beginPath(),p.arc(84,42,13,0,7),p.fill(),p.fillStyle="#2a1520",p.beginPath(),p.roundRect(34,84,58,14,6),p.fill()}),push:xc("#ffd23f",p=>{p.beginPath(),p.moveTo(32,64),p.lineTo(82,64),p.moveTo(64,42),p.lineTo(86,64),p.lineTo(64,86),p.stroke(),p.fillRect(93,42,7,44)}),goal:xc("#6fdc7c",p=>{p.fillStyle="#d3203a",p.beginPath(),p.moveTo(64,98),p.bezierCurveTo(14,62,34,28,64,50),p.bezierCurveTo(94,28,114,62,64,98),p.fill()})},qh=(p,B)=>{let V=new ho(la[p.k]);V.renderOrder=9,V.visible=!1,h.add(V),p.sg=V,p.sh=B},_1=new zs({color:"#5df07a",transparent:!0,opacity:.8,depthWrite:!1,side:zi,fog:!1}),Da=new Un(new Pl(1.5,2,32).rotateX(-m),_1),Br=D([a(new $n(.55,1.15,3).rotateX(m),"#ffd23f",0,0,0,0,0,0,1,.3,1)]),zr=new ho(la.goal);Br.castShadow=!1,zr.renderOrder=9;for(let p of[Da,Br,zr])p.visible=!1,h.add(p);function y1(p,B,V=h){let W=l.isDone(p),at=new zn,G=o(...B.p),lt=o(...B.to),Mt=B.gs||1.5,Pt=Math.atan2(G.x-lt.x,G.z-lt.z),vt=B.inside?o(lt.x,lt.y+B.inside,lt.z):o(lt.x+Math.sin(Pt+.62)*Mt*2.1,0,lt.z+Math.cos(Pt+.62)*Mt*2.1);B.inside||(vt.y=B.at?B.at(vt.x,vt.z):lt.y),at.add(D(sp(B.item))),at.scale.setScalar(B.s||1);let we=null;B.who!==void 0&&(we=D(sp(B.who)),we.scale.setScalar(Mt),we.position.copy(lt),we.rotation.y=Pt,V.add(we)),at.position.copy(W?vt:G),at.rotation.y=W?Pt:Pt+u,V.add(at);let fn={id:p,k:"carry",g:at,goal:we,home:G,to:lt,end:vt,f:Pt,into:V,done:W,say:B.say,thx:"Thank you!",gr:B.gr||Mt*1.1+2.7,hop:0,sz:B.s||1};return qh(fn,2.3*(B.s||1)+1.4),dt.push(fn),fn}function v1(p,B,V=h){let W=l.isDone(p),at=new zn,G=new zn,lt=B.s||1.15;at.add(D([a(y(1.5,.5,2.1,.1),"#5b6068",0,.25,0),a(y(1.52,.2,2.12,.04),"#ffd23f",0,.12,0),a(y(.3,.12,1.5,.03),"#23262b",0,.5,0)])),G.add(D([a(x(.13,.16,2.3,12),"#cfd3d8",0,1.1,0),a(_(.42,14),"#d3203a",0,2.4,0)])),G.position.y=.45,G.rotation.x=W?.62:-.62,at.add(G),at.position.set(...B.p),at.rotation.y=B.ry||0,at.scale.setScalar(lt),V.add(at);let Mt={id:p,k:"lever",g:at,arm:G,done:W,on:W,a:W?.62:-.62,m:ip(B.m,V,W),into:V,thx:"Good job!",sz:lt};return qh(Mt,4.3*lt),dt.push(Mt),Mt}let M1={ball:p=>[a(_(p,20),"#e2382c",0,0,0),a(pr(p*.96,p*.17),"#ffffff",0,0,0),a(pr(p*.97,p*.13),"#2f74d0",0,0,0,0,m)],rock:p=>[a(new sr(p*1.04,1),"#8d877c",0,0,0),a(new sr(p*.6,0),"#a49d90",p*.46,p*.3,p*.3),a(new sr(p*.55,0),"#77716a",-p*.5,-p*.2,p*.35)],meteor:p=>[a(new sr(p*1.04,1),"#5c6288",0,0,0),...[[.6,.6,.5],[-.7,.3,.6],[.1,-.8,.6],[-.3,.5,-.85],[.8,-.3,-.5]].map(B=>a(_(p*.3),"#3f4466",B[0]*p,B[1]*p,B[2]*p,0,0,0,1,1,.8))],snow:p=>[a(_(p,20),"#ffffff",0,0,0),...[[.7,.5,.4],[-.5,.6,.5],[.2,-.6,.7]].map(B=>a(_(p*.2),"#dcebf7",B[0]*p,B[1]*p,B[2]*p))],gum:p=>[a(_(p,20),"#ff7fb3",0,0,0),a(pr(p*.97,p*.16),"#ffffff",0,0,0,.6),a(_(p*.3),"#ffd1e4",p*.5,p*.6,p*.45)],log:p=>[a(x(p,p,4.6,18),"#8a5a33",0,0,0,m),...[-1,1].flatMap(B=>[a(x(p*.86,p*.86,.06,18),"#e3b77c",0,0,B*2.31,m),a(pr(p*.45,.05),"#b98648",0,0,B*2.35)]),a(x(.25,.3,.7,8),"#8a5a33",0,p*1.05,.7),a(_(.4),"#5b9c4a",0,p*1.4,.75)],box:p=>[a(y(p*1.7,p*1.7,p*1.7,.12),"#c98a4e",0,0,0),...[-1,1].flatMap(B=>[a(y(p*1.76,p*.3,p*1.76,.04),"#9a5f2c",0,B*p*.66,0)]),a(y(p*.3,p*1.5,p*1.78,.03),"#9a5f2c",0,0,0),a(y(p*1.78,p*1.5,p*.3,.03),"#9a5f2c",0,0,0)]},b1={net:()=>[...[-1,1].flatMap(p=>[a(x(.17,.17,3.6,10),"#fff",p*2.7,1.8,1),a(x(.1,.1,3.2,8),"#fff",p*2.7,1.3,-.4,-.75)]),a(x(.17,.17,5.6,10),"#fff",0,3.6,1,0,0,m),...[...Array(8)].map((p,B)=>a(y(.05,3.2,.05,.01),"#dfe8ef",-2.45+B*.7,1.7,-.35,.72)),...[0,1,2,3,4].map(p=>a(y(5.4,.05,.05,.01),"#dfe8ef",0,.5+p*.62,-1.35+p*.52))],pad:()=>[a(x(2.3,2.5,.24,28),"#5b6068",0,.12,0),a(pr(2.1,.12),"#ffd23f",0,.25,0,m)],snowman:()=>[a(_(1.75,20),"#fff",0,1.45,0),...[1,1.6,2.2].map(p=>a(_(.14),"#23262b",0,p,1.68-Math.abs(p-1.5)*.25)),...[-1,1].map(p=>a(x(.08,.1,2,7),"#6b431d",p*2.2,2.2,0,0,0,-p*.95))]};function S1(p,B,V=h){let W=l.isDone(p),at=new zn,G=new zn,lt=B.r||1.6,Mt=o(...B.p);G.add(D(M1[B.what](lt))),G.position.y=B.what==="box"?lt*.85:lt,at.add(G),V.add(at),at.rotation.y=B.ry||0;let Pt={id:p,k:"push",what:B.what,g:at,b:G,r:lt,home:Mt,p:Mt.clone(),to:B.to?o(...B.to):null,pts:B.pts||null,into:V,done:W,stuck:0,thx:B.pts?"The track is clear!":"Good job!",sz:lt,ry:B.ry||0,grow:B.what==="snow"};if(Pt.to){let vt=Math.atan2(Mt.x-Pt.to.x,Mt.z-Pt.to.z);Pt.f=vt;let we=new zn;we.add(D(b1[B.goal]())),we.position.copy(Pt.to),we.rotation.y=vt,we.scale.setScalar(lt/1.6),V.add(we),Pt.goal=we,Pt.gk=B.goal,B.goal==="pad"&&(Pt.cap=D([a(x(1.8,1.8,.4,24),"#e2382c",0,.36,0)]),we.add(Pt.cap)),B.goal==="snowman"&&(Pt.hat=D([a(_(.13),"#23262b",-.36,.2,.92),a(_(.13),"#23262b",.36,.2,.92),a(new $n(.16,.9,10),"#f2801b",0,-.05,1.3,m),a(x(.95,.95,.12,20),"#23262b",0,.82,0),a(x(.62,.66,.95,20),"#23262b",0,1.3,0),a(x(.67,.68,.2,20),"#d3203a",0,.96,0)]),Pt.hat.visible=!1,we.add(Pt.hat))}return B.m&&(Pt.m=ip(B.m,V,W)),Pt.end=E1(Pt,B.rest),W&&(Pt.p.copy(Pt.end),rp(Pt)),Pt.on=!W&&_c(Pt),Na(Pt),qh(Pt,lt*2+1.9),dt.push(Pt),Pt}let _c=p=>l.rail?l.rail(p.p.x,p.p.z,p.p.y)<2.2+p.r*.55:!1,E1=(p,B)=>B?o(...B):p.gk==="snowman"?o(p.to.x,p.to.y+2.35*p.r/1.6,p.to.z):p.gk==="net"?o(p.to.x-Math.sin(p.f)*.1,p.to.y,p.to.z-Math.cos(p.f)*.1):p.gk==="pad"?o(p.to.x,p.to.y+.42*p.r/1.6,p.to.z):p.home.clone(),rp=p=>{p.gk==="pad"&&(p.cap.position.y=-.22),p.gk==="snowman"&&(p.hat.visible=!0,p.hat.position.y=3.35,p.b.rotation.set(0,0,0))},Na=p=>{if(p.g.position.copy(p.p),p.grow){let B=p.done?.62:d(.62+p.home.distanceTo(p.p)*.03,.62,1);p.b.scale.setScalar(B),p.b.position.y=p.r*B}},Zo=p=>{let B=p.into;for(;B;){if(!B.visible)return!1;B=B.parent}return!0},Js=p=>p.k==="push"?p.p:p.g.position,mr=(p,B)=>Math.hypot(p.x-B.x,p.z-B.z);function w1(p,B){for(let V=0;V<20;V++)cs(p.x+(f()-.5)*3,p.y+1.5,p.z+(f()-.5)*3,(f()-.5)*10,4+f()*7,(f()-.5)*10,V%3?B:"#ffd23f",1,.55,10)}function yc(p,B){p.done=!0;let[V,W]=l.done(p.id);w1(B,p.k==="carry"?"#ff7fa8":"#7be07a"),[659,784,1047,1319].forEach((G,lt)=>De("strike",G,.035,.8,lt*.1,"bell"));let at=V>=W;l.tell(at?"You did every job!":p.thx+" "+V+" of "+W,3.2),us(at?"You did every job!":p.thx),at&&De("hooray"),ap()}let ap=()=>{let p=l.jobsDone?.();r("xjobs").hidden=!p||!R.on,p&&(r("xjobs").lastElementChild.textContent=p[0]+" of "+p[1])};function Zh(p){Xt||p.done||p.fly||(Xt=p,p.g.removeFromParent(),h.add(p.g),De("clunk"),l.tell(p.say,3.6),us(p.say))}function op(){let p=Xt;if(!p)return;Xt=null;let B=R.p.x+Math.sin(R.face)*2*Math.max(1,p.sz*.8),V=R.p.z+Math.cos(R.face)*2*Math.max(1,p.sz*.8),W=Or(B,V,R.p.y+.4);(W===null||R.p.y-W>3||I(R.p.x,R.p.z,B,V,R.p.y))&&(B=R.p.x,V=R.p.z,W=R.p.y),p.g.position.set(B,W,V),p.g.visible=!0,De("knock")}function T1(p){Xt=null;let B=p.g.position.clone();p.fly={a:B,b:p.end,t:0,h:2.4,then(){p.g.removeFromParent(),p.into.add(p.g),p.g.rotation.y=p.f,De("good"),p.hop=1.6,yc(p,p.end)}}}function Jh(p){p.wait>0||(p.on=!p.on,p.wait=.7,mn=.5,De("clunk"),p.m.set(p.on),p.done||(p.done=!0,setTimeout(()=>{Vs||yc(p,Js(p))},700)))}let lp=p=>mr(Js(p),R.p)<(p.k==="lever"?3.9:3.4)+p.sz*.6&&Math.abs(Js(p).y-R.p.y)<4,A1={open:'<path d="M3 11h18v9H3zM3.500 9 20 3l1 2.800L8 9.500z"/>',grab:'<path d="M7 12V5.500a1.300 1.300 0 0 1 2.600 0V4a1.300 1.300 0 0 1 2.600 0v1a1.300 1.300 0 0 1 2.600 0v1.500a1.300 1.300 0 0 1 2.600 0V15c0 4-2 6.500-5.500 6.500S7 20 5.600 17.500L3.400 13.600a1.300 1.300 0 0 1 2.200-1.300z"/>',pull:'<path d="M3 17h15v4H3zM9.500 15.500 15 6.200l1.800 1L12 16.500z"/><circle cx="17" cy="5" r="3"/>',drop:'<path d="M9 3h6v8h4.500L12 18.500 4.500 11H9zM4 20h16v2H4z"/>'};function vc(){let p=null;for(let V of dt){if(V.fly||!Zo(V)||V===Xt||!(V.k==="lever"||V.k==="carry"&&!V.done&&!Xt)||!lp(V))continue;let at=mr(Js(V),R.p);(!p||at<p.d)&&(p={d:at,t:V.k==="lever"?"pull":"grab",n:V.k==="lever"?"Pull":"Grab",f:()=>V.k==="lever"?Jh(V):Zh(V)})}let B=Re();return B&&(!p||p.d>2.6)&&(p={t:"open",n:"Open",f:()=>Le(B)}),p||(Xt?{t:"drop",n:"Put down",f:op}:null)}function R1(p,B){let V=null;for(let at of dt){if(at.fly||at===Xt||!Zo(at)||at.done&&at.k!=="lever")continue;let G=z.copy(Js(at));G.y+=at.sz*1.1;let lt=G.distanceTo(Tn.position);if(lt>70)continue;let Mt=Fe(G);if(!Mt)continue;let Pt=Math.hypot(Mt[0]-p,Mt[1]-B);Pt<Math.max(38,innerHeight*at.sz*1.3/lt)&&(!V||Pt<V.e)&&(V={q:at,e:Pt})}if(!V)return!1;let W=V.q;return R.on?W.k==="push"?l.tell("Walk into it to push it!",2.4):lp(W)?W.k==="lever"?Jh(W):Zh(W):l.tell("Walk closer!",1.8):(l.tell("Get out to reach it!",2.4),$h(3)),!0}let Ua=0,$h=p=>{Ua=Math.max(Ua,p)},C1=(p,B,V)=>{if(Math.hypot(B-p.home.x,V-p.home.z)>(p.pts?15:38)||I(p.p.x,p.p.z,B,V,p.p.y+.5)||l.far&&!l.far(B,V))return!1;let W=p.r*.72;for(let at=0;at<9;at++){let G=at*.7854,lt=at<8?ji(B+Math.cos(G)*W,V+Math.sin(G)*W):ji(B,V);if(lt!==lt||lt>p.p.y+(l.climb||1.25)||lt<p.p.y-3||lt<(l.wet??-1e9)+.3)return!1}return!0},cp=(p,B,V,W)=>{if(p.what!=="box"){if(p.what==="log"){let at=Math.sin(p.ry),G=Math.cos(p.ry);p.b.rotateZ((V*at-B*G)*W/p.r);return}k.set(V,0,-B),p.b.quaternion.premultiply(new es().setFromAxisAngle(k,W/(p.r*p.b.scale.x)))}};function fp(p,B,V){let W=R.p.x+p,at=R.p.z+B;for(let G of dt){if(G.k!=="push"||Math.abs(G.p.y-R.p.y)>2.8||!Zo(G))continue;let lt=G.p.x-W,Mt=G.p.z-at,Pt=Math.hypot(lt,Mt)||.01,vt=G.r*(G.grow?G.b.scale.x:1)+.55;if(Pt>=vt)continue;let we=lt/Pt,fn=Mt/Pt,an=Math.hypot(p,B)||1e-6,hi=p/an,Vi=B/an;if(G.done||G.fly||we*hi+fn*Vi<.3){W=G.p.x-we*vt,at=G.p.z-fn*vt;continue}{let ki=G.p.x-R.p.x,ms=G.p.z-R.p.z,$s=Math.hypot(ki,ms);$s>.3&&(we=ki/$s,fn=ms/$s)}let bi=hi*.55+we*.45,ps=Vi*.55+fn*.45,kr=0,Ec=0;if(G.pts){let ki=null,ms=1e9;for(let jh of G.pts){let bp=Math.hypot(jh[0]-G.p.x,jh[1]-G.p.z);bp<ms&&(ms=bp,ki=jh)}let $s=bi*ki[2]+ps*ki[3];Math.abs($s)>.25&&(kr=ki[2]*Math.sign($s),Ec=ki[3]*Math.sign($s))}else if(G.to){let ki=mr(G.to,G.p)||1;kr=(G.to.x-G.p.x)/ki,Ec=(G.to.z-G.p.z)/ki}bi*kr+ps*Ec>.15&&(bi+=kr*1.3,ps+=Ec*1.3);let vp=Math.hypot(bi,ps)||1;bi/=vp,ps/=vp;let $o=an*.6,Mp=!1;for(let[ki,ms]of[[bi,ps],[Math.sign(bi)*Math.min(1,Math.abs(bi)*1.2),0],[0,Math.sign(ps)*Math.min(1,Math.abs(ps)*1.2)]])if(Math.abs(ki)+Math.abs(ms)>.3&&C1(G,G.p.x+ki*$o,G.p.z+ms*$o)){G.p.x+=ki*$o,G.p.z+=ms*$o,cp(G,ki,ms,$o),Mp=!0;break}if(Wn=.18,!Mp)G.stuck+=V,W=R.p.x,at=R.p.z,Math.hypot(G.p.x-W,G.p.z-at)<vt-.05&&(W=G.p.x-we*vt,at=G.p.z-fn*vt),G.stuck>1.1&&(G.stuck=0,P1(G));else{G.stuck=Math.max(0,G.stuck-V*2);let ki=we+(bi-we)*Math.min(1,V*5),ms=fn+(ps-fn)*Math.min(1,V*5),$s=Math.hypot(ki,ms)||1;W=G.p.x-ki/$s*vt,at=G.p.z-ms/$s*vt,I1(G)}}return[W,at]}function I1(p){let B=ji(p.p.x,p.p.z);B===B&&B<p.p.y+1.3&&(p.p.y=A(p.p.y,B,.3)),p.on=_c(p),p.rt=(p.rt||0)+1,p.rt%16===0&&De("knock"),Na(p);let V=null;if(p.pts){let W=1e9,at;for(let G of p.pts){let lt=Math.hypot(G[0]-p.p.x,G[1]-p.p.z);lt<W&&(W=lt,at=G)}if(W>3.9+p.r*.3){let G=Math.sign((p.p.x-at[0])*at[2]+(p.p.z-at[1])*at[3]);V=o(p.p.x+at[2]*G*1.6,p.p.y,p.p.z+at[3]*G*1.6);let lt=ji(V.x,V.z);lt===lt&&Math.abs(lt-V.y)<1.5?V.y=lt:V.copy(p.p)}}else p.to&&mr(p.p,p.to)<(p.gk==="net"?2.9:p.gk==="snowman"?3.5:2)*p.r/1.6&&(V=p.end);V&&(p.fly={a:p.p.clone(),b:V,t:0,h:p.gk==="snowman"?4:p.gk?.7:0,roll:1,then(){rp(p),p.m&&(p.m.set(1),De("clunk")),p.on=!1,yc(p,p.p),Na(p)}})}let P1=p=>{l.tell("Oops! Try again!",2),p.fly={a:p.p.clone(),b:p.home,t:0,h:6,then(){p.p.copy(p.home),p.on=_c(p),Na(p),De("knock")}}};function L1(p){if(l.solid&&!l.solid())return;let[B]=l.cars()[0],V=l.k();v.set(0,0,1).applyQuaternion(B.quaternion);let W=null;for(let at of dt){if(at.k!=="push"||!at.on||at.done||at.fly||!Zo(at)||Math.abs(at.p.y-B.position.y+In.dy)>3)continue;let G=at.p.x-B.position.x,lt=at.p.z-B.position.z,Mt=Math.hypot(G,lt),Pt=G*v.x+lt*v.z,vt=Math.abs(G*v.z-lt*v.x);if(Pt<=0||Mt>52||vt>2.6+Pt*.3)continue;let we=Mt-3.6*V-at.r-1.6;(!W||we<W.gap)&&(W={q:at,gap:we})}if(!W){We=null,on=0;return}if(l.cap(W.gap<.5?0:W.gap*.95+.4),!(W.gap>=1.6)){if(We!==W.q){We=W.q,on=0,l.halt(),De("brakes");let at={log:"A log",rock:"A rock",meteor:"A rock",ball:"A ball",gum:"A gumball",snow:"A snowball",box:"A box"}[W.q.what];l.tell(at+" is on the track! Get out and push it!",4.5),us("Something is on the track! Get out and push it away!")}on+=p,$h(.4),on>16&&on-p<=16&&l.tell("Get out and push it!",3.5),on>60&&Kh(W.q)}}let Kh=(p,B)=>{let V=[p.p.x,p.p.z,1,0],W=1e9;for(let G of p.pts||[]){let lt=Math.hypot(G[0]-p.p.x,G[1]-p.p.z);lt<W&&(W=lt,V=G)}let at=p.pts?p.end:p.home;p.done=!!p.pts,p.fly={a:p.p.clone(),b:at,t:0,h:2,roll:1,then(){p.p.copy(at),p.on=p.done?!1:_c(p),Na(p),B&&p.done&&yc(p,p.p)}},B&&(p.fly.h=7,p.fly.roll=0),We=null,l.start(),B||l.tell("It rolled away! Off we go!",3)};function D1(p){let B=te(),V=zt();p1(p),mn>0&&(mn-=p),Wn>0&&(Wn-=p);for(let vt of le)vt.near=vt.g.position.distanceTo(B),vt.near<170&&(vt.t+=p,vt.tick(p));let W=null,at=!!Vt?.visible;for(let vt in la)la[vt].depthTest=at;for(let vt of dt){if(vt.wait>0&&(vt.wait-=p),vt.k==="lever"&&(vt.a=A(vt.a,vt.on?.62:-.62,1-Math.exp(-p*11)),vt.arm.rotation.x=vt.a),vt.fly){let an=vt.fly;an.t=Math.min(1,an.t+p*1.7);let hi=an.t*an.t*(3-2*an.t),Vi=vt.k==="push"?vt.p:vt.g.position;an.roll&&vt.k==="push"&&vt.what!=="box"&&cp(vt,(an.b.x-an.a.x)/(mr(an.a,an.b)||1),(an.b.z-an.a.z)/(mr(an.a,an.b)||1),p*3),Vi.lerpVectors(an.a,an.b,hi),Vi.y+=Math.sin(an.t*u)*an.h,vt.k==="push"&&Na(vt),an.t>=1&&(vt.fly=null,an.then())}if(vt.goal&&vt.k==="carry"){vt.hop=Math.max(0,vt.hop-p);let an=mr(vt.to,B);vt.goal.position.y=vt.to.y+(On?0:vt.hop>0?Math.abs(Math.sin(vt.hop*9))*1.2:!vt.done&&an<26?Math.abs(Math.sin(pi*4))*.35:0)}let we=V&&!vt.done&&!vt.fly&&vt!==Xt&&!l.busy?.()&&Zo(vt),fn=1e9;if(we&&(fn=Js(vt).distanceTo(B)),vt.sg.visible=we&&fn<(R.on?95:70)&&!(R.on&&fn<2.5),vt.sg.visible){let an=Js(vt),hi=d(an.distanceTo(Tn.position)*.062,1.3,5);vt.sg.position.set(an.x,an.y+vt.sh+(On?0:Math.sin(pi*3+vt.id)*.22),an.z),vt.sg.scale.setScalar(hi)}we&&fn<(l.reach||80)&&(!W||fn<W.d)&&!I(B.x,B.z,Js(vt).x,Js(vt).z,B.y+1)&&(W={q:vt,d:fn})}let G=R.on?Xt?Xt.to:W&&W.q.k==="push"&&W.q.to&&W.d<7?W.q.to:W?Js(W.q):null:null,lt=R.on?Xt?Xt.to:W&&W.q.k==="push"&&W.q.to&&W.d<16?W.q.to:null:Xt?Xt.to:null;if(Br.visible=!!G&&mr(G,R.p)>5,Br.visible){let vt=Math.atan2(G.x-R.p.x,G.z-R.p.z),we=2.1+(On?0:Math.sin(pi*5)*.18);Br.position.set(R.p.x+Math.sin(vt)*we,R.p.y+.55,R.p.z+Math.cos(vt)*we),Br.rotation.y=vt}if(Da.visible=zr.visible=!!lt&&V,lt){let vt=Xt?Math.max(1,Xt.gr*.45):1.6;Da.position.set(lt.x,lt.y+.35,lt.z),Da.scale.setScalar(vt*(On?1:1+Math.sin(pi*4)*.06)),zr.position.set(lt.x,lt.y+(Xt?Xt.gr*1.15+1.2:4.6),lt.z),zr.scale.setScalar(d(zr.position.distanceTo(Tn.position)*.066,1.5,5.5))}if(R.on){if(Ua=0,Xt){let vt=Xt.g,we=Xt.sz>1.3?2.75:2.62;vt.visible=!0,vt.position.set(pe.g.position.x+Math.sin(R.face)*.1,pe.g.position.y+we,pe.g.position.z+Math.cos(R.face)*.1),vt.rotation.y=R.face+(On?0:Math.sin(pi*6)*.05*R.go),mr(Xt.to,R.p)<Xt.gr&&Math.abs(Xt.to.y-R.p.y)<6&&T1(Xt)}W&&W.q.k==="push"&&W.d<W.q.r+3.4&&!W.q.hi&&(W.q.hi=1,l.tell("Walk into it to push it!",2.6))}else if(V&&(Xt&&(Xt.g.visible=!1),L1(p),Pn>0&&(Pn-=p),W&&W.d<32&&l.can()&&l.speed()<40&&($h(.3),!W.q.nud&&Pn<=0))){W.q.nud=1,Pn=28;let vt={carry:"Somebody needs help! Get out!",lever:"Get out and pull the lever!",push:W.q.on?"":"Get out and push!"}[W.q.k];vt&&(l.tell(vt,3),Ii++<4&&us(vt))}let Mt=!!We&&!R.on;r("xout").bl!==Mt&&(r("xout").bl=Mt,e.classList.toggle("xb",Mt)),Ua=Math.max(0,Ua-p);let Pt=Ua>0;r("xout").hot!==Pt&&(r("xout").hot=Pt,r("xout").classList.toggle("hot",Pt))}let N1=()=>{Xt=null,We=null;for(let p of dt)for(let B of[p.g,p.goal,p.sg])B&&(B.removeFromParent(),B!==p.sg&&B.traverse(V=>V.geometry?.dispose()));for(let p of le)p.g.removeFromParent(),p.g.traverse(B=>{B.geometry?.dispose(),p.kind==="lamps"&&B.material?.emissiveIntensity!==void 0&&!B.geometry?.attributes.color&&B.material.dispose()});dt.length=le.length=0;for(let p of Xh)p.l=0;Yo=1,Da.visible=Br.visible=zr.visible=!1},U1=()=>[Ss,Da,Br,zr,...dt.flatMap(p=>[p.sg,...p.k==="lever"||p.done&&!p.fly?[]:[p.g],...p.k==="push"&&p.goal&&(p.gk==="net"||!p.done)?[p.goal]:[]])];function hp(){if(R.on||!l.can())return;De("brakes"),l.stop();let[p]=l.cars()[0],B=l.k(),V=o(0,0,1).applyQuaternion(p.quaternion);R.on=!0,R.p.copy(p.position),R.yaw=Math.atan2(V.x,V.z),R.face=R.yaw,R.pit=.42,R.p.y+=1.2,bs();let W=null;for(let at of[3,3.8,5,6.5,8])for(let G of[0,2.5,-2.5,-5])for(let lt of[1,-1]){if(W)break;let Mt=p.position.x+(V.z*lt*at+V.x*G)*Math.sqrt(B),Pt=p.position.z+(-V.x*lt*at+V.z*G)*Math.sqrt(B),vt=Or(Mt,Pt,R.p.y);vt!==null&&R.p.y-vt<12&&!I(p.position.x,p.position.z,Mt,Pt,vt)&&(W=o(Mt,vt,Pt))}if(!W){if(R.on=!1,We){Kh(We);return}l.start(),l.tell("Not here! Drive on a little.",2.4);return}R.p.copy(W),R.p.y+=.8,R.vy=3,R.air=1,R.face=Math.atan2(W.x-p.position.x,W.z-p.position.z),bs();{let at=p.position.x-W.x,G=p.position.z-W.z,lt=Math.hypot(at,G)||1;R.yaw=Math.atan2(V.x*.75+at/lt*.66,V.z*.75+G/lt*.66)}pe.g.visible=!0,r("xwalk").hidden=!1,e.classList.add("xw"),l.on?.(),De("knock"),us("Let's go for a walk!"),l.tell(matchMedia("(pointer:coarse)").matches?"Push the circle to walk":"Walk with the arrow keys",3.4),Sc=!0,si="?",ap()}function Mc(p){if(R.on){if(p&&Xt){let B=Xt;Xt=null,B.g.removeFromParent(),B.into.add(B.g),B.g.position.copy(B.home),B.g.visible=!0}R.on=!1,pe.g.visible=!1,r("xwalk").hidden=!0,e.classList.remove("xw"),R.sx=R.sz=0;for(let B in H)delete H[B];Fa=null,r("xknob").style.translate="",K=N=0,r("xjobs").hidden=!0,Xt&&(Xt.g.visible=!1,p||l.tell("It rides along with you!",2.4)),l.off?.(),p||(De("clunk"),l.start(),us("All aboard!"))}}r("xout").onclick=()=>hp(),r("xin").onclick=()=>Mc();let up=()=>{R.air||(R.vy=12.4,R.air=1,De("knock"))};r("xjump").onclick=up,r("xopen").onclick=()=>vc()?.f();let Fa=null,Jo=r("xstick"),dp=p=>{let B=Jo.getBoundingClientRect(),V=B.width*.36,W=(p.clientX-B.x-B.width/2)/V,at=(p.clientY-B.y-B.height/2)/V,G=Math.hypot(W,at);G>1&&(W/=G,at/=G),R.sx=W,R.sz=at,r("xknob").style.translate=W*V+"px "+at*V+"px"};Jo.addEventListener("pointerdown",p=>{Fa=p.pointerId;try{Jo.setPointerCapture(Fa)}catch{}dp(p),p.preventDefault()}),Jo.addEventListener("pointermove",p=>{p.pointerId===Fa&&dp(p)});for(let p of["pointerup","pointercancel","lostpointercapture"])Jo.addEventListener(p,B=>{B.pointerId===Fa&&(Fa=null,R.sx=R.sz=0,r("xknob").style.translate="")});let pp={ArrowLeft:"l",a:"l",ArrowRight:"r",d:"r",ArrowUp:"u",w:"u",ArrowDown:"d",s:"d"},bc=p=>{if(!R.on)return;let B=pp[p.key]||pp[p.key.toLowerCase()];if(B)H[B]=p.type==="keydown";else if(p.type==="keydown"&&!p.repeat)if(p.key===" ")up();else if(p.key==="e"||p.key==="Enter"){if(n.activeElement?.tagName==="BUTTON"&&p.key==="Enter")return;let V=vc();V?V.f():Mc()}else if(p.key==="Escape")Mc();else return;else return;p.preventDefault(),p.stopImmediatePropagation()},mp=()=>{for(let p in H)delete H[p]};addEventListener("keydown",bc,!0),addEventListener("keyup",bc,!0),addEventListener("blur",mp);function F1(p){let B=R.sx+(H.r?1:0)-(H.l?1:0),V=R.sz+(H.d?1:0)-(H.u?1:0),W=Math.min(1,Math.hypot(B,V));if(R.hand>0&&(R.hand-=p),R.go=A(R.go,W,1-Math.exp(-p*9)),W>.08){let Pt=Math.atan2(-B,-V)+R.yaw,vt=(l.speed4||8.5)*W,we=Math.sin(Pt)*vt*p,fn=Math.cos(Pt)*vt*p;R.face+=Z(Pt-R.face)*(1-Math.exp(-p*12)),!F&&R.hand<=0&&(R.yaw+=Z(Pt-R.yaw)*(1-Math.exp(-p*(Math.abs(Z(Pt-R.yaw))>2.4?0:1.1))));let an=Or(R.p.x,R.p.z,R.p.y),hi=(Vi,bi)=>I(R.p.x,R.p.z,Vi,bi,R.p.y)||l.far&&!l.far(Vi,bi)?!1:an===null||Or(Vi,bi,R.p.y)!==null;for(let[Vi,bi]of[[we,fn],[we,0],[0,fn]])if((Vi||bi)&&hi(R.p.x+Vi,R.p.z+bi)){let[ps,kr]=fp(Vi,bi,p);(ps===R.p.x+Vi&&kr===R.p.z+bi||hi(ps,kr))&&(R.p.x=ps,R.p.z=kr);break}}let at=Or(R.p.x,R.p.z,R.p.y);at===null&&(at=ji(R.p.x,R.p.z),at<=R.p.y+mc||(at=R.p.y)),R.vy-=30*p,R.p.y+=R.vy*p,R.p.y<=at||!R.air&&R.p.y-at<1.1&&R.vy<=0?(R.air&&R.vy<-9&&De("knock"),R.p.y=R.p.y<at&&!R.air?A(R.p.y,at,1-Math.exp(-p*22)):at,at-R.p.y<.02&&(R.p.y=at),R.vy=0,R.air=0):R.p.y-at>1.1&&(R.air=1),(Math.hypot(R.p.x-ei,R.p.z-Gn)>5||Math.abs(R.p.y-Vn)>.7||pi-Qn>1.5)&&bs(),R.ph+=p*R.go*(R.air?4:15);let G=Math.sin(R.ph)*R.go*.95;pe.g.position.copy(R.p),pe.g.rotation.y=R.face,pe.legs[0].rotation.x=G,pe.legs[1].rotation.x=-G;{let Pt=Xt?-2.95:Wn>0?-1.5:R.air?-2.5:null;pe.arms[0].rotation.x=Pt??-G,pe.arms[1].rotation.x=Pt??(mn>0?-1.9+Math.sin(mn*12)*.5:G)}pe.g.position.y+=Math.abs(Math.cos(R.ph))*.09*R.go,pe.head.rotation.z=On?0:Math.sin(pi*1.7)*.04;let lt=vc(),Mt=lt?.t||"";Mt!==si&&(si=Mt,r("xopen").hidden=!lt,lt&&(r("xopen").innerHTML='<svg viewBox="0 0 24 24">'+A1[Mt]+"</svg>"+lt.n))}let Sc=!1,gp=null,xp=o(),_p=o();function O1(p){let B=innerHeight>innerWidth,V=zt();if(F)q=1.5;else if(q>0)q-=p;else if(!R.on){let G=Math.exp(-p*3.2);K*=G,N*=G}if(R.on&&!l.busy?.()){let G=B?11:9.5,lt=R.p.y+2.1,Mt=Math.cos(R.pit),Pt=Math.sin(R.pit);v.set(R.p.x-Math.sin(R.yaw)*G*Mt,lt+G*Pt,R.p.z-Math.cos(R.yaw)*G*Mt);let vt=ji(v.x,v.z);vt===vt&&v.y<vt+.7&&(v.y=vt+.7),v.y<R.p.y+.5&&(v.y=R.p.y+.5),z.set(R.p.x,lt,R.p.z);let we=Sc?1:1-Math.exp(-p*(F?16:7));xp.lerp(v,we),_p.lerp(z,Sc?1:1-Math.exp(-p*12)),Sc=!1,Tn.position.copy(xp),Tn.lookAt(_p),yp(B?66:52);for(let fn of l.arrows())fn.visible=!1;return}let W=l.cabOn()&&V&&!l.busy?.();W&&Wt(),Vt&&(Vt.visible=W);let[at]=l.cars()[0];if(_t!==+W&&(_t=+W),at.visible=!W,W){at.updateMatrixWorld(),Vt.position.copy(at.position),Vt.quaternion.copy(at.quaternion),Vt.scale.setScalar(at.scale.x);let G=l.speed();Ft.needle.forEach((Pt,vt)=>{Pt.rotation.z=vt?-.5+Math.sin(pi*.7)*.12:2.1-d(G/22,0,1)*4.2}),Ft.lever.rotation.x=A(Ft.lever.rotation.x,l.going()?.45:-.45,1-Math.exp(-p*8)),fe=Math.max(0,fe-p),Ft.cord.position.y=3.9-Math.sin(Math.min(1,fe*2)*u)*.16,Ft.cord.rotation.z=On?0:Math.sin(pi*3.1)*.03*Math.min(1,G/6),Ft.fire&&Ft.fire.material.color.setHSL(.07+Math.sin(pi*9)*.015,1,.55+Math.sin(pi*13)*.06),Vt.updateMatrixWorld(),v.set(0,3.12,-1.05+Math.sin(d(K,-m,m))*0).applyMatrix4(Vt.matrixWorld),On||(v.y+=Math.sin(pi*11)*.008*Math.min(1,G/8)),Tn.position.copy(v);let lt=K,Mt=-.1-N*.9;z.set(Math.sin(lt)*Math.cos(Mt),Math.sin(Mt),Math.cos(lt)*Math.cos(Mt)).applyQuaternion(Vt.quaternion),Tn.up.set(0,1,0),Tn.lookAt(z.add(v)),yp(B?78:64);return}if(V&&(Math.abs(K)>.002||Math.abs(N)>.002)){z.copy(at.position),z.y+=1.6,v.subVectors(Tn.position,z);let G=v.length(),lt=Math.atan2(v.x,v.z)+K,Mt=d(Math.asin(d(v.y/G,-1,1))+N,.06,1.45);Tn.getWorldDirection(k),k.multiplyScalar(G).add(Tn.position),Tn.position.set(z.x+Math.sin(lt)*Math.cos(Mt)*G,z.y+Math.sin(Mt)*G,z.z+Math.cos(lt)*Math.cos(Mt)*G),Tn.lookAt(k.lerp(z,Math.min(1,(Math.abs(K)+Math.abs(N))*1.6)))}}let yp=p=>{Tn.fov!==p&&(l.fov?.(p),Tn.fov=p,Tn.updateProjectionMatrix())};function B1(p){Bn(p),R.on&&F1(p),D1(p);let B=zt(),V=B&&!R.on;gp!==V&&(gp=V,r("xout").hidden=!V),V&&e.classList.toggle("xp",!l.can()),B&&!rt&&!R.on&&ct>0&&(ct-=p)<=0&&l.tell(matchMedia("(pointer:coarse)").matches?"Slide your finger to look around":"Hold the right mouse button to look around",3.6)}return{JOBS:dt,MS:le,addCarry:y1,addLever:v1,addPush:S1,act:vc,grab:Zh,letGo:op,pull:Jh,shove:fp,get hold(){return Xt},get blocked(){return We},clear4:Kh,barG:An,goldM:Lt,cam4:Tn,step:B1,camera:O1,addBox:At,addDoor:Zt,BOX:qt,openBox:Le,getOut:hp,getIn:Mc,nearBox:Re,tapBox:Ke,scan:bs,stand:Or,hAt:ji,w:R,get on(){return R.on},get p(){return R.p},get cab(){return Vt},look(p,B){K=p,N=B,q=9},get yaw(){return K},end(){removeEventListener("keydown",bc,!0),removeEventListener("keyup",bc,!0),removeEventListener("blur",mp),Ie.dispose();for(let p in la)la[p].map.dispose(),la[p].dispose();An.dispose(),rs.dispose()},clear(){for(let p of qt)p.g.removeFromParent(),p.g.traverse(B=>B.geometry&&B.geometry!==An&&B.geometry.dispose());qt.length=0,N1()}}})({cars:()=>Ai,k:()=>1,steam:()=>sa[1]===2,kind:()=>Ra,color:()=>t.color||wt[0],speed:()=>Zn,going:()=>_i,toggle:()=>r("go").click(),horn:()=>Oo(),ride:()=>yi==="ride",can:()=>yi==="ride"&&!hn&&!nn&&!Ci&&aa<=0&&Uo<=0&&Math.abs(Ai[0][0].position.y)<1.2,busy:()=>!1,cabOn:()=>Ki===1&&!nn&&!(hn&&hn.stage==="chase"),hide:()=>[Pr,Ur,...Lr.map(l=>l.m),...ko],wet:-1.9,speed4:10,far:(l,u)=>Math.hypot(l-Ai[0][0].position.x,u-Ai[0][0].position.z)<185,stop(){_i=0,Zn=0,Ia=0,fs(),Ki&&(Ki=0,r("view").textContent="View")},start(){_i=1,fs()},on(){},off(){lc=!0,r("fork").k="",r("fork").hidden=!0},arrows:()=>Object.values(ko),fov:()=>{},tell:(l,u)=>Ri(l,"big",u),found(l){return Ae.gold[l]=1,Ae.bonus=(Ae.bonus||0)+5,Fr(),Ls(),Nr=!0,[Aa(Ae.gold),33]},cap(l){Zn>l&&(Zn=l)},halt(){_i=0,fs()},rail:(l,u)=>Me(l,u,Do),reach:85,climb:1.9,isDone:l=>(Ae.jobs[l]||0)>Ph(),jobsDone:()=>[[...Array(33).keys()].filter(l=>(Ae.jobs[l]||0)>Ph()).length,33],done(l){return Ae.jobs[l]=Ph()+1,Ae.bonus=(Ae.bonus||0)+5,Fr(),Ls(),Nr=!0,this.jobsDone()}});r("go").onclick=()=>{if(!Ci){if(r("go").classList.remove("hot"),hn&&hn.stage==="tap"){Ri(hn.tap,"",2);return}_i=_i?0:1,De(_i?"clunk":"brakes"),fs()}},r("fast").onclick=()=>{Ci||(Ia=In.tap(),hn&&hn.stage==="tap"||(_i=1,fs()),zh(3))},r("toot").onclick=Oo,r("L").onclick=()=>Ho(0),r("R").onclick=()=>Ho(1),r("tap").onclick=Bh,r("c").onpointerdown=l=>{Ed(l.clientX,l.clientY)||Bh()},r("view").onclick=()=>{Ki=(Ki+1)%3,r("view").textContent=["View","Driver","Sky"][Ki]},r("mapb").onclick=oc,r("mapx").onclick=()=>{r("map").hidden=!0,yi="ride"},r("start").onclick=()=>{r("cover").hidden=!0,yi="ride",_i=1,fs(),Ri("Explore! Find every place.","",4)};let $d=l=>{let u=l.key,d=n.activeElement;if(u==="Escape"){l.stopPropagation(),yi==="map"?r("mapx").click():dc();return}if(u==="ArrowLeft")Ho(0);else if(u==="ArrowRight")Ho(1);else if(u===" ")d?.tagName!=="BUTTON"&&r("go").click();else if(u==="ArrowUp")r("fast").click();else if(u==="w")Oo();else if(u==="j")In.btn.hidden||In.btn.click();else if(u==="b")In.bb.hidden||In.bb.click();else if(u==="u")In.wb.hidden||In.wb.click();else if(u==="m")yi==="map"?r("mapx").click():oc();else return;(u!==" "||d?.tagName!=="BUTTON")&&l.preventDefault()},Kd=()=>{Xo=0};addEventListener("keydown",$d,!0),document.addEventListener("visibilitychange",Kd);let jd=()=>{if(!Vs){Vs=!0,mi.end(),cancelAnimationFrame(qd),Ls(),removeEventListener("resize",uc),removeEventListener("keydown",$d,!0),document.removeEventListener("visibilitychange",Kd);try{h.traverse(l=>{l.geometry?.dispose();for(let u of[].concat(l.material||[]))u.map?.dispose(),u.dispose()}),h.environment?.dispose(),Sn.dispose(),Sn.forceContextLoss()}catch{}e.remove()}},dc=(l="done",u)=>{jd(),Sa=null,De(l,u)};r("back").onclick=()=>{De("knock"),dc()},r("home").onclick=()=>{De("knock"),dc("home")},r("c").addEventListener("webglcontextlost",l=>{l.preventDefault(),Vs||dc("done","no3d")});{let l=Pa.legs.findIndex(v=>cn[v.edge].kind==="ring"),u=cn[Pa.legs[l].edge],d=u.a===Pa.id&&u.la===l?1:0,A=d?u.a:u.b;if(No(u,d?0:1),En=13,En>u.len*.9){vn.length=0;let v=cn.find(z=>z.kind==="ring"&&z.land===0&&z.len>16)||u;No(v,0),En=Math.min(v.len*.6,13)}}{let l=Object.keys(Ae.friends).filter(u=>!Ae.off[u]);l.length||Lo(null);for(let u of l)Lo(+u);for(let u in Ae.off)Bd(+u);Lh(),Fi.forEach((u,d)=>u.o=7.5+Po*d)}yi="cover",Fr(),fs(),Id(),Ui(0);for(let l=0;l<9;l++)hc();requestAnimationFrame(Zd);let h1=l=>{if(!mi.JOBS)return null;let[u]=Ai[0],d=o(0,0,1).applyQuaternion(u.quaternion),A=null;for(let v of mi.JOBS){if(v.k!=="push"||!v.on||v.done||v.fly||!v.pts)continue;let z=v.p.x-u.position.x,k=v.p.z-u.position.z,H=Math.hypot(z,k),Z=z*d.x+k*d.z;Z<=0||H>l||Math.abs(z*d.z-k*d.x)>4+Z*.5||Math.abs(v.p.y-u.position.y+In.dy)>4||(!A||H<A.d)&&(A={d:H,q:v})}return A&&{p:()=>A.q.done||A.q.fly?null:A.q.p,pop(){mi.clear4(A.q,1)}}},Qd=l=>{for(let u=l;u;u=u.parent)if(!u.visible)return!1;return!0},u1=()=>mi.BOX.filter(l=>!l.got&&Qd(l.g===l.bar?l.g.parent:l.g)).map(l=>l.g.getWorldPosition(new Q)),d1=l=>{let u=hn;if(!u)return null;let d=()=>hn===u&&(u.kind==="run"?u.stage==="chase":["wait","warn","tap"].includes(u.stage));return!d()||u.kind!=="run"&&(u.d-En>l||u.d<En)?null:{p:()=>d()?u.g.position:null,pop(){if(dr(),u.kind==="toot"){u.stage="warn",Oo();return}Bo(u.g.position,"#ffb3da"),r("tap").hidden=!0,u.kind==="run"?(u.stage="gone",u.g.m.visible=!1):(u.stage="clear",u.f=0),oa("Pop! All clear!"),!_i&&!Ci&&(_i=1,fs())}}};return In.G={ok:()=>yi==="ride"&&!Ci,go(){hn&&hn.stage==="tap"&&(hn.stage="warn",r("tap").hidden=!0),_i=1,fs()},hold:()=>hn&&hn.kind!=="run"&&(["wait","warn"].includes(hn.stage)?hn.d-En>0&&hn.d-En<70:hn.stage==="over"&&En-hn.d<Ds+3),aim:l=>d1(l)||h1(l),who:()=>mi.on?mi.p:null,tell:l=>{(!hn||hn.stage==="gone")&&Ri(l,"",3.5)},find:()=>[...Lr.filter(l=>l.m.visible&&!l.t&&!ia.has(l.i)&&Qd(l.m)).map(l=>l.m.getWorldPosition(new Q)),...u1()]},s.X={XTRA:mi,gl:Sn,builtL:Ni,CEN:He,ang:()=>Math.atan2(ra.x,ra.z),pos:()=>Ai[0][0].position.clone(),get st(){return{state:yi,s:En,sp:Zn,want:_i,ask:ai&&{n:ai.n.id,l:ai.l,w:ai.w},choice:ss,turn:!!nn,haz:hn&&{k:hn.kind,n:hn.name,st:hn.stage,gap:hn.d-En},land:Do,e:vn.at(-1).e?.id,len:vn.at(-1).len,jobs:Kn.length,q3:Wo,fps:Vo}},S:Ae,N:jt,E:cn,LINKS:re,step:l=>{for(let u=0;u<l;u++)Wd(1/30),u%6===0&&hc()},pick:Ho,whistle:Oo,tapHaz:Bh,WH:Lr,heard:ia,takeAt:Ed,cam:Tn,draw(){Sn.render(h,Tn)},render(){Xd(.5),wd(.03),Yd(0),Sn.render(h,Tn)},info:()=>Sn.info.render,view:l=>{Ki=l},go(l){_i=l,fs()},SPD:In,fast(){Ia=In.tap()},openMap:oc,hold(){yi="hold"},ride(){yi="ride",r("cover").hidden=!0},jump(l,u,d){vn.length=0,nn=null,aa=0,Uo=0,No(cn[l],u),En=d,Zn=0,lc=!0,Ci=null,Nh()},get TL(){return Ds},get cars(){return Fi.map(l=>l.L)},ends:()=>[Ai[0][0].position.clone(),Fi.at(-1).v.position.clone()],at:l=>qs(En-l,o(0,0,0)).clone(),getOff:zd,getOn:kd,homes:Ns,WISH:ur,addCar(l){Ae.friends[l]=1,Lo(l),Ls()}},s.close=jd,s}window.RayExplorer={open(i,t={}){return Sa?.close(),Sa=Hv(i,t),!!Sa},close(){Sa?.close(),Sa=null},get now(){return Sa}};})();
