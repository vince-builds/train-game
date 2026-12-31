(()=>{var $p=0,If=1,Kp=2;var Nr=1,jp=2,Fa=3,or=0,ii=1,$n=2,Ur=0,Oa=1,Lf=2,Df=3,Nf=4,Qp=5;var Fr=100,tm=101,em=102,nm=103,im=104,sm=200,rm=201,am=202,om=203,Uf=204,Ff=205,lm=206,cm=207,hm=208,um=209,fm=210,dm=211,pm=212,mm=213,gm=214,Sc=0,wc=1,Ec=2,ya=3,Tc=4,Ac=5,Rc=6,Cc=7,ih=0,xm=1,_m=2,ds=0,Of=1,Bf=2,kf=3,al=4,zf=5,Hf=6,Gf=7;var Vf=300,Or=301,Ba=302,ka=303,sh=304,Ir=1e3,os=1001,Pc=1002,Jn=1003,vm=1004;var ol=1005;var ui=1006,rh=1007;var Fs=1008;var yi=1009,Wf=1010,Xf=1011,za=1012,ah=1013,Zi=1014,Oi=1015,Ji=1016,oh=1017,lh=1018,Br=1020,qf=35902,Yf=35899,Zf=1021,Jf=1022,$i=1023,Ls=1026,Os=1027,ch=1028,hh=1029,lr=1030,uh=1031;var fh=1033,ll=33776,cl=33777,hl=33778,ul=33779,dh=35840,ph=35841,mh=35842,gh=35843,xh=36196,_h=37492,vh=37496,yh=37488,bh=37489,fl=37490,Mh=37491,Sh=37808,wh=37809,Eh=37810,Th=37811,Ah=37812,Rh=37813,Ch=37814,Ph=37815,Ih=37816,Lh=37817,Dh=37818,Nh=37819,Uh=37820,Fh=37821,Oh=36492,Bh=36494,kh=36495,zh=36283,Hh=36284,dl=36285,Gh=36286;var To=2300,Ic=2301,bc=2302,_f=2303,vf=2400,yf=2401,bf=2402;var ym=3200;var pl=0,bm=1,Bs="",Qn="srgb",Ao="srgb-linear",Ro="linear",pn="srgb";var Mc=7680;var Mm=519,Sm=512,wm=513,Em=514,$f=515,Tm=516,Am=517,Kf=518,jf=519,Qf=35044;var td="300 es",Ni=2e3,ba=2001;function hg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ug(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Co(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rm(){let i=Co("canvas");return i.style.display="block",i}var pp={},Ma=null;function Po(...i){let t="THREE."+i.shift();Ma?Ma("log",t,...i):console.log(t,...i)}function Cm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ue(...i){i=Cm(i);let t="THREE."+i.shift();if(Ma)Ma("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ne(...i){i=Cm(i);let t="THREE."+i.shift();if(Ma)Ma("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function So(...i){let t=i.join(" ");t in pp||(pp[t]=!0,Ue(...i))}function Pm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Im={[Sc]:Sc,[Ec]:Rc,[Tc]:Tc,[ya]:Ac,[wc]:wc,[Rc]:Ec,[Cc]:Cc,[Ac]:ya},ls=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},si=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Xu=Math.PI/180,Lc=180/Math.PI;function cr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(si[i&255]+si[i>>8&255]+si[i>>16&255]+si[i>>24&255]+"-"+si[t&255]+si[t>>8&255]+"-"+si[t>>16&15|64]+si[t>>24&255]+"-"+si[e&63|128]+si[e>>8&255]+"-"+si[e>>16&255]+si[e>>24&255]+si[n&255]+si[n>>8&255]+si[n>>16&255]+si[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function fg(i,t){return(i%t+t)%t}function qu(i,t,e){return(1-e)*i+e*t}function Lm(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Vh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Dm(i,t){if(t.constructor===Float32Array)return i;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Nm(i,t){if(t.constructor===Float32Array)return i;let e=Vh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Ht=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ti=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let c=n[s+0],h=n[s+1],p=n[s+2],x=n[s+3],g=r[a+0],d=r[a+1],y=r[a+2],C=r[a+3];if(x!==C||c!==g||h!==d||p!==y){let v=c*g+h*d+p*y+x*C;v<0&&(g=-g,d=-d,y=-y,C=-C,v=-v);let _=1-o;if(v<.9995){let E=Math.acos(v),N=Math.sin(E);_=Math.sin(_*E)/N,o=Math.sin(o*E)/N,c=c*_+g*o,h=h*_+d*o,p=p*_+y*o,x=x*_+C*o}else{c=c*_+g*o,h=h*_+d*o,p=p*_+y*o,x=x*_+C*o;let E=1/Math.sqrt(c*c+h*h+p*p+x*x);c*=E,h*=E,p*=E,x*=E}}t[e]=c,t[e+1]=h,t[e+2]=p,t[e+3]=x}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],c=n[s+1],h=n[s+2],p=n[s+3],x=r[a],g=r[a+1],d=r[a+2],y=r[a+3];return t[e]=o*y+p*x+c*d-h*g,t[e+1]=c*y+p*g+h*x-o*d,t[e+2]=h*y+p*d+o*g-c*x,t[e+3]=p*y-o*x-c*g-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(n/2),p=o(s/2),x=o(r/2),g=c(n/2),d=c(s/2),y=c(r/2);switch(a){case"XYZ":this._x=g*p*x+h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x-g*d*y;break;case"YXZ":this._x=g*p*x+h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x+g*d*y;break;case"ZXY":this._x=g*p*x-h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x-g*d*y;break;case"ZYX":this._x=g*p*x-h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x+g*d*y;break;case"YZX":this._x=g*p*x+h*d*y,this._y=h*d*x+g*p*y,this._z=h*p*y-g*d*x,this._w=h*p*x-g*d*y;break;case"XZY":this._x=g*p*x-h*d*y,this._y=h*d*x-g*p*y,this._z=h*p*y+g*d*x,this._w=h*p*x+g*d*y;break;default:Ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],p=e[6],x=e[10],g=n+o+x;if(g>0){let d=.5/Math.sqrt(g+1);this._w=.25/d,this._x=(p-c)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>x){let d=2*Math.sqrt(1+n-o-x);this._w=(p-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>x){let d=2*Math.sqrt(1+o-n-x);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+p)/d}else{let d=2*Math.sqrt(1+x-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(c+p)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,p=e._w;return this._x=n*p+a*o+s*h-r*c,this._y=s*p+a*c+r*o-n*h,this._z=r*p+a*h+n*c-s*o,this._w=a*p-n*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let c=1-e;if(o<.9995){let h=Math.acos(o),p=Math.sin(h);c=Math.sin(c*h)/p,e=Math.sin(e*h)/p,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*n),p=2*(o*e-r*s),x=2*(r*n-a*e);return this.x=e+c*h+a*x-o*p,this.y=n+c*p+o*h-r*x,this.z=s+c*x+r*p-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-n*c,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Yu.copy(this).projectOnVector(t),this.sub(Yu)}reflect(t){return this.sub(Yu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Yu=new nt,mp=new Ti,ze=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h)}set(t,e,n,s,r,a,o,c,h){let p=this.elements;return p[0]=t,p[1]=s,p[2]=o,p[3]=e,p[4]=r,p[5]=c,p[6]=n,p[7]=a,p[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],h=n[1],p=n[4],x=n[7],g=n[2],d=n[5],y=n[8],C=s[0],v=s[3],_=s[6],E=s[1],N=s[4],I=s[7],X=s[2],B=s[5],M=s[8];return r[0]=a*C+o*E+c*X,r[3]=a*v+o*N+c*B,r[6]=a*_+o*I+c*M,r[1]=h*C+p*E+x*X,r[4]=h*v+p*N+x*B,r[7]=h*_+p*I+x*M,r[2]=g*C+d*E+y*X,r[5]=g*v+d*N+y*B,r[8]=g*_+d*I+y*M,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8];return e*a*p-e*o*h-n*r*p+n*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8],x=p*a-o*h,g=o*c-p*r,d=h*r-a*c,y=e*x+n*g+s*d;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let C=1/y;return t[0]=x*C,t[1]=(s*h-p*n)*C,t[2]=(o*n-s*a)*C,t[3]=g*C,t[4]=(p*e-s*c)*C,t[5]=(s*r-o*e)*C,t[6]=d*C,t[7]=(n*c-h*e)*C,t[8]=(a*e-n*r)*C,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return So("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Zu.makeScale(t,e)),this}rotate(t){return So("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Zu.makeRotation(-t)),this}translate(t,e){return So("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Zu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Zu=new ze,gp=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function dg(){let i={enabled:!0,workingColorSpace:Ao,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===pn&&(s.r=Is(s.r),s.g=Is(s.g),s.b=Is(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===pn&&(s.r=va(s.r),s.g=va(s.g),s.b=va(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bs?Ro:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ao]:{primaries:t,whitePoint:n,transfer:Ro,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Qn},outputColorSpaceConfig:{drawingBufferColorSpace:Qn}},[Qn]:{primaries:t,whitePoint:n,transfer:pn,toXYZ:gp,fromXYZ:xp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Qn}}}),i}var rn=dg();function Is(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function va(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var ea,Dc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{ea===void 0&&(ea=Co("canvas")),ea.width=t.width,ea.height=t.height;let s=ea.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=ea}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Co("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Is(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Is(e[n]/255)*255):e[n]=Is(e[n]);return{data:e,width:t.width,height:t.height}}else return Ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},pg=0,Sa=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:pg++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ju(s[a].image)):r.push(Ju(s[a]))}else r=Ju(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ju(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Dc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ue("Texture: Unable to serialize Texture."),{})}var mg=0,$u=new nt,fi=class i extends ls{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=os,s=os,r=ui,a=Fs,o=$i,c=yi,h=i.DEFAULT_ANISOTROPY,p=Bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=cr(),this.name="",this.source=new Sa(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ir:t.x=t.x-Math.floor(t.x);break;case os:t.x=t.x<0?0:1;break;case Pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ir:t.y=t.y-Math.floor(t.y);break;case os:t.y=t.y<0?0:1;break;case Pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fi.DEFAULT_IMAGE=null;fi.DEFAULT_MAPPING=Vf;fi.DEFAULT_ANISOTROPY=1;var yn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,h=c[0],p=c[4],x=c[8],g=c[1],d=c[5],y=c[9],C=c[2],v=c[6],_=c[10];if(Math.abs(p-g)<.01&&Math.abs(x-C)<.01&&Math.abs(y-v)<.01){if(Math.abs(p+g)<.1&&Math.abs(x+C)<.1&&Math.abs(y+v)<.1&&Math.abs(h+d+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(h+1)/2,I=(d+1)/2,X=(_+1)/2,B=(p+g)/4,M=(x+C)/4,L=(y+v)/4;return N>I&&N>X?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=B/n,r=M/n):I>X?I<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(I),n=B/s,r=L/s):X<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(X),n=M/r,s=L/r),this.set(n,s,r,e),this}let E=Math.sqrt((v-y)*(v-y)+(x-C)*(x-C)+(g-p)*(g-p));return Math.abs(E)<.001&&(E=1),this.x=(v-y)/E,this.y=(x-C)/E,this.z=(g-p)/E,this.w=Math.acos((h+d+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=nn(this.x,t.x,e.x),this.y=nn(this.y,t.y,e.y),this.z=nn(this.z,t.z,e.z),this.w=nn(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=nn(this.x,t,e),this.y=nn(this.y,t,e),this.z=nn(this.z,t,e),this.w=nn(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(nn(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends ls{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ui,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new yn(0,0,t,e),this.scissorTest=!1,this.viewport=new yn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new fi({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:ui,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Sa(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},di=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends fi{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Jn,this.minFilter=Jn,this.wrapR=os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var un=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,c,h,p,x,g,d,y,C,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,c,h,p,x,g,d,y,C,v)}set(t,e,n,s,r,a,o,c,h,p,x,g,d,y,C,v){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=a,_[9]=o,_[13]=c,_[2]=h,_[6]=p,_[10]=x,_[14]=g,_[3]=d,_[7]=y,_[11]=C,_[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/na.setFromMatrixColumn(t,0).length(),r=1/na.setFromMatrixColumn(t,1).length(),a=1/na.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(s),h=Math.sin(s),p=Math.cos(r),x=Math.sin(r);if(t.order==="XYZ"){let g=a*p,d=a*x,y=o*p,C=o*x;e[0]=c*p,e[4]=-c*x,e[8]=h,e[1]=d+y*h,e[5]=g-C*h,e[9]=-o*c,e[2]=C-g*h,e[6]=y+d*h,e[10]=a*c}else if(t.order==="YXZ"){let g=c*p,d=c*x,y=h*p,C=h*x;e[0]=g+C*o,e[4]=y*o-d,e[8]=a*h,e[1]=a*x,e[5]=a*p,e[9]=-o,e[2]=d*o-y,e[6]=C+g*o,e[10]=a*c}else if(t.order==="ZXY"){let g=c*p,d=c*x,y=h*p,C=h*x;e[0]=g-C*o,e[4]=-a*x,e[8]=y+d*o,e[1]=d+y*o,e[5]=a*p,e[9]=C-g*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let g=a*p,d=a*x,y=o*p,C=o*x;e[0]=c*p,e[4]=y*h-d,e[8]=g*h+C,e[1]=c*x,e[5]=C*h+g,e[9]=d*h-y,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let g=a*c,d=a*h,y=o*c,C=o*h;e[0]=c*p,e[4]=C-g*x,e[8]=y*x+d,e[1]=x,e[5]=a*p,e[9]=-o*p,e[2]=-h*p,e[6]=d*x+y,e[10]=g-C*x}else if(t.order==="XZY"){let g=a*c,d=a*h,y=o*c,C=o*h;e[0]=c*p,e[4]=-x,e[8]=h*p,e[1]=g*x+C,e[5]=a*p,e[9]=d*x-y,e[2]=y*x-d,e[6]=o*p,e[10]=C*x+g}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(gg,t,xg)}lookAt(t,e,n){let s=this.elements;return wi.subVectors(t,e),wi.lengthSq()===0&&(wi.z=1),wi.normalize(),Js.crossVectors(n,wi),Js.lengthSq()===0&&(Math.abs(n.z)===1?wi.x+=1e-4:wi.z+=1e-4,wi.normalize(),Js.crossVectors(n,wi)),Js.normalize(),Jl.crossVectors(wi,Js),s[0]=Js.x,s[4]=Jl.x,s[8]=wi.x,s[1]=Js.y,s[5]=Jl.y,s[9]=wi.y,s[2]=Js.z,s[6]=Jl.z,s[10]=wi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],h=n[12],p=n[1],x=n[5],g=n[9],d=n[13],y=n[2],C=n[6],v=n[10],_=n[14],E=n[3],N=n[7],I=n[11],X=n[15],B=s[0],M=s[4],L=s[8],rt=s[12],J=s[1],it=s[5],u=s[9],xt=s[13],R=s[2],U=s[6],Z=s[10],q=s[14],Bt=s[3],yt=s[7],St=s[11],Rt=s[15];return r[0]=a*B+o*J+c*R+h*Bt,r[4]=a*M+o*it+c*U+h*yt,r[8]=a*L+o*u+c*Z+h*St,r[12]=a*rt+o*xt+c*q+h*Rt,r[1]=p*B+x*J+g*R+d*Bt,r[5]=p*M+x*it+g*U+d*yt,r[9]=p*L+x*u+g*Z+d*St,r[13]=p*rt+x*xt+g*q+d*Rt,r[2]=y*B+C*J+v*R+_*Bt,r[6]=y*M+C*it+v*U+_*yt,r[10]=y*L+C*u+v*Z+_*St,r[14]=y*rt+C*xt+v*q+_*Rt,r[3]=E*B+N*J+I*R+X*Bt,r[7]=E*M+N*it+I*U+X*yt,r[11]=E*L+N*u+I*Z+X*St,r[15]=E*rt+N*xt+I*q+X*Rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],p=t[2],x=t[6],g=t[10],d=t[14],y=t[3],C=t[7],v=t[11],_=t[15],E=c*d-h*g,N=o*d-h*x,I=o*g-c*x,X=a*d-h*p,B=a*g-c*p,M=a*x-o*p;return e*(C*E-v*N+_*I)-n*(y*E-v*X+_*B)+s*(y*N-C*X+_*M)-r*(y*I-C*B+v*M)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],c=t[2],h=t[6],p=t[10];return e*(a*p-o*h)-n*(r*p-o*c)+s*(r*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],p=t[8],x=t[9],g=t[10],d=t[11],y=t[12],C=t[13],v=t[14],_=t[15],E=e*o-n*a,N=e*c-s*a,I=e*h-r*a,X=n*c-s*o,B=n*h-r*o,M=s*h-r*c,L=p*C-x*y,rt=p*v-g*y,J=p*_-d*y,it=x*v-g*C,u=x*_-d*C,xt=g*_-d*v,R=E*xt-N*u+I*it+X*J-B*rt+M*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/R;return t[0]=(o*xt-c*u+h*it)*U,t[1]=(s*u-n*xt-r*it)*U,t[2]=(C*M-v*B+_*X)*U,t[3]=(g*B-x*M-d*X)*U,t[4]=(c*J-a*xt-h*rt)*U,t[5]=(e*xt-s*J+r*rt)*U,t[6]=(v*I-y*M-_*N)*U,t[7]=(p*M-g*I+d*N)*U,t[8]=(a*u-o*J+h*L)*U,t[9]=(n*J-e*u-r*L)*U,t[10]=(y*B-C*I+_*E)*U,t[11]=(x*I-p*B-d*E)*U,t[12]=(o*rt-a*it-c*L)*U,t[13]=(e*it-n*rt+s*L)*U,t[14]=(C*N-y*X-v*E)*U,t[15]=(p*X-x*N+g*E)*U,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,h=r*a,p=r*o;return this.set(h*a+n,h*o-s*c,h*c+s*o,0,h*o+s*c,p*o+n,p*c-s*a,0,h*c-s*o,p*c+s*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,p=a+a,x=o+o,g=r*h,d=r*p,y=r*x,C=a*p,v=a*x,_=o*x,E=c*h,N=c*p,I=c*x,X=n.x,B=n.y,M=n.z;return s[0]=(1-(C+_))*X,s[1]=(d+I)*X,s[2]=(y-N)*X,s[3]=0,s[4]=(d-I)*B,s[5]=(1-(g+_))*B,s[6]=(v+E)*B,s[7]=0,s[8]=(y+N)*M,s[9]=(v-E)*M,s[10]=(1-(g+C))*M,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=na.set(s[0],s[1],s[2]).length(),o=na.set(s[4],s[5],s[6]).length(),c=na.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Wi.copy(this);let h=1/a,p=1/o,x=1/c;return Wi.elements[0]*=h,Wi.elements[1]*=h,Wi.elements[2]*=h,Wi.elements[4]*=p,Wi.elements[5]*=p,Wi.elements[6]*=p,Wi.elements[8]*=x,Wi.elements[9]*=x,Wi.elements[10]*=x,e.setFromRotationMatrix(Wi),n.x=a,n.y=o,n.z=c,this}makePerspective(t,e,n,s,r,a,o=Ni,c=!1){let h=this.elements,p=2*r/(e-t),x=2*r/(n-s),g=(e+t)/(e-t),d=(n+s)/(n-s),y,C;if(c)y=r/(a-r),C=a*r/(a-r);else if(o===Ni)y=-(a+r)/(a-r),C=-2*a*r/(a-r);else if(o===ba)y=-a/(a-r),C=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=g,h[12]=0,h[1]=0,h[5]=x,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=y,h[14]=C,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Ni,c=!1){let h=this.elements,p=2/(e-t),x=2/(n-s),g=-(e+t)/(e-t),d=-(n+s)/(n-s),y,C;if(c)y=1/(a-r),C=a/(a-r);else if(o===Ni)y=-2/(a-r),C=-(a+r)/(a-r);else if(o===ba)y=-1/(a-r),C=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=p,h[4]=0,h[8]=0,h[12]=g,h[1]=0,h[5]=x,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=y,h[14]=C,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},na=new nt,Wi=new un,gg=new nt(0,0,0),xg=new nt(1,1,1),Js=new nt,Jl=new nt,wi=new nt,_p=new un,vp=new Ti,Ui=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],p=s[9],x=s[2],g=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-p,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(g,h),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-x,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-x,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-nn(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(g,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(nn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-p,h),this._y=Math.atan2(-x,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(g,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-p,d),this._y=0);break;default:Ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return _p.makeRotationFromQuaternion(t),this.setFromRotationMatrix(_p,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vp.setFromEuler(this),this.setFromQuaternion(vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ui.DEFAULT_ORDER="XYZ";var wa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},_g=0,yp=new nt,ia=new Ti,Es=new un,$l=new nt,fo=new nt,vg=new nt,yg=new Ti,bp=new nt(1,0,0),Mp=new nt(0,1,0),Sp=new nt(0,0,1),wp={type:"added"},bg={type:"removed"},sa={type:"childadded",child:null},Ku={type:"childremoved",child:null},Bn=class i extends ls{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new nt,e=new Ui,n=new Ti,s=new nt(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new un},normalMatrix:{value:new ze}}),this.matrix=new un,this.matrixWorld=new un,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.multiply(ia),this}rotateOnWorldAxis(t,e){return ia.setFromAxisAngle(t,e),this.quaternion.premultiply(ia),this}rotateX(t){return this.rotateOnAxis(bp,t)}rotateY(t){return this.rotateOnAxis(Mp,t)}rotateZ(t){return this.rotateOnAxis(Sp,t)}translateOnAxis(t,e){return yp.copy(t).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bp,t)}translateY(t){return this.translateOnAxis(Mp,t)}translateZ(t){return this.translateOnAxis(Sp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Es.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?$l.copy(t):$l.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Es.lookAt(fo,$l,this.up):Es.lookAt($l,fo,this.up),this.quaternion.setFromRotationMatrix(Es),s&&(Es.extractRotation(s.matrixWorld),ia.setFromRotationMatrix(Es),this.quaternion.premultiply(ia.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(wp),sa.child=t,this.dispatchEvent(sa),sa.child=null):Ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(bg),Ku.child=t,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Es.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Es.multiply(t.parent.matrixWorld)),t.applyMatrix4(Es),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(wp),sa.child=t,this.dispatchEvent(sa),sa.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,t,vg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fo,yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,p=c.length;h<p;h++){let x=c[h];r(t.shapes,x)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),p=a(t.images),x=a(t.shapes),g=a(t.skeletons),d=a(t.animations),y=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),p.length>0&&(n.images=p),x.length>0&&(n.shapes=x),g.length>0&&(n.skeletons=g),d.length>0&&(n.animations=d),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let c=[];for(let h in o){let p=o[h];delete p.metadata,c.push(p)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new nt(0,1,0);Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},Ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ei,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ei,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new nt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new nt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ei,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new nt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new nt,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let C of t.hand.values()){let v=e.getJointPose(C,n),_=this._getHandJoint(h,C);v!==null&&(_.matrix.fromArray(v.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=v.radius),_.visible=v!==null}let p=h.joints["index-finger-tip"],x=h.joints["thumb-tip"],g=p.position.distanceTo(x.position),d=.02,y=.005;h.inputState.pinching&&g>d+y?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&g<=d-y&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ei;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Um={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$s={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function ju(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ke=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Qn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,rn.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=rn.workingColorSpace){return this.r=t,this.g=e,this.b=n,rn.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=rn.workingColorSpace){if(t=fg(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ju(a,r,t+1/3),this.g=ju(a,r,t),this.b=ju(a,r,t-1/3)}return rn.colorSpaceToWorking(this,s),this}setStyle(t,e=Qn){function n(r){r!==void 0&&parseFloat(r)<1&&Ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Qn){let n=Um[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Is(t.r),this.g=Is(t.g),this.b=Is(t.b),this}copyLinearToSRGB(t){return this.r=va(t.r),this.g=va(t.g),this.b=va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Qn){return rn.workingToColorSpace(ri.copy(this),t),Math.round(nn(ri.r*255,0,255))*65536+Math.round(nn(ri.g*255,0,255))*256+Math.round(nn(ri.b*255,0,255))}getHexString(t=Qn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=rn.workingColorSpace){rn.workingToColorSpace(ri.copy(this),e);let n=ri.r,s=ri.g,r=ri.b,a=Math.max(n,s,r),o=Math.min(n,s,r),c,h,p=(o+a)/2;if(o===a)c=0,h=0;else{let x=a-o;switch(h=p<=.5?x/(a+o):x/(2-a-o),a){case n:c=(s-r)/x+(s<r?6:0);break;case s:c=(r-n)/x+2;break;case r:c=(n-s)/x+4;break}c/=6}return t.h=c,t.s=h,t.l=p,t}getRGB(t,e=rn.workingColorSpace){return rn.workingToColorSpace(ri.copy(this),e),t.r=ri.r,t.g=ri.g,t.b=ri.b,t}getStyle(t=Qn){rn.workingToColorSpace(ri.copy(this),t);let e=ri.r,n=ri.g,s=ri.b;return t!==Qn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($s),this.setHSL($s.h+t,$s.s+e,$s.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($s),t.getHSL(Kl);let n=qu($s.h,Kl.h,e),s=qu($s.s,Kl.s,e),r=qu($s.l,Kl.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ri=new ke;ke.NAMES=Um;var Lo=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ke(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ui,this.environmentIntensity=1,this.environmentRotation=new Ui,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xi=new nt,Ts=new nt,Qu=new nt,As=new nt,ra=new nt,aa=new nt,Ep=new nt,tf=new nt,ef=new nt,nf=new nt,sf=new yn,rf=new yn,af=new yn,Ps=class i{constructor(t=new nt,e=new nt,n=new nt){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Xi.subVectors(t,e),s.cross(Xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Xi.subVectors(s,e),Ts.subVectors(n,e),Qu.subVectors(t,e);let a=Xi.dot(Xi),o=Xi.dot(Ts),c=Xi.dot(Qu),h=Ts.dot(Ts),p=Ts.dot(Qu),x=a*h-o*o;if(x===0)return r.set(0,0,0),null;let g=1/x,d=(h*c-o*p)*g,y=(a*p-o*c)*g;return r.set(1-d-y,y,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,As)===null?!1:As.x>=0&&As.y>=0&&As.x+As.y<=1}static getInterpolation(t,e,n,s,r,a,o,c){return this.getBarycoord(t,e,n,s,As)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,As.x),c.addScaledVector(a,As.y),c.addScaledVector(o,As.z),c)}static getInterpolatedAttribute(t,e,n,s,r,a){return sf.setScalar(0),rf.setScalar(0),af.setScalar(0),sf.fromBufferAttribute(t,e),rf.fromBufferAttribute(t,n),af.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(sf,r.x),a.addScaledVector(rf,r.y),a.addScaledVector(af,r.z),a}static isFrontFacing(t,e,n,s){return Xi.subVectors(n,e),Ts.subVectors(t,e),Xi.cross(Ts).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Xi.subVectors(this.c,this.b),Ts.subVectors(this.a,this.b),Xi.cross(Ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;ra.subVectors(s,n),aa.subVectors(r,n),tf.subVectors(t,n);let c=ra.dot(tf),h=aa.dot(tf);if(c<=0&&h<=0)return e.copy(n);ef.subVectors(t,s);let p=ra.dot(ef),x=aa.dot(ef);if(p>=0&&x<=p)return e.copy(s);let g=c*x-p*h;if(g<=0&&c>=0&&p<=0&&c-p>0)return a=c/(c-p),e.copy(n).addScaledVector(ra,a);nf.subVectors(t,r);let d=ra.dot(nf),y=aa.dot(nf);if(y>=0&&d<=y)return e.copy(r);let C=d*h-c*y;if(C<=0&&h>=0&&y<=0)return o=h/(h-y),e.copy(n).addScaledVector(aa,o);let v=p*y-d*x;if(v<=0&&x-p>=0&&d-y>=0)return Ep.subVectors(r,s),o=(x-p)/(x-p+(d-y)),e.copy(s).addScaledVector(Ep,o);let _=1/(v+C+g);return a=C*_,o=g*_,e.copy(n).addScaledVector(ra,a).addScaledVector(aa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ai=class{constructor(t=new nt(1/0,1/0,1/0),e=new nt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(qi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(qi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=qi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,qi):qi.fromBufferAttribute(r,a),qi.applyMatrix4(t.matrixWorld),this.expandByPoint(qi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),jl.copy(n.boundingBox)),jl.applyMatrix4(t.matrixWorld),this.union(jl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,qi),qi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(po),Ql.subVectors(this.max,po),oa.subVectors(t.a,po),la.subVectors(t.b,po),ca.subVectors(t.c,po),Ks.subVectors(la,oa),js.subVectors(ca,la),Tr.subVectors(oa,ca);let e=[0,-Ks.z,Ks.y,0,-js.z,js.y,0,-Tr.z,Tr.y,Ks.z,0,-Ks.x,js.z,0,-js.x,Tr.z,0,-Tr.x,-Ks.y,Ks.x,0,-js.y,js.x,0,-Tr.y,Tr.x,0];return!of(e,oa,la,ca,Ql)||(e=[1,0,0,0,1,0,0,0,1],!of(e,oa,la,ca,Ql))?!1:(tc.crossVectors(Ks,js),e=[tc.x,tc.y,tc.z],of(e,oa,la,ca,Ql))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,qi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(qi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Rs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Rs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Rs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Rs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Rs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Rs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Rs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Rs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Rs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Rs=[new nt,new nt,new nt,new nt,new nt,new nt,new nt,new nt],qi=new nt,jl=new Ai,oa=new nt,la=new nt,ca=new nt,Ks=new nt,js=new nt,Tr=new nt,po=new nt,Ql=new nt,tc=new nt,Ar=new nt;function of(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ar.fromArray(i,r);let o=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),c=t.dot(Ar),h=e.dot(Ar),p=n.dot(Ar);if(Math.max(-Math.max(c,h,p),Math.min(c,h,p))>o)return!1}return!0}var Nn=new nt,ec=new Ht,Sg=0,ni=class extends ls{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Sg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Qf,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=t!==void 0?Vh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ec.fromBufferAttribute(this,e),ec.applyMatrix3(t),this.setXY(e,ec.x,ec.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix3(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyMatrix4(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.applyNormalMatrix(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Nn.fromBufferAttribute(this,e),Nn.transformDirection(t),this.setXYZ(e,Nn.x,Nn.y,Nn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dm(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.array)}};var Do=class extends ni{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends ni{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var on=class extends ni{constructor(t,e,n){super(new Float32Array(t),e,n)}},wg=new Ai,mo=new nt,lf=new nt,er=class{constructor(t=new nt,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):wg.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mo.subVectors(t,this.center);let e=mo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mo.copy(t.center).add(lf)),this.expandByPoint(mo.copy(t.center).sub(lf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Eg=0,Di=new un,cf=new Bn,ha=new nt,Ei=new Ai,go=new Ai,Zn=new nt,Un=class i extends ls{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Eg++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hg(t)?No:Do)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ze().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Di.makeRotationFromQuaternion(t),this.applyMatrix4(Di),this}rotateX(t){return Di.makeRotationX(t),this.applyMatrix4(Di),this}rotateY(t){return Di.makeRotationY(t),this.applyMatrix4(Di),this}rotateZ(t){return Di.makeRotationZ(t),this.applyMatrix4(Di),this}translate(t,e,n){return Di.makeTranslation(t,e,n),this.applyMatrix4(Di),this}scale(t,e,n){return Di.makeScale(t,e,n),this.applyMatrix4(Di),this}lookAt(t){return cf.lookAt(t),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ha).negate(),this.translate(ha.x,ha.y,ha.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new on(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ai);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new nt(-1/0,-1/0,-1/0),new nt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ei.setFromBufferAttribute(r),this.morphTargetsRelative?(Zn.addVectors(this.boundingBox.min,Ei.min),this.boundingBox.expandByPoint(Zn),Zn.addVectors(this.boundingBox.max,Ei.max),this.boundingBox.expandByPoint(Zn)):(this.boundingBox.expandByPoint(Ei.min),this.boundingBox.expandByPoint(Ei.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new nt,1/0);return}if(t){let n=this.boundingSphere.center;if(Ei.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];go.setFromBufferAttribute(o),this.morphTargetsRelative?(Zn.addVectors(Ei.min,go.min),Ei.expandByPoint(Zn),Zn.addVectors(Ei.max,go.max),Ei.expandByPoint(Zn)):(Ei.expandByPoint(go.min),Ei.expandByPoint(go.max))}Ei.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Zn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Zn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,p=o.count;h<p;h++)Zn.fromBufferAttribute(o,h),c&&(ha.fromBufferAttribute(t,h),Zn.add(ha)),s=Math.max(s,n.distanceToSquared(Zn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ni(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],c=[],h=new Uint8Array(n.count);for(let rt=0;rt<n.count;rt++)o[rt]=new nt,c[rt]=new nt;let p=new nt,x=new nt,g=new nt,d=new Ht,y=new Ht,C=new Ht,v=new nt,_=new nt;function E(rt,J,it){h[rt]=h[J]=h[it]=1,p.fromBufferAttribute(n,rt),x.fromBufferAttribute(n,J),g.fromBufferAttribute(n,it),d.fromBufferAttribute(r,rt),y.fromBufferAttribute(r,J),C.fromBufferAttribute(r,it),x.sub(p),g.sub(p),y.sub(d),C.sub(d);let u=1/(y.x*C.y-C.x*y.y);isFinite(u)&&(v.copy(x).multiplyScalar(C.y).addScaledVector(g,-y.y).multiplyScalar(u),_.copy(g).multiplyScalar(y.x).addScaledVector(x,-C.x).multiplyScalar(u),o[rt].add(v),o[J].add(v),o[it].add(v),c[rt].add(_),c[J].add(_),c[it].add(_))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let rt=0,J=N.length;rt<J;++rt){let it=N[rt],u=it.start,xt=it.count;for(let R=u,U=u+xt;R<U;R+=3)E(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let I=new nt,X=new nt,B=new nt,M=new nt;function L(rt){B.fromBufferAttribute(s,rt),M.copy(B);let J=o[rt];I.copy(J),I.sub(B.multiplyScalar(B.dot(J))).normalize(),X.crossVectors(M,J);let u=X.dot(c[rt])<0?-1:1;a.setXYZW(rt,I.x,I.y,I.z,u)}for(let rt=0,J=n.count;rt<J;++rt)h[rt]&&L(rt);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ni(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let g=0,d=n.count;g<d;g++)n.setXYZ(g,0,0,0);let s=new nt,r=new nt,a=new nt,o=new nt,c=new nt,h=new nt,p=new nt,x=new nt;if(t)for(let g=0,d=t.count;g<d;g+=3){let y=t.getX(g+0),C=t.getX(g+1),v=t.getX(g+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,C),a.fromBufferAttribute(e,v),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),o.fromBufferAttribute(n,y),c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,v),o.add(p),c.add(p),h.add(p),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(C,c.x,c.y,c.z),n.setXYZ(v,h.x,h.y,h.z)}else for(let g=0,d=e.count;g<d;g+=3)s.fromBufferAttribute(e,g+0),r.fromBufferAttribute(e,g+1),a.fromBufferAttribute(e,g+2),p.subVectors(a,r),x.subVectors(s,r),p.cross(x),n.setXYZ(g+0,p.x,p.y,p.z),n.setXYZ(g+1,p.x,p.y,p.z),n.setXYZ(g+2,p.x,p.y,p.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Zn.fromBufferAttribute(t,e),Zn.normalize(),t.setXYZ(e,Zn.x,Zn.y,Zn.z)}toNonIndexed(){function t(o,c){let h=o.array,p=o.itemSize,x=o.normalized,g=new h.constructor(c.length*p),d=0,y=0;for(let C=0,v=c.length;C<v;C++){o.isInterleavedBufferAttribute?d=c[C]*o.data.stride+o.offset:d=c[C]*p;for(let _=0;_<p;_++)g[y++]=h[d++]}return new ni(g,p,x)}if(this.index===null)return Ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let p=0,x=h.length;p<x;p++){let g=h[p],d=t(g,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let h=n[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],p=[];for(let x=0,g=h.length;x<g;x++){let d=h[x];p.push(d.toJSON(t.data))}p.length>0&&(s[c]=p,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let p=s[h];this.setAttribute(h,p.clone(e))}let r=t.morphAttributes;for(let h in r){let p=[],x=r[h];for(let g=0,d=x.length;g<d;g++)p.push(x[g].clone(e));this.morphAttributes[h]=p}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,p=a.length;h<p;h++){let x=a[h];this.addGroup(x.start,x.count,x.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Qf,this.updateRanges=[],this.version=0,this.uuid=cr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tp(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tp(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=cr()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var hi=new nt,Ta=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Vh(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyMatrix4(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.applyNormalMatrix(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)hi.fromBufferAttribute(this,e),hi.transformDirection(t),this.setXYZ(e,hi.x,hi.y,hi.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Po("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ni(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Po("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Dm(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Nm(t,this.data.array)}},hf=new nt,Tg=new nt,Ag=new ze,_i=class{constructor(t=new nt(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=hf.subVectors(n,e).cross(Tg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(hf),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ag.getNormalMatrix(t),s=this.coplanarPoint(hf).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Rg=0,cs=class extends ls{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rg++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=Oa,this.side=or,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Uf,this.blendDst=Ff,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=ya,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mc,this.stencilZFail=Mc,this.stencilZPass=Mc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ht().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ht().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Aa=class extends cs{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ua,xo=new nt,fa=new nt,da=new nt,pa=new Ht,_o=new Ht,Fm=new un,nc=new nt,vo=new nt,ic=new nt,Ap=new Ht,uf=new Ht,Rp=new Ht,Fo=class extends Bn{constructor(t=new Aa){if(super(),this.isSprite=!0,this.type="Sprite",ua===void 0){ua=new Un;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Uo(e,5);ua.setIndex([0,1,2,0,2,3]),ua.setAttribute("position",new Ta(n,3,0,!1)),ua.setAttribute("uv",new Ta(n,2,3,!1))}this.geometry=ua,this.material=t,this.center=new Ht(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&Ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fa.setFromMatrixScale(this.matrixWorld),Fm.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),da.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fa.multiplyScalar(-da.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;sc(nc.set(-.5,-.5,0),da,a,fa,s,r),sc(vo.set(.5,-.5,0),da,a,fa,s,r),sc(ic.set(.5,.5,0),da,a,fa,s,r),Ap.set(0,0),uf.set(1,0),Rp.set(1,1);let o=t.ray.intersectTriangle(nc,vo,ic,!1,xo);if(o===null&&(sc(vo.set(-.5,.5,0),da,a,fa,s,r),uf.set(0,1),o=t.ray.intersectTriangle(nc,ic,vo,!1,xo),o===null))return;let c=t.ray.origin.distanceTo(xo);c<t.near||c>t.far||e.push({distance:c,point:xo.clone(),uv:Ps.getInterpolation(xo,nc,vo,ic,Ap,uf,Rp,new Ht),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function sc(i,t,e,n,s,r){pa.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(_o.x=r*pa.x-s*pa.y,_o.y=s*pa.x+r*pa.y):_o.copy(pa),i.copy(t),i.x+=_o.x,i.y+=_o.y,i.applyMatrix4(Fm)}var Cs=new nt,ff=new nt,rc=new nt,ac=new nt,Oo=class{constructor(t=new nt,e=new nt(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Cs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Cs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Cs.copy(this.origin).addScaledVector(this.direction,e),Cs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ff.copy(t).add(e).multiplyScalar(.5),rc.copy(e).sub(t).normalize(),ac.copy(this.origin).sub(ff);let r=t.distanceTo(e)*.5,a=-this.direction.dot(rc),o=ac.dot(this.direction),c=-ac.dot(rc),h=ac.lengthSq(),p=Math.abs(1-a*a),x,g,d,y;if(p>0)if(x=a*c-o,g=a*o-c,y=r*p,x>=0)if(g>=-y)if(g<=y){let C=1/p;x*=C,g*=C,d=x*(x+a*g+2*o)+g*(a*x+g+2*c)+h}else g=r,x=Math.max(0,-(a*g+o)),d=-x*x+g*(g+2*c)+h;else g=-r,x=Math.max(0,-(a*g+o)),d=-x*x+g*(g+2*c)+h;else g<=-y?(x=Math.max(0,-(-a*r+o)),g=x>0?-r:Math.min(Math.max(-r,-c),r),d=-x*x+g*(g+2*c)+h):g<=y?(x=0,g=Math.min(Math.max(-r,-c),r),d=g*(g+2*c)+h):(x=Math.max(0,-(a*r+o)),g=x>0?r:Math.min(Math.max(-r,-c),r),d=-x*x+g*(g+2*c)+h);else g=a>0?-r:r,x=Math.max(0,-(a*g+o)),d=-x*x+g*(g+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,x),s&&s.copy(ff).addScaledVector(rc,g),d}intersectSphere(t,e){if(t.radius<0)return null;Cs.subVectors(t.center,this.origin);let n=Cs.dot(this.direction),s=Cs.dot(Cs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,c,h=1/this.direction.x,p=1/this.direction.y,x=1/this.direction.z,g=this.origin;return h>=0?(n=(t.min.x-g.x)*h,s=(t.max.x-g.x)*h):(n=(t.max.x-g.x)*h,s=(t.min.x-g.x)*h),p>=0?(r=(t.min.y-g.y)*p,a=(t.max.y-g.y)*p):(r=(t.max.y-g.y)*p,a=(t.min.y-g.y)*p),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),x>=0?(o=(t.min.z-g.z)*x,c=(t.max.z-g.z)*x):(o=(t.max.z-g.z)*x,c=(t.min.z-g.z)*x),n>c||o>s)||((o>n||n!==n)&&(n=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Cs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,c=o.x,h=o.y,p=o.z,x=t.x-a.x,g=t.y-a.y,d=t.z-a.z,y=e.x-a.x,C=e.y-a.y,v=e.z-a.z,_=n.x-a.x,E=n.y-a.y,N=n.z-a.z,I=Math.abs(c),X=Math.abs(h),B=Math.abs(p),M,L,rt,J,it,u,xt,R,U,Z,q,Bt;if(I>=X&&I>=B?(rt=c,u=x,U=y,Bt=_,c>=0?(M=h,L=p,J=g,it=d,xt=C,R=v,Z=E,q=N):(M=p,L=h,J=d,it=g,xt=v,R=C,Z=N,q=E)):X>=B?(rt=h,u=g,U=C,Bt=E,h>=0?(M=p,L=c,J=d,it=x,xt=v,R=y,Z=N,q=_):(M=c,L=p,J=x,it=d,xt=y,R=v,Z=_,q=N)):(rt=p,u=d,U=v,Bt=N,p>=0?(M=c,L=h,J=x,it=g,xt=y,R=C,Z=_,q=E):(M=h,L=c,J=g,it=x,xt=C,R=y,Z=E,q=_)),rt===0)return null;let yt=M/rt,St=L/rt,Rt=1/rt,me=J-yt*u,Ce=it-St*u,Tt=xt-yt*U,re=R-St*U,ge=Z-yt*Bt,Ie=q-St*Bt,oe=ge*re-Ie*Tt,fe=me*Ie-Ce*ge,xn=Tt*Ce-re*me;if(s){if(oe<0||fe<0||xn<0)return null}else if((oe<0||fe<0||xn<0)&&(oe>0||fe>0||xn>0))return null;let Pe=oe+fe+xn;if(Pe===0)return null;let Ve=Rt*(oe*u+fe*U+xn*Bt);return(Pe>0?Ve<0:Ve>0)?null:this.at(Ve/Pe,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Lr=class extends cs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Cp=new un,Rr=new Oo,oc=new er,Pp=new nt,lc=new nt,cc=new nt,hc=new nt,df=new nt,uc=new nt,Ip=new nt,fc=new nt,sn=class extends Bn{constructor(t=new Un,e=new Lr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){uc.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let p=o[c],x=r[c];p!==0&&(df.fromBufferAttribute(x,t),a?uc.addScaledVector(df,p):uc.addScaledVector(df.sub(e),p))}e.add(uc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oc.copy(n.boundingSphere),oc.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(oc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(oc,Pp)===null||Rr.origin.distanceToSquared(Pp)>(t.far-t.near)**2))&&(Cp.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(Cp),!(n.boundingBox!==null&&Rr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,p=r.attributes.uv1,x=r.attributes.normal,g=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,C=g.length;y<C;y++){let v=g[y],_=a[v.materialIndex],E=Math.max(v.start,d.start),N=Math.min(o.count,Math.min(v.start+v.count,d.start+d.count));for(let I=E,X=N;I<X;I+=3){let B=o.getX(I),M=o.getX(I+1),L=o.getX(I+2);s=dc(this,_,t,n,h,p,x,B,M,L),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),C=Math.min(o.count,d.start+d.count);for(let v=y,_=C;v<_;v+=3){let E=o.getX(v),N=o.getX(v+1),I=o.getX(v+2);s=dc(this,a,t,n,h,p,x,E,N,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let y=0,C=g.length;y<C;y++){let v=g[y],_=a[v.materialIndex],E=Math.max(v.start,d.start),N=Math.min(c.count,Math.min(v.start+v.count,d.start+d.count));for(let I=E,X=N;I<X;I+=3){let B=I,M=I+1,L=I+2;s=dc(this,_,t,n,h,p,x,B,M,L),s&&(s.faceIndex=Math.floor(I/3),s.face.materialIndex=v.materialIndex,e.push(s))}}else{let y=Math.max(0,d.start),C=Math.min(c.count,d.start+d.count);for(let v=y,_=C;v<_;v+=3){let E=v,N=v+1,I=v+2;s=dc(this,a,t,n,h,p,x,E,N,I),s&&(s.faceIndex=Math.floor(v/3),e.push(s))}}}};function Cg(i,t,e,n,s,r,a,o){let c;if(t.side===ii?c=n.intersectTriangle(a,r,s,!0,o):c=n.intersectTriangle(s,r,a,t.side===or,o),c===null)return null;fc.copy(o),fc.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(fc);return h<e.near||h>e.far?null:{distance:h,point:fc.clone(),object:i}}function dc(i,t,e,n,s,r,a,o,c,h){i.getVertexPosition(o,lc),i.getVertexPosition(c,cc),i.getVertexPosition(h,hc);let p=Cg(i,t,e,n,lc,cc,hc,Ip);if(p){let x=new nt;Ps.getBarycoord(Ip,lc,cc,hc,x),s&&(p.uv=Ps.getInterpolatedAttribute(s,o,c,h,x,new Ht)),r&&(p.uv1=Ps.getInterpolatedAttribute(r,o,c,h,x,new Ht)),a&&(p.normal=Ps.getInterpolatedAttribute(a,o,c,h,x,new nt),p.normal.dot(n.direction)>0&&p.normal.multiplyScalar(-1));let g={a:o,b:c,c:h,normal:new nt,materialIndex:0};Ps.getNormal(lc,cc,hc,g.normal),p.face=g,p.barycoord=x}return p}var Bo=class extends fi{constructor(t=null,e=1,n=1,s,r,a,o,c,h=Jn,p=Jn,x,g){super(null,a,o,c,h,p,s,r,x,g),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ra=class extends ni{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ma=new un,Lp=new un,pc=[],Dp=new Ai,Pg=new un,yo=new sn,bo=new er,nr=class extends sn{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ra(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Pg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ma),Dp.copy(t.boundingBox).applyMatrix4(ma),this.boundingBox.union(Dp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new er),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ma),bo.copy(t.boundingSphere).applyMatrix4(ma),this.boundingSphere.union(bo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bo.copy(this.boundingSphere),bo.applyMatrix4(n),t.ray.intersectsSphere(bo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ma),Lp.multiplyMatrices(n,ma),yo.matrixWorld=Lp,yo.raycast(t,pc);for(let a=0,o=pc.length;a<o;a++){let c=pc[a];c.instanceId=r,c.object=this,e.push(c)}pc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ra(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Bo(new Float32Array(s*this.count),s,this.count,ch,Oi));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*t;return r[c]=o,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Cr=new er,Ig=new Ht(.5,.5),mc=new nt,ir=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,a=new _i){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ni,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],c=r[2],h=r[3],p=r[4],x=r[5],g=r[6],d=r[7],y=r[8],C=r[9],v=r[10],_=r[11],E=r[12],N=r[13],I=r[14],X=r[15];if(s[0].setComponents(h-a,d-p,_-y,X-E).normalize(),s[1].setComponents(h+a,d+p,_+y,X+E).normalize(),s[2].setComponents(h+o,d+x,_+C,X+N).normalize(),s[3].setComponents(h-o,d-x,_-C,X-N).normalize(),n)s[4].setComponents(c,g,v,I).normalize(),s[5].setComponents(h-c,d-g,_-v,X-I).normalize();else if(s[4].setComponents(h-c,d-g,_-v,X-I).normalize(),e===Ni)s[5].setComponents(h+c,d+g,_+v,X+I).normalize();else if(e===ba)s[5].setComponents(c,g,v,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=Ig.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(mc.x=s.normal.x>0?t.max.x:t.min.x,mc.y=s.normal.y>0?t.max.y:t.min.y,mc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Np=new un,Fc=class i{constructor(){this.coordinateSystem=Ni,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Np.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ir),n[s].setFromProjectionMatrix(Np,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ir),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ko=class extends fi{constructor(t=[],e=Or,n,s,r,a,o,c,h,p){super(t,e,n,s,r,a,o,c,h,p),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ca=class extends fi{constructor(t,e,n,s,r,a,o,c,h){super(t,e,n,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ds=class extends fi{constructor(t,e,n=Zi,s,r,a,o=Jn,c=Jn,h,p=Ls,x=1){if(p!==Ls&&p!==Os)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let g={width:t,height:e,depth:x};super(g,s,r,a,o,c,p,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Sa(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},zo=class extends Ds{constructor(t,e=Zi,n=Or,s,r,a=Jn,o=Jn,c,h=Ls){let p={width:t,height:t,depth:1},x=[p,p,p,p,p,p];super(t,t,e,n,s,r,a,o,c,h),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ho=class extends fi{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Fi=class i extends Un{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],p=[],x=[],g=0,d=0;y("z","y","x",-1,-1,n,e,t,a,r,0),y("z","y","x",1,-1,n,e,-t,a,r,1),y("x","z","y",1,1,t,n,e,s,a,2),y("x","z","y",1,-1,t,n,-e,s,a,3),y("x","y","z",1,-1,t,e,n,s,r,4),y("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(p,3)),this.setAttribute("uv",new on(x,2));function y(C,v,_,E,N,I,X,B,M,L,rt){let J=I/M,it=X/L,u=I/2,xt=X/2,R=B/2,U=M+1,Z=L+1,q=0,Bt=0,yt=new nt;for(let St=0;St<Z;St++){let Rt=St*it-xt;for(let me=0;me<U;me++){let Ce=me*J-u;yt[C]=Ce*E,yt[v]=Rt*N,yt[_]=R,h.push(yt.x,yt.y,yt.z),yt[C]=0,yt[v]=0,yt[_]=B>0?1:-1,p.push(yt.x,yt.y,yt.z),x.push(me/M),x.push(1-St/L),q+=1}}for(let St=0;St<L;St++)for(let Rt=0;Rt<M;Rt++){let me=g+Rt+U*St,Ce=g+Rt+U*(St+1),Tt=g+(Rt+1)+U*(St+1),re=g+(Rt+1)+U*St;c.push(me,Ce,re),c.push(Ce,Tt,re),Bt+=6}o.addGroup(d,Bt,rt),d+=Bt,g+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Go=class i extends Un{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],c=[],h=new nt,p=new Ht;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let x=0,g=3;x<=e;x++,g+=3){let d=n+x/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),p.x=(a[g]/t+1)/2,p.y=(a[g+1]/t+1)/2,c.push(p.x,p.y)}for(let x=1;x<=e;x++)r.push(x,x+1,0);this.setIndex(r),this.setAttribute("position",new on(a,3)),this.setAttribute("normal",new on(o,3)),this.setAttribute("uv",new on(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},hs=class i extends Un{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let h=this;s=Math.floor(s),r=Math.floor(r);let p=[],x=[],g=[],d=[],y=0,C=[],v=n/2,_=0;E(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(p),this.setAttribute("position",new on(x,3)),this.setAttribute("normal",new on(g,3)),this.setAttribute("uv",new on(d,2));function E(){let I=new nt,X=new nt,B=0,M=(e-t)/n;for(let L=0;L<=r;L++){let rt=[],J=L/r,it=J*(e-t)+t;for(let u=0;u<=s;u++){let xt=u/s,R=xt*c+o,U=Math.sin(R),Z=Math.cos(R);X.x=it*U,X.y=-J*n+v,X.z=it*Z,x.push(X.x,X.y,X.z),I.set(U,M,Z).normalize(),g.push(I.x,I.y,I.z),d.push(xt,1-J),rt.push(y++)}C.push(rt)}for(let L=0;L<s;L++)for(let rt=0;rt<r;rt++){let J=C[rt][L],it=C[rt+1][L],u=C[rt+1][L+1],xt=C[rt][L+1];(t>0||rt!==0)&&(p.push(J,it,xt),B+=3),(e>0||rt!==r-1)&&(p.push(it,u,xt),B+=3)}h.addGroup(_,B,0),_+=B}function N(I){let X=y,B=new Ht,M=new nt,L=0,rt=I===!0?t:e,J=I===!0?1:-1;for(let u=1;u<=s;u++)x.push(0,v*J,0),g.push(0,J,0),d.push(.5,.5),y++;let it=y;for(let u=0;u<=s;u++){let R=u/s*c+o,U=Math.cos(R),Z=Math.sin(R);M.x=rt*Z,M.y=v*J,M.z=rt*U,x.push(M.x,M.y,M.z),g.push(0,J,0),B.x=U*.5+.5,B.y=Z*.5*J+.5,d.push(B.x,B.y),y++}for(let u=0;u<s;u++){let xt=X+u,R=it+u;I===!0?p.push(R,R+1,xt):p.push(R+1,R,xt),L+=3}h.addGroup(_,L,I===!0?1:2),_+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ri=class i extends hs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oc=class i extends Un{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),p(),this.setAttribute("position",new on(r,3)),this.setAttribute("normal",new on(r.slice(),3)),this.setAttribute("uv",new on(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(E){let N=new nt,I=new nt,X=new nt;for(let B=0;B<e.length;B+=3)d(e[B+0],N),d(e[B+1],I),d(e[B+2],X),c(N,I,X,E)}function c(E,N,I,X){let B=X+1,M=[];for(let L=0;L<=B;L++){M[L]=[];let rt=E.clone().lerp(I,L/B),J=N.clone().lerp(I,L/B),it=B-L;for(let u=0;u<=it;u++)u===0&&L===B?M[L][u]=rt:M[L][u]=rt.clone().lerp(J,u/it)}for(let L=0;L<B;L++)for(let rt=0;rt<2*(B-L)-1;rt++){let J=Math.floor(rt/2);rt%2===0?(g(M[L][J+1]),g(M[L+1][J]),g(M[L][J])):(g(M[L][J+1]),g(M[L+1][J+1]),g(M[L+1][J]))}}function h(E){let N=new nt;for(let I=0;I<r.length;I+=3)N.x=r[I+0],N.y=r[I+1],N.z=r[I+2],N.normalize().multiplyScalar(E),r[I+0]=N.x,r[I+1]=N.y,r[I+2]=N.z}function p(){let E=new nt;for(let N=0;N<r.length;N+=3){E.x=r[N+0],E.y=r[N+1],E.z=r[N+2];let I=v(E)/2/Math.PI+.5,X=_(E)/Math.PI+.5;a.push(I,1-X)}y(),x()}function x(){for(let E=0;E<a.length;E+=6){let N=a[E+0],I=a[E+2],X=a[E+4],B=Math.max(N,I,X),M=Math.min(N,I,X);B>.9&&M<.1&&(N<.2&&(a[E+0]+=1),I<.2&&(a[E+2]+=1),X<.2&&(a[E+4]+=1))}}function g(E){r.push(E.x,E.y,E.z)}function d(E,N){let I=E*3;N.x=t[I+0],N.y=t[I+1],N.z=t[I+2]}function y(){let E=new nt,N=new nt,I=new nt,X=new nt,B=new Ht,M=new Ht,L=new Ht;for(let rt=0,J=0;rt<r.length;rt+=9,J+=6){E.set(r[rt+0],r[rt+1],r[rt+2]),N.set(r[rt+3],r[rt+4],r[rt+5]),I.set(r[rt+6],r[rt+7],r[rt+8]),B.set(a[J+0],a[J+1]),M.set(a[J+2],a[J+3]),L.set(a[J+4],a[J+5]),X.copy(E).add(N).add(I).divideScalar(3);let it=v(X);C(B,J+0,E,it),C(M,J+2,N,it),C(L,J+4,I,it)}}function C(E,N,I,X){X<0&&E.x===1&&(a[N]=E.x-1),I.x===0&&I.z===0&&(a[N]=X/2/Math.PI+.5)}function v(E){return Math.atan2(E.z,-E.x)}function _(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var Ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,h;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)c=s-1;else{c=s;break}if(s=c,n[s]===a)return s/(r-1);let p=n[s],g=n[s+1]-p,d=(a-p)/g;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new Ht:new nt);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new nt,s=[],r=[],a=[],o=new nt,c=new un;for(let d=0;d<=t;d++){let y=d/t;s[d]=this.getTangentAt(y,new nt)}r[0]=new nt,a[0]=new nt;let h=Number.MAX_VALUE,p=Math.abs(s[0].x),x=Math.abs(s[0].y),g=Math.abs(s[0].z);p<=h&&(h=p,n.set(1,0,0)),x<=h&&(h=x,n.set(0,1,0)),g<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let y=Math.acos(nn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,y))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(nn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let y=1;y<=t;y++)r[y].applyMatrix4(c.makeRotationAxis(s[y],d*y)),a[y].crossVectors(s[y],r[y])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Pa=class extends Ci{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new Ht){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let p=Math.cos(this.aRotation),x=Math.sin(this.aRotation),g=c-this.aX,d=h-this.aY;c=g*p-d*x+this.aX,h=g*x+d*p+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bc=class extends Pa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ed(){let i=0,t=0,e=0,n=0;function s(r,a,o,c){i=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,h){s(a,o,h*(o-r),h*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,h,p,x){let g=(a-r)/h-(o-r)/(h+p)+(o-a)/p,d=(o-a)/p-(c-a)/(p+x)+(c-o)/x;g*=p,d*=p,s(a,o,g,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var Up=new nt,Fp=new nt,pf=new ed,mf=new ed,gf=new ed,Ia=class extends Ci{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new nt){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let h,p;this.closed||o>0?h=s[(o-1)%r]:(Fp.subVectors(s[0],s[1]).add(s[0]),h=Fp);let x=s[o%r],g=s[(o+1)%r];if(this.closed||o+2<r?p=s[(o+2)%r]:(Up.subVectors(s[r-1],s[r-2]).add(s[r-1]),p=Up),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,y=Math.pow(h.distanceToSquared(x),d),C=Math.pow(x.distanceToSquared(g),d),v=Math.pow(g.distanceToSquared(p),d);C<1e-4&&(C=1),y<1e-4&&(y=C),v<1e-4&&(v=C),pf.initNonuniformCatmullRom(h.x,x.x,g.x,p.x,y,C,v),mf.initNonuniformCatmullRom(h.y,x.y,g.y,p.y,y,C,v),gf.initNonuniformCatmullRom(h.z,x.z,g.z,p.z,y,C,v)}else this.curveType==="catmullrom"&&(pf.initCatmullRom(h.x,x.x,g.x,p.x,this.tension),mf.initCatmullRom(h.y,x.y,g.y,p.y,this.tension),gf.initCatmullRom(h.z,x.z,g.z,p.z,this.tension));return n.set(pf.calc(c),mf.calc(c),gf.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Op(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,c=i*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*i+e}function Lg(i,t){let e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ng(i,t){return i*i*t}function wo(i,t,e,n){return Lg(i,t)+Dg(i,e)+Ng(i,n)}function Ug(i,t){let e=1-i;return e*e*e*t}function Fg(i,t){let e=1-i;return 3*e*e*i*t}function Og(i,t){return 3*(1-i)*i*i*t}function Bg(i,t){return i*i*i*t}function Eo(i,t,e,n,s){return Ug(i,t)+Fg(i,e)+Og(i,n)+Bg(i,s)}var Vo=class extends Ci{constructor(t=new Ht,e=new Ht,n=new Ht,s=new Ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eo(t,s.x,r.x,a.x,o.x),Eo(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},kc=class extends Ci{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Eo(t,s.x,r.x,a.x,o.x),Eo(t,s.y,r.y,a.y,o.y),Eo(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Wo=class extends Ci{constructor(t=new Ht,e=new Ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Ht){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends Ci{constructor(t=new nt,e=new nt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new nt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Xo=class extends Ci{constructor(t=new Ht,e=new Ht,n=new Ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Ht){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wo(t,s.x,r.x,a.x),wo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hc=class extends Ci{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(wo(t,s.x,r.x,a.x),wo(t,s.y,r.y,a.y),wo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},qo=class extends Ci{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Ht){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],h=s[a],p=s[a>s.length-2?s.length-1:a+1],x=s[a>s.length-3?s.length-1:a+2];return n.set(Op(o,c.x,h.x,p.x,x.x),Op(o,c.y,h.y,p.y,x.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Ht().fromArray(s))}return this}},Mf=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:Ia,CubicBezierCurve:Vo,CubicBezierCurve3:kc,EllipseCurve:Pa,LineCurve:Wo,LineCurve3:zc,QuadraticBezierCurve:Xo,QuadraticBezierCurve3:Hc,SplineCurve:qo}),Gc=class extends Ci{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Mf[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],c=o.getLength(),h=c===0?0:1-a/c;return o.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let h=0;h<c.length;h++){let p=c[h];n&&n.equals(p)||(e.push(p),n=p)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Mf[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Yo=class extends Gc{constructor(t){super(),this.type="Path",this.currentPoint=new Ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Wo(this.currentPoint.clone(),new Ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Xo(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Vo(this.currentPoint.clone(),new Ht(t,e),new Ht(n,s),new Ht(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new qo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,c){let h=this.currentPoint.x,p=this.currentPoint.y;return this.absellipse(t+h,e+p,n,s,r,a,o,c),this}absellipse(t,e,n,s,r,a,o,c){let h=new Pa(t,e,n,s,r,a,o,c);if(this.curves.length>0){let x=h.getPoint(0);x.equals(this.currentPoint)||this.lineTo(x.x,x.y)}this.curves.push(h);let p=h.getPoint(1);return this.currentPoint.copy(p),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Yi=class extends Yo{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Yo().fromJSON(s))}return this}};function kg(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Om(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,h;if(n&&(r=Wg(i,t,r,e)),i.length>80*e){o=i[0],c=i[1];let p=o,x=c;for(let g=e;g<s;g+=e){let d=i[g],y=i[g+1];d<o&&(o=d),y<c&&(c=y),d>p&&(p=d),y>x&&(x=y)}h=Math.max(p-o,x-c),h=h!==0?32767/h:0}return Zo(r,a,e,o,c,h,0),a}function Om(i,t,e,n,s){let r;if(s===e1(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Bp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Bp(a/n|0,i[a],i[a+1],r);return r&&La(r,r.next)&&($o(r),r=r.next),r}function Dr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(La(e,e.next)||Mn(e.prev,e,e.next)===0)){if($o(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Zo(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Jg(i,n,s,r);let o=i;for(;i.prev!==i.next;){let c=i.prev,h=i.next;if(r?Hg(i,n,s,r):zg(i)){t.push(c.i,i.i,h.i),$o(i),i=h.next,o=h.next;continue}if(i=h,i===o){a?a===1?(i=Gg(Dr(i),t),Zo(i,t,e,n,s,r,2)):a===2&&Vg(i,t,e,n,s,r):Zo(Dr(i),t,e,n,s,r,1);break}}}function zg(i){let t=i.prev,e=i,n=i.next;if(Mn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,c=e.y,h=n.y,p=Math.min(s,r,a),x=Math.min(o,c,h),g=Math.max(s,r,a),d=Math.max(o,c,h),y=n.next;for(;y!==t;){if(y.x>=p&&y.x<=g&&y.y>=x&&y.y<=d&&Mo(s,o,r,c,a,h,y.x,y.y)&&Mn(y.prev,y,y.next)>=0)return!1;y=y.next}return!0}function Hg(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Mn(s,r,a)>=0)return!1;let o=s.x,c=r.x,h=a.x,p=s.y,x=r.y,g=a.y,d=Math.min(o,c,h),y=Math.min(p,x,g),C=Math.max(o,c,h),v=Math.max(p,x,g),_=Sf(d,y,t,e,n),E=Sf(C,v,t,e,n),N=i.prevZ,I=i.nextZ;for(;N&&N.z>=_&&I&&I.z<=E;){if(N.x>=d&&N.x<=C&&N.y>=y&&N.y<=v&&N!==s&&N!==a&&Mo(o,p,c,x,h,g,N.x,N.y)&&Mn(N.prev,N,N.next)>=0||(N=N.prevZ,I.x>=d&&I.x<=C&&I.y>=y&&I.y<=v&&I!==s&&I!==a&&Mo(o,p,c,x,h,g,I.x,I.y)&&Mn(I.prev,I,I.next)>=0))return!1;I=I.nextZ}for(;N&&N.z>=_;){if(N.x>=d&&N.x<=C&&N.y>=y&&N.y<=v&&N!==s&&N!==a&&Mo(o,p,c,x,h,g,N.x,N.y)&&Mn(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;I&&I.z<=E;){if(I.x>=d&&I.x<=C&&I.y>=y&&I.y<=v&&I!==s&&I!==a&&Mo(o,p,c,x,h,g,I.x,I.y)&&Mn(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function Gg(i,t){let e=i;do{let n=e.prev,s=e.next.next;!La(n,s)&&km(n,e,e.next,s)&&Jo(n,s)&&Jo(s,n)&&(t.push(n.i,e.i,s.i),$o(e),$o(e.next),e=i=s),e=e.next}while(e!==i);return Dr(e)}function Vg(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&jg(a,o)){let c=zm(a,o);a=Dr(a,a.next),c=Dr(c,c.next),Zo(a,t,e,n,s,r,0),Zo(c,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Wg(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,c=r<a-1?t[r+1]*n:i.length,h=Om(i,o,c,n,!1);h===h.next&&(h.steiner=!0),s.push(Kg(h))}s.sort(Xg);for(let r=0;r<s.length;r++)e=qg(s[r],e);return e}function Xg(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function qg(i,t){let e=Yg(i,t);if(!e)return t;let n=zm(e,i);return Dr(n,n.next),Dr(e,e.next)}function Yg(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(La(i,e))return e;do{if(La(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let x=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(x<=n&&x>r&&(r=x,a=e.x<e.next.x?e:e.next,x===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,c=a.x,h=a.y,p=1/0;e=a;do{if(n>=e.x&&e.x>=c&&n!==e.x&&Bm(s<h?n:r,s,c,h,s<h?r:n,s,e.x,e.y)){let x=Math.abs(s-e.y)/(n-e.x);Jo(e,i)&&(x<p||x===p&&(e.x>a.x||e.x===a.x&&Zg(a,e)))&&(a=e,p=x)}e=e.next}while(e!==o);return a}function Zg(i,t){return Mn(i.prev,i,t.prev)<0&&Mn(t.next,i,i.next)<0}function Jg(i,t,e,n){let s=i;do s.z===0&&(s.z=Sf(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$g(s)}function $g(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let h=0;h<e&&(o++,a=a.nextZ,!!a);h++);let c=e;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Sf(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Kg(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Bm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Mo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Bm(i,t,e,n,s,r,a,o)}function jg(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Qg(i,t)&&(Jo(i,t)&&Jo(t,i)&&t1(i,t)&&(Mn(i.prev,i,t.prev)||Mn(i,t.prev,t))||La(i,t)&&Mn(i.prev,i,i.next)>0&&Mn(t.prev,t,t.next)>0)}function Mn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function La(i,t){return i.x===t.x&&i.y===t.y}function km(i,t,e,n){let s=xc(Mn(i,t,e)),r=xc(Mn(i,t,n)),a=xc(Mn(e,n,i)),o=xc(Mn(e,n,t));return!!(s!==r&&a!==o||s===0&&gc(i,e,t)||r===0&&gc(i,n,t)||a===0&&gc(e,i,n)||o===0&&gc(e,t,n))}function gc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function xc(i){return i>0?1:i<0?-1:0}function Qg(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&km(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Jo(i,t){return Mn(i.prev,i,i.next)<0?Mn(i,t,i.next)>=0&&Mn(i,i.prev,t)>=0:Mn(i,t,i.prev)<0||Mn(i,i.next,t)<0}function t1(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function zm(i,t){let e=wf(i.i,i.x,i.y),n=wf(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Bp(i,t,e,n){let s=wf(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function wf(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function e1(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Ef=class{static triangulate(t,e,n=2){return kg(t,e,n)}},Pr=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];kp(t),zp(n,t);let a=t.length;e.forEach(kp);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,zp(n,e[c]);let o=Ef.triangulate(n,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function kp(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function zp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var us=class i extends Un{constructor(t=new Yi([new Ht(.5,.5),new Ht(-.5,.5),new Ht(-.5,-.5),new Ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let h=t[o];a(h)}this.setAttribute("position",new on(s,3)),this.setAttribute("uv",new on(r,2)),this.computeVertexNormals();function a(o){let c=[],h=e.curveSegments!==void 0?e.curveSegments:12,p=e.steps!==void 0?e.steps:1,x=e.depth!==void 0?e.depth:1,g=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,y=e.bevelSize!==void 0?e.bevelSize:d-.1,C=e.bevelOffset!==void 0?e.bevelOffset:0,v=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:n1,N,I=!1,X,B,M,L;if(_){N=_.getSpacedPoints(p),I=!0,g=!1;let Pt=_.isCatmullRomCurve3?_.closed:!1;X=_.computeFrenetFrames(p,Pt),B=new nt,M=new nt,L=new nt}g||(v=0,d=0,y=0,C=0);let rt=o.extractPoints(h),J=rt.shape,it=rt.holes;if(!Pr.isClockWise(J)){J=J.reverse();for(let Pt=0,Vt=it.length;Pt<Vt;Pt++){let Zt=it[Pt];Pr.isClockWise(Zt)&&(it[Pt]=Zt.reverse())}}function xt(Pt){let Zt=10000000000000001e-36,ie=Pt[0];for(let ee=1;ee<=Pt.length;ee++){let Oe=ee%Pt.length,ve=Pt[Oe],We=ve.x-ie.x,Ke=ve.y-ie.y,je=We*We+Ke*Ke,et=Math.max(Math.abs(ve.x),Math.abs(ve.y),Math.abs(ie.x),Math.abs(ie.y)),Tn=Zt*et*et;if(je<=Tn){Pt.splice(Oe,1),ee--;continue}ie=ve}}xt(J),it.forEach(xt);let R=it.length,U=J;for(let Pt=0;Pt<R;Pt++){let Vt=it[Pt];J=J.concat(Vt)}function Z(Pt,Vt,Zt){return Vt||Ne("ExtrudeGeometry: vec does not exist"),Pt.clone().addScaledVector(Vt,Zt)}let q=J.length;function Bt(Pt,Vt,Zt){let ie,ee,Oe,ve=Pt.x-Vt.x,We=Pt.y-Vt.y,Ke=Zt.x-Pt.x,je=Zt.y-Pt.y,et=ve*ve+We*We,Tn=ve*je-We*Ke;if(Math.abs(Tn)>Number.EPSILON){let Te=Math.sqrt(et),Fe=Math.sqrt(Ke*Ke+je*je),qt=Vt.x-We/Te,He=Vt.y+ve/Te,Ae=Zt.x-je/Fe,De=Zt.y+Ke/Fe,H=((Ae-qt)*je-(De-He)*Ke)/(ve*je-We*Ke);ie=qt+ve*H-Pt.x,ee=He+We*H-Pt.y;let A=ie*ie+ee*ee;if(A<=2)return new Ht(ie,ee);Oe=Math.sqrt(A/2)}else{let Te=!1;ve>Number.EPSILON?Ke>Number.EPSILON&&(Te=!0):ve<-Number.EPSILON?Ke<-Number.EPSILON&&(Te=!0):Math.sign(We)===Math.sign(je)&&(Te=!0),Te?(ie=-We,ee=ve,Oe=Math.sqrt(et)):(ie=ve,ee=We,Oe=Math.sqrt(et/2))}return new Ht(ie/Oe,ee/Oe)}let yt=[];for(let Pt=0,Vt=U.length,Zt=Vt-1,ie=Pt+1;Pt<Vt;Pt++,Zt++,ie++)Zt===Vt&&(Zt=0),ie===Vt&&(ie=0),yt[Pt]=Bt(U[Pt],U[Zt],U[ie]);let St=[],Rt,me=yt.concat();for(let Pt=0,Vt=R;Pt<Vt;Pt++){let Zt=it[Pt];Rt=[];for(let ie=0,ee=Zt.length,Oe=ee-1,ve=ie+1;ie<ee;ie++,Oe++,ve++)Oe===ee&&(Oe=0),ve===ee&&(ve=0),Rt[ie]=Bt(Zt[ie],Zt[Oe],Zt[ve]);St.push(Rt),me=me.concat(Rt)}let Ce;if(v===0)Ce=Pr.triangulateShape(U,it);else{let Pt=[],Vt=[];for(let Zt=0;Zt<v;Zt++){let ie=Zt/v,ee=d*Math.cos(ie*Math.PI/2),Oe=y*Math.sin(ie*Math.PI/2)+C;for(let ve=0,We=U.length;ve<We;ve++){let Ke=Z(U[ve],yt[ve],Oe);fe(Ke.x,Ke.y,-ee),ie===0&&Pt.push(Ke)}for(let ve=0,We=R;ve<We;ve++){let Ke=it[ve];Rt=St[ve];let je=[];for(let et=0,Tn=Ke.length;et<Tn;et++){let Te=Z(Ke[et],Rt[et],Oe);fe(Te.x,Te.y,-ee),ie===0&&je.push(Te)}ie===0&&Vt.push(je)}}Ce=Pr.triangulateShape(Pt,Vt)}let Tt=Ce.length,re=y+C;for(let Pt=0;Pt<q;Pt++){let Vt=g?Z(J[Pt],me[Pt],re):J[Pt];I?(M.copy(X.normals[0]).multiplyScalar(Vt.x),B.copy(X.binormals[0]).multiplyScalar(Vt.y),L.copy(N[0]).add(M).add(B),fe(L.x,L.y,L.z)):fe(Vt.x,Vt.y,0)}for(let Pt=1;Pt<=p;Pt++)for(let Vt=0;Vt<q;Vt++){let Zt=g?Z(J[Vt],me[Vt],re):J[Vt];I?(M.copy(X.normals[Pt]).multiplyScalar(Zt.x),B.copy(X.binormals[Pt]).multiplyScalar(Zt.y),L.copy(N[Pt]).add(M).add(B),fe(L.x,L.y,L.z)):fe(Zt.x,Zt.y,x/p*Pt)}for(let Pt=v-1;Pt>=0;Pt--){let Vt=Pt/v,Zt=d*Math.cos(Vt*Math.PI/2),ie=y*Math.sin(Vt*Math.PI/2)+C;for(let ee=0,Oe=U.length;ee<Oe;ee++){let ve=Z(U[ee],yt[ee],ie);fe(ve.x,ve.y,x+Zt)}for(let ee=0,Oe=it.length;ee<Oe;ee++){let ve=it[ee];Rt=St[ee];for(let We=0,Ke=ve.length;We<Ke;We++){let je=Z(ve[We],Rt[We],ie);I?fe(je.x,je.y+N[p-1].y,N[p-1].x+Zt):fe(je.x,je.y,x+Zt)}}}ge(),Ie();function ge(){let Pt=s.length/3;if(g){let Vt=0,Zt=q*Vt;for(let ie=0;ie<Tt;ie++){let ee=Ce[ie];xn(ee[2]+Zt,ee[1]+Zt,ee[0]+Zt)}Vt=p+v*2,Zt=q*Vt;for(let ie=0;ie<Tt;ie++){let ee=Ce[ie];xn(ee[0]+Zt,ee[1]+Zt,ee[2]+Zt)}}else{for(let Vt=0;Vt<Tt;Vt++){let Zt=Ce[Vt];xn(Zt[2],Zt[1],Zt[0])}for(let Vt=0;Vt<Tt;Vt++){let Zt=Ce[Vt];xn(Zt[0]+q*p,Zt[1]+q*p,Zt[2]+q*p)}}n.addGroup(Pt,s.length/3-Pt,0)}function Ie(){let Pt=s.length/3,Vt=0;oe(U,Vt),Vt+=U.length;for(let Zt=0,ie=it.length;Zt<ie;Zt++){let ee=it[Zt];oe(ee,Vt),Vt+=ee.length}n.addGroup(Pt,s.length/3-Pt,1)}function oe(Pt,Vt){let Zt=Pt.length;for(;--Zt>=0;){let ie=Zt,ee=Zt-1;ee<0&&(ee=Pt.length-1);for(let Oe=0,ve=p+v*2;Oe<ve;Oe++){let We=q*Oe,Ke=q*(Oe+1),je=Vt+ie+We,et=Vt+ee+We,Tn=Vt+ee+Ke,Te=Vt+ie+Ke;Pe(je,et,Tn,Te)}}}function fe(Pt,Vt,Zt){c.push(Pt),c.push(Vt),c.push(Zt)}function xn(Pt,Vt,Zt){Ve(Pt),Ve(Vt),Ve(Zt);let ie=s.length/3,ee=E.generateTopUV(n,s,ie-3,ie-2,ie-1);qe(ee[0]),qe(ee[1]),qe(ee[2])}function Pe(Pt,Vt,Zt,ie){Ve(Pt),Ve(Vt),Ve(ie),Ve(Vt),Ve(Zt),Ve(ie);let ee=s.length/3,Oe=E.generateSideWallUV(n,s,ee-6,ee-3,ee-2,ee-1);qe(Oe[0]),qe(Oe[1]),qe(Oe[3]),qe(Oe[1]),qe(Oe[2]),qe(Oe[3])}function Ve(Pt){s.push(c[Pt*3+0]),s.push(c[Pt*3+1]),s.push(c[Pt*3+2])}function qe(Pt){r.push(Pt.x),r.push(Pt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return i1(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Mf[s.type]().fromJSON(s)),new i(n,t.options)}},n1={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],h=t[s*3],p=t[s*3+1];return[new Ht(r,a),new Ht(o,c),new Ht(h,p)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],h=t[n*3],p=t[n*3+1],x=t[n*3+2],g=t[s*3],d=t[s*3+1],y=t[s*3+2],C=t[r*3],v=t[r*3+1],_=t[r*3+2];return Math.abs(o-p)<Math.abs(a-h)?[new Ht(a,1-c),new Ht(h,1-x),new Ht(g,1-y),new Ht(C,1-_)]:[new Ht(o,1-c),new Ht(p,1-x),new Ht(d,1-y),new Ht(v,1-_)]}};function i1(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ko=class i extends Oc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ns=class i extends Un{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(s),h=o+1,p=c+1,x=t/o,g=e/c,d=[],y=[],C=[],v=[];for(let _=0;_<p;_++){let E=_*g-a;for(let N=0;N<h;N++){let I=N*x-r;y.push(I,-E,0),C.push(0,0,1),v.push(N/o),v.push(1-_/c)}}for(let _=0;_<c;_++)for(let E=0;E<o;E++){let N=E+h*_,I=E+h*(_+1),X=E+1+h*(_+1),B=E+1+h*_;d.push(N,I,B),d.push(I,X,B)}this.setIndex(d),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(C,3)),this.setAttribute("uv",new on(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Us=class i extends Un{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),h=0,p=[],x=new nt,g=new nt,d=[],y=[],C=[],v=[];for(let _=0;_<=n;_++){let E=[],N=_/n,I=a+N*o,X=t*Math.cos(I),B=Math.sqrt(t*t-X*X),M=0;_===0&&a===0?M=.5/e:_===n&&c===Math.PI&&(M=-.5/e);for(let L=0;L<=e;L++){let rt=L/e,J=s+rt*r;x.x=-B*Math.cos(J),x.y=X,x.z=B*Math.sin(J),y.push(x.x,x.y,x.z),g.copy(x).normalize(),C.push(g.x,g.y,g.z),v.push(rt+M,1-N),E.push(h++)}p.push(E)}for(let _=0;_<n;_++)for(let E=0;E<e;E++){let N=p[_][E+1],I=p[_][E],X=p[_+1][E],B=p[_+1][E+1];(_!==0||a>0)&&d.push(N,I,B),(_!==n-1||c<Math.PI)&&d.push(I,X,B)}this.setIndex(d),this.setAttribute("position",new on(y,3)),this.setAttribute("normal",new on(C,3)),this.setAttribute("uv",new on(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var vi=class i extends Un{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let c=[],h=[],p=[],x=[],g=new nt,d=new nt,y=new nt;for(let C=0;C<=n;C++){let v=a+C/n*o;for(let _=0;_<=s;_++){let E=_/s*r;d.x=(t+e*Math.cos(v))*Math.cos(E),d.y=(t+e*Math.cos(v))*Math.sin(E),d.z=e*Math.sin(v),h.push(d.x,d.y,d.z),g.x=t*Math.cos(E),g.y=t*Math.sin(E),y.subVectors(d,g).normalize(),p.push(y.x,y.y,y.z),x.push(_/s),x.push(C/n)}}for(let C=1;C<=n;C++)for(let v=1;v<=s;v++){let _=(s+1)*C+v-1,E=(s+1)*(C-1)+v-1,N=(s+1)*(C-1)+v,I=(s+1)*C+v;c.push(_,E,I),c.push(E,N,I)}this.setIndex(c),this.setAttribute("position",new on(h,3)),this.setAttribute("normal",new on(p,3)),this.setAttribute("uv",new on(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function kr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Hp(s))s.isRenderTargetTexture?(Ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Hp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ai(i){let t={};for(let e=0;e<i.length;e++){let n=kr(i[e]);for(let s in n)t[s]=n[s]}return t}function Hp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function s1(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function nd(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:rn.workingColorSpace}var Hm={clone:kr,merge:ai},r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,a1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,fs=class extends cs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=a1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=kr(t.uniforms),this.uniformsGroups=s1(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ke().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ht().fromArray(s.value);break;case"v3":this.uniforms[n].value=new nt().fromArray(s.value);break;case"v4":this.uniforms[n].value=new yn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ze().fromArray(s.value);break;case"m4":this.uniforms[n].value=new un().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vc=class extends fs{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Sn=class extends cs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var jo=class extends cs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pl,this.normalScale=new Ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ui,this.combine=ih,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wc=class extends cs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends cs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ga(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _c(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var sr=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends sr{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vf,endingEnd:vf}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case yf:r=t,o=2*e-n;break;case bf:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case yf:a=t,c=2*n-e;break;case bf:a=1,c=n+s[1]-s[0];break;default:a=t-1,c=e}let h=(n-e)*.5,p=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-n),this._offsetPrev=r*p,this._offsetNext=a*p}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=this._offsetPrev,x=this._offsetNext,g=this._weightPrev,d=this._weightNext,y=(n-e)/(s-e),C=y*y,v=C*y,_=-g*v+2*g*C-g*y,E=(1+g)*v+(-1.5-2*g)*C+(-.5+g)*y+1,N=(-1-d)*v+(1.5+d)*C+.5*y,I=d*v-d*C;for(let X=0;X!==o;++X)r[X]=_*a[p+X]+E*a[h+X]+N*a[c+X]+I*a[x+X];return r}},Yc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*x+a[c+g]*p;return r}},Zc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jc=class extends sr{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,p=this.inTangents,x=this.outTangents;if(!p||!x){let y=(n-e)/(s-e),C=1-y;for(let v=0;v!==o;++v)r[v]=a[h+v]*C+a[c+v]*y;return r}let g=o*2,d=t-1;for(let y=0;y!==o;++y){let C=a[h+y],v=a[c+y],_=d*g+y*2,E=x[_],N=x[_+1],I=t*g+y*2,X=p[I],B=p[I+1],M=l1(n,e,E,X,s);r[y]=Gm(M,C,N,B,v)}return r}};function Gm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function o1(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function l1(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Gm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let c=o1(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-o/c))}return r}var Pi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ga(e,this.TimeBufferType),this.values=ga(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ga(t.times,Array),values:ga(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_c(t.settings)&&(n.settings={inTangents:ga(t.settings.inTangents,Array),outTangents:ga(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case To:e=this.InterpolantFactoryMethodDiscrete;break;case Ic:e=this.InterpolantFactoryMethodLinear;break;case bc:e=this.InterpolantFactoryMethodSmooth;break;case _f:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return To;case this.InterpolantFactoryMethodLinear:return Ic;case this.InterpolantFactoryMethodSmooth:return bc;case this.InterpolantFactoryMethodBezier:return _f}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_c(this.settings)&&(Gp(this.settings.inTangents,t),Gp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_c(this.settings)&&(Vp(this.settings.inTangents,t),Vp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ne("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){Ne("KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){Ne("KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&ug(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){Ne("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===bc,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],p=t[o+1];if(h!==p&&(o!==1||h!==t[0]))if(s)c=!0;else{let x=o*n,g=x-n,d=x+n;for(let y=0;y!==n;++y){let C=e[x+y];if(C!==e[g+y]||C!==e[d+y]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let x=o*n,g=a*n;for(let d=0;d!==n;++d)e[g+d]=e[x+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,h=0;h!==n;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pi.prototype.ValueTypeName="";Pi.prototype.TimeBufferType=Float32Array;Pi.prototype.ValueBufferType=Float32Array;Pi.prototype.DefaultInterpolation=Ic;var rr=class extends Pi{constructor(t,e,n){super(t,e,n)}};rr.prototype.ValueTypeName="bool";rr.prototype.ValueBufferType=Array;rr.prototype.DefaultInterpolation=To;rr.prototype.InterpolantFactoryMethodLinear=void 0;rr.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};$c.prototype.ValueTypeName="color";var Kc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};Kc.prototype.ValueTypeName="number";var jc=class extends sr{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(s-e),h=t*o;for(let p=h+o;h!==p;h+=4)Ti.slerpFlat(r,0,a,h-o,a,h,c);return r}},Qo=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};Qo.prototype.ValueTypeName="quaternion";Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var ar=class extends Pi{constructor(t,e,n){super(t,e,n)}};ar.prototype.ValueTypeName="string";ar.prototype.ValueBufferType=Array;ar.prototype.DefaultInterpolation=To;ar.prototype.InterpolantFactoryMethodLinear=void 0;ar.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends Pi{constructor(t,e,n,s){super(t,e,n,s)}};Qc.prototype.ValueTypeName="vector";var th=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(p){o++,r===!1&&s.onStart!==void 0&&s.onStart(p,a,o),r=!0},this.itemEnd=function(p){a++,s.onProgress!==void 0&&s.onProgress(p,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(p){s.onError!==void 0&&s.onError(p)},this.resolveURL=function(p){return p=p.normalize("NFC"),c?c(p):p},this.setURLModifier=function(p){return c=p,this},this.addHandler=function(p,x){return h.push(p,x),this},this.removeHandler=function(p){let x=h.indexOf(p);return x!==-1&&h.splice(x,2),this},this.getHandler=function(p){for(let x=0,g=h.length;x<g;x+=2){let d=h[x],y=h[x+1];if(d.global&&(d.lastIndex=0),d.test(p))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Vm=new th,eh=class{constructor(t){this.manager=t!==void 0?t:Vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=class extends Bn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},tl=class extends Da{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},xf=new un,Wp=new nt,Xp=new nt,el=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ht(512,512),this.mapType=yi,this.map=null,this.mapPass=null,this.matrix=new un,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ir,this._frameExtents=new Ht(1,1),this._viewportCount=1,this._viewports=[new yn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wp.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wp),Xp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Xp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){xf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(xf,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===ba||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(xf)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=new nt,yc=new Ti,as=new nt,nl=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new un,this.projectionMatrix=new un,this.projectionMatrixInverse=new un,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vc,yc,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,as.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(vc,yc,as),as.x===1&&as.y===1&&as.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,yc,as.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Qs=new nt,qp=new Ht,Yp=new Ht,ti=class extends nl{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Lc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Xu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Lc*2*Math.atan(Math.tan(Xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z),Qs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qs.x,Qs.y).multiplyScalar(-t/Qs.z)}getViewSize(t,e){return this.getViewBounds(t,qp,Yp),e.subVectors(Yp,qp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Xu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*n/h,s*=a.width/c,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Tf=class extends el{constructor(){super(new ti(90,1,.5,500)),this.isPointLightShadow=!0}},il=class extends Da{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tf}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},sl=class extends nl{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,p=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=p*this.view.offsetY,c=o-p*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Af=class extends el{constructor(){super(new sl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Na=class extends Da{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new Af}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var xa=-90,_a=1,Ua=class extends Bn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ti(xa,_a,t,e);s.layers=this.layers,this.add(s);let r=new ti(xa,_a,t,e);r.layers=this.layers,this.add(r);let a=new ti(xa,_a,t,e);a.layers=this.layers,this.add(a);let o=new ti(xa,_a,t,e);o.layers=this.layers,this.add(o);let c=new ti(xa,_a,t,e);c.layers=this.layers,this.add(c);let h=new ti(xa,_a,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ni)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,p]=this.children,x=t.getRenderTarget(),g=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let C=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let v=!1;t.isWebGLRenderer===!0?v=t.state.buffers.depth.getReversed():v=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=C,t.setRenderTarget(n,5,s),v&&t.autoClear===!1&&t.clearDepth(),t.render(e,p),t.setRenderTarget(x,g,d),t.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},nh=class extends ti{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var id="\\[\\]\\.:\\/",c1=new RegExp("["+id+"]","g"),sd="[^"+id+"]",h1="[^"+id.replace("\\.","")+"]",u1=/((?:WC+[\/:])*)/.source.replace("WC",sd),f1=/(WCOD+)?/.source.replace("WCOD",h1),d1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sd),p1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sd),m1=new RegExp("^"+u1+f1+d1+p1+"$"),g1=["material","materials","bones","map"],Rf=class{constructor(t,e,n){let s=n||vn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},vn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(c1,"")}static parseTrackName(t){let e=m1.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);g1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let p=0;p<t.length;p++)if(t[p].name===h){h=p;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Ne("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};vn.Composite=Rf;vn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};vn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};vn.prototype.GetterByBindingType=[vn.prototype._getValue_direct,vn.prototype._getValue_array,vn.prototype._getValue_arrayElement,vn.prototype._getValue_toArray];vn.prototype.SetterByBindingTypeAndVersioning=[[vn.prototype._setValue_direct,vn.prototype._setValue_direct_setNeedsUpdate,vn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_array,vn.prototype._setValue_array_setNeedsUpdate,vn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_arrayElement,vn.prototype._setValue_arrayElement_setNeedsUpdate,vn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[vn.prototype._setValue_fromArray,vn.prototype._setValue_fromArray_setNeedsUpdate,vn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var p2=new Float32Array(1);var Zp=new un,rl=class{constructor(t,e,n=0,s=1/0){this.ray=new Oo(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new wa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Zp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Zp),this}intersectObject(t,e=!0,n=[]){return Cf(t,this,n,e),n.sort(Jp),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Cf(t[s],this,n,e);return n.sort(Jp),n}};function Jp(i,t){return i.distance-t.distance}function Cf(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Cf(r[a],t,e,!0)}}var Pf=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function rd(i,t,e,n){let s=x1(n);switch(e){case Zf:return i*t;case ch:return i*t/s.components*s.byteLength;case hh:return i*t/s.components*s.byteLength;case lr:return i*t*2/s.components*s.byteLength;case uh:return i*t*2/s.components*s.byteLength;case Jf:return i*t*3/s.components*s.byteLength;case $i:return i*t*4/s.components*s.byteLength;case fh:return i*t*4/s.components*s.byteLength;case ll:case cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hl:case ul:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(i,16)*Math.max(t,8)/4;case dh:case mh:return Math.max(i,8)*Math.max(t,8)/2;case xh:case _h:case yh:case bh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vh:case fl:case Mh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eh:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Th:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ch:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ph:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Oh:case Bh:case kh:return Math.ceil(i/4)*Math.ceil(t/4)*16;case zh:case Hh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case dl:case Gh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function x1(i){switch(i){case yi:case Wf:return{byteLength:1,components:1};case za:case Xf:case Ji:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Zi:case ah:case Oi:return{byteLength:4,components:1};case qf:case Yf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function u0(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S1(i){let t=new WeakMap;function e(o,c){let h=o.array,p=o.usage,x=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,p),o.onUploadCallback();let d;if(h instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)d=i.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)d=i.SHORT;else if(h instanceof Uint32Array)d=i.UNSIGNED_INT;else if(h instanceof Int32Array)d=i.INT;else if(h instanceof Int8Array)d=i.BYTE;else if(h instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:d,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:x}}function n(o,c,h){let p=c.array,x=c.updateRanges;if(i.bindBuffer(h,o),x.length===0)i.bufferSubData(h,0,p);else{x.sort((d,y)=>d.start-y.start);let g=0;for(let d=1;d<x.length;d++){let y=x[g],C=x[d];C.start<=y.start+y.count+1?y.count=Math.max(y.count,C.start+C.count-y.start):(++g,x[g]=C)}x.length=g+1;for(let d=0,y=x.length;d<y;d++){let C=x[d];i.bufferSubData(h,C.start*p.BYTES_PER_ELEMENT,p,C.start,C.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(i.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let p=t.get(o);(!p||p.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,c),h.version=o.version}}return{get:s,remove:r,update:a}}var w1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,E1=`#ifdef USE_ALPHAHASH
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
#endif`,T1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,A1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,P1=`#ifdef USE_AOMAP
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
#endif`,I1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,D1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,U1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,O1=`#ifdef USE_IRIDESCENCE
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
#endif`,B1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,V1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,X1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Y1=`#define PI 3.141592653589793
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
} // validated`,Z1=`vec3 transformedNormal = objectNormal;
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
#endif`,J1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q1="gl_FragColor = linearToOutputTexel( gl_FragColor );",tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
#endif`,nx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,ax=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,lx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hx=`#ifdef USE_GRADIENTMAP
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
}`,ux=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,dx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,px=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,mx=`#ifdef USE_ENVMAP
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
#endif`,gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yx=`PhysicalMaterial material;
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
#endif`,bx=`uniform sampler2D dfgLUT;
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
}`,Mx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,wx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ex=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Tx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ix=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Dx=`#if defined( USE_POINTS_UV )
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
#endif`,Nx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ux=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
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
#endif`,Bx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kx=`#ifdef USE_MORPHTARGETS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Vx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qx=`#ifdef USE_NORMALMAP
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
#endif`,Yx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$x=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,jx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Qx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,t_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,e_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,n_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,i_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,s_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,r_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,a_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,o_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,l_=`float getShadowMask() {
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
}`,c_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,h_=`#ifdef USE_SKINNING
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
#endif`,u_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,f_=`#ifdef USE_SKINNING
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
#endif`,d_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,p_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,m_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,g_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,x_=`#ifdef USE_TRANSMISSION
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
#endif`,__=`#ifdef USE_TRANSMISSION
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
#endif`,v_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,b_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,M_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,S_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,w_=`uniform sampler2D t2D;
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T_=`uniform float backgroundBlurriness;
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
}`,A_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,R_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C_=`#include <common>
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
}`,P_=`#if DEPTH_PACKING == 3200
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
}`,I_=`#define DISTANCE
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
}`,L_=`#define DISTANCE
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
}`,D_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,U_=`uniform float scale;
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
}`,F_=`uniform vec3 diffuse;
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
}`,O_=`#include <common>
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
}`,B_=`uniform vec3 diffuse;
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
}`,k_=`#define LAMBERT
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
}`,z_=`#define LAMBERT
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
}`,H_=`#define MATCAP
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
}`,G_=`#define MATCAP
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
}`,V_=`#define NORMAL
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
}`,W_=`#define NORMAL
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
}`,X_=`#define PHONG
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
}`,q_=`#define PHONG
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
}`,Y_=`#define STANDARD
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
}`,Z_=`#define STANDARD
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
}`,J_=`#define TOON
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
}`,$_=`#define TOON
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
}`,K_=`uniform float size;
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
}`,j_=`uniform vec3 diffuse;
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
}`,Q_=`#include <common>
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
}`,tv=`uniform vec3 color;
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
}`,ev=`uniform float rotation;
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
}`,nv=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:w1,alphahash_pars_fragment:E1,alphamap_fragment:T1,alphamap_pars_fragment:A1,alphatest_fragment:R1,alphatest_pars_fragment:C1,aomap_fragment:P1,aomap_pars_fragment:I1,batching_pars_vertex:L1,batching_vertex:D1,begin_vertex:N1,beginnormal_vertex:U1,bsdfs:F1,iridescence_fragment:O1,bumpmap_pars_fragment:B1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:z1,clipping_planes_pars_vertex:H1,clipping_planes_vertex:G1,color_fragment:V1,color_pars_fragment:W1,color_pars_vertex:X1,color_vertex:q1,common:Y1,defaultnormal_vertex:Z1,displacementmap_pars_vertex:J1,displacementmap_vertex:$1,emissivemap_fragment:K1,emissivemap_pars_fragment:j1,colorspace_fragment:Q1,colorspace_pars_fragment:tx,envmap_fragment:ex,envmap_common_pars_fragment:nx,envmap_pars_fragment:ix,envmap_pars_vertex:sx,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:ax,fog_pars_vertex:ox,fog_fragment:lx,fog_pars_fragment:cx,gradientmap_pars_fragment:hx,lightmap_pars_fragment:ux,lights_lambert_fragment:fx,lights_lambert_pars_fragment:dx,lights_pars_begin:px,lights_toon_fragment:gx,lights_toon_pars_fragment:xx,lights_phong_fragment:_x,lights_phong_pars_fragment:vx,lights_physical_fragment:yx,lights_physical_pars_fragment:bx,lights_fragment_begin:Mx,lights_fragment_maps:Sx,lights_fragment_end:wx,lightprobes_pars_fragment:Ex,logdepthbuf_fragment:Tx,logdepthbuf_pars_fragment:Ax,logdepthbuf_pars_vertex:Rx,logdepthbuf_vertex:Cx,map_fragment:Px,map_pars_fragment:Ix,map_particle_fragment:Lx,map_particle_pars_fragment:Dx,metalnessmap_fragment:Nx,metalnessmap_pars_fragment:Ux,morphinstance_vertex:Fx,morphcolor_vertex:Ox,morphnormal_vertex:Bx,morphtarget_pars_vertex:kx,morphtarget_vertex:zx,normal_fragment_begin:Hx,normal_fragment_maps:Gx,normal_pars_fragment:Vx,normal_pars_vertex:Wx,normal_vertex:Xx,normalmap_pars_fragment:qx,clearcoat_normal_fragment_begin:Yx,clearcoat_normal_fragment_maps:Zx,clearcoat_pars_fragment:Jx,iridescence_pars_fragment:$x,opaque_fragment:Kx,packing:jx,premultiplied_alpha_fragment:Qx,project_vertex:t_,dithering_fragment:e_,dithering_pars_fragment:n_,roughnessmap_fragment:i_,roughnessmap_pars_fragment:s_,shadowmap_pars_fragment:r_,shadowmap_pars_vertex:a_,shadowmap_vertex:o_,shadowmask_pars_fragment:l_,skinbase_vertex:c_,skinning_pars_vertex:h_,skinning_vertex:u_,skinnormal_vertex:f_,specularmap_fragment:d_,specularmap_pars_fragment:p_,tonemapping_fragment:m_,tonemapping_pars_fragment:g_,transmission_fragment:x_,transmission_pars_fragment:__,uv_pars_fragment:v_,uv_pars_vertex:y_,uv_vertex:b_,worldpos_vertex:M_,background_vert:S_,background_frag:w_,backgroundCube_vert:E_,backgroundCube_frag:T_,cube_vert:A_,cube_frag:R_,depth_vert:C_,depth_frag:P_,distance_vert:I_,distance_frag:L_,equirect_vert:D_,equirect_frag:N_,linedashed_vert:U_,linedashed_frag:F_,meshbasic_vert:O_,meshbasic_frag:B_,meshlambert_vert:k_,meshlambert_frag:z_,meshmatcap_vert:H_,meshmatcap_frag:G_,meshnormal_vert:V_,meshnormal_frag:W_,meshphong_vert:X_,meshphong_frag:q_,meshphysical_vert:Y_,meshphysical_frag:Z_,meshtoon_vert:J_,meshtoon_frag:$_,points_vert:K_,points_frag:j_,shadow_vert:Q_,shadow_frag:tv,sprite_vert:ev,sprite_frag:nv},he={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},ms={basic:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:ai([he.common,he.specularmap,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.fog,he.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:ai([he.common,he.envmap,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.roughnessmap,he.metalnessmap,he.fog,he.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:ai([he.common,he.aomap,he.lightmap,he.emissivemap,he.bumpmap,he.normalmap,he.displacementmap,he.gradientmap,he.fog,he.lights,{emissive:{value:new ke(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,he.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:ai([he.points,he.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:ai([he.common,he.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:ai([he.common,he.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:ai([he.common,he.bumpmap,he.normalmap,he.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:ai([he.sprite,he.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:ai([he.common,he.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:ai([he.lights,he.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};ms.physical={uniforms:ai([ms.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var Wh={r:0,b:0,g:0},iv=new un,f0=new ze;f0.set(-1,0,0,0,1,0,0,0,1);function sv(i,t,e,n,s,r){let a=new ke(0),o=s===!0?0:1,c,h,p=null,x=0,g=null;function d(E){let N=E.isScene===!0?E.background:null;if(N&&N.isTexture){let I=E.backgroundBlurriness>0;N=t.get(N,I)}return N}function y(E){let N=!1,I=d(E);I===null?v(a,o):I&&I.isColor&&(v(I,1),N=!0);let X=i.xr.getEnvironmentBlendMode();X==="additive"?e.buffers.color.setClear(0,0,0,1,r):X==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||N)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function C(E,N){let I=d(N);I&&I.isCubeTexture?(h===void 0&&(h=new sn(new Fi(1,1,1),new fs({name:"BackgroundCubeMaterial",uniforms:kr(ms.backgroundCube.uniforms),vertexShader:ms.backgroundCube.vertexShader,fragmentShader:ms.backgroundCube.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(X,B,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=I,h.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(N.backgroundRotation)).transpose(),I.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(f0),h.material.toneMapped=rn.getTransfer(I.colorSpace)!==pn,(p!==I||x!==I.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,p=I,x=I.version,g=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new sn(new Ns(2,2),new fs({name:"BackgroundMaterial",uniforms:kr(ms.background.uniforms),vertexShader:ms.background.vertexShader,fragmentShader:ms.background.fragmentShader,side:or,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,c.material.toneMapped=rn.getTransfer(I.colorSpace)!==pn,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(p!==I||x!==I.version||g!==i.toneMapping)&&(c.material.needsUpdate=!0,p=I,x=I.version,g=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null))}function v(E,N){E.getRGB(Wh,nd(i)),e.buffers.color.setClear(Wh.r,Wh.g,Wh.b,N,r)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,N=1){a.set(E),o=N,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,v(a,o)},render:y,addToRenderList:C,dispose:_}}function rv(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=g(null),r=s,a=!1;function o(it,u,xt,R,U){let Z=!1,q=x(it,R,xt,u);r!==q&&(r=q,h(r.object)),Z=d(it,R,xt,U),Z&&y(it,R,xt,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,I(it,u,xt,R),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function h(it){return i.bindVertexArray(it)}function p(it){return i.deleteVertexArray(it)}function x(it,u,xt,R){let U=R.wireframe===!0,Z=n[u.id];Z===void 0&&(Z={},n[u.id]=Z);let q=it.isInstancedMesh===!0?it.id:0,Bt=Z[q];Bt===void 0&&(Bt={},Z[q]=Bt);let yt=Bt[xt.id];yt===void 0&&(yt={},Bt[xt.id]=yt);let St=yt[U];return St===void 0&&(St=g(c()),yt[U]=St),St}function g(it){let u=[],xt=[],R=[];for(let U=0;U<e;U++)u[U]=0,xt[U]=0,R[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:u,enabledAttributes:xt,attributeDivisors:R,object:it,attributes:{},index:null}}function d(it,u,xt,R){let U=r.attributes,Z=u.attributes,q=0,Bt=xt.getAttributes();for(let yt in Bt)if(Bt[yt].location>=0){let Rt=U[yt],me=Z[yt];if(me===void 0&&(yt==="instanceMatrix"&&it.instanceMatrix&&(me=it.instanceMatrix),yt==="instanceColor"&&it.instanceColor&&(me=it.instanceColor)),Rt===void 0||Rt.attribute!==me||me&&Rt.data!==me.data)return!0;q++}return r.attributesNum!==q||r.index!==R}function y(it,u,xt,R){let U={},Z=u.attributes,q=0,Bt=xt.getAttributes();for(let yt in Bt)if(Bt[yt].location>=0){let Rt=Z[yt];Rt===void 0&&(yt==="instanceMatrix"&&it.instanceMatrix&&(Rt=it.instanceMatrix),yt==="instanceColor"&&it.instanceColor&&(Rt=it.instanceColor));let me={};me.attribute=Rt,Rt&&Rt.data&&(me.data=Rt.data),U[yt]=me,q++}r.attributes=U,r.attributesNum=q,r.index=R}function C(){let it=r.newAttributes;for(let u=0,xt=it.length;u<xt;u++)it[u]=0}function v(it){_(it,0)}function _(it,u){let xt=r.newAttributes,R=r.enabledAttributes,U=r.attributeDivisors;xt[it]=1,R[it]===0&&(i.enableVertexAttribArray(it),R[it]=1),U[it]!==u&&(i.vertexAttribDivisor(it,u),U[it]=u)}function E(){let it=r.newAttributes,u=r.enabledAttributes;for(let xt=0,R=u.length;xt<R;xt++)u[xt]!==it[xt]&&(i.disableVertexAttribArray(xt),u[xt]=0)}function N(it,u,xt,R,U,Z,q){q===!0?i.vertexAttribIPointer(it,u,xt,U,Z):i.vertexAttribPointer(it,u,xt,R,U,Z)}function I(it,u,xt,R){C();let U=R.attributes,Z=xt.getAttributes(),q=u.defaultAttributeValues;for(let Bt in Z){let yt=Z[Bt];if(yt.location>=0){let St=U[Bt];if(St===void 0&&(Bt==="instanceMatrix"&&it.instanceMatrix&&(St=it.instanceMatrix),Bt==="instanceColor"&&it.instanceColor&&(St=it.instanceColor)),St!==void 0){let Rt=St.normalized,me=St.itemSize,Ce=t.get(St);if(Ce===void 0)continue;let Tt=Ce.buffer,re=Ce.type,ge=Ce.bytesPerElement,Ie=re===i.INT||re===i.UNSIGNED_INT||St.gpuType===ah;if(St.isInterleavedBufferAttribute){let oe=St.data,fe=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,xn=St.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Pe=0;Pe<yt.locationSize;Pe++)_(yt.location+Pe,oe.meshPerAttribute);it.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Pe=0;Pe<yt.locationSize;Pe++)v(yt.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let Pe=0;Pe<yt.locationSize;Pe++)N(yt.location+Pe,me/yt.locationSize,re,Rt,fe*ge,(xn+me/yt.locationSize*Pe)*ge,Ie)}else{if(St.isInstancedBufferAttribute){for(let oe=0;oe<yt.locationSize;oe++)_(yt.location+oe,St.meshPerAttribute);it.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let oe=0;oe<yt.locationSize;oe++)v(yt.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Tt);for(let oe=0;oe<yt.locationSize;oe++)N(yt.location+oe,me/yt.locationSize,re,Rt,me*ge,me/yt.locationSize*oe*ge,Ie)}}else if(q!==void 0){let Rt=q[Bt];if(Rt!==void 0)switch(Rt.length){case 2:i.vertexAttrib2fv(yt.location,Rt);break;case 3:i.vertexAttrib3fv(yt.location,Rt);break;case 4:i.vertexAttrib4fv(yt.location,Rt);break;default:i.vertexAttrib1fv(yt.location,Rt)}}}}E()}function X(){rt();for(let it in n){let u=n[it];for(let xt in u){let R=u[xt];for(let U in R){let Z=R[U];for(let q in Z)p(Z[q].object),delete Z[q];delete R[U]}}delete n[it]}}function B(it){if(n[it.id]===void 0)return;let u=n[it.id];for(let xt in u){let R=u[xt];for(let U in R){let Z=R[U];for(let q in Z)p(Z[q].object),delete Z[q];delete R[U]}}delete n[it.id]}function M(it){for(let u in n){let xt=n[u];for(let R in xt){let U=xt[R];if(U[it.id]===void 0)continue;let Z=U[it.id];for(let q in Z)p(Z[q].object),delete Z[q];delete U[it.id]}}}function L(it){for(let u in n){let xt=n[u],R=it.isInstancedMesh===!0?it.id:0,U=xt[R];if(U!==void 0){for(let Z in U){let q=U[Z];for(let Bt in q)p(q[Bt].object),delete q[Bt];delete U[Z]}delete xt[R],Object.keys(xt).length===0&&delete n[u]}}}function rt(){J(),a=!0,r!==s&&(r=s,h(r.object))}function J(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:rt,resetDefaultState:J,dispose:X,releaseStatesOfGeometry:B,releaseStatesOfObject:L,releaseStatesOfProgram:M,initAttributes:C,enableAttribute:v,disableUnusedAttributes:E}}function av(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,p){p!==0&&(i.drawArraysInstanced(n,c,h,p),e.update(h,n,p))}function o(c,h,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,p);let g=0;for(let d=0;d<p;d++)g+=h[d];e.update(g,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ov(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let M=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(M){return!(M!==$i&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){let L=M===Ji&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(M!==yi&&M!==Oi&&!L&&n.convert(M)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(M){if(M==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",p=c(h);p!==h&&(Ue("WebGLRenderer:",h,"not supported, using",p,"instead."),h=p);let x=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),g=e.logarithmicDepthBuffer===!0&&x===!1;e.reversedDepthBuffer===!0&&x===!1&&Ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&x===!0&&Ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),C=i.getParameter(i.MAX_TEXTURE_SIZE),v=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),I=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),X=i.getParameter(i.MAX_SAMPLES),B=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:g,reversedDepthBuffer:x,maxTextures:d,maxVertexTextures:y,maxTextureSize:C,maxCubemapSize:v,maxAttributes:_,maxVertexUniforms:E,maxVaryings:N,maxFragmentUniforms:I,maxSamples:X,samples:B}}function lv(i){let t=this,e=null,n=0,s=!1,r=!1,a=new _i,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(x,g){let d=x.length!==0||g||n!==0||s;return s=g,n=x.length,d},this.beginShadows=function(){r=!0,p(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(x,g){e=p(x,g,0)},this.setState=function(x,g,d){let y=x.clippingPlanes,C=x.clipIntersection,v=x.clipShadows,_=i.get(x);if(!s||y===null||y.length===0||r&&!v)r?p(null):h();else{let E=r?0:n,N=E*4,I=_.clippingState||null;c.value=I,I=p(y,g,N,d);for(let X=0;X!==N;++X)I[X]=e[X];_.clippingState=I,this.numIntersection=C?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function p(x,g,d,y){let C=x!==null?x.length:0,v=null;if(C!==0){if(v=c.value,y!==!0||v===null){let _=d+C*4,E=g.matrixWorldInverse;o.getNormalMatrix(E),(v===null||v.length<_)&&(v=new Float32Array(_));for(let N=0,I=d;N!==C;++N,I+=4)a.copy(x[N]).applyMatrix4(E,o),a.normal.toArray(v,I),v[I+3]=a.constant}c.value=v,c.needsUpdate=!0}return t.numPlanes=C,t.numIntersection=0,v}}var xl=class extends di{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ko(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Fi(5,5,5),r=new fs({name:"CubemapFromEquirect",uniforms:kr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ii,blending:Ur});r.uniforms.tEquirect.value=e;let a=new sn(s,r),o=e.minFilter;return e.minFilter===Fs&&(e.minFilter=ui),new Ua(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Wm=256,cv=3,hv=20,d0=256,p0=16,uv=3,fv=new nt,dv=new ke,Ga=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ua(1,10,null),this._boxMesh=new sn(new Fi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=fv}=r,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),p=this._getSourceTarget(!0);e>0&&(p.texture.mipmapsAutoUpdate=!1);let x=c.autoClear,g=c.autoClearColor,d=c.autoClearDepth,y=c.autoClearStencil,C=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,C===null&&(t.background=c.getClearColor(dv));let v=new Ua(n,s,p);return v.position.copy(o),v.update(c,t),c.autoClear=x,c.autoClearColor=g,c.autoClearDepth=d,c.autoClearStencil=y,t.background=C,e>0&&(p.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Wm,Lm(t))}_fromTexture(t,e){t.mapping===Or||t.mapping===Ba?this._setSize(t.image.length===0?Wm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Xm(t,!1,!1),n=Math.log2(t)-cv;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Or||t.mapping===Ba?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ym()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qm()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pv(),this._integrationMaterial=mv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/p0);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-uv)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let c=o>0?Math.log2(e)+.5*Math.log2(6/(d0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Xm(i,t,e){return new xl(i,{minFilter:Fs,generateMipmaps:t,type:Ji,colorSpace:Ao,depthBuffer:e})}function _l(i,t,e){return new fs({name:i,uniforms:t,vertexShader:Je.cube_vert,fragmentShader:e,side:ii,blending:Ur,depthTest:!1,depthWrite:!1})}function pv(){return _l("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${d0}u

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
	`)}function mv(){return _l("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p0}},`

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
	`)}function gv(){return _l("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function qm(){return _l("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ym(){return _l("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xv(i){let t=new WeakMap,e=new WeakMap,n=null;function s(g,d=!1){return g==null?null:d?a(g):r(g)}function r(g){if(g&&g.isTexture){let d=g.mapping;if(d===ka||d===sh)if(t.has(g)){let y=t.get(g).texture;return o(y,g.mapping)}else{let y=g.image;if(y&&y.height>0){let C=new xl(y.height);return C.fromEquirectangularTexture(i,g),t.set(g,C),g.addEventListener("dispose",h),o(C.texture,g.mapping)}else return null}}return g}function a(g){if(g&&g.isTexture&&g.isPMREMTexture!==!0){let d=g.mapping,y=d===ka||d===sh,C=d===Or||d===Ba;if(y||C){let v=e.get(g),_=v!==void 0?v.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==_)return n===null&&(n=new Ga(i)),v=y?n.fromEquirectangular(g,v):n.fromCubemap(g,v),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),v.texture;if(v!==void 0)return v.texture;{let E=g.image;return y&&E&&E.height>0||C&&E&&c(E)?(n===null&&(n=new Ga(i)),v=y?n.fromEquirectangular(g):n.fromCubemap(g),v.texture.pmremVersion=g.pmremVersion,e.set(g,v),g.addEventListener("dispose",p),v.texture):null}}}return g}function o(g,d){return d===ka?g.mapping=Or:d===sh&&(g.mapping=Ba),g}function c(g){let d=0,y=6;for(let C=0;C<y;C++)g[C]!==void 0&&d++;return d===y}function h(g){let d=g.target;d.removeEventListener("dispose",h);let y=t.get(d);y!==void 0&&(t.delete(d),y.dispose())}function p(g){let d=g.target;d.removeEventListener("dispose",p);let y=e.get(d);y!==void 0&&(e.delete(d),y.dispose())}function x(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:x}}function _v(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&So("WebGLRenderer: "+n+" extension not supported."),s}}}function vv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){c(y.target)}function c(y){y.index!==null&&t.remove(y.index);for(let v in y.attributes)t.remove(y.attributes[v]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let C=r.get(y);C&&(t.remove(C),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,e.memory.geometries--}function h(y,C){return s[C.id]!==void 0||(C.addEventListener("dispose",o),s[C.id]=new WeakRef(C),a.register(C,C.id,C),e.memory.geometries++),C}function p(y){let C=y.attributes;for(let v in C)t.update(C[v],i.ARRAY_BUFFER)}function x(y){let C=y.index,v=y.attributes.position,_=0;if(v===void 0)return;let E=C!==null?C.array.length:v.array.length/3-1,N=v.count>=65535?No:Do,I=new N(Math.ceil(E/3)*6,1),X=I.array;if(C!==null){let M=C.array;_=C.version;for(let L=0,rt=0;L<E;L+=3){let J=M[L+0],it=M[L+1],u=M[L+2];X[rt++]=J,X[rt++]=it,X[rt++]=it,X[rt++]=u,X[rt++]=u,X[rt++]=J}}else{_=v.version;for(let M=0,L=0;M<E;M+=3){let rt=M+0,J=M+1,it=M+2;X[L++]=rt,X[L++]=J,X[L++]=J,X[L++]=it,X[L++]=it,X[L++]=rt}}I.version=_;let B=r.get(y);B&&t.remove(B),r.set(y,I)}function g(y){let C=r.get(y);if(C){let v=y.index;v!==null&&C.version<v.version&&x(y)}else x(y);return r.get(y)}function d(){for(let y in s){let C=s[y].deref();C!==void 0&&c(C)}}return{get:h,update:p,getWireframeAttribute:g,dispose:d}}function yv(i,t,e){let n;function s(x){n=x}let r,a;function o(x){r=x.type,a=x.bytesPerElement}function c(x,g){i.drawElements(n,g,r,x*a),e.update(g,n,1)}function h(x,g,d){d!==0&&(i.drawElementsInstanced(n,g,r,x*a,d),e.update(g,n,d))}function p(x,g,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,g,0,r,x,0,d);let C=0;for(let v=0;v<d;v++)C+=g[v];e.update(C,n,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=h,this.renderMultiDraw=p}function bv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ne("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Mv(i,t,e){let n=new WeakMap,s=new yn;function r(a,o,c){let h=a.morphTargetInfluences,p=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,x=p!==void 0?p.length:0,g=n.get(o);if(g===void 0||g.count!==x){let rt=function(){M.dispose(),n.delete(o),o.removeEventListener("dispose",rt)};g!==void 0&&g.texture.dispose();let d=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,C=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],N=0;d===!0&&(N=1),y===!0&&(N=2),C===!0&&(N=3);let I=o.attributes.position.count*N,X=1;I>t.maxTextureSize&&(X=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let B=new Float32Array(I*X*4*x),M=new Io(B,I,X,x);M.type=Oi,M.needsUpdate=!0;let L=N*4;for(let J=0;J<x;J++){let it=v[J],u=_[J],xt=E[J],R=I*X*4*J;for(let U=0;U<it.count;U++){let Z=U*L;d===!0&&(s.fromBufferAttribute(it,U),B[R+Z+0]=s.x,B[R+Z+1]=s.y,B[R+Z+2]=s.z,B[R+Z+3]=0),y===!0&&(s.fromBufferAttribute(u,U),B[R+Z+4]=s.x,B[R+Z+5]=s.y,B[R+Z+6]=s.z,B[R+Z+7]=0),C===!0&&(s.fromBufferAttribute(xt,U),B[R+Z+8]=s.x,B[R+Z+9]=s.y,B[R+Z+10]=s.z,B[R+Z+11]=xt.itemSize===4?s.w:1)}}g={count:x,texture:M,size:new Ht(I,X)},n.set(o,g),o.addEventListener("dispose",rt)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let C=0;C<h.length;C++)d+=h[C];let y=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",y),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",g.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:r}}function Sv(i,t,e,n,s){let r=new WeakMap;function a(h){let p=s.render.frame,x=h.geometry,g=t.get(h,x);if(r.get(g)!==p&&(t.update(g),r.set(g,p)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),r.get(h)!==p&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,p))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==p&&(d.update(),r.set(d,p))}return g}function o(){r=new WeakMap}function c(h){let p=h.target;p.removeEventListener("dispose",c),n.releaseStatesOfObject(p),e.remove(p.instanceMatrix),p.instanceColor!==null&&e.remove(p.instanceColor)}return{update:a,dispose:o}}var wv={[Of]:"LINEAR_TONE_MAPPING",[Bf]:"REINHARD_TONE_MAPPING",[kf]:"CINEON_TONE_MAPPING",[al]:"ACES_FILMIC_TONE_MAPPING",[Hf]:"AGX_TONE_MAPPING",[Gf]:"NEUTRAL_TONE_MAPPING",[zf]:"CUSTOM_TONE_MAPPING"};function Ev(i,t,e,n,s,r){let a=new di(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,c=null,h=null,p=new Un;p.setAttribute("position",new on([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute("uv",new on([0,2,0,0,2,0],2));let x=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new sn(p,x),d=new sl(-1,1,1,-1,0,1),y=null,C=null,v=!1,_,E=null,N=[],I=!1;this.setSize=function(X,B){a.setSize(X,B),o!==null&&o.setSize(X,B),c!==null&&c.setSize(X,B);for(let M=0;M<N.length;M++){let L=N[M];L.setSize&&L.setSize(X,B)}},this.setEffects=function(X){N=X,I=N.length>0&&N[0].isRenderPass===!0;let B=a.width,M=a.height;N.length>0&&o===null&&(o=new di(B,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}),c=new di(B,M,{type:Ji,depthBuffer:!1,stencilBuffer:!1}));let L=s===!0&&N.some(rt=>rt.needsDepthTexture===!0);L!==(a.depthTexture!==null)&&(L===!0&&h===null&&(h=new Ds(B,M),r===!0&&(h.format=Os,h.type=Br)),a.dispose(),a.depthTexture=L?h:null,a.resolveDepthBuffer=L,a.storeMultisampledDepthBuffer=L);for(let rt=0;rt<N.length;rt++){let J=N[rt];J.setSize&&J.setSize(B,M),L&&J.needsDepthTexture===!0&&J.setDepthTexture&&J.setDepthTexture(h)}},this.begin=function(X,B){if(v||X.toneMapping===ds&&N.length===0)return!1;if(E=B,B!==null){let M=B.width,L=B.height;(a.width!==M||a.height!==L)&&this.setSize(M,L)}return I===!1&&X.setRenderTarget(a),_=X.toneMapping,X.toneMapping=ds,!0},this.hasRenderPass=function(){return I},this.end=function(X,B){X.toneMapping=_,v=!0;let M=a,L=o;for(let rt=0;rt<N.length;rt++){let J=N[rt];J.enabled!==!1&&(J.render(X,L,M,B),J.needsSwap!==!1&&(M=L,L=L===o?c:o))}if(y!==X.outputColorSpace||C!==X.toneMapping){y=X.outputColorSpace,C=X.toneMapping,x.defines={},rn.getTransfer(y)===pn&&(x.defines.SRGB_TRANSFER="");let rt=wv[C];rt&&(x.defines[rt]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=M.texture,X.setRenderTarget(E),X.render(g,d),E=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),p.dispose(),x.dispose()}}var m0=new fi,g0=new Ds(1,1),x0=new zo(1),_0=new Io,v0=new Uc,y0=new ko,Zm=[],Jm=[],$m=new Float32Array(16),Km=new Float32Array(9),jm=new Float32Array(4);function Va(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Zm[s];if(r===void 0&&(r=new Float32Array(s),Zm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function zn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yh(i,t){let e=Jm[t];e===void 0&&(e=new Int32Array(t),Jm[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Tv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),zn(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),zn(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),zn(e,t)}}function Pv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;jm.set(n),i.uniformMatrix2fv(this.addr,!1,jm),zn(e,n)}}function Iv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;Km.set(n),i.uniformMatrix3fv(this.addr,!1,Km),zn(e,n)}}function Lv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),zn(e,t)}else{if(kn(e,n))return;$m.set(n),i.uniformMatrix4fv(this.addr,!1,$m),zn(e,n)}}function Dv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Nv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),zn(e,t)}}function Uv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),zn(e,t)}}function Fv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),zn(e,t)}}function Ov(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),zn(e,t)}}function kv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),zn(e,t)}}function zv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),zn(e,t)}}function Zh(i){return i.version===0&&(i.compareFunction=jf,i.needsUpdate=!0),i}function Hv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Zh(g0):r=m0,e.setTexture2D(t||r,s)}function Gv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||v0,s)}function Vv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Zh(x0):r=y0,e.setTextureCube(t||r,s)}function Wv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||_0,s)}function Xv(i){switch(i){case 5126:return Tv;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Pv;case 35675:return Iv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return kv;case 36296:return zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(i,t){i.uniform1fv(this.addr,t)}function Yv(i,t){let e=Va(t,this.size,2);i.uniform2fv(this.addr,e)}function Zv(i,t){let e=Va(t,this.size,3);i.uniform3fv(this.addr,e)}function Jv(i,t){let e=Va(t,this.size,4);i.uniform4fv(this.addr,e)}function $v(i,t){let e=Va(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Kv(i,t){let e=Va(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jv(i,t){let e=Va(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qv(i,t){i.uniform1iv(this.addr,t)}function ty(i,t){i.uniform2iv(this.addr,t)}function ey(i,t){i.uniform3iv(this.addr,t)}function ny(i,t){i.uniform4iv(this.addr,t)}function iy(i,t){i.uniform1uiv(this.addr,t)}function sy(i,t){i.uniform2uiv(this.addr,t)}function ry(i,t){i.uniform3uiv(this.addr,t)}function ay(i,t){i.uniform4uiv(this.addr,t)}function oy(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Zh(g0):a=m0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function ly(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||v0,r[a])}function cy(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Zh(x0):a=y0;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hy(i,t,e){let n=this.cache,s=t.length,r=Yh(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),zn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_0,r[a])}function uy(i){switch(i){case 5126:return qv;case 35664:return Yv;case 35665:return Zv;case 35666:return Jv;case 35674:return $v;case 35675:return Kv;case 35676:return jv;case 5124:case 35670:return Qv;case 35667:case 35671:return ty;case 35668:case 35672:return ey;case 35669:case 35673:return ny;case 5125:return iy;case 36294:return sy;case 36295:return ry;case 36296:return ay;case 35678:case 36198:case 36298:case 36306:case 35682:return oy;case 35679:case 36299:case 36307:return ly;case 35680:case 36300:case 36308:case 36293:return cy;case 36289:case 36303:case 36311:case 36292:return hy}}var ld=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}},cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=uy(e.type)}},hd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},ad=/(\w+)(\])?(\[|\.)?/g;function Qm(i,t){i.seq.push(t),i.map[t.id]=t}function fy(i,t,e){let n=i.name,s=n.length;for(ad.lastIndex=0;;){let r=ad.exec(n),a=ad.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Qm(e,h===void 0?new ld(o,i,t):new cd(o,i,t));break}else{let x=e.map[o];x===void 0&&(x=new hd(o),Qm(e,x)),e=x}}}var Ha=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),c=t.getUniformLocation(e,o.name);fy(o,c,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function t0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dy=37297,py=0;function my(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var e0=new ze;function gy(i){rn._getMatrix(e0,rn.workingColorSpace,i);let t=`mat3( ${e0.elements.map(e=>e.toFixed(4))} )`;switch(rn.getTransfer(i)){case Ro:return[t,"LinearTransferOETF"];case pn:return[t,"sRGBTransferOETF"];default:return Ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function n0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+my(i.getShaderSource(t),o)}else return r}function xy(i,t){let e=gy(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var _y={[Of]:"Linear",[Bf]:"Reinhard",[kf]:"Cineon",[al]:"ACESFilmic",[Hf]:"AgX",[Gf]:"Neutral",[zf]:"Custom"};function vy(i,t){let e=_y[t];return e===void 0?(Ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xh=new nt;function yy(){rn.getLuminanceCoefficients(Xh);let i=Xh.x.toFixed(4),t=Xh.y.toFixed(4),e=Xh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function by(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gl).join(`
`)}function My(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Sy(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function gl(i){return i!==""}function i0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function s0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wy=/^[ \t]*#include +<([\w\d./]+)>/gm;function ud(i){return i.replace(wy,Ey)}function Ey(i,t){let e=Je[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ud(e)}var Ty=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(i){return i.replace(Ty,Ay)}function Ay(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function a0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Ry={[Nr]:"SHADOWMAP_TYPE_PCF",[Fa]:"SHADOWMAP_TYPE_VSM"};function Cy(i){return Ry[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Py={[Ba]:"ENVMAP_MODE_REFRACTION"};function Iy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Py[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ly={[ih]:"ENVMAP_BLENDING_MULTIPLY",[xm]:"ENVMAP_BLENDING_MIX",[_m]:"ENVMAP_BLENDING_ADD"};function Dy(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Ly[i.combine]||"ENVMAP_BLENDING_NONE"}function Ny(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Cy(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",p=Iy(e),x=Dy(e),g=by(e),d=My(r),y=s.createProgram(),C,v,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(C=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gl).join(`
`),C.length>0&&(C+=`
`),v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(gl).join(`
`),v.length>0&&(v+=`
`)):(C=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+p:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gl).join(`
`),v=[a0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+p:"",e.envMap?"#define "+x:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ds?"#define TONE_MAPPING":"",e.toneMapping!==ds?Je.tonemapping_pars_fragment:"",e.toneMapping!==ds?vy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,xy("linearToOutputTexel",e.outputColorSpace),yy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(gl).join(`
`)),a=ud(a),a=i0(a,e),a=s0(a,e),o=ud(o),o=i0(o,e),o=s0(o,e),a=r0(a),o=r0(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,C=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+C,v=["#define varying in",e.glslVersion===td?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===td?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);let E=_+C+a,N=_+v+o,I=t0(s,s.VERTEX_SHADER,E),X=t0(s,s.FRAGMENT_SHADER,N);s.attachShader(y,I),s.attachShader(y,X),e.index0AttributeName!==void 0?s.bindAttribLocation(y,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function B(J){if(i.debug.checkShaderErrors){let it=s.getProgramInfoLog(y)||"",u=s.getShaderInfoLog(I)||"",xt=s.getShaderInfoLog(X)||"",R=it.trim(),U=u.trim(),Z=xt.trim(),q=!0,Bt=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,I,X);else{let yt=n0(s,I,"vertex"),St=n0(s,X,"fragment");Ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+J.name+`
Material Type: `+J.type+`

Program Info Log: `+R+`
`+yt+`
`+St)}else R!==""?Ue("WebGLProgram: Program Info Log:",R):(U===""||Z==="")&&(Bt=!1);Bt&&(J.diagnostics={runnable:q,programLog:R,vertexShader:{log:U,prefix:C},fragmentShader:{log:Z,prefix:v}})}s.deleteShader(I),s.deleteShader(X),M=new Ha(s,y),L=Sy(s,y)}let M;this.getUniforms=function(){return M===void 0&&B(this),M};let L;this.getAttributes=function(){return L===void 0&&B(this),L};let rt=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return rt===!1&&(rt=s.getProgramParameter(y,dy)),rt},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=py++,this.cacheKey=t,this.usedTimes=1,this.program=y,this.vertexShader=I,this.fragmentShader=X,this}var Uy=0,fd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dd(t),e.set(t,n)),n}},dd=class{constructor(t){this.id=Uy++,this.code=t,this.usedTimes=0}};function Fy(i){return i===lr||i===fl||i===dl}function Oy(i,t,e,n,s,r){let a=new wa,o=new fd,c=new Set,h=[],p=new Map,x=n.logarithmicDepthBuffer,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(M){return c.add(M),M===0?"uv":`uv${M}`}function y(M,L,rt,J,it,u){let xt=J.fog,R=it.geometry,U=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?J.environment:null,Z=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,q=t.get(M.envMap||U,Z),Bt=g[M.type],yt=n.precision;M.precision!==null&&(yt=n.getMaxPrecision(M.precision),yt!==M.precision&&Ue("WebGLProgram.getParameters:",M.precision,"not supported, using",yt,"instead."));let St=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,Rt=St!==void 0?St.length:0,me=0;R.morphAttributes.position!==void 0&&(me=1),R.morphAttributes.normal!==void 0&&(me=2),R.morphAttributes.color!==void 0&&(me=3);let Ce,Tt,re,ge;if(Bt){let At=ms[Bt];Ce=At.vertexShader,Tt=At.fragmentShader}else{Ce=M.vertexShader,Tt=M.fragmentShader;let At=o.getVertexShaderStage(M),Se=o.getFragmentShaderStage(M);o.update(M,At,Se),re=At.id,ge=Se.id}let Ie=i.getRenderTarget(),oe=i.state.buffers.depth.getReversed(),fe=it.isInstancedMesh===!0,xn=it.isBatchedMesh===!0,Pe=!!M.map,Ve=!!M.matcap,qe=!!q,Pt=qe&&q.isPMREMTexture===!0,Vt=!!M.aoMap,Zt=!!M.lightMap,ie=!!M.bumpMap&&M.wireframe===!1,ee=!!M.normalMap,Oe=!!M.displacementMap,ve=!!M.emissiveMap,We=!!M.metalnessMap,Ke=!!M.roughnessMap,je=M.anisotropy>0,et=M.clearcoat>0,Tn=M.diffuseRoughness>0,Te=M.dispersion>0,Fe=M.retroreflectivity>0,qt=M.iridescence>0,He=M.sheen>0,Ae=M.transmission>0,De=je&&!!M.anisotropyMap,H=et&&!!M.clearcoatMap,A=et&&!!M.clearcoatNormalMap,ht=et&&!!M.clearcoatRoughnessMap,Ut=Tn&&!!M.diffuseRoughnessMap,b=qt&&!!M.iridescenceMap,k=qt&&!!M.iridescenceThicknessMap,F=He&&!!M.sheenColorMap,W=He&&!!M.sheenRoughnessMap,ot=!!M.specularMap,mt=!!M.specularColorMap,V=!!M.specularIntensityMap,K=Ae&&!!M.transmissionMap,at=Ae&&!!M.thicknessMap,Et=!!M.gradientMap,Dt=!!M.alphaMap,Lt=M.alphaTest>0,Jt=!!M.alphaHash,Me=!!M.extensions,$=ds;M.toneMapped&&(Ie===null||Ie.isXRRenderTarget===!0)&&($=i.toneMapping);let Wt=Pt?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,pe={shaderID:Bt,shaderType:M.type,shaderName:M.name,vertexShader:Ce,fragmentShader:Tt,defines:M.defines,customVertexShaderID:re,customFragmentShaderID:ge,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:yt,batching:xn,batchingColor:xn&&it._colorsTexture!==null,instancing:fe,instancingColor:fe&&it.instanceColor!==null,instancingMorph:fe&&it.morphTexture!==null,outputColorSpace:Ie===null?i.outputColorSpace:Ie.isXRRenderTarget===!0?Ie.texture.colorSpace:rn.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:Ve,envMap:qe,envMapMode:qe&&q.mapping,envMapPMREM:Pt,envMapMaxLod:Pt?Wt.length-1:null,envMapSize:Pt?Wt[0].width:null,aoMap:Vt,lightMap:Zt,bumpMap:ie,normalMap:ee,displacementMap:Oe,emissiveMap:ve,normalMapObjectSpace:ee&&M.normalMapType===bm,normalMapTangentSpace:ee&&M.normalMapType===pl,packedNormalMap:ee&&M.normalMapType===pl&&Fy(M.normalMap.format),metalnessMap:We,roughnessMap:Ke,anisotropy:je,anisotropyMap:De,clearcoat:et,clearcoatMap:H,clearcoatNormalMap:A,clearcoatRoughnessMap:ht,diffuseRoughness:Tn,diffuseRoughnessMap:Ut,dispersion:Te,retroreflection:Fe,iridescence:qt,iridescenceMap:b,iridescenceThicknessMap:k,sheen:He,sheenColorMap:F,sheenRoughnessMap:W,specularMap:ot,specularColorMap:mt,specularIntensityMap:V,transmission:Ae,transmissionMap:K,thicknessMap:at,gradientMap:Et,opaque:M.transparent===!1&&M.blending===Oa&&M.alphaToCoverage===!1,alphaMap:Dt,alphaTest:Lt,alphaHash:Jt,combine:M.combine,mapUv:Pe&&d(M.map.channel),aoMapUv:Vt&&d(M.aoMap.channel),lightMapUv:Zt&&d(M.lightMap.channel),bumpMapUv:ie&&d(M.bumpMap.channel),normalMapUv:ee&&d(M.normalMap.channel),displacementMapUv:Oe&&d(M.displacementMap.channel),emissiveMapUv:ve&&d(M.emissiveMap.channel),metalnessMapUv:We&&d(M.metalnessMap.channel),roughnessMapUv:Ke&&d(M.roughnessMap.channel),anisotropyMapUv:De&&d(M.anisotropyMap.channel),clearcoatMapUv:H&&d(M.clearcoatMap.channel),clearcoatNormalMapUv:A&&d(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ht&&d(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ut&&d(M.diffuseRoughnessMap.channel),iridescenceMapUv:b&&d(M.iridescenceMap.channel),iridescenceThicknessMapUv:k&&d(M.iridescenceThicknessMap.channel),sheenColorMapUv:F&&d(M.sheenColorMap.channel),sheenRoughnessMapUv:W&&d(M.sheenRoughnessMap.channel),specularMapUv:ot&&d(M.specularMap.channel),specularColorMapUv:mt&&d(M.specularColorMap.channel),specularIntensityMapUv:V&&d(M.specularIntensityMap.channel),transmissionMapUv:K&&d(M.transmissionMap.channel),thicknessMapUv:at&&d(M.thicknessMap.channel),alphaMapUv:Dt&&d(M.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(ee||je),vertexNormals:!!R.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:it.isPoints===!0&&!!R.attributes.uv&&(Pe||Dt),fog:!!xt,useFog:M.fog===!0,fogExp2:!!xt&&xt.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||R.attributes.normal===void 0&&ee===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:oe,skinning:it.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:me,numSunLights:L.sun.length,numDirLights:L.directional.length,numPointLights:L.point.length,numSpotLights:L.spot.length,numSpotLightMaps:L.spotLightMap.length,numRectAreaLights:L.rectArea.length,numHemiLights:L.hemi.length,numSunLightShadows:L.sunShadowMap.length,numDirLightShadows:L.directionalShadowMap.length,numPointLightShadows:L.pointShadowMap.length,numSpotLightShadows:L.spotShadowMap.length,numSpotLightShadowsWithMaps:L.numSpotLightShadowsWithMaps,numLightProbes:L.numLightProbes,numLightProbeGrids:u.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&rt.length>0,shadowMapType:i.shadowMap.type,toneMapping:$,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&rn.getTransfer(M.map.colorSpace)===pn,decodeVideoTextureEmissive:ve&&M.emissiveMap.isVideoTexture===!0&&rn.getTransfer(M.emissiveMap.colorSpace)===pn,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===$n,flipSided:M.side===ii,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Me&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&M.extensions.multiDraw===!0||xn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return pe.vertexUv1s=c.has(1),pe.vertexUv2s=c.has(2),pe.vertexUv3s=c.has(3),c.clear(),pe}function C(M){let L=[];if(M.shaderID?L.push(M.shaderID):(L.push(M.customVertexShaderID),L.push(M.customFragmentShaderID)),M.defines!==void 0)for(let rt in M.defines)L.push(rt),L.push(M.defines[rt]);return M.isRawShaderMaterial===!1&&(v(L,M),_(L,M),L.push(i.outputColorSpace)),L.push(M.customProgramCacheKey),L.join()}function v(M,L){M.push(L.precision),M.push(L.outputColorSpace),M.push(L.envMapMode),M.push(L.envMapPMREM),M.push(L.envMapMaxLod),M.push(L.envMapSize),M.push(L.mapUv),M.push(L.alphaMapUv),M.push(L.lightMapUv),M.push(L.aoMapUv),M.push(L.bumpMapUv),M.push(L.normalMapUv),M.push(L.displacementMapUv),M.push(L.emissiveMapUv),M.push(L.metalnessMapUv),M.push(L.roughnessMapUv),M.push(L.anisotropyMapUv),M.push(L.clearcoatMapUv),M.push(L.clearcoatNormalMapUv),M.push(L.clearcoatRoughnessMapUv),M.push(L.diffuseRoughnessMapUv),M.push(L.iridescenceMapUv),M.push(L.iridescenceThicknessMapUv),M.push(L.sheenColorMapUv),M.push(L.sheenRoughnessMapUv),M.push(L.specularMapUv),M.push(L.specularColorMapUv),M.push(L.specularIntensityMapUv),M.push(L.transmissionMapUv),M.push(L.thicknessMapUv),M.push(L.combine),M.push(L.fogExp2),M.push(L.sizeAttenuation),M.push(L.morphTargetsCount),M.push(L.numSunLights),M.push(L.numDirLights),M.push(L.numPointLights),M.push(L.numSpotLights),M.push(L.numSpotLightMaps),M.push(L.numHemiLights),M.push(L.numRectAreaLights),M.push(L.numSunLightShadows),M.push(L.numDirLightShadows),M.push(L.numPointLightShadows),M.push(L.numSpotLightShadows),M.push(L.numSpotLightShadowsWithMaps),M.push(L.numLightProbes),M.push(L.numLightProbeGrids),M.push(L.shadowMapType),M.push(L.toneMapping),M.push(L.numClippingPlanes),M.push(L.numClipIntersection),M.push(L.depthPacking)}function _(M,L){a.disableAll(),L.instancing&&a.enable(0),L.instancingColor&&a.enable(1),L.instancingMorph&&a.enable(2),L.matcap&&a.enable(3),L.envMap&&a.enable(4),L.normalMapObjectSpace&&a.enable(5),L.normalMapTangentSpace&&a.enable(6),L.clearcoat&&a.enable(7),L.iridescence&&a.enable(8),L.alphaTest&&a.enable(9),L.vertexColors&&a.enable(10),L.vertexAlphas&&a.enable(11),L.vertexUv1s&&a.enable(12),L.vertexUv2s&&a.enable(13),L.vertexUv3s&&a.enable(14),L.vertexTangents&&a.enable(15),L.anisotropy&&a.enable(16),L.alphaHash&&a.enable(17),L.batching&&a.enable(18),L.dispersion&&a.enable(19),L.retroreflection&&a.enable(24),L.diffuseRoughness&&a.enable(25),L.batchingColor&&a.enable(20),L.gradientMap&&a.enable(21),L.packedNormalMap&&a.enable(22),L.vertexNormals&&a.enable(23),M.push(a.mask),a.disableAll(),L.fog&&a.enable(0),L.useFog&&a.enable(1),L.flatShading&&a.enable(2),L.logarithmicDepthBuffer&&a.enable(3),L.reversedDepthBuffer&&a.enable(4),L.skinning&&a.enable(5),L.morphTargets&&a.enable(6),L.morphNormals&&a.enable(7),L.morphColors&&a.enable(8),L.premultipliedAlpha&&a.enable(9),L.shadowMapEnabled&&a.enable(10),L.doubleSided&&a.enable(11),L.flipSided&&a.enable(12),L.useDepthPacking&&a.enable(13),L.dithering&&a.enable(14),L.transmission&&a.enable(15),L.sheen&&a.enable(16),L.opaque&&a.enable(17),L.pointsUvs&&a.enable(18),L.decodeVideoTexture&&a.enable(19),L.decodeVideoTextureEmissive&&a.enable(20),L.alphaToCoverage&&a.enable(21),L.numLightProbeGrids>0&&a.enable(22),L.hasPositionAttribute&&a.enable(23),M.push(a.mask)}function E(M){let L=g[M.type],rt;if(L){let J=ms[L];rt=Hm.clone(J.uniforms)}else rt=M.uniforms;return rt}function N(M,L){let rt=p.get(L);return rt!==void 0?++rt.usedTimes:(rt=new Ny(i,L,M,s),h.push(rt),p.set(L,rt)),rt}function I(M){if(--M.usedTimes===0){let L=h.indexOf(M);h[L]=h[h.length-1],h.pop(),p.delete(M.cacheKey),M.destroy()}}function X(M){o.remove(M)}function B(){o.dispose()}return{getParameters:y,getProgramCacheKey:C,getUniforms:E,acquireProgram:N,releaseProgram:I,releaseShaderCache:X,programs:h,dispose:B}}function By(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,c){i.get(a)[o]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ky(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function o0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function l0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(g){let d=0;return g.isInstancedMesh&&(d+=2),g.isSkinnedMesh&&(d+=1),d}function o(g,d,y,C,v,_){let E=i[t];return E===void 0?(E={id:g.id,object:g,geometry:d,material:y,materialVariant:a(g),groupOrder:C,renderOrder:g.renderOrder,z:v,group:_},i[t]=E):(E.id=g.id,E.object=g,E.geometry=d,E.material=y,E.materialVariant=a(g),E.groupOrder=C,E.renderOrder=g.renderOrder,E.z=v,E.group=_),t++,E}function c(g,d,y,C,v,_,E){E.reversedDepth===!0&&(v=-v);let N=o(g,d,y,C,v,_);y.transmission>0?n.push(N):y.transparent===!0?s.push(N):e.push(N)}function h(g,d,y,C,v,_){let E=o(g,d,y,C,v,_);y.transmission>0?n.unshift(E):y.transparent===!0?s.unshift(E):e.unshift(E)}function p(g,d){e.length>1&&e.sort(g||ky),n.length>1&&n.sort(d||o0),s.length>1&&s.sort(d||o0)}function x(){for(let g=t,d=i.length;g<d;g++){let y=i[g];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:h,finish:x,sort:p}}function zy(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new l0,i.set(n,[a])):s>=r.length?(a=new l0,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new nt,color:new ke};break;case"SpotLight":e={position:new nt,direction:new nt,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new nt,color:new ke,distance:0,decay:0};break;case"HemisphereLight":e={direction:new nt,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":e={color:new ke,position:new nt,halfWidth:new nt,halfHeight:new nt};break}return i[t.id]=e,e}}}function Gy(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Vy=0;function Wy(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Xy(i){let t=new Hy,e=Gy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new nt);let s=new nt,r=new un,a=new un;function o(h){let p=0,x=0,g=0;for(let u=0;u<9;u++)n.probe[u].set(0,0,0);let d=0,y=0,C=0,v=0,_=0,E=0,N=0,I=0,X=0,B=0,M=0,L=0,rt=0,J=0;h.sort(Wy);for(let u=0,xt=h.length;u<xt;u++){let R=h[u],U=R.color,Z=R.intensity,q=R.distance,Bt=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===lr?Bt=R.shadow.map.texture:Bt=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)p+=U.r*Z,x+=U.g*Z,g+=U.b*Z;else if(R.isLightProbe){for(let yt=0;yt<9;yt++)n.probe[yt].addScaledVector(R.sh.coefficients[yt],Z);J++}else if(R.isSunLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let St=R.shadow,Rt=e.get(R);Rt.shadowIntensity=St.intensity,Rt.shadowBias=St.bias,Rt.shadowNormalBias=St.normalBias,Rt.shadowRadius=St.radius,Rt.shadowMapSize.copy(St.mapSize).multiply(St.getFrameExtents()),n.sunShadow[y]=Rt,n.sunShadowMap[y]=Bt;let me=St.getViewportCount();for(let Ce=0;Ce<me;Ce++)n.sunShadowMatrix[C+Ce]=St.getMatrix(Ce),n.sunShadowCascade[C+Ce]=St._cascadeData[Ce];C+=me,y++}n.sun[d]=yt,d++}else if(R.isDirectionalLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let St=R.shadow,Rt=e.get(R);Rt.shadowIntensity=St.intensity,Rt.shadowBias=St.bias,Rt.shadowNormalBias=St.normalBias,Rt.shadowRadius=St.radius,Rt.shadowMapSize=St.mapSize,n.directionalShadow[v]=Rt,n.directionalShadowMap[v]=Bt,n.directionalShadowMatrix[v]=R.shadow.matrix,X++}n.directional[v]=yt,v++}else if(R.isSpotLight){let yt=t.get(R);yt.position.setFromMatrixPosition(R.matrixWorld),yt.color.copy(U).multiplyScalar(Z),yt.distance=q,yt.coneCos=Math.cos(R.angle),yt.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),yt.decay=R.decay,n.spot[E]=yt;let St=R.shadow;if(R.map&&(n.spotLightMap[L]=R.map,L++,St.updateMatrices(R),R.castShadow&&rt++),n.spotLightMatrix[E]=St.matrix,R.castShadow){let Rt=e.get(R);Rt.shadowIntensity=St.intensity,Rt.shadowBias=St.bias,Rt.shadowNormalBias=St.normalBias,Rt.shadowRadius=St.radius,Rt.shadowMapSize=St.mapSize,n.spotShadow[E]=Rt,n.spotShadowMap[E]=Bt,M++}E++}else if(R.isRectAreaLight){let yt=t.get(R);yt.color.copy(U).multiplyScalar(Z),yt.halfWidth.set(R.width*.5,0,0),yt.halfHeight.set(0,R.height*.5,0),n.rectArea[N]=yt,N++}else if(R.isPointLight){let yt=t.get(R);if(yt.color.copy(R.color).multiplyScalar(R.intensity),yt.distance=R.distance,yt.decay=R.decay,R.castShadow){let St=R.shadow,Rt=e.get(R);Rt.shadowIntensity=St.intensity,Rt.shadowBias=St.bias,Rt.shadowNormalBias=St.normalBias,Rt.shadowRadius=St.radius,Rt.shadowMapSize=St.mapSize,Rt.shadowCameraNear=St.camera.near,Rt.shadowCameraFar=St.camera.far,n.pointShadow[_]=Rt,n.pointShadowMap[_]=Bt,n.pointShadowMatrix[_]=R.shadow.matrix,B++}n.point[_]=yt,_++}else if(R.isHemisphereLight){let yt=t.get(R);yt.skyColor.copy(R.color).multiplyScalar(Z),yt.groundColor.copy(R.groundColor).multiplyScalar(Z),n.hemi[I]=yt,I++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=he.LTC_FLOAT_1,n.rectAreaLTC2=he.LTC_FLOAT_2):(n.rectAreaLTC1=he.LTC_HALF_1,n.rectAreaLTC2=he.LTC_HALF_2)),n.ambient[0]=p,n.ambient[1]=x,n.ambient[2]=g;let it=n.hash;(it.sunLength!==d||it.directionalLength!==v||it.pointLength!==_||it.spotLength!==E||it.rectAreaLength!==N||it.hemiLength!==I||it.numSunShadows!==y||it.numDirectionalShadows!==X||it.numPointShadows!==B||it.numSpotShadows!==M||it.numSpotMaps!==L||it.numLightProbes!==J)&&(n.sun.length=d,n.directional.length=v,n.spot.length=E,n.rectArea.length=N,n.point.length=_,n.hemi.length=I,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=C,n.sunShadowCascade.length=C,n.directionalShadow.length=X,n.directionalShadowMap.length=X,n.directionalShadowMatrix.length=X,n.pointShadow.length=B,n.pointShadowMap.length=B,n.pointShadowMatrix.length=B,n.spotShadow.length=M,n.spotShadowMap.length=M,n.spotLightMatrix.length=M+L-rt,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=rt,n.numLightProbes=J,it.sunLength=d,it.directionalLength=v,it.pointLength=_,it.spotLength=E,it.rectAreaLength=N,it.hemiLength=I,it.numSunShadows=y,it.numDirectionalShadows=X,it.numPointShadows=B,it.numSpotShadows=M,it.numSpotMaps=L,it.numLightProbes=J,n.version=Vy++)}function c(h,p){let x=0,g=0,d=0,y=0,C=0,v=0,_=p.matrixWorldInverse;for(let E=0,N=h.length;E<N;E++){let I=h[E];if(I.isSunLight){let X=n.sun[x];X.direction.setFromMatrixPosition(I.matrixWorld),X.direction.transformDirection(_),x++}else if(I.isDirectionalLight){let X=n.directional[g];X.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),X.direction.sub(s),X.direction.transformDirection(_),g++}else if(I.isSpotLight){let X=n.spot[y];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),X.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),X.direction.sub(s),X.direction.transformDirection(_),y++}else if(I.isRectAreaLight){let X=n.rectArea[C];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),a.identity(),r.copy(I.matrixWorld),r.premultiply(_),a.extractRotation(r),X.halfWidth.set(I.width*.5,0,0),X.halfHeight.set(0,I.height*.5,0),X.halfWidth.applyMatrix4(a),X.halfHeight.applyMatrix4(a),C++}else if(I.isPointLight){let X=n.point[d];X.position.setFromMatrixPosition(I.matrixWorld),X.position.applyMatrix4(_),d++}else if(I.isHemisphereLight){let X=n.hemi[v];X.direction.setFromMatrixPosition(I.matrixWorld),X.direction.transformDirection(_),v++}}}return{setup:o,setupView:c,state:n}}function c0(i){let t=new Xy(i),e=[],n=[],s=[];function r(x){p.camera=x,e.length=0,n.length=0,s.length=0}function a(x){x.isLightProbeGrid?s.push(x):e.push(x)}function o(x){n.push(x)}function c(){t.setup(e),s.sort((x,g)=>x.priority-g.priority||x.id-g.id)}function h(x){t.setupView(e,x)}let p={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:p,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function qy(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new c0(i),t.set(s,[o])):r>=a.length?(o=new c0(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Yy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zy=`uniform sampler2D shadow_pass;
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
}`,Jy=[new nt(1,0,0),new nt(-1,0,0),new nt(0,1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1)],$y=[new nt(0,-1,0),new nt(0,-1,0),new nt(0,0,1),new nt(0,0,-1),new nt(0,-1,0),new nt(0,-1,0)],h0=new un,ml=new nt,od=new nt;function Ky(i,t,e){let n=new ir,s=new Ht,r=new Ht,a=new yn,o=new Wc,c=new Xc,h={},p=e.maxTextureSize,x={[or]:ii,[ii]:or,[$n]:$n},g=new fs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:Yy,fragmentShader:Zy}),d=g.clone();d.defines.HORIZONTAL_PASS=1;let y=new Un;y.setAttribute("position",new ni(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let C=new sn(y,g),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Nr;let _=this.type;this.render=function(B,M,L){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||B.length===0)return;this.type===jp&&(Ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Nr);let rt=i.getRenderTarget(),J=i.getActiveCubeFace(),it=i.getActiveMipmapLevel(),u=i.state;u.setBlending(Ur),u.buffers.depth.getReversed()===!0?u.buffers.color.setClear(0,0,0,0):u.buffers.color.setClear(1,1,1,1),u.buffers.depth.setTest(!0),u.setScissorTest(!1);let xt=_!==this.type;xt&&M.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(U=>U.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,U=B.length;R<U;R++){let Z=B[R],q=Z.shadow;if(q===void 0){Ue("WebGLShadowMap:",Z,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let Bt=q.getFrameExtents();s.multiply(Bt),r.copy(q.mapSize),(s.x>p||s.y>p)&&(s.x>p&&(r.x=Math.floor(p/Bt.x),s.x=r.x*Bt.x,q.mapSize.x=r.x),s.y>p&&(r.y=Math.floor(p/Bt.y),s.y=r.y*Bt.y,q.mapSize.y=r.y));let yt=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=yt,q.map===null||xt===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===Fa){if(Z.isPointLight){Ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new di(s.x,s.y,{format:lr,type:Ji,minFilter:ui,magFilter:ui,generateMipmaps:!1}),q.map.texture.name=Z.name+".shadowMap",q.map.depthTexture=new Ds(s.x,s.y,Oi),q.map.depthTexture.name=Z.name+".shadowMapDepth",q.map.depthTexture.format=Ls,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Jn,q.map.depthTexture.magFilter=Jn}else Z.isPointLight?(q.map=new xl(s.x),q.map.depthTexture=new zo(s.x,Zi)):(q.map=new di(s.x,s.y),q.map.depthTexture=new Ds(s.x,s.y,Zi)),q.map.depthTexture.name=Z.name+".shadowMap",q.map.depthTexture.format=Ls,this.type===Nr?(q.map.depthTexture.compareFunction=yt?Kf:$f,q.map.depthTexture.minFilter=ui,q.map.depthTexture.magFilter=ui):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Jn,q.map.depthTexture.magFilter=Jn);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let St=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();Z.isPointLight!==!0&&q.updateMatrices(Z,L);let Rt=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:L.layers;for(let me=0;me<St;me++){let Ce=q.getCamera(me);if(Z.isPointLight){let Tt=q.camera,re=q.matrix,ge=Z.distance||Tt.far;ge!==Tt.far&&(Tt.far=ge,Tt.updateProjectionMatrix()),ml.setFromMatrixPosition(Z.matrixWorld),Tt.position.copy(ml),od.copy(Tt.position),od.add(Jy[me]),Tt.up.copy($y[me]),Tt.lookAt(od),Tt.updateMatrixWorld(),re.makeTranslation(-ml.x,-ml.y,-ml.z),h0.multiplyMatrices(Tt.projectionMatrix,Tt.matrixWorldInverse),q._frustum.setFromProjectionMatrix(h0,Tt.coordinateSystem,Tt.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,me),i.clear();else{me===0&&(i.setRenderTarget(q.map),i.clear());let Tt=q.getViewport(me);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),u.viewport(a)}n=q.getFrustum(me),I(M,L,Ce,Z,Rt,this.type)}q.isPointLightShadow!==!0&&this.type===Fa&&E(q,L),q.needsUpdate=!1}_=this.type,v.needsUpdate=!1,i.setRenderTarget(rt,J,it)};function E(B,M){let L=t.update(C);g.defines.VSM_SAMPLES!==B.blurSamples&&(g.defines.VSM_SAMPLES=B.blurSamples,d.defines.VSM_SAMPLES=B.blurSamples,g.needsUpdate=!0,d.needsUpdate=!0),B.mapPass===null?B.mapPass=new di(s.x,s.y,{format:lr,type:Ji}):(B.mapPass.width!==B.map.width||B.mapPass.height!==B.map.height)&&B.mapPass.setSize(B.map.width,B.map.height),g.uniforms.shadow_pass.value=B.map.depthTexture,g.uniforms.resolution.value.set(B.map.width,B.map.height),g.uniforms.radius.value=B.radius,i.setRenderTarget(B.mapPass),i.clear(),i.renderBufferDirect(M,null,L,g,C,null),d.uniforms.shadow_pass.value=B.mapPass.texture,d.uniforms.resolution.value.set(B.map.width,B.map.height),d.uniforms.radius.value=B.radius,i.setRenderTarget(B.map),i.clear(),i.renderBufferDirect(M,null,L,d,C,null)}function N(B,M,L,rt){let J=null,it=L.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(it!==void 0)J=it;else if(J=L.isPointLight===!0?c:o,i.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){let u=J.uuid,xt=M.uuid,R=h[u];R===void 0&&(R={},h[u]=R);let U=R[xt];U===void 0&&(U=J.clone(),R[xt]=U,M.addEventListener("dispose",X)),J=U}if(J.visible=M.visible,J.wireframe=M.wireframe,rt===Fa?J.side=M.shadowSide!==null?M.shadowSide:M.side:J.side=M.shadowSide!==null?M.shadowSide:x[M.side],J.alphaMap=M.alphaMap,J.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,J.map=M.map,J.clipShadows=M.clipShadows,J.clippingPlanes=M.clippingPlanes,J.clipIntersection=M.clipIntersection,J.displacementMap=M.displacementMap,J.displacementScale=M.displacementScale,J.displacementBias=M.displacementBias,J.wireframeLinewidth=M.wireframeLinewidth,J.linewidth=M.linewidth,L.isPointLight===!0&&J.isMeshDistanceMaterial===!0){let u=i.properties.get(J);u.light=L}return J}function I(B,M,L,rt,J,it){if(B.visible===!1)return;if(B.layers.test(J)&&(B.isMesh||B.isLine||B.isPoints)&&(B.castShadow||B.receiveShadow&&it===Fa)&&(!B.frustumCulled||B.intersectsFrustum(n))){B.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,B.matrixWorld);let R=t.update(B),U=B.material;if(Array.isArray(U)){let Z=R.groups;for(let q=0,Bt=Z.length;q<Bt;q++){let yt=Z[q],St=U[yt.materialIndex];if(St&&St.visible){let Rt=N(B,St,rt,it);B.onBeforeShadow(i,B,M,L,R,Rt,yt),i.renderBufferDirect(L,null,R,Rt,B,yt),B.onAfterShadow(i,B,M,L,R,Rt,yt)}}}else if(U.visible){let Z=N(B,U,rt,it);B.onBeforeShadow(i,B,M,L,R,Z,null),i.renderBufferDirect(L,null,R,Z,B,null),B.onAfterShadow(i,B,M,L,R,Z,null)}}let xt=B.children;for(let R=0,U=xt.length;R<U;R++)I(xt[R],M,L,rt,J,it)}function X(B){B.target.removeEventListener("dispose",X);for(let L in h){let rt=h[L],J=B.target.uuid;J in rt&&(rt[J].dispose(),delete rt[J])}}}function jy(i,t){function e(){let V=!1,K=new yn,at=null,Et=new yn(0,0,0,0);return{setMask:function(Dt){at!==Dt&&!V&&(i.colorMask(Dt,Dt,Dt,Dt),at=Dt)},setLocked:function(Dt){V=Dt},setClear:function(Dt,Lt,Jt,Me,$){$===!0&&(Dt*=Me,Lt*=Me,Jt*=Me),K.set(Dt,Lt,Jt,Me),Et.equals(K)===!1&&(i.clearColor(Dt,Lt,Jt,Me),Et.copy(K))},reset:function(){V=!1,at=null,Et.set(-1,0,0,0)}}}function n(){let V=!1,K=!1,at=null,Et=null,Dt=null;return{setReversed:function(Lt){if(K!==Lt){let Jt=t.get("EXT_clip_control");Lt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),K=Lt;let Me=Dt;Dt=null,this.setClear(Me)}},getReversed:function(){return K},setTest:function(Lt){Lt?oe(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(Lt){at!==Lt&&!V&&(i.depthMask(Lt),at=Lt)},setFunc:function(Lt){if(K&&(Lt=Im[Lt]),Et!==Lt){switch(Lt){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Ec:i.depthFunc(i.LESS);break;case ya:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Et=Lt}},setLocked:function(Lt){V=Lt},setClear:function(Lt){Dt!==Lt&&(Dt=Lt,K&&(Lt=1-Lt),i.clearDepth(Lt))},reset:function(){V=!1,at=null,Et=null,Dt=null,K=!1}}}function s(){let V=!1,K=null,at=null,Et=null,Dt=null,Lt=null,Jt=null,Me=null,$=null;return{setTest:function(Wt){V||(Wt?oe(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(Wt){K!==Wt&&!V&&(i.stencilMask(Wt),K=Wt)},setFunc:function(Wt,pe,At){(at!==Wt||Et!==pe||Dt!==At)&&(i.stencilFunc(Wt,pe,At),at=Wt,Et=pe,Dt=At)},setOp:function(Wt,pe,At){(Lt!==Wt||Jt!==pe||Me!==At)&&(i.stencilOp(Wt,pe,At),Lt=Wt,Jt=pe,Me=At)},setLocked:function(Wt){V=Wt},setClear:function(Wt){$!==Wt&&(i.clearStencil(Wt),$=Wt)},reset:function(){V=!1,K=null,at=null,Et=null,Dt=null,Lt=null,Jt=null,Me=null,$=null}}}let r=new e,a=new n,o=new s,c={},h=new WeakMap,p={},x={},g={},d=new WeakMap,y=[],C=null,v=!1,_=null,E=null,N=null,I=null,X=null,B=null,M=null,L=new ke(0,0,0),rt=0,J=!1,it=null,u=null,xt=null,R=null,U=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Bt=0,yt=i.getParameter(i.VERSION);yt.indexOf("WebGL")!==-1?(Bt=parseFloat(/^WebGL (\d)/.exec(yt)[1]),q=Bt>=1):yt.indexOf("OpenGL ES")!==-1&&(Bt=parseFloat(/^OpenGL ES (\d)/.exec(yt)[1]),q=Bt>=2);let St=null,Rt={},me=i.getParameter(i.SCISSOR_BOX),Ce=i.getParameter(i.VIEWPORT),Tt=new yn().fromArray(me),re=new yn().fromArray(Ce);function ge(V,K,at,Et){let Dt=new Uint8Array(4),Lt=i.createTexture();i.bindTexture(V,Lt),i.texParameteri(V,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(V,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<at;Jt++)V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,Et,0,i.RGBA,i.UNSIGNED_BYTE,Dt):i.texImage2D(K+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Dt);return Lt}let Ie={};Ie[i.TEXTURE_2D]=ge(i.TEXTURE_2D,i.TEXTURE_2D,1),Ie[i.TEXTURE_CUBE_MAP]=ge(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ie[i.TEXTURE_2D_ARRAY]=ge(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ie[i.TEXTURE_3D]=ge(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),oe(i.DEPTH_TEST),a.setFunc(ya),ie(!1),ee(If),oe(i.CULL_FACE),Vt(Ur);function oe(V){p[V]!==!0&&(i.enable(V),p[V]=!0)}function fe(V){p[V]!==!1&&(i.disable(V),p[V]=!1)}function xn(V,K){return g[V]!==K?(i.bindFramebuffer(V,K),g[V]=K,V===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=K),V===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Pe(V,K){let at=y,Et=!1;if(V){at=d.get(K),at===void 0&&(at=[],d.set(K,at));let Dt=V.textures;if(at.length!==Dt.length||at[0]!==i.COLOR_ATTACHMENT0){for(let Lt=0,Jt=Dt.length;Lt<Jt;Lt++)at[Lt]=i.COLOR_ATTACHMENT0+Lt;at.length=Dt.length,Et=!0}}else at[0]!==i.BACK&&(at[0]=i.BACK,Et=!0);Et&&i.drawBuffers(at)}function Ve(V){return C!==V?(i.useProgram(V),C=V,!0):!1}let qe={[Fr]:i.FUNC_ADD,[tm]:i.FUNC_SUBTRACT,[em]:i.FUNC_REVERSE_SUBTRACT};qe[nm]=i.MIN,qe[im]=i.MAX;let Pt={[sm]:i.ZERO,[rm]:i.ONE,[am]:i.SRC_COLOR,[Uf]:i.SRC_ALPHA,[fm]:i.SRC_ALPHA_SATURATE,[hm]:i.DST_COLOR,[lm]:i.DST_ALPHA,[om]:i.ONE_MINUS_SRC_COLOR,[Ff]:i.ONE_MINUS_SRC_ALPHA,[um]:i.ONE_MINUS_DST_COLOR,[cm]:i.ONE_MINUS_DST_ALPHA,[dm]:i.CONSTANT_COLOR,[pm]:i.ONE_MINUS_CONSTANT_COLOR,[mm]:i.CONSTANT_ALPHA,[gm]:i.ONE_MINUS_CONSTANT_ALPHA};function Vt(V,K,at,Et,Dt,Lt,Jt,Me,$,Wt){if(V===Ur){v===!0&&(fe(i.BLEND),v=!1);return}if(v===!1&&(oe(i.BLEND),v=!0),V!==Qp){if(V!==_||Wt!==J){if((E!==Fr||X!==Fr)&&(i.blendEquation(i.FUNC_ADD),E=Fr,X=Fr),Wt)switch(V){case Oa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lf:i.blendFunc(i.ONE,i.ONE);break;case Df:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Nf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ne("WebGLState: Invalid blending: ",V);break}else switch(V){case Oa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Lf:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Df:Ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Nf:Ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ne("WebGLState: Invalid blending: ",V);break}N=null,I=null,B=null,M=null,L.set(0,0,0),rt=0,_=V,J=Wt}return}Dt=Dt||K,Lt=Lt||at,Jt=Jt||Et,(K!==E||Dt!==X)&&(i.blendEquationSeparate(qe[K],qe[Dt]),E=K,X=Dt),(at!==N||Et!==I||Lt!==B||Jt!==M)&&(i.blendFuncSeparate(Pt[at],Pt[Et],Pt[Lt],Pt[Jt]),N=at,I=Et,B=Lt,M=Jt),(Me.equals(L)===!1||$!==rt)&&(i.blendColor(Me.r,Me.g,Me.b,$),L.copy(Me),rt=$),_=V,J=!1}function Zt(V,K){V.side===$n?fe(i.CULL_FACE):oe(i.CULL_FACE);let at=V.side===ii;K&&(at=!at),ie(at),V.blending===Oa&&V.transparent===!1?Vt(Ur):Vt(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let Et=V.stencilWrite;o.setTest(Et),Et&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ve(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?oe(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function ie(V){it!==V&&(V?i.frontFace(i.CW):i.frontFace(i.CCW),it=V)}function ee(V){V!==$p?(oe(i.CULL_FACE),V!==u&&(V===If?i.cullFace(i.BACK):V===Kp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),u=V}function Oe(V){V!==xt&&(q&&i.lineWidth(V),xt=V)}function ve(V,K,at){V?(oe(i.POLYGON_OFFSET_FILL),(R!==K||U!==at)&&(R=K,U=at,a.getReversed()&&(K=-K,at=-at),i.polygonOffset(K,at))):fe(i.POLYGON_OFFSET_FILL)}function We(V){V?oe(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)}function Ke(V){V===void 0&&(V=i.TEXTURE0+Z-1),St!==V&&(i.activeTexture(V),St=V)}function je(V,K,at){at===void 0&&(St===null?at=i.TEXTURE0+Z-1:at=St);let Et=Rt[at];Et===void 0&&(Et={type:void 0,texture:void 0},Rt[at]=Et),(Et.type!==V||Et.texture!==K)&&(St!==at&&(i.activeTexture(at),St=at),i.bindTexture(V,K||Ie[V]),Et.type=V,Et.texture=K)}function et(){let V=Rt[St];V!==void 0&&V.type!==void 0&&(i.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Tn(){try{i.compressedTexImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Te(){try{i.compressedTexImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Fe(){try{i.texSubImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function qt(){try{i.texSubImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function He(){try{i.compressedTexSubImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function De(){try{i.texStorage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function H(){try{i.texStorage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function A(){try{i.texImage2D(...arguments)}catch(V){Ne("WebGLState:",V)}}function ht(){try{i.texImage3D(...arguments)}catch(V){Ne("WebGLState:",V)}}function Ut(V){return x[V]!==void 0?x[V]:i.getParameter(V)}function b(V,K){x[V]!==K&&(i.pixelStorei(V,K),x[V]=K)}function k(V){Tt.equals(V)===!1&&(i.scissor(V.x,V.y,V.z,V.w),Tt.copy(V))}function F(V){re.equals(V)===!1&&(i.viewport(V.x,V.y,V.z,V.w),re.copy(V))}function W(V,K){let at=h.get(K);at===void 0&&(at=new WeakMap,h.set(K,at));let Et=at.get(V);Et===void 0&&(Et=i.getUniformBlockIndex(K,V.name),i.uniformBlockBinding(K,Et,Et),at.set(V,Et))}function ot(V,K,at){let Dt=h.get(K).get(V);c[Dt]!==at&&(i.bindBufferBase(i.UNIFORM_BUFFER,Dt,at),c[Dt]=at)}function mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),p={},x={},St=null,Rt={},g={},c={},d=new WeakMap,y=[],C=null,v=!1,_=null,E=null,N=null,I=null,X=null,B=null,M=null,L=new ke(0,0,0),rt=0,J=!1,it=null,u=null,xt=null,R=null,U=null,Tt.set(0,0,i.canvas.width,i.canvas.height),re.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:oe,disable:fe,bindFramebuffer:xn,drawBuffers:Pe,useProgram:Ve,setBlending:Vt,setMaterial:Zt,setFlipSided:ie,setCullFace:ee,setLineWidth:Oe,setPolygonOffset:ve,setScissorTest:We,activeTexture:Ke,bindTexture:je,unbindTexture:et,compressedTexImage2D:Tn,compressedTexImage3D:Te,texImage2D:A,texImage3D:ht,pixelStorei:b,getParameter:Ut,updateUBOMapping:W,uniformBlockBinding:ot,texStorage2D:De,texStorage3D:H,texSubImage2D:Fe,texSubImage3D:qt,compressedTexSubImage2D:He,compressedTexSubImage3D:Ae,scissor:k,viewport:F,reset:mt}}function Qy(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ht,p=new WeakMap,x=new Set,g,d=new WeakMap,y=new Set,C=new FinalizationRegistry(H=>y.delete(H)),v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(H,A){return v?new OffscreenCanvas(H,A):Co("canvas")}function E(H,A,ht){let Ut=1,b=De(H);if((b.width>ht||b.height>ht)&&(Ut=ht/Math.max(b.width,b.height)),Ut<1)if(typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&H instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&H instanceof ImageBitmap||typeof VideoFrame<"u"&&H instanceof VideoFrame){let k=Math.floor(Ut*b.width),F=Math.floor(Ut*b.height);g===void 0&&(g=_(k,F));let W=A?_(k,F):g;return W.width=k,W.height=F,W.getContext("2d").drawImage(H,0,0,k,F),Ue("WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+k+"x"+F+")."),W}else return"data"in H&&Ue("WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),H;return H}function N(H){return H.generateMipmaps}function I(H){i.generateMipmap(H)}function X(H){return H.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:H.isWebGL3DRenderTarget?i.TEXTURE_3D:H.isWebGLArrayRenderTarget||H.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function B(H,A,ht,Ut,b,k=!1){if(H!==null){if(i[H]!==void 0)return i[H];Ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+H+"'")}let F;Ut&&(F=t.get("EXT_texture_norm16"),F||Ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let W=A;if(A===i.RED&&(ht===i.FLOAT&&(W=i.R32F),ht===i.HALF_FLOAT&&(W=i.R16F),ht===i.UNSIGNED_BYTE&&(W=i.R8),ht===i.UNSIGNED_SHORT&&F&&(W=F.R16_EXT),ht===i.SHORT&&F&&(W=F.R16_SNORM_EXT)),A===i.RED_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.R8UI),ht===i.UNSIGNED_SHORT&&(W=i.R16UI),ht===i.UNSIGNED_INT&&(W=i.R32UI),ht===i.BYTE&&(W=i.R8I),ht===i.SHORT&&(W=i.R16I),ht===i.INT&&(W=i.R32I)),A===i.RG&&(ht===i.FLOAT&&(W=i.RG32F),ht===i.HALF_FLOAT&&(W=i.RG16F),ht===i.UNSIGNED_BYTE&&(W=i.RG8),ht===i.UNSIGNED_SHORT&&F&&(W=F.RG16_EXT),ht===i.SHORT&&F&&(W=F.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RG8UI),ht===i.UNSIGNED_SHORT&&(W=i.RG16UI),ht===i.UNSIGNED_INT&&(W=i.RG32UI),ht===i.BYTE&&(W=i.RG8I),ht===i.SHORT&&(W=i.RG16I),ht===i.INT&&(W=i.RG32I)),A===i.RGB_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RGB8UI),ht===i.UNSIGNED_SHORT&&(W=i.RGB16UI),ht===i.UNSIGNED_INT&&(W=i.RGB32UI),ht===i.BYTE&&(W=i.RGB8I),ht===i.SHORT&&(W=i.RGB16I),ht===i.INT&&(W=i.RGB32I)),A===i.RGBA_INTEGER&&(ht===i.UNSIGNED_BYTE&&(W=i.RGBA8UI),ht===i.UNSIGNED_SHORT&&(W=i.RGBA16UI),ht===i.UNSIGNED_INT&&(W=i.RGBA32UI),ht===i.BYTE&&(W=i.RGBA8I),ht===i.SHORT&&(W=i.RGBA16I),ht===i.INT&&(W=i.RGBA32I)),A===i.RGB&&(ht===i.UNSIGNED_SHORT&&F&&(W=F.RGB16_EXT),ht===i.SHORT&&F&&(W=F.RGB16_SNORM_EXT),ht===i.UNSIGNED_INT_5_9_9_9_REV&&(W=i.RGB9_E5),ht===i.UNSIGNED_INT_10F_11F_11F_REV&&(W=i.R11F_G11F_B10F)),A===i.RGBA){let ot=k?Ro:rn.getTransfer(b);ht===i.FLOAT&&(W=i.RGBA32F),ht===i.HALF_FLOAT&&(W=i.RGBA16F),ht===i.UNSIGNED_BYTE&&(W=ot===pn?i.SRGB8_ALPHA8:i.RGBA8),ht===i.UNSIGNED_SHORT&&F&&(W=F.RGBA16_EXT),ht===i.SHORT&&F&&(W=F.RGBA16_SNORM_EXT),ht===i.UNSIGNED_SHORT_4_4_4_4&&(W=i.RGBA4),ht===i.UNSIGNED_SHORT_5_5_5_1&&(W=i.RGB5_A1)}return(W===i.R16F||W===i.R32F||W===i.RG16F||W===i.RG32F||W===i.RGBA16F||W===i.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function M(H,A){let ht;return H?A===null||A===Zi||A===Br?ht=i.DEPTH24_STENCIL8:A===Oi?ht=i.DEPTH32F_STENCIL8:A===za&&(ht=i.DEPTH24_STENCIL8,Ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===Br?ht=i.DEPTH_COMPONENT24:A===Oi?ht=i.DEPTH_COMPONENT32F:A===za&&(ht=i.DEPTH_COMPONENT16),ht}function L(H,A){return N(H)===!0||H.isFramebufferTexture&&H.minFilter!==Jn&&H.minFilter!==ui?Math.log2(Math.max(A.width,A.height))+1:H.mipmaps.length>0?H.mipmaps.length:H.isCompressedTexture&&Array.isArray(H.image)?A.mipmaps.length:1}function rt(H){let A=new WeakRef(H);n.get(H).__ref=A,y.add(A),C.register(H,A,A)}function J(H){let A=n.get(H).__ref;A!==void 0&&(y.delete(A),C.unregister(A))}function it(H){xt(H.target)}function u(H){R(H.target)}function xt(H){H.removeEventListener("dispose",it),J(H),Z(H),H.isVideoTexture&&p.delete(H),H.isHTMLTexture&&x.delete(H)}function R(H){H.removeEventListener("dispose",u),J(H),Bt(H)}function U(){for(let H of y){let A=H.deref();A!==void 0&&(A.isRenderTarget===!0?R(A):xt(A))}y.clear(),x.clear()}function Z(H){let A=n.get(H);if(A.__webglInit===void 0)return;let ht=H.source,Ut=d.get(ht);if(Ut){let b=Ut[A.__cacheKey];b.usedTimes--,b.usedTimes===0&&q(H),Object.keys(Ut).length===0&&d.delete(ht)}n.remove(H)}function q(H){let A=n.get(H);i.deleteTexture(A.__webglTexture);let ht=H.source,Ut=d.get(ht);delete Ut[A.__cacheKey],a.memory.textures--}function Bt(H){let A=n.get(H);A.__depthDisposeCallback&&A.__depthDisposeCallback();let ht=H.depthTexture;if(ht&&ht.renderTarget===H&&xt(ht),H.isWebGLCubeRenderTarget)for(let b=0;b<6;b++){if(Array.isArray(A.__webglFramebuffer[b]))for(let k=0;k<A.__webglFramebuffer[b].length;k++)i.deleteFramebuffer(A.__webglFramebuffer[b][k]);else i.deleteFramebuffer(A.__webglFramebuffer[b]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[b])}else{if(Array.isArray(A.__webglFramebuffer))for(let b=0;b<A.__webglFramebuffer.length;b++)i.deleteFramebuffer(A.__webglFramebuffer[b]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let b=0;b<A.__webglColorRenderbuffer.length;b++)A.__webglColorRenderbuffer[b]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[b]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let Ut=H.textures;for(let b=0,k=Ut.length;b<k;b++){let F=n.get(Ut[b]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(Ut[b])}n.remove(H)}let yt=0;function St(){yt=0}function Rt(){return yt}function me(H){yt=H}function Ce(){let H=yt;return H>=s.maxTextures&&Ue("WebGLTextures: Trying to use "+(H+1)+" texture units while this GPU supports only "+s.maxTextures),yt+=1,H}function Tt(H){let A=[];return A.push(H.wrapS),A.push(H.wrapT),A.push(H.wrapR||0),A.push(H.magFilter),A.push(H.minFilter),A.push(H.anisotropy),A.push(H.internalFormat),A.push(H.format),A.push(H.type),A.push(H.generateMipmaps),A.push(H.mipmapsAutoUpdate),A.push(H.premultiplyAlpha),A.push(H.flipY),A.push(H.unpackAlignment),A.push(H.colorSpace),A.join()}function re(H,A){let ht=n.get(H);if(H.isVideoTexture&&He(H),H.isRenderTargetTexture===!1&&H.isExternalTexture!==!0&&H.version>0&&ht.__version!==H.version){let Ut=H.image;if(Ut===null)Ue("WebGLRenderer: Texture marked for update but no image data found.");else if(Ut.complete===!1)Ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Zt(ht,H,A);return}}else H.isExternalTexture&&(ht.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,ht.__webglTexture,i.TEXTURE0+A)}function ge(H,A){let ht=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ht.__version!==H.version){Zt(ht,H,A);return}else H.isExternalTexture&&(ht.__webglTexture=H.sourceTexture?H.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,ht.__webglTexture,i.TEXTURE0+A)}function Ie(H,A){let ht=n.get(H);if(H.isRenderTargetTexture===!1&&H.version>0&&ht.__version!==H.version){Zt(ht,H,A);return}e.bindTexture(i.TEXTURE_3D,ht.__webglTexture,i.TEXTURE0+A)}function oe(H,A){let ht=n.get(H);if(H.version>0&&ht.__version!==H.version){ie(ht,H,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,ht.__webglTexture,i.TEXTURE0+A)}let fe={[Ir]:i.REPEAT,[os]:i.CLAMP_TO_EDGE,[Pc]:i.MIRRORED_REPEAT},xn={[Jn]:i.NEAREST,[vm]:i.NEAREST_MIPMAP_NEAREST,[ol]:i.NEAREST_MIPMAP_LINEAR,[ui]:i.LINEAR,[rh]:i.LINEAR_MIPMAP_NEAREST,[Fs]:i.LINEAR_MIPMAP_LINEAR},Pe={[Sm]:i.NEVER,[jf]:i.ALWAYS,[wm]:i.LESS,[$f]:i.LEQUAL,[Em]:i.EQUAL,[Kf]:i.GEQUAL,[Tm]:i.GREATER,[Am]:i.NOTEQUAL};function Ve(H,A){if(A.type===Oi&&t.has("OES_texture_float_linear")===!1&&(A.magFilter===ui||A.magFilter===rh||A.magFilter===ol||A.magFilter===Fs||A.minFilter===ui||A.minFilter===rh||A.minFilter===ol||A.minFilter===Fs)&&Ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(H,i.TEXTURE_WRAP_S,fe[A.wrapS]),i.texParameteri(H,i.TEXTURE_WRAP_T,fe[A.wrapT]),(H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY)&&i.texParameteri(H,i.TEXTURE_WRAP_R,fe[A.wrapR]),i.texParameteri(H,i.TEXTURE_MAG_FILTER,xn[A.magFilter]),i.texParameteri(H,i.TEXTURE_MIN_FILTER,xn[A.minFilter]),A.compareFunction&&(i.texParameteri(H,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(H,i.TEXTURE_COMPARE_FUNC,Pe[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Jn||A.minFilter!==ol&&A.minFilter!==Fs||A.type===Oi&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let ht=t.get("EXT_texture_filter_anisotropic");i.texParameterf(H,ht.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function qe(H,A){let ht=!1;H.__webglInit===void 0&&(H.__webglInit=!0,A.addEventListener("dispose",it),rt(A));let Ut=A.source,b=d.get(Ut);b===void 0&&(b={},d.set(Ut,b));let k=Tt(A);if(k!==H.__cacheKey){b[k]===void 0&&(b[k]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,ht=!0),b[k].usedTimes++;let F=b[H.__cacheKey];F!==void 0&&(b[H.__cacheKey].usedTimes--,F.usedTimes===0&&q(A)),H.__cacheKey=k,H.__webglTexture=b[k].texture}return ht}function Pt(H,A,ht){return Math.floor(Math.floor(H/ht)/A)}function Vt(H,A,ht,Ut){let k=H.updateRanges;if(k.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,ht,Ut,A.data);else{k.sort((V,K)=>V.start-K.start);let F=0;for(let V=1;V<k.length;V++){let K=k[F],at=k[V],Et=K.start+K.count,Dt=Pt(at.start,A.width,4),Lt=Pt(K.start,A.width,4);at.start<=Et+1&&Dt===Lt&&Pt(at.start+at.count-1,A.width,4)===Dt?K.count=Math.max(K.count,at.start+at.count-K.start):(++F,k[F]=at)}k.length=F+1;let W=e.getParameter(i.UNPACK_ROW_LENGTH),ot=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let V=0,K=k.length;V<K;V++){let at=k[V],Et=Math.floor(at.start/4),Dt=Math.ceil(at.count/4),Lt=Et%A.width,Jt=Math.floor(Et/A.width),Me=Dt,$=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,Lt,Jt,Me,$,ht,Ut,A.data)}H.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,W),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ot),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Zt(H,A,ht){let Ut=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(Ut=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(Ut=i.TEXTURE_3D);let b=qe(H,A),k=A.source;e.bindTexture(Ut,H.__webglTexture,i.TEXTURE0+ht);let F=n.get(k);if(k.version!==F.__version||b===!0){if(e.activeTexture(i.TEXTURE0+ht),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let $=rn.getPrimaries(rn.workingColorSpace),Wt=A.colorSpace===Bs?null:rn.getPrimaries(A.colorSpace),pe=A.colorSpace===Bs||$===Wt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let ot=E(A.image,!1,s.maxTextureSize);ot=Ae(A,ot);let mt=r.convert(A.format,A.colorSpace),V=r.convert(A.type),K=B(A.internalFormat,mt,V,A.normalized,A.colorSpace,A.isVideoTexture);Ve(Ut,A);let at,Et=A.mipmaps,Dt=A.isVideoTexture!==!0,Lt=F.__version===void 0||b===!0,Jt=k.dataReady,Me=L(A,ot);if(A.isDepthTexture)K=M(A.format===Os,A.type),Lt&&(Dt?e.texStorage2D(i.TEXTURE_2D,1,K,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,K,ot.width,ot.height,0,mt,V,null));else if(A.isDataTexture)if(Et.length>0){Dt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,K,Et[0].width,Et[0].height);for(let $=0,Wt=Et.length;$<Wt;$++)at=Et[$],Dt?Jt&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,mt,V,at.data):e.texImage2D(i.TEXTURE_2D,$,K,at.width,at.height,0,mt,V,at.data);A.generateMipmaps=!1}else Dt?(Lt&&e.texStorage2D(i.TEXTURE_2D,Me,K,ot.width,ot.height),Jt&&Vt(A,ot,mt,V)):e.texImage2D(i.TEXTURE_2D,0,K,ot.width,ot.height,0,mt,V,ot.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Dt&&Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,K,Et[0].width,Et[0].height,ot.depth);for(let $=0,Wt=Et.length;$<Wt;$++)if(at=Et[$],A.format!==$i)if(mt!==null)if(Dt){if(Jt)if(A.layerUpdates.size>0){let pe=rd(at.width,at.height,A.format,A.type);for(let At of A.layerUpdates){let Se=at.data.subarray(At*pe/at.data.BYTES_PER_ELEMENT,(At+1)*pe/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,At,at.width,at.height,1,mt,Se)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,ot.depth,mt,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,K,at.width,at.height,ot.depth,0,at.data,0,0);else Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,at.width,at.height,ot.depth,mt,V,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,K,at.width,at.height,ot.depth,0,mt,V,at.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{Dt&&Lt&&e.texStorage2D(i.TEXTURE_2D,Me,K,Et[0].width,Et[0].height);for(let $=0,Wt=Et.length;$<Wt;$++)at=Et[$],A.format!==$i?mt!==null?Dt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,mt,at.data):e.compressedTexImage2D(i.TEXTURE_2D,$,K,at.width,at.height,0,at.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?Jt&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,at.width,at.height,mt,V,at.data):e.texImage2D(i.TEXTURE_2D,$,K,at.width,at.height,0,mt,V,at.data)}else if(A.isDataArrayTexture)if(Dt){if(Lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Me,K,ot.width,ot.height,ot.depth),Jt)if(A.layerUpdates.size>0){let $=rd(ot.width,ot.height,A.format,A.type);for(let Wt of A.layerUpdates){let pe=ot.data.subarray(Wt*$/ot.data.BYTES_PER_ELEMENT,(Wt+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Wt,ot.width,ot.height,1,mt,V,pe)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,mt,V,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,ot.width,ot.height,ot.depth,0,mt,V,ot.data);else if(A.isData3DTexture)Dt?(Lt&&e.texStorage3D(i.TEXTURE_3D,Me,K,ot.width,ot.height,ot.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,mt,V,ot.data)):e.texImage3D(i.TEXTURE_3D,0,K,ot.width,ot.height,ot.depth,0,mt,V,ot.data);else if(A.isFramebufferTexture){if(Lt)if(Dt)e.texStorage2D(i.TEXTURE_2D,Me,K,ot.width,ot.height);else{let $=ot.width,Wt=ot.height;for(let pe=0;pe<Me;pe++)e.texImage2D(i.TEXTURE_2D,pe,K,$,Wt,0,mt,V,null),$>>=1,Wt>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in i){let $=i.canvas;if($.hasAttribute("layoutsubtree")||$.setAttribute("layoutsubtree","true"),ot.parentNode!==$){$.appendChild(ot),x.add(A),$.onpaint=Wt=>{let pe=Wt.changedElements;for(let At of x)pe.includes(At.image)&&(At.needsUpdate=!0)},$.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ot);else{let pe=i.RGBA,At=i.RGBA,Se=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,pe,At,Se,ot)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Et.length>0){if(Dt&&Lt){let $=De(Et[0]);e.texStorage2D(i.TEXTURE_2D,Me,K,$.width,$.height)}for(let $=0,Wt=Et.length;$<Wt;$++)at=Et[$],Dt?Jt&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,mt,V,at):e.texImage2D(i.TEXTURE_2D,$,K,mt,V,at);A.generateMipmaps=!1}else if(Dt){if(Lt){let $=De(ot);e.texStorage2D(i.TEXTURE_2D,Me,K,$.width,$.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,V,ot)}else e.texImage2D(i.TEXTURE_2D,0,K,mt,V,ot);N(A)&&A.mipmapsAutoUpdate===!0&&I(Ut),F.__version=k.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function ie(H,A,ht){if(A.image.length!==6)return;let Ut=qe(H,A),b=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+ht);let k=n.get(b);if(b.version!==k.__version||Ut===!0){e.activeTexture(i.TEXTURE0+ht);let F=rn.getPrimaries(rn.workingColorSpace),W=A.colorSpace===Bs?null:rn.getPrimaries(A.colorSpace),ot=A.colorSpace===Bs||F===W?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ot);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,V=A.image[0]&&A.image[0].isDataTexture,K=[];for(let At=0;At<6;At++)!mt&&!V?K[At]=E(A.image[At],!0,s.maxCubemapSize):K[At]=V?A.image[At].image:A.image[At],K[At]=Ae(A,K[At]);let at=K[0],Et=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),Lt=B(A.internalFormat,Et,Dt,A.normalized,A.colorSpace),Jt=A.isVideoTexture!==!0,Me=k.__version===void 0||Ut===!0,$=b.dataReady,Wt=L(A,at);Ve(i.TEXTURE_CUBE_MAP,A);let pe;if(A.isDepthTexture){if(Lt=M(A.format===Os,A.type),Me)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Lt,at.width,at.height);else for(let At=0;At<6;At++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Lt,at.width,at.height,0,Et,Dt,null)}else if(mt){Jt&&Me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Lt,at.width,at.height);for(let At=0;At<6;At++){pe=K[At].mipmaps;for(let Se=0;Se<pe.length;Se++){let gn=pe[Se];A.format!==$i?Et!==null?Jt?$&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,gn.width,gn.height,Et,gn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,Lt,gn.width,gn.height,0,gn.data):Ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,0,0,gn.width,gn.height,Et,Dt,gn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se,Lt,gn.width,gn.height,0,Et,Dt,gn.data)}}}else{if(pe=A.mipmaps,Jt&&Me){pe.length>0&&Wt++;let At=De(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Wt,Lt,At.width,At.height)}for(let At=0;At<6;At++)if(V){Jt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,K[At].width,K[At].height,Et,Dt,K[At].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Lt,K[At].width,K[At].height,0,Et,Dt,K[At].data);for(let Se=0;Se<pe.length;Se++){let pi=pe[Se].image[At].image;Jt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,pi.width,pi.height,Et,Dt,pi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,Lt,pi.width,pi.height,0,Et,Dt,pi.data)}}else{Jt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,Et,Dt,K[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Lt,Et,Dt,K[At]);for(let Se=0;Se<pe.length;Se++){let gn=pe[Se];Jt?$&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,0,0,Et,Dt,gn.image[At]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Se+1,Lt,Et,Dt,gn.image[At])}}}N(A)&&A.mipmapsAutoUpdate===!0&&I(i.TEXTURE_CUBE_MAP),k.__version=b.version,A.onUpdate&&A.onUpdate(A)}H.__version=A.version}function ee(H,A,ht,Ut,b,k){let F=r.convert(ht.format,ht.colorSpace),W=r.convert(ht.type),ot=B(ht.internalFormat,F,W,ht.normalized,ht.colorSpace),mt=n.get(A),V=n.get(ht);if(V.__renderTarget=A,!mt.__hasExternalTextures){let K=Math.max(1,A.width>>k),at=Math.max(1,A.height>>k);b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY?e.texImage3D(b,k,ot,K,at,A.depth,0,F,W,null):e.texImage2D(b,k,ot,K,at,0,F,W,null)}e.bindFramebuffer(i.FRAMEBUFFER,H),qt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ut,b,V.__webglTexture,0,Fe(A)):(b===i.TEXTURE_2D||b>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&b<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Ut,b,V.__webglTexture,k),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Oe(H,A,ht){if(i.bindRenderbuffer(i.RENDERBUFFER,H),A.depthBuffer){let Ut=A.depthTexture,b=Ut&&Ut.isDepthTexture?Ut.type:null,k=M(A.stencilBuffer,b),F=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;qt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),k,A.width,A.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),k,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,k,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,F,i.RENDERBUFFER,H)}else{let Ut=A.textures;for(let b=0;b<Ut.length;b++){let k=Ut[b],F=r.convert(k.format,k.colorSpace),W=r.convert(k.type),ot=B(k.internalFormat,F,W,k.normalized,k.colorSpace);qt(A)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Fe(A),ot,A.width,A.height):ht?i.renderbufferStorageMultisample(i.RENDERBUFFER,Fe(A),ot,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,ot,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ve(H,A,ht){let Ut=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,H),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let b=n.get(A.depthTexture);b.__renderTarget=A;let k=Ut?A.depthTexture.image[0]:A.depthTexture.image;(!b.__webglTexture||k.width!==A.width||k.height!==A.height)&&(k.width=A.width,k.height=A.height,A.depthTexture.needsUpdate=!0),Ut?oe(A.depthTexture,0):re(A.depthTexture,0);let F=b.__webglTexture,W=Fe(A),ot=Ut?i.TEXTURE_CUBE_MAP_POSITIVE_X+ht:i.TEXTURE_2D,mt=A.depthTexture.format===Os?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ls)qt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,F,0);else if(A.depthTexture.format===Os)qt(A)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,ot,F,0,W):i.framebufferTexture2D(i.FRAMEBUFFER,mt,ot,F,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function We(H){let A=n.get(H),ht=H.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==H.depthTexture){let Ut=H.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),Ut){let b=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,Ut.removeEventListener("dispose",b)};Ut.addEventListener("dispose",b),A.__depthDisposeCallback=b}A.__boundDepthTexture=Ut}if(H.depthTexture&&!A.__autoAllocateDepthBuffer)if(ht)for(let Ut=0;Ut<6;Ut++)ve(A.__webglFramebuffer[Ut],H,Ut);else H.texture.mipmaps.length>0?ve(A.__webglFramebuffer[0],H,0):ve(A.__webglFramebuffer,H,0);else if(ht){A.__webglDepthbuffer=[];for(let Ut=0;Ut<6;Ut++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[Ut]),A.__webglDepthbuffer[Ut]===void 0)A.__webglDepthbuffer[Ut]=i.createRenderbuffer(),Oe(A.__webglDepthbuffer[Ut],H,!1);else{let b=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=A.__webglDepthbuffer[Ut];i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,k)}}else if(H.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),Oe(A.__webglDepthbuffer,H,!1);else{let b=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,k=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,k),i.framebufferRenderbuffer(i.FRAMEBUFFER,b,i.RENDERBUFFER,k)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ke(H,A,ht){let Ut=n.get(H);A!==void 0&&ee(Ut.__webglFramebuffer,H,H.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ht!==void 0&&We(H)}function je(H){let A=H.texture,ht=n.get(H),Ut=n.get(A);H.addEventListener("dispose",u),rt(H);let b=H.textures,k=H.isWebGLCubeRenderTarget===!0,F=b.length>1;if(F||(Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture()),Ut.__version=A.version,a.memory.textures++),k){ht.__webglFramebuffer=[];for(let W=0;W<6;W++)if(A.mipmaps.length>0){ht.__webglFramebuffer[W]=[];for(let ot=0;ot<A.mipmaps.length;ot++)ht.__webglFramebuffer[W][ot]=i.createFramebuffer()}else ht.__webglFramebuffer[W]=i.createFramebuffer()}else{if(A.mipmaps.length>0){ht.__webglFramebuffer=[];for(let W=0;W<A.mipmaps.length;W++)ht.__webglFramebuffer[W]=i.createFramebuffer()}else ht.__webglFramebuffer=i.createFramebuffer();if(F)for(let W=0,ot=b.length;W<ot;W++){let mt=n.get(b[W]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(H.samples>0&&qt(H)===!1){ht.__webglMultisampledFramebuffer=i.createFramebuffer(),ht.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,ht.__webglMultisampledFramebuffer);for(let W=0;W<b.length;W++){let ot=b[W];ht.__webglColorRenderbuffer[W]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ht.__webglColorRenderbuffer[W]);let mt=r.convert(ot.format,ot.colorSpace),V=r.convert(ot.type),K=B(ot.internalFormat,mt,V,ot.normalized,ot.colorSpace,H.isXRRenderTarget===!0),at=Fe(H);i.renderbufferStorageMultisample(i.RENDERBUFFER,at,K,H.width,H.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+W,i.RENDERBUFFER,ht.__webglColorRenderbuffer[W])}i.bindRenderbuffer(i.RENDERBUFFER,null),H.depthBuffer&&(ht.__webglDepthRenderbuffer=i.createRenderbuffer(),Oe(ht.__webglDepthRenderbuffer,H,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(k){e.bindTexture(i.TEXTURE_CUBE_MAP,Ut.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,A);for(let W=0;W<6;W++)if(A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)ee(ht.__webglFramebuffer[W][ot],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,ot);else ee(ht.__webglFramebuffer[W],H,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+W,0);N(A)?I(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(F){for(let W=0,ot=b.length;W<ot;W++){let mt=b[W],V=n.get(mt),K=i.TEXTURE_2D;(H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(K=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,V.__webglTexture),Ve(K,mt),ee(ht.__webglFramebuffer,H,mt,i.COLOR_ATTACHMENT0+W,K,0),N(mt)&&I(K)}e.unbindTexture()}else{let W=i.TEXTURE_2D;if((H.isWebGL3DRenderTarget||H.isWebGLArrayRenderTarget)&&(W=H.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(W,Ut.__webglTexture),Ve(W,A),A.mipmaps.length>0)for(let ot=0;ot<A.mipmaps.length;ot++)ee(ht.__webglFramebuffer[ot],H,A,i.COLOR_ATTACHMENT0,W,ot);else ee(ht.__webglFramebuffer,H,A,i.COLOR_ATTACHMENT0,W,0);N(A)?I(W):A.mipmaps.length>0&&i.texParameteri(W,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}H.depthBuffer&&We(H)}function et(H){let A=H.textures;for(let ht=0,Ut=A.length;ht<Ut;ht++){let b=A[ht];if(N(b)&&b.mipmapsAutoUpdate===!0){let k=X(H),F=n.get(b).__webglTexture;e.bindTexture(k,F),I(k),e.unbindTexture()}}}let Tn=[];function Te(H){if(H.samples>0){if(qt(H)===!1){let A=H.textures,ht=H.width,Ut=H.height,b=i.COLOR_BUFFER_BIT,k=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=n.get(H),W=A.length>1;if(W)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,F.__webglMultisampledFramebuffer),H.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(H.resolveDepthBuffer&&(H.depthBuffer&&(b|=i.DEPTH_BUFFER_BIT),H.stencilBuffer&&H.resolveStencilBuffer&&(b|=i.STENCIL_BUFFER_BIT)),W){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,F.__webglColorRenderbuffer[mt]);let V=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,V,0)}i.blitFramebuffer(0,0,ht,Ut,0,0,ht,Ut,b,i.NEAREST),c===!0&&(Tn.length=0,Tn.push(i.COLOR_ATTACHMENT0+mt),H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&Tn.push(k),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Tn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),W)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,F.__webglColorRenderbuffer[mt]);let V=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,V,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,F.__webglMultisampledFramebuffer)}else if(H.depthBuffer&&H.storeMultisampledDepthBuffer===!1&&c){let A=H.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Fe(H){return Math.min(s.maxSamples,H.samples)}function qt(H){let A=n.get(H);return H.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function He(H){let A=a.render.frame;p.get(H)!==A&&(p.set(H,A),H.update())}function Ae(H,A){let ht=H.colorSpace,Ut=H.format,b=H.type;return H.isCompressedTexture===!0||H.isVideoTexture===!0||ht!==Ao&&ht!==Bs&&(rn.getTransfer(ht)===pn?(Ut!==$i||b!==yi)&&Ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ne("WebGLTextures: Unsupported texture color space:",ht)),A}function De(H){return typeof HTMLImageElement<"u"&&H instanceof HTMLImageElement?(h.width=H.naturalWidth||H.width,h.height=H.naturalHeight||H.height):typeof VideoFrame<"u"&&H instanceof VideoFrame?(h.width=H.displayWidth,h.height=H.displayHeight):(h.width=H.width,h.height=H.height),h}this.allocateTextureUnit=Ce,this.resetTextureUnits=St,this.getTextureUnits=Rt,this.setTextureUnits=me,this.setTexture2D=re,this.setTexture2DArray=ge,this.setTexture3D=Ie,this.setTextureCube=oe,this.rebindTextures=Ke,this.setupRenderTarget=je,this.updateRenderTargetMipmap=et,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=We,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=qt,this.dispose=U}function t2(i,t){function e(n,s=Bs){let r,a=rn.getTransfer(s);if(n===yi)return i.UNSIGNED_BYTE;if(n===oh)return i.UNSIGNED_SHORT_4_4_4_4;if(n===lh)return i.UNSIGNED_SHORT_5_5_5_1;if(n===qf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Wf)return i.BYTE;if(n===Xf)return i.SHORT;if(n===za)return i.UNSIGNED_SHORT;if(n===ah)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Oi)return i.FLOAT;if(n===Ji)return i.HALF_FLOAT;if(n===Zf)return i.ALPHA;if(n===Jf)return i.RGB;if(n===$i)return i.RGBA;if(n===Ls)return i.DEPTH_COMPONENT;if(n===Os)return i.DEPTH_STENCIL;if(n===ch)return i.RED;if(n===hh)return i.RED_INTEGER;if(n===lr)return i.RG;if(n===uh)return i.RG_INTEGER;if(n===fh)return i.RGBA_INTEGER;if(n===ll||n===cl||n===hl||n===ul)if(a===pn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ll)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ll)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hl)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ul)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===dh||n===ph||n===mh||n===gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===dh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xh||n===_h||n===vh||n===yh||n===bh||n===fl||n===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xh||n===_h)return a===pn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yh)return r.COMPRESSED_R11_EAC;if(n===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(n===fl)return r.COMPRESSED_RG11_EAC;if(n===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Sh||n===wh||n===Eh||n===Th||n===Ah||n===Rh||n===Ch||n===Ph||n===Ih||n===Lh||n===Dh||n===Nh||n===Uh||n===Fh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Sh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Th)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ah)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Rh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ch)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ph)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ih)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Dh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fh)return a===pn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Oh||n===Bh||n===kh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Oh)return a===pn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Bh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===kh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===zh||n===Hh||n===dl||n===Gh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Hh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Gh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var e2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n2=`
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

}`,pd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ho(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new fs({vertexShader:e2,fragmentShader:n2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new sn(new Ns(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},md=class extends ls{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,p=null,x=null,g=null,d=null,y=null,C=typeof XRWebGLBinding<"u",v=new pd,_={},E=e.getContextAttributes(),N=null,I=null,X=[],B=[],M=new Ht,L=null,rt=null,J=new ti;J.viewport=new yn;let it=new ti;it.viewport=new yn;let u=[J,it],xt=new nh,R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Tt){let re=X[Tt];return re===void 0&&(re=new Ea,X[Tt]=re),re.getTargetRaySpace()},this.getControllerGrip=function(Tt){let re=X[Tt];return re===void 0&&(re=new Ea,X[Tt]=re),re.getGripSpace()},this.getHand=function(Tt){let re=X[Tt];return re===void 0&&(re=new Ea,X[Tt]=re),re.getHandSpace()};function Z(Tt){let re=B.indexOf(Tt.inputSource);if(re===-1)return;let ge=X[re];ge!==void 0&&(ge.update(Tt.inputSource,Tt.frame,h||a),ge.dispatchEvent({type:Tt.type,data:Tt.inputSource}))}function q(){s.removeEventListener("select",Z),s.removeEventListener("selectstart",Z),s.removeEventListener("selectend",Z),s.removeEventListener("squeeze",Z),s.removeEventListener("squeezestart",Z),s.removeEventListener("squeezeend",Z),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Bt);for(let Tt=0;Tt<X.length;Tt++){let re=B[Tt];re!==null&&(B[Tt]=null,X[Tt].disconnect(re))}R=null,U=null,v.reset();for(let Tt in _)delete _[Tt];if(t.setRenderTarget(N),d=null,g=null,x=null,s=null,I=null,Ce.stop(),n.isPresenting=!1,t.setPixelRatio(L),t.setSize(M.width,M.height,!1),rt!==null){let Tt=rt.camera;Tt.fov=rt.fov,Tt.zoom=rt.zoom,Tt.updateProjectionMatrix(),rt=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Tt){r=Tt,n.isPresenting===!0&&Ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Tt){o=Tt,n.isPresenting===!0&&Ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Tt){h=Tt},this.getBaseLayer=function(){return g!==null?g:d},this.getBinding=function(){return x===null&&C&&(x=new XRWebGLBinding(s,e)),x},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(Tt){if(s=Tt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",Z),s.addEventListener("selectstart",Z),s.addEventListener("selectend",Z),s.addEventListener("squeeze",Z),s.addEventListener("squeezestart",Z),s.addEventListener("squeezeend",Z),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Bt),E.xrCompatible!==!0&&await e.makeXRCompatible(),L=t.getPixelRatio(),t.getSize(M),C&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ie=null,oe=null;E.depth&&(oe=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ge=E.stencil?Os:Ls,Ie=E.stencil?Br:Zi);let fe={colorFormat:e.RGBA8,depthFormat:oe,scaleFactor:r};x=this.getBinding(),g=x.createProjectionLayer(fe),s.updateRenderState({layers:[g]}),t.setPixelRatio(1),t.setSize(g.textureWidth,g.textureHeight,!1),I=new di(g.textureWidth,g.textureHeight,{format:$i,type:yi,depthTexture:new Ds(g.textureWidth,g.textureHeight,Ie,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}else{let ge={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,ge),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),I=new di(d.framebufferWidth,d.framebufferHeight,{format:$i,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ce.setContext(s),Ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Bt(Tt){for(let re=0;re<Tt.removed.length;re++){let ge=Tt.removed[re],Ie=B.indexOf(ge);Ie>=0&&(B[Ie]=null,X[Ie].disconnect(ge))}for(let re=0;re<Tt.added.length;re++){let ge=Tt.added[re],Ie=B.indexOf(ge);if(Ie===-1){for(let fe=0;fe<X.length;fe++)if(fe>=B.length){B.push(ge),Ie=fe;break}else if(B[fe]===null){B[fe]=ge,Ie=fe;break}if(Ie===-1)break}let oe=X[Ie];oe&&oe.connect(ge)}}function yt(Tt,re){re===null?Tt.matrixWorld.copy(Tt.matrix):Tt.matrixWorld.multiplyMatrices(re.matrixWorld,Tt.matrix),Tt.matrixWorldInverse.copy(Tt.matrixWorld).invert()}this.updateCamera=function(Tt){if(s===null)return;let re=Tt.near,ge=Tt.far;v.texture!==null&&(v.depthNear>0&&(re=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),xt.near=it.near=J.near=re,xt.far=it.far=J.far=ge,(R!==xt.near||U!==xt.far)&&(s.updateRenderState({depthNear:xt.near,depthFar:xt.far}),R=xt.near,U=xt.far),xt.layers.mask=Tt.layers.mask|6,J.layers.mask=xt.layers.mask&-5,it.layers.mask=xt.layers.mask&-3;let Ie=Tt.parent,oe=xt.cameras;yt(xt,Ie);for(let fe=0;fe<oe.length;fe++)yt(oe[fe],Ie);xt.projectionMatrix.copy(J.projectionMatrix),xt.projectionMatrixInverse.copy(J.projectionMatrixInverse),rt===null&&Tt.isPerspectiveCamera&&(rt={camera:Tt,fov:Tt.fov,zoom:Tt.zoom}),St(Tt,xt,Ie)};function St(Tt,re,ge){ge===null?Tt.matrix.copy(re.matrixWorld):(Tt.matrix.copy(ge.matrixWorld),Tt.matrix.invert(),Tt.matrix.multiply(re.matrixWorld)),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.updateMatrixWorld(!0),Tt.projectionMatrix.copy(re.projectionMatrix),Tt.projectionMatrixInverse.copy(re.projectionMatrixInverse),Tt.isPerspectiveCamera&&(Tt.fov=Lc*2*Math.atan(1/Tt.projectionMatrix.elements[5]),Tt.zoom=1)}this.getCamera=function(){return xt},this.getFoveation=function(){if(!(g===null&&d===null))return c},this.setFoveation=function(Tt){c=Tt,g!==null&&(g.fixedFoveation=Tt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Tt)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(xt)},this.getCameraTexture=function(Tt){return _[Tt]};let Rt=null;function me(Tt,re){if(p=re.getViewerPose(h||a),y=re,p!==null){let ge=p.views;d!==null&&(t.setRenderTargetFramebuffer(I,d.framebuffer),t.setRenderTarget(I));let Ie=!1;ge.length!==xt.cameras.length&&(xt.cameras.length=0,Ie=!0);for(let Pe=0;Pe<ge.length;Pe++){let Ve=ge[Pe],qe=null;if(d!==null)qe=d.getViewport(Ve);else{let Vt=x.getViewSubImage(g,Ve);qe=Vt.viewport,Pe===0&&(t.setRenderTargetTextures(I,Vt.colorTexture,Vt.depthStencilTexture),t.setRenderTarget(I))}let Pt=u[Pe];Pt===void 0&&(Pt=new ti,Pt.layers.enable(Pe),Pt.viewport=new yn,u[Pe]=Pt),Pt.matrix.fromArray(Ve.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(Ve.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(qe.x,qe.y,qe.width,qe.height),Pe===0&&(xt.matrix.copy(Pt.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale)),Ie===!0&&xt.cameras.push(Pt)}let oe=s.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&C){x=n.getBinding();let Pe=x.getDepthInformation(ge[0]);Pe&&Pe.isValid&&Pe.texture&&v.init(Pe,s.renderState)}if(oe&&oe.includes("camera-access")&&C){t.state.unbindTexture(),x=n.getBinding();for(let Pe=0;Pe<ge.length;Pe++){let Ve=ge[Pe].camera;if(Ve){let qe=_[Ve];qe||(qe=new Ho,_[Ve]=qe);let Pt=x.getCameraImage(Ve);qe.sourceTexture=Pt}}}}for(let ge=0;ge<X.length;ge++){let Ie=B[ge],oe=X[ge];Ie!==null&&oe!==void 0&&oe.update(Ie,re,h||a)}Rt&&Rt(Tt,re),re.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:re}),y=null}let Ce=new u0;Ce.setAnimationLoop(me),this.setAnimationLoop=function(Tt){Rt=Tt},this.dispose=function(){}}},i2=new un,b0=new ze;b0.set(-1,0,0,0,1,0,0,0,1);function s2(i,t){function e(v,_){v.matrixAutoUpdate===!0&&v.updateMatrix(),_.value.copy(v.matrix)}function n(v,_){_.color.getRGB(v.fogColor.value,nd(i)),_.isFog?(v.fogNear.value=_.near,v.fogFar.value=_.far):_.isFogExp2&&(v.fogDensity.value=_.density)}function s(v,_,E,N,I){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(v,_):_.isMeshLambertMaterial?(r(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(v,_),x(v,_)):_.isMeshPhongMaterial?(r(v,_),p(v,_),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(v,_),g(v,_),_.isMeshPhysicalMaterial&&d(v,_,I)):_.isMeshMatcapMaterial?(r(v,_),y(v,_)):_.isMeshDepthMaterial?r(v,_):_.isMeshDistanceMaterial?(r(v,_),C(v,_)):_.isMeshNormalMaterial?r(v,_):_.isLineBasicMaterial?(a(v,_),_.isLineDashedMaterial&&o(v,_)):_.isPointsMaterial?c(v,_,E,N):_.isSpriteMaterial?h(v,_):_.isShadowMaterial?(v.color.value.copy(_.color),v.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(v,_){v.opacity.value=_.opacity,_.color&&v.diffuse.value.copy(_.color),_.emissive&&v.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.bumpMap&&(v.bumpMap.value=_.bumpMap,e(_.bumpMap,v.bumpMapTransform),v.bumpScale.value=_.bumpScale,_.side===ii&&(v.bumpScale.value*=-1)),_.normalMap&&(v.normalMap.value=_.normalMap,e(_.normalMap,v.normalMapTransform),v.normalScale.value.copy(_.normalScale),_.side===ii&&v.normalScale.value.negate()),_.displacementMap&&(v.displacementMap.value=_.displacementMap,e(_.displacementMap,v.displacementMapTransform),v.displacementScale.value=_.displacementScale,v.displacementBias.value=_.displacementBias),_.emissiveMap&&(v.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,v.emissiveMapTransform)),_.specularMap&&(v.specularMap.value=_.specularMap,e(_.specularMap,v.specularMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest);let E=t.get(_),N=E.envMap,I=E.envMapRotation;N&&(v.envMap.value=N,v.envMapRotation.value.setFromMatrix4(i2.makeRotationFromEuler(I)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(b0),v.reflectivity.value=_.reflectivity,v.ior.value=_.ior,v.refractionRatio.value=_.refractionRatio),_.lightMap&&(v.lightMap.value=_.lightMap,v.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,v.lightMapTransform)),_.aoMap&&(v.aoMap.value=_.aoMap,v.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,v.aoMapTransform))}function a(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform))}function o(v,_){v.dashSize.value=_.dashSize,v.totalSize.value=_.dashSize+_.gapSize,v.scale.value=_.scale}function c(v,_,E,N){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.size.value=_.size*E,v.scale.value=N*.5,_.map&&(v.map.value=_.map,e(_.map,v.uvTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function h(v,_){v.diffuse.value.copy(_.color),v.opacity.value=_.opacity,v.rotation.value=_.rotation,_.map&&(v.map.value=_.map,e(_.map,v.mapTransform)),_.alphaMap&&(v.alphaMap.value=_.alphaMap,e(_.alphaMap,v.alphaMapTransform)),_.alphaTest>0&&(v.alphaTest.value=_.alphaTest)}function p(v,_){v.specular.value.copy(_.specular),v.shininess.value=Math.max(_.shininess,1e-4)}function x(v,_){_.gradientMap&&(v.gradientMap.value=_.gradientMap)}function g(v,_){v.metalness.value=_.metalness,_.metalnessMap&&(v.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,v.metalnessMapTransform)),v.roughness.value=_.roughness,_.roughnessMap&&(v.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,v.roughnessMapTransform)),_.envMap&&(v.envMapIntensity.value=_.envMapIntensity)}function d(v,_,E){v.ior.value=_.ior,_.diffuseRoughness>0&&(v.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),_.sheen>0&&(v.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),v.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(v.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,v.sheenColorMapTransform)),_.sheenRoughnessMap&&(v.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,v.sheenRoughnessMapTransform))),_.clearcoat>0&&(v.clearcoat.value=_.clearcoat,v.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(v.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,v.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(v.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===ii&&v.clearcoatNormalScale.value.negate())),_.dispersion>0&&(v.dispersion.value=_.dispersion),_.retroreflectivity>0&&(v.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(v.iridescence.value=_.iridescence,v.iridescenceIOR.value=_.iridescenceIOR,v.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(v.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,v.iridescenceMapTransform)),_.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),_.transmission>0&&(v.transmission.value=_.transmission,v.transmissionSamplerMap.value=E.texture,v.transmissionSamplerSize.value.set(E.width,E.height),_.transmissionMap&&(v.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,v.transmissionMapTransform)),v.thickness.value=_.thickness,_.thicknessMap&&(v.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=_.attenuationDistance,v.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(v.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(v.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=_.specularIntensity,v.specularColor.value.copy(_.specularColor),_.specularColorMap&&(v.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,v.specularColorMapTransform)),_.specularIntensityMap&&(v.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,v.specularIntensityMapTransform))}function y(v,_){_.matcap&&(v.matcap.value=_.matcap)}function C(v,_){let E=t.get(_).light;v.referencePosition.value.setFromMatrixPosition(E.matrixWorld),v.nearDistance.value=E.shadow.camera.near,v.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function r2(i,t,e,n){let s={},r={};function a(E,N){let I=N.program;n.uniformBlockBinding(E,I,s[E.id])}function o(E,N){let I=s[E.id];I===void 0&&(y(E),I=c(E),s[E.id]=I,E.addEventListener("dispose",v));let X=N.program;n.updateUBOMapping(E,X);let B=t.render.frame;r[E.id]!==B&&(h(E),r[E.id]=B)}function c(E){let N=i.createBuffer(),I=E.__size,X=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,I,X),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function h(E){let N=s[E.id],I=E.uniforms,X=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let B=0,M=I.length;B<M;B++){let L=I[B];if(Array.isArray(L))for(let rt=0,J=L.length;rt<J;rt++)p(L[rt],B,rt,X);else p(L,B,0,X)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,N,I,X){if(g(E,N,I,X)===!0){let B=E.__offset,M=E.value;if(Array.isArray(M)){let L=0;for(let rt=0;rt<M.length;rt++){let J=M[rt],it=C(J,!0);x(J,E.__data,L),L+=it.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,B,E.__data)}}function x(E,N,I){typeof E=="number"||typeof E=="boolean"?N[I]=E:E.isMatrix3?(N[I]=E.elements[0],N[I+1]=E.elements[1],N[I+2]=E.elements[2],N[I+3]=0,N[I+4]=E.elements[3],N[I+5]=E.elements[4],N[I+6]=E.elements[5],N[I+7]=0,N[I+8]=E.elements[6],N[I+9]=E.elements[7],N[I+10]=E.elements[8],N[I+11]=0):ArrayBuffer.isView(E)?N.set(E.subarray(0,N.length-I),I):E.toArray(N,I)}function g(E,N,I,X){let B=E.value,M=N+"_"+I;if(Array.isArray(B)){X[M]===void 0&&(X[M]=[]);let L=X[M],rt=!1;for(let J=0;J<B.length;J++)d(B[J],L,J)===!0&&(rt=!0);return rt}return d(B,X,M)}function d(E,N,I){if(N[I]===void 0)return typeof E=="number"||typeof E=="boolean"?N[I]=E:ArrayBuffer.isView(E)?N[I]=E.slice():N[I]=E.clone(),!0;{let X=N[I];if(typeof E=="number"||typeof E=="boolean"){if(X!==E)return N[I]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(X.equals(E)===!1)return X.copy(E),!0}}return!1}function y(E){let N=E.uniforms,I=0,X=16;for(let M=0,L=N.length;M<L;M++){let rt=Array.isArray(N[M])?N[M]:[N[M]];for(let J=0,it=rt.length;J<it;J++){let u=rt[J],xt=Array.isArray(u.value)?u.value:[u.value],R=Array.isArray(N[M])||Array.isArray(u.value),U=I;for(let q=0,Bt=xt.length;q<Bt;q++){let yt=xt[q],St=C(yt,R),Rt=I%X,me=Rt%St.boundary,Ce=Rt+me;I+=me,Ce!==0&&X-Ce<St.storage&&(I+=X-Ce),q===0&&(U=I),I+=St.storage}let Z=u.type==="int"?Int32Array:u.type==="uint"?Uint32Array:Float32Array;u.__data=new Z((I-U)/Float32Array.BYTES_PER_ELEMENT),u.__offset=U}}let B=I%X;return B>0&&(I+=X-B),E.__size=I,E.__cache={},this}function C(E,N){let I={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(I.boundary=4,I.storage=4):E.isVector2?(I.boundary=8,I.storage=8):E.isVector3||E.isColor?(I.boundary=16,I.storage=12):E.isVector4?(I.boundary=16,I.storage=16):E.isMatrix3?(I.boundary=16,I.storage=48):E.isMatrix4?(I.boundary=16,I.storage=64):E.isTexture?Ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(I.boundary=16,I.storage=E.byteLength):Ue("WebGLRenderer: Unsupported uniform value type.",E),N===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function v(E){let N=E.target;N.removeEventListener("dispose",v),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function _(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:_}}var a2=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ps=null;function o2(){return ps===null&&(ps=new Bo(a2,16,16,lr,Ji),ps.name="DFG_LUT",ps.minFilter=ui,ps.magFilter=ui,ps.wrapS=os,ps.wrapT=os,ps.generateMipmaps=!1,ps.needsUpdate=!0),ps}var qh=class{constructor(t={}){let{canvas:e=Rm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:p="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:g=!1,outputBufferType:d=yi}=t;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let C=d,v=new Set([fh,uh,hh]),_=new Set([yi,Zi,za,Br,oh,lh]),E=new Uint32Array(4),N=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[]},X=null,B=null,M=[],L=[],rt=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ds,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let J=this,it=!1,u=null,xt=null,R=null,U=null;this._outputColorSpace=Qn;let Z=0,q=0,Bt=null,yt=-1,St=null,Rt=new yn,me=new yn,Ce=null,Tt=new ke(0),re=0,ge=e.width,Ie=e.height,oe=1,fe=null,xn=null,Pe=new yn(0,0,ge,Ie),Ve=new yn(0,0,ge,Ie),qe=!1,Pt=new ir,Vt=new Fc,Zt=!1,ie=!1,ee=new un,Oe=new nt,ve=new yn,We={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ke=!1;function je(){return Bt===null?oe:1}let et=n;function Tn(P,tt){return e.getContext(P,tt)}let Te,Fe,qt,He,Ae,De,H,A,ht,Ut,b,k,F,W,ot,mt,V,K,at,Et,Dt,Lt,Jt;try{let P={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:p,failIfMajorPerformanceCaveat:x};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Wt,!1),e.addEventListener("webglcontextrestored",pe,!1),e.addEventListener("webglcontextcreationerror",At,!1),et===null){let tt="webgl2";if(et=Tn(tt,P),et===null)throw Tn(tt)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Me()}catch(P){throw e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Ne("WebGLRenderer: "+P.message),P}function Me(){Te=new _v(et),Te.init(),Dt=new t2(et,Te),Fe=new ov(et,Te,t,Dt),qt=new jy(et,Te),Fe.reversedDepthBuffer&&g&&qt.buffers.depth.setReversed(!0),xt=et.createFramebuffer(),R=et.createFramebuffer(),U=et.createFramebuffer(),He=new bv(et),Ae=new By,De=new Qy(et,Te,qt,Ae,Fe,Dt,He),H=new xv(J),A=new S1(et),Lt=new rv(et,A),ht=new vv(et,A,He,Lt),Ut=new Sv(et,ht,A,Lt,He),K=new Mv(et,Fe,De),ot=new lv(Ae),b=new Oy(J,H,Te,Fe,Lt,ot),k=new s2(J,Ae),F=new zy,W=new qy(Te),V=new sv(J,H,qt,Ut,y,c),mt=new Ky(J,Ut,Fe),Jt=new r2(et,He,Fe,qt),at=new av(et,Te,He),Et=new yv(et,Te,He),He.programs=b.programs,J.capabilities=Fe,J.extensions=Te,J.properties=Ae,J.renderLists=F,J.shadowMap=mt,J.state=qt,J.info=He}C!==yi&&(rt=new Ev(C,e.width,e.height,o,s,r));let $=new md(J,et);this.xr=$,this.getContext=function(){return et},this.getContextAttributes=function(){return et.getContextAttributes()},this.forceContextLoss=function(){let P=Te.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Te.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return oe},this.setPixelRatio=function(P){P!==void 0&&(oe=P,this.setSize(ge,Ie,!1))},this.getSize=function(P){return P.set(ge,Ie)},this.setSize=function(P,tt,pt=!0){if($.isPresenting){Ue("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=P,Ie=tt,e.width=Math.floor(P*oe),e.height=Math.floor(tt*oe),pt===!0&&(e.style.width=P+"px",e.style.height=tt+"px"),rt!==null&&rt.setSize(e.width,e.height),this.setViewport(0,0,P,tt)},this.getDrawingBufferSize=function(P){return P.set(ge*oe,Ie*oe).floor()},this.setDrawingBufferSize=function(P,tt,pt){ge=P,Ie=tt,oe=pt,e.width=Math.floor(P*pt),e.height=Math.floor(tt*pt),this.setViewport(0,0,P,tt)},this.setEffects=function(P){if(C===yi){Ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let tt=0;tt<P.length;tt++)if(P[tt].isOutputPass===!0){Ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}rt.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(Rt)},this.getViewport=function(P){return P.copy(Pe)},this.setViewport=function(P,tt,pt,ut){P.isVector4?Pe.set(P.x,P.y,P.z,P.w):Pe.set(P,tt,pt,ut),qt.viewport(Rt.copy(Pe).multiplyScalar(je()).round())},this.getScissor=function(P){return P.copy(Ve)},this.setScissor=function(P,tt,pt,ut){P.isVector4?Ve.set(P.x,P.y,P.z,P.w):Ve.set(P,tt,pt,ut),qt.scissor(me.copy(Ve).multiplyScalar(je()).round())},this.getScissorTest=function(){return qe},this.setScissorTest=function(P){qt.setScissorTest(qe=P)},this.setOpaqueSort=function(P){fe=P},this.setTransparentSort=function(P){xn=P},this.getClearColor=function(P){return P.copy(V.getClearColor())},this.setClearColor=function(){V.setClearColor(...arguments)},this.getClearAlpha=function(){return V.getClearAlpha()},this.setClearAlpha=function(){V.setClearAlpha(...arguments)},this.clear=function(P=!0,tt=!0,pt=!0){let ut=0;if(P){let ft=!1;if(Bt!==null){let $t=Bt.texture.format;ft=v.has($t)}if(ft){let $t=Bt.texture.type,_e=_.has($t),te=V.getClearColor(),le=V.getClearAlpha(),ye=te.r,Be=te.g,Ye=te.b;_e?(E[0]=ye,E[1]=Be,E[2]=Ye,E[3]=le,et.clearBufferuiv(et.COLOR,0,E)):(N[0]=ye,N[1]=Be,N[2]=Ye,N[3]=le,et.clearBufferiv(et.COLOR,0,N))}else ut|=et.COLOR_BUFFER_BIT}tt&&(ut|=et.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),pt&&(ut|=et.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ut!==0&&et.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),u=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Wt,!1),e.removeEventListener("webglcontextrestored",pe,!1),e.removeEventListener("webglcontextcreationerror",At,!1),V.dispose(),F.dispose(),W.dispose(),De.dispose(),Ae.dispose(),H.dispose(),Ut.dispose(),ht.dispose(),Lt.dispose(),Jt.dispose(),b.dispose(),$.dispose(),$.removeEventListener("sessionstart",xs),$.removeEventListener("sessionend",yl),oi.stop()};function Wt(P){P.preventDefault(),Po("WebGLRenderer: Context Lost."),it=!0}function pe(){Po("WebGLRenderer: Context Restored."),it=!1;let P=He.autoReset,tt=mt.enabled,pt=mt.autoUpdate,ut=mt.needsUpdate,ft=mt.type;Me(),He.autoReset=P,mt.enabled=tt,mt.autoUpdate=pt,mt.needsUpdate=ut,mt.type=ft}function At(P){Ne("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function Se(P){let tt=P.target;tt.removeEventListener("dispose",Se),gn(tt)}function gn(P){pi(P),Ae.remove(P)}function pi(P){let tt=Ae.get(P).programs;tt!==void 0&&(tt.forEach(function(pt){b.releaseProgram(pt)}),P.isShaderMaterial&&b.releaseShaderCache(P))}this.renderBufferDirect=function(P,tt,pt,ut,ft,$t){tt===null&&(tt=We);let _e=ft.isMesh&&ft.matrixWorld.determinantAffine()<0,te=ji(P,tt,pt,ut,ft);qt.setMaterial(ut,_e);let le=pt.index,ye=1;if(ut.wireframe===!0){if(le=ht.getWireframeAttribute(pt),le===void 0)return;ye=2}let Be=pt.drawRange,Ye=pt.attributes.position,xe=Be.start*ye,tn=(Be.start+Be.count)*ye;$t!==null&&(xe=Math.max(xe,$t.start*ye),tn=Math.min(tn,($t.start+$t.count)*ye)),le!==null?(xe=Math.max(xe,0),tn=Math.min(tn,le.count)):Ye!=null&&(xe=Math.max(xe,0),tn=Math.min(tn,Ye.count));let Qe=tn-xe;if(Qe<0||Qe===1/0)return;Lt.setup(ft,ut,te,pt,le);let ln,fn=at;if(le!==null&&(ln=A.get(le),fn=Et,fn.setIndex(ln)),ft.isMesh)ut.wireframe===!0?(qt.setLineWidth(ut.wireframeLinewidth*je()),fn.setMode(et.LINES)):fn.setMode(et.TRIANGLES);else if(ft.isLine){let Hn=ut.linewidth;Hn===void 0&&(Hn=1),qt.setLineWidth(Hn*je()),ft.isLineSegments?fn.setMode(et.LINES):ft.isLineLoop?fn.setMode(et.LINE_LOOP):fn.setMode(et.LINE_STRIP)}else ft.isPoints?fn.setMode(et.POINTS):ft.isSprite&&fn.setMode(et.TRIANGLES);if(ft.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))fn.renderMultiDraw(ft._multiDrawStarts,ft._multiDrawCounts,ft._multiDrawCount);else{let Hn=ft._multiDrawStarts,de=ft._multiDrawCounts,Gn=ft._multiDrawCount,$e=le?A.get(le).bytesPerElement:1,Vn=Ae.get(ut).currentProgram.getUniforms();for(let In=0;In<Gn;In++)Vn.setValue(et,"_gl_DrawID",In),fn.render(Hn[In]/$e,de[In])}else if(ft.isInstancedMesh)fn.renderInstances(xe,Qe,ft.count);else if(pt.isInstancedBufferGeometry){let Hn=pt._maxInstanceCount!==void 0?pt._maxInstanceCount:1/0,de=Math.min(pt.instanceCount,Hn);fn.renderInstances(xe,Qe,de)}else fn.render(xe,Qe)};function gs(P,tt,pt,ut){u!==null&&P.isNodeMaterial&&u.setObject(ut,P),Zt===!0&&ot.setState(P,pt,!1),P.transparent===!0&&P.side===$n&&P.forceSinglePass===!1?(P.side=ii,P.needsUpdate=!0,Ki(P,tt,ut),P.side=or,P.needsUpdate=!0,Ki(P,tt,ut),P.side=$n):Ki(P,tt,ut)}this.compile=function(P,tt,pt=null){pt===null&&(pt=P),u!==null&&u.renderStart(P,tt,pt),B=W.get(pt),B.init(tt),L.push(B),pt.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(B.pushLight(ft),ft.castShadow&&B.pushShadow(ft))}),P!==pt&&P.traverseVisible(function(ft){ft.isLight&&ft.layers.test(tt.layers)&&(B.pushLight(ft),ft.castShadow&&B.pushShadow(ft))}),B.setupLights(),u!==null&&u.updateLights(B.state.lightsArray),ie=this.localClippingEnabled,Zt=ot.init(this.clippingPlanes,ie),Zt===!0&&ot.setGlobalState(this.clippingPlanes,tt),u!==null&&mt.render(B.state.shadowsArray,pt,tt);let ut=new Set;return P.traverse(function(ft){if(!(ft.isMesh||ft.isPoints||ft.isLine||ft.isSprite))return;let $t=ft.material;if($t)if(Array.isArray($t))for(let _e=0;_e<$t.length;_e++){let te=$t[_e];gs(te,pt,tt,ft),ut.add(te)}else gs($t,pt,tt,ft),ut.add($t)}),B=L.pop(),u!==null&&u.renderEnd(),ut},this.compileAsync=function(P,tt,pt=null){let ut=this.compile(P,tt,pt);return new Promise(ft=>{function $t(){if(ut.forEach(function(_e){let le=Ae.get(_e).currentProgram;(le===void 0||le.isReady())&&ut.delete(_e)}),ut.size===0){ft(P);return}setTimeout($t,10)}Te.get("KHR_parallel_shader_compile")!==null?$t():setTimeout($t,10)})};let mi=null;function Hr(P){mi&&mi(P)}function xs(){oi.stop()}function yl(){oi.start()}let oi=new u0;oi.setAnimationLoop(Hr),typeof self<"u"&&oi.setContext(self),this.setAnimationLoop=function(P){mi=P,$.setAnimationLoop(P),P===null?oi.stop():oi.start()},$.addEventListener("sessionstart",xs),$.addEventListener("sessionend",yl),this.render=function(P,tt){if(tt!==void 0&&tt.isCamera!==!0){Ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(it===!0)return;u!==null&&u.renderStart(P,tt);let pt=$.enabled===!0&&$.isPresenting===!0,ut=rt!==null&&(Bt===null||pt)&&rt.begin(J,Bt);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&(rt===null||rt.isCompositing()===!1)&&($.cameraAutoUpdate===!0&&$.updateCamera(tt),tt=$.getCamera()),P.isScene===!0&&P.onBeforeRender(J,P,tt,Bt),B=W.get(P,L.length),B.init(tt),B.state.textureUnits=De.getTextureUnits(),L.push(B),ee.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),tt.isArrayCamera?Vt.setFromArrayCamera(tt):Pt.setFromProjectionMatrix(ee,Ni,tt.reversedDepth),ie=this.localClippingEnabled,Zt=ot.init(this.clippingPlanes,ie),X=F.get(P,M.length),X.init(),M.push(X),this.info.render.frame++,$.enabled===!0&&$.isPresenting===!0){let _e=J.xr.getDepthSensingMesh();_e!==null&&bl(_e,tt,-1/0,J.sortObjects)}bl(P,tt,0,J.sortObjects),X.finish(),u!==null&&u.updateLights(B.state.lightsArray),J.sortObjects===!0&&X.sort(fe,xn),Ke=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Ke&&V.addToRenderList(X,P),this.info.autoReset===!0&&this.info.reset(),Zt===!0&&ot.beginShadows();let ft=B.state.shadowsArray;if(mt.render(ft,P,tt),Zt===!0&&ot.endShadows(),(ut&&rt.hasRenderPass())===!1){let _e=X.opaque,te=X.transmissive;if(B.setupLights(),tt.isArrayCamera){let le=tt.cameras;if(te.length>0)for(let ye=0,Be=le.length;ye<Be;ye++){let Ye=le[ye];Rn(_e,te,P,Ye)}Ke&&V.render(P);for(let ye=0,Be=le.length;ye<Be;ye++){let Ye=le[ye];An(X,P,Ye,Ye.viewport)}}else te.length>0&&Rn(_e,te,P,tt),Ke&&V.render(P),An(X,P,tt)}Bt!==null&&q===0&&(De.updateMultisampleRenderTarget(Bt),De.updateRenderTargetMipmap(Bt)),ut&&rt.end(J),P.isScene===!0&&P.onAfterRender(J,P,tt),Lt.resetDefaultState(),yt=-1,St=null,L.pop(),L.length>0?(B=L[L.length-1],De.setTextureUnits(B.state.textureUnits),Zt===!0&&ot.setGlobalState(J.clippingPlanes,B.state.camera)):B=null,M.pop(),M.length>0?X=M[M.length-1]:X=null,u!==null&&u.renderEnd()};function bl(P,tt,pt,ut){if(P.visible===!1)return;if(P.layers.test(tt.layers)){if(P.isGroup)pt=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(tt);else if(P.isLight)B.pushLight(P),P.castShadow&&B.pushShadow(P);else if(P.isSprite){let _e=tt.isArrayCamera?Vt:Pt;if(!P.frustumCulled||P.intersectsFrustum(_e)){ut&&ve.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ee);let te=Ut.update(P),le=P.material;le.visible&&X.push(P,te,le,pt,ve.z,null,tt)}}else if(P.isMesh||P.isLine||P.isPoints){let _e=tt.isArrayCamera?Vt:Pt;if(!P.frustumCulled||P.intersectsFrustum(_e)){let te=Ut.update(P),le=P.material;if(ut&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),ve.copy(P.boundingSphere.center)):(te.boundingSphere===null&&te.computeBoundingSphere(),ve.copy(te.boundingSphere.center)),ve.applyMatrix4(P.matrixWorld).applyMatrix4(ee)),Array.isArray(le)){let ye=te.groups;for(let Be=0,Ye=ye.length;Be<Ye;Be++){let xe=ye[Be],tn=le[xe.materialIndex];tn&&tn.visible&&X.push(P,te,tn,pt,ve.z,xe,tt)}}else le.visible&&X.push(P,te,le,pt,ve.z,null,tt)}}}let $t=P.children;for(let _e=0,te=$t.length;_e<te;_e++)bl($t[_e],tt,pt,ut)}function An(P,tt,pt,ut){let{opaque:ft,transmissive:$t,transparent:_e}=P;B.setupLightsView(pt),Zt===!0&&ot.setGlobalState(J.clippingPlanes,pt),ut&&qt.viewport(Rt.copy(ut)),ft.length>0&&Gr(ft,tt,pt),$t.length>0&&Gr($t,tt,pt),_e.length>0&&Gr(_e,tt,pt),qt.buffers.depth.setTest(!0),qt.buffers.depth.setMask(!0),qt.buffers.color.setMask(!0),qt.setPolygonOffset(!1)}function Rn(P,tt,pt,ut){if((pt.isScene===!0?pt.overrideMaterial:null)!==null)return;if(B.state.transmissionRenderTarget[ut.id]===void 0){let xe=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");B.state.transmissionRenderTarget[ut.id]=new di(1,1,{generateMipmaps:!0,type:xe?Ji:yi,minFilter:Fs,samples:Math.max(4,Fe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rn.workingColorSpace})}let $t=B.state.transmissionRenderTarget[ut.id],_e=ut.viewport||Rt;$t.setSize(_e.z*J.transmissionResolutionScale,_e.w*J.transmissionResolutionScale);let te=J.getRenderTarget(),le=J.getActiveCubeFace(),ye=J.getActiveMipmapLevel();J.setRenderTarget($t),J.getClearColor(Tt),re=J.getClearAlpha(),re<1&&J.setClearColor(16777215,.5),J.clear(),Ke&&V.render(pt);let Be=J.toneMapping;J.toneMapping=ds;let Ye=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),B.setupLightsView(ut),Zt===!0&&ot.setGlobalState(J.clippingPlanes,ut),Gr(P,pt,ut),De.updateMultisampleRenderTarget($t),De.updateRenderTargetMipmap($t),Te.has("WEBGL_multisampled_render_to_texture")===!1){let xe=!1;for(let tn=0,Qe=tt.length;tn<Qe;tn++){let ln=tt[tn],{object:fn,geometry:Hn,material:de,group:Gn}=ln;if(de.side===$n&&fn.layers.test(ut.layers)){let $e=de.side;de.side=ii,de.needsUpdate=!0,Vr(fn,pt,ut,Hn,de,Gn),de.side=$e,de.needsUpdate=!0,xe=!0}}xe===!0&&(De.updateMultisampleRenderTarget($t),De.updateRenderTargetMipmap($t))}J.setRenderTarget(te,le,ye),J.setClearColor(Tt,re),Ye!==void 0&&(ut.viewport=Ye),J.toneMapping=Be}function Gr(P,tt,pt){let ut=tt.isScene===!0?tt.overrideMaterial:null;for(let ft=0,$t=P.length;ft<$t;ft++){let _e=P[ft],{object:te,geometry:le,group:ye}=_e,Be=_e.material;Be.allowOverride===!0&&ut!==null&&(Be=ut),te.layers.test(pt.layers)&&Vr(te,tt,pt,le,Be,ye)}}function Vr(P,tt,pt,ut,ft,$t){u!==null&&ft.isNodeMaterial&&u.setObject(P,ft),P.onBeforeRender(J,tt,pt,ut,ft,$t),P.modelViewMatrix.multiplyMatrices(pt.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),ft.onBeforeRender(J,tt,pt,ut,P,$t),ft.transparent===!0&&ft.side===$n&&ft.forceSinglePass===!1?(ft.side=ii,ft.needsUpdate=!0,J.renderBufferDirect(pt,tt,ut,ft,P,$t),ft.side=or,ft.needsUpdate=!0,J.renderBufferDirect(pt,tt,ut,ft,P,$t),ft.side=$n):J.renderBufferDirect(pt,tt,ut,ft,P,$t),P.onAfterRender(J,tt,pt,ut,ft,$t)}function hr(P){let tt=0;for(let pt of P)pt.texture!==null&&tt++;return tt}function Ki(P,tt,pt){tt.isScene!==!0&&(tt=We);let ut=Ae.get(P),ft=B.state.lights,$t=B.state.shadowsArray,_e=ft.state.version,te=b.getParameters(P,ft.state,$t,tt,pt,B.state.lightProbeGridArray),le=b.getProgramCacheKey(te),ye=ut.programs;ut.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?tt.environment:null,ut.fog=tt.fog;let Be=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;ut.envMap=H.get(P.envMap||ut.environment,Be),ut.envMapRotation=ut.environment!==null&&P.envMap===null?tt.environmentRotation:P.envMapRotation,ye===void 0&&(P.addEventListener("dispose",Se),ye=new Map,ut.programs=ye,ut.programVariants=new Map);let Ye=ye.get(le);if(Ye!==void 0){if(ut.currentProgram===Ye&&ut.lightsStateVersion===_e)return ur(P,te),Ye}else te.uniforms=b.getUniforms(P),u!==null&&P.isNodeMaterial&&u.build(P,pt,te),P.onBeforeCompile(te,J),Ye=b.acquireProgram(te,le),ye.set(le,Ye),ut.uniforms=te.uniforms;let xe=ut.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(xe.clippingPlanes=ot.uniform),ur(P,te),ut.needsLights=fr(P),ut.lightsStateVersion=_e,ut.needsLights&&(xe.ambientLightColor.value=ft.state.ambient,xe.lightProbe.value=ft.state.probe,xe.sunLights.value=ft.state.sun,xe.sunLightShadows.value=ft.state.sunShadow,xe.directionalLights.value=ft.state.directional,xe.directionalLightShadows.value=ft.state.directionalShadow,xe.spotLights.value=ft.state.spot,xe.spotLightShadows.value=ft.state.spotShadow,xe.rectAreaLights.value=ft.state.rectArea,xe.ltc_1.value=ft.state.rectAreaLTC1,xe.ltc_2.value=ft.state.rectAreaLTC2,xe.pointLights.value=ft.state.point,xe.pointLightShadows.value=ft.state.pointShadow,xe.hemisphereLights.value=ft.state.hemi,xe.sunShadowMatrix.value=ft.state.sunShadowMatrix,xe.sunShadowCascade.value=ft.state.sunShadowCascade,xe.directionalShadowMatrix.value=ft.state.directionalShadowMatrix,xe.spotLightMatrix.value=ft.state.spotLightMatrix,xe.spotLightMap.value=ft.state.spotLightMap,xe.pointShadowMatrix.value=ft.state.pointShadowMatrix),ut.numLightProbeGrids=hr(B.state.lightProbeGridArray),ut.currentProgram=Ye,ut.uniformsList=null,Ye}function Ml(P,tt,pt,ut,ft){let $t=Ae.get(P),_e=$t.currentProgram.id+","+ut+","+ft,te=$t.programVariants.get(_e);return te===void 0?(te=Ki(P,tt,pt),$t.programVariants.set(_e,te)):($t.currentProgram=te,$t.uniformsList=null,$t.outputColorSpace=ut,$t.toneMapping=ft),te}function Sl(P){if(P.uniformsList===null){let tt=P.currentProgram.getUniforms();P.uniformsList=Ha.seqWithValue(tt.seq,P.uniforms)}return P.uniformsList}function ur(P,tt){let pt=Ae.get(P);pt.outputColorSpace=tt.outputColorSpace,pt.batching=tt.batching,pt.batchingColor=tt.batchingColor,pt.instancing=tt.instancing,pt.instancingColor=tt.instancingColor,pt.instancingMorph=tt.instancingMorph,pt.skinning=tt.skinning,pt.morphTargets=tt.morphTargets,pt.morphNormals=tt.morphNormals,pt.morphColors=tt.morphColors,pt.morphTargetsCount=tt.morphTargetsCount,pt.numClippingPlanes=tt.numClippingPlanes,pt.numIntersection=tt.numClipIntersection,pt.vertexAlphas=tt.vertexAlphas,pt.vertexTangents=tt.vertexTangents,pt.toneMapping=tt.toneMapping}function ji(P,tt,pt,ut,ft){tt.isScene!==!0&&(tt=We),De.resetTextureUnits();let $t=tt.fog,_e=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial?tt.environment:null,te=Bt===null?J.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:rn.workingColorSpace,le=ut.isMeshStandardMaterial||ut.isMeshLambertMaterial&&!ut.envMap||ut.isMeshPhongMaterial&&!ut.envMap,ye=H.get(ut.envMap||_e,le),Be=ut.vertexColors===!0&&!!pt.attributes.color&&pt.attributes.color.itemSize===4,Ye=!!pt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),xe=!!pt.morphAttributes.position,tn=!!pt.morphAttributes.normal,Qe=!!pt.morphAttributes.color,ln=ds;ut.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ln=J.toneMapping);let fn=pt.morphAttributes.position||pt.morphAttributes.normal||pt.morphAttributes.color,Hn=fn!==void 0?fn.length:0,de=Ae.get(ut),Gn=B.state.lights;if(Zt===!0&&(ie===!0||P!==St)){let mn=P===St&&ut.id===yt;ot.setState(ut,P,mn)}let $e=!1,Vn=!1;ut.version===de.__version?de.needsLights&&de.lightsStateVersion!==Gn.state.version||ft.isBatchedMesh&&de.batching===!1||!ft.isBatchedMesh&&de.batching===!0||ft.isBatchedMesh&&de.batchingColor===!0&&ft._colorsTexture===null||ft.isBatchedMesh&&de.batchingColor===!1&&ft._colorsTexture!==null||ft.isInstancedMesh&&de.instancing===!1||!ft.isInstancedMesh&&de.instancing===!0||ft.isSkinnedMesh&&de.skinning===!1||!ft.isSkinnedMesh&&de.skinning===!0||ft.isInstancedMesh&&de.instancingColor===!0&&ft.instanceColor===null||ft.isInstancedMesh&&de.instancingColor===!1&&ft.instanceColor!==null||ft.isInstancedMesh&&de.instancingMorph===!0&&ft.morphTexture===null||ft.isInstancedMesh&&de.instancingMorph===!1&&ft.morphTexture!==null||de.envMap!==ye||ut.fog===!0&&de.fog!==$t||de.numClippingPlanes!==void 0&&(de.numClippingPlanes!==ot.numPlanes||de.numIntersection!==ot.numIntersection)||de.vertexAlphas!==Be||de.vertexTangents!==Ye||de.morphTargets!==xe||de.morphNormals!==tn||de.morphColors!==Qe||de.morphTargetsCount!==Hn||de.numLightProbeGrids!==hr(B.state.lightProbeGridArray)?$e=!0:(de.outputColorSpace!==te||de.toneMapping!==ln)&&(Vn=!0):($e=!0,de.__version=ut.version);let In=de.currentProgram;($e===!0||Vn===!0)&&(In=Vn===!0?Ml(ut,tt,ft,te,ln):Ki(ut,tt,ft),u&&ut.isNodeMaterial&&u.onUpdateProgram(ut,In,de));let Wr=!1,an=!1,Kn=!1,Ge=In.getUniforms(),Wn=de.uniforms;if(qt.useProgram(In.program)&&(Wr=!0,an=!0,Kn=!0),ut.id!==yt&&(yt=ut.id,an=!0),Wr||St!==P){qt.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Ge.setValue(et,"projectionMatrix",P.projectionMatrix),Ge.setValue(et,"viewMatrix",P.matrixWorldInverse);let wn=Ge.map.cameraPosition;wn!==void 0&&wn.setValue(et,Oe.setFromMatrixPosition(P.matrixWorld)),Fe.logarithmicDepthBuffer&&Ge.setValue(et,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&Ge.setValue(et,"isOrthographic",P.isOrthographicCamera===!0),St!==P&&(St=P,an=!0,Kn=!0)}if(de.needsLights&&(Gn.state.sunShadowMap.length>0&&Ge.setValue(et,"sunShadowMap",Gn.state.sunShadowMap,De),Gn.state.directionalShadowMap.length>0&&Ge.setValue(et,"directionalShadowMap",Gn.state.directionalShadowMap,De),Gn.state.spotShadowMap.length>0&&Ge.setValue(et,"spotShadowMap",Gn.state.spotShadowMap,De),Gn.state.pointShadowMap.length>0&&Ge.setValue(et,"pointShadowMap",Gn.state.pointShadowMap,De)),ft.isSkinnedMesh){Ge.setOptional(et,ft,"bindMatrix"),Ge.setOptional(et,ft,"bindMatrixInverse");let mn=ft.skeleton;mn&&(mn.boneTexture===null&&mn.computeBoneTexture(),Ge.setValue(et,"boneTexture",mn.boneTexture,De))}ft.isBatchedMesh&&(Ge.setOptional(et,ft,"batchingTexture"),Ge.setValue(et,"batchingTexture",ft._matricesTexture,De),Ge.setOptional(et,ft,"batchingIdTexture"),Ge.setValue(et,"batchingIdTexture",ft._indirectTexture,De),Ge.setOptional(et,ft,"batchingColorTexture"),ft._colorsTexture!==null&&Ge.setValue(et,"batchingColorTexture",ft._colorsTexture,De));let gi=pt.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&K.update(ft,pt,In),(an||de.receiveShadow!==ft.receiveShadow)&&(de.receiveShadow=ft.receiveShadow,Ge.setValue(et,"receiveShadow",ft.receiveShadow)),(ut.isMeshStandardMaterial||ut.isMeshLambertMaterial||ut.isMeshPhongMaterial)&&ut.envMap===null&&tt.environment!==null&&(Wn.envMapIntensity.value=tt.environmentIntensity),Wn.dfgLUT!==void 0&&(Wn.dfgLUT.value=o2()),an){if(Ge.setValue(et,"toneMappingExposure",J.toneMappingExposure),de.needsLights&&qa(Wn,Kn),$t&&ut.fog===!0&&k.refreshFogUniforms(Wn,$t),k.refreshMaterialUniforms(Wn,ut,oe,Ie,B.state.transmissionRenderTarget[P.id]),de.needsLights&&de.numLightProbeGrids>0){let mn=I,wn=0;for(let li of B.state.lightProbeGridArray)li.texture!==null&&(mn.textures[wn]=li.texture,mn.min[wn]=li.boundingBox.min,mn.max[wn]=li.boundingBox.max,mn.resolution[wn]=li.resolution,wn++);for(let li in mn)mn[li].length=wn;Wn.probesSH.value=mn.textures,Wn.probesMin.value=mn.min,Wn.probesMax.value=mn.max,Wn.probesResolution.value=mn.resolution}Ha.upload(et,Sl(de),Wn,De)}if(ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(Ha.upload(et,Sl(de),Wn,De),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&Ge.setValue(et,"center",ft.center),Ge.setValue(et,"modelViewMatrix",ft.modelViewMatrix),Ge.setValue(et,"normalMatrix",ft.normalMatrix),Ge.setValue(et,"modelMatrix",ft.matrixWorld),ut.uniformsGroups!==void 0){let mn=ut.uniformsGroups;for(let wn=0,li=mn.length;wn<li;wn++){let dr=mn[wn];Jt.update(dr,In),Jt.bind(dr,In)}}return In}function qa(P,tt){P.ambientLightColor.needsUpdate=tt,P.lightProbe.needsUpdate=tt,P.sunLights.needsUpdate=tt,P.sunLightShadows.needsUpdate=tt,P.directionalLights.needsUpdate=tt,P.directionalLightShadows.needsUpdate=tt,P.pointLights.needsUpdate=tt,P.pointLightShadows.needsUpdate=tt,P.spotLights.needsUpdate=tt,P.spotLightShadows.needsUpdate=tt,P.rectAreaLights.needsUpdate=tt,P.hemisphereLights.needsUpdate=tt}function fr(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return Bt},this.setRenderTargetTextures=function(P,tt,pt){let ut=Ae.get(P);ut.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Ae.get(P.texture).__webglTexture=tt,Ae.get(P.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:pt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,tt){let pt=Ae.get(P);pt.__webglFramebuffer=tt,pt.__useDefaultFramebuffer=tt===void 0},this.setRenderTarget=function(P,tt=0,pt=0){Bt=P,Z=tt,q=pt;let ut=null,ft=!1,$t=!1;if(P){let te=Ae.get(P);if(te.__useDefaultFramebuffer!==void 0){qt.bindFramebuffer(et.FRAMEBUFFER,te.__webglFramebuffer),Rt.copy(P.viewport),me.copy(P.scissor),Ce=P.scissorTest,qt.viewport(Rt),qt.scissor(me),qt.setScissorTest(Ce),yt=-1;return}else if(te.__webglFramebuffer===void 0)De.setupRenderTarget(P);else if(te.__hasExternalTextures)De.rebindTextures(P,Ae.get(P.texture).__webglTexture,Ae.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let Be=P.depthTexture;if(te.__boundDepthTexture!==Be){if(Be!==null&&Ae.has(Be)&&(P.width!==Be.image.width||P.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(P)}}let le=P.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&($t=!0);let ye=Ae.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(ye[tt])?ut=ye[tt][pt]:ut=ye[tt],ft=!0):P.samples>0&&De.useMultisampledRTT(P)===!1?ut=Ae.get(P).__webglMultisampledFramebuffer:Array.isArray(ye)?ut=ye[pt]:ut=ye,Rt.copy(P.viewport),me.copy(P.scissor),Ce=P.scissorTest}else Rt.copy(Pe).multiplyScalar(oe).floor(),me.copy(Ve).multiplyScalar(oe).floor(),Ce=qe;if(pt!==0&&(ut=xt),qt.bindFramebuffer(et.FRAMEBUFFER,ut)&&qt.drawBuffers(P,ut),qt.viewport(Rt),qt.scissor(me),qt.setScissorTest(Ce),ft){let te=Ae.get(P.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_CUBE_MAP_POSITIVE_X+tt,te.__webglTexture,pt)}else if($t){let te=tt;for(let le=0;le<P.textures.length;le++){let ye=Ae.get(P.textures[le]);et.framebufferTextureLayer(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0+le,ye.__webglTexture,pt,te)}}else if(P!==null&&pt!==0){let te=Ae.get(P.texture);et.framebufferTexture2D(et.FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,te.__webglTexture,pt)}yt=-1};function Qi(P){let tt=Ae.get(P);return(tt.__readFormat!==P.format||tt.__readType!==P.type)&&(tt.__readFormat=P.format,tt.__readType=P.type,tt.__formatReadable=Fe.textureFormatReadable(P.format),tt.__typeReadable=Fe.textureTypeReadable(P.type)),tt}this.readRenderTargetPixels=function(P,tt,pt,ut,ft,$t,_e,te=0){if(!(P&&P.isWebGLRenderTarget)){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=Ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(le=le[_e],Array.isArray(le)&&(le=le[0])),le){qt.bindFramebuffer(et.FRAMEBUFFER,le);try{let ye=P.textures[te],Be=ye.format,Ye=ye.type;P.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+te);let xe=Qi(ye);if(xe.__formatReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(xe.__typeReadable===!1){Ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=P.width-ut&&pt>=0&&pt<=P.height-ft&&et.readPixels(tt,pt,ut,ft,Dt.convert(Be),Dt.convert(Ye),$t)}finally{let ye=Bt!==null?Ae.get(Bt).__webglFramebuffer:null;qt.bindFramebuffer(et.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(P,tt,pt,ut,ft,$t,_e,te=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=Ae.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&_e!==void 0&&(le=le[_e],Array.isArray(le)&&(le=le[0])),le)if(tt>=0&&tt<=P.width-ut&&pt>=0&&pt<=P.height-ft){qt.bindFramebuffer(et.FRAMEBUFFER,le);let ye=P.textures[te],Be=ye.format,Ye=ye.type;P.textures.length>1&&et.readBuffer(et.COLOR_ATTACHMENT0+te);let xe=Qi(ye);if(xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let tn=et.createBuffer();et.bindBuffer(et.PIXEL_PACK_BUFFER,tn),et.bufferData(et.PIXEL_PACK_BUFFER,$t.byteLength,et.STREAM_READ),et.readPixels(tt,pt,ut,ft,Dt.convert(Be),Dt.convert(Ye),0),et.bindBuffer(et.PIXEL_PACK_BUFFER,null);let Qe=Bt!==null?Ae.get(Bt).__webglFramebuffer:null;qt.bindFramebuffer(et.FRAMEBUFFER,Qe);let ln=et.fenceSync(et.SYNC_GPU_COMMANDS_COMPLETE,0);return et.flush(),await Pm(et,ln,4),et.bindBuffer(et.PIXEL_PACK_BUFFER,tn),et.getBufferSubData(et.PIXEL_PACK_BUFFER,0,$t),et.bindBuffer(et.PIXEL_PACK_BUFFER,null),et.deleteBuffer(tn),et.deleteSync(ln),$t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,tt=null,pt=0){let ut=Math.pow(2,-pt),ft=Math.floor(P.image.width*ut),$t=Math.floor(P.image.height*ut),_e=tt!==null?tt.x:0,te=tt!==null?tt.y:0;De.setTexture2D(P,0),et.copyTexSubImage2D(et.TEXTURE_2D,pt,0,0,_e,te,ft,$t),qt.unbindTexture()},this.copyTextureToTexture=function(P,tt,pt=null,ut=null,ft=0,$t=0){let _e,te,le,ye,Be,Ye,xe,tn,Qe,ln=P.isCompressedTexture?P.mipmaps[$t]:P.image;if(pt!==null)_e=pt.max.x-pt.min.x,te=pt.max.y-pt.min.y,le=pt.isBox3?pt.max.z-pt.min.z:1,ye=pt.min.x,Be=pt.min.y,Ye=pt.isBox3?pt.min.z:0;else{let Ge=Math.pow(2,-ft);_e=Math.floor(ln.width*Ge),te=Math.floor(ln.height*Ge),P.isDataArrayTexture?le=ln.depth:P.isData3DTexture?le=Math.floor(ln.depth*Ge):le=1,ye=0,Be=0,Ye=0}ut!==null?(xe=ut.x,tn=ut.y,Qe=ut.z):(xe=0,tn=0,Qe=0);let fn=Dt.convert(tt.format),Hn=Dt.convert(tt.type),de;tt.isData3DTexture?(De.setTexture3D(tt,0),de=et.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(De.setTexture2DArray(tt,0),de=et.TEXTURE_2D_ARRAY):(De.setTexture2D(tt,0),de=et.TEXTURE_2D),qt.activeTexture(et.TEXTURE0),qt.pixelStorei(et.UNPACK_FLIP_Y_WEBGL,tt.flipY),qt.pixelStorei(et.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),qt.pixelStorei(et.UNPACK_ALIGNMENT,tt.unpackAlignment);let Gn=qt.getParameter(et.UNPACK_ROW_LENGTH),$e=qt.getParameter(et.UNPACK_IMAGE_HEIGHT),Vn=qt.getParameter(et.UNPACK_SKIP_PIXELS),In=qt.getParameter(et.UNPACK_SKIP_ROWS),Wr=qt.getParameter(et.UNPACK_SKIP_IMAGES);qt.pixelStorei(et.UNPACK_ROW_LENGTH,ln.width),qt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,ln.height),qt.pixelStorei(et.UNPACK_SKIP_PIXELS,ye),qt.pixelStorei(et.UNPACK_SKIP_ROWS,Be),qt.pixelStorei(et.UNPACK_SKIP_IMAGES,Ye);let an=P.isDataArrayTexture||P.isData3DTexture,Kn=tt.isDataArrayTexture||tt.isData3DTexture;if(P.isDepthTexture){let Ge=Ae.get(P),Wn=Ae.get(tt),gi=Ae.get(Ge.__renderTarget),mn=Ae.get(Wn.__renderTarget);qt.bindFramebuffer(et.READ_FRAMEBUFFER,gi.__webglFramebuffer),qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,mn.__webglFramebuffer);for(let wn=0;wn<le;wn++)an&&(et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ae.get(P).__webglTexture,ft,Ye+wn),et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ae.get(tt).__webglTexture,$t,Qe+wn)),et.blitFramebuffer(ye,Be,ye+_e,Be+te,xe,tn,xe+_e,tn+te,et.DEPTH_BUFFER_BIT,et.NEAREST);qt.bindFramebuffer(et.READ_FRAMEBUFFER,null),qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else if(ft!==0||P.isRenderTargetTexture||Ae.has(P)){let Ge=Ae.get(P),Wn=Ae.get(tt);qt.bindFramebuffer(et.READ_FRAMEBUFFER,R),qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,U);for(let gi=0;gi<le;gi++)an?et.framebufferTextureLayer(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Ge.__webglTexture,ft,Ye+gi):et.framebufferTexture2D(et.READ_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Ge.__webglTexture,ft),Kn?et.framebufferTextureLayer(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,Wn.__webglTexture,$t,Qe+gi):et.framebufferTexture2D(et.DRAW_FRAMEBUFFER,et.COLOR_ATTACHMENT0,et.TEXTURE_2D,Wn.__webglTexture,$t),ft!==0?et.blitFramebuffer(ye,Be,ye+_e,Be+te,xe,tn,xe+_e,tn+te,et.COLOR_BUFFER_BIT,et.NEAREST):Kn?et.copyTexSubImage3D(de,$t,xe,tn,Qe+gi,ye,Be,_e,te):et.copyTexSubImage2D(de,$t,xe,tn,ye,Be,_e,te);qt.bindFramebuffer(et.READ_FRAMEBUFFER,null),qt.bindFramebuffer(et.DRAW_FRAMEBUFFER,null)}else Kn?P.isDataTexture||P.isData3DTexture?et.texSubImage3D(de,$t,xe,tn,Qe,_e,te,le,fn,Hn,ln.data):tt.isCompressedArrayTexture?et.compressedTexSubImage3D(de,$t,xe,tn,Qe,_e,te,le,fn,ln.data):et.texSubImage3D(de,$t,xe,tn,Qe,_e,te,le,fn,Hn,ln):P.isDataTexture?et.texSubImage2D(et.TEXTURE_2D,$t,xe,tn,_e,te,fn,Hn,ln.data):P.isCompressedTexture?et.compressedTexSubImage2D(et.TEXTURE_2D,$t,xe,tn,ln.width,ln.height,fn,ln.data):et.texSubImage2D(et.TEXTURE_2D,$t,xe,tn,_e,te,fn,Hn,ln);qt.pixelStorei(et.UNPACK_ROW_LENGTH,Gn),qt.pixelStorei(et.UNPACK_IMAGE_HEIGHT,$e),qt.pixelStorei(et.UNPACK_SKIP_PIXELS,Vn),qt.pixelStorei(et.UNPACK_SKIP_ROWS,In),qt.pixelStorei(et.UNPACK_SKIP_IMAGES,Wr),$t===0&&tt.generateMipmaps===!0&&tt.mipmapsAutoUpdate===!0&&et.generateMipmap(de),qt.unbindTexture()},this.initRenderTarget=function(P){Ae.get(P).__webglFramebuffer===void 0&&De.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?De.setTextureCube(P,0):P.isData3DTexture?De.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?De.setTexture2DArray(P,0):De.setTexture2D(P,0),qt.unbindTexture()},this.resetState=function(){Z=0,q=0,Bt=null,qt.reset(),Lt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=rn._getDrawingBufferColorSpace(t),e.unpackColorSpace=rn._getUnpackColorSpace()}};var vl=new nt;function Bi(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),c=Math.PI/4;vl.copy(t),vl[n]=0,vl.normalize();let h=.5*a/(a+o),p=1-vl.angleTo(i)/c;return Math.sign(vl[e])===1?p*h:o/(a+o)+h+h*(1-p)}var Jh=class i extends Fi{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let c=new nt,h=new nt,p=new nt(t,e,n).divideScalar(2).subScalar(r),x=this.attributes.position.array,g=this.attributes.normal.array,d=this.attributes.uv.array,y=x.length/6,C=new nt,v=.5/a;for(let _=0,E=0;_<x.length;_+=3,E+=2)switch(c.fromArray(x,_),h.copy(c),h.x-=Math.sign(h.x)*v,h.y-=Math.sign(h.y)*v,h.z-=Math.sign(h.z)*v,h.normalize(),x[_+0]=p.x*Math.sign(c.x)+h.x*r,x[_+1]=p.y*Math.sign(c.y)+h.y*r,x[_+2]=p.z*Math.sign(c.z)+h.z*r,g[_+0]=h.x,g[_+1]=h.y,g[_+2]=h.z,Math.floor(_/y)){case 0:C.set(1,0,0),d[E+0]=Bi(C,h,"z","y",r,n),d[E+1]=1-Bi(C,h,"y","z",r,e);break;case 1:C.set(-1,0,0),d[E+0]=1-Bi(C,h,"z","y",r,n),d[E+1]=1-Bi(C,h,"y","z",r,e);break;case 2:C.set(0,1,0),d[E+0]=1-Bi(C,h,"x","z",r,t),d[E+1]=Bi(C,h,"z","x",r,n);break;case 3:C.set(0,-1,0),d[E+0]=1-Bi(C,h,"x","z",r,t),d[E+1]=1-Bi(C,h,"z","x",r,n);break;case 4:C.set(0,0,1),d[E+0]=1-Bi(C,h,"x","y",r,t),d[E+1]=1-Bi(C,h,"y","x",r,e);break;case 5:C.set(0,0,-1),d[E+0]=Bi(C,h,"x","y",r,t),d[E+1]=1-Bi(C,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var $h=class extends tr{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Fi;t.deleteAttribute("uv");let e=new Sn({side:ii}),n=new Sn,s=new il(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new sn(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new nr(t,n,6),o=new Bn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new sn(t,Wa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new sn(t,Wa(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let p=new sn(t,Wa(17));p.position.set(14.904,12.198,-1.832),p.scale.set(.15,4.265,6.331),this.add(p);let x=new sn(t,Wa(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);let g=new sn(t,Wa(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);let d=new sn(t,Wa(100));d.position.set(0,20,0),d.scale.set(1,.1,1),this.add(d)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Wa(i){return new jo({color:0,emissive:16777215,emissiveIntensity:i})}function Xa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,c=new Un;c.morphTargetsRelative=o;let h=0;for(let p=0;p<i.length;++p){let x=i[p],g=0,d=0;if(e!==(x.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let y in x.attributes){if(!n.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have compatible attributes; make sure "'+y+'" attribute exists among all geometries, or in none of them.'),null;r[y]===void 0&&(r[y]=[]),r[y].push(x.attributes[y]),g++}if(g!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of attributes."),null;if(o!==x.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let y in x.morphAttributes){if(!s.has(y))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+".  .morphAttributes must be consistent throughout all geometries."),null;if(x.morphAttributes[y].length!==i[0].morphAttributes[y].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+'. All geometries must have the same number of morph targets for the "'+y+'" morph attribute.'),null;a[y]===void 0&&(a[y]=[]),a[y].push(x.morphAttributes[y]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". Make sure all geometries have the same number of morph attributes."),null;if(t){let y;if(e)y=x.index.count;else if(x.attributes.position!==void 0)y=x.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+p+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,y,p),h+=y}}if(e){let p=0,x=[];for(let g=0;g<i.length;++g){let d=i[g].index;for(let y=0;y<d.count;++y)x.push(d.getX(y)+p);p+=i[g].attributes.position.count}c.setIndex(x)}for(let p in r){let x=M0(r[p]);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" attribute."),null;c.setAttribute(p,x)}for(let p in a){let x=a[p][0].length;if(x!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[p]=[];for(let g=0;g<x;++g){let d=[];for(let C=0;C<a[p].length;++C)d.push(a[p][C][g]);let y=M0(d);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+p+" morphAttribute."),null;c.morphAttributes[p].push(y)}}}return c}function M0(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let p=i[h];if(t===void 0&&(t=p.array.constructor),t!==p.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=p.itemSize),e!==p.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=p.normalized),n!==p.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=p.gpuType),s!==p.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=p.count*e}let a=new t(r),o=new ni(a,e,n),c=0;for(let h=0;h<i.length;++h){let p=i[h];if(p.isInterleavedBufferAttribute){let x=c/e;for(let g=0,d=p.count;g<d;g++)for(let y=0;y<e;y++){let C=p.getComponent(g,y);o.setComponent(g+x,y,C)}}else a.set(p.array,c);c+=p.count*e}return s!==void 0&&(o.gpuType=s),o}var c2=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#d9a65c;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#d9a65c;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(68px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(8px,4vmin,40px)}@media (orientation:landscape){#fork{gap:clamp(8px,1.4vw,22px);bottom:14px}#fork button{width:clamp(104px,14vw,176px)!important}}#fork button{width:clamp(108px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#M{background:#2f8f4a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#d9a65c;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}@media (max-width:560px){#say{top:auto;top:118px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,.hot,#tap,#flash{animation:none}}[hidden]{display:none!important}#over{position:fixed;inset:0;width:100%;height:100%;pointer-events:none}#top{align-items:center}#nav{flex:none}#top #tip{pointer-events:none;margin:0 auto;padding:9px 16px;border-radius:16px;background:#2a1520d9;text-align:center;color:#fff;font-size:clamp(16px,3.2vmin,26px);line-height:1.05}#top .tb{min-height:50px;padding:0 14px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:clamp(16px,2.9vmin,22px)}#ride #view{position:fixed;right:10px;top:10px}#ride #stars{position:fixed;left:10px;top:68px}#ride #stars svg{fill:var(--signal)}#tools{position:fixed;left:0;right:0;bottom:0;padding:8px 10px 10px;background:#2a1520e6;display:grid;gap:8px}#bar{display:flex;gap:8px;justify-content:center}#bar button{flex:1 1 0;max-width:200px;min-height:clamp(62px,11vmin,92px);border-radius:20px;background:#fff;box-shadow:0 5px 0 #0004;flex-direction:column;gap:1px;font-size:clamp(14px,2.7vmin,22px);line-height:1;padding:4px}#bar svg{width:clamp(26px,5vmin,42px);height:clamp(26px,5vmin,42px)}#bar .on{background:var(--signal);outline:5px solid #fff}#bar #drive{background:#38a04e;color:#fff;flex-grow:1.5;max-width:270px}.dim{opacity:.45}#tray{display:flex;gap:8px;justify-content:center;align-items:stretch}#tabs{display:grid;grid-template-columns:1fr 1fr;gap:6px;flex:none}#tabs button{min-height:46px;padding:0 12px;border-radius:14px;background:#6b4a5c;color:#fff;font-size:clamp(15px,2.5vmin,20px)}#tabs .on{background:var(--signal);color:var(--ink)}#picks{display:grid;grid-template-columns:repeat(8,1fr);gap:6px;flex:1;max-width:900px}#picks button{flex-direction:column;gap:0;background:#f7ead6;border-radius:14px;min-height:88px;min-width:0;font-size:clamp(12px,2vmin,17px);line-height:1;padding:2px 1px 5px}#picks img{width:min(100%,74px);height:auto;pointer-events:none}#picks .on{background:var(--signal);outline:4px solid #fff}#hint{position:fixed;left:50%;top:38%;translate:-50% -50%;pointer-events:none;text-align:center;color:#fff;font-size:clamp(24px,6vmin,48px);text-shadow:0 3px 8px #000}#list{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:center;overflow:auto}#list>div{display:grid;gap:10px;padding:12px;width:min(100%,1080px)}#list h2{margin:0;font-size:clamp(20px,4vmin,32px)}.rows{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}.rows button{flex-direction:column;gap:2px;background:#f7ead6;color:var(--ink);border-radius:16px;padding:6px 4px;font-size:clamp(14px,2.4vmin,20px);line-height:1.05;min-width:0}.rows canvas{width:100%;border-radius:10px}.rows .on{outline:5px solid var(--signal)}#lb{display:flex;gap:10px;justify-content:center}#lb button{min-height:56px;padding:0 24px;border-radius:18px;background:var(--signal);font-size:22px}#lb #fresh{background:#fff}@media (max-width:620px){#picks{grid-template-columns:repeat(4,1fr)}#tray{flex-direction:column}#tabs{grid-template-columns:repeat(4,1fr)}#tabs button{padding:0 4px}#picks button{min-height:74px}#picks img{width:54px}.rows{grid-template-columns:repeat(3,1fr)}#bar{gap:6px}#bar button{border-radius:16px}}@media (max-height:480px){#tray{gap:6px}#picks button{min-height:62px}#picks img{width:42px}#tabs button{min-height:46px}#bar button{flex-direction:row;min-height:50px;gap:5px}#tools{padding:5px 8px 6px;gap:5px}#bar svg{width:24px;height:24px}#list>div{gap:6px;padding:8px}.rows canvas{max-width:92px}#lb button{min-height:46px}}#list{place-items:safe center}#lb{flex-wrap:wrap;position:sticky;bottom:0;padding:8px 0;margin:0 -12px;background:#2a1520}#list{overscroll-behavior:contain}#lb #older{background:#fff}#picks button{font-size:clamp(12px,1.7vw,17px)}#list #lb button{color:var(--ink)}#side{display:flex;gap:7px;margin-left:auto}#top #side .tb{width:clamp(50px,9vmin,74px);min-height:50px;padding:3px 2px;flex-direction:column;gap:0;font-size:clamp(12px,2vmin,16px);line-height:1}#side .tb svg{width:24px;height:24px}#side #roll{background:#ffb3a6}#side #roll.go{background:#8fe0a0}#top #tip.gone{visibility:hidden}#top #tip{margin:0 auto}#job{position:fixed;left:10px;top:70px;z-index:2;min-height:56px;padding:3px 8px;border-radius:18px;background:#fff6d2;border:4px solid var(--ink);gap:3px}#job.carry{background:#d9f7dd}#job img{width:46px;height:46px}#job b{font-size:34px;width:34px;text-align:center;color:#2f8f4a}#job svg{width:22px;height:22px;fill:#2f8f4a}#job.low{top:122px}#rugs{position:fixed;inset:0;z-index:4;background:#2a1520f2;color:#fff;display:grid;place-items:safe center;overflow:auto;overscroll-behavior:contain}#rugs>div{display:grid;gap:12px;padding:12px;width:min(100%,900px)}#rugs h2{margin:0;font-size:clamp(20px,4vmin,32px)}#lb2{display:flex;gap:10px;justify-content:center;flex-wrap:wrap}#lb2 button{min-height:56px;padding:0 22px;border-radius:18px;background:#fff;color:var(--ink);font-size:20px}#lb2 #rshut{background:var(--signal)}#tabs .more{background:#38a04e}#tabs i{font-style:normal;opacity:.8;font-size:.8em}#fork .way{box-shadow:0 0 0 7px var(--signal),0 7px 0 #0004;animation:h2 .6s infinite alternate}@keyframes h2{to{scale:1.08}}#list h2{color:#fff}@media (max-width:620px){#top #tip{position:fixed;left:50%;translate:-50% 0;top:70px;width:max-content;max-width:88vw}#top #side{gap:5px}#side .tb{width:50px}#tabs{grid-template-columns:repeat(3,1fr)}#tray[data-n="2"] #tabs{grid-template-columns:repeat(3,1fr)}#bar button{font-size:12.5px;padding:3px 0}#rugs .rows{grid-template-columns:repeat(3,1fr)}}@media (min-width:621px){#tabs{grid-template-columns:1fr 1fr;align-content:center}}@media (max-height:480px){#bar button{font-size:14px}#side .tb{min-height:46px}#job{top:64px;min-height:48px}#job img{width:36px;height:36px}#lb2 button{min-height:46px}#rugs>div{gap:6px;padding:6px}#rugs .rows canvas{max-width:76px;height:34px}#rugs .rows button{padding:4px}}#top #side #lands{width:clamp(60px,10.5vmin,86px)}@media (max-width:620px){#job,#job.low{top:122px}}@media (max-height:480px) and (min-width:621px){#tray{flex-direction:column;gap:5px}#tabs,#tray[data-n="2"] #tabs{display:flex;justify-content:center}#tabs button{flex:0 1 128px}#picks{width:100%;margin:0 auto;flex:none}#picks button{min-height:52px;flex-direction:row;gap:4px;padding:2px 4px;font-size:12px}#picks img{width:32px;height:32px}#picks button{gap:2px;padding:2px}}@media (min-width:561px){#say{top:72px;bottom:auto}}@media (prefers-reduced-motion:reduce){#fork .way{animation:none}}#goals{position:fixed;left:50%;top:9px;translate:-50% 0;z-index:3;display:flex;gap:6px;pointer-events:none}#goals[hidden]{display:none}#goals div{box-sizing:border-box;height:clamp(50px,9vmin,72px);padding:2px 6px;border-radius:15px;background:#fff6e4e8;border:3px solid #2a152055;display:flex;align-items:center;gap:4px}#goals .on{border-color:var(--signal);background:#fff}#goals .ok{background:#c9f2ce;border-color:#38a04e}#goals img{width:clamp(36px,6.6vmin,56px);aspect-ratio:1}#goals i{display:grid;grid-template-columns:1fr 1fr;gap:3px}#goals b{width:9px;height:9px;border-radius:5px;background:#2a152033}#goals b.y{background:#38a04e}#top.lv #tip{visibility:hidden}#pickp,#levels,#won,#again{position:fixed;inset:0;z-index:5;display:grid;overflow:auto;background:#d9a35a;overscroll-behavior:contain}#pickp[hidden],#levels[hidden],#won[hidden],#again[hidden]{display:none}#pickp{grid-template-rows:auto 1fr;background:#e0ab63}.ph{display:flex;gap:9px;align-items:center;padding:10px}.ph h2{margin:0 0 0 8px;color:#2a1520;font-size:clamp(24px,5vmin,40px)}.ph button{width:52px;height:52px;border-radius:16px;background:var(--signal);display:grid;place-content:center;box-shadow:0 4px 0 #0003}#pback{background:#7a1830;color:#fff}.ph svg{width:30px;height:30px}.two{display:grid;grid-template-columns:1fr 1fr;gap:clamp(12px,3vmin,28px);padding:6px clamp(12px,4vmin,40px) clamp(16px,4vmin,40px);max-width:1180px;width:100%;margin:auto;box-sizing:border-box}.two button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:14px;min-height:min(62vh,460px);border-radius:30px;background:#fff6e4;box-shadow:0 7px 0 #0003;color:#2a1520}.two b{font-size:clamp(24px,5.4vmin,44px);line-height:1.05}.two small{font-size:clamp(16px,2.8vmin,22px);font-weight:600}#pl{background:#ffd23f}#pl div{display:flex;align-items:end;justify-content:center;width:100%}#pl img{width:min(48%,34vh)}#pf canvas{width:min(78%,46vh);border-radius:18px}#levels,#again{background:#2a1520ee;place-items:safe center}#levels>div{width:min(1100px,100%);box-sizing:border-box;padding:12px}#levels h2,#again h2{color:#fff;margin:2px 0 10px;font-size:clamp(24px,4.6vmin,36px)}#lrow button{position:relative;overflow:hidden}#lrow canvas{width:100%;height:clamp(54px,11vmin,84px)}#lrow img{position:absolute;left:50%;top:2px;translate:-50% 0;height:clamp(56px,11.5vmin,88px)}#lrow i{display:flex;gap:2px;height:20px}#lrow svg{width:20px;height:20px;fill:#2a152030}#lrow .y svg{fill:#f2a900}#lrow u{text-decoration:none}#lrow .shut canvas,#lrow .shut img{filter:grayscale(1) opacity(.45)}#lrow .shut svg{fill:#2a1520}#lrow .no{animation:nope .4s}@keyframes nope{25%{translate:-7px 0}75%{translate:7px 0}}.lb{display:flex;gap:10px;justify-content:center;padding:12px 0 4px;position:sticky;bottom:0}.lb button{min-height:54px;padding:0 26px;border-radius:18px;background:#fff;color:#2a1520;font-size:clamp(17px,3vmin,24px);box-shadow:0 4px 0 #0003}#lshut{background:var(--signal)}#won{background:#2a1520b0;place-items:safe center}#won>div,#again>div{background:#fff6e4;border-radius:30px;padding:clamp(14px,3vmin,28px);display:grid;gap:10px;justify-items:stretch;width:min(460px,92vw);box-sizing:border-box;text-align:center}#won h2,#again h2{color:#2a1520;margin:0;font-size:clamp(24px,5vmin,36px);line-height:1.1}#ws{list-style:none;margin:0;padding:0;display:grid;gap:5px;text-align:left}#ws li{display:flex;align-items:center;gap:10px;font-size:clamp(17px,3vmin,22px);color:#2a152099}#ws .yes{color:#2a1520}#ws svg{width:34px;height:34px;fill:#2a152026;flex:none}#ws .yes svg{fill:#f2a900}#won button,#again button{min-height:56px;border-radius:18px;background:#fff;color:#2a1520;font-size:clamp(18px,3.2vmin,24px);box-shadow:0 4px 0 #0003;display:flex;align-items:center;justify-content:center;gap:12px;padding:6px 14px}#wn,#again #avisit{background:#38a04e!important;color:#fff!important}#wn canvas{width:86px;height:44px;border-radius:10px}#won [hidden]{display:none!important}@media (max-width:620px){#goals{top:68px;left:auto;right:8px;translate:0;gap:4px}#goals div{height:46px;padding:1px 3px;border-width:2px;gap:2px}#goals img{width:32px}#goals b{width:6px;height:6px}#goals i{gap:2px;grid-template-columns:1fr}#top.lv~#job{top:68px;min-height:46px;padding:1px 4px;border-width:3px;gap:1px}#top.lv~#job img{width:36px;height:36px}#top.lv~#job svg{width:16px}}@media (orientation:portrait){.two{grid-template-columns:1fr;grid-template-rows:1fr 1fr}.two button{min-height:220px}#pl img{width:min(44%,24vh)}#pf canvas{width:min(66%,34vh)}}@media (max-height:480px){#goals div{height:46px}#goals img{width:34px}.two button{min-height:0}.ph{padding:6px 10px}#won h2{font-size:22px}#ws li{font-size:16px}#ws svg{width:26px;height:26px}#won button{min-height:48px}}@media (prefers-reduced-motion:reduce){#lrow .no{animation:none}}',h2='<canvas id="c" aria-label="The rug to build on"></canvas><canvas id="over"></canvas><div id="top"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div id="tip"></div><div id="side"><button class="tb" id="roll"></button><button class="tb dim" id="undo"><svg viewBox="0 0 24 24" ><path d="M8 4 2 10l6 6v-4h6a4 4 0 0 1 0 8H9v3h5a7 7 0 0 0 0-14H8z"/></svg>Undo</button><button class="tb" id="rugb"><svg viewBox="0 0 24 24"><path d="M3 5h18v14H3zm3 3v8h12V8zm6 1.500 1 1.800 2 .2-1.500 1.400.4 2-1.900-1-1.900 1 .4-2L9 11.500l2-.2z"/></svg>Rug</button><button class="tb" id="lands"><svg viewBox="0 0 24 24" ><path d="M3 4h8v7H3zM13 4h8v7h-8zM3 13h8v7H3zM13 13h8v7h-8z"/></svg>Railways</button></div></div><button id="job" hidden><img id="jf" alt=""><b id="jp">+</b><svg viewBox="0 0 24 24"><path d="M3 9.500h10V4l8 8-8 8v-5.500H3z"/></svg><img id="jt" alt=""></button><div id="edit"><div id="hint" hidden>Draw a track!</div><div id="tools"><div id="tray" hidden><div id="tabs"></div><div id="picks"></div></div><div id="bar"><button id="draw"><svg viewBox="0 0 24 24" ><path d="M3 21c5-1 3-7 7-8s4 5 8 2" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="m14 9 6-6 2 2-6 6-3 1z"/></svg>Track</button><button id="river"><svg viewBox="0 0 24 24"><path d="M2 8c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 14c3-3 5 0 7 0s4-3 7 0 4 1 6 0M2 20c3-3 5 0 7 0s4-3 7 0 4 1 6 0" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/></svg>River</button><button id="trains"><svg viewBox="0 0 24 24"><path d="M3 4h8v5h5V5h3v4a3 3 0 0 1 3 3v4H3zM5 6v3h4V6z"/><circle cx="7" cy="18.500" r="2.500"/><circle cx="17" cy="18.500" r="2.500"/></svg>Trains</button><button id="toys"><svg viewBox="0 0 24 24" ><path d="M4 20V11l5-4 5 4v9zM16 20v-6h2.500v6zM17.200 5a4 4 0 0 1 3.300 6.500 4 4 0 0 1-6-1.500z"/></svg>Toys</button><button id="rub"><svg viewBox="0 0 24 24" ><path d="m9 20-6-6L14 3l7 7-10 10zM8 11l6 6" fill="none" stroke="currentColor" stroke-width="2.400" stroke-linejoin="round"/></svg>Rub out</button><button id="drive"><svg viewBox="0 0 24 24" ><path d="M7 4v16l13-8z"/></svg>Drive it!</button></div></div></div><div id="ride" hidden><div class="pill" id="stars"><svg viewBox="0 0 24 24" ><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg><span></span></div><button class="pill" id="view"></button><div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="M"><svg viewBox="0 0 24 24"><path d="m12 2 8 8h-5v12H9V10H4z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div><div id="bot"><div><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><button class="rb" id="turn"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.700 5.800l-2.900.8A5 5 0 0 0 8.300 8.700L11 11.500H3V3.500l3.200 3.200A8 8 0 0 1 12 4zM4.300 14.200l2.900-.8a5 5 0 0 0 8.500 1.900L13 12.500h8v8l-3.200-3.200A8 8 0 0 1 4.300 14.200z"/></svg>Turn</button></div><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div></div><div id="say" role="status" hidden></div><div id="list" hidden><div><h2>My railways</h2><div class="rows" id="mine"></div><h2>Ready-made</h2><div class="rows" id="ready"></div><h2 id="oldh">More of my railways</h2><div class="rows" id="olds"></div><div id="lb"><button id="fresh">Start fresh</button><button id="shut">Close</button></div></div></div><div id="rugs" hidden><div><h2>Pick a rug</h2><div class="rows" id="rugrow"></div><div id="lb2"><button id="wide"></button><button id="black"></button><button id="rshut">Close</button></div></div></div><div id="goals" hidden></div><div id="pickp" hidden><div class="ph"><button id="pback" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="phome" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button><h2>Build a track</h2></div><div class="two"><button id="pl"></button><button id="pf"></button></div></div><div id="levels" hidden><div><h2>Levels</h2><div class="rows" id="lrow"></div><div class="lb"><button id="lfree">Build anything</button><button id="lshut">Close</button></div></div></div><div id="won" hidden><div><h2 id="wh"></h2><ul id="ws"></ul><button id="wn"></button><button id="wstay">Stay on this rug</button></div></div><div id="again" hidden><div><h2 id="ah"></h2><button id="avisit">Visit</button><button id="anew">Play it again</button><button id="ano">Close</button></div></div>',zr=null;function u2(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+c2+"</style>"+h2;let s={host:e},r=b=>n.getElementById(b),a=(b=0,k=0,F=0)=>new nt(b,k,F),o=7,c=()=>(o=o*16807%2147483647)/2147483647,h=new URLSearchParams(t.test||""),p=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,x=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,g=!1,d=(b,...k)=>{try{return t[b]?.(...k)}catch(F){console.warn("builder",b,F)}},y=b=>d("talk",b),C;try{C=new qh({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}C.shadowMap.enabled=!0,C.shadowMap.type=Nr,C.toneMapping=al,C.toneMappingExposure=.86;let v=Math.min(devicePixelRatio||1,x?1.25:1.75);h.has("lo")&&(v=.3),C.setPixelRatio(v);let _=new tr,E=new ti(42,1,.4,1500);{let b=new Ga(C);_.environment=b.fromScene(new $h,.04).texture,_.environmentIntensity=.5,b.dispose()}function N(b,k,F,W){let ot=document.createElement("canvas");ot.width=b,ot.height=k,F(ot.getContext("2d"),b,k);let mt=new Ca(ot);return mt.colorSpace=Qn,mt.anisotropy=4,W&&(mt.wrapS=mt.wrapT=Ir,mt.repeat.set(...W)),mt}let I=(b,k,F)=>(W,ot,mt)=>{W.fillStyle=b,W.fillRect(0,0,ot,mt);for(let V=0;V<F;V++){let K=c()*mt,at=2+c()*7,Et=c()*6;W.strokeStyle=k,W.globalAlpha=.05+c()*.17,W.lineWidth=.6+c()*2.2,W.beginPath();for(let Dt=0;Dt<=ot;Dt+=16)W.lineTo(Dt,K+Math.sin(Dt/ot*Math.PI*2+Et)*at);W.stroke()}W.globalAlpha=1},X=N(512,256,I("#e8c08a","#8d5a28",150),[1,1]);_.background=N(1024,512,(b,k,F)=>{let W=b.createLinearGradient(0,0,0,F);W.addColorStop(0,"#fff0d6"),W.addColorStop(.5,"#eebf8c"),W.addColorStop(1,"#96603a"),b.fillStyle=W,b.fillRect(0,0,k,F),b.filter="blur(16px)";for(let[ot,mt,V,K,at]of[[120,70,130,150,"#fffbe9"],[270,70,130,150,"#fffbe9"],[470,130,90,170,"#c4653f"],[570,90,120,210,"#7d9fae"],[720,60,150,170,"#fffbe9"],[900,120,80,190,"#d9a441"]])b.fillStyle=at,b.fillRect(ot,mt,V,K)}),_.background.mapping=ka,_.backgroundBlurriness=.12,_.fog=new Lo("#e9bd8c",90,330);let B=new Na("#ffe9c4",3.3);B.castShadow=!0,B.shadow.mapSize.set(2048,2048),B.shadow.bias=-4e-4,B.shadow.normalBias=.05,Object.assign(B.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:140}),_.add(B,B.target,new tl("#fff6e6","#8d6a44",.3)),B.intensity=3.2,B.shadow.mapSize.set(x?1536:2560,x?1536:2560),B.shadow.normalBias=.09;let M=new Sn({vertexColors:!0,roughness:.36,metalness:0}),L=new Sn({color:"#f2b632",roughness:.24,metalness:.75}),rt=new un,J=new Ti,it=new Ui;function u(b,k,F=0,W=0,ot=0,mt=0,V=0,K=0,at=1,Et=at,Dt=at){let Lt=b.index?b.toNonIndexed():b.clone();Lt.applyMatrix4(rt.compose(a(F,W,ot),J.setFromEuler(it.set(mt,V,K)),a(at,Et,Dt)));let Jt=new ke(k),Me=Lt.attributes.position.count,$=new Float32Array(Me*3);for(let Wt=0;Wt<Me;Wt++)Jt.toArray($,Wt*3);Lt.setAttribute("color",new ni($,3));for(let Wt in Lt.attributes)["position","normal","color"].includes(Wt)||Lt.deleteAttribute(Wt);return Lt}function xt(b,k=M){let F=new sn(Xa(b),k);return F.castShadow=F.receiveShadow=!0,F}let R=(b,k,F,W=.12)=>new Jh(b,k,F,1,Math.min(W,b/2.1,k/2.1,F/2.1)),U=(b,k,F,W=20)=>new hs(b,k,F,W),Z=(b,k=16)=>(x&&(k=Math.min(k,12)),new Us(b,k,Math.ceil(k*.7))),q=Math.PI/2,Bt=(b,k,F)=>{let W=new Yi([[-k/2,0],[k/2,0],[k/2,.18],[0,F],[-k/2,.18]].map(mt=>new Ht(...mt))),ot=new us(W,{depth:b,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return ot.translate(0,0,-b/2),ot.rotateY(q),ot},yt=(b,k,F=.24)=>[u(Z(.085,10),"#1a1210",F,b,k),u(Z(.085,10),"#1a1210",-F,b,k)],St=.5,Rt=.78,me=_,Ce=[[-1.3,.02],[-1.3,St-.07],[-1.23,St],[-Rt-.2,St],[-Rt-.17,St-.16],[-Rt+.17,St-.16],[-Rt+.2,St],[Rt-.2,St],[Rt-.17,St-.16],[Rt+.17,St-.16],[Rt+.2,St],[1.23,St],[1.3,St-.07],[1.3,.02]],Tt=[[-1.3,.02],[-1.3,St-.07],[-1.23,St],[1.23,St],[1.3,St-.07],[1.3,.02]],re=new Sn({map:X,roughness:.5,side:$n}),ge=new Sn({color:"#8a5c2c",roughness:.7,side:$n}),Ie=new Sn({color:"#d9432f",roughness:.36,side:$n});function oe(b,k,F=!0){let W=[],ot=[],mt=[],V=k.length,K=(Et,Dt)=>[Et.p.x+Et.s.x*Dt[0],Et.p.y+Dt[1],Et.p.z+Et.s.z*Dt[0]];for(let Et=0;Et<(F?V:V-1);Et++){let Dt=k[Et],Lt=k[(Et+1)%V],Jt=W.length/3;b.forEach(Me=>{W.push(...K(Me,Dt),...K(Me,Lt));let $=(Math.abs(Me.t.x)>.7?Me.p.x:Me.p.z)/9;ot.push($,Dt[0]*.22+Dt[1]*.2,$,Lt[0]*.22+Lt[1]*.2)});for(let Me=0;Me<b.length-1;Me++,Jt+=2)mt.push(Jt,Jt+2,Jt+1,Jt+1,Jt+2,Jt+3)}let at=new Un;return at.setAttribute("position",new on(W,3)),at.setAttribute("uv",new on(ot,2)),at.setIndex(mt),at.computeVertexNormals(),at}let fe=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],xn=["red","blue","yellow","purple","orange","white","black"],Pe=(b,k,F,W=1)=>[u(U(.26*W,.34*W,1.5*W,10),"#9a6435",k,.75*W,F),u(Z(1.35*W,12),b,k,2.5*W,F),u(Z(.85*W,10),b,k+.75*W,2*W,F+.3*W),u(Z(.8*W,10),b,k-.7*W,2.1*W,F-.2*W)],Ve=(b,k,F,W=1)=>[u(U(.07*W,.07*W,1*W,6),"#3f8a3a",k,.5*W,F),...[0,1,2,3,4].map(ot=>u(Z(.24*W,8),b,k+Math.cos(ot*1.257)*.3*W,1.05*W,F+Math.sin(ot*1.257)*.3*W,0,0,0,1,.6,1)),u(Z(.2*W,8),"#ffd23f",k,1.12*W,F)],qe=(b,k,F,W)=>[u(U(.2,.32,F,8),"#a87442",b,F/2,k,0,0,.06),...[0,1,2,3,4,5].map(ot=>u(Z(1,8),ot%2?W:"#4da24a",b+Math.cos(ot*1.047)*1.15,F-.12,k+Math.sin(ot*1.047)*1.15,0,-ot*1.047,-.38,1.3,.16,.42)),u(Z(.3,8),"#7a4a22",b,F-.25,k)],Pt=(b,k,F=3.6,W=2.6)=>[u(R(F,W,3),b,0,W/2,0),u(Bt(F+.7,3.9,1.7),k,0,W,0),u(R(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),u(R(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),u(R(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],Vt={tree:()=>[...Pe("#5ba33f",-1.1,.4,1.15),...Pe("#6fb04a",1.6,-1,.9),...Pe("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([b,k,F])=>[u(U(.28*F,.34*F,F,8),"#9a6435",b,.5*F,k),u(new Ri(1.45*F,1.9*F,14),"#2f7a3f",b,1.7*F,k),u(new Ri(1.1*F,1.7*F,14),"#3a8c4a",b,2.8*F,k)]),jungle:()=>[...qe(-1.2,.2,4.4,"#2f8a3c"),...qe(1.5,-1,3.4,"#3b9a45"),u(Z(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...qe(0,0,4.9,"#58b04a"),u(Z(.26,8),"#8a5a2c",.35,4.5,.2),u(Z(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([b,k,F])=>Ve(F,b,k,1.15)),bloom:()=>[...Ve("#ff5fa2",-1,.2,2.3),...Ve("#f2902f",1.5,-.7,1.8),...Ve("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([b,k,F])=>[u(U(.35*F,.5*F,1.4*F,12),"#f6ecd8",b,.7*F,k),u(new Us(1.15*F,16,8,0,Math.PI*2,0,q),"#d9322a",b,1.3*F,k),...[0,1,2,3].map(W=>u(Z(.2*F,8),"#ffffff",b+Math.cos(W*1.57+.4)*.72*F,2.05*F,k+Math.sin(W*1.57+.4)*.72*F))]),house:()=>Pt("#f7e3b0","#c33a2a"),barn:()=>[...Pt("#c8372b","#7a4a35",4.6,3),u(R(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...Pt("#a9d3e8","#2f77b8"),u(R(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[u(U(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),u(new Ri(2,1.9,8),"#d9432f",0,7.1,0),u(R(1.1,1.8,.3),"#2f77b8",0,.9,2),u(U(.5,.5,.4),"#f2b632",0,5.7,1.6,q)],boat:()=>[u(R(1.7,.7,3.4,.3),"#d9432f",0,.5,0),u(R(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),u(U(.08,.08,3.6,8),"#9a6435",0,2.5,.2),u(new Ri(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[u(R(1.6,1.6,1.6),"#d9432f",-.9,.8,0),u(R(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),u(R(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),u(new Ri(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Zt=Xa([u(U(.5,.5,.26,24),"#23262b",0,0,0,0,0,q),u(U(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,q),u(U(.13,.13,.36,12),"#23262b",0,0,0,0,0,q),u(R(.33,.65,.14,.02),"#23262b"),u(R(.33,.14,.65,.02),"#23262b")]),ie=b=>u(U(.2,.2,.3,10),"#c9ccd1",0,.62,b,q),ee=(b,k)=>[u(R(1.8,.36,k,.12),"#23262b",0,.75,0),u(R(1.95,.3,k,.1),b,0,1.05,0),u(R(.18,.75,k,.07),b,.9,1.45,0),u(R(.18,.75,k,.07),b,-.9,1.45,0),u(R(1.95,.75,.18,.07),b,0,1.45,k/2-.09),u(R(1.95,.75,.18,.07),b,0,1.45,-k/2+.09),ie(k/2+.05),ie(-k/2-.05)],Oe=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],ve=(b,k=11,F=.42)=>[...Array(k)].map((W,ot)=>u(Z(F,8),Array.isArray(b)?b[ot%b.length]:b,Math.sin(ot*2.4)*.5,1.45+ot%3*.17,(ot/(k-1)-.5)*2.5)),We={0:b=>[...Ut(1).map(k=>k.clone().translate(0,.95,.75)),...Ut(2).map(k=>k.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(b=>[u(U(.26,.26,2.9,14),"#9a6435",b[0],b[1],0,q),u(U(.21,.21,2.94,14),"#ecc78f",b[0],b[1],0,q)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([b,k,F,W])=>[u(R(.95,.95,.95),W,b,k,F,0,.2),u(R(1,.98,.22,.03),"#ffd23f",b,k,F,0,.2),u(Z(.18,8),"#ffd23f",b+.12,k+.55,F),u(Z(.18,8),"#ffd23f",b-.12,k+.55,F)]),3:()=>[0,1,2,3,4].flatMap(b=>[u(U(.025,.025,2,4),"#7a5a40",Math.sin(b*2.5)*.35,2.3,(b-2)*.5),u(Z(.55,12),Oe[b],Math.sin(b*2.5)*.5,3.5+b%2*.55,(b-2)*.62,0,0,0,1,1.18,1)]),4:()=>ve("#22252b"),6:()=>[-.95,0,.95].flatMap(b=>[u(Z(.42,10),"#ffd23f",0,1.6,b,0,0,0,1,.85,1.25),u(Z(.3,10),"#ffd23f",0,2.12,b+.25),u(new Ri(.13,.3,8),"#f2902f",0,2.08,b+.62,q),...yt(2.2,b+.5,.13)]),7:()=>ve(Oe,13,.36),8:()=>ve("#f2b632"),9:()=>[u(R(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),u(new vi(.42,.17,8,18),"#e2382c",.1,1.88,.6,q),u(Z(.35,10),"#ffd23f",-.25,1.95,-.75)]},Ke=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function je(b,k){let F=new ei,W=xt(b);F.add(W),F.userData={body:W,half:k},F.wheels=[];for(let ot of[k*.6,-k*.6])for(let mt of[-Rt,Rt]){let V=new sn(Zt,M);V.castShadow=!0,V.position.set(mt,.4,ot),F.add(V),F.wheels.push(V)}return me.add(F),F}function et(b){let k=b===fe[6]?"#d3203a":"#23262b",F=je([u(R(1.75,.42,4.5,.14),k,0,.75,0),u(U(.86,.86,2.7,32),b,0,1.72,.55,q),u(U(.9,.9,.5,32),"#23262b",0,1.72,1.85,q),u(U(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,q),u(R(1.8,.32,.4,.1),b,0,.72,2.25),u(R(1.85,2,1.5,.14),b,0,1.9,-1.35),u(R(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),u(R(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),u(U(.36,.26,.95,22),"#23262b",0,2.85,1.55),u(Z(.13,10),"#1a1210",.27,1.88,2.17),u(Z(.13,10),"#1a1210",-.27,1.88,2.17),u(new vi(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),ie(-2.35)],2.25),W=new sn(Xa([u(new vi(.87,.07,8,30),"#fff",0,1.72,1.55),u(new vi(.87,.07,8,30),"#fff",0,1.72,-.3),u(new vi(.7,.07,8,28),"#fff",0,1.72,2.12),u(Z(.4),"#fff",0,2.55,.5),u(new vi(.36,.06,8,22),"#fff",0,3.3,1.55,q)]),L);return W.castShadow=!0,F.add(W),F}let Tn=()=>[0,1,2,3].flatMap(b=>[u(R(.24,4,.16,.05),"#9a6435",Math.sin(b*q)*2,Math.cos(b*q)*2,0,0,0,-b*q),u(R(1,2.9,.08,.03),b%2?"#ffffff":"#f2b632",Math.sin(b*q)*2.35+Math.cos(b*q)*.52,Math.cos(b*q)*2.35-Math.sin(b*q)*.52,.02,0,0,-b*q)]).concat(u(Z(.38),"#d9432f",0,0,.15)),Te=(b,k,F=16)=>new Ri(b,k,F),Fe=(b,k,F=Math.PI*2)=>new vi(b,k,10,24,F),qt=(b,k=0)=>new Ko(b,k),He={lighthouse:()=>[u(U(2.4,2.7,.9,24),"#8f979f",0,.45,0),...[0,1,2,3,4].map(b=>u(U(1.5-b*.14,1.64-b*.14,1.5,24),b%2?"#ffffff":"#d9322a",0,1.6+b*1.5,0)),u(U(1.35,1.35,.3,24),"#33373f",0,8.5,0),u(U(.75,.75,1.3,16),"#ffe27a",0,9.3,0),u(Te(1.15,1.2),"#d9322a",0,10.5,0)],cactus:(b=4)=>[u(U(.62,.7,b,14),"#3f9a4c",0,b/2,0),u(Z(.62,12),"#3f9a4c",0,b,0),...[[1,.45],[-1,.62]].flatMap(([k,F])=>[u(U(.36,.36,1.3,10),"#3f9a4c",k*.95,b*F,0,0,0,q),u(U(.36,.36,1.6,10),"#46a854",k*1.5,b*F+.75,0),u(Z(.36,10),"#46a854",k*1.5,b*F+1.55,0)]),u(Z(.32,8),"#f06aa0",.1,b+.62,0)],snowman:()=>[u(Z(1.5),"#ffffff",0,1.3,0),u(Z(1.1),"#ffffff",0,3.2,0),u(Z(.8),"#ffffff",0,4.7,0),u(Te(.17,.8,10),"#f2802f",0,4.7,1.05,q),u(Fe(.78,.2),"#d9322a",0,4.02,0,q),u(R(.36,1.2,.25,.08),"#d9322a",.5,3.5,.95),u(U(.95,.95,.14,20),"#22262e",0,5.32,0),u(U(.6,.6,.9,20),"#22262e",0,5.8,0),...[2.9,3.5].map(b=>u(Z(.13,8),"#22262e",0,b,1.05)),...yt(4.95,.68,.27).map(b=>b)],rocket:()=>[u(U(1.35,1.1,5,24),"#ffffff",0,3.9,0),u(Te(1.35,2.4,24),"#d9322a",0,7.6,0),u(Fe(.62,.16),"#2f77b8",0,4.8,1.28),u(Z(.55,14),"#8fdcf5",0,4.8,1.05,0,0,0,1,1,.6),u(U(1.4,1.4,.4,24),"#d9322a",0,2.3,0),...[0,1,2,3].map(b=>u(R(.3,2.4,1.7,.1),"#2f77b8",Math.sin(b*q+.78)*1.55,1.6,Math.cos(b*q+.78)*1.55,0,b*q+.78)),u(U(.7,1,.8,16),"#4a4f58",0,1,0)],crater:(b=1.6)=>[u(Fe(b,.38),"#8f929c",0,.12,0,q),u(U(b,b,.1,24),"#72757f",0,.08,0)],volcano:()=>[u(new hs(1.1,4.2,5.6,12,1),"#7a5140",0,2.8,0),u(U(1.15,1.3,.5,12),"#e2401f",0,5.6,0),u(Z(.9,10),"#ff8a2a",0,5.8,0),...[[.3,1],[2.2,1.5],[4.2,.8]].map(([b,k])=>u(R(.7,k*2.4,.4,.15),"#f0561f",Math.sin(b)*(1.6+k*.55),5-k*1.2,Math.cos(b)*(1.6+k*.55),-.5*Math.cos(b),0,.5*Math.sin(b))),...[0,1,2].map(b=>u(Z(.8+b*.25,10),"#d8d3d0",.3+b*.6,7.2+b*1.1,-b*.3))],dino:(b="#55b04a",k="#f2d35a")=>[u(Z(1.7),b,0,2.5,0,0,0,0,.95,1,1.5),u(U(.6,1,3.2,14),b,0,4.4,2.6,.5),u(Z(1.05),b,0,6.1,3.5,0,0,0,.9,.85,1.25),u(Te(.8,3.6,14),b,0,2.2,-3.4,-1.75),...[[.95,1.3],[-.95,1.3],[.95,-1.2],[-.95,-1.2]].map(F=>u(U(.52,.6,1.9,12),b,F[0],.95,F[1])),...[-2.6,-1.5,-.4,.7,1.7].map((F,W)=>u(Te(.5,1.1,4),k,0,[2.9,4.1,4.45,4.4,4.7][W],F)),...[.5,-.5].flatMap(F=>[u(Z(.24,10),"#ffffff",F,6.5,4.1),u(Z(.14,8),"#1a1210",F*1.05,6.52,4.3)]),u(Fe(.4,.06,Math.PI),"#1a1210",0,5.75,4.7,.2,0,Math.PI)],lolly:(b="#ff5f9e",k="#ffffff",F=4)=>[u(U(.17,.17,F,10),"#ffffff",0,F/2,0),u(U(1.5,1.5,.6,30),b,0,F+1.2,0,q),u(Fe(1.02,.17),k,0,F+1.2,.25),u(Fe(.48,.17),k,0,F+1.2,.28),u(Fe(1.02,.17),k,0,F+1.2,-.25)],cane:()=>[...[0,1,2,3,4].map(b=>u(U(.34,.34,.85,14),b%2?"#ffffff":"#e02f45",0,.42+b*.85,0)),...[0,1,2,3,4].map(b=>u(U(.34,.34,.72,14),b%2?"#e02f45":"#ffffff",.85-Math.cos(b*.7+.3)*.85,4.3+Math.sin(b*.7+.3)*.95,0,0,0,-(b*.7+.3)))],cupcake:()=>[u(U(1.5,1.1,1.6,16),"#8a5fc7",0,.8,0),u(Z(1.65),"#ffd0e2",0,1.9,0,0,0,0,1,.62,1),u(Z(1.15),"#ffb3d1",0,2.7,0,0,0,0,1,.65,1),u(Z(.62),"#ffd0e2",0,3.35,0),u(Z(.4),"#d9203a",0,3.95,0),...[...Array(9)].map((b,k)=>u(Z(.13,6),["#ffd23f","#5cb8ff","#5fdc78"][k%3],Math.sin(k*2.4)*1.35,2.35+k%3*.12,Math.cos(k*2.4)*1.35))],coral:(b="#f0567a")=>[[-.3,0,3.2,.12],[.75,.3,2.4,-.5],[-1,.2,2.1,.55],[.15,-.5,2.7,-.12]].flatMap(([k,F,W,ot])=>[u(U(.24,.36,W,10),b,k-ot*W*.4,W/2,F,0,0,ot),u(Z(.42,10),b,k-ot*W*.95,W,F)]).concat(u(Z(.9,10),b,0,.2,0,0,0,0,1.3,.5,1)),fish:(b="#ff9b2f",k="#ffffff")=>[u(Z(1),b,0,0,0,0,0,0,.55,.9,1.35),u(Z(.92),k,0,0,.25,0,0,0,.6,.97,.24),u(Z(.8),k,0,0,-.62,0,0,0,.56,.85,.2),u(Te(.8,1.1,4),b,0,0,-1.65,q,0,0,.35,1,1),u(Te(.45,.8,4),b,0,.95,-.1,-.3,0,0,.35,1,1),...[.42,-.42].flatMap(F=>[u(Z(.2,8),"#ffffff",F,.22,.92),u(Z(.12,8),"#1a1210",F*1.2,.22,1.02)])],weed:()=>[0,1,2,3].flatMap(b=>[0,1,2].map(k=>u(Z(.42,8),b%2?"#2f9a5a":"#49b86c",Math.sin(b*1.9)*.8+Math.sin(k*1.6+b)*.25,.6+k*1.05,Math.cos(b*1.9)*.6,0,0,Math.sin(k*2+b)*.35,.55,1.7,.4))),tower:(b,k,F=2.6)=>[u(R(F,b,F,.12),k,0,b/2,0),u(R(F*.7,.5,F*.7,.1),"#5a6070",0,b+.2,0),...[...Array(Math.floor(b/1.25)-0)].flatMap((W,ot)=>[-1,0,1].flatMap(mt=>[u(R(.44,.6,.08,.02),(ot*3+mt*5+b|0)%4?"#ffe58a":"#9fdcf3",mt*F*.29,.95+ot*1.2,F/2+.01),u(R(.08,.6,.44,.02),(ot+mt+b|0)%3?"#ffe58a":"#9fdcf3",F/2+.01,.95+ot*1.2,mt*F*.29)])).filter((W,ot)=>!0)],lamp:()=>[u(U(.13,.2,4.2,10),"#22262e",0,2.1,0),u(Z(.55,12),"#fff0b0",0,4.5,0),u(Te(.6,.45,12),"#22262e",0,5.05,0)],rock:(b="#c9773f")=>[u(qt(1.5,1),b,0,.9,0,.3,.4,0,1.2,1,1),u(qt(.9,1),b,1.6,.5,.7,.9,0,0)],mesa:()=>[u(U(2.1,2.6,4.6,9),"#c9703a",0,2.3,0),u(U(2.25,2.25,.7,9),"#e08a4c",0,3.1,0),u(U(2.3,2.2,.6,9),"#a9552a",0,4.6,0)],palm:()=>Vt.palm(),boat:()=>Vt.boat(),moonball:()=>[u(Z(1.5,20),"#fff3c2",0,0,0),u(Z(.35,8),"#ead89a",.5,.5,1.2),u(Z(.25,8),"#ead89a",-.5,-.2,1.35)],car:(b="#ffd23f")=>[u(R(1.7,.8,3.4,.25),b,0,.75,0),u(R(1.5,.8,1.7,.25),"#bfe9f7",0,1.45,-.1),u(R(1.52,.2,1.6,.08),b,0,1.9,-.1),...[-1,1].flatMap(k=>[-.8,.8].map(F=>u(U(.42,.42,.3,14),"#1d1e22",F,.42,k*1.05,0,0,q)))]},Ae=(b,k,F,W,ot)=>{let mt=new Yi;mt.absarc(0,0,k,F,W,!1),mt.absarc(0,0,b,W,F,!0);let V=new us(mt,{depth:ot,bevelEnabled:!1,curveSegments:16});return V.rotateX(-q),V},De=(b,k,F)=>{let W=new Yi;W.absarc(0,0,k,0,Math.PI,!1),W.absarc(0,0,b,Math.PI,0,!0);let ot=new us(W,{depth:F,bevelEnabled:!1,curveSegments:20});return ot.translate(0,0,-F/2),ot};Object.assign(Vt,{turntable:()=>[u(U(4,4.15,.45,36),"#7f858c",0,.22,0),u(U(3,3,.55,36),"#9aa0a7",0,.28,0),...[...Array(12)].map((b,k)=>u(R(.7,.14,.9,.04),"#686e75",Math.cos(k*.5236)*3.5,.46,Math.sin(k*.5236)*3.5,0,-k*.5236+q)),u(R(2.6,.16,6,.05),"#e8c08a",0,.6,0),...[-Rt,Rt].map(b=>u(R(.32,.03,6,.01),"#a8763c",b,.69,0)),u(U(.3,.3,1.3,12),"#d9322a",-2.3,1.1,1.4),u(Z(.36,10),"#ffd23f",-2.3,1.85,1.4)],roundhouse:()=>{let b=q-.95,k=q+.95,F=5.4,W=[u(Ae(3.2,8.6,b,k,3.6),"#c5bfb5",0,0,F),u(Ae(2.9,5.1,b-.04,k+.04,.5),"#1f63c9",0,3.6,F),u(Ae(4.8,7,b-.04,k+.04,.5),"#2f77d8",0,4.1,F),u(Ae(6.7,8.9,b-.04,k+.04,.5),"#1f63c9",0,4.6,F)];for(let ot of[-1,0,1]){let mt=q+ot*.6;W.push(u(R(.3,2.7,1.7,.05),"#c8202c",Math.cos(mt)*3.15,1.4,F-Math.sin(mt)*3.15,0,mt),u(R(.36,.2,1.5,.03),"#f3e9dc",Math.cos(mt)*3.1,1.5,F-Math.sin(mt)*3.1,0,mt))}return W.map(ot=>(ot.rotateY(Math.PI),ot))},peak:()=>[u(new hs(2.7,4.1,2.6,11,1),"#2c9a4a",0,1.3,0),u(new hs(1.5,2.7,2.4,10,1),"#6f8f78",0,3.8,0),u(Te(1.62,3,10),"#ffffff",0,6.3,0),u(qt(.8,0),"#8b9096",-2.6,1.6,2,.4),u(qt(.6,0),"#8b9096",2.7,1.4,1.7,.9),u(Te(.6,1.7,10),"#2f7a3f",2.9,1.9,-1.4),u(Te(.6,1.7,10),"#2f7a3f",-3,1.7,-.6),...yt(5.9,1.28,.32).slice(0,0)],crane:()=>[u(R(5,.45,5,.12),"#5b6068",0,.22,0),...[-1.7,1.7].flatMap(b=>[-1.7,1.7].map(k=>u(U(.34,.34,4.2,12),"#e3b57a",b,2.4,k))),u(R(4.6,.55,4.6,.12),"#f5c518",0,4.6,0),u(R(2,2,2.2,.15),"#f5c518",0,5.9,0),u(R(2.04,.8,1,.05),"#bfe9f7",0,6.2,.4),...[-.5,.5].flatMap(b=>[u(R(.24,.24,7.4,.03),"#f5c518",b,7,3.4,-.22),u(R(.24,.24,7.4,.03),"#f5c518",b,8,3.4,-.22)]),...[0,1,2,3,4].flatMap(b=>[-.5,.5].map(k=>u(R(.13,1.35,.13,.02),b%2?"#2b2c31":"#f5c518",k,6.9+b*.33,.7+b*1.4,b%2?.6:-.6))),u(U(.05,.05,5.2,5),"#d8d8d8",0,5.7,6.6),u(Z(.42,12),"#d9322a",0,3.1,6.6),u(Fe(.42,.12),"#2b2c31",0,2.4,6.6)].map(b=>b.translate(0,0,-1.6)),rainbow:()=>[u(De(3.35,3.95,1.7),"#ef4a5a",0,1.2,0),u(De(2.8,3.4,1.75),"#ff9b2f",0,1.2,0),u(De(2.25,2.85,1.8),"#ffd45e",0,1.2,0),u(De(1.7,2.3,1.85),"#5fc36b",0,1.2,0),u(De(1.15,1.75,1.9),"#5aa7ee",0,1.2,0),...[-1,1].flatMap(b=>[u(R(2.9,1.3,1.9,.15),"#e8c08a",b*2.55,.6,0),u(Z(.8,12),"#ffffff",b*3.4,1.5,.7),u(Z(.95,12),"#eaf6fd",b*2.5,1.6,.8),u(Z(.7,12),"#ffffff",b*1.7,1.4,.7)])],helipad:()=>[u(R(7.4,.5,7.4,.15),"#cf2330",0,2.5,0),...[[-3,-3],[3,-3],[-3,3],[3,3]].map(b=>u(U(.36,.36,2.4,12),"#e3b57a",b[0],1.2,b[1])),u(Fe(2.5,.16),"#ffffff",0,2.74,0,q,0,0,1,1,.35),...[-.8,.8].map(b=>u(R(.42,.06,2.6,.02),"#ffffff",b,2.78,0)),u(R(1.7,.06,.42,.02),"#ffffff",0,2.78,0),...[-3.4,3.4].flatMap(b=>[-3.4,3.4].map(k=>u(Z(.2,8),"#ffd23f",b,2.95,k)))],chopper:()=>[u(Z(1.25,16),"#2f77b8",0,1.75,.4,0,0,0,1,1,1.3),u(Z(1.05,16),"#bfe9f7",0,1.95,1,0,0,0,.93,.85,1.1),u(U(.18,.42,3.2,12),"#2f77b8",0,2.1,-2.5,q),u(R(.16,1.3,.8,.05),"#ffd23f",0,2.6,-3.9),u(R(.1,1.6,.16,.02),"#23262b",.2,2.3,-3.9,.6),u(U(.14,.14,.8,10),"#23262b",0,3.3,.2),u(R(6.6,.1,.42,.04),"#23262b",0,3.7,.2,0,.5),u(R(6.6,.1,.42,.04),"#23262b",0,3.71,.2,0,.5+q),u(Z(.22,8),"#ffd23f",0,3.8,.2),...[-.85,.85].flatMap(b=>[u(U(.1,.1,3,8),"#c9ccd1",b,.2,.3,q),u(U(.08,.08,.8,8),"#c9ccd1",b*.9,.6,1),u(U(.08,.08,.8,8),"#c9ccd1",b*.9,.6,-.4)])],logs:()=>{let b=(k,F,W,ot,mt=.6,V=6)=>[u(U(mt,mt,V,14),ot,k,F,W,q),u(U(mt*.8,mt*.8,V+.05,14),"#e6b98a",k,F,W,q)];return[u(R(4.6,.4,5,.1),"#efcb95",0,.2,0),...b(-1.3,1,0,"#b06a3a"),...b(0,1,0,"#9c4f28"),...b(1.3,1,0,"#a85c30"),...b(-.65,2.05,0,"#9c4f28"),...b(.65,2.05,0,"#b06a3a"),...b(0,3.1,0,"#a85c30"),...[-2.1,2.1].flatMap(k=>[-1.6,1.6].map(F=>u(U(.18,.18,2.6,8),"#e3b57a",k,1.3,F)))]},dumper:()=>[u(R(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),u(R(2.4,1.9,1.9,.2),"#f5c518",0,2,1.7),u(R(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),u(R(2.6,.3,3.3,.08),"#f0862c",0,1.35,-1.1),u(R(.25,1.3,3.3,.06),"#f0862c",1.25,2,-1.1),u(R(.25,1.3,3.3,.06),"#f0862c",-1.25,2,-1.1),u(R(2.6,1.3,.25,.06),"#f0862c",0,2,.5),...[...Array(8)].map((b,k)=>u(Z(.55,8),k%2?"#9a7048":"#7a5636",Math.sin(k*2.4)*.7,1.85+k%3*.15,-1.1+Math.cos(k*2.4)*1)),...[-1.7,1.7].flatMap(b=>[-1.2,1.2].map(k=>u(U(.7,.7,.5,18),"#1d1e22",k,.7,b,0,0,q)))],blackbridge:()=>{let b=[u(R(8.2,.35,2.8,.06),"#e8c08a",0,.6,0)];for(let k of[-1.5,1.5]){b.push(u(R(8.2,.4,.3,.03),"#202126",0,.8,k),u(R(5.4,.36,.3,.03),"#202126",0,4,k));for(let F of[-1,1])b.push(u(R(.3,3.6,.3,.03),"#202126",F*3.3,2.4,k,0,0,F*.42));for(let[F,W]of[[-1.8,.5],[0,-.5],[1.8,.5]])b.push(u(R(.2,3.7,.2,.02),"#202126",F,2.4,k,0,0,W))}for(let k of[-2.4,0,2.4])b.push(u(R(.25,.25,3.2,.03),"#202126",k,4,0));for(let k of[-3.4,3.4])b.push(u(R(.8,.9,3,.08),"#33353b",k,.45,0));return b},cactus:()=>[...He.cactus(4)],pond:()=>[u(U(3.3,3.4,.16,30),"#e3c587",0,.08,0),u(U(2.8,2.8,.2,30),"#4aa3cf",0,.1,0),...[[1.2,.8,.6],[-1.1,-.6,.5],[-.3,1.4,.42]].flatMap(([b,k,F])=>[u(U(F,F,.06,14),"#3f9a4c",b,.24,k)]),u(Z(.22,8),"#ff8fc0",1.2,.4,.8),u(qt(.55),"#8f949c",2.6,.3,-1.5),u(qt(.4),"#c3c8cf",2.1,.2,-2.1)],rock:()=>He.rock("#9aa0a8"),volcano:()=>He.volcano(),coral:()=>[...He.coral("#f0567a"),...He.coral("#ff9b4f").map(b=>b.scale(.7,.7,.7).translate(2,0,1.2)),...He.weed().map(b=>b.scale(.8,.8,.8).translate(-1.8,0,1.2))],tower:()=>He.tower(8.4,"#6f8fb5",3),lighthouse:()=>He.lighthouse(),snowman:()=>He.snowman(),rocket:()=>He.rocket(),lolly:()=>[...He.lolly(),...He.lolly("#5cb8ff","#ffffff",2.4).map(b=>b.scale(.8,.8,.8).translate(2.1,0,.8))],cane:()=>[...He.cane(),...He.cane().map(b=>b.scale(.7,.7,.7).translate(-2,0,1))],cupcake:()=>He.cupcake(),auto:()=>He.car("#e8433c"),lamp:()=>He.lamp(),castle:()=>[u(R(5,3,3.6,.1),"#c9ccd6",0,1.5,0),...[-2.6,2.6].flatMap(b=>[-1.7,1.7].flatMap(k=>[u(U(.85,.95,4.6,14),"#b7bbc8",b,2.3,k),u(Te(1.15,1.9,14),"#7a3aa3",b,5.5,k)])),...[-1.6,-.55,.55,1.6].map(b=>u(R(.6,.6,3.7,.05),"#c9ccd6",b,3.2,0)),u(R(1.5,2,.3,.1),"#6b3f1f",0,1,1.8),u(U(.05,.05,1.2,6),"#6b3f1f",0,4.1,0),u(R(.9,.55,.06,.02),"#e2382c",.45,4.5,0)],fountain:()=>[u(U(2.7,2.9,.8,26),"#c5bfb5",0,.4,0),u(U(2.35,2.35,.1,26),"#4aa3cf",0,.8,0),u(U(.35,.5,2,14),"#c5bfb5",0,1.6,0),u(U(1.2,.5,.45,20),"#c5bfb5",0,2.6,0),u(Te(.35,1.3,12),"#cdeefa",0,3.3,0),...[0,1,2,3,4,5].map(b=>u(Z(.17,8),"#cdeefa",Math.cos(b*1.05)*1.5,2+b%2*.4,Math.sin(b*1.05)*1.5))],ferris:()=>[...[-.55,.55].flatMap(b=>[u(Fe(3,.14),"#e2382c",0,4.1,b),u(R(.25,4.6,.25,.04),"#f4f4f4",-1.2,2.1,b*1.7,0,0,-.5),u(R(.25,4.6,.25,.04),"#f4f4f4",1.2,2.1,b*1.7,0,0,.5),...[0,1,2,3].map(k=>u(R(.12,6,.12,.02),"#ffd23f",0,4.1,b,0,0,k*Math.PI/4))]),u(U(.35,.35,2.2,14),"#2f77b8",0,4.1,0,q),...[...Array(8)].map((b,k)=>u(R(.95,.8,1,.18),Oe[k%5],Math.cos(k*.785)*3,4.1+Math.sin(k*.785)*3-.35,0)),u(R(4.6,.3,2.6,.08),"#e8c08a",0,.15,0)],circus:()=>[u(U(2.9,2.9,2.4,16),"#fff6e4",0,1.2,0),...[...Array(8)].map((b,k)=>u(R(1.05,2.42,.12,.02),"#e2382c",Math.sin(k*.785)*2.86,1.2,Math.cos(k*.785)*2.86,0,k*.785)),u(Te(3.4,2.3,16),"#e2382c",0,3.5,0),u(Te(1.5,1.05,16),"#ffd23f",0,4.3,0),u(U(.05,.05,1.1,6),"#6b3f1f",0,5.2,0),u(R(.8,.45,.06,.02),"#2f77b8",.4,5.5,0),u(R(1.2,1.7,.2,.05),"#7a3aa3",0,.85,2.95)],balloon:()=>[u(Z(2.2,20),"#e2382c",0,6.4,0,0,0,0,1,1.12,1),u(Fe(2.17,.16),"#ffd23f",0,6.4,0,q),u(Fe(1.8,.13),"#ffffff",0,7.7,0,q),u(Fe(1.8,.13),"#ffffff",0,5.1,0,q),u(R(1.4,1.1,1.4,.12),"#a87442",0,1.9,0),...[[.6,.6],[-.6,.6],[.6,-.6],[-.6,-.6]].map(b=>u(U(.035,.035,2.2,5),"#6b4a2a",b[0],3.4,b[1])),u(U(.05,.05,1.5,5),"#6b4a2a",0,.7,0)],dome:()=>[u(new Us(2.9,20,10,0,Math.PI*2,0,q),"#cfe9f7",0,.2,0),u(Fe(2.9,.24),"#8d99a5",0,.25,0,q),u(R(1.5,1.6,1.6,.2),"#8d99a5",0,.8,2.6),u(R(.9,1.1,.12,.04),"#23303b",0,.7,3.42),u(U(.05,.05,1.5,6),"#8d99a5",0,3.6,0),u(Z(.22,8),"#e2382c",0,4.4,0)],parasol:()=>[u(U(.1,.1,4.2,8),"#f4efe4",0,2.1,0,0,0,.1),u(Te(2.5,1.2,12),"#e2382c",-.2,4.2,0,0,.1),u(Te(1.4,.7,12),"#ffffff",-.22,4.5,0,0,.1),u(R(1.6,.12,3,.05),"#2f77b8",1.7,.1,.4,0,.3),u(Z(.45,12),"#ffd23f",-1.6,.45,1.3)],egg:()=>[u(U(1.6,1.9,.5,14),"#a87442",0,.25,0),u(Z(1.25,18),"#fff3d6",0,1.6,0,0,0,0,1,1.3,1),...[[.7,1.9,.95],[-.6,1.4,1.05],[.1,2.6,.8],[-.9,2.2,.5],[1.05,1.2,.4]].map((b,k)=>u(Z(.26,8),k%2?"#5fc36b":"#ff9b2f",...b))],chest:()=>[u(R(3,1.4,2,.12),"#9a5a2a",0,.7,0),u(U(1,1,3,18),"#a8662f",0,1.5,-.35,0,0,q),...[-1,1].map(b=>u(R(.28,1.5,2.1,.04),"#f2b632",b,.75,0)),u(R(.5,.6,.2,.05),"#f2b632",0,1.2,1.02),...[...Array(9)].map((b,k)=>u(Z(.22,8),k%3?"#ffd23f":"#e2382c",-1.1+k*.27,1.55,.72))],rug:()=>[u(R(6.4,.12,6.4,.05),"#1d1e27",0,.08,0),u(R(5.8,.13,5.8,.04),"#7d4137",0,.09,0),u(R(5.3,.14,5.3,.04),"#1d1e27",0,.1,0),...[[-1.4,-1.4,"#a86a80"],[1.4,1.2,"#8d632c"],[1.3,-1.4,"#bcc2d2"],[-1.3,1.4,"#59624a"],[0,0,"#934a62"]].flatMap(([b,k,F])=>[...[0,1,2,3,4,5].map(W=>u(Z(.4,8),F,b+Math.cos(W*1.05)*.5,.18,k+Math.sin(W*1.05)*.5,0,0,0,1,.12,1)),u(Z(.25,8),"#b98a3c",b,.2,k,0,0,0,1,.25,1)])],blackrail:()=>[0,1,2].flatMap(b=>[u(R(2.6,.4,6,.06),"#26272c",0,.22+b*.42,0,0,b*.5-.4),...[-Rt,Rt].map(k=>u(R(.18,.1,5.8,.02),"#8b9096",k*Math.cos(b*.5-.4),.46+b*.42,-k*Math.sin(b*.5-.4),0,b*.5-.4))])}),Object.assign(We,{5:b=>[u(R(1.9,1.35,3.3,.12),"#fff2c2",0,1.85,0),u(R(2.1,.3,3.6,.12),b,0,2.65,0),...[-1,1].flatMap(k=>[-1,0,1].map(F=>u(R(.08,.6,.65,.03),"#9fdcf3",k*.95,1.95,F)))],10:()=>[u(U(.5,.5,2,16),"#ffffff",0,1.9,-.2,q),u(Te(.5,.9,16),"#e2382c",0,1.9,1.25,q),...[0,1,2,3].map(b=>u(R(.12,.6,.6,.03),"#2f77b8",Math.sin(b*q)*.55,1.9+Math.cos(b*q)*.55,-1,0,0,-b*q)),u(Z(.2,8),"#5cc8ff",0,2.38,.3)],11:()=>He.dino().map(b=>b.scale(.33,.33,.33).translate(0,1.2,-.1)),12:()=>[u(U(.75,.75,.6,20),"#ffd0e2",0,1.65,0),u(U(.55,.55,.5,20),"#ffffff",0,2.15,0),u(U(.05,.05,.45,6),"#5cb8ff",0,2.6,0),u(Z(.11,8),"#ff9b2f",0,2.88,0),...[0,1,2,3,4,5].map(b=>u(Z(.1,8),"#e2382c",Math.cos(b*1.05)*.62,2,Math.sin(b*1.05)*.62))],pumpkins:()=>ve("#f2801b",7,.45),teddies:()=>[-.6,.5].flatMap(b=>[u(Z(.4,10),"#a8703f",0,1.6,b),u(Z(.32,10),"#b98050",0,2.15,b+.05),...[-1,1].map(k=>u(Z(.13,8),"#a8703f",k*.25,2.42,b)),...yt(2.2,b+.34,.11)])});let H=[4,1,2,6,7,8,"pumpkins","teddies"],A=["#e2b548","#e6ecf1","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff7a3c"],ht=[["Cow","#ffffff","#ffb3c1"],["Pig","#ffa9c0","#ff7f9f"],["Sheep","#4a4046","#6d6068"],["Crab","#f0573c","#ffb199"],["Seal","#8fa3b5","#dfe8ef"],["Duck","#ffd23f","#f2801b"],["Camel","#d9a860","#f3d9ab"],["Lizard","#59b85c","#b9e38b"],["Desert fox","#efb66e","#fff1d8"],["Penguin","#2d3a4c","#f2801b"],["Polar bear","#f7fbff","#cfe0ea"],["Reindeer","#a8703f","#e9c9a0"],["Cat","#8b8fa3","#ffc2cf"],["Owl","#9a6b43","#f2b23a"],["Mouse","#c5bcc8","#ffb9c9"],["Alien","#7be07a","#ffe04a"],["Robot","#b8c4cf","#5cc8ff"],["Space dog","#d99a5b","#fff0dc"],["Monkey","#8a5a3a","#f1c79c"],["Tiger","#ff9d3b","#fff0dc"],["Parrot","#e8433c","#ffd23f"],["T. rex","#5fae4f","#c7e59a"],["Triceratops","#6f8fd0","#c9d8f7"],["Baby dino","#ff9fc0","#ffe1ec"],["Gingerbread","#c07a3f","#ffffff"],["Gummy bear","#ff5c7a","#ffb0be"],["Unicorn","#ffffff","#ffc4dd"],["Octopus","#b57bea","#e3cbfa"],["Fish","#ff9a3c","#ffe0b8"],["Turtle","#6cc070","#d3efb4"],["Raccoon","#9298a3","#eceff3"],["Pigeon","#8896b0","#f2a33a"],["Puppy","#f0d3a6","#a8703f"]],Ut=b=>{let[k,F,W]=ht[b]||ht[1],ot=[],mt=(...$)=>ot.push(...$),V="#1a1210",K=($,Wt,pe,At,Se,gn=1,pi=1,gs=1,mi=12)=>mt(u(Z($,mi),Wt,pe,At,Se,0,0,0,gn,pi,gs)),at=($,Wt,pe,At,Se,gn,pi=0,gs=0,mi=10)=>mt(u(Te($,Wt,mi),pe,At,Se,gn,pi,0,gs)),Et=$=>[1,-1].forEach($),Dt=($=F)=>[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].forEach(Wt=>mt(u(U(.18,.18,.55,10),$,Wt[0],.27,Wt[1]))),Lt=($=1.98,Wt=.95,pe=.24)=>mt(...yt($,Wt,pe)),Jt=($=F,Wt=W)=>{K(.8,$,0,.95,0,1,1,1.2,14),K(.6,F,0,1.8,.45,1,1,1,14),K(.36,Wt,0,1.62,.85,1.1,.8,.8),Dt(),Lt()},Me=($=W,Wt="#ffffff")=>{K(.68,F,0,.95,0,.95,1.15,1,14),K(.48,Wt,0,.85,.28,.95,1.15,.9),K(.5,F,0,1.85,.1,1,1,1,14),at(.17,.42,$,0,1.82,.68,q),Et(pe=>{K(.36,F,pe*.68,1,-.05,.35,1.3,1),K(.18,$,pe*.24,.08,.2,1,.5,1.4,8)}),Lt(2,.5,.19)};switch(k){case"Cow":Jt(),Et($=>{at(.11,.4,"#e8d2a4",$*.3,2.4,.4),K(.2,F,$*.62,2,.35,1.4,.6,.6,8)}),[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].forEach($=>K(.32,"#3a2b26",...$,1,1,1,8));break;case"Pig":Jt(),Et($=>at(.2,.36,W,$*.36,2.32,.4,0,-$*.4));break;case"Sheep":K(.8,"#ffffff",0,1,0,1,1,1.2);for(let $=0;$<10;$++)K(.42,"#ffffff",Math.cos($*2.4)*.6,1.15+Math.sin($*1.7)*.4,Math.sin($*2.4)*.75,1,1,1,8);K(.52,F,0,1.8,.6),K(.42,"#ffffff",0,2.25,.4,1,.8,1,8),Et($=>K(.2,F,$*.55,1.9,.5,1.5,.6,.6,8)),Dt(),Lt(1.95,1.06,.2);break;case"Crab":K(.95,F,0,.75,0,1.25,.7,.9,14),Et($=>{K(.12,F,$*.35,1.5,.35,1,2.4,1,8),K(.2,"#ffffff",$*.35,1.8,.4,1,1,1,8),K(.11,V,$*.36,1.82,.55,1,1,1,8),K(.42,F,$*1.5,1.05,.6,1,.8,.9),at(.2,.6,F,$*1.62,1.5,.65,.2,-$*.3),[-.5,0,.5].forEach(Wt=>mt(u(U(.09,.09,.9,6),F,$*1.15,.35,Wt,0,0,$*.9)))}),mt(u(Fe(.3,.05,Math.PI),V,0,.8,.86,0,0,Math.PI));break;case"Seal":K(.75,F,0,.7,-.3,1,.85,1.7,14),K(.6,F,0,1.4,.65,1,1.15,1,14),K(.3,W,0,1.3,1.12,1.2,.75,.7),K(.1,V,0,1.42,1.32),Et($=>{K(.4,F,$*.85,.25,.4,1.2,.25,.7),K(.35,F,$*.35,.35,-1.7,.8,.25,1.2)}),Lt(1.68,1.14,.22);break;case"Duck":Me(W,F);break;case"Pigeon":Me(W,"#c3cddd");break;case"Parrot":Me(W,W),Et($=>K(.3,"#2f77b8",$*.78,.85,-.1,.35,1.3,1.1)),mt(u(R(.3,.12,1.2,.04),"#2f77b8",0,.5,-.95,-.5));break;case"Penguin":Me(W);break;case"Owl":Me(W,"#e9d2b0"),Et($=>{K(.24,"#fff3d6",$*.2,1.98,.42,1,1,.5),at(.13,.35,F,$*.3,2.4,.05)}),Lt(2,.58,.2);break;case"Camel":Jt(),K(.42,F,0,1.75,-.3,1,1,.9),K(.38,F,0,1.65,-.85,1,1,.9),Et($=>K(.14,F,$*.35,2.35,.35));break;case"Lizard":Jt(),at(.42,1.9,F,0,.75,-1.5,-q),[.1,-.4,-.9].forEach(($,Wt)=>at(.18,.4,W,0,1.85-Wt*.12,$,0,0,4));break;case"Desert fox":Jt(),Et($=>at(.24,.85,F,$*.36,2.55,.35,0,-$*.25)),K(.32,F,0,1.1,-1.3,.9,.9,1.7),K(.24,W,0,1.15,-1.8),K(.1,V,0,1.68,1.15);break;case"Polar bear":case"Gummy bear":Jt(),Et($=>K(.22,F,$*.42,2.3,.35)),K(.1,k[0]==="P"?V:"#c93350",0,1.7,1.14);break;case"Reindeer":Jt(),Et($=>{mt(u(U(.06,.07,.9,6),"#6b4526",$*.35,2.65,.3,0,0,-$*.3),u(U(.05,.05,.5,6),"#6b4526",$*.62,2.85,.3,0,0,-$*1)),K(.17,F,$*.6,2.05,.35,1.5,.7,.6,8)}),K(.14,"#e2382c",0,1.72,1.14);break;case"Cat":Jt(),Et($=>at(.2,.45,F,$*.36,2.38,.4,0,-$*.15,4)),mt(u(U(.1,.12,1.3,8),F,0,1.6,-1.15,-.5)),K(.07,"#e57d97",0,1.72,1.13,1,1,1,8);break;case"Mouse":Jt(),Et($=>{K(.4,F,$*.5,2.35,.3,1,1,.35),K(.27,W,$*.5,2.35,.4,1,1,.35)}),mt(u(U(.05,.07,1.4,6),W,0,.9,-1.5,-1.2)),K(.1,"#e57d97",0,1.68,1.15,1,1,1,8);break;case"Alien":K(.7,F,0,.8,0,1,1.1,1,14),K(.75,F,0,1.9,.1,1.1,.9,1,14),Et($=>{mt(u(U(.04,.04,.7,6),F,$*.35,2.75,.1,0,0,-$*.3)),K(.15,W,$*.46,3.1,.1,1,1,1,8),K(.25,"#ffffff",$*.3,2.02,.68,1,1.2,.6),K(.13,V,$*.3,2.02,.84,1,1.2,.6,8),K(.2,F,$*.3,.12,.15)});break;case"Robot":mt(u(R(1.2,1.2,1,.15),F,0,.95,0),u(R(1.05,.85,.9,.15),F,0,2.05,0),u(R(.8,.4,.1,.04),"#23303b",0,2.1,.46),u(R(.6,.45,.1,.04),W,0,1,.52),u(U(.04,.04,.5,6),"#6b7680",0,2.7,0)),K(.14,"#e2382c",0,3,0),Et($=>{K(.09,W,$*.2,2.1,.52,1,1,1,8),mt(u(R(.3,.9,.35,.08),"#8d99a5",$*.82,.95,0),u(R(.4,.4,.6,.08),"#8d99a5",$*.32,.2,.05))});break;case"Space dog":case"Puppy":Jt(),Et($=>K(.24,k==="Puppy"?W:"#8a5a3a",$*.6,1.85,.3,.5,1.5,.9)),K(.12,V,0,1.74,1.14),mt(u(U(.08,.1,.7,8),F,0,1.5,-1,-.7)),k[0]==="S"?mt(u(Fe(.55,.12),"#e6ecf1",0,1.42,.25,q+.2)):K(.3,W,.4,1.3,-.4);break;case"Monkey":Jt(),Et($=>K(.28,W,$*.62,1.9,.35,.5,1,1)),K(.42,W,0,1.9,.72,1,.9,.5),Lt(1.98,.97,.2),mt(u(Fe(.4,.08,4),F,0,1.4,-1.2,0,q));break;case"Tiger":Jt(),Et($=>K(.2,F,$*.42,2.3,.35)),[.5,.1,-.3,-.7].forEach($=>mt(u(Fe(.79-Math.abs($)*.16,.07),"#2a1a12",0,.97,$))),K(.1,V,0,1.72,1.13);break;case"T. rex":K(.8,F,0,1.3,0,.9,1.15,1,14),K(.5,W,0,1.2,.42,.9,1.3,.7),K(.7,F,0,2.45,.45,.95,.8,1.25,14),mt(u(R(.8,.06,.5,.02),"#ffffff",0,2.22,1.05)),at(.45,1.9,F,0,.9,-1.4,-q-.2),Et($=>{mt(u(U(.26,.3,.9,10),F,$*.42,.42,0)),mt(u(U(.08,.08,.5,6),F,$*.62,1.6,.6,1))}),Lt(2.75,1.05,.32);break;case"Triceratops":Jt(),mt(u(U(.95,.95,.16,18),W,0,2.05,.1,q-.2)),K(.62,F,0,1.8,.5),Et($=>at(.11,.7,"#fff6df",$*.3,2.4,.95,.9)),at(.1,.4,"#fff6df",0,1.85,1.3,.9),at(.35,1.1,F,0,.8,-1.3,-q),Lt(2,1.02,.26);break;case"Baby dino":Jt(),at(.4,1.4,F,0,.75,-1.3,-q),[.35,-.1,-.55].forEach(($,Wt)=>at(.2,.45,"#ff6f9f",0,1.9-Wt*.05,$-.1,0,0,4));break;case"Gingerbread":K(.7,F,0,1,0,1,1.15,.4,14),K(.6,F,0,2.05,0,1,1,.42,14),Et($=>{K(.28,F,$*.8,1.25,0,1.5,.8,.7),K(.3,F,$*.36,.3,0,.9,1.3,.8),K(.09,V,$*.22,2.15,.24,1,1,1,8),K(.12,W,$*1.05,1.25,.12,.5,1.4,1,8)}),[.7,1.05,1.4].forEach($=>K(.1,W,0,$,.28,1,1,1,8)),mt(u(Fe(.24,.045,Math.PI),W,0,2,.26,0,0,Math.PI));break;case"Unicorn":Jt(),at(.12,.8,"#ffd23f",0,2.65,.65,.35),[[2.4,.15],[2.1,-.1],[1.75,-.25]].forEach(([$,Wt],pe)=>K(.27,["#ff86bd","#c58bff","#5cc8ff"][pe],0,$,Wt,.8,1,1)),Et($=>at(.13,.35,F,$*.3,2.42,.35)),K(.28,"#ff86bd",0,1,-1.05,.7,1.4,.9);break;case"Octopus":K(.95,F,0,1.5,0,1,1.1,1,16);for(let $=0;$<8;$++){let Wt=$*.785+.39;K(.26,$%2?F:W,Math.cos(Wt)*.95,.24,Math.sin(Wt)*.95,1.3,.9,1.3),K(.26,F,Math.cos(Wt)*.65,.5,Math.sin(Wt)*.65)}Lt(1.65,.9,.3),mt(u(Fe(.24,.045,Math.PI),V,0,1.38,.94,0,0,Math.PI));break;case"Fish":mt(...He.fish(F,W).map($=>$.translate(0,1.3,0)),u(U(.5,.6,.25,14),"#e8c08a",0,.12,0),u(U(.1,.1,.6,8),"#e8c08a",0,.5,0));break;case"Turtle":K(.95,"#3f8a4c",0,.85,-.1,1,.72,1.1,14),mt(u(Fe(.92,.12),W,0,.7,-.1,q,0,0,1,1.1,1)),[[0,1.5,-.1],[.5,1.25,.2],[-.5,1.25,.2],[.4,1.25,-.6],[-.4,1.25,-.6]].forEach($=>K(.2,W,...$,1,.5,1,8)),K(.45,F,0,1.15,1.15),Dt(),Lt(1.3,1.52,.17);break;case"Raccoon":Jt(),Et($=>{K(.2,F,$*.42,2.3,.35),K(.22,"#2f333b",$*.25,1.97,.85,1.2,.8,.5,8)}),Lt(1.98,1,.24),[0,1,2,3].forEach($=>K(.27,$%2?"#2f333b":F,0,1+$*.2,-1.1-$*.22)),K(.1,V,0,1.68,1.15);break;default:Jt()}return ot};{let pe=function(w,O,G=6.5){let st=Lt((O?[...w,w[0]]:w).map(Me),1).p,Y=st.length,Mt=st[0],zt=st[Y-1];if(O)st.pop();else{let bt=Mt.distanceTo(zt),vt=0;for(let gt of st)vt=Math.max(vt,Math.abs((gt.x-Mt.x)*(zt.z-Mt.z)-(gt.z-Mt.z)*(zt.x-Mt.x))/(bt||1));bt>Y*.8&&vt<Math.max(1.3,bt*.035)&&(st=Lt([Mt,zt],1).p)}for(let bt=0;bt<400;bt++){if(bt>14&&bt%6===0){let lt=0;for(let dt=0;dt<st.length;dt++)lt=Math.max(lt,Wt(st,dt,O));if(lt<1/G)break}let vt=st,gt=vt.length;if(st=vt.map((lt,dt)=>!O&&(dt===0||dt===gt-1)?lt:a((vt[(dt+gt-1)%gt].x+2*lt.x+vt[(dt+1)%gt].x)/4,0,(vt[(dt+gt-1)%gt].z+2*lt.z+vt[(dt+1)%gt].z)/4)),bt%20===19){let lt=Lt(O?[...st,st[0]]:st,1).p;O&&lt.pop(),st=lt}}if(O){let bt=st.reduce((vt,gt)=>vt.add(gt),a()).multiplyScalar(1/st.length);st=st.map(vt=>vt.clone().sub(bt).multiplyScalar(1.03).add(bt))}let Nt=[],j=O?st.length/Math.round(st.length/3):3;for(let bt=0;bt<st.length-(O?j*.5:1);bt+=j)Nt.push(st[Math.round(bt)]);return O||Nt.push(st.at(-1)),Nt.map(bt=>[+bt.x.toFixed(2),+bt.z.toFixed(2)])},pi=function(w){At=[],Se=[],gn=[];let O=w.lines.map(j=>({c:!!j.c,p:$(j.p,j.c),cut:[]})),G=[],st=j=>{let bt=G.find(vt=>vt.p.distanceTo(j)<2.2);return bt||(bt={p:j.clone(),i:G.length},G.push(bt)),bt};O.forEach((j,bt)=>{if(!j.c)for(let vt of[0,j.p.length-1]){let gt=j.p[vt],lt=null;if(O.forEach((dt,Ft)=>{dt.p.forEach((Gt,Ct)=>{if(Ft===bt&&Math.abs(Ct-vt)<24)return;let Xt=Gt.distanceTo(gt);Xt>=1.7||(!dt.c&&(Ct<7||Ct>dt.p.length-8)&&(Xt+=1.7),(!lt||Xt<lt.d)&&(lt={d:Xt,mi:Ft,i:Ct}))})}),lt){let dt=O[lt.mi],Ft=dt.p.length;(dt.c||lt.i>6&&lt.i<Ft-7)&&dt.cut.push(lt.i),st(dt.p[dt.c||lt.i>6&&lt.i<Ft-7?lt.i:lt.i<=6?0:Ft-1])}else st(gt)}}),O.forEach((j,bt)=>{let vt=[...new Set(j.cut)].sort((lt,dt)=>lt-dt).filter((lt,dt,Ft)=>!dt||lt-Ft[dt-1]>5),gt=j.p;if(j.c){if(!vt.length){let dt=gt.length-1,Ft=[];for(let Xt=0;Xt<dt;Xt+=3)O.some((ce,be)=>ce.p.some((Kt,Yt)=>Yt%3||be===bt&&Math.min(Math.abs(Xt-Yt),dt-Math.abs(Xt-Yt))<40?!1:(Kt.x-gt[Xt].x)**2+(Kt.z-gt[Xt].z)**2<9))&&Ft.push(Xt);let Gt=0,Ct=-1;if(Ft.length)for(let Xt=0;Xt<dt;Xt+=4){let ce=1e9;for(let be of Ft)ce=Math.min(ce,Math.abs(Xt-be),dt-Math.abs(Xt-be));ce>Ct&&(Ct=ce,Gt=Xt)}vt=[Gt]}let lt=vt[0];gt=[...gt.slice(lt,-1),...gt.slice(0,lt+1)],vt=[0,...vt.slice(1).map(dt=>dt-lt),gt.length-1]}else vt=[0,...vt.filter(lt=>lt>6&&lt<gt.length-7),gt.length-1];for(let lt=0;lt<vt.length-1;lt++){let dt=gt.slice(vt[lt],vt[lt+1]+1);if(dt.length<4)continue;let Ft=st(dt[0]),Gt=st(dt.at(-1));At.push({q:dt,line:bt,at:[Ft.i,Gt.i],ends:[null,null]})}}),Se=G.map((j,bt)=>({p:j.p,i:bt,legs:[],ways:[],arcs:{}})),At.forEach((j,bt)=>{j.i=bt,j.at.forEach((vt,gt)=>Se[vt].legs.push({e:bt,k:gt}))}),Se.forEach(j=>{j.deg=j.legs.length});for(let j of At){let bt=j.q.length,vt=j.at.map(gt=>{let lt=Se[gt].deg;return lt<2?0:Math.round(Math.min(lt>2?9.5:5,(bt-1)*ot*.4)/ot)});j.q[0]=Se[j.at[0]].deg>1?Se[j.at[0]].p.clone():j.q[0],Object.assign(j,Lt(j.q.slice(vt[0],bt-vt[1]))),delete j.q}for(let j of Se){j.legs.forEach((vt,gt)=>{let lt=At[vt.e].p,dt=vt.k?lt.at(-1):lt[0],Ft=vt.k?lt.at(-3):lt[2];vt.p=dt,vt.out=Ft.clone().sub(dt).normalize(),At[vt.e].ends[vt.k]=[j.i,gt]});let bt=[];for(let vt=0;vt<j.legs.length;vt++)for(let gt=vt+1;gt<j.legs.length;gt++)bt.push([vt,gt,Math.acos(at(-j.legs[vt].out.dot(j.legs[gt].out),-1,1))]);j.ways=bt.filter(vt=>vt[2]<1.92),j.legs.forEach((vt,gt)=>{j.deg>1&&!j.ways.some(lt=>lt[0]===gt||lt[1]===gt)&&j.ways.push(bt.filter(lt=>lt[0]===gt||lt[1]===gt).sort((lt,dt)=>lt[2]-dt[2])[0])});for(let[vt,gt]of j.ways){let lt=j.legs[vt],dt=j.legs[gt],Ft=Lt(Jt(lt.p,lt.out.clone().negate(),dt.p,dt.out));j.arcs[vt+"-"+gt]=Ft,j.arcs[gt+"-"+vt]={p:[...Ft.p].reverse(),len:Ft.len,n:Ft.n}}}let Y=[],Mt=At.map(j=>{let bt=[];for(let vt=0;vt<j.p.length-1;vt+=4)bt.push([vt,j.p[vt],j.p[Math.min(j.p.length-1,vt+4)]]);return bt});for(let j=0;j<At.length;j++)for(let bt=j;bt<At.length;bt++)for(let[vt,gt,lt]of Mt[j])for(let[dt,Ft,Gt]of Mt[bt]){if(j===bt&&dt<vt+16||Math.abs(gt.x-Ft.x)>5||Math.abs(gt.z-Ft.z)>5)continue;let Ct=lt.x-gt.x,Xt=lt.z-gt.z,ce=Gt.x-Ft.x,be=Gt.z-Ft.z,Kt=Ct*be-Xt*ce;if(Math.abs(Kt)<1e-6)continue;let Yt=((Ft.x-gt.x)*be-(Ft.z-gt.z)*ce)/Kt,Ee=((Ft.x-gt.x)*Xt-(Ft.z-gt.z)*Ct)/Kt;Yt<0||Yt>=1||Ee<0||Ee>=1||Y.push({a:j,b:bt,da:(vt+Yt*4)*ot,db:(dt+Ee*4)*ot,x:gt.x+Ct*Yt,z:gt.z+Xt*Yt})}At.forEach(j=>{j.low=[],j.h=new Float32Array(j.p.length)});let zt=w.over||[],Nt=(j,bt)=>{let vt=dt=>Se[j.at[dt]].deg===1?1e3:0,gt=bt+vt(0),lt=j.len-bt+vt(1);for(let dt of j.low)dt<bt?gt=Math.min(gt,bt-dt-K):lt=Math.min(lt,dt-bt-K);return[Math.min(V,gt),Math.min(V,lt)]};for(let j of Y){let bt=[[j.b,j.db,j.a,j.da],[j.a,j.da,j.b,j.db]],vt=zt.find(lt=>Math.hypot(lt[0]-j.x,lt[1]-j.z)<4);if(vt){let lt=At[j.a],dt=at(Math.round(j.da/ot),1,lt.p.length-2),Ft=lt.p[dt+1].clone().sub(lt.p[dt-1]);(Math.abs(Ft.x)>Math.abs(Ft.z)?1:2)===vt[2]&&bt.reverse()}else At[j.a].line>At[j.b].line&&bt.reverse();let gt=!1;for(let[lt,dt,Ft,Gt]of bt){let Ct=At[lt],Xt=At[Ft],[ce,be]=Nt(Ct,dt);if(!(Math.min(ce,be)<11||Xt.h[at(Math.round(Gt/ot),0,Xt.p.length-1)]>.4||Ct.low.some(Kt=>Math.abs(Kt-dt)<K))){Ct.p.forEach((Kt,Yt)=>{let Ee=Yt*ot-dt,Ln=Ee<0?1-Dt(K,ce,-Ee):1-Dt(K,be,Ee);Ct.h[Yt]=Math.max(Ct.h[Yt],mt*Ln)}),Xt.low.push(Gt),gt=!0;break}}gt||gn.push([j.x,j.z])}At.forEach(j=>{j.p.forEach((bt,vt)=>{bt.y=j.h[vt]})}),Se.forEach(j=>{if(j.deg===1){let bt=j.legs[0];bt.p=bt.k?At[bt.e].p.at(-1):At[bt.e].p[0]}}),Se.forEach(j=>{let bt=j.legs.map((lt,dt)=>j.ways.filter(Ft=>Ft[0]===dt||Ft[1]===dt));if(j.turns=j.deg<3?[]:j.legs.map((lt,dt)=>dt).filter(lt=>bt[lt].some(dt=>bt[dt[0]===lt?dt[1]:dt[0]].length>1)),!j.turns.length)return;let vt=(w.pts||[]).find(lt=>Math.hypot(lt[0]-j.p.x,lt[1]-j.p.z)<4),gt=lt=>Math.cos(Math.atan2(j.legs[lt].out.z,j.legs[lt].out.x)-vt[2]);j.sw=vt?[...j.turns].sort((lt,dt)=>gt(dt)-gt(lt))[0]:j.turns[(j.i+1)%j.turns.length]}),mi=null},Hr=function(w){mi||(mi=At.flatMap(Y=>[0,1].map(Mt=>{let[zt,Nt]=Y.ends[Mt?0:1],j=Se[zt],bt=j.ways.filter(vt=>vt[0]===Nt||vt[1]===Nt).map(vt=>j.legs[vt[0]===Nt?vt[1]:vt[0]]).map(vt=>vt.e*2+vt.k);return bt.length?bt:[Y.i*2+1-Mt]})));let O=mi.map(()=>[]),G=mi.map(()=>1e9);mi.forEach((Y,Mt)=>Y.forEach(zt=>O[zt].push(Mt)));let st=[];for(let Y of w)for(let Mt of[0,1])G[Y*2+Mt]=0,st.push(Y*2+Mt);for(;st.length;){let Y=0;for(let zt=1;zt<st.length;zt++)G[st[zt]]<G[st[Y]]&&(Y=zt);let Mt=st.splice(Y,1)[0];for(let zt of O[Mt]){let Nt=G[Mt]+At[zt>>1].len+6+((Mt^1)===zt&&At[zt>>1].len<16?90:0);Nt<G[zt]&&(G[zt]=Nt,st.push(zt))}}return G},yl=function(w){let O=[[0,-1],[1,0],[0,1],[-1,0]],G=9,st=w.cells||{},Y=(jt,se)=>jt+","+se,Mt=jt=>(jt+.5)*G,zt=jt=>st[jt],Nt=jt=>[0,1,2,3].filter(se=>jt[0]>>se&1),j=jt=>jt[2]===1||jt[2]===2,bt=[],vt=[],gt=new Set,lt=!w.big,dt=lt?7:0,Ft=lt?4:0,Gt=(jt,se,we)=>{let en=st[Y(jt+O[we][0],se+O[we][1])];return en&&en[0]>>(we+2&3)&1},Ct=jt=>!j(jt)&&Nt(jt).length!==2,Xt=(jt,se,we,en)=>{let _n=[en];for(let En=0;En<999;En++){let bn=Y(jt,se)+":"+we;if(gt.has(bn))return null;if(gt.add(bn),_n.push([Mt(jt)+O[we][0]*G/2,Mt(se)+O[we][1]*G/2]),!Gt(jt,se,we))return{pts:_n};jt+=O[we][0],se+=O[we][1];let xi=we+2&3,zi=st[Y(jt,se)];if(gt.add(Y(jt,se)+":"+xi),Ct(zi))return _n.push([Mt(jt),Mt(se)]),{pts:_n};let qr=j(zi)?we:Nt(zi).find(Dn=>Dn!==xi);if(gt.has(Y(jt,se)+":"+qr))return{pts:_n,c:1};we=qr}return{pts:_n}},ce=(jt,se)=>{if(!jt||jt.pts.length<2)return;let we=jt.pts;se&&(we=we.slice(1)),we.length>1&&bt.push({p:pe(we.map(([en,_n])=>[en+dt*G,_n+Ft*G]),!!se,3.9),...se?{c:1}:{}})};for(let jt in st){let[se,we]=jt.split(",").map(Number),en=st[jt];if(j(en)&&vt.push([Mt(se)+dt*G,Mt(we)+Ft*G,en[2]]),Ct(en))for(let _n of Nt(en))ce(Xt(se,we,_n,[Mt(se),Mt(we)]))}for(let jt in st){let[se,we]=jt.split(",").map(Number),en=st[jt];for(let _n of Nt(en))if(!gt.has(jt+":"+_n)){let En=Xt(se,we,_n,[Mt(se),Mt(we)]);En&&ce(En,En.c&&En.pts.length>4)}}let be=[];for(let jt in w.things||{}){let[se,we]=jt.split(",").map(Number),en=w.things[jt];en[0]==="rug"||en[0]==="blackrail"||be.push([en[0]==="critter"?"critter"+en[1]:en[0],Mt(se)+dt*G,Mt(we)+Ft*G,0])}let Kt=w.water||{},Yt=[],Ee=new Set,Ln=(jt,se)=>Kt[Y(jt,se)],Fn=(jt,se)=>[Mt(jt)+dt*G,Mt(se)+Ft*G],gr=(jt,se)=>jt+dt<0||se+Ft<0||jt+dt>27||se+Ft>15,Xr=(jt,se)=>[0,1,2,3].filter(we=>Ln(jt+O[we][0],se+O[we][1])),Ya=Object.keys(Kt).filter(jt=>Kt[jt]).map(jt=>jt.split(",").map(Number)),jh=(jt,se,we)=>{let en=[Fn(jt,se)],_n=(En,bn,xi)=>{gr(En+O[xi][0],bn+O[xi][1])&&en.push([Fn(En,bn)[0]+O[xi][0]*G/2,Fn(En,bn)[1]+O[xi][1]*G/2])};for(let En=0;En<600;En++){let bn=Y(jt,se)+":"+we,xi=[jt+O[we][0],se+O[we][1]];if(Ee.has(bn))break;Ee.add(bn),Ee.add(Y(...xi)+":"+(we+2&3)),[jt,se]=xi,en.push(Fn(jt,se));let zi=Xr(jt,se).filter(qr=>!Ee.has(Y(jt,se)+":"+qr));if(Xr(jt,se).length!==2||!zi.length){Xr(jt,se).length===1&&_n(jt,se,we);break}we=zi[0]}return en};for(let jt of[1,0])for(let[se,we]of Ya){let en=Xr(se,we);if(!(jt&&en.length===2)){for(let _n of en)if(!Ee.has(Y(se,we)+":"+_n)){let En=jh(se,we,_n);if(en.length===1){let bn=_n+2&3;gr(se+O[bn][0],we+O[bn][1])&&En.unshift([Fn(se,we)[0]+O[bn][0]*G/2,Fn(se,we)[1]+O[bn][1]*G/2])}En.length>1&&Yt.push({p:En.length>2?pe(En,!1,3.9):En})}en.length||Yt.push({p:[[Fn(se,we)[0]-1,Fn(se,we)[1]],[Fn(se,we)[0]+1,Fn(se,we)[1]]],w:8})}}for(let[jt,se]of Ya)if(Ln(jt+1,se)&&Ln(jt,se+1)&&Ln(jt+1,se+1)){let[we,en]=Fn(jt,se);Yt.push({p:[[we+3,en+4.5],[we+6,en+4.5]],w:13})}let Qh=[...(w.trains||[]).map(jt=>[jt[0],...jt[1].split(",").map(Number),jt[2]||[]]),...(w.off||[]).map(jt=>{let se=Object.keys(st)[0];return se?[jt[0],...se.split(",").map(Number),jt[1]||[]]:null}).filter(Boolean)].slice(0,6).map(([jt,se,we,en])=>[jt,...Fn(se,we),0,en.slice(0,57)]),Al=[];for(let jt in st){let se=st[jt];if(!j(se)&&Nt(se).length>2&&O[se[1]]){let[we,en]=jt.split(",").map(Number);Al.push([...Fn(we,en),+Math.atan2(O[se[1]][1],O[se[1]][0]).toFixed(2)])}}let Rl=Object.values(w.things||{}).map(jt=>jt[0]),xr={big:1,lines:bt,toys:be,over:vt,water:Yt,trains:Qh,pts:Al,name:w.name||"Old railway"};return Rl.includes("rug")||(xr.land=w.map|0),Rl.includes("blackrail")&&(xr.dark=1),xr},$t=function(w,O){An=w?266:130,Rn=w?158:90;let G=w?14:9;ji.scale.set((An+G*2)/150,1,(Rn+G*2)/108),ji.position.set(An/2,0,Rn/2),qa.map.repeat.set(w?48:26,w?30:18),qa.map.needsUpdate=!0,fr.position.set(An/2,-.56,Rn/2);let st=Qi[O]?O:-1;st>=0&&st!==ut&&(pt?.material.map.dispose(),pt||(pt=new sn(ji.children[1].geometry,new Sn({roughness:1})),pt.rotation.x=-q,pt.position.y=-.02,pt.receiveShadow=!0,ji.add(pt)),pt.material.map=tt(st),pt.material.needsUpdate=!0,ut=st),ji.children[1].visible=st<0,pt&&(pt.visible=st>=0),B.intensity=st===4?2:3.2,B.color.copy(ft),st===4&&B.color.set("#c9d6ff"),_.environmentIntensity=st===4?.36:.5},In=function(w){if(ln[w])return ln[w]();if(/^eng/.test(w))return ye(k[+w.slice(3)],+w.slice(3));if(/^pnt/.test(w)){let Y=fe[+w.slice(3)];return Qe([u(U(1.5,1.5,2.4,26),"#dfe5ea",0,1.2,0),u(U(1.6,1.6,.2,26),"#aeb8c0",0,2.4,0),u(U(1.36,1.36,.12,26),Y,0,2.5,0),u(U(1.53,1.53,1.1,26),Y,0,1.15,0),u(U(.14,.14,3.6,10),"#c98d5c",.5,3.7,0,0,0,-.35),u(R(.75,.5,.4,.08),"#aeb8c0",-.12,2.95,0,0,0,-.35)])}if(/^wag/.test(w))return Ye(isNaN(w.slice(3))?w.slice(3):+w.slice(3),0);let O=Hn[w]||(w.startsWith("critter")?1.5:1.2),G;try{G=w.startsWith("critter")?Ut(+w.slice(7)):w==="auto"?He.car("#e2382c"):xe(w)}catch{G=xe("tree")}let st=Qe(G);if(st.children[0].scale.setScalar(O),w==="helipad"){let Y=Qe(xe("chopper"));Y.position.y=1.2,st.add(Y),st.wake=(Mt,zt)=>{Y.position.set(Math.sin(zt*1.3)*5*Mt,1.2+Mt*9,Math.cos(zt*1.3)*5*Mt),Y.rotation.y=Mt*(zt*1.3+q)},st.takeoff=1}return st},b=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],k=[0,4,1,2,1,3,0,2,4,2],{engineK:F,tenderK:W}=(()=>{let w="#25445c",O="#bfe9f7",G="#1a1210",st="#fff3d6",Y=(Gt,Ct,Xt,ce,be,Kt,Yt,Ee,Ln=0,Fn=0,gr=0)=>u(R(Gt,Ct,Xt,ce),be,Kt,Yt,Ee,Ln,Fn,gr),Mt=Gt=>[-1,1].flatMap(Ct=>Gt(Ct)),zt=(Gt,Ct,Xt=.3,ce=.14)=>[...Mt(be=>[u(Z(ce*1.75,14),"#ffffff",be*Xt,Gt,Ct-.06),u(Z(ce,10),G,be*Xt,Gt-.01,Ct+.12)]),u(new vi(.27,.05,8,16,Math.PI),G,0,Gt-.42,Ct+.05,0,0,Math.PI)],Nt=(Gt,Ct,Xt=.62)=>Mt(ce=>[u(U(.12,.12,.12,14),"#fff6c9",ce*Xt,Gt,Ct,q)]),j=(Gt="#23262b",Ct=4.4)=>Y(1.75,.42,Ct,.14,Gt,0,.75,0),bt=(Gt,Ct,Xt,ce,be,Kt,Yt=O,Ee=1.9)=>[...Array(Gt)].map((Ln,Fn)=>Y(Ee,Xt,Kt,.07,Yt,0,Ct,ce+Fn*be)),vt=(Gt,Ct,Xt,ce,be,Kt,Yt,Ee=24,Ln=0)=>u(U(Gt,Ct,Xt,Ee),ce,be,Kt,Yt,0,Ln),gt=(Gt,Ct,Xt,ce,be,Kt,Yt,Ee=28)=>{let Ln=u(new Us(1,Ee,18),ce);return Ln.scale(Gt,Ct,Xt),Ln.translate(be,Kt,Yt),Ln.computeVertexNormals(),Ln},lt=(Gt,Ct,Xt=1.7,ce=6)=>[...Array(ce)].map((be,Kt)=>Y(Xt/ce*.98,.34,.12,.02,Kt%2?"#23262b":"#ffd23f",(Kt-(ce-1)/2)*Xt/ce,Gt,Ct));function dt(Gt,Ct){if(!Gt)return et(Ct);let Xt=Ct===fe[5],ce=Xt?"#d3203a":"#fff7e6",be=Ct===fe[6]?"#d3203a":"#23262b",Kt;return Gt===1?Kt=[j(be),u(U(.8,.8,2.7,32),Ct,0,1.68,.55,q),u(U(.84,.84,.45,32),"#23262b",0,1.68,1.85,q),u(U(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,q),Y(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),Y(1.84,.7,.8,.08,O,0,2.2,-1.35),Y(2.25,.2,2,.09,Ct,0,2.95,-1.35),Y(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),vt(.24,.24,.55,"#23262b",0,2.6,1.5),vt(.62,.22,.62,"#23262b",0,3.15,1.5),vt(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Ee=>u(U(.83,.83,.12,32),"#e2b548",0,1.68,Ee,q)),u(Z(.34,16),"#e2b548",0,2.5,.6),vt(.05,.05,.4,"#e2b548",0,2.6,-.2),u(Z(.2,12),"#ffd23f",0,2.55,-.2),Y(.5,.5,.42,.06,Ct,0,2.35,2.02),u(U(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,q),...[-3,-2,-1,0,1,2,3].map(Ee=>Y(.13,1.05,.13,.03,Ct,Ee*.25,.52,2.42-Math.abs(Ee)*.07,.62,0,Ee*-.05)),Y(1.75,.16,.2,.04,Ct,0,.95,2.2),...zt(1.86,2.08,.24,.12),ie(-2.35)]:Gt===2?Kt=[j(be),Y(1.52,1.2,1,.22,Ct,0,1.5,1.72),Y(1.86,2.05,1.15,.16,Ct,0,1.95,.75),Y(1.9,.62,.62,.06,w,0,2.42,.75),Y(1.45,.62,.1,.05,w,0,2.42,1.32),Y(1.95,.2,1.35,.08,be,0,3.02,.75),Y(1.5,1.72,2.35,.14,Ct,0,1.78,-1.02),Y(1.54,.26,2.3,.05,ce,0,1.42,-1.02),Y(1.56,.26,.9,.05,ce,0,1.42,1.72),Y(1.9,.26,1.17,.05,ce,0,1.42,.75),...[-.5,-1.05,-1.6].map(Ee=>Y(1.56,.5,.36,.04,"#3a3f46",0,2.1,Ee)),Y(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),vt(.16,.16,.3,"#23262b",0,2.85,-.4),...Mt(Ee=>[Y(.07,.07,4.3,.02,"#e6ebef",Ee*.88,1.42,-.05),...[-1.9,-.9,1.4].map(Ln=>Y(.06,.62,.06,.02,"#e6ebef",Ee*.88,1.12,Ln))]),...lt(.72,2.24),u(U(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,q),...zt(1.72,2.2,.3,.12),...Mt(Ee=>u(U(.07,.13,.4,10),"#e2b548",Ee*.3,3.2,1.05,q)),ie(-2.35)]:Gt===3?Kt=[j(be),Y(1.86,1.95,3.3,.42,Ct,0,1.85,-.5),gt(.93,.98,1.35,Ct,0,1.84,1),gt(.8,.6,.95,Ct,0,1.35,1.5),Y(1.89,.2,3.2,.05,ce,0,1.32,-.5),Y(1.89,.1,3.2,.03,ce,0,1.6,-.5),Y(1.2,.5,.75,.1,w,0,2.38,1.12,-.5),...bt(4,2.24,.52,-1.85,.72,.46),Y(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Ee=>vt(.18,.18,.24,"#23262b",0,3,Ee)),u(U(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,q),...zt(1.6,2.36,.32,.13),ie(-2.35)]:Gt===4?Kt=[j("#5b6068",3.9),Y(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),gt(.93,.98,2.35,"#f7f9fb",0,1.72,.12),gt(.945,.3,2.36,Ct,0,1.3,.12),Y(1.9,.3,2.45,.1,Ct,0,1.3,-.95),gt(.62,.46,1.05,w,0,2.2,.72),...bt(4,2.1,.34,-1.95,.52,.34,w),Y(1.1,.1,2.2,.05,Ct,0,2.72,-.95),...Mt(Ee=>gt(.16,.1,.3,"#fff6c9",Ee*.5,1.55,1.98,14)),...zt(1.5,2.32,.26,.11),ie(-2.35)]:Gt===5?Kt=[j(be),Y(1.86,1.75,4.1,.2,Ct,0,1.82,0),Y(1.7,.75,4.3,.22,Ct,0,1.4,0),Y(1.89,.22,4.12,.05,ce,0,1.5,0),Y(1.5,.6,.12,.06,w,0,2.3,2.05,-.08),Y(1.9,.46,.5,.06,w,0,2.32,1.5),...[-1.5,-.75,0].map(Ee=>Y(1.9,.42,.5,.05,"#3a3f46",0,2.28,Ee)),Y(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...Mt(Ee=>[vt(.13,.13,.3,"#a5623c",Ee*.45,2.95,-.9),Y(.08,1.15,.08,.02,"#3a3f46",Ee*.42,3.2,-.55,.75),Y(.08,1.15,.08,.02,"#3a3f46",Ee*.42,3.9,-.55,-.75)]),Y(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...Nt(1.32,2.18,.6),...zt(1.78,2.12,.32,.13),ie(-2.35)]:Gt===6?Kt=[j(be,4),Y(1.86,1,4.1,.3,Ct,0,1.35,0),Y(1.89,.14,4,.04,"#e2b548",0,1.82,0),Y(1.76,1.05,3.9,.22,st,0,2.3,0),...bt(5,2.34,.66,-1.5,.75,.54,O,1.82),Y(1.3,.68,.12,.06,O,0,2.36,1.95),Y(1.98,.2,4.25,.09,Ct,0,2.94,0),Y(1.2,.26,2.6,.1,st,0,3.12,0),Y(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),u(Z(.14,10),"#e2b548",0,4.42,-1.85),u(U(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,q),Y(1.1,.28,.14,.04,G,0,3.12,1.35),...zt(1.58,2.08,.32,.13),ie(-2.35)]:Gt===7?Kt=[j("#3a3f46"),Y(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),Y(1.9,.3,4.22,.04,Ct,0,1.42,0),...[.95,1.12,2.72].map(Ee=>Y(1.89,.05,4.2,.02,"#98a2ab",0,Ee,0)),...bt(3,2.22,.62,-1.5,1.05,.62,w),...[-.98,.07].map(Ee=>Y(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Ee)),Y(1.72,.85,.12,.08,w,0,2.3,2.08),Y(.95,.26,.1,.04,G,0,2.78,2.1),u(U(.14,.14,.12,18),Ct,-.28,2.78,2.13,q),Y(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),Y(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...Nt(1.1,2.14,.62),...zt(1.62,2.12,.32,.13),ie(-2.35)]:Gt===8?Kt=[j(be,4.2),Y(1.42,1.15,2.3,.2,Ct,0,1.52,.85),Y(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),Y(1.86,2.3,1.45,.15,Ct,0,2.05,-1.2),Y(1.9,.72,.85,.07,O,0,2.6,-1.2),Y(1.4,.6,.1,.05,O,0,2.62,-.46),Y(2.1,.22,1.75,.1,be,0,3.26,-1.2),u(U(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),vt(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Ee=>Y(1.45,.5,.24,.03,"#3a3f46",0,1.6,Ee)),...lt(.74,2.16),...zt(1.56,2.02,.26,.12),ie(-2.3)]:Kt=[j(be),Y(1.8,1.75,2.4,.15,Ct,0,1.8,-1),Y(1.86,2,1.2,.16,Ct,0,1.95,.65),Y(1.9,.62,.7,.06,O,0,2.42,.65),Y(1.45,.62,.1,.05,O,0,2.42,1.24),Y(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),Y(1.84,.24,2.4,.05,ce,0,1.45,-1),...[-.5,-1.1,-1.7].map(Ee=>Y(1.84,.5,.34,.04,"#3a3f46",0,2.1,Ee)),Y(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),vt(.16,.16,.3,"#23262b",0,2.9,-.5),u(U(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),u(U(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),u(U(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),u(U(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...Mt(Ee=>[u(Z(.3,10),"#ffffff",Ee*1.15,.42,1.9),u(Z(.22,10),"#eef6fb",Ee*1.3,.62,1.5)]),...zt(1.9,1.56,.34,.14),ie(-2.35)],je(Kt,2.25)}function Ft(Gt,Ct){let Xt=Ct===fe[5]?"#d3203a":"#fff7e6",ce=(Yt=2.5)=>Y(1.7,.36,Yt,.12,"#23262b",0,.75,0),be=[ie(-1.4)],Kt;if(Gt===1)Kt=[...ee(Ct,2.6),...[-.45,0,.45].flatMap(Yt=>[u(U(.22,.22,2.1,14),"#a5673f",Yt,1.5,0,q),u(U(.17,.17,2.14,14),"#ecc899",Yt,1.5,0,q)]),...[-.22,.22].map(Yt=>u(U(.22,.22,2.1,14),"#8d5a34",Yt,1.86,0,q))];else if(Gt===2||Gt===9)Kt=[ce(),u(U(.78,.78,2.3,30),Gt===9?"#f7f9fb":"#d7dde2",0,1.7,0,q),...[-.75,.75].map(Yt=>u(U(.81,.81,.16,30),Ct,0,1.7,Yt,q)),vt(.26,.26,.26,"#5b6068",0,2.5,0),...be];else if(Gt===3)Kt=[ce(),Y(1.84,1.85,2.5,.3,Ct,0,1.8,0),Y(1.88,.2,2.4,.05,Xt,0,1.32,0),...bt(3,2.15,.54,-.72,.72,.48),Y(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...be];else if(Gt===4)Kt=[ce(2.3),Y(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),Y(1.9,.3,2.5,.08,Ct,0,1.3,0),...bt(4,2.1,.34,-.8,.53,.34,w),Y(1.1,.1,2.1,.05,Ct,0,2.72,0),...be];else if(Gt===5)Kt=[ce(),Y(1.84,1.7,2.5,.14,Ct,0,1.8,0),Y(1.88,.2,2.48,.04,Xt,0,1.5,0),...[-.7,0,.7].map(Yt=>Y(1.88,.7,.4,.04,"#e9edf0",0,2,Yt)),Y(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...be];else if(Gt===6)Kt=[ce(),Y(1.84,.8,2.5,.2,Ct,0,1.25,0),Y(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...Mt(Yt=>[-1.05,-.35,.35,1.05].map(Ee=>Y(.12,1.2,.12,.03,st,Yt*.8,2.2,Ee))),Y(1.98,.2,2.65,.09,Ct,0,2.86,0),...Mt(Yt=>[u(Z(.4,14),Yt>0?"#ffb3c1":"#ffe06b",0,1.95,Yt*.62),u(Z(.07,8),G,.14,2.02,Yt*.62+.36),u(Z(.07,8),G,-.14,2.02,Yt*.62+.36)]),...be];else if(Gt===7)Kt=[ce(),Y(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),Y(1.9,.3,2.52,.04,Ct,0,1.42,0),...bt(2,2.2,.6,-.72,1.44,.6,w),Y(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),Y(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...be];else if(Gt===8)Kt=[ce(),Y(1.75,.24,2.5,.06,"#c98d5c",0,1,0),Y(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),Y(.8,.75,.8,.06,Ct,.35,1.5,-.6),Y(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...be];else return je([...ee(Ct,2.6),...ve("#22252b",7,.4).map(Yt=>Yt.scale(1,1,.75))],1.3);return je(Kt,1.3)}return{engineK:dt,tenderK:Ft}})(),ot=.5,mt=5,V=30,K=3.2,at=(w,O,G)=>Math.max(O,Math.min(G,w)),Et=(w,O,G)=>w+(O-w)*G,Dt=(w,O,G)=>{let st=at((G-w)/(O-w),0,1);return st*st*(3-2*st)},Lt=(w,O=ot)=>{let G=[0];for(let Nt=1;Nt<w.length;Nt++)G.push(G[Nt-1]+w[Nt].distanceTo(w[Nt-1]));let st=G.at(-1),Y=Math.max(2,Math.round(st/O)),Mt=[],zt=0;for(let Nt=0;Nt<=Y;Nt++){let j=st*Nt/Y;for(;zt<w.length-2&&G[zt+1]<j;)zt++;Mt.push(a().lerpVectors(w[zt],w[zt+1],at((j-G[zt])/(G[zt+1]-G[zt]||1),0,1)))}return{p:Mt,len:st,n:Mt.length-1}},Jt=(w,O,G,st)=>{let Y=Math.max(.05,Math.acos(at(O.dot(st),-1,1))),Mt=Math.min(1.1,4/3*Math.tan(Y/4)/(2*Math.sin(Y/2))),zt=w.distanceTo(G)*Mt,Nt=w.clone().addScaledVector(O,zt),j=G.clone().addScaledVector(st,-zt),bt=[];for(let vt=0;vt<=30;vt++){let gt=vt/30,lt=1-gt;bt.push(a().addScaledVector(w,lt*lt*lt).addScaledVector(Nt,3*lt*lt*gt).addScaledVector(j,3*lt*gt*gt).addScaledVector(G,gt*gt*gt))}return bt},Me=w=>a(w[0],0,w[1]),$=(w,O)=>{if(w.length<3)return Lt(w.map(Me)).p;let G=new Ia(w.map(Me),!!O,"centripetal");return Lt(G.getPoints(w.length*8)).p},Wt=(w,O,G)=>{let st=w.length,Y=w[G?(O+st-3)%st:Math.max(0,O-3)],Mt=w[O],zt=w[G?(O+3)%st:Math.min(st-1,O+3)],Nt=Mt.x-Y.x,j=Mt.z-Y.z,bt=zt.x-Mt.x,vt=zt.z-Mt.z,gt=Math.hypot(Nt,j),lt=Math.hypot(bt,vt);return gt<.1||lt<.1?0:Math.abs(Math.atan2(Nt*vt-j*bt,Nt*bt+j*vt))/((gt+lt)/2)},At=[],Se=[],gn=[],gs=(w,O)=>{let G=w.ways.filter(st=>st[0]===O||st[1]===O).sort((st,Y)=>st[2]-Y[2]).map(st=>st[0]===O?st[1]:st[0]);return G.length?w.sw!==void 0&&G.includes(w.sw)?w.sw:G[0]:null},mi=null,xs=(w,O,G=1e9)=>{let st=null,Y=G;for(let Mt of At)Mt.p.forEach((zt,Nt)=>{let j=Math.hypot(zt.x-w,zt.z-O);j<Y&&(Y=j,st={e:Mt,i:Nt,p:zt,d:j})});for(let Mt of Se)for(let[zt,Nt]of Mt.ways)Mt.arcs[zt+"-"+Nt].p.forEach((j,bt)=>{let vt=Math.hypot(j.x-w,j.z-O);vt<Y&&(Y=vt,st={n:Mt,w:zt+"-"+Nt,i:bt,p:j,d:vt})});return st},oi=(w,O=.42,G={})=>new Sn({color:w,roughness:O,side:$n,...G}),bl=(w,O)=>{let G=new sn(w,O);return G.castShadow=G.receiveShadow=!0,_.add(G),G},An=130,Rn=90,Gr=new ei;_.add(Gr),_.fog=null;let Vr=(w,O,G)=>{let st=N(w,O,G);return st.anisotropy=8,st},hr=150,Ki=108,Ml=x?10:14,Sl=Vr(hr*Ml,Ki*Ml,(w,O,G)=>{let st=(()=>{let dt=23;return()=>(dt=dt*16807%2147483647)/2147483647})();w.fillStyle="#1d1e27",w.fillRect(0,0,O,G);let Y=(dt,Ft,Gt,Ct,Xt)=>{w.save(),w.translate(dt,Ft),w.rotate(Gt),w.scale(Ct,Ct),Xt(),w.restore()},Mt=(dt,Ft,Gt,Ct,Xt=0)=>{w.fillStyle=Ct;for(let ce=0;ce<dt;ce++)w.save(),w.rotate(ce*2*Math.PI/dt),w.beginPath(),w.ellipse(0,-Ft/2-Xt,Gt/2,Ft/2,0,0,7),w.fill(),w.restore()},zt=(dt,Ft,Gt,Ct)=>{w.fillStyle=Ct,w.beginPath(),w.arc(dt,Ft,Gt,0,7),w.fill()},Nt=(dt,Ft,Gt,Ct)=>{w.fillStyle=Gt,w.beginPath(),w.moveTo(0,0),w.quadraticCurveTo(Ft,-dt*.45,0,-dt),w.quadraticCurveTo(-Ft,-dt*.45,0,0),w.fill(),w.strokeStyle=Ct,w.lineWidth=2.5,w.beginPath(),w.moveTo(0,0),w.lineTo(0,-dt*.85);for(let Xt=1;Xt<4;Xt++)w.moveTo(0,-dt*Xt*.2),w.lineTo(Ft*.32,-dt*(Xt*.2+.13)),w.moveTo(0,-dt*Xt*.2),w.lineTo(-Ft*.32,-dt*(Xt*.2+.13));w.stroke()},j={daisy(){Mt(10,46,22,"#a86a80",6),Mt(10,26,15,"#552a42",6),zt(0,0,13,"#b98a3c"),zt(0,0,6,"#6d4520")},blue(){Mt(5,24,17,"#bcc2d2",2),Mt(5,13,6,"#51609a",3),zt(0,0,5,"#c09a4a")},tulip(){w.fillStyle="#934a62",w.beginPath(),w.moveTo(0,8),w.bezierCurveTo(-34,-6,-24,-44,-34,-60),w.quadraticCurveTo(-12,-46,-9,-34),w.quadraticCurveTo(-6,-58,0,-68),w.quadraticCurveTo(6,-58,9,-34),w.quadraticCurveTo(12,-46,34,-60),w.bezierCurveTo(24,-44,34,-6,0,8),w.fill(),w.strokeStyle="#6e3049",w.lineWidth=4,w.beginPath(),w.moveTo(0,0),w.lineTo(0,-40),w.stroke()},bud(){zt(0,-18,22,"#7d4137"),w.fillStyle="#7d4137",w.beginPath(),w.moveTo(-14,-32),w.lineTo(-8,-56),w.lineTo(0,-40),w.lineTo(8,-56),w.lineTo(14,-32),w.fill(),w.strokeStyle="#a06a54",w.lineWidth=3;for(let dt of[-9,0,9])w.beginPath(),w.moveTo(dt*.4,0),w.quadraticCurveTo(dt*1.4,-18,dt*.5,-36),w.stroke()},olive(){for(let dt of[-.7,0,.7])Y(0,0,dt,1,()=>Nt(74-Math.abs(dt)*22,30,"#59624a","#3f4836"))},gold(){for(let dt of[-1,-.35,.35,1])Y(0,0,dt,1,()=>Nt(62-Math.abs(dt)*14,22,"#8d632c","#65431e"))},heart(){w.fillStyle="#525c44",w.beginPath(),w.moveTo(0,10),w.bezierCurveTo(-52,-14,-34,-60,0,-36),w.bezierCurveTo(34,-60,52,-14,0,10),w.fill(),w.strokeStyle="#39432f",w.lineWidth=3,w.beginPath(),w.moveTo(0,8),w.lineTo(0,-34),w.moveTo(0,-6),w.lineTo(18,-26),w.moveTo(0,-6),w.lineTo(-18,-26),w.stroke()}};w.lineCap="round";for(let dt=0;dt<170;dt++){w.strokeStyle=dt%3?"#4f463c":"#48513f",w.lineWidth=5+st()*6;let Ft=st()*O,Gt=st()*G,Ct=st()*7;w.beginPath(),w.moveTo(Ft,Gt);for(let Xt=0;Xt<4;Xt++){let ce=[Ft+Math.cos(Ct)*90,Gt+Math.sin(Ct)*90];Ct+=(st()-.5)*2.2,Ft=ce[0]+Math.cos(Ct)*90,Gt=ce[1]+Math.sin(Ct)*90,w.quadraticCurveTo(...ce,Ft,Gt)}w.stroke()}let bt=[],vt=(dt,Ft,Gt,Ct)=>{for(let Xt=0,ce=0;Xt<Gt*9&&ce<Gt*.42;Xt++){let be=st()*O,Kt=st()*G;bt.some(Yt=>Math.hypot(Yt[0]-be,Yt[1]-Kt)<Yt[2]+Ft)||(bt.push([be,Kt,Ft]),ce++,Y(be,Kt,st()*6.28,Ct*(.85+st()*.3),j[dt]))}};vt("daisy",62,95,1.25),vt("tulip",56,110,1.1),vt("olive",46,190,1.15),vt("gold",44,130,1.1),vt("heart",40,130,1),vt("bud",36,100,1),vt("blue",24,620,1.05);for(let dt=0;dt<1500;dt++)zt(st()*O,st()*G,3+st()*3.5,"#a9a08e");let gt=150;for(let[dt,Ft,Gt,Ct]of[[0,0,O,gt],[0,G-gt,O,gt],[0,0,gt,G],[O-gt,0,gt,G]])w.fillStyle="#191a22",w.fillRect(dt,Ft,Gt,Ct);w.strokeStyle="#4a3d33",w.lineWidth=86,w.strokeRect(82,82,O-164,G-164),w.strokeStyle="#82765f",w.lineWidth=5,w.strokeRect(34,34,O-68,G-68),w.strokeRect(130,130,O-260,G-260);let lt=(dt,Ft,Gt,Ct,Xt)=>{let ce=Math.round(Math.hypot(Gt-dt,Ct-Ft)/78);for(let be=0;be<=ce;be++){let Kt=dt+(Gt-dt)*be/ce,Yt=Ft+(Ct-Ft)*be/ce;be%2?Y(Kt,Yt,0,1,()=>{Mt(6,24,14,"#b8b0a0",2),zt(0,0,5,"#b98a3c")}):Y(Kt,Yt,Xt,1,()=>{for(let Ee of[-1,1])Y(0,0,Ee*1.9,1,()=>Nt(38,17,"#8d8b78","#66655a"))})}};lt(82,82,O-82,82,q),lt(82,G-82,O-82,G-82,q),lt(82,82,82,G-82,0),lt(O-82,82,O-82,G-82,0);for(let dt=0;dt<9e4;dt++)w.globalAlpha=.07,w.fillStyle=dt%2?"#fff":"#000",w.fillRect(st()*O,st()*G,3,3);w.globalAlpha=1}),ur=Vr(2048,2048,(w,O,G)=>{for(let st=0;st<16;st++){let Y=-c()*500;for(;Y<O;){let Mt=420+c()*620;w.save(),w.beginPath(),w.rect(Y,st*G/16,Mt,G/16),w.clip(),w.translate(Y,st*G/16),I(["#c98a3e","#bf7f34","#d0924a","#b9782f"][c()*4|0],"#7a4715",12)(w,Mt,G/16),w.fillStyle="#7a4a1a",w.globalAlpha=.55,w.fillRect(0,0,Mt,2.5),w.fillRect(0,0,2.5,G/16),w.restore(),Y+=Mt}}});ur.wrapS=ur.wrapT=Ir,ur.repeat.set(9,9);let ji=new ei;{let w=new sn(R(hr,.5,Ki,.2),oi("#191a22",1));w.position.y=-.3,w.receiveShadow=!0;let O=new sn(new Ns(hr,Ki),new Sn({map:Sl,roughness:1,color:"#b9b2ad"}));O.rotation.x=-q,O.position.y=-.02,O.receiveShadow=!0,ji.add(w,O),_.add(ji)}let qa=new Sn({map:N(256,256,(w,O,G)=>{w.clearRect(0,0,O,G);for(let st=0;st<5200;st++){w.globalAlpha=.1+c()*.16,w.strokeStyle=st%2?"#fff":"#000",w.lineWidth=1;let Y=c()*O,Mt=c()*G,zt=c()*7;w.beginPath(),w.moveTo(Y,Mt),w.lineTo(Y+Math.cos(zt)*4,Mt+Math.sin(zt)*4),w.stroke()}},[26,18]),transparent:!0,roughness:1,depthWrite:!1,opacity:.55});{let w=new sn(new Ns(hr,Ki),qa);w.rotation.x=-q,w.position.y=.005,w.receiveShadow=!0,ji.add(w)}let fr=new sn(new Ns(1300,1300),new Sn({map:ur,roughness:.3}));fr.rotation.x=-q,fr.rotation.z=.1,fr.receiveShadow=!0,_.add(fr);let Qi=[["Meadow","#7fb45a","#6aa04a","#94c56a"],["Seaside","#f3dca2","#e3c884","#f9e9bd"],["Desert","#e8ae6b","#dc9a55","#f0bf80"],["Snow","#dfeaf1","#c6d9e5","#f7fbfd"],["Night town","#35506b","#2b435c","#3d5a76"],["Moon","#a5a3bd","#8f8da9","#b6b4cb"],["Jungle","#4f9a4a","#3d853f","#62ab55"],["Dino valley","#b9b06a","#a39a55","#c9c07c"],["Candy land","#ffd3e6","#ffbfdb","#ffe9f3"],["Under the sea","#2f8fb8","#23799f","#3a9fc6"],["Big city","#a9b6bd","#96a4ac","#b8c4ca"]],P=[["#fff","#ffe27a","#ff9ac0"],["#e9cb86","#fff"],["#c8803f"],["#fff"],["#ffe27a","#fff"],null,["#2f7a38","#ffb0d0"],["#8f8a4e"],["#ff86bd","#9edcf5","#fff","#ffe27a"],["#bfe9f7"],["#d3dce1"]],tt=w=>Vr(x?900:1400,x?648:1008,(O,G,st)=>{let[,Y,Mt,zt]=Qi[w],Nt=G/1400,j=w*977+13,bt=()=>(j=j*16807%2147483647)/2147483647;O.fillStyle=Y,O.fillRect(0,0,G,st);for(let gt=0;gt<46;gt++)O.globalAlpha=.42,O.fillStyle=gt%2?Mt:zt,O.beginPath(),O.ellipse(bt()*G,bt()*st,(60+bt()*120)*Nt,(40+bt()*70)*Nt,bt()*3,0,7),O.fill();if(O.globalAlpha=1,w===5)for(let gt=0;gt<26;gt++){let lt=bt()*G,dt=bt()*st,Ft=(10+bt()*34)*Nt;O.fillStyle=zt,O.beginPath(),O.arc(lt,dt,Ft,0,7),O.fill(),O.fillStyle=Mt,O.beginPath(),O.arc(lt+Ft*.12,dt+Ft*.12,Ft*.78,0,7),O.fill()}if(w===10){O.strokeStyle="#c4ced4",O.lineWidth=5*Nt;for(let gt=100;gt<1300;gt+=150)for(let lt=70;lt<900;lt+=145)O.strokeRect(gt*Nt,lt*Nt,96*Nt,90*Nt)}if(w===9||w===1){O.strokeStyle=w===9?"#8fd0e6":"#e0c37c",O.lineWidth=4*Nt,O.lineCap="round";for(let gt=0;gt<70;gt++){let lt=bt()*G,dt=bt()*st;O.beginPath(),O.moveTo(lt-24*Nt,dt),O.quadraticCurveTo(lt-12*Nt,dt+13*Nt,lt,dt),O.quadraticCurveTo(lt+12*Nt,dt-13*Nt,lt+24*Nt,dt),O.stroke()}}if(w===2||w===7){O.strokeStyle=Mt,O.lineWidth=6*Nt;for(let gt=0;gt<34;gt++){let lt=bt()*G,dt=bt()*st;O.beginPath(),O.moveTo(lt-50*Nt,dt),O.quadraticCurveTo(lt,dt-20*Nt,lt+50*Nt,dt),O.stroke()}}let vt=P[w];if(vt)for(let gt=0;gt<230;gt++)O.fillStyle=vt[gt%vt.length],w===8?(O.save(),O.translate(bt()*G,bt()*st),O.rotate(bt()*6),O.fillRect(-9*Nt,-2.5*Nt,18*Nt,5*Nt),O.restore()):(O.beginPath(),O.arc(bt()*G,bt()*st,(w===4?2:2.6+bt()*2.6)*Nt,0,7),O.fill());O.strokeStyle=Mt,O.lineWidth=34*Nt,O.strokeRect(0,0,G,st),O.setLineDash([16*Nt,12*Nt]),O.strokeStyle="#ffffffb0",O.lineWidth=4*Nt,O.strokeRect(17*Nt,17*Nt,G-34*Nt,st-34*Nt)}),pt=null,ut=-1,ft=B.color.clone(),_e=["Animals","Logs","Presents","Balloons","Coal","Coach","Ducks","Sweets","Gold","Pool","Rocket","Dinosaur","Cake"],te={},le=(w,O)=>{let G=te[w]||=(()=>{let Y=O();return Y.removeFromParent(),Y.userData={},Y})(),st=G.clone();return st.wheels=st.children.filter(Y=>Y.geometry===Zt),st},ye=(w,O=0)=>le("e"+w+"-"+O,()=>F(O,fe[w])),Be=(w,O=0)=>le("t"+w+"-"+O,()=>W(O,fe[w])),Ye=(w,O)=>le("w"+w+(w===5?"-"+O:""),()=>je([...ee(w===5?fe[O]:Ke[w]||"#8a4fb5",3.4),...We[w](fe[O])],1.7)),xe=w=>Vt[w]?Vt[w]():He[w](),tn=oi("#26272c",.45),Qe=(...w)=>{let O=new ei;return w.forEach(G=>{G.isObject3D||(G=xt(G)),O.add(G)}),O.traverse(G=>{G.isMesh&&(G.castShadow=G.receiveShadow=!0)}),O},ln={tunnel(){let w=(O,G,st,Y,Mt,zt,Nt,j,bt)=>{let vt=new hs(G,O,Y-st,Mt,zt,!0).toNonIndexed(),gt=vt.attributes.position;for(let Xt=0;Xt<gt.count;Xt++){let ce=gt.getX(Xt),be=gt.getY(Xt),Kt=gt.getZ(Xt),Yt=1+Math.sin(Math.round(Math.atan2(Kt,ce)*Mt/6.283)*2.7+Math.round(be*2)*1.9)*bt;gt.setXYZ(Xt,ce*Yt,be,Kt*Yt)}vt.computeVertexNormals(),vt.deleteAttribute("uv");let lt=new Float32Array(gt.count*3),dt=new ke(Nt),Ft=new ke(j),Gt=new ke;for(let Xt=0;Xt<gt.count;Xt+=3){Gt.lerpColors(dt,Ft,Dt(.15,.85,(gt.getY(Xt)+gt.getY(Xt+1)+gt.getY(Xt+2))/3/(Y-st)+.5));for(let ce=0;ce<3;ce++)Gt.toArray(lt,(Xt+ce)*3)}vt.setAttribute("color",new ni(lt,3));let Ct=new sn(vt,new Sn({vertexColors:!0,roughness:.5,flatShading:!0,side:$n}));return Ct.position.y=(st+Y)/2,Ct};return Qe(w(9.6,7.2,0,6.4,20,3,"#a5623c","#2c9a4a",.035),w(7.3,4,6.2,10.6,15,3,"#238a40","#45b562",.06),w(4.1,.02,10.4,15.4,12,3,"#b9d8c0","#ffffff",.09))},crane(){let w=[];for(let Y of[-2.5,2.5])for(let Mt of[-2.5,2.5])w.push(u(U(.5,.5,6.4,14),"#e3b57a",Y,3.4,Mt));for(let Y of[-2.9,2.9])w.push(u(R(1.8,.45,7.6,.12),"#5b6068",Y,.2,0));w.push(u(R(6.2,.7,6.2,.15),"#f5c518",0,6.6,0));for(let Y of[-2.4,2.4])for(let Mt of[-2.4,2.4])w.push(u(R(.9,3.6,.9,.1),"#f5c518",Y,8.6,Mt));w.push(u(R(6.4,.6,6.4,.15),"#f5c518",0,10.5,0),u(U(2.2,3.7,1.5,4),"#f5c518",0,11.4,0,0,Math.PI/4),u(U(2,2,.8,24),"#2b2c31",0,12.4,0));let O=[u(R(2.4,2.6,2.6,.15),"#f5c518",0,1.4,0),u(R(2.6,1.2,2.2,.1),"#2b2c31",0,1.4,-3)];for(let Y of[-.8,.8])for(let Mt of[1.2,2.7])O.push(u(R(.32,.32,12,.03),"#f5c518",Y,Mt,6.5));for(let Y=0;Y<6;Y++)for(let Mt of[-.8,.8])O.push(u(R(.16,2.1,.16,.02),Y%2?"#2b2c31":"#f5c518",Mt,1.95,1.6+Y*1.75,Y%2?.75:-.75));O.push(u(U(.06,.06,8,5),"#e6e6e6",0,-2.4,11.4),u(Z(.7),"#d9322a",0,-6.8,11.4),u(new vi(.7,.2,8,18),"#2b2c31",0,-7.9,11.4));let G=xt(O);G.position.y=12.8,G.rotation.y=-q;let st=Qe(w,G);return st.wake=(Y,Mt)=>{G.rotation.y=-q+Y*1.5+(p?0:Math.sin(Mt*.6)*.06*Y)},st},rainbow(){let w=(O,G,st,Y)=>{let Mt=new Yi;Mt.absarc(0,0,G,0,Math.PI,!1),Mt.absarc(0,0,O,Math.PI,0,!0);let zt=new sn(new us(Mt,{depth:Y,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,curveSegments:26}),oi(st,.45));return zt.position.set(0,4.2,-Y/2),zt};return Qe(w(3.6,6.6,"#e9c48c",1.6),w(5.4,6.1,"#f07fae",1.9),w(4.7,5.4,"#ffd45e",1.95),w(3.95,4.7,"#f5f0ff",1.9),w(3.4,4,"#c98be0",2),[u(R(1.6,5.2,1.5,.15),"#ef86b6",-5,2.4,0),u(R(1.6,5.2,1.5,.15),"#ef86b6",5,2.4,0),...[-1,1].flatMap(O=>[u(Z(1.1),"#bfe0f2",O*5.6,4.6,.3),u(Z(1.3),"#dff0fa",O*4.6,4.9,.3),u(Z(.9),"#bfe0f2",O*3.8,4.5,.3)])])},gates(){let w=[-1,1].map(Nt=>{let j=new ei;return j.position.set(Nt*2.9,1.5,Nt*1.2),j.add(xt([...Array(6)].map((bt,vt)=>u(R(.95,.34,.3,.05),vt%2?"#d9322a":"#f7f5ef",-Nt*(.5+vt*.93),0,0)))),j.rotation.z=-Nt*1.35,[j,Nt]}),O=Qe([u(R(3.2,.3,4.2,.1),"#6b7078",-3,.02,0),u(R(3.2,.3,4.2,.1),"#6b7078",3,.02,0),...[-1,1].flatMap(Nt=>[u(U(.42,.5,1.7,14),"#cfd3d8",Nt*2.9,.85,Nt*1.2),u(Z(.34),"#d9322a",Nt*2.9,2,Nt*1.2)])],...w.map(Nt=>Nt[0])),G=xt([u(R(17,.1,3.2,.04),"#6b7078",0,.03,0),...[-6.6,-4.6,4.6,6.6].map(Nt=>u(R(1,.04,.22,.01),"#ffffff",Nt,.1,0))]);G.receiveShadow=!0;let st=Qe(He.car("#2f77b8"));st.scale.setScalar(.8),st.rotation.y=q,st.position.set(-7,.12,0),O.add(G,st);let Y=-7,Mt=1,zt=0;return O.wake=(Nt,j)=>{w.forEach(([gt,lt])=>{gt.rotation.z=-lt*(1-Nt)*1.35});let bt=Math.min(.1,Math.max(0,j-zt));zt=j,!(Nt>.12&&(Mt>0?Y<-4.2&&Y>-5.4:Y>4.2&&Y<5.4))&&!p&&(Y+=Mt*bt*(Math.abs(Y)<5?5:2.6)),Y>7.4&&(Y=7.4,Mt=-1),Y<-7.4&&(Y=-7.4,Mt=1),st.position.x=Y,st.position.y=.12+(Math.abs(Y)<2.2?.5*(1-Math.abs(Y)/2.2):0),st.rotation.y=Mt*q},O.bell=1,O.busy=1,O},stop(){let w=[];for(let Y of[-1,1])w.push(u(R(2.6,.7,9,.1),"#efcb95",Y*3.1,.3,0),u(U(.3,.3,5,12),"#e3b57a",Y*3.4,3,3),u(U(.3,.3,5,12),"#e3b57a",Y*3.4,3,-3),u(R(3,.35,8.6,.06),"#c8202c",Y*3.2,5.6,0,0,0,Y>0?-.2:.2));let O=[[12,3,1],[9,-3,-1],[5,3.1,-1.6],[1,-3.1,1.7]].map(([Y,Mt,zt])=>{let Nt=xt(Ut(Y).map(j=>j.scale(.7,.7,.7)));return Nt.position.set(Mt,.65,zt),Nt}),G=Qe(w,...O),st=0;return O[2].visible=O[3].visible=!1,G.board=()=>(st++,O.forEach((Y,Mt)=>{Y.visible=Mt<2==(st%2===0)}),O.filter(Y=>Y.visible).map(Y=>Y.position)),G},signal(){let w=xt([u(R(1.5,3.1,.8,.25),"#23262b",0,0,0),u(R(1.7,.25,1.3,.08),"#23262b",0,1.55,.2)]),O=[["#ff3b2f",.75],["#3ddc63",-.7]].map(([st,Y])=>{let Mt=new sn(new Us(.52,18,12),new Sn({color:st,emissive:st,emissiveIntensity:1.5}));return Mt.position.set(0,Y,.32),w.add(Mt),Mt});w.position.y=6.4;let G=Qe([u(U(1.1,1.3,.6,20),"#8b9096",0,.3,0),u(U(.24,.24,5,12),"#f7f5ef",0,2.8,0),u(U(.26,.26,.8,12),"#d9322a",0,2.2,0),u(U(.26,.26,.8,12),"#d9322a",0,3.8,0)],w);return G.children[0].scale.setScalar(1),G.face=()=>{w.rotation.y=-G.rotation.y+(innerHeight>innerWidth?q:0)+0},G.red=st=>{O[0].material.emissiveIntensity=st?1.6:0,O[0].material.color.set(st?"#ff3b2f":"#5a1c18"),O[1].material.emissiveIntensity=st?0:1.6,O[1].material.color.set(st?"#1d4a29":"#3ddc63")},G.red(!1),G},tank(){let w=xt([u(U(.2,.2,3.4,12),"#5b6068",0,0,1.7,q),u(U(.3,.24,1.1,12),"#5b6068",0,-.5,3.3)]);w.position.set(0,5,1.5),w.rotation.x=-.9;let O=Qe([...[-1.2,1.2].flatMap(G=>[-1.2,1.2].map(st=>u(R(.4,4.4,.4,.05),"#9a6435",G,2.2,st))),u(R(3.4,.35,3.4,.1),"#7a4d22",0,4.4,0),u(U(1.9,1.9,2.8,26),"#b5733f",0,5.95,0),...[5,6.8].map(G=>u(U(1.96,1.96,.22,26),"#3a3f46",0,G,0)),u(new Ri(2.3,1.5,26),"#2f77b8",0,8.1,0)],w);return O.wake=G=>{w.rotation.x=-.9*(1-G)},O},fast(){return Qe([u(U(.2,.2,4,10),"#f7f5ef",0,2,0),u(U(1.7,1.7,.3,30),"#3a9a4c",0,4.6,0,q),u(U(1.4,1.4,.36,30),"#ffffff",0,4.6,0,q),u(Z(.55),"#c98d5c",0,4.25,.2,0,0,0,1.25,.85,.3),u(Z(.38),"#c98d5c",.62,4.62,.2,0,0,0,1,1,.4),u(Z(.2),"#c98d5c",.45,5.2,.2,0,0,.35,.8,2.4,.5),u(Z(.2),"#c98d5c",.72,5.2,.2,0,0,.1,.8,2.4,.5),u(Z(.18),"#ffffff",-.72,4.35,.24),u(Z(.07),"#1a1210",.76,4.7,.38)])},slow(){return Qe([u(U(.2,.2,4,10),"#f7f5ef",0,2,0),u(U(1.7,1.7,.3,30),"#f26a1b",0,4.6,0,q),u(U(1.4,1.4,.36,30),"#ffffff",0,4.6,0,q),u(Z(.7),"#3a9a4c",-.08,4.5,.2,0,0,0,1.15,.85,.35),u(Z(.3),"#8fd06a",.85,4.45,.2,0,0,0,1,1,.5),...[-.5,.35].map(w=>u(Z(.2),"#8fd06a",w,3.95,.2,0,0,0,1,1.1,.5)),u(Z(.07),"#1a1210",.95,4.52,.36)])},towers(){let w=[];for(let O of[-1,1]){for(let G of[-2.2,2.2])for(let st of[-.6,.6])w.push(u(R(.45,9.5,.45,.05),"#1f2024",G,4.75,O*7+st));w.push(u(R(6.2,.8,2.5,.12),"#2b2c31",0,9.7,O*7))}for(let O of[-1.95,1.95]){w.push(u(R(.22,.28,14,.03),"#1f2024",O,8,0));for(let G=0;G<6;G++)w.push(u(R(.18,.18,3,.03),"#1f2024",O,8.7,-5.5+G*2.2,G%2?.7:-.7))}return Qe(w)}};We.bricks=()=>[0,1].flatMap(w=>[...Array(4-w)].flatMap((O,G)=>[-.4,.4].map(st=>u(R(.7,.42,.66,.04),(G+w)%2?"#c8512f":"#d9683f",st,1.5+w*.44,(G-(3-w)/2)*.7)))),We.stones=()=>ve(["#9aa1a8","#7f878f","#b3babf"],11,.44),We.paint=()=>[0,1,2].flatMap(w=>[u(U(.42,.42,.9,18),"#dfe5ea",w%2?.35:-.35,1.7,(w-1)*.95),u(U(.36,.36,.06,18),fe[[0,2,1][w]],w%2?.35:-.35,2.17,(w-1)*.95),u(U(.44,.44,.4,18),fe[[0,2,1][w]],w%2?.35:-.35,1.66,(w-1)*.95)]);let fn={signal:1,tank:1,fast:1,slow:1},Hn={roundhouse:1.9,helipad:1.6,windmill:1.25,lighthouse:1.1,castle:1.35,house:1.35,barn:1.3,ferris:1.35,tree:1.35,pine:1.35,palm:1.3,flower:1.2,pond:1.3,boat:1.3,dumper:1.3,rocket:1.2,volcano:1.3,snowman:1.2,chest:1},de={Railway:["stop","signal","gates","crane","tank","rainbow","roundhouse","turntable","tunnel","towers","fast","slow","helipad","peak","logs","bricks","dumper","blackbridge","chopper"],Town:["house","shop","barn","castle","windmill","lighthouse","tower","fountain","auto","lamp","snowman"],Nature:["tree","pine","palm","jungle","flower","bloom","mushroom","pond","cactus","rock","volcano","coral"],Fun:["ferris","circus","balloon","rocket","dome","boat","lolly","cupcake","cane","parasol","egg","chest"],Animals:[0,1,9,13,18,21,26,32,2,5,6,8,12,14,15,16,3,4,7,10,11,17,19,20,22,23,24,25,27,28,29,30,31].map(w=>"critter"+w)},Gn={Trains:b.map((w,O)=>"eng"+O),Paint:fe.map((w,O)=>"pnt"+O),Cars:[0,3,2,7,11,12,10,9,6,1,4,5,8].map(w=>"wag"+w)},$e={signal:"Signal",tank:"Water tower",fast:"Go fast",slow:"Go slow",bricks:"Bricks",stones:"Stones",tunnel:"Mountain",stop:"Station",gates:"Crossing",crane:"Crane",rainbow:"Paint shop",towers:"Bridge",roundhouse:"Engine shed",helipad:"Helicopter",house:"House",barn:"Barn",castle:"Castle",windmill:"Windmill",lighthouse:"Lighthouse",ferris:"Big wheel",rocket:"Rocket",dumper:"Truck",tree:"Trees",pine:"Fir trees",palm:"Palm",flower:"Flowers",pond:"Pond",volcano:"Volcano",snowman:"Snowman",boat:"Boat",chest:"Treasure",turntable:"Turntable",chopper:"Chopper",peak:"Snowy peak",logs:"Logs",blackbridge:"Black bridge",shop:"Shop",tower:"Tower",fountain:"Fountain",auto:"Car",lamp:"Lamp",jungle:"Big leaf",bloom:"Blooms",mushroom:"Mushroom",cactus:"Cactus",rock:"Rocks",coral:"Coral",circus:"Circus",balloon:"Balloon",dome:"Space dome",lolly:"Lollipop",cupcake:"Cupcake",cane:"Candy cane",parasol:"Parasol",egg:"Dino egg"};["Red","Blue","Yellow","Purple","Orange","White","Black"].forEach((w,O)=>{$e["pnt"+O]=w}),b.forEach((w,O)=>{$e["eng"+O]=w[0]}),_e.forEach((w,O)=>{$e["wag"+O]=w}),ht.forEach((w,O)=>{$e["critter"+O]=w[0]});let Vn={signal:2,tank:2.8,fast:2,slow:2,bricks:2.6,tunnel:9.5,crane:4.5,rainbow:5,towers:4,stop:5,gates:4,roundhouse:7,helipad:6,turntable:5,peak:5.5,blackbridge:4.5,castle:4.5,circus:4,ferris:4,volcano:4.5,pond:4};Vt.bricks=()=>[0,1,2].flatMap(w=>[...Array(4-w)].flatMap((O,G)=>[-.75,.75].map(st=>u(R(1.35,.75,1.35,.06),(G+w)%2?"#c8512f":"#d9683f",(G-(3-w)/2)*1.45,.42+w*.78,st)))),Vt.stones=()=>[...Array(9)].map((w,O)=>u(Z(1,7),["#9aa1a8","#7f878f","#b3babf"][O%3],Math.sin(O*2.4)*1.7*(O<7?1:.3),O<7?.6:1.7,Math.cos(O*2.4)*1.7*(O<7?1:.3)));let Wr=(()=>{let w=new Yi;for(let G=0;G<10;G++){let st=G*Math.PI/5-q,Y=G%2?.42:.95;w[G?"lineTo":"moveTo"](Math.cos(st)*Y,Math.sin(st)*Y)}w.closePath();let O=new us(w,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return O.rotateZ(Math.PI),O})(),an=a(),Kn=a(),Ge=a(),Wn=a(0,0,1),gi=a(0,1,0),mn=new un,wn=new Ti,li=0,dr=70,pr=new nr(Z(.5,8),new Sn({roughness:1,transparent:!0,opacity:.9}),dr),wl=[...Array(dr)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),El=0;pr.frustumCulled=!1,_.add(pr);let gd=new ke("#fff");for(let w=0;w<dr;w++)pr.setColorAt(w,gd);let S0={at:null},ki=(w,O,G,st,Y,Mt,zt,Nt,j,bt)=>{Object.assign(wl[El],{x:w,y:O,z:G,vx:st,vy:Y,vz:Mt,l:Nt,m:Nt,s:j,g:bt}),pr.setColorAt(El,gd.set(zt)),pr.instanceColor.needsUpdate=!0,El=(El+1)%dr},f2=w=>{let O=S0.at;for(let G=0;G<w;G++)an.set(0,3.6,1.55).applyMatrix4(O.matrixWorld),ki(an.x,an.y,an.z,(c()-.5)*1.2,2.6+c()*1.6,(c()-.5)*1.2,"#ffffff",1.2,.5+c()*.4,-.5)},Tl=w=>{for(let O=0;O<50;O++)ki(w.x+(c()-.5)*5,w.y+4,w.z+(c()-.5)*5,(c()-.5)*13,7+c()*8,(c()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][O%5],1.9,.6,11)},Kh={L:"#2f74d0",M:"#2f8f4a",R:"#ff8a2a"},mr={};for(let w in Kh){let O=new Yi([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(Y=>new Ht(...Y))),G=new sn(new us(O,{depth:.3,bevelEnabled:!1}),new Sn({color:Kh[w],emissive:Kh[w],emissiveIntensity:.6}));G.geometry.rotateX(q);let st=new ei;st.add(G),st.visible=!1,_.add(st),mr[w]=st}let w0=()=>{let w=(j,bt,vt,gt,lt=40,dt=Ft=>[Math.cos(Ft),Math.sin(Ft)])=>[...Array(lt)].map((Ft,Gt)=>{let[Ct,Xt]=dt(Gt/lt*Math.PI*2);return[j+Ct*vt,bt+Xt*gt]}),O=(j,bt,vt)=>$(j.p,j.c).reduce((gt,lt)=>Math.hypot(lt.x-bt,lt.z-vt)<Math.hypot(gt[0]-bt,gt[1]-vt)?[lt.x,lt.z]:gt,[1e4,1e4]),G=(j,bt)=>bt?{c:1,p:pe(j,!0)}:{p:pe(j,!1)},st=G(w(65,46,52,32,60,j=>[Math.sin(j),Math.sin(2*j)]),1),Y=G(w(65,45,54,35),1),Mt=G([O(Y,24,18),[40,30],[58,42],[78,46],[98,58],O(Y,108,68)]),zt=G([O(Y,65,80),[60,66],[44,60],[30,58]]),Nt=G([[14,20],[40,12],[70,14],[104,12],[118,30],[112,52],[90,58],[72,44],[52,34],[36,46],[38,66],[60,78],[90,78],[112,74]]);return[{name:"Over and under",lines:[st],trains:[[0,40,30,0,[0,3]],[1,90,60,0,[7]]],toys:[["tunnel",22,20],["rainbow",108,70],["stop",107,16],["gates",22,74],["tree",64,14],["house",66,80],["windmill",12,46],["critter0",117,44]],over:[]},{name:"Mountain loop",lines:[Y,Mt,zt],land:0,trains:[[2,100,20,0,[1,2]],[1,40,70,3,[6]]],water:[{p:pe([[46,-1],[44,16],[50,30],[52,56],[62,74],[58,91]],!1)}],toys:[["tunnel",65,10],["crane",118,40],["stop",14,52],["gates",84,79],["roundhouse",40,72],["tree",84,28],["critter26",96,40],["pond",70,60]],over:[]},{name:"Long way home",lines:[Nt],trains:[[3,60,13,0,[12,11,10]]],toys:[["rainbow",70,14],["tunnel",112,50],["towers",60,78],["stop",37,56],["castle",84,39],["volcano",20,60],["critter21",46,52],["flower",96,68]],over:[]}]};{let Qh=function(l){Y=(G.water||[]).map(S=>({w:S.w||7,c:S.c,p:$(S.p,S.c).filter((T,D,z)=>D%3===0||D===z.length-1)}));let f=[],m=[];for(let S of Y){let T=jt(S.p);for(let[D,z,Q]of[[f,S.w/2+1.1,.05],[m,S.w/2,.1]]){let ct=se(T,[[-z,Q],[z,Q]],!1),_t=ct.attributes.uv,Ot=ct.attributes.position;for(let wt=0;wt<_t.count;wt++)_t.setXY(wt,T[wt%2,Math.floor(wt/2)%T.length].d/9,(wt%2?z:-z)/9);if(D.push(ct),!S.c)for(let wt of[S.p[0],S.p.at(-1)]){let It=jh(wt.x,Q,wt.z,z);for(let kt=0;kt<It.attributes.uv.count;kt++)It.attributes.uv.setXY(kt,It.attributes.position.getX(kt)/9,It.attributes.position.getZ(kt)/9);D.push(It)}}}for(let[S,T]of[[f,Fn],[m,Xr]])if(S.length){let D=new sn(Xa(S),T);D.receiveShadow=!0,l.add(D)}},se=function(l,f,m=!0,S=0){let T=[],D=[],z=[],Q=f.length,ct=(Ot,wt)=>[Ot.p.x+Ot.s.x*wt[0],Ot.p.y+wt[1]+S,Ot.p.z+Ot.s.z*wt[0]];for(let Ot=0;Ot<(m?Q:Q-1);Ot++){let wt=f[Ot],It=f[(Ot+1)%Q],kt=T.length/3;l.forEach(ae=>{T.push(...ct(ae,wt),...ct(ae,It)),D.push(ae.d/9,wt[0]*.22+wt[1]*.2,ae.d/9,It[0]*.22+It[1]*.2)});for(let ae=0;ae<l.length-1;ae++,kt+=2)z.push(kt,kt+2,kt+1,kt+1,kt+2,kt+3)}let _t=new Un;return _t.setAttribute("position",new on(T,3)),_t.setAttribute("uv",new on(D,2)),_t.setIndex(z),_t.computeVertexNormals(),_t},we=function(){pi(G),j.forEach(wt=>{wt.by=void 0}),xr(Nt);let l=Nt=new ei;_.add(l);let f=(wt,It,kt=!0)=>{if(!wt.length)return;let ae=new sn(Xa(wt),It);ae.castShadow=kt,ae.receiveShadow=!0,l.add(ae)},m=[],S=[],T=[],D=[],z=[],Q=[],ct=G.dark?Ee:re,_t=wt=>wt.filter((It,kt)=>kt%2===0||kt===wt.length-1);Qh(l);for(let wt of At){let It=jt(_t(wt.p));m.push(se(It,Ce));for(let Qt=0;Qt<It.length;Qt+=8){let Le=It[Qt];D.push(u(new Fi(2.62,.03,.09),G.dark?"#aab3bb":"#6e4620",Le.p.x,Le.p.y+St+.002,Le.p.z,0,Math.atan2(Le.t.x,Le.t.z)))}for(let Qt=4;Qt<wt.p.length-2;Qt+=12){let Le=wt.p[Qt],ue=wt.p[Qt-1],hn=wt.p[Qt+1];Le.y<.9||At.some(Er=>Er.p.some((ta,Zl)=>ta.y<Le.y-2.5&&(Er!==wt||Math.abs(Zl-Qt)>12)&&(ta.x-Le.x)**2+(ta.z-Le.z)**2<9))||z.push(u(R(2.1,Le.y,.9,.08),["#d9432f","#f2b632","#2f77b8","#e8c08a"][z.length%4],Le.x,Le.y/2,Le.z,0,Math.atan2(hn.x-ue.x,hn.z-ue.z)))}let kt=[],ae=()=>{if(kt.length>3)for(let Qt of[-1,1])Q.push(se(kt,[[Qt*1.32,-.1],[Qt*1.32,.8],[Qt*1.56,.8],[Qt*1.56,-.1]]));kt=[]};if(It.forEach(Qt=>{Qt.p.y>mt*.72?kt.push(Qt):ae()}),ae(),Y.length){let Qt=[],Le=()=>{if(Qt.length>2){for(let ue of[-1,1])Q.push(se(Qt,[[ue*1.34,-.02],[ue*1.34,1.15],[ue*1.62,1.15],[ue*1.62,-.02]]));for(let ue of[Qt[0],Qt.at(-1)])for(let hn of[-1,1])z.push(u(R(.75,1.9,.75,.08),"#f4f1ea",ue.p.x+ue.s.x*hn*1.5,ue.p.y+.9,ue.p.z+ue.s.z*hn*1.5,0,Math.atan2(ue.t.x,ue.t.z)))}Qt=[]};It.forEach(ue=>{ue.p.y<2&&Ya(ue.p.x,ue.p.z,1.2)?Qt.push(ue):Le()}),Le()}}for(let wt of Se)if(wt.ways.forEach(([It,kt],ae)=>{let Qt=jt(_t(wt.arcs[It+"-"+kt].p));if(wt.deg===2){m.push(se(Qt,Ce));return}S.push(se(Qt,Tt,!0,-ae*.004));for(let Le of[-Rt,Rt])T.push(se(Qt,[[Le-.17,St+.012],[Le+.17,St+.012]],!1))}),wt.deg===1){let It=wt.legs[0],kt=It.out,ae=Math.atan2(kt.x,kt.z);D.push(u(R(3,.7,.5,.1),"#d9432f",It.p.x,It.p.y+1.35,It.p.z,0,ae),...[-1,1].map(Qt=>u(R(.45,1.3,.45,.05),"#f4f1ea",It.p.x+kt.z*Qt,It.p.y+.75,It.p.z-kt.x*Qt,0,ae)))}for(let[wt,It]of gn)D.push(u(U(3.4,3.4,.1,24),"#5b6068",wt,.03,It));f(m,ct),f(S,ct),f(T,G.dark?Ln:ge,!1),f(Q,Al),D.length&&l.add(xt(D)),z.length&&l.add(xt(z));{let wt=At.map((kt,ae)=>ae),It=kt=>wt[kt]===kt?kt:wt[kt]=It(wt[kt]);for(let kt of Se)for(let[ae,Qt]of kt.ways||[])wt[It(kt.legs[ae].e)]=It(kt.legs[Qt].e);At.forEach((kt,ae)=>kt.g=It(ae)),vt=[...new Set(At.map(kt=>kt.g))].map(kt=>At.filter(ae=>ae.g===kt).sort((ae,Qt)=>Qt.len-ae.len)[0]).filter(kt=>kt.len>=14).sort((kt,ae)=>ae.len-kt.len)}bt=[];for(let wt of At)if(vt.some(It=>It.g===wt.g))for(let It=14;It<wt.p.length-6;It+=24)bt.push({x:wt.p[It].x,y:wt.p[It].y+2.9,z:wt.p[It].z,got:0,g:wt.g});gt&&(_.remove(gt),gt.dispose()),gt=bt.length?new nr(Wr,Rl,bt.length):null,gt&&(gt.frustumCulled=!1,gt.visible=!1,_.add(gt));let Ot=At.some(wt=>wt.len>14);r("drive").classList.toggle("dim",!Ot),r("hint").hidden=O>=0||!ce(G),br(),O>=0&&ne?.stage==="lay"&&(ne.t=Math.max(ne.t,1)),(ne?.stage==="fetch"||ne?.stage==="carry")&&(Cl=1),On=3},_n=function(l){if(!ln[l[0]])return;let f=xs(l[1],l[2],fn[l[0]]?11:8);if(!f)return;let m=en(f),S=m[Math.max(0,f.i-3)],T=m[Math.min(m.length-1,f.i+3)];if(fn[l[0]]){let D=l[0]==="tank"?5:3.6,z=l[1]-f.p.x,Q=l[2]-f.p.z,ct=Math.hypot(z,Q);if(ct<.3&&(z=T.z-S.z,Q=-(T.x-S.x),ct=Math.hypot(z,Q)||1),l[1]=+(f.p.x+z/ct*D).toFixed(2),l[2]=+(f.p.z+Q/ct*D).toFixed(2),l[3]=+Math.atan2(-z,-Q).toFixed(3),l[0]!=="tank"){let _t=innerHeight>innerWidth?q:0;l[3]=_t}return}l[1]=+f.p.x.toFixed(2),l[2]=+f.p.z.toFixed(2),l[3]=+Math.atan2(T.x-S.x,T.z-S.z).toFixed(3)},bn=function(){let l=ne?.from&&j.indexOf(ne.from),f=j.length;if(En(),j=G.toys.map(m=>xi(m)),O>=0&&j.push(...K0()),ne&&l>=0){let m=j.length===f?j[l]:j.find(S=>S.t[0]===ne.from.t[0]&&Math.hypot(S.t[1]-ne.from.t[1],S.t[2]-ne.from.t[2])<3);m&&(ne.from=m,Cl=1)}Re.forEach(m=>{m.stop=null}),On=3},xi=function(l,f){let m=In(l[0]);m.position.set(l[1],0,l[2]),m.rotation.y=l[3]||0,l[0]==="tunnel"&&qr(m,l);let S=new Map;m.traverse(D=>{D.isMesh&&(S.has(D.material)||S.set(D.material,D.material.clone()),D.material=S.get(D.material))}),_.add(m);let T=l[0]==="signal"&&zi.has(l[1]+","+l[2]);return T&&m.red(!0),{g:m,t:l,own:[...S.values()],k:1,w:0,pop:f?1:0,red:T}},qr=function(l,f){let S=[...At.map(T=>T.p),...Se.flatMap(T=>T.ways.map(D=>T.arcs[D[0]+"-"+D[1]].p))];for(let T of S)for(let D=1;D<T.length;D++){let z=T[D],Q=T[D-1],ct=Math.hypot(z.x-f[1],z.z-f[2])-9.2,_t=Math.hypot(Q.x-f[1],Q.z-f[2])-9.2;if(ct*_t>0)continue;let Ot=z.y,wt=xt([u(R(5.4,.9,2.4,.1),"#8b9096",0,Ot+4.9,0),...[-2.3,2.3].map(ue=>u(R(.9,Ot+4.6,2.4,.1),"#8b9096",ue,(Ot+4.6)/2,0)),u(R(3.8,4.4,1.5,.02),"#15120f",0,Ot+2.5,0)]),It=f[3]||0,kt=Math.cos(It),ae=Math.sin(It),Qt=z.x-f[1],Le=z.z-f[2];wt.position.set(Qt*kt-Le*ae,0,Qt*ae+Le*kt),wt.rotation.y=Math.atan2(z.x-Q.x,z.z-Q.z)-It,l.add(wt)}},ks=function(l=!0){l&&(ns(),we()),G.toys.forEach(_n),bn(),Yt(),Xn()},Yr=function(l,f=zt){zt=f,G=Object.assign(Xt(),l?be(l):{}),st=[],Li(4),yu="",Re.forEach(cu),Re=[],qn=0,r("undo").classList.add("dim"),$t(G.big,G.land),ts=1,zs=Hs=0,we(),G.toys.forEach(_n),bn(),_r(),l?.lines?.length&&!l.trains&&nu(),Xn()},_r=function(){Pl=innerHeight>innerWidth,E.fov=34,E.aspect=innerWidth/innerHeight;let l=r("tools").getBoundingClientRect(),f=r("top").getBoundingClientRect(),m={l:6,r:innerWidth-6,t:(O>=0&&innerWidth<=620?118:f.bottom)+2,b:l.top-4},S=An/2,T=Rn/2,D=.26,z=Pl?Math.sin(D):0,Q=Pl?0:Math.sin(D),ct=Math.cos(D),_t=150,Ot=0,wt=0,It=2,kt=[[-It,-It],[An+It,-It],[-It,Rn+It],[An+It,Rn+It]];for(let ae=0;ae<30;ae++){Vs.set(S+Ot,0,T+wt),E.position.set(Vs.x+z*_t,ct*_t,Vs.z+Q*_t),E.lookAt(Vs),E.updateProjectionMatrix(),E.updateMatrixWorld();let Qt=1e9,Le=-1e9,ue=1e9,hn=-1e9;for(let[lg,cg]of kt){let[fp,dp]=_s(lg,0,cg);Qt=Math.min(Qt,fp),Le=Math.max(Le,fp),ue=Math.min(ue,dp),hn=Math.max(hn,dp)}let Er=Math.max((Le-Qt)/(m.r-m.l),(hn-ue)/(m.b-m.t)),ta=2*Math.tan(E.fov*Math.PI/360)*_t/innerHeight;_t*=1+(Er-1)*.9;let Zl=((ue+hn)/2-(m.t+m.b)/2)*ta,up=((Qt+Le)/2-(m.l+m.r)/2)*ta;Pl?(Ot+=Zl,wt-=up):(wt+=Zl,Ot+=up)}Object.assign(Zr,{D:_t,o:[S+Ot,T+wt],d:[z,ct,Q]}),Za()},Za=function(){if(lt!=="edit")return;let l=Zr.D/ts,[f,m]=Zr.o,S=1-1/ts;zs=at(zs,-An/2*S,An/2*S),Hs=at(Hs,-Rn/2*S,Rn/2*S);let T=Et(f,An/2,S)+zs,D=Et(m,Rn/2,S)+Hs;Vs.set(T,0,D),E.position.set(T+Zr.d[0]*l,Zr.d[1]*l,D+Zr.d[2]*l),E.lookAt(Vs),E.updateProjectionMatrix(),E.updateMatrixWorld(),xd(Math.max(An,Rn)*.62,An/2,Rn/2),On=3},xd=function(l,f,m){B.w!==l&&(B.w=l,Object.assign(B.shadow.camera,{left:-l,right:l,top:l,bottom:-l,near:20,far:620}),B.shadow.camera.updateProjectionMatrix()),B.target.position.set(f,0,m),B.position.set(f-70,200,m+50)},_s=function(l,f,m){return an.set(l,f,m).project(E),[(an.x+1)/2*innerWidth,(1-an.y)/2*innerHeight]},tu=function(l,f,m){let S=null;for(let D of Se)if(D.deg===1){let z=D.legs[0].p,Q=Math.hypot(z.x-l,z.z-f);Q<m*1.35&&(!S||Q<S.d)&&(S={x:z.x,z:z.z,d:Q,end:D})}if(S)return S;let T=xs(l,f,m);return!T||T.p.y>1.2?null:T.n&&T.n.deg>2?{x:T.n.p.x,z:T.n.p.z,d:T.d}:T.n?(()=>{let D=null;for(let z of G.lines)for(let Q of $(z.p,z.c)){let ct=Math.hypot(Q.x-l,Q.z-f);(!D||ct<D.d)&&(D={x:Q.x,z:Q.z,d:ct})}return D})():{x:T.p.x,z:T.p.z,d:T.d}},T0=function(l){if(lt!=="edit")return;es.set(l.pointerId,[l.clientX,l.clientY]);try{r("c").setPointerCapture(l.pointerId)}catch{}if(es.size===2){if(Cn=null,dn&&dn.moved){let z=j[dn.i].t;$r(z),bn(),Yt()}dn=null;let[T,D]=[...es.values()];vs={d:Math.hypot(T[0]-D[0],T[1]-D[1])||1,z:ts,m:Jr((T[0]+D[0])/2,(T[1]+D[1])/2)},Xn();return}if(es.size>2)return;let f=Jr(l.clientX,l.clientY);if(!f)return;let[m,S]=Ja(f);if(dt==="draw"){let T=tu(m,S,Il());Cn={p:[T?[T.x,T.z]:[m,S]],a:T,at:[m,S]},Xn()}else if(dt==="river")Cn={p:[[m,S]],at:[m,S],wet:1},Xn();else if(dt==="trains")dn={tap:1,x:m,z:S,sx:l.clientX,sy:l.clientY};else if(dt==="rub")Ws=!1,vd(m,S);else{let T=eu(m,S);dn=T?{i:T.i,sx:l.clientX,sy:l.clientY,dx:T.o.t[1]-m,dz:T.o.t[2]-S}:{put:1,x:m,z:S}}},A0=function(l){if(!es.has(l.pointerId))return;if(es.set(l.pointerId,[l.clientX,l.clientY]),vs){if(es.size!==2)return;let[T,D]=[...es.values()],z=Math.hypot(T[0]-D[0],T[1]-D[1]);ts=at(vs.z*z/vs.d,1,4),Za();let Q=Jr((T[0]+D[0])/2,(T[1]+D[1])/2);Q&&vs.m&&(zs+=vs.m.x-Q.x,Hs+=vs.m.z-Q.z,Za()),iu();return}let f=Jr(l.clientX,l.clientY);if(!f)return;let[m,S]=Ja(f);if(Cn){let T=Cn.p.at(-1);Math.hypot(T[0]-m,T[1]-S)>.9&&(Cn.p.push([m,S]),Xn())}else if(dt==="rub")vd(m,S);else if(dn&&dn.i!==void 0&&(!dn.moved&&Math.hypot(l.clientX-dn.sx,l.clientY-dn.sy)>10&&(dn.moved=!0,Dn()),dn.moved)){let T=j[dn.i];[T.t[1],T.t[2]]=Ja({x:m+dn.dx,z:S+dn.dz}),T.g.position.set(T.t[1],1.4,T.t[2]),On=3}},R0=function(l){if(es.delete(l.pointerId)){if(vs){es.size||(vs=null);return}if(Cn&&P0(),dn?.tap){Math.hypot(l.clientX-dn.sx,l.clientY-dn.sy)<26&&l.type!=="pointercancel"&&Dd(dn.x,dn.z),dn=null,Xn();return}if(dn){if(dn.put){if(G.toys.length>=80){w("The rug is full of toys!",1),dn=null;return}Dn();let f=[Ft,dn.x,dn.z,ln[Ft]?0:+(G.toys.length*1.7%1.2-.6).toFixed(2)];$r(f),_n(f),G.toys.push(f),f[0]==="boat"&&!Ya(f[1],f[2],-1)&&(G.water.push({p:[[f[1]-3,f[2]],[f[1]+3,f[2]]],w:12}),we()),j.push(xi(f,1)),r("hint").hidden=!0,f[0].startsWith("critter")&&d("cry",+f[0].slice(7))}else{let f=j[dn.i],m=f.t;dn.moved?($r(m),_n(m),bn()):(Dn(),(!ln[m[0]]||!xs(m[1],m[2],2))&&(m[3]=+((m[3]||0)+q/2).toFixed(3),f.g.rotation.y=m[3]),gu(f))}d("knock"),Yt(),dn=null,On=3}Xn()}},$r=function(l){if(ln[l[0]]&&xs(l[1],l[2],fn[l[0]]?11:8))return;let f=(Vn[l[0]]||2.6)*.85+1.6;for(let m=0;m<16;m++){let S=xs(l[1],l[2],f);if(!S)break;let T=l[1]-S.p.x,D=l[2]-S.p.z,z=Math.hypot(T,D);z<.05&&(T=.7,D=.7,z=1);let Q=(f-S.d+.3)/z;[l[1],l[2]]=Ja({x:l[1]+T*Q,z:l[2]+D*Q}).map(ct=>+ct.toFixed(2))}},C0=function(l,f){if(G.water.length>=40){w("That is a lot of water!",1);return}let m=l[0],S=l.at(-1),T=f>34&&Math.hypot(m[0]-S[0],m[1]-S[1])<9;Cn=0;let D=Q=>[at(Q[0],-3,An+3),at(Q[1],-3,Rn+3)];Dn();let z=pe(l,T).map(D);Cn=null,G.water.push(T?{c:1,p:z}:{p:z}),d("splash"),d("knock"),ks()},P0=function(){let{p:l,a:f,wet:m,at:S}=Cn;Cn=null;let T=0;for(let wt=1;wt<l.length;wt++)T+=Math.hypot(l[wt][0]-l[wt-1][0],l[wt][1]-l[wt-1][1]);if(T<7){xu(...S);return}if(m){C0(l,T);return}if(G.lines.length>=60){w("The rug is full of track!",1);return}let D=l[0],z=l.at(-1),Q=Il(),ct=!1,_t=tu(z[0],z[1],Q);if(!f&&T>34&&Math.hypot(D[0]-z[0],D[1]-z[1])<Math.max(8,Q*1.6))ct=!0;else if(_t){if(f&&Math.hypot(_t.x-f.x,_t.z-f.z)<3&&T<34)return;l[l.length-1]=[_t.x,_t.z]}if(!ct&&!_t&&T>40){let wt=null,It=$(pe(l,!1),!1);It.forEach((kt,ae)=>{if(ae>It.length-50)return;let Qt=Math.hypot(kt.x-z[0],kt.z-z[1]);Qt<Q&&(!wt||Qt<wt.d)&&(wt={d:Qt,v:kt})}),wt&&(l[l.length-1]=[wt.v.x,wt.v.z])}Dn();let Ot=pe(l,ct).map(wt=>Ja({x:wt[0],z:wt[1]}));if(!ct&&f&&f.end){let wt=G.lines[At[f.end.legs[0].e].line];if(wt&&!wt.c){let It=Math.hypot(wt.p[0][0]-f.x,wt.p[0][1]-f.z)<.7,kt=Math.hypot(wt.p.at(-1)[0]-f.x,wt.p.at(-1)[1]-f.z)<.7;if(It||kt){let ae=kt?[...wt.p,...Ot.slice(1)]:[...[...Ot].reverse(),...wt.p.slice(1)];if(ae.length>8&&Math.hypot(ae[0][0]-ae.at(-1)[0],ae[0][1]-ae.at(-1)[1])<4)Object.assign(wt,{c:1,p:pe(ae.slice(0,-1),!0)});else{let Qt=kt?wt.p.length:Ot.length,Le=Math.max(0,Qt-5),ue=Math.min(ae.length,Qt+4);wt.p=[...ae.slice(0,Le),...pe(ae.slice(Le,ue),!1),...ae.slice(ue)]}d("clunk"),ks();return}}}G.lines.push(ct?{c:1,p:Ot}:{p:Ot}),d("clunk"),ks(),nu()},nu=function(){if(G.trains.length||st.length>1&&st.some(f=>f.trains?.length))return;let l=[...At].sort((f,m)=>m.len-f.len)[0];if(!(!l||l.len<14)){{let f=Math.max(0,fe.indexOf(t.color));O>=0?vu(k[O%10],{e:l,i:l.p.length>>1},O%10):vu(f,{e:l,i:l.p.length>>1},t.kinds?.[f]??0)}G.trains[0][4]=[0,3],br(),Yt()}},vd=function(l,f){let m=pu(l,f);if(m&&m.d<Math.max(2.2,13/vr())){if(Ws==="car")return;ns(),Dn(),Ws="car",d("knock"),m.k>1?m.r.t[4]=m.r.t[4].filter((Q,ct)=>ct!==m.k-2):G.trains.splice(m.i,1),Gi(m.r,5),br(),Yt(),Xn();return}if(Ws==="car")return;let S=eu(l,f),T=xs(l,f,Math.max(2.6,14/vr()));if(!S&&!T){I0(l,f);return}if(Ws||(Dn(),Ws=!0),d("knock"),S&&(!T||S.d<.8)){G.toys.splice(S.i,1),ks(!1);return}let D=T.e||[...T.w.split("-").map(Q=>At[T.n.legs[Q].e])].sort((Q,ct)=>Q.len-ct.len)[0],z=At.filter(Q=>Q.line===D.line&&Q!==D).map(Q=>[Se[Q.at[0]].p,...Q.p.filter((ct,_t)=>_t%6===3),Se[Q.at[1]].p].map(ct=>[+ct.x.toFixed(2),+ct.z.toFixed(2)]));G.lines.splice(D.line,1,...z.map(Q=>({p:Q}))),ks()},I0=function(l,f){let m=Y.findIndex(ct=>ct.p.some(_t=>(_t.x-l)**2+(_t.z-f)**2<(ct.w/2)**2));if(m<0)return;Ws||(Dn(),Ws=!0),d("knock");let S=Y[m],T=S.w/2+2.5,D=[[]],z=S.c?(()=>{let ct=S.p.findIndex(_t=>Math.hypot(_t.x-l,_t.z-f)<T);return[...S.p.slice(ct),...S.p.slice(0,ct)]})():S.p;for(let ct of z)Math.hypot(ct.x-l,ct.z-f)<T?D.at(-1).length&&D.push([]):D.at(-1).push([+ct.x.toFixed(1),+ct.z.toFixed(1)]);let Q=G.water[m].w;G.water.splice(m,1,...D.filter(ct=>ct.length>3).map(ct=>({p:ct.filter((_t,Ot)=>Ot%2===0||Ot===ct.length-1),...Q?{w:Q}:{}}))),ks()},Xn=function(){if(iu(),!Cn)return;let l=vr();Ze.lineCap=Ze.lineJoin="round";for(let[D,z]of Cn.wet?[[l*9,"#f1e2bfcc"],[l*7,"#46a6d3"]]:[[l*3.6,"#7a4d22aa"],[l*2.6,"#f3d5a4"]])Ze.lineWidth=Math.max(7,D),Ze.strokeStyle=z,Ze.beginPath(),Cn.p.forEach(Q=>Ze.lineTo(..._s(Q[0],.5,Q[1]))),Ze.stroke();if(Cn.wet)return;let f=Cn.p.at(-1),m=Cn.p[0],S=Cn.p.length>12&&tu(f[0],f[1],Il()),T=S?[S.x,S.z]:!Cn.a&&Cn.p.length>30&&Math.hypot(m[0]-f[0],m[1]-f[1])<Math.max(8,Il()*1.6)?m:null;if(T){let[D,z]=_s(T[0],.5,T[1]);Ze.lineWidth=6,Ze.strokeStyle="#ffd23f",Ze.beginPath(),Ze.arc(D,z,24,0,7),Ze.stroke()}},iu=function(){if(Ze.setTransform(Xs.r||1,0,0,Xs.r||1,0,0),Ze.clearRect(0,0,innerWidth,innerHeight),lt==="edit"){if(Re.length&&dt!=="rub"){for(let l of Se)if(l.sw!==void 0){let f=l.legs[l.sw].out,m=_s(l.p.x,.6,l.p.z),S=_s(l.p.x+f.x*3,.6,l.p.z+f.z*3),T=Math.atan2(S[1]-m[1],S[0]-m[0]),D=at(vr()*2.1,10,19);Ze.save(),Ze.translate(m[0],m[1]),Ze.rotate(T),Ze.fillStyle="#ffd23f",Ze.strokeStyle="#2a1520",Ze.lineWidth=2.5,Ze.beginPath(),Ze.arc(0,0,D,0,7),Ze.fill(),Ze.stroke(),Ze.fillStyle="#2a1520",Ze.scale(D/12,D/12),Ze.beginPath();for(let z of[[8,0],[1,-7],[1,-2.8],[-7,-2.8],[-7,2.8],[1,2.8],[1,7]])Ze.lineTo(...z);Ze.fill(),Ze.restore()}}if(dt==="draw"){for(let l of Se)if(l.deg===1){let f=l.legs[0].p,[m,S]=_s(f.x,.5,f.z);Ze.fillStyle="#ffd23f",Ze.strokeStyle="#2a1520",Ze.lineWidth=3,Ze.beginPath(),Ze.arc(m,S,12,0,7),Ze.fill(),Ze.stroke(),Ze.fillStyle="#2a1520",Ze.fillRect(m-6,S-1.5,12,3),Ze.fillRect(m-1.5,S-6,3,12)}}}},ys=function(l,f=0,m=null){l.q.forEach(([S,T,D],z)=>{let Q=Ed(l,l.s-D+T*.6,an),ct=Ed(l,l.s-D-T*.6,Kn);if(S.visible=Q&&ct||!z,S.position.addVectors(an,Kn).multiplyScalar(.5),S.position.y+=St-.06,Ge.copy(an),Ge.y=S.position.y+(an.y-Kn.y)*.5,S.lookAt(Ge),Ge.subVectors(an,Kn).normalize(),!z&&Ge.lengthSq()>.5&&l.H.copy(Ge),S.fx=Ge.x,S.fz=Ge.z,f)for(let _t of S.wheels)_t.rotation.x+=f*2;if(m){let _t=at((m.t-z*.09)/.9,0,1);S.position.y+=Math.sin(_t*Math.PI)*5,S.rotateY(_t*Math.PI)}}),l.pal&&l.pal.position.copy(l.q[1][0].position)},U0=function(l){let f=l.s,m=0;for(;f<l.TL+2&&m++<60;){let S=l.route[0],[T,D]=S.e.ends[S.dir?1:0],z=Se[T],Q=z.ways.filter(It=>It[0]===D||It[1]===D).sort((It,kt)=>It[2]-kt[2])[0];if(!Q)break;let ct=Q[0]===D?Q[1]:Q[0],_t=z.legs[ct],Ot=ru(z,ct,D),wt=su(At[_t.e],_t.k?0:1);l.route.unshift(wt,Ot),f+=Ot.len+wt.len}},lu=function(l,f,m,S,T){let D=f.p[Math.max(0,m-1)],z=f.p[Math.min(f.p.length-1,m+1)],Q=(z.x-D.x)*S+(z.z-D.z)*T<0?1:0;l.route=[su(f,Q)],l.s=at((Q?f.p.length-1-m:m)/f.n*f.len,.1,f.len-.1),l.sp=0,U0(l);let ct=l.s;for(let _t of l.route.slice(0,-1))ct+=_t.len;ct<l.TL&&(l.s=Math.min(f.len-1.5,l.s+l.TL-ct)),l.s=Math.max(l.s,.1),l.far=0,ys(l)},br=function(){let l=Re;if(Re=(G.trains||[]).map(f=>{let m=f[0]+"/"+Ii(f)+"/"+f[4].join(),S=l.findIndex(D=>D&&D.k===m&&!D.used),T;return S>=0?(T=l[S],T.used=1,T.t=f,T.route=[]):(T=Sd(f),T.k=m),T}),ne?.r&&!Re.includes(ne.r)){let f=Re[l.indexOf(ne.r)];f&&(f.pal=ne.r.pal,ne.r.pal=null,ne.r=f)}l.forEach(f=>{f.used||cu(f)}),Re.forEach(f=>{delete f.used;let m=ou(f.t[1],f.t[2]);if(!m){f.route=[],f.q.forEach(T=>T[0].visible=!1);return}let S=f.sp;lu(f,m.e,m.i,Math.cos(f.t[3]),Math.sin(f.t[3])),f.sp=S,m.d>7&&Gi(f,6)}),qn=at(qn,0,Math.max(0,Re.length-1)),Xl(),On=3},is=function(l){let f=l.s;for(let T of l.route.slice(0,-1))f+=T.len;let m=l.route.length-1,S=l.s-Math.min(l.TL,f)+.01;for(;S<0&&m>0;)m--,S+=l.route[m].len;S=Math.max(0,S),l.route=l.route.slice(m).reverse().map(T=>({...T,p:[...T.p].reverse(),dir:T.e?1-T.dir:T.dir,from:T.to,to:T.from})),l.s=l.route.at(-1).len-S,l.sp=0,l.held=0,ys(l)},Td=function(l,f){let m=l.q[0][0].position;for(let S=0;S<26;S++)ki(m.x,m.y+2,m.z,(c()-.5)*15,4+c()*9,(c()-.5)*15,["#ff7a2e","#ffd23f","#ffffff"][S%3],.9,.9,14);d("clunk"),d("strike",150,.09,.5),Ct-yd>9?(yd=Ct,w("Boom!",1,1.4)):w("Boom!","big",1),l.cool=f.cool=3},hu=function(l){let f=Re.filter(m=>m.route.length);for(let m of f){if(m.cool-=l,m.hold=!1,m===Xe&&lt==="ride")continue;let S=m.q[0][0].position;for(let T of f)if(m!==T)for(let[D]of T.q){if(!D.visible)continue;let z=D.position.x-S.x,Q=D.position.z-S.z,ct=Math.hypot(z,Q);if(ct>8||Math.abs(D.position.y-S.y)>2.4)continue;let _t=(z*m.H.x+Q*m.H.z)/(ct||1),Ot=D.fx*m.H.x+D.fz*m.H.z>.2;if(_t>.6&&Ot)ct<7.5&&(m.hold=!0);else if(ct<3.2&&m.cool<=0&&T.cool<=0&&!(T===Xe&&lt==="ride")){Td(m,T);let wt=D===T.q[0][0];is(m),wt&&is(T);break}}if(Ad(m)){m.hold=!0,m.held=0;continue}m.held=m.hold?m.held+l:0,m.held>5&&(is(m),m.cool=3)}if(Xe&&lt==="ride"&&Xe.route.length&&!ci){for(let m of f)if(m!==Xe&&m.cool<=0){let S=!1,T=Xe.q[0][0].position,D=m.q[0][0].position,z=(ct,_t)=>_t.some(([Ot])=>Ot.visible&&Math.hypot(Ot.position.x-ct.x,Ot.position.z-ct.z)<3.1&&Math.abs(Ot.position.y-ct.y)<2.4);if((z(T,m.q)||z(D,Xe.q))&&(S=!0),!S)continue;Td(Xe,m),Xe.wait=.7,Xe.sp=0,Xe.cool=0;let Q=null;for(let ct of At)for(let _t=6;_t<ct.p.length-6;_t+=14){let Ot=ct.p[_t],wt=1e9;for(let It of f)if(It!==m)for(let[kt]of It.q)wt=Math.min(wt,Math.hypot(kt.position.x-Ot.x,kt.position.z-Ot.z));(!Q||wt>Q.m)&&(Q={m:wt,g:ct,i:_t})}Q&&(lu(m,Q.g,Q.i,1,0),Gi(m,8)),m.cool=4}}},uu=function(l,f){if(!l.route.length)return;l.wait>0&&(l.wait-=f),l.boost>0&&(l.boost-=f),l.slow>0&&(l.slow-=f);let m=Hi&&!(l.wait>0)&&!l.hold?N0*(O>=0?1.3:1)*(l.boost>0?1.75:l.slow>0?.5:1):0,S=au(l),T=l.route.at(-1);if(S&&gs(S.n,S.l)===null){let D=T.len-l.s;if(D<7&&(m=Math.min(m,Math.max(1.6,D*1.3))),D<1.2&&m){is(l),l.cool=Math.max(l.cool,1);return}}m&&(m*=1-at(l.H.y,-.3,.3)*.8),l.sp+=at(m-l.sp,-f*18,f*6),l.sp<.02&&(l.sp=0),l.s+=l.sp*f,l.far+=l.sp*f;for(let D=0;D<4&&l.s>=l.route.at(-1).len;D++){let z=l.route.at(-1);if(z.e){let Q=au(l);q0(l,Q.n,Q.l);let ct=gs(Q.n,Q.l);if(ct===null){l.s=z.len-.01,is(l);return}l.s-=z.len,l.route.push(ru(Q.n,Q.l,ct))}else{let Q=Se[z.node].legs[z.to];l.s-=z.len,wd(l,At[Q.e],Q.k)}}if(ys(l,l.sp*f),du(l),l===Re[0]&&l.sp>1){let D=l.far/3.2|0;D!==l.beat&&(l.beat=D,bd(l,D))}l.puff=(l.puff||0)-f,l.sp>1&&l.puff<=0&&!p&&(l.puff=.7+c()*.3,Gi(l,1))},du=function(l){if(l.after&&!(l.wait>.3)){let m=l.after;l.after=null,m()}let f=l.q[0][0].position;for(let m of j){let S=m.t[0],T=B0[S];if(!T)continue;let D=Math.hypot(m.t[1]-f.x,m.t[2]-f.z);l.seen||=new Set;let z=S+m.t[1]+m.t[2];l.seen.has(z)?D>16&&l.seen.delete(z):D<T&&(l.seen.add(z),O0[S](l,m))}},Ld=function(l,f){l.sw=f;let m=l.legs[f].out;G.pts=(G.pts||[]).filter(S=>Math.hypot(S[0]-l.p.x,S[1]-l.p.z)>4),G.pts.push([+l.p.x.toFixed(1),+l.p.z.toFixed(1),+Math.atan2(m.z,m.x).toFixed(2)]),Xn()},gu=function(l){l.pop=1,l.poke=3.2;let f=l.t[0];if(f.startsWith("critter"))d("cry",+f.slice(7));else if(f==="signal")Cd(l,!l.red),d("clunk"),$a(l.red?"red":"green",l.red?"Red light. Trains stop!":"Green light. Off they go!");else if(f==="turntable"&&Dl(l,40)){let m=Dl(l);is(m),m.cool=3,d("clunk"),Gi(m,5)}else if(f==="roundhouse"&&(Re[qn]||Dl(l))&&O<0){let m=Dl(l,45)||Re[qn];Dn(),m.t[5]=(Ii(m.t)+1)%b.length,fu(m),Gi(m,12),yr(m),w(b[m.t[5]][0]+"!",1),Yt()}else f==="rainbow"?[523,659,784,1047].forEach((m,S)=>d("strike",m,.03,.9,S*.13)):f==="gates"?d("strike",690,.07,1.5):/crane|roundhouse|turntable|dumper/.test(f)?d("clunk"):d("knock");On=3},xu=function(l,f){let m=Pd(),S=Id(l,f,m);if(S){mu(S);return}let T=pu(l,f);if(T&&T.d<m){qn=T.i,yr(T.r),Gi(T.r,4),On=3;return}let D=eu(l,f,1);D&&gu(D.o)},Dd=function(l,f){let m=pu(l,f),S=Pd(),T=/^wag/.test(Ft),D=/^pnt/.test(Ft);if(T){let _t=Re.length===1?Re[0]:m&&m.d<Math.max(12,S*2)?m.r:null;if(!_t){w(Re.length?"Tap a train to add a car!":"Put a train on the track first!",1);return}if(_t.t[4].length>=D0){w("That train is full!",1),yr(_t);return}ns(),Dn(),_t.t[4]=[..._t.t[4],+Ft.slice(3)],qn=Re.indexOf(_t),br(),d("clunk"),Yt();return}if(m&&m.d<S){let _t=Id(l,f,S*.7);if(_t){mu(_t);return}qn=m.i,ns();let Ot=+Ft.slice(3),wt=D?0:5;(D?m.r.t[0]:Ii(m.r.t))!==Ot&&(Dn(),D&&(m.r.t[5]=Ii(m.r.t)),m.r.t[wt]=Ot,br(),D&&_u(Re[qn])),yr(Re[qn]),Gi(Re[qn],4),Yt();return}if(D){let _t=Re.length===1?Re[0]:m&&m.d<Math.max(12,S*2)?m.r:null;if(!_t){w(Re.length?"Tap a train to paint it!":"Put a train on the track first!",1);return}ns(),qn=Re.indexOf(_t),_t.t[0]!==+Ft.slice(3)&&(Dn(),_t.t[5]=Ii(_t.t),_t.t[0]=+Ft.slice(3),br(),_u(Re[qn])),yr(Re[qn]),Yt();return}let z=ou(l,f);if(!z||z.d>Math.max(7,S*1.6)){w(At.length?"Put the train on a track!":"Draw some track first!",1);return}if(Re.length>=L0){w("Six trains is the most!",1);return}ns(),Dn();let Q=+Ft.slice(3),ct=k[Q];for(let _t=0;_t<7&&Re.some(Ot=>Ot.t[0]===ct);_t++)ct=(ct+1)%7;vu(ct,z,Q),yr(Re[qn])},_u=function(l){let f=fe[l.t[0]];for(let[m]of l.q)for(let S=0;S<7;S++)ki(m.position.x,m.position.y+1.5,m.position.z,(c()-.5)*9,3+c()*5,(c()-.5)*9,f,.8,.6,12)},vu=function(l,f,m=0){let S=f.e.p[f.i],T=f.e.p[Math.min(f.e.p.length-1,f.i+1)],D=f.e.p[Math.max(0,f.i-1)];G.trains.push([l,+S.x.toFixed(1),+S.z.toFixed(1),+Math.atan2(T.z-D.z,T.x-D.x).toFixed(2),[],m]),qn=G.trains.length-1,br(),Re[qn].cool=2.5,Hi||(Hi=!0,Xl()),Yt()},H0=function(){if(O>=0)return Au();let l=j.filter(Vi),f=l.filter(_t=>Ka[_t.t[0]]),m=lt==="ride"?[Xe]:Re.filter(_t=>_t.route.length);if(!m.length)return null;let S=[],T=m.map(Fl).filter(_t=>_t>=0);for(let _t of l){let Ot=_t.t[0],wt=Ot.startsWith("critter");if(!wt&&!(Ot in Nl)&&!Ka[Ot])continue;let It=f.filter(ae=>ae!==_t&&ae.t[0]!==Ot);if(!It.length)continue;let kt=Bd(Vi(_t).e.i);if(T.some(ae=>kt[ae]<1e8)){for(let ae of It){let Qt=Bd(Vi(ae).e.i),Le=Vi(_t).e.i;Math.min(Qt[Le*2],Qt[Le*2+1])<1e8&&S.push([_t,ae,wt?3:Ot in Nl?1.4:1])}if(S.length>60)break}}let D=S.filter(([_t,Ot])=>_t.t[0]+Ot.t[0]!==yu),z=D.length?D:S;if(z.length){let _t=Math.random()*z.reduce((Qt,Le)=>Qt+Le[2],0),Ot=0;for(;(_t-=z[Ot][2])>0&&Ot<z.length-1;)Ot++;let[wt,It]=z[Ot],kt=wt.t[0],ae={stage:"fetch",from:wt,kind:It.t[0],t:0};return yu=kt+It.t[0],kt.startsWith("critter")?ae.who=+kt.slice(7):kt in Nl&&(!Ka[kt]||Math.random()<.5)?ae.load=Nl[kt]:ae.who=(G.land??0)*3%33+(Math.random()*3|0),ae}if(lt==="ride")return null;let Q=j.map(_t=>_t.t[0]),ct=k0.filter(_t=>!Q.includes(_t)&&_t!==bu);return!ct.length||!At.some(_t=>_t.len>20)?null:(bu=ct[Math.random()*ct.length|0],{stage:"build",kind:bu,t:0})},G0=function(){if(ne=H0(),Mr=5,!ne){to();return}if(ne.stage==="lay"&&w(wu(ne),1,4),ne.stage==="fetch"){Mu();let l=Ka[ne.from.t[0]];w(ne.who===void 0?`The ${ja[ne.load].toLowerCase()} ${/s$/.test(ja[ne.load])?"are":"is"} waiting for a train!`:l?`${Qa(ne.who)} is waiting at the ${l}!`:`${Qa(ne.who)} is waiting for a train!`,1,3.4)}to()},to=function(){let l=r("job");if(l.hidden=!ne,!ne){ss.visible=bs.visible=!1,On=3;return}let f=ne;l.className=f.stage+(lt==="ride"?" low":""),l.setAttribute("aria-label",wu(f)),r("jf").src=f.stage==="build"?"":Ys(f.stage==="lay"?"line":Ud(f)),r("jf").hidden=f.stage==="build",r("jp").hidden=f.stage!=="build",r("jt").src=Ys(f.stage==="lay"&&f.from.site===void 0?f.from.t[0]:f.kind),V0()},V0=function(){let l=ne.stage==="carry"?ne.kind:ne.stage==="fetch"?Ud(ne):ne.stage==="lay"?"line":null;if(!l){ss.visible=bs.visible=!1;return}Ys(l);let f=Ol.image.getContext("2d");f.clearRect(0,0,128,150),f.lineWidth=7,f.strokeStyle="#2a1520",f.fillStyle="#fff",f.beginPath(),f.moveTo(46,112),f.lineTo(64,146),f.lineTo(82,112),f.stroke(),f.fill(),f.beginPath(),f.arc(64,62,56,0,7),f.fillStyle=ne.stage==="carry"?"#d9f7dd":"#fff6d2",f.fill(),f.stroke(),f.drawImage(ep[l],18,16,92,92),Ol.needsUpdate=!0,ss.visible=bs.visible=!0,bs.material.color.set(ne.stage==="carry"?"#5fdc78":"#ffd23f")},kd=function(){if(!ne||ne.stage==="build")return;let l=ne.stage==="lay"?ne.from:W0();if(!l)return;let f={castle:9,lighthouse:12,ferris:10,windmill:9,tower:9,rocket:10,balloon:11,volcano:8}[l.t[0]]||(ln[l.t[0]]?7:5),m=p?0:Math.sin(Ct*4)*.5;ss.position.set(l.t[1],f+m,l.t[2]);let S=lt==="ride"?at(E.position.distanceTo(ss.position)*.13,4.5,11):Math.min(20,Math.max(8,52/vr()));ss.scale.set(S,S*1.17,1);let T=(Vn[l.t[0]]||3)+1+(p?0:Math.sin(Ct*5)*.4);bs.position.set(l.t[1],.5,l.t[2]),bs.scale.set(T,T,2)},q0=function(l,f,m){if(!ne?.far||ne.t<X0+(O>=0?O*2-6:0)||f.sw===void 0||ne.stage==="carry"&&ne.r!==l)return;let S=f.ways.filter(z=>z[0]===m||z[1]===m).map(z=>z[0]===m?z[1]:z[0]);if(S.length<2)return;let T=z=>{let Q=f.legs[z];return ne.far[Q.e*2+Q.k]},D=[...S].sort((z,Q)=>T(z)-T(Q))[0];T(D)>1e8||(f.sw!==D&&O>=0&&(Tu=!0),ne.told||(ne.told=1,w("I will turn the arrows to help!",1)),f.sw!==D&&f.turns.includes(D)&&Ld(f,D))},Bl=function(l){Cl&&(Cl=0,ne?.from&&Mu());let f=lt==="ride"||Hi&&Re.some(S=>S.route.length);if(!ne){f&&(Mr-=l)<=0&&G0();return}let m=ne;if(m.stage==="lay"){if(m.t+=l,m.t>.8){m.t=0;let S=Au();S&&(S.stage!=="lay"||S.from!==m.from)&&(S.stage!=="lay"&&(d("hooray"),w("Now the train can get there!",1,2)),ne=null,Mr=1.6,to())}return}if(m.stage==="build"){j.some(S=>S.t[0]===m.kind&&Vi(S))?(w(`What a lovely ${rs(m.kind)}!`,1),d("hooray"),Li(5)):(m.t+=l)>45&&Li(12);return}if(!j.includes(m.from)&&m.stage==="fetch"||!Ul().length){Li(O>=0?.6:2);return}if(O>=0&&lt!=="ride"&&m.far&&(m.chk=(m.chk||0)+l)>2){m.chk=0;let S=m.stage==="carry"?[m.r]:Re.filter(D=>D.route.length),T=(D,z)=>{let Q=Fl(D);return Q>=0&&m.far[Q^z]<1e8};if(!S.some(D=>T(D,0))){let D=S.find(z=>T(z,1));if(D)is(D),D.cool=3;else{Li(.6);return}}}if(f){if(m.t+=l,m.stage==="carry"&&!(lt==="ride"?[Xe]:Re).includes(m.r)){Li(2);return}for(let S of m.stage==="carry"?[m.r]:lt==="ride"?[Xe]:Re){if(!S.route.length||S.flip)continue;let T=S.q[0][0].position,D=m.near||=new Map,z=Ul().find(Q=>{let ct=Math.hypot(Q.t[1]-T.x,Q.t[2]-T.z),_t=Re.indexOf(S)+"/"+Q.t[1]+"/"+Q.t[2],Ot=D.get(_t);return D.set(_t,ct),ct<Vi(Q).d+3.6||ct<(Vn[Q.t[0]]||3)+13&&Ot!==void 0&&ct>Ot+.01});if(!(!z||m.stage==="carry"&&m.t<1.5)){if(S.wait=Math.max(S.wait,1.7),S.sp=0,d("brakes"),m.stage==="fetch"){m.stage="carry",m.r=S,m.t=0,m.told=0;let Q=S.pal=new ei,ct=xt(m.who===void 0?Y0(m.load).map(_t=>_t.clone().translate(0,.55,0)):Ut(m.who).map(_t=>_t.scale(.95,.95,.95).translate(0,1.5,0)));Q.add(ct),_.add(Q),Q.quaternion.copy(S.q[1][0].quaternion),ys(S),z.pop=1,m.who===void 0?d("clunk"):d("cry",m.who),w(`All aboard! Now to the ${rs(m.kind)}!`,1,3),Mu(),to()}else if(m.lv)m.who!==void 0&&d("meet",m.who),tg(m,z);else{let Q=m.who!==void 0&&d("meet",m.who);d("prize",1),d("hooray"),z.pop=1,z.poke=3,Tl(an.set(z.t[1],2,z.t[2])),w(m.who===void 0?`The ${rs(m.kind)} has its ${ja[m.load].toLowerCase()}! You won a gear!`:Q?`Hooray! New sticker: ${Qa(m.who)}!`:`${Qa(m.who)} is there! You won a gear!`,1,4),Li(lt==="ride"?4:8)}return}}m.t>170&&!m.lv&&Li(3)}},J0=function(l,f){let m=["site",l[1],l[2],0];$r(m);let S=eo(O)[f],T=kl(l),D=Math.max(4,(Vn[l[0]]||3.4)*Hd(l[0])*.9),z=new ei,Q=Qe([u(U(D+1,D+1.2,.3,36),"#c9b18a",0,.1,0),...[...Array(16)].map((ue,hn)=>u(R(D*.36,.12,.5,.02),hn%2?"#23262b":"#ffd23f",Math.cos(hn*Math.PI/8)*(D+.7),.3,Math.sin(hn*Math.PI/8)*(D+.7),0,q-hn*Math.PI/8))]);z.add(Q);let ct=In(l[0]);z.add(ct),ct.position.y=.2,ct.scale.setScalar(Hd(l[0])),z.position.set(m[1],0,m[2]),z.updateMatrixWorld(!0);let _t=new Ai().setFromObject(ct).max.y+.3,Ot=[],wt=new _i(a(0,-1,0),0);ct.traverse(ue=>{ue.isMesh&&(ue.material=ue.material.clone(),ue.material.clippingPlanes=[wt],ue.material.clipShadows=!0,ue.material.side=$n,Ot.push(ue.material))});let It=ct.clone();It.traverse(ue=>{ue.isMesh&&(ue.material=Z0,ue.castShadow=ue.receiveShadow=!1)}),z.add(It);let kt=[];for(let ue of[-1,1])for(let hn of[-1,1])kt.push(u(U(.16,.16,_t,8),"#e0a868",ue*D*.8,_t/2,hn*D*.8));for(let ue=2.4;ue<_t;ue+=2.8)for(let hn of[-1,1])kt.push(u(R(D*1.7,.16,.5,.03),"#efcb95",0,ue,hn*D*.8),u(R(.5,.16,D*1.7,.03),"#efcb95",hn*D*.8,ue,0));let ae=Qe(kt);z.add(ae),_.add(z);let Qt=ue=>ue>=T-1?_t:_t*ue/(T-1)*(ue?1:0),Le={g:z,t:[l[0],m[1],m[2],0],own:Ot,k:1,w:0,pop:0,site:f,cut:wt,up:S>=T-1?_t:Qt(S),to:Qt(S),lv:1,h:_t};return Le.fit=()=>{wt.constant=Le.up;let ue=Le.up>=_t-.01;It.visible=!ue,ae.visible=Le.up>.05&&!ue,Q.visible=!0},Le.fit(),ct.wake&&(z.wake=(ue,hn)=>ct.wake($0(Le)?ue:0,hn)),Le},Au=function(){let l=Pn[O],f=l.b.findIndex((It,kt)=>!zl(O,kt));if(f<0)return null;let m=l.b[f],S=eo(O)[f],T=j0(f),D=S>=m[3].length?m[4]:void 0,z=D===void 0?m[3][S]:void 0,Q=It=>Vi(It),ct=D===void 0?j.filter(It=>It.load===z):j.filter(It=>It.load!==void 0||It.site!==void 0&&It.site!==f&&zl(O,It.site)).sort((It,kt)=>(Q(kt)?1:0)-(Q(It)?1:0)||Math.hypot(kt.t[1]-T.t[1],kt.t[2]-T.t[2])-Math.hypot(It.t[1]-T.t[1],It.t[2]-T.t[2])),_t=It=>({stage:"lay",from:It,kind:m[0],site:f,who:D,load:z,t:0,lv:1});!Re.some(It=>It.route.length)&&At.length&&nu();let Ot=lt==="ride"?[Xe]:Re.filter(It=>It.route.length);if(!Ot.length)return _t(ct[0]);let wt=null;for(let It of ct){if(!Q(It)){wt||=It;continue}if(!Q(T)){wt=T;break}let kt=Su(It),ae=Hr(kt),Qt=Hr(Su(T)),Le=hn=>hn<1e8;if(!kt.some(hn=>Le(Math.min(Qt[hn*2],Qt[hn*2+1])))){wt=T;continue}let ue=Ot.find(hn=>Le(ae[Fl(hn)]??1e9));if(ue||(ue=Ot.find(hn=>{let Er=Fl(hn);return Er>=0&&Le(ae[Er^1])}),ue&&lt!=="ride"&&(is(ue),ue.cool=3)),!ue){wt||=It;continue}return{stage:"fetch",from:It,kind:m[0],site:f,who:D,load:z,t:0,lv:1}}return _t(wt||ct[0])},tg=function(l,f){let m=eo(O),S=Pn[O].b[l.site];m[l.site]++;let T=m[l.site],D=kl(S);f.to=T>=D-1?f.h:f.h*T/(D-1),lt==="ride"&&(Eu=!0);for(let z=0;z<22;z++){let Q=z*.9;ki(f.t[1]+Math.cos(Q)*4,1+c()*3,f.t[2]+Math.sin(Q)*4,Math.cos(Q)*3,3+c()*4,Math.sin(Q)*3,z%3?"#e9d6b0":"#ffd23f",1,.9,8)}d("clunk"),d("prize",1),T>=D?(d("hooray"),Tl(an.set(f.t[1],3,f.t[2])),f.poke=5,w(`The ${rs(S[0])} is finished!`,1,4)):w(T>=D-1?"It is built! Now it needs somebody to live there.":`The ${rs(S[0])} is growing!`,1,3),io(),Li(T>=D?4:2.4),Yt(),Hl(O)&&(no=3.4)},Gl=function(l){if(!(O<0)){for(let f of j)f.site!==void 0&&f.up<f.to-.001&&(f.up=Math.min(f.to,f.up+l*Math.max(2,(f.to-f.up)*1.4)),f.fit(),On=2,c()<l*9&&ki(f.t[1]+(c()-.5)*6,f.up,f.t[2]+(c()-.5)*6,(c()-.5)*3,2,(c()-.5)*3,"#e9d6b0",.9,.7,3));no>0&&(no-=l)<=0&&eg()}},eg=function(){lt==="ride"&&Wl();let l=[!0,!Tu,Eu],f=l.filter(Boolean).length,m=O,S=m===Pn.length-1;jn.stars[m]=Math.max(jn.stars[m]||0,f);let T=jn.open===m&&!S;if(T&&(jn.open=m+1),d("prize",2),d("hooray"),Yt(),r("won").hidden=!1,r("wh").textContent=`${Pn[m].name} is complete!`,r("ws").innerHTML=["Everything is built","You set all the arrows","You drove a delivery"].map((D,z)=>`<li class="${l[z]?"yes":""}">${Gd}<span>${D}</span></li>`).join(""),r("wn").hidden=S,r("wn").innerHTML=S?"":`<span>${T?"New rug":"Next rug"}: ${Pn[m+1].name}</span>`,!S){let D=document.createElement("canvas");D.width=150,D.height=76,zu(D,Pn[m+1].l),r("wn").prepend(D)}y(S?"You built the whole world!":T?"Level complete! A new rug is open!":"Level complete!");for(let D=0;D<3;D++)Tl(an.set(An*(.25+D*.25),3,Rn/2))},io=function(){let l=r("goals");if(l.hidden=O<0,O<0)return;let f=Pn[O].b.findIndex((m,S)=>!zl(O,S));l.innerHTML="",Pn[O].b.forEach((m,S)=>{let T=document.createElement("div"),D=eo(O)[S],z=kl(m);T.className=D>=z?"ok":S===f?"on":"",T.innerHTML=`<img alt="${rs(m[0])}" src="${Ys(m[0])}"><i>${[...Array(z)].map((Q,ct)=>`<b class="${ct<D?"y":""}"></b>`).join("")}</i>`,l.append(T)})},so=function(l,f){Yt();let m=Pn[l];O=l,jn.at=l,Eu=!1,Tu=!1,no=0,f&&(jn.rugs[l]=null,jn.got[l]=m.b.map(()=>0));let S=jn.rugs[l]||{lines:m.t(),toys:[],over:[],pts:[],water:(m.w||[]).map(T=>({p:pe(T,!1)})),land:m.l};r("list").hidden=r("levels").hidden=r("pickp").hidden=!0,Ru(),io(),Yr(S,zt),Ss("draw"),Mr=1.6,w(m.name+"!",1,3),Hl(l)&&(Mr=1e9,jn.stars[l]||(no=1.2)),Yt()},Ru=function(){let l=O>=0;r("top").classList.toggle("lv",l),r("rugb").hidden=l,r("lands").lastChild.textContent=l?"Levels":"Railways"},Cu=function(){let l=r("levels");l.hidden=!1,r("lrow").innerHTML="",Pn.forEach((f,m)=>{let S=document.createElement("button"),T=document.createElement("canvas"),D=document.createElement("span"),z=document.createElement("i"),Q=new Image,ct=m>jn.open;T.width=150,T.height=76,zu(T,f.l),Q.alt="",Q.src=Ys(f.b[[0,0,0,2,0,1,1,0,0,3,3][m]][0]),D.textContent=m+1+". "+f.name,z.innerHTML=ct?'<svg viewBox="0 0 24 24"><path d="M6 10V7a6 6 0 0 1 12 0v3h2v12H4V10zm3 0h6V7a3 3 0 0 0-6 0z"/></svg>':[1,2,3].map(_t=>`<u class="${(jn.stars[m]||0)>=_t?"y":""}">${Gd}</u>`).join(""),S.append(T,Q,D,z),S.className=(ct?"shut":"")+(m===jn.open?" on":""),S.setAttribute("aria-label",`Level ${m+1}, ${f.name}${ct?", not open yet":`, ${jn.stars[m]||0} of 3 stars`}`),S.onclick=()=>{if(d("knock"),ct){y("Finish the level before this one first!"),S.classList.remove("no"),S.offsetWidth,S.classList.add("no");return}if(Hl(m)){ig(m);return}so(m)},r("lrow").append(S)})},ig=function(l){let f=r("again");f.hidden=!1,r("ah").textContent=Pn[l].name,r("avisit").onclick=()=>{d("knock"),f.hidden=!0,so(l)},r("anew").onclick=()=>{d("knock"),f.hidden=!0,so(l,1)},r("ano").onclick=()=>{d("knock"),f.hidden=!0}},ro=function(){Yt(),r("pickp").hidden=!1,r("pl").innerHTML=`<div><img alt="" src="${Ys("castle")}"><img alt="" src="${Ys("eng"+(t.kinds?.[Math.max(0,fe.indexOf(t.color))]??0))}"></div><b>Levels</b><small>Level ${Math.min(jn.open+1,Pn.length)}: ${Pn[Math.min(jn.open,Pn.length-1)].name}</small>`;let l=document.createElement("canvas");l.width=208,l.height=136,np(l,Kt.slots[Kt.at]||Gu[1]),r("pf").innerHTML="<b>Build anything</b><small>Your own railways</small>",r("pf").prepend(l)},Vl=function(){ci||lt!=="ride"||(ci={t:0},Xe.sp=0,cn=null,Yn=null,d("knock"))},jr=function(){let l=r("go");l.className="rb"+(Mi?" stop":""),l.innerHTML=Mi?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'},Du=function(){let l=r("fork");if(!cn){if(!l.hidden){l.hidden=!0,l.k="";for(let T in mr)mr[T].visible=!1}return}let f=cn.n.i+"/"+cn.l,m=Xd(cn.w),S=Yd();if(l.k!==f){l.k=f,l.hidden=!1;for(let T of["L","M","R"]){let D=m.indexOf(T);if(r(T).hidden=D<0,mr[T].visible=D>=0,D<0)continue;let z=cn.n.arcs[cn.l+"-"+cn.w[D].b].p,Q=z.at(-1),ct=z.at(-3);mr[T].position.set(Q.x,Q.y+1.5,Q.z),mr[T].rotation.y=Math.atan2(Q.x-ct.x,Q.z-ct.z)}}m.forEach((T,D)=>{r(T).className=(Yn===null?"":Yn===D?"on":"off")+(S===D?" way":""),mr[T].scale.setScalar(Yn===null?1+(p?0:Math.sin(Ct*6)*.12):Yn===D?1.35:.55)})},Zd=function(l){Ct+=l;let f=Xe;f.wait>0&&(f.wait-=l),hu(l);for(let m of Re)m!==Xe&&uu(m,l);if(ci)ci.t+=l,ys(f,0,ci),ci.t>1.3&&(is(f),ci=null,d("clunk"),Mi=1,jr(),Yn=null,cn=null);else{let m=Ad(f);m&&(m.wt=(m.wt||0)+l)>2.2&&(m.wt=0,Cd(m,!1),d("clunk"));let S=Mi&&!(f.wait>0)&&!m?Kr>0?17:f.slow>0?5:9.5:0;f.slow>0&&(f.slow-=l),m&&$a("redride","Red light! Wait for green."),Kr>0&&(Kr-=l);let T=au(f),D=f.route.at(-1),z=D.len-f.s;if(T){let Q=Wd(T.n,T.l);if(Q.length?Q.length>1&&(z<40&&!cn&&(cn={...T,w:Q,t:0},Yn=null),Yn===null&&z<26&&(S=Math.min(S,Math.max(0,(z-1)*.6)))):S=Math.min(S,Math.max(0,(z-.8)*.7)),!Q.length&&Mi&&z<1.6)return Vl(),Jd(l)}if(cn&&(cn.t+=l),S>0&&(S*=1-at(f.H.y,-.3,.3)*.9),f.sp+=at(S-f.sp,-l*(S<f.sp?12:0),l*5),f.sp<.02&&!S&&(f.sp=0),cn&&Yn===null&&f.sp<.8&&Iu!==cn.n.i&&(Iu=cn.n.i,y("Which way?")),cn||(Iu=-1),f.s+=f.sp*l,f.s>=D.len)if(T){let Q=Wd(T.n,T.l),ct=Q.length?Q.length===1?Q[0].b:Yn===null?null:Q[Yn].b:null;ct===null?f.s=D.len-.01:(f.s-=D.len,f.route.push(ru(T.n,T.l,ct)),cn=null)}else{let Q=Se[D.node].legs[D.to];f.s-=D.len,wd(f,At[Q.e],Q.k),Yn=null,cn=null}ys(f,f.sp*l),du(f)}Jd(l)},Jd=function(l){let f=Xe,m=f.q[0][0].position;if(f.sp>.6&&(Pu+=l*f.sp,Pu>3.2&&(Pu=0,bd(f,++Vd),Vd%2&&Ll(1))),ci||bt.forEach(S=>{S.got||(S.x-m.x)**2+(S.z-m.z)**2>7||Math.abs(S.y-m.y-2.4)>2.5||(S.got=1,ao++,d("strike",1047,.035,.7,0,"bell"),ki(S.x,S.y,S.z,0,6,0,"#ffd23f",.6,.9,0),qd(),ao===bt.length?(w("You got every star!","big",6),y("You got every star!"),d("hooray"),Tl(m)):bt.some(T=>T.g===S.g&&!T.got)||(oo=1.6))}),oo>0&&!ci&&(oo-=l)<=0){oo=0;let S=bt.find(D=>!D.got),T=S&&vt.find(D=>D.g===S.g);T&&!bt.some(D=>!D.got&&D.g===f.route.find(z=>z.e)?.e.g)&&(jd(T),w("Next track!",1),Ll(8))}Bl(l),Nu(l),Gl(l),Du()},Nu=function(l){gr.offset.x-=p?0:l*.12;for(let f of j)if(f.g.wake){f.poke>0&&(f.poke-=l);let m=f.poke>0||Re.concat(Xe&&!Re.includes(Xe)?[Xe]:[]).some(S=>S.route.length&&S.q.some(([T])=>T.visible&&(T.position.x-f.t[1])**2+(T.position.z-f.t[2])**2<290));m&&!f.near&&f.g.bell&&lt==="ride"&&d("strike",690,.07,1.5),f.near=m,f.w=Et(f.w,m?1:0,1-Math.exp(-l*(f.g.bell?3:1.2))),f.g.wake(f.w,Ct)}kd(),li>0&&(li-=l)<=0&&(r("say").hidden=!0)},$d=function(l){let f=Xe.H,m=Xe.q[0][0].position,S=an.copy(f).setY(0).normalize(),T=innerHeight>innerWidth,D=T?66:52,z=2.6;if(Si===1)Kn.set(m.x+S.x*1.9,m.y+3.4,m.z+S.z*1.9),Ge.set(m.x+S.x*20,m.y+2+f.y*20,m.z+S.z*20),D=T?78:66,z=11;else{let ct=(Si===2?24:cn&&Yn===null?17:14.5)+(T?5:0),_t=(Si===2?40:cn?12.5:7.6)+(T?3:0);Kn.set(m.x-S.x*ct,m.y+_t,m.z-S.z*ct),Ge.set(m.x+S.x*9,m.y+1.2,m.z+S.z*9)}let Q=Sr?1:1-Math.exp(-l*z);Gs.lerp(Kn,Q),Vs.lerp(Ge,Sr?1:1-Math.exp(-l*(Si===1?9:4))),Lu=Sr?D:Et(Lu,D,Q),Sr=!1,E.position.copy(Gs),E.lookAt(Vs),E.fov=Lu,E.updateProjectionMatrix(),xd(52,m.x+S.x*16,m.z+S.z*16);for(let ct of j){let _t=ct.t[1],Ot=ct.t[2],wt=m.x-Gs.x,It=m.z-Gs.z,kt=wt*wt+It*It||1,ae=at(((_t-Gs.x)*wt+(Ot-Gs.z)*It)/kt,0,1),Qt=Math.hypot(Gs.x+wt*ae-_t,Gs.z+It*ae-Ot),Le=(Vn[ct.t[0]]||3)*.95,ue=Si!==1&&Si!==2?Qt<Le&&(ae<.86||ct.t[0]==="tunnel"):ct.t[0]==="tunnel"&&Si===2&&Qt<Le;ct.k=Et(ct.k,ue?.2:1,1-Math.exp(-l*7)),Kd(ct)}},jd=function(l){ci=null,cn=null,Yn=null,Du(),lu(Xe,l,Math.round(l.p.length*.35),1,0),Sr=!0,d("clunk")},Qd=function(){if(!vt[0]){w("Draw some track first!",1);return}Li(3),qs=Re.length?null:Sd([Math.max(0,fe.indexOf(t.color)),0,0,0,[0,1]]),Si=0,Xe=qs||Re[qn]||Re[0],Xe.wait=0,Xe.cool=0,lt="ride",r("tip").hidden=!0,r("edit").hidden=!0,r("side").hidden=!0,r("ride").hidden=!1,r("goals").hidden=!0,iu(),ao=0,Si=0,oo=0,bt.forEach(l=>l.got=0),Mi=1,jr(),qd(),gt&&(gt.visible=!0),j.forEach(l=>{l.pop=0,l.g.scale.setScalar(1)}),r("view").textContent=tp[0],qs||!Xe.route.length?jd(vt[0]):(ci=null,cn=null,Yn=null,Sr=!0,d("clunk"),ys(Xe))},Wl=function(){ci&&(is(Xe),ci=null),lt="edit",cn=null,Du(),Li(5),qs&&(cu(qs),qs=null),Xe=null,r("tip").hidden=!1,r("edit").hidden=!1,r("side").hidden=!1,r("ride").hidden=!0,r("say").hidden=!0,io(),Re.forEach(l=>{l.wait=0,l.held=0,ys(l)}),gt&&(gt.visible=!1),j.forEach(l=>{l.k=1,Kd(l),l.w=0,l.near=0,l.poke=0,l.g.wake?.(0,0)}),wl.forEach(l=>l.l=0),co(0),_r(),Xn(),Yt()},co=function(l){wn.setFromAxisAngle(gi,p?.6:Ct*2.2),gt&&(bt.forEach((f,m)=>{mn.compose(an.set(f.x,f.y,f.z),wn,Kn.setScalar(f.got?0:.8)),gt.setMatrixAt(m,mn)}),gt.instanceMatrix.needsUpdate=!0),wl.forEach((f,m)=>{f.l>0&&(f.l-=l,f.vy-=f.g*l,f.x+=f.vx*l,f.y+=f.vy*l,f.z+=f.vz*l);let S=f.l>0?f.s*(f.g<0?1.6-f.l/f.m*.8:Math.min(1,f.l*2.5)):0;mn.compose(an.set(f.x,f.y,f.z),wn,Kn.setScalar(S)),pr.setMatrixAt(m,mn)}),pr.instanceMatrix.needsUpdate=!0},sg=function(){let f=new di(150,150,{samples:4});f.texture.colorSpace=Qn;let m=new tr,S=new ti(30,1,1,300);m.environment=_.environment,m.environmentIntensity=.8;let T=new Na("#fff",2.6);T.position.set(-4,9,8),m.add(T);let D=new Uint8Array(22500*4),z=document.createElement("canvas");z.width=z.height=150;let Q=z.getContext("2d"),ct=Q.createImageData(150,150);return C.setClearColor("#000",0),_t=>{if(Uu[_t])return Uu[_t];let Ot=_t==="line"?Qe([0,1,2].flatMap(Qt=>[u(R(2.6,.5,1.5,.1),"#efcb95",Math.sin(Qt*.5)*1.2,.3,Qt*1.7,0,Qt*.25),u(R(.35,.1,1.5,.02),"#6e4620",Math.sin(Qt*.5)*1.2-.7,.58,Qt*1.7,0,Qt*.25),u(R(.35,.1,1.5,.02),"#6e4620",Math.sin(Qt*.5)*1.2+.7,.58,Qt*1.7,0,Qt*.25)]),[u(U(.3,.3,3,12),"#ffd23f",1.6,2.4,1.6,.5,0,-.5),u(new Ri(.3,.6,12),"#c98d5c",.8,1.05,.95,2.6,0,-.5)]):In(_t);Ot.visible=!0,Ot.wake?.(0,0),Ot.rotation.y=-.45,m.add(Ot),Ot.updateMatrixWorld(!0);let wt=new Ai().setFromObject(Ot),It=wt.getCenter(a()),kt=wt.getSize(a()).length();S.position.set(It.x,It.y+kt*.5,It.z+kt*1.4),S.lookAt(It),C.setRenderTarget(f),C.clear(),C.render(m,S),C.readRenderTargetPixels(f,0,0,150,150,D),C.setRenderTarget(null);for(let Qt=0;Qt<150;Qt++)ct.data.set(D.subarray((149-Qt)*150*4,(150-Qt)*150*4),Qt*150*4);for(let Qt=0;Qt<ct.data.length;Qt+=4){let Le=ct.data[Qt+3]/255;if(Le>0)for(let ue=0;ue<3;ue++){let hn=Math.min(1,ct.data[Qt+ue]/255/Le);ct.data[Qt+ue]=255*hn}}Q.putImageData(ct,0,0),Ot.removeFromParent(),/^(eng|wag)/.test(_t)||xr(Ot);let ae=document.createElement("canvas");return ae.width=ae.height=150,ae.getContext("2d").drawImage(z,0,0),ep[_t]=ae,On=3,Uu[_t]=ae.toDataURL()}},Ss=function(l){dt=l;for(let m of["draw","river","trains","toys","rub"])r(m).classList.toggle("on",m===l);let f=l==="toys"?de:l==="trains"?Gn:null;r("tray").hidden=!f,f&&(f[Gt]||(Gt=Object.keys(f)[0],Mt=0,Ft=f[Gt][0]),Ou()),r("tip").textContent=Bu[l],r("tip").classList.remove("gone"),Fu=5,rg(l),lt==="edit"&&(_r(),Xn())},Ou=function(){let l=dt==="trains"?Gn:de,f=l[Gt],m=Math.ceil(f.length/8);Mt=Mt%m,r("tabs").innerHTML="";let S=(T,D,z,Q)=>{let ct=document.createElement("button");return ct.textContent=T,ct.className=(D?"on":"")+(Q||""),ct.onclick=()=>{d("knock"),z(),Ou()},r("tabs").append(ct),ct};for(let T in l)S(T,T===Gt,()=>{Gt=T,Mt=0,Ft=l[T][0]});if(m>1){let T=S("More",0,()=>{Mt=(Mt+1)%m,Ft=f[Mt*8]}," more");T.id="more",T.setAttribute("aria-label","More, page "+(Mt+1)+" of "+m),T.insertAdjacentHTML("beforeend"," <i>"+(Mt+1)+"/"+m+"</i>")}r("tray").dataset.n=Object.keys(l).length,r("picks").innerHTML="";for(let T of f.slice(Mt*8,Mt*8+8)){let D=document.createElement("button");D.className=T===Ft?"on":"",D.dataset.toy=T,D.setAttribute("aria-label",$e[T]),D.innerHTML='<img alt="" src="'+Ys(T)+'"><span></span>',D.lastChild.textContent=$e[T],D.onclick=()=>{Ft=T,d("knock"),T.startsWith("critter")&&d("cry",+T.slice(7)),Ou()},r("picks").append(D)}dt==="trains"&&(r("tip").textContent=Gt==="Cars"?"Tap a train to add a car":Gt==="Paint"?"Tap a train to paint it":Bu.trains)},Xl=function(){r("roll").hidden=!Re.length,r("roll").innerHTML=Hi?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go',r("roll").className="tb"+(Hi?"":" go")},sp=function(){let l=r("list");l.hidden=!1;let f=(S,T,D)=>{r(S).innerHTML="",T.forEach((z,Q)=>{let ct=document.createElement("button"),_t=document.createElement("canvas");_t.width=208,_t.height=136,np(_t,z);let Ot=document.createElement("span");Ot.textContent=S==="mine"?z?"Railway "+(Q+1):"Empty":z.name,ct.append(_t,Ot),S==="mine"&&Q===zt&&(ct.className="on"),ct.onclick=()=>{d("knock"),l.hidden=!0,D(z,Q)},r(S).append(ct)})};f("mine",Kt.slots,(S,T)=>{Yt(),Yr(Kt.slots[T],T),Yt()});let m=S=>{Yt();let T=Kt.slots.findIndex(z=>!z);if(T<0){w("All your places are full. Start fresh in one first.",1);return}let D=be(S);delete D.name,Yr(D,T),G.toys.forEach(z=>{$r(z),_n(z)}),bn(),Yt()};f("ready",Gu,m),f("olds",Vu,m),r("oldh").hidden=!Vu.length,ku=0,r("fresh").textContent="Start fresh"},ag=function(){let l=r("rugs");l.hidden=!1,r("rugrow").innerHTML="";for(let f of[-1,...Qi.keys()]){let m=document.createElement("button"),S=document.createElement("canvas"),T=document.createElement("span");S.width=150,S.height=76,zu(S,f),T.textContent=f<0?"Rug":Qi[f][0],m.append(S,T),(G.land??-1)===f&&(m.className="on"),m.onclick=()=>{d("knock"),l.hidden=!0,(G.land??-1)!==f&&(Dn(),f<0?delete G.land:G.land=f,$t(G.big,G.land),Yt(),Xn(),On=3,y(T.textContent))},r("rugrow").append(m)}r("wide").textContent=G.big?"Smaller rug":"Bigger rug",r("black").textContent=G.dark?"Wooden track":"Black track"},ap=function(l){if(g)return;Hu=requestAnimationFrame(ap);let f=ql?(l-ql)/1e3:.016,m=Math.min(.05,f);if(ql=l,lt==="ride"){f<.5&&(ho=Et(ho,1/Math.max(f,.001),.04),ho<27?(ws+=f,ws>2.5&&Qr<4&&!h.has("hold")&&(ws=0,rp())):ws=0);let z=+h.get("sp")||1;for(let Q=0;Q<z&&lt==="ride";Q++)Zd(m);lt==="ride"&&($d(m*Math.min(z,3)),co(m),C.render(_,E));return}if(["list","rugs","levels","pickp","won"].some(z=>!r(z).hidden))return;Fu>0&&(Fu-=f)<=0&&r("tip").classList.add("gone"),Zs+=f;let S=Hi&&Re.some(z=>z.route.length),T=S||j.some(z=>z.g.busy&&!p)||wl.some(z=>z.l>0)||ne||j.some(z=>z.poke>0||z.w>.01);if(T&&Zs<.03)return;let D=Math.min(.05,Zs);if(T&&Zs>.055&&Zs<.5&&!h.has("hold")?(ws+=Zs,ws>4&&Qr<4&&(ws=0,rp())):T&&(ws=Math.max(0,ws-Zs)),Zs=0,T){let z=+h.get("sp")||1;for(let Q=0;Q<z;Q++){if(Ct+=D,S){hu(D);for(let ct of Re)uu(ct,D)}Bl(D),Nu(D),Gl(D)}co(D),On=Math.max(On,1)}else Bl(D),Gl(D),li>0&&(li-=D)<=0&&(r("say").hidden=!0);for(let z of j)z.pop>0&&(z.pop=Math.max(0,z.pop-D*2.6),z.g.scale.setScalar(p?1:1+Math.sin(z.pop*9)*.22*z.pop),On=2);On>0&&(On--,C.render(_,E))},w=(l,f="",m=2.6)=>{f===1&&(f="",y(l.replace(/([^!])$/,"$1.").replace("6","six")));let S=r("say");S.textContent=l,S.className=f,S.hidden=!1,li=m},O=-1,G={lines:[],toys:[],over:[],water:[],trains:[],pts:[]},st=[],Y=[],Mt=0,zt=0,Nt=null,j=[],bt=[],vt=[],gt=null,lt="edit",dt="draw",Ft="tunnel",Gt="Railway",Ct=0,Xt=()=>({lines:[],toys:[],over:[],water:[],trains:[],pts:[]}),ce=l=>!l||!(l.lines.length||l.toys.length||l.water?.length),be=l=>JSON.parse(JSON.stringify(l)),Kt={slots:Array(12).fill(null),at:0,moved:[]};{let l=d("load");l&&Array.isArray(l.slots)&&(Kt.slots=Kt.slots.map((f,m)=>l.slots[m]&&Array.isArray(l.slots[m].lines)?l.slots[m]:null),Kt.at=at(l.at|0,0,11),Array.isArray(l.moved)&&(Kt.moved=l.moved),l.lev&&(Kt.lev=l.lev))}let Yt=()=>{ns(),O>=0?Kt.lev.rugs[O]=be(G):(Kt.slots[zt]=ce(G)?null:be(G),Kt.at=zt),d("save",be(Kt))},Ee=oi("#3d434a",.5),Ln=oi("#aab3bb",.4),Fn=oi("#f1e2bf",.9),gr=N(256,256,(l,f,m)=>{l.fillStyle="#46a6d3",l.fillRect(0,0,f,m),l.lineCap="round";for(let S=0;S<13;S++){l.strokeStyle=S%3?"#6fc0e2":"#a9def2",l.lineWidth=5;let T=S*83%230,D=12+S*19;l.beginPath(),l.moveTo(T,D),l.quadraticCurveTo(T+14,D+9,T+28,D),l.quadraticCurveTo(T+42,D-9,T+56,D),l.stroke()}},[1,1]),Xr=new Sn({map:gr,roughness:.25,side:$n}),Ya=(l,f,m=.8)=>Y.some(S=>S.p.some(T=>(T.x-l)**2+(T.z-f)**2<(S.w/2+m)**2)),jh=(l,f,m,S)=>new Go(S,26).rotateX(-q).translate(l,f,m),Al=oi("#d9432f",.4),Rl=new Sn({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.5,roughness:.35}),xr=l=>{l&&(l.removeFromParent(),l.traverse(f=>{f.isMesh&&f.geometry.dispose()}))},jt=l=>{let f=0;return l.map((m,S)=>{let T=l[Math.max(0,S-1)],D=l[Math.min(l.length-1,S+1)],z=D.clone().sub(T).setY(0).normalize();return S&&(f+=m.distanceTo(l[S-1])),{p:m,t:z,s:a(z.z,0,-z.x),d:f}})},en=l=>l.e?l.e.p:l.n.arcs[l.w].p,En=()=>{j.forEach(l=>{xr(l.g),l.own.forEach(f=>f.dispose())}),j=[]},zi=new Set,Dn=()=>{ns(),st.push(be(G)),st.length>50&&st.shift(),r("undo").classList.remove("dim")},Cl=0,ts=1,zs=0,Hs=0,Pl=!1,On=3,Gs=a(),Vs=a(),Zr={D:100,o:[0,0],d:[0,1,0]},_d=new rl,E0=new _i(gi,-.3),Jr=(l,f)=>(_d.setFromCamera(new Ht(l/innerWidth*2-1,1-f/innerHeight*2),E),_d.ray.intersectPlane(E0,a())),Ja=l=>dt==="river"&&Cn!==0?[at(l.x,-3,An+3),at(l.z,-3,Rn+3)]:[at(l.x,3,An-3),at(l.z,3,Rn-3)],es=new Map,Cn=null,dn=null,vs=null,Ws=!1,Xs=r("over"),Ze=Xs.getContext("2d"),vr=()=>{let l=_s(An/2,0,Rn/2),f=_s(An/2+1,0,Rn/2);return Math.hypot(l[0]-f[0],l[1]-f[1])},Il=()=>Math.max(4.2,24/vr()),eu=(l,f,m)=>{let S=null;return j.forEach((T,D)=>{if(T.lv&&!m)return;let z=Vn[T.t[0]]||3.6,Q=Math.hypot(T.t[1]-l,T.t[2]-f);Q<z&&(!S||Q/z<S.d)&&(S={i:D,o:T,d:Q/z})}),S},L0=6,D0=12,N0=8,Re=[],Hi=!0,qn=0,Xe=null,yd=0,Ii=l=>l[5]??t.kinds?.[l[0]]??0,yr=(l,f=2)=>t.horn?d("horn",Ii(l.t),l.t[0]):d("toot",f),bd=(l,f)=>{let m=b[Ii(l.t)][4];d(m==="steam"||!t[m]?"chuff":m,f)},Md=(l,f,m)=>{let S=0;return[[ye(l,m),2.25],[Be(l,m),1.3],...f.map(T=>[Ye(T,l),1.7])].map((T,D,z)=>(S+=D?z[D-1][1]+T[1]+.35:T[1],T.push(S),T[0].visible=!1,_.add(T[0]),T))},Sd=l=>{let f=Md(l[0],l[4],Ii(l));return{t:l,q:f,TL:f.at(-1)[2]+f.at(-1)[1],route:[],s:0,sp:0,H:a(1,0,0),wait:0,cool:1,held:0,far:0,beat:0,stop:null}},su=(l,f)=>({p:f?[...l.p].reverse():l.p,len:l.len,n:l.n,e:l,dir:f}),ru=(l,f,m)=>{let S=l.arcs[f+"-"+m];return{p:S.p,len:S.len,n:S.n,node:l.i,from:f,to:m}},wd=(l,f,m)=>{l.route.push(su(f,m));let S=0,T=l.route.length-1;for(;T>0&&S<l.TL+12;)S+=l.route[--T].len;T>0&&l.route.splice(0,T)},au=l=>{let f=l.route.at(-1);if(!f?.e)return null;let[m,S]=f.e.ends[f.dir?0:1];return{n:Se[m],l:S}},Ed=(l,f,m)=>{let S=l.route.length-1,T=!0;for(;f<0&&S>0;)S--,f+=l.route[S].len;f<-.8&&(T=!1);let D=l.route[S],z=at(f/D.len,0,1)*D.n,Q=Math.min(D.n-1,Math.floor(z));return m.lerpVectors(D.p[Q],D.p[Q+1],z-Q),T},ou=(l,f)=>{let m=null;for(let S of At)for(let T=0;T<S.p.length;T++){let D=S.p[T],z=(D.x-l)**2+(D.z-f)**2;(!m||z<m.d)&&(m={e:S,i:T,d:z})}return m&&(m.d=Math.sqrt(m.d)),m},F0=l=>+Math.atan2(l.H.z,l.H.x).toFixed(2),ns=()=>Re.forEach(l=>{if(!l.route.length)return;let f=l.q[0][0].position;l.t[1]=+f.x.toFixed(1),l.t[2]=+f.z.toFixed(1),l.t[3]=F0(l)}),cu=l=>{l.q.forEach(f=>f[0].removeFromParent()),l.pal?.removeFromParent()},Ll=l=>Xe&&Gi(Xe,l),Gi=(l,f)=>{let m=l.q[0][0],S=b[Ii(l.t)];if(f<3&&!S[1]||(m.updateMatrixWorld(),f<3&&S[1]===1&&c()<.5))return;let T=S[1]===1;for(let D=0;D<f;D++)an.set(0,S[3]||3.4,S[2]).applyMatrix4(m.matrixWorld),ki(an.x,an.y,an.z,(c()-.5)*1.2,2.6+c()*1.6,(c()-.5)*1.2,T?"#c9cdd2":"#ffffff",1.2,(T?.32:.5)+c()*.4,-.5)},Ad=l=>{let f=l.q[0][0].position;for(let m of j)if(m.red){let S=m.t[1]-f.x,T=m.t[2]-f.z,D=Math.hypot(S,T),z=S*l.H.x+T*l.H.z;if(D<9&&z>2.2&&Math.abs(S*l.H.z-T*l.H.x)<6)return m}return null},fu=l=>{let f=l.pal;l.q.forEach(m=>m[0].removeFromParent()),l.q=Md(l.t[0],l.t[4],Ii(l.t)),l.k=l.t[0]+"/"+Ii(l.t)+"/"+l.t[4].join(),l.TL=l.q.at(-1)[2]+l.q.at(-1)[1],l.pal=f,l.route.length&&ys(l),On=3},Dl=(l,f=1e9)=>Re.filter(m=>m.route.length).map(m=>({r:m,d:Math.min(...m.q.filter(([S])=>S.visible).map(([S])=>Math.hypot(S.position.x-l.t[1],S.position.z-l.t[2])))})).filter(m=>m.d<f).sort((m,S)=>m.d-S.d)[0]?.r,O0={stop(l,f){l.wait=Math.max(l.wait,1.9),d("brakes");for(let m of f.g.board?.()||[]){an.copy(m).applyMatrix4(f.g.matrixWorld);for(let S=0;S<4;S++)ki(an.x,an.y+2,an.z,(c()-.5)*4,3+c()*3,(c()-.5)*4,"#ffd23f",.5,.6,9)}f.pop=.6},tank(l,f){l.wait=Math.max(l.wait,2.4),d("brakes"),l.after=()=>{l.boost=9,Gi(l,8)};for(let m=0;m<14;m++)ki(f.t[1]+(c()-.5)*2,5,f.t[2]+(c()-.5)*2,(c()-.5)*4,1+c()*2,(c()-.5)*4,"#6fc0e2",.7,1.1,9);$a("tank","Time for a drink of water!")},crane(l,f){if(O>=0||l===qs)return;let m=l.t[4];m.length&&(l.wait=Math.max(l.wait,2.6),d("brakes"),l.after=()=>{let S=[1,2,4,6,7,8,10,12],T=m.length-1;l.t[4]=[...m.slice(0,T),S[(S.indexOf(m[T])+1)%S.length]],fu(l),d("clunk");let D=l.q.at(-1)[0].position;for(let z=0;z<8;z++)ki(D.x,D.y+3,D.z,(c()-.5)*6,3+c()*4,(c()-.5)*6,"#ffd23f",.6,.7,10);lt==="edit"&&Yt()},$a("crane","The crane has a new load for you!"))},rainbow(l){l!==qs&&(l.t[5]=Ii(l.t),l.t[0]=(l.t[0]+1)%7,fu(l),_u(l),d("strike",880,.03,.8),$a("rainbow","A fresh coat of paint!"),lt==="edit"&&Yt())},fast(l){l.boost=6,l.slow=0,Gi(l,5),lt==="ride"&&(Kr=3.5)},slow(l){l.slow=5,l.boost=0,lt==="ride"&&(Kr=0)}},B0={stop:3,crane:3,rainbow:3,tank:7,fast:6,slow:6},Rd={},$a=(l,f)=>{Rd[l]||(Rd[l]=1,w(f,1))},Cd=(l,f)=>{l.red=f,l.g.red(f);let m=l.t[1]+","+l.t[2];f?zi.add(m):zi.delete(m)},Pd=()=>Math.max(3.4,24/vr()),pu=(l,f)=>{let m=null;return Re.forEach((S,T)=>{S.route.length&&S.q.forEach(([D],z)=>{if(!D.visible)return;let Q=Math.hypot(D.position.x-l,D.position.z-f);(!m||Q<m.d)&&(m={r:S,i:T,k:z,d:Q})})}),m},Id=(l,f,m)=>{let S=null;for(let T of Se)if(T.sw!==void 0){let D=Math.hypot(T.p.x-l,T.p.z-f);D<m&&(!S||D<S.d)&&(S={n:T,d:D})}return S?.n},mu=l=>{Ld(l,l.turns[(l.turns.indexOf(l.sw)+1)%l.turns.length]),d("knock"),Yt()},Ka={stop:"station",house:"house",shop:"shop",tower:"tower",barn:"barn",windmill:"windmill",lighthouse:"lighthouse",castle:"castle",fountain:"fountain",ferris:"big wheel",circus:"circus",balloon:"balloon",rocket:"rocket",dome:"space dome",snowman:"snowman",volcano:"volcano"},Nl={bricks:8,stones:9,tree:1,pine:1,jungle:1,logs:1,rock:0,shop:2,house:7,barn:6,pond:3,chest:5,cupcake:4,lolly:4,cane:4},ja=["Coal","Logs","Presents","Ducks","Sweets","Gold","Pumpkins","Teddies","Bricks","Stones","Paint"],Nd=[4,1,2,6,7,8,"pumpkins","teddies","bricks","stones","paint"],k0=["castle","windmill","barn","shop","house","circus","ferris"],ne=null,Mr=4,yu="",bu="",z0=l=>l==="T. rex"?l:l.toLowerCase(),Qa=l=>ht[l][0],Vi=l=>{if(l.by===void 0){let f=ou(l.t[1],l.t[2]);l.by=f&&f.d<(Vn[l.t[0]]||3)+9?f:null}return l.by},Ul=()=>ne.stage==="carry"&&ne.lv?j.filter(l=>l.site===ne.site&&Vi(l)):ne.stage==="carry"?j.filter(l=>l.t[0]===ne.kind&&l!==ne.from&&Vi(l)):[ne.from],Mu=()=>{ne.near=null,ne.far=Hr([...new Set(Ul().flatMap(Su))])},Su=l=>{if(!Vi(l))return[];let f=(Vn[l.t[0]]||3)+9;return At.filter(m=>m===l.by.e||m.p.some((S,T)=>T%3===0&&Math.hypot(S.x-l.t[1],S.z-l.t[2])<f)).map(m=>m.i)},Fl=l=>{let f=l.route.at(-1);if(!f)return-1;if(f.e)return f.e.i*2+f.dir;let m=Se[f.node].legs[f.to];return m.e*2+m.k},wu=l=>l.stage==="lay"?`Draw a track to the ${Q0(l.from)}!`:l.stage==="build"?`Build a ${rs(l.kind)} next to the track!`:`Take the ${l.who===void 0?ja[l.load].toLowerCase():z0(Qa(l.who))} to the ${rs(l.kind)}!`,Ud=l=>l.who===void 0?"wag"+Nd[l.load]:"critter"+l.who,Fd={},Od=null,Bd=l=>(Od!==At&&(Od=At,Fd={}),Fd[l]||=Hr([l])),Li=(l=6)=>{ne?.r?.pal&&(ne.r.pal.removeFromParent(),ne.r.pal=null),ne=null,Mr=l,to()};r("job").onclick=()=>{ne&&(d("knock"),ne.stage==="build"&&lt==="edit"&&(Gt=Object.keys(de).find(l=>de[l].includes(ne.kind)),Mt=de[Gt].indexOf(ne.kind)/8|0,Ft=ne.kind,Ss("toys")),w(wu(ne),1,3))};let Ol=new Ca(Object.assign(document.createElement("canvas"),{width:128,height:150}));Ol.colorSpace=Qn;let ss=new Fo(new Aa({map:Ol,depthTest:!1,transparent:!0,toneMapped:!1}));ss.center.set(.5,0),ss.renderOrder=9,ss.visible=!1,_.add(ss);let bs=new sn(new vi(1,.09,8,40),new Lr({color:"#5fdc78",toneMapped:!1}));bs.rotation.x=q,bs.visible=!1,_.add(bs);let W0=()=>{let l=Ul();if(!l.length)return null;let f=ne.r||(lt==="ride"?Xe:Re[0]),m=f?.q[0][0].position;return m?l.sort((S,T)=>Math.hypot(S.t[1]-m.x,S.t[2]-m.z)-Math.hypot(T.t[1]-m.x,T.t[2]-m.z))[0]:l[0]},X0=20,Y0=l=>We[Nd[l]](fe[1]),bi=(l,f,m,S,T=0,D=1,z=36)=>{let Q=[...Array(D-T<1?Math.round(z*(D-T))+1:z)].map((ct,_t)=>{let Ot=(T+(D-T<1?_t/Math.round(z*(D-T))*(D-T):_t/z))*Math.PI*2;return[l+Math.cos(Ot)*m,f+Math.sin(Ot)*S]});return D-T<1?{p:pe(Q,!1)}:{c:1,p:pe(Q,!0)}},Ms=(...l)=>({p:pe(l,!1)}),Pn=[{name:"Windy Farm",l:0,t:()=>[bi(48,46,34,27)],s:[["logs",48,9],["bricks",9,30]],b:[["windmill",48,82,[1,8],0],["barn",110,46,[1,8],1]],d:[["tree",118,14],["tree",10,80],["flower",98,80],["pond",48,46],["pine",88,12]]},{name:"Lighthouse Bay",l:1,w:[[[-2,78],[30,74],[64,80],[98,74],[132,79]]],t:()=>[bi(66,38,46,24)],s:[["stones",66,38],["logs",122,30]],b:[["lighthouse",14,8,[9,9],3],["shop",66,6,[1,8],5],["parasol",110,58,[1],4]],x:[["bricks",10,58]],d:[["palm",122,60],["boat",50,78],["palm",28,60]]},{name:"Desert Oasis",l:2,t:()=>[bi(62,45,44,30,.06,.8)],s:[["stones",62,45],["bricks",10,78],["pond",62,82]],b:[["fountain",62,8,[9,9],6],["house",116,82,[8,8],7],["tower",118,16,[8,9],8]],d:[["cactus",14,12],["cactus",36,46],["rock",90,46]]},{name:"Snowy Castle",l:3,t:()=>[bi(40,46,28,28),Ms([90,78],[104,62],[108,44],[100,24],[88,14])],s:[["stones",40,46],["logs",40,82],["bricks",122,46]],b:[["snowman",9,12,[9],10],["house",76,46,[1,8],9],["castle",116,10,[9,9,8],11]],d:[["pine",10,80],["pine",62,84],["pine",84,60],["peak",122,80]]},{name:"Night Fair",l:4,w:[[[66,-2],[62,20],[68,45],[62,70],[66,92]]],t:()=>[bi(32,45,22,30),bi(100,45,20,30)],s:[["logs",32,45],["pnt",8,10],["lolly",100,45]],b:[["ferris",66,45,[1,10,10],12],["circus",122,10,[1,10,4],13],["shop",122,82,[1,4],14]],d:[["lamp",50,10],["lamp",50,80],["house",10,82],["lamp",84,82]]},{name:"Moon Base",l:5,t:()=>[Ms([14,20],[40,14],[66,22],[92,14]),bi(70,56,40,22)],s:[["stones",70,56],["bricks",14,34],["chest",112,20]],b:[["dome",14,82,[9,8],15],["rocket",122,76,[8,5,5],16],["tower",66,8,[8,9],17]],d:[["rock",40,60],["rock",98,54]]},{name:"Jungle Camp",l:6,w:[[[-2,46],[30,42],[66,48],[100,42],[132,47]]],t:()=>[Ms([14,18],[44,12],[76,20],[112,14]),Ms([14,74],[46,80],[80,70],[116,78]),Ms([120,24],[121,45],[119,68])],s:[["logs",44,28],["stones",84,32],["pnt",14,60]],b:[["house",9,8,[1,1,9],18],["balloon",66,84,[1,10,10],20],["windmill",98,60,[1,9,10],19]],d:[["jungle",28,58],["jungle",60,34],["palm",100,30]]},{name:"Dino Valley",l:7,t:()=>[bi(34,30,22,18),bi(98,60,22,18)],s:[["stones",34,30],["logs",98,60],["bricks",122,12]],b:[["volcano",66,46,[9,9,9],21],["barn",12,78,[1,1,8],22],["castle",96,10,[8,9,8],23]],d:[["egg",50,78],["jungle",10,52],["rock",122,84],["egg",70,12]]},{name:"Candy Town",l:8,w:[[[88,-2],[84,24],[90,46],[84,68],[88,92]]],t:()=>[bi(44,45,26,30,.1,.92),Ms([102,14],[116,34],[112,58],[104,78])],s:[["cupcake",44,45],["pnt",8,45],["bricks",122,82]],b:[["castle",122,12,[8,4,10],26],["circus",44,83,[10,4,4],24],["shop",70,8,[8,4],25],["ferris",72,82,[8,10,4],26]],d:[["lolly",12,12],["cane",12,80],["lolly",98,46]]},{name:"Undersea City",l:9,t:()=>[bi(66,45,30,18),Ms([14,16],[14,40],[16,72]),Ms([116,16],[118,44],[114,74])],s:[["chest",66,45],["stones",28,58],["bricks",104,30]],b:[["dome",8,8,[8,5,9],27],["lighthouse",124,84,[9,9,8],28],["fountain",66,82,[9,5,9],29],["castle",66,9,[9,8,5],27]],d:[["coral",40,82],["coral",92,82],["coral",92,8]]},{name:"Big City",l:10,w:[[[-2,46],[36,43],[66,47],[98,43],[132,46]]],t:()=>[bi(30,20,18,11),bi(100,72,20,11),Ms([60,14],[90,18],[118,14])],s:[["bricks",30,20],["stones",100,72],["pnt",118,28],["chest",14,82]],b:[["tower",62,32,[8,8,9],30],["shop",9,60,[8,10,1],31],["fountain",50,76,[9,5,9],32],["rocket",122,60,[8,10,5],15]],x:[["logs",122,86]],d:[["tree",72,60],["auto",30,34],["tree",84,32]]}],zd={logs:1,bricks:8,stones:9,pnt:10,lolly:4,cupcake:4,chest:5,pond:3},jn=Kt.lev={open:0,stars:[],rugs:Array(Pn.length).fill(null),got:[],...Kt.lev||{}};for(let l of Pn)for(let f of l.b){let m=[...l.s,...l.x||[]].map(S=>zd[S[0]]);f[3]=f[3].filter(S=>m.includes(S))}let kl=l=>l[3].length+1,eo=l=>jn.got[l]||=Pn[l].b.map(()=>0),zl=(l,f)=>eo(l)[f]>=kl(Pn[l].b[f]),Hl=l=>Pn[l].b.every((f,m)=>zl(l,m)),Eu=!1,Tu=!1,d2=null,Z0=new Lr({color:"#8fd0ff",transparent:!0,opacity:.2,depthWrite:!1});C.localClippingEnabled=!0;let Hd=l=>/castle|volcano|ferris|circus/.test(l)?1.35:1.6;Vn.site=6.4;let $0=l=>l.up>=l.h-.01,K0=()=>{let l=Pn[O];return[...[...l.s,...l.x||[],...l.d||[]].map((f,m)=>{let S=[f[0]==="pnt"?"pnt0":f[0],f[1],f[2],0];$r(S);let T=xi(S);return T.lv=1,m<l.s.length+(l.x||[]).length&&(T.load=zd[f[0]]),T}),...l.b.map(J0)]},j0=l=>j.find(f=>f.site===l),Q0=l=>l.site!==void 0?rs(l.t[0]):l.load!==void 0?ja[l.load].toLowerCase():rs(l.t[0]),rs=l=>Ka[l]||($e[l]||l).toLowerCase(),no=0,Gd='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>';r("wn").onclick=()=>{d("knock"),r("won").hidden=!0,so(O+1)},r("wstay").onclick=()=>{d("knock"),r("won").hidden=!0};let ng=()=>{O<0||(Yt(),O=-1,Ru(),io())};r("pl").onclick=()=>{d("knock"),r("pickp").hidden=!0,Cu()},r("pf").onclick=()=>{d("knock"),r("pickp").hidden=!0,O>=0&&(ng(),Yr(Kt.slots[Kt.at],Kt.at)),Ss("draw")},r("lshut").onclick=()=>{d("knock"),r("levels").hidden=!0,O<0&&ro()},r("lfree").onclick=()=>{d("knock"),r("levels").hidden=!0,r("pf").click()};let Yn=null,cn=null,ci=null,Mi=0,Kr=0,Si=0,Vd=0,Pu=0,Iu=-1,ao=0,Lu=52,Sr=!0,oo=0,qs=null,Wd=(l,f)=>{let m=l.legs[f],S=-m.out.x,T=-m.out.z,D=l.ways.filter(z=>z.includes(f)).map(([z,Q])=>{let ct=z===f?Q:z,_t=l.arcs[f+"-"+ct].p.at(-1),Ot=_t.x-m.p.x,wt=_t.z-m.p.z;return{b:ct,ang:Math.atan2(S*wt-T*Ot,S*Ot+T*wt)}}).sort((z,Q)=>z.ang-Q.ang);return D.length>3&&(D=[D[0],D.slice(1,-1).sort((z,Q)=>Math.abs(z.ang)-Math.abs(Q.ang))[0],D.at(-1)]),D},Xd=l=>l.length>2?["L","M","R"]:["L","R"],qd=()=>{r("stars").lastElementChild.textContent=ao+" of "+bt.length},Yd=()=>{if(!ne?.far||cn.t<1.6)return-1;let l=cn.w.map(m=>{let S=cn.n.legs[m.b];return ne.far[S.e*2+S.k]}),f=Math.min(...l);return f<1e8&&l.some(m=>m>f+1)?l.indexOf(f):-1},lo=l=>{if(!cn)return;let f=Xd(cn.w).indexOf(l);f<0||(Yn!==f&&(Yn=f,d("knock")),Mi||(Mi=1,jr()))},Kd=l=>{let f=l.k<.97;for(let m of l.own)m.transparent!==f&&(m.transparent=f,m.depthWrite=!f,m.needsUpdate=!0),m.opacity=f?l.k:1},tp=["Behind","Driver","Sky"],Uu={},ep={},Ys=sg(),Fu=0,np=(l,f)=>{let m=l.getContext("2d"),S=l.width,T=l.height,[D,z]=f?.big?[266,158]:[130,90],Q=Math.min(S/D,T/z);if(m.fillStyle=f&&Qi[f.land]?Qi[f.land][1]:"#231f29",m.fillRect(0,0,S,T),!!f){m.setTransform(Q,0,0,Q,(S-D*Q)/2,(T-z*Q)/2),m.lineCap=m.lineJoin="round",m.strokeStyle="#46a6d3";for(let ct of f.water||[])m.lineWidth=ct.w||7,m.beginPath(),$(ct.p,ct.c).forEach((_t,Ot)=>Ot%4||m.lineTo(_t.x,_t.z)),ct.c&&m.closePath(),m.stroke();for(let[ct,_t]of[[f.big?7:5,f.dark?"#1f2226":"#7a4d22"],[f.big?4.6:3.4,f.dark?"#8d959d":"#f3d5a4"]])for(let Ot of f.lines)m.lineWidth=ct,m.strokeStyle=_t,m.beginPath(),$(Ot.p,Ot.c).forEach((wt,It)=>It%4||m.lineTo(wt.x,wt.z)),Ot.c&&m.closePath(),m.stroke();for(let ct of f.toys)m.fillStyle={tunnel:"#45b562",crane:"#f5c518",rainbow:"#f07fae",stop:"#c8202c"}[ct[0]]||"#8fc4e8",m.beginPath(),m.arc(ct[1],ct[2],(Vn[ct[0]]||3)*.75,0,7),m.fill();for(let ct of f.trains||[])m.fillStyle=fe[ct[0]],m.strokeStyle="#fff",m.lineWidth=1.4,m.beginPath(),m.arc(ct[1],ct[2],f.big?6:4,0,7),m.fill(),m.stroke();m.setTransform(1,0,0,1,0,0)}},Bu={draw:"Draw a line with your finger",river:"Draw a river with your finger",trains:"Tap the track to put a train on it",toys:"Tap the rug to put it down",rub:"Touch what you want to take away"},ip={},rg=l=>{ip[l]||(ip[l]=1,y(Bu[l]+"."))},ku=0;r("draw").onclick=()=>{d("knock"),Ss("draw")},r("toys").onclick=()=>{d("knock"),Ss("toys")},r("rub").onclick=()=>{d("knock"),Ss("rub")},r("undo").onclick=()=>{if(!st.length)return;d("knock");let l=G.big;ns(),G=Object.assign(Xt(),st.pop()),Re.forEach(f=>{f.route=[]}),r("undo").classList.toggle("dim",!st.length),$t(G.big,G.land),we(),bn(),l!==G.big&&(ts=1,zs=Hs=0,_r()),Yt(),Xn()},r("drive").onclick=Qd,r("lands").onclick=()=>{d("knock"),Yt(),O>=0?Cu():sp()},r("shut").onclick=()=>{d("knock"),r("list").hidden=!0},r("fresh").onclick=()=>{if(d("knock"),ce(G)){r("list").hidden=!0;return}if(!ku){ku=1,r("fresh").textContent="Clear this railway? Tap again";return}r("list").hidden=!0,Dn();let l=st,{big:f,land:m,dark:S}=G;G=Xt(),f&&(G.big=1),m!==void 0&&(G.land=m),S&&(G.dark=1),Li(5),$t(G.big,G.land),we(),bn(),_r(),st=l,Yt(),Xn(),w("Undo brings it back",1)},r("river").onclick=()=>{d("knock"),Ss("river")},r("trains").onclick=()=>{d("knock"),Ss("trains")},r("roll").onclick=()=>{Hi=!Hi,d(Hi?"clunk":"brakes"),Xl(),ns()};let zu=(l,f)=>{let m=l.getContext("2d"),S=l.width,T=l.height,D=Qi[f]||["","#231f29","#8a3c55","#5b6650"];m.fillStyle=D[1],m.fillRect(0,0,S,T);let z=f*77+311,Q=()=>(z=z*16807%2147483647)/2147483647;for(let ct=0;ct<(f<0?26:14);ct++)m.globalAlpha=f<0?.95:.5,m.fillStyle=f<0?["#a8697c","#e6d3b0","#66705a"][ct%3]:D[2+ct%2],m.beginPath(),m.ellipse(Q()*S,Q()*T,f<0?7:24+Q()*26,f<0?7:12+Q()*16,0,0,7),m.fill();m.globalAlpha=1};r("rugb").onclick=()=>{d("knock"),ag()},r("rshut").onclick=()=>{d("knock"),r("rugs").hidden=!0},r("black").onclick=()=>{d("clunk"),r("rugs").hidden=!0,Dn(),G.dark?delete G.dark:G.dark=1,ks()},r("wide").onclick=()=>{d("knock"),r("rugs").hidden=!0;let l=G.big?-1:1,f=68*l,m=34*l,S=[...G.lines.flatMap(z=>z.p),...G.toys.map(z=>[z[1],z[2]])];if(G.big&&S.some(z=>z[0]+f<2||z[1]+m<2||z[0]+f>128||z[1]+m>88)){w("There is too much here for a small rug!",1);return}Dn();let T=z=>[+(z[0]+f).toFixed(2),+(z[1]+m).toFixed(2)];for(let z of[...G.lines,...G.water])z.p=z.p.map(T);for(let z of[...G.toys,...G.trains])[z[1],z[2]]=T([z[1],z[2]]);for(let z of[...G.over,...G.pts])[z[0],z[1]]=T(z);G.big?delete G.big:G.big=1;let D=st;Re.forEach((z,Q)=>{z.t=G.trains[Q],z.route=[]}),$t(G.big,G.land),ts=1,zs=Hs=0,we(),G.toys.forEach(_n),bn(),_r(),st=D,Yt(),Xn()},r("go").onclick=()=>{Mi=Mi?0:1,d(Mi?"clunk":"brakes"),jr()},r("fast").onclick=()=>{Kr=4,Mi=1,jr(),Ll(3)},r("toot").onclick=()=>{Xe?yr(Xe):d("toot",2),Ll(6)},r("turn").onclick=Vl;for(let l of["L","M","R"])r(l).onclick=()=>lo(l);r("view").onclick=()=>{Si=(Si+1)%3,r("view").textContent=tp[Si],d("knock")};let wr=r("c");wr.addEventListener("touchstart",l=>l.preventDefault(),{passive:!1}),wr.onpointerdown=T0,wr.onpointermove=A0,wr.onpointerup=wr.onpointercancel=R0,wr.onwheel=l=>{if(lt!=="edit")return;l.preventDefault();let f=Jr(l.clientX,l.clientY);ts=at(ts*Math.exp(-l.deltaY*.0015),1,4),Za();let m=Jr(l.clientX,l.clientY);f&&m&&(zs+=f.x-m.x,Hs+=f.z-m.z,Za()),Xn()};let ql=0,Hu=0,ho=60,ws=0,Qr=0,Yl=()=>{C.setSize(innerWidth,innerHeight,!1),Xs.r=Math.min(devicePixelRatio||1,2),Xs.width=innerWidth*Xs.r,Xs.height=innerHeight*Xs.r,E.aspect=innerWidth/innerHeight,Sr=!0,lt==="edit"&&(_r(),Xn())},Zs=0,rp=()=>{Qr++,ho=45,Qr===1?v=Math.min(v,1):Qr===2?(C.shadowMap.enabled=!1,B.castShadow=!1,_.traverse(l=>{for(let f of[].concat(l.material||[]))f.needsUpdate=!0})):v*=.75,C.setPixelRatio(v),Yl()},op=l=>{let f=l.key;if(f==="Escape"){l.stopPropagation(),r("pickp").hidden?r("again").hidden?r("won").hidden?r("levels").hidden?r("list").hidden?r("rugs").hidden?lt==="ride"?Wl():ro():r("rugs").hidden=!0:r("list").hidden=!0:r("lshut").click():r("won").hidden=!0:r("again").hidden=!0:uo();return}if((l.ctrlKey||l.metaKey)&&f==="z"){l.preventDefault(),r("undo").click();return}if(lt==="ride"){if(f==="ArrowLeft")lo("L");else if(f==="ArrowRight")lo("R");else if(f==="ArrowUp")cn&&cn.w.length>2?lo("M"):r("fast").click();else if(f==="ArrowDown")Vl();else if(f===" "){if(n.activeElement?.tagName==="BUTTON")return;r("go").click()}else return;l.preventDefault()}},lp=()=>{ql=0,On=3};addEventListener("resize",Yl),addEventListener("keydown",op,!0),document.addEventListener("visibilitychange",lp);let cp=()=>{if(!g){lt==="edit"&&Yt(),g=!0,cancelAnimationFrame(Hu),removeEventListener("resize",Yl),removeEventListener("keydown",op,!0),document.removeEventListener("visibilitychange",lp);try{_.traverse(l=>{l.geometry?.dispose();for(let f of[].concat(l.material||[]))f.map?.dispose(),f.dispose()}),_.environment?.dispose(),_.background?.dispose?.(),C.dispose(),C.forceContextLoss()}catch{}e.remove()}},uo=(l="done",f)=>{cp(),zr=null,d(l,f)};r("back").onclick=()=>{d("knock"),lt==="ride"?Wl():ro()},r("pback").onclick=()=>{d("knock"),uo()},r("phome").onclick=()=>{d("knock"),uo("home")},r("home").onclick=()=>{d("knock"),uo("home")},wr.addEventListener("webglcontextlost",l=>{l.preventDefault(),g||uo("done","no3d")});let hp=l=>(l||[]).map(f=>{try{let m=yl(f);return f.name&&(m.name=f.name),m}catch{return null}}).filter(f=>f&&f.lines.length),Gu=[...w0(),...hp(t.ready)],Vu=[],og=l=>{let f=7,m=JSON.stringify([Object.entries(l.cells||{}).map(([S,T])=>S+":"+T[0]).sort(),Object.entries(l.things||{}).map(([S,T])=>S+":"+T).sort(),Object.keys(l.water||{}).sort(),l.map]);for(let S=0;S<m.length;S++)f=f*31+m.charCodeAt(S)|0;return f},Wu=0;{let l=[];(t.old||[]).forEach(f=>{let m=og(f);if(Kt.moved.includes(m))return;let[S]=hp([f]);if(!S)return;let T=Kt.slots.findIndex(D=>!D);if(T<0){l.push(S);return}delete S.name,Kt.slots[T]=S,Kt.moved.push(m),!Wu++&&ce(Kt.slots[Kt.at])&&(Kt.at=T)}),Vu.push(...l),Wu&&d("save",be(Kt))}return Xl(),co(0),Yl(),Yr(Kt.slots[Kt.at],Kt.at),Ss("draw"),jr(),Ru(),io(),(!h.has("hold")||h.has("pick"))&&ro(),Hu=requestAnimationFrame(ap),s.X={S:Kt,READYS:Gu,get R(){return G},get N(){return Se},get E(){return At},get F(){return gn},get T(){return j},get RUN(){return Re},get P(){return Xe},get job(){return ne},set rest(l){Mr=l},WATERS:()=>Y,turnPoint:mu,tapAt:xu,trainTap:Dd,get st(){return{state:lt,tool:dt,s:Xe?.s,sp:Xe?.sp,want:Mi,got:ao,stars:bt.length,ask:!!cn,choice:Yn,tip:cn?Yd():-1,flip:!!ci,rolling:Hi,trains:Re.length,job:ne&&[ne.stage,ne.kind,ne.who??ne.load],e:Xe?.route.at(-1)?.e?.i,dir:Xe?.route.at(-1)?.dir,movedIn:Wu,undo:st.length,zoom:ts,slot:zt,q3:Qr,fps:ho}},scr:_s,openLand:Yr,openReady(l){sp(),r("ready").children[l].click()},step(l){for(let f=0;f<l;f++)Zd(1/30)},watch(l){for(let f=0;f<l;f++){Ct+=1/30,hu(1/30);for(let m of Re)uu(m,1/30);Bl(1/30),Nu(1/30),Gl(1/30)}},addLine(l){Dn(),G.lines.push({p:pe(l,!1)}),ks()},LEVELS:Pn,get Q(){return jn},get LVL(){return O},openLevel:so,levelJob:Au,choose:ro,levelPage:Cu,byTrack:Vi,poke:gu,doneL:Hl,visits:du,get REDS(){return zi},pick:lo,turnRound:Vl,drive:Qd,stopDrive:Wl,view(l){Si=l},render(){lt==="ride"&&($d(1),co(0),kd()),C.render(_,E)},info:()=>C.info.render,parade(){g=!0;for(let l of["top","edit","over"])r(l).style.display="none";b.forEach((l,f)=>{let m=40+f%2*12.5,S=24+(f>>1)*7.2,T=k[f];for(let[D,z]of[[ye(T,f),0],[Be(T,f),-4],[Ye(5,T),-7.5]])D.position.set(m+z*.94,.4,S+z*-.34),D.rotation.y=q*.78,_.add(D)}),E.fov=30,E.position.set(60,24,82),E.lookAt(43,1,37),E.updateProjectionMatrix(),C.render(_,E)}},s.close=cp,s}}}window.RayBuilder={open(i,t={}){return zr?.close(),zr=u2(i,t),!!zr},close(){zr?.close(),zr=null},get now(){return zr}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
