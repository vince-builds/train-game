(()=>{var xf=0,Eh=1,_f=2;var Xs=1,vf=2,Wr=3,ws=0,Gn=1,yi=2,Ys=0,qr=1,Th=2,wh=3,Ah=4,yf=5;var $s=100,Mf=101,Sf=102,bf=103,Ef=104,Tf=200,wf=201,Af=202,Rf=203,Rh=204,Ch=205,Cf=206,If=207,Pf=208,Lf=209,Nf=210,Df=211,Uf=212,Ff=213,Of=214,Ko=0,Qo=1,jo=2,Ar=3,tl=4,el=5,nl=6,il=7,Cl=0,Bf=1,zf=2,Vi=0,Ih=1,Ph=2,Lh=3,Qa=4,Nh=5,Dh=6,Uh=7;var Fh=300,Zs=301,Xr=302,Il=303,Pl=304,Rr=1e3,Oi=1001,sl=1002,Bn=1003,kf=1004;var ja=1005;var Qn=1006,Ll=1007;var ls=1008;var ei=1009,Oh=1010,Bh=1011,Yr=1012,Nl=1013,Pi=1014,Mi=1015,Li=1016,Dl=1017,Ul=1018,Js=1020,zh=35902,kh=35899,Gh=1021,Hh=1022,Ni=1023,rs=1026,cs=1027,Fl=1028,Ol=1029,As=1030,Bl=1031;var zl=1033,to=33776,eo=33777,no=33778,io=33779,kl=35840,Gl=35841,Hl=35842,Vl=35843,Wl=36196,ql=37492,Xl=37496,Yl=37488,$l=37489,so=37490,Zl=37491,Jl=37808,Kl=37809,Ql=37810,jl=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,lc=37820,cc=37821,hc=36492,uc=36494,fc=36495,dc=36283,pc=36284,ro=36285,mc=36286;var _a=2300,rl=2301,Zo=2302,fh=2303,dh=2400,ph=2401,mh=2402;var Gf=3200;var ao=0,Hf=1,hs="",Ln="srgb",va="srgb-linear",ya="linear",tn="srgb";var Jo=7680;var Vf=519,Wf=512,qf=513,Xf=514,Vh=515,Yf=516,$f=517,Wh=518,qh=519,Xh=35044;var Yh="300 es",mi=2e3,Cr=2001;function pp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Ma("canvas");return i.style.display="block",i}var Du={},Ir=null;function Sa(...i){let t="THREE."+i.shift();Ir?Ir("log",t,...i):console.log(t,...i)}function Jf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Me(...i){i=Jf(i);let t="THREE."+i.shift();if(Ir)Ir("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ye(...i){i=Jf(i);let t="THREE."+i.shift();if(Ir)Ir("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ks(...i){let t=i.join(" ");t in Du||(Du[t]=!0,Me(...i))}function Kf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Qf={[Ko]:Ko,[jo]:nl,[tl]:tl,[Ar]:el,[Qo]:Qo,[nl]:jo,[il]:il,[el]:Ar},Bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kc=Math.PI/180,al=180/Math.PI;function Rs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[t&255]+Vn[t>>8&255]+"-"+Vn[t>>16&15|64]+Vn[t>>24&255]+"-"+Vn[e&63|128]+Vn[e>>8&255]+"-"+Vn[e>>16&255]+Vn[e>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Ge(i,t,e){return Math.max(t,Math.min(e,i))}function gp(i,t){return(i%t+t)%t}function Gc(i,t,e){return(1-e)*i+e*t}function jf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function gc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function td(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function ed(i,t){if(t.constructor===Float32Array)return i;let e=gc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var jh=class jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jh.prototype.isVector2=!0;var yt=jh,ai=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],m=n[s+3],u=r[a+0],p=r[a+1],x=r[a+2],A=r[a+3];if(m!==A||l!==u||c!==p||f!==x){let _=l*u+c*p+f*x+m*A;_<0&&(u=-u,p=-p,x=-x,A=-A,_=-_);let g=1-o;if(_<.9995){let C=Math.acos(_),P=Math.sin(C);g=Math.sin(g*C)/P,o=Math.sin(o*C)/P,l=l*g+u*o,c=c*g+p*o,f=f*g+x*o,m=m*g+A*o}else{l=l*g+u*o,c=c*g+p*o,f=f*g+x*o,m=m*g+A*o;let C=1/Math.sqrt(l*l+c*c+f*f+m*m);l*=C,c*=C,f*=C,m*=C}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],m=r[a],u=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+f*m+l*p-c*u,t[e+1]=l*x+f*u+c*m-o*p,t[e+2]=c*x+f*p+o*u-l*m,t[e+3]=f*x-o*m-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),m=o(r/2),u=l(n/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*f*m+c*p*x,this._y=c*p*m-u*f*x,this._z=c*f*x+u*p*m,this._w=c*f*m-u*p*x;break;case"YXZ":this._x=u*f*m+c*p*x,this._y=c*p*m-u*f*x,this._z=c*f*x-u*p*m,this._w=c*f*m+u*p*x;break;case"ZXY":this._x=u*f*m-c*p*x,this._y=c*p*m+u*f*x,this._z=c*f*x+u*p*m,this._w=c*f*m-u*p*x;break;case"ZYX":this._x=u*f*m-c*p*x,this._y=c*p*m+u*f*x,this._z=c*f*x-u*p*m,this._w=c*f*m+u*p*x;break;case"YZX":this._x=u*f*m+c*p*x,this._y=c*p*m+u*f*x,this._z=c*f*x-u*p*m,this._w=c*f*m-u*p*x;break;case"XZY":this._x=u*f*m-c*p*x,this._y=c*p*m-u*f*x,this._z=c*f*x+u*p*m,this._w=c*f*m+u*p*x;break;default:Me("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],m=e[10],u=n+o+m;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(f-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>m){let p=2*Math.sqrt(1+n-o-m);this._w=(f-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>m){let p=2*Math.sqrt(1+o-n-m);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+f)/p}else{let p=2*Math.sqrt(1+m-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+f)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},tu=class tu{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Uu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Uu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),m=2*(r*n-a*e);return this.x=e+l*c+a*m-o*f,this.y=n+l*f+o*c-r*m,this.z=s+l*m+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};tu.prototype.isVector3=!0;var k=tu,Hc=new k,Uu=new ai,eu=class eu{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],m=n[7],u=n[2],p=n[5],x=n[8],A=s[0],_=s[3],g=s[6],C=s[1],P=s[4],R=s[7],d=s[2],I=s[5],y=s[8];return r[0]=a*A+o*C+l*d,r[3]=a*_+o*P+l*I,r[6]=a*g+o*R+l*y,r[1]=c*A+f*C+m*d,r[4]=c*_+f*P+m*I,r[7]=c*g+f*R+m*y,r[2]=u*A+p*C+x*d,r[5]=u*_+p*P+x*I,r[8]=u*g+p*R+x*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=f*a-o*c,u=o*l-f*r,p=c*r-a*l,x=e*m+n*u+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/x;return t[0]=m*A,t[1]=(s*c-f*n)*A,t[2]=(o*n-s*a)*A,t[3]=u*A,t[4]=(f*e-s*l)*A,t[5]=(s*r-o*e)*A,t[6]=p*A,t[7]=(n*l-c*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ks("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vc.makeScale(t,e)),this}rotate(t){return ks("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vc.makeRotation(-t)),this}translate(t,e){return ks("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};eu.prototype.isMatrix3=!0;var Ae=eu,Vc=new Ae,Fu=new Ae().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ou=new Ae().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:va,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===tn&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===tn&&(s.r=wr(s.r),s.g=wr(s.g),s.b=wr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===hs?ya:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[va]:{primaries:t,whitePoint:n,transfer:ya,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ln},outputColorSpaceConfig:{drawingBufferColorSpace:Ln}},[Ln]:{primaries:t,whitePoint:n,transfer:tn,toXYZ:Fu,fromXYZ:Ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ln}}}),i}var Ye=xp();function ss(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var lr,ol=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{lr===void 0&&(lr=Ma("canvas")),lr.width=t.width,lr.height=t.height;let s=lr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=lr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ma("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ss(e[n]/255)*255):e[n]=ss(e[n]);return{data:e,width:t.width,height:t.height}}else return Me("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},_p=0,Pr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Rs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Wc(s[a].image)):r.push(Wc(s[a]))}else r=Wc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Wc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?ol.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Me("Texture: Unable to serialize Texture."),{})}var vp=0,qc=new k,jn=class i extends Bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Oi,s=Oi,r=Qn,a=ls,o=Ni,l=ei,c=i.DEFAULT_ANISOTROPY,f=hs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Rs(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ae,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Me(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Rr:t.x=t.x-Math.floor(t.x);break;case Oi:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Rr:t.y=t.y-Math.floor(t.y);break;case Oi:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=Fh;jn.DEFAULT_ANISOTROPY=1;var nu=class nu{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],m=l[8],u=l[1],p=l[5],x=l[9],A=l[2],_=l[6],g=l[10];if(Math.abs(f-u)<.01&&Math.abs(m-A)<.01&&Math.abs(x-_)<.01){if(Math.abs(f+u)<.1&&Math.abs(m+A)<.1&&Math.abs(x+_)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(c+1)/2,R=(p+1)/2,d=(g+1)/2,I=(f+u)/4,y=(m+A)/4,M=(x+_)/4;return P>R&&P>d?P<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(P),s=I/n,r=y/n):R>d?R<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),n=I/s,r=M/s):d<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(d),n=y/r,s=M/r),this.set(n,s,r,e),this}let C=Math.sqrt((_-x)*(_-x)+(m-A)*(m-A)+(u-f)*(u-f));return Math.abs(C)<.001&&(C=1),this.x=(_-x)/C,this.y=(m-A)/C,this.z=(u-f)/C,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ge(this.x,t.x,e.x),this.y=Ge(this.y,t.y,e.y),this.z=Ge(this.z,t.z,e.z),this.w=Ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ge(this.x,t,e),this.y=Ge(this.y,t,e),this.z=Ge(this.z,t,e),this.w=Ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nu.prototype.isVector4=!0;var pn=nu,ll=class extends Bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new pn(0,0,t,e),this.scissorTest=!1,this.viewport=new pn(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Pr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends ll{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ba=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var cl=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Bn,this.minFilter=Bn,this.wrapR=Oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Rl=class Rl{constructor(t,e,n,s,r,a,o,l,c,f,m,u,p,x,A,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,m,u,p,x,A,_)}set(t,e,n,s,r,a,o,l,c,f,m,u,p,x,A,_){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=f,g[10]=m,g[14]=u,g[3]=p,g[7]=x,g[11]=A,g[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Rl().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/cr.setFromMatrixColumn(t,0).length(),r=1/cr.setFromMatrixColumn(t,1).length(),a=1/cr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let u=a*f,p=a*m,x=o*f,A=o*m;e[0]=l*f,e[4]=-l*m,e[8]=c,e[1]=p+x*c,e[5]=u-A*c,e[9]=-o*l,e[2]=A-u*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,p=l*m,x=c*f,A=c*m;e[0]=u+A*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*m,e[5]=a*f,e[9]=-o,e[2]=p*o-x,e[6]=A+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,p=l*m,x=c*f,A=c*m;e[0]=u-A*o,e[4]=-a*m,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*f,e[9]=A-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,p=a*m,x=o*f,A=o*m;e[0]=l*f,e[4]=x*c-p,e[8]=u*c+A,e[1]=l*m,e[5]=A*c+u,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,x=o*l,A=o*c;e[0]=l*f,e[4]=A-u*m,e[8]=x*m+p,e[1]=m,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=p*m+x,e[10]=u-A*m}else if(t.order==="XZY"){let u=a*l,p=a*c,x=o*l,A=o*c;e[0]=l*f,e[4]=-m,e[8]=c*f,e[1]=u*m+A,e[5]=a*f,e[9]=p*m-x,e[2]=x*m-p,e[6]=o*f,e[10]=A*m+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yp,t,Mp)}lookAt(t,e,n){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),ms.crossVectors(n,si),ms.lengthSq()===0&&(Math.abs(n.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),ms.crossVectors(n,si)),ms.normalize(),bo.crossVectors(si,ms),s[0]=ms.x,s[4]=bo.x,s[8]=si.x,s[1]=ms.y,s[5]=bo.y,s[9]=si.y,s[2]=ms.z,s[6]=bo.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],m=n[5],u=n[9],p=n[13],x=n[2],A=n[6],_=n[10],g=n[14],C=n[3],P=n[7],R=n[11],d=n[15],I=s[0],y=s[4],M=s[8],D=s[12],w=s[1],V=s[5],$=s[9],et=s[13],O=s[2],X=s[6],st=s[10],j=s[14],vt=s[3],nt=s[7],it=s[11],pt=s[15];return r[0]=a*I+o*w+l*O+c*vt,r[4]=a*y+o*V+l*X+c*nt,r[8]=a*M+o*$+l*st+c*it,r[12]=a*D+o*et+l*j+c*pt,r[1]=f*I+m*w+u*O+p*vt,r[5]=f*y+m*V+u*X+p*nt,r[9]=f*M+m*$+u*st+p*it,r[13]=f*D+m*et+u*j+p*pt,r[2]=x*I+A*w+_*O+g*vt,r[6]=x*y+A*V+_*X+g*nt,r[10]=x*M+A*$+_*st+g*it,r[14]=x*D+A*et+_*j+g*pt,r[3]=C*I+P*w+R*O+d*vt,r[7]=C*y+P*V+R*X+d*nt,r[11]=C*M+P*$+R*st+d*it,r[15]=C*D+P*et+R*j+d*pt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],m=t[6],u=t[10],p=t[14],x=t[3],A=t[7],_=t[11],g=t[15],C=l*p-c*u,P=o*p-c*m,R=o*u-l*m,d=a*p-c*f,I=a*u-l*f,y=a*m-o*f;return e*(A*C-_*P+g*R)-n*(x*C-_*d+g*I)+s*(x*P-A*d+g*y)-r*(x*R-A*I+_*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],m=t[9],u=t[10],p=t[11],x=t[12],A=t[13],_=t[14],g=t[15],C=e*o-n*a,P=e*l-s*a,R=e*c-r*a,d=n*l-s*o,I=n*c-r*o,y=s*c-r*l,M=f*A-m*x,D=f*_-u*x,w=f*g-p*x,V=m*_-u*A,$=m*g-p*A,et=u*g-p*_,O=C*et-P*$+R*V+d*w-I*D+y*M;if(O===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/O;return t[0]=(o*et-l*$+c*V)*X,t[1]=(s*$-n*et-r*V)*X,t[2]=(A*y-_*I+g*d)*X,t[3]=(u*I-m*y-p*d)*X,t[4]=(l*w-a*et-c*D)*X,t[5]=(e*et-s*w+r*D)*X,t[6]=(_*R-x*y-g*P)*X,t[7]=(f*y-u*R+p*P)*X,t[8]=(a*$-o*w+c*M)*X,t[9]=(n*w-e*$-r*M)*X,t[10]=(x*I-A*R+g*C)*X,t[11]=(m*R-f*I-p*C)*X,t[12]=(o*D-a*V-l*M)*X,t[13]=(e*V-n*D+s*M)*X,t[14]=(A*P-x*d-_*C)*X,t[15]=(f*d-m*P+u*C)*X,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,m=o+o,u=r*c,p=r*f,x=r*m,A=a*f,_=a*m,g=o*m,C=l*c,P=l*f,R=l*m,d=n.x,I=n.y,y=n.z;return s[0]=(1-(A+g))*d,s[1]=(p+R)*d,s[2]=(x-P)*d,s[3]=0,s[4]=(p-R)*I,s[5]=(1-(u+g))*I,s[6]=(_+C)*I,s[7]=0,s[8]=(x+P)*y,s[9]=(_-C)*y,s[10]=(1-(u+A))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=cr.set(s[0],s[1],s[2]).length(),o=cr.set(s[4],s[5],s[6]).length(),l=cr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Ti.copy(this);let c=1/a,f=1/o,m=1/l;return Ti.elements[0]*=c,Ti.elements[1]*=c,Ti.elements[2]*=c,Ti.elements[4]*=f,Ti.elements[5]*=f,Ti.elements[6]*=f,Ti.elements[8]*=m,Ti.elements[9]*=m,Ti.elements[10]*=m,e.setFromRotationMatrix(Ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=mi,l=!1){let c=this.elements,f=2*r/(e-t),m=2*r/(n-s),u=(e+t)/(e-t),p=(n+s)/(n-s),x,A;if(l)x=r/(a-r),A=a*r/(a-r);else if(o===mi)x=-(a+r)/(a-r),A=-2*a*r/(a-r);else if(o===Cr)x=-a/(a-r),A=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=m,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=mi,l=!1){let c=this.elements,f=2/(e-t),m=2/(n-s),u=-(e+t)/(e-t),p=-(n+s)/(n-s),x,A;if(l)x=1/(a-r),A=a/(a-r);else if(o===mi)x=-2/(a-r),A=-(a+r)/(a-r);else if(o===Cr)x=-1/(a-r),A=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=m,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Rl.prototype.isMatrix4=!0;var Ke=Rl,cr=new k,Ti=new Ke,yp=new k(0,0,0),Mp=new k(1,1,1),ms=new k,bo=new k,si=new k,Bu=new Ke,zu=new ai,gi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],m=s[2],u=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-m,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ge(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,p),this._y=0);break;default:Me("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return zu.setFromEuler(this),this.setFromQuaternion(zu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,ku=new k,hr=new ai,Qi=new Ke,Eo=new k,aa=new k,bp=new k,Ep=new ai,Gu=new k(1,0,0),Hu=new k(0,1,0),Vu=new k(0,0,1),Wu={type:"added"},Tp={type:"removed"},ur={type:"childadded",child:null},Xc={type:"childremoved",child:null},Nn=class i extends Bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new k,e=new gi,n=new ai,s=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ke},normalMatrix:{value:new Ae}}),this.matrix=new Ke,this.matrixWorld=new Ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.multiply(hr),this}rotateOnWorldAxis(t,e){return hr.setFromAxisAngle(t,e),this.quaternion.premultiply(hr),this}rotateX(t){return this.rotateOnAxis(Gu,t)}rotateY(t){return this.rotateOnAxis(Hu,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return ku.copy(t).applyQuaternion(this.quaternion),this.position.add(ku.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gu,t)}translateY(t){return this.translateOnAxis(Hu,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Eo.copy(t):Eo.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),aa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(aa,Eo,this.up):Qi.lookAt(Eo,aa,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),hr.setFromRotationMatrix(Qi),this.quaternion.premultiply(hr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ye("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Wu),ur.child=t,this.dispatchEvent(ur),ur.child=null):ye("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),Xc.child=t,this.dispatchEvent(Xc),Xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Wu),ur.child=t,this.dispatchEvent(ur),ur.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(aa,Ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let m=l[c];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),m=a(t.shapes),u=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),m.length>0&&(n.shapes=m),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new k(0,1,0);Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},wp={type:"move"},Nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let A of t.hand.values()){let _=e.getJointPose(A,n),g=this._getHandJoint(c,A);_!==null&&(g.matrix.fromArray(_.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=_.radius),g.visible=_!==null}let f=c.joints["index-finger-tip"],m=c.joints["thumb-tip"],u=f.position.distanceTo(m.position),p=.02,x=.005;c.inputState.pinching&&u>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(wp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},To={h:0,s:0,l:0};function Yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ye.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Ye.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ye.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Ye.workingColorSpace){if(t=gp(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Yc(a,r,t+1/3),this.g=Yc(a,r,t),this.b=Yc(a,r,t-1/3)}return Ye.colorSpaceToWorking(this,s),this}setStyle(t,e=Ln){function n(r){r!==void 0&&parseFloat(r)<1&&Me("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Me("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Me("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ln){let n=nd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Me("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=wr(t.r),this.g=wr(t.g),this.b=wr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ln){return Ye.workingToColorSpace(Wn.copy(this),t),Math.round(Ge(Wn.r*255,0,255))*65536+Math.round(Ge(Wn.g*255,0,255))*256+Math.round(Ge(Wn.b*255,0,255))}getHexString(t=Ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ye.workingColorSpace){Ye.workingToColorSpace(Wn.copy(this),e);let n=Wn.r,s=Wn.g,r=Wn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let m=a-o;switch(c=f<=.5?m/(a+o):m/(2-a-o),a){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Ye.workingColorSpace){return Ye.workingToColorSpace(Wn.copy(this),e),t.r=Wn.r,t.g=Wn.g,t.b=Wn.b,t}getStyle(t=Ln){Ye.workingToColorSpace(Wn.copy(this),t);let e=Wn.r,n=Wn.g,s=Wn.b;return t!==Ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gs),this.setHSL(gs.h+t,gs.s+e,gs.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gs),t.getHSL(To);let n=Gc(gs.h,To.h,e),s=Gc(gs.s,To.s,e),r=Gc(gs.l,To.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new Ee;Ee.NAMES=nd;var Gs=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},wi=new k,ji=new k,$c=new k,ts=new k,fr=new k,dr=new k,qu=new k,Zc=new k,Jc=new k,Kc=new k,Qc=new pn,jc=new pn,th=new pn,is=class i{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wi.subVectors(t,e),s.cross(wi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wi.subVectors(s,e),ji.subVectors(n,e),$c.subVectors(t,e);let a=wi.dot(wi),o=wi.dot(ji),l=wi.dot($c),c=ji.dot(ji),f=ji.dot($c),m=a*c-o*o;if(m===0)return r.set(0,0,0),null;let u=1/m,p=(c*l-o*f)*u,x=(a*f-o*l)*u;return r.set(1-p-x,x,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ts)===null?!1:ts.x>=0&&ts.y>=0&&ts.x+ts.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ts)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ts.x),l.addScaledVector(a,ts.y),l.addScaledVector(o,ts.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qc.setScalar(0),jc.setScalar(0),th.setScalar(0),Qc.fromBufferAttribute(t,e),jc.fromBufferAttribute(t,n),th.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qc,r.x),a.addScaledVector(jc,r.y),a.addScaledVector(th,r.z),a}static isFrontFacing(t,e,n,s){return wi.subVectors(n,e),ji.subVectors(t,e),wi.cross(ji).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),wi.cross(ji).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;fr.subVectors(s,n),dr.subVectors(r,n),Zc.subVectors(t,n);let l=fr.dot(Zc),c=dr.dot(Zc);if(l<=0&&c<=0)return e.copy(n);Jc.subVectors(t,s);let f=fr.dot(Jc),m=dr.dot(Jc);if(f>=0&&m<=f)return e.copy(s);let u=l*m-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(fr,a);Kc.subVectors(t,r);let p=fr.dot(Kc),x=dr.dot(Kc);if(x>=0&&p<=x)return e.copy(r);let A=p*c-l*x;if(A<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(n).addScaledVector(dr,o);let _=f*x-p*m;if(_<=0&&m-f>=0&&p-x>=0)return qu.subVectors(r,s),o=(m-f)/(m-f+(p-x)),e.copy(s).addScaledVector(qu,o);let g=1/(_+A+u);return a=A*g,o=u*g,e.copy(n).addScaledVector(fr,a).addScaledVector(dr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xi=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ai.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ai.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ai.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ai):Ai.fromBufferAttribute(r,a),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wo.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wo.copy(n.boundingBox)),wo.applyMatrix4(t.matrixWorld),this.union(wo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(oa),Ao.subVectors(this.max,oa),pr.subVectors(t.a,oa),mr.subVectors(t.b,oa),gr.subVectors(t.c,oa),xs.subVectors(mr,pr),_s.subVectors(gr,mr),Us.subVectors(pr,gr);let e=[0,-xs.z,xs.y,0,-_s.z,_s.y,0,-Us.z,Us.y,xs.z,0,-xs.x,_s.z,0,-_s.x,Us.z,0,-Us.x,-xs.y,xs.x,0,-_s.y,_s.x,0,-Us.y,Us.x,0];return!eh(e,pr,mr,gr,Ao)||(e=[1,0,0,0,1,0,0,0,1],!eh(e,pr,mr,gr,Ao))?!1:(Ro.crossVectors(xs,_s),e=[Ro.x,Ro.y,Ro.z],eh(e,pr,mr,gr,Ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(es),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},es=[new k,new k,new k,new k,new k,new k,new k,new k],Ai=new k,wo=new xi,pr=new k,mr=new k,gr=new k,xs=new k,_s=new k,Us=new k,oa=new k,Ao=new k,Ro=new k,Fs=new k;function eh(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Fs.fromArray(i,r);let o=s.x*Math.abs(Fs.x)+s.y*Math.abs(Fs.y)+s.z*Math.abs(Fs.z),l=t.dot(Fs),c=e.dot(Fs),f=n.dot(Fs);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var wn=new k,Co=new yt,Ap=0,Xn=class extends Bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ap++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xh,this.updateRanges=[],this.gpuType=Mi,this.version=0,this._normalizationScale=t!==void 0?gc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Co.fromBufferAttribute(this,e),Co.applyMatrix3(t),this.setXY(e,Co.x,Co.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix3(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyMatrix4(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.applyNormalMatrix(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)wn.fromBufferAttribute(this,e),wn.transformDirection(t),this.setXYZ(e,wn.x,wn.y,wn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):td(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ed(t,this.array)}};var Ea=class extends Xn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ta=class extends Xn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Je=class extends Xn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Rp=new xi,la=new k,nh=new k,ys=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Rp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;la.subVectors(t,this.center);let e=la.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(la,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(la.copy(t.center).add(nh)),this.expandByPoint(la.copy(t.center).sub(nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Cp=0,pi=new Ke,ih=new Nn,xr=new k,ri=new xi,ca=new xi,On=new k,zn=class i extends Bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cp++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(pp(t)?Ta:Ea)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ae().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,e,n){return pi.makeTranslation(t,e,n),this.applyMatrix4(pi),this}scale(t,e,n){return pi.makeScale(t,e,n),this.applyMatrix4(pi),this}lookAt(t){return ih.lookAt(t),ih.updateMatrix(),this.applyMatrix4(ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xr).negate(),this.translate(xr.x,xr.y,xr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Je(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Me("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(On.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(On),On.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(On)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ye('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ye("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let n=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ca.setFromBufferAttribute(o),this.morphTargetsRelative?(On.addVectors(ri.min,ca.min),ri.expandByPoint(On),On.addVectors(ri.max,ca.max),ri.expandByPoint(On)):(ri.expandByPoint(ca.min),ri.expandByPoint(ca.max))}ri.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)On.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(On));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)On.fromBufferAttribute(o,c),l&&(xr.fromBufferAttribute(t,c),On.add(xr)),s=Math.max(s,n.distanceToSquared(On))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ye('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ye("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new k,l[D]=new k;let f=new k,m=new k,u=new k,p=new yt,x=new yt,A=new yt,_=new k,g=new k;function C(D,w,V){c[D]=c[w]=c[V]=1,f.fromBufferAttribute(n,D),m.fromBufferAttribute(n,w),u.fromBufferAttribute(n,V),p.fromBufferAttribute(r,D),x.fromBufferAttribute(r,w),A.fromBufferAttribute(r,V),m.sub(f),u.sub(f),x.sub(p),A.sub(p);let $=1/(x.x*A.y-A.x*x.y);isFinite($)&&(_.copy(m).multiplyScalar(A.y).addScaledVector(u,-x.y).multiplyScalar($),g.copy(u).multiplyScalar(x.x).addScaledVector(m,-A.x).multiplyScalar($),o[D].add(_),o[w].add(_),o[V].add(_),l[D].add(g),l[w].add(g),l[V].add(g))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let D=0,w=P.length;D<w;++D){let V=P[D],$=V.start,et=V.count;for(let O=$,X=$+et;O<X;O+=3)C(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let R=new k,d=new k,I=new k,y=new k;function M(D){I.fromBufferAttribute(s,D),y.copy(I);let w=o[D];R.copy(w),R.sub(I.multiplyScalar(I.dot(w))).normalize(),d.crossVectors(y,w);let $=d.dot(l[D])<0?-1:1;a.setXYZW(D,R.x,R.y,R.z,$)}for(let D=0,w=n.count;D<w;++D)c[D]&&M(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);let s=new k,r=new k,a=new k,o=new k,l=new k,c=new k,f=new k,m=new k;if(t)for(let u=0,p=t.count;u<p;u+=3){let x=t.getX(u+0),A=t.getX(u+1),_=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,_),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),o.fromBufferAttribute(n,x),l.fromBufferAttribute(n,A),c.fromBufferAttribute(n,_),o.add(f),l.add(f),c.add(f),n.setXYZ(x,o.x,o.y,o.z),n.setXYZ(A,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),m.subVectors(s,r),f.cross(m),n.setXYZ(u+0,f.x,f.y,f.z),n.setXYZ(u+1,f.x,f.y,f.z),n.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)On.fromBufferAttribute(t,e),On.normalize(),t.setXYZ(e,On.x,On.y,On.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,m=o.normalized,u=new c.constructor(l.length*f),p=0,x=0;for(let A=0,_=l.length;A<_;A++){o.isInterleavedBufferAttribute?p=l[A]*o.data.stride+o.offset:p=l[A]*f;for(let g=0;g<f;g++)u[x++]=c[p++]}return new Xn(u,f,m)}if(this.index===null)return Me("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,m=c.length;f<m;f++){let u=c[f],p=t(u,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let m=0,u=c.length;m<u;m++){let p=c[m];f.push(p.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],m=r[c];for(let u=0,p=m.length;u<p;u++)f.push(m[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let m=a[c];this.addGroup(m.start,m.count,m.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},wa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xh,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Xu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Xu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Rs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Kn=new k,Dr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?gc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyMatrix4(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.applyNormalMatrix(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Kn.fromBufferAttribute(this,e),Kn.transformDirection(t),this.setXYZ(e,Kn.x,Kn.y,Kn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):td(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ed(t,this.data.array)}},sh=new k,Ip=new k,Pp=new Ae,Ri=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=sh.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(sh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Pp.getNormalMatrix(t),s=this.coplanarPoint(sh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Lp=0,zi=class extends Bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=qr,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rh,this.blendDst=Ch,this.blendEquation=$s,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jo,this.stencilZFail=Jo,this.stencilZPass=Jo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Me(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Me(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ri().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new yt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ur=class extends zi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ee(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},_r,ha=new k,vr=new k,yr=new k,Mr=new yt,ua=new yt,id=new Ke,Io=new k,fa=new k,Po=new k,Yu=new yt,rh=new yt,$u=new yt,Aa=class extends Nn{constructor(t=new Ur){if(super(),this.isSprite=!0,this.type="Sprite",_r===void 0){_r=new zn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wa(e,5);_r.setIndex([0,1,2,0,2,3]),_r.setAttribute("position",new Dr(n,3,0,!1)),_r.setAttribute("uv",new Dr(n,2,3,!1))}this.geometry=_r,this.material=t,this.center=new yt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ye('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),vr.setFromMatrixScale(this.matrixWorld),id.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),yr.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&vr.multiplyScalar(-yr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Lo(Io.set(-.5,-.5,0),yr,a,vr,s,r),Lo(fa.set(.5,-.5,0),yr,a,vr,s,r),Lo(Po.set(.5,.5,0),yr,a,vr,s,r),Yu.set(0,0),rh.set(1,0),$u.set(1,1);let o=t.ray.intersectTriangle(Io,fa,Po,!1,ha);if(o===null&&(Lo(fa.set(-.5,.5,0),yr,a,vr,s,r),rh.set(0,1),o=t.ray.intersectTriangle(Io,Po,fa,!1,ha),o===null))return;let l=t.ray.origin.distanceTo(ha);l<t.near||l>t.far||e.push({distance:l,point:ha.clone(),uv:is.getInterpolation(ha,Io,fa,Po,Yu,rh,$u,new yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Lo(i,t,e,n,s,r){Mr.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ua.x=r*Mr.x-s*Mr.y,ua.y=s*Mr.x+r*Mr.y):ua.copy(Mr),i.copy(t),i.x+=ua.x,i.y+=ua.y,i.applyMatrix4(id)}var ns=new k,ah=new k,No=new k,Do=new k,Ra=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ns)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ns.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ns.copy(this.origin).addScaledVector(this.direction,e),ns.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ah.copy(t).add(e).multiplyScalar(.5),No.copy(e).sub(t).normalize(),Do.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,a=-this.direction.dot(No),o=Do.dot(this.direction),l=-Do.dot(No),c=Do.lengthSq(),f=Math.abs(1-a*a),m,u,p,x;if(f>0)if(m=a*l-o,u=a*o-l,x=r*f,m>=0)if(u>=-x)if(u<=x){let A=1/f;m*=A,u*=A,p=m*(m+a*u+2*o)+u*(a*m+u+2*l)+c}else u=r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u=-r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;else u<=-x?(m=Math.max(0,-(-a*r+o)),u=m>0?-r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c):u<=x?(m=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(m=Math.max(0,-(a*r+o)),u=m>0?r:Math.min(Math.max(-r,-l),r),p=-m*m+u*(u+2*l)+c);else u=a>0?-r:r,m=Math.max(0,-(a*u+o)),p=-m*m+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(ah).addScaledVector(No,u),p}intersectSphere(t,e){if(t.radius<0)return null;ns.subVectors(t.center,this.origin);let n=ns.dot(this.direction),s=ns.dot(ns)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,m=1/this.direction.z,u=this.origin;return c>=0?(n=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(n=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),m>=0?(o=(t.min.z-u.z)*m,l=(t.max.z-u.z)*m):(o=(t.max.z-u.z)*m,l=(t.min.z-u.z)*m),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ns)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,m=t.x-a.x,u=t.y-a.y,p=t.z-a.z,x=e.x-a.x,A=e.y-a.y,_=e.z-a.z,g=n.x-a.x,C=n.y-a.y,P=n.z-a.z,R=Math.abs(l),d=Math.abs(c),I=Math.abs(f),y,M,D,w,V,$,et,O,X,st,j,vt;if(R>=d&&R>=I?(D=l,$=m,X=x,vt=g,l>=0?(y=c,M=f,w=u,V=p,et=A,O=_,st=C,j=P):(y=f,M=c,w=p,V=u,et=_,O=A,st=P,j=C)):d>=I?(D=c,$=u,X=A,vt=C,c>=0?(y=f,M=l,w=p,V=m,et=_,O=x,st=P,j=g):(y=l,M=f,w=m,V=p,et=x,O=_,st=g,j=P)):(D=f,$=p,X=_,vt=P,f>=0?(y=l,M=c,w=m,V=u,et=x,O=A,st=g,j=C):(y=c,M=l,w=u,V=m,et=A,O=x,st=C,j=g)),D===0)return null;let nt=y/D,it=M/D,pt=1/D,te=w-nt*$,re=V-it*$,at=et-nt*X,Gt=O-it*X,Nt=st-nt*vt,ue=j-it*vt,Ht=Nt*Gt-ue*at,me=te*ue-re*Nt,an=at*re-Gt*te;if(s){if(Ht<0||me<0||an<0)return null}else if((Ht<0||me<0||an<0)&&(Ht>0||me>0||an>0))return null;let ge=Ht+me+an;if(ge===0)return null;let Le=pt*(Ht*$+me*X+an*vt);return(ge>0?Le<0:Le>0)?null:this.at(Le/ge,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ci=class extends zi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Zu=new Ke,Os=new Ra,Uo=new ys,Ju=new k,Fo=new k,Oo=new k,Bo=new k,oh=new k,zo=new k,Ku=new k,ko=new k,Oe=class extends Nn{constructor(t=new zn,e=new Ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){zo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],m=r[l];f!==0&&(oh.fromBufferAttribute(m,t),a?zo.addScaledVector(oh,f):zo.addScaledVector(oh.sub(e),f))}e.add(zo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Uo.copy(n.boundingSphere),Uo.applyMatrix4(r),Os.copy(t.ray).recast(t.near),!(Uo.containsPoint(Os.origin)===!1&&(Os.intersectSphere(Uo,Ju)===null||Os.origin.distanceToSquared(Ju)>(t.far-t.near)**2))&&(Zu.copy(r).invert(),Os.copy(t.ray).applyMatrix4(Zu),!(n.boundingBox!==null&&Os.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Os)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,m=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,A=u.length;x<A;x++){let _=u[x],g=a[_.materialIndex],C=Math.max(_.start,p.start),P=Math.min(o.count,Math.min(_.start+_.count,p.start+p.count));for(let R=C,d=P;R<d;R+=3){let I=o.getX(R),y=o.getX(R+1),M=o.getX(R+2);s=Go(this,g,t,n,c,f,m,I,y,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let _=x,g=A;_<g;_+=3){let C=o.getX(_),P=o.getX(_+1),R=o.getX(_+2);s=Go(this,a,t,n,c,f,m,C,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,A=u.length;x<A;x++){let _=u[x],g=a[_.materialIndex],C=Math.max(_.start,p.start),P=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let R=C,d=P;R<d;R+=3){let I=R,y=R+1,M=R+2;s=Go(this,g,t,n,c,f,m,I,y,M),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=_.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let _=x,g=A;_<g;_+=3){let C=_,P=_+1,R=_+2;s=Go(this,a,t,n,c,f,m,C,P,R),s&&(s.faceIndex=Math.floor(_/3),e.push(s))}}}};function Np(i,t,e,n,s,r,a,o){let l;if(t.side===Gn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ws,o),l===null)return null;ko.copy(o),ko.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ko);return c<e.near||c>e.far?null:{distance:c,point:ko.clone(),object:i}}function Go(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Fo),i.getVertexPosition(l,Oo),i.getVertexPosition(c,Bo);let f=Np(i,t,e,n,Fo,Oo,Bo,Ku);if(f){let m=new k;is.getBarycoord(Ku,Fo,Oo,Bo,m),s&&(f.uv=is.getInterpolatedAttribute(s,o,l,c,m,new yt)),r&&(f.uv1=is.getInterpolatedAttribute(r,o,l,c,m,new yt)),a&&(f.normal=is.getInterpolatedAttribute(a,o,l,c,m,new k),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new k,materialIndex:0};is.getNormal(Fo,Oo,Bo,u.normal),f.face=u,f.barycoord=m}return f}var Ca=class extends jn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Bn,f=Bn,m,u){super(null,a,o,l,c,f,s,r,m,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fr=class extends Xn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Sr=new Ke,Qu=new Ke,Ho=[],ju=new xi,Dp=new Ke,da=new Oe,pa=new ys,Ia=class extends Oe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Dp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),ju.copy(t.boundingBox).applyMatrix4(Sr),this.boundingBox.union(ju)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ys),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Sr),pa.copy(t.boundingSphere).applyMatrix4(Sr),this.boundingSphere.union(pa)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),t.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Sr),Qu.multiplyMatrices(n,Sr),da.matrixWorld=Qu,da.raycast(t,Ho);for(let a=0,o=Ho.length;a<o;a++){let l=Ho[a];l.instanceId=r,l.object=this,e.push(l)}Ho.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Fr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ca(new Float32Array(s*this.count),s,this.count,Fl,Mi));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bs=new ys,Up=new yt(.5,.5),Vo=new k,Ms=class{constructor(t=new Ri,e=new Ri,n=new Ri,s=new Ri,r=new Ri,a=new Ri){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=mi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],m=r[5],u=r[6],p=r[7],x=r[8],A=r[9],_=r[10],g=r[11],C=r[12],P=r[13],R=r[14],d=r[15];if(s[0].setComponents(c-a,p-f,g-x,d-C).normalize(),s[1].setComponents(c+a,p+f,g+x,d+C).normalize(),s[2].setComponents(c+o,p+m,g+A,d+P).normalize(),s[3].setComponents(c-o,p-m,g-A,d-P).normalize(),n)s[4].setComponents(l,u,_,R).normalize(),s[5].setComponents(c-l,p-u,g-_,d-R).normalize();else if(s[4].setComponents(c-l,p-u,g-_,d-R).normalize(),e===mi)s[5].setComponents(c+l,p+u,g+_,d+R).normalize();else if(e===Cr)s[5].setComponents(l,u,_,R).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Bs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Bs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Bs)}intersectsSprite(t){Bs.center.set(0,0,0);let e=Up.distanceTo(t.center);return Bs.radius=.7071067811865476+e,Bs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Bs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vo.x=s.normal.x>0?t.max.x:t.min.x,Vo.y=s.normal.y>0?t.max.y:t.min.y,Vo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tf=new Ke,hl=class i{constructor(){this.coordinateSystem=mi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];tf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ms),n[s].setFromProjectionMatrix(tf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ms),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Pa=class extends jn{constructor(t=[],e=Zs,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends jn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends jn{constructor(t,e,n=Pi,s,r,a,o=Bn,l=Bn,c,f=rs,m=1){if(f!==rs&&f!==cs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:m};super(u,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Pr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},La=class extends os{constructor(t,e=Pi,n=Zs,s,r,a=Bn,o=Bn,l,c=rs){let f={width:t,height:t,depth:1},m=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Na=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ki=class i extends zn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],m=[],u=0,p=0;x("z","y","x",-1,-1,n,e,t,a,r,0),x("z","y","x",1,-1,n,e,-t,a,r,1),x("x","z","y",1,1,t,n,e,s,a,2),x("x","z","y",1,-1,t,n,-e,s,a,3),x("x","y","z",1,-1,t,e,n,s,r,4),x("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(m,2));function x(A,_,g,C,P,R,d,I,y,M,D){let w=R/y,V=d/M,$=R/2,et=d/2,O=I/2,X=y+1,st=M+1,j=0,vt=0,nt=new k;for(let it=0;it<st;it++){let pt=it*V-et;for(let te=0;te<X;te++){let re=te*w-$;nt[A]=re*C,nt[_]=pt*P,nt[g]=O,c.push(nt.x,nt.y,nt.z),nt[A]=0,nt[_]=0,nt[g]=I>0?1:-1,f.push(nt.x,nt.y,nt.z),m.push(te/y),m.push(1-it/M),j+=1}}for(let it=0;it<M;it++)for(let pt=0;pt<y;pt++){let te=u+pt+X*it,re=u+pt+X*(it+1),at=u+(pt+1)+X*(it+1),Gt=u+(pt+1)+X*it;l.push(te,re,Gt),l.push(re,at,Gt),vt+=6}o.addGroup(p,vt,D),p+=vt,u+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Da=class i extends zn{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new k,f=new yt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let m=0,u=3;m<=e;m++,u+=3){let p=n+m/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("normal",new Je(o,3)),this.setAttribute("uv",new Je(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},_i=class i extends zn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],m=[],u=[],p=[],x=0,A=[],_=n/2,g=0;C(),a===!1&&(t>0&&P(!0),e>0&&P(!1)),this.setIndex(f),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function C(){let R=new k,d=new k,I=0,y=(e-t)/n;for(let M=0;M<=r;M++){let D=[],w=M/r,V=w*(e-t)+t;for(let $=0;$<=s;$++){let et=$/s,O=et*l+o,X=Math.sin(O),st=Math.cos(O);d.x=V*X,d.y=-w*n+_,d.z=V*st,m.push(d.x,d.y,d.z),R.set(X,y,st).normalize(),u.push(R.x,R.y,R.z),p.push(et,1-w),D.push(x++)}A.push(D)}for(let M=0;M<s;M++)for(let D=0;D<r;D++){let w=A[D][M],V=A[D+1][M],$=A[D+1][M+1],et=A[D][M+1];(t>0||D!==0)&&(f.push(w,V,et),I+=3),(e>0||D!==r-1)&&(f.push(V,$,et),I+=3)}c.addGroup(g,I,0),g+=I}function P(R){let d=x,I=new yt,y=new k,M=0,D=R===!0?t:e,w=R===!0?1:-1;for(let $=1;$<=s;$++)m.push(0,_*w,0),u.push(0,w,0),p.push(.5,.5),x++;let V=x;for(let $=0;$<=s;$++){let O=$/s*l+o,X=Math.cos(O),st=Math.sin(O);y.x=D*st,y.y=_*w,y.z=D*X,m.push(y.x,y.y,y.z),u.push(0,w,0),I.x=X*.5+.5,I.y=st*.5*w+.5,p.push(I.x,I.y),x++}for(let $=0;$<s;$++){let et=d+$,O=V+$;R===!0?f.push(O,O+1,et):f.push(O+1,O,et),M+=3}c.addGroup(g,M,R===!0?1:2),g+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Sn=class i extends _i{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Me("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let f=n[s],u=n[s+1]-f,p=(a-f)/u;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new yt:new k);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new k,s=[],r=[],a=[],o=new k,l=new Ke;for(let p=0;p<=t;p++){let x=p/t;s[p]=this.getTangentAt(x,new k)}r[0]=new k,a[0]=new k;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),m=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),m<=c&&(c=m,n.set(0,1,0)),u<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let x=Math.acos(Ge(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,x))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ge(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let x=1;x<=t;x++)r[x].applyMatrix4(l.makeRotationAxis(s[x],p*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Or=class extends li{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new yt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let f=Math.cos(this.aRotation),m=Math.sin(this.aRotation),u=l-this.aX,p=c-this.aY;l=u*f-p*m+this.aX,c=u*m+p*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ul=class extends Or{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $h(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,m){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,p=(o-a)/f-(l-a)/(f+m)+(l-o)/m;u*=f,p*=f,s(a,o,u,p)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var ef=new k,nf=new k,lh=new $h,ch=new $h,hh=new $h,Br=class extends li{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new k){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(nf.subVectors(s[0],s[1]).add(s[0]),c=nf);let m=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(ef.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=ef),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(m),p),A=Math.pow(m.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p);A<1e-4&&(A=1),x<1e-4&&(x=A),_<1e-4&&(_=A),lh.initNonuniformCatmullRom(c.x,m.x,u.x,f.x,x,A,_),ch.initNonuniformCatmullRom(c.y,m.y,u.y,f.y,x,A,_),hh.initNonuniformCatmullRom(c.z,m.z,u.z,f.z,x,A,_)}else this.curveType==="catmullrom"&&(lh.initCatmullRom(c.x,m.x,u.x,f.x,this.tension),ch.initCatmullRom(c.y,m.y,u.y,f.y,this.tension),hh.initCatmullRom(c.z,m.z,u.z,f.z,this.tension));return n.set(lh.calc(l),ch.calc(l),hh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new k().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function sf(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Fp(i,t){let e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function Bp(i,t){return i*i*t}function ga(i,t,e,n){return Fp(i,t)+Op(i,e)+Bp(i,n)}function zp(i,t){let e=1-i;return e*e*e*t}function kp(i,t){let e=1-i;return 3*e*e*i*t}function Gp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function xa(i,t,e,n,s){return zp(i,t)+kp(i,e)+Gp(i,n)+Hp(i,s)}var Ua=class extends li{constructor(t=new yt,e=new yt,n=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(t,s.x,r.x,a.x,o.x),xa(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zr=class extends li{constructor(t=new k,e=new k,n=new k,s=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(xa(t,s.x,r.x,a.x,o.x),xa(t,s.y,r.y,a.y,o.y),xa(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Fa=class extends li{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},kr=class extends li{constructor(t=new k,e=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new k){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new k){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oa=class extends li{constructor(t=new yt,e=new yt,n=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new yt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(t,s.x,r.x,a.x),ga(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hs=class extends li{constructor(t=new k,e=new k,n=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new k){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ga(t,s.x,r.x,a.x),ga(t,s.y,r.y,a.y),ga(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ba=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],f=s[a>s.length-2?s.length-1:a+1],m=s[a>s.length-3?s.length-1:a+2];return n.set(sf(o,l.x,c.x,f.x,m.x),sf(o,l.y,c.y,f.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:Br,CubicBezierCurve:Ua,CubicBezierCurve3:zr,EllipseCurve:Or,LineCurve:Fa,LineCurve3:kr,QuadraticBezierCurve:Oa,QuadraticBezierCurve3:Hs,SplineCurve:Ba}),dl=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let f=l[c];n&&n.equals(f)||(e.push(f),n=f)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ss=class extends dl{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Fa(this.currentPoint.clone(),new yt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Oa(this.currentPoint.clone(),new yt(t,e),new yt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ua(this.currentPoint.clone(),new yt(t,e),new yt(n,s),new yt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Ba(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(t+c,e+f,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Or(t,e,n,s,r,a,o,l);if(this.curves.length>0){let m=c.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(c);let f=c.getPoint(1);return this.currentPoint.copy(f),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ti=class extends Ss{constructor(t){super(t),this.uuid=Rs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Ss().fromJSON(s))}return this}};function Vp(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=sd(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=$p(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let f=o,m=l;for(let u=e;u<s;u+=e){let p=i[u],x=i[u+1];p<o&&(o=p),x<l&&(l=x),p>f&&(f=p),x>m&&(m=x)}c=Math.max(f-o,m-l),c=c!==0?32767/c:0}return za(r,a,e,o,l,c,0),a}function sd(i,t,e,n,s){let r;if(s===rm(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=rf(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=rf(a/n|0,i[a],i[a+1],r);return r&&Gr(r,r.next)&&(Ga(r),r=r.next),r}function Vs(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||gn(e.prev,e,e.next)===0)){if(Ga(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function za(i,t,e,n,s,r,a){if(!i)return;!a&&r&&jp(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?qp(i,n,s,r):Wp(i)){t.push(l.i,i.i,c.i),Ga(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Xp(Vs(i),t),za(i,t,e,n,s,r,2)):a===2&&Yp(i,t,e,n,s,r):za(Vs(i),t,e,n,s,r,1);break}}}function Wp(i){let t=i.prev,e=i,n=i.next;if(gn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,f=Math.min(s,r,a),m=Math.min(o,l,c),u=Math.max(s,r,a),p=Math.max(o,l,c),x=n.next;for(;x!==t;){if(x.x>=f&&x.x<=u&&x.y>=m&&x.y<=p&&ma(s,o,r,l,a,c,x.x,x.y)&&gn(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function qp(i,t,e,n){let s=i.prev,r=i,a=i.next;if(gn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,m=r.y,u=a.y,p=Math.min(o,l,c),x=Math.min(f,m,u),A=Math.max(o,l,c),_=Math.max(f,m,u),g=gh(p,x,t,e,n),C=gh(A,_,t,e,n),P=i.prevZ,R=i.nextZ;for(;P&&P.z>=g&&R&&R.z<=C;){if(P.x>=p&&P.x<=A&&P.y>=x&&P.y<=_&&P!==s&&P!==a&&ma(o,f,l,m,c,u,P.x,P.y)&&gn(P.prev,P,P.next)>=0||(P=P.prevZ,R.x>=p&&R.x<=A&&R.y>=x&&R.y<=_&&R!==s&&R!==a&&ma(o,f,l,m,c,u,R.x,R.y)&&gn(R.prev,R,R.next)>=0))return!1;R=R.nextZ}for(;P&&P.z>=g;){if(P.x>=p&&P.x<=A&&P.y>=x&&P.y<=_&&P!==s&&P!==a&&ma(o,f,l,m,c,u,P.x,P.y)&&gn(P.prev,P,P.next)>=0)return!1;P=P.prevZ}for(;R&&R.z<=C;){if(R.x>=p&&R.x<=A&&R.y>=x&&R.y<=_&&R!==s&&R!==a&&ma(o,f,l,m,c,u,R.x,R.y)&&gn(R.prev,R,R.next)>=0)return!1;R=R.nextZ}return!0}function Xp(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Gr(n,s)&&ad(n,e,e.next,s)&&ka(n,s)&&ka(s,n)&&(t.push(n.i,e.i,s.i),Ga(e),Ga(e.next),e=i=s),e=e.next}while(e!==i);return Vs(e)}function Yp(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&nm(a,o)){let l=od(a,o);a=Vs(a,a.next),l=Vs(l,l.next),za(a,t,e,n,s,r,0),za(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function $p(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=sd(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(em(c))}s.sort(Zp);for(let r=0;r<s.length;r++)e=Jp(s[r],e);return e}function Zp(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Jp(i,t){let e=Kp(i,t);if(!e)return t;let n=od(e,i);return Vs(n,n.next),Vs(e,e.next)}function Kp(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Gr(i,e))return e;do{if(Gr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,a=e.x<e.next.x?e:e.next,m===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&rd(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);ka(e,i)&&(m<f||m===f&&(e.x>a.x||e.x===a.x&&Qp(a,e)))&&(a=e,f=m)}e=e.next}while(e!==o);return a}function Qp(i,t){return gn(i.prev,i,t.prev)<0&&gn(t.next,i,i.next)<0}function jp(i,t,e,n){let s=i;do s.z===0&&(s.z=gh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,tm(s)}function tm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function gh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function em(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function rd(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function ma(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&rd(i,t,e,n,s,r,a,o)}function nm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!im(i,t)&&(ka(i,t)&&ka(t,i)&&sm(i,t)&&(gn(i.prev,i,t.prev)||gn(i,t.prev,t))||Gr(i,t)&&gn(i.prev,i,i.next)>0&&gn(t.prev,t,t.next)>0)}function gn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Gr(i,t){return i.x===t.x&&i.y===t.y}function ad(i,t,e,n){let s=qo(gn(i,t,e)),r=qo(gn(i,t,n)),a=qo(gn(e,n,i)),o=qo(gn(e,n,t));return!!(s!==r&&a!==o||s===0&&Wo(i,e,t)||r===0&&Wo(i,n,t)||a===0&&Wo(e,i,n)||o===0&&Wo(e,t,n))}function Wo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function qo(i){return i>0?1:i<0?-1:0}function im(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ad(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ka(i,t){return gn(i.prev,i,i.next)<0?gn(i,t,i.next)>=0&&gn(i,i.prev,t)>=0:gn(i,t,i.prev)<0||gn(i,i.next,t)<0}function sm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function od(i,t){let e=xh(i.i,i.x,i.y),n=xh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function rf(i,t,e,n){let s=xh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ga(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rm(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var _h=class{static triangulate(t,e,n=2){return Vp(t,e,n)}},zs=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];af(t),of(n,t);let a=t.length;e.forEach(af);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,of(n,e[l]);let o=_h.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function af(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function of(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ii=class i extends zn{constructor(t=new ti([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Je(s,3)),this.setAttribute("uv",new Je(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,f=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:p-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:am,P,R=!1,d,I,y,M;if(g){P=g.getSpacedPoints(f),R=!0,u=!1;let mt=g.isCatmullRomCurve3?g.closed:!1;d=g.computeFrenetFrames(f,mt),I=new k,y=new k,M=new k}u||(_=0,p=0,x=0,A=0);let D=o.extractPoints(c),w=D.shape,V=D.holes;if(!zs.isClockWise(w)){w=w.reverse();for(let mt=0,Ot=V.length;mt<Ot;mt++){let Ct=V[mt];zs.isClockWise(Ct)&&(V[mt]=Ct.reverse())}}function et(mt){let Ct=10000000000000001e-36,Wt=mt[0];for(let It=1;It<=mt.length;It++){let gt=It%mt.length,Zt=mt[gt],Ne=Zt.x-Wt.x,He=Zt.y-Wt.y,Ve=Ne*Ne+He*He,G=Math.max(Math.abs(Zt.x),Math.abs(Zt.y),Math.abs(Wt.x),Math.abs(Wt.y)),_n=Ct*G*G;if(Ve<=_n){mt.splice(gt,1),It--;continue}Wt=Zt}}et(w),V.forEach(et);let O=V.length,X=w;for(let mt=0;mt<O;mt++){let Ot=V[mt];w=w.concat(Ot)}function st(mt,Ot,Ct){return Ot||ye("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Ot,Ct)}let j=w.length;function vt(mt,Ot,Ct){let Wt,It,gt,Zt=mt.x-Ot.x,Ne=mt.y-Ot.y,He=Ct.x-mt.x,Ve=Ct.y-mt.y,G=Zt*Zt+Ne*Ne,_n=Zt*Ve-Ne*He;if(Math.abs(_n)>Number.EPSILON){let Ue=Math.sqrt(G),en=Math.sqrt(He*He+Ve*Ve),Bt=Ot.x-Ne/Ue,un=Ot.y+Zt/Ue,fe=Ct.x-Ve/en,ve=Ct.y+He/en,N=((fe-Bt)*Ve-(ve-un)*He)/(Zt*Ve-Ne*He);Wt=Bt+Zt*N-mt.x,It=un+Ne*N-mt.y;let T=Wt*Wt+It*It;if(T<=2)return new yt(Wt,It);gt=Math.sqrt(T/2)}else{let Ue=!1;Zt>Number.EPSILON?He>Number.EPSILON&&(Ue=!0):Zt<-Number.EPSILON?He<-Number.EPSILON&&(Ue=!0):Math.sign(Ne)===Math.sign(Ve)&&(Ue=!0),Ue?(Wt=-Ne,It=Zt,gt=Math.sqrt(G)):(Wt=Zt,It=Ne,gt=Math.sqrt(G/2))}return new yt(Wt/gt,It/gt)}let nt=[];for(let mt=0,Ot=X.length,Ct=Ot-1,Wt=mt+1;mt<Ot;mt++,Ct++,Wt++)Ct===Ot&&(Ct=0),Wt===Ot&&(Wt=0),nt[mt]=vt(X[mt],X[Ct],X[Wt]);let it=[],pt,te=nt.concat();for(let mt=0,Ot=O;mt<Ot;mt++){let Ct=V[mt];pt=[];for(let Wt=0,It=Ct.length,gt=It-1,Zt=Wt+1;Wt<It;Wt++,gt++,Zt++)gt===It&&(gt=0),Zt===It&&(Zt=0),pt[Wt]=vt(Ct[Wt],Ct[gt],Ct[Zt]);it.push(pt),te=te.concat(pt)}let re;if(_===0)re=zs.triangulateShape(X,V);else{let mt=[],Ot=[];for(let Ct=0;Ct<_;Ct++){let Wt=Ct/_,It=p*Math.cos(Wt*Math.PI/2),gt=x*Math.sin(Wt*Math.PI/2)+A;for(let Zt=0,Ne=X.length;Zt<Ne;Zt++){let He=st(X[Zt],nt[Zt],gt);me(He.x,He.y,-It),Wt===0&&mt.push(He)}for(let Zt=0,Ne=O;Zt<Ne;Zt++){let He=V[Zt];pt=it[Zt];let Ve=[];for(let G=0,_n=He.length;G<_n;G++){let Ue=st(He[G],pt[G],gt);me(Ue.x,Ue.y,-It),Wt===0&&Ve.push(Ue)}Wt===0&&Ot.push(Ve)}}re=zs.triangulateShape(mt,Ot)}let at=re.length,Gt=x+A;for(let mt=0;mt<j;mt++){let Ot=u?st(w[mt],te[mt],Gt):w[mt];R?(y.copy(d.normals[0]).multiplyScalar(Ot.x),I.copy(d.binormals[0]).multiplyScalar(Ot.y),M.copy(P[0]).add(y).add(I),me(M.x,M.y,M.z)):me(Ot.x,Ot.y,0)}for(let mt=1;mt<=f;mt++)for(let Ot=0;Ot<j;Ot++){let Ct=u?st(w[Ot],te[Ot],Gt):w[Ot];R?(y.copy(d.normals[mt]).multiplyScalar(Ct.x),I.copy(d.binormals[mt]).multiplyScalar(Ct.y),M.copy(P[mt]).add(y).add(I),me(M.x,M.y,M.z)):me(Ct.x,Ct.y,m/f*mt)}for(let mt=_-1;mt>=0;mt--){let Ot=mt/_,Ct=p*Math.cos(Ot*Math.PI/2),Wt=x*Math.sin(Ot*Math.PI/2)+A;for(let It=0,gt=X.length;It<gt;It++){let Zt=st(X[It],nt[It],Wt);me(Zt.x,Zt.y,m+Ct)}for(let It=0,gt=V.length;It<gt;It++){let Zt=V[It];pt=it[It];for(let Ne=0,He=Zt.length;Ne<He;Ne++){let Ve=st(Zt[Ne],pt[Ne],Wt);R?me(Ve.x,Ve.y+P[f-1].y,P[f-1].x+Ct):me(Ve.x,Ve.y,m+Ct)}}}Nt(),ue();function Nt(){let mt=s.length/3;if(u){let Ot=0,Ct=j*Ot;for(let Wt=0;Wt<at;Wt++){let It=re[Wt];an(It[2]+Ct,It[1]+Ct,It[0]+Ct)}Ot=f+_*2,Ct=j*Ot;for(let Wt=0;Wt<at;Wt++){let It=re[Wt];an(It[0]+Ct,It[1]+Ct,It[2]+Ct)}}else{for(let Ot=0;Ot<at;Ot++){let Ct=re[Ot];an(Ct[2],Ct[1],Ct[0])}for(let Ot=0;Ot<at;Ot++){let Ct=re[Ot];an(Ct[0]+j*f,Ct[1]+j*f,Ct[2]+j*f)}}n.addGroup(mt,s.length/3-mt,0)}function ue(){let mt=s.length/3,Ot=0;Ht(X,Ot),Ot+=X.length;for(let Ct=0,Wt=V.length;Ct<Wt;Ct++){let It=V[Ct];Ht(It,Ot),Ot+=It.length}n.addGroup(mt,s.length/3-mt,1)}function Ht(mt,Ot){let Ct=mt.length;for(;--Ct>=0;){let Wt=Ct,It=Ct-1;It<0&&(It=mt.length-1);for(let gt=0,Zt=f+_*2;gt<Zt;gt++){let Ne=j*gt,He=j*(gt+1),Ve=Ot+Wt+Ne,G=Ot+It+Ne,_n=Ot+It+He,Ue=Ot+Wt+He;ge(Ve,G,_n,Ue)}}}function me(mt,Ot,Ct){l.push(mt),l.push(Ot),l.push(Ct)}function an(mt,Ot,Ct){Le(mt),Le(Ot),Le(Ct);let Wt=s.length/3,It=C.generateTopUV(n,s,Wt-3,Wt-2,Wt-1);ze(It[0]),ze(It[1]),ze(It[2])}function ge(mt,Ot,Ct,Wt){Le(mt),Le(Ot),Le(Wt),Le(Ot),Le(Ct),Le(Wt);let It=s.length/3,gt=C.generateSideWallUV(n,s,It-6,It-3,It-2,It-1);ze(gt[0]),ze(gt[1]),ze(gt[3]),ze(gt[1]),ze(gt[2]),ze(gt[3])}function Le(mt){s.push(l[mt*3+0]),s.push(l[mt*3+1]),s.push(l[mt*3+2])}function ze(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return om(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new fl[s.type]().fromJSON(s)),new i(n,t.options)}},am={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],f=t[s*3+1];return[new yt(r,a),new yt(o,l),new yt(c,f)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],f=t[n*3+1],m=t[n*3+2],u=t[s*3],p=t[s*3+1],x=t[s*3+2],A=t[r*3],_=t[r*3+1],g=t[r*3+2];return Math.abs(o-f)<Math.abs(a-c)?[new yt(a,1-l),new yt(c,1-m),new yt(u,1-x),new yt(A,1-g)]:[new yt(o,1-l),new yt(f,1-m),new yt(p,1-x),new yt(_,1-g)]}};function om(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ws=class i extends zn{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ge(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],f=1/e,m=new k,u=new yt,p=new k,x=new k,A=new k,_=0,g=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:_=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,p.x=g*1,p.y=-_,p.z=g*0,A.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:A.normalize(),l.push(A.x,A.y,A.z);break;default:_=t[C+1].x-t[C].x,g=t[C+1].y-t[C].y,p.x=g*1,p.y=-_,p.z=g*0,x.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),l.push(p.x,p.y,p.z),A.copy(x)}for(let C=0;C<=e;C++){let P=n+C*f*s,R=Math.sin(P),d=Math.cos(P);for(let I=0;I<=t.length-1;I++){m.x=t[I].x*R,m.y=t[I].y,m.z=t[I].x*d,a.push(m.x,m.y,m.z),u.x=C/e,u.y=I/(t.length-1),o.push(u.x,u.y);let y=l[3*I+0]*R,M=l[3*I+1],D=l[3*I+0]*d;c.push(y,M,D)}}for(let C=0;C<e;C++)for(let P=0;P<t.length-1;P++){let R=P+C*t.length,d=R,I=R+t.length,y=R+t.length+1,M=R+1;r.push(d,I,M),r.push(y,M,I)}this.setIndex(r),this.setAttribute("position",new Je(a,3)),this.setAttribute("uv",new Je(o,2)),this.setAttribute("normal",new Je(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var vi=class i extends zn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,m=t/o,u=e/l,p=[],x=[],A=[],_=[];for(let g=0;g<f;g++){let C=g*u-a;for(let P=0;P<c;P++){let R=P*m-r;x.push(R,-C,0),A.push(0,0,1),_.push(P/o),_.push(1-g/l)}}for(let g=0;g<l;g++)for(let C=0;C<o;C++){let P=C+c*g,R=C+c*(g+1),d=C+1+c*(g+1),I=C+1+c*g;p.push(P,R,I),p.push(R,d,I)}this.setIndex(p),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(A,3)),this.setAttribute("uv",new Je(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Gi=class i extends zn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,f=[],m=new k,u=new k,p=[],x=[],A=[],_=[];for(let g=0;g<=n;g++){let C=[],P=g/n,R=a+P*o,d=t*Math.cos(R),I=Math.sqrt(t*t-d*d),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let M=0;M<=e;M++){let D=M/e,w=s+D*r;m.x=-I*Math.cos(w),m.y=d,m.z=I*Math.sin(w),x.push(m.x,m.y,m.z),u.copy(m).normalize(),A.push(u.x,u.y,u.z),_.push(D+y,1-P),C.push(c++)}f.push(C)}for(let g=0;g<n;g++)for(let C=0;C<e;C++){let P=f[g][C+1],R=f[g][C],d=f[g+1][C],I=f[g+1][C+1];(g!==0||a>0)&&p.push(P,R,I),(g!==n-1||l<Math.PI)&&p.push(R,d,I)}this.setIndex(p),this.setAttribute("position",new Je(x,3)),this.setAttribute("normal",new Je(A,3)),this.setAttribute("uv",new Je(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Qe=class i extends zn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],f=[],m=[],u=new k,p=new k,x=new k;for(let A=0;A<=n;A++){let _=a+A/n*o;for(let g=0;g<=s;g++){let C=g/s*r;p.x=(t+e*Math.cos(_))*Math.cos(C),p.y=(t+e*Math.cos(_))*Math.sin(C),p.z=e*Math.sin(_),c.push(p.x,p.y,p.z),u.x=t*Math.cos(C),u.y=t*Math.sin(C),x.subVectors(p,u).normalize(),f.push(x.x,x.y,x.z),m.push(g/s),m.push(A/n)}}for(let A=1;A<=n;A++)for(let _=1;_<=s;_++){let g=(s+1)*A+_-1,C=(s+1)*(A-1)+_-1,P=(s+1)*(A-1)+_,R=(s+1)*A+_;l.push(g,C,R),l.push(C,P,R)}this.setIndex(l),this.setAttribute("position",new Je(c,3)),this.setAttribute("normal",new Je(f,3)),this.setAttribute("uv",new Je(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var qs=class i extends zn{constructor(t=new Hs(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new k,l=new k,c=new yt,f=new k,m=[],u=[],p=[],x=[];A(),this.setIndex(x),this.setAttribute("position",new Je(m,3)),this.setAttribute("normal",new Je(u,3)),this.setAttribute("uv",new Je(p,2));function A(){for(let P=0;P<e;P++)_(P);_(r===!1?e:0),C(),g()}function _(P){f=t.getPointAt(P/e,f);let R=a.normals[P],d=a.binormals[P];for(let I=0;I<=s;I++){let y=I/s*Math.PI*2,M=Math.sin(y),D=-Math.cos(y);l.x=D*R.x+M*d.x,l.y=D*R.y+M*d.y,l.z=D*R.z+M*d.z,l.normalize(),u.push(l.x,l.y,l.z),o.x=f.x+n*l.x,o.y=f.y+n*l.y,o.z=f.z+n*l.z,m.push(o.x,o.y,o.z)}}function g(){for(let P=1;P<=e;P++)for(let R=1;R<=s;R++){let d=(s+1)*(P-1)+(R-1),I=(s+1)*P+(R-1),y=(s+1)*P+R,M=(s+1)*(P-1)+R;x.push(d,I,M),x.push(I,y,M)}}function C(){for(let P=0;P<=e;P++)for(let R=0;R<=s;R++)c.x=P/e,c.y=R/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new fl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ks(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(lf(s))s.isRenderTargetTexture?(Me("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(lf(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Yn(i){let t={};for(let e=0;e<i.length;e++){let n=Ks(i[e]);for(let s in n)t[s]=n[s]}return t}function lf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function lm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Zh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ye.workingColorSpace}var ld={clone:Ks,merge:Yn},cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Hi=class extends zi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=lm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ee().setHex(s.value);break;case"v2":this.uniforms[n].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new k().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},pl=class extends Hi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},An=class extends zi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Ha=class extends An{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ge(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ee(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ee(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ee(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){ks('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Va=class extends zi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ao,this.normalScale=new yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Cl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ml=class extends zi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},gl=class extends zi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xl=class extends bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:dh,endingEnd:dh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ph:r=t,o=2*e-n;break;case mh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ph:a=t,l=2*n-e;break;case mh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,m=this._offsetNext,u=this._weightPrev,p=this._weightNext,x=(n-e)/(s-e),A=x*x,_=A*x,g=-u*_+2*u*A-u*x,C=(1+u)*_+(-1.5-2*u)*A+(-.5+u)*x+1,P=(-1-p)*_+(1.5+p)*A+.5*x,R=p*_-p*A;for(let d=0;d!==o;++d)r[d]=g*a[f+d]+C*a[c+d]+P*a[l+d]+R*a[m+d];return r}},_l=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),m=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*m+a[l+u]*f;return r}},vl=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yl=class extends bs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,m=this.outTangents;if(!f||!m){let x=(n-e)/(s-e),A=1-x;for(let _=0;_!==o;++_)r[_]=a[c+_]*A+a[l+_]*x;return r}let u=o*2,p=t-1;for(let x=0;x!==o;++x){let A=a[c+x],_=a[l+x],g=p*u+x*2,C=m[g],P=m[g+1],R=t*u+x*2,d=f[R],I=f[R+1],y=fm(n,e,C,d,s);r[x]=cd(y,A,P,I,_)}return r}};function cd(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function um(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function fm(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=cd(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=um(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ci=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xo(t.settings)&&(n.settings={inTangents:br(t.settings.inTangents,Array),outTangents:br(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new vl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new yl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _a:e=this.InterpolantFactoryMethodDiscrete;break;case rl:e=this.InterpolantFactoryMethodLinear;break;case Zo:e=this.InterpolantFactoryMethodSmooth;break;case fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Me("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _a;case this.InterpolantFactoryMethodLinear:return rl;case this.InterpolantFactoryMethodSmooth:return Zo;case this.InterpolantFactoryMethodBezier:return fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xo(this.settings)&&(cf(this.settings.inTangents,t),cf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xo(this.settings)&&(hf(this.settings.inTangents,t),hf(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ye("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ye("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ye("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ye("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&mp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ye("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let m=o*n,u=m-n,p=m+n;for(let x=0;x!==n;++x){let A=e[m+x];if(A!==e[u+x]||A!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let m=o*n,u=a*n;for(let p=0;p!==n;++p)e[u+p]=e[m+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function cf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function hf(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=rl;var Es=class extends ci{constructor(t,e,n){super(t,e,n)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=_a;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Ml.prototype.ValueTypeName="color";var Sl=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};Sl.prototype.ValueTypeName="number";var bl=class extends bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},Wa=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Wa.prototype.ValueTypeName="quaternion";Wa.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends ci{constructor(t,e,n){super(t,e,n)}};Ts.prototype.ValueTypeName="string";Ts.prototype.ValueBufferType=Array;Ts.prototype.DefaultInterpolation=_a;Ts.prototype.InterpolantFactoryMethodLinear=void 0;Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends ci{constructor(t,e,n,s){super(t,e,n,s)}};El.prototype.ValueTypeName="vector";var Tl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,m){return c.push(f,m),this},this.removeHandler=function(f){let m=c.indexOf(f);return m!==-1&&c.splice(m,2),this},this.getHandler=function(f){for(let m=0,u=c.length;m<u;m+=2){let p=c[m],x=c[m+1];if(p.global&&(p.lastIndex=0),p.test(f))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},hd=new Tl,wl=class{constructor(t){this.manager=t!==void 0?t:hd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hr=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},qa=class extends Hr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ee(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},uh=new Ke,uf=new k,ff=new k,Xa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new yt(512,512),this.mapType=ei,this.map=null,this.mapPass=null,this.matrix=new Ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ms,this._frameExtents=new yt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;uf.setFromMatrixPosition(t.matrixWorld),e.position.copy(uf),ff.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ff),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(uh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Cr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Yo=new k,$o=new ai,Fi=new k,Ya=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ke,this.projectionMatrix=new Ke,this.projectionMatrixInverse=new Ke,this.coordinateSystem=mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Yo,$o,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,Fi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Yo,$o,Fi),Fi.x===1&&Fi.y===1&&Fi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yo,$o,Fi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vs=new k,df=new yt,pf=new yt,qn=class extends Ya{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(kc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vs.x,vs.y).multiplyScalar(-t/vs.z),vs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vs.x,vs.y).multiplyScalar(-t/vs.z)}getViewSize(t,e){return this.getViewBounds(t,df,pf),e.subVectors(pf,df)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var vh=class extends Xa{constructor(){super(new qn(90,1,.5,500)),this.isPointLightShadow=!0}},$a=class extends Hr{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Za=class extends Ya{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yh=class extends Xa{constructor(){super(new Za(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends Hr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Er=-90,Tr=1,Vr=class extends Nn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new qn(Er,Tr,t,e);s.layers=this.layers,this.add(s);let r=new qn(Er,Tr,t,e);r.layers=this.layers,this.add(r);let a=new qn(Er,Tr,t,e);a.layers=this.layers,this.add(a);let o=new qn(Er,Tr,t,e);o.layers=this.layers,this.add(o);let l=new qn(Er,Tr,t,e);l.layers=this.layers,this.add(l);let c=new qn(Er,Tr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===mi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,m=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=A,t.setRenderTarget(n,5,s),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(m,u,p),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Al=class extends qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Jh="\\[\\]\\.:\\/",dm=new RegExp("["+Jh+"]","g"),Kh="[^"+Jh+"]",pm="[^"+Jh.replace("\\.","")+"]",mm=/((?:WC+[\/:])*)/.source.replace("WC",Kh),gm=/(WCOD+)?/.source.replace("WCOD",pm),xm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Kh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Kh),vm=new RegExp("^"+mm+gm+xm+_m+"$"),ym=["material","materials","bones","map"],Mh=class{constructor(t,e,n){let s=n||fn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},fn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(dm,"")}static parseTrackName(t){let e=vm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ym.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Me("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ye("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ye("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ye("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ye("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ye("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ye("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ye("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ye("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};fn.Composite=Mh;fn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};fn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};fn.prototype.GetterByBindingType=[fn.prototype._getValue_direct,fn.prototype._getValue_array,fn.prototype._getValue_arrayElement,fn.prototype._getValue_toArray];fn.prototype.SetterByBindingTypeAndVersioning=[[fn.prototype._setValue_direct,fn.prototype._setValue_direct_setNeedsUpdate,fn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_array,fn.prototype._setValue_array_setNeedsUpdate,fn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_arrayElement,fn.prototype._setValue_arrayElement_setNeedsUpdate,fn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[fn.prototype._setValue_fromArray,fn.prototype._setValue_fromArray_setNeedsUpdate,fn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var g1=new Float32Array(1);var mf=new Ke,Ka=class{constructor(t,e,n=0,s=1/0){this.ray=new Ra(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Lr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ye("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return mf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(mf),this}intersectObject(t,e=!0,n=[]){return Sh(t,this,n,e),n.sort(gf),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,n,e);return n.sort(gf),n}};function gf(i,t){return i.distance-t.distance}function Sh(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sh(r[a],t,e,!0)}}var iu=class iu{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};iu.prototype.isMatrix2=!0;var bh=iu;function Qh(i,t,e,n){let s=Mm(n);switch(e){case Gh:return i*t;case Fl:return i*t/s.components*s.byteLength;case Ol:return i*t/s.components*s.byteLength;case As:return i*t*2/s.components*s.byteLength;case Bl:return i*t*2/s.components*s.byteLength;case Hh:return i*t*3/s.components*s.byteLength;case Ni:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case to:case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case no:case io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gl:case Vl:return Math.max(i,16)*Math.max(t,8)/4;case kl:case Hl:return Math.max(i,8)*Math.max(t,8)/2;case Wl:case ql:case Yl:case $l:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xl:case so:case Zl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Jl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ql:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case jl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case lc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case cc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case hc:case uc:case fc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case pc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ro:case mc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Mm(i){switch(i){case ei:case Oh:return{byteLength:1,components:1};case Yr:case Bh:case Li:return{byteLength:2,components:1};case Dl:case Ul:return{byteLength:2,components:4};case Pi:case Nl:case Mi:return{byteLength:4,components:1};case zh:case kh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Me("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ld(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Am(i){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,m=c.byteLength,u=i.createBuffer();i.bindBuffer(l,u),i.bufferData(l,c,f),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:m}}function n(o,l,c){let f=l.array,m=l.updateRanges;if(i.bindBuffer(c,o),m.length===0)i.bufferSubData(c,0,f);else{m.sort((p,x)=>p.start-x.start);let u=0;for(let p=1;p<m.length;p++){let x=m[u],A=m[p];A.start<=x.start+x.count+1?x.count=Math.max(x.count,A.start+A.count-x.start):(++u,m[u]=A)}m.length=u+1;for(let p=0,x=m.length;p<x;p++){let A=m[p];i.bufferSubData(c,A.start*f.BYTES_PER_ELEMENT,f,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Rm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Nm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dm=`#ifdef USE_AOMAP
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
#endif`,Um=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fm=`#ifdef USE_BATCHING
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
#endif`,Om=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,km=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gm=`#ifdef USE_IRIDESCENCE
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
#endif`,Hm=`#ifdef USE_BUMPMAP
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
#endif`,Vm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$m=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Km=`#define PI 3.141592653589793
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
} // validated`,Qm=`vec3 transformedNormal = objectNormal;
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
#endif`,jm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,e0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,i0="gl_FragColor = linearToOutputTexel( gl_FragColor );",s0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,r0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,o0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,h0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,u0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,f0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,d0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,m0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,g0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,v0=`#ifdef USE_ENVMAP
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
#endif`,y0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,M0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,S0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,b0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,E0=`PhysicalMaterial material;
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
#endif`,T0=`uniform sampler2D dfgLUT;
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
}`,w0=`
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
#endif`,A0=`#if defined( RE_IndirectDiffuse )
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
#endif`,R0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,C0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,I0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,P0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,N0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,D0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,U0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,F0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,O0=`#if defined( USE_POINTS_UV )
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
#endif`,B0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,z0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,k0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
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
#endif`,H0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,V0=`#ifdef USE_MORPHTARGETS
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
#endif`,W0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,X0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Z0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,J0=`#ifdef USE_NORMALMAP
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
#endif`,K0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Q0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,og=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ug=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fg=`float getShadowMask() {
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
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pg=`#ifdef USE_SKINNING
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
#endif`,mg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_g=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,vg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,yg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mg=`#ifdef USE_TRANSMISSION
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
#endif`,Sg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Eg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ag=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rg=`uniform sampler2D t2D;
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
}`,Cg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ig=`uniform float backgroundBlurriness;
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
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Dg=`#if DEPTH_PACKING == 3200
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
}`,Ug=`#define DISTANCE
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
}`,Fg=`#define DISTANCE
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
}`,Og=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zg=`uniform float scale;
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
}`,kg=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,Hg=`uniform vec3 diffuse;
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
}`,Vg=`#define LAMBERT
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
}`,Wg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Xg=`#define MATCAP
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
}`,Yg=`#define NORMAL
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
}`,$g=`#define NORMAL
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
}`,Zg=`#define PHONG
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define STANDARD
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
}`,Qg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,tx=`#define TOON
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
}`,ex=`uniform float size;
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
}`,nx=`uniform vec3 diffuse;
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
}`,ix=`#include <common>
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
}`,sx=`uniform vec3 color;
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
}`,rx=`uniform float rotation;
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
}`,ax=`uniform vec3 diffuse;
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
}`,Be={alphahash_fragment:Rm,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:Pm,alphatest_fragment:Lm,alphatest_pars_fragment:Nm,aomap_fragment:Dm,aomap_pars_fragment:Um,batching_pars_vertex:Fm,batching_vertex:Om,begin_vertex:Bm,beginnormal_vertex:zm,bsdfs:km,iridescence_fragment:Gm,bumpmap_pars_fragment:Hm,clipping_planes_fragment:Vm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:qm,clipping_planes_vertex:Xm,color_fragment:Ym,color_pars_fragment:$m,color_pars_vertex:Zm,color_vertex:Jm,common:Km,defaultnormal_vertex:Qm,displacementmap_pars_vertex:jm,displacementmap_vertex:t0,emissivemap_fragment:e0,emissivemap_pars_fragment:n0,colorspace_fragment:i0,colorspace_pars_fragment:s0,envmap_fragment:r0,envmap_common_pars_fragment:a0,envmap_pars_fragment:o0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:v0,envmap_vertex:c0,fog_vertex:h0,fog_pars_vertex:u0,fog_fragment:f0,fog_pars_fragment:d0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:m0,lights_lambert_fragment:g0,lights_lambert_pars_fragment:x0,lights_pars_begin:_0,lights_toon_fragment:y0,lights_toon_pars_fragment:M0,lights_phong_fragment:S0,lights_phong_pars_fragment:b0,lights_physical_fragment:E0,lights_physical_pars_fragment:T0,lights_fragment_begin:w0,lights_fragment_maps:A0,lights_fragment_end:R0,lightprobes_pars_fragment:C0,logdepthbuf_fragment:I0,logdepthbuf_pars_fragment:P0,logdepthbuf_pars_vertex:L0,logdepthbuf_vertex:N0,map_fragment:D0,map_pars_fragment:U0,map_particle_fragment:F0,map_particle_pars_fragment:O0,metalnessmap_fragment:B0,metalnessmap_pars_fragment:z0,morphinstance_vertex:k0,morphcolor_vertex:G0,morphnormal_vertex:H0,morphtarget_pars_vertex:V0,morphtarget_vertex:W0,normal_fragment_begin:q0,normal_fragment_maps:X0,normal_pars_fragment:Y0,normal_pars_vertex:$0,normal_vertex:Z0,normalmap_pars_fragment:J0,clearcoat_normal_fragment_begin:K0,clearcoat_normal_fragment_maps:Q0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:ag,roughnessmap_fragment:og,roughnessmap_pars_fragment:lg,shadowmap_pars_fragment:cg,shadowmap_pars_vertex:hg,shadowmap_vertex:ug,shadowmask_pars_fragment:fg,skinbase_vertex:dg,skinning_pars_vertex:pg,skinning_vertex:mg,skinnormal_vertex:gg,specularmap_fragment:xg,specularmap_pars_fragment:_g,tonemapping_fragment:vg,tonemapping_pars_fragment:yg,transmission_fragment:Mg,transmission_pars_fragment:Sg,uv_pars_fragment:bg,uv_pars_vertex:Eg,uv_vertex:Tg,worldpos_vertex:wg,background_vert:Ag,background_frag:Rg,backgroundCube_vert:Cg,backgroundCube_frag:Ig,cube_vert:Pg,cube_frag:Lg,depth_vert:Ng,depth_frag:Dg,distance_vert:Ug,distance_frag:Fg,equirect_vert:Og,equirect_frag:Bg,linedashed_vert:zg,linedashed_frag:kg,meshbasic_vert:Gg,meshbasic_frag:Hg,meshlambert_vert:Vg,meshlambert_frag:Wg,meshmatcap_vert:qg,meshmatcap_frag:Xg,meshnormal_vert:Yg,meshnormal_frag:$g,meshphong_vert:Zg,meshphong_frag:Jg,meshphysical_vert:Kg,meshphysical_frag:Qg,meshtoon_vert:jg,meshtoon_frag:tx,points_vert:ex,points_frag:nx,shadow_vert:ix,shadow_frag:sx,sprite_vert:rx,sprite_frag:ax},qt={common:{diffuse:{value:new Ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ae}},envmap:{envMap:{value:null},envMapRotation:{value:new Ae},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ae},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0},uvTransform:{value:new Ae}},sprite:{diffuse:{value:new Ee(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ae},alphaMap:{value:null},alphaMapTransform:{value:new Ae},alphaTest:{value:0}}},qi={basic:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:Be.meshbasic_vert,fragmentShader:Be.meshbasic_frag},lambert:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)},envMapIntensity:{value:1}}]),vertexShader:Be.meshlambert_vert,fragmentShader:Be.meshlambert_frag},phong:{uniforms:Yn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)},specular:{value:new Ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Be.meshphong_vert,fragmentShader:Be.meshphong_frag},standard:{uniforms:Yn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag},toon:{uniforms:Yn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Ee(0)}}]),vertexShader:Be.meshtoon_vert,fragmentShader:Be.meshtoon_frag},matcap:{uniforms:Yn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:Be.meshmatcap_vert,fragmentShader:Be.meshmatcap_frag},points:{uniforms:Yn([qt.points,qt.fog]),vertexShader:Be.points_vert,fragmentShader:Be.points_frag},dashed:{uniforms:Yn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Be.linedashed_vert,fragmentShader:Be.linedashed_frag},depth:{uniforms:Yn([qt.common,qt.displacementmap]),vertexShader:Be.depth_vert,fragmentShader:Be.depth_frag},normal:{uniforms:Yn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:Be.meshnormal_vert,fragmentShader:Be.meshnormal_frag},sprite:{uniforms:Yn([qt.sprite,qt.fog]),vertexShader:Be.sprite_vert,fragmentShader:Be.sprite_frag},background:{uniforms:{uvTransform:{value:new Ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Be.background_vert,fragmentShader:Be.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ae}},vertexShader:Be.backgroundCube_vert,fragmentShader:Be.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Be.cube_vert,fragmentShader:Be.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Be.equirect_vert,fragmentShader:Be.equirect_frag},distance:{uniforms:Yn([qt.common,qt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Be.distance_vert,fragmentShader:Be.distance_frag},shadow:{uniforms:Yn([qt.lights,qt.fog,{color:{value:new Ee(0)},opacity:{value:1}}]),vertexShader:Be.shadow_vert,fragmentShader:Be.shadow_frag}};qi.physical={uniforms:Yn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ae},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ae},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ae},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ae},sheen:{value:0},sheenColor:{value:new Ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ae},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ae},attenuationDistance:{value:0},attenuationColor:{value:new Ee(0)},specularColor:{value:new Ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ae},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ae}}]),vertexShader:Be.meshphysical_vert,fragmentShader:Be.meshphysical_frag};var xc={r:0,b:0,g:0},ox=new Ke,Nd=new Ae;Nd.set(-1,0,0,0,1,0,0,0,1);function lx(i,t,e,n,s,r){let a=new Ee(0),o=s===!0?0:1,l,c,f=null,m=0,u=null;function p(C){let P=C.isScene===!0?C.background:null;if(P&&P.isTexture){let R=C.backgroundBlurriness>0;P=t.get(P,R)}return P}function x(C){let P=!1,R=p(C);R===null?_(a,o):R&&R.isColor&&(_(R,1),P=!0);let d=i.xr.getEnvironmentBlendMode();d==="additive"?e.buffers.color.setClear(0,0,0,1,r):d==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function A(C,P){let R=p(P);R&&R.isCubeTexture?(c===void 0&&(c=new Oe(new ki(1,1,1),new Hi({name:"BackgroundCubeMaterial",uniforms:Ks(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:Gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(d,I,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=R,c.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(ox.makeRotationFromEuler(P.backgroundRotation)).transpose(),R.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nd),c.material.toneMapped=Ye.getTransfer(R.colorSpace)!==tn,(f!==R||m!==R.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=R,m=R.version,u=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):R&&R.isTexture&&(l===void 0&&(l=new Oe(new vi(2,2),new Hi({name:"BackgroundMaterial",uniforms:Ks(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=R,l.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,l.material.toneMapped=Ye.getTransfer(R.colorSpace)!==tn,R.matrixAutoUpdate===!0&&R.updateMatrix(),l.material.uniforms.uvTransform.value.copy(R.matrix),(f!==R||m!==R.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,f=R,m=R.version,u=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function _(C,P){C.getRGB(xc,Zh(i)),e.buffers.color.setClear(xc.r,xc.g,xc.b,P,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(C,P=1){a.set(C),o=P,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(C){o=C,_(a,o)},render:x,addToRenderList:A,dispose:g}}function cx(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(V,$,et,O,X){let st=!1,j=m(V,O,et,$);r!==j&&(r=j,c(r.object)),st=p(V,O,et,X),st&&x(V,O,et,X),X!==null&&t.update(X,i.ELEMENT_ARRAY_BUFFER),(st||a)&&(a=!1,R(V,$,et,O),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function l(){return i.createVertexArray()}function c(V){return i.bindVertexArray(V)}function f(V){return i.deleteVertexArray(V)}function m(V,$,et,O){let X=O.wireframe===!0,st=n[$.id];st===void 0&&(st={},n[$.id]=st);let j=V.isInstancedMesh===!0?V.id:0,vt=st[j];vt===void 0&&(vt={},st[j]=vt);let nt=vt[et.id];nt===void 0&&(nt={},vt[et.id]=nt);let it=nt[X];return it===void 0&&(it=u(l()),nt[X]=it),it}function u(V){let $=[],et=[],O=[];for(let X=0;X<e;X++)$[X]=0,et[X]=0,O[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:$,enabledAttributes:et,attributeDivisors:O,object:V,attributes:{},index:null}}function p(V,$,et,O){let X=r.attributes,st=$.attributes,j=0,vt=et.getAttributes();for(let nt in vt)if(vt[nt].location>=0){let pt=X[nt],te=st[nt];if(te===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(te=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(te=V.instanceColor)),pt===void 0||pt.attribute!==te||te&&pt.data!==te.data)return!0;j++}return r.attributesNum!==j||r.index!==O}function x(V,$,et,O){let X={},st=$.attributes,j=0,vt=et.getAttributes();for(let nt in vt)if(vt[nt].location>=0){let pt=st[nt];pt===void 0&&(nt==="instanceMatrix"&&V.instanceMatrix&&(pt=V.instanceMatrix),nt==="instanceColor"&&V.instanceColor&&(pt=V.instanceColor));let te={};te.attribute=pt,pt&&pt.data&&(te.data=pt.data),X[nt]=te,j++}r.attributes=X,r.attributesNum=j,r.index=O}function A(){let V=r.newAttributes;for(let $=0,et=V.length;$<et;$++)V[$]=0}function _(V){g(V,0)}function g(V,$){let et=r.newAttributes,O=r.enabledAttributes,X=r.attributeDivisors;et[V]=1,O[V]===0&&(i.enableVertexAttribArray(V),O[V]=1),X[V]!==$&&(i.vertexAttribDivisor(V,$),X[V]=$)}function C(){let V=r.newAttributes,$=r.enabledAttributes;for(let et=0,O=$.length;et<O;et++)$[et]!==V[et]&&(i.disableVertexAttribArray(et),$[et]=0)}function P(V,$,et,O,X,st,j){j===!0?i.vertexAttribIPointer(V,$,et,X,st):i.vertexAttribPointer(V,$,et,O,X,st)}function R(V,$,et,O){A();let X=O.attributes,st=et.getAttributes(),j=$.defaultAttributeValues;for(let vt in st){let nt=st[vt];if(nt.location>=0){let it=X[vt];if(it===void 0&&(vt==="instanceMatrix"&&V.instanceMatrix&&(it=V.instanceMatrix),vt==="instanceColor"&&V.instanceColor&&(it=V.instanceColor)),it!==void 0){let pt=it.normalized,te=it.itemSize,re=t.get(it);if(re===void 0)continue;let at=re.buffer,Gt=re.type,Nt=re.bytesPerElement,ue=Gt===i.INT||Gt===i.UNSIGNED_INT||it.gpuType===Nl;if(it.isInterleavedBufferAttribute){let Ht=it.data,me=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,an=it.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let ge=0;ge<nt.locationSize;ge++)g(nt.location+ge,Ht.meshPerAttribute);V.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let ge=0;ge<nt.locationSize;ge++)_(nt.location+ge);i.bindBuffer(i.ARRAY_BUFFER,at);for(let ge=0;ge<nt.locationSize;ge++)P(nt.location+ge,te/nt.locationSize,Gt,pt,me*Nt,(an+te/nt.locationSize*ge)*Nt,ue)}else{if(it.isInstancedBufferAttribute){for(let Ht=0;Ht<nt.locationSize;Ht++)g(nt.location+Ht,it.meshPerAttribute);V.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Ht=0;Ht<nt.locationSize;Ht++)_(nt.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,at);for(let Ht=0;Ht<nt.locationSize;Ht++)P(nt.location+Ht,te/nt.locationSize,Gt,pt,te*Nt,te/nt.locationSize*Ht*Nt,ue)}}else if(j!==void 0){let pt=j[vt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(nt.location,pt);break;case 3:i.vertexAttrib3fv(nt.location,pt);break;case 4:i.vertexAttrib4fv(nt.location,pt);break;default:i.vertexAttrib1fv(nt.location,pt)}}}}C()}function d(){D();for(let V in n){let $=n[V];for(let et in $){let O=$[et];for(let X in O){let st=O[X];for(let j in st)f(st[j].object),delete st[j];delete O[X]}}delete n[V]}}function I(V){if(n[V.id]===void 0)return;let $=n[V.id];for(let et in $){let O=$[et];for(let X in O){let st=O[X];for(let j in st)f(st[j].object),delete st[j];delete O[X]}}delete n[V.id]}function y(V){for(let $ in n){let et=n[$];for(let O in et){let X=et[O];if(X[V.id]===void 0)continue;let st=X[V.id];for(let j in st)f(st[j].object),delete st[j];delete X[V.id]}}}function M(V){for(let $ in n){let et=n[$],O=V.isInstancedMesh===!0?V.id:0,X=et[O];if(X!==void 0){for(let st in X){let j=X[st];for(let vt in j)f(j[vt].object),delete j[vt];delete X[st]}delete et[O],Object.keys(et).length===0&&delete n[$]}}}function D(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:w,dispose:d,releaseStatesOfGeometry:I,releaseStatesOfObject:M,releaseStatesOfProgram:y,initAttributes:A,enableAttribute:_,disableUnusedAttributes:C}}function hx(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let u=0;for(let p=0;p<f;p++)u+=c[p];e.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ux(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Ni&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let M=y===Li&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==ei&&y!==Mi&&!M&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Me("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Me("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Me("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),P=i.getParameter(i.MAX_VARYING_VECTORS),R=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),d=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:m,maxTextures:p,maxVertexTextures:x,maxTextureSize:A,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:C,maxVaryings:P,maxFragmentUniforms:R,maxSamples:d,samples:I}}function fx(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Ri,o=new Ae,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,u){let p=m.length!==0||u||n!==0||s;return s=u,n=m.length,p},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,u){e=f(m,u,0)},this.setState=function(m,u,p){let x=m.clippingPlanes,A=m.clipIntersection,_=m.clipShadows,g=i.get(m);if(!s||x===null||x.length===0||r&&!_)r?f(null):c();else{let C=r?0:n,P=C*4,R=g.clippingState||null;l.value=R,R=f(x,u,P,p);for(let d=0;d!==P;++d)R[d]=e[d];g.clippingState=R,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=C}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(m,u,p,x){let A=m!==null?m.length:0,_=null;if(A!==0){if(_=l.value,x!==!0||_===null){let g=p+A*4,C=u.matrixWorldInverse;o.getNormalMatrix(C),(_===null||_.length<g)&&(_=new Float32Array(g));for(let P=0,R=p;P!==A;++P,R+=4)a.copy(m[P]).applyMatrix4(C,o),a.normal.toArray(_,R),_[R+3]=a.constant}l.value=_,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,_}}var co=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ki(5,5,5),r=new Hi({name:"CubemapFromEquirect",uniforms:Ks(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Gn,blending:Ys});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===ls&&(e.minFilter=Qn),new Vr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ud=256,dx=3,px=20,Dd=256,Ud=16,mx=3,gx=new k,xx=new Ee,Zr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vr(1,10,null),this._boxMesh=new Oe(new ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=gx}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,u=l.autoClearColor,p=l.autoClearDepth,x=l.autoClearStencil,A=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,A===null&&(t.background=l.getClearColor(xx));let _=new Vr(n,s,f);return _.position.copy(o),_.update(l,t),l.autoClear=m,l.autoClearColor=u,l.autoClearDepth=p,l.autoClearStencil=x,t.background=A,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(ud,jf(t))}_fromTexture(t,e){t.mapping===Zs||t.mapping===Xr?this._setSize(t.image.length===0?ud:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=fd(t,!1,!1),n=Math.log2(t)-dx;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=fd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Zs||t.mapping===Xr?(this._cubemapMaterial===null&&(this._cubemapMaterial=pd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=dd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_x(),this._integrationMaterial=vx());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Ud);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-mx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=yx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function fd(i,t,e){return new co(i,{minFilter:ls,generateMipmaps:t,type:Li,colorSpace:va,depthBuffer:e})}function ho(i,t,e){return new Hi({name:i,uniforms:t,vertexShader:Be.cube_vert,fragmentShader:e,side:Gn,blending:Ys,depthTest:!1,depthWrite:!1})}function _x(){return ho("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Dd}u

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
	`)}function vx(){return ho("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ud}},`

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
	`)}function yx(){return ho("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${px}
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
	`)}function dd(){return ho("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function pd(){return ho("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(u,p=!1){return u==null?null:p?a(u):r(u)}function r(u){if(u&&u.isTexture){let p=u.mapping;if(p===Il||p===Pl)if(t.has(u)){let x=t.get(u).texture;return o(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let A=new co(x.height);return A.fromEquirectangularTexture(i,u),t.set(u,A),u.addEventListener("dispose",c),o(A.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let p=u.mapping,x=p===Il||p===Pl,A=p===Zs||p===Xr;if(x||A){let _=e.get(u),g=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return n===null&&(n=new Zr(i)),_=x?n.fromEquirectangular(u,_):n.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),_.texture;if(_!==void 0)return _.texture;{let C=u.image;return x&&C&&C.height>0||A&&C&&l(C)?(n===null&&(n=new Zr(i)),_=x?n.fromEquirectangular(u):n.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,e.set(u,_),u.addEventListener("dispose",f),_.texture):null}}}return u}function o(u,p){return p===Il?u.mapping=Zs:p===Pl&&(u.mapping=Xr),u}function l(u){let p=0,x=6;for(let A=0;A<x;A++)u[A]!==void 0&&p++;return p===x}function c(u){let p=u.target;p.removeEventListener("dispose",c);let x=t.get(p);x!==void 0&&(t.delete(p),x.dispose())}function f(u){let p=u.target;p.removeEventListener("dispose",f);let x=e.get(p);x!==void 0&&(e.delete(p),x.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function Sx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("WebGLRenderer: "+n+" extension not supported."),s}}}function bx(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function o(x){l(x.target)}function l(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",o),delete s[x.id],a.unregister(x);let A=r.get(x);A&&(t.remove(A),r.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,A){return s[A.id]!==void 0||(A.addEventListener("dispose",o),s[A.id]=new WeakRef(A),a.register(A,A.id,A),e.memory.geometries++),A}function f(x){let A=x.attributes;for(let _ in A)t.update(A[_],i.ARRAY_BUFFER)}function m(x){let A=x.index,_=x.attributes.position,g=0;if(_===void 0)return;let C=A!==null?A.array.length:_.array.length/3-1,P=_.count>=65535?Ta:Ea,R=new P(Math.ceil(C/3)*6,1),d=R.array;if(A!==null){let y=A.array;g=A.version;for(let M=0,D=0;M<C;M+=3){let w=y[M+0],V=y[M+1],$=y[M+2];d[D++]=w,d[D++]=V,d[D++]=V,d[D++]=$,d[D++]=$,d[D++]=w}}else{g=_.version;for(let y=0,M=0;y<C;y+=3){let D=y+0,w=y+1,V=y+2;d[M++]=D,d[M++]=w,d[M++]=w,d[M++]=V,d[M++]=V,d[M++]=D}}R.version=g;let I=r.get(x);I&&t.remove(I),r.set(x,R)}function u(x){let A=r.get(x);if(A){let _=x.index;_!==null&&A.version<_.version&&m(x)}else m(x);return r.get(x)}function p(){for(let x in s){let A=s[x].deref();A!==void 0&&l(A)}}return{get:c,update:f,getWireframeAttribute:u,dispose:p}}function Ex(i,t,e){let n;function s(m){n=m}let r,a;function o(m){r=m.type,a=m.bytesPerElement}function l(m,u){i.drawElements(n,u,r,m*a),e.update(u,n,1)}function c(m,u,p){p!==0&&(i.drawElementsInstanced(n,u,r,m*a,p),e.update(u,n,p))}function f(m,u,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,m,0,p);let A=0;for(let _=0;_<p;_++)A+=u[_];e.update(A,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function Tx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ye("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wx(i,t,e){let n=new WeakMap,s=new pn;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,m=f!==void 0?f.length:0,u=n.get(o);if(u===void 0||u.count!==m){let D=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,_=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],C=o.morphAttributes.color||[],P=0;p===!0&&(P=1),x===!0&&(P=2),A===!0&&(P=3);let R=o.attributes.position.count*P,d=1;R>t.maxTextureSize&&(d=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);let I=new Float32Array(R*d*4*m),y=new ba(I,R,d,m);y.type=Mi,y.needsUpdate=!0;let M=P*4;for(let w=0;w<m;w++){let V=_[w],$=g[w],et=C[w],O=R*d*4*w;for(let X=0;X<V.count;X++){let st=X*M;p===!0&&(s.fromBufferAttribute(V,X),I[O+st+0]=s.x,I[O+st+1]=s.y,I[O+st+2]=s.z,I[O+st+3]=0),x===!0&&(s.fromBufferAttribute($,X),I[O+st+4]=s.x,I[O+st+5]=s.y,I[O+st+6]=s.z,I[O+st+7]=0),A===!0&&(s.fromBufferAttribute(et,X),I[O+st+8]=s.x,I[O+st+9]=s.y,I[O+st+10]=s.z,I[O+st+11]=et.itemSize===4?s.w:1)}}u={count:m,texture:y,size:new yt(R,d)},n.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<c.length;A++)p+=c[A];let x=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Ax(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,m=c.geometry,u=t.get(c,m);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==f&&(p.update(),r.set(p,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Rx={[Ih]:"LINEAR_TONE_MAPPING",[Ph]:"REINHARD_TONE_MAPPING",[Lh]:"CINEON_TONE_MAPPING",[Qa]:"ACES_FILMIC_TONE_MAPPING",[Dh]:"AGX_TONE_MAPPING",[Uh]:"NEUTRAL_TONE_MAPPING",[Nh]:"CUSTOM_TONE_MAPPING"};function Cx(i,t,e,n,s,r){let a=new oi(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new zn;f.setAttribute("position",new Je([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Je([0,2,0,0,2,0],2));let m=new pl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Oe(f,m),p=new Za(-1,1,1,-1,0,1),x=null,A=null,_=!1,g,C=null,P=[],R=!1;this.setSize=function(d,I){a.setSize(d,I),o!==null&&o.setSize(d,I),l!==null&&l.setSize(d,I);for(let y=0;y<P.length;y++){let M=P[y];M.setSize&&M.setSize(d,I)}},this.setEffects=function(d){P=d,R=P.length>0&&P[0].isRenderPass===!0;let I=a.width,y=a.height;P.length>0&&o===null&&(o=new oi(I,y,{type:Li,depthBuffer:!1,stencilBuffer:!1}),l=new oi(I,y,{type:Li,depthBuffer:!1,stencilBuffer:!1}));let M=s===!0&&P.some(D=>D.needsDepthTexture===!0);M!==(a.depthTexture!==null)&&(M===!0&&c===null&&(c=new os(I,y),r===!0&&(c.format=cs,c.type=Js)),a.dispose(),a.depthTexture=M?c:null,a.resolveDepthBuffer=M,a.storeMultisampledDepthBuffer=M);for(let D=0;D<P.length;D++){let w=P[D];w.setSize&&w.setSize(I,y),M&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(c)}},this.begin=function(d,I){if(_||d.toneMapping===Vi&&P.length===0)return!1;if(C=I,I!==null){let y=I.width,M=I.height;(a.width!==y||a.height!==M)&&this.setSize(y,M)}return R===!1&&d.setRenderTarget(a),g=d.toneMapping,d.toneMapping=Vi,!0},this.hasRenderPass=function(){return R},this.end=function(d,I){d.toneMapping=g,_=!0;let y=a,M=o;for(let D=0;D<P.length;D++){let w=P[D];w.enabled!==!1&&(w.render(d,M,y,I),w.needsSwap!==!1&&(y=M,M=M===o?l:o))}if(x!==d.outputColorSpace||A!==d.toneMapping){x=d.outputColorSpace,A=d.toneMapping,m.defines={},Ye.getTransfer(x)===tn&&(m.defines.SRGB_TRANSFER="");let D=Rx[A];D&&(m.defines[D]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=y.texture,d.setRenderTarget(C),d.render(u,p),C=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),m.dispose()}}var Fd=new jn,Od=new os(1,1),Bd=new La(1),zd=new ba,kd=new cl,Gd=new Pa,md=[],gd=[],xd=new Float32Array(16),_d=new Float32Array(9),vd=new Float32Array(4);function Jr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=md[s];if(r===void 0&&(r=new Float32Array(s),md[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Dn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Un(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function yc(i,t){let e=gd[t];e===void 0&&(e=new Int32Array(t),gd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ix(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2fv(this.addr,t),Un(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Dn(e,t))return;i.uniform3fv(this.addr,t),Un(e,t)}}function Nx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4fv(this.addr,t),Un(e,t)}}function Dx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;vd.set(n),i.uniformMatrix2fv(this.addr,!1,vd),Un(e,n)}}function Ux(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;_d.set(n),i.uniformMatrix3fv(this.addr,!1,_d),Un(e,n)}}function Fx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Dn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Un(e,t)}else{if(Dn(e,n))return;xd.set(n),i.uniformMatrix4fv(this.addr,!1,xd),Un(e,n)}}function Ox(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Bx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2iv(this.addr,t),Un(e,t)}}function zx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3iv(this.addr,t),Un(e,t)}}function kx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4iv(this.addr,t),Un(e,t)}}function Gx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Hx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Dn(e,t))return;i.uniform2uiv(this.addr,t),Un(e,t)}}function Vx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Dn(e,t))return;i.uniform3uiv(this.addr,t),Un(e,t)}}function Wx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Dn(e,t))return;i.uniform4uiv(this.addr,t),Un(e,t)}}function Mc(i){return i.version===0&&(i.compareFunction=qh,i.needsUpdate=!0),i}function qx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Mc(Od):r=Fd,e.setTexture2D(t||r,s)}function Xx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||kd,s)}function Yx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Mc(Bd):r=Gd,e.setTextureCube(t||r,s)}function $x(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zd,s)}function Zx(i){switch(i){case 5126:return Ix;case 35664:return Px;case 35665:return Lx;case 35666:return Nx;case 35674:return Dx;case 35675:return Ux;case 35676:return Fx;case 5124:case 35670:return Ox;case 35667:case 35671:return Bx;case 35668:case 35672:return zx;case 35669:case 35673:return kx;case 5125:return Gx;case 36294:return Hx;case 36295:return Vx;case 36296:return Wx;case 35678:case 36198:case 36298:case 36306:case 35682:return qx;case 35679:case 36299:case 36307:return Xx;case 35680:case 36300:case 36308:case 36293:return Yx;case 36289:case 36303:case 36311:case 36292:return $x}}function Jx(i,t){i.uniform1fv(this.addr,t)}function Kx(i,t){let e=Jr(t,this.size,2);i.uniform2fv(this.addr,e)}function Qx(i,t){let e=Jr(t,this.size,3);i.uniform3fv(this.addr,e)}function jx(i,t){let e=Jr(t,this.size,4);i.uniform4fv(this.addr,e)}function t_(i,t){let e=Jr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function e_(i,t){let e=Jr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function n_(i,t){let e=Jr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function i_(i,t){i.uniform1iv(this.addr,t)}function s_(i,t){i.uniform2iv(this.addr,t)}function r_(i,t){i.uniform3iv(this.addr,t)}function a_(i,t){i.uniform4iv(this.addr,t)}function o_(i,t){i.uniform1uiv(this.addr,t)}function l_(i,t){i.uniform2uiv(this.addr,t)}function c_(i,t){i.uniform3uiv(this.addr,t)}function h_(i,t){i.uniform4uiv(this.addr,t)}function u_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Mc(Od):a=Fd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function f_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kd,r[a])}function d_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Mc(Bd):a=Gd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function p_(i,t,e){let n=this.cache,s=t.length,r=yc(e,s);Dn(n,r)||(i.uniform1iv(this.addr,r),Un(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zd,r[a])}function m_(i){switch(i){case 5126:return Jx;case 35664:return Kx;case 35665:return Qx;case 35666:return jx;case 35674:return t_;case 35675:return e_;case 35676:return n_;case 5124:case 35670:return i_;case 35667:case 35671:return s_;case 35668:case 35672:return r_;case 35669:case 35673:return a_;case 5125:return o_;case 36294:return l_;case 36295:return c_;case 36296:return h_;case 35678:case 36198:case 36298:case 36306:case 35682:return u_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return d_;case 36289:case 36303:case 36311:case 36292:return p_}}var au=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Zx(e.type)}},ou=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=m_(e.type)}},lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},su=/(\w+)(\])?(\[|\.)?/g;function yd(i,t){i.seq.push(t),i.map[t.id]=t}function g_(i,t,e){let n=i.name,s=n.length;for(su.lastIndex=0;;){let r=su.exec(n),a=su.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){yd(e,c===void 0?new au(o,i,t):new ou(o,i,t));break}else{let m=e.map[o];m===void 0&&(m=new lu(o),yd(e,m)),e=m}}}var $r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);g_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Md(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var x_=37297,__=0;function v_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Sd=new Ae;function y_(i){Ye._getMatrix(Sd,Ye.workingColorSpace,i);let t=`mat3( ${Sd.elements.map(e=>e.toFixed(4))} )`;switch(Ye.getTransfer(i)){case ya:return[t,"LinearTransferOETF"];case tn:return[t,"sRGBTransferOETF"];default:return Me("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function bd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+v_(i.getShaderSource(t),o)}else return r}function M_(i,t){let e=y_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var S_={[Ih]:"Linear",[Ph]:"Reinhard",[Lh]:"Cineon",[Qa]:"ACESFilmic",[Dh]:"AgX",[Uh]:"Neutral",[Nh]:"Custom"};function b_(i,t){let e=S_[t];return e===void 0?(Me("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _c=new k;function E_(){Ye.getLuminanceCoefficients(_c);let i=_c.x.toFixed(4),t=_c.y.toFixed(4),e=_c.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function T_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function w_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function A_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function lo(i){return i!==""}function Ed(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Td(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var R_=/^[ \t]*#include +<([\w\d./]+)>/gm;function cu(i){return i.replace(R_,C_)}function C_(i,t){let e=Be[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return cu(e)}var I_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wd(i){return i.replace(I_,P_)}function P_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ad(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var L_={[Xs]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function N_(i){return L_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var D_={[Xr]:"ENVMAP_MODE_REFRACTION"};function U_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":D_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var F_={[Cl]:"ENVMAP_BLENDING_MULTIPLY",[Bf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function O_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":F_[i.combine]||"ENVMAP_BLENDING_NONE"}function B_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=N_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=U_(e),m=O_(e),u=T_(e),p=w_(r),x=s.createProgram(),A,_,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(A=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),A.length>0&&(A+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(lo).join(`
`),_.length>0&&(_+=`
`)):(A=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),_=[Ad(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?Be.tonemapping_pars_fragment:"",e.toneMapping!==Vi?b_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Be.colorspace_pars_fragment,M_("linearToOutputTexel",e.outputColorSpace),E_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lo).join(`
`)),a=cu(a),a=Ed(a,e),a=Td(a,e),o=cu(o),o=Ed(o,e),o=Td(o,e),a=wd(a),o=wd(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,A=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,_=["#define varying in",e.glslVersion===Yh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let C=g+A+a,P=g+_+o,R=Md(s,s.VERTEX_SHADER,C),d=Md(s,s.FRAGMENT_SHADER,P);s.attachShader(x,R),s.attachShader(x,d),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function I(w){if(i.debug.checkShaderErrors){let V=s.getProgramInfoLog(x)||"",$=s.getShaderInfoLog(R)||"",et=s.getShaderInfoLog(d)||"",O=V.trim(),X=$.trim(),st=et.trim(),j=!0,vt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,d);else{let nt=bd(s,R,"vertex"),it=bd(s,d,"fragment");ye("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+O+`
`+nt+`
`+it)}else O!==""?Me("WebGLProgram: Program Info Log:",O):(X===""||st==="")&&(vt=!1);vt&&(w.diagnostics={runnable:j,programLog:O,vertexShader:{log:X,prefix:A},fragmentShader:{log:st,prefix:_}})}s.deleteShader(R),s.deleteShader(d),y=new $r(s,x),M=A_(s,x)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let M;this.getAttributes=function(){return M===void 0&&I(this),M};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(x,x_)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=__++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=d,this}var z_=0,hu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new uu(t),e.set(t,n)),n}},uu=class{constructor(t){this.id=z_++,this.code=t,this.usedTimes=0}};function k_(i){return i===As||i===so||i===ro}function G_(i,t,e,n,s,r){let a=new Lr,o=new hu,l=new Set,c=[],f=new Map,m=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(y){return l.add(y),y===0?"uv":`uv${y}`}function x(y,M,D,w,V,$){let et=w.fog,O=V.geometry,X=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?w.environment:null,st=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,j=t.get(y.envMap||X,st),vt=u[y.type],nt=n.precision;y.precision!==null&&(nt=n.getMaxPrecision(y.precision),nt!==y.precision&&Me("WebGLProgram.getParameters:",y.precision,"not supported, using",nt,"instead."));let it=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pt=it!==void 0?it.length:0,te=0;O.morphAttributes.position!==void 0&&(te=1),O.morphAttributes.normal!==void 0&&(te=2),O.morphAttributes.color!==void 0&&(te=3);let re,at,Gt,Nt;if(vt){let Vt=qi[vt];re=Vt.vertexShader,at=Vt.fragmentShader}else{re=y.vertexShader,at=y.fragmentShader;let Vt=o.getVertexShaderStage(y),$e=o.getFragmentShaderStage(y);o.update(y,Vt,$e),Gt=Vt.id,Nt=$e.id}let ue=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),me=V.isInstancedMesh===!0,an=V.isBatchedMesh===!0,ge=!!y.map,Le=!!y.matcap,ze=!!j,mt=ze&&j.isPMREMTexture===!0,Ot=!!y.aoMap,Ct=!!y.lightMap,Wt=!!y.bumpMap&&y.wireframe===!1,It=!!y.normalMap,gt=!!y.displacementMap,Zt=!!y.emissiveMap,Ne=!!y.metalnessMap,He=!!y.roughnessMap,Ve=y.anisotropy>0,G=y.clearcoat>0,_n=y.diffuseRoughness>0,Ue=y.dispersion>0,en=y.retroreflectivity>0,Bt=y.iridescence>0,un=y.sheen>0,fe=y.transmission>0,ve=Ve&&!!y.anisotropyMap,N=G&&!!y.clearcoatMap,T=G&&!!y.clearcoatNormalMap,J=G&&!!y.clearcoatRoughnessMap,St=_n&&!!y.diffuseRoughnessMap,ft=Bt&&!!y.iridescenceMap,Pt=Bt&&!!y.iridescenceThicknessMap,Dt=un&&!!y.sheenColorMap,ot=un&&!!y.sheenRoughnessMap,lt=!!y.specularMap,Lt=!!y.specularColorMap,F=!!y.specularIntensityMap,ct=fe&&!!y.transmissionMap,rt=fe&&!!y.thicknessMap,Ut=!!y.gradientMap,wt=!!y.alphaMap,bt=y.alphaTest>0,Jt=!!y.alphaHash,Te=!!y.extensions,Mt=Vi;y.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(Mt=i.toneMapping);let ae=mt?j.isCompressedCubeTexture?j.image[0].mipmaps:j.mipmaps:null,Se={shaderID:vt,shaderType:y.type,shaderName:y.name,vertexShader:re,fragmentShader:at,defines:y.defines,customVertexShaderID:Gt,customFragmentShaderID:Nt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:nt,batching:an,batchingColor:an&&V._colorsTexture!==null,instancing:me,instancingColor:me&&V.instanceColor!==null,instancingMorph:me&&V.morphTexture!==null,outputColorSpace:ue===null?i.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Ye.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:ge,matcap:Le,envMap:ze,envMapMode:ze&&j.mapping,envMapPMREM:mt,envMapMaxLod:mt?ae.length-1:null,envMapSize:mt?ae[0].width:null,aoMap:Ot,lightMap:Ct,bumpMap:Wt,normalMap:It,displacementMap:gt,emissiveMap:Zt,normalMapObjectSpace:It&&y.normalMapType===Hf,normalMapTangentSpace:It&&y.normalMapType===ao,packedNormalMap:It&&y.normalMapType===ao&&k_(y.normalMap.format),metalnessMap:Ne,roughnessMap:He,anisotropy:Ve,anisotropyMap:ve,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:T,clearcoatRoughnessMap:J,diffuseRoughness:_n,diffuseRoughnessMap:St,dispersion:Ue,retroreflection:en,iridescence:Bt,iridescenceMap:ft,iridescenceThicknessMap:Pt,sheen:un,sheenColorMap:Dt,sheenRoughnessMap:ot,specularMap:lt,specularColorMap:Lt,specularIntensityMap:F,transmission:fe,transmissionMap:ct,thicknessMap:rt,gradientMap:Ut,opaque:y.transparent===!1&&y.blending===qr&&y.alphaToCoverage===!1,alphaMap:wt,alphaTest:bt,alphaHash:Jt,combine:y.combine,mapUv:ge&&p(y.map.channel),aoMapUv:Ot&&p(y.aoMap.channel),lightMapUv:Ct&&p(y.lightMap.channel),bumpMapUv:Wt&&p(y.bumpMap.channel),normalMapUv:It&&p(y.normalMap.channel),displacementMapUv:gt&&p(y.displacementMap.channel),emissiveMapUv:Zt&&p(y.emissiveMap.channel),metalnessMapUv:Ne&&p(y.metalnessMap.channel),roughnessMapUv:He&&p(y.roughnessMap.channel),anisotropyMapUv:ve&&p(y.anisotropyMap.channel),clearcoatMapUv:N&&p(y.clearcoatMap.channel),clearcoatNormalMapUv:T&&p(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&p(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:St&&p(y.diffuseRoughnessMap.channel),iridescenceMapUv:ft&&p(y.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&p(y.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&p(y.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(y.sheenRoughnessMap.channel),specularMapUv:lt&&p(y.specularMap.channel),specularColorMapUv:Lt&&p(y.specularColorMap.channel),specularIntensityMapUv:F&&p(y.specularIntensityMap.channel),transmissionMapUv:ct&&p(y.transmissionMap.channel),thicknessMapUv:rt&&p(y.thicknessMap.channel),alphaMapUv:wt&&p(y.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(It||Ve),vertexNormals:!!O.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:V.isPoints===!0&&!!O.attributes.uv&&(ge||wt),fog:!!et,useFog:y.fog===!0,fogExp2:!!et&&et.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||O.attributes.normal===void 0&&It===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Ht,skinning:V.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:te,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numLightProbeGrids:$.filter(Vt=>Vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Mt,decodeVideoTexture:ge&&y.map.isVideoTexture===!0&&Ye.getTransfer(y.map.colorSpace)===tn,decodeVideoTextureEmissive:Zt&&y.emissiveMap.isVideoTexture===!0&&Ye.getTransfer(y.emissiveMap.colorSpace)===tn,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===yi,flipSided:y.side===Gn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Te&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&y.extensions.multiDraw===!0||an)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function A(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let D in y.defines)M.push(D),M.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(_(M,y),g(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function _(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapPMREM),y.push(M.envMapMaxLod),y.push(M.envMapSize),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.diffuseRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.numSunLights),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numSunLightShadows),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.numLightProbeGrids),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function g(y,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function C(y){let M=u[y.type],D;if(M){let w=qi[M];D=ld.clone(w.uniforms)}else D=y.uniforms;return D}function P(y,M){let D=f.get(M);return D!==void 0?++D.usedTimes:(D=new B_(i,M,y,s),c.push(D),f.set(M,D)),D}function R(y){if(--y.usedTimes===0){let M=c.indexOf(y);c[M]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function d(y){o.remove(y)}function I(){o.dispose()}return{getParameters:x,getProgramCacheKey:A,getUniforms:C,acquireProgram:P,releaseProgram:R,releaseShaderCache:d,programs:c,dispose:I}}function H_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function V_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Rd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Cd(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,x,A,_,g){let C=i[t];return C===void 0?(C={id:u.id,object:u,geometry:p,material:x,materialVariant:a(u),groupOrder:A,renderOrder:u.renderOrder,z:_,group:g},i[t]=C):(C.id=u.id,C.object=u,C.geometry=p,C.material=x,C.materialVariant=a(u),C.groupOrder=A,C.renderOrder=u.renderOrder,C.z=_,C.group=g),t++,C}function l(u,p,x,A,_,g,C){C.reversedDepth===!0&&(_=-_);let P=o(u,p,x,A,_,g);x.transmission>0?n.push(P):x.transparent===!0?s.push(P):e.push(P)}function c(u,p,x,A,_,g){let C=o(u,p,x,A,_,g);x.transmission>0?n.unshift(C):x.transparent===!0?s.unshift(C):e.unshift(C)}function f(u,p){e.length>1&&e.sort(u||V_),n.length>1&&n.sort(p||Rd),s.length>1&&s.sort(p||Rd)}function m(){for(let u=t,p=i.length;u<p;u++){let x=i[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:m,sort:f}}function W_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Cd,i.set(n,[a])):s>=r.length?(a=new Cd,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function q_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new k,color:new Ee};break;case"SpotLight":e={position:new k,direction:new k,color:new Ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ee,groundColor:new Ee};break;case"RectAreaLight":e={color:new Ee,position:new k,halfWidth:new k,halfHeight:new k};break}return i[t.id]=e,e}}}function X_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Y_=0;function $_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Z_(i){let t=new q_,e=X_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new k);let s=new k,r=new Ke,a=new Ke;function o(c){let f=0,m=0,u=0;for(let $=0;$<9;$++)n.probe[$].set(0,0,0);let p=0,x=0,A=0,_=0,g=0,C=0,P=0,R=0,d=0,I=0,y=0,M=0,D=0,w=0;c.sort($_);for(let $=0,et=c.length;$<et;$++){let O=c[$],X=O.color,st=O.intensity,j=O.distance,vt=null;if(O.shadow&&O.shadow.map&&(O.shadow.map.texture.format===As?vt=O.shadow.map.texture:vt=O.shadow.map.depthTexture||O.shadow.map.texture),O.isAmbientLight)f+=X.r*st,m+=X.g*st,u+=X.b*st;else if(O.isLightProbe){for(let nt=0;nt<9;nt++)n.probe[nt].addScaledVector(O.sh.coefficients[nt],st);w++}else if(O.isSunLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,pt=e.get(O);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize.copy(it.mapSize).multiply(it.getFrameExtents()),n.sunShadow[x]=pt,n.sunShadowMap[x]=vt;let te=it.getViewportCount();for(let re=0;re<te;re++)n.sunShadowMatrix[A+re]=it.getMatrix(re),n.sunShadowCascade[A+re]=it._cascadeData[re];A+=te,x++}n.sun[p]=nt,p++}else if(O.isDirectionalLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){let it=O.shadow,pt=e.get(O);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.directionalShadow[_]=pt,n.directionalShadowMap[_]=vt,n.directionalShadowMatrix[_]=O.shadow.matrix,d++}n.directional[_]=nt,_++}else if(O.isSpotLight){let nt=t.get(O);nt.position.setFromMatrixPosition(O.matrixWorld),nt.color.copy(X).multiplyScalar(st),nt.distance=j,nt.coneCos=Math.cos(O.angle),nt.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),nt.decay=O.decay,n.spot[C]=nt;let it=O.shadow;if(O.map&&(n.spotLightMap[M]=O.map,M++,it.updateMatrices(O),O.castShadow&&D++),n.spotLightMatrix[C]=it.matrix,O.castShadow){let pt=e.get(O);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,n.spotShadow[C]=pt,n.spotShadowMap[C]=vt,y++}C++}else if(O.isRectAreaLight){let nt=t.get(O);nt.color.copy(X).multiplyScalar(st),nt.halfWidth.set(O.width*.5,0,0),nt.halfHeight.set(0,O.height*.5,0),n.rectArea[P]=nt,P++}else if(O.isPointLight){let nt=t.get(O);if(nt.color.copy(O.color).multiplyScalar(O.intensity),nt.distance=O.distance,nt.decay=O.decay,O.castShadow){let it=O.shadow,pt=e.get(O);pt.shadowIntensity=it.intensity,pt.shadowBias=it.bias,pt.shadowNormalBias=it.normalBias,pt.shadowRadius=it.radius,pt.shadowMapSize=it.mapSize,pt.shadowCameraNear=it.camera.near,pt.shadowCameraFar=it.camera.far,n.pointShadow[g]=pt,n.pointShadowMap[g]=vt,n.pointShadowMatrix[g]=O.shadow.matrix,I++}n.point[g]=nt,g++}else if(O.isHemisphereLight){let nt=t.get(O);nt.skyColor.copy(O.color).multiplyScalar(st),nt.groundColor.copy(O.groundColor).multiplyScalar(st),n.hemi[R]=nt,R++}}P>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=m,n.ambient[2]=u;let V=n.hash;(V.sunLength!==p||V.directionalLength!==_||V.pointLength!==g||V.spotLength!==C||V.rectAreaLength!==P||V.hemiLength!==R||V.numSunShadows!==x||V.numDirectionalShadows!==d||V.numPointShadows!==I||V.numSpotShadows!==y||V.numSpotMaps!==M||V.numLightProbes!==w)&&(n.sun.length=p,n.directional.length=_,n.spot.length=C,n.rectArea.length=P,n.point.length=g,n.hemi.length=R,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=A,n.sunShadowCascade.length=A,n.directionalShadow.length=d,n.directionalShadowMap.length=d,n.directionalShadowMatrix.length=d,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+M-D,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=D,n.numLightProbes=w,V.sunLength=p,V.directionalLength=_,V.pointLength=g,V.spotLength=C,V.rectAreaLength=P,V.hemiLength=R,V.numSunShadows=x,V.numDirectionalShadows=d,V.numPointShadows=I,V.numSpotShadows=y,V.numSpotMaps=M,V.numLightProbes=w,n.version=Y_++)}function l(c,f){let m=0,u=0,p=0,x=0,A=0,_=0,g=f.matrixWorldInverse;for(let C=0,P=c.length;C<P;C++){let R=c[C];if(R.isSunLight){let d=n.sun[m];d.direction.setFromMatrixPosition(R.matrixWorld),d.direction.transformDirection(g),m++}else if(R.isDirectionalLight){let d=n.directional[u];d.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),d.direction.sub(s),d.direction.transformDirection(g),u++}else if(R.isSpotLight){let d=n.spot[x];d.position.setFromMatrixPosition(R.matrixWorld),d.position.applyMatrix4(g),d.direction.setFromMatrixPosition(R.matrixWorld),s.setFromMatrixPosition(R.target.matrixWorld),d.direction.sub(s),d.direction.transformDirection(g),x++}else if(R.isRectAreaLight){let d=n.rectArea[A];d.position.setFromMatrixPosition(R.matrixWorld),d.position.applyMatrix4(g),a.identity(),r.copy(R.matrixWorld),r.premultiply(g),a.extractRotation(r),d.halfWidth.set(R.width*.5,0,0),d.halfHeight.set(0,R.height*.5,0),d.halfWidth.applyMatrix4(a),d.halfHeight.applyMatrix4(a),A++}else if(R.isPointLight){let d=n.point[p];d.position.setFromMatrixPosition(R.matrixWorld),d.position.applyMatrix4(g),p++}else if(R.isHemisphereLight){let d=n.hemi[_];d.direction.setFromMatrixPosition(R.matrixWorld),d.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:n}}function Id(i){let t=new Z_(i),e=[],n=[],s=[];function r(m){f.camera=m,e.length=0,n.length=0,s.length=0}function a(m){m.isLightProbeGrid?s.push(m):e.push(m)}function o(m){n.push(m)}function l(){t.setup(e),s.sort((m,u)=>m.priority-u.priority||m.id-u.id)}function c(m){t.setupView(e,m)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function J_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Id(i),t.set(s,[o])):r>=a.length?(o=new Id(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var K_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Q_=`uniform sampler2D shadow_pass;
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
}`,j_=[new k(1,0,0),new k(-1,0,0),new k(0,1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1)],t1=[new k(0,-1,0),new k(0,-1,0),new k(0,0,1),new k(0,0,-1),new k(0,-1,0),new k(0,-1,0)],Pd=new Ke,oo=new k,ru=new k;function e1(i,t,e){let n=new Ms,s=new yt,r=new yt,a=new pn,o=new ml,l=new gl,c={},f=e.maxTextureSize,m={[ws]:Gn,[Gn]:ws,[yi]:yi},u=new Hi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:K_,fragmentShader:Q_}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let x=new zn;x.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Oe(x,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xs;let g=this.type;this.render=function(I,y,M){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||I.length===0)return;this.type===vf&&(Me("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Xs);let D=i.getRenderTarget(),w=i.getActiveCubeFace(),V=i.getActiveMipmapLevel(),$=i.state;$.setBlending(Ys),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);let et=g!==this.type;et&&y.traverse(function(O){O.material&&(Array.isArray(O.material)?O.material.forEach(X=>X.needsUpdate=!0):O.material.needsUpdate=!0)});for(let O=0,X=I.length;O<X;O++){let st=I[O],j=st.shadow;if(j===void 0){Me("WebGLShadowMap:",st,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;s.copy(j.mapSize);let vt=j.getFrameExtents();s.multiply(vt),r.copy(j.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/vt.x),s.x=r.x*vt.x,j.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/vt.y),s.y=r.y*vt.y,j.mapSize.y=r.y));let nt=i.state.buffers.depth.getReversed();if(j.camera._reversedDepth=nt,j.map===null||et===!0){if(j.map!==null&&(j.map.depthTexture!==null&&(j.map.depthTexture.dispose(),j.map.depthTexture=null),j.map.dispose()),this.type===Wr){if(st.isPointLight){Me("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}j.map=new oi(s.x,s.y,{format:As,type:Li,minFilter:Qn,magFilter:Qn,generateMipmaps:!1}),j.map.texture.name=st.name+".shadowMap",j.map.depthTexture=new os(s.x,s.y,Mi),j.map.depthTexture.name=st.name+".shadowMapDepth",j.map.depthTexture.format=rs,j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Bn,j.map.depthTexture.magFilter=Bn}else st.isPointLight?(j.map=new co(s.x),j.map.depthTexture=new La(s.x,Pi)):(j.map=new oi(s.x,s.y),j.map.depthTexture=new os(s.x,s.y,Pi)),j.map.depthTexture.name=st.name+".shadowMap",j.map.depthTexture.format=rs,this.type===Xs?(j.map.depthTexture.compareFunction=nt?Wh:Vh,j.map.depthTexture.minFilter=Qn,j.map.depthTexture.magFilter=Qn):(j.map.depthTexture.compareFunction=null,j.map.depthTexture.minFilter=Bn,j.map.depthTexture.magFilter=Bn);j.camera.updateProjectionMatrix()}j.map.isWebGLCubeRenderTarget!==!0&&(j.map.width!==s.x||j.map.height!==s.y)&&j.map.setSize(s.x,s.y);let it=j.map.isWebGLCubeRenderTarget?6:j.getViewportCount();st.isPointLight!==!0&&j.updateMatrices(st,M);let pt=(j.camera.layers.mask&4294967294)!==0?j.camera.layers:M.layers;for(let te=0;te<it;te++){let re=j.getCamera(te);if(st.isPointLight){let at=j.camera,Gt=j.matrix,Nt=st.distance||at.far;Nt!==at.far&&(at.far=Nt,at.updateProjectionMatrix()),oo.setFromMatrixPosition(st.matrixWorld),at.position.copy(oo),ru.copy(at.position),ru.add(j_[te]),at.up.copy(t1[te]),at.lookAt(ru),at.updateMatrixWorld(),Gt.makeTranslation(-oo.x,-oo.y,-oo.z),Pd.multiplyMatrices(at.projectionMatrix,at.matrixWorldInverse),j._frustum.setFromProjectionMatrix(Pd,at.coordinateSystem,at.reversedDepth)}if(j.map.isWebGLCubeRenderTarget)i.setRenderTarget(j.map,te),i.clear();else{te===0&&(i.setRenderTarget(j.map),i.clear());let at=j.getViewport(te);a.set(r.x*at.x,r.y*at.y,r.x*at.z,r.y*at.w),$.viewport(a)}n=j.getFrustum(te),R(y,M,re,st,pt,this.type)}j.isPointLightShadow!==!0&&this.type===Wr&&C(j,M),j.needsUpdate=!1}g=this.type,_.needsUpdate=!1,i.setRenderTarget(D,w,V)};function C(I,y){let M=t.update(A);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,p.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),I.mapPass===null?I.mapPass=new oi(s.x,s.y,{format:As,type:Li}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),u.uniforms.shadow_pass.value=I.map.depthTexture,u.uniforms.resolution.value.set(I.map.width,I.map.height),u.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(y,null,M,u,A,null),p.uniforms.shadow_pass.value=I.mapPass.texture,p.uniforms.resolution.value.set(I.map.width,I.map.height),p.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(y,null,M,p,A,null)}function P(I,y,M,D){let w=null,V=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(V!==void 0)w=V;else if(w=M.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let $=w.uuid,et=y.uuid,O=c[$];O===void 0&&(O={},c[$]=O);let X=O[et];X===void 0&&(X=w.clone(),O[et]=X,y.addEventListener("dispose",d)),w=X}if(w.visible=y.visible,w.wireframe=y.wireframe,D===Wr?w.side=y.shadowSide!==null?y.shadowSide:y.side:w.side=y.shadowSide!==null?y.shadowSide:m[y.side],w.alphaMap=y.alphaMap,w.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,w.map=y.map,w.clipShadows=y.clipShadows,w.clippingPlanes=y.clippingPlanes,w.clipIntersection=y.clipIntersection,w.displacementMap=y.displacementMap,w.displacementScale=y.displacementScale,w.displacementBias=y.displacementBias,w.wireframeLinewidth=y.wireframeLinewidth,w.linewidth=y.linewidth,M.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let $=i.properties.get(w);$.light=M}return w}function R(I,y,M,D,w,V){if(I.visible===!1)return;if(I.layers.test(w)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&V===Wr)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let O=t.update(I),X=I.material;if(Array.isArray(X)){let st=O.groups;for(let j=0,vt=st.length;j<vt;j++){let nt=st[j],it=X[nt.materialIndex];if(it&&it.visible){let pt=P(I,it,D,V);I.onBeforeShadow(i,I,y,M,O,pt,nt),i.renderBufferDirect(M,null,O,pt,I,nt),I.onAfterShadow(i,I,y,M,O,pt,nt)}}}else if(X.visible){let st=P(I,X,D,V);I.onBeforeShadow(i,I,y,M,O,st,null),i.renderBufferDirect(M,null,O,st,I,null),I.onAfterShadow(i,I,y,M,O,st,null)}}let et=I.children;for(let O=0,X=et.length;O<X;O++)R(et[O],y,M,D,w,V)}function d(I){I.target.removeEventListener("dispose",d);for(let M in c){let D=c[M],w=I.target.uuid;w in D&&(D[w].dispose(),delete D[w])}}}function n1(i,t){function e(){let F=!1,ct=new pn,rt=null,Ut=new pn(0,0,0,0);return{setMask:function(wt){rt!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),rt=wt)},setLocked:function(wt){F=wt},setClear:function(wt,bt,Jt,Te,Mt){Mt===!0&&(wt*=Te,bt*=Te,Jt*=Te),ct.set(wt,bt,Jt,Te),Ut.equals(ct)===!1&&(i.clearColor(wt,bt,Jt,Te),Ut.copy(ct))},reset:function(){F=!1,rt=null,Ut.set(-1,0,0,0)}}}function n(){let F=!1,ct=!1,rt=null,Ut=null,wt=null;return{setReversed:function(bt){if(ct!==bt){let Jt=t.get("EXT_clip_control");bt?Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.ZERO_TO_ONE_EXT):Jt.clipControlEXT(Jt.LOWER_LEFT_EXT,Jt.NEGATIVE_ONE_TO_ONE_EXT),ct=bt;let Te=wt;wt=null,this.setClear(Te)}},getReversed:function(){return ct},setTest:function(bt){bt?Ht(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(bt){rt!==bt&&!F&&(i.depthMask(bt),rt=bt)},setFunc:function(bt){if(ct&&(bt=Qf[bt]),Ut!==bt){switch(bt){case Ko:i.depthFunc(i.NEVER);break;case Qo:i.depthFunc(i.ALWAYS);break;case jo:i.depthFunc(i.LESS);break;case Ar:i.depthFunc(i.LEQUAL);break;case tl:i.depthFunc(i.EQUAL);break;case el:i.depthFunc(i.GEQUAL);break;case nl:i.depthFunc(i.GREATER);break;case il:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ut=bt}},setLocked:function(bt){F=bt},setClear:function(bt){wt!==bt&&(wt=bt,ct&&(bt=1-bt),i.clearDepth(bt))},reset:function(){F=!1,rt=null,Ut=null,wt=null,ct=!1}}}function s(){let F=!1,ct=null,rt=null,Ut=null,wt=null,bt=null,Jt=null,Te=null,Mt=null;return{setTest:function(ae){F||(ae?Ht(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(ae){ct!==ae&&!F&&(i.stencilMask(ae),ct=ae)},setFunc:function(ae,Se,Vt){(rt!==ae||Ut!==Se||wt!==Vt)&&(i.stencilFunc(ae,Se,Vt),rt=ae,Ut=Se,wt=Vt)},setOp:function(ae,Se,Vt){(bt!==ae||Jt!==Se||Te!==Vt)&&(i.stencilOp(ae,Se,Vt),bt=ae,Jt=Se,Te=Vt)},setLocked:function(ae){F=ae},setClear:function(ae){Mt!==ae&&(i.clearStencil(ae),Mt=ae)},reset:function(){F=!1,ct=null,rt=null,Ut=null,wt=null,bt=null,Jt=null,Te=null,Mt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},m={},u={},p=new WeakMap,x=[],A=null,_=!1,g=null,C=null,P=null,R=null,d=null,I=null,y=null,M=new Ee(0,0,0),D=0,w=!1,V=null,$=null,et=null,O=null,X=null,st=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,vt=0,nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(vt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),j=vt>=1):nt.indexOf("OpenGL ES")!==-1&&(vt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),j=vt>=2);let it=null,pt={},te=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),at=new pn().fromArray(te),Gt=new pn().fromArray(re);function Nt(F,ct,rt,Ut){let wt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(F,bt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Jt=0;Jt<rt;Jt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,Ut,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(ct+Jt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return bt}let ue={};ue[i.TEXTURE_2D]=Nt(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=Nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=Nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=Nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ht(i.DEPTH_TEST),a.setFunc(Ar),Wt(!1),It(Eh),Ht(i.CULL_FACE),Ot(Ys);function Ht(F){f[F]!==!0&&(i.enable(F),f[F]=!0)}function me(F){f[F]!==!1&&(i.disable(F),f[F]=!1)}function an(F,ct){return u[F]!==ct?(i.bindFramebuffer(F,ct),u[F]=ct,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function ge(F,ct){let rt=x,Ut=!1;if(F){rt=p.get(ct),rt===void 0&&(rt=[],p.set(ct,rt));let wt=F.textures;if(rt.length!==wt.length||rt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Jt=wt.length;bt<Jt;bt++)rt[bt]=i.COLOR_ATTACHMENT0+bt;rt.length=wt.length,Ut=!0}}else rt[0]!==i.BACK&&(rt[0]=i.BACK,Ut=!0);Ut&&i.drawBuffers(rt)}function Le(F){return A!==F?(i.useProgram(F),A=F,!0):!1}let ze={[$s]:i.FUNC_ADD,[Mf]:i.FUNC_SUBTRACT,[Sf]:i.FUNC_REVERSE_SUBTRACT};ze[bf]=i.MIN,ze[Ef]=i.MAX;let mt={[Tf]:i.ZERO,[wf]:i.ONE,[Af]:i.SRC_COLOR,[Rh]:i.SRC_ALPHA,[Nf]:i.SRC_ALPHA_SATURATE,[Pf]:i.DST_COLOR,[Cf]:i.DST_ALPHA,[Rf]:i.ONE_MINUS_SRC_COLOR,[Ch]:i.ONE_MINUS_SRC_ALPHA,[Lf]:i.ONE_MINUS_DST_COLOR,[If]:i.ONE_MINUS_DST_ALPHA,[Df]:i.CONSTANT_COLOR,[Uf]:i.ONE_MINUS_CONSTANT_COLOR,[Ff]:i.CONSTANT_ALPHA,[Of]:i.ONE_MINUS_CONSTANT_ALPHA};function Ot(F,ct,rt,Ut,wt,bt,Jt,Te,Mt,ae){if(F===Ys){_===!0&&(me(i.BLEND),_=!1);return}if(_===!1&&(Ht(i.BLEND),_=!0),F!==yf){if(F!==g||ae!==w){if((C!==$s||d!==$s)&&(i.blendEquation(i.FUNC_ADD),C=$s,d=$s),ae)switch(F){case qr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFunc(i.ONE,i.ONE);break;case wh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ah:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ye("WebGLState: Invalid blending: ",F);break}else switch(F){case qr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Th:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case wh:ye("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ah:ye("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ye("WebGLState: Invalid blending: ",F);break}P=null,R=null,I=null,y=null,M.set(0,0,0),D=0,g=F,w=ae}return}wt=wt||ct,bt=bt||rt,Jt=Jt||Ut,(ct!==C||wt!==d)&&(i.blendEquationSeparate(ze[ct],ze[wt]),C=ct,d=wt),(rt!==P||Ut!==R||bt!==I||Jt!==y)&&(i.blendFuncSeparate(mt[rt],mt[Ut],mt[bt],mt[Jt]),P=rt,R=Ut,I=bt,y=Jt),(Te.equals(M)===!1||Mt!==D)&&(i.blendColor(Te.r,Te.g,Te.b,Mt),M.copy(Te),D=Mt),g=F,w=!1}function Ct(F,ct){F.side===yi?me(i.CULL_FACE):Ht(i.CULL_FACE);let rt=F.side===Gn;ct&&(rt=!rt),Wt(rt),F.blending===qr&&F.transparent===!1?Ot(Ys):Ot(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let Ut=F.stencilWrite;o.setTest(Ut),Ut&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Zt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){V!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),V=F)}function It(F){F!==xf?(Ht(i.CULL_FACE),F!==$&&(F===Eh?i.cullFace(i.BACK):F===_f?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),$=F}function gt(F){F!==et&&(j&&i.lineWidth(F),et=F)}function Zt(F,ct,rt){F?(Ht(i.POLYGON_OFFSET_FILL),(O!==ct||X!==rt)&&(O=ct,X=rt,a.getReversed()&&(ct=-ct,rt=-rt),i.polygonOffset(ct,rt))):me(i.POLYGON_OFFSET_FILL)}function Ne(F){F?Ht(i.SCISSOR_TEST):me(i.SCISSOR_TEST)}function He(F){F===void 0&&(F=i.TEXTURE0+st-1),it!==F&&(i.activeTexture(F),it=F)}function Ve(F,ct,rt){rt===void 0&&(it===null?rt=i.TEXTURE0+st-1:rt=it);let Ut=pt[rt];Ut===void 0&&(Ut={type:void 0,texture:void 0},pt[rt]=Ut),(Ut.type!==F||Ut.texture!==ct)&&(it!==rt&&(i.activeTexture(rt),it=rt),i.bindTexture(F,ct||ue[F]),Ut.type=F,Ut.texture=ct)}function G(){let F=pt[it];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function _n(){try{i.compressedTexImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function en(){try{i.texSubImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function un(){try{i.compressedTexSubImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function fe(){try{i.compressedTexSubImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function ve(){try{i.texStorage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function N(){try{i.texStorage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function T(){try{i.texImage2D(...arguments)}catch(F){ye("WebGLState:",F)}}function J(){try{i.texImage3D(...arguments)}catch(F){ye("WebGLState:",F)}}function St(F){return m[F]!==void 0?m[F]:i.getParameter(F)}function ft(F,ct){m[F]!==ct&&(i.pixelStorei(F,ct),m[F]=ct)}function Pt(F){at.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),at.copy(F))}function Dt(F){Gt.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),Gt.copy(F))}function ot(F,ct){let rt=c.get(ct);rt===void 0&&(rt=new WeakMap,c.set(ct,rt));let Ut=rt.get(F);Ut===void 0&&(Ut=i.getUniformBlockIndex(ct,F.name),i.uniformBlockBinding(ct,Ut,Ut),rt.set(F,Ut))}function lt(F,ct,rt){let wt=c.get(ct).get(F);l[wt]!==rt&&(i.bindBufferBase(i.UNIFORM_BUFFER,wt,rt),l[wt]=rt)}function Lt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},m={},it=null,pt={},u={},l={},p=new WeakMap,x=[],A=null,_=!1,g=null,C=null,P=null,R=null,d=null,I=null,y=null,M=new Ee(0,0,0),D=0,w=!1,V=null,$=null,et=null,O=null,X=null,at.set(0,0,i.canvas.width,i.canvas.height),Gt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ht,disable:me,bindFramebuffer:an,drawBuffers:ge,useProgram:Le,setBlending:Ot,setMaterial:Ct,setFlipSided:Wt,setCullFace:It,setLineWidth:gt,setPolygonOffset:Zt,setScissorTest:Ne,activeTexture:He,bindTexture:Ve,unbindTexture:G,compressedTexImage2D:_n,compressedTexImage3D:Ue,texImage2D:T,texImage3D:J,pixelStorei:ft,getParameter:St,updateUBOMapping:ot,uniformBlockBinding:lt,texStorage2D:ve,texStorage3D:N,texSubImage2D:en,texSubImage3D:Bt,compressedTexSubImage2D:un,compressedTexSubImage3D:fe,scissor:Pt,viewport:Dt,reset:Lt}}function i1(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,f=new WeakMap,m=new Set,u,p=new WeakMap,x=new Set,A=new FinalizationRegistry(N=>x.delete(N)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,T){return _?new OffscreenCanvas(N,T):Ma("canvas")}function C(N,T,J){let St=1,ft=ve(N);if((ft.width>J||ft.height>J)&&(St=J/Math.max(ft.width,ft.height)),St<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Pt=Math.floor(St*ft.width),Dt=Math.floor(St*ft.height);u===void 0&&(u=g(Pt,Dt));let ot=T?g(Pt,Dt):u;return ot.width=Pt,ot.height=Dt,ot.getContext("2d").drawImage(N,0,0,Pt,Dt),Me("WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+Pt+"x"+Dt+")."),ot}else return"data"in N&&Me("WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),N;return N}function P(N){return N.generateMipmaps}function R(N){i.generateMipmap(N)}function d(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(N,T,J,St,ft,Pt=!1){if(N!==null){if(i[N]!==void 0)return i[N];Me("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Dt;St&&(Dt=t.get("EXT_texture_norm16"),Dt||Me("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ot=T;if(T===i.RED&&(J===i.FLOAT&&(ot=i.R32F),J===i.HALF_FLOAT&&(ot=i.R16F),J===i.UNSIGNED_BYTE&&(ot=i.R8),J===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.R16_EXT),J===i.SHORT&&Dt&&(ot=Dt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.R8UI),J===i.UNSIGNED_SHORT&&(ot=i.R16UI),J===i.UNSIGNED_INT&&(ot=i.R32UI),J===i.BYTE&&(ot=i.R8I),J===i.SHORT&&(ot=i.R16I),J===i.INT&&(ot=i.R32I)),T===i.RG&&(J===i.FLOAT&&(ot=i.RG32F),J===i.HALF_FLOAT&&(ot=i.RG16F),J===i.UNSIGNED_BYTE&&(ot=i.RG8),J===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RG16_EXT),J===i.SHORT&&Dt&&(ot=Dt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RG8UI),J===i.UNSIGNED_SHORT&&(ot=i.RG16UI),J===i.UNSIGNED_INT&&(ot=i.RG32UI),J===i.BYTE&&(ot=i.RG8I),J===i.SHORT&&(ot=i.RG16I),J===i.INT&&(ot=i.RG32I)),T===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RGB8UI),J===i.UNSIGNED_SHORT&&(ot=i.RGB16UI),J===i.UNSIGNED_INT&&(ot=i.RGB32UI),J===i.BYTE&&(ot=i.RGB8I),J===i.SHORT&&(ot=i.RGB16I),J===i.INT&&(ot=i.RGB32I)),T===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(ot=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(ot=i.RGBA16UI),J===i.UNSIGNED_INT&&(ot=i.RGBA32UI),J===i.BYTE&&(ot=i.RGBA8I),J===i.SHORT&&(ot=i.RGBA16I),J===i.INT&&(ot=i.RGBA32I)),T===i.RGB&&(J===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RGB16_EXT),J===i.SHORT&&Dt&&(ot=Dt.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(ot=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(ot=i.R11F_G11F_B10F)),T===i.RGBA){let lt=Pt?ya:Ye.getTransfer(ft);J===i.FLOAT&&(ot=i.RGBA32F),J===i.HALF_FLOAT&&(ot=i.RGBA16F),J===i.UNSIGNED_BYTE&&(ot=lt===tn?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&Dt&&(ot=Dt.RGBA16_EXT),J===i.SHORT&&Dt&&(ot=Dt.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(ot=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(ot=i.RGB5_A1)}return(ot===i.R16F||ot===i.R32F||ot===i.RG16F||ot===i.RG32F||ot===i.RGBA16F||ot===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function y(N,T){let J;return N?T===null||T===Pi||T===Js?J=i.DEPTH24_STENCIL8:T===Mi?J=i.DEPTH32F_STENCIL8:T===Yr&&(J=i.DEPTH24_STENCIL8,Me("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Pi||T===Js?J=i.DEPTH_COMPONENT24:T===Mi?J=i.DEPTH_COMPONENT32F:T===Yr&&(J=i.DEPTH_COMPONENT16),J}function M(N,T){return P(N)===!0||N.isFramebufferTexture&&N.minFilter!==Bn&&N.minFilter!==Qn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function D(N){let T=new WeakRef(N);n.get(N).__ref=T,x.add(T),A.register(N,T,T)}function w(N){let T=n.get(N).__ref;T!==void 0&&(x.delete(T),A.unregister(T))}function V(N){et(N.target)}function $(N){O(N.target)}function et(N){N.removeEventListener("dispose",V),w(N),st(N),N.isVideoTexture&&f.delete(N),N.isHTMLTexture&&m.delete(N)}function O(N){N.removeEventListener("dispose",$),w(N),vt(N)}function X(){for(let N of x){let T=N.deref();T!==void 0&&(T.isRenderTarget===!0?O(T):et(T))}x.clear(),m.clear()}function st(N){let T=n.get(N);if(T.__webglInit===void 0)return;let J=N.source,St=p.get(J);if(St){let ft=St[T.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&j(N),Object.keys(St).length===0&&p.delete(J)}n.remove(N)}function j(N){let T=n.get(N);i.deleteTexture(T.__webglTexture);let J=N.source,St=p.get(J);delete St[T.__cacheKey],a.memory.textures--}function vt(N){let T=n.get(N);T.__depthDisposeCallback&&T.__depthDisposeCallback();let J=N.depthTexture;if(J&&J.renderTarget===N&&et(J),N.isWebGLCubeRenderTarget)for(let ft=0;ft<6;ft++){if(Array.isArray(T.__webglFramebuffer[ft]))for(let Pt=0;Pt<T.__webglFramebuffer[ft].length;Pt++)i.deleteFramebuffer(T.__webglFramebuffer[ft][Pt]);else i.deleteFramebuffer(T.__webglFramebuffer[ft]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ft])}else{if(Array.isArray(T.__webglFramebuffer))for(let ft=0;ft<T.__webglFramebuffer.length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[ft]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ft=0;ft<T.__webglColorRenderbuffer.length;ft++)T.__webglColorRenderbuffer[ft]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ft]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let St=N.textures;for(let ft=0,Pt=St.length;ft<Pt;ft++){let Dt=n.get(St[ft]);Dt.__webglTexture&&(i.deleteTexture(Dt.__webglTexture),a.memory.textures--),n.remove(St[ft])}n.remove(N)}let nt=0;function it(){nt=0}function pt(){return nt}function te(N){nt=N}function re(){let N=nt;return N>=s.maxTextures&&Me("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),nt+=1,N}function at(N){let T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.mipmapsAutoUpdate),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function Gt(N,T){let J=n.get(N);if(N.isVideoTexture&&un(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&J.__version!==N.version){let St=N.image;if(St===null)Me("WebGLRenderer: Texture marked for update but no image data found.");else if(St.complete===!1)Me("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(J,N,T);return}}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+T)}function Nt(N,T){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Ct(J,N,T);return}else N.isExternalTexture&&(J.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+T)}function ue(N,T){let J=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&J.__version!==N.version){Ct(J,N,T);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+T)}function Ht(N,T){let J=n.get(N);if(N.version>0&&J.__version!==N.version){Wt(J,N,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+T)}let me={[Rr]:i.REPEAT,[Oi]:i.CLAMP_TO_EDGE,[sl]:i.MIRRORED_REPEAT},an={[Bn]:i.NEAREST,[kf]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Qn]:i.LINEAR,[Ll]:i.LINEAR_MIPMAP_NEAREST,[ls]:i.LINEAR_MIPMAP_LINEAR},ge={[Wf]:i.NEVER,[qh]:i.ALWAYS,[qf]:i.LESS,[Vh]:i.LEQUAL,[Xf]:i.EQUAL,[Wh]:i.GEQUAL,[Yf]:i.GREATER,[$f]:i.NOTEQUAL};function Le(N,T){if(T.type===Mi&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Qn||T.magFilter===Ll||T.magFilter===ja||T.magFilter===ls||T.minFilter===Qn||T.minFilter===Ll||T.minFilter===ja||T.minFilter===ls)&&Me("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(N,i.TEXTURE_WRAP_S,me[T.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,me[T.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,me[T.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,an[T.magFilter]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,an[T.minFilter]),T.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,ge[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Bn||T.minFilter!==ja&&T.minFilter!==ls||T.type===Mi&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let J=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ze(N,T){let J=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",V),D(T));let St=T.source,ft=p.get(St);ft===void 0&&(ft={},p.set(St,ft));let Pt=at(T);if(Pt!==N.__cacheKey){ft[Pt]===void 0&&(ft[Pt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),ft[Pt].usedTimes++;let Dt=ft[N.__cacheKey];Dt!==void 0&&(ft[N.__cacheKey].usedTimes--,Dt.usedTimes===0&&j(T)),N.__cacheKey=Pt,N.__webglTexture=ft[Pt].texture}return J}function mt(N,T,J){return Math.floor(Math.floor(N/J)/T)}function Ot(N,T,J,St){let Pt=N.updateRanges;if(Pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,J,St,T.data);else{Pt.sort((F,ct)=>F.start-ct.start);let Dt=0;for(let F=1;F<Pt.length;F++){let ct=Pt[Dt],rt=Pt[F],Ut=ct.start+ct.count,wt=mt(rt.start,T.width,4),bt=mt(ct.start,T.width,4);rt.start<=Ut+1&&wt===bt&&mt(rt.start+rt.count-1,T.width,4)===wt?ct.count=Math.max(ct.count,rt.start+rt.count-ct.start):(++Dt,Pt[Dt]=rt)}Pt.length=Dt+1;let ot=e.getParameter(i.UNPACK_ROW_LENGTH),lt=e.getParameter(i.UNPACK_SKIP_PIXELS),Lt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let F=0,ct=Pt.length;F<ct;F++){let rt=Pt[F],Ut=Math.floor(rt.start/4),wt=Math.ceil(rt.count/4),bt=Ut%T.width,Jt=Math.floor(Ut/T.width),Te=wt,Mt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Jt),e.texSubImage2D(i.TEXTURE_2D,0,bt,Jt,Te,Mt,J,St,T.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ot),e.pixelStorei(i.UNPACK_SKIP_PIXELS,lt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Lt)}}function Ct(N,T,J){let St=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(St=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(St=i.TEXTURE_3D);let ft=ze(N,T),Pt=T.source;e.bindTexture(St,N.__webglTexture,i.TEXTURE0+J);let Dt=n.get(Pt);if(Pt.version!==Dt.__version||ft===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let Mt=Ye.getPrimaries(Ye.workingColorSpace),ae=T.colorSpace===hs?null:Ye.getPrimaries(T.colorSpace),Se=T.colorSpace===hs||Mt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let lt=C(T.image,!1,s.maxTextureSize);lt=fe(T,lt);let Lt=r.convert(T.format,T.colorSpace),F=r.convert(T.type),ct=I(T.internalFormat,Lt,F,T.normalized,T.colorSpace,T.isVideoTexture);Le(St,T);let rt,Ut=T.mipmaps,wt=T.isVideoTexture!==!0,bt=Dt.__version===void 0||ft===!0,Jt=Pt.dataReady,Te=M(T,lt);if(T.isDepthTexture)ct=y(T.format===cs,T.type),bt&&(wt?e.texStorage2D(i.TEXTURE_2D,1,ct,lt.width,lt.height):e.texImage2D(i.TEXTURE_2D,0,ct,lt.width,lt.height,0,Lt,F,null));else if(T.isDataTexture)if(Ut.length>0){wt&&bt&&e.texStorage2D(i.TEXTURE_2D,Te,ct,Ut[0].width,Ut[0].height);for(let Mt=0,ae=Ut.length;Mt<ae;Mt++)rt=Ut[Mt],wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Lt,F,rt.data):e.texImage2D(i.TEXTURE_2D,Mt,ct,rt.width,rt.height,0,Lt,F,rt.data);T.generateMipmaps=!1}else wt?(bt&&e.texStorage2D(i.TEXTURE_2D,Te,ct,lt.width,lt.height),Jt&&Ot(T,lt,Lt,F)):e.texImage2D(i.TEXTURE_2D,0,ct,lt.width,lt.height,0,Lt,F,lt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){wt&&bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,ct,Ut[0].width,Ut[0].height,lt.depth);for(let Mt=0,ae=Ut.length;Mt<ae;Mt++)if(rt=Ut[Mt],T.format!==Ni)if(Lt!==null)if(wt){if(Jt)if(T.layerUpdates.size>0){let Se=Qh(rt.width,rt.height,T.format,T.type);for(let Vt of T.layerUpdates){let $e=rt.data.subarray(Vt*Se/rt.data.BYTES_PER_ELEMENT,(Vt+1)*Se/rt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,Vt,rt.width,rt.height,1,Lt,$e)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,rt.width,rt.height,lt.depth,Lt,rt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,ct,rt.width,rt.height,lt.depth,0,rt.data,0,0);else Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else wt?Jt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,rt.width,rt.height,lt.depth,Lt,F,rt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Mt,ct,rt.width,rt.height,lt.depth,0,Lt,F,rt.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{wt&&bt&&e.texStorage2D(i.TEXTURE_2D,Te,ct,Ut[0].width,Ut[0].height);for(let Mt=0,ae=Ut.length;Mt<ae;Mt++)rt=Ut[Mt],T.format!==Ni?Lt!==null?wt?Jt&&e.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Lt,rt.data):e.compressedTexImage2D(i.TEXTURE_2D,Mt,ct,rt.width,rt.height,0,rt.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,rt.width,rt.height,Lt,F,rt.data):e.texImage2D(i.TEXTURE_2D,Mt,ct,rt.width,rt.height,0,Lt,F,rt.data)}else if(T.isDataArrayTexture)if(wt){if(bt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Te,ct,lt.width,lt.height,lt.depth),Jt)if(T.layerUpdates.size>0){let Mt=Qh(lt.width,lt.height,T.format,T.type);for(let ae of T.layerUpdates){let Se=lt.data.subarray(ae*Mt/lt.data.BYTES_PER_ELEMENT,(ae+1)*Mt/lt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,lt.width,lt.height,1,Lt,F,Se)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,lt.width,lt.height,lt.depth,Lt,F,lt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,ct,lt.width,lt.height,lt.depth,0,Lt,F,lt.data);else if(T.isData3DTexture)wt?(bt&&e.texStorage3D(i.TEXTURE_3D,Te,ct,lt.width,lt.height,lt.depth),Jt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,lt.width,lt.height,lt.depth,Lt,F,lt.data)):e.texImage3D(i.TEXTURE_3D,0,ct,lt.width,lt.height,lt.depth,0,Lt,F,lt.data);else if(T.isFramebufferTexture){if(bt)if(wt)e.texStorage2D(i.TEXTURE_2D,Te,ct,lt.width,lt.height);else{let Mt=lt.width,ae=lt.height;for(let Se=0;Se<Te;Se++)e.texImage2D(i.TEXTURE_2D,Se,ct,Mt,ae,0,Lt,F,null),Mt>>=1,ae>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in i){let Mt=i.canvas;if(Mt.hasAttribute("layoutsubtree")||Mt.setAttribute("layoutsubtree","true"),lt.parentNode!==Mt){Mt.appendChild(lt),m.add(T),Mt.onpaint=ae=>{let Se=ae.changedElements;for(let Vt of m)Se.includes(Vt.image)&&(Vt.needsUpdate=!0)},Mt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,lt);else{let Se=i.RGBA,Vt=i.RGBA,$e=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Se,Vt,$e,lt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ut.length>0){if(wt&&bt){let Mt=ve(Ut[0]);e.texStorage2D(i.TEXTURE_2D,Te,ct,Mt.width,Mt.height)}for(let Mt=0,ae=Ut.length;Mt<ae;Mt++)rt=Ut[Mt],wt?Jt&&e.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Lt,F,rt):e.texImage2D(i.TEXTURE_2D,Mt,ct,Lt,F,rt);T.generateMipmaps=!1}else if(wt){if(bt){let Mt=ve(lt);e.texStorage2D(i.TEXTURE_2D,Te,ct,Mt.width,Mt.height)}Jt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Lt,F,lt)}else e.texImage2D(i.TEXTURE_2D,0,ct,Lt,F,lt);P(T)&&T.mipmapsAutoUpdate===!0&&R(St),Dt.__version=Pt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Wt(N,T,J){if(T.image.length!==6)return;let St=ze(N,T),ft=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+J);let Pt=n.get(ft);if(ft.version!==Pt.__version||St===!0){e.activeTexture(i.TEXTURE0+J);let Dt=Ye.getPrimaries(Ye.workingColorSpace),ot=T.colorSpace===hs?null:Ye.getPrimaries(T.colorSpace),lt=T.colorSpace===hs||Dt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let Lt=T.isCompressedTexture||T.image[0].isCompressedTexture,F=T.image[0]&&T.image[0].isDataTexture,ct=[];for(let Vt=0;Vt<6;Vt++)!Lt&&!F?ct[Vt]=C(T.image[Vt],!0,s.maxCubemapSize):ct[Vt]=F?T.image[Vt].image:T.image[Vt],ct[Vt]=fe(T,ct[Vt]);let rt=ct[0],Ut=r.convert(T.format,T.colorSpace),wt=r.convert(T.type),bt=I(T.internalFormat,Ut,wt,T.normalized,T.colorSpace),Jt=T.isVideoTexture!==!0,Te=Pt.__version===void 0||St===!0,Mt=ft.dataReady,ae=M(T,rt);Le(i.TEXTURE_CUBE_MAP,T);let Se;if(T.isDepthTexture){if(bt=y(T.format===cs,T.type),Te)if(Jt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,bt,rt.width,rt.height);else for(let Vt=0;Vt<6;Vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,bt,rt.width,rt.height,0,Ut,wt,null)}else if(Lt){Jt&&Te&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,bt,rt.width,rt.height);for(let Vt=0;Vt<6;Vt++){Se=ct[Vt].mipmaps;for(let $e=0;$e<Se.length;$e++){let Mn=Se[$e];T.format!==Ni?Ut!==null?Jt?Mt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e,0,0,Mn.width,Mn.height,Ut,Mn.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e,bt,Mn.width,Mn.height,0,Mn.data):Me("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Jt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e,0,0,Mn.width,Mn.height,Ut,wt,Mn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e,bt,Mn.width,Mn.height,0,Ut,wt,Mn.data)}}}else{if(Se=T.mipmaps,Jt&&Te){Se.length>0&&ae++;let Vt=ve(ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,bt,Vt.width,Vt.height)}for(let Vt=0;Vt<6;Vt++)if(F){Jt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,ct[Vt].width,ct[Vt].height,Ut,wt,ct[Vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,bt,ct[Vt].width,ct[Vt].height,0,Ut,wt,ct[Vt].data);for(let $e=0;$e<Se.length;$e++){let on=Se[$e].image[Vt].image;Jt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e+1,0,0,on.width,on.height,Ut,wt,on.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e+1,bt,on.width,on.height,0,Ut,wt,on.data)}}else{Jt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,0,0,Ut,wt,ct[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,0,bt,Ut,wt,ct[Vt]);for(let $e=0;$e<Se.length;$e++){let Mn=Se[$e];Jt?Mt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e+1,0,0,Ut,wt,Mn.image[Vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Vt,$e+1,bt,Ut,wt,Mn.image[Vt])}}}P(T)&&T.mipmapsAutoUpdate===!0&&R(i.TEXTURE_CUBE_MAP),Pt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function It(N,T,J,St,ft,Pt){let Dt=r.convert(J.format,J.colorSpace),ot=r.convert(J.type),lt=I(J.internalFormat,Dt,ot,J.normalized,J.colorSpace),Lt=n.get(T),F=n.get(J);if(F.__renderTarget=T,!Lt.__hasExternalTextures){let ct=Math.max(1,T.width>>Pt),rt=Math.max(1,T.height>>Pt);ft===i.TEXTURE_3D||ft===i.TEXTURE_2D_ARRAY?e.texImage3D(ft,Pt,lt,ct,rt,T.depth,0,Dt,ot,null):e.texImage2D(ft,Pt,lt,ct,rt,0,Dt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,St,ft,F.__webglTexture,0,en(T)):(ft===i.TEXTURE_2D||ft>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,St,ft,F.__webglTexture,Pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(N,T,J){if(i.bindRenderbuffer(i.RENDERBUFFER,N),T.depthBuffer){let St=T.depthTexture,ft=St&&St.isDepthTexture?St.type:null,Pt=y(T.stencilBuffer,ft),Dt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(T),Pt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(T),Pt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Pt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Dt,i.RENDERBUFFER,N)}else{let St=T.textures;for(let ft=0;ft<St.length;ft++){let Pt=St[ft],Dt=r.convert(Pt.format,Pt.colorSpace),ot=r.convert(Pt.type),lt=I(Pt.internalFormat,Dt,ot,Pt.normalized,Pt.colorSpace);Bt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,en(T),lt,T.width,T.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,en(T),lt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,lt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Zt(N,T,J){let St=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ft=n.get(T.depthTexture);ft.__renderTarget=T;let Pt=St?T.depthTexture.image[0]:T.depthTexture.image;(!ft.__webglTexture||Pt.width!==T.width||Pt.height!==T.height)&&(Pt.width=T.width,Pt.height=T.height,T.depthTexture.needsUpdate=!0),St?Ht(T.depthTexture,0):Gt(T.depthTexture,0);let Dt=ft.__webglTexture,ot=en(T),lt=St?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,Lt=T.depthTexture.format===cs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===rs)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,lt,Dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,lt,Dt,0);else if(T.depthTexture.format===cs)Bt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Lt,lt,Dt,0,ot):i.framebufferTexture2D(i.FRAMEBUFFER,Lt,lt,Dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ne(N){let T=n.get(N),J=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){let St=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),St){let ft=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,St.removeEventListener("dispose",ft)};St.addEventListener("dispose",ft),T.__depthDisposeCallback=ft}T.__boundDepthTexture=St}if(N.depthTexture&&!T.__autoAllocateDepthBuffer)if(J)for(let St=0;St<6;St++)Zt(T.__webglFramebuffer[St],N,St);else N.texture.mipmaps.length>0?Zt(T.__webglFramebuffer[0],N,0):Zt(T.__webglFramebuffer,N,0);else if(J){T.__webglDepthbuffer=[];for(let St=0;St<6;St++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[St]),T.__webglDepthbuffer[St]===void 0)T.__webglDepthbuffer[St]=i.createRenderbuffer(),gt(T.__webglDepthbuffer[St],N,!1);else{let ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer[St];i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Pt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),gt(T.__webglDepthbuffer,N,!1);else{let ft=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,ft,i.RENDERBUFFER,Pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function He(N,T,J){let St=n.get(N);T!==void 0&&It(St.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&Ne(N)}function Ve(N){let T=N.texture,J=n.get(N),St=n.get(T);N.addEventListener("dispose",$),D(N);let ft=N.textures,Pt=N.isWebGLCubeRenderTarget===!0,Dt=ft.length>1;if(Dt||(St.__webglTexture===void 0&&(St.__webglTexture=i.createTexture()),St.__version=T.version,a.memory.textures++),Pt){J.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0){J.__webglFramebuffer[ot]=[];for(let lt=0;lt<T.mipmaps.length;lt++)J.__webglFramebuffer[ot][lt]=i.createFramebuffer()}else J.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ot=0;ot<T.mipmaps.length;ot++)J.__webglFramebuffer[ot]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(Dt)for(let ot=0,lt=ft.length;ot<lt;ot++){let Lt=n.get(ft[ot]);Lt.__webglTexture===void 0&&(Lt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&Bt(N)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ot=0;ot<ft.length;ot++){let lt=ft[ot];J.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[ot]);let Lt=r.convert(lt.format,lt.colorSpace),F=r.convert(lt.type),ct=I(lt.internalFormat,Lt,F,lt.normalized,lt.colorSpace,N.isXRRenderTarget===!0),rt=en(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,ct,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,J.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(J.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Pt){e.bindTexture(i.TEXTURE_CUBE_MAP,St.__webglTexture),Le(i.TEXTURE_CUBE_MAP,T);for(let ot=0;ot<6;ot++)if(T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)It(J.__webglFramebuffer[ot][lt],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,lt);else It(J.__webglFramebuffer[ot],N,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);P(T)?R(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(Dt){for(let ot=0,lt=ft.length;ot<lt;ot++){let Lt=ft[ot],F=n.get(Lt),ct=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ct=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,F.__webglTexture),Le(ct,Lt),It(J.__webglFramebuffer,N,Lt,i.COLOR_ATTACHMENT0+ot,ct,0),P(Lt)&&R(ct)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ot=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,St.__webglTexture),Le(ot,T),T.mipmaps.length>0)for(let lt=0;lt<T.mipmaps.length;lt++)It(J.__webglFramebuffer[lt],N,T,i.COLOR_ATTACHMENT0,ot,lt);else It(J.__webglFramebuffer,N,T,i.COLOR_ATTACHMENT0,ot,0);P(T)?R(ot):T.mipmaps.length>0&&i.texParameteri(ot,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&Ne(N)}function G(N){let T=N.textures;for(let J=0,St=T.length;J<St;J++){let ft=T[J];if(P(ft)&&ft.mipmapsAutoUpdate===!0){let Pt=d(N),Dt=n.get(ft).__webglTexture;e.bindTexture(Pt,Dt),R(Pt),e.unbindTexture()}}}let _n=[];function Ue(N){if(N.samples>0){if(Bt(N)===!1){let T=N.textures,J=N.width,St=N.height,ft=i.COLOR_BUFFER_BIT,Pt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Dt=n.get(N),ot=T.length>1;if(ot)for(let Lt=0;Lt<T.length;Lt++)e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let Lt=0;Lt<T.length;Lt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ft|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ft|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let F=n.get(T[Lt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,F,0)}i.blitFramebuffer(0,0,J,St,0,0,J,St,ft,i.NEAREST),l===!0&&(_n.length=0,_n.push(i.COLOR_ATTACHMENT0+Lt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&_n.push(Pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_n))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let Lt=0;Lt<T.length;Lt++){e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.RENDERBUFFER,Dt.__webglColorRenderbuffer[Lt]);let F=n.get(T[Lt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Dt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Lt,i.TEXTURE_2D,F,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let T=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function en(N){return Math.min(s.maxSamples,N.samples)}function Bt(N){let T=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function un(N){let T=a.render.frame;f.get(N)!==T&&(f.set(N,T),N.update())}function fe(N,T){let J=N.colorSpace,St=N.format,ft=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||J!==va&&J!==hs&&(Ye.getTransfer(J)===tn?(St!==Ni||ft!==ei)&&Me("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ye("WebGLTextures: Unsupported texture color space:",J)),T}function ve(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=re,this.resetTextureUnits=it,this.getTextureUnits=pt,this.setTextureUnits=te,this.setTexture2D=Gt,this.setTexture2DArray=Nt,this.setTexture3D=ue,this.setTextureCube=Ht,this.rebindTextures=He,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Ue,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=It,this.useMultisampledRTT=Bt,this.dispose=X}function s1(i,t){function e(n,s=hs){let r,a=Ye.getTransfer(s);if(n===ei)return i.UNSIGNED_BYTE;if(n===Dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Oh)return i.BYTE;if(n===Bh)return i.SHORT;if(n===Yr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Li)return i.HALF_FLOAT;if(n===Gh)return i.ALPHA;if(n===Hh)return i.RGB;if(n===Ni)return i.RGBA;if(n===rs)return i.DEPTH_COMPONENT;if(n===cs)return i.DEPTH_STENCIL;if(n===Fl)return i.RED;if(n===Ol)return i.RED_INTEGER;if(n===As)return i.RG;if(n===Bl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===to||n===eo||n===no||n===io)if(a===tn)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===to)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===to)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===eo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===io)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kl||n===Gl||n===Hl||n===Vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===kl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wl||n===ql||n===Xl||n===Yl||n===$l||n===so||n===Zl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wl||n===ql)return a===tn?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Yl)return r.COMPRESSED_R11_EAC;if(n===$l)return r.COMPRESSED_SIGNED_R11_EAC;if(n===so)return r.COMPRESSED_RG11_EAC;if(n===Zl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Jl||n===Kl||n===Ql||n===jl||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===lc||n===cc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Jl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Kl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ql)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===jl)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===lc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cc)return a===tn?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hc||n===uc||n===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hc)return a===tn?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===pc||n===ro||n===mc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===dc)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ro)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===mc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Js?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var r1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,a1=`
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

}`,fu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Hi({vertexShader:r1,fragmentShader:a1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Oe(new vi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},du=class extends Bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,m=null,u=null,p=null,x=null,A=typeof XRWebGLBinding<"u",_=new fu,g={},C=e.getContextAttributes(),P=null,R=null,d=[],I=[],y=new yt,M=null,D=null,w=new qn;w.viewport=new pn;let V=new qn;V.viewport=new pn;let $=[w,V],et=new Al,O=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(at){let Gt=d[at];return Gt===void 0&&(Gt=new Nr,d[at]=Gt),Gt.getTargetRaySpace()},this.getControllerGrip=function(at){let Gt=d[at];return Gt===void 0&&(Gt=new Nr,d[at]=Gt),Gt.getGripSpace()},this.getHand=function(at){let Gt=d[at];return Gt===void 0&&(Gt=new Nr,d[at]=Gt),Gt.getHandSpace()};function st(at){let Gt=I.indexOf(at.inputSource);if(Gt===-1)return;let Nt=d[Gt];Nt!==void 0&&(Nt.update(at.inputSource,at.frame,c||a),Nt.dispatchEvent({type:at.type,data:at.inputSource}))}function j(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",j),s.removeEventListener("inputsourceschange",vt);for(let at=0;at<d.length;at++){let Gt=I[at];Gt!==null&&(I[at]=null,d[at].disconnect(Gt))}O=null,X=null,_.reset();for(let at in g)delete g[at];if(t.setRenderTarget(P),p=null,u=null,m=null,s=null,R=null,re.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(y.width,y.height,!1),D!==null){let at=D.camera;at.fov=D.fov,at.zoom=D.zoom,at.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(at){r=at,n.isPresenting===!0&&Me("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(at){o=at,n.isPresenting===!0&&Me("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(at){c=at},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return m===null&&A&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(at){if(s=at,s!==null){if(P=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",j),s.addEventListener("inputsourceschange",vt),C.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(y),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Nt=null,ue=null,Ht=null;C.depth&&(Ht=C.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Nt=C.stencil?cs:rs,ue=C.stencil?Js:Pi);let me={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};m=this.getBinding(),u=m.createProjectionLayer(me),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),R=new oi(u.textureWidth,u.textureHeight,{format:Ni,type:ei,depthTexture:new os(u.textureWidth,u.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,Nt),stencilBuffer:C.stencil,colorSpace:t.outputColorSpace,samples:C.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Nt={antialias:C.antialias,alpha:!0,depth:C.depth,stencil:C.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),R=new oi(p.framebufferWidth,p.framebufferHeight,{format:Ni,type:ei,colorSpace:t.outputColorSpace,stencilBuffer:C.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}R.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),re.setContext(s),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function vt(at){for(let Gt=0;Gt<at.removed.length;Gt++){let Nt=at.removed[Gt],ue=I.indexOf(Nt);ue>=0&&(I[ue]=null,d[ue].disconnect(Nt))}for(let Gt=0;Gt<at.added.length;Gt++){let Nt=at.added[Gt],ue=I.indexOf(Nt);if(ue===-1){for(let me=0;me<d.length;me++)if(me>=I.length){I.push(Nt),ue=me;break}else if(I[me]===null){I[me]=Nt,ue=me;break}if(ue===-1)break}let Ht=d[ue];Ht&&Ht.connect(Nt)}}function nt(at,Gt){Gt===null?at.matrixWorld.copy(at.matrix):at.matrixWorld.multiplyMatrices(Gt.matrixWorld,at.matrix),at.matrixWorldInverse.copy(at.matrixWorld).invert()}this.updateCamera=function(at){if(s===null)return;let Gt=at.near,Nt=at.far;_.texture!==null&&(_.depthNear>0&&(Gt=_.depthNear),_.depthFar>0&&(Nt=_.depthFar)),et.near=V.near=w.near=Gt,et.far=V.far=w.far=Nt,(O!==et.near||X!==et.far)&&(s.updateRenderState({depthNear:et.near,depthFar:et.far}),O=et.near,X=et.far),et.layers.mask=at.layers.mask|6,w.layers.mask=et.layers.mask&-5,V.layers.mask=et.layers.mask&-3;let ue=at.parent,Ht=et.cameras;nt(et,ue);for(let me=0;me<Ht.length;me++)nt(Ht[me],ue);et.projectionMatrix.copy(w.projectionMatrix),et.projectionMatrixInverse.copy(w.projectionMatrixInverse),D===null&&at.isPerspectiveCamera&&(D={camera:at,fov:at.fov,zoom:at.zoom}),it(at,et,ue)};function it(at,Gt,Nt){Nt===null?at.matrix.copy(Gt.matrixWorld):(at.matrix.copy(Nt.matrixWorld),at.matrix.invert(),at.matrix.multiply(Gt.matrixWorld)),at.matrix.decompose(at.position,at.quaternion,at.scale),at.updateMatrixWorld(!0),at.projectionMatrix.copy(Gt.projectionMatrix),at.projectionMatrixInverse.copy(Gt.projectionMatrixInverse),at.isPerspectiveCamera&&(at.fov=al*2*Math.atan(1/at.projectionMatrix.elements[5]),at.zoom=1)}this.getCamera=function(){return et},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(at){l=at,u!==null&&(u.fixedFoveation=at),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=at)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(et)},this.getCameraTexture=function(at){return g[at]};let pt=null;function te(at,Gt){if(f=Gt.getViewerPose(c||a),x=Gt,f!==null){let Nt=f.views;p!==null&&(t.setRenderTargetFramebuffer(R,p.framebuffer),t.setRenderTarget(R));let ue=!1;Nt.length!==et.cameras.length&&(et.cameras.length=0,ue=!0);for(let ge=0;ge<Nt.length;ge++){let Le=Nt[ge],ze=null;if(p!==null)ze=p.getViewport(Le);else{let Ot=m.getViewSubImage(u,Le);ze=Ot.viewport,ge===0&&(t.setRenderTargetTextures(R,Ot.colorTexture,Ot.depthStencilTexture),t.setRenderTarget(R))}let mt=$[ge];mt===void 0&&(mt=new qn,mt.layers.enable(ge),mt.viewport=new pn,$[ge]=mt),mt.matrix.fromArray(Le.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Le.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(ze.x,ze.y,ze.width,ze.height),ge===0&&(et.matrix.copy(mt.matrix),et.matrix.decompose(et.position,et.quaternion,et.scale)),ue===!0&&et.cameras.push(mt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&A){m=n.getBinding();let ge=m.getDepthInformation(Nt[0]);ge&&ge.isValid&&ge.texture&&_.init(ge,s.renderState)}if(Ht&&Ht.includes("camera-access")&&A){t.state.unbindTexture(),m=n.getBinding();for(let ge=0;ge<Nt.length;ge++){let Le=Nt[ge].camera;if(Le){let ze=g[Le];ze||(ze=new Na,g[Le]=ze);let mt=m.getCameraImage(Le);ze.sourceTexture=mt}}}}for(let Nt=0;Nt<d.length;Nt++){let ue=I[Nt],Ht=d[Nt];ue!==null&&Ht!==void 0&&Ht.update(ue,Gt,c||a)}pt&&pt(at,Gt),Gt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Gt}),x=null}let re=new Ld;re.setAnimationLoop(te),this.setAnimationLoop=function(at){pt=at},this.dispose=function(){}}},o1=new Ke,Hd=new Ae;Hd.set(-1,0,0,0,1,0,0,0,1);function l1(i,t){function e(_,g){_.matrixAutoUpdate===!0&&_.updateMatrix(),g.value.copy(_.matrix)}function n(_,g){g.color.getRGB(_.fogColor.value,Zh(i)),g.isFog?(_.fogNear.value=g.near,_.fogFar.value=g.far):g.isFogExp2&&(_.fogDensity.value=g.density)}function s(_,g,C,P,R){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(_,g):g.isMeshLambertMaterial?(r(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(_,g),m(_,g)):g.isMeshPhongMaterial?(r(_,g),f(_,g),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(_,g),u(_,g),g.isMeshPhysicalMaterial&&p(_,g,R)):g.isMeshMatcapMaterial?(r(_,g),x(_,g)):g.isMeshDepthMaterial?r(_,g):g.isMeshDistanceMaterial?(r(_,g),A(_,g)):g.isMeshNormalMaterial?r(_,g):g.isLineBasicMaterial?(a(_,g),g.isLineDashedMaterial&&o(_,g)):g.isPointsMaterial?l(_,g,C,P):g.isSpriteMaterial?c(_,g):g.isShadowMaterial?(_.color.value.copy(g.color),_.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(_,g){_.opacity.value=g.opacity,g.color&&_.diffuse.value.copy(g.color),g.emissive&&_.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.bumpMap&&(_.bumpMap.value=g.bumpMap,e(g.bumpMap,_.bumpMapTransform),_.bumpScale.value=g.bumpScale,g.side===Gn&&(_.bumpScale.value*=-1)),g.normalMap&&(_.normalMap.value=g.normalMap,e(g.normalMap,_.normalMapTransform),_.normalScale.value.copy(g.normalScale),g.side===Gn&&_.normalScale.value.negate()),g.displacementMap&&(_.displacementMap.value=g.displacementMap,e(g.displacementMap,_.displacementMapTransform),_.displacementScale.value=g.displacementScale,_.displacementBias.value=g.displacementBias),g.emissiveMap&&(_.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,_.emissiveMapTransform)),g.specularMap&&(_.specularMap.value=g.specularMap,e(g.specularMap,_.specularMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest);let C=t.get(g),P=C.envMap,R=C.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(o1.makeRotationFromEuler(R)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Hd),_.reflectivity.value=g.reflectivity,_.ior.value=g.ior,_.refractionRatio.value=g.refractionRatio),g.lightMap&&(_.lightMap.value=g.lightMap,_.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,_.lightMapTransform)),g.aoMap&&(_.aoMap.value=g.aoMap,_.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,_.aoMapTransform))}function a(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform))}function o(_,g){_.dashSize.value=g.dashSize,_.totalSize.value=g.dashSize+g.gapSize,_.scale.value=g.scale}function l(_,g,C,P){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.size.value=g.size*C,_.scale.value=P*.5,g.map&&(_.map.value=g.map,e(g.map,_.uvTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function c(_,g){_.diffuse.value.copy(g.color),_.opacity.value=g.opacity,_.rotation.value=g.rotation,g.map&&(_.map.value=g.map,e(g.map,_.mapTransform)),g.alphaMap&&(_.alphaMap.value=g.alphaMap,e(g.alphaMap,_.alphaMapTransform)),g.alphaTest>0&&(_.alphaTest.value=g.alphaTest)}function f(_,g){_.specular.value.copy(g.specular),_.shininess.value=Math.max(g.shininess,1e-4)}function m(_,g){g.gradientMap&&(_.gradientMap.value=g.gradientMap)}function u(_,g){_.metalness.value=g.metalness,g.metalnessMap&&(_.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,_.metalnessMapTransform)),_.roughness.value=g.roughness,g.roughnessMap&&(_.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,_.roughnessMapTransform)),g.envMap&&(_.envMapIntensity.value=g.envMapIntensity)}function p(_,g,C){_.ior.value=g.ior,g.diffuseRoughness>0&&(_.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),g.sheen>0&&(_.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),_.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(_.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,_.sheenColorMapTransform)),g.sheenRoughnessMap&&(_.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,_.sheenRoughnessMapTransform))),g.clearcoat>0&&(_.clearcoat.value=g.clearcoat,_.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(_.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,_.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(_.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Gn&&_.clearcoatNormalScale.value.negate())),g.dispersion>0&&(_.dispersion.value=g.dispersion),g.retroreflectivity>0&&(_.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(_.iridescence.value=g.iridescence,_.iridescenceIOR.value=g.iridescenceIOR,_.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(_.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,_.iridescenceMapTransform)),g.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),g.transmission>0&&(_.transmission.value=g.transmission,_.transmissionSamplerMap.value=C.texture,_.transmissionSamplerSize.value.set(C.width,C.height),g.transmissionMap&&(_.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,_.transmissionMapTransform)),_.thickness.value=g.thickness,g.thicknessMap&&(_.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=g.attenuationDistance,_.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(_.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(_.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=g.specularIntensity,_.specularColor.value.copy(g.specularColor),g.specularColorMap&&(_.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,_.specularColorMapTransform)),g.specularIntensityMap&&(_.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,g){g.matcap&&(_.matcap.value=g.matcap)}function A(_,g){let C=t.get(g).light;_.referencePosition.value.setFromMatrixPosition(C.matrixWorld),_.nearDistance.value=C.shadow.camera.near,_.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function c1(i,t,e,n){let s={},r={};function a(C,P){let R=P.program;n.uniformBlockBinding(C,R,s[C.id])}function o(C,P){let R=s[C.id];R===void 0&&(x(C),R=l(C),s[C.id]=R,C.addEventListener("dispose",_));let d=P.program;n.updateUBOMapping(C,d);let I=t.render.frame;r[C.id]!==I&&(c(C),r[C.id]=I)}function l(C){let P=i.createBuffer(),R=C.__size,d=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,P),i.bufferData(i.UNIFORM_BUFFER,R,d),i.bindBuffer(i.UNIFORM_BUFFER,null),P}function c(C){let P=s[C.id],R=C.uniforms,d=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,P);for(let I=0,y=R.length;I<y;I++){let M=R[I];if(Array.isArray(M))for(let D=0,w=M.length;D<w;D++)f(M[D],I,D,d);else f(M,I,0,d)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(C,P,R,d){if(u(C,P,R,d)===!0){let I=C.__offset,y=C.value;if(Array.isArray(y)){let M=0;for(let D=0;D<y.length;D++){let w=y[D],V=A(w,!0);m(w,C.__data,M),M+=V.storage/Float32Array.BYTES_PER_ELEMENT}}else m(y,C.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}function m(C,P,R){typeof C=="number"||typeof C=="boolean"?P[R]=C:C.isMatrix3?(P[R]=C.elements[0],P[R+1]=C.elements[1],P[R+2]=C.elements[2],P[R+3]=0,P[R+4]=C.elements[3],P[R+5]=C.elements[4],P[R+6]=C.elements[5],P[R+7]=0,P[R+8]=C.elements[6],P[R+9]=C.elements[7],P[R+10]=C.elements[8],P[R+11]=0):ArrayBuffer.isView(C)?P.set(C.subarray(0,P.length-R),R):C.toArray(P,R)}function u(C,P,R,d){let I=C.value,y=P+"_"+R;if(Array.isArray(I)){d[y]===void 0&&(d[y]=[]);let M=d[y],D=!1;for(let w=0;w<I.length;w++)p(I[w],M,w)===!0&&(D=!0);return D}return p(I,d,y)}function p(C,P,R){if(P[R]===void 0)return typeof C=="number"||typeof C=="boolean"?P[R]=C:ArrayBuffer.isView(C)?P[R]=C.slice():P[R]=C.clone(),!0;{let d=P[R];if(typeof C=="number"||typeof C=="boolean"){if(d!==C)return P[R]=C,!0}else{if(ArrayBuffer.isView(C))return!0;if(d.equals(C)===!1)return d.copy(C),!0}}return!1}function x(C){let P=C.uniforms,R=0,d=16;for(let y=0,M=P.length;y<M;y++){let D=Array.isArray(P[y])?P[y]:[P[y]];for(let w=0,V=D.length;w<V;w++){let $=D[w],et=Array.isArray($.value)?$.value:[$.value],O=Array.isArray(P[y])||Array.isArray($.value),X=R;for(let j=0,vt=et.length;j<vt;j++){let nt=et[j],it=A(nt,O),pt=R%d,te=pt%it.boundary,re=pt+te;R+=te,re!==0&&d-re<it.storage&&(R+=d-re),j===0&&(X=R),R+=it.storage}let st=$.type==="int"?Int32Array:$.type==="uint"?Uint32Array:Float32Array;$.__data=new st((R-X)/Float32Array.BYTES_PER_ELEMENT),$.__offset=X}}let I=R%d;return I>0&&(R+=d-I),C.__size=R,C.__cache={},this}function A(C,P){let R={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(R.boundary=4,R.storage=4):C.isVector2?(R.boundary=8,R.storage=8):C.isVector3||C.isColor?(R.boundary=16,R.storage=12):C.isVector4?(R.boundary=16,R.storage=16):C.isMatrix3?(R.boundary=16,R.storage=48):C.isMatrix4?(R.boundary=16,R.storage=64):C.isTexture?Me("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(C)?(R.boundary=16,R.storage=C.byteLength):Me("WebGLRenderer: Unsupported uniform value type.",C),P===!0&&(R.boundary=16,R.storage=Math.ceil(R.storage/16)*16),R}function _(C){let P=C.target;P.removeEventListener("dispose",_),i.deleteBuffer(s[P.id]),delete s[P.id],delete r[P.id]}function g(){for(let C in s)i.deleteBuffer(s[C]);s={},r={}}return{bind:a,update:o,dispose:g}}var h1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wi=null;function u1(){return Wi===null&&(Wi=new Ca(h1,16,16,As,Li),Wi.name="DFG_LUT",Wi.minFilter=Qn,Wi.magFilter=Qn,Wi.wrapS=Oi,Wi.wrapT=Oi,Wi.generateMipmaps=!1,Wi.needsUpdate=!0),Wi}var vc=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:u=!1,outputBufferType:p=ei}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=a;let A=p,_=new Set([zl,Bl,Ol]),g=new Set([ei,Pi,Yr,Js,Dl,Ul]),C=new Uint32Array(4),P=new Int32Array(4),R={textures:[],min:[],max:[],resolution:[]},d=null,I=null,y=[],M=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,V=!1,$=null,et=null,O=null,X=null;this._outputColorSpace=Ln;let st=0,j=0,vt=null,nt=-1,it=null,pt=new pn,te=new pn,re=null,at=new Ee(0),Gt=0,Nt=e.width,ue=e.height,Ht=1,me=null,an=null,ge=new pn(0,0,Nt,ue),Le=new pn(0,0,Nt,ue),ze=!1,mt=new Ms,Ot=new hl,Ct=!1,Wt=!1,It=new Ke,gt=new k,Zt=new pn,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},He=!1;function Ve(){return vt===null?Ht:1}let G=n;function _n(E,z){return e.getContext(E,z)}let Ue,en,Bt,un,fe,ve,N,T,J,St,ft,Pt,Dt,ot,lt,Lt,F,ct,rt,Ut,wt,bt,Jt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Se,!1),e.addEventListener("webglcontextcreationerror",Vt,!1),G===null){let z="webgl2";if(G=_n(z,E),G===null)throw _n(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Te()}catch(E){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),ye("WebGLRenderer: "+E.message),E}function Te(){Ue=new Sx(G),Ue.init(),wt=new s1(G,Ue),en=new ux(G,Ue,t,wt),Bt=new n1(G,Ue),en.reversedDepthBuffer&&u&&Bt.buffers.depth.setReversed(!0),et=G.createFramebuffer(),O=G.createFramebuffer(),X=G.createFramebuffer(),un=new Tx(G),fe=new H_,ve=new i1(G,Ue,Bt,fe,en,wt,un),N=new Mx(w),T=new Am(G),bt=new cx(G,T),J=new bx(G,T,un,bt),St=new Ax(G,J,T,bt,un),ct=new wx(G,en,ve),lt=new fx(fe),ft=new G_(w,N,Ue,en,bt,lt),Pt=new l1(w,fe),Dt=new W_,ot=new J_(Ue),F=new lx(w,N,Bt,St,x,l),Lt=new e1(w,St,en),Jt=new c1(G,un,en,Bt),rt=new hx(G,Ue,un),Ut=new Ex(G,Ue,un),un.programs=ft.programs,w.capabilities=en,w.extensions=Ue,w.properties=fe,w.renderLists=Dt,w.shadowMap=Lt,w.state=Bt,w.info=un}A!==ei&&(D=new Cx(A,e.width,e.height,o,s,r));let Mt=new du(w,G);this.xr=Mt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=Ue.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ue.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(E){E!==void 0&&(Ht=E,this.setSize(Nt,ue,!1))},this.getSize=function(E){return E.set(Nt,ue)},this.setSize=function(E,z,W=!0){if(Mt.isPresenting){Me("WebGLRenderer: Can't change size while VR device is presenting.");return}Nt=E,ue=z,e.width=Math.floor(E*Ht),e.height=Math.floor(z*Ht),W===!0&&(e.style.width=E+"px",e.style.height=z+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(Nt*Ht,ue*Ht).floor()},this.setDrawingBufferSize=function(E,z,W){Nt=E,ue=z,Ht=W,e.width=Math.floor(E*W),e.height=Math.floor(z*W),this.setViewport(0,0,E,z)},this.setEffects=function(E){if(A===ei){ye("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let z=0;z<E.length;z++)if(E[z].isOutputPass===!0){Me("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(pt)},this.getViewport=function(E){return E.copy(ge)},this.setViewport=function(E,z,W,Z){E.isVector4?ge.set(E.x,E.y,E.z,E.w):ge.set(E,z,W,Z),Bt.viewport(pt.copy(ge).multiplyScalar(Ve()).round())},this.getScissor=function(E){return E.copy(Le)},this.setScissor=function(E,z,W,Z){E.isVector4?Le.set(E.x,E.y,E.z,E.w):Le.set(E,z,W,Z),Bt.scissor(te.copy(Le).multiplyScalar(Ve()).round())},this.getScissorTest=function(){return ze},this.setScissorTest=function(E){Bt.setScissorTest(ze=E)},this.setOpaqueSort=function(E){me=E},this.setTransparentSort=function(E){an=E},this.getClearColor=function(E){return E.copy(F.getClearColor())},this.setClearColor=function(){F.setClearColor(...arguments)},this.getClearAlpha=function(){return F.getClearAlpha()},this.setClearAlpha=function(){F.setClearAlpha(...arguments)},this.clear=function(E=!0,z=!0,W=!0){let Z=0;if(E){let H=!1;if(vt!==null){let xt=vt.texture.format;H=_.has(xt)}if(H){let xt=vt.texture.type,kt=g.has(xt),Et=F.getClearColor(),Xt=F.getClearAlpha(),Tt=Et.r,be=Et.g,Fe=Et.b;kt?(C[0]=Tt,C[1]=be,C[2]=Fe,C[3]=Xt,G.clearBufferuiv(G.COLOR,0,C)):(P[0]=Tt,P[1]=be,P[2]=Fe,P[3]=Xt,G.clearBufferiv(G.COLOR,0,P))}else Z|=G.COLOR_BUFFER_BIT}z&&(Z|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(Z|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&G.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),$=E},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Se,!1),e.removeEventListener("webglcontextcreationerror",Vt,!1),F.dispose(),Dt.dispose(),ot.dispose(),ve.dispose(),fe.dispose(),N.dispose(),St.dispose(),J.dispose(),bt.dispose(),Jt.dispose(),ft.dispose(),Mt.dispose(),Mt.removeEventListener("sessionstart",Cn),Mt.removeEventListener("sessionend",mn),hn.stop()};function ae(E){E.preventDefault(),Sa("WebGLRenderer: Context Lost."),V=!0}function Se(){Sa("WebGLRenderer: Context Restored."),V=!1;let E=un.autoReset,z=Lt.enabled,W=Lt.autoUpdate,Z=Lt.needsUpdate,H=Lt.type;Te(),un.autoReset=E,Lt.enabled=z,Lt.autoUpdate=W,Lt.needsUpdate=Z,Lt.type=H}function Vt(E){ye("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $e(E){let z=E.target;z.removeEventListener("dispose",$e),Mn(z)}function Mn(E){on(E),fe.remove(E)}function on(E){let z=fe.get(E).programs;z!==void 0&&(z.forEach(function(W){ft.releaseProgram(W)}),E.isShaderMaterial&&ft.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,W,Z,H,xt){z===null&&(z=Ne);let kt=H.isMesh&&H.matrixWorld.determinantAffine()<0,Et=Tc(E,z,W,Z,H);Bt.setMaterial(Z,kt);let Xt=W.index,Tt=1;if(Z.wireframe===!0){if(Xt=J.getWireframeAttribute(W),Xt===void 0)return;Tt=2}let be=W.drawRange,Fe=W.attributes.position,Yt=be.start*Tt,he=(be.start+be.count)*Tt;xt!==null&&(Yt=Math.max(Yt,xt.start*Tt),he=Math.min(he,(xt.start+xt.count)*Tt)),Xt!==null?(Yt=Math.max(Yt,0),he=Math.min(he,Xt.count)):Fe!=null&&(Yt=Math.max(Yt,0),he=Math.min(he,Fe.count));let ln=he-Yt;if(ln<0||ln===1/0)return;bt.setup(H,Z,Et,W,Xt);let Ie,Pe=rt;if(Xt!==null&&(Ie=T.get(Xt),Pe=Ut,Pe.setIndex(Ie)),H.isMesh)Z.wireframe===!0?(Bt.setLineWidth(Z.wireframeLinewidth*Ve()),Pe.setMode(G.LINES)):Pe.setMode(G.TRIANGLES);else if(H.isLine){let In=Z.linewidth;In===void 0&&(In=1),Bt.setLineWidth(In*Ve()),H.isLineSegments?Pe.setMode(G.LINES):H.isLineLoop?Pe.setMode(G.LINE_LOOP):Pe.setMode(G.LINE_STRIP)}else H.isPoints?Pe.setMode(G.POINTS):H.isSprite&&Pe.setMode(G.TRIANGLES);if(H.isBatchedMesh)if(Ue.get("WEBGL_multi_draw"))Pe.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let In=H._multiDrawStarts,ie=H._multiDrawCounts,bn=H._multiDrawCount,we=Xt?T.get(Xt).bytesPerElement:1,En=fe.get(Z).currentProgram.getUniforms();for(let Pn=0;Pn<bn;Pn++)En.setValue(G,"_gl_DrawID",Pn),Pe.render(In[Pn]/we,ie[Pn])}else if(H.isInstancedMesh)Pe.renderInstances(Yt,ln,H.count);else if(W.isInstancedBufferGeometry){let In=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,ie=Math.min(W.instanceCount,In);Pe.renderInstances(Yt,ln,ie)}else Pe.render(Yt,ln)};function sn(E,z,W,Z){$!==null&&E.isNodeMaterial&&$.setObject(Z,E),Ct===!0&&lt.setState(E,W,!1),E.transparent===!0&&E.side===yi&&E.forceSinglePass===!1?(E.side=Gn,E.needsUpdate=!0,Is(E,z,Z),E.side=ws,E.needsUpdate=!0,Is(E,z,Z),E.side=yi):Is(E,z,Z)}this.compile=function(E,z,W=null){W===null&&(W=E),$!==null&&$.renderStart(E,z,W),I=ot.get(W),I.init(z),M.push(I),W.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(z.layers)&&(I.pushLight(H),H.castShadow&&I.pushShadow(H))}),I.setupLights(),$!==null&&$.updateLights(I.state.lightsArray),Wt=this.localClippingEnabled,Ct=lt.init(this.clippingPlanes,Wt),Ct===!0&&lt.setGlobalState(this.clippingPlanes,z),$!==null&&Lt.render(I.state.shadowsArray,W,z);let Z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let kt=0;kt<xt.length;kt++){let Et=xt[kt];sn(Et,W,z,H),Z.add(Et)}else sn(xt,W,z,H),Z.add(xt)}),I=M.pop(),$!==null&&$.renderEnd(),Z},this.compileAsync=function(E,z,W=null){let Z=this.compile(E,z,W);return new Promise(H=>{function xt(){if(Z.forEach(function(kt){let Xt=fe.get(kt).currentProgram;(Xt===void 0||Xt.isReady())&&Z.delete(kt)}),Z.size===0){H(E);return}setTimeout(xt,10)}Ue.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Rn=null;function bi(E){Rn&&Rn(E)}function Cn(){hn.stop()}function mn(){hn.start()}let hn=new Ld;hn.setAnimationLoop(bi),typeof self<"u"&&hn.setContext(self),this.setAnimationLoop=function(E){Rn=E,Mt.setAnimationLoop(E),E===null?hn.stop():hn.start()},Mt.addEventListener("sessionstart",Cn),Mt.addEventListener("sessionend",mn),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){ye("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(V===!0)return;$!==null&&$.renderStart(E,z);let W=Mt.enabled===!0&&Mt.isPresenting===!0,Z=D!==null&&(vt===null||W)&&D.begin(w,vt);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Mt.enabled===!0&&Mt.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Mt.cameraAutoUpdate===!0&&Mt.updateCamera(z),z=Mt.getCamera()),E.isScene===!0&&E.onBeforeRender(w,E,z,vt),I=ot.get(E,M.length),I.init(z),I.state.textureUnits=ve.getTextureUnits(),M.push(I),It.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ot.setFromArrayCamera(z):mt.setFromProjectionMatrix(It,mi,z.reversedDepth),Wt=this.localClippingEnabled,Ct=lt.init(this.clippingPlanes,Wt),d=Dt.get(E,y.length),d.init(),y.push(d),this.info.render.frame++,Mt.enabled===!0&&Mt.isPresenting===!0){let kt=w.xr.getDepthSensingMesh();kt!==null&&js(kt,z,-1/0,w.sortObjects)}js(E,z,0,w.sortObjects),d.finish(),$!==null&&$.updateLights(I.state.lightsArray),w.sortObjects===!0&&d.sort(me,an),He=Mt.enabled===!1||Mt.isPresenting===!1||Mt.hasDepthSensing()===!1,He&&F.addToRenderList(d,E),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&lt.beginShadows();let H=I.state.shadowsArray;if(Lt.render(H,E,z),Ct===!0&&lt.endShadows(),(Z&&D.hasRenderPass())===!1){let kt=d.opaque,Et=d.transmissive;if(I.setupLights(),z.isArrayCamera){let Xt=z.cameras;if(Et.length>0)for(let Tt=0,be=Xt.length;Tt<be;Tt++){let Fe=Xt[Tt];$n(kt,Et,E,Fe)}He&&F.render(E);for(let Tt=0,be=Xt.length;Tt<be;Tt++){let Fe=Xt[Tt];tr(d,E,Fe,Fe.viewport)}}else Et.length>0&&$n(kt,Et,E,z),He&&F.render(E),tr(d,E,z)}vt!==null&&j===0&&(ve.updateMultisampleRenderTarget(vt),ve.updateRenderTargetMipmap(vt)),Z&&D.end(w),E.isScene===!0&&E.onAfterRender(w,E,z),bt.resetDefaultState(),nt=-1,it=null,M.pop(),M.length>0?(I=M[M.length-1],ve.setTextureUnits(I.state.textureUnits),Ct===!0&&lt.setGlobalState(w.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?d=y[y.length-1]:d=null,$!==null&&$.renderEnd()};function js(E,z,W,Z){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)I.pushLight(E),E.castShadow&&I.pushShadow(E);else if(E.isSprite){let kt=z.isArrayCamera?Ot:mt;if(!E.frustumCulled||E.intersectsFrustum(kt)){Z&&Zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(It);let Et=St.update(E),Xt=E.material;Xt.visible&&d.push(E,Et,Xt,W,Zt.z,null,z)}}else if(E.isMesh||E.isLine||E.isPoints){let kt=z.isArrayCamera?Ot:mt;if(!E.frustumCulled||E.intersectsFrustum(kt)){let Et=St.update(E),Xt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Zt.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),Zt.copy(Et.boundingSphere.center)),Zt.applyMatrix4(E.matrixWorld).applyMatrix4(It)),Array.isArray(Xt)){let Tt=Et.groups;for(let be=0,Fe=Tt.length;be<Fe;be++){let Yt=Tt[be],he=Xt[Yt.materialIndex];he&&he.visible&&d.push(E,Et,he,W,Zt.z,Yt,z)}}else Xt.visible&&d.push(E,Et,Xt,W,Zt.z,null,z)}}}let xt=E.children;for(let kt=0,Et=xt.length;kt<Et;kt++)js(xt[kt],z,W,Z)}function tr(E,z,W,Z){let{opaque:H,transmissive:xt,transparent:kt}=E;I.setupLightsView(W),Ct===!0&&lt.setGlobalState(w.clippingPlanes,W),Z&&Bt.viewport(pt.copy(Z)),H.length>0&&Xi(H,z,W),xt.length>0&&Xi(xt,z,W),kt.length>0&&Xi(kt,z,W),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function $n(E,z,W,Z){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[Z.id]===void 0){let Yt=Ue.has("EXT_color_buffer_half_float")||Ue.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[Z.id]=new oi(1,1,{generateMipmaps:!0,type:Yt?Li:ei,minFilter:ls,samples:Math.max(4,en.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ye.workingColorSpace})}let xt=I.state.transmissionRenderTarget[Z.id],kt=Z.viewport||pt;xt.setSize(kt.z*w.transmissionResolutionScale,kt.w*w.transmissionResolutionScale);let Et=w.getRenderTarget(),Xt=w.getActiveCubeFace(),Tt=w.getActiveMipmapLevel();w.setRenderTarget(xt),w.getClearColor(at),Gt=w.getClearAlpha(),Gt<1&&w.setClearColor(16777215,.5),w.clear(),He&&F.render(W);let be=w.toneMapping;w.toneMapping=Vi;let Fe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),I.setupLightsView(Z),Ct===!0&&lt.setGlobalState(w.clippingPlanes,Z),Xi(E,W,Z),ve.updateMultisampleRenderTarget(xt),ve.updateRenderTargetMipmap(xt),Ue.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let he=0,ln=z.length;he<ln;he++){let Ie=z[he],{object:Pe,geometry:In,material:ie,group:bn}=Ie;if(ie.side===yi&&Pe.layers.test(Z.layers)){let we=ie.side;ie.side=Gn,ie.needsUpdate=!0,Cs(Pe,W,Z,In,ie,bn),ie.side=we,ie.needsUpdate=!0,Yt=!0}}Yt===!0&&(ve.updateMultisampleRenderTarget(xt),ve.updateRenderTargetMipmap(xt))}w.setRenderTarget(Et,Xt,Tt),w.setClearColor(at,Gt),Fe!==void 0&&(Z.viewport=Fe),w.toneMapping=be}function Xi(E,z,W){let Z=z.isScene===!0?z.overrideMaterial:null;for(let H=0,xt=E.length;H<xt;H++){let kt=E[H],{object:Et,geometry:Xt,group:Tt}=kt,be=kt.material;be.allowOverride===!0&&Z!==null&&(be=Z),Et.layers.test(W.layers)&&Cs(Et,z,W,Xt,be,Tt)}}function Cs(E,z,W,Z,H,xt){$!==null&&H.isNodeMaterial&&$.setObject(E,H),E.onBeforeRender(w,z,W,Z,H,xt),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(w,z,W,Z,E,xt),H.transparent===!0&&H.side===yi&&H.forceSinglePass===!1?(H.side=Gn,H.needsUpdate=!0,w.renderBufferDirect(W,z,Z,H,E,xt),H.side=ws,H.needsUpdate=!0,w.renderBufferDirect(W,z,Z,H,E,xt),H.side=yi):w.renderBufferDirect(W,z,Z,H,E,xt),E.onAfterRender(w,z,W,Z,H,xt)}function po(E){let z=0;for(let W of E)W.texture!==null&&z++;return z}function Is(E,z,W){z.isScene!==!0&&(z=Ne);let Z=fe.get(E),H=I.state.lights,xt=I.state.shadowsArray,kt=H.state.version,Et=ft.getParameters(E,H.state,xt,z,W,I.state.lightProbeGridArray),Xt=ft.getProgramCacheKey(Et),Tt=Z.programs;Z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?z.environment:null,Z.fog=z.fog;let be=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;Z.envMap=N.get(E.envMap||Z.environment,be),Z.envMapRotation=Z.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Tt===void 0&&(E.addEventListener("dispose",$e),Tt=new Map,Z.programs=Tt,Z.programVariants=new Map);let Fe=Tt.get(Xt);if(Fe!==void 0){if(Z.currentProgram===Fe&&Z.lightsStateVersion===kt)return Di(E,Et),Fe}else Et.uniforms=ft.getUniforms(E),$!==null&&E.isNodeMaterial&&$.build(E,W,Et),E.onBeforeCompile(Et,w),Fe=ft.acquireProgram(Et,Xt),Tt.set(Xt,Fe),Z.uniforms=Et.uniforms;let Yt=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Yt.clippingPlanes=lt.uniform),Di(E,Et),Z.needsLights=je(E),Z.lightsStateVersion=kt,Z.needsLights&&(Yt.ambientLightColor.value=H.state.ambient,Yt.lightProbe.value=H.state.probe,Yt.sunLights.value=H.state.sun,Yt.sunLightShadows.value=H.state.sunShadow,Yt.directionalLights.value=H.state.directional,Yt.directionalLightShadows.value=H.state.directionalShadow,Yt.spotLights.value=H.state.spot,Yt.spotLightShadows.value=H.state.spotShadow,Yt.rectAreaLights.value=H.state.rectArea,Yt.ltc_1.value=H.state.rectAreaLTC1,Yt.ltc_2.value=H.state.rectAreaLTC2,Yt.pointLights.value=H.state.point,Yt.pointLightShadows.value=H.state.pointShadow,Yt.hemisphereLights.value=H.state.hemi,Yt.sunShadowMatrix.value=H.state.sunShadowMatrix,Yt.sunShadowCascade.value=H.state.sunShadowCascade,Yt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Yt.spotLightMatrix.value=H.state.spotLightMatrix,Yt.spotLightMap.value=H.state.spotLightMap,Yt.pointShadowMatrix.value=H.state.pointShadowMatrix),Z.numLightProbeGrids=po(I.state.lightProbeGridArray),Z.currentProgram=Fe,Z.uniformsList=null,Fe}function Ec(E,z,W,Z,H){let xt=fe.get(E),kt=xt.currentProgram.id+","+Z+","+H,Et=xt.programVariants.get(kt);return Et===void 0?(Et=Is(E,z,W),xt.programVariants.set(kt,Et)):(xt.currentProgram=Et,xt.uniformsList=null,xt.outputColorSpace=Z,xt.toneMapping=H),Et}function er(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=$r.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function Di(E,z){let W=fe.get(E);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Tc(E,z,W,Z,H){z.isScene!==!0&&(z=Ne),ve.resetTextureUnits();let xt=z.fog,kt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?z.environment:null,Et=vt===null?w.outputColorSpace:vt.isXRRenderTarget===!0?vt.texture.colorSpace:Ye.workingColorSpace,Xt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,Tt=N.get(Z.envMap||kt,Xt),be=Z.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Fe=!!W.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Yt=!!W.morphAttributes.position,he=!!W.morphAttributes.normal,ln=!!W.morphAttributes.color,Ie=Vi;Z.toneMapped&&(vt===null||vt.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Pe=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,In=Pe!==void 0?Pe.length:0,ie=fe.get(Z),bn=I.state.lights;if(Ct===!0&&(Wt===!0||E!==it)){let cn=E===it&&Z.id===nt;lt.setState(Z,E,cn)}let we=!1,En=!1;Z.version===ie.__version?ie.needsLights&&ie.lightsStateVersion!==bn.state.version||H.isBatchedMesh&&ie.batching===!1||!H.isBatchedMesh&&ie.batching===!0||H.isBatchedMesh&&ie.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&ie.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&ie.instancing===!1||!H.isInstancedMesh&&ie.instancing===!0||H.isSkinnedMesh&&ie.skinning===!1||!H.isSkinnedMesh&&ie.skinning===!0||H.isInstancedMesh&&ie.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&ie.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&ie.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&ie.instancingMorph===!1&&H.morphTexture!==null||ie.envMap!==Tt||Z.fog===!0&&ie.fog!==xt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==lt.numPlanes||ie.numIntersection!==lt.numIntersection)||ie.vertexAlphas!==be||ie.vertexTangents!==Fe||ie.morphTargets!==Yt||ie.morphNormals!==he||ie.morphColors!==ln||ie.morphTargetsCount!==In||ie.numLightProbeGrids!==po(I.state.lightProbeGridArray)?we=!0:(ie.outputColorSpace!==Et||ie.toneMapping!==Ie)&&(En=!0):(we=!0,ie.__version=Z.version);let Pn=ie.currentProgram;(we===!0||En===!0)&&(Pn=En===!0?Ec(Z,z,H,Et,Ie):Is(Z,z,H),$&&Z.isNodeMaterial&&$.onUpdateProgram(Z,Pn,ie));let us=!1,hi=!1,Zn=!1,Xe=Pn.getUniforms(),Tn=ie.uniforms;if(Bt.useProgram(Pn.program)&&(us=!0,hi=!0,Zn=!0),Z.id!==nt&&(nt=Z.id,hi=!0),us||it!==E){Bt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Xe.setValue(G,"projectionMatrix",E.projectionMatrix),Xe.setValue(G,"viewMatrix",E.matrixWorldInverse);let rn=Xe.map.cameraPosition;rn!==void 0&&rn.setValue(G,gt.setFromMatrixPosition(E.matrixWorld)),en.logarithmicDepthBuffer&&Xe.setValue(G,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Xe.setValue(G,"isOrthographic",E.isOrthographicCamera===!0),it!==E&&(it=E,hi=!0,Zn=!0)}if(ie.needsLights&&(bn.state.sunShadowMap.length>0&&Xe.setValue(G,"sunShadowMap",bn.state.sunShadowMap,ve),bn.state.directionalShadowMap.length>0&&Xe.setValue(G,"directionalShadowMap",bn.state.directionalShadowMap,ve),bn.state.spotShadowMap.length>0&&Xe.setValue(G,"spotShadowMap",bn.state.spotShadowMap,ve),bn.state.pointShadowMap.length>0&&Xe.setValue(G,"pointShadowMap",bn.state.pointShadowMap,ve)),H.isSkinnedMesh){Xe.setOptional(G,H,"bindMatrix"),Xe.setOptional(G,H,"bindMatrixInverse");let cn=H.skeleton;cn&&(cn.boneTexture===null&&cn.computeBoneTexture(),Xe.setValue(G,"boneTexture",cn.boneTexture,ve))}H.isBatchedMesh&&(Xe.setOptional(G,H,"batchingTexture"),Xe.setValue(G,"batchingTexture",H._matricesTexture,ve),Xe.setOptional(G,H,"batchingIdTexture"),Xe.setValue(G,"batchingIdTexture",H._indirectTexture,ve),Xe.setOptional(G,H,"batchingColorTexture"),H._colorsTexture!==null&&Xe.setValue(G,"batchingColorTexture",H._colorsTexture,ve));let ni=W.morphAttributes;if((ni.position!==void 0||ni.normal!==void 0||ni.color!==void 0)&&ct.update(H,W,Pn),(hi||ie.receiveShadow!==H.receiveShadow)&&(ie.receiveShadow=H.receiveShadow,Xe.setValue(G,"receiveShadow",H.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&z.environment!==null&&(Tn.envMapIntensity.value=z.environmentIntensity),Tn.dfgLUT!==void 0&&(Tn.dfgLUT.value=u1()),hi){if(Xe.setValue(G,"toneMappingExposure",w.toneMappingExposure),ie.needsLights&&Ei(Tn,Zn),xt&&Z.fog===!0&&Pt.refreshFogUniforms(Tn,xt),Pt.refreshMaterialUniforms(Tn,Z,Ht,ue,I.state.transmissionRenderTarget[E.id]),ie.needsLights&&ie.numLightProbeGrids>0){let cn=R,rn=0;for(let Hn of I.state.lightProbeGridArray)Hn.texture!==null&&(cn.textures[rn]=Hn.texture,cn.min[rn]=Hn.boundingBox.min,cn.max[rn]=Hn.boundingBox.max,cn.resolution[rn]=Hn.resolution,rn++);for(let Hn in cn)cn[Hn].length=rn;Tn.probesSH.value=cn.textures,Tn.probesMin.value=cn.min,Tn.probesMax.value=cn.max,Tn.probesResolution.value=cn.resolution}$r.upload(G,er(ie),Tn,ve)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&($r.upload(G,er(ie),Tn,ve),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Xe.setValue(G,"center",H.center),Xe.setValue(G,"modelViewMatrix",H.modelViewMatrix),Xe.setValue(G,"normalMatrix",H.normalMatrix),Xe.setValue(G,"modelMatrix",H.matrixWorld),Z.uniformsGroups!==void 0){let cn=Z.uniformsGroups;for(let rn=0,Hn=cn.length;rn<Hn;rn++){let fs=cn[rn];Jt.update(fs,Pn),Jt.bind(fs,Pn)}}return Pn}function Ei(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.sunLights.needsUpdate=z,E.sunLightShadows.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function je(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return st},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return vt},this.setRenderTargetTextures=function(E,z,W){let Z=fe.get(E);Z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),fe.get(E.texture).__webglTexture=z,fe.get(E.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:W,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,z){let W=fe.get(E);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,W=0){vt=E,st=z,j=W;let Z=null,H=!1,xt=!1;if(E){let Et=fe.get(E);if(Et.__useDefaultFramebuffer!==void 0){Bt.bindFramebuffer(G.FRAMEBUFFER,Et.__webglFramebuffer),pt.copy(E.viewport),te.copy(E.scissor),re=E.scissorTest,Bt.viewport(pt),Bt.scissor(te),Bt.setScissorTest(re),nt=-1;return}else if(Et.__webglFramebuffer===void 0)ve.setupRenderTarget(E);else if(Et.__hasExternalTextures)ve.rebindTextures(E,fe.get(E.texture).__webglTexture,fe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let be=E.depthTexture;if(Et.__boundDepthTexture!==be){if(be!==null&&fe.has(be)&&(E.width!==be.image.width||E.height!==be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ve.setupDepthRenderbuffer(E)}}let Xt=E.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(xt=!0);let Tt=fe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Tt[z])?Z=Tt[z][W]:Z=Tt[z],H=!0):E.samples>0&&ve.useMultisampledRTT(E)===!1?Z=fe.get(E).__webglMultisampledFramebuffer:Array.isArray(Tt)?Z=Tt[W]:Z=Tt,pt.copy(E.viewport),te.copy(E.scissor),re=E.scissorTest}else pt.copy(ge).multiplyScalar(Ht).floor(),te.copy(Le).multiplyScalar(Ht).floor(),re=ze;if(W!==0&&(Z=et),Bt.bindFramebuffer(G.FRAMEBUFFER,Z)&&Bt.drawBuffers(E,Z),Bt.viewport(pt),Bt.scissor(te),Bt.setScissorTest(re),H){let Et=fe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,Et.__webglTexture,W)}else if(xt){let Et=z;for(let Xt=0;Xt<E.textures.length;Xt++){let Tt=fe.get(E.textures[Xt]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Xt,Tt.__webglTexture,W,Et)}}else if(E!==null&&W!==0){let Et=fe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Et.__webglTexture,W)}nt=-1};function mo(E){let z=fe.get(E);return(z.__readFormat!==E.format||z.__readType!==E.type)&&(z.__readFormat=E.format,z.__readType=E.type,z.__formatReadable=en.textureFormatReadable(E.format),z.__typeReadable=en.textureTypeReadable(E.type)),z}this.readRenderTargetPixels=function(E,z,W,Z,H,xt,kt,Et=0){if(!(E&&E.isWebGLRenderTarget)){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt){Bt.bindFramebuffer(G.FRAMEBUFFER,Xt);try{let Tt=E.textures[Et],be=Tt.format,Fe=Tt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let Yt=mo(Tt);if(Yt.__formatReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){ye("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-Z&&W>=0&&W<=E.height-H&&G.readPixels(z,W,Z,H,wt.convert(be),wt.convert(Fe),xt)}finally{let Tt=vt!==null?fe.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,Tt)}}},this.readRenderTargetPixelsAsync=async function(E,z,W,Z,H,xt,kt,Et=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=fe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&kt!==void 0&&(Xt=Xt[kt],Array.isArray(Xt)&&(Xt=Xt[0])),Xt)if(z>=0&&z<=E.width-Z&&W>=0&&W<=E.height-H){Bt.bindFramebuffer(G.FRAMEBUFFER,Xt);let Tt=E.textures[Et],be=Tt.format,Fe=Tt.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Et);let Yt=mo(Tt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,he),G.bufferData(G.PIXEL_PACK_BUFFER,xt.byteLength,G.STREAM_READ),G.readPixels(z,W,Z,H,wt.convert(be),wt.convert(Fe),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let ln=vt!==null?fe.get(vt).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,ln);let Ie=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Kf(G,Ie,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,he),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,xt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(he),G.deleteSync(Ie),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,z=null,W=0){let Z=Math.pow(2,-W),H=Math.floor(E.image.width*Z),xt=Math.floor(E.image.height*Z),kt=z!==null?z.x:0,Et=z!==null?z.y:0;ve.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,W,0,0,kt,Et,H,xt),Bt.unbindTexture()},this.copyTextureToTexture=function(E,z,W=null,Z=null,H=0,xt=0){let kt,Et,Xt,Tt,be,Fe,Yt,he,ln,Ie=E.isCompressedTexture?E.mipmaps[xt]:E.image;if(W!==null)kt=W.max.x-W.min.x,Et=W.max.y-W.min.y,Xt=W.isBox3?W.max.z-W.min.z:1,Tt=W.min.x,be=W.min.y,Fe=W.isBox3?W.min.z:0;else{let Xe=Math.pow(2,-H);kt=Math.floor(Ie.width*Xe),Et=Math.floor(Ie.height*Xe),E.isDataArrayTexture?Xt=Ie.depth:E.isData3DTexture?Xt=Math.floor(Ie.depth*Xe):Xt=1,Tt=0,be=0,Fe=0}Z!==null?(Yt=Z.x,he=Z.y,ln=Z.z):(Yt=0,he=0,ln=0);let Pe=wt.convert(z.format),In=wt.convert(z.type),ie;z.isData3DTexture?(ve.setTexture3D(z,0),ie=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(ve.setTexture2DArray(z,0),ie=G.TEXTURE_2D_ARRAY):(ve.setTexture2D(z,0),ie=G.TEXTURE_2D),Bt.activeTexture(G.TEXTURE0),Bt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),Bt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Bt.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let bn=Bt.getParameter(G.UNPACK_ROW_LENGTH),we=Bt.getParameter(G.UNPACK_IMAGE_HEIGHT),En=Bt.getParameter(G.UNPACK_SKIP_PIXELS),Pn=Bt.getParameter(G.UNPACK_SKIP_ROWS),us=Bt.getParameter(G.UNPACK_SKIP_IMAGES);Bt.pixelStorei(G.UNPACK_ROW_LENGTH,Ie.width),Bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ie.height),Bt.pixelStorei(G.UNPACK_SKIP_PIXELS,Tt),Bt.pixelStorei(G.UNPACK_SKIP_ROWS,be),Bt.pixelStorei(G.UNPACK_SKIP_IMAGES,Fe);let hi=E.isDataArrayTexture||E.isData3DTexture,Zn=z.isDataArrayTexture||z.isData3DTexture;if(E.isDepthTexture){let Xe=fe.get(E),Tn=fe.get(z),ni=fe.get(Xe.__renderTarget),cn=fe.get(Tn.__renderTarget);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,ni.__webglFramebuffer),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,cn.__webglFramebuffer);for(let rn=0;rn<Xt;rn++)hi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(E).__webglTexture,H,Fe+rn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,fe.get(z).__webglTexture,xt,ln+rn)),G.blitFramebuffer(Tt,be,Tt+kt,be+Et,Yt,he,Yt+kt,he+Et,G.DEPTH_BUFFER_BIT,G.NEAREST);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||fe.has(E)){let Xe=fe.get(E),Tn=fe.get(z);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,O),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,X);for(let ni=0;ni<Xt;ni++)hi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Xe.__webglTexture,H,Fe+ni):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Xe.__webglTexture,H),Zn?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Tn.__webglTexture,xt,ln+ni):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Tn.__webglTexture,xt),H!==0?G.blitFramebuffer(Tt,be,Tt+kt,be+Et,Yt,he,Yt+kt,he+Et,G.COLOR_BUFFER_BIT,G.NEAREST):Zn?G.copyTexSubImage3D(ie,xt,Yt,he,ln+ni,Tt,be,kt,Et):G.copyTexSubImage2D(ie,xt,Yt,he,Tt,be,kt,Et);Bt.bindFramebuffer(G.READ_FRAMEBUFFER,null),Bt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Zn?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(ie,xt,Yt,he,ln,kt,Et,Xt,Pe,In,Ie.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(ie,xt,Yt,he,ln,kt,Et,Xt,Pe,Ie.data):G.texSubImage3D(ie,xt,Yt,he,ln,kt,Et,Xt,Pe,In,Ie):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,xt,Yt,he,kt,Et,Pe,In,Ie.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,xt,Yt,he,Ie.width,Ie.height,Pe,Ie.data):G.texSubImage2D(G.TEXTURE_2D,xt,Yt,he,kt,Et,Pe,In,Ie);Bt.pixelStorei(G.UNPACK_ROW_LENGTH,bn),Bt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,we),Bt.pixelStorei(G.UNPACK_SKIP_PIXELS,En),Bt.pixelStorei(G.UNPACK_SKIP_ROWS,Pn),Bt.pixelStorei(G.UNPACK_SKIP_IMAGES,us),xt===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(ie),Bt.unbindTexture()},this.initRenderTarget=function(E){fe.get(E).__webglFramebuffer===void 0&&ve.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ve.setTextureCube(E,0):E.isData3DTexture?ve.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ve.setTexture2DArray(E,0):ve.setTexture2D(E,0),Bt.unbindTexture()},this.resetState=function(){st=0,j=0,vt=null,Bt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ye._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ye._getUnpackColorSpace()}};var uo=new k;function Si(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;uo.copy(t),uo[n]=0,uo.normalize();let c=.5*a/(a+o),f=1-uo.angleTo(i)/l;return Math.sign(uo[e])===1?f*c:o/(a+o)+c+c*(1-f)}var Sc=class i extends ki{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new k,c=new k,f=new k(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,u=this.attributes.normal.array,p=this.attributes.uv.array,x=m.length/6,A=new k,_=.5/a;for(let g=0,C=0;g<m.length;g+=3,C+=2)switch(l.fromArray(m,g),c.copy(l),c.x-=Math.sign(c.x)*_,c.y-=Math.sign(c.y)*_,c.z-=Math.sign(c.z)*_,c.normalize(),m[g+0]=f.x*Math.sign(l.x)+c.x*r,m[g+1]=f.y*Math.sign(l.y)+c.y*r,m[g+2]=f.z*Math.sign(l.z)+c.z*r,u[g+0]=c.x,u[g+1]=c.y,u[g+2]=c.z,Math.floor(g/x)){case 0:A.set(1,0,0),p[C+0]=Si(A,c,"z","y",r,n),p[C+1]=1-Si(A,c,"y","z",r,e);break;case 1:A.set(-1,0,0),p[C+0]=1-Si(A,c,"z","y",r,n),p[C+1]=1-Si(A,c,"y","z",r,e);break;case 2:A.set(0,1,0),p[C+0]=1-Si(A,c,"x","z",r,t),p[C+1]=Si(A,c,"z","x",r,n);break;case 3:A.set(0,-1,0),p[C+0]=1-Si(A,c,"x","z",r,t),p[C+1]=1-Si(A,c,"z","x",r,n);break;case 4:A.set(0,0,1),p[C+0]=1-Si(A,c,"x","y",r,t),p[C+1]=1-Si(A,c,"y","x",r,e);break;case 5:A.set(0,0,-1),p[C+0]=Si(A,c,"x","y",r,t),p[C+1]=1-Si(A,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var bc=class extends Gs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new ki;t.deleteAttribute("uv");let e=new An({side:Gn}),n=new An,s=new $a(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Oe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ia(t,n,6),o=new Nn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Oe(t,Kr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Oe(t,Kr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let f=new Oe(t,Kr(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let m=new Oe(t,Kr(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);let u=new Oe(t,Kr(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let p=new Oe(t,Kr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Kr(i){return new Va({color:0,emissive:16777215,emissiveIntensity:i})}function fo(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new zn;l.morphTargetsRelative=o;let c=0;for(let f=0;f<i.length;++f){let m=i[f],u=0,p=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in m.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;r[x]===void 0&&(r[x]=[]),r[x].push(m.attributes[x]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(o!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in m.morphAttributes){if(!s.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;a[x]===void 0&&(a[x]=[]),a[x].push(m.morphAttributes[x]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=m.index.count;else if(m.attributes.position!==void 0)x=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,x,f),c+=x}}if(e){let f=0,m=[];for(let u=0;u<i.length;++u){let p=i[u].index;for(let x=0;x<p.count;++x)m.push(p.getX(x)+f);f+=i[u].attributes.position.count}l.setIndex(m)}for(let f in r){let m=Vd(r[f]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;l.setAttribute(f,m)}for(let f in a){let m=a[f][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[f]=[];for(let u=0;u<m;++u){let p=[];for(let A=0;A<a[f].length;++A)p.push(a[f][A][u]);let x=Vd(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;l.morphAttributes[f].push(x)}}}return l}function Vd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let f=i[c];if(t===void 0&&(t=f.array.constructor),t!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=f.itemSize),e!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=f.normalized),n!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=f.gpuType),s!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=f.count*e}let a=new t(r),o=new Xn(a,e,n),l=0;for(let c=0;c<i.length;++c){let f=i[c];if(f.isInterleavedBufferAttribute){let m=l/e;for(let u=0,p=f.count;u<p;u++)for(let x=0;x<e;x++){let A=f.getComponent(u,x);o.setComponent(u+m,x,A)}}else a.set(f.array,l);l+=f.count*e}return s!==void 0&&(o.gpuType=s),o}var d1='.garage{position:absolute;inset:0;overflow:hidden;background:#cfa777;color:#2a1520;font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;user-select:none;-webkit-user-select:none}.garage [hidden]{display:none!important}.garage canvas{position:absolute;left:0;top:0;display:block;touch-action:none}.garage button{display:flex;align-items:center;justify-content:center;gap:6px;min-height:0;padding:0;border:0;border-radius:16px;background:#fff;color:inherit;font:inherit;touch-action:manipulation}.garage button:hover{background:#fff3c4}.garage button:active{translate:0 2px}.garage button:focus-visible{outline:4px solid #fff;outline-offset:2px;box-shadow:0 0 0 3px #2a1520}.garage svg{stroke:none;fill:initial;width:auto;height:auto;flex:none}#q-top{position:absolute;left:10px;right:10px;top:max(8px,env(safe-area-inset-top));display:flex;gap:8px;align-items:center;pointer-events:none;z-index:3}#q-top>*{pointer-events:auto}#q-top .ib{width:54px;height:50px;box-shadow:0 4px 0 #0003;flex:none}#q-home{background:#ffd23f!important}#q-back{background:#7a1830!important;color:#fff!important}#q-top .ib svg{width:28px;height:28px}.garage .pl{display:flex;align-items:center;gap:5px;min-height:46px;padding:0 13px 0 8px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;font-size:22px;white-space:nowrap}.garage .pl svg{width:30px;height:30px}#q-modes{display:flex;gap:4px;padding:4px;border-radius:18px;background:#fff;box-shadow:0 4px 0 #0003}#q-modes button{min-height:44px;padding:0 16px;border-radius:14px;font-size:20px;background:none}#q-modes [aria-pressed=true]{background:#7a1830;color:#fff}#q-sp{flex:1;pointer-events:none!important}#q-side{position:absolute;display:flex;flex-direction:column;gap:9px;padding:10px;background:#fff6e4;box-shadow:0 0 0 4px #0002;overflow:hidden}#q-cols{display:grid;grid-template-columns:repeat(7,1fr);gap:6px}#q-cols button{height:48px;border:4px solid #0002;font-size:24px}#q-cols [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#q-tabs button{min-height:46px;padding:0 3px;font-size:16px;line-height:1;background:#f1dfc3;border-radius:13px}#q-tabs [aria-pressed=true]{background:#7a1830;color:#fff}#q-tiles{flex:1;min-height:0;overflow:auto;overscroll-behavior:contain;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start;padding:4px}#q-tiles button{flex-direction:column;gap:0;min-height:96px;padding:5px 3px 7px;font-size:16px;line-height:1.05;border:4px solid transparent}#q-tiles svg{width:100%;height:56px}#q-tiles [aria-pressed=true]{background:#ffd23f;border-color:#2a1520}#q-tiles [aria-disabled]{background:#efe5d6}#q-tiles [aria-disabled] svg{filter:grayscale(1);opacity:.35}#q-tiles .no,.garage .no{animation:qno .3s}@keyframes qno{25%{translate:-7px 0}75%{translate:7px 0}}#q-ex{display:grid;grid-template-columns:1.4fr 1fr 1fr;gap:6px}#q-ex button{min-height:48px;font-size:17px;line-height:1;background:#f1dfc3}#q-go{background:#5fdc78!important}#q-ex input{min-width:0;height:48px;padding:0 12px;border:3px solid #d9bd93;border-radius:14px;font:inherit;color:inherit;background:#fff;user-select:text;-webkit-user-select:text}#q-say{position:absolute;left:50%;top:70px;translate:-50% 0;max-width:min(92vw,720px);padding:9px 22px;border-radius:20px;background:#fff;box-shadow:0 5px 0 #0003;font-size:clamp(20px,3.7vmin,32px);text-align:center;pointer-events:none;z-index:2;width:max-content}#q-say.good{background:#5fdc78}#q-spin{position:absolute;width:64px;height:64px;border-radius:50%!important;box-shadow:0 5px 0 #0003;z-index:2}#q-spin svg{width:38px;height:38px}#q-tray{position:absolute;left:50%;bottom:max(12px,env(safe-area-inset-bottom));translate:-50% 0;display:flex;gap:10px;padding:10px;border-radius:26px;background:#2a1520d9;z-index:2;max-width:calc(100vw - 16px)}#q-tray button{width:clamp(66px,15vmin,112px);height:clamp(66px,15vmin,112px);flex:0 1 auto;min-width:0;border-radius:18px;flex-direction:column;gap:0;font-size:clamp(14px,2.4vmin,18px);line-height:1}#q-tray svg{width:78%;height:72%;max-height:78%}#q-tray .used{opacity:.25}#q-tray .on{background:#ffd23f}#q-tray .big{width:auto;padding:0 26px;font-size:clamp(22px,4vmin,32px);height:clamp(60px,11vmin,84px);background:#5fdc78}#q-help{position:absolute;right:12px;bottom:max(14px,env(safe-area-inset-bottom));min-height:60px;padding:0 16px!important;box-shadow:0 5px 0 #0003;z-index:3;font-size:19px!important}#q-help svg{width:30px;height:30px}#q-steps{display:flex;gap:6px;align-items:center;min-height:46px;padding:2px 9px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003}#q-steps span{width:36px;height:36px;border-radius:50%;display:grid;place-items:center;background:#efe5d6}#q-steps svg{width:27px;height:27px}#q-steps .now{background:#ffd23f}#q-steps .ok{background:#bff0c8}#q-steps .hid{font-size:24px}#q-list,#q-ups,#q-done{position:absolute;inset:0;background:#d9a65cf2;overflow:auto;overscroll-behavior:contain;padding:76px clamp(10px,3vw,40px) 20px;z-index:2}#q-list h2,#q-ups h2{font-size:clamp(22px,4vmin,32px);margin:0 auto 10px;max-width:1080px}.qrows{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:1080px;margin:0 auto 18px}.qrows button{position:relative;flex-direction:column;gap:3px;min-height:112px;padding:8px 4px;border-radius:20px;box-shadow:0 5px 0 #0002;font-size:clamp(24px,4.600vmin,34px);line-height:1}.qrows em{display:flex;gap:2px;font-style:normal}.qrows em svg{width:30px;height:28px}.qrows i{display:flex;gap:2px;height:22px}.qrows i svg{width:20px;height:20px;fill:#2a152026}.qrows .y svg{fill:#f2a900}.qrows .next{background:#ffd23f;animation:qb .8s infinite alternate ease-in-out}@keyframes qb{to{scale:1.05}}.qrows [aria-disabled]{background:#e6cfa8;box-shadow:none;color:#2a152080}#q-go2{max-width:1080px;margin:0 auto 14px;display:grid;grid-template-columns:1fr 1fr;gap:12px}#q-go2 button{min-height:74px;font-size:clamp(20px,3.600vmin,28px);line-height:1.05;box-shadow:0 5px 0 #0002;padding:0 10px}#q-go2 svg{width:46px;height:42px}#q-surp{background:#a8dc7c!important}.qups{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;max-width:900px;margin:0 auto}.qups button{flex-direction:column;gap:3px;padding:12px 8px;border-radius:22px;box-shadow:0 5px 0 #0002;font-size:clamp(18px,3.200vmin,25px);line-height:1.05}.qups small{font-size:clamp(15px,2.500vmin,19px)}.qups>button>svg{width:100%;height:clamp(60px,13vmin,100px)}.qups em{display:flex;gap:5px;margin:4px 0}.qups u{width:26px;height:13px;border-radius:7px;border:2px solid #2a1520}.qups u.on{background:#3fc27a}.qups strong{display:flex;align-items:center;gap:6px;font-size:1.1em}.qups strong svg{width:30px;height:30px}.qups [aria-disabled]{background:#ecdcc2}#q-done{background:#2a152080;display:grid;place-items:safe center;padding:14px}#q-done>div{width:min(460px,100%);padding:clamp(14px,3vmin,26px);border-radius:28px;background:#fff6e4;text-align:center;display:grid;gap:10px}#q-done h2{font-size:clamp(26px,5vmin,38px);margin:0}#q-ds{display:flex;justify-content:center}#q-ds svg{width:clamp(56px,12vmin,86px);height:auto;fill:#2a152020}#q-ds .y{fill:#f2a900;animation:qp .45s backwards}#q-ds .y:nth-child(2){animation-delay:.2s}#q-ds .y:nth-child(3){animation-delay:.4s}@keyframes qp{from{scale:0;rotate:-60deg}70%{scale:1.25}}#q-dg{display:flex;justify-content:center;align-items:center;gap:8px;font-size:28px}#q-dg svg{width:44px;height:44px}#q-done button{min-height:62px;font-size:24px;box-shadow:0 4px 0 #0002}#q-dn{background:#5fdc78!important}@media(max-width:760px){#q-modes button{padding:0 7px;font-size:16px}#q-top{gap:5px;left:6px;right:6px}#q-top .ib{width:46px}.garage .pl{padding:0 8px 0 4px;font-size:18px;gap:2px}.garage .pl svg{width:24px;height:24px}.qrows{gap:7px}.qrows em svg{width:18px;height:18px}.qrows em{gap:0;flex-wrap:wrap;justify-content:center}.qrows i svg{width:18px;height:18px}.qrows button{padding:8px 1px}#q-modes button{white-space:nowrap}#q-md{letter-spacing:-.3px}.qups{gap:8px}.qups button{padding:10px 4px}#q-help{bottom:auto;top:150px;right:8px}#q-steps{padding:2px 5px;gap:3px}#q-steps span{width:30px;height:30px}#q-steps svg{width:22px;height:22px}#q-tiles{grid-template-columns:repeat(3,minmax(0,1fr))}}@media(max-height:480px){#q-side{padding:58px 8px 6px;gap:5px}#q-cols button{height:40px;font-size:19px}#q-tabs{grid-template-columns:repeat(6,1fr);gap:4px}#q-tabs button{min-height:40px;font-size:13px}#q-tiles button{min-height:80px}#q-tiles svg{height:42px}#q-ex button,#q-ex input{min-height:40px;height:40px;font-size:15px}#q-say{top:60px;font-size:19px;padding:5px 16px}#q-tray{padding:6px}#q-help{min-height:50px}.qrows button{min-height:84px}#q-go2 button{min-height:56px}}@media(prefers-reduced-motion:reduce){.qrows .next{animation:none}}#q-uc{display:grid;grid-template-columns:repeat(7,1fr);gap:8px;max-width:900px;margin:0 auto 14px}#q-uc button{height:52px;border:4px solid #0002;font-size:24px}#q-uc [aria-pressed=true]{border-color:#2a1520;outline:3px solid #ffd23f}#q-side{padding-top:70px}.garage.port #q-side{padding-top:10px}.qpop{position:absolute;left:50%;top:34%;translate:-50% 0;display:flex;align-items:center;gap:6px;padding:6px 20px;border-radius:22px;background:#fff;font-size:34px;pointer-events:none;z-index:4;animation:qpop 1.5s ease-out forwards}.qpop svg{width:44px;height:44px}@keyframes qpop{0%{scale:.4;opacity:0}20%{scale:1.15;opacity:1}75%{opacity:1}to{translate:-50% -60px;opacity:0}}#q-dl{background:#f1dfc3!important}.garage:has(#q-tray:not([hidden])) #q-help{bottom:auto;top:128px}#q-tiles.kinds button:nth-child(n+11){order:-1}@media(max-width:600px){#q-list h2,#q-ups h2{padding-left:52px}}',p1='<canvas id="q-c" aria-label="The garage"></canvas><div id="q-top"><button class="ib" id="q-home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z" fill="currentColor"/></svg></button><button class="ib" id="q-back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-modes"><button id="q-md">Dress up</button><button id="q-mm">Mechanic</button></div><div id="q-steps" hidden></div><i id="q-sp"></i><div class="pl" id="q-st"></div><div class="pl" id="q-ge"></div></div><div id="q-side"><div id="q-cols" role="group" aria-label="Which train?"></div><div id="q-tabs" role="group" aria-label="Which part?"></div><div id="q-tiles" role="group" aria-label="Choices"></div><div id="q-ex"><input id="q-nm" maxlength="12" placeholder="Name" aria-label="Train name" autocomplete="off"><button id="q-lk">Surprise me!</button><button id="q-go">Drive it!</button></div></div><div id="q-say" role="status" hidden></div><button id="q-spin" aria-label="Turn the train round"><svg viewBox="0 0 24 24"><path d="M4 12a8 8 0 0 1 13.500-5.800M20 12A8 8 0 0 1 6.500 17.800M18 2v5h-5M6 22v-5h5" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div id="q-tray" hidden></div><button id="q-help" hidden><svg viewBox="0 0 24 24"><path d="M9 21h6M9.500 18h5M8 14a6 6 0 1 1 8 0l-1.500 2h-5z" fill="#ffd23f" stroke="#2a1520" stroke-width="1.800" stroke-linejoin="round" stroke-linecap="round"/></svg>Help</button><div id="q-list" hidden></div><div id="q-ups" hidden></div><div id="q-done" hidden></div>';function m1(i,t){i.classList.add("garage"),i.innerHTML="<style>"+d1+"</style>"+p1;let e={host:{shadowRoot:i}},n=h=>i.querySelector("#"+h),s=(h=0,v=0,b=0)=>new k(h,v,b),r=7,a=()=>(r=r*16807%2147483647)/2147483647,o=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,l=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,c=new URLSearchParams(t.test||""),f=!1,m=null,u=(h,...v)=>{try{return t[h]?.(...v)}catch(b){console.warn("garage",h,b)}},p;try{p=new vc({canvas:n("q-c"),antialias:!0,powerPreference:"high-performance"})}catch{return null}p.setPixelRatio(c.has("lo")?.4:Math.min(devicePixelRatio||1,l?1.3:1.75));let x=new Gs;x.background=new Ee("#d9b98f");function A(h,v,b,L){let S=document.createElement("canvas");S.width=h,S.height=v,b(S.getContext("2d"),h,v);let U=new as(S);return U.colorSpace=Ln,U.anisotropy=4,L&&(U.wrapS=U.wrapT=Rr,U.repeat.set(...L)),U}let _=new An({vertexColors:!0,roughness:.36,metalness:0}),g=new An({color:"#f2b632",roughness:.24,metalness:.75}),C=new Ke,P=new ai,R=new gi;function d(h,v,b=0,L=0,S=0,U=0,B=0,K=0,Q=1,q=Q,ht=Q){let Ft=h.index?h.toNonIndexed():h.clone();Ft.applyMatrix4(C.compose(s(b,L,S),P.setFromEuler(R.set(U,B,K)),s(Q,q,ht)));let ce=new Ee(v),de=Ft.attributes.position.count,oe=new Float32Array(de*3);for(let zt=0;zt<de;zt++)ce.toArray(oe,zt*3);Ft.setAttribute("color",new Xn(oe,3));for(let zt in Ft.attributes)["position","normal","color"].includes(zt)||Ft.deleteAttribute(zt);return Ft}function I(h,v=_){let b=new Oe(fo(h),v);return b.castShadow=b.receiveShadow=!0,b}let y=(h,v,b,L=.12)=>new Sc(h,v,b,1,Math.min(L,h/2.1,v/2.1,b/2.1)),M=(h,v,b,L=20)=>new _i(h,v,b,L),D=(h,v=16)=>new Gi(h,v,Math.ceil(v*.7)),w=Math.PI/2,V=(h,v,b)=>{let L=new ti([[-v/2,0],[v/2,0],[v/2,.18],[0,b],[-v/2,.18]].map(U=>new yt(...U))),S=new Ii(L,{depth:h,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return S.translate(0,0,-h/2),S.rotateY(w),S},$=(h,v,b=.24)=>[d(D(.085,10),"#1a1210",b,h,v),d(D(.085,10),"#1a1210",-b,h,v)],et=.78,O=x,X=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],st=(h,v,b,L=1)=>[d(M(.07*L,.07*L,1*L,6),"#3f8a3a",v,.5*L,b),...[0,1,2,3,4].map(S=>d(D(.24*L,8),h,v+Math.cos(S*1.257)*.3*L,1.05*L,b+Math.sin(S*1.257)*.3*L,0,0,0,1,.6,1)),d(D(.2*L,8),"#ffd23f",v,1.12*L,b)],j={0:["#ffffff","#f2b3b3","horn","#3a2b26"],1:["#f29bb0","#f6aabd","ear"],2:["#f4efe4","#4a3b36","wool"],18:["#8a5a33","#e8c79a","big"],19:["#f0932b","#ffffff","ear","#2a1a12"],20:["#2fa84f","#ffd23f","beak"]},vt=h=>{let[v,b,L,S]=j[h]||j[1];return[d(D(.8,14),v,0,.95,0,0,0,0,1,1,1.2),d(D(.6,14),L==="wool"?b:v,0,1.8,.45),d(D(.36,12),b,0,1.62,.85,0,0,0,1.1,.8,.8),...[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].map(U=>d(M(.18,.18,.55,10),L==="wool"?b:v,U[0],.27,U[1])),...L==="wool"?[...Array(9)].map((U,B)=>d(D(.42,8),v,Math.cos(B*2.4)*.6,1.1+Math.sin(B*1.7)*.4,Math.sin(B*2.4)*.75)).concat(d(D(.4,8),v,0,2.25,.35)):[],...L==="horn"?[.3,-.3].map(U=>d(new Sn(.11,.4,8),"#e8d2a4",U,2.4,.4)):[],...L==="big"?[.62,-.62].map(U=>d(D(.28,10),b,U,1.9,.35,0,0,0,.5,1,1)):[.42,-.42].map(U=>d(D(.2,8),v,U,2.3,.35)),...L==="beak"?[d(new Sn(.22,.5,10),"#f2932c",0,1.7,1.25,w),d(D(.4,10),"#e2382c",.75,1.1,-.1,0,0,0,.35,1.3,1.4),d(D(.4,10),"#2f77b8",-.75,1.1,-.1,0,0,0,.35,1.3,1.4)]:[],...S?[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].map(U=>d(D(.32,8),S,...U,0,0,0,L==="ear"?.35:1,1,L==="ear"?.35:1)):[],...$(1.98,.95,.24)]},nt=fo([d(M(.5,.5,.26,24),"#23262b",0,0,0,0,0,w),d(M(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,w),d(M(.13,.13,.36,12),"#23262b",0,0,0,0,0,w),d(y(.33,.65,.14,.02),"#23262b"),d(y(.33,.14,.65,.02),"#23262b")]),it=h=>d(M(.2,.2,.3,10),"#c9ccd1",0,.62,h,w),pt=(h,v)=>[d(y(1.8,.36,v,.12),"#23262b",0,.75,0),d(y(1.95,.3,v,.1),h,0,1.05,0),d(y(.18,.75,v,.07),h,.9,1.45,0),d(y(.18,.75,v,.07),h,-.9,1.45,0),d(y(1.95,.75,.18,.07),h,0,1.45,v/2-.09),d(y(1.95,.75,.18,.07),h,0,1.45,-v/2+.09),it(v/2+.05),it(-v/2-.05)],te=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],re=(h,v=11,b=.42)=>[...Array(v)].map((L,S)=>d(D(b,8),Array.isArray(h)?h[S%h.length]:h,Math.sin(S*2.4)*.5,1.45+S%3*.17,(S/(v-1)-.5)*2.5)),at={0:h=>[...vt(1).map(v=>v.clone().translate(0,.95,.75)),...vt(2).map(v=>v.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(h=>[d(M(.26,.26,2.9,14),"#9a6435",h[0],h[1],0,w),d(M(.21,.21,2.94,14),"#ecc78f",h[0],h[1],0,w)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([h,v,b,L])=>[d(y(.95,.95,.95),L,h,v,b,0,.2),d(y(1,.98,.22,.03),"#ffd23f",h,v,b,0,.2),d(D(.18,8),"#ffd23f",h+.12,v+.55,b),d(D(.18,8),"#ffd23f",h-.12,v+.55,b)]),3:()=>[0,1,2,3,4].flatMap(h=>[d(M(.025,.025,2,4),"#7a5a40",Math.sin(h*2.5)*.35,2.3,(h-2)*.5),d(D(.55,12),te[h],Math.sin(h*2.5)*.5,3.5+h%2*.55,(h-2)*.62,0,0,0,1,1.18,1)]),4:()=>re("#22252b"),6:()=>[-.95,0,.95].flatMap(h=>[d(D(.42,10),"#ffd23f",0,1.6,h,0,0,0,1,.85,1.25),d(D(.3,10),"#ffd23f",0,2.12,h+.25),d(new Sn(.13,.3,8),"#f2902f",0,2.08,h+.62,w),...$(2.2,h+.5,.13)]),7:()=>re(te,13,.36),8:()=>re("#f2b632"),9:()=>[d(y(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),d(new Qe(.42,.17,8,18),"#e2382c",.1,1.88,.6,w),d(D(.35,10),"#ffd23f",-.25,1.95,-.75)]},Gt=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function Nt(h,v){let b=new xn,L=I(h);b.add(L),b.userData={body:L,half:v},b.wheels=[];for(let S of[v*.6,-v*.6])for(let U of[-et,et]){let B=new Oe(nt,_);B.castShadow=!0,B.position.set(U,.4,S),b.add(B),b.wheels.push(B)}return O.add(b),b}function ue(h){let v=h===X[6]?"#d3203a":"#23262b",b=Nt([d(y(1.75,.42,4.5,.14),v,0,.75,0),d(M(.86,.86,2.7,32),h,0,1.72,.55,w),d(M(.9,.9,.5,32),"#23262b",0,1.72,1.85,w),d(M(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,w),d(y(1.8,.32,.4,.1),h,0,.72,2.25),d(y(1.85,2,1.5,.14),h,0,1.9,-1.35),d(y(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),d(y(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),d(M(.36,.26,.95,22),"#23262b",0,2.85,1.55),d(D(.13,10),"#1a1210",.27,1.88,2.17),d(D(.13,10),"#1a1210",-.27,1.88,2.17),d(new Qe(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),it(-2.35)],2.25),L=new Oe(fo([d(new Qe(.87,.07,8,30),"#fff",0,1.72,1.55),d(new Qe(.87,.07,8,30),"#fff",0,1.72,-.3),d(new Qe(.7,.07,8,28),"#fff",0,1.72,2.12),d(D(.4),"#fff",0,2.55,.5),d(new Qe(.36,.06,8,22),"#fff",0,3.3,1.55,w)]),g);return L.castShadow=!0,b.add(L),b}let Ht=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"],["Fire train",2,1.55,3.6,"steam"],["Lightning train",0,0,0,"electric"],["Golden train",2,1.55,3.6,"steam"],["Stars and Stripes",1,-1.2,3.2,"diesel"],["Monster truck",1,-.9,3.9,"diesel"],["Rocket train",0,0,0,"electric"],["Crystal train",0,0,0,"electric"]],me=[0,4,1,2,1,3,0,2,4,2,0,1,2,1,4,5,3],{engineK:an,tenderK:ge,upsK:Le,liveK:ze,flame3:mt,lick:Ot}=(()=>{let h="#25445c",v="#bfe9f7",b="#1a1210",L="#fff3d6",S=(_t,tt,le,$t,dt,Rt,ut,Y,ee=0,se=0,_e=0)=>d(y(_t,tt,le,$t),dt,Rt,ut,Y,ee,se,_e),U=_t=>[-1,1].flatMap(tt=>_t(tt)),B=(_t,tt,le=.3,$t=.14)=>[...U(dt=>[d(D($t*1.75,14),"#ffffff",dt*le,_t,tt-.06),d(D($t,10),b,dt*le,_t-.01,tt+.12)]),d(new Qe(.27,.05,8,16,Math.PI),b,0,_t-.42,tt+.05,0,0,Math.PI)],K=(_t,tt,le=.62)=>U($t=>[d(M(.12,.12,.12,14),"#fff6c9",$t*le,_t,tt,w)]),Q=(_t="#23262b",tt=4.4)=>S(1.75,.42,tt,.14,_t,0,.75,0),q=(_t,tt,le,$t,dt,Rt,ut=v,Y=1.9)=>[...Array(_t)].map((ee,se)=>S(Y,le,Rt,.07,ut,0,tt,$t+se*dt)),ht=(_t,tt,le,$t,dt,Rt,ut,Y=24,ee=0)=>d(M(_t,tt,le,Y),$t,dt,Rt,ut,0,ee),Ft=(_t,tt,le,$t,dt,Rt,ut,Y=28)=>{let ee=new Gi(1,Y,18);return ee.scale(_t,tt,le),d(ee,$t,dt,Rt,ut)},ce=(_t,tt,le=1.7,$t=6)=>[...Array($t)].map((dt,Rt)=>S(le/$t*.98,.34,.12,.02,Rt%2?"#23262b":"#ffd23f",(Rt-($t-1)/2)*le/$t,_t,tt)),de=new Ci({vertexColors:!0,toneMapped:!1}),oe=new Ci({vertexColors:!0,toneMapped:!1,transparent:!0,opacity:.5,depthWrite:!1}),zt=()=>{try{return o}catch{return!1}},Re=new Ha({vertexColors:!0,roughness:.06,metalness:.1,clearcoat:1,iridescence:1,iridescenceIOR:1.6,iridescenceThicknessMinimum:180,iridescenceThicknessMaximum:620,envMapIntensity:1.5,emissive:"#5a3f9a",emissiveIntensity:.35}),ke=(_t,tt)=>{let le=I(_t);return le.material=tt,le.castShadow=tt!==oe&&tt!==de,le},Ce=(_t,tt,le=12)=>new Ws([[0,0],[.62,.05],[.96,.2],[1,.34],[.8,.54],[.45,.76],[.16,.93],[0,1]].map(([$t,dt])=>new yt($t*_t,dt*tt)),le),Qt=(_t,tt,le,$t,dt,Rt=0,ut=0,Y=0,ee=["#ff5a1f","#ffd23f"])=>{let se=new xn;return se.add(ke([d(Ce(_t*.62,tt*.7),ee[1],0,.02,0)],de),ke([d(Ce(_t,tt),ee[0],0,0,0)],oe)),se.position.set(le,$t,dt),se.rotation.set(Rt,ut,Y),se.ph=le*3+dt*5,se},ne=(_t,tt,le=1)=>_t.forEach(($t,dt)=>{let Rt=zt()?.1:Math.sin(tt*17+$t.ph*7+dt*1.7)*.16+Math.sin(tt*29+dt*2.3)*.1;$t.scale.set((1-Rt*.4)*Math.min(1.25,.85+le*.15),(1+Rt)*le,(1-Rt*.4)*Math.min(1.25,.85+le*.15))}),Kt=(_t,tt,le,$t,dt,Rt)=>{let ut=new ti;return ut.moveTo(0,-Rt),ut.lineTo(0,Rt),ut.quadraticCurveTo(dt*.3,Rt*1.15,dt*.72,Rt*.95),ut.quadraticCurveTo(dt*.5,Rt*.72,dt*.42,Rt*.5),ut.quadraticCurveTo(dt*.7,Rt*.5,dt,Rt*.12),ut.quadraticCurveTo(dt*.68,Rt*.06,dt*.5,-Rt*.14),ut.quadraticCurveTo(dt*.66,-Rt*.3,dt*.84,-Rt*.72),ut.quadraticCurveTo(dt*.4,-Rt*.62,0,-Rt),U(Y=>{let ee=new Ii(ut,{depth:.04,bevelEnabled:!1,curveSegments:7});return ee.translate(0,0,-.02),ee.rotateY(w),d(ee,_t,Y*tt,le,$t)})},At=(_t,tt,le,$t,dt,Rt)=>{let ut=[_t];for(let Y=1;Y<le;Y++){let ee=Y/le;ut.push([0,1,2].map(se=>_t[se]+(tt[se]-_t[se])*ee+(a()-.5)*dt))}return ut.push(tt),ut.slice(1).map((Y,ee)=>{let se=ut[ee],_e=new k(Y[0]-se[0],Y[1]-se[1],Y[2]-se[2]),pe=_e.length(),qe=new _i($t,$t,pe*1.06,5);return qe.applyQuaternion(new ai().setFromUnitVectors(new k(0,1,0),_e.normalize())),d(qe,Rt,(se[0]+Y[0])/2,(se[1]+Y[1])/2,(se[2]+Y[2])/2)})},jt=(_t,tt,le=.5)=>[0,1,2].map(()=>{let $t=new xn,dt=6,Rt=At(_t,tt,dt,.035,le,"#f2fdff");$t.add(ke(Rt,de));let ut=ke(Rt.map(Y=>Y.clone()),oe);return $t.add(ke(At(_t,tt,dt,.07,le,"#58c8ff"),oe)),ut.geometry.dispose(),$t}),xe=(_t,tt)=>_t.forEach((le,$t)=>{let dt=zt()?0:Math.floor(tt*6+$t*.37)%4;le.forEach((Rt,ut)=>{Rt.visible=dt===ut||dt===3&&ut===0&&$t%2===0})}),We=(_t,tt,le,$t,dt,Rt=0,ut=0,Y=0,ee=.06)=>{let se=new ti;for(let pe=0;pe<10;pe++){let qe=pe*Math.PI/5,Ze=pe%2?_t*.42:_t;se[pe?"lineTo":"moveTo"](Math.sin(qe)*Ze,Math.cos(qe)*Ze)}se.closePath();let _e=new Ii(se,{depth:ee,bevelEnabled:!1});return _e.translate(0,0,-ee/2),d(_e,tt,le,$t,dt,Rt,ut,Y)},De=(_t=1.02,tt=.62)=>I([d(M(_t,_t,tt,26),"#1d1f23",0,0,0,0,0,w),...[...Array(14)].flatMap((le,$t)=>[-.17,.17].map((dt,Rt)=>{let ut=($t+Rt*.5)*Math.PI/7;return d(y(tt*.5,.14,.22,.02),"#2c2f35",dt,Math.cos(ut)*_t,Math.sin(ut)*_t,ut)})),d(M(_t*.58,_t*.58,tt+.06,20),"#e6ebef",0,0,0,0,0,w),d(M(_t*.4,_t*.4,tt+.1,18),"#d3203a",0,0,0,0,0,w),d(M(_t*.16,_t*.16,tt+.18,10),"#ffd23f",0,0,0,0,0,w)]);function nn(_t,tt){let le=tt===X[6]?"#d3203a":"#23262b",$t=tt===X[0]||tt===X[4],dt;if(_t===10){dt=Nt([Q("#17181c"),d(M(.86,.86,2.7,32),tt,0,1.72,.55,w),d(M(.9,.9,.5,32),"#17181c",0,1.72,1.85,w),d(M(.62,.62,.12,28),"#ff7a1f",0,1.72,2.12,w),d(M(.45,.45,.14,24),"#ffd23f",0,1.72,2.13,w),S(1.85,2,1.5,.14,tt,0,1.9,-1.35),S(1.89,.75,.8,.08,"#ffe9a8",0,2.25,-1.35),S(2.2,.26,1.95,.12,"#17181c",0,3.02,-1.35),ht(.44,.28,.85,"#17181c",0,2.85,1.55),ht(.5,.5,.12,"#ff7a1f",0,3.28,1.55),...[1.45,.2,-.45].map(ut=>d(M(.89,.89,.1,32),"#ffb02e",0,1.72,ut,w)),...Kt("#ffb02e",.9,1.72,1.5,2.3,.42).flatMap(ut=>ut),...Kt("#ffb02e",.95,1.55,-.62,1.45,.5),...[-2,-1,0,1,2].map(ut=>d(Ce(.15,.5+(ut%2?0:.14)),ut%2?"#ffd23f":"#ff7a1f",ut*.34,.72,2.4,.25)),S(1.9,.2,.3,.05,"#17181c",0,.78,2.25),...U(ut=>[d(M(.13,.13,2.5,14),"#c7ced5",ut*1,1.02,-.55,w),d(M(.2,.13,.3,14),"#c7ced5",ut*1,1.02,-1.9,w)]),...U(ut=>[d(D(.2,14),"#fff6c9",ut*.3,1.92,2.14),d(D(.1,10),b,ut*.28,1.92,2.3),S(.46,.1,.12,.03,"#17181c",ut*.3,2.14,2.24,0,0,ut*.42)]),d(new Qe(.27,.05,8,16,Math.PI),b,0,1.5,2.24,0,0,Math.PI),it(-2.35)],2.25);let Rt=[Qt(.34,1.25,0,3.28,1.55),Qt(.22,.8,.16,3.26,1.5,-.35,0,-.3),Qt(.22,.8,-.16,3.26,1.5,-.35,0,.3),...[-1,1].map(ut=>Qt(.17,.95,ut*1,1.02,-2.02,-w-.05))];Rt.forEach(ut=>dt.add(ut)),dt.live=(ut,Y,ee)=>ne(Rt,ut,.8+Math.min(1,ee/26)*.9),dt.live(0,0,0)}else if(_t===11){dt=Nt([Q("#17181c"),S(1.86,1.6,2.6,.4,"#1c2a4a",0,1.7,-.85),Ft(.93,.9,2.1,"#1c2a4a",0,1.66,.25),Ft(.945,.26,2.12,tt,0,1.25,.25),S(1.9,.26,2.5,.08,tt,0,1.25,-.9),Ft(.66,.44,1,"#7fe3ff",0,2.12,.85),...q(3,2.05,.36,-1.85,.6,.4,"#7fe3ff"),S(1.5,.14,2.9,.06,"#3a3f46",0,2.55,-.75),...U(Y=>{let ee=new ti([[-.9,.1],[-.1,.42],[-.16,.1],[.9,.02],[.02,-.42],[.1,-.08]].map(_e=>new yt(..._e))),se=new Ii(ee,{depth:.05,bevelEnabled:!1});return se.translate(0,0,-.025),se.rotateY(w),[d(se,"#ffe23f",Y*.96,1.78,-.85)]}),...[.35,-1.75].flatMap(Y=>[ht(.34,.42,.2,"#3a3f46",0,2.68,Y),...[0,1,2,3].map(ee=>d(new Qe(.24,.07,8,18),ee%2?"#e08a3a":"#c8702a",0,2.84+ee*.15,Y,w)),ht(.09,.09,.75,"#aab3bb",0,3.1,Y),d(D(.3,18),"#dfe6ec",0,3.62,Y)]),...U(Y=>[Ft(.15,.09,.3,"#dff8ff",Y*.5,1.5,2,14)]),...B(1.5,2.24,.26,.11),it(-2.35)],2.25);let Rt=[jt([0,3.66,.1],[0,3.66,-1.5],.55),jt([.15,3.5,.35],[.9,1.2,1.1],.35),jt([-.15,3.5,-1.75],[-.95,1.15,-1.1],.35)];Rt.flat().forEach(Y=>dt.add(Y));let ut=ke([d(D(.34,16),"#8fe6ff",0,3.62,.35),d(D(.34,16),"#8fe6ff",0,3.62,-1.75)],oe);dt.add(ut),dt.live=Y=>{xe(Rt,Y),ut.visible=zt()||Math.sin(Y*5)>-.4},dt.live(0)}else if(_t===12){let Rt=ue(tt),ut=Rt.userData.body;dt=Rt;let Y=ke([d(M(.87,.87,2.72,36),"#fff",0,1.72,.55,w),S(1.87,2.02,1.52,.14,"#fff",0,1.9,-1.35),S(2.24,.28,1.98,.12,"#fff",0,3.02,-1.35),S(1.82,.34,.42,.1,"#fff",0,.72,2.25),d(M(.37,.27,.97,24),"#fff",0,2.85,1.55),d(M(.3,.34,.2,24),"#fff",0,3.26,-1.35),...[...Array(8)].map((_e,pe)=>d(new Sn(.11,.5,8),"#fff",Math.cos(pe*.785)*.44,3.62,-1.35+Math.sin(pe*.785)*.44)),d(new _i(.5,.44,.3,24,1,!1),"#fff",0,3.36,-1.35),...[...Array(8)].map((_e,pe)=>d(D(.07,8),"#fff",Math.cos(pe*.785)*.44,3.9,-1.35+Math.sin(pe*.785)*.44))],g),ee=I([S(1.9,.3,1.55,.05,tt,0,1.25,-1.35),...[1.15,.2].map(_e=>d(M(.89,.89,.2,36),tt,0,1.72,_e,w)),S(1.9,.7,.8,.08,"#bfe9f7",0,2.28,-1.35),...[...Array(8)].map((_e,pe)=>d(D(.08,10),["#e2382c","#2f77b8","#3a9a4c","#b06fd0"][pe%4],Math.cos(pe*.785+.39)*.5,3.38,-1.35+Math.sin(pe*.785+.39)*.5))]);dt.add(Y,ee);let se=[[.7,2.6,1.2],[-.8,2.2,.3],[.95,2.9,-1],[-.95,1.9,-1.9],[.2,3.5,1.6],[-.5,3.9,-1.2]].map((_e,pe)=>{let qe=ke([We(.17,"#fffbe0",0,0,0,0,0,0,.02),We(.17,"#fffbe0",0,0,0,0,w,0,.02)],de);return qe.position.set(..._e),qe.ph=pe*1.1,dt.add(qe),qe});dt.live=_e=>se.forEach(pe=>{let qe=zt()?.6:Math.max(0,Math.sin(_e*2.6+pe.ph*2))**3;pe.scale.setScalar(.01+qe*1.25),pe.rotation.y=_e*1.5}),dt.live(1)}else if(_t===13){let Rt="#f7f5ef",ut="#c9252f",Y="#25408f";dt=Nt([Q("#23262b"),S(1.86,1.95,3.3,.42,Rt,0,1.85,-.5),Ft(.93,.98,1.35,Y,0,1.84,1),Ft(.8,.6,.95,Y,0,1.35,1.5),...[1.05,1.52,1.99,2.46].map(Ze=>S(1.9,.235,2.5,.04,ut,0,Ze,-.9)),S(1.91,1.1,1.5,.1,Y,0,2.2,.3),...U(Ze=>[[.72,2.5],[.2,2.5],[-.25,2.5],[.46,2.14],[-.05,2.14],[.72,1.8],[.2,1.8],[-.25,1.8]].map(([dn,Ki])=>We(.15,"#ffffff",Ze*.96,Ki,dn,0,w))),S(1.2,.5,.75,.1,h,0,2.38,1.12,-.5),S(1.3,.2,2.9,.08,ut,0,2.86,-.6),S(1.9,.16,3.4,.04,tt,0,.98,-.5),We(.34,"#ffffff",0,2.02,2.2,-.12),...[-1.4,-.7].map(Ze=>ht(.18,.18,.24,"#23262b",0,3,Ze)),...B(1.5,2.36,.32,.13),ht(.05,.05,1.5,"#e2b548",0,3.5,-1.95),d(D(.1,10),"#ffd23f",0,4.28,-1.95),it(-2.35)],2.25);let ee=document.createElement("canvas");ee.width=128,ee.height=80;{let Ze=ee.getContext("2d");for(let dn=0;dn<7;dn++)Ze.fillStyle=dn%2?"#f7f5ef":"#c9252f",Ze.fillRect(0,dn*80/7,128,12);Ze.fillStyle="#25408f",Ze.fillRect(0,0,56,46),Ze.fillStyle="#fff";for(let dn=0;dn<4;dn++)for(let Ki=0;Ki<5-dn%2;Ki++)Ze.beginPath(),Ze.arc(7+Ki*10.5+dn%2*5,7+dn*10.5,2.4,0,7),Ze.fill()}let se=new as(ee);se.colorSpace=Ln;let _e=new vi(1.5,.94,8,1);{let Ze=_e.attributes.uv;for(let dn=0;dn<Ze.count;dn++)Ze.setX(dn,1-Ze.getX(dn))}_e.translate(-.75,0,0),_e.rotateY(-w);let pe=new Oe(_e,new An({map:se,side:yi,roughness:.8}));pe.position.set(0,3.78,-1.98),pe.castShadow=!0,dt.add(pe);let qe=_e.attributes.position.array.slice();dt.live=(Ze,dn,Ki)=>{let ra=_e.attributes.position,zc=zt()?0:1;for(let Ds=0;Ds<ra.count;Ds++){let So=qe[Ds*3+2];ra.setX(Ds,qe[Ds*3]+Math.sin(Ze*(5+Math.min(8,Ki*.3))+So*4.2)*.16*zc*Math.abs(So))}ra.needsUpdate=!0},dt.live(0,0,0)}else if(_t===14){dt=Nt([S(1.2,.3,4,.08,"#33373d",0,1.05,0),...[-1.35,1.35].map(Y=>d(M(.16,.16,2.2,12),"#8b9096",0,1.02,Y,0,0,w)),...U(Y=>[-1.35,1.35].flatMap(ee=>[S(.12,.95,.12,.02,"#ffd23f",Y*.62,1.45,ee-.22,.35),S(.12,.95,.12,.02,"#ffd23f",Y*.62,1.45,ee+.22,-.35)])),S(1.8,.62,4.3,.16,tt,0,2.02,0),S(1.72,.34,1.35,.12,tt,0,2.42,1.3),S(1.66,.95,1.5,.22,tt,0,2.75,-.1),S(1.7,.5,1.05,.08,v,0,2.85,-.1),S(1.4,.5,.1,.05,v,0,2.84,.66,-.18),...U(Y=>S(.16,.42,1.5,.05,tt,Y*.8,2.46,-1.4)),S(1.7,.42,.16,.05,tt,0,2.46,-2.08),S(1.76,.3,.24,.06,"#c7ced5",0,1.84,2.2),S(1.1,.3,.1,.03,"#23262b",0,2.18,2.16),...[-.36,-.12,.12,.36].map(Y=>S(.1,.24,.12,.02,"#c7ced5",Y,2.18,2.18)),...U(Y=>[d(M(.18,.18,.12,16),"#fff6c9",Y*.7,2.2,2.15,w)]),...[-.54,-.18,.18,.54].map(Y=>d(M(.13,.13,.14,12),"#fff3b0",Y,3.34,.42,w)),S(1.5,.1,.12,.03,"#33373d",0,3.22,.38),...U(Y=>[ht(.1,.1,1.5,"#c7ced5",Y*.62,3.05,-.98),ht(.13,.1,.2,"#c7ced5",Y*.62,3.8,-.98)]),...Kt(tt===X[2]||tt===X[4]?"#d3203a":"#ffb02e",.9,2.05,2,2.6,.26),...U(Y=>[d(D(.2,14),"#fff",Y*.34,2.72,1.98),d(D(.1,10),b,Y*.33,2.72,2.14)]),it(-2.35)],2.25);let Rt=[];for(let Y of[-1.35,1.35])for(let ee of[-1,1]){let se=De();se.position.set(ee*1.2,1.02,Y),dt.add(se),Rt.push(se)}let ut=[-1,1].map(Y=>Qt(.13,.55,Y*.62,3.88,-.98));ut.forEach(Y=>dt.add(Y)),dt.big=Rt,dt.live=(Y,ee,se)=>{Rt.forEach(pe=>pe.rotation.x+=ee*se/1.02);let _e=Math.max(0,Math.min(1.5,(se-9)/14));ut.forEach(pe=>pe.visible=_e>.05),ne(ut,Y,Math.max(.05,_e))},dt.live(0,0,0)}else if(_t===15){dt=Nt([Q("#3a3f46"),d(M(.92,.92,2.9,32),"#f4f6f8",0,1.85,-.45,w),d(new Ws([[.92,0],[.86,.4],[.68,.85],[.4,1.25],[.14,1.5],[0,1.56]].map(Y=>new yt(...Y)),32),tt===X[5]?"#d3203a":tt,0,1.85,1,w),d(M(.95,.95,.3,32),tt===X[5]?"#d3203a":tt,0,1.85,.75,w),d(M(.95,.95,.3,32),tt===X[5]?"#d3203a":tt,0,1.85,-1.55,w),d(M(.62,.8,.5,24),"#5b6068",0,1.85,-2.05,w),...U(Y=>[-.9,-.1,.5].slice(0,2).flatMap(ee=>[d(new Qe(.3,.07,8,20),"#aab3bb",Y*.9,2.05,ee,0,w),d(M(.28,.28,.08,20),"#5cc8ff",Y*.9,2.05,ee,0,0,w)])),...[[0,1],[-1,0],[1,0]].map(([Y,ee])=>{let se=new ti([[0,0],[1.35,0],[1.7,.85],[1.15,.85]].map(pe=>new yt(...pe))),_e=new Ii(se,{depth:.12,bevelEnabled:!1});return _e.translate(0,0,-.06),_e.rotateY(w),_e.translate(0,.88,0),Y&&_e.rotateZ(-Y*1.25),d(_e,tt===X[5]?"#d3203a":tt,0,1.85,-.75)}),...U(Y=>[d(M(.24,.24,1.7,16),"#dfe6ec",Y*1.02,1,-.9,w),d(new Sn(.24,.5,16),tt===X[5]?"#d3203a":tt,Y*1.02,1,.2,w),d(M(.17,.24,.2,14),"#5b6068",Y*1.02,1,-1.84,w)]),...B(1.85,2.28,.24,.11).slice(0,4),it(-2.35)],2.25);let ut=[...[-1,1].map(Y=>Qt(.21,1.1,Y*1.02,1,-1.9,-w)),...[-1,1].map(Y=>Qt(.11,.7,Y*1.02,1,-1.9,-w,0,0,["#4aa8ff","#dff8ff"]))];ut.forEach(Y=>dt.add(Y)),dt.live=(Y,ee,se)=>ne(ut,Y,.55+Math.min(1.6,se/15)),dt.live(0,0,0)}else{let Rt=Re||_,ut=(pe,qe,Ze,dn,Ki,ra,zc=0,Ds=0,So=0)=>d(new _i(0,pe,qe,6).toNonIndexed(),Ze,dn,Ki,ra,zc,Ds,So),Y=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];dt=Nt([Q("#4a3f78"),S(1.9,.26,4.2,.06,tt,0,1.02,0),S(1.7,.5,2.9,.1,"#d9ccff",0,1.3,-.5),...B(1.5,2.12,.28,.12),it(-2.35)],2.25);let ee=ke([d(new _i(.92,.92,3.1,8).toNonIndexed(),"#cfe9ff",0,1.9,-.45,w,0,0),d(new _i(.3,.92,.95,8).toNonIndexed(),"#ffd0ea",0,1.9,1.57,w),ut(.4,1.5,Y[2],0,3.1,.6),ut(.3,1.1,Y[0],.42,2.9,-.1,0,0,-.4),ut(.3,1.1,Y[1],-.42,2.9,-.1,0,0,.4),ut(.36,1.3,Y[3],0,3.05,-.9,-.25),ut(.3,1,Y[4],.4,2.85,-1.6,-.2,0,-.35),ut(.3,1,Y[0],-.4,2.85,-1.6,-.2,0,.35)].map(pe=>(pe.computeVertexNormals(),pe)),Rt);ee.castShadow=!0,dt.add(ee);let se=[[1,2.4,.9],[-1,2.1,.1],[1,1.8,-.9],[-.9,2.8,-1.7],[0,3.9,.6],[0,2.5,1.9]].map((pe,qe)=>{let Ze=ke([We(.16,Y[qe%5],0,0,0,0,0,0,.02),We(.16,"#ffffff",0,0,0,0,w,0,.02)],de);return Ze.position.set(...pe),Ze.ph=qe,dt.add(Ze),Ze}),_e=new Ee;dt.live=pe=>{Rt!==_&&(_e.setHSL((zt()?.1:pe*.09)%1,.55,.8),Rt.color.copy(_e)),se.forEach(qe=>{let Ze=zt()?.6:Math.max(0,Math.sin(pe*2.3+qe.ph*1.9))**3;qe.scale.setScalar(.01+Ze*1.3),qe.rotation.y=pe})},dt.live(1)}return dt}function yn(_t,tt){let le=[it(-1.4)],$t=(ut="#23262b")=>S(1.7,.36,2.5,.12,ut,0,.75,0),dt;if(_t===10){dt=Nt([...pt(tt,2.6),...Kt("#ffb02e",1,1.45,1.2,1.9,.3),...re("#22252b",9,.4),...[0,1,2,3].map(Y=>d(D(.24,8),Y%2?"#ff7a1f":"#ffd23f",Math.sin(Y*2.4)*.4,1.82,(Y-1.5)*.55))],1.3);let ut=[-.7,0,.7].map((Y,ee)=>Qt(.2,.62,(ee-1)*.3,1.85,Y));return ut.forEach(Y=>dt.add(Y)),dt.live=(Y,ee,se)=>ne(ut,Y,.8+Math.min(.8,se/30)),dt.live(0,0,0),dt}if(_t===11){dt=Nt([$t("#17181c"),S(1.84,.5,2.5,.12,"#1c2a4a",0,1.15,0),S(1.88,.16,2.45,.04,tt,0,1.15,0),...[-.72,0,.72].flatMap(Y=>[d(M(.5,.5,1.1,22),"#3a3f46",0,1.9,Y),d(M(.52,.52,.5,22),"#ffe23f",0,1.9,Y),d(M(.16,.16,.26,12),"#dfe6ec",0,2.55,Y)]),...le],1.3);let ut=[jt([0,2.68,.72],[0,2.68,0],.35),jt([0,2.68,0],[0,2.68,-.72],.35)];return ut.flat().forEach(Y=>dt.add(Y)),dt.live=Y=>xe(ut,Y+.4),dt.live(0),dt}if(_t===12)return dt=Nt([...pt(tt,2.6)],1.3),dt.add(ke([...re("#fff",13,.34),...[-.5,.4].map(ut=>S(.9,.3,.45,.06,"#fff",ut>0?.2:-.2,2.02,ut,0,.4)),S(.24,.8,2.66,.07,"#fff",.9,1.45,0),S(.24,.8,2.66,.07,"#fff",-.9,1.45,0),...[-1.3,1.3].map(ut=>S(2,.8,.24,.07,"#fff",0,1.45,ut))],g),I([S(2.06,.26,2.4,.05,tt,0,1.3,0)])),dt;if(_t===13)return Nt([$t(),S(1.84,1.85,2.5,.3,"#f7f5ef",0,1.8,0),...[1.05,1.52,1.99,2.46].map(ut=>S(1.88,.235,2.44,.04,"#c9252f",0,ut,0)),...q(3,2.2,.5,-.72,.72,.48),S(1.3,.18,2.2,.08,"#25408f",0,2.76,0),S(1.9,.14,2.4,.03,tt,0,.98,0),...le],1.3);if(_t===14){dt=Nt([S(1.2,.3,2.3,.08,"#33373d",0,1,0),S(1.8,.5,2.5,.14,tt,0,1.75,0),...U(Y=>S(.16,.5,2.5,.05,tt,Y*.82,2.15,0)),...[-1.17,1.17].map(Y=>S(1.8,.5,.16,.05,tt,0,2.15,Y)),d(D(.42,14),"#ffd23f",.25,2.3,.5),d(D(.42,14),"#e2382c",-.3,2.3,-.1),d(D(.42,14),"#2f77b8",.25,2.3,-.6),...le],1.3);let ut=[-1,1].map(Y=>{let ee=De(.86,.56);return ee.position.set(Y*1.16,.86,0),dt.add(ee),ee});return dt.live=(Y,ee,se)=>ut.forEach(_e=>_e.rotation.x+=ee*se/.86),dt}if(_t===15)return Nt([$t("#3a3f46"),...U(ut=>[d(M(.44,.44,2.1,22),ut>0?"#dfe6ec":"#f4f6f8",ut*.47,1.42,0,w),d(D(.44,18),ut>0?"#dfe6ec":"#f4f6f8",ut*.47,1.42,1.02),d(M(.46,.46,.2,22),tt===X[5]?"#d3203a":tt,ut*.47,1.42,-.3,w)]),d(M(.44,.44,2.1,22),tt===X[5]?"#d3203a":tt,0,2.15,0,w),d(D(.44,18),tt===X[5]?"#d3203a":tt,0,2.15,1.02),...le],1.3);let Rt=["#ff86bd","#c58bff","#5cc8ff","#4fdc84","#ffe06b"];return dt=Nt([...pt(tt,2.6)],1.3),dt.add(ke([...Array(8)].map((ut,Y)=>{let ee=d(new _i(0,.34,1.15-Y%3*.2,6).toNonIndexed(),Rt[Y%5],(Y%2-.5)*.75,1.85,(Y>>1)*.62-.93,(Y%3-1)*.25,0,(Y%2-.5)*-.5);return ee.computeVertexNormals(),ee}),Re||_)),dt}function Mo(_t,tt,le=0){_t.ups?.removeFromParent();let $t=_t.ups=new xn;_t.add($t);let dt=le===14?.98:1.02,Rt=le===14?2.55:le===15?1.75:le===10?1.5:.85,ut=le===14?-1.6:-1.95,Y=[],ee=[];for(let se=0;se<tt[0];se++)for(let _e of[-1,1]){let pe=I([d(M(.13,.17,.75,14),"#c3cbd2",0,0,0,w),d(new Qe(.16,.04,8,16),"#e2b548",0,0,-.36)]);pe.position.set(_e*dt,Rt+se*.36,ut),$t.add(pe);let qe=Qt(.13+tt[0]*.012,.62+tt[0]*.1,_e*dt,Rt+se*.36,ut-.36,-w);Y.push(qe),$t.add(qe)}if(tt[1]){let se=.85+tt[1]*.28,_e=I([d(new Qe(.26,.1,10,18,Math.PI),"#e8433c",0,0,0,w,0,0),...U(pe=>[d(M(.1,.1,.22,12),"#e8433c",pe*.26,0,.1,w),d(M(.105,.105,.14,12),"#ffffff",pe*.26,0,.26,w)])]);_e.scale.setScalar(se),_e.position.set(0,.58,2.62),$t.add(_e);for(let pe=0;pe<tt[1];pe++){let qe=ke([d(new Qe(.34,.035,6,20,Math.PI),"#7fd8ff",0,0,0,w)],oe);qe.position.set(0,.58,3),$t.add(qe),ee.push(qe)}}if(tt[2])for(let se of _t.wheels||[]){let _e=I([...Array(2+tt[2])].map((pe,qe)=>d(new Qe(.15+tt[2]*.02,.045,6,14),"#3fc27a",0,qe*.1,0,w)));_e.position.set(se.position.x*1.34,.74,se.position.z),$t.add(_e)}return $t.live=(se,_e,pe)=>{ne(Y,se,.35+Math.min(1.5,pe/16)),ee.forEach((qe,Ze)=>{let dn=zt()?.5:(se*.9+Ze/ee.length)%1;qe.scale.setScalar((.8+dn*1.5)*(1+tt[1]*.12)),qe.position.z=2.95+dn*1.5,qe.visible=dn<.92})},$t.live(0,0,0),$t}let up=(_t,tt,le,$t)=>{_t.live?.(tt,le,$t),_t.ups?.live?.(tt,le,$t)};function fp(_t,tt){if(!_t)return ue(tt);if(_t>9)return nn(_t,tt);let le=tt===X[5],$t=m||(le?"#d3203a":"#fff7e6"),dt=tt===X[6]?"#d3203a":"#23262b",Rt;return _t===1?Rt=[Q(dt),d(M(.8,.8,2.7,32),tt,0,1.68,.55,w),d(M(.84,.84,.45,32),"#23262b",0,1.68,1.85,w),d(M(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,w),S(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),S(1.84,.7,.8,.08,v,0,2.2,-1.35),S(2.25,.2,2,.09,tt,0,2.95,-1.35),S(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),ht(.24,.24,.55,"#23262b",0,2.6,1.5),ht(.62,.22,.62,"#23262b",0,3.15,1.5),ht(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Y=>d(M(.83,.83,.12,32),"#e2b548",0,1.68,Y,w)),d(D(.34,16),"#e2b548",0,2.5,.6),ht(.05,.05,.4,"#e2b548",0,2.6,-.2),d(D(.2,12),"#ffd23f",0,2.55,-.2),S(.5,.5,.42,.06,tt,0,2.35,2.02),d(M(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,w),...[-3,-2,-1,0,1,2,3].map(Y=>S(.13,1.05,.13,.03,tt,Y*.25,.52,2.42-Math.abs(Y)*.07,.62,0,Y*-.05)),S(1.75,.16,.2,.04,tt,0,.95,2.2),...B(1.86,2.08,.24,.12),it(-2.35)]:_t===2?Rt=[Q(dt),S(1.52,1.2,1,.22,tt,0,1.5,1.72),S(1.86,2.05,1.15,.16,tt,0,1.95,.75),S(1.9,.62,.62,.06,h,0,2.42,.75),S(1.45,.62,.1,.05,h,0,2.42,1.32),S(1.95,.2,1.35,.08,dt,0,3.02,.75),S(1.5,1.72,2.35,.14,tt,0,1.78,-1.02),S(1.54,.26,2.3,.05,$t,0,1.42,-1.02),S(1.56,.26,.9,.05,$t,0,1.42,1.72),S(1.9,.26,1.17,.05,$t,0,1.42,.75),...[-.5,-1.05,-1.6].map(Y=>S(1.56,.5,.36,.04,"#3a3f46",0,2.1,Y)),S(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),ht(.16,.16,.3,"#23262b",0,2.85,-.4),...U(Y=>[S(.07,.07,4.3,.02,"#e6ebef",Y*.88,1.42,-.05),...[-1.9,-.9,1.4].map(ee=>S(.06,.62,.06,.02,"#e6ebef",Y*.88,1.12,ee))]),...ce(.72,2.24),d(M(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,w),...B(1.72,2.2,.3,.12),...U(Y=>d(M(.07,.13,.4,10),"#e2b548",Y*.3,3.2,1.05,w)),it(-2.35)]:_t===3?Rt=[Q(dt),S(1.86,1.95,3.3,.42,tt,0,1.85,-.5),Ft(.93,.98,1.35,tt,0,1.84,1),Ft(.8,.6,.95,tt,0,1.35,1.5),S(1.89,.2,3.2,.05,$t,0,1.32,-.5),S(1.89,.1,3.2,.03,$t,0,1.6,-.5),S(1.2,.5,.75,.1,h,0,2.38,1.12,-.5),...q(4,2.24,.52,-1.85,.72,.46),S(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Y=>ht(.18,.18,.24,"#23262b",0,3,Y)),d(M(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,w),...B(1.6,2.36,.32,.13),it(-2.35)]:_t===4?Rt=[Q("#5b6068",3.9),S(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),Ft(.93,.98,2.35,"#f7f9fb",0,1.72,.12),Ft(.945,.3,2.36,tt,0,1.3,.12),S(1.9,.3,2.45,.1,tt,0,1.3,-.95),Ft(.62,.46,1.05,h,0,2.2,.72),...q(4,2.1,.34,-1.95,.52,.34,h),S(1.1,.1,2.2,.05,tt,0,2.72,-.95),...U(Y=>Ft(.16,.1,.3,"#fff6c9",Y*.5,1.55,1.98,14)),...B(1.5,2.32,.26,.11),it(-2.35)]:_t===5?Rt=[Q(dt),S(1.86,1.75,4.1,.2,tt,0,1.82,0),S(1.7,.75,4.3,.22,tt,0,1.4,0),S(1.89,.22,4.12,.05,$t,0,1.5,0),S(1.5,.6,.12,.06,h,0,2.3,2.05,-.08),S(1.9,.46,.5,.06,h,0,2.32,1.5),...[-1.5,-.75,0].map(Y=>S(1.9,.42,.5,.05,"#3a3f46",0,2.28,Y)),S(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...U(Y=>[ht(.13,.13,.3,"#a5623c",Y*.45,2.95,-.9),S(.08,1.15,.08,.02,"#3a3f46",Y*.42,3.2,-.55,.75),S(.08,1.15,.08,.02,"#3a3f46",Y*.42,3.9,-.55,-.75)]),S(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...K(1.32,2.18,.6),...B(1.78,2.12,.32,.13),it(-2.35)]:_t===6?Rt=[Q(dt,4),S(1.86,1,4.1,.3,tt,0,1.35,0),S(1.89,.14,4,.04,"#e2b548",0,1.82,0),S(1.76,1.05,3.9,.22,L,0,2.3,0),...q(5,2.34,.66,-1.5,.75,.54,v,1.82),S(1.3,.68,.12,.06,v,0,2.36,1.95),S(1.98,.2,4.25,.09,tt,0,2.94,0),S(1.2,.26,2.6,.1,L,0,3.12,0),S(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),d(D(.14,10),"#e2b548",0,4.42,-1.85),d(M(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,w),S(1.1,.28,.14,.04,b,0,3.12,1.35),...B(1.58,2.08,.32,.13),it(-2.35)]:_t===7?Rt=[Q("#3a3f46"),S(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),S(1.9,.3,4.22,.04,tt,0,1.42,0),...[.95,1.12,2.72].map(Y=>S(1.89,.05,4.2,.02,"#98a2ab",0,Y,0)),...q(3,2.22,.62,-1.5,1.05,.62,h),...[-.98,.07].map(Y=>S(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Y)),S(1.72,.85,.12,.08,h,0,2.3,2.08),S(.95,.26,.1,.04,b,0,2.78,2.1),d(M(.14,.14,.12,18),tt,-.28,2.78,2.13,w),S(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),S(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...K(1.1,2.14,.62),...B(1.62,2.12,.32,.13),it(-2.35)]:_t===8?Rt=[Q(dt,4.2),S(1.42,1.15,2.3,.2,tt,0,1.52,.85),S(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),S(1.86,2.3,1.45,.15,tt,0,2.05,-1.2),S(1.9,.72,.85,.07,v,0,2.6,-1.2),S(1.4,.6,.1,.05,v,0,2.62,-.46),S(2.1,.22,1.75,.1,dt,0,3.26,-1.2),d(M(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),ht(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Y=>S(1.45,.5,.24,.03,"#3a3f46",0,1.6,Y)),...ce(.74,2.16),...B(1.56,2.02,.26,.12),it(-2.3)]:Rt=[Q(dt),S(1.8,1.75,2.4,.15,tt,0,1.8,-1),S(1.86,2,1.2,.16,tt,0,1.95,.65),S(1.9,.62,.7,.06,v,0,2.42,.65),S(1.45,.62,.1,.05,v,0,2.42,1.24),S(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),S(1.84,.24,2.4,.05,$t,0,1.45,-1),...[-.5,-1.1,-1.7].map(Y=>S(1.84,.5,.34,.04,"#3a3f46",0,2.1,Y)),S(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),ht(.16,.16,.3,"#23262b",0,2.9,-.5),d(M(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),d(M(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),d(M(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),d(M(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...U(Y=>[d(D(.3,10),"#ffffff",Y*1.15,.42,1.9),d(D(.22,10),"#eef6fb",Y*1.3,.62,1.5)]),...B(1.9,1.56,.34,.14),it(-2.35)],Nt(Rt,2.25)}function dp(_t,tt){if(_t>9)return yn(_t,tt);let le=m||(tt===X[5]?"#d3203a":"#fff7e6"),$t=(ut=2.5)=>S(1.7,.36,ut,.12,"#23262b",0,.75,0),dt=[it(-1.4)],Rt;if(_t===1)Rt=[...pt(tt,2.6),...[-.45,0,.45].flatMap(ut=>[d(M(.22,.22,2.1,14),"#a5673f",ut,1.5,0,w),d(M(.17,.17,2.14,14),"#ecc899",ut,1.5,0,w)]),...[-.22,.22].map(ut=>d(M(.22,.22,2.1,14),"#8d5a34",ut,1.86,0,w))];else if(_t===2||_t===9)Rt=[$t(),d(M(.78,.78,2.3,30),_t===9?"#f7f9fb":"#d7dde2",0,1.7,0,w),...[-.75,.75].map(ut=>d(M(.81,.81,.16,30),tt,0,1.7,ut,w)),ht(.26,.26,.26,"#5b6068",0,2.5,0),...dt];else if(_t===3)Rt=[$t(),S(1.84,1.85,2.5,.3,tt,0,1.8,0),S(1.88,.2,2.4,.05,le,0,1.32,0),...q(3,2.15,.54,-.72,.72,.48),S(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...dt];else if(_t===4)Rt=[$t(2.3),S(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),S(1.9,.3,2.5,.08,tt,0,1.3,0),...q(4,2.1,.34,-.8,.53,.34,h),S(1.1,.1,2.1,.05,tt,0,2.72,0),...dt];else if(_t===5)Rt=[$t(),S(1.84,1.7,2.5,.14,tt,0,1.8,0),S(1.88,.2,2.48,.04,le,0,1.5,0),...[-.7,0,.7].map(ut=>S(1.88,.7,.4,.04,"#e9edf0",0,2,ut)),S(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...dt];else if(_t===6)Rt=[$t(),S(1.84,.8,2.5,.2,tt,0,1.25,0),S(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...U(ut=>[-1.05,-.35,.35,1.05].map(Y=>S(.12,1.2,.12,.03,L,ut*.8,2.2,Y))),S(1.98,.2,2.65,.09,tt,0,2.86,0),...U(ut=>[d(D(.4,14),ut>0?"#ffb3c1":"#ffe06b",0,1.95,ut*.62),d(D(.07,8),b,.14,2.02,ut*.62+.36),d(D(.07,8),b,-.14,2.02,ut*.62+.36)]),...dt];else if(_t===7)Rt=[$t(),S(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),S(1.9,.3,2.52,.04,tt,0,1.42,0),...q(2,2.2,.6,-.72,1.44,.6,h),S(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),S(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...dt];else if(_t===8)Rt=[$t(),S(1.75,.24,2.5,.06,"#c98d5c",0,1,0),S(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),S(.8,.75,.8,.06,tt,.35,1.5,-.6),S(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...dt];else return Nt([...pt(tt,2.6),...re("#22252b",7,.4).map(ut=>ut.scale(1,1,.75))],1.3);return Nt(Rt,1.3)}return{engineK:fp,tenderK:dp,upsK:Mo,liveK:up,flame3:Qt,lick:ne}})(),Ct=["#e2b548","#dfe6ec","#ff86bd","#4fdc84","#5cc8ff","#c58bff","#e08a5a","#ff5c5c"],Wt=["#ff5c5c","#ffb03f","#5fdc78","#5cb8ff","#c58bff"],It=h=>[-1,1].flatMap(v=>h(v)),gt=(h,v,b,L,S,U,B,K,Q=0,q=0,ht=0)=>d(y(h,v,b,L),S,U,B,K,Q,q,ht),Zt="#1a1210",Ne=(h,v=.45,b=5)=>{let L=new ti;for(let S=0;S<b*2;S++){let U=S*Math.PI/b,B=S%2?h*v:h;L[S?"lineTo":"moveTo"](Math.sin(U)*B,Math.cos(U)*B)}return L.closePath(),L},He=h=>{let v=new ti;return v.moveTo(0,-h),v.bezierCurveTo(-1.6*h,.1*h,-h,1.2*h,-.45*h,h),v.quadraticCurveTo(-.1*h,.9*h,0,.5*h),v.quadraticCurveTo(.1*h,.9*h,.45*h,h),v.bezierCurveTo(h,1.2*h,1.6*h,.1*h,0,-h),v},Ve=(h,v=.12)=>{let b=new Ii(h,{depth:v,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2,curveSegments:10});return b.translate(0,0,-v/2),b},G=(h,v=1)=>[...[0,1,2,3,4,5].map(b=>d(D(.2*v,10),h,Math.sin(b*1.047)*.3*v,Math.cos(b*1.047)*.3*v,0,0,0,0,1,1,.5)),d(D(.2*v,10),"#ffd23f",0,0,.06*v)],_n=[3.16,3.2,3.12,2.95,2.75,2.84,3.24,3.02,3.36,3.12,3.15,2.62,3.16,2.96,3.24,2.77,2.15],Ue=[-1.35,-1.35,.75,.55,-1.2,1.3,1,.7,-1.45,.65,-1.35,-.75,-1,.35,-.2,.2,-1.85],en=[2.3,2.3,2.3,2.3,2.42,2.25,2.2,2.2,2.12,2.35,2.3,2.42,2.3,2.3,2.35,2.5,2.2],Bt=[1.55,1.5,-.4,-1.2,0,0,0,0,1.2,-.5,1.55,0,1.55,-1.2,-.9,0,0],un=[null,h=>[...[-3,-2,-1,0,1,2,3].map(v=>gt(.13,.85,.12,.03,h,v*.24,-.45,.1-Math.abs(v)*.07,.6,0,v*-.05)),gt(1.6,.14,.16,.04,h,0,-.05,-.08)],()=>It(h=>[d(D(.34,16),"#ffffff",h*.4,1.5,.02),d(D(.18,12),Zt,h*.38,1.5,.27),d(D(.06,8),"#ffffff",h*.38+.06,1.58,.43)]),()=>G("#ff86bd",1.25),()=>[d(Ve(Ne(.5)),"#ffd23f")],()=>[d(new Sn(.55,.9,20),"#7d93a8",0,.1,.2,w,0,0,1,1,.7),...[-2,-1,0,1,2].map(h=>d(new Sn(.08,.2,6),"#ffffff",h*.16,-.12,.38-Math.abs(h)*.07,Math.PI)),d(new Sn(.3,.6,4),"#7d93a8",0,.6,-.1,0,0,0,.3,1,1),...It(h=>[d(D(.1,8),"#ffffff",h*.3,.28,.2),d(D(.05,8),Zt,h*.33,.28,.28)])],()=>[d(D(.42,16),"#f2a65a",0,0,.05),...It(h=>[d(new Sn(.16,.32,4),"#f2a65a",h*.25,.4,.05,0,.8,-h*.2),d(D(.06,8),Zt,h*.15,.08,.44),d(M(.012,.012,.5,4),Zt,h*.42,-.06,.38,0,0,w+h*.15),d(M(.012,.012,.5,4),Zt,h*.42,-.14,.38,0,0,w-h*.1)]),d(D(.07,8),"#ff6f91",0,-.05,.48)],()=>[...It(h=>[d(new Sn(.32,.6,12),"#ff5fa2",h*.32,0,0,0,0,h*w,1,1,.55)]),d(D(.17,10),"#ffb3d2",0,0,.06)]],fe=[null,h=>[d(M(.62,.34,.55,24),h,0,.2,0),d(M(.5,.5,.06,20),Zt,0,.47,0)],()=>[d(Ve(He(.42),.22),"#ff5c8a",0,.45,0)],()=>[d(M(.3,.3,.2,16),"#ffd23f",0,.1,0),...[...Array(8)].map((h,v)=>d(D(.2,10),"#ffffff",Math.cos(v*.785)*.42,.14,Math.sin(v*.785)*.42,0,0,0,1,.45,1))],()=>[d(M(.5,.42,.34,20,1,!0),"#ffc933",0,.14,0),d(M(.41,.41,.3,20),"#ffc933",0,.13,0),...[...Array(8)].map((h,v)=>d(new Sn(.13,.34,6),"#ffc933",Math.cos(v*.785)*.44,.42,Math.sin(v*.785)*.44)),...[...Array(8)].map((h,v)=>d(D(.06,8),v%2?"#d3203a":"#2f77b8",Math.cos(v*.785+.39)*.47,.14,Math.sin(v*.785+.39)*.47))]],ve=(h,v=.2,b="#f2b632",L=Math.round(h*17))=>{let S=new ti,U=Math.PI*2/L;for(let Q=0;Q<L;Q++)for(let[q,ht]of[[-.29,-.075],[-.16,.085],[.16,.085],[.29,-.075]]){let Ft=(Q+q)*U;S[Q||q>-.29?"lineTo":"moveTo"](Math.cos(Ft)*(h+ht),Math.sin(Ft)*(h+ht))}S.closePath();let B=new Ss;if(B.absarc(0,0,.085,0,Math.PI*2,!0),S.holes.push(B),h>.5)for(let Q=0;Q<4;Q++){let q=new Ss;q.absarc(Math.cos(Q*w+.785)*h*.55,Math.sin(Q*w+.785)*h*.55,h*.17,0,Math.PI*2,!0),S.holes.push(q)}let K=new Ii(S,{depth:v,bevelEnabled:!0,bevelSize:.012,bevelThickness:.02,bevelSegments:1,curveSegments:10});return K.translate(0,0,-v/2),d(K,b)},N=[null,()=>[d(M(.05,.05,1.1,8),"#8a5a33",0,.55,0),gt(.05,.45,.75,.02,"#3fc27a",0,.85,-.38)],()=>[d(M(.3,.36,.14,18),"#8a5a33",0,.07,0),d(D(.46,20),"#4aa3e0",0,.6,0),...[[.3,.75,.25],[-.3,.7,.22],[0,.4,-.4],[.3,.45,-.25],[-.1,.95,.15]].map(h=>d(D(.2,10),"#5fc46a",...h,0,0,0,1,.8,1))],()=>[d(M(.3,.34,.14,16),"#d3203a",0,.07,0),d(M(.24,.24,.55,12),"#fff1a8",0,.42,0),...[0,1,2,3].map(h=>gt(.05,.58,.05,.01,Zt,Math.cos(h*w+.78)*.26,.42,Math.sin(h*w+.78)*.26)),d(new Sn(.36,.28,12),"#d3203a",0,.83,0),d(new Qe(.12,.03,6,14),Zt,0,1.03,0)],()=>[gt(.8,.6,.7,.04,"#fff3d6",0,.3,0),d(V(.85,1,.5).rotateY(w),"#d9432f",0,.58,0),gt(.2,.36,.05,.02,"#6b3f1f",0,.2,.36)],()=>{let h=new ti;return h.moveTo(-.4,-.35),h.lineTo(.4,-.35),h.lineTo(.4,-.1),h.absarc(.5,.02,.15,-2.3,2.3,!1),h.lineTo(.4,.4),h.lineTo(.1,.4),h.absarc(0,.5,.15,-.8,3.94,!1),h.lineTo(-.4,.4),h.closePath(),[d(Ve(h,.24),"#a66bdb",0,.4,0)]},()=>[d(M(.42,.46,.16,20),"#33373d",0,.08,0),d(M(.32,.34,.36,18),"#3aa0ff",0,.32,0),d(D(.32,16),"#3aa0ff",0,.5,0)],()=>[gt(.75,.75,.75,.08,"#ffd23f",0,.38,0)],()=>[gt(.75,.75,.75,.08,"#8fd3f4",0,.38,0)],()=>[d(M(.02,.02,1.1,4),"#ffffff",-.12,.5,0,0,0,.2),d(M(.02,.02,1.1,4),"#ffffff",.12,.55,0,0,0,-.2),d(D(.38,16),"#ff86bd",-.32,1.25,0,0,0,0,1,1.18,1),d(D(.38,16),"#5cc8ff",.34,1.4,.05,0,0,0,1,1.18,1)],()=>[gt(.85,.68,.75,.03,"#d99a57",0,.34,0),...[.1,.58].map(h=>gt(.9,.1,.8,.02,"#a5713a",0,h,0)),gt(.9,.1,.8,.02,"#a5713a",0,.34,0,0,0,.6)],()=>[ve(.5,.2).translate(0,.62,0)],()=>[d(M(.05,.05,.2,6),"#8a5a33",0,.95,0),d(new Ws([[.02,.9],[.2,.85],[.27,.6],[.3,.4],[.45,.2],[.44,.16]].map(h=>new yt(...h)),20),"#ffc933",0,0,0),d(D(.1,10),"#c98a12",0,.16,0)]],T={7:["A","#d3203a"],8:["3","#1c4f8f"]},J=[()=>re("#22252b",9,.4),()=>at[1](),()=>at[2](),()=>at[6](),()=>re(te,11,.34),()=>re("#f2b632",9,.38),()=>[-.75,0,.75].flatMap((h,v)=>[d(D(.44,12),"#ef7a1a",(v%2-.5)*.3,1.6,h,0,0,0,1,.8,1),d(M(.05,.07,.2,6),"#3f8a3f",(v%2-.5)*.3,2,h)]),()=>[-.7,0,.7].flatMap((h,v)=>{let b=["#b5794a","#e8c49a","#8a5636"][v];return[d(D(.36,10),b,0,1.55,h),d(D(.28,10),b,0,2.05,h),...It(L=>[d(D(.11,8),b,L*.22,2.27,h),d(D(.04,6),Zt,.27,2.1,h+L*.1)]),d(D(.12,8),"#fff0dc",.24,2,h)]})],St=[null,null,null,()=>at[0](),()=>at[3](),()=>at[9](),()=>[d(M(.42,.42,1.9,18),"#ffffff",0,1.75,-.1,w),d(new Sn(.42,.8,18),"#d3203a",0,1.75,1.24,w),...[0,1,2,3].map(h=>gt(.07,.5,.55,.02,"#d3203a",Math.cos(h*w+.78)*.5,1.75+Math.sin(h*w+.78)*.5,-.9,0,0,h*w-.78)),d(D(.17,10),"#4aa3cf",0,2.12,.4)],()=>[d(D(.7,14),"#5fae4f",0,1.7,-.2,0,0,0,.8,.8,1.3),d(M(.2,.32,.95,12),"#5fae4f",0,2.35,.65,.45),d(D(.34,12),"#5fae4f",0,2.85,.95,0,0,0,.9,.85,1.3),d(new Sn(.24,1,10),"#5fae4f",0,1.7,-1.3,-w),...[-.8,-.35,.1,.5].map((h,v)=>d(new Sn(.16,.34,4),"#ffd23f",0,2.35+(v===3?.25:0)-Math.abs(h+.2)*.16,h)),...It(h=>[d(D(.06,8),Zt,h*.2,2.95,1.2)])],()=>[gt(1.55,.3,2.5,.05,"#7a5230",0,1.35,0),...[[-.4,.8,"#ff5fa2"],[.4,.5,"#ffd23f"],[-.35,-.1,"#ffffff"],[.4,-.4,"#b06fd0"],[-.4,-.9,"#f2902f"],[.35,-1,"#e2382c"]].flatMap(([h,v,b])=>st(b,h,v,.8).map(L=>L.translate(0,1.4,0)))],()=>[d(M(.78,.78,.6,26),"#ffe1ec",0,1.6,0),d(M(.8,.8,.14,26),"#ff86bd",0,1.88,0),d(M(.5,.5,.5,24),"#ffe1ec",0,2.15,0),d(M(.52,.52,.12,24),"#ff86bd",0,2.4,0),...[0,1,2].map(h=>d(M(.04,.04,.35,8),Wt[h],Math.cos(h*2.1)*.25,2.6,Math.sin(h*2.1)*.25)),...[0,1,2].map(h=>d(D(.07,8),"#ffb020",Math.cos(h*2.1)*.25,2.84,Math.sin(h*2.1)*.25)),...[...Array(8)].map((h,v)=>d(D(.1,8),"#e2382c",Math.cos(v*.785)*.66,1.98,Math.sin(v*.785)*.66))]],ft=(h,v="-13 -13 26 26")=>{let b=document.createElement("canvas");b.width=b.height=128;let L=new as(b);L.colorSpace=Ln,L.anisotropy=4;let S=new Image;return S.onload=()=>{f||(b.getContext("2d").drawImage(S,0,0,128,128),L.needsUpdate=!0,mn=2)},S.src="data:image/svg+xml;charset=utf8,"+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="${v}">${h}</svg>`),L},Pt=(h,v,b)=>{let L=document.createElement("canvas");L.width=256,L.height=80;let S=L.getContext("2d");b&&(S.fillStyle=b,S.beginPath(),S.roundRect(3,3,250,74,18),S.fill(),S.lineWidth=5,S.strokeStyle="#2a1520",S.stroke()),S.fillStyle=v,S.textAlign="center",S.textBaseline="middle";let U=54;do S.font=`800 ${U}px "Baloo 2","Trebuchet MS",sans-serif`,U-=3;while(S.measureText(h).width>226&&U>16);S.fillText(h,128,44);let B=new as(L);return B.colorSpace=Ln,B},Dt=(h,v,b,L,S,U)=>{let B=new Oe(new vi(v,b),new An({map:h,transparent:!0,roughness:.5,polygonOffset:!0,polygonOffsetFactor:-2}));return B.position.set(L,S,U),B.rotation.y=L>0?w:-w,B},ot=[null,["#e23b32","#ffd3cc"],["#e2b548","#fff3bd"],["#ffffff","#8b939b"],null],lt=(h,v)=>I([d(M(.5,.5,.26,24),h,0,0,0,0,0,w),d(M(.36,.36,.3,24),v,0,0,0,0,0,w),d(M(.13,.13,.36,12),h,0,0,0,0,0,w),d(y(.33,.65,.14,.02),h),d(y(.33,.14,.65,.02),h)]);function Lt(h,v,b=[0,0,0],L=!1){let S=X[v],U=Ct[h.trim];m=h.trim?U:null;let B=an(h.kind,S);B.kn=h.kind,m=null;let K=h.kind<2||h.kind===12;if(!h.kind&&h.trim){let q=B.children.find(ht=>ht.material===g);q&&(q.material=g.clone(),q.material.color.set(U))}if(ct(B,h.wheels),L)return B;let Q=new xn;if(B.add(Q),un[h.front]){let q=I(un[h.front](h.trim?U:"#e2b548"));q.position.set(0,h.front===2?1:.98,en[h.kind]+.12),Q.add(q)}if(K&&fe[h.chimney]){let q=I(fe[h.chimney](h.trim?U:"#e2b548"));q.position.set(0,h.kind===1?3.72:3.25,Bt[h.kind]),Q.add(q)}if(N[h.top]){let q=I(N[h.top]());q.position.set(0,_n[h.kind],Ue[h.kind]);let ht=T[h.top];if(ht){let Ft=ft(`<text y="1" text-anchor="middle" dominant-baseline="central" style="font:800 24px 'Trebuchet MS',sans-serif" fill="${ht[1]}">${ht[0]}</text>`);for(let ce=0;ce<4;ce++){let de=Dt(Ft,.7,.7,0,.38,0);de.rotation.y=ce*w,de.position.set(Math.sin(ce*w)*.381,.38,Math.cos(ce*w)*.381),q.add(de)}}q.name="top",Q.add(q)}if(h.name){let q=Pt(h.name,"#2a1520","#fff");for(let ht of[-1,1]){let Ft=bt(B,1.2,-1.35,ht)||{x:ht*.95};Q.add(Dt(q,1.3,.4,Ft.x+ht*.015,1.22,-1.35))}}return F(B,b),B}let F=(h,v)=>Le(h,v,h.kn||0);function ct(h,v){v&&h.wheels.forEach((b,L)=>{let[S,U]=ot[v]||[Wt[L%5],"#ffffff"],B=lt(S,U);b.geometry=B.geometry})}let rt=(h,v,b,L)=>{let S=new xn;if(h.add(S),v.side&&t.sidePic){let U=ft(t.sidePic(v.side));for(let B of[-1,1])for(let K of[-.5,.5])S.add(Dt(U,.62,.62,B*(L+.012),1.44,K*b))}if(v.lights){let U=[];for(let B of[-1,1])for(let K=-2;K<=2;K++){let Q=K*b*.42,q=B*(L+.06);v.lights===1&&U.push(d(D(.1,10),Wt[K+2],q,1.86,Q)),v.lights===2&&U.push(d(new Sn(.2,.32,3),Wt[K+2],q,1.72,Q,Math.PI,0,0,.25,1,1)),v.lights===3&&K%2===0&&U.push(d(M(.12,.12,.26,10),"#fff3b0",q+B*.06,1.8,Q),d(new Sn(.16,.14,10),"#8a6114",q+B*.06,2,Q))}if(v.lights===4)for(let B of[-1,1])for(let K=0;K<12;K++)U.push(d(M(.07,.07,b*2/12,10),K%2?"#e23b32":"#ffffff",B*(L+.05),1.86,(K-5.5)*b*2/12,w));S.add(I(U))}};function Ut(h,v,b){let L=X[v],S=new xn,U=([3,4,6,7].includes(h.kind)||h.kind>9)&&!h.load,B=Lt(h,v,b),K;U?(m=h.trim?Ct[h.trim]:null,K=ge(h.kind,L),m=null):K=Nt([...pt(L,2.6),...J[h.load]().map(Ft=>h.load&&h.load<3||h.load===3?Ft.scale(.9,1,.82):Ft.scale(1,1,.78))],1.3),ct(K,h.wheels),rt(K,h,1.2,U?.95:.99);let Q,q=h.car;q<3?Q=[gt(1.75,.36,3.2,.12,"#23262b",0,.75,0),gt(1.8,1.75,3.3,.16,"#fff2c2",0,1.8,0),gt(1.84,.55,3.3,.05,L,0,1.22,0),...[-1.1,-.37,.37,1.1].map(Ft=>gt(1.86,.55,.5,.06,"#bfe9f7",0,2.1,Ft)),gt(2,.2,3.5,.1,q===2?"#ffffff":L,0,2.76,0),...q===2?[-1.35,-.45,.45,1.35].map(Ft=>gt(2.03,.22,.42,.06,L,0,2.76,Ft)):[],...q===1?[-1.1,0,1.1].map(Ft=>d(Ve(Ne(.42)).rotateX(-w),"#ffd23f",0,2.92,Ft)):[],it(1.72),it(-1.72)]:Q=[...pt(Gt[q]||L,3.3),...St[q]()];let ht=Nt(Q,1.65);return ct(ht,h.wheels),rt(ht,h,1.5,q<3?.94:.99),B.position.z=3.1,K.position.z=3.1-2.25-1.3-.35,ht.position.z=K.position.z-1.3-1.65-.35,S.add(B,K,ht),S.eng=B,S.wheels=[...B.wheels,...K.wheels,...ht.wheels],S}let wt=new Ka;function bt(h,v,b,L,S=!1){let U=h.userData.body;U.updateWorldMatrix(!0,!1);let B=S?s(b,v,6):s(L*4,v,b),K=S?s(0,0,-1):s(-L,0,0);U.localToWorld(B),K.transformDirection(U.matrixWorld),wt.set(B,K);let Q=wt.intersectObject(U,!1)[0];if(!Q)return null;let q=U.worldToLocal(Q.point.clone());return q.n=Q.face.normal.clone(),q}p.shadowMap.enabled=!0,p.shadowMap.type=Xs,p.toneMapping=Qa,p.toneMappingExposure=.95;let Jt=new qn(40,1,.2,120);{let h=new Zr(p);x.environment=h.fromScene(new bc,.04).texture,x.environmentIntensity=.55,h.dispose()}let Te=new Ja("#fff0d8",2.6);Te.position.set(7,13,8),Te.castShadow=!0,Te.shadow.mapSize.set(l?1024:1536,l?1024:1536),Te.shadow.normalBias=.04,Object.assign(Te.shadow.camera,{left:-10,right:10,top:9,bottom:-9,near:2,far:34}),x.add(Te,Te.target,new qa("#fff8ec","#9a7a58",.9));let Mt=h=>new An({roughness:.8,...h}),ae=new xn,Se=-.14,Vt=(h,v)=>{let b=I(h,v);return ae.add(b),b},$e=[];ae.position.y=Se,x.add(ae);{let h=A(256,256,(S,U)=>{S.fillStyle="#c9bfb2",S.fillRect(0,0,U,U);for(let B=0;B<2;B++)for(let K=0;K<2;K++)S.fillStyle=(B+K)%2?"#bdb2a4":"#cfc6ba",S.fillRect(B*128+2,K*128+2,124,124);for(let B=0;B<900;B++)S.globalAlpha=.06,S.fillStyle=B%2?"#fff":"#5a4a3a",S.fillRect(a()*U,a()*U,3,2)},[9,9]),v=new Oe(new vi(40,40),Mt({map:h,roughness:.55}));v.rotation.x=-w,v.receiveShadow=!0,ae.add(v);let b=A(512,512,(S,U)=>{S.fillStyle="#e8d3b4",S.fillRect(0,0,U,U);for(let B=0;B<16;B++)for(let K=-1;K<9;K++)S.fillStyle=["#d9a878","#d29c6b","#deb084","#cf9562"][(K*7+B*3+64)%4],S.fillRect(K*64+B%2*32+2,B*32+2,60,28)},[7,2.5]);for(let S=0;S<4;S++){let U=new Oe(new vi(40,13),Mt({map:b}));U.position.set(Math.sin(S*w)*-20,6.5,Math.cos(S*w)*-20),U.rotation.y=S*w,ae.add(U);let B=new xn;B.position.copy(U.position),B.rotation.y=U.rotation.y,ae.add(B);let K=[gt(40,.9,.3,.02,"#7a4a35",0,-6,.15),gt(40,.4,.5,.02,"#7a4a35",0,6.3,.2)];for(let q of[-11,11])K.push(gt(6,4.4,.2,.05,"#ffffff",q,1,.1),gt(5.4,3.8,.25,.03,S%2?"#a9dcf5":"#bfe9f7",q,1,.12),gt(.2,4,.3,.02,"#ffffff",q,1,.14),gt(5.6,.2,.3,.02,"#ffffff",q,1,.14),gt(6.4,.3,.7,.05,"#ffffff",q,-1.3,.3));if(S%2){K.push(gt(9,3.4,.2,.05,"#8d5a34",0,1.6,.1),gt(9.6,.35,2.2,.06,"#b57a49",0,-2.4,1.2));for(let q=0;q<6;q++)K.push(gt(1.45,1,.12,.04,Wt[q%5],-4+q*1.6,-3.5,2.1),d(D(.12,8),"#ffffff",-4+q*1.6,-3.5,2.22));K.push(gt(9.3,2,2,.05,"#7a5236",0,-3.6,1.05));for(let q=0;q<5;q++)K.push(d(M(.1,.1,1.7,10),q%2?"#c9ccd1":"#d9432f",-3.4+q*1.7,1.5,.3,0,0,.12),q%2?d(new Qe(.28,.12,8,14,4.6),"#c9ccd1",-3.3+q*1.7,2.5,.3,0,0,2.4):gt(.9,.42,.4,.05,"#7f878e",-3.35+q*1.7,2.4,.35,0,0,.12));for(let q=0;q<7;q++)K.push(d(M(.32,.32,.6,14),X[q],-3.6+q*.9,-1.9,1.3),d(M(.34,.34,.08,14),"#e6ebef",-3.6+q*.9,-1.57,1.3))}else{K.push(gt(.5,8.8,.5,.06,"#ffd23f",-3.4,-2.1,.25),gt(.5,8.8,.5,.06,"#ffd23f",3.4,-2.1,.25),gt(7.3,.6,.5,.06,"#ffd23f",0,2.5,.25));let q=new Oe(new vi(6.4,8.8),new Ci({map:A(64,128,(Ft,ce,de)=>{let oe=Ft.createLinearGradient(0,0,0,de);oe.addColorStop(0,"#7fc8f0"),oe.addColorStop(.62,"#d7f1ff"),oe.addColorStop(.63,"#8ccb62"),oe.addColorStop(1,"#6fae4b"),Ft.fillStyle=oe,Ft.fillRect(0,0,ce,de)}),toneMapped:!1}));q.position.set(0,-2.1,.05),B.add(q);let ht=I([gt(6.4,8.8,.16,.04,"#4f8fbd",0,0,0),...[0,1,2,3,4,5].map(Ft=>gt(6.2,.12,.26,.02,"#3a6f97",0,-3.6+Ft*1.45,0))]);ht.castShadow=!1,ht.position.set(0,-2.1,.16),B.add(ht),$e[S/2]=ht}let Q=I(K);Q.castShadow=!1,B.add(Q)}let L=[d(M(6.6,6.7,.1,64),"#8d949b",0,0,0),d(M(6.2,6.2,.1,64),"#b98a5c",0,.01,0)];Vt(L).receiveShadow=!0,Vt([...It(S=>[gt(.16,.14,39.6,.03,"#8a939b",S*et,.02,0)]),...[...Array(30)].map((S,U)=>gt(2.6,.1,.42,.03,"#7a4a2c",0,.02,(U-14.5)*1.3))])}let Mn={x:0,y:1.7,z:0,d:13,a:.8,p:.3},on={...Mn},sn={...Mn},Rn={x:0,y:0,w:1,h:1},bi=1,Cn=1,mn=3,hn=h=>{Object.assign(on,h);let v=Math.PI*2;if(h.a!==void 0)for(;on.a-sn.a>Math.PI;)on.a-=v;for(;sn.a-on.a>Math.PI;)on.a+=v};function js(h){let v=o?1:1-Math.exp(-h*5.5),b=0;for(let S in sn){let U=on[S]-sn[S];b+=Math.abs(U),sn[S]+=U*v}let L=Math.cos(sn.p);return Jt.position.set(sn.x+Math.sin(sn.a)*L*sn.d,Math.max(.5,sn.y+Math.sin(sn.p)*sn.d),sn.z+Math.cos(sn.a)*L*sn.d),Jt.lookAt(sn.x,sn.y,sn.z),b}let tr=[8,6],$n=(h,v)=>{tr[0]=h,tr[1]=v;let b=Math.tan(Jt.fov*Math.PI/360);return Math.min(18.5,Math.max(v/2/b,h/2/(b*Jt.aspect))*1.08)};function Xi(){let h=i.getBoundingClientRect();bi=h.width||1,Cn=h.height||1,Kd();let v=n("q-c");v.style.left=Rn.x+"px",v.style.top=Rn.y+"px",p.setSize(Rn.w,Rn.h),Jt.aspect=Rn.w/Rn.h,Jt.updateProjectionMatrix(),Qd(),mn=3}let Cs=[],po=new Gi(1,8,6),Is={},Ec=l?50:110;function er(h,v,b="#ffffff",L=.2,S=.8,U=0,B=1){if(o&&L<.3)return;let K=Cs.find(Q=>Q.t<=0);if(!K){if(Cs.length>=Ec)return;K={o:new Oe(po,null)},K.o.castShadow=!1,x.add(K.o),Cs.push(K)}K.o.material=Is[b]||=new An({color:b,roughness:.6,emissive:b,emissiveIntensity:.25,transparent:!0,opacity:b==="#ffffff"?.8:.95}),K.o.position.copy(h),K.v=v,K.t=K.L=S,K.s=L,K.g=U,K.w=B,K.o.visible=!0}let Di=(h,v,b=9,L=3,S=.12,U=7)=>{for(let B=0;B<b;B++)er(h.clone(),s((a()-.5)*L,a()*L*.8+.6,(a()-.5)*L),Array.isArray(v)?v[B%v.length]:v,S*(.7+a()*.7),.55+a()*.4,U)};function Tc(h){let v=0;for(let b of Cs)if(b.t>0){v++,b.t-=h,b.v.y-=b.g*h,b.o.position.addScaledVector(b.v,h);let L=1-b.t/b.L;b.o.scale.setScalar(b.s*(1+L*b.w)*(b.t<b.L*.3?b.t/b.L/.3:1)),b.t<=0&&(b.o.visible=!1)}return v}let Ei=[],je=(h,v,b)=>{o&&(h=Math.min(h,1));let L={t:0,ms:h,f:v,end:b};return Ei.push(L),L},mo=h=>h<.5?4*h*h*h:1-(-2*h+2)**3/2,E=(h,v)=>{let b={t:0,ms:h,f(){},end:v};return Ei.push(b),b};function z(h){for(let v of[...Ei]){v.t+=h*1e3;let b=Math.min(1,v.t/v.ms);v.f(mo(b)),b>=1&&(Ei.splice(Ei.indexOf(v),1),v.end?.())}return Ei.length}let W=null,Z=null,H=1,xt=[],kt=null,Et=null,Xt=0,Tt=!1,be=0,Fe=0,Yt=0,he=null,ln=h=>h[Ie()*h.length|0],Ie=()=>Math.random(),Pe=h=>{h=[...h];for(let v=h.length-1;v>0;v--){let b=Ie()*(v+1)|0;[h[v],h[b]]=[h[b],h[v]]}return h},In=new Ci({color:"#ffd23f",transparent:!0,depthTest:!1}),ie=new Qe(1,.13,8,28),bn=[...Array(14)].map(()=>{let h=new Oe(ie,In);return h.visible=!1,h.renderOrder=9,x.add(h),h}),we=(h,v,b,L={})=>{let S={at:h,n:v,tap:b,r:.3,on:W,ring:!0,...L};return xt.push(S),S},En=h=>{let v=xt.indexOf(h);v>=0&&xt.splice(v,1)},Pn=new k,us=new k,hi=h=>(h.on.updateWorldMatrix(!0,!1),Pn.copy(h.at),h.on.localToWorld(Pn)),Zn=h=>{if(!h.n)return!0;let v=hi(h);return us.copy(h.n).transformDirection(h.on.matrixWorld),us.dot(us.clone().subVectors(Jt.position,v).normalize())>.12},Xe=h=>{let v=hi(h).clone().project(Jt);return[Rn.x+(v.x+1)/2*Rn.w,Rn.y+(1-v.y)/2*Rn.h]},Tn=()=>H<3||Yt>9;function ni(h){let v=0;if(Tt&&Tn()){for(let b of xt)if(b.ring&&Zn(b)&&v<bn.length){let L=bn[v++];L.visible=!0,L.position.copy(hi(b)),L.quaternion.copy(Jt.quaternion),L.scale.setScalar(b.r*(1+Math.sin(h*5)*.08))}}for(;v<bn.length;v++)bn[v].visible=!1;In.opacity=.65+Math.sin(h*5)*.3}function cn(h,v,b){if(!Tt)return!1;let L=null;for(let S of xt){if(b&&!S.rub||!Zn(S))continue;let[U,B]=Xe(S),K=Math.hypot(U-h,B-v);K<(b?44:Math.max(46,Math.min(74,Cn*.1)))&&(!L||K<L.d)&&(L={t:S,d:K})}return L?(Yt=0,mn=3,L.t.tap(L.t),!0):!1}let rn=h=>{be++,u("no"),vn(h)},Hn=h=>s(h.x,h.y,h.z),fs=(h,v=W)=>v.localToWorld(h.clone()),nr=h=>h>0?w:-w,pu="#aab3bb",mu=()=>[d(M(.1,.1,.09,6),"#e2b548",0,0,0,0,0,w),d(M(.045,.045,.12,8),"#7f878e",0,0,0,0,0,w)],Yi=(h,v)=>{let b=n("q-tray");b.hidden=!h,h&&(E(30,()=>kt&&Rc()),b.innerHTML=h.map((L,S)=>`<button data-i="${S}" ${L.l?`aria-label="${L.l}"`:""} ${L.c?`class="${L.c}"`:""}>${L.h}</button>`).join(""),b.onclick=L=>{let S=L.target.closest("button");S&&Tt&&(Yt=0,mn=3,v(+S.dataset.i,S))})},Ps=h=>{h?.classList.remove("no"),h?.offsetWidth,h?.classList.add("no")},go=(h,v="-26 -24 52 48")=>`<svg viewBox="${v}" aria-hidden="true">${h}</svg>`,wc='stroke="#2a1520" stroke-width="2.500" stroke-linejoin="round" stroke-linecap="round"',kn=(h,v=W)=>(v.add(h),(Et||=[]).push(h),h),Ac=()=>{Ic=0,xt=[],Et?.forEach(h=>h.removeFromParent()),Et=null,Yi(null),he=null},ui=h=>{Tt=!1,mn=3,ap(h)},Wd=(h,v,b,L,S=1)=>{let U=h.position.clone();je(b,B=>{h.position.lerpVectors(U,v,B),h.position.y+=Math.sin(B*Math.PI)*S},L)};function xo(h,v,b){let L=kt=new xn;L.position.set(3.1,2.05,0),L.rotation.y=w;let S=Math.min(1,3.6/h);L.scale.setScalar(S);let U=I([gt(h+.5,v+.5,.3,.12,"#5b6068",0,0,-.32),gt(h+.1,v+.1,.1,.03,"#26303a",0,0,-.16),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(Q=>d(M(.09,.09,.1,10),"#e2b548",Q[0]*(h/2+.12),Q[1]*(v/2+.12),-.14,w)),gt(.5,.18,1.9/S,.05,"#5b6068",-h/4,-v/2+.1,-1.2/S),gt(.5,.18,1.9/S,.05,"#5b6068",h/4,-v/2+.1,-1.2/S)]);L.add(U);let B=I([gt(h+.5,v+.5,.14,.1,X[ds],(h+.5)/2,0,0),gt(.16,.5,.2,.04,"#e2b548",h+.15,0,.1),...[-1,1].map(Q=>gt(h-.3,.07,.05,.02,"#fff7e6",(h+.5)/2,Q*(v/2-.05),.08))]),K=new xn;return K.position.set(-(h+.5)/2,0,.06),K.add(B),L.add(K),W.add(L),L.w=h,L.h=v,Rc(),u("clunk"),Tt=!1,E(500,()=>{je(700,Q=>{K.rotation.y=-2.7*Q},()=>{K.visible=!1,Tt=!0,b(L)})}),L}let Rc=()=>{let h=kt.scale.x,v=ps()?150:Cn<481?104:128,b=n("q-tray").hidden?16:n("q-tray").offsetHeight+24,L=Math.tan(Jt.fov*Math.PI/360),S=(kt.h+.7)*h,U=(kt.w+.9)*h,B=Math.max(S/2/L*Cn/Math.max(80,Cn-v-b),U/2/(L*bi/Cn)),K=(v+Cn-b)/2-Cn/2;hn({x:3.1,y:W.position.y+2.05+(ps()?.25:1)*K/Cn*2*L*B,z:0,a:w,p:.015,d:B})},gu=()=>{kt?.removeFromParent(),kt=null},qd=()=>[[.9,-1.9],[.9,-1],[.9,.1],[.9,1.2],[.9,1.95]],Cc=(h,v=.2,b="#fff6c9")=>h==="star"?d(Ve(Ne(v*1.35),.16),b):h==="square"?gt(v*1.8,v*1.8,.2,.04,b,0,0,0):d(M(v*1.05,v*1.05,.2,22),b,0,0,0,w),Xd=h=>go(h==="star"?`<path d="M0 -22L6.500 -7L22 -6L10 4.500L14 20L0 11.500L-14 20L-10 4.500L-22 -6L-6.500 -7Z" fill="#fff6c9" ${wc}/>`:h==="square"?`<rect x="-16" y="-16" width="32" height="32" rx="3" fill="#fff6c9" ${wc}/>`:`<circle r="18" fill="#fff6c9" ${wc}/>`),fi={wheel:{n:"Wheel",s:"Tap the jack to lift the engine!",clue:"It goes bump, bump, bump!",i:'<circle r="17" fill="#33373d" stroke="#2a1520" stroke-width="2.500"/><circle r="11" fill="#f7e6c4"/><path d="M0 -14V14M-14 0H14" stroke="#33373d" stroke-width="4"/>',start(){let h=H>2&&Ie()<.5?-1:1,v=W.wheels.find(oe=>oe.position.x*h>0&&oe.position.z*(Ie()<.5?1:-1)>0)||W.wheels[1],b=v.position.z,L=v.position.clone(),S=h*(et+.24);v.rotation.z=.16,v.scale.set(1,.88,1.05),hn({x:h*.8,y:.9,z:b*.8,a:nr(h)+.25*h,p:.2,d:$n(5.4,4.4)});let U=I([gt(.9,.14,.7,.04,"#d3203a",0,.07,0),d(M(.16,.2,.35,12),"#d3203a",0,.26,0)]),B=I([d(M(.1,.1,.6,12),pu,0,.2,0),gt(.5,.1,.4,.03,"#33373d",0,.52,0)]),K=b>0?-.2:.2;U.position.set(h*.95,Se,K),B.position.set(h*.95,Se,K),x.add(U,B),Et=[U,B];let Q=0,q=[0,1,2].map(oe=>{let zt=I(mu());return zt.position.set(S-h*.02,L.y+Math.cos(oe*2.09)*.24,b+Math.sin(oe*2.09)*.24),kn(zt)}),ht=we(s(h*1.05,.3,K),null,()=>{Q++,u("ratchet");let oe=W.position.y;je(260,zt=>{W.position.y=oe+.16*zt,B.position.y=Se+W.position.y*.98}),Q>2&&(En(ht),vn("Take off the nuts!"),q.forEach(Ft))},{on:x,r:.42}),Ft=(oe,zt)=>{let Re=we(oe.position.clone(),s(h,0,0),()=>{En(Re),u("ratchet");let ke=oe.position.clone();je(420,Ce=>{oe.position.x=ke.x+h*Ce*.9,oe.rotation.x=Ce*14,oe.position.y=ke.y-Ce*Ce*.5},()=>{oe.visible=!1,q.every(Ce=>!Ce.visible)&&ce()})},{r:.13})},ce=()=>{Tt=!1,u("clunk");let oe=v.position.clone();je(900,zt=>{v.position.set(oe.x+h*zt*2.4,oe.y-W.position.y*Math.min(1,zt*2.5),oe.z+zt*1.2),v.rotation.x=zt*6},()=>{v.visible=!1,Tt=!0,vn("Which wheel is the right size?");let zt=new Oe(new Qe(.5,.04,8,30),new Ci({color:"#ffffff"}));zt.rotation.y=w,zt.position.copy(L),zt.position.x=S,kn(zt);let Re=Pe(H>2?[.68,.84,1,1.18]:[.6,1,1.4]);he=()=>de(Re.indexOf(1)),Yi(Re.map(ke=>({l:"Wheel",h:go(`<g transform="scale(${ke*.92})">${fi.wheel.i}</g>`,"-25 -25 50 50")})),(ke,Ce)=>{if(Re[ke]===1)return de(ke);Ps(Ce),rn(Re[ke]>1?"Too big! Try another one.":"Too small! Try another one.")})})},de=()=>{Yi(null),he=null,Tt=!1,v.visible=!0,v.rotation.set(0,0,0),v.scale.set(1,1,1);let oe=s(h*3,.5-W.position.y,b+.5);je(800,zt=>{v.position.lerpVectors(oe,L,zt),v.rotation.x=-zt*5},()=>{Et.at(-1).visible=!1,u("clunk"),Tt=!0,vn("Put the nuts back on!");let zt=0;q.forEach((Re,ke)=>{let Ce=s(S-h*.02,L.y+Math.cos(ke*2.09)*.24,b+Math.sin(ke*2.09)*.24),Qt=we(Ce,s(h,0,0),()=>{En(Qt),Re.visible=!0,Re.position.copy(Ce),u("ratchet"),je(350,ne=>{Re.rotation.x=-ne*10,Re.position.x=Ce.x+h*.5*(1-ne)},()=>{if(++zt>2){q.forEach(Kt=>{v.attach(Kt)});let ne=W.position.y;Tt=!1,je(500,Kt=>{W.position.y=ne*(1-Kt),B.position.y=Se+W.position.y*.98},()=>{q.forEach(Kt=>Kt.removeFromParent()),u("clunk"),ui("A new wheel!")})}})},{r:.13})})})}}},wash:{n:"Wash",s:"So muddy! Rub the mud away!",clue:"It is brown and sticky all over!",i:'<rect x="-19" y="-7" width="32" height="21" rx="6" fill="#ffd23f" stroke="#2a1520" stroke-width="2.500"/><circle cx="10" cy="-12" r="7" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/><circle cx="-4" cy="-14" r="5" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2"/>',start(){let h=H>1?[1,-1]:[1];hn({x:0,y:1.6,z:0,a:w-.35,p:.2,d:$n(6,4.6)});let v=0;for(let b of h)for(let L=0;L<(H>1?6:8);L++){let S=-1.8+L%4*1.12+Ie()*.4,U=[1.35,2.05,1.7,1.25,2.2,1.5,1.9,1.4][L]+Ie()*.15,B=bt(W,U,S,b);if(!B)continue;let K=I([d(D(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1),d(D(.17,8),"#93683f",.02*b,.12,.2,0,0,0,.4,1,1),d(D(.13,8),"#7a5230",0,-.24,-.24,0,0,0,.4,1,1)]);K.position.copy(B),K.rotation.x=Ie()*6,kn(K),v++;let Q=H>2?3:2,q=we(Hn(B),s(b,0,0),()=>{let ht=performance.now();ht-(q.last||0)<110||(q.last=ht,Q--,u("scrub"),Di(fs(B),["#d5f1ff","#ffffff"],5,2,.13,2),K.scale.multiplyScalar(.72),Q<1&&(K.visible=!1,En(q),--v?h.length>1&&!xt.some(Zn)&&!q.told&&vn("Turn the train round!"):ui("Sparkling clean!")))},{r:.36,rub:!0,ring:H<2})}he=()=>{let b=xt[0];hn({a:nr(b.n.x)-.3*b.n.x}),E(500,()=>{let L=xt[0];if(L)for(let S=0;S<4;S++)L.last=0,L.tap()})}}},oil:{n:"Oil",s:"The wheels squeak! Give each one some oil!",clue:"Squeak, squeak! What a noise!",i:'<path d="M-18 14V-3H4V14Z" fill="#e8433c" stroke="#2a1520" stroke-width="2.500"/><path d="M4 2L20 -14M-14 -3Q-7 -14 0 -3" fill="none" stroke="#2a1520" stroke-width="3.500" stroke-linecap="round"/><path d="M19 -6Q26 3 19 5Q12 3 19 -6Z" fill="#2a1520"/>',start(){hn({x:0,y:1.1,z:0,a:w-.3,p:.22,d:$n(6,4.4)});let h=4;W.wheels.forEach((v,b)=>{let L=Math.sign(v.position.x),S=s(L*(et+.24),v.position.y,v.position.z),U=I([d(D(.15,12),"#b5642c")]);U.position.copy(S),kn(U);let B=2,K=we(S,s(L,0,0),()=>{B--,u("drip");for(let Q=0;Q<4;Q++)er(fs(s(S.x+L*.1,S.y+.3+Q*.08,S.z)),s(0,-1.5,0),"#3a2a18",.06,.4,6);if(B<1){En(K);let Q=I([d(D(.15,12),"#ffd23f")]);Q.position.copy(S),U.visible=!1,kn(Q),v.squeak=0,--h?xt.some(Zn)||vn("Turn the train round!"):ui("No more squeaks!")}},{r:.3})}),he=()=>{let v=xt[0];hn({a:nr(v.n.x)-.3*v.n.x}),E(500,()=>{v.tap(),xt.includes(v)&&v.tap()})}}},leak:{n:"Leaks",s:"Steam is leaking! Tap the holes to patch them!",clue:"Hiss! Steam comes out of the sides!",i:'<path d="M-15 6Q-26 4 -22 -6Q-22 -15 -12 -14Q-6 -24 4 -17Q16 -20 16 -8Q16 0 8 2Z" fill="#d5f1ff" stroke="#5cb8ff" stroke-width="2.500"/><rect x="-6" y="-2" width="24" height="18" rx="3" fill="#aab3bb" stroke="#2a1520" stroke-width="2.500"/>',start(){hn({x:0,y:1.6,z:.1,a:w-.35,p:.2,d:$n(6,4.4)});let h=Pe([[2.05,-1.3,1],[1.5,.2,1],[1.9,1.2,1],[1.35,-.6,1],[1.9,-.9,-1],[1.6,.6,-1],[1.4,1.4,-1]].filter(b=>H>1||b[2]>0)).slice(0,H>1?5:3),v=h.length;$i=[],h.forEach(([b,L,S])=>{let U=bt(W,b,L,S)||s(S*.95,b,L),B={p:Hn(U),s:S};$i.push(B);let K=I([d(D(.13,10),"#141014",0,0,0,0,0,0,.3,1,1)]);K.position.copy(U),kn(K);let Q=we(Hn(U),s(S,0,0),()=>{En(Q),$i.splice($i.indexOf(B),1);let q=I([gt(.07,.46,.52,.03,pu,0,0,0),...[[-1,-1],[1,-1],[-1,1],[1,1]].map(Ft=>d(D(.045,8),"#5b6068",S*.045,Ft[0]*.16,Ft[1]*.19))]);q.position.copy(U),q.position.x+=S*.02,kn(q);let ht=q.position.x;je(220,Ft=>{q.position.x=ht+S*(1-Ft)*.8},()=>u("hammer")),--v?xt.some(Zn)||vn("Turn the train round!"):($i=[],ui("No more leaks!"))},{r:.32})}),he=()=>{let b=xt[0];hn({a:nr(b.n.x)-.3*b.n.x}),E(450,()=>b.tap())}}},bolts:{n:"Bolts",s:"Loose bolts! Tap them until they are tight!",clue:"Rattle, rattle! Something is loose!",i:'<path d="M16 0L8 14H-8L-16 0L-8 -14H8Z" fill="#c9d0d6" stroke="#2a1520" stroke-width="2.500"/><circle r="6.500" fill="#7f8890"/>',start(){hn({x:0,y:1,z:0,a:w-.25,p:.16,d:$n(6,4)});let h=H>1?[1,-1]:[1],v=[];for(let S of h)for(let[U,B]of qd()){let K=I(mu().map(q=>q.scale(1.25,1.25,1.25))),Q=bt(W,U-.12,B,S)||s(S*.9,U-.12,B);K.position.copy(Q),kn(K),v.push({m:K,p:Q,s:S,loose:!0})}let b=H>2?Pe(v).slice(0,5):v;for(let S of v)b.includes(S)||(S.loose=!1);let L=b.length;H>2&&vn("Some bolts wobble. Find them!"),ir=b,v.forEach(S=>{let U=S.p.x;S.loose&&(S.m.position.x=U+S.s*.17);let B=2,K=we(Hn(S.p),s(S.s,0,0),()=>{if(!S.loose){rn("That one is tight already!");return}B--,u("ratchet");let Q=S.m.position.x;je(240,q=>{S.m.rotation.x+=.35,S.m.position.x=Q-S.s*.085*q}),B<1&&(S.loose=!1,En(K),--L?ir.some(q=>q.loose&&Math.sign(q.s)===Math.sign(Math.sin(sn.a)))||vn("Turn the train round!"):(ir=[],ui("Nice and tight!")))},{r:.2,ring:S.loose})}),he=()=>{let S=b.find(B=>B.loose),U=xt.find(B=>B.at.distanceTo(S.p)<.01);hn({a:nr(S.s)-.25*S.s}),E(450,()=>{U.tap(),xt.includes(U)&&U.tap()})}}},dents:{n:"Dents",s:"Bang out the bumps with the hammer!",clue:"Bonk! It drove into a tree!",i:'<g transform="rotate(-40)"><rect x="-3" y="-8" width="6" height="28" rx="2" fill="#bd8856" stroke="#2a1520" stroke-width="2.500"/><rect x="-14" y="-18" width="28" height="13" rx="3" fill="#8d969e" stroke="#2a1520" stroke-width="2.500"/></g>',start(){hn({x:0,y:1.6,z:0,a:w-.3,p:.2,d:$n(6,4.4)});let h=[[1.9,-1.5,1],[1.7,.3,1],[1.6,1.3,1],[1.9,-1,-1],[1.6,.9,-1]].filter(b=>H>1||b[2]>0),v=h.length;h.forEach(([b,L,S])=>{let U=bt(W,b,L,S)||s(S*.95,b,L),B=new Oe(new Gi(.34,18,12),Mt({color:new Ee(X[ds]).multiplyScalar(.32),roughness:.5}));B.scale.set(.07,1,1.15),B.position.copy(U),kn(B);let K=3,Q=we(Hn(U),s(S,0,0),()=>{K--,u("hammer"),Di(fs(U),"#ffd23f",5,3,.07,6);let q=B.scale.y;je(130,ht=>{B.scale.y=q-.3*ht,B.scale.z=(q-.3*ht)*1.15}),K<1&&(En(Q),E(140,()=>B.visible=!1),--v?xt.some(Zn)||vn("Turn the train round!"):ui("Smooth again!"))},{r:.36})}),he=()=>{let b=xt[0];hn({a:nr(b.n.x)-.3*b.n.x}),E(450,()=>{for(let L=0;L<3&&xt.includes(b);L++)b.tap()})}}},lamp:{n:"Lamp",s:"The lamp is broken! Tap it to take it out!",clue:"It cannot see in the dark!",i:'<circle r="19" fill="#ffe27a" opacity=".6"/><circle r="12" fill="#fff6c9" stroke="#2a1520" stroke-width="2.500"/>',start(){let h=bt(W,1.02,0,1,!0),v=(h?h.z:2.2)+.1,b=ln(["round","star","square"]),L=I([gt(.7,.6,.24,.08,"#33373d",0,0,0)]),S=I([Cc(b,.2,"#5b6068"),gt(.05,.3,.22,.01,Zt,.03,.02,.01,0,0,.6)]);L.position.set(0,1.05,v),S.position.set(0,1.05,v+.12),kn(L),kn(S),hn({x:0,y:1.35,z:1.6,a:.35,p:.12,d:$n(3.6,3.4)});let U=3,B=we(s(0,1.05,v+.2),null,()=>{if(U--,u("ratchet"),je(200,()=>{S.rotation.z+=.09}),U<1){En(B),Tt=!1,u("clunk");let K=S.position.clone();je(700,Q=>{S.position.set(K.x+Q*2,K.y+Q-Q*Q*2.4,K.z+Q*1.2),S.rotation.z=Q*7},()=>{S.visible=!1,Tt=!0;let Q=I([Cc(b,.2,"#0c0a0c")]);Q.position.set(0,1.05,v+.035),kn(Q),vn("Which lamp fits the hole?");let q=Pe(["round","star","square"]);he=()=>ht();let ht=()=>{he=null,Yi(null),Tt=!1;let Ft=I([Cc(b,.2)],new An({color:"#fff6c9",emissive:"#ffd76a",emissiveIntensity:1.3}));Ft.position.set(1.4,2.2,v+1),kn(Ft),Wd(Ft,s(0,1.05,v+.12),600,()=>{u("clunk"),u("ding"),ui("Shine a light!")},.3)};Yi(q.map(Ft=>({l:Ft+" lamp",h:Xd(Ft)})),(Ft,ce)=>{q[Ft]===b?ht():(Ps(ce),rn("That one doesn’t fit. Try another!"))})})}},{r:.34})}},pipes:{n:"Pipes",s:"Turn the pipes so the steam gets across!",clue:"The whistle has no steam!",i:'<path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#2a1520" stroke-width="15"/><path d="M-22 -8H-2Q6 -8 6 0V20" fill="none" stroke="#e08a5a" stroke-width="10"/>',start(){let[h,v]=[[3,2],[4,3],[5,4]][H>2?2:H>1?1:0],b=[[1,0],[0,1],[-1,0],[0,-1]],L=(Q,q)=>Q>=0&&q>=0&&Q<h&&q<v?q*h+Q:-1,S=null,U=Ie()*v|0;for(let Q=0;Q<400&&!S;Q++){let q=[[0,U]],ht={[L(0,U)]:1};for(;q.length<30;){let[Ft,ce]=q.at(-1),de=b.map(([zt,Re])=>[Ft+zt,ce+Re]).filter(([zt,Re])=>L(zt,Re)>=0&&!ht[L(zt,Re)]);if(Ft===h-1&&q.length>=h+(H>1?2:1)&&Ie()<.6){S=q;break}if(!de.length)break;let oe=ln(de);q.push(oe),ht[L(...oe)]=1}}S||=[...Array(h)].map((Q,q)=>[q,U]);let B=S.map(([Q,q],ht)=>{let Ft=ht?S[ht-1]:[-1,q],ce=ht<S.length-1?S[ht+1]:[h,q];return[b.findIndex(de=>de[0]===Ft[0]-Q&&de[1]===Ft[1]-q),b.findIndex(de=>de[0]===ce[0]-Q&&de[1]===ce[1]-q)]}),K=[...Array(h*v)].map(()=>Ie()<.45?[0,2]:[0,1]);S.forEach(([Q,q],ht)=>{K[L(Q,q)]=B[ht]}),xo(h+1.3,v+.3,Q=>{let q=At=>At-(h-1)/2,ht=At=>At-(v-1)/2,Ft=new An({color:"#d98a5a",roughness:.35,metalness:.35}),ce=new An({color:"#7fd6ff",emissive:"#3aa0ff",emissiveIntensity:.7,roughness:.3}),de=S.at(-1)[1],oe=(At,jt)=>{let xe=nn=>s(b[nn][0]*.5,b[nn][1]*.5,0),We=new Hs(xe(At),s(0,0,0),xe(jt)),De=[new qs((At+2)%4===jt?new kr(xe(At),xe(jt)):We,14,.15,10),...[At,jt].map(nn=>{let yn=new Qe(.17,.05,8,16);return b[nn][0]?yn.rotateY(w):yn.rotateX(w),yn.translate(b[nn][0]*.43,b[nn][1]*.43,0),yn})];return new Oe(fo(De.map(nn=>{let yn=nn.index?nn.toNonIndexed():nn;for(let Mo in yn.attributes)["position","normal"].includes(Mo)||yn.deleteAttribute(Mo);return yn})),Ft)},zt=K.map((At,jt)=>{let xe=oe(...At),We=jt%h,De=jt/h|0,nn=I([gt(.94,.94,.08,.06,"#3b4854",0,0,-.1)]);return nn.position.set(q(We),ht(De),0),xe.position.set(q(We),ht(De),.1),Q.add(nn,xe),{m:xe,t:At,r:0,x:We,y:De}}),Re=I([d(M(.42,.42,.5,18),"#d3203a",-(h+1)/2+.12,ht(U),.1,w),gt(.5,.18,.18,.04,"#e2b548",-(h+1)/2+.42,ht(U),.1)]),ke=I([d(M(.16,.2,.6,14),"#ffc933",(h+1)/2-.08,ht(de)+.16,.1),d(D(.18,12),"#ffc933",(h+1)/2-.08,ht(de)+.5,.1),gt(.4,.18,.18,.04,"#e2b548",(h+1)/2-.36,ht(de),.1)]);Q.add(Re,ke);let Ce=At=>At.t.map(jt=>(jt+At.r)%4),Qt=()=>{let At=0,jt=U,xe=2,We=new Set;for(;;){let De=zt[L(At,jt)];if(!De||We.has(De))break;let nn=Ce(De);if(!nn.includes(xe))break;We.add(De);let yn=nn[0]===xe?nn[1]:nn[0];if(At+=b[yn][0],jt+=b[yn][1],xe=(yn+2)%4,At===h&&jt===de)return{wet:We,ok:!0};if(L(At,jt)<0)break}return{wet:We,ok:!1}},ne=()=>{let At=Qt();return zt.forEach(jt=>jt.m.material=At.wet.has(jt)?ce:Ft),mn=3,At.ok&&Tt&&(Tt=!1,u("air"),E(500,()=>{u("toot"),Di(ke.localToWorld(s((h+1)/2-.08,ht(de)+.6,.1)),"#ffffff",12,2.4,.2,-1),ui("Full steam!")})),At};for(let At of zt){let jt=At.t;At.r=0;do At.r=Ie()*4|0;while(S.some(([xe,We])=>xe===At.x&&We===At.y)&&Ce(At).every(xe=>jt.includes(xe)));At.m.rotation.z=At.r*w}let Kt=At=>{At.r=(At.r+1)%4;let jt=Math.round(At.m.rotation.z/w)*w;u("knock"),je(150,xe=>{At.m.rotation.z=jt+w*xe},ne)};zt.forEach(At=>{let jt=s(q(At.x),ht(At.y),.2);we(jt,null,()=>Kt(At),{on:Q,ring:!1})}),ne(),he=()=>{let At=S.map(([xe,We])=>zt[L(xe,We)]).find(xe=>{let We=Ce(xe);return!xe.t.every(De=>We.includes(De))});if(!At)return;let jt=()=>{let xe=Ce(At);At.t.every(We=>xe.includes(We))||(Kt(At),E(200,jt))};jt()}})}},cogs:{n:"Cogs",s:"Pick the cog that fits each gap!",clue:"The engine runs, but nothing turns!",i:'<g transform="translate(-7 4)scale(1.15)">@COG@</g><g transform="translate(13 -9)scale(.7)">@COG@</g>',start(){let h=H>2?6:H>1?5:3,v,b,L=H>2?[.3,.42,.56,.72]:[.32,.5,.72];for(let S=0;S<4e3;S++){if(v=[...Array(h)].map(()=>ln(L)),H<3&&v[0]===v[1]&&v[1]===v[2])continue;b=[[0,0]];let U=!0;for(let Q=1;Q<h&&U;Q++){U=!1;for(let q=0;q<14;q++){let ht=(Ie()-.5)*2.3,[Ft,ce]=b.at(-1),de=v[Q-1]+v[Q],oe=[Ft+Math.cos(ht)*de,ce+Math.sin(ht)*de];if(b.every((zt,Re)=>Re===Q-1||Math.hypot(zt[0]-oe[0],zt[1]-oe[1])>v[Re]+v[Q]+.16)){b.push(oe),U=!0;break}}}if(!U)continue;let B=b.flatMap((Q,q)=>[Q[0]-v[q],Q[0]+v[q]]),K=b.flatMap((Q,q)=>[Q[1]-v[q],Q[1]+v[q]]);if(Math.max(...K)-Math.min(...K)<2.6&&Math.max(...B)-Math.min(...B)<5.2){let Q=(Math.max(...B)+Math.min(...B))/2,q=(Math.max(...K)+Math.min(...K))/2;b=b.map(ht=>[ht[0]-Q,ht[1]-q]);break}}xo(5.6,3.1,S=>{let U=[],B=(Qt,ne)=>{let Kt=new xn,At=I([ve(v[Qt],.2,ne)]);Kt.add(At),Kt.position.set(b[Qt][0],b[Qt][1],.05),Kt.i=Qt;let jt=Qt?U[Qt-1]:null;return Kt.phase=0,S.add(Kt),Kt},K=b.map(Qt=>{let ne=I([d(M(.075,.075,.5,12),"#e6ebef",Qt[0],Qt[1],.05,w)]);return S.add(ne),ne});U[0]=B(0,"#5fc46a"),U[h-1]=B(h-1,"#e8433c");let Q=Qt=>(Qt%2?-1:1)*v[0]/v[Qt],q=v.map(Qt=>Math.round(Qt*17)),ht=[0];for(let Qt=1;Qt<h;Qt++){let ne=Math.atan2(b[Qt][1]-b[Qt-1][1],b[Qt][0]-b[Qt-1][0]),Kt=(ne-ht[Qt-1])*q[Qt-1]/(Math.PI*2);ht[Qt]=ne+Math.PI-(.5-Kt)*Math.PI*2/q[Qt]}U[0].rotation.z=ht[0],U[h-1].rotation.z=ht[h-1];let Ft=[...Array(h-2)].map((Qt,ne)=>ne+1),ce=Ft[0],de=Ft.map(Qt=>v[Qt]),oe=Pe([...new Set([...de,...L])]),zt=I([d(new Qe(.2,.05,8,22),"#ffd23f")]);S.add(zt);let Re=Qt=>{ce=Qt,zt.visible=Qt!==void 0,Qt!==void 0&&zt.position.set(b[Qt][0],b[Qt][1],.2),mn=3},ke=()=>{let Qt=Ft.find(ne=>!U[ne]);Re(Qt),Qt===void 0&&(Yi(null),Tt=!1,he=null,u("cogs"),Ls={S:U,ph:ht,ang:Q},E(1500,()=>ui("Round and round they go!")))},Ce=Qt=>{let ne=ce;if(ne===void 0)return;let Kt=B(ne,"#f2b632");Kt.rotation.z=ht[ne],U[ne]=Kt,Kt.position.z=1.6,Tt=!1,je(330,At=>{Kt.position.z=1.6-1.55*At},()=>{u("clunk"),Tt=!0,ke()})};Ft.forEach(Qt=>we(s(b[Qt][0],b[Qt][1],.2),null,()=>{U[Qt]||(Re(Qt),u("knock"))},{on:S,ring:!1,r:.3})),he=()=>Ce(v[ce]),Yi(oe.map(Qt=>({l:"Cog",h:go(`<g transform="scale(${(Qt/.72*2).toFixed(2)})">${t.cog||'<circle r="9" fill="#ffc21a"/>'}</g>`)})),(Qt,ne)=>{ce!==void 0&&(Math.abs(oe[Qt]-v[ce])<.001?Ce(oe[Qt]):(Ps(ne),rn(oe[Qt]>v[ce]?"Too big! Try another one.":"Too small! Try another one.")))}),Re(ce)})}},wires:{n:"Wires",s:"Plug each wire into its own color!",clue:"No lights and no bell!",i:'<path d="M-22 -10C0 -10 0 10 22 10M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#2a1520" stroke-width="8"/><path d="M-22 -10C0 -10 0 10 22 10" fill="none" stroke="#e8433c" stroke-width="4.500"/><path d="M-22 10C0 10 0 -10 22 -10" fill="none" stroke="#3aa0ff" stroke-width="4.500"/>',start(){let h=H>2||H>1?5:3,v=H>2,b=Pe(["#e8433c","#3aa0ff","#ffd23f","#5fc46a","#b57bea"]).slice(0,h),L=Pe([...Array(h)].map((U,B)=>B)),S=v?6:4.6;v&&vn("Follow each gray wire to find its color!"),xo(S,3.2,U=>{let B=Kt=>(Kt-(h-1)/2)*(2.9/h),K=-S/2+.35,Q=v?-.1:S/2-.4,q=S/2-.3,ht=Kt=>new An({color:Kt,roughness:.4}),Ft=-1,ce=h,de=[],oe=b.map((Kt,At)=>{let jt=I([d(M(.2,.2,.3,16),Kt,K,B(At),.05,w),d(M(.1,.1,.4,10),"#e6ebef",K,B(At),.12,w)]);return U.add(jt),jt}),zt=L.map((Kt,At)=>{let jt=I([d(M(.22,.22,.22,16),v?"#8b939b":b[Kt],Q,B(At),.02,w),d(M(.11,.11,.26,12),"#0c0a0c",Q,B(At),.03,w)]);return U.add(jt),jt});if(v){let Kt=Pe([...Array(h)].map((At,jt)=>jt));L.forEach((At,jt)=>{let xe=Kt[jt],We=(Ie()-.5)*2,De=new Br([s(Q+.2,B(jt),.02),s(Q+.7,B(jt),.03+jt*.05),s((Q+q)/2,(B(jt)+B(xe))/2+We*.5,.06+jt*.07),s(q-.65,B(xe),.03+jt*.05),s(q-.15,B(xe),.02)]);U.add(new Oe(new qs(De,40,.052,8),ht(["#d7dde2","#aeb7bf","#8c969f","#eef2f5","#c2cad1"][jt])),I([d(D(.2,14),b[At],q,B(xe),.06)]))})}let Re=I([d(new Qe(.3,.05,8,24),"#ffffff")]);Re.visible=!1,U.add(Re);let ke=Kt=>{Ft=Kt,Re.visible=Kt>=0,Kt>=0&&Re.position.set(K,B(Kt),.12),mn=3},Ce=(Kt,At)=>{de[Kt]=1;let jt=s(K,B(Kt),.25),xe=s(Q,B(At),.2),We=new zr(jt,s(jt.x+.8,jt.y-.1,.75),s(xe.x-.8,xe.y-.1,.75),xe),De=new Oe(new qs(We,26,.07,8),ht(b[Kt]));De.castShadow=!0,U.add(De),u("zap"),Di(U.localToWorld(xe.clone()),["#ffd23f","#ffffff"],7,2,.07,3),En(Qt[Kt]),En(ne[At]),ke(-1),--ce||ui("Lights on!")},Qt=b.map((Kt,At)=>we(s(K,B(At),.2),null,()=>{u("knock"),ke(At),Jd("Now where does it go?",1)},{on:U,r:.3})),ne=L.map((Kt,At)=>we(s(Q,B(At),.2),null,()=>{if(Ft<0){u("knock"),vn("First tap a wire on the left!");return}L[At]===Ft?Ce(Ft,At):rn("Not that one. Try again!")},{on:U,ring:!1,r:.3}));he=()=>{let Kt=b.findIndex((At,jt)=>!de[jt]);Kt>=0&&Ce(Kt,L.indexOf(Kt))}})}},gauge:{n:"Steam",s:"",clue:"It is huffing, but it has no puff!",i:'<circle r="19" fill="#fff" stroke="#2a1520" stroke-width="3"/><path d="M-13 6A14 14 0 0 1 13 6" fill="none" stroke="#5fc46a" stroke-width="5"/><path d="M0 5L9 -8" stroke="#d3203a" stroke-width="4" stroke-linecap="round"/>',start(){let h=H>2?20:H>1?12:8,v=H>2?Pe([[2,5,7],[3,4,7],[3,5,-2],[4,6,-1]])[0]:H>1?Pe([[1,3,5],[2,3,5],[1,4,6]])[0]:[1,2,3],b=H>2?4:H>1?3:0,L=0;for(let K=0;K<200;K++)if(b){let Q=0,q=!0;for(let ht=0;ht<b;ht++)Q+=ln(v),(Q<0||Q>h)&&(q=!1);if(q&&Q>3){L=Q;break}}else{L=5+(Ie()*4|0);break}L||=v[0]*b;let S=0,U=0;n("q-say").dataset.x="";let B=()=>b?`Make ${L} with ${b} turns!`:`Make the needle point to ${L}!`;xo(5,3.3,K=>{let Q=ne=>2.25-4.5*ne/h,q=document.createElement("canvas");q.width=q.height=512;let ht=q.getContext("2d");(()=>{ht.fillStyle="#fffbe9",ht.beginPath(),ht.arc(256,256,250,0,7),ht.fill(),ht.textAlign="center",ht.textBaseline="middle";for(let ne=0;ne<=h;ne++){let Kt=Q(ne)+Math.PI/2,At=Math.cos(Kt),jt=-Math.sin(Kt),xe=ne===L;xe&&(ht.fillStyle="#5fdc78",ht.beginPath(),ht.arc(256+At*182,256+jt*182,h>12?34:44,0,7),ht.fill()),ht.strokeStyle="#2a1520",ht.lineWidth=ne%5?5:9,ht.beginPath(),ht.moveTo(256+At*246,256+jt*246),ht.lineTo(256+At*226,256+jt*226),ht.stroke(),(xe||h<13||ne%5===0)&&(ht.fillStyle="#2a1520",ht.font=`800 ${xe?h>12?46:58:h>12?34:44}px "Baloo 2","Trebuchet MS",sans-serif`,ht.fillText(ne,256+At*182,256+jt*182+4))}})();let ce=new as(q);ce.colorSpace=Ln;let de=new Oe(new Da(1.35,48),Mt({map:ce,roughness:.4}));de.position.set(-.95,.1,.02);let oe=I([d(new Qe(1.4,.1,12,44),"#e2b548",-.95,.1,.02)]),zt=new xn;zt.add(I([gt(.09,1,.05,.02,"#d3203a",0,.42,0),d(M(.15,.15,.12,18),"#d3203a",0,0,0,w)])),zt.position.set(-.95,.1,.1),zt.rotation.z=Q(0),K.add(de,oe,zt);let Re=[...Array(b)].map((ne,Kt)=>{let At=new Oe(new Gi(.11,14,10),new An({color:"#ffd23f",emissive:"#ffb020",emissiveIntensity:1}));return At.position.set(-.95+(Kt-(b-1)/2)*.32,-.62,.12),K.add(At),At}),ke=ne=>{let Kt=zt.rotation.z;S=ne,je(420,At=>{zt.rotation.z=Kt+(Q(Math.max(0,Math.min(h,ne)))-Kt)*At},Qt)},Ce=()=>{u("air"),U=0,Re.forEach(Kt=>Kt.visible=!0);let ne=zt.rotation.z;S=0,Tt=!1,je(700,Kt=>{zt.rotation.z=ne+(Q(0)-ne)*Kt},()=>{Tt=!0})},Qt=()=>{if(Tt){if(S===L&&(!b||U===b)){u("toot"),ui("Just right!");return}(b?U>=b:S>L)&&(rn(S>L?"Too much steam! Let it out and try again.":"Not enough! Let it out and try again."),Ce())}};v.forEach((ne,Kt)=>{let At=(1-Kt)*1.02+.05,jt=new xn;jt.position.set(1.55,At,.12);let xe=I([d(new Qe(.33,.075,10,26),"#e8433c"),...[0,1,2].map(De=>gt(.6,.08,.08,.03,"#e8433c",0,0,0,0,0,De*Math.PI/3)),d(M(.1,.1,.2,12),"#ffd23f",0,0,.05,w)]);jt.add(xe);let We=new Oe(new vi(1,.52),new Ci({map:Pt((ne>0?"+":"−")+Math.abs(ne),"#2a1520","#fff"),transparent:!0}));We.position.set(.72,0,.14),jt.add(We),K.add(jt),we(s(1.75,At,.2),null,()=>{if(Ei.length)return;if(S+ne<0){rn("It is empty already!");return}U++,Re[b-U]&&(Re[b-U].visible=!1),u("valve");let De=xe.rotation.z;je(400,nn=>{xe.rotation.z=De-1.6*nn}),ke(S+ne)},{on:K,ring:!1,r:.4})}),vn(B()),he=()=>{let ne=(xe,We,De)=>{if(xe===L&&(!b||We===0))return De;if(We<1||De.length>8)return null;for(let nn of v){if(xe+nn<0||xe+nn>h)continue;let yn=ne(xe+nn,We-1,[...De,nn]);if(yn)return yn}return null},Kt=ne(S,b?b-U:8,[]);if(!Kt){Ce(),E(800,()=>he?.());return}let At=Kt[0];xt[v.indexOf(At)].tap()}})}},build:{n:"Build it",s:"Build the engine! What goes on first?",clue:"It is all in pieces!",i:'<rect x="-20" y="6" width="40" height="6" rx="2" fill="#33373d"/><rect x="-8" y="-8" width="26" height="13" rx="6" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><rect x="-20" y="-18" width="13" height="23" rx="2" fill="#d3203a" stroke="#2a1520" stroke-width="2.500"/><circle cx="-11" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/><circle cx="10" cy="14" r="6" fill="#f7e6c4" stroke="#2a1520" stroke-width="3"/>',start(){let h=X[ds],v=h===X[6]?"#d3203a":"#23262b",b=[["frame",[d(y(1.75,.42,4.5,.14),v,0,.75,0),gt(1.8,.32,.4,.1,h,0,.72,2.25),it(-2.35)],"the frame"],["wheels",W.wheels.flatMap(ce=>[d(M(.5,.5,.26,24),"#23262b",ce.position.x,.4,ce.position.z,0,0,w),d(M(.36,.36,.3,24),"#f7e6c4",ce.position.x,.4,ce.position.z,0,0,w),gt(.33,.65,.14,.02,"#23262b",ce.position.x,.4,ce.position.z),gt(.33,.14,.65,.02,"#23262b",ce.position.x,.4,ce.position.z)]),"the wheels"],["boiler",[d(M(.86,.86,2.7,32),h,0,1.72,.55,w),d(new Qe(.87,.07,8,30),"#e2b548",0,1.72,-.3),d(new Qe(.87,.07,8,30),"#e2b548",0,1.72,1.45)],"the boiler"],["cab",[gt(1.85,2,1.5,.14,h,0,1.9,-1.35),gt(1.89,.75,.8,.08,"#bfe9f7",0,2.25,-1.35)],"the cab"],["roof",[gt(2.2,.26,1.95,.12,"#23262b",0,3.02,-1.35)],"the roof"],["front",[d(M(.9,.9,.5,32),"#23262b",0,1.72,1.85,w),d(M(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,w),d(D(.13,10),Zt,.27,1.88,2.17),d(D(.13,10),Zt,-.27,1.88,2.17),d(new Qe(.27,.05,8,16,Math.PI),Zt,0,1.62,2.18,0,0,Math.PI)],"the front"],["chimney",[d(M(.36,.26,.95,22),"#23262b",0,2.85,1.55),d(new Qe(.36,.06,8,22),"#e2b548",0,3.3,1.55,w)],"the chimney"],["dome",[d(D(.4),"#e2b548",0,2.55,.5)],"the shiny dome"]],L={frame:[],wheels:["frame"],boiler:["frame","wheels"],cab:["frame","wheels"],roof:["cab"],front:["boiler"],chimney:["front"],dome:["boiler"]},S={};W.children.forEach(ce=>ce.visible=!1);let U=Pe(b);Ic=1;let B=w-.4,K=[Math.sin(B),Math.cos(B)];xu(),Et=[];let Q=I(b.flatMap(ce=>ce[1]),new An({color:"#ffffff",transparent:!0,opacity:.13,depthWrite:!1}));Q.castShadow=Q.receiveShadow=!1,H<3&&kn(Q);let q=[...Array(8)].map((ce,de)=>{let[oe,zt]=ps()?[de%3-1+(de>5?.5:0),2.9+(de/3|0)*2.1]:[(de-3.5)*.93,3.5],Re=oe*1.75;return s(K[0]*zt+K[1]*Re,0,K[1]*zt-K[0]*Re)}),ht=8,Ft={};U.forEach((ce,de)=>{let oe=I(ce[1]),zt=new xi().setFromObject(oe),Re=(zt.min.x+zt.max.x)/2,ke=(zt.min.z+zt.max.z)/2,Ce=new xn;oe.position.set(-Re,-zt.min.y,-ke),Ce.add(oe);let Qt=Math.max(zt.max.x-zt.min.x,zt.max.z-zt.min.z,zt.max.y-zt.min.y),ne=Math.min(1,1.4/Qt);Ce.scale.setScalar(ne),Ce.position.copy(q[de]),Ce.position.y=Se,Ce.rotation.y=.95,kn(Ce);let Kt=s(q[de].x,Se+(zt.max.y-zt.min.y)*ne/2,q[de].z),At=Ft[ce[0]]=we(Kt,null,()=>{let jt=L[ce[0]].find(De=>!S[De]);if(jt){let De=b.find(yn=>yn[0]===jt);rn(`First we need ${De[2]}!`);let nn=Ce.position.x;je(260,yn=>{Ce.position.x=nn+Math.sin(yn*18)*.1*(1-yn)});return}En(At),S[ce[0]]=1;let xe=Ce.position.clone(),We=s(Re,zt.min.y,ke);u("air"),je(750,De=>{Ce.position.lerpVectors(xe,We,De),Ce.position.y+=Math.sin(De*Math.PI)*2.2,Ce.scale.setScalar(ne+(1-ne)*De),Ce.rotation.y=.95*(1-De)},()=>{u("clunk"),Di(fs(s(Re,(zt.min.y+zt.max.y)/2,ke)),"#ffd23f",6,3,.09,5),--ht||(Tt=!1,W.children.forEach(De=>De.visible=!0),Et.forEach(De=>De.visible=!1),ui("You built an engine!"))}),u("knock")},{on:x,ring:!1,r:.6})}),he=()=>{let ce=b.find(de=>!S[de[0]]&&L[de[0]].every(oe=>S[oe]));ce&&Ft[ce[0]].tap()}}}},Ic=0,xu=()=>{let h=ps()?3:1.5;hn({x:Math.sin(w-.4)*h,y:.6,z:Math.cos(w-.4)*h,a:w-.4,p:ps()?.72:.5,d:ps()?17:Math.max(12.6,Math.min(16,14.2/(2*Math.tan(Jt.fov*Math.PI/360)*Jt.aspect)))})},$i=[],ir=[],Ls=null,sr=[[0,0,1,["wheel","wash"]],[2,1,1,["oil","bolts"]],[3,2,1,["leak","lamp"]],[8,4,1,["dents","pipes"]],[1,4,1,["cogs","wash","oil"]],[6,3,1,["wires","lamp","bolts"]],[5,3,1,["gauge","leak","wheel"]],[0,1,1,["build"]],[7,6,2,["pipes","wires","wash"]],[4,0,2,["cogs","dents","leak"]],[9,2,2,["gauge","bolts","wheel"]],[0,2,2,["build","pipes","oil"]],[2,0,2,["wheel","cogs","wires","leak"]],[3,1,2,["gauge","pipes","lamp","oil"]],[1,0,2,["wires","cogs","dents","wash"]],[6,4,2,["pipes","gauge","bolts","wheel"]],[8,2,3,["cogs","leak","pipes"]],[5,1,3,["wires","bolts","gauge"]],[7,0,3,["pipes","wheel","cogs","lamp"]],[0,3,3,["build","wires","gauge"]],[9,4,3,["cogs","bolts","pipes","leak"]],[4,1,3,["gauge","wires","dents","cogs"]],[1,3,3,["pipes","cogs","wires","gauge","wheel"]],[0,6,3,["build","cogs","pipes","wires","gauge"]]],Yd='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.star+"</svg>",Qr='<svg viewBox="-13 -13 26 26" aria-hidden="true">'+t.cog+"</svg>",$d=h=>fi[h].i.replaceAll("@COG@",t.cog),jr=h=>go($d(h),"-27 -25 54 50"),Fn="",ds=0,di=null,Ui=0,Zd="",Pc=0,ta=0,_u=0,Zi=(h,v)=>{let b=n("q-say");Zd=h,b.hidden=!h,b.textContent=h,b.className=v?"good":"",Pc=Fn==="dress"?2.6:0},vn=(h,v)=>{Zi(h,v),u("talk",h)},Jd=h=>Zi(h),rr=()=>{n("q-st").innerHTML=Yd+t.stars(),n("q-ge").innerHTML=Qr+t.gears(),n("q-st").setAttribute("aria-label",t.stars()+" stars"),n("q-ge").setAttribute("aria-label",t.gears()+" gears")},ps=()=>Cn>bi;function Kd(){let h=n("q-side"),v=Fn==="dress";if(i.classList.toggle("port",ps()),h.hidden=!v,n("q-spin").hidden=v?!1:!!kt||!Tt&&!W,!v){Rn={x:0,y:0,w:bi,h:Cn},Object.assign(n("q-spin").style,{left:"12px",right:"",top:"",bottom:"max(14px,env(safe-area-inset-bottom))"});return}if(ps()){let b=Math.round(Cn*.53);Object.assign(h.style,{left:0,top:Cn-b+"px",width:bi+"px",height:b+"px"}),Rn={x:0,y:0,w:bi,h:Cn-b}}else{let b=Math.round(Math.min(580,bi*.47));Object.assign(h.style,{left:bi-b+"px",top:0,width:b+"px",height:Cn+"px"}),Rn={x:0,y:0,w:bi-b,h:Cn}}Object.assign(n("q-spin").style,{left:Rn.w-76+"px",right:"",top:Rn.h-76+"px",bottom:""})}let Qd=()=>{Fn==="dress"?ar():kt?Rc():Ic?xu():on.d=$n(...tr)},Lc=h=>{h&&(h.removeFromParent(),h.traverse(v=>{v.isMesh&&v.geometry!==nt&&v.geometry.dispose(),v.material?.map&&(v.material.map.dispose(),v.material.dispose())}))},jd=()=>({...t.look(t.mine())}),vu=()=>t.ups().map(h=>h.v),tp={front:[0,1.5,4.6,.42,.12,4.6,4],load:[0,1.6,-.6,1.2,.35,5.4,4],car:[0,1.7,-3.9,1.2,.25,5.6,4.4],chimney:[0,2.7,4,.8,.12,5,4],top:[0,2.9,2.6,.95,.16,5.4,4.4],wheels:[0,1.1,1.6,1.25,.08,7,4],lights:[0,1.6,-2.3,1.25,.15,7,4.4],side:[0,1.5,-2.3,w-.15,.1,7,4]};function ar(h){let v=t.parts()[Ui]?.id,L=tp[v]||[0,1.7,1.5,.68,.2,11.4,5];hn({x:L[0],y:L[1],z:L[2],...h===void 0?{}:{a:L[3]},p:L[4],d:$n(L[5],L[6])})}function ea(h){Lc(di),ds=t.mine(),di=Ut(jd(),ds,vu()),x.add(di),mn=4,h&&!o&&je(260,v=>{di.position.y=Math.sin(v*Math.PI)*.35})}function na(h){let v=t.parts(),b=t.mine();Ui>=v.length&&(Ui=0);let L=i.contains(document.activeElement)&&document.activeElement.closest("#q-cols,#q-tabs,#q-tiles"),S=L&&[...L.children].indexOf(document.activeElement),U=n("q-tiles").scrollTop;n("q-cols").innerHTML=t.cols.map(([K,Q,q],ht)=>`<button data-i="${ht}" aria-pressed="${ht===b}" aria-label="Train ${K}" style="background:${Q};color:${q}">${K}</button>`).join(""),n("q-tabs").innerHTML=v.map((K,Q)=>`<button data-i="${Q}" aria-pressed="${Q===Ui}">${K.name}</button>`).join("");let B=t.look(b)[v[Ui].id];n("q-tiles").classList.toggle("kinds",v[Ui].id==="kind"),n("q-tiles").innerHTML=v[Ui].opts().map((K,Q)=>`<button data-i="${Q}" aria-pressed="${Q===B}" ${K.lock?`aria-disabled="true" aria-label="${K.n}. ${K.say}"`:""}>${K.pic}<span>${K.lock||K.n}</span></button>`).join(""),document.activeElement!==n("q-nm")&&(n("q-nm").value=t.look(b).name),n("q-tiles").scrollTop=h?U:0,L&&S>=0&&L.children[S]?.focus({preventScroll:!0}),rr()}function Nc(h){Uc(),Fn="dress",n("q-modes").hidden=!1,n("q-steps").hidden=!0;for(let v of["q-list","q-ups","q-done","q-help","q-tray"])n(v).hidden=!0;if(n("q-md").setAttribute("aria-pressed",!0),n("q-mm").setAttribute("aria-pressed",!1),Zi(""),h){let v=t.parts().findIndex(b=>b.id===h);v>=0&&(Ui=v)}na(),ea(),Xi(),ar(1)}let ia=(h,v)=>n(h).addEventListener("click",b=>{let L=b.target.closest("button");L&&(Yt=0,v(+L.dataset.i,L,b))});ia("q-cols",h=>{u("pick",h),u("knock"),u("toot"),na(),ea(1),ar(1)}),ia("q-tabs",h=>{Ui=h,u("knock"),na(),ar(1)}),ia("q-tiles",(h,v)=>{let b=t.parts()[Ui],L=b.opts()[h];if(L.lock){Ps(v),u("no"),vn(L.say);return}if(u("set",b.id,h),na(1),ea(1),ar(),b.id==="horn"?u("toot"):b.id==="kind"?(u("toot"),E(900,()=>u("talk",L.n+"!"))):u("good2"),b.id==="steam"||b.id==="horn")for(let S=0;S<7;S++)E(S*130,()=>Ji(1))}),n("q-nm").addEventListener("input",()=>u("name",n("q-nm").value)),n("q-nm").addEventListener("keydown",h=>{h.key==="Enter"&&n("q-nm").blur()}),n("q-nm").addEventListener("change",()=>{ea(1);let h=t.look(t.mine()).name;h&&u("talk",`Hello, ${h}!`)}),n("q-lk").addEventListener("click",()=>{u("lucky"),na(1),ea(1),u("toot"),Di(s(0,3.4,2),Wt,14,5,.14,7),ar(1)}),n("q-go").addEventListener("click",()=>{u("knock"),yo("drive")}),n("q-md").addEventListener("click",()=>{Fn!=="dress"&&(u("knock"),Nc())}),n("q-mm").addEventListener("click",()=>{Fn!=="list"&&(u("knock"),Ns())}),n("q-home").addEventListener("click",()=>{u("knock"),yo("home")}),n("q-back").addEventListener("click",()=>{u("knock"),Fn==="job"?Ns():n("q-ups").hidden?yo("done"):Ns()}),n("q-spin").addEventListener("click",()=>{Yt=0,u("knock"),on.a=sn.a+Math.PI,mn=3});let _o=[],yu={};function Ji(h){let v=Fn==="dress"?di?.eng:W,b=Fn==="dress"?t.look(t.mine()):{kind:Dc,steam:0};if(!v||o)return;let L=Bt[b.kind];if(!L&&!h||(b.kind>3&&b.kind<8||b.kind===11||b.kind>14)&&!b.steam)return;let S=b.steam*6+(a()*6|0),U=yu[S];U||(U=yu[S]=new Ur({map:ft(t.puff(b.steam,S%6),"-15 -15 30 30"),transparent:!0,depthWrite:!1,toneMapped:!1}));let B=_o.find(K=>K.t<=0);if(!B){if(_o.length>26)return;B={o:new Aa(U)},_o.push(B),x.add(B.o)}B.o.material=U,B.o.position.set(0,Ht[b.kind][3]?Math.max(3.4,Ht[b.kind][3]+.1):3.4,L||1).applyMatrix4(v.matrixWorld),b.kind===1&&(B.o.position.y+=.4),B.vx=(a()-.5)*.5,B.t=B.L=1.7,B.o.visible=!0}let ep=h=>{let v=0;for(let b of _o)if(b.t>0){v++,b.t-=h,b.o.position.y+=h*1.5,b.o.position.z-=h*.9,b.o.position.x+=b.vx*h;let L=1-b.t/b.L;b.o.scale.setScalar((.5+L*1.3)*(b.t<.5?b.t*2:1)),b.t<=0&&(b.o.visible=!1)}return v},ii=null,Dc=0,Jn=0,or=[],Mu=0,Su=()=>{let h=t.mech();return sr.reduce((v,b,L)=>v+(h[L]?1:0),0)},bu=()=>Su()+3;function Uc(){Ac(),gu(),$i=[],ir=[],Ls=null,Ei.length=0,Tt=!1,_u=0,Lc(W),W=null,Lc(di),di=null,Mu=0;for(let h of $e)h.position.y=-2.1;for(let h of vo)h.visible=!1}let np=h=>"<i>"+[1,2,3].map(v=>`<svg viewBox="-13 -13 26 26" ${v<=h?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")+"</i>";function Ns(){Uc(),Fn="list",n("q-modes").hidden=!1;for(let S of["q-steps","q-ups","q-done","q-help","q-tray","q-spin"])n(S).hidden=!0;n("q-md").setAttribute("aria-pressed",!1),n("q-mm").setAttribute("aria-pressed",!0),Zi("");let h=t.mech(),v=bu(),b=sr.findIndex((S,U)=>!h[U]),L=[["Easy jobs",0,8],["Tricky jobs",8,16],["Expert jobs",16,24]];n("q-list").innerHTML=`<div id="q-go2"><button id="q-surp">${jr("wheel")}<span>Surprise job!</span></button><button id="q-up">${Qr}<span>Upgrades</span></button></div>`+L.map(([S,U,B])=>`<h2>${S}</h2><div class="qrows">${sr.slice(U,B).map((K,Q)=>{let q=U+Q,ht=q>=v&&!h[q];return`<button data-i="${q}" class="${q===b?"next":""}" ${ht?'aria-disabled="true"':""} aria-label="Job ${q+1}${ht?", not open yet":`, ${h[q]||0} of 3 stars`}"><span>${q+1}</span><em>${K[3].slice(0,4).map(Ft=>jr(Ft)).join("")}</em>${np(h[q]||0)}</button>`}).join("")}</div>`).join(""),n("q-list").hidden=!1,n("q-list").scrollTop=0,b>5&&n("q-list").querySelector(".next")?.scrollIntoView({block:"center"}),rr(),Xi()}ia("q-list",(h,v)=>{if(v.id==="q-surp"){u("knock"),sa(-1);return}if(v.id==="q-up"){u("knock"),Fc();return}if(v.hasAttribute("aria-disabled")){Ps(v),u("no"),vn("Do the yellow one first!");return}u("knock"),sa(h)});function Fc(){let h=t.ups(),v=t.gears(),b=t.mine();n("q-ups").innerHTML=`<h2>Upgrades for train ${t.cols[b][0]}</h2><div id="q-uc">${t.cols.map(([L,S,U],B)=>`<button data-c="${B}" aria-pressed="${B===b}" aria-label="Train ${L}" style="background:${S};color:${U}">${L}</button>`).join("")}</div><div class="qups">${h.map((L,S)=>`<button data-i="${S}" ${L.v>2||v<L.price?'aria-disabled="true"':""}><svg viewBox="-27 -24 54 48" aria-hidden="true">${L.pic}</svg><span>${L.n}</span><small>${L.d}</small><em aria-label="Level ${L.v} of 3">${[0,1,2].map(U=>`<u ${U<L.v?'class="on"':""}></u>`).join("")}</em><strong>${L.v>2?"All done!":Qr+L.price}</strong></button>`).join("")}</div>`,n("q-ups").hidden=!1,n("q-list").hidden=!0,rr()}ia("q-ups",(h,v)=>{if(v.dataset.c!==void 0){u("pick",+v.dataset.c),u("knock"),Fc();return}let b=t.ups()[h];if(b.v>2){u("good2");return}if(!t.buy(h)){Ps(v),u("no"),vn("Fix more things to win gears!"),E(2600,()=>Zi(""));return}u("hooray"),vn(`${b.n}! ${b.d}`,1),E(2600,()=>Zi("")),Fc()});let vo=[-1.35,-.75,.75,1.35].map(h=>{let v=I([d(M(.2,.2,2.3,18),"#5b6068",0,0,0,0,0,w),d(M(.21,.21,.18,18),"#ffd23f",-.95,0,0,0,0,w),d(M(.21,.21,.18,18),"#ffd23f",.95,0,0,0,0,w)]);return v.position.set(0,-.24,h*1.35),v.visible=!1,x.add(v),v});function sa(h){Uc(),Fn="job",n("q-list").hidden=!0,n("q-done").hidden=!0,n("q-modes").hidden=!0;let v=Math.min(3,1+(Su()/8|0));ii=h<0?[ln([0,1,2,3,4,5,6,7,8,9]),Ie()*7|0,v,Pe(Object.keys(fi).filter(S=>S!=="build")).slice(0,3)]:Array.isArray(h)?h:sr[h],ii.i=Array.isArray(h)?-2:h,[Dc,ds,H]=ii,Jn=0,be=Fe=0,or=[],m=null;let b={kind:Dc,trim:Ie()*7|0,wheels:ln([0,0,1,2,3]),front:0,chimney:0,top:0,name:""};W=Lt(b,ds,[0,0,0],!0),x.add(W),W.position.z=-26,Oc(),Zi(""),rr(),Xi(),hn({x:0,y:1.6,z:0,a:.75,p:.22,d:$n(8,6)}),sn.d=on.d+2,mn=9;let L=$e[0];u("air"),je(700,S=>{L.position.y=-2.1+S*8},()=>{u("roll");let S=0;je(2400,U=>{let B=-26*(1-U);Mu=(B-W.position.z)*60/.5*.3,W.wheels.forEach(K=>K.rotation.x+=(B-W.position.z)/.5),W.position.z=B,U>S*.2&&(S++,Ji())},()=>{u("clunk"),je(500,U=>{L.position.y=-2.1+(1-U)*8}),Jn=-1,Tu()})})}let Eu=h=>ii.i===-2?!1:ii.i<0?H>1&&h%2===0:ii.i>=16||ii.i>=12&&h<2;function Oc(){let h=n("q-steps");h.hidden=!1,h.innerHTML=ii[3].map((v,b)=>`<span class="${b<Jn||or[b]?"ok":b===Jn?"now":""}">${Eu(b)&&b>=Jn&&!or[b]?'<b class="hid">?</b>':jr(v)}</span>`).join(""),h.setAttribute("aria-label",`Job ${Math.max(1,Jn+1)} of ${ii[3].length}`)}function Tu(){if(Jn++,Ac(),gu(),Ls=null,Yt=0,Jn>=ii[3].length){lp();return}Oc();let h=ii[3][Jn];Eu(Jn)&&!or[Jn]?ip(h):wu(h)}function ip(h){hn({x:0,y:1.6,z:0,a:.9,p:.2,d:$n(7.4,5.6)}),n("q-help").hidden=!1,Tt=!0,rp(h),vn(fi[h].clue);let v=Pe([h,...Pe(Object.keys(fi).filter(L=>L!==h&&L!=="build"&&!(sp[h]||[]).includes(L))).slice(0,H>2?3:2)]),b=()=>{or[Jn]=0,n("q-tray").hidden=!0,u("good2"),Tt=!1;let L=n("q-steps").children[Jn];L.innerHTML=jr(h),E(500,()=>{Ac(),wu(h)})};he=b,Yi(v.map(L=>({l:fi[L].n,h:jr(L)+`<span>${fi[L].n}</span>`})),(L,S)=>{v[L]===h?(S.classList.add("on"),b()):(Ps(S),S.classList.add("used"),rn("Hmm, not that one. "+fi[h].clue))})}let sp={leak:["pipes","gauge"],pipes:["leak","gauge"],gauge:["pipes","leak"],wires:["lamp"],lamp:["wires"],cogs:["wheel","oil"],bolts:["wheel"]};function rp(h){if(h==="wash")for(let[v,b]of[[1.5,-1.2],[2,.2],[1.6,1]]){let L=bt(W,v,b,1);if(L){let S=I([d(D(.3,10),"#7a5230",0,0,0,0,0,0,.28,1,1.1)]);S.position.copy(L),kn(S)}}if(h==="leak"&&($i=[[1.9,-.9],[1.5,.6]].map(([v,b])=>({p:Hn(bt(W,v,b,1)||s(.95,v,b)),s:1}))),h==="oil"&&u("squeak"),h==="wheel"){let v=W.wheels.find(L=>L.position.x>0);v.rotation.z=.16,Et=Et||[];let b=v;he=null,Et.push({removeFromParent(){b.rotation.z=0}})}if(h==="dents"){let v=bt(W,1.7,.4,1);if(v){let b=new Oe(new Gi(.34,18,12),Mt({color:new Ee(X[ds]).multiplyScalar(.32)}));b.scale.set(.07,1,1.15),b.position.copy(v),kn(b)}}if(h==="gauge"||h==="pipes")for(let v=0;v<4;v++)E(v*350,()=>Ji())}function wu(h){n("q-help").hidden=!1,Tt=!0,Yt=0,fi[h].s&&vn(fi[h].s),fi[h].start(),n("q-spin").hidden=!!kt||h==="build",mn=4}function ap(h){n("q-help").hidden=!0,Yi(null),or[Jn]=1,vn(h,1),u("good"),u("prize",1),rr(),Oc(),op();let v=kt?kt.localToWorld(s(0,0,.6)):s(0,2.6,1.4);Di(v,["#ffd23f","#5fdc78","#5cb8ff"],12,4,.12,6),E(1700,Tu)}let op=()=>{let h=document.createElement("div");h.className="qpop",h.innerHTML="+1"+Qr,i.append(h),setTimeout(()=>h.remove(),1500)};function lp(){Tt=!1,n("q-help").hidden=n("q-spin").hidden=!0,hn({x:0,y:1.5,z:0,a:.95,p:.16,d:$n(8,5.6)}),vn("All fixed! Let’s test it!",1),vo.forEach(v=>v.visible=!0),u("roll");let h=0;je(2600,v=>{W.wheels.forEach(b=>b.rotation.x+=.05+v*.22),vo.forEach(b=>b.rotation.x-=.1+v*.4),W.position.y=o?0:Math.sin(v*90)*.018,v*9>h&&(h++,Ji(1),h%2&&u("chuff",h))},()=>{W.position.y=0,u("toot");let v=$e[1];vo.forEach(b=>b.visible=!1),je(600,b=>{v.position.y=-2.1+b*8}),je(2300,b=>{let L=b*b*30;W.wheels.forEach(S=>S.rotation.x+=(L-W.position.z)/.5),W.position.z=L,Math.random()<.12&&Ji()},()=>{v.position.y=-2.1,cp()})})}function cp(){let h=be+Fe,v=h<=(H>2?2:1)?3:h<=(H>2?5:4)?2:1,b=ii.i,L=b<0?0:t.mech()[b]||0;b>=0&&u("win",b,v),rr();let S=b<0?-1:sr.findIndex((B,K)=>K>b&&!t.mech()[K]),U=S>=0&&S<bu();Zi(""),W.visible=!1,n("q-done").innerHTML=`<div role="dialog" aria-label="All fixed"><h2>${v>2?"What a great mechanic!":"All fixed!"}</h2><div id="q-ds" aria-label="${v} of 3 stars">${[1,2,3].map(B=>`<svg viewBox="-13 -13 26 26" ${B<=v?'class="y"':""}><path d="${t.starD}"/></svg>`).join("")}</div><div id="q-dg">+${ii[3].length}${Qr}</div><button id="q-dn">${U||b<0?"Next job":"More jobs"}</button><button id="q-dl">All the jobs</button></div>`,n("q-done").hidden=!1,u("hooray"),u("talk",v>2?"What a great mechanic!":"All fixed!"),n("q-dn").focus({preventScroll:!0}),n("q-dn").onclick=()=>{u("knock"),b<0?sa(-1):U?sa(S):Ns()},n("q-dl").onclick=()=>{u("knock"),Ns()}}n("q-help").addEventListener("click",()=>{!Tt||_u||(u("knock"),Fe++,Yt=0,mn=3,he?he():xt[0]?.tap(xt[0]))});{let h=n("q-c"),v=null,b=S=>{let U=i.getBoundingClientRect();return[S.clientX-U.left,S.clientY-U.top]};h.addEventListener("pointerdown",S=>{if(v)return;let[U,B]=b(S);try{h.setPointerCapture(S.pointerId)}catch{}v={id:S.pointerId,x:U,y:B,sx:U,sy:B},v.rub=xt.some(K=>K.rub)&&cn(U,B,!0),S.preventDefault()}),h.addEventListener("pointermove",S=>{if(!v||S.pointerId!==v.id)return;let[U,B]=b(S);if(v.rub){cn(U,B,!0);return}if(!(!v.go&&Math.hypot(U-v.sx,B-v.sy)<12)){if(v.go=1,kt||Fn==="list"){v.x=U,v.y=B;return}on.a-=(U-v.x)*.0085,sn.a=on.a,on.p=Math.max(.02,Math.min(.75,on.p+(B-v.y)*.004)),sn.p=on.p,v.x=U,v.y=B,Yt=0,mn=3}});let L=S=>{if(!v||S.pointerId!==v.id)return;let U=v;v=null,!(U.rub||U.go||S.type==="pointercancel")&&(Fn==="job"?cn(U.sx,U.sy):Fn==="dress"&&(u("toot"),Ji(1),E(150,()=>Ji(1)),E(300,()=>Ji(1)),o||je(260,B=>{di&&(di.position.y=Math.sin(B*Math.PI)*.3)})))};h.addEventListener("pointerup",L),h.addEventListener("pointercancel",L)}let Au=h=>{h.key==="Escape"?(h.stopPropagation(),n("q-back").click()):(h.target===document.body||h.target===i||h.target.tagName==="BUTTON")&&(h.key==="ArrowLeft"&&(on.a+=.4,mn=3),h.key==="ArrowRight"&&(on.a-=.4,mn=3))};i.addEventListener("keydown",Au);let Ru=0,Bc=0,Cu=0;function Iu(h){Bc=requestAnimationFrame(Iu);let v=Math.min(.05,(h-Ru)/1e3||0);Ru=h,!document.hidden&&Pu(v)}function Pu(h){ta+=h,Yt+=h;let v=z(h);if(v+=Tc(h)+ep(h),f)return;if(Pc>0&&(Pc-=h)<=0&&Zi(""),$i.length&&W&&!o&&(v++,(Cu-=h)<0)){Cu=.05;for(let L of $i)er(fs(L.p),s(L.s*(2+a()),.6+a()*.7,(a()-.5)*.8),"#ffffff",.12,.6,-1,3)}if(ir.length&&!o&&(v++,ir.forEach(L=>{L.loose&&(L.m.rotation.z=Math.sin(ta*22+L.p.z)*.12)})),Ls){v++;let L=o?0:ta*1.6;Ls.S.forEach((S,U)=>{S.rotation.z=Ls.ph[U]+L*Ls.ang(U)})}if(Fn==="dress"&&di&&!di.parked){for(let L of di.children)ze(L,ta,0,14);!o&&(t.look(t.mine()).kind>9||vu().some(L=>L))&&v++}if(Fn==="dress"&&(Lu-=h)<0&&(Lu=.75,Ji()),Fn==="list")return;let b=js(h);ni(ta),Tt&&(Tn()||kt)&&v++,(v||b>.004)&&(mn=Math.max(mn,2)),mn>0&&(mn--,e.t.fast||p.render(x,Jt))}let Lu=1,Nu=new ResizeObserver(()=>{f||Xi()}),yo=h=>{window.RayGarage.close(),t[h]()};function hp(){f||(f=!0,cancelAnimationFrame(Bc),Nu.disconnect(),i.removeEventListener("keydown",Au),x.traverse(h=>{h.geometry?.dispose?.();for(let v of[].concat(h.material||[]))v.map?.dispose?.(),v.dispose?.()}),p.dispose(),p.forceContextLoss(),i.innerHTML="",i.classList.remove("garage"))}return t.start==="mech"?Ns():Nc(t.part),js(9),Object.assign(sn,on),Nu.observe(i),Bc=requestAnimationFrame(Iu),n("q-c").addEventListener("webglcontextlost",h=>{h.preventDefault(),f||yo("done")}),e.close=hp,e.t={fast:!1,get mode(){return Fn},get live(){return Tt},get aims(){return xt},get board(){return kt},get help(){return he},screen:Xe,seen:Zn,tick:Pu,startOrder:sa,list:Ns,dress:Nc,ORDERS:sr,JOBSG:fi,get step(){return Jn},get missed(){return be},get E(){return W},CN:sn,CT:on,gl:p,scene:x,render:()=>p.render(x,Jt),get moves(){return Ei.length}},e}var Qs=null;window.RayGarage={open(i,t){this.close();try{Qs=m1(i,t)}catch(e){console.error("garage",e),Qs=null}return Qs||(i.innerHTML=""),!!Qs},close(){Qs?.close?.(),Qs=null},get now(){return Qs}};})();
