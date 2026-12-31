(()=>{var ru=0,Tc=1,au=2;var fs=1,ou=2,Js=3,Qi=0,an=1,fn=2,ps=0,$s=1,wc=2,Ac=3,Rc=4,lu=5;var ms=100,cu=101,hu=102,uu=103,du=104,fu=200,pu=201,mu=202,gu=203,Cc=204,Ic=205,_u=206,xu=207,vu=208,yu=209,Mu=210,Su=211,bu=212,Eu=213,Tu=214,ja=0,to=1,eo=2,zs=3,no=4,io=5,so=6,ro=7,Uo=0,wu=1,Au=2,vi=0,Pc=1,Lc=2,Dc=3,ia=4,Nc=5,Uc=6,Fc=7;var Oc=300,gs=301,Ks=302,Qs=303,Fo=304,ls=1e3,fi=1001,ao=1002,hn=1003,Ru=1004;var sa=1005;var Rn=1006,Oo=1007;var Di=1008;var In=1009,Bc=1010,zc=1011,js=1012,Bo=1013,si=1014,Jn=1015,ri=1016,zo=1017,ko=1018,_s=1020,kc=35902,Gc=35899,Hc=1021,Vc=1022,ai=1023,Ri=1026,Ni=1027,Go=1028,Ho=1029,ji=1030,Vo=1031;var Wo=1033,ra=33776,aa=33777,oa=33778,la=33779,Xo=35840,qo=35841,Yo=35842,Zo=35843,Jo=36196,$o=37492,Ko=37496,Qo=37488,jo=37489,ca=37490,tl=37491,el=37808,nl=37809,il=37810,sl=37811,rl=37812,al=37813,ol=37814,ll=37815,cl=37816,hl=37817,ul=37818,dl=37819,fl=37820,pl=37821,ml=36492,gl=36494,_l=36495,xl=36283,vl=36284,ha=36285,yl=36286;var wr=2300,oo=2301,Ka=2302,fc=2303,pc=2400,mc=2401,gc=2402;var Cu=3200;var ua=0,Iu=1,Ui="",wn="srgb",Ar="srgb-linear",Rr="linear",Ve="srgb";var Qa=7680;var Pu=519,Lu=512,Du=513,Nu=514,Wc=515,Uu=516,Fu=517,Xc=518,qc=519,Ou=35044;var Yc="300 es",qn=2e3,ks=2001;function kd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Gd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bu(){let i=Cr("canvas");return i.style.display="block",i}var Rh={},Gs=null;function Zc(...i){let t="THREE."+i.shift();Gs?Gs("log",t,...i):console.log(t,...i)}function zu(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ue(...i){i=zu(i);let t="THREE."+i.shift();if(Gs)Gs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ge(...i){i=zu(i);let t="THREE."+i.shift();if(Gs)Gs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function br(...i){let t=i.join(" ");t in Rh||(Rh[t]=!0,ue(...i))}function ku(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Gu={[ja]:ja,[eo]:so,[no]:no,[zs]:io,[to]:to,[so]:eo,[ro]:ro,[io]:zs},pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,lo=180/Math.PI;function tr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function Le(i,t,e){return Math.max(t,Math.min(e,i))}function Hd(i,t){return(i%t+t)%t}function Vl(i,t,e){return(1-e)*i+e*t}function Hu(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Jc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,t){if(t.constructor===Float32Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Wd(i,t){if(t.constructor===Float32Array)return i;let e=Jc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],d=r[a+0],u=r[a+1],g=r[a+2],S=r[a+3];if(f!==S||l!==d||c!==u||h!==g){let m=l*d+c*u+h*g+f*S;m<0&&(d=-d,u=-u,g=-g,S=-S,m=-m);let p=1-o;if(m<.9995){let E=Math.acos(m),L=Math.sin(E);p=Math.sin(p*E)/L,o=Math.sin(o*E)/L,l=l*p+d*o,c=c*p+u*o,h=h*p+g*o,f=f*p+S*o}else{l=l*p+d*o,c=c*p+u*o,h=h*p+g*o,f=f*p+S*o;let E=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=E,c*=E,h*=E,f*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],d=r[a+1],u=r[a+2],g=r[a+3];return t[e]=o*g+h*f+l*u-c*d,t[e+1]=l*g+h*d+c*f-o*u,t[e+2]=c*g+h*u+o*d-l*f,t[e+3]=h*g-o*f-l*d-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),d=l(n/2),u=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"YXZ":this._x=d*h*f+c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"ZXY":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f-d*u*g;break;case"ZYX":this._x=d*h*f-c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f+d*u*g;break;case"YZX":this._x=d*h*f+c*u*g,this._y=c*u*f+d*h*g,this._z=c*h*g-d*u*f,this._w=c*h*f-d*u*g;break;case"XZY":this._x=d*h*f-c*u*g,this._y=c*u*f-d*h*g,this._z=c*h*g+d*u*f,this._w=c*h*f+d*u*g;break;default:ue("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],d=n+o+f;if(d>0){let u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>f){let u=2*Math.sqrt(1+n-o-f);this._w=(h-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>f){let u=2*Math.sqrt(1+o-n-f);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+h)/u}else{let u=2*Math.sqrt(1+f-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),f=2*(r*n-a*e);return this.x=e+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new W,Ch=new Bn,xe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],d=n[2],u=n[5],g=n[8],S=s[0],m=s[3],p=s[6],E=s[1],L=s[4],T=s[7],D=s[2],P=s[5],x=s[8];return r[0]=a*S+o*E+l*D,r[3]=a*m+o*L+l*P,r[6]=a*p+o*T+l*x,r[1]=c*S+h*E+f*D,r[4]=c*m+h*L+f*P,r[7]=c*p+h*T+f*x,r[2]=d*S+u*E+g*D,r[5]=d*m+u*L+g*P,r[8]=d*p+u*T+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,d=o*l-h*r,u=c*r-a*l,g=e*f+n*d+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=f*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=u*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return br("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return br("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return br("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new xe,Ih=new xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ph=new xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Xd(){let i={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ve&&(s.r=Ai(s.r),s.g=Ai(s.g),s.b=Ai(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ve&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ui?Rr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ar]:{primaries:t,whitePoint:n,transfer:Rr,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:Ve,toXYZ:Ih,fromXYZ:Ph,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var De=Xd();function Ai(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Es,co=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Es===void 0&&(Es=Cr("canvas")),Es.width=t.width,Es.height=t.height;let s=Es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ai(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ai(e[n]/255)*255):e[n]=Ai(e[n]);return{data:e,width:t.width,height:t.height}}else return ue("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},qd=0,Hs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:qd++}),this.uuid=tr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ql(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?co.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ue("Texture: Unable to serialize Texture."),{})}var Yd=0,Yl=new W,Cn=class i extends pi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=Rn,a=Di,o=ai,l=In,c=i.DEFAULT_ANISOTROPY,h=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=tr(),this.name="",this.source=new Hs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Bt(0,0),this.repeat=new Bt(1,1),this.center=new Bt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){ue(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ls:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case ao:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ls:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case ao:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Cn.DEFAULT_IMAGE=null;Cn.DEFAULT_MAPPING=Oc;Cn.DEFAULT_ANISOTROPY=1;var Ke=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],d=l[1],u=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let L=(c+1)/2,T=(u+1)/2,D=(p+1)/2,P=(h+d)/4,x=(f+S)/4,w=(g+m)/4;return L>T&&L>D?L<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(L),s=P/n,r=x/n):T>D?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=P/s,r=w/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=x/r,s=w/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-g)*(m-g)+(f-S)*(f-S)+(d-h)*(d-h));return Math.abs(E)<.001&&(E=1),this.x=(m-g)/E,this.y=(f-S)/E,this.z=(d-h)/E,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ho=class extends pi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Rn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Cn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Rn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Hs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},zn=class extends ho{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var uo=class extends Cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=hn,this.minFilter=hn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ge=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,f,d,u,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,S,m)}set(t,e,n,s,r,a,o,l,c,h,f,d,u,g,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=f,p[14]=d,p[3]=u,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Ts.setFromMatrixColumn(t,0).length(),r=1/Ts.setFromMatrixColumn(t,1).length(),a=1/Ts.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*h,u=a*f,g=o*h,S=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=g+u*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,u=l*f,g=c*h,S=c*f;e[0]=d+S*o,e[4]=g*o-u,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=u*o-g,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,u=l*f,g=c*h,S=c*f;e[0]=d-S*o,e[4]=-a*f,e[8]=g+u*o,e[1]=u+g*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,u=a*f,g=o*h,S=o*f;e[0]=l*h,e[4]=g*c-u,e[8]=d*c+S,e[1]=l*f,e[5]=S*c+d,e[9]=u*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,u=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=S-d*f,e[8]=g*f+u,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=u*f+g,e[10]=d-S*f}else if(t.order==="XZY"){let d=a*l,u=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=d*f+S,e[5]=a*h,e[9]=u*f-g,e[2]=g*f-u,e[6]=o*h,e[10]=S*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zd,t,Jd)}lookAt(t,e,n){let s=this.elements;return Fn.subVectors(t,e),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),ki.crossVectors(n,Fn),ki.lengthSq()===0&&(Math.abs(n.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),ki.crossVectors(n,Fn)),ki.normalize(),Ra.crossVectors(Fn,ki),s[0]=ki.x,s[4]=Ra.x,s[8]=Fn.x,s[1]=ki.y,s[5]=Ra.y,s[9]=Fn.y,s[2]=ki.z,s[6]=Ra.z,s[10]=Fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],d=n[9],u=n[13],g=n[2],S=n[6],m=n[10],p=n[14],E=n[3],L=n[7],T=n[11],D=n[15],P=s[0],x=s[4],w=s[8],J=s[12],B=s[1],G=s[5],_=s[9],tt=s[13],b=s[2],z=s[6],V=s[10],O=s[14],Mt=s[3],at=s[7],_t=s[11],ct=s[15];return r[0]=a*P+o*B+l*b+c*Mt,r[4]=a*x+o*G+l*z+c*at,r[8]=a*w+o*_+l*V+c*_t,r[12]=a*J+o*tt+l*O+c*ct,r[1]=h*P+f*B+d*b+u*Mt,r[5]=h*x+f*G+d*z+u*at,r[9]=h*w+f*_+d*V+u*_t,r[13]=h*J+f*tt+d*O+u*ct,r[2]=g*P+S*B+m*b+p*Mt,r[6]=g*x+S*G+m*z+p*at,r[10]=g*w+S*_+m*V+p*_t,r[14]=g*J+S*tt+m*O+p*ct,r[3]=E*P+L*B+T*b+D*Mt,r[7]=E*x+L*G+T*z+D*at,r[11]=E*w+L*_+T*V+D*_t,r[15]=E*J+L*tt+T*O+D*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],d=t[10],u=t[14],g=t[3],S=t[7],m=t[11],p=t[15],E=l*u-c*d,L=o*u-c*f,T=o*d-l*f,D=a*u-c*h,P=a*d-l*h,x=a*f-o*h;return e*(S*E-m*L+p*T)-n*(g*E-m*D+p*P)+s*(g*L-S*D+p*x)-r*(g*T-S*P+m*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],d=t[10],u=t[11],g=t[12],S=t[13],m=t[14],p=t[15],E=e*o-n*a,L=e*l-s*a,T=e*c-r*a,D=n*l-s*o,P=n*c-r*o,x=s*c-r*l,w=h*S-f*g,J=h*m-d*g,B=h*p-u*g,G=f*m-d*S,_=f*p-u*S,tt=d*p-u*m,b=E*tt-L*_+T*G+D*B-P*J+x*w;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let z=1/b;return t[0]=(o*tt-l*_+c*G)*z,t[1]=(s*_-n*tt-r*G)*z,t[2]=(S*x-m*P+p*D)*z,t[3]=(d*P-f*x-u*D)*z,t[4]=(l*B-a*tt-c*J)*z,t[5]=(e*tt-s*B+r*J)*z,t[6]=(m*T-g*x-p*L)*z,t[7]=(h*x-d*T+u*L)*z,t[8]=(a*_-o*B+c*w)*z,t[9]=(n*B-e*_-r*w)*z,t[10]=(g*P-S*T+p*E)*z,t[11]=(f*T-h*P-u*E)*z,t[12]=(o*J-a*G-l*w)*z,t[13]=(e*G-n*J+s*w)*z,t[14]=(S*L-g*D-m*E)*z,t[15]=(h*D-f*L+d*E)*z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,d=r*c,u=r*h,g=r*f,S=a*h,m=a*f,p=o*f,E=l*c,L=l*h,T=l*f,D=n.x,P=n.y,x=n.z;return s[0]=(1-(S+p))*D,s[1]=(u+T)*D,s[2]=(g-L)*D,s[3]=0,s[4]=(u-T)*P,s[5]=(1-(d+p))*P,s[6]=(m+E)*P,s[7]=0,s[8]=(g+L)*x,s[9]=(m-E)*x,s[10]=(1-(d+S))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Ts.set(s[0],s[1],s[2]).length(),o=Ts.set(s[4],s[5],s[6]).length(),l=Ts.set(s[8],s[9],s[10]).length();r<0&&(a=-a),ti.copy(this);let c=1/a,h=1/o,f=1/l;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=h,ti.elements[5]*=h,ti.elements[6]*=h,ti.elements[8]*=f,ti.elements[9]*=f,ti.elements[10]*=f,e.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===qn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===ks)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn,l=!1){let c=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),u=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===qn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===ks)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ts=new W,ti=new Ge,Zd=new W(0,0,0),Jd=new W(1,1,1),ki=new W,Ra=new W,Fn=new W,Lh=new Ge,Dh=new Bn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],d=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:ue("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dh.setFromEuler(this),this.setFromQuaternion(Dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Pr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},$d=0,Nh=new W,ws=new Bn,Si=new Ge,Ca=new W,gr=new W,Kd=new W,Qd=new Bn,Uh=new W(1,0,0),Fh=new W(0,1,0),Oh=new W(0,0,1),Bh={type:"added"},jd={type:"removed"},As={type:"childadded",child:null},Zl={type:"childremoved",child:null},un=class i extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=tr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new Yn,n=new Bn,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new xe}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.multiply(ws),this}rotateOnWorldAxis(t,e){return ws.setFromAxisAngle(t,e),this.quaternion.premultiply(ws),this}rotateX(t){return this.rotateOnAxis(Uh,t)}rotateY(t){return this.rotateOnAxis(Fh,t)}rotateZ(t){return this.rotateOnAxis(Oh,t)}translateOnAxis(t,e){return Nh.copy(t).applyQuaternion(this.quaternion),this.position.add(Nh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uh,t)}translateY(t){return this.translateOnAxis(Fh,t)}translateZ(t){return this.translateOnAxis(Oh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ca.copy(t):Ca.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(gr,Ca,this.up):Si.lookAt(Ca,gr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ws.setFromRotationMatrix(Si),this.quaternion.premultiply(ws.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ge("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Bh),As.child=t,this.dispatchEvent(As),As.child=null):ge("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(jd),Zl.child=t,this.dispatchEvent(Zl),Zl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Bh),As.child=t,this.dispatchEvent(As),As.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,t,Kd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Qd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),d=a(t.skeletons),u=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};un.DEFAULT_UP=new W(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var An=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},tf={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new An,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new An,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new An,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&d>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(tf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new An;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Vu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},Ia={h:0,s:0,l:0};function Jl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ve=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,De.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=De.workingColorSpace){return this.r=t,this.g=e,this.b=n,De.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=De.workingColorSpace){if(t=Hd(t,1),e=Le(e,0,1),n=Le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Jl(a,r,t+1/3),this.g=Jl(a,r,t),this.b=Jl(a,r,t-1/3)}return De.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&ue("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:ue("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);ue("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=Vu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):ue("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ai(t.r),this.g=Ai(t.g),this.b=Ai(t.b),this}copyLinearToSRGB(t){return this.r=Bs(t.r),this.g=Bs(t.g),this.b=Bs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return De.workingToColorSpace(xn.copy(this),t),Math.round(Le(xn.r*255,0,255))*65536+Math.round(Le(xn.g*255,0,255))*256+Math.round(Le(xn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=De.workingColorSpace){De.workingToColorSpace(xn.copy(this),e);let n=xn.r,s=xn.g,r=xn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=De.workingColorSpace){return De.workingToColorSpace(xn.copy(this),e),t.r=xn.r,t.g=xn.g,t.b=xn.b,t}getStyle(t=wn){De.workingToColorSpace(xn.copy(this),t);let e=xn.r,n=xn.g,s=xn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(Ia);let n=Vl(Gi.h,Ia.h,e),s=Vl(Gi.s,Ia.s,e),r=Vl(Gi.l,Ia.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new ve;ve.NAMES=Vu;var Lr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new ve(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},cs=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ei=new W,bi=new W,$l=new W,Ei=new W,Rs=new W,Cs=new W,zh=new W,Kl=new W,Ql=new W,jl=new W,tc=new Ke,ec=new Ke,nc=new Ke,Xi=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ei.subVectors(s,e),bi.subVectors(n,e),$l.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(bi),l=ei.dot($l),c=bi.dot(bi),h=bi.dot($l),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,u=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,n),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,n,s){return ei.subVectors(n,e),bi.subVectors(t,e),ei.cross(bi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),ei.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Rs.subVectors(s,n),Cs.subVectors(r,n),Kl.subVectors(t,n);let l=Rs.dot(Kl),c=Cs.dot(Kl);if(l<=0&&c<=0)return e.copy(n);Ql.subVectors(t,s);let h=Rs.dot(Ql),f=Cs.dot(Ql);if(h>=0&&f<=h)return e.copy(s);let d=l*f-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Rs,a);jl.subVectors(t,r);let u=Rs.dot(jl),g=Cs.dot(jl);if(g>=0&&u<=g)return e.copy(r);let S=u*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Cs,o);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return zh.subVectors(r,s),o=(f-h)/(f-h+(u-g)),e.copy(s).addScaledVector(zh,o);let p=1/(m+S+d);return a=S*p,o=d*p,e.copy(n).addScaledVector(Rs,a).addScaledVector(Cs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},mi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ni.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ni.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ni.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ni):ni.fromBufferAttribute(r,a),ni.applyMatrix4(t.matrixWorld),this.expandByPoint(ni);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pa.copy(n.boundingBox)),Pa.applyMatrix4(t.matrixWorld),this.union(Pa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ni),ni.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(_r),La.subVectors(this.max,_r),Is.subVectors(t.a,_r),Ps.subVectors(t.b,_r),Ls.subVectors(t.c,_r),Hi.subVectors(Ps,Is),Vi.subVectors(Ls,Ps),is.subVectors(Is,Ls);let e=[0,-Hi.z,Hi.y,0,-Vi.z,Vi.y,0,-is.z,is.y,Hi.z,0,-Hi.x,Vi.z,0,-Vi.x,is.z,0,-is.x,-Hi.y,Hi.x,0,-Vi.y,Vi.x,0,-is.y,is.x,0];return!ic(e,Is,Ps,Ls,La)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Is,Ps,Ls,La))?!1:(Da.crossVectors(Hi,Vi),e=[Da.x,Da.y,Da.z],ic(e,Is,Ps,Ls,La))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ni).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ni).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ti),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ti=[new W,new W,new W,new W,new W,new W,new W,new W],ni=new W,Pa=new mi,Is=new W,Ps=new W,Ls=new W,Hi=new W,Vi=new W,is=new W,_r=new W,La=new W,Da=new W,ss=new W;function ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ss.fromArray(i,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),c=e.dot(ss),h=n.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var sn=new W,Na=new Bt,ef=0,yn=class extends pi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ef++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ou,this.updateRanges=[],this.gpuType=Jn,this.version=0,this._normalizationScale=t!==void 0?Jc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Na.fromBufferAttribute(this,e),Na.applyMatrix3(t),this.setXY(e,Na.x,Na.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix3(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyMatrix4(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.applyNormalMatrix(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)sn.fromBufferAttribute(this,e),sn.transformDirection(t),this.setXYZ(e,sn.x,sn.y,sn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Vd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Wd(t,this.array)}};var Dr=class extends yn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Nr=class extends yn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ze=class extends yn{constructor(t,e,n){super(new Float32Array(t),e,n)}},nf=new mi,xr=new W,sc=new W,qi=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;xr.subVectors(t,this.center);let e=xr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(xr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(xr.copy(t.center).add(sc)),this.expandByPoint(xr.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},sf=0,Xn=new Ge,rc=new un,Ds=new W,On=new mi,vr=new mi,cn=new W,dn=class i extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sf++}),this.uuid=tr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kd(t)?Nr:Dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new xe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,n){return Xn.makeTranslation(t,e,n),this.applyMatrix4(Xn),this}scale(t,e,n){return Xn.makeScale(t,e,n),this.applyMatrix4(Xn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ds).negate(),this.translate(Ds.x,Ds.y,Ds.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ze(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&ue("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new mi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ge('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ge("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];vr.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(On.min,vr.min),On.expandByPoint(cn),cn.addVectors(On.max,vr.max),On.expandByPoint(cn)):(On.expandByPoint(vr.min),On.expandByPoint(vr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)cn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(cn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)cn.fromBufferAttribute(o,c),l&&(Ds.fromBufferAttribute(t,c),cn.add(Ds)),s=Math.max(s,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ge('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ge("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let J=0;J<n.count;J++)o[J]=new W,l[J]=new W;let h=new W,f=new W,d=new W,u=new Bt,g=new Bt,S=new Bt,m=new W,p=new W;function E(J,B,G){c[J]=c[B]=c[G]=1,h.fromBufferAttribute(n,J),f.fromBufferAttribute(n,B),d.fromBufferAttribute(n,G),u.fromBufferAttribute(r,J),g.fromBufferAttribute(r,B),S.fromBufferAttribute(r,G),f.sub(h),d.sub(h),g.sub(u),S.sub(u);let _=1/(g.x*S.y-S.x*g.y);isFinite(_)&&(m.copy(f).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(_),p.copy(d).multiplyScalar(g.x).addScaledVector(f,-S.x).multiplyScalar(_),o[J].add(m),o[B].add(m),o[G].add(m),l[J].add(p),l[B].add(p),l[G].add(p))}let L=this.groups;L.length===0&&(L=[{start:0,count:t.count}]);for(let J=0,B=L.length;J<B;++J){let G=L[J],_=G.start,tt=G.count;for(let b=_,z=_+tt;b<z;b+=3)E(t.getX(b+0),t.getX(b+1),t.getX(b+2))}let T=new W,D=new W,P=new W,x=new W;function w(J){P.fromBufferAttribute(s,J),x.copy(P);let B=o[J];T.copy(B),T.sub(P.multiplyScalar(P.dot(B))).normalize(),D.crossVectors(x,B);let _=D.dot(l[J])<0?-1:1;a.setXYZW(J,T.x,T.y,T.z,_)}for(let J=0,B=n.count;J<B;++J)c[J]&&w(J);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new yn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,f=new W;if(t)for(let d=0,u=t.count;d<u;d+=3){let g=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,u=e.count;d<u;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)cn.fromBufferAttribute(t,e),cn.normalize(),t.setXYZ(e,cn.x,cn.y,cn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,d=new c.constructor(l.length*h),u=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?u=l[S]*o.data.stride+o.offset:u=l[S]*h;for(let p=0;p<h;p++)d[g++]=c[u++]}return new yn(d,h,f)}if(this.index===null)return ue("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let d=c[h],u=t(d,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){let u=c[f];h.push(u.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ac=new W,rf=new W,af=new xe,ii=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ac.subVectors(n,e).cross(rf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||af.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},of=0,Ci=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=tr(),this.name="",this.type="Material",this.blending=$s,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cc,this.blendDst=Ic,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ve(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qa,this.stencilZFail=Qa,this.stencilZPass=Qa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){ue(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){ue(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ve().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new ii().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Bt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Bt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var wi=new W,oc=new W,Ua=new W,Fa=new W,fo=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wi.copy(this.origin).addScaledVector(this.direction,e),wi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){oc.copy(t).add(e).multiplyScalar(.5),Ua.copy(e).sub(t).normalize(),Fa.copy(this.origin).sub(oc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ua),o=Fa.dot(this.direction),l=-Fa.dot(Ua),c=Fa.lengthSq(),h=Math.abs(1-a*a),f,d,u,g;if(h>0)if(f=a*l-o,d=a*o-l,g=r*h,f>=0)if(d>=-g)if(d<=g){let S=1/h;f*=S,d*=S,u=f*(f+a*d+2*o)+d*(a*f+d+2*l)+c}else d=r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d=-r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-r,-l),r),u=d*(d+2*l)+c):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+d*(d+2*l)+c);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),u=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(oc).addScaledVector(Ua,d),u}intersectSphere(t,e){if(t.radius<0)return null;wi.subVectors(t.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=t.x-a.x,d=t.y-a.y,u=t.z-a.z,g=e.x-a.x,S=e.y-a.y,m=e.z-a.z,p=n.x-a.x,E=n.y-a.y,L=n.z-a.z,T=Math.abs(l),D=Math.abs(c),P=Math.abs(h),x,w,J,B,G,_,tt,b,z,V,O,Mt;if(T>=D&&T>=P?(J=l,_=f,z=g,Mt=p,l>=0?(x=c,w=h,B=d,G=u,tt=S,b=m,V=E,O=L):(x=h,w=c,B=u,G=d,tt=m,b=S,V=L,O=E)):D>=P?(J=c,_=d,z=S,Mt=E,c>=0?(x=h,w=l,B=u,G=f,tt=m,b=g,V=L,O=p):(x=l,w=h,B=f,G=u,tt=g,b=m,V=p,O=L)):(J=h,_=u,z=m,Mt=L,h>=0?(x=l,w=c,B=f,G=d,tt=g,b=S,V=p,O=E):(x=c,w=l,B=d,G=f,tt=S,b=g,V=E,O=p)),J===0)return null;let at=x/J,_t=w/J,ct=1/J,Dt=B-at*_,se=G-_t*_,ot=tt-at*z,zt=b-_t*z,Wt=V-at*Mt,te=O-_t*Mt,Ht=Wt*zt-te*ot,ee=Dt*te-se*Wt,Oe=ot*se-zt*Dt;if(s){if(Ht<0||ee<0||Oe<0)return null}else if((Ht<0||ee<0||Oe<0)&&(Ht>0||ee>0||Oe>0))return null;let ae=Ht+ee+Oe;if(ae===0)return null;let Se=ct*(Ht*_+ee*z+Oe*Mt);return(ae>0?Se<0:Se>0)?null:this.at(Se/ae,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},po=class extends Ci{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},kh=new Ge,rs=new fo,Oa=new qi,Gh=new W,Ba=new W,za=new W,ka=new W,lc=new W,Ga=new W,Hh=new W,Ha=new W,Pe=class extends un{constructor(t=new dn,e=new po){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ga.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(lc.fromBufferAttribute(f,t),a?Ga.addScaledVector(lc,h):Ga.addScaledVector(lc.sub(e),h))}e.add(Ga)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Oa.copy(n.boundingSphere),Oa.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(Oa.containsPoint(rs.origin)===!1&&(rs.intersectSphere(Oa,Gh)===null||rs.origin.distanceToSquared(Gh)>(t.far-t.near)**2))&&(kh.copy(r).invert(),rs.copy(t.ray).applyMatrix4(kh),!(n.boundingBox!==null&&rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,u.start),L=Math.min(o.count,Math.min(m.start+m.count,u.start+u.count));for(let T=E,D=L;T<D;T+=3){let P=o.getX(T),x=o.getX(T+1),w=o.getX(T+2);s=Va(this,p,t,n,c,h,f,P,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(o.count,u.start+u.count);for(let m=g,p=S;m<p;m+=3){let E=o.getX(m),L=o.getX(m+1),T=o.getX(m+2);s=Va(this,a,t,n,c,h,f,E,L,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=a[m.materialIndex],E=Math.max(m.start,u.start),L=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let T=E,D=L;T<D;T+=3){let P=T,x=T+1,w=T+2;s=Va(this,p,t,n,c,h,f,P,x,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,u.start),S=Math.min(l.count,u.start+u.count);for(let m=g,p=S;m<p;m+=3){let E=m,L=m+1,T=m+2;s=Va(this,a,t,n,c,h,f,E,L,T),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function lf(i,t,e,n,s,r,a,o){let l;if(t.side===an?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qi,o),l===null)return null;Ha.copy(o),Ha.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ha);return c<e.near||c>e.far?null:{distance:c,point:Ha.clone(),object:i}}function Va(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Ba),i.getVertexPosition(l,za),i.getVertexPosition(c,ka);let h=lf(i,t,e,n,Ba,za,ka,Hh);if(h){let f=new W;Xi.getBarycoord(Hh,Ba,za,ka,f),s&&(h.uv=Xi.getInterpolatedAttribute(s,o,l,c,f,new Bt)),r&&(h.uv1=Xi.getInterpolatedAttribute(r,o,l,c,f,new Bt)),a&&(h.normal=Xi.getInterpolatedAttribute(a,o,l,c,f,new W),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new W,materialIndex:0};Xi.getNormal(Ba,za,ka,d.normal),h.face=d,h.barycoord=f}return h}var Ur=class extends Cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=hn,h=hn,f,d){super(null,a,o,l,c,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ws=class extends yn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ns=new Ge,Vh=new Ge,Wa=[],Wh=new mi,cf=new Ge,yr=new Pe,Mr=new qi,Yi=class extends Pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ws(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,cf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new mi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Wh.copy(t.boundingBox).applyMatrix4(Ns),this.boundingBox.union(Wh)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ns),Mr.copy(t.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(Mr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(yr.geometry=this.geometry,yr.material=this.material,yr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mr.copy(this.boundingSphere),Mr.applyMatrix4(n),t.ray.intersectsSphere(Mr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ns),Vh.multiplyMatrices(n,Ns),yr.matrixWorld=Vh,yr.raycast(t,Wa);for(let a=0,o=Wa.length;a<o;a++){let l=Wa[a];l.instanceId=r,l.object=this,e.push(l)}Wa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ur(new Float32Array(s*this.count),s,this.count,Go,Jn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},as=new qi,hf=new Bt(.5,.5),Xa=new W,Zi=class{constructor(t=new ii,e=new ii,n=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],d=r[6],u=r[7],g=r[8],S=r[9],m=r[10],p=r[11],E=r[12],L=r[13],T=r[14],D=r[15];if(s[0].setComponents(c-a,u-h,p-g,D-E).normalize(),s[1].setComponents(c+a,u+h,p+g,D+E).normalize(),s[2].setComponents(c+o,u+f,p+S,D+L).normalize(),s[3].setComponents(c-o,u-f,p-S,D-L).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,u-d,p-m,D-T).normalize();else if(s[4].setComponents(c-l,u-d,p-m,D-T).normalize(),e===qn)s[5].setComponents(c+l,u+d,p+m,D+T).normalize();else if(e===ks)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){as.center.set(0,0,0);let e=hf.distanceTo(t.center);return as.radius=.7071067811865476+e,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Xa.x=s.normal.x>0?t.max.x:t.min.x,Xa.y=s.normal.y>0?t.max.y:t.min.y,Xa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Xa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Xh=new Ge,mo=class i{constructor(){this.coordinateSystem=qn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Xh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(Xh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Fr=class extends Cn{constructor(t=[],e=gs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Or=class extends Cn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends Cn{constructor(t,e,n=si,s,r,a,o=hn,l=hn,c,h=Ri,f=1){if(h!==Ri&&h!==Ni)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Hs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Br=class extends Ii{constructor(t,e=si,n=gs,s,r,a=hn,o=hn,l,c=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zr=class extends Cn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},kn=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],d=0,u=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(f,2));function g(S,m,p,E,L,T,D,P,x,w,J){let B=T/x,G=D/w,_=T/2,tt=D/2,b=P/2,z=x+1,V=w+1,O=0,Mt=0,at=new W;for(let _t=0;_t<V;_t++){let ct=_t*G-tt;for(let Dt=0;Dt<z;Dt++){let se=Dt*B-_;at[S]=se*E,at[m]=ct*L,at[p]=b,c.push(at.x,at.y,at.z),at[S]=0,at[m]=0,at[p]=P>0?1:-1,h.push(at.x,at.y,at.z),f.push(Dt/x),f.push(1-_t/w),O+=1}}for(let _t=0;_t<w;_t++)for(let ct=0;ct<x;ct++){let Dt=d+ct+z*_t,se=d+ct+z*(_t+1),ot=d+(ct+1)+z*(_t+1),zt=d+(ct+1)+z*_t;l.push(Dt,se,zt),l.push(se,ot,zt),Mt+=6}o.addGroup(u,Mt,J),u+=Mt,d+=O}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var hs=class i extends dn{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],u=[],g=0,S=[],m=n/2,p=0;E(),a===!1&&(t>0&&L(!0),e>0&&L(!1)),this.setIndex(h),this.setAttribute("position",new ze(f,3)),this.setAttribute("normal",new ze(d,3)),this.setAttribute("uv",new ze(u,2));function E(){let T=new W,D=new W,P=0,x=(e-t)/n;for(let w=0;w<=r;w++){let J=[],B=w/r,G=B*(e-t)+t;for(let _=0;_<=s;_++){let tt=_/s,b=tt*l+o,z=Math.sin(b),V=Math.cos(b);D.x=G*z,D.y=-B*n+m,D.z=G*V,f.push(D.x,D.y,D.z),T.set(z,x,V).normalize(),d.push(T.x,T.y,T.z),u.push(tt,1-B),J.push(g++)}S.push(J)}for(let w=0;w<s;w++)for(let J=0;J<r;J++){let B=S[J][w],G=S[J+1][w],_=S[J+1][w+1],tt=S[J][w+1];(t>0||J!==0)&&(h.push(B,G,tt),P+=3),(e>0||J!==r-1)&&(h.push(G,_,tt),P+=3)}c.addGroup(p,P,0),p+=P}function L(T){let D=g,P=new Bt,x=new W,w=0,J=T===!0?t:e,B=T===!0?1:-1;for(let _=1;_<=s;_++)f.push(0,m*B,0),d.push(0,B,0),u.push(.5,.5),g++;let G=g;for(let _=0;_<=s;_++){let b=_/s*l+o,z=Math.cos(b),V=Math.sin(b);x.x=J*V,x.y=m*B,x.z=J*z,f.push(x.x,x.y,x.z),d.push(0,B,0),P.x=z*.5+.5,P.y=V*.5*B+.5,u.push(P.x,P.y),g++}for(let _=0;_<s;_++){let tt=D+_,b=G+_;T===!0?h.push(b,b+1,tt):h.push(b+1,b,tt),w+=3}c.addGroup(p,w,T===!0?1:2),p+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zn=class i extends hs{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ue("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,u=(a-h)/d;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Bt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new Ge;for(let u=0;u<=t;u++){let g=u/t;s[u]=this.getTangentAt(g,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),a[u]=a[u-1].clone(),o.crossVectors(s[u-1],s[u]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Le(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(o,g))}a[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Le(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Xs=class extends Gn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Bt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,u=c-this.aY;l=d*h-u*f+this.aX,c=d*f+u*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},go=class extends Xs{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $c(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,f){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,u=(o-a)/h-(l-a)/(h+f)+(l-o)/f;d*=h,u*=h,s(a,o,d,u)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var qh=new W,Yh=new W,cc=new $c,hc=new $c,uc=new $c,Pi=class extends Gn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Yh.subVectors(s[0],s[1]).add(s[0]),c=Yh);let f=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(qh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=qh),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),u),S=Math.pow(f.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(h),u);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),cc.initNonuniformCatmullRom(c.x,f.x,d.x,h.x,g,S,m),hc.initNonuniformCatmullRom(c.y,f.y,d.y,h.y,g,S,m),uc.initNonuniformCatmullRom(c.z,f.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(cc.initCatmullRom(c.x,f.x,d.x,h.x,this.tension),hc.initCatmullRom(c.y,f.y,d.y,h.y,this.tension),uc.initCatmullRom(c.z,f.z,d.z,h.z,this.tension));return n.set(cc.calc(l),hc.calc(l),uc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Zh(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function uf(i,t){let e=1-i;return e*e*t}function df(i,t){return 2*(1-i)*i*t}function ff(i,t){return i*i*t}function Er(i,t,e,n){return uf(i,t)+df(i,e)+ff(i,n)}function pf(i,t){let e=1-i;return e*e*e*t}function mf(i,t){let e=1-i;return 3*e*e*i*t}function gf(i,t){return 3*(1-i)*i*i*t}function _f(i,t){return i*i*i*t}function Tr(i,t,e,n,s){return pf(i,t)+mf(i,e)+gf(i,n)+_f(i,s)}var kr=class extends Gn{constructor(t=new Bt,e=new Bt,n=new Bt,s=new Bt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},_o=class extends Gn{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Tr(t,s.x,r.x,a.x,o.x),Tr(t,s.y,r.y,a.y,o.y),Tr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gr=class extends Gn{constructor(t=new Bt,e=new Bt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Bt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Bt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends Gn{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Hr=class extends Gn{constructor(t=new Bt,e=new Bt,n=new Bt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Bt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Gn{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Er(t,s.x,r.x,a.x),Er(t,s.y,r.y,a.y),Er(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Vr=class extends Gn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Bt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return n.set(Zh(o,l.x,c.x,h.x,f.x),Zh(o,l.y,c.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Bt().fromArray(s))}return this}},_c=Object.freeze({__proto__:null,ArcCurve:go,CatmullRomCurve3:Pi,CubicBezierCurve:kr,CubicBezierCurve3:_o,EllipseCurve:Xs,LineCurve:Gr,LineCurve3:xo,QuadraticBezierCurve:Hr,QuadraticBezierCurve3:vo,SplineCurve:Vr}),yo=class extends Gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new _c[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new _c[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Wr=class extends yo{constructor(t){super(),this.type="Path",this.currentPoint=new Bt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Gr(this.currentPoint.clone(),new Bt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Hr(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new kr(this.currentPoint.clone(),new Bt(t,e),new Bt(n,s),new Bt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Vr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new Xs(t,e,n,s,r,a,o,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},gi=class extends Wr{constructor(t){super(t),this.uuid=tr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new Wr().fromJSON(s))}return this}};function xf(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Wu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=bf(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,f=l;for(let d=e;d<s;d+=e){let u=i[d],g=i[d+1];u<o&&(o=u),g<l&&(l=g),u>h&&(h=u),g>f&&(f=g)}c=Math.max(h-o,f-l),c=c!==0?32767/c:0}return Xr(r,a,e,o,l,c,0),a}function Wu(i,t,e,n,s){let r;if(s===Nf(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=Jh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=Jh(a/n|0,i[a],i[a+1],r);return r&&qs(r,r.next)&&(Yr(r),r=r.next),r}function us(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qs(e,e.next)||tn(e.prev,e,e.next)===0)){if(Yr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Rf(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?yf(i,n,s,r):vf(i)){t.push(l.i,i.i,c.i),Yr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Mf(us(i),t),Xr(i,t,e,n,s,r,2)):a===2&&Sf(i,t,e,n,s,r):Xr(us(i),t,e,n,s,r,1);break}}}function vf(i){let t=i.prev,e=i,n=i.next;if(tn(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),f=Math.min(o,l,c),d=Math.max(s,r,a),u=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=f&&g.y<=u&&Sr(s,o,r,l,a,c,g.x,g.y)&&tn(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function yf(i,t,e,n){let s=i.prev,r=i,a=i.next;if(tn(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,f=r.y,d=a.y,u=Math.min(o,l,c),g=Math.min(h,f,d),S=Math.max(o,l,c),m=Math.max(h,f,d),p=xc(u,g,t,e,n),E=xc(S,m,t,e,n),L=i.prevZ,T=i.nextZ;for(;L&&L.z>=p&&T&&T.z<=E;){if(L.x>=u&&L.x<=S&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Sr(o,h,l,f,c,d,L.x,L.y)&&tn(L.prev,L,L.next)>=0||(L=L.prevZ,T.x>=u&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Sr(o,h,l,f,c,d,T.x,T.y)&&tn(T.prev,T,T.next)>=0))return!1;T=T.nextZ}for(;L&&L.z>=p;){if(L.x>=u&&L.x<=S&&L.y>=g&&L.y<=m&&L!==s&&L!==a&&Sr(o,h,l,f,c,d,L.x,L.y)&&tn(L.prev,L,L.next)>=0)return!1;L=L.prevZ}for(;T&&T.z<=E;){if(T.x>=u&&T.x<=S&&T.y>=g&&T.y<=m&&T!==s&&T!==a&&Sr(o,h,l,f,c,d,T.x,T.y)&&tn(T.prev,T,T.next)>=0)return!1;T=T.nextZ}return!0}function Mf(i,t){let e=i;do{let n=e.prev,s=e.next.next;!qs(n,s)&&qu(n,e,e.next,s)&&qr(n,s)&&qr(s,n)&&(t.push(n.i,e.i,s.i),Yr(e),Yr(e.next),e=i=s),e=e.next}while(e!==i);return us(e)}function Sf(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Pf(a,o)){let l=Yu(a,o);a=us(a,a.next),l=us(l,l.next),Xr(a,t,e,n,s,r,0),Xr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function bf(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=Wu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(If(c))}s.sort(Ef);for(let r=0;r<s.length;r++)e=Tf(s[r],e);return e}function Ef(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Tf(i,t){let e=wf(i,t);if(!e)return t;let n=Yu(e,i);return us(n,n.next),us(e,e.next)}function wf(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(qs(i,e))return e;do{if(qs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=n&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Xu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let f=Math.abs(s-e.y)/(n-e.x);qr(e,i)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Af(a,e)))&&(a=e,h=f)}e=e.next}while(e!==o);return a}function Af(i,t){return tn(i.prev,i,t.prev)<0&&tn(t.next,i,i.next)<0}function Rf(i,t,e,n){let s=i;do s.z===0&&(s.z=xc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Cf(s)}function Cf(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function xc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function If(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Xu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Sr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&Xu(i,t,e,n,s,r,a,o)}function Pf(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Lf(i,t)&&(qr(i,t)&&qr(t,i)&&Df(i,t)&&(tn(i.prev,i,t.prev)||tn(i,t.prev,t))||qs(i,t)&&tn(i.prev,i,i.next)>0&&tn(t.prev,t,t.next)>0)}function tn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qs(i,t){return i.x===t.x&&i.y===t.y}function qu(i,t,e,n){let s=Ya(tn(i,t,e)),r=Ya(tn(i,t,n)),a=Ya(tn(e,n,i)),o=Ya(tn(e,n,t));return!!(s!==r&&a!==o||s===0&&qa(i,e,t)||r===0&&qa(i,n,t)||a===0&&qa(e,i,n)||o===0&&qa(e,t,n))}function qa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ya(i){return i>0?1:i<0?-1:0}function Lf(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&qu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qr(i,t){return tn(i.prev,i,i.next)<0?tn(i,t,i.next)>=0&&tn(i,i.prev,t)>=0:tn(i,t,i.prev)<0||tn(i,i.next,t)<0}function Df(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Yu(i,t){let e=vc(i.i,i.x,i.y),n=vc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jh(i,t,e,n){let s=vc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Yr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function vc(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Nf(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var yc=class{static triangulate(t,e,n=2){return xf(t,e,n)}},os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];$h(t),Kh(n,t);let a=t.length;e.forEach($h);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Kh(n,e[l]);let o=yc.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function $h(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Kh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Li=class i extends dn{constructor(t=new gi([new Bt(.5,.5),new Bt(-.5,.5),new Bt(-.5,-.5),new Bt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ze(s,3)),this.setAttribute("uv",new ze(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:u-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:Uf,L,T=!1,D,P,x,w;if(p){L=p.getSpacedPoints(h),T=!0,d=!1;let mt=p.isCatmullRomCurve3?p.closed:!1;D=p.computeFrenetFrames(h,mt),P=new W,x=new W,w=new W}d||(m=0,u=0,g=0,S=0);let J=o.extractPoints(c),B=J.shape,G=J.holes;if(!os.isClockWise(B)){B=B.reverse();for(let mt=0,Tt=G.length;mt<Tt;mt++){let Lt=G[mt];os.isClockWise(Lt)&&(G[mt]=Lt.reverse())}}function tt(mt){let Lt=10000000000000001e-36,Xt=mt[0];for(let Rt=1;Rt<=mt.length;Rt++){let ye=Rt%mt.length,Gt=mt[ye],Me=Gt.x-Xt.x,Ce=Gt.y-Xt.y,Ie=Me*Me+Ce*Ce,k=Math.max(Math.abs(Gt.x),Math.abs(Gt.y),Math.abs(Xt.x),Math.abs(Xt.y)),Qe=Lt*k*k;if(Ie<=Qe){mt.splice(ye,1),Rt--;continue}Xt=Gt}}tt(B),G.forEach(tt);let b=G.length,z=B;for(let mt=0;mt<b;mt++){let Tt=G[mt];B=B.concat(Tt)}function V(mt,Tt,Lt){return Tt||ge("ExtrudeGeometry: vec does not exist"),mt.clone().addScaledVector(Tt,Lt)}let O=B.length;function Mt(mt,Tt,Lt){let Xt,Rt,ye,Gt=mt.x-Tt.x,Me=mt.y-Tt.y,Ce=Lt.x-mt.x,Ie=Lt.y-mt.y,k=Gt*Gt+Me*Me,Qe=Gt*Ie-Me*Ce;if(Math.abs(Qe)>Number.EPSILON){let oe=Math.sqrt(k),He=Math.sqrt(Ce*Ce+Ie*Ie),Ot=Tt.x-Me/oe,ne=Tt.y+Gt/oe,jt=Lt.x-Ie/He,de=Lt.y+Ce/He,I=((jt-Ot)*Ie-(de-ne)*Ce)/(Gt*Ie-Me*Ce);Xt=Ot+Gt*I-mt.x,Rt=ne+Me*I-mt.y;let y=Xt*Xt+Rt*Rt;if(y<=2)return new Bt(Xt,Rt);ye=Math.sqrt(y/2)}else{let oe=!1;Gt>Number.EPSILON?Ce>Number.EPSILON&&(oe=!0):Gt<-Number.EPSILON?Ce<-Number.EPSILON&&(oe=!0):Math.sign(Me)===Math.sign(Ie)&&(oe=!0),oe?(Xt=-Me,Rt=Gt,ye=Math.sqrt(k)):(Xt=Gt,Rt=Me,ye=Math.sqrt(k/2))}return new Bt(Xt/ye,Rt/ye)}let at=[];for(let mt=0,Tt=z.length,Lt=Tt-1,Xt=mt+1;mt<Tt;mt++,Lt++,Xt++)Lt===Tt&&(Lt=0),Xt===Tt&&(Xt=0),at[mt]=Mt(z[mt],z[Lt],z[Xt]);let _t=[],ct,Dt=at.concat();for(let mt=0,Tt=b;mt<Tt;mt++){let Lt=G[mt];ct=[];for(let Xt=0,Rt=Lt.length,ye=Rt-1,Gt=Xt+1;Xt<Rt;Xt++,ye++,Gt++)ye===Rt&&(ye=0),Gt===Rt&&(Gt=0),ct[Xt]=Mt(Lt[Xt],Lt[ye],Lt[Gt]);_t.push(ct),Dt=Dt.concat(ct)}let se;if(m===0)se=os.triangulateShape(z,G);else{let mt=[],Tt=[];for(let Lt=0;Lt<m;Lt++){let Xt=Lt/m,Rt=u*Math.cos(Xt*Math.PI/2),ye=g*Math.sin(Xt*Math.PI/2)+S;for(let Gt=0,Me=z.length;Gt<Me;Gt++){let Ce=V(z[Gt],at[Gt],ye);ee(Ce.x,Ce.y,-Rt),Xt===0&&mt.push(Ce)}for(let Gt=0,Me=b;Gt<Me;Gt++){let Ce=G[Gt];ct=_t[Gt];let Ie=[];for(let k=0,Qe=Ce.length;k<Qe;k++){let oe=V(Ce[k],ct[k],ye);ee(oe.x,oe.y,-Rt),Xt===0&&Ie.push(oe)}Xt===0&&Tt.push(Ie)}}se=os.triangulateShape(mt,Tt)}let ot=se.length,zt=g+S;for(let mt=0;mt<O;mt++){let Tt=d?V(B[mt],Dt[mt],zt):B[mt];T?(x.copy(D.normals[0]).multiplyScalar(Tt.x),P.copy(D.binormals[0]).multiplyScalar(Tt.y),w.copy(L[0]).add(x).add(P),ee(w.x,w.y,w.z)):ee(Tt.x,Tt.y,0)}for(let mt=1;mt<=h;mt++)for(let Tt=0;Tt<O;Tt++){let Lt=d?V(B[Tt],Dt[Tt],zt):B[Tt];T?(x.copy(D.normals[mt]).multiplyScalar(Lt.x),P.copy(D.binormals[mt]).multiplyScalar(Lt.y),w.copy(L[mt]).add(x).add(P),ee(w.x,w.y,w.z)):ee(Lt.x,Lt.y,f/h*mt)}for(let mt=m-1;mt>=0;mt--){let Tt=mt/m,Lt=u*Math.cos(Tt*Math.PI/2),Xt=g*Math.sin(Tt*Math.PI/2)+S;for(let Rt=0,ye=z.length;Rt<ye;Rt++){let Gt=V(z[Rt],at[Rt],Xt);ee(Gt.x,Gt.y,f+Lt)}for(let Rt=0,ye=G.length;Rt<ye;Rt++){let Gt=G[Rt];ct=_t[Rt];for(let Me=0,Ce=Gt.length;Me<Ce;Me++){let Ie=V(Gt[Me],ct[Me],Xt);T?ee(Ie.x,Ie.y+L[h-1].y,L[h-1].x+Lt):ee(Ie.x,Ie.y,f+Lt)}}}Wt(),te();function Wt(){let mt=s.length/3;if(d){let Tt=0,Lt=O*Tt;for(let Xt=0;Xt<ot;Xt++){let Rt=se[Xt];Oe(Rt[2]+Lt,Rt[1]+Lt,Rt[0]+Lt)}Tt=h+m*2,Lt=O*Tt;for(let Xt=0;Xt<ot;Xt++){let Rt=se[Xt];Oe(Rt[0]+Lt,Rt[1]+Lt,Rt[2]+Lt)}}else{for(let Tt=0;Tt<ot;Tt++){let Lt=se[Tt];Oe(Lt[2],Lt[1],Lt[0])}for(let Tt=0;Tt<ot;Tt++){let Lt=se[Tt];Oe(Lt[0]+O*h,Lt[1]+O*h,Lt[2]+O*h)}}n.addGroup(mt,s.length/3-mt,0)}function te(){let mt=s.length/3,Tt=0;Ht(z,Tt),Tt+=z.length;for(let Lt=0,Xt=G.length;Lt<Xt;Lt++){let Rt=G[Lt];Ht(Rt,Tt),Tt+=Rt.length}n.addGroup(mt,s.length/3-mt,1)}function Ht(mt,Tt){let Lt=mt.length;for(;--Lt>=0;){let Xt=Lt,Rt=Lt-1;Rt<0&&(Rt=mt.length-1);for(let ye=0,Gt=h+m*2;ye<Gt;ye++){let Me=O*ye,Ce=O*(ye+1),Ie=Tt+Xt+Me,k=Tt+Rt+Me,Qe=Tt+Rt+Ce,oe=Tt+Xt+Ce;ae(Ie,k,Qe,oe)}}}function ee(mt,Tt,Lt){l.push(mt),l.push(Tt),l.push(Lt)}function Oe(mt,Tt,Lt){Se(mt),Se(Tt),Se(Lt);let Xt=s.length/3,Rt=E.generateTopUV(n,s,Xt-3,Xt-2,Xt-1);Te(Rt[0]),Te(Rt[1]),Te(Rt[2])}function ae(mt,Tt,Lt,Xt){Se(mt),Se(Tt),Se(Xt),Se(Tt),Se(Lt),Se(Xt);let Rt=s.length/3,ye=E.generateSideWallUV(n,s,Rt-6,Rt-3,Rt-2,Rt-1);Te(ye[0]),Te(ye[1]),Te(ye[3]),Te(ye[1]),Te(ye[2]),Te(ye[3])}function Se(mt){s.push(l[mt*3+0]),s.push(l[mt*3+1]),s.push(l[mt*3+2])}function Te(mt){r.push(mt.x),r.push(mt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ff(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new _c[s.type]().fromJSON(s)),new i(n,t.options)}},Uf={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Bt(r,a),new Bt(o,l),new Bt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[s*3],u=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Bt(a,1-l),new Bt(c,1-f),new Bt(d,1-g),new Bt(S,1-p)]:[new Bt(o,1-l),new Bt(h,1-f),new Bt(u,1-g),new Bt(m,1-p)]}};function Ff(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var _i=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=t/o,d=e/l,u=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let E=p*d-a;for(let L=0;L<c;L++){let T=L*f-r;g.push(T,-E,0),S.push(0,0,1),m.push(L/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let E=0;E<o;E++){let L=E+c*p,T=E+c*(p+1),D=E+1+c*(p+1),P=E+1+c*p;u.push(L,T,P),u.push(T,D,P)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(S,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Zr=class i extends dn{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],f=t,d=(e-t)/s,u=new W,g=new Bt;for(let S=0;S<=s;S++){for(let m=0;m<=n;m++){let p=r+m/n*a;u.x=f*Math.cos(p),u.y=f*Math.sin(p),l.push(u.x,u.y,u.z),c.push(0,0,1),g.x=(u.x/e+1)/2,g.y=(u.y/e+1)/2,h.push(g.x,g.y)}f+=d}for(let S=0;S<s;S++){let m=S*(n+1);for(let p=0;p<n;p++){let E=p+m,L=E,T=E+n+1,D=E+n+2,P=E+1;o.push(L,T,P),o.push(T,D,P)}}this.setIndex(o),this.setAttribute("position",new ze(l,3)),this.setAttribute("normal",new ze(c,3)),this.setAttribute("uv",new ze(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ds=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new W,d=new W,u=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){let E=[],L=p/n,T=a+L*o,D=t*Math.cos(T),P=Math.sqrt(t*t-D*D),x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let J=w/e,B=s+J*r;f.x=-P*Math.cos(B),f.y=D,f.z=P*Math.sin(B),g.push(f.x,f.y,f.z),d.copy(f).normalize(),S.push(d.x,d.y,d.z),m.push(J+x,1-L),E.push(c++)}h.push(E)}for(let p=0;p<n;p++)for(let E=0;E<e;E++){let L=h[p][E+1],T=h[p][E],D=h[p+1][E],P=h[p+1][E+1];(p!==0||a>0)&&u.push(L,T,P),(p!==n-1||l<Math.PI)&&u.push(T,D,P)}this.setIndex(u),this.setAttribute("position",new ze(g,3)),this.setAttribute("normal",new ze(S,3)),this.setAttribute("uv",new ze(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Mn=class i extends dn{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],f=[],d=new W,u=new W,g=new W;for(let S=0;S<=n;S++){let m=a+S/n*o;for(let p=0;p<=s;p++){let E=p/s*r;u.x=(t+e*Math.cos(m))*Math.cos(E),u.y=(t+e*Math.cos(m))*Math.sin(E),u.z=e*Math.sin(m),c.push(u.x,u.y,u.z),d.x=t*Math.cos(E),d.y=t*Math.sin(E),g.subVectors(u,d).normalize(),h.push(g.x,g.y,g.z),f.push(p/s),f.push(S/n)}}for(let S=1;S<=n;S++)for(let m=1;m<=s;m++){let p=(s+1)*S+m-1,E=(s+1)*(S-1)+m-1,L=(s+1)*(S-1)+m,T=(s+1)*S+m;l.push(p,E,T),l.push(E,L,T)}this.setIndex(l),this.setAttribute("position",new ze(c,3)),this.setAttribute("normal",new ze(h,3)),this.setAttribute("uv",new ze(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Qh(s))s.isRenderTargetTexture?(ue("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Qh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Sn(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Qh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Of(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:De.workingColorSpace}var Zu={clone:xs,merge:Sn},Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Ci{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Of(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new ve().setHex(s.value);break;case"v2":this.uniforms[n].value=new Bt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ke().fromArray(s.value);break;case"m3":this.uniforms[n].value=new xe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Mo=class extends xi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},en=class extends Ci{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jr=class extends Ci{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Bt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Uo,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},So=class extends Ci{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},bo=class extends Ci{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Us(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Za(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ji=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Eo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,u=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,p=-d*m+2*d*S-d*g,E=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,L=(-1-u)*m+(1.5+u)*S+.5*g,T=u*m-u*S;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+E*a[c+D]+L*a[l+D]+T*a[f+D];return r}},To=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*f+a[l+d]*h;return r}},wo=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ao=class extends Ji{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),S=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*g;return r}let d=o*2,u=t-1;for(let g=0;g!==o;++g){let S=a[c+g],m=a[l+g],p=u*d+g*2,E=f[p],L=f[p+1],T=t*d+g*2,D=h[T],P=h[T+1],x=Gf(n,e,E,D,s);r[g]=Ju(x,S,L,P,m)}return r}};function Ju(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function kf(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Gf(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=Ju(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=kf(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Us(e,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Us(t.times,Array),values:Us(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Za(t.settings)&&(n.settings={inTangents:Us(t.settings.inTangents,Array),outTangents:Us(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ao(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case oo:e=this.InterpolantFactoryMethodLinear;break;case Ka:e=this.InterpolantFactoryMethodSmooth;break;case fc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ue("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return oo;case this.InterpolantFactoryMethodSmooth:return Ka;case this.InterpolantFactoryMethodBezier:return fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Za(this.settings)&&(jh(this.settings.inTangents,t),jh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Za(this.settings)&&(tu(this.settings.inTangents,t),tu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ge("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ge("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ge("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ge("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Gd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ge("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ka,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let f=o*n,d=f-n,u=f+n;for(let g=0;g!==n;++g){let S=e[f+g];if(S!==e[d+g]||S!==e[u+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*n,d=a*n;for(let u=0;u!==n;++u)e[d+u]=e[f+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Za(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function jh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function tu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=oo;var $i=class extends Hn{constructor(t,e,n){super(t,e,n)}};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=wr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ro.prototype.ValueTypeName="color";var Co=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Co.prototype.ValueTypeName="number";var Io=class extends Ji{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var Ki=class extends Hn{constructor(t,e,n){super(t,e,n)}};Ki.prototype.ValueTypeName="string";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=wr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=c.length;f<d;f+=2){let u=c[f],g=c[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$u=new Lo,Do=class{constructor(t){this.manager=t!==void 0?t:$u,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Do.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends un{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ve(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Kr=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ve(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},dc=new Ge,eu=new W,nu=new W,Qr=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Bt(512,512),this.mapType=In,this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Zi,this._frameExtents=new Bt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;eu.setFromMatrixPosition(t.matrixWorld),e.position.copy(eu),nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){dc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(dc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===ks||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(dc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ja=new W,$a=new Bn,di=new W,jr=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=qn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ja,$a,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,di.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Ja,$a,di),di.x===1&&di.y===1&&di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,$a,di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Wi=new W,iu=new Bt,su=new Bt,vn=class extends jr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z),Wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Wi.x,Wi.y).multiplyScalar(-t/Wi.z)}getViewSize(t,e){return this.getViewBounds(t,iu,su),e.subVectors(su,iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Mc=class extends Qr{constructor(){super(new vn(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends Ys{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Mc}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ea=class extends jr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sc=class extends Qr{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Sc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fs=-90,Os=1,Zs=class extends un{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Fs,Os,t,e);s.layers=this.layers,this.add(s);let r=new vn(Fs,Os,t,e);r.layers=this.layers,this.add(r);let a=new vn(Fs,Os,t,e);a.layers=this.layers,this.add(a);let o=new vn(Fs,Os,t,e);o.layers=this.layers,this.add(o);let l=new vn(Fs,Os,t,e);l.layers=this.layers,this.add(l);let c=new vn(Fs,Os,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},No=class extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Qc="\\[\\]\\.:\\/",Hf=new RegExp("["+Qc+"]","g"),jc="[^"+Qc+"]",Vf="[^"+Qc.replace("\\.","")+"]",Wf=/((?:WC+[\/:])*)/.source.replace("WC",jc),Xf=/(WCOD+)?/.source.replace("WCOD",Vf),qf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),Yf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),Zf=new RegExp("^"+Wf+Xf+qf+Yf+"$"),Jf=["material","materials","bones","map"],bc=class{constructor(t,e,n){let s=n||$e.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},$e=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Hf,"")}static parseTrackName(t){let e=Zf.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Jf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){ue("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ge("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ge("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ge("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ge("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ge("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ge("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ge("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ge("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};$e.Composite=bc;$e.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};$e.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};$e.prototype.GetterByBindingType=[$e.prototype._getValue_direct,$e.prototype._getValue_array,$e.prototype._getValue_arrayElement,$e.prototype._getValue_toArray];$e.prototype.SetterByBindingTypeAndVersioning=[[$e.prototype._setValue_direct,$e.prototype._setValue_direct_setNeedsUpdate,$e.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_array,$e.prototype._setValue_array_setNeedsUpdate,$e.prototype._setValue_array_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_arrayElement,$e.prototype._setValue_arrayElement_setNeedsUpdate,$e.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[$e.prototype._setValue_fromArray,$e.prototype._setValue_fromArray_setNeedsUpdate,$e.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var Ec=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function th(i,t,e,n){let s=$f(n);switch(e){case Hc:return i*t;case Go:return i*t/s.components*s.byteLength;case Ho:return i*t/s.components*s.byteLength;case ji:return i*t*2/s.components*s.byteLength;case Vo:return i*t*2/s.components*s.byteLength;case Vc:return i*t*3/s.components*s.byteLength;case ai:return i*t*4/s.components*s.byteLength;case Wo:return i*t*4/s.components*s.byteLength;case ra:case aa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case qo:case Zo:return Math.max(i,16)*Math.max(t,8)/4;case Xo:case Yo:return Math.max(i,8)*Math.max(t,8)/2;case Jo:case $o:case Qo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ko:case ca:case tl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case el:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case nl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case il:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ll:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case cl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case hl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case dl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ml:case gl:case _l:return Math.ceil(i/4)*Math.ceil(t/4)*16;case xl:case vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ha:case yl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $f(i){switch(i){case In:case Bc:return{byteLength:1,components:1};case js:case zc:case ri:return{byteLength:2,components:1};case zo:case ko:return{byteLength:2,components:4};case si:case Bo:case Jn:return{byteLength:4,components:1};case kc:case Gc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?ue("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function xd(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function sp(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)u=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function n(o,l,c){let h=l.array,f=l.updateRanges;if(i.bindBuffer(c,o),f.length===0)i.bufferSubData(c,0,h);else{f.sort((u,g)=>u.start-g.start);let d=0;for(let u=1;u<f.length;u++){let g=f[d],S=f[u];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,f[d]=S)}f.length=d+1;for(let u=0,g=f.length;u<g;u++){let S=f[u];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var rp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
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
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,fp=`#ifdef USE_BATCHING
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
#endif`,pp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,xp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,wp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rp=`#define PI 3.141592653589793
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
} // validated`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Wp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xp=`#ifdef USE_GRADIENTMAP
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
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,$p=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`uniform sampler2D dfgLUT;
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,am=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,om=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,lm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,cm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,um=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,dm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,fm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,pm=`#if defined( USE_POINTS_UV )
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
#endif`,mm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,_m=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS )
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
#endif`,vm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,bm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vm=`float getShadowMask() {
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
}`,Wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xm=`#ifdef USE_SKINNING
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
#endif`,qm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,Zm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Km=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qm=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,s0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,r0=`uniform sampler2D t2D;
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform float backgroundBlurriness;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h0=`#include <common>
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
}`,u0=`#if DEPTH_PACKING == 3200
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
}`,d0=`#define DISTANCE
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
}`,f0=`#define DISTANCE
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,m0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g0=`uniform float scale;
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
}`,_0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,M0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,b0=`#define MATCAP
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
}`,E0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,I0=`#define TOON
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
}`,P0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,F0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,Re={alphahash_fragment:rp,alphahash_pars_fragment:ap,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:fp,batching_vertex:pp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:_p,iridescence_fragment:xp,bumpmap_pars_fragment:vp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:bp,color_fragment:Ep,color_pars_fragment:Tp,color_pars_vertex:wp,color_vertex:Ap,common:Rp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Ip,displacementmap_vertex:Pp,emissivemap_fragment:Lp,emissivemap_pars_fragment:Dp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Fp,envmap_common_pars_fragment:Op,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:$p,envmap_vertex:kp,fog_vertex:Gp,fog_pars_vertex:Hp,fog_fragment:Vp,fog_pars_fragment:Wp,gradientmap_pars_fragment:Xp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:Zp,lights_pars_begin:Jp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Qp,lights_phong_fragment:jp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,lightprobes_pars_fragment:am,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:lm,logdepthbuf_pars_vertex:cm,logdepthbuf_vertex:hm,map_fragment:um,map_pars_fragment:dm,map_particle_fragment:fm,map_particle_pars_fragment:pm,metalnessmap_fragment:mm,metalnessmap_pars_fragment:gm,morphinstance_vertex:_m,morphcolor_vertex:xm,morphnormal_vertex:vm,morphtarget_pars_vertex:ym,morphtarget_vertex:Mm,normal_fragment_begin:Sm,normal_fragment_maps:bm,normal_pars_fragment:Em,normal_pars_vertex:Tm,normal_vertex:wm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Im,iridescence_pars_fragment:Pm,opaque_fragment:Lm,packing:Dm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Fm,dithering_pars_fragment:Om,roughnessmap_fragment:Bm,roughnessmap_pars_fragment:zm,shadowmap_pars_fragment:km,shadowmap_pars_vertex:Gm,shadowmap_vertex:Hm,shadowmask_pars_fragment:Vm,skinbase_vertex:Wm,skinning_pars_vertex:Xm,skinning_vertex:qm,skinnormal_vertex:Ym,specularmap_fragment:Zm,specularmap_pars_fragment:Jm,tonemapping_fragment:$m,tonemapping_pars_fragment:Km,transmission_fragment:Qm,transmission_pars_fragment:jm,uv_pars_fragment:t0,uv_pars_vertex:e0,uv_vertex:n0,worldpos_vertex:i0,background_vert:s0,background_frag:r0,backgroundCube_vert:a0,backgroundCube_frag:o0,cube_vert:l0,cube_frag:c0,depth_vert:h0,depth_frag:u0,distance_vert:d0,distance_frag:f0,equirect_vert:p0,equirect_frag:m0,linedashed_vert:g0,linedashed_frag:_0,meshbasic_vert:x0,meshbasic_frag:v0,meshlambert_vert:y0,meshlambert_frag:M0,meshmatcap_vert:S0,meshmatcap_frag:b0,meshnormal_vert:E0,meshnormal_frag:T0,meshphong_vert:w0,meshphong_frag:A0,meshphysical_vert:R0,meshphysical_frag:C0,meshtoon_vert:I0,meshtoon_frag:P0,points_vert:L0,points_frag:D0,shadow_vert:N0,shadow_frag:U0,sprite_vert:F0,sprite_frag:O0},Vt={common:{diffuse:{value:new ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xe}},envmap:{envMap:{value:null},envMapRotation:{value:new xe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xe},normalScale:{value:new Bt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0},uvTransform:{value:new xe}},sprite:{diffuse:{value:new ve(16777215)},opacity:{value:1},center:{value:new Bt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xe},alphaMap:{value:null},alphaMapTransform:{value:new xe},alphaTest:{value:0}}},Mi={basic:{uniforms:Sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.fog]),vertexShader:Re.meshbasic_vert,fragmentShader:Re.meshbasic_frag},lambert:{uniforms:Sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ve(0)},envMapIntensity:{value:1}}]),vertexShader:Re.meshlambert_vert,fragmentShader:Re.meshlambert_frag},phong:{uniforms:Sn([Vt.common,Vt.specularmap,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,Vt.lights,{emissive:{value:new ve(0)},specular:{value:new ve(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Re.meshphong_vert,fragmentShader:Re.meshphong_frag},standard:{uniforms:Sn([Vt.common,Vt.envmap,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.roughnessmap,Vt.metalnessmap,Vt.fog,Vt.lights,{emissive:{value:new ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag},toon:{uniforms:Sn([Vt.common,Vt.aomap,Vt.lightmap,Vt.emissivemap,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.gradientmap,Vt.fog,Vt.lights,{emissive:{value:new ve(0)}}]),vertexShader:Re.meshtoon_vert,fragmentShader:Re.meshtoon_frag},matcap:{uniforms:Sn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,Vt.fog,{matcap:{value:null}}]),vertexShader:Re.meshmatcap_vert,fragmentShader:Re.meshmatcap_frag},points:{uniforms:Sn([Vt.points,Vt.fog]),vertexShader:Re.points_vert,fragmentShader:Re.points_frag},dashed:{uniforms:Sn([Vt.common,Vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Re.linedashed_vert,fragmentShader:Re.linedashed_frag},depth:{uniforms:Sn([Vt.common,Vt.displacementmap]),vertexShader:Re.depth_vert,fragmentShader:Re.depth_frag},normal:{uniforms:Sn([Vt.common,Vt.bumpmap,Vt.normalmap,Vt.displacementmap,{opacity:{value:1}}]),vertexShader:Re.meshnormal_vert,fragmentShader:Re.meshnormal_frag},sprite:{uniforms:Sn([Vt.sprite,Vt.fog]),vertexShader:Re.sprite_vert,fragmentShader:Re.sprite_frag},background:{uniforms:{uvTransform:{value:new xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Re.background_vert,fragmentShader:Re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xe}},vertexShader:Re.backgroundCube_vert,fragmentShader:Re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Re.cube_vert,fragmentShader:Re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Re.equirect_vert,fragmentShader:Re.equirect_frag},distance:{uniforms:Sn([Vt.common,Vt.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Re.distance_vert,fragmentShader:Re.distance_frag},shadow:{uniforms:Sn([Vt.lights,Vt.fog,{color:{value:new ve(0)},opacity:{value:1}}]),vertexShader:Re.shadow_vert,fragmentShader:Re.shadow_frag}};Mi.physical={uniforms:Sn([Mi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xe},clearcoatNormalScale:{value:new Bt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new xe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xe},sheen:{value:0},sheenColor:{value:new ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xe},transmissionSamplerSize:{value:new Bt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xe},attenuationDistance:{value:0},attenuationColor:{value:new ve(0)},specularColor:{value:new ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xe},anisotropyVector:{value:new Bt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xe}}]),vertexShader:Re.meshphysical_vert,fragmentShader:Re.meshphysical_frag};var Ml={r:0,b:0,g:0},B0=new Ge,vd=new xe;vd.set(-1,0,0,0,1,0,0,0,1);function z0(i,t,e,n,s,r){let a=new ve(0),o=s===!0?0:1,l,c,h=null,f=0,d=null;function u(E){let L=E.isScene===!0?E.background:null;if(L&&L.isTexture){let T=E.backgroundBlurriness>0;L=t.get(L,T)}return L}function g(E){let L=!1,T=u(E);T===null?m(a,o):T&&T.isColor&&(m(T,1),L=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,r):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||L)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(E,L){let T=u(L);T&&T.isCubeTexture?(c===void 0&&(c=new Pe(new kn(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:xs(Mi.backgroundCube.uniforms),vertexShader:Mi.backgroundCube.vertexShader,fragmentShader:Mi.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(D,P,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=L.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(B0.makeRotationFromEuler(L.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(vd),c.material.toneMapped=De.getTransfer(T.colorSpace)!==Ve,(h!==T||f!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Pe(new _i(2,2),new xi({name:"BackgroundMaterial",uniforms:xs(Mi.background.uniforms),vertexShader:Mi.background.vertexShader,fragmentShader:Mi.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=L.backgroundIntensity,l.material.toneMapped=De.getTransfer(T.colorSpace)!==Ve,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||f!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,f=T.version,d=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function m(E,L){E.getRGB(Ml,Kc(i)),e.buffers.color.setClear(Ml.r,Ml.g,Ml.b,L,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(E,L=1){a.set(E),o=L,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,m(a,o)},render:g,addToRenderList:S,dispose:p}}function k0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(G,_,tt,b,z){let V=!1,O=f(G,b,tt,_);r!==O&&(r=O,c(r.object)),V=u(G,b,tt,z),V&&g(G,b,tt,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,T(G,_,tt,b),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(G){return i.bindVertexArray(G)}function h(G){return i.deleteVertexArray(G)}function f(G,_,tt,b){let z=b.wireframe===!0,V=n[_.id];V===void 0&&(V={},n[_.id]=V);let O=G.isInstancedMesh===!0?G.id:0,Mt=V[O];Mt===void 0&&(Mt={},V[O]=Mt);let at=Mt[tt.id];at===void 0&&(at={},Mt[tt.id]=at);let _t=at[z];return _t===void 0&&(_t=d(l()),at[z]=_t),_t}function d(G){let _=[],tt=[],b=[];for(let z=0;z<e;z++)_[z]=0,tt[z]=0,b[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:tt,attributeDivisors:b,object:G,attributes:{},index:null}}function u(G,_,tt,b){let z=r.attributes,V=_.attributes,O=0,Mt=tt.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let ct=z[at],Dt=V[at];if(Dt===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(Dt=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(Dt=G.instanceColor)),ct===void 0||ct.attribute!==Dt||Dt&&ct.data!==Dt.data)return!0;O++}return r.attributesNum!==O||r.index!==b}function g(G,_,tt,b){let z={},V=_.attributes,O=0,Mt=tt.getAttributes();for(let at in Mt)if(Mt[at].location>=0){let ct=V[at];ct===void 0&&(at==="instanceMatrix"&&G.instanceMatrix&&(ct=G.instanceMatrix),at==="instanceColor"&&G.instanceColor&&(ct=G.instanceColor));let Dt={};Dt.attribute=ct,ct&&ct.data&&(Dt.data=ct.data),z[at]=Dt,O++}r.attributes=z,r.attributesNum=O,r.index=b}function S(){let G=r.newAttributes;for(let _=0,tt=G.length;_<tt;_++)G[_]=0}function m(G){p(G,0)}function p(G,_){let tt=r.newAttributes,b=r.enabledAttributes,z=r.attributeDivisors;tt[G]=1,b[G]===0&&(i.enableVertexAttribArray(G),b[G]=1),z[G]!==_&&(i.vertexAttribDivisor(G,_),z[G]=_)}function E(){let G=r.newAttributes,_=r.enabledAttributes;for(let tt=0,b=_.length;tt<b;tt++)_[tt]!==G[tt]&&(i.disableVertexAttribArray(tt),_[tt]=0)}function L(G,_,tt,b,z,V,O){O===!0?i.vertexAttribIPointer(G,_,tt,z,V):i.vertexAttribPointer(G,_,tt,b,z,V)}function T(G,_,tt,b){S();let z=b.attributes,V=tt.getAttributes(),O=_.defaultAttributeValues;for(let Mt in V){let at=V[Mt];if(at.location>=0){let _t=z[Mt];if(_t===void 0&&(Mt==="instanceMatrix"&&G.instanceMatrix&&(_t=G.instanceMatrix),Mt==="instanceColor"&&G.instanceColor&&(_t=G.instanceColor)),_t!==void 0){let ct=_t.normalized,Dt=_t.itemSize,se=t.get(_t);if(se===void 0)continue;let ot=se.buffer,zt=se.type,Wt=se.bytesPerElement,te=zt===i.INT||zt===i.UNSIGNED_INT||_t.gpuType===Bo;if(_t.isInterleavedBufferAttribute){let Ht=_t.data,ee=Ht.isInterleavedBuffer===!0?Ht.stride:Ht.itemSize,Oe=_t.offset;if(Ht.isInstancedInterleavedBuffer||Ht.isInstancedBufferAttribute){for(let ae=0;ae<at.locationSize;ae++)p(at.location+ae,Ht.meshPerAttribute);G.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let ae=0;ae<at.locationSize;ae++)m(at.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let ae=0;ae<at.locationSize;ae++)L(at.location+ae,Dt/at.locationSize,zt,ct,ee*Wt,(Oe+Dt/at.locationSize*ae)*Wt,te)}else{if(_t.isInstancedBufferAttribute){for(let Ht=0;Ht<at.locationSize;Ht++)p(at.location+Ht,_t.meshPerAttribute);G.isInstancedMesh!==!0&&b._maxInstanceCount===void 0&&(b._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Ht=0;Ht<at.locationSize;Ht++)m(at.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,ot);for(let Ht=0;Ht<at.locationSize;Ht++)L(at.location+Ht,Dt/at.locationSize,zt,ct,Dt*Wt,Dt/at.locationSize*Ht*Wt,te)}}else if(O!==void 0){let ct=O[Mt];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(at.location,ct);break;case 3:i.vertexAttrib3fv(at.location,ct);break;case 4:i.vertexAttrib4fv(at.location,ct);break;default:i.vertexAttrib1fv(at.location,ct)}}}}E()}function D(){J();for(let G in n){let _=n[G];for(let tt in _){let b=_[tt];for(let z in b){let V=b[z];for(let O in V)h(V[O].object),delete V[O];delete b[z]}}delete n[G]}}function P(G){if(n[G.id]===void 0)return;let _=n[G.id];for(let tt in _){let b=_[tt];for(let z in b){let V=b[z];for(let O in V)h(V[O].object),delete V[O];delete b[z]}}delete n[G.id]}function x(G){for(let _ in n){let tt=n[_];for(let b in tt){let z=tt[b];if(z[G.id]===void 0)continue;let V=z[G.id];for(let O in V)h(V[O].object),delete V[O];delete z[G.id]}}}function w(G){for(let _ in n){let tt=n[_],b=G.isInstancedMesh===!0?G.id:0,z=tt[b];if(z!==void 0){for(let V in z){let O=z[V];for(let Mt in O)h(O[Mt].object),delete O[Mt];delete z[V]}delete tt[b],Object.keys(tt).length===0&&delete n[_]}}}function J(){B(),a=!0,r!==s&&(r=s,c(r.object))}function B(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:J,resetDefaultState:B,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:m,disableUnusedAttributes:E}}function G0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let u=0;u<h;u++)d+=c[u];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function H0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==ai&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==In&&x!==Jn&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(ue("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&ue("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&ue("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),L=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=i.getParameter(i.MAX_SAMPLES),P=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:u,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:E,maxVaryings:L,maxFragmentUniforms:T,maxSamples:D,samples:P}}function V0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new ii,o=new xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let u=f.length!==0||d||n!==0||s;return s=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){let g=f.clippingPlanes,S=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,L=E*4,T=p.clippingState||null;l.value=T,T=h(g,d,L,u);for(let D=0;D!==L;++D)T[D]=e[D];p.clippingState=T,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,g){let S=f!==null?f.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=u+S*4,E=d.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<p)&&(m=new Float32Array(p));for(let L=0,T=u;L!==S;++L,T+=4)a.copy(f[L]).applyMatrix4(E,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var pa=class extends zn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:an,blending:ps});r.uniforms.tEquirect.value=e;let a=new Pe(s,r),o=e.minFilter;return e.minFilter===Di&&(e.minFilter=Rn),new Zs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ku=256,W0=3,X0=20,yd=256,Md=16,q0=3,Y0=new W,Z0=new ve,nr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new Pe(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Y0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,d=l.autoClearColor,u=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor(Z0));let m=new Zs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=f,l.autoClearColor=d,l.autoClearDepth=u,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=td(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ju(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Ku,Hu(t))}_fromTexture(t,e){t.mapping===gs||t.mapping===Ks?this._setSize(t.image.length===0?Ku:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Qu(t,!1,!1),n=Math.log2(t)-W0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Qu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===gs||t.mapping===Ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=td()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ju()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=J0(),this._integrationMaterial=$0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Md);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-q0)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(yd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=K0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function Qu(i,t,e){return new pa(i,{minFilter:Di,generateMipmaps:t,type:ri,colorSpace:Ar,depthBuffer:e})}function ma(i,t,e){return new xi({name:i,uniforms:t,vertexShader:Re.cube_vert,fragmentShader:e,side:an,blending:ps,depthTest:!1,depthWrite:!1})}function J0(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yd}u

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
	`)}function $0(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Md}},`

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
	`)}function K0(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${X0}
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
	`)}function ju(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function td(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Q0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,u=!1){return d==null?null:u?a(d):r(d)}function r(d){if(d&&d.isTexture){let u=d.mapping;if(u===Qs||u===Fo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new pa(g.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let u=d.mapping,g=u===Qs||u===Fo,S=u===gs||u===Ks;if(g||S){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new nr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let E=d.image;return g&&E&&E.height>0||S&&E&&l(E)?(n===null&&(n=new nr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,u){return u===Qs?d.mapping=gs:u===Fo&&(d.mapping=Ks),d}function l(d){let u=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&u++;return u===g}function c(d){let u=d.target;u.removeEventListener("dispose",c);let g=t.get(u);g!==void 0&&(t.delete(u),g.dispose())}function h(d){let u=d.target;u.removeEventListener("dispose",h);let g=e.get(u);g!==void 0&&(e.delete(u),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function j0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&br("WebGLRenderer: "+n+" extension not supported."),s}}}function tg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function f(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let E=S!==null?S.array.length:m.array.length/3-1,L=m.count>=65535?Nr:Dr,T=new L(Math.ceil(E/3)*6,1),D=T.array;if(S!==null){let x=S.array;p=S.version;for(let w=0,J=0;w<E;w+=3){let B=x[w+0],G=x[w+1],_=x[w+2];D[J++]=B,D[J++]=G,D[J++]=G,D[J++]=_,D[J++]=_,D[J++]=B}}else{p=m.version;for(let x=0,w=0;x<E;x+=3){let J=x+0,B=x+1,G=x+2;D[w++]=J,D[w++]=B,D[w++]=B,D[w++]=G,D[w++]=G,D[w++]=J}}T.version=p;let P=r.get(g);P&&t.remove(P),r.set(g,T)}function d(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&f(g)}else f(g);return r.get(g)}function u(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:u}}function eg(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,u){u!==0&&(i.drawElementsInstanced(n,d,r,f*a,u),e.update(d,n,u))}function h(f,d,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,u);let S=0;for(let m=0;m<u;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function ng(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ge("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function ig(i,t,e){let n=new WeakMap,s=new Ke;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==f){let J=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",J)};d!==void 0&&d.texture.dispose();let u=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],L=0;u===!0&&(L=1),g===!0&&(L=2),S===!0&&(L=3);let T=o.attributes.position.count*L,D=1;T>t.maxTextureSize&&(D=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let P=new Float32Array(T*D*4*f),x=new Ir(P,T,D,f);x.type=Jn,x.needsUpdate=!0;let w=L*4;for(let B=0;B<f;B++){let G=m[B],_=p[B],tt=E[B],b=T*D*4*B;for(let z=0;z<G.count;z++){let V=z*w;u===!0&&(s.fromBufferAttribute(G,z),P[b+V+0]=s.x,P[b+V+1]=s.y,P[b+V+2]=s.z,P[b+V+3]=0),g===!0&&(s.fromBufferAttribute(_,z),P[b+V+4]=s.x,P[b+V+5]=s.y,P[b+V+6]=s.z,P[b+V+7]=0),S===!0&&(s.fromBufferAttribute(tt,z),P[b+V+8]=s.x,P[b+V+9]=s.y,P[b+V+10]=s.z,P[b+V+11]=tt.itemSize===4?s.w:1)}}d={count:f,texture:x,size:new Bt(T,D)},n.set(o,d),o.addEventListener("dispose",J)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let S=0;S<c.length;S++)u+=c[S];let g=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function sg(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,d=t.get(c,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==h&&(u.update(),r.set(u,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var rg={[Pc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Dc]:"CINEON_TONE_MAPPING",[ia]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Nc]:"CUSTOM_TONE_MAPPING"};function ag(i,t,e,n,s,r){let a=new zn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new ze([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ze([0,2,0,0,2,0],2));let f=new Mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Pe(h,f),u=new ea(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,E=null,L=[],T=!1;this.setSize=function(D,P){a.setSize(D,P),o!==null&&o.setSize(D,P),l!==null&&l.setSize(D,P);for(let x=0;x<L.length;x++){let w=L[x];w.setSize&&w.setSize(D,P)}},this.setEffects=function(D){L=D,T=L.length>0&&L[0].isRenderPass===!0;let P=a.width,x=a.height;L.length>0&&o===null&&(o=new zn(P,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}),l=new zn(P,x,{type:ri,depthBuffer:!1,stencilBuffer:!1}));let w=s===!0&&L.some(J=>J.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&c===null&&(c=new Ii(P,x),r===!0&&(c.format=Ni,c.type=_s)),a.dispose(),a.depthTexture=w?c:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let J=0;J<L.length;J++){let B=L[J];B.setSize&&B.setSize(P,x),w&&B.needsDepthTexture===!0&&B.setDepthTexture&&B.setDepthTexture(c)}},this.begin=function(D,P){if(m||D.toneMapping===vi&&L.length===0)return!1;if(E=P,P!==null){let x=P.width,w=P.height;(a.width!==x||a.height!==w)&&this.setSize(x,w)}return T===!1&&D.setRenderTarget(a),p=D.toneMapping,D.toneMapping=vi,!0},this.hasRenderPass=function(){return T},this.end=function(D,P){D.toneMapping=p,m=!0;let x=a,w=o;for(let J=0;J<L.length;J++){let B=L[J];B.enabled!==!1&&(B.render(D,w,x,P),B.needsSwap!==!1&&(x=w,w=w===o?l:o))}if(g!==D.outputColorSpace||S!==D.toneMapping){g=D.outputColorSpace,S=D.toneMapping,f.defines={},De.getTransfer(g)===Ve&&(f.defines.SRGB_TRANSFER="");let J=rg[S];J&&(f.defines[J]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=x.texture,D.setRenderTarget(E),D.render(d,u),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var Sd=new Cn,bd=new Ii(1,1),Ed=new Br(1),Td=new Ir,wd=new uo,Ad=new Fr,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function ir(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function on(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ln(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function El(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function og(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function lg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2fv(this.addr,t),ln(e,t)}}function cg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(on(e,t))return;i.uniform3fv(this.addr,t),ln(e,t)}}function hg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4fv(this.addr,t),ln(e,t)}}function ug(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),ln(e,n)}}function dg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),ln(e,n)}}function fg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(on(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ln(e,t)}else{if(on(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),ln(e,n)}}function pg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2iv(this.addr,t),ln(e,t)}}function gg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3iv(this.addr,t),ln(e,t)}}function _g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4iv(this.addr,t),ln(e,t)}}function xg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function vg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(on(e,t))return;i.uniform2uiv(this.addr,t),ln(e,t)}}function yg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(on(e,t))return;i.uniform3uiv(this.addr,t),ln(e,t)}}function Mg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(on(e,t))return;i.uniform4uiv(this.addr,t),ln(e,t)}}function Tl(i){return i.version===0&&(i.compareFunction=qc,i.needsUpdate=!0),i}function Sg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Tl(bd):r=Sd,e.setTexture2D(t||r,s)}function bg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||wd,s)}function Eg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Tl(Ed):r=Ad,e.setTextureCube(t||r,s)}function Tg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Td,s)}function wg(i){switch(i){case 5126:return og;case 35664:return lg;case 35665:return cg;case 35666:return hg;case 35674:return ug;case 35675:return dg;case 35676:return fg;case 5124:case 35670:return pg;case 35667:case 35671:return mg;case 35668:case 35672:return gg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return vg;case 36295:return yg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return Sg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Eg;case 36289:case 36303:case 36311:case 36292:return Tg}}function Ag(i,t){i.uniform1fv(this.addr,t)}function Rg(i,t){let e=ir(t,this.size,2);i.uniform2fv(this.addr,e)}function Cg(i,t){let e=ir(t,this.size,3);i.uniform3fv(this.addr,e)}function Ig(i,t){let e=ir(t,this.size,4);i.uniform4fv(this.addr,e)}function Pg(i,t){let e=ir(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Lg(i,t){let e=ir(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Dg(i,t){let e=ir(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ng(i,t){i.uniform1iv(this.addr,t)}function Ug(i,t){i.uniform2iv(this.addr,t)}function Fg(i,t){i.uniform3iv(this.addr,t)}function Og(i,t){i.uniform4iv(this.addr,t)}function Bg(i,t){i.uniform1uiv(this.addr,t)}function zg(i,t){i.uniform2uiv(this.addr,t)}function kg(i,t){i.uniform3uiv(this.addr,t)}function Gg(i,t){i.uniform4uiv(this.addr,t)}function Hg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Tl(bd):a=Sd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Vg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||wd,r[a])}function Wg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Tl(Ed):a=Ad;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Xg(i,t,e){let n=this.cache,s=t.length,r=El(e,s);on(n,r)||(i.uniform1iv(this.addr,r),ln(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Td,r[a])}function qg(i){switch(i){case 5126:return Ag;case 35664:return Rg;case 35665:return Cg;case 35666:return Ig;case 35674:return Pg;case 35675:return Lg;case 35676:return Dg;case 5124:case 35670:return Ng;case 35667:case 35671:return Ug;case 35668:case 35672:return Fg;case 35669:case 35673:return Og;case 5125:return Bg;case 36294:return zg;case 36295:return kg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Hg;case 35679:case 36299:case 36307:return Vg;case 35680:case 36300:case 36308:case 36293:return Wg;case 36289:case 36303:case 36311:case 36292:return Xg}}var ih=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=wg(e.type)}},sh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=qg(e.type)}},rh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eh=/(\w+)(\])?(\[|\.)?/g;function ad(i,t){i.seq.push(t),i.map[t.id]=t}function Yg(i,t,e){let n=i.name,s=n.length;for(eh.lastIndex=0;;){let r=eh.exec(n),a=eh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ad(e,c===void 0?new ih(o,i,t):new sh(o,i,t));break}else{let f=e.map[o];f===void 0&&(f=new rh(o),ad(e,f)),e=f}}}var er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Yg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function od(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zg=37297,Jg=0;function $g(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var ld=new xe;function Kg(i){De._getMatrix(ld,De.workingColorSpace,i);let t=`mat3( ${ld.elements.map(e=>e.toFixed(4))} )`;switch(De.getTransfer(i)){case Rr:return[t,"LinearTransferOETF"];case Ve:return[t,"sRGBTransferOETF"];default:return ue("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function cd(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+$g(i.getShaderSource(t),o)}else return r}function Qg(i,t){let e=Kg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var jg={[Pc]:"Linear",[Lc]:"Reinhard",[Dc]:"Cineon",[ia]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Nc]:"Custom"};function t_(i,t){let e=jg[t];return e===void 0?(ue("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Sl=new W;function e_(){De.getLuminanceCoefficients(Sl);let i=Sl.x.toFixed(4),t=Sl.y.toFixed(4),e=Sl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function i_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function fa(i){return i!==""}function hd(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ud(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r_=/^[ \t]*#include +<([\w\d./]+)>/gm;function ah(i){return i.replace(r_,a_)}function a_(i,t){let e=Re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ah(e)}var o_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dd(i){return i.replace(o_,l_)}function l_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fd(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var c_={[fs]:"SHADOWMAP_TYPE_PCF",[Js]:"SHADOWMAP_TYPE_VSM"};function h_(i){return c_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var u_={[Ks]:"ENVMAP_MODE_REFRACTION"};function d_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":u_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var f_={[Uo]:"ENVMAP_BLENDING_MULTIPLY",[wu]:"ENVMAP_BLENDING_MIX",[Au]:"ENVMAP_BLENDING_ADD"};function p_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":f_[i.combine]||"ENVMAP_BLENDING_NONE"}function m_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=h_(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=d_(e),f=p_(e),d=n_(e),u=i_(r),g=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(fa).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(fa).join(`
`),m.length>0&&(m+=`
`)):(S=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),m=[fd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Re.tonemapping_pars_fragment:"",e.toneMapping!==vi?t_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Re.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),e_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(fa).join(`
`)),a=ah(a),a=hd(a,e),a=ud(a,e),o=ah(o),o=hd(o,e),o=ud(o,e),a=dd(a),o=dd(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=p+S+a,L=p+m+o,T=od(s,s.VERTEX_SHADER,E),D=od(s,s.FRAGMENT_SHADER,L);s.attachShader(g,T),s.attachShader(g,D),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(B){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(g)||"",_=s.getShaderInfoLog(T)||"",tt=s.getShaderInfoLog(D)||"",b=G.trim(),z=_.trim(),V=tt.trim(),O=!0,Mt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,T,D);else{let at=cd(s,T,"vertex"),_t=cd(s,D,"fragment");ge("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+b+`
`+at+`
`+_t)}else b!==""?ue("WebGLProgram: Program Info Log:",b):(z===""||V==="")&&(Mt=!1);Mt&&(B.diagnostics={runnable:O,programLog:b,vertexShader:{log:z,prefix:S},fragmentShader:{log:V,prefix:m}})}s.deleteShader(T),s.deleteShader(D),x=new er(s,g),w=s_(s,g)}let x;this.getUniforms=function(){return x===void 0&&P(this),x};let w;this.getAttributes=function(){return w===void 0&&P(this),w};let J=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=s.getProgramParameter(g,Zg)),J},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Jg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=D,this}var g_=0,oh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new lh(t),e.set(t,n)),n}},lh=class{constructor(t){this.id=g_++,this.code=t,this.usedTimes=0}};function __(i){return i===ji||i===ca||i===ha}function x_(i,t,e,n,s,r){let a=new Pr,o=new oh,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,J,B,G,_){let tt=B.fog,b=G.geometry,z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?B.environment:null,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,O=t.get(x.envMap||z,V),Mt=d[x.type],at=n.precision;x.precision!==null&&(at=n.getMaxPrecision(x.precision),at!==x.precision&&ue("WebGLProgram.getParameters:",x.precision,"not supported, using",at,"instead."));let _t=b.morphAttributes.position||b.morphAttributes.normal||b.morphAttributes.color,ct=_t!==void 0?_t.length:0,Dt=0;b.morphAttributes.position!==void 0&&(Dt=1),b.morphAttributes.normal!==void 0&&(Dt=2),b.morphAttributes.color!==void 0&&(Dt=3);let se,ot,zt,Wt;if(Mt){let Nt=Mi[Mt];se=Nt.vertexShader,ot=Nt.fragmentShader}else{se=x.vertexShader,ot=x.fragmentShader;let Nt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Nt,ce),zt=Nt.id,Wt=ce.id}let te=i.getRenderTarget(),Ht=i.state.buffers.depth.getReversed(),ee=G.isInstancedMesh===!0,Oe=G.isBatchedMesh===!0,ae=!!x.map,Se=!!x.matcap,Te=!!O,mt=Te&&O.isPMREMTexture===!0,Tt=!!x.aoMap,Lt=!!x.lightMap,Xt=!!x.bumpMap&&x.wireframe===!1,Rt=!!x.normalMap,ye=!!x.displacementMap,Gt=!!x.emissiveMap,Me=!!x.metalnessMap,Ce=!!x.roughnessMap,Ie=x.anisotropy>0,k=x.clearcoat>0,Qe=x.diffuseRoughness>0,oe=x.dispersion>0,He=x.retroreflectivity>0,Ot=x.iridescence>0,ne=x.sheen>0,jt=x.transmission>0,de=Ie&&!!x.anisotropyMap,I=k&&!!x.clearcoatMap,y=k&&!!x.clearcoatNormalMap,Y=k&&!!x.clearcoatRoughnessMap,yt=Qe&&!!x.diffuseRoughnessMap,dt=Ot&&!!x.iridescenceMap,wt=Ot&&!!x.iridescenceThicknessMap,At=ne&&!!x.sheenColorMap,ht=ne&&!!x.sheenRoughnessMap,ut=!!x.specularMap,Ct=!!x.specularColorMap,N=!!x.specularIntensityMap,pt=jt&&!!x.transmissionMap,lt=jt&&!!x.thicknessMap,It=!!x.gradientMap,Et=!!x.alphaMap,Pt=x.alphaTest>0,Qt=!!x.alphaHash,we=!!x.extensions,vt=vi;x.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(vt=i.toneMapping);let ie=mt?O.isCompressedCubeTexture?O.image[0].mipmaps:O.mipmaps:null,le={shaderID:Mt,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:ot,defines:x.defines,customVertexShaderID:zt,customFragmentShaderID:Wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:at,batching:Oe,batchingColor:Oe&&G._colorsTexture!==null,instancing:ee,instancingColor:ee&&G.instanceColor!==null,instancingMorph:ee&&G.morphTexture!==null,outputColorSpace:te===null?i.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:De.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ae,matcap:Se,envMap:Te,envMapMode:Te&&O.mapping,envMapPMREM:mt,envMapMaxLod:mt?ie.length-1:null,envMapSize:mt?ie[0].width:null,aoMap:Tt,lightMap:Lt,bumpMap:Xt,normalMap:Rt,displacementMap:ye,emissiveMap:Gt,normalMapObjectSpace:Rt&&x.normalMapType===Iu,normalMapTangentSpace:Rt&&x.normalMapType===ua,packedNormalMap:Rt&&x.normalMapType===ua&&__(x.normalMap.format),metalnessMap:Me,roughnessMap:Ce,anisotropy:Ie,anisotropyMap:de,clearcoat:k,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:Y,diffuseRoughness:Qe,diffuseRoughnessMap:yt,dispersion:oe,retroreflection:He,iridescence:Ot,iridescenceMap:dt,iridescenceThicknessMap:wt,sheen:ne,sheenColorMap:At,sheenRoughnessMap:ht,specularMap:ut,specularColorMap:Ct,specularIntensityMap:N,transmission:jt,transmissionMap:pt,thicknessMap:lt,gradientMap:It,opaque:x.transparent===!1&&x.blending===$s&&x.alphaToCoverage===!1,alphaMap:Et,alphaTest:Pt,alphaHash:Qt,combine:x.combine,mapUv:ae&&u(x.map.channel),aoMapUv:Tt&&u(x.aoMap.channel),lightMapUv:Lt&&u(x.lightMap.channel),bumpMapUv:Xt&&u(x.bumpMap.channel),normalMapUv:Rt&&u(x.normalMap.channel),displacementMapUv:ye&&u(x.displacementMap.channel),emissiveMapUv:Gt&&u(x.emissiveMap.channel),metalnessMapUv:Me&&u(x.metalnessMap.channel),roughnessMapUv:Ce&&u(x.roughnessMap.channel),anisotropyMapUv:de&&u(x.anisotropyMap.channel),clearcoatMapUv:I&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:yt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:dt&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:At&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:ht&&u(x.sheenRoughnessMap.channel),specularMapUv:ut&&u(x.specularMap.channel),specularColorMapUv:Ct&&u(x.specularColorMap.channel),specularIntensityMapUv:N&&u(x.specularIntensityMap.channel),transmissionMapUv:pt&&u(x.transmissionMap.channel),thicknessMapUv:lt&&u(x.thicknessMap.channel),alphaMapUv:Et&&u(x.alphaMap.channel),vertexTangents:!!b.attributes.tangent&&(Rt||Ie),vertexNormals:!!b.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!b.attributes.color&&b.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!b.attributes.uv&&(ae||Et),fog:!!tt,useFog:x.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||b.attributes.normal===void 0&&Rt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Ht,skinning:G.isSkinnedMesh===!0,hasPositionAttribute:b.attributes.position!==void 0,morphTargets:b.morphAttributes.position!==void 0,morphNormals:b.morphAttributes.normal!==void 0,morphColors:b.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Dt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:_.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&J.length>0,shadowMapType:i.shadowMap.type,toneMapping:vt,decodeVideoTexture:ae&&x.map.isVideoTexture===!0&&De.getTransfer(x.map.colorSpace)===Ve,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&De.getTransfer(x.emissiveMap.colorSpace)===Ve,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===fn,flipSided:x.side===an,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:we&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&x.extensions.multiDraw===!0||Oe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return le.vertexUv1s=l.has(1),le.vertexUv2s=l.has(2),le.vertexUv3s=l.has(3),l.clear(),le}function S(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let J in x.defines)w.push(J),w.push(x.defines[J]);return x.isRawShaderMaterial===!1&&(m(w,x),p(w,x),w.push(i.outputColorSpace)),w.push(x.customProgramCacheKey),w.join()}function m(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbes),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function p(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function E(x){let w=d[x.type],J;if(w){let B=Mi[w];J=Zu.clone(B.uniforms)}else J=x.uniforms;return J}function L(x,w){let J=h.get(w);return J!==void 0?++J.usedTimes:(J=new m_(i,w,x,s),c.push(J),h.set(w,J)),J}function T(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function D(x){o.remove(x)}function P(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:E,acquireProgram:L,releaseProgram:T,releaseShaderCache:D,programs:c,dispose:P}}function v_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function y_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function pd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function md(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let u=0;return d.isInstancedMesh&&(u+=2),d.isSkinnedMesh&&(u+=1),u}function o(d,u,g,S,m,p){let E=i[t];return E===void 0?(E={id:d.id,object:d,geometry:u,material:g,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[t]=E):(E.id=d.id,E.object=d,E.geometry=u,E.material=g,E.materialVariant=a(d),E.groupOrder=S,E.renderOrder=d.renderOrder,E.z=m,E.group=p),t++,E}function l(d,u,g,S,m,p,E){E.reversedDepth===!0&&(m=-m);let L=o(d,u,g,S,m,p);g.transmission>0?n.push(L):g.transparent===!0?s.push(L):e.push(L)}function c(d,u,g,S,m,p){let E=o(d,u,g,S,m,p);g.transmission>0?n.unshift(E):g.transparent===!0?s.unshift(E):e.unshift(E)}function h(d,u){e.length>1&&e.sort(d||y_),n.length>1&&n.sort(u||pd),s.length>1&&s.sort(u||pd)}function f(){for(let d=t,u=i.length;d<u;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function M_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new md,i.set(n,[a])):s>=r.length?(a=new md,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function S_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new ve};break;case"SpotLight":e={position:new W,direction:new W,color:new ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new ve,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new ve,groundColor:new ve};break;case"RectAreaLight":e={color:new ve,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function b_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Bt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var E_=0;function T_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function w_(i){let t=new S_,e=b_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let s=new W,r=new Ge,a=new Ge;function o(c){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,g=0,S=0,m=0,p=0,E=0,L=0,T=0,D=0,P=0,x=0,w=0,J=0,B=0;c.sort(T_);for(let _=0,tt=c.length;_<tt;_++){let b=c[_],z=b.color,V=b.intensity,O=b.distance,Mt=null;if(b.shadow&&b.shadow.map&&(b.shadow.map.texture.format===ji?Mt=b.shadow.map.texture:Mt=b.shadow.map.depthTexture||b.shadow.map.texture),b.isAmbientLight)h+=z.r*V,f+=z.g*V,d+=z.b*V;else if(b.isLightProbe){for(let at=0;at<9;at++)n.probe[at].addScaledVector(b.sh.coefficients[at],V);B++}else if(b.isSunLight){let at=t.get(b);if(at.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let _t=b.shadow,ct=e.get(b);ct.shadowIntensity=_t.intensity,ct.shadowBias=_t.bias,ct.shadowNormalBias=_t.normalBias,ct.shadowRadius=_t.radius,ct.shadowMapSize.copy(_t.mapSize).multiply(_t.getFrameExtents()),n.sunShadow[g]=ct,n.sunShadowMap[g]=Mt;let Dt=_t.getViewportCount();for(let se=0;se<Dt;se++)n.sunShadowMatrix[S+se]=_t.getMatrix(se),n.sunShadowCascade[S+se]=_t._cascadeData[se];S+=Dt,g++}n.sun[u]=at,u++}else if(b.isDirectionalLight){let at=t.get(b);if(at.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let _t=b.shadow,ct=e.get(b);ct.shadowIntensity=_t.intensity,ct.shadowBias=_t.bias,ct.shadowNormalBias=_t.normalBias,ct.shadowRadius=_t.radius,ct.shadowMapSize=_t.mapSize,n.directionalShadow[m]=ct,n.directionalShadowMap[m]=Mt,n.directionalShadowMatrix[m]=b.shadow.matrix,D++}n.directional[m]=at,m++}else if(b.isSpotLight){let at=t.get(b);at.position.setFromMatrixPosition(b.matrixWorld),at.color.copy(z).multiplyScalar(V),at.distance=O,at.coneCos=Math.cos(b.angle),at.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),at.decay=b.decay,n.spot[E]=at;let _t=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,_t.updateMatrices(b),b.castShadow&&J++),n.spotLightMatrix[E]=_t.matrix,b.castShadow){let ct=e.get(b);ct.shadowIntensity=_t.intensity,ct.shadowBias=_t.bias,ct.shadowNormalBias=_t.normalBias,ct.shadowRadius=_t.radius,ct.shadowMapSize=_t.mapSize,n.spotShadow[E]=ct,n.spotShadowMap[E]=Mt,x++}E++}else if(b.isRectAreaLight){let at=t.get(b);at.color.copy(z).multiplyScalar(V),at.halfWidth.set(b.width*.5,0,0),at.halfHeight.set(0,b.height*.5,0),n.rectArea[L]=at,L++}else if(b.isPointLight){let at=t.get(b);if(at.color.copy(b.color).multiplyScalar(b.intensity),at.distance=b.distance,at.decay=b.decay,b.castShadow){let _t=b.shadow,ct=e.get(b);ct.shadowIntensity=_t.intensity,ct.shadowBias=_t.bias,ct.shadowNormalBias=_t.normalBias,ct.shadowRadius=_t.radius,ct.shadowMapSize=_t.mapSize,ct.shadowCameraNear=_t.camera.near,ct.shadowCameraFar=_t.camera.far,n.pointShadow[p]=ct,n.pointShadowMap[p]=Mt,n.pointShadowMatrix[p]=b.shadow.matrix,P++}n.point[p]=at,p++}else if(b.isHemisphereLight){let at=t.get(b);at.skyColor.copy(b.color).multiplyScalar(V),at.groundColor.copy(b.groundColor).multiplyScalar(V),n.hemi[T]=at,T++}}L>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Vt.LTC_FLOAT_1,n.rectAreaLTC2=Vt.LTC_FLOAT_2):(n.rectAreaLTC1=Vt.LTC_HALF_1,n.rectAreaLTC2=Vt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let G=n.hash;(G.sunLength!==u||G.directionalLength!==m||G.pointLength!==p||G.spotLength!==E||G.rectAreaLength!==L||G.hemiLength!==T||G.numSunShadows!==g||G.numDirectionalShadows!==D||G.numPointShadows!==P||G.numSpotShadows!==x||G.numSpotMaps!==w||G.numLightProbes!==B)&&(n.sun.length=u,n.directional.length=m,n.spot.length=E,n.rectArea.length=L,n.point.length=p,n.hemi.length=T,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=D,n.directionalShadowMap.length=D,n.directionalShadowMatrix.length=D,n.pointShadow.length=P,n.pointShadowMap.length=P,n.pointShadowMatrix.length=P,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-J,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=J,n.numLightProbes=B,G.sunLength=u,G.directionalLength=m,G.pointLength=p,G.spotLength=E,G.rectAreaLength=L,G.hemiLength=T,G.numSunShadows=g,G.numDirectionalShadows=D,G.numPointShadows=P,G.numSpotShadows=x,G.numSpotMaps=w,G.numLightProbes=B,n.version=E_++)}function l(c,h){let f=0,d=0,u=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let E=0,L=c.length;E<L;E++){let T=c[E];if(T.isSunLight){let D=n.sun[f];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(p),f++}else if(T.isDirectionalLight){let D=n.directional[d];D.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),d++}else if(T.isSpotLight){let D=n.spot[g];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(p),D.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),D.direction.sub(s),D.direction.transformDirection(p),g++}else if(T.isRectAreaLight){let D=n.rectArea[S];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(p),a.identity(),r.copy(T.matrixWorld),r.premultiply(p),a.extractRotation(r),D.halfWidth.set(T.width*.5,0,0),D.halfHeight.set(0,T.height*.5,0),D.halfWidth.applyMatrix4(a),D.halfHeight.applyMatrix4(a),S++}else if(T.isPointLight){let D=n.point[u];D.position.setFromMatrixPosition(T.matrixWorld),D.position.applyMatrix4(p),u++}else if(T.isHemisphereLight){let D=n.hemi[m];D.direction.setFromMatrixPosition(T.matrixWorld),D.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function gd(i){let t=new w_(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function o(f){n.push(f)}function l(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function A_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new gd(i),t.set(s,[o])):r>=a.length?(o=new gd(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var R_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,C_=`uniform sampler2D shadow_pass;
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
}`,I_=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],P_=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],_d=new Ge,da=new W,nh=new W;function L_(i,t,e){let n=new Zi,s=new Bt,r=new Bt,a=new Ke,o=new So,l=new bo,c={},h=e.maxTextureSize,f={[Qi]:an,[an]:Qi,[fn]:fn},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Bt},radius:{value:4}},vertexShader:R_,fragmentShader:C_}),u=d.clone();u.defines.HORIZONTAL_PASS=1;let g=new dn;g.setAttribute("position",new yn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Pe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fs;let p=this.type;this.render=function(P,x,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;this.type===ou&&(ue("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fs);let J=i.getRenderTarget(),B=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),_=i.state;_.setBlending(ps),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let tt=p!==this.type;tt&&x.traverse(function(b){b.material&&(Array.isArray(b.material)?b.material.forEach(z=>z.needsUpdate=!0):b.material.needsUpdate=!0)});for(let b=0,z=P.length;b<z;b++){let V=P[b],O=V.shadow;if(O===void 0){ue("WebGLShadowMap:",V,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let Mt=O.getFrameExtents();s.multiply(Mt),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Mt.x),s.x=r.x*Mt.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Mt.y),s.y=r.y*Mt.y,O.mapSize.y=r.y));let at=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=at,O.map===null||tt===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Js){if(V.isPointLight){ue("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new zn(s.x,s.y,{format:ji,type:ri,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),O.map.texture.name=V.name+".shadowMap",O.map.depthTexture=new Ii(s.x,s.y,Jn),O.map.depthTexture.name=V.name+".shadowMapDepth",O.map.depthTexture.format=Ri,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn}else V.isPointLight?(O.map=new pa(s.x),O.map.depthTexture=new Br(s.x,si)):(O.map=new zn(s.x,s.y),O.map.depthTexture=new Ii(s.x,s.y,si)),O.map.depthTexture.name=V.name+".shadowMap",O.map.depthTexture.format=Ri,this.type===fs?(O.map.depthTexture.compareFunction=at?Xc:Wc,O.map.depthTexture.minFilter=Rn,O.map.depthTexture.magFilter=Rn):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=hn,O.map.depthTexture.magFilter=hn);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget!==!0&&(O.map.width!==s.x||O.map.height!==s.y)&&O.map.setSize(s.x,s.y);let _t=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();V.isPointLight!==!0&&O.updateMatrices(V,w);let ct=(O.camera.layers.mask&4294967294)!==0?O.camera.layers:w.layers;for(let Dt=0;Dt<_t;Dt++){let se=O.getCamera(Dt);if(V.isPointLight){let ot=O.camera,zt=O.matrix,Wt=V.distance||ot.far;Wt!==ot.far&&(ot.far=Wt,ot.updateProjectionMatrix()),da.setFromMatrixPosition(V.matrixWorld),ot.position.copy(da),nh.copy(ot.position),nh.add(I_[Dt]),ot.up.copy(P_[Dt]),ot.lookAt(nh),ot.updateMatrixWorld(),zt.makeTranslation(-da.x,-da.y,-da.z),_d.multiplyMatrices(ot.projectionMatrix,ot.matrixWorldInverse),O._frustum.setFromProjectionMatrix(_d,ot.coordinateSystem,ot.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,Dt),i.clear();else{Dt===0&&(i.setRenderTarget(O.map),i.clear());let ot=O.getViewport(Dt);a.set(r.x*ot.x,r.y*ot.y,r.x*ot.z,r.y*ot.w),_.viewport(a)}n=O.getFrustum(Dt),T(x,w,se,V,ct,this.type)}O.isPointLightShadow!==!0&&this.type===Js&&E(O,w),O.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(J,B,G)};function E(P,x){let w=t.update(S);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,u.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),P.mapPass===null?P.mapPass=new zn(s.x,s.y,{format:ji,type:ri}):(P.mapPass.width!==P.map.width||P.mapPass.height!==P.map.height)&&P.mapPass.setSize(P.map.width,P.map.height),d.uniforms.shadow_pass.value=P.map.depthTexture,d.uniforms.resolution.value.set(P.map.width,P.map.height),d.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(x,null,w,d,S,null),u.uniforms.shadow_pass.value=P.mapPass.texture,u.uniforms.resolution.value.set(P.map.width,P.map.height),u.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(x,null,w,u,S,null)}function L(P,x,w,J){let B=null,G=w.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(G!==void 0)B=G;else if(B=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let _=B.uuid,tt=x.uuid,b=c[_];b===void 0&&(b={},c[_]=b);let z=b[tt];z===void 0&&(z=B.clone(),b[tt]=z,x.addEventListener("dispose",D)),B=z}if(B.visible=x.visible,B.wireframe=x.wireframe,J===Js?B.side=x.shadowSide!==null?x.shadowSide:x.side:B.side=x.shadowSide!==null?x.shadowSide:f[x.side],B.alphaMap=x.alphaMap,B.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,B.map=x.map,B.clipShadows=x.clipShadows,B.clippingPlanes=x.clippingPlanes,B.clipIntersection=x.clipIntersection,B.displacementMap=x.displacementMap,B.displacementScale=x.displacementScale,B.displacementBias=x.displacementBias,B.wireframeLinewidth=x.wireframeLinewidth,B.linewidth=x.linewidth,w.isPointLight===!0&&B.isMeshDistanceMaterial===!0){let _=i.properties.get(B);_.light=w}return B}function T(P,x,w,J,B,G){if(P.visible===!1)return;if(P.layers.test(B)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&G===Js)&&(!P.frustumCulled||P.intersectsFrustum(n))){P.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,P.matrixWorld);let b=t.update(P),z=P.material;if(Array.isArray(z)){let V=b.groups;for(let O=0,Mt=V.length;O<Mt;O++){let at=V[O],_t=z[at.materialIndex];if(_t&&_t.visible){let ct=L(P,_t,J,G);P.onBeforeShadow(i,P,x,w,b,ct,at),i.renderBufferDirect(w,null,b,ct,P,at),P.onAfterShadow(i,P,x,w,b,ct,at)}}}else if(z.visible){let V=L(P,z,J,G);P.onBeforeShadow(i,P,x,w,b,V,null),i.renderBufferDirect(w,null,b,V,P,null),P.onAfterShadow(i,P,x,w,b,V,null)}}let tt=P.children;for(let b=0,z=tt.length;b<z;b++)T(tt[b],x,w,J,B,G)}function D(P){P.target.removeEventListener("dispose",D);for(let w in c){let J=c[w],B=P.target.uuid;B in J&&(J[B].dispose(),delete J[B])}}}function D_(i,t){function e(){let N=!1,pt=new Ke,lt=null,It=new Ke(0,0,0,0);return{setMask:function(Et){lt!==Et&&!N&&(i.colorMask(Et,Et,Et,Et),lt=Et)},setLocked:function(Et){N=Et},setClear:function(Et,Pt,Qt,we,vt){vt===!0&&(Et*=we,Pt*=we,Qt*=we),pt.set(Et,Pt,Qt,we),It.equals(pt)===!1&&(i.clearColor(Et,Pt,Qt,we),It.copy(pt))},reset:function(){N=!1,lt=null,It.set(-1,0,0,0)}}}function n(){let N=!1,pt=!1,lt=null,It=null,Et=null;return{setReversed:function(Pt){if(pt!==Pt){let Qt=t.get("EXT_clip_control");Pt?Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.ZERO_TO_ONE_EXT):Qt.clipControlEXT(Qt.LOWER_LEFT_EXT,Qt.NEGATIVE_ONE_TO_ONE_EXT),pt=Pt;let we=Et;Et=null,this.setClear(we)}},getReversed:function(){return pt},setTest:function(Pt){Pt?Ht(i.DEPTH_TEST):ee(i.DEPTH_TEST)},setMask:function(Pt){lt!==Pt&&!N&&(i.depthMask(Pt),lt=Pt)},setFunc:function(Pt){if(pt&&(Pt=Gu[Pt]),It!==Pt){switch(Pt){case ja:i.depthFunc(i.NEVER);break;case to:i.depthFunc(i.ALWAYS);break;case eo:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case no:i.depthFunc(i.EQUAL);break;case io:i.depthFunc(i.GEQUAL);break;case so:i.depthFunc(i.GREATER);break;case ro:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}It=Pt}},setLocked:function(Pt){N=Pt},setClear:function(Pt){Et!==Pt&&(Et=Pt,pt&&(Pt=1-Pt),i.clearDepth(Pt))},reset:function(){N=!1,lt=null,It=null,Et=null,pt=!1}}}function s(){let N=!1,pt=null,lt=null,It=null,Et=null,Pt=null,Qt=null,we=null,vt=null;return{setTest:function(ie){N||(ie?Ht(i.STENCIL_TEST):ee(i.STENCIL_TEST))},setMask:function(ie){pt!==ie&&!N&&(i.stencilMask(ie),pt=ie)},setFunc:function(ie,le,Nt){(lt!==ie||It!==le||Et!==Nt)&&(i.stencilFunc(ie,le,Nt),lt=ie,It=le,Et=Nt)},setOp:function(ie,le,Nt){(Pt!==ie||Qt!==le||we!==Nt)&&(i.stencilOp(ie,le,Nt),Pt=ie,Qt=le,we=Nt)},setLocked:function(ie){N=ie},setClear:function(ie){vt!==ie&&(i.clearStencil(ie),vt=ie)},reset:function(){N=!1,pt=null,lt=null,It=null,Et=null,Pt=null,Qt=null,we=null,vt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},f={},d={},u=new WeakMap,g=[],S=null,m=!1,p=null,E=null,L=null,T=null,D=null,P=null,x=null,w=new ve(0,0,0),J=0,B=!1,G=null,_=null,tt=null,b=null,z=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,Mt=0,at=i.getParameter(i.VERSION);at.indexOf("WebGL")!==-1?(Mt=parseFloat(/^WebGL (\d)/.exec(at)[1]),O=Mt>=1):at.indexOf("OpenGL ES")!==-1&&(Mt=parseFloat(/^OpenGL ES (\d)/.exec(at)[1]),O=Mt>=2);let _t=null,ct={},Dt=i.getParameter(i.SCISSOR_BOX),se=i.getParameter(i.VIEWPORT),ot=new Ke().fromArray(Dt),zt=new Ke().fromArray(se);function Wt(N,pt,lt,It){let Et=new Uint8Array(4),Pt=i.createTexture();i.bindTexture(N,Pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Qt=0;Qt<lt;Qt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,It,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(pt+Qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return Pt}let te={};te[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),te[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),te[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Ht(i.DEPTH_TEST),a.setFunc(zs),Xt(!1),Rt(Tc),Ht(i.CULL_FACE),Tt(ps);function Ht(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function ee(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Oe(N,pt){return d[N]!==pt?(i.bindFramebuffer(N,pt),d[N]=pt,N===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pt),N===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function ae(N,pt){let lt=g,It=!1;if(N){lt=u.get(pt),lt===void 0&&(lt=[],u.set(pt,lt));let Et=N.textures;if(lt.length!==Et.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let Pt=0,Qt=Et.length;Pt<Qt;Pt++)lt[Pt]=i.COLOR_ATTACHMENT0+Pt;lt.length=Et.length,It=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,It=!0);It&&i.drawBuffers(lt)}function Se(N){return S!==N?(i.useProgram(N),S=N,!0):!1}let Te={[ms]:i.FUNC_ADD,[cu]:i.FUNC_SUBTRACT,[hu]:i.FUNC_REVERSE_SUBTRACT};Te[uu]=i.MIN,Te[du]=i.MAX;let mt={[fu]:i.ZERO,[pu]:i.ONE,[mu]:i.SRC_COLOR,[Cc]:i.SRC_ALPHA,[Mu]:i.SRC_ALPHA_SATURATE,[vu]:i.DST_COLOR,[_u]:i.DST_ALPHA,[gu]:i.ONE_MINUS_SRC_COLOR,[Ic]:i.ONE_MINUS_SRC_ALPHA,[yu]:i.ONE_MINUS_DST_COLOR,[xu]:i.ONE_MINUS_DST_ALPHA,[Su]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Eu]:i.CONSTANT_ALPHA,[Tu]:i.ONE_MINUS_CONSTANT_ALPHA};function Tt(N,pt,lt,It,Et,Pt,Qt,we,vt,ie){if(N===ps){m===!0&&(ee(i.BLEND),m=!1);return}if(m===!1&&(Ht(i.BLEND),m=!0),N!==lu){if(N!==p||ie!==B){if((E!==ms||D!==ms)&&(i.blendEquation(i.FUNC_ADD),E=ms,D=ms),ie)switch(N){case $s:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFunc(i.ONE,i.ONE);break;case Ac:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ge("WebGLState: Invalid blending: ",N);break}else switch(N){case $s:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ac:ge("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Rc:ge("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ge("WebGLState: Invalid blending: ",N);break}L=null,T=null,P=null,x=null,w.set(0,0,0),J=0,p=N,B=ie}return}Et=Et||pt,Pt=Pt||lt,Qt=Qt||It,(pt!==E||Et!==D)&&(i.blendEquationSeparate(Te[pt],Te[Et]),E=pt,D=Et),(lt!==L||It!==T||Pt!==P||Qt!==x)&&(i.blendFuncSeparate(mt[lt],mt[It],mt[Pt],mt[Qt]),L=lt,T=It,P=Pt,x=Qt),(we.equals(w)===!1||vt!==J)&&(i.blendColor(we.r,we.g,we.b,vt),w.copy(we),J=vt),p=N,B=!1}function Lt(N,pt){N.side===fn?ee(i.CULL_FACE):Ht(i.CULL_FACE);let lt=N.side===an;pt&&(lt=!lt),Xt(lt),N.blending===$s&&N.transparent===!1?Tt(ps):Tt(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let It=N.stencilWrite;o.setTest(It),It&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Gt(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Ht(i.SAMPLE_ALPHA_TO_COVERAGE):ee(i.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(N){G!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),G=N)}function Rt(N){N!==ru?(Ht(i.CULL_FACE),N!==_&&(N===Tc?i.cullFace(i.BACK):N===au?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ee(i.CULL_FACE),_=N}function ye(N){N!==tt&&(O&&i.lineWidth(N),tt=N)}function Gt(N,pt,lt){N?(Ht(i.POLYGON_OFFSET_FILL),(b!==pt||z!==lt)&&(b=pt,z=lt,a.getReversed()&&(pt=-pt,lt=-lt),i.polygonOffset(pt,lt))):ee(i.POLYGON_OFFSET_FILL)}function Me(N){N?Ht(i.SCISSOR_TEST):ee(i.SCISSOR_TEST)}function Ce(N){N===void 0&&(N=i.TEXTURE0+V-1),_t!==N&&(i.activeTexture(N),_t=N)}function Ie(N,pt,lt){lt===void 0&&(_t===null?lt=i.TEXTURE0+V-1:lt=_t);let It=ct[lt];It===void 0&&(It={type:void 0,texture:void 0},ct[lt]=It),(It.type!==N||It.texture!==pt)&&(_t!==lt&&(i.activeTexture(lt),_t=lt),i.bindTexture(N,pt||te[N]),It.type=N,It.texture=pt)}function k(){let N=ct[_t];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Qe(){try{i.compressedTexImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function oe(){try{i.compressedTexImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function He(){try{i.texSubImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function Ot(){try{i.texSubImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function jt(){try{i.compressedTexSubImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function de(){try{i.texStorage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function I(){try{i.texStorage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function y(){try{i.texImage2D(...arguments)}catch(N){ge("WebGLState:",N)}}function Y(){try{i.texImage3D(...arguments)}catch(N){ge("WebGLState:",N)}}function yt(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function dt(N,pt){f[N]!==pt&&(i.pixelStorei(N,pt),f[N]=pt)}function wt(N){ot.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),ot.copy(N))}function At(N){zt.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),zt.copy(N))}function ht(N,pt){let lt=c.get(pt);lt===void 0&&(lt=new WeakMap,c.set(pt,lt));let It=lt.get(N);It===void 0&&(It=i.getUniformBlockIndex(pt,N.name),i.uniformBlockBinding(pt,It,It),lt.set(N,It))}function ut(N,pt,lt){let Et=c.get(pt).get(N);l[Et]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Et,lt),l[Et]=lt)}function Ct(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},_t=null,ct={},d={},l={},u=new WeakMap,g=[],S=null,m=!1,p=null,E=null,L=null,T=null,D=null,P=null,x=null,w=new ve(0,0,0),J=0,B=!1,G=null,_=null,tt=null,b=null,z=null,ot.set(0,0,i.canvas.width,i.canvas.height),zt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:Ht,disable:ee,bindFramebuffer:Oe,drawBuffers:ae,useProgram:Se,setBlending:Tt,setMaterial:Lt,setFlipSided:Xt,setCullFace:Rt,setLineWidth:ye,setPolygonOffset:Gt,setScissorTest:Me,activeTexture:Ce,bindTexture:Ie,unbindTexture:k,compressedTexImage2D:Qe,compressedTexImage3D:oe,texImage2D:y,texImage3D:Y,pixelStorei:dt,getParameter:yt,updateUBOMapping:ht,uniformBlockBinding:ut,texStorage2D:de,texStorage3D:I,texSubImage2D:He,texSubImage3D:Ot,compressedTexSubImage2D:ne,compressedTexSubImage3D:jt,scissor:wt,viewport:At,reset:Ct}}function N_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Bt,h=new WeakMap,f=new Set,d,u=new WeakMap,g=new Set,S=new FinalizationRegistry(I=>g.delete(I)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(I,y){return m?new OffscreenCanvas(I,y):Cr("canvas")}function E(I,y,Y){let yt=1,dt=de(I);if((dt.width>Y||dt.height>Y)&&(yt=Y/Math.max(dt.width,dt.height)),yt<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let wt=Math.floor(yt*dt.width),At=Math.floor(yt*dt.height);d===void 0&&(d=p(wt,At));let ht=y?p(wt,At):d;return ht.width=wt,ht.height=At,ht.getContext("2d").drawImage(I,0,0,wt,At),ue("WebGLRenderer: Texture has been resized from ("+dt.width+"x"+dt.height+") to ("+wt+"x"+At+")."),ht}else return"data"in I&&ue("WebGLRenderer: Image in DataTexture is too big ("+dt.width+"x"+dt.height+")."),I;return I}function L(I){return I.generateMipmaps}function T(I){i.generateMipmap(I)}function D(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function P(I,y,Y,yt,dt,wt=!1){if(I!==null){if(i[I]!==void 0)return i[I];ue("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let At;yt&&(At=t.get("EXT_texture_norm16"),At||ue("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ht=y;if(y===i.RED&&(Y===i.FLOAT&&(ht=i.R32F),Y===i.HALF_FLOAT&&(ht=i.R16F),Y===i.UNSIGNED_BYTE&&(ht=i.R8),Y===i.UNSIGNED_SHORT&&At&&(ht=At.R16_EXT),Y===i.SHORT&&At&&(ht=At.R16_SNORM_EXT)),y===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ht=i.R8UI),Y===i.UNSIGNED_SHORT&&(ht=i.R16UI),Y===i.UNSIGNED_INT&&(ht=i.R32UI),Y===i.BYTE&&(ht=i.R8I),Y===i.SHORT&&(ht=i.R16I),Y===i.INT&&(ht=i.R32I)),y===i.RG&&(Y===i.FLOAT&&(ht=i.RG32F),Y===i.HALF_FLOAT&&(ht=i.RG16F),Y===i.UNSIGNED_BYTE&&(ht=i.RG8),Y===i.UNSIGNED_SHORT&&At&&(ht=At.RG16_EXT),Y===i.SHORT&&At&&(ht=At.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ht=i.RG8UI),Y===i.UNSIGNED_SHORT&&(ht=i.RG16UI),Y===i.UNSIGNED_INT&&(ht=i.RG32UI),Y===i.BYTE&&(ht=i.RG8I),Y===i.SHORT&&(ht=i.RG16I),Y===i.INT&&(ht=i.RG32I)),y===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ht=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(ht=i.RGB16UI),Y===i.UNSIGNED_INT&&(ht=i.RGB32UI),Y===i.BYTE&&(ht=i.RGB8I),Y===i.SHORT&&(ht=i.RGB16I),Y===i.INT&&(ht=i.RGB32I)),y===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(ht=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(ht=i.RGBA16UI),Y===i.UNSIGNED_INT&&(ht=i.RGBA32UI),Y===i.BYTE&&(ht=i.RGBA8I),Y===i.SHORT&&(ht=i.RGBA16I),Y===i.INT&&(ht=i.RGBA32I)),y===i.RGB&&(Y===i.UNSIGNED_SHORT&&At&&(ht=At.RGB16_EXT),Y===i.SHORT&&At&&(ht=At.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(ht=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(ht=i.R11F_G11F_B10F)),y===i.RGBA){let ut=wt?Rr:De.getTransfer(dt);Y===i.FLOAT&&(ht=i.RGBA32F),Y===i.HALF_FLOAT&&(ht=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(ht=ut===Ve?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&At&&(ht=At.RGBA16_EXT),Y===i.SHORT&&At&&(ht=At.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(ht=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(ht=i.RGB5_A1)}return(ht===i.R16F||ht===i.R32F||ht===i.RG16F||ht===i.RG32F||ht===i.RGBA16F||ht===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ht}function x(I,y){let Y;return I?y===null||y===si||y===_s?Y=i.DEPTH24_STENCIL8:y===Jn?Y=i.DEPTH32F_STENCIL8:y===js&&(Y=i.DEPTH24_STENCIL8,ue("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===si||y===_s?Y=i.DEPTH_COMPONENT24:y===Jn?Y=i.DEPTH_COMPONENT32F:y===js&&(Y=i.DEPTH_COMPONENT16),Y}function w(I,y){return L(I)===!0||I.isFramebufferTexture&&I.minFilter!==hn&&I.minFilter!==Rn?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function J(I){let y=new WeakRef(I);n.get(I).__ref=y,g.add(y),S.register(I,y,y)}function B(I){let y=n.get(I).__ref;y!==void 0&&(g.delete(y),S.unregister(y))}function G(I){tt(I.target)}function _(I){b(I.target)}function tt(I){I.removeEventListener("dispose",G),B(I),V(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&f.delete(I)}function b(I){I.removeEventListener("dispose",_),B(I),Mt(I)}function z(){for(let I of g){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?b(y):tt(y))}g.clear(),f.clear()}function V(I){let y=n.get(I);if(y.__webglInit===void 0)return;let Y=I.source,yt=u.get(Y);if(yt){let dt=yt[y.__cacheKey];dt.usedTimes--,dt.usedTimes===0&&O(I),Object.keys(yt).length===0&&u.delete(Y)}n.remove(I)}function O(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let Y=I.source,yt=u.get(Y);delete yt[y.__cacheKey],a.memory.textures--}function Mt(I){let y=n.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let Y=I.depthTexture;if(Y&&Y.renderTarget===I&&tt(Y),I.isWebGLCubeRenderTarget)for(let dt=0;dt<6;dt++){if(Array.isArray(y.__webglFramebuffer[dt]))for(let wt=0;wt<y.__webglFramebuffer[dt].length;wt++)i.deleteFramebuffer(y.__webglFramebuffer[dt][wt]);else i.deleteFramebuffer(y.__webglFramebuffer[dt]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[dt])}else{if(Array.isArray(y.__webglFramebuffer))for(let dt=0;dt<y.__webglFramebuffer.length;dt++)i.deleteFramebuffer(y.__webglFramebuffer[dt]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let dt=0;dt<y.__webglColorRenderbuffer.length;dt++)y.__webglColorRenderbuffer[dt]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[dt]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let yt=I.textures;for(let dt=0,wt=yt.length;dt<wt;dt++){let At=n.get(yt[dt]);At.__webglTexture&&(i.deleteTexture(At.__webglTexture),a.memory.textures--),n.remove(yt[dt])}n.remove(I)}let at=0;function _t(){at=0}function ct(){return at}function Dt(I){at=I}function se(){let I=at;return I>=s.maxTextures&&ue("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),at+=1,I}function ot(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function zt(I,y){let Y=n.get(I);if(I.isVideoTexture&&ne(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&Y.__version!==I.version){let yt=I.image;if(yt===null)ue("WebGLRenderer: Texture marked for update but no image data found.");else if(yt.complete===!1)ue("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(Y,I,y);return}}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+y)}function Wt(I,y){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Lt(Y,I,y);return}else I.isExternalTexture&&(Y.__webglTexture=I.sourceTexture?I.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+y)}function te(I,y){let Y=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&Y.__version!==I.version){Lt(Y,I,y);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+y)}function Ht(I,y){let Y=n.get(I);if(I.version>0&&Y.__version!==I.version){Xt(Y,I,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+y)}let ee={[ls]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[ao]:i.MIRRORED_REPEAT},Oe={[hn]:i.NEAREST,[Ru]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[Oo]:i.LINEAR_MIPMAP_NEAREST,[Di]:i.LINEAR_MIPMAP_LINEAR},ae={[Lu]:i.NEVER,[qc]:i.ALWAYS,[Du]:i.LESS,[Wc]:i.LEQUAL,[Nu]:i.EQUAL,[Xc]:i.GEQUAL,[Uu]:i.GREATER,[Fu]:i.NOTEQUAL};function Se(I,y){if(y.type===Jn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Rn||y.magFilter===Oo||y.magFilter===sa||y.magFilter===Di||y.minFilter===Rn||y.minFilter===Oo||y.minFilter===sa||y.minFilter===Di)&&ue("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(I,i.TEXTURE_WRAP_S,ee[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,ee[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,ee[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Oe[y.magFilter]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Oe[y.minFilter]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,ae[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===hn||y.minFilter!==sa&&y.minFilter!==Di||y.type===Jn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(I,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Te(I,y){let Y=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",G),J(y));let yt=y.source,dt=u.get(yt);dt===void 0&&(dt={},u.set(yt,dt));let wt=ot(y);if(wt!==I.__cacheKey){dt[wt]===void 0&&(dt[wt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),dt[wt].usedTimes++;let At=dt[I.__cacheKey];At!==void 0&&(dt[I.__cacheKey].usedTimes--,At.usedTimes===0&&O(y)),I.__cacheKey=wt,I.__webglTexture=dt[wt].texture}return Y}function mt(I,y,Y){return Math.floor(Math.floor(I/Y)/y)}function Tt(I,y,Y,yt){let wt=I.updateRanges;if(wt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,Y,yt,y.data);else{wt.sort((N,pt)=>N.start-pt.start);let At=0;for(let N=1;N<wt.length;N++){let pt=wt[At],lt=wt[N],It=pt.start+pt.count,Et=mt(lt.start,y.width,4),Pt=mt(pt.start,y.width,4);lt.start<=It+1&&Et===Pt&&mt(lt.start+lt.count-1,y.width,4)===Et?pt.count=Math.max(pt.count,lt.start+lt.count-pt.start):(++At,wt[At]=lt)}wt.length=At+1;let ht=e.getParameter(i.UNPACK_ROW_LENGTH),ut=e.getParameter(i.UNPACK_SKIP_PIXELS),Ct=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let N=0,pt=wt.length;N<pt;N++){let lt=wt[N],It=Math.floor(lt.start/4),Et=Math.ceil(lt.count/4),Pt=It%y.width,Qt=Math.floor(It/y.width),we=Et,vt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Pt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Qt),e.texSubImage2D(i.TEXTURE_2D,0,Pt,Qt,we,vt,Y,yt,y.data)}I.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,ht),e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Lt(I,y,Y){let yt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(yt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(yt=i.TEXTURE_3D);let dt=Te(I,y),wt=y.source;e.bindTexture(yt,I.__webglTexture,i.TEXTURE0+Y);let At=n.get(wt);if(wt.version!==At.__version||dt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let vt=De.getPrimaries(De.workingColorSpace),ie=y.colorSpace===Ui?null:De.getPrimaries(y.colorSpace),le=y.colorSpace===Ui||vt===ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let ut=E(y.image,!1,s.maxTextureSize);ut=jt(y,ut);let Ct=r.convert(y.format,y.colorSpace),N=r.convert(y.type),pt=P(y.internalFormat,Ct,N,y.normalized,y.colorSpace,y.isVideoTexture);Se(yt,y);let lt,It=y.mipmaps,Et=y.isVideoTexture!==!0,Pt=At.__version===void 0||dt===!0,Qt=wt.dataReady,we=w(y,ut);if(y.isDepthTexture)pt=x(y.format===Ni,y.type),Pt&&(Et?e.texStorage2D(i.TEXTURE_2D,1,pt,ut.width,ut.height):e.texImage2D(i.TEXTURE_2D,0,pt,ut.width,ut.height,0,Ct,N,null));else if(y.isDataTexture)if(It.length>0){Et&&Pt&&e.texStorage2D(i.TEXTURE_2D,we,pt,It[0].width,It[0].height);for(let vt=0,ie=It.length;vt<ie;vt++)lt=It[vt],Et?Qt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Ct,N,lt.data):e.texImage2D(i.TEXTURE_2D,vt,pt,lt.width,lt.height,0,Ct,N,lt.data);y.generateMipmaps=!1}else Et?(Pt&&e.texStorage2D(i.TEXTURE_2D,we,pt,ut.width,ut.height),Qt&&Tt(y,ut,Ct,N)):e.texImage2D(i.TEXTURE_2D,0,pt,ut.width,ut.height,0,Ct,N,ut.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Et&&Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,pt,It[0].width,It[0].height,ut.depth);for(let vt=0,ie=It.length;vt<ie;vt++)if(lt=It[vt],y.format!==ai)if(Ct!==null)if(Et){if(Qt)if(y.layerUpdates.size>0){let le=th(lt.width,lt.height,y.format,y.type);for(let Nt of y.layerUpdates){let ce=lt.data.subarray(Nt*le/lt.data.BYTES_PER_ELEMENT,(Nt+1)*le/lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,Nt,lt.width,lt.height,1,Ct,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,lt.width,lt.height,ut.depth,Ct,lt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,vt,pt,lt.width,lt.height,ut.depth,0,lt.data,0,0);else ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Et?Qt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,vt,0,0,0,lt.width,lt.height,ut.depth,Ct,N,lt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,vt,pt,lt.width,lt.height,ut.depth,0,Ct,N,lt.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Et&&Pt&&e.texStorage2D(i.TEXTURE_2D,we,pt,It[0].width,It[0].height);for(let vt=0,ie=It.length;vt<ie;vt++)lt=It[vt],y.format!==ai?Ct!==null?Et?Qt&&e.compressedTexSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Ct,lt.data):e.compressedTexImage2D(i.TEXTURE_2D,vt,pt,lt.width,lt.height,0,lt.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Et?Qt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,lt.width,lt.height,Ct,N,lt.data):e.texImage2D(i.TEXTURE_2D,vt,pt,lt.width,lt.height,0,Ct,N,lt.data)}else if(y.isDataArrayTexture)if(Et){if(Pt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,we,pt,ut.width,ut.height,ut.depth),Qt)if(y.layerUpdates.size>0){let vt=th(ut.width,ut.height,y.format,y.type);for(let ie of y.layerUpdates){let le=ut.data.subarray(ie*vt/ut.data.BYTES_PER_ELEMENT,(ie+1)*vt/ut.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ie,ut.width,ut.height,1,Ct,N,le)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,Ct,N,ut.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,pt,ut.width,ut.height,ut.depth,0,Ct,N,ut.data);else if(y.isData3DTexture)Et?(Pt&&e.texStorage3D(i.TEXTURE_3D,we,pt,ut.width,ut.height,ut.depth),Qt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,Ct,N,ut.data)):e.texImage3D(i.TEXTURE_3D,0,pt,ut.width,ut.height,ut.depth,0,Ct,N,ut.data);else if(y.isFramebufferTexture){if(Pt)if(Et)e.texStorage2D(i.TEXTURE_2D,we,pt,ut.width,ut.height);else{let vt=ut.width,ie=ut.height;for(let le=0;le<we;le++)e.texImage2D(i.TEXTURE_2D,le,pt,vt,ie,0,Ct,N,null),vt>>=1,ie>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in i){let vt=i.canvas;if(vt.hasAttribute("layoutsubtree")||vt.setAttribute("layoutsubtree","true"),ut.parentNode!==vt){vt.appendChild(ut),f.add(y),vt.onpaint=ie=>{let le=ie.changedElements;for(let Nt of f)le.includes(Nt.image)&&(Nt.needsUpdate=!0)},vt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ut);else{let le=i.RGBA,Nt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,le,Nt,ce,ut)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(It.length>0){if(Et&&Pt){let vt=de(It[0]);e.texStorage2D(i.TEXTURE_2D,we,pt,vt.width,vt.height)}for(let vt=0,ie=It.length;vt<ie;vt++)lt=It[vt],Et?Qt&&e.texSubImage2D(i.TEXTURE_2D,vt,0,0,Ct,N,lt):e.texImage2D(i.TEXTURE_2D,vt,pt,Ct,N,lt);y.generateMipmaps=!1}else if(Et){if(Pt){let vt=de(ut);e.texStorage2D(i.TEXTURE_2D,we,pt,vt.width,vt.height)}Qt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,N,ut)}else e.texImage2D(i.TEXTURE_2D,0,pt,Ct,N,ut);L(y)&&y.mipmapsAutoUpdate===!0&&T(yt),At.__version=wt.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Xt(I,y,Y){if(y.image.length!==6)return;let yt=Te(I,y),dt=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+Y);let wt=n.get(dt);if(dt.version!==wt.__version||yt===!0){e.activeTexture(i.TEXTURE0+Y);let At=De.getPrimaries(De.workingColorSpace),ht=y.colorSpace===Ui?null:De.getPrimaries(y.colorSpace),ut=y.colorSpace===Ui||At===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,N=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let Nt=0;Nt<6;Nt++)!Ct&&!N?pt[Nt]=E(y.image[Nt],!0,s.maxCubemapSize):pt[Nt]=N?y.image[Nt].image:y.image[Nt],pt[Nt]=jt(y,pt[Nt]);let lt=pt[0],It=r.convert(y.format,y.colorSpace),Et=r.convert(y.type),Pt=P(y.internalFormat,It,Et,y.normalized,y.colorSpace),Qt=y.isVideoTexture!==!0,we=wt.__version===void 0||yt===!0,vt=dt.dataReady,ie=w(y,lt);Se(i.TEXTURE_CUBE_MAP,y);let le;if(y.isDepthTexture){if(Pt=x(y.format===Ni,y.type),we)if(Qt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Pt,lt.width,lt.height);else for(let Nt=0;Nt<6;Nt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,lt.width,lt.height,0,It,Et,null)}else if(Ct){Qt&&we&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,lt.width,lt.height);for(let Nt=0;Nt<6;Nt++){le=pt[Nt].mipmaps;for(let ce=0;ce<le.length;ce++){let Je=le[ce];y.format!==ai?It!==null?Qt?vt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Je.width,Je.height,It,Je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Pt,Je.width,Je.height,0,Je.data):ue("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,0,0,Je.width,Je.height,It,Et,Je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce,Pt,Je.width,Je.height,0,It,Et,Je.data)}}}else{if(le=y.mipmaps,Qt&&we){le.length>0&&ie++;let Nt=de(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Pt,Nt.width,Nt.height)}for(let Nt=0;Nt<6;Nt++)if(N){Qt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,pt[Nt].width,pt[Nt].height,It,Et,pt[Nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,pt[Nt].width,pt[Nt].height,0,It,Et,pt[Nt].data);for(let ce=0;ce<le.length;ce++){let rn=le[ce].image[Nt].image;Qt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,rn.width,rn.height,It,Et,rn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Pt,rn.width,rn.height,0,It,Et,rn.data)}}else{Qt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,0,0,It,Et,pt[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0,Pt,It,Et,pt[Nt]);for(let ce=0;ce<le.length;ce++){let Je=le[ce];Qt?vt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,0,0,It,Et,Je.image[Nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,ce+1,Pt,It,Et,Je.image[Nt])}}}L(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),wt.__version=dt.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Rt(I,y,Y,yt,dt,wt){let At=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),ut=P(Y.internalFormat,At,ht,Y.normalized,Y.colorSpace),Ct=n.get(y),N=n.get(Y);if(N.__renderTarget=y,!Ct.__hasExternalTextures){let pt=Math.max(1,y.width>>wt),lt=Math.max(1,y.height>>wt);dt===i.TEXTURE_3D||dt===i.TEXTURE_2D_ARRAY?e.texImage3D(dt,wt,ut,pt,lt,y.depth,0,At,ht,null):e.texImage2D(dt,wt,ut,pt,lt,0,At,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,I),Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,yt,dt,N.__webglTexture,0,He(y)):(dt===i.TEXTURE_2D||dt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&dt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,yt,dt,N.__webglTexture,wt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ye(I,y,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let yt=y.depthTexture,dt=yt&&yt.isDepthTexture?yt.type:null,wt=x(y.stencilBuffer,dt),At=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(y),wt,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(y),wt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,wt,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,I)}else{let yt=y.textures;for(let dt=0;dt<yt.length;dt++){let wt=yt[dt],At=r.convert(wt.format,wt.colorSpace),ht=r.convert(wt.type),ut=P(wt.internalFormat,At,ht,wt.normalized,wt.colorSpace);Ot(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,He(y),ut,y.width,y.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,He(y),ut,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ut,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(I,y,Y){let yt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let dt=n.get(y.depthTexture);dt.__renderTarget=y;let wt=yt?y.depthTexture.image[0]:y.depthTexture.image;(!dt.__webglTexture||wt.width!==y.width||wt.height!==y.height)&&(wt.width=y.width,wt.height=y.height,y.depthTexture.needsUpdate=!0),yt?Ht(y.depthTexture,0):zt(y.depthTexture,0);let At=dt.__webglTexture,ht=He(y),ut=yt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Ct=y.depthTexture.format===Ni?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===Ri)Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,At,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,At,0);else if(y.depthTexture.format===Ni)Ot(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Ct,ut,At,0,ht):i.framebufferTexture2D(i.FRAMEBUFFER,Ct,ut,At,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Me(I){let y=n.get(I),Y=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let yt=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),yt){let dt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,yt.removeEventListener("dispose",dt)};yt.addEventListener("dispose",dt),y.__depthDisposeCallback=dt}y.__boundDepthTexture=yt}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(Y)for(let yt=0;yt<6;yt++)Gt(y.__webglFramebuffer[yt],I,yt);else I.texture.mipmaps.length>0?Gt(y.__webglFramebuffer[0],I,0):Gt(y.__webglFramebuffer,I,0);else if(Y){y.__webglDepthbuffer=[];for(let yt=0;yt<6;yt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[yt]),y.__webglDepthbuffer[yt]===void 0)y.__webglDepthbuffer[yt]=i.createRenderbuffer(),ye(y.__webglDepthbuffer[yt],I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer[yt];i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,wt)}}else if(I.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),ye(y.__webglDepthbuffer,I,!1);else{let dt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,wt),i.framebufferRenderbuffer(i.FRAMEBUFFER,dt,i.RENDERBUFFER,wt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ce(I,y,Y){let yt=n.get(I);y!==void 0&&Rt(yt.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&Me(I)}function Ie(I){let y=I.texture,Y=n.get(I),yt=n.get(y);I.addEventListener("dispose",_),J(I);let dt=I.textures,wt=I.isWebGLCubeRenderTarget===!0,At=dt.length>1;if(At||(yt.__webglTexture===void 0&&(yt.__webglTexture=i.createTexture()),yt.__version=y.version,a.memory.textures++),wt){Y.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(y.mipmaps.length>0){Y.__webglFramebuffer[ht]=[];for(let ut=0;ut<y.mipmaps.length;ut++)Y.__webglFramebuffer[ht][ut]=i.createFramebuffer()}else Y.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(y.mipmaps.length>0){Y.__webglFramebuffer=[];for(let ht=0;ht<y.mipmaps.length;ht++)Y.__webglFramebuffer[ht]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(At)for(let ht=0,ut=dt.length;ht<ut;ht++){let Ct=n.get(dt[ht]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(I.samples>0&&Ot(I)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let ht=0;ht<dt.length;ht++){let ut=dt[ht];Y.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[ht]);let Ct=r.convert(ut.format,ut.colorSpace),N=r.convert(ut.type),pt=P(ut.internalFormat,Ct,N,ut.normalized,ut.colorSpace,I.isXRRenderTarget===!0),lt=He(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,pt,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,Y.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),ye(Y.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(wt){e.bindTexture(i.TEXTURE_CUBE_MAP,yt.__webglTexture),Se(i.TEXTURE_CUBE_MAP,y);for(let ht=0;ht<6;ht++)if(y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)Rt(Y.__webglFramebuffer[ht][ut],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ut);else Rt(Y.__webglFramebuffer[ht],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);L(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(At){for(let ht=0,ut=dt.length;ht<ut;ht++){let Ct=dt[ht],N=n.get(Ct),pt=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(pt=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,N.__webglTexture),Se(pt,Ct),Rt(Y.__webglFramebuffer,I,Ct,i.COLOR_ATTACHMENT0+ht,pt,0),L(Ct)&&T(pt)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ht=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,yt.__webglTexture),Se(ht,y),y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)Rt(Y.__webglFramebuffer[ut],I,y,i.COLOR_ATTACHMENT0,ht,ut);else Rt(Y.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,ht,0);L(y)?T(ht):y.mipmaps.length>0&&i.texParameteri(ht,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}I.depthBuffer&&Me(I)}function k(I){let y=I.textures;for(let Y=0,yt=y.length;Y<yt;Y++){let dt=y[Y];if(L(dt)&&dt.mipmapsAutoUpdate===!0){let wt=D(I),At=n.get(dt).__webglTexture;e.bindTexture(wt,At),T(wt),e.unbindTexture()}}}let Qe=[];function oe(I){if(I.samples>0){if(Ot(I)===!1){let y=I.textures,Y=I.width,yt=I.height,dt=i.COLOR_BUFFER_BIT,wt=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(I),ht=y.length>1;if(ht)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(dt|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(dt|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let N=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,N,0)}i.blitFramebuffer(0,0,Y,yt,0,0,Y,yt,dt,i.NEAREST),l===!0&&(Qe.length=0,Qe.push(i.COLOR_ATTACHMENT0+Ct),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Qe.push(wt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qe))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,At.__webglColorRenderbuffer[Ct]);let N=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,N,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function He(I){return Math.min(s.maxSamples,I.samples)}function Ot(I){let y=n.get(I);return I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ne(I){let y=a.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function jt(I,y){let Y=I.colorSpace,yt=I.format,dt=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||Y!==Ar&&Y!==Ui&&(De.getTransfer(Y)===Ve?(yt!==ai||dt!==In)&&ue("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ge("WebGLTextures: Unsupported texture color space:",Y)),y}function de(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=_t,this.getTextureUnits=ct,this.setTextureUnits=Dt,this.setTexture2D=zt,this.setTexture2DArray=Wt,this.setTexture3D=te,this.setTextureCube=Ht,this.rebindTextures=Ce,this.setupRenderTarget=Ie,this.updateRenderTargetMipmap=k,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Me,this.setupFrameBufferTexture=Rt,this.useMultisampledRTT=Ot,this.dispose=z}function U_(i,t){function e(n,s=Ui){let r,a=De.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===zo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ko)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bc)return i.BYTE;if(n===zc)return i.SHORT;if(n===js)return i.UNSIGNED_SHORT;if(n===Bo)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===Jn)return i.FLOAT;if(n===ri)return i.HALF_FLOAT;if(n===Hc)return i.ALPHA;if(n===Vc)return i.RGB;if(n===ai)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Ni)return i.DEPTH_STENCIL;if(n===Go)return i.RED;if(n===Ho)return i.RED_INTEGER;if(n===ji)return i.RG;if(n===Vo)return i.RG_INTEGER;if(n===Wo)return i.RGBA_INTEGER;if(n===ra||n===aa||n===oa||n===la)if(a===Ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Xo||n===qo||n===Yo||n===Zo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Zo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jo||n===$o||n===Ko||n===Qo||n===jo||n===ca||n===tl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jo||n===$o)return a===Ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ko)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Qo)return r.COMPRESSED_R11_EAC;if(n===jo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===el||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl||n===hl||n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===el)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===nl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===il)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===al)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ol)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ll)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===hl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ul)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===dl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pl)return a===Ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ml||n===gl||n===_l)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===ml)return a===Ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===gl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_l)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===xl||n===vl||n===ha||n===yl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===yl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var F_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,O_=`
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

}`,ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new xi({vertexShader:F_,fragmentShader:O_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Pe(new _i(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hh=class extends pi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,d=null,u=null,g=null,S=typeof XRWebGLBinding<"u",m=new ch,p={},E=e.getContextAttributes(),L=null,T=null,D=[],P=[],x=new Bt,w=null,J=null,B=new vn;B.viewport=new Ke;let G=new vn;G.viewport=new Ke;let _=[B,G],tt=new No,b=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ot){let zt=D[ot];return zt===void 0&&(zt=new Vs,D[ot]=zt),zt.getTargetRaySpace()},this.getControllerGrip=function(ot){let zt=D[ot];return zt===void 0&&(zt=new Vs,D[ot]=zt),zt.getGripSpace()},this.getHand=function(ot){let zt=D[ot];return zt===void 0&&(zt=new Vs,D[ot]=zt),zt.getHandSpace()};function V(ot){let zt=P.indexOf(ot.inputSource);if(zt===-1)return;let Wt=D[zt];Wt!==void 0&&(Wt.update(ot.inputSource,ot.frame,c||a),Wt.dispatchEvent({type:ot.type,data:ot.inputSource}))}function O(){s.removeEventListener("select",V),s.removeEventListener("selectstart",V),s.removeEventListener("selectend",V),s.removeEventListener("squeeze",V),s.removeEventListener("squeezestart",V),s.removeEventListener("squeezeend",V),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",Mt);for(let ot=0;ot<D.length;ot++){let zt=P[ot];zt!==null&&(P[ot]=null,D[ot].disconnect(zt))}b=null,z=null,m.reset();for(let ot in p)delete p[ot];if(t.setRenderTarget(L),u=null,d=null,f=null,s=null,T=null,se.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),J!==null){let ot=J.camera;ot.fov=J.fov,ot.zoom=J.zoom,ot.updateProjectionMatrix(),J=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ot){r=ot,n.isPresenting===!0&&ue("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ot){o=ot,n.isPresenting===!0&&ue("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ot){c=ot},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f===null&&S&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ot){if(s=ot,s!==null){if(L=t.getRenderTarget(),s.addEventListener("select",V),s.addEventListener("selectstart",V),s.addEventListener("selectend",V),s.addEventListener("squeeze",V),s.addEventListener("squeezestart",V),s.addEventListener("squeezeend",V),s.addEventListener("end",O),s.addEventListener("inputsourceschange",Mt),E.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let Wt=null,te=null,Ht=null;E.depth&&(Ht=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Wt=E.stencil?Ni:Ri,te=E.stencil?_s:si);let ee={colorFormat:e.RGBA8,depthFormat:Ht,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(ee),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new zn(d.textureWidth,d.textureHeight,{format:ai,type:In,depthTexture:new Ii(d.textureWidth,d.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,Wt),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Wt={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,Wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new zn(u.framebufferWidth,u.framebufferHeight,{format:ai,type:In,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Mt(ot){for(let zt=0;zt<ot.removed.length;zt++){let Wt=ot.removed[zt],te=P.indexOf(Wt);te>=0&&(P[te]=null,D[te].disconnect(Wt))}for(let zt=0;zt<ot.added.length;zt++){let Wt=ot.added[zt],te=P.indexOf(Wt);if(te===-1){for(let ee=0;ee<D.length;ee++)if(ee>=P.length){P.push(Wt),te=ee;break}else if(P[ee]===null){P[ee]=Wt,te=ee;break}if(te===-1)break}let Ht=D[te];Ht&&Ht.connect(Wt)}}function at(ot,zt){zt===null?ot.matrixWorld.copy(ot.matrix):ot.matrixWorld.multiplyMatrices(zt.matrixWorld,ot.matrix),ot.matrixWorldInverse.copy(ot.matrixWorld).invert()}this.updateCamera=function(ot){if(s===null)return;let zt=ot.near,Wt=ot.far;m.texture!==null&&(m.depthNear>0&&(zt=m.depthNear),m.depthFar>0&&(Wt=m.depthFar)),tt.near=G.near=B.near=zt,tt.far=G.far=B.far=Wt,(b!==tt.near||z!==tt.far)&&(s.updateRenderState({depthNear:tt.near,depthFar:tt.far}),b=tt.near,z=tt.far),tt.layers.mask=ot.layers.mask|6,B.layers.mask=tt.layers.mask&-5,G.layers.mask=tt.layers.mask&-3;let te=ot.parent,Ht=tt.cameras;at(tt,te);for(let ee=0;ee<Ht.length;ee++)at(Ht[ee],te);tt.projectionMatrix.copy(B.projectionMatrix),tt.projectionMatrixInverse.copy(B.projectionMatrixInverse),J===null&&ot.isPerspectiveCamera&&(J={camera:ot,fov:ot.fov,zoom:ot.zoom}),_t(ot,tt,te)};function _t(ot,zt,Wt){Wt===null?ot.matrix.copy(zt.matrixWorld):(ot.matrix.copy(Wt.matrixWorld),ot.matrix.invert(),ot.matrix.multiply(zt.matrixWorld)),ot.matrix.decompose(ot.position,ot.quaternion,ot.scale),ot.updateMatrixWorld(!0),ot.projectionMatrix.copy(zt.projectionMatrix),ot.projectionMatrixInverse.copy(zt.projectionMatrixInverse),ot.isPerspectiveCamera&&(ot.fov=lo*2*Math.atan(1/ot.projectionMatrix.elements[5]),ot.zoom=1)}this.getCamera=function(){return tt},this.getFoveation=function(){if(!(d===null&&u===null))return l},this.setFoveation=function(ot){l=ot,d!==null&&(d.fixedFoveation=ot),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=ot)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(tt)},this.getCameraTexture=function(ot){return p[ot]};let ct=null;function Dt(ot,zt){if(h=zt.getViewerPose(c||a),g=zt,h!==null){let Wt=h.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let te=!1;Wt.length!==tt.cameras.length&&(tt.cameras.length=0,te=!0);for(let ae=0;ae<Wt.length;ae++){let Se=Wt[ae],Te=null;if(u!==null)Te=u.getViewport(Se);else{let Tt=f.getViewSubImage(d,Se);Te=Tt.viewport,ae===0&&(t.setRenderTargetTextures(T,Tt.colorTexture,Tt.depthStencilTexture),t.setRenderTarget(T))}let mt=_[ae];mt===void 0&&(mt=new vn,mt.layers.enable(ae),mt.viewport=new Ke,_[ae]=mt),mt.matrix.fromArray(Se.transform.matrix),mt.matrix.decompose(mt.position,mt.quaternion,mt.scale),mt.projectionMatrix.fromArray(Se.projectionMatrix),mt.projectionMatrixInverse.copy(mt.projectionMatrix).invert(),mt.viewport.set(Te.x,Te.y,Te.width,Te.height),ae===0&&(tt.matrix.copy(mt.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale)),te===!0&&tt.cameras.push(mt)}let Ht=s.enabledFeatures;if(Ht&&Ht.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){f=n.getBinding();let ae=f.getDepthInformation(Wt[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(Ht&&Ht.includes("camera-access")&&S){t.state.unbindTexture(),f=n.getBinding();for(let ae=0;ae<Wt.length;ae++){let Se=Wt[ae].camera;if(Se){let Te=p[Se];Te||(Te=new zr,p[Se]=Te);let mt=f.getCameraImage(Se);Te.sourceTexture=mt}}}}for(let Wt=0;Wt<D.length;Wt++){let te=P[Wt],Ht=D[Wt];te!==null&&Ht!==void 0&&Ht.update(te,zt,c||a)}ct&&ct(ot,zt),zt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:zt}),g=null}let se=new xd;se.setAnimationLoop(Dt),this.setAnimationLoop=function(ot){ct=ot},this.dispose=function(){}}},B_=new Ge,Rd=new xe;Rd.set(-1,0,0,0,1,0,0,0,1);function z_(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kc(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,E,L,T){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&u(m,p,T)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,E,L):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let E=t.get(p),L=E.envMap,T=E.envMapRotation;L&&(m.envMap.value=L,m.envMapRotation.value.setFromMatrix4(B_.makeRotationFromEuler(T)).transpose(),L.isCubeTexture&&L.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Rd),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,E,L){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*E,m.scale.value=L*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,E){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let E=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function k_(i,t,e,n){let s={},r={};function a(E,L){let T=L.program;n.uniformBlockBinding(E,T,s[E.id])}function o(E,L){let T=s[E.id];T===void 0&&(g(E),T=l(E),s[E.id]=T,E.addEventListener("dispose",m));let D=L.program;n.updateUBOMapping(E,D);let P=t.render.frame;r[E.id]!==P&&(c(E),r[E.id]=P)}function l(E){let L=i.createBuffer(),T=E.__size,D=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,T,D),i.bindBuffer(i.UNIFORM_BUFFER,null),L}function c(E){let L=s[E.id],T=E.uniforms,D=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,L);for(let P=0,x=T.length;P<x;P++){let w=T[P];if(Array.isArray(w))for(let J=0,B=w.length;J<B;J++)h(w[J],P,J,D);else h(w,P,0,D)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,L,T,D){if(d(E,L,T,D)===!0){let P=E.__offset,x=E.value;if(Array.isArray(x)){let w=0;for(let J=0;J<x.length;J++){let B=x[J],G=S(B,!0);f(B,E.__data,w),w+=G.storage/Float32Array.BYTES_PER_ELEMENT}}else f(x,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,P,E.__data)}}function f(E,L,T){typeof E=="number"||typeof E=="boolean"?L[T]=E:E.isMatrix3?(L[T]=E.elements[0],L[T+1]=E.elements[1],L[T+2]=E.elements[2],L[T+3]=0,L[T+4]=E.elements[3],L[T+5]=E.elements[4],L[T+6]=E.elements[5],L[T+7]=0,L[T+8]=E.elements[6],L[T+9]=E.elements[7],L[T+10]=E.elements[8],L[T+11]=0):ArrayBuffer.isView(E)?L.set(E.subarray(0,L.length-T),T):E.toArray(L,T)}function d(E,L,T,D){let P=E.value,x=L+"_"+T;if(Array.isArray(P)){D[x]===void 0&&(D[x]=[]);let w=D[x],J=!1;for(let B=0;B<P.length;B++)u(P[B],w,B)===!0&&(J=!0);return J}return u(P,D,x)}function u(E,L,T){if(L[T]===void 0)return typeof E=="number"||typeof E=="boolean"?L[T]=E:ArrayBuffer.isView(E)?L[T]=E.slice():L[T]=E.clone(),!0;{let D=L[T];if(typeof E=="number"||typeof E=="boolean"){if(D!==E)return L[T]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(D.equals(E)===!1)return D.copy(E),!0}}return!1}function g(E){let L=E.uniforms,T=0,D=16;for(let x=0,w=L.length;x<w;x++){let J=Array.isArray(L[x])?L[x]:[L[x]];for(let B=0,G=J.length;B<G;B++){let _=J[B],tt=Array.isArray(_.value)?_.value:[_.value],b=Array.isArray(L[x])||Array.isArray(_.value),z=T;for(let O=0,Mt=tt.length;O<Mt;O++){let at=tt[O],_t=S(at,b),ct=T%D,Dt=ct%_t.boundary,se=ct+Dt;T+=Dt,se!==0&&D-se<_t.storage&&(T+=D-se),O===0&&(z=T),T+=_t.storage}let V=_.type==="int"?Int32Array:_.type==="uint"?Uint32Array:Float32Array;_.__data=new V((T-z)/Float32Array.BYTES_PER_ELEMENT),_.__offset=z}}let P=T%D;return P>0&&(T+=D-P),E.__size=T,E.__cache={},this}function S(E,L){let T={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(T.boundary=4,T.storage=4):E.isVector2?(T.boundary=8,T.storage=8):E.isVector3||E.isColor?(T.boundary=16,T.storage=12):E.isVector4?(T.boundary=16,T.storage=16):E.isMatrix3?(T.boundary=16,T.storage=48):E.isMatrix4?(T.boundary=16,T.storage=64):E.isTexture?ue("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(T.boundary=16,T.storage=E.byteLength):ue("WebGLRenderer: Unsupported uniform value type.",E),L===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(E){let L=E.target;L.removeEventListener("dispose",m),i.deleteBuffer(s[L.id]),delete s[L.id],delete r[L.id]}function p(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:p}}var G_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function H_(){return yi===null&&(yi=new Ur(G_,16,16,ji,ri),yi.name="DFG_LUT",yi.minFilter=Rn,yi.magFilter=Rn,yi.wrapS=fi,yi.wrapT=fi,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var bl=class{constructor(t={}){let{canvas:e=Bu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:u=In}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=u,m=new Set([Wo,Vo,Ho]),p=new Set([In,si,js,_s,zo,ko]),E=new Uint32Array(4),L=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]},D=null,P=null,x=[],w=[],J=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let B=this,G=!1,_=null,tt=null,b=null,z=null;this._outputColorSpace=wn;let V=0,O=0,Mt=null,at=-1,_t=null,ct=new Ke,Dt=new Ke,se=null,ot=new ve(0),zt=0,Wt=e.width,te=e.height,Ht=1,ee=null,Oe=null,ae=new Ke(0,0,Wt,te),Se=new Ke(0,0,Wt,te),Te=!1,mt=new Zi,Tt=new mo,Lt=!1,Xt=!1,Rt=new Ge,ye=new W,Gt=new Ke,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function Ie(){return Mt===null?Ht:1}let k=n;function Qe(M,U){return e.getContext(M,U)}let oe,He,Ot,ne,jt,de,I,y,Y,yt,dt,wt,At,ht,ut,Ct,N,pt,lt,It,Et,Pt,Qt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",ie,!1),e.addEventListener("webglcontextrestored",le,!1),e.addEventListener("webglcontextcreationerror",Nt,!1),k===null){let U="webgl2";if(k=Qe(U,M),k===null)throw Qe(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(M){throw e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),ge("WebGLRenderer: "+M.message),M}function we(){oe=new j0(k),oe.init(),Et=new U_(k,oe),He=new H0(k,oe,t,Et),Ot=new D_(k,oe),He.reversedDepthBuffer&&d&&Ot.buffers.depth.setReversed(!0),tt=k.createFramebuffer(),b=k.createFramebuffer(),z=k.createFramebuffer(),ne=new ng(k),jt=new v_,de=new N_(k,oe,Ot,jt,He,Et,ne),I=new Q0(B),y=new sp(k),Pt=new k0(k,y),Y=new tg(k,y,ne,Pt),yt=new sg(k,Y,y,Pt,ne),pt=new ig(k,He,de),ut=new V0(jt),dt=new x_(B,I,oe,He,Pt,ut),wt=new z_(B,jt),At=new M_,ht=new A_(oe),N=new z0(B,I,Ot,yt,g,l),Ct=new L_(B,yt,He),Qt=new k_(k,ne,He,Ot),lt=new G0(k,oe,ne),It=new eg(k,oe,ne),ne.programs=dt.programs,B.capabilities=He,B.extensions=oe,B.properties=jt,B.renderLists=At,B.shadowMap=Ct,B.state=Ot,B.info=ne}S!==In&&(J=new ag(S,e.width,e.height,o,s,r));let vt=new hh(B,k);this.xr=vt,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){let M=oe.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=oe.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return Ht},this.setPixelRatio=function(M){M!==void 0&&(Ht=M,this.setSize(Wt,te,!1))},this.getSize=function(M){return M.set(Wt,te)},this.setSize=function(M,U,et=!0){if(vt.isPresenting){ue("WebGLRenderer: Can't change size while VR device is presenting.");return}Wt=M,te=U,e.width=Math.floor(M*Ht),e.height=Math.floor(U*Ht),et===!0&&(e.style.width=M+"px",e.style.height=U+"px"),J!==null&&J.setSize(e.width,e.height),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(Wt*Ht,te*Ht).floor()},this.setDrawingBufferSize=function(M,U,et){Wt=M,te=U,Ht=et,e.width=Math.floor(M*et),e.height=Math.floor(U*et),this.setViewport(0,0,M,U)},this.setEffects=function(M){if(S===In){ge("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let U=0;U<M.length;U++)if(M[U].isOutputPass===!0){ue("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}J.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(ct)},this.getViewport=function(M){return M.copy(ae)},this.setViewport=function(M,U,et,q){M.isVector4?ae.set(M.x,M.y,M.z,M.w):ae.set(M,U,et,q),Ot.viewport(ct.copy(ae).multiplyScalar(Ie()).round())},this.getScissor=function(M){return M.copy(Se)},this.setScissor=function(M,U,et,q){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,U,et,q),Ot.scissor(Dt.copy(Se).multiplyScalar(Ie()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(M){Ot.setScissorTest(Te=M)},this.setOpaqueSort=function(M){ee=M},this.setTransparentSort=function(M){Oe=M},this.getClearColor=function(M){return M.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(M=!0,U=!0,et=!0){let q=0;if(M){let Q=!1;if(Mt!==null){let St=Mt.texture.format;Q=m.has(St)}if(Q){let St=Mt.texture.type,Yt=p.has(St),Ut=N.getClearColor(),kt=N.getClearAlpha(),v=Ut.r,R=Ut.g,C=Ut.b;Yt?(E[0]=v,E[1]=R,E[2]=C,E[3]=kt,k.clearBufferuiv(k.COLOR,0,E)):(L[0]=v,L[1]=R,L[2]=C,L[3]=kt,k.clearBufferiv(k.COLOR,0,L))}else q|=k.COLOR_BUFFER_BIT}U&&(q|=k.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(q|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),q!==0&&k.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),_=M},this.dispose=function(){e.removeEventListener("webglcontextlost",ie,!1),e.removeEventListener("webglcontextrestored",le,!1),e.removeEventListener("webglcontextcreationerror",Nt,!1),N.dispose(),At.dispose(),ht.dispose(),de.dispose(),jt.dispose(),I.dispose(),yt.dispose(),Y.dispose(),Pt.dispose(),Qt.dispose(),dt.dispose(),vt.dispose(),vt.removeEventListener("sessionstart",Oi),vt.removeEventListener("sessionend",ar),Bi.stop()};function ie(M){M.preventDefault(),Zc("WebGLRenderer: Context Lost."),G=!0}function le(){Zc("WebGLRenderer: Context Restored."),G=!1;let M=ne.autoReset,U=Ct.enabled,et=Ct.autoUpdate,q=Ct.needsUpdate,Q=Ct.type;we(),ne.autoReset=M,Ct.enabled=U,Ct.autoUpdate=et,Ct.needsUpdate=q,Ct.type=Q}function Nt(M){ge("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let U=M.target;U.removeEventListener("dispose",ce),Je(U)}function Je(M){rn(M),jt.remove(M)}function rn(M){let U=jt.get(M).programs;U!==void 0&&(U.forEach(function(et){dt.releaseProgram(et)}),M.isShaderMaterial&&dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,et,q,Q,St){U===null&&(U=Me);let Yt=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,Ut=bn(M,U,et,q,Q);Ot.setMaterial(q,Yt);let kt=et.index,v=1;if(q.wireframe===!0){if(kt=Y.getWireframeAttribute(et),kt===void 0)return;v=2}let R=et.drawRange,C=et.attributes.position,A=R.start*v,F=(R.start+R.count)*v;St!==null&&(A=Math.max(A,St.start*v),F=Math.min(F,(St.start+St.count)*v)),kt!==null?(A=Math.max(A,0),F=Math.min(F,kt.count)):C!=null&&(A=Math.max(A,0),F=Math.min(F,C.count));let H=F-A;if(H<0||H===1/0)return;Pt.setup(Q,q,Ut,et,kt);let K,nt=lt;if(kt!==null&&(K=y.get(kt),nt=It,nt.setIndex(K)),Q.isMesh)q.wireframe===!0?(Ot.setLineWidth(q.wireframeLinewidth*Ie()),nt.setMode(k.LINES)):nt.setMode(k.TRIANGLES);else if(Q.isLine){let rt=q.linewidth;rt===void 0&&(rt=1),Ot.setLineWidth(rt*Ie()),Q.isLineSegments?nt.setMode(k.LINES):Q.isLineLoop?nt.setMode(k.LINE_LOOP):nt.setMode(k.LINE_STRIP)}else Q.isPoints?nt.setMode(k.POINTS):Q.isSprite&&nt.setMode(k.TRIANGLES);if(Q.isBatchedMesh)if(oe.get("WEBGL_multi_draw"))nt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let rt=Q._multiDrawStarts,X=Q._multiDrawCounts,it=Q._multiDrawCount,st=kt?y.get(kt).bytesPerElement:1,Ft=jt.get(q).currentProgram.getUniforms();for(let xt=0;xt<it;xt++)Ft.setValue(k,"_gl_DrawID",xt),nt.render(rt[xt]/st,X[xt])}else if(Q.isInstancedMesh)nt.renderInstances(A,H,Q.count);else if(et.isInstancedBufferGeometry){let rt=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,X=Math.min(et.instanceCount,rt);nt.renderInstances(A,H,X)}else nt.render(A,H)};function pn(M,U,et,q){_!==null&&M.isNodeMaterial&&_.setObject(q,M),Lt===!0&&ut.setState(M,et,!1),M.transparent===!0&&M.side===fn&&M.forceSinglePass===!1?(M.side=an,M.needsUpdate=!0,Vn(M,U,q),M.side=Qi,M.needsUpdate=!0,Vn(M,U,q),M.side=fn):Vn(M,U,q)}this.compile=function(M,U,et=null){et===null&&(et=M),_!==null&&_.renderStart(M,U,et),P=ht.get(et),P.init(U),w.push(P),et.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),M!==et&&M.traverseVisible(function(Q){Q.isLight&&Q.layers.test(U.layers)&&(P.pushLight(Q),Q.castShadow&&P.pushShadow(Q))}),P.setupLights(),_!==null&&_.updateLights(P.state.lightsArray),Xt=this.localClippingEnabled,Lt=ut.init(this.clippingPlanes,Xt),Lt===!0&&ut.setGlobalState(this.clippingPlanes,U),_!==null&&Ct.render(P.state.shadowsArray,et,U);let q=new Set;return M.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let St=Q.material;if(St)if(Array.isArray(St))for(let Yt=0;Yt<St.length;Yt++){let Ut=St[Yt];pn(Ut,et,U,Q),q.add(Ut)}else pn(St,et,U,Q),q.add(St)}),P=w.pop(),_!==null&&_.renderEnd(),q},this.compileAsync=function(M,U,et=null){let q=this.compile(M,U,et);return new Promise(Q=>{function St(){if(q.forEach(function(Yt){let kt=jt.get(Yt).currentProgram;(kt===void 0||kt.isReady())&&q.delete(Yt)}),q.size===0){Q(M);return}setTimeout(St,10)}oe.get("KHR_parallel_shader_compile")!==null?St():setTimeout(St,10)})};let rr=null;function Rl(M){rr&&rr(M)}function Oi(){Bi.stop()}function ar(){Bi.start()}let Bi=new xd;Bi.setAnimationLoop(Rl),typeof self<"u"&&Bi.setContext(self),this.setAnimationLoop=function(M){rr=M,vt.setAnimationLoop(M),M===null?Bi.stop():Bi.start()},vt.addEventListener("sessionstart",Oi),vt.addEventListener("sessionend",ar),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){ge("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(G===!0)return;_!==null&&_.renderStart(M,U);let et=vt.enabled===!0&&vt.isPresenting===!0,q=J!==null&&(Mt===null||et)&&J.begin(B,Mt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),vt.enabled===!0&&vt.isPresenting===!0&&(J===null||J.isCompositing()===!1)&&(vt.cameraAutoUpdate===!0&&vt.updateCamera(U),U=vt.getCamera()),M.isScene===!0&&M.onBeforeRender(B,M,U,Mt),P=ht.get(M,w.length),P.init(U),P.state.textureUnits=de.getTextureUnits(),w.push(P),Rt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Tt.setFromArrayCamera(U):mt.setFromProjectionMatrix(Rt,qn,U.reversedDepth),Xt=this.localClippingEnabled,Lt=ut.init(this.clippingPlanes,Xt),D=At.get(M,x.length),D.init(),x.push(D),this.info.render.frame++,vt.enabled===!0&&vt.isPresenting===!0){let Yt=B.xr.getDepthSensingMesh();Yt!==null&&or(Yt,U,-1/0,B.sortObjects)}or(M,U,0,B.sortObjects),D.finish(),_!==null&&_.updateLights(P.state.lightsArray),B.sortObjects===!0&&D.sort(ee,Oe),Ce=vt.enabled===!1||vt.isPresenting===!1||vt.hasDepthSensing()===!1,Ce&&N.addToRenderList(D,M),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&ut.beginShadows();let Q=P.state.shadowsArray;if(Ct.render(Q,M,U),Lt===!0&&ut.endShadows(),(q&&J.hasRenderPass())===!1){let Yt=D.opaque,Ut=D.transmissive;if(P.setupLights(),U.isArrayCamera){let kt=U.cameras;if(Ut.length>0)for(let v=0,R=kt.length;v<R;v++){let C=kt[v];_a(Yt,Ut,M,C)}Ce&&N.render(M);for(let v=0,R=kt.length;v<R;v++){let C=kt[v];lr(D,M,C,C.viewport)}}else Ut.length>0&&_a(Yt,Ut,M,U),Ce&&N.render(M),lr(D,M,U)}Mt!==null&&O===0&&(de.updateMultisampleRenderTarget(Mt),de.updateRenderTargetMipmap(Mt)),q&&J.end(B),M.isScene===!0&&M.onAfterRender(B,M,U),Pt.resetDefaultState(),at=-1,_t=null,w.pop(),w.length>0?(P=w[w.length-1],de.setTextureUnits(P.state.textureUnits),Lt===!0&&ut.setGlobalState(B.clippingPlanes,P.state.camera)):P=null,x.pop(),x.length>0?D=x[x.length-1]:D=null,_!==null&&_.renderEnd()};function or(M,U,et,q){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)et=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)P.pushLight(M),M.castShadow&&P.pushShadow(M);else if(M.isSprite){let Yt=U.isArrayCamera?Tt:mt;if(!M.frustumCulled||M.intersectsFrustum(Yt)){q&&Gt.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Rt);let Ut=yt.update(M),kt=M.material;kt.visible&&D.push(M,Ut,kt,et,Gt.z,null,U)}}else if(M.isMesh||M.isLine||M.isPoints){let Yt=U.isArrayCamera?Tt:mt;if(!M.frustumCulled||M.intersectsFrustum(Yt)){let Ut=yt.update(M),kt=M.material;if(q&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Gt.copy(M.boundingSphere.center)):(Ut.boundingSphere===null&&Ut.computeBoundingSphere(),Gt.copy(Ut.boundingSphere.center)),Gt.applyMatrix4(M.matrixWorld).applyMatrix4(Rt)),Array.isArray(kt)){let v=Ut.groups;for(let R=0,C=v.length;R<C;R++){let A=v[R],F=kt[A.materialIndex];F&&F.visible&&D.push(M,Ut,F,et,Gt.z,A,U)}}else kt.visible&&D.push(M,Ut,kt,et,Gt.z,null,U)}}}let St=M.children;for(let Yt=0,Ut=St.length;Yt<Ut;Yt++)or(St[Yt],U,et,q)}function lr(M,U,et,q){let{opaque:Q,transmissive:St,transparent:Yt}=M;P.setupLightsView(et),Lt===!0&&ut.setGlobalState(B.clippingPlanes,et),q&&Ot.viewport(ct.copy(q)),Q.length>0&&ys(Q,U,et),St.length>0&&ys(St,U,et),Yt.length>0&&ys(Yt,U,et),Ot.buffers.depth.setTest(!0),Ot.buffers.depth.setMask(!0),Ot.buffers.color.setMask(!0),Ot.setPolygonOffset(!1)}function _a(M,U,et,q){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(P.state.transmissionRenderTarget[q.id]===void 0){let A=oe.has("EXT_color_buffer_half_float")||oe.has("EXT_color_buffer_float");P.state.transmissionRenderTarget[q.id]=new zn(1,1,{generateMipmaps:!0,type:A?ri:In,minFilter:Di,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:De.workingColorSpace})}let St=P.state.transmissionRenderTarget[q.id],Yt=q.viewport||ct;St.setSize(Yt.z*B.transmissionResolutionScale,Yt.w*B.transmissionResolutionScale);let Ut=B.getRenderTarget(),kt=B.getActiveCubeFace(),v=B.getActiveMipmapLevel();B.setRenderTarget(St),B.getClearColor(ot),zt=B.getClearAlpha(),zt<1&&B.setClearColor(16777215,.5),B.clear(),Ce&&N.render(et);let R=B.toneMapping;B.toneMapping=vi;let C=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),P.setupLightsView(q),Lt===!0&&ut.setGlobalState(B.clippingPlanes,q),ys(M,et,q),de.updateMultisampleRenderTarget(St),de.updateRenderTargetMipmap(St),oe.has("WEBGL_multisampled_render_to_texture")===!1){let A=!1;for(let F=0,H=U.length;F<H;F++){let K=U[F],{object:nt,geometry:rt,material:X,group:it}=K;if(X.side===fn&&nt.layers.test(q.layers)){let st=X.side;X.side=an,X.needsUpdate=!0,Kn(nt,et,q,rt,X,it),X.side=st,X.needsUpdate=!0,A=!0}}A===!0&&(de.updateMultisampleRenderTarget(St),de.updateRenderTargetMipmap(St))}B.setRenderTarget(Ut,kt,v),B.setClearColor(ot,zt),C!==void 0&&(q.viewport=C),B.toneMapping=R}function ys(M,U,et){let q=U.isScene===!0?U.overrideMaterial:null;for(let Q=0,St=M.length;Q<St;Q++){let Yt=M[Q],{object:Ut,geometry:kt,group:v}=Yt,R=Yt.material;R.allowOverride===!0&&q!==null&&(R=q),Ut.layers.test(et.layers)&&Kn(Ut,U,et,kt,R,v)}}function Kn(M,U,et,q,Q,St){_!==null&&Q.isNodeMaterial&&_.setObject(M,Q),M.onBeforeRender(B,U,et,q,Q,St),M.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),Q.onBeforeRender(B,U,et,q,M,St),Q.transparent===!0&&Q.side===fn&&Q.forceSinglePass===!1?(Q.side=an,Q.needsUpdate=!0,B.renderBufferDirect(et,U,q,Q,M,St),Q.side=Qi,Q.needsUpdate=!0,B.renderBufferDirect(et,U,q,Q,M,St),Q.side=fn):B.renderBufferDirect(et,U,q,Q,M,St),M.onAfterRender(B,U,et,q,Q,St)}function oi(M){let U=0;for(let et of M)et.texture!==null&&U++;return U}function Vn(M,U,et){U.isScene!==!0&&(U=Me);let q=jt.get(M),Q=P.state.lights,St=P.state.shadowsArray,Yt=Q.state.version,Ut=dt.getParameters(M,Q.state,St,U,et,P.state.lightProbeGridArray),kt=dt.getProgramCacheKey(Ut),v=q.programs;q.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?U.environment:null,q.fog=U.fog;let R=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;q.envMap=I.get(M.envMap||q.environment,R),q.envMapRotation=q.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,v===void 0&&(M.addEventListener("dispose",ce),v=new Map,q.programs=v,q.programVariants=new Map);let C=v.get(kt);if(C!==void 0){if(q.currentProgram===C&&q.lightsStateVersion===Yt)return zi(M,Ut),C}else Ut.uniforms=dt.getUniforms(M),_!==null&&M.isNodeMaterial&&_.build(M,et,Ut),M.onBeforeCompile(Ut,B),C=dt.acquireProgram(Ut,kt),v.set(kt,C),q.uniforms=Ut.uniforms;let A=q.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(A.clippingPlanes=ut.uniform),zi(M,Ut),q.needsLights=hr(M),q.lightsStateVersion=Yt,q.needsLights&&(A.ambientLightColor.value=Q.state.ambient,A.lightProbe.value=Q.state.probe,A.sunLights.value=Q.state.sun,A.sunLightShadows.value=Q.state.sunShadow,A.directionalLights.value=Q.state.directional,A.directionalLightShadows.value=Q.state.directionalShadow,A.spotLights.value=Q.state.spot,A.spotLightShadows.value=Q.state.spotShadow,A.rectAreaLights.value=Q.state.rectArea,A.ltc_1.value=Q.state.rectAreaLTC1,A.ltc_2.value=Q.state.rectAreaLTC2,A.pointLights.value=Q.state.point,A.pointLightShadows.value=Q.state.pointShadow,A.hemisphereLights.value=Q.state.hemi,A.sunShadowMatrix.value=Q.state.sunShadowMatrix,A.sunShadowCascade.value=Q.state.sunShadowCascade,A.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,A.spotLightMatrix.value=Q.state.spotLightMatrix,A.spotLightMap.value=Q.state.spotLightMap,A.pointShadowMatrix.value=Q.state.pointShadowMatrix),q.numLightProbeGrids=oi(P.state.lightProbeGridArray),q.currentProgram=C,q.uniformsList=null,C}function cr(M,U,et,q,Q){let St=jt.get(M),Yt=St.currentProgram.id+","+q+","+Q,Ut=St.programVariants.get(Yt);return Ut===void 0?(Ut=Vn(M,U,et),St.programVariants.set(Yt,Ut)):(St.currentProgram=Ut,St.uniformsList=null,St.outputColorSpace=q,St.toneMapping=Q),Ut}function Ms(M){if(M.uniformsList===null){let U=M.currentProgram.getUniforms();M.uniformsList=er.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function zi(M,U){let et=jt.get(M);et.outputColorSpace=U.outputColorSpace,et.batching=U.batching,et.batchingColor=U.batchingColor,et.instancing=U.instancing,et.instancingColor=U.instancingColor,et.instancingMorph=U.instancingMorph,et.skinning=U.skinning,et.morphTargets=U.morphTargets,et.morphNormals=U.morphNormals,et.morphColors=U.morphColors,et.morphTargetsCount=U.morphTargetsCount,et.numClippingPlanes=U.numClippingPlanes,et.numIntersection=U.numClipIntersection,et.vertexAlphas=U.vertexAlphas,et.vertexTangents=U.vertexTangents,et.toneMapping=U.toneMapping}function bn(M,U,et,q,Q){U.isScene!==!0&&(U=Me),de.resetTextureUnits();let St=U.fog,Yt=q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial?U.environment:null,Ut=Mt===null?B.outputColorSpace:Mt.isXRRenderTarget===!0?Mt.texture.colorSpace:De.workingColorSpace,kt=q.isMeshStandardMaterial||q.isMeshLambertMaterial&&!q.envMap||q.isMeshPhongMaterial&&!q.envMap,v=I.get(q.envMap||Yt,kt),R=q.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,C=!!et.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),A=!!et.morphAttributes.position,F=!!et.morphAttributes.normal,H=!!et.morphAttributes.color,K=vi;q.toneMapped&&(Mt===null||Mt.isXRRenderTarget===!0)&&(K=B.toneMapping);let nt=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,rt=nt!==void 0?nt.length:0,X=jt.get(q),it=P.state.lights;if(Lt===!0&&(Xt===!0||M!==_t)){let fe=M===_t&&q.id===at;ut.setState(q,M,fe)}let st=!1,Ft=!1;q.version===X.__version?X.needsLights&&X.lightsStateVersion!==it.state.version||Q.isBatchedMesh&&X.batching===!1||!Q.isBatchedMesh&&X.batching===!0||Q.isBatchedMesh&&X.batchingColor===!0&&Q._colorsTexture===null||Q.isBatchedMesh&&X.batchingColor===!1&&Q._colorsTexture!==null||Q.isInstancedMesh&&X.instancing===!1||!Q.isInstancedMesh&&X.instancing===!0||Q.isSkinnedMesh&&X.skinning===!1||!Q.isSkinnedMesh&&X.skinning===!0||Q.isInstancedMesh&&X.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&X.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&X.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&X.instancingMorph===!1&&Q.morphTexture!==null||X.envMap!==v||q.fog===!0&&X.fog!==St||X.numClippingPlanes!==void 0&&(X.numClippingPlanes!==ut.numPlanes||X.numIntersection!==ut.numIntersection)||X.vertexAlphas!==R||X.vertexTangents!==C||X.morphTargets!==A||X.morphNormals!==F||X.morphColors!==H||X.morphTargetsCount!==rt||X.numLightProbeGrids!==oi(P.state.lightProbeGridArray)?st=!0:(X.outputColorSpace!==Ut||X.toneMapping!==K)&&(Ft=!0):(st=!0,X.__version=q.version);let xt=X.currentProgram;(st===!0||Ft===!0)&&(xt=Ft===!0?cr(q,U,Q,Ut,K):Vn(q,U,Q),_&&q.isNodeMaterial&&_.onUpdateProgram(q,xt,X));let Zt=!1,$t=!1,_e=!1,gt=xt.getUniforms(),qt=X.uniforms;if(Ot.useProgram(xt.program)&&(Zt=!0,$t=!0,_e=!0),q.id!==at&&(at=q.id,$t=!0),Zt||_t!==M){Ot.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),gt.setValue(k,"projectionMatrix",M.projectionMatrix),gt.setValue(k,"viewMatrix",M.matrixWorldInverse);let pe=gt.map.cameraPosition;pe!==void 0&&pe.setValue(k,ye.setFromMatrixPosition(M.matrixWorld)),He.logarithmicDepthBuffer&&gt.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),_t!==M&&(_t=M,$t=!0,_e=!0)}if(X.needsLights&&(it.state.sunShadowMap.length>0&&gt.setValue(k,"sunShadowMap",it.state.sunShadowMap,de),it.state.directionalShadowMap.length>0&&gt.setValue(k,"directionalShadowMap",it.state.directionalShadowMap,de),it.state.spotShadowMap.length>0&&gt.setValue(k,"spotShadowMap",it.state.spotShadowMap,de),it.state.pointShadowMap.length>0&&gt.setValue(k,"pointShadowMap",it.state.pointShadowMap,de)),Q.isSkinnedMesh){gt.setOptional(k,Q,"bindMatrix"),gt.setOptional(k,Q,"bindMatrixInverse");let fe=Q.skeleton;fe&&(fe.boneTexture===null&&fe.computeBoneTexture(),gt.setValue(k,"boneTexture",fe.boneTexture,de))}Q.isBatchedMesh&&(gt.setOptional(k,Q,"batchingTexture"),gt.setValue(k,"batchingTexture",Q._matricesTexture,de),gt.setOptional(k,Q,"batchingIdTexture"),gt.setValue(k,"batchingIdTexture",Q._indirectTexture,de),gt.setOptional(k,Q,"batchingColorTexture"),Q._colorsTexture!==null&&gt.setValue(k,"batchingColorTexture",Q._colorsTexture,de));let Ae=et.morphAttributes;if((Ae.position!==void 0||Ae.normal!==void 0||Ae.color!==void 0)&&pt.update(Q,et,xt),($t||X.receiveShadow!==Q.receiveShadow)&&(X.receiveShadow=Q.receiveShadow,gt.setValue(k,"receiveShadow",Q.receiveShadow)),(q.isMeshStandardMaterial||q.isMeshLambertMaterial||q.isMeshPhongMaterial)&&q.envMap===null&&U.environment!==null&&(qt.envMapIntensity.value=U.environmentIntensity),qt.dfgLUT!==void 0&&(qt.dfgLUT.value=H_()),$t){if(gt.setValue(k,"toneMappingExposure",B.toneMappingExposure),X.needsLights&&li(qt,_e),St&&q.fog===!0&&wt.refreshFogUniforms(qt,St),wt.refreshMaterialUniforms(qt,q,Ht,te,P.state.transmissionRenderTarget[M.id]),X.needsLights&&X.numLightProbeGrids>0){let fe=T,pe=0;for(let Ze of P.state.lightProbeGridArray)Ze.texture!==null&&(fe.textures[pe]=Ze.texture,fe.min[pe]=Ze.boundingBox.min,fe.max[pe]=Ze.boundingBox.max,fe.resolution[pe]=Ze.resolution,pe++);for(let Ze in fe)fe[Ze].length=pe;qt.probesSH.value=fe.textures,qt.probesMin.value=fe.min,qt.probesMax.value=fe.max,qt.probesResolution.value=fe.resolution}er.upload(k,Ms(X),qt,de)}if(q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(er.upload(k,Ms(X),qt,de),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(k,"center",Q.center),gt.setValue(k,"modelViewMatrix",Q.modelViewMatrix),gt.setValue(k,"normalMatrix",Q.normalMatrix),gt.setValue(k,"modelMatrix",Q.matrixWorld),q.uniformsGroups!==void 0){let fe=q.uniformsGroups;for(let pe=0,Ze=fe.length;pe<Ze;pe++){let qe=fe[pe];Qt.update(qe,xt),Qt.bind(qe,xt)}}return xt}function li(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.sunLights.needsUpdate=U,M.sunLightShadows.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function hr(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return Mt},this.setRenderTargetTextures=function(M,U,et){let q=jt.get(M);q.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),jt.get(M.texture).__webglTexture=U,jt.get(M.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:et,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,U){let et=jt.get(M);et.__webglFramebuffer=U,et.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,et=0){Mt=M,V=U,O=et;let q=null,Q=!1,St=!1;if(M){let Ut=jt.get(M);if(Ut.__useDefaultFramebuffer!==void 0){Ot.bindFramebuffer(k.FRAMEBUFFER,Ut.__webglFramebuffer),ct.copy(M.viewport),Dt.copy(M.scissor),se=M.scissorTest,Ot.viewport(ct),Ot.scissor(Dt),Ot.setScissorTest(se),at=-1;return}else if(Ut.__webglFramebuffer===void 0)de.setupRenderTarget(M);else if(Ut.__hasExternalTextures)de.rebindTextures(M,jt.get(M.texture).__webglTexture,jt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let R=M.depthTexture;if(Ut.__boundDepthTexture!==R){if(R!==null&&jt.has(R)&&(M.width!==R.image.width||M.height!==R.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");de.setupDepthRenderbuffer(M)}}let kt=M.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(St=!0);let v=jt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(v[U])?q=v[U][et]:q=v[U],Q=!0):M.samples>0&&de.useMultisampledRTT(M)===!1?q=jt.get(M).__webglMultisampledFramebuffer:Array.isArray(v)?q=v[et]:q=v,ct.copy(M.viewport),Dt.copy(M.scissor),se=M.scissorTest}else ct.copy(ae).multiplyScalar(Ht).floor(),Dt.copy(Se).multiplyScalar(Ht).floor(),se=Te;if(et!==0&&(q=tt),Ot.bindFramebuffer(k.FRAMEBUFFER,q)&&Ot.drawBuffers(M,q),Ot.viewport(ct),Ot.scissor(Dt),Ot.setScissorTest(se),Q){let Ut=jt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ut.__webglTexture,et)}else if(St){let Ut=U;for(let kt=0;kt<M.textures.length;kt++){let v=jt.get(M.textures[kt]);k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0+kt,v.__webglTexture,et,Ut)}}else if(M!==null&&et!==0){let Ut=jt.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,Ut.__webglTexture,et)}at=-1};function ur(M){let U=jt.get(M);return(U.__readFormat!==M.format||U.__readType!==M.type)&&(U.__readFormat=M.format,U.__readType=M.type,U.__formatReadable=He.textureFormatReadable(M.format),U.__typeReadable=He.textureTypeReadable(M.type)),U}this.readRenderTargetPixels=function(M,U,et,q,Q,St,Yt,Ut=0){if(!(M&&M.isWebGLRenderTarget)){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let kt=jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt],Array.isArray(kt)&&(kt=kt[0])),kt){Ot.bindFramebuffer(k.FRAMEBUFFER,kt);try{let v=M.textures[Ut],R=v.format,C=v.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let A=ur(v);if(A.__formatReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(A.__typeReadable===!1){ge("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-q&&et>=0&&et<=M.height-Q&&k.readPixels(U,et,q,Q,Et.convert(R),Et.convert(C),St)}finally{let v=Mt!==null?jt.get(Mt).__webglFramebuffer:null;Ot.bindFramebuffer(k.FRAMEBUFFER,v)}}},this.readRenderTargetPixelsAsync=async function(M,U,et,q,Q,St,Yt,Ut=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let kt=jt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Yt!==void 0&&(kt=kt[Yt],Array.isArray(kt)&&(kt=kt[0])),kt)if(U>=0&&U<=M.width-q&&et>=0&&et<=M.height-Q){Ot.bindFramebuffer(k.FRAMEBUFFER,kt);let v=M.textures[Ut],R=v.format,C=v.type;M.textures.length>1&&k.readBuffer(k.COLOR_ATTACHMENT0+Ut);let A=ur(v);if(A.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(A.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let F=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,F),k.bufferData(k.PIXEL_PACK_BUFFER,St.byteLength,k.STREAM_READ),k.readPixels(U,et,q,Q,Et.convert(R),Et.convert(C),0),k.bindBuffer(k.PIXEL_PACK_BUFFER,null);let H=Mt!==null?jt.get(Mt).__webglFramebuffer:null;Ot.bindFramebuffer(k.FRAMEBUFFER,H);let K=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await ku(k,K,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,F),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,St),k.bindBuffer(k.PIXEL_PACK_BUFFER,null),k.deleteBuffer(F),k.deleteSync(K),St}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,U=null,et=0){let q=Math.pow(2,-et),Q=Math.floor(M.image.width*q),St=Math.floor(M.image.height*q),Yt=U!==null?U.x:0,Ut=U!==null?U.y:0;de.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,et,0,0,Yt,Ut,Q,St),Ot.unbindTexture()},this.copyTextureToTexture=function(M,U,et=null,q=null,Q=0,St=0){let Yt,Ut,kt,v,R,C,A,F,H,K=M.isCompressedTexture?M.mipmaps[St]:M.image;if(et!==null)Yt=et.max.x-et.min.x,Ut=et.max.y-et.min.y,kt=et.isBox3?et.max.z-et.min.z:1,v=et.min.x,R=et.min.y,C=et.isBox3?et.min.z:0;else{let gt=Math.pow(2,-Q);Yt=Math.floor(K.width*gt),Ut=Math.floor(K.height*gt),M.isDataArrayTexture?kt=K.depth:M.isData3DTexture?kt=Math.floor(K.depth*gt):kt=1,v=0,R=0,C=0}q!==null?(A=q.x,F=q.y,H=q.z):(A=0,F=0,H=0);let nt=Et.convert(U.format),rt=Et.convert(U.type),X;U.isData3DTexture?(de.setTexture3D(U,0),X=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(de.setTexture2DArray(U,0),X=k.TEXTURE_2D_ARRAY):(de.setTexture2D(U,0),X=k.TEXTURE_2D),Ot.activeTexture(k.TEXTURE0),Ot.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),Ot.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),Ot.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);let it=Ot.getParameter(k.UNPACK_ROW_LENGTH),st=Ot.getParameter(k.UNPACK_IMAGE_HEIGHT),Ft=Ot.getParameter(k.UNPACK_SKIP_PIXELS),xt=Ot.getParameter(k.UNPACK_SKIP_ROWS),Zt=Ot.getParameter(k.UNPACK_SKIP_IMAGES);Ot.pixelStorei(k.UNPACK_ROW_LENGTH,K.width),Ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,K.height),Ot.pixelStorei(k.UNPACK_SKIP_PIXELS,v),Ot.pixelStorei(k.UNPACK_SKIP_ROWS,R),Ot.pixelStorei(k.UNPACK_SKIP_IMAGES,C);let $t=M.isDataArrayTexture||M.isData3DTexture,_e=U.isDataArrayTexture||U.isData3DTexture;if(M.isDepthTexture){let gt=jt.get(M),qt=jt.get(U),Ae=jt.get(gt.__renderTarget),fe=jt.get(qt.__renderTarget);Ot.bindFramebuffer(k.READ_FRAMEBUFFER,Ae.__webglFramebuffer),Ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<kt;pe++)$t&&(k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(M).__webglTexture,Q,C+pe),k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,jt.get(U).__webglTexture,St,H+pe)),k.blitFramebuffer(v,R,v+Yt,R+Ut,A,F,A+Yt,F+Ut,k.DEPTH_BUFFER_BIT,k.NEAREST);Ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else if(Q!==0||M.isRenderTargetTexture||jt.has(M)){let gt=jt.get(M),qt=jt.get(U);Ot.bindFramebuffer(k.READ_FRAMEBUFFER,b),Ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,z);for(let Ae=0;Ae<kt;Ae++)$t?k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,gt.__webglTexture,Q,C+Ae):k.framebufferTexture2D(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,gt.__webglTexture,Q),_e?k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,qt.__webglTexture,St,H+Ae):k.framebufferTexture2D(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_2D,qt.__webglTexture,St),Q!==0?k.blitFramebuffer(v,R,v+Yt,R+Ut,A,F,A+Yt,F+Ut,k.COLOR_BUFFER_BIT,k.NEAREST):_e?k.copyTexSubImage3D(X,St,A,F,H+Ae,v,R,Yt,Ut):k.copyTexSubImage2D(X,St,A,F,v,R,Yt,Ut);Ot.bindFramebuffer(k.READ_FRAMEBUFFER,null),Ot.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else _e?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(X,St,A,F,H,Yt,Ut,kt,nt,rt,K.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(X,St,A,F,H,Yt,Ut,kt,nt,K.data):k.texSubImage3D(X,St,A,F,H,Yt,Ut,kt,nt,rt,K):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,St,A,F,Yt,Ut,nt,rt,K.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,St,A,F,K.width,K.height,nt,K.data):k.texSubImage2D(k.TEXTURE_2D,St,A,F,Yt,Ut,nt,rt,K);Ot.pixelStorei(k.UNPACK_ROW_LENGTH,it),Ot.pixelStorei(k.UNPACK_IMAGE_HEIGHT,st),Ot.pixelStorei(k.UNPACK_SKIP_PIXELS,Ft),Ot.pixelStorei(k.UNPACK_SKIP_ROWS,xt),Ot.pixelStorei(k.UNPACK_SKIP_IMAGES,Zt),St===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&k.generateMipmap(X),Ot.unbindTexture()},this.initRenderTarget=function(M){jt.get(M).__webglFramebuffer===void 0&&de.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?de.setTextureCube(M,0):M.isData3DTexture?de.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?de.setTexture2DArray(M,0):de.setTexture2D(M,0),Ot.unbindTexture()},this.resetState=function(){V=0,O=0,Mt=null,Ot.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=De._getDrawingBufferColorSpace(t),e.unpackColorSpace=De._getUnpackColorSpace()}};var ga=new W;function $n(i,t,e,n,s,r){let a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(t),ga[n]=0,ga.normalize();let c=.5*a/(a+o),h=1-ga.angleTo(i)/l;return Math.sign(ga[e])===1?h*c:o/(a+o)+c+c*(1-h)}var wl=class i extends kn{constructor(t=1,e=1,n=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let l=new W,c=new W,h=new W(t,e,n).divideScalar(2).subScalar(r),f=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,S=new W,m=.5/a;for(let p=0,E=0;p<f.length;p+=3,E+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[p+0]=h.x*Math.sign(l.x)+c.x*r,f[p+1]=h.y*Math.sign(l.y)+c.y*r,f[p+2]=h.z*Math.sign(l.z)+c.z*r,d[p+0]=c.x,d[p+1]=c.y,d[p+2]=c.z,Math.floor(p/g)){case 0:S.set(1,0,0),u[E+0]=$n(S,c,"z","y",r,n),u[E+1]=1-$n(S,c,"y","z",r,e);break;case 1:S.set(-1,0,0),u[E+0]=1-$n(S,c,"z","y",r,n),u[E+1]=1-$n(S,c,"y","z",r,e);break;case 2:S.set(0,1,0),u[E+0]=1-$n(S,c,"x","z",r,t),u[E+1]=$n(S,c,"z","x",r,n);break;case 3:S.set(0,-1,0),u[E+0]=1-$n(S,c,"x","z",r,t),u[E+1]=1-$n(S,c,"z","x",r,n);break;case 4:S.set(0,0,1),u[E+0]=1-$n(S,c,"x","y",r,t),u[E+1]=1-$n(S,c,"y","x",r,e);break;case 5:S.set(0,0,-1),u[E+0]=$n(S,c,"x","y",r,t),u[E+1]=1-$n(S,c,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Al=class extends cs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new kn;t.deleteAttribute("uv");let e=new en({side:an}),n=new en,s=new ta(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new Pe(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Yi(t,n,6),o=new un;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new Pe(t,sr(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new Pe(t,sr(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new Pe(t,sr(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Pe(t,sr(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Pe(t,sr(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let u=new Pe(t,sr(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function sr(i){return new Jr({color:0,emissive:16777215,emissiveIntensity:i})}function Fi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new dn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,u=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;a[g]===void 0&&(a[g]=[]),a[g].push(f.morphAttributes[g]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let u=i[d].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(f)}for(let h in r){let f=Cd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in a){let f=a[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<f;++d){let u=[];for(let S=0;S<a[h].length;++S)u.push(a[h][S][d]);let g=Cd(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function Cd(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new yn(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let d=0,u=h.count;d<u;d++)for(let g=0;g<e;g++){let S=h.getComponent(d,g);o.setComponent(d+f,g,S)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var W_=':host{all:initial;position:fixed;inset:0;z-index:50;display:block;overflow:hidden;background:#d9a65c;color-scheme:light;--maroon:#7a1830;--deep:#56101f;--signal:#ffd23f;--ink:#2a1520}*{box-sizing:border-box}[hidden]{display:none!important}:host{font:800 20px/1.15 "Baloo 2","Trebuchet MS",sans-serif;color:var(--ink);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}#c{position:fixed;inset:0;width:100%;height:100%;display:block;touch-action:none}button{font:inherit;color:inherit;border:0;cursor:pointer;touch-action:manipulation;display:flex;align-items:center;justify-content:center;gap:6px}button:focus-visible{outline:4px solid #fff;outline-offset:2px}svg{width:1.5em;height:1.5em;fill:currentColor;flex:none}#top{z-index:2;position:fixed;left:10px;right:10px;top:10px;display:flex;gap:8px;align-items:flex-start;pointer-events:none}#top>*{pointer-events:auto}#mapb{padding:0;width:clamp(96px,17vmin,150px);aspect-ratio:1;border-radius:22px;border:5px solid var(--maroon);background:#d9a65c;overflow:hidden;position:relative}#mapb canvas{width:100%;height:100%}#mapb span{position:absolute;left:0;right:0;bottom:0;background:var(--maroon);color:#fff;font-size:15px;padding:2px 0 1px}.pill{min-height:clamp(34px,6.4vmin,48px);padding:0 12px;border-radius:16px;background:#fff;box-shadow:0 4px 0 #0003;display:flex;align-items:center;gap:6px;font-size:clamp(17px,3vmin,24px);white-space:nowrap}.pill svg{fill:var(--signal);stroke:#8a5a00;stroke-width:1}#lft{display:grid;gap:7px;pointer-events:none}#lft button{pointer-events:auto}#nav,#row{display:flex;gap:7px;align-items:flex-start}#nav button{width:52px;height:50px;border-radius:16px;box-shadow:0 4px 0 #0003}#back{background:var(--maroon);color:#fff}#home{background:var(--signal)}#view{margin-left:auto;min-height:52px;padding:0 18px}#col{display:grid;gap:6px;justify-items:start}#say{position:fixed;left:50%;top:clamp(12px,3vmin,26px);translate:-50% 0;max-width:min(50vw,620px);padding:10px 22px;border-radius:20px;background:#fff;font-size:clamp(20px,4.2vmin,36px);text-align:center;box-shadow:0 5px 0 #0003;pointer-events:none}#say.danger{background:#d8342b;color:#fff;animation:p .5s infinite alternate}#say.big{background:var(--signal)}@keyframes p{to{scale:1.05}}#bot{position:fixed;left:12px;right:12px;bottom:12px;display:flex;justify-content:space-between;align-items:flex-end;pointer-events:none}#bot>*{pointer-events:auto}#bot div{display:flex;gap:10px;align-items:flex-end}.rb{width:clamp(68px,15vmin,112px);aspect-ratio:1;border-radius:50%;flex-direction:column;gap:0;font-size:clamp(15px,2.9vmin,22px);background:#fff;box-shadow:0 6px 0 #0004}.rb svg{width:1.7em;height:1.7em}.rb:active{translate:0 4px}#go{width:clamp(86px,19vmin,140px);background:#38a04e;color:#fff}#go.stop{background:#c8402f}#fast{background:var(--signal)}.hot{animation:h .35s infinite alternate}@keyframes h{to{scale:1.14;box-shadow:0 0 0 8px #fff}}#fork{position:fixed;left:50%;bottom:clamp(112px,24vmin,190px);translate:-50% 0;display:flex;gap:clamp(8px,4vmin,40px)}@media (orientation:landscape){#fork{gap:clamp(8px,1.4vw,22px);bottom:14px}#fork button{width:clamp(104px,14vw,176px)!important}}#fork button{width:clamp(108px,24vmin,190px);min-height:clamp(84px,17vmin,136px);border-radius:28px;flex-direction:column;gap:0;color:#fff;box-shadow:0 7px 0 #0004;font-size:clamp(16px,3vmin,25px);border:5px solid #fff}#fork svg{width:clamp(44px,9vmin,76px);height:clamp(40px,8vmin,66px)}#L{background:#2f74d0}#R{background:#e8762a}#M{background:#2f8f4a}#fork .on{outline:7px solid var(--signal)}#fork .off{opacity:.45}#tap{position:fixed;left:50%;top:64%;translate:-50% -50%;padding:.5em 1em;border-radius:30px;background:var(--signal);font-size:clamp(26px,6vmin,52px);box-shadow:0 7px 0 #0004;animation:p .4s infinite alternate}#map{position:fixed;inset:0;background:#2a1520cc;display:grid;place-items:center}#map>div{display:grid;gap:10px;justify-items:center;padding:10px}#map canvas{border-radius:24px;border:6px solid var(--maroon);background:#d9a65c;display:block}#map button{min-height:56px;padding:0 30px;border-radius:20px;background:var(--signal);font-size:24px}#cover{position:fixed;inset:0;display:grid;place-items:end center;background:linear-gradient(#0000 35%,#2a1520b0);text-align:center}#cover>div{display:grid;gap:18px;justify-items:center;padding:20px}#cover h1{margin:0;font-size:clamp(32px,8vmin,72px);line-height:1;color:#fff;-webkit-text-stroke:.14em var(--ink);paint-order:stroke fill}#cover p{margin:0;text-shadow:0 2px 5px #0009;max-width:34ch;font-size:clamp(18px,3.4vmin,28px);color:#fff}#cover button{min-height:84px;padding:0 44px;border-radius:30px;background:var(--signal);font-size:clamp(28px,6vmin,52px);box-shadow:0 7px 0 #0004}#flash{position:fixed;inset:0;border:14px solid #d8342b;pointer-events:none;animation:f .5s infinite alternate}@keyframes f{from{opacity:.15}to{opacity:.8}}@media (max-width:560px){#say{top:auto;top:118px;max-width:92vw;width:max-content}#top{gap:6px}.pill{padding:0 10px}}@media (prefers-reduced-motion:reduce){#say.danger,.hot,#tap,#flash{animation:none}}',X_=`<canvas id="c" aria-label="Train world"></canvas>
<div id="top"><div id="lft"><div id="nav"><button id="back" aria-label="Back"><svg viewBox="0 0 24 24"><path d="M15 5 7 12l8 7" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button id="home" aria-label="Main menu"><svg viewBox="0 0 24 24"><path d="M12 3 2.500 11.500H5V20h5v-5.500h4V20h5v-8.500h2.500z"/></svg></button></div><div class="pill" id="stars"></div></div><button class="pill" id="view">View</button></div>
<div id="say" role="status" hidden></div>
<div id="fork" hidden><button id="L"><svg viewBox="0 0 24 24"><path d="M10 4 2 12l8 8v-5h6a5 5 0 0 0 5-5V6h-5v3h-6z"/></svg><span></span></button><button id="M"><svg viewBox="0 0 24 24"><path d="m12 2 8 8h-5v12H9V10H4z"/></svg><span></span></button><button id="R"><svg viewBox="0 0 24 24"><path d="m14 4 8 8-8 8v-5H8a5 5 0 0 1-5-5V6h5v3h6z"/></svg><span></span></button></div>
<div id="bot"><div><button class="rb" id="toot"><svg viewBox="0 0 24 24"><path d="M3 10v4h4l7 5V5l-7 5zm14-2v8a5 5 0 0 0 0-8z"/></svg>Whistle</button><button class="rb" id="turn"><svg viewBox="0 0 24 24"><path d="M12 4a8 8 0 0 1 7.700 5.800l-2.900.8A5 5 0 0 0 8.300 8.700L11 11.500H3V3.500l3.200 3.200A8 8 0 0 1 12 4zM4.300 14.200l2.900-.8a5 5 0 0 0 8.500 1.900L13 12.500h8v8l-3.200-3.200A8 8 0 0 1 4.300 14.200z"/></svg>Turn</button></div><div><button class="rb" id="fast"><svg viewBox="0 0 24 24"><path d="m3 5 8 7-8 7zm9 0 9 7-9 7z"/></svg>Fast</button><button class="rb" id="go"></button></div></div>
<div id="cover"><div><h1>Ray’s big railway</h1><p>Drive the railway from the start screen.</p><button id="start">Play</button></div></div>
`,vs=null;function q_(i,t){let e=document.createElement("div");(i||document.body).append(e);let n=e.attachShadow({mode:"open"});n.innerHTML="<style>"+W_+"</style>"+X_;let s={host:e},r=v=>n.getElementById(v),a=(v,R,C)=>new W(v,R,C),o=7,l=()=>(o=o*16807%2147483647)/2147483647,c=new URLSearchParams(t.test||""),h=t.calm??matchMedia("(prefers-reduced-motion: reduce)").matches,f=(navigator.deviceMemory||8)<=4||Math.min(screen.width,screen.height)<700,d=!1,u=(v,...R)=>{try{return t[v]?.(...R)}catch(C){console.warn("railway",v,C)}},g=v=>u("talk",v),S;try{S=new bl({canvas:r("c"),antialias:!0,powerPreference:"high-performance"})}catch{return e.remove(),null}S.shadowMap.enabled=!0,S.shadowMap.type=fs,S.toneMapping=ia,S.toneMappingExposure=.86;let m=Math.min(devicePixelRatio||1,f?1.25:1.75);c.has("lo")&&(m=.3),S.setPixelRatio(m);let p=new cs,E=new vn(42,1,.4,1500);{let v=new nr(S);p.environment=v.fromScene(new Al,.04).texture,p.environmentIntensity=.5,v.dispose()}function L(v,R,C,A){let F=document.createElement("canvas");F.width=v,F.height=R,C(F.getContext("2d"),v,R);let H=new Or(F);return H.colorSpace=wn,H.anisotropy=4,A&&(H.wrapS=H.wrapT=ls,H.repeat.set(...A)),H}let T=(v,R,C)=>(A,F,H)=>{A.fillStyle=v,A.fillRect(0,0,F,H);for(let K=0;K<C;K++){let nt=l()*H,rt=2+l()*7,X=l()*6;A.strokeStyle=R,A.globalAlpha=.05+l()*.17,A.lineWidth=.6+l()*2.2,A.beginPath();for(let it=0;it<=F;it+=16)A.lineTo(it,nt+Math.sin(it/F*Math.PI*2+X)*rt);A.stroke()}A.globalAlpha=1},D=L(512,256,T("#e8c08a","#8d5a28",150),[1,1]);p.background=L(1024,512,(v,R,C)=>{let A=v.createLinearGradient(0,0,0,C);A.addColorStop(0,"#fff0d6"),A.addColorStop(.5,"#eebf8c"),A.addColorStop(1,"#96603a"),v.fillStyle=A,v.fillRect(0,0,R,C),v.filter="blur(16px)";for(let[F,H,K,nt,rt]of[[120,70,130,150,"#fffbe9"],[270,70,130,150,"#fffbe9"],[470,130,90,170,"#c4653f"],[570,90,120,210,"#7d9fae"],[720,60,150,170,"#fffbe9"],[900,120,80,190,"#d9a441"]])v.fillStyle=rt,v.fillRect(F,H,K,nt)}),p.background.mapping=Qs,p.backgroundBlurriness=.12,p.fog=new Lr("#e9bd8c",90,330);let P=new na("#ffe9c4",3.3);P.castShadow=!0,P.shadow.mapSize.set(2048,2048),P.shadow.bias=-4e-4,P.shadow.normalBias=.05,Object.assign(P.shadow.camera,{left:-36,right:36,top:36,bottom:-36,near:5,far:140}),p.add(P,P.target,new Kr("#fff6e6","#8d6a44",.3));let x=new en({vertexColors:!0,roughness:.36,metalness:0}),w=new en({color:"#f2b632",roughness:.24,metalness:.75}),J=new Ge,B=new Bn,G=new Yn;function _(v,R,C=0,A=0,F=0,H=0,K=0,nt=0,rt=1,X=rt,it=rt){let st=v.index?v.toNonIndexed():v.clone();st.applyMatrix4(J.compose(a(C,A,F),B.setFromEuler(G.set(H,K,nt)),a(rt,X,it)));let Ft=new ve(R),xt=st.attributes.position.count,Zt=new Float32Array(xt*3);for(let $t=0;$t<xt;$t++)Ft.toArray(Zt,$t*3);st.setAttribute("color",new yn(Zt,3));for(let $t in st.attributes)["position","normal","color"].includes($t)||st.deleteAttribute($t);return st}function tt(v,R=x){let C=new Pe(Fi(v),R);return C.castShadow=C.receiveShadow=!0,C}let b=(v,R,C,A=.12)=>new wl(v,R,C,f?1:2,Math.min(A,v/2.1,R/2.1,C/2.1)),z=(v,R,C,A=20)=>new hs(v,R,C,A),V=(v,R=16)=>(f&&(R=Math.min(R,12)),new ds(v,R,Math.ceil(R*.7))),O=Math.PI/2,Mt=(v,R,C)=>{let A=new gi([[-R/2,0],[R/2,0],[R/2,.18],[0,C],[-R/2,.18]].map(H=>new Bt(...H))),F=new Li(A,{depth:v,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:2});return F.translate(0,0,-v/2),F.rotateY(O),F},at=(v,R,C=.24)=>[_(V(.085,10),"#1a1210",C,v,R),_(V(.085,10),"#1a1210",-C,v,R)],_t=4.5,ct=.5,Dt=.78,se=p,ot=[[-1.3,.02],[-1.3,ct-.07],[-1.23,ct],[-Dt-.2,ct],[-Dt-.17,ct-.16],[-Dt+.17,ct-.16],[-Dt+.2,ct],[Dt-.2,ct],[Dt-.17,ct-.16],[Dt+.17,ct-.16],[Dt+.2,ct],[1.23,ct],[1.3,ct-.07],[1.3,.02]],zt=[[-1.3,.02],[-1.3,ct-.07],[-1.23,ct],[1.23,ct],[1.3,ct-.07],[1.3,.02]],Wt=new en({map:D,roughness:.5,side:fn}),te=new en({color:"#8a5c2c",roughness:.7,side:fn}),Ht=new en({color:"#d9432f",roughness:.36,side:fn});function ee(v,R,C=!0){let A=[],F=[],H=[],K=R.length,nt=(X,it)=>[X.p.x+X.s.x*it[0],X.p.y+it[1],X.p.z+X.s.z*it[0]];for(let X=0;X<(C?K:K-1);X++){let it=R[X],st=R[(X+1)%K],Ft=A.length/3;v.forEach(xt=>{A.push(...nt(xt,it),...nt(xt,st));let Zt=(Math.abs(xt.t.x)>.7?xt.p.x:xt.p.z)/9;F.push(Zt,it[0]*.22+it[1]*.2,Zt,st[0]*.22+st[1]*.2)});for(let xt=0;xt<v.length-1;xt++,Ft+=2)H.push(Ft,Ft+2,Ft+1,Ft+1,Ft+2,Ft+3)}let rt=new dn;return rt.setAttribute("position",new ze(A,3)),rt.setAttribute("uv",new ze(F,2)),rt.setIndex(H),rt.computeVertexNormals(),rt}let Oe=["#d3203a","#1765bd","#ffc814","#7a3aa3","#f26a1b","#f4f1ea","#33373f"],ae=["red","blue","yellow","purple","orange","white","black"],Se=(v,R,C,A=1)=>[_(z(.26*A,.34*A,1.5*A,10),"#9a6435",R,.75*A,C),_(V(1.35*A,12),v,R,2.5*A,C),_(V(.85*A,10),v,R+.75*A,2*A,C+.3*A),_(V(.8*A,10),v,R-.7*A,2.1*A,C-.2*A)],Te=(v,R,C,A=1)=>[_(z(.07*A,.07*A,1*A,6),"#3f8a3a",R,.5*A,C),...[0,1,2,3,4].map(F=>_(V(.24*A,8),v,R+Math.cos(F*1.257)*.3*A,1.05*A,C+Math.sin(F*1.257)*.3*A,0,0,0,1,.6,1)),_(V(.2*A,8),"#ffd23f",R,1.12*A,C)],mt=(v,R,C,A)=>[_(z(.2,.32,C,8),"#a87442",v,C/2,R,0,0,.06),...[0,1,2,3,4,5].map(F=>_(V(1,8),F%2?A:"#4da24a",v+Math.cos(F*1.047)*1.15,C-.12,R+Math.sin(F*1.047)*1.15,0,-F*1.047,-.38,1.3,.16,.42)),_(V(.3,8),"#7a4a22",v,C-.25,R)],Tt=(v,R,C=3.6,A=2.6)=>[_(b(C,A,3),v,0,A/2,0),_(Mt(C+.7,3.9,1.7),R,0,A,0),_(b(.85,1.5,.2,.05),"#6b3f1f",0,.75,1.5),_(b(.7,.7,.2,.05),"#9fdcf3",-1.1,1.6,1.5),_(b(.7,.7,.2,.05),"#9fdcf3",1.1,1.6,1.5)],Lt={tree:()=>[...Se("#5ba33f",-1.1,.4,1.15),...Se("#6fb04a",1.6,-1,.9),...Se("#4e9438",1.2,1.8,.7)],pine:()=>[[-1.2,.5,1.2],[1.6,-.8,1],[.9,1.9,.75]].flatMap(([v,R,C])=>[_(z(.28*C,.34*C,C,8),"#9a6435",v,.5*C,R),_(new Zn(1.45*C,1.9*C,14),"#2f7a3f",v,1.7*C,R),_(new Zn(1.1*C,1.7*C,14),"#3a8c4a",v,2.8*C,R)]),jungle:()=>[...mt(-1.2,.2,4.4,"#2f8a3c"),...mt(1.5,-1,3.4,"#3b9a45"),_(V(1,10),"#2f7d36",.8,.6,1.8,0,0,0,1.2,.8,1)],palm:()=>[...mt(0,0,4.9,"#58b04a"),_(V(.26,8),"#8a5a2c",.35,4.5,.2),_(V(.26,8),"#8a5a2c",-.2,4.45,.35)],flower:()=>[[-1.4,.3,"#e8639a"],[0,-1,"#ffffff"],[1.3,.4,"#e2382c"],[-.3,1.5,"#f2902f"],[1.8,-1.4,"#b06fd0"],[-1.6,-1.4,"#ffffff"]].flatMap(([v,R,C])=>Te(C,v,R,1.15)),bloom:()=>[...Te("#ff5fa2",-1,.2,2.3),...Te("#f2902f",1.5,-.7,1.8),...Te("#b06fd0",.9,1.7,1.4)],mushroom:()=>[[-.9,0,1.3],[1.3,-.6,.9],[.7,1.5,.7]].flatMap(([v,R,C])=>[_(z(.35*C,.5*C,1.4*C,12),"#f6ecd8",v,.7*C,R),_(new ds(1.15*C,16,8,0,Math.PI*2,0,O),"#d9322a",v,1.3*C,R),...[0,1,2,3].map(A=>_(V(.2*C,8),"#ffffff",v+Math.cos(A*1.57+.4)*.72*C,2.05*C,R+Math.sin(A*1.57+.4)*.72*C))]),house:()=>Tt("#f7e3b0","#c33a2a"),barn:()=>[...Tt("#c8372b","#7a4a35",4.6,3),_(b(1.8,2.1,.25,.05),"#f6ecd8",0,1.05,1.52)],shop:()=>[...Tt("#a9d3e8","#2f77b8"),_(b(3.6,.2,1,.05),"#ffd23f",0,2.2,1.9,.3)],windmill:()=>[_(z(1.55,2.2,6.2,8),"#f6ecd8",0,3.1,0),_(new Zn(2,1.9,8),"#d9432f",0,7.1,0),_(b(1.1,1.8,.3),"#2f77b8",0,.9,2),_(z(.5,.5,.4),"#f2b632",0,5.7,1.6,O)],boat:()=>[_(b(1.7,.7,3.4,.3),"#d9432f",0,.5,0),_(b(1.3,.2,2.9,.1),"#e8c08a",0,.85,0),_(z(.08,.08,3.6,8),"#9a6435",0,2.5,.2),_(new Zn(1.3,2.7,3),"#ffffff",0,2.8,-.1,0,0,0,.12,1,1)],blocks:()=>[_(b(1.6,1.6,1.6),"#d9432f",-.9,.8,0),_(b(1.6,1.6,1.6),"#2f77b8",.9,.8,.1,0,.2),_(b(1.6,1.6,1.6),"#f2b632",0,2.4,0,0,.5),_(new Zn(1,1.4,4),"#3a9a4c",0,3.9,0,0,.8)]},Xt={0:["#ffffff","#f2b3b3","horn","#3a2b26"],1:["#f29bb0","#f6aabd","ear"],2:["#f4efe4","#4a3b36","wool"],18:["#8a5a33","#e8c79a","big"],19:["#f0932b","#ffffff","ear","#2a1a12"],20:["#2fa84f","#ffd23f","beak"]},Rt=v=>{let[R,C,A,F]=Xt[v]||Xt[1];return[_(V(.8,14),R,0,.95,0,0,0,0,1,1,1.2),_(V(.6,14),A==="wool"?C:R,0,1.8,.45),_(V(.36,12),C,0,1.62,.85,0,0,0,1.1,.8,.8),...[[.4,.45],[-.4,.45],[.4,-.45],[-.4,-.45]].map(H=>_(z(.18,.18,.55,10),A==="wool"?C:R,H[0],.27,H[1])),...A==="wool"?[...Array(9)].map((H,K)=>_(V(.42,8),R,Math.cos(K*2.4)*.6,1.1+Math.sin(K*1.7)*.4,Math.sin(K*2.4)*.75)).concat(_(V(.4,8),R,0,2.25,.35)):[],...A==="horn"?[.3,-.3].map(H=>_(new Zn(.11,.4,8),"#e8d2a4",H,2.4,.4)):[],...A==="big"?[.62,-.62].map(H=>_(V(.28,10),C,H,1.9,.35,0,0,0,.5,1,1)):[.42,-.42].map(H=>_(V(.2,8),R,H,2.3,.35)),...A==="beak"?[_(new Zn(.22,.5,10),"#f2932c",0,1.7,1.25,O),_(V(.4,10),"#e2382c",.75,1.1,-.1,0,0,0,.35,1.3,1.4),_(V(.4,10),"#2f77b8",-.75,1.1,-.1,0,0,0,.35,1.3,1.4)]:[],...F?[[.6,1.2,.2],[-.55,1.3,-.3],[.3,1.65,-.35],[-.62,.8,.35]].map(H=>_(V(.32,8),F,...H,0,0,0,A==="ear"?.35:1,1,A==="ear"?.35:1)):[],...at(1.98,.95,.24)]},ye=Fi([_(z(.5,.5,.26,24),"#23262b",0,0,0,0,0,O),_(z(.36,.36,.3,24),"#f7e6c4",0,0,0,0,0,O),_(z(.13,.13,.36,12),"#23262b",0,0,0,0,0,O),_(b(.33,.65,.14,.02),"#23262b"),_(b(.33,.14,.65,.02),"#23262b")]),Gt=v=>_(z(.2,.2,.3,10),"#c9ccd1",0,.62,v,O),Me=(v,R)=>[_(b(1.8,.36,R,.12),"#23262b",0,.75,0),_(b(1.95,.3,R,.1),v,0,1.05,0),_(b(.18,.75,R,.07),v,.9,1.45,0),_(b(.18,.75,R,.07),v,-.9,1.45,0),_(b(1.95,.75,.18,.07),v,0,1.45,R/2-.09),_(b(1.95,.75,.18,.07),v,0,1.45,-R/2+.09),Gt(R/2+.05),Gt(-R/2-.05)],Ce=["#e2382c","#2f77b8","#f0b429","#8a4fb5","#e8639a"],Ie=(v,R=11,C=.42)=>[...Array(R)].map((A,F)=>_(V(C,8),Array.isArray(v)?v[F%v.length]:v,Math.sin(F*2.4)*.5,1.45+F%3*.17,(F/(R-1)-.5)*2.5)),k={0:v=>[...Rt(1).map(R=>R.clone().translate(0,.95,.75)),...Rt(2).map(R=>R.clone().translate(0,.95,-.85))],1:()=>[[-.5,1.55],[0,1.55],[.5,1.55],[-.25,1.98],[.25,1.98]].flatMap(v=>[_(z(.26,.26,2.9,14),"#9a6435",v[0],v[1],0,O),_(z(.21,.21,2.94,14),"#ecc78f",v[0],v[1],0,O)]),2:()=>[[-.35,1.75,.8,"#e2382c"],[.4,1.7,0,"#2f77b8"],[-.3,1.75,-.8,"#8a4fb5"]].flatMap(([v,R,C,A])=>[_(b(.95,.95,.95),A,v,R,C,0,.2),_(b(1,.98,.22,.03),"#ffd23f",v,R,C,0,.2),_(V(.18,8),"#ffd23f",v+.12,R+.55,C),_(V(.18,8),"#ffd23f",v-.12,R+.55,C)]),3:()=>[0,1,2,3,4].flatMap(v=>[_(z(.025,.025,2,4),"#7a5a40",Math.sin(v*2.5)*.35,2.3,(v-2)*.5),_(V(.55,12),Ce[v],Math.sin(v*2.5)*.5,3.5+v%2*.55,(v-2)*.62,0,0,0,1,1.18,1)]),4:()=>Ie("#22252b"),6:()=>[-.95,0,.95].flatMap(v=>[_(V(.42,10),"#ffd23f",0,1.6,v,0,0,0,1,.85,1.25),_(V(.3,10),"#ffd23f",0,2.12,v+.25),_(new Zn(.13,.3,8),"#f2902f",0,2.08,v+.62,O),...at(2.2,v+.5,.13)]),7:()=>Ie(Ce,13,.36),8:()=>Ie("#f2b632"),9:()=>[_(b(1.6,.2,3,.05),"#4fc3e8",0,1.72,0),_(new Mn(.42,.17,8,18),"#e2382c",.1,1.88,.6,O),_(V(.35,10),"#ffd23f",-.25,1.95,-.75)]},Qe=["#3a9a4c","#f0b429","#e8639a","#2f77b8","#33373f","#8a4fb5","#4fb0c6","#f26a1b","#d3203a","#2f77b8"];function oe(v,R){let C=new An,A=tt(v);C.add(A),C.userData={body:A,half:R},C.wheels=[];for(let F of[R*.6,-R*.6])for(let H of[-Dt,Dt]){let K=new Pe(ye,x);K.castShadow=!0,K.position.set(H,.4,F),C.add(K),C.wheels.push(K)}return se.add(C),C}function He(v){let R=v===Oe[6]?"#d3203a":"#23262b",C=oe([_(b(1.75,.42,4.5,.14),R,0,.75,0),_(z(.86,.86,2.7,32),v,0,1.72,.55,O),_(z(.9,.9,.5,32),"#23262b",0,1.72,1.85,O),_(z(.66,.66,.12,28),"#f7e6c4",0,1.72,2.12,O),_(b(1.8,.32,.4,.1),v,0,.72,2.25),_(b(1.85,2,1.5,.14),v,0,1.9,-1.35),_(b(1.89,.75,.8,.08),"#bfe9f7",0,2.25,-1.35),_(b(2.2,.26,1.95,.12),"#23262b",0,3.02,-1.35),_(z(.36,.26,.95,22),"#23262b",0,2.85,1.55),_(V(.13,10),"#1a1210",.27,1.88,2.17),_(V(.13,10),"#1a1210",-.27,1.88,2.17),_(new Mn(.27,.05,8,16,Math.PI),"#1a1210",0,1.62,2.18,0,0,Math.PI),Gt(-2.35)],2.25),A=new Pe(Fi([_(new Mn(.87,.07,8,30),"#fff",0,1.72,1.55),_(new Mn(.87,.07,8,30),"#fff",0,1.72,-.3),_(new Mn(.7,.07,8,28),"#fff",0,1.72,2.12),_(V(.4),"#fff",0,2.55,.5),_(new Mn(.36,.06,8,22),"#fff",0,3.3,1.55,O)]),w);return A.castShadow=!0,C.add(A),C}let Ot=()=>[0,1,2,3].flatMap(v=>[_(b(.24,4,.16,.05),"#9a6435",Math.sin(v*O)*2,Math.cos(v*O)*2,0,0,0,-v*O),_(b(1,2.9,.08,.03),v%2?"#ffffff":"#f2b632",Math.sin(v*O)*2.35+Math.cos(v*O)*.52,Math.cos(v*O)*2.35-Math.sin(v*O)*.52,.02,0,0,-v*O)]).concat(_(V(.38),"#d9432f",0,0,.15)),ne={},jt,de,I={P:{back:[[11.5,73.4],[12.9,57.4],[14.4,39.3],[17.6,28.9],[24,23.3],[28,22.9],[37.9,23.6],[47.6,25.8],[58.3,25.1],[65.5,22.1],[73.5,21.6],[90,23.7],[108.9,27.3],[116.1,30.8],[118.3,39.5],[113.8,48.5],[108.1,51.5],[97.4,55.4],[89.4,59.2],[83.9,59.7],[78.5,57.2],[73.1,54.7],[67.6,55.8],[59.5,60.1],[52.4,65],[44.8,69.6]],gate:[[44.8,69.6],[38.3,70.6],[31,73.1],[24.7,75.5],[21.9,77.3],[19.8,81],[16.5,84.1]],wiggle:[[44.8,69.6],[49.5,76.7],[54.9,83],[60.5,88.2],[63.6,95.2],[65.4,103.2],[64.3,109.2],[62.8,113.9],[59.2,119.2],[58,125],[55.6,130.7],[55.7,135.6],[54.8,140],[53.3,144.1],[54.1,148.6],[54.5,152.5],[53.4,156],[54.5,160.3],[55.7,164.6],[56.2,168.8],[57.5,171.9],[59.5,174.6],[60,178.5],[58,182.5],[54.2,185.3],[48.7,185.7],[44.1,184],[39.8,181.8],[34.5,178.8],[30.1,176.4],[27.4,174.3],[24.1,171.6]],left:[[8.9,90.6],[5.8,94.6],[3.7,100.6],[2.3,111.7],[1.5,121.9],[.9,133.2],[.6,146.3],[.2,155.2],[.9,159.3],[2.9,164.1],[6.2,167.5],[10,169.2],[14.2,169.7],[19.2,170.5],[24.1,171.6]],exit:[[41.5,136.7],[41.6,144.3],[42.1,152.6],[41.6,158.1],[39.5,162.8],[35.5,166.4],[30.7,168.3],[25.9,169.2],[21.3,169.5],[16.9,169.6],[14.2,169.7]],climb:[[16.5,84.1],[21.1,88.6],[23.9,94.9],[28.2,101.1],[32.7,105.8],[37.1,110],[39.9,114.4],[42.4,119.2]],loop:[[26.6,124.4],[29.9,115.1],[32.1,106.7],[32.3,99.8],[32.5,95.3],[36.6,91.1],[43,88.6],[50.7,88.6],[55.4,93.7],[56,100.2],[53.2,106.4],[48.5,113]],spur:[[24.1,171.6],[26.5,175.3],[27.6,179.3],[28.8,184.4],[30,189.3],[30.8,193.2],[30.9,196.8],[30.2,199.8],[28.6,202.4],[26,205.4]],oval:[[26.6,199],[25.9,192.5],[25.3,185.7],[23.9,181.3],[20.6,179.4],[16.5,179.5],[13,182.9],[12.1,187.8],[12.7,193.1],[13.6,199.6],[16,204.3],[19.3,207],[22.8,207.5],[26,205.4],[27.1,202.2]],logs:[[30.8,193.2],[31.4,196.5],[32.5,200.1],[34.5,204.1],[37.5,206.6],[41.5,206.8],[45.5,205.1],[48.2,201.7],[48.8,197.1],[47.1,193.3],[44.3,191.9],[39.1,191.8],[35.9,192.5]]},A:{turntable:[10.6,82],roundhouse:[-.7,88.6],crane:[64.5,105.8],mountain:[33.4,131.9],rainbow:[64,66.2],red:[107.1,46.6],gates:[30.6,75.2],crossing:[12.7,58.8],bridgeL:[2.5,111.8],logyard:[36.7,192.8],clip:[57.6,172.9],truck:[53.3,110.2],dump:[18.8,199.3],digger:[30.9,152.7],donut:[93.2,44.9],whale:[47.2,28.8],mL:[23.5,126],mR:[44.5,133],mF:[29.7,142]}},y=I.P,Y=I.A,yt=(v,R)=>{let C=new Pe(v,R);return C.castShadow=C.receiveShadow=!0,p.add(C),C},dt=(v,R=.42,C={})=>new en({color:v,roughness:R,side:fn,...C}),wt=(v,R,C)=>{let A=L(v,R,C);return A.anisotropy=8,A},At=!0,ht=At?200:150,ut=At?238:300,Ct=f?9:13,N=wt(ht*Ct,ut*Ct,(v,R,C)=>{let A=(()=>{let xt=23;return()=>(xt=xt*16807%2147483647)/2147483647})();v.fillStyle="#1d1e27",v.fillRect(0,0,R,C);let F=(xt,Zt,$t,_e,gt)=>{v.save(),v.translate(xt,Zt),v.rotate($t),v.scale(_e,_e),gt(),v.restore()},H=(xt,Zt,$t,_e,gt=0)=>{v.fillStyle=_e;for(let qt=0;qt<xt;qt++)v.save(),v.rotate(qt*2*Math.PI/xt),v.beginPath(),v.ellipse(0,-Zt/2-gt,$t/2,Zt/2,0,0,7),v.fill(),v.restore()},K=(xt,Zt,$t,_e)=>{v.fillStyle=_e,v.beginPath(),v.arc(xt,Zt,$t,0,7),v.fill()},nt=(xt,Zt,$t,_e)=>{v.fillStyle=$t,v.beginPath(),v.moveTo(0,0),v.quadraticCurveTo(Zt,-xt*.45,0,-xt),v.quadraticCurveTo(-Zt,-xt*.45,0,0),v.fill(),v.strokeStyle=_e,v.lineWidth=2.5,v.beginPath(),v.moveTo(0,0),v.lineTo(0,-xt*.85);for(let gt=1;gt<4;gt++)v.moveTo(0,-xt*gt*.2),v.lineTo(Zt*.32,-xt*(gt*.2+.13)),v.moveTo(0,-xt*gt*.2),v.lineTo(-Zt*.32,-xt*(gt*.2+.13));v.stroke()},rt={daisy(){H(10,46,22,"#a86a80",6),H(10,26,15,"#552a42",6),K(0,0,13,"#b98a3c"),K(0,0,6,"#6d4520")},blue(){H(5,24,17,"#bcc2d2",2),H(5,13,6,"#51609a",3),K(0,0,5,"#c09a4a")},tulip(){v.fillStyle="#934a62",v.beginPath(),v.moveTo(0,8),v.bezierCurveTo(-34,-6,-24,-44,-34,-60),v.quadraticCurveTo(-12,-46,-9,-34),v.quadraticCurveTo(-6,-58,0,-68),v.quadraticCurveTo(6,-58,9,-34),v.quadraticCurveTo(12,-46,34,-60),v.bezierCurveTo(24,-44,34,-6,0,8),v.fill(),v.strokeStyle="#6e3049",v.lineWidth=4,v.beginPath(),v.moveTo(0,0),v.lineTo(0,-40),v.stroke()},bud(){K(0,-18,22,"#7d4137"),v.fillStyle="#7d4137",v.beginPath(),v.moveTo(-14,-32),v.lineTo(-8,-56),v.lineTo(0,-40),v.lineTo(8,-56),v.lineTo(14,-32),v.fill(),v.strokeStyle="#a06a54",v.lineWidth=3;for(let xt of[-9,0,9])v.beginPath(),v.moveTo(xt*.4,0),v.quadraticCurveTo(xt*1.4,-18,xt*.5,-36),v.stroke()},olive(){for(let xt of[-.7,0,.7])F(0,0,xt,1,()=>nt(74-Math.abs(xt)*22,30,"#59624a","#3f4836"))},gold(){for(let xt of[-1,-.35,.35,1])F(0,0,xt,1,()=>nt(62-Math.abs(xt)*14,22,"#8d632c","#65431e"))},heart(){v.fillStyle="#525c44",v.beginPath(),v.moveTo(0,10),v.bezierCurveTo(-52,-14,-34,-60,0,-36),v.bezierCurveTo(34,-60,52,-14,0,10),v.fill(),v.strokeStyle="#39432f",v.lineWidth=3,v.beginPath(),v.moveTo(0,8),v.lineTo(0,-34),v.moveTo(0,-6),v.lineTo(18,-26),v.moveTo(0,-6),v.lineTo(-18,-26),v.stroke()}};v.lineCap="round";for(let xt=0;xt<170;xt++){v.strokeStyle=xt%3?"#4f463c":"#48513f",v.lineWidth=5+A()*6;let Zt=A()*R,$t=A()*C,_e=A()*7;v.beginPath(),v.moveTo(Zt,$t);for(let gt=0;gt<4;gt++){let qt=[Zt+Math.cos(_e)*90,$t+Math.sin(_e)*90];_e+=(A()-.5)*2.2,Zt=qt[0]+Math.cos(_e)*90,$t=qt[1]+Math.sin(_e)*90,v.quadraticCurveTo(...qt,Zt,$t)}v.stroke()}let X=[],it=(xt,Zt,$t,_e)=>{for(let gt=0,qt=0;gt<$t*30&&qt<$t;gt++){let Ae=A()*R,fe=A()*C;X.some(pe=>Math.hypot(pe[0]-Ae,pe[1]-fe)<pe[2]+Zt)||(X.push([Ae,fe,Zt]),qt++,F(Ae,fe,A()*6.28,_e*(.85+A()*.3),rt[xt]))}};it("daisy",62,95,1.25),it("tulip",56,110,1.1),it("olive",46,190,1.15),it("gold",44,130,1.1),it("heart",40,130,1),it("bud",36,100,1),it("blue",24,620,1.05);for(let xt=0;xt<1500;xt++)K(A()*R,A()*C,3+A()*3.5,"#a9a08e");let st=150;for(let[xt,Zt,$t,_e]of[[0,0,R,st],[0,C-st,R,st],[0,0,st,C],[R-st,0,st,C]])v.fillStyle="#191a22",v.fillRect(xt,Zt,$t,_e);v.strokeStyle="#4a3d33",v.lineWidth=86,v.strokeRect(82,82,R-164,C-164),v.strokeStyle="#82765f",v.lineWidth=5,v.strokeRect(34,34,R-68,C-68),v.strokeRect(130,130,R-260,C-260);let Ft=(xt,Zt,$t,_e,gt)=>{let qt=Math.round(Math.hypot($t-xt,_e-Zt)/78);for(let Ae=0;Ae<=qt;Ae++){let fe=xt+($t-xt)*Ae/qt,pe=Zt+(_e-Zt)*Ae/qt;Ae%2?F(fe,pe,0,1,()=>{H(6,24,14,"#b8b0a0",2),K(0,0,5,"#b98a3c")}):F(fe,pe,gt,1,()=>{for(let Ze of[-1,1])F(0,0,Ze*1.9,1,()=>nt(38,17,"#8d8b78","#66655a"))})}};Ft(82,82,R-82,82,O),Ft(82,C-82,R-82,C-82,O),Ft(82,82,82,C-82,0),Ft(R-82,82,R-82,C-82,0);for(let xt=0;xt<9e4;xt++)v.globalAlpha=.07,v.fillStyle=xt%2?"#fff":"#000",v.fillRect(A()*R,A()*C,3,3);v.globalAlpha=1});{yt(b(ht,.5,ut,.2),dt("#191a22",1)).position.set(ht/2,-.3,ut/2);let R=yt(new _i(ht,ut),new en({map:N,roughness:1,color:"#b9b2ad"}));R.rotation.x=-O,R.position.set(ht/2,-.02,ut/2),R.castShadow=!1;let C=wt(2048,2048,(F,H,K)=>{for(let nt=0;nt<16;nt++){let rt=-l()*500;for(;rt<H;){let X=420+l()*620;F.save(),F.beginPath(),F.rect(rt,nt*K/16,X,K/16),F.clip(),F.translate(rt,nt*K/16),T(["#c98a3e","#bf7f34","#d0924a","#b9782f"][l()*4|0],"#7a4715",12)(F,X,K/16),F.fillStyle="#7a4a1a",F.globalAlpha=.55,F.fillRect(0,0,X,2.5),F.fillRect(0,0,2.5,K/16),F.restore(),rt+=X}}});C.wrapS=C.wrapT=ls,C.repeat.set(11,11);let A=yt(new _i(1300,1300),new en({map:C,roughness:.3}));A.rotation.x=-O,A.rotation.z=.1,A.position.set(80,-.56,120),A.castShadow=!1}p.fog=null;let pt=v=>{let R=new Pi(v.map(C=>a(...C)),!1,"centripetal");return R.arcLengthDivisions=600,R},lt=(v,R=2)=>{let C=v.map(A=>[...A]);for(let A=0;A<R;A++)C=C.map((F,H)=>H&&H<C.length-1?F.map((K,nt)=>(C[H-1][nt]+2*K+C[H+1][nt])/4):F);return C},It=(v,R=0,C=1,A=.7)=>{let F=Math.max(4,Math.round(v.getLength()*(C-R)/A));return[...Array(F+1)].map((H,K)=>{let nt=R+(C-R)*K/F,rt=v.getPointAt(nt),X=v.getTangentAt(nt).setY(0).normalize();return{p:rt,t:X,s:a(X.z,0,-X.x)}})},Et=dt("#26272c",.45),Pt=dt("#8b9096",.6),Qt=dt("#5b6068",.6),we=()=>Wt,vt={};function ie(v,R,{m:C=Wt,seam:A=8,k:F=1}={}){let H=vt[v]=pt(lt(R,F));yt(ee(It(H),ot),C);let K=H.getLength(),nt=[];for(let rt=0;rt<K;rt+=A){let X=rt/K,it=H.getPointAt(X),st=H.getTangentAt(X);nt.push(_(new kn(2.62,.03,.09),"#6e4620",it.x,it.y+ct+.002,it.z,0,Math.atan2(st.x,st.z)))}return C===Wt&&p.add(tt(nt)),H}let le=(v,R)=>v.map(([C,A],F)=>[C,R(F,C,A),A]),Nt=(v,R,C)=>{let A=Math.max(0,Math.min(1,(C-v)/(R-v)));return A*A*(3-2*A)},ce=[34.5,127.5],Je=9.2,rn=5,pn=[Y.turntable[0]+1.5,Y.turntable[1]+.5];y.back[0]=[pn[0]-.3,pn[1]-6.6],y.gate[y.gate.length-1]=[pn[0]+6.4,pn[1]+.6],y.climb[0]=[pn[0]+6.4,pn[1]+.6],y.left[0]=[pn[0]-1.8,pn[1]+6.4];let rr=v=>4*Nt(6.5,10,v)*(1-Nt(14,18,v))+1.5*Nt(19,21,v)*(1-Nt(22.5,24,v)),Rl=(v,R,C,A=Je)=>[...Array(C+1)].map((F,H)=>{let K=v+(R-v)*H/C;return[ce[0]+Math.cos(K)*A,rn,ce[1]+Math.sin(K)*A]}),Oi=.5,ar={back:"Red station",gate:"Rainbow",climb:"Mountain",left:"Black bridge",wiggle:"Crane",mount:"Mountain",spur:"Log yard",oval:"Round and round",logs:"Log yard"},Bi=[],or=v=>{let R=[0];for(let C=1;C<v.length;C++)R.push(R[C-1]+v[C].distanceTo(v[C-1]));return R},lr=(v,R=Oi)=>{let C=or(v),A=C.at(-1),F=Math.max(2,Math.round(A/R)),H=[],K=0;for(let nt=0;nt<=F;nt++){let rt=A*nt/F;for(;K<v.length-2&&C[K+1]<rt;)K++;H.push(a().lerpVectors(v[K],v[K+1],Math.min(1,(rt-C[K])/(C[K+1]-C[K]||1))))}return{p:H,len:A,n:H.length-1}},_a=(v,R,C,A)=>{let F=Math.max(.05,Math.acos(Math.max(-1,Math.min(1,R.dot(A))))),H=4/3*Math.tan(F/4)/(2*Math.sin(F/2)),K=v.distanceTo(C)*H,nt=v.clone().addScaledVector(R,K),rt=C.clone().addScaledVector(A,-K),X=[];for(let it=0;it<=40;it++){let st=it/40,Ft=1-st;X.push(a(0,0,0).addScaledVector(v,Ft*Ft*Ft).addScaledVector(nt,3*Ft*Ft*st).addScaledVector(rt,3*Ft*st*st).addScaledVector(C,st*st*st))}return X},ys=(v,R=14)=>{for(let C=0;C<R;C++){let A=v.map(F=>F.clone());for(let F=2;F<v.length-2;F++)v[F].copy(A[F-1]).add(A[F+1]).addScaledVector(A[F],2).multiplyScalar(.25)}return v},Kn={},oi=(v,R,C=2)=>{let A=pt(lt(R,C)),F=A.getLength(),H=Math.round(F/Oi);Kn[v]=ys([...Array(H+1)].map((K,nt)=>A.getPointAt(nt/H)))};oi("back",le(y.back,rr));let Vn=(v,R)=>[pn[0]+Math.cos(v)*R,pn[1]+Math.sin(v)*R],cr=-.5,Ms=.6;oi("gate",le([...y.gate.slice(0,-3),Vn(cr,11),Vn(cr,8.5),Vn(cr,6.6)],()=>0)),oi("wiggle",le(y.wiggle,()=>0)),oi("left",le(y.left.slice(0,-2),v=>3.4*Nt(0,3,v)*(1-Nt(5,7.6,v))));{let v=le([Vn(Ms,6.6),Vn(Ms,8.5),Vn(Ms,11),...y.climb.slice(2,-1)],A=>rn*Nt(1.2,5,A)),R=y.loop.slice(1),C=[1.7,0];oi("mount",[...v,...Rl(-1.12,3.3,26),...le(R,A=>C[A]??0),[43.7,0,119],[42.6,0,126],[41.5,0,133],[41.8,0,138],...le(y.exit.slice(1,-1),()=>0)],1)}oi("spur",le([[15.5,169.9],[20.5,171.2],...y.spur.slice(1,-3),[31.1,198.6]],()=>0)),Kn.oval=(()=>{let v=lt(le([...y.oval.slice(0,-2),y.oval[0]].slice(0,-1),()=>0),0),R=new Pi(v.map(H=>a(...H)),!0,"centripetal");R.arcLengthDivisions=600;let C=Math.round(R.getLength()/Oi),A=[...Array(C)].map((H,K)=>R.getPointAt(K/C));for(let H=0;H<30;H++)A=A.map((K,nt)=>K.clone().multiplyScalar(2).add(A[(nt+C-1)%C]).add(A[(nt+1)%C]).multiplyScalar(.25));let F=0;return A.forEach((H,K)=>{H.distanceTo(a(24.6,0,206.6))<A[F].distanceTo(a(24.6,0,206.6))&&(F=K)}),A=[...A.slice(F),...A.slice(0,F)],A.push(A[0].clone()),A})(),oi("logs",le([[30.6,192],...y.logs.slice(1,-1),[34,190.4]],()=>0));let zi=(v,R)=>v.reduce((C,A,F)=>A.distanceTo(R)<v[C].distanceTo(R)?F:C,0);{let v=Kn.spur,R=zi(v,a(30.4,0,191.5));Kn.spurA=v.slice(0,R+1),Kn.spurB=v.slice(R),delete Kn.spur}ar.spurA="Log yard",ar.spurB="Round track";let bn={},li=[],hr=a(pn[0],0,pn[1]),ur=[{n:"wye",legs:[["gate",0,9],["back",1,10],["wiggle",0,10]],ways:[[0,1],[0,2],[1,2]]},{n:"fan",legs:[["left",1,1],["mount",1,9],["wiggle",1,13],["spurA",0,9]],ways:[[0,1],[0,2],[0,3]]},{n:"logs",legs:[["spurA",1,7],["spurB",0,6],["logs",0,8],["logs",1,3]],ways:[[0,1],[0,2],[0,3]]},{n:"round",legs:[["spurB",1,0],["oval",0,10],["oval",1,5]],ways:[[0,2],[1,2]]},{n:"table",legs:[["back",0,0],["gate",1,0],["mount",0,0],["left",0,0]],ways:[[0,1],[0,2],[0,3],[1,3],[2,3]],table:1}];{let v={};ur.forEach(R=>R.legs.forEach(([C,A,F])=>{(v[C]||=[0,0])[A]=Math.round(F/Oi)}));for(let R in Kn){let[C,A]=v[R]||[0,0],F=Kn[R];bn[R]={name:R,...lr(F.slice(C,F.length-A)),ends:[null,null]}}ur.forEach((R,C)=>{let A=R.legs.map(([H,K])=>{let nt=bn[H].p,rt=K?nt.at(-1):nt[0],X=K?nt.at(-3):nt[2];return{l:H,e:K,p:rt.clone(),out:X.clone().sub(rt).normalize()}}),F={...R,i:C,legs:A,arcs:{}};li.push(F),A.forEach((H,K)=>{bn[H.l].ends[H.e]=[C,K]});for(let[H,K]of R.ways){let nt=A[H],rt=A[K],X,it=nt.out.clone().negate();X=_a(nt.p,it,rt.p,rt.out);let st=lr(X);F.arcs[H+"-"+K]=st,F.arcs[K+"-"+H]={p:[...st.p].reverse(),len:st.len,n:st.n}}})}let M=v=>{let R=0;return v.map((C,A)=>{let F=v[Math.max(0,A-1)],H=v[Math.min(v.length-1,A+1)],K=H.clone().sub(F).setY(0).normalize();return A&&(R+=C.distanceTo(v[A-1])),{p:C,t:K,s:a(K.z,0,-K.x),d:R}})};function U(v,R,C=!0,A=0){let F=[],H=[],K=[],nt=R.length,rt=(it,st)=>[it.p.x+it.s.x*st[0],it.p.y+st[1]+A,it.p.z+it.s.z*st[0]];for(let it=0;it<(C?nt:nt-1);it++){let st=R[it],Ft=R[(it+1)%nt],xt=F.length/3;v.forEach(Zt=>{F.push(...rt(Zt,st),...rt(Zt,Ft)),H.push(Zt.d/9,st[0]*.22+st[1]*.2,Zt.d/9,Ft[0]*.22+Ft[1]*.2)});for(let Zt=0;Zt<v.length-1;Zt++,xt+=2)K.push(xt,xt+2,xt+1,xt+1,xt+2,xt+3)}let X=new dn;return X.setAttribute("position",new ze(F,3)),X.setAttribute("uv",new ze(H,2)),X.setIndex(K),X.computeVertexNormals(),X}let et=v=>{let R=new Pi(v.filter((C,A)=>A%4===0||A===v.length-1),!1,"centripetal");return R.arcLengthDivisions=600,R};{let A=function(K){for(let nt=0;nt<K.length;nt+=16){let rt=K[nt];v.push(_(new kn(2.62,.03,.09),"#6e4620",rt.p.x,rt.p.y+ct+.002,rt.p.z,0,Math.atan2(rt.t.x,rt.t.z)))}},v=[],R=[],C=[];for(let K in bn){let nt=bn[K];if(vt[K]=et(nt.p),K==="mount"){let rt=zi(nt.p,a(ce[0]+Math.cos(-1.1)*Je,rn,ce[1]+Math.sin(-1.1)*Je)),X=zi(nt.p,a(ce[0]+Math.cos(3.2)*Je,rn,ce[1]+Math.sin(3.2)*Je)),it=zi(nt.p,a(42,0,137.5)),st=Math.min(nt.p.length-1,it+26);vt.top=et(nt.p.slice(rt,X+1)),vt.climb=et(nt.p.slice(0,rt+1)),vt.exitA=et(nt.p.slice(it,st+1)),nt.tun=[zi(nt.p,a(43.7,0,119)),it];let Ft=M(nt.p);R.push(U(Ft.slice(0,rt+1),ot),U(Ft.slice(X,it+1),ot),U(Ft.slice(st),ot)),C.push(U(Ft.slice(rt,X+1),ot)),yt(U(Ft.slice(it,st+1),ot),Et),A(Ft.slice(0,rt)),A(Ft.slice(X,it)),A(Ft.slice(st))}else if(K==="left"){let rt=M(nt.p),X=rt.length-1,it=[.02,.2,.62,.76].map(st=>Math.round(st*X));vt.leftA=et(nt.p.slice(0,it[1]+1)),vt.leftB=et(nt.p.slice(it[1],it[2]+1)),vt.leftC=et(nt.p.slice(it[2],it[3]+1)),yt(U(rt.slice(0,it[1]+1),ot),Et),R.push(U(rt.slice(it[1],it[2]+1),ot),U(rt.slice(it[3]),ot)),yt(U(rt.slice(it[2],it[3]+1),ot),Et),A(rt.slice(it[1],it[2])),A(rt.slice(it[3]))}else{let rt=M(nt.p);R.push(U(rt,ot)),A(rt)}}let F=[],H=[];for(let K of li)K.ways.forEach(([nt,rt],X)=>{let it=M(K.arcs[nt+"-"+rt].p);if(!K.table){F.push(U(it,zt,!0,-X*.004));for(let st of[-Dt,Dt])H.push(U(it,[[st-.17,ct+.012],[st+.17,ct+.012]],!1))}});yt(Fi(R),Wt),yt(Fi(C),Pt),yt(Fi(F),Wt),yt(Fi(H),te).castShadow=!1,p.add(tt(v))}let q=(v,R,C=0,A=0,F=1)=>{let H=new An;return H.position.set(v,A,R),H.rotation.y=C,H.scale.setScalar(F),p.add(H),H},Q=(v,...R)=>(R.forEach(C=>{C.castShadow=C.receiveShadow=!0,v.add(C)}),v),St=(v,R)=>{let C=vt[v],A=C.getPointAt(R),F=C.getTangentAt(R);return{p:A,a:Math.atan2(F.x,F.z)}};{let v=[];for(let[R,C]of[["back",[.42,.62,.82]],["climb",[.55,.78]]])for(let A of C){let{p:F,a:H}=St(R,A);F.y>.8&&v.push(_(b(2.3,F.y,1.5,.12),R==="back"?"#33353b":"#4b4f57",F.x,F.y/2,F.z,0,H))}p.add(tt(v))}{let v=q(...pn,0),R=[_(z(7,7.3,.36,40),"#7f858c",0,.18,0)];for(let X=0;X<14;X++)R.push(_(b(1.1,.12,1.5,.04),"#686e75",Math.cos(X*.449)*6.15,.37,Math.sin(X*.449)*6.15,0,-X*.449+O));R.push(_(z(.55,.55,1.1,16),"#d9a86a",-7.6,.55,3.4)),v.add(tt(R));let C=(X,it,st,Ft,xt)=>{let Zt=new gi;Zt.absarc(0,0,it,st,Ft,!1),Zt.absarc(0,0,X,Ft,st,!0);let $t=new Li(Zt,{depth:xt,bevelEnabled:!0,bevelSize:.12,bevelThickness:.12,bevelSegments:2,curveSegments:26});return $t.rotateX(-O),$t},A=Math.PI-.62,F=Math.PI+.62,H=q(...pn,-.12),K=L(256,128,(X,it,st)=>{X.fillStyle="#b9b3aa",X.fillRect(0,0,it,st);for(let Ft=0;Ft<8;Ft++)for(let xt=0;xt<9;xt++)X.fillStyle=["#aaa49b","#c5bfb5","#a29b92"][(xt*7+Ft*3)%3],X.fillRect(xt*30-Ft%2*15+1,Ft*16+1,28,14)},[.09,.16]);Q(H,new Pe(C(8.6,20.5,A,F,6.2),dt("#ffffff",.8,{map:K})),new Pe(C(8.2,21,A-.02,F+.02,.5),dt("#d9b27a",.6)));let nt=new en({color:"#1f63c9",roughness:.12,metalness:.1,transparent:!0,opacity:.9,side:fn});[[8.2,12.6,6.5,1.1],[12.2,16.8,7.5,1.2],[16.4,21.2,8.6,1.3]].forEach(([X,it,st,Ft])=>{let xt=new Pe(C(X,it,A-.05,F+.05,Ft),nt);xt.position.y=st,Q(H,xt)});let rt=[];for(let X=-2;X<=2;X++){let it=Math.PI+X*.235;rt.push(_(b(.35,3,2.6,.05),"#2c3f63",Math.cos(it)*20.6,3.4,-Math.sin(it)*20.6,0,it));for(let st of[2.6,3.6,4.5])rt.push(_(b(.42,.14,2.6,.02),"#e9e4d8",Math.cos(it)*20.65,st,-Math.sin(it)*20.65,0,it));rt.push(_(b(.42,3,.16,.02),"#e9e4d8",Math.cos(it)*20.65,3.4,-Math.sin(it)*20.65,0,it))}for(let X of[A,F])for(let it of[11,14.5,18]){let st=Math.cos(X)*it,Ft=-Math.sin(X)*it;rt.push(_(b(2.4,2.9,.5,.05),"#2c3f63",st,3.4,Ft,0,X)),rt.push(_(b(2.4,.15,.6,.02),"#e9e4d8",st,3.4,Ft,0,X),_(b(.15,2.9,.6,.02),"#e9e4d8",st,3.4,Ft,0,X))}for(let X of[-1,0,1]){let it=Math.PI+X*.38;rt.push(_(b(.6,4.6,2.7,.1),"#c8202c",Math.cos(it)*8.5,2.7,-Math.sin(it)*8.5,0,it),_(b(.7,.25,2.5,.03),"#f3e9dc",Math.cos(it)*8.4,2.6,-Math.sin(it)*8.4,0,it),_(b(.7,3.6,.2,.03),"#f3e9dc",Math.cos(it)*8.4,2.7,-Math.sin(it)*8.4,0,it))}H.add(tt(rt))}{let v=(F,H)=>{let{p:K,a:nt}=St("leftB",F),rt=q(K.x,K.z,nt),X=[];for(let it of[-2.1,2.1])for(let st of[-.7,.7])X.push(_(b(.5,H,.5,.05),"#1f2024",it,H/2,st));X.push(_(b(6.2,.8,2.7,.12),"#2b2c31",0,H+.2,0));for(let it of[-2.1,2.1])for(let st=1;st<H-1;st+=2)X.push(_(b(.25,2.4,.25,.03),"#1f2024",it,st+.8,0,.65));return rt.add(tt(X)),{p:K,a:nt}};v(.1,9.5),v(.9,9.5);let R=vt.leftB,C=[];for(let F of[-1,1])for(let H=0;H<=8;H++){let K=.1+.8*H/8,nt=R.getPointAt(K),rt=R.getTangentAt(K),X=nt.x+rt.z*F*1.75,it=nt.z-rt.x*F*1.75,st=Math.atan2(rt.x,rt.z);H<8&&C.push(_(b(.22,.28,4,.03),"#1f2024",X,nt.y+.5,it+1.6,0,st),_(b(.22,.28,4,.03),"#1f2024",X,nt.y+3.3,it+1.6,0,st),_(b(.2,3.9,.2,.03),"#1f2024",X,nt.y+1.9,it+1.6,H%2?.8:-.8,st*0))}p.add(tt(C));let A=[];for(let F of["leftA","leftC","exitA"]){let H=vt[F];for(let K=.8;K<H.getLength();K+=1.5){let nt=K/H.getLength(),rt=H.getPointAt(nt),X=H.getTangentAt(nt);A.push(_(b(3.1,.2,.55,.04),"#17181b",rt.x,rt.y+ct-.02,rt.z,0,Math.atan2(X.x,X.z)))}}p.add(tt(A))}{let v=q(...ce),R=(F,H,K,nt,rt,X,it,st,Ft,xt=!1)=>{let Zt=new hs(H,F,nt-K,rt,X,!0).toNonIndexed(),$t=Zt.attributes.position;for(let pe=0;pe<$t.count;pe++){let Ze=$t.getX(pe),qe=$t.getY(pe),Ss=$t.getZ(pe),Ye=1+Math.sin(Math.round(Math.atan2(Ss,Ze)*rt/6.283)*2.7+Math.round(qe*2)*1.9)*Ft;$t.setXYZ(pe,Ze*Ye,qe,Ss*Ye)}Zt.computeVertexNormals(),Zt.deleteAttribute("uv");let _e=new Float32Array($t.count*3),gt=new ve(it),qt=new ve(st),Ae=new ve;for(let pe=0;pe<$t.count;pe+=3){let Ze=($t.getY(pe)+$t.getY(pe+1)+$t.getY(pe+2))/3/(nt-K)+.5;Ae.lerpColors(gt,qt,Nt(.15,.85,Ze));for(let qe=0;qe<3;qe++)Ae.toArray(_e,(pe+qe)*3)}Zt.setAttribute("color",new yn(_e,3));let fe=new Pe(Zt,new en({vertexColors:!0,roughness:.5,flatShading:!0,side:fn}));return fe.position.y=(K+nt)/2,fe};Q(v,R(13.2,11.9,0,rn+.9,26,3,"#a5623c","#2c9a4a",.035),R(7.4,4.6,rn-.2,rn+6.4,17,3,"#238a40","#45b562",.06),R(4.7,.5,rn+6.2,rn+12.4,13,3,"#b9d8c0","#ffffff",.09));let C=new Pe(new Zr(6,12,48),dt("#2c9a4a",.6));C.rotation.x=-O,C.position.y=rn+.05,Q(v,C);let A=F=>{q(ce[0]+Math.cos(F)*12.6,ce[1]+Math.sin(F)*12.6,-F+O).add(tt([_(b(5.6,.9,2.6,.1),"#8b9096",0,4.6,0),_(b(.9,4.4,2.6,.1),"#8b9096",-2.4,2.2,0),_(b(.9,4.4,2.6,.1),"#8b9096",2.4,2.2,0),_(b(4,4.2,1.6,.02),"#15120f",0,2.1,-.2)]))};A(.92),A(1.95),A(-.75)}{let v=0,R=1e9;for(let st=0;st<400;st++){let Ft=vt.wiggle.getPointAt(st/400),xt=Math.hypot(Ft.x-Y.crane[0],Ft.z-Y.crane[1]+6);xt<R&&(R=xt,v=st/400)}let{p:C,a:A}=St("wiggle",v),F=q(C.x,C.z,A),H=F.fade=1,K=[_(b(7,.45,7.6,.12),"#5b6068",0,.2,0)];for(let st of[-2.5,2.5])for(let Ft of[-2.5,2.5])K.push(_(z(.5,.5,6.4,14),"#e3b57a",st,3.4,Ft));K.push(_(b(6.2,.7,6.2,.15),"#f5c518",0,6.6,0));for(let st of[-2.4,2.4])for(let Ft of[-2.4,2.4])K.push(_(b(.9,3.6,.9,.1),"#f5c518",st,8.6,Ft));K.push(_(b(6.4,.6,6.4,.15),"#f5c518",0,10.5,0),_(z(2.2,3.7,1.5,4),"#f5c518",0,11.4,0,0,Math.PI/4),_(z(2,2,.8,24),"#2b2c31",0,12.4,0)),F.add(tt(K));let nt=ne.crane=q(C.x,C.z,-O-.35,12.8),rt=ne.craneAt=C.clone(),X=nt.fade=1,it=[_(b(2.4,2.6,2.6,.15),"#f5c518",0,1.4,0),_(b(2.6,1.2,2.2,.1),"#2b2c31",0,1.4,-3),_(b(.3,5,.3,.03),"#f5c518",.8,4.6,.5,.12),_(b(.3,5,.3,.03),"#f5c518",-.8,4.6,.5,.12),_(z(.05,.05,12,5),"#d8d8d8",0,4.6,7,1.24)];for(let st of[-.8,.8])for(let Ft of[1.2,2.7])it.push(_(b(.32,.32,15,.03),"#f5c518",st,Ft,8));for(let st=0;st<8;st++)for(let Ft of[-.8,.8])it.push(_(b(.16,2.1,.16,.02),st%2?"#2b2c31":"#f5c518",Ft,1.95,1.6+st*1.75,st%2?.75:-.75));it.push(_(z(.06,.06,8,5),"#e6e6e6",0,-2.4,14.2),_(V(.7),"#d9322a",0,-6.8,14.2),_(new Mn(.7,.2,8,18),"#2b2c31",0,-7.9,14.2)),nt.add(tt(it))}{let{p:v,a:R}=St("back",.862),C=q(v.x,v.z,R),A=C.fade=1,F=(H,K,nt,rt,X)=>{let it=new gi;it.absarc(0,0,K,0,Math.PI,!1),H&&it.absarc(0,0,H,Math.PI,0,!0);let st=new Pe(new Li(it,{depth:rt,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,curveSegments:30}),dt(nt,.45));return st.position.set(0,X,-rt/2),st};Q(C,F(3.6,6.6,"#e9c48c",1.6,4.2),F(5.4,6.1,"#f07fae",1.9,4.2),F(4.7,5.4,"#ffd45e",1.95,4.2),F(3.95,4.7,"#f5f0ff",1.9,4.2),F(3.4,4,"#c98be0",2,4.2)),C.add(tt([_(b(1.6,5.2,1.5,.15),"#ef86b6",-5,2.4,0),_(b(1.6,5.2,1.5,.15),"#ef86b6",5,2.4,0),...[-1,1].flatMap(H=>[_(V(1.1),"#bfe0f2",H*5.6,4.6,.3),_(V(1.3),"#dff0fa",H*4.6,4.9,.3),_(V(.9),"#bfe0f2",H*3.8,4.5,.3)])]))}{let{p:v,a:R}=St("back",.6),C=St("back",.545),A=ne.pad=q(Y.red[0]-3.5,Y.red[1]-4.5,0),F=L(256,256,rt=>{rt.fillStyle="#cf2330",rt.fillRect(0,0,256,256),rt.strokeStyle="#fff",rt.lineWidth=13,rt.beginPath(),rt.arc(128,128,82,0,7),rt.stroke(),rt.fillStyle="#fff",rt.font="800 110px sans-serif",rt.textAlign="center",rt.textBaseline="middle",rt.fillText("H",128,134)}),H=new Pe(new _i(9,9),dt("#fff",.4,{map:F}));H.rotation.x=-O,H.position.y=4.95,Q(A,H),A.add(tt([_(b(9.6,.7,9.6,.15),"#cf2330",0,4.55,0),...[[-4,-4],[4,-4],[-4,4],[4,4]].map(rt=>_(z(.45,.45,4.4,12),"#e3b57a",rt[0],2.2,rt[1])),_(b(3.4,8.5,3.4,.12),"#c01f2b",-6.5,4.2,-4),_(b(3.9,.6,3.9,.1),"#8f1620",-6.5,8.7,-4),_(b(2.2,3.6,2.2,.12),"#c01f2b",-6.5,10.8,-4),_(b(1.2,1.2,5.4,.1),"#2b2c31",-6.5,12.2,-2.8),_(z(.8,.8,2.9,16),"#2b2c31",-6.5,13.3,-4,0,0,O)]));let K=vt.back,nt=[];for(let rt of[.5,.56,.62]){let X=St("back",rt);X.p.y>1&&nt.push(_(b(3.4,X.p.y,2.6,.15),"#c01f2b",X.p.x,X.p.y/2,X.p.z,0,X.a))}p.add(tt(nt))}for(let v of[.31,.435]){let{p:R,a:C}=St("back",v),A=q(R.x,R.z,C,R.y),F=[];for(let H of[-1.75,1.75]){F.push(_(b(.3,.4,9,.03),"#202126",H,.5,0),_(b(.3,.35,5.4,.03),"#202126",H,4,0));for(let K of[-1,1])F.push(_(b(.3,4.1,.3,.03),"#202126",H,2.2,K*3.5,K*-.46));for(let[K,nt]of[[-1.8,.5],[0,-.5],[1.8,.5]])F.push(_(b(.2,3.9,.2,.02),"#202126",H,2.2,K,nt))}for(let H of[-2.4,0,2.4])F.push(_(b(3.6,.25,.25,.03),"#202126",0,4,H));A.add(tt(F))}{let{p:v,a:R}=St("gate",.42),C=q(v.x,v.z,R),A=C.fade=1,F=[_(b(6.6,.55,6,.12),"#efcb95",0,.2,0)];for(let H of[-2.4,2.4]){for(let K of[-1.7,1.7])F.push(_(z(.36,.36,5,12),"#e3b57a",H,2.7,K));F.push(_(b(1.7,.4,5.6,.06),"#26272c",H,5.4,0,0,0,H>0?-.25:.25))}C.add(tt(F))}ne.gates={u:St("back",.055)};{let v=(A,F,H,K,nt="#b06a3a",rt=.62)=>[_(z(rt,rt,K,14),nt,A,F,H,O),_(z(rt*.8,rt*.8,K+.05,14),"#e6b98a",A,F,H,O)],R=q(40.6,199.4,.5,0,.92),C=[];for(let A of[-3.4,3.4])C.push(_(b(3,1.1,8.6,.12),"#efcb95",A,.5,0),_(b(2.6,1.1,6.4,.12),"#e6bd84",A,1.6,-.4),...v(A,2.7,-.6,6));C.push(...v(-.6,2.5,0,8.4,"#9c4f28"),...v(.65,2.5,0,8.4,"#9c4f28"),...v(0,3.5,0,8.4,"#9c4f28"),_(b(2,.5,8,.1),"#23262b",0,1.4,0)),R.add(tt(C))}{let{p:v,a:R}=St("wiggle",.62),C=q(Y.clip[0],Y.clip[1]-1,0),A=0,F=1e9;for(let K=0;K<400;K++){let nt=vt.wiggle.getPointAt(K/400),rt=Math.hypot(nt.x-Y.clip[0],nt.z-Y.clip[1]);rt<F&&(F=rt,A=K/400)}let H=St("wiggle",A);C.position.set(H.p.x,0,H.p.z),C.rotation.y=H.a,C.add(tt([_(b(6.6,.62,3.6,.1),"#6b7078",0,.1,0),_(b(1.6,.7,.3,.03),"#f4f4f4",-2.4,.12,0),_(b(1.6,.7,.3,.03),"#f4f4f4",2.4,.12,0)]))}{let v=q(Y.donut[0]-4,Y.donut[1]+1,0,.5);Q(v,new Pe((()=>{let R=new Mn(2.3,1,14,30);return R.rotateX(O),R})(),dt("#ef3f96",.3)))}let Yt=(v,R,C,A,F)=>{q(v,R,C,0,1.1).add(tt([_(b(2.4,.5,5.4,.12),"#2b2c31",0,.9,0),_(b(2.4,1.9,1.9,.2),A,0,2,1.7),_(b(2.1,.8,.3,.05),"#bfe9f7",0,2.3,2.62),_(b(2.6,.3,3.3,.08),F,0,1.35,-1.1),_(b(.25,1.3,3.3,.06),F,1.25,2,-1.1),_(b(.25,1.3,3.3,.06),F,-1.25,2,-1.1),_(b(2.6,1.3,.25,.06),F,0,2,.5),...[-1.7,1.7].flatMap(K=>[-1.2,1.2].map(nt=>_(z(.7,.7,.5,18),"#1d1e22",nt,.7,K,0,0,O)))]))};Yt(46.5,104.5,2.5,"#f0862c","#f5c518"),Yt(Y.dump[0]-1,Y.dump[1]-4.5,.6,"#f5c518","#f5c518"),Yt(Y.digger[0]-1,Y.digger[1],-.9,"#f5c518","#f5c518");function Ut(v,R,C,A,F=1){let H=vt[v],K=H.getLength(),nt=0,rt=2.25,X=Oe[C],it=(st,Ft,xt)=>{xt||(nt+=rt+Ft+.35),rt=Ft;let Zt=gt=>{let qt=Math.max(0,Math.min(1,R-F*gt/K));return H.getPointAt(qt)},$t=Zt(nt-Ft*.6),_e=Zt(nt+Ft*.6);st.position.addVectors($t,_e).multiplyScalar(.5),st.position.y+=ct-.06,st.lookAt($t.x,$t.y+ct-.06,$t.z)};it(He(X),2.25,!0),it(oe([...Me(X,2.6),...Ie("#22252b",7,.4).map(st=>st.scale(1,1,.75))],1.3),1.3);for(let st of A){let Ft=st==="coach"?oe([...Me(X,3.8),_(b(1.6,.25,.7,.06),"#e8c08a",0,1.3,.85),_(b(1.6,.25,.7,.06),"#e8c08a",0,1.3,-.85),...Rt(20).map(xt=>xt.translate(0,.95,.8)),...Rt(19).map(xt=>xt.translate(0,.95,-.95))],1.9):oe([...Me(Qe[st],3.4),...k[st](X)],1.7);it(Ft,st==="coach"?1.9:1.7)}}let kt=At?{x:122,z:116,a:O}:{x:48,z:238,a:0};{let v=At?41:38,R=At?19:17,C=v-R,A=[],F=(gt,qt)=>A.push([kt.x+Math.cos(kt.a)*gt+Math.sin(kt.a)*qt,0,kt.z-Math.sin(kt.a)*gt+Math.cos(kt.a)*qt]);for(let gt=0;gt<=6;gt++)F(-C+2*C*gt/6,R);for(let gt=1;gt<18;gt++){let qt=O-Math.PI*gt/18;F(C+Math.cos(qt)*R,Math.sin(qt)*R)}for(let gt=0;gt<=6;gt++)F(C-2*C*gt/6,-R);for(let gt=1;gt<18;gt++){let qt=-O-Math.PI*gt/18;F(-C+Math.cos(qt)*R,Math.sin(qt)*R)}let H=vt.black=new Pi(A.map(gt=>a(...gt)),!0,"centripetal");H.arcLengthDivisions=900;let K=It(H,0,1,.6),nt=1.55,rt=dt("#4a4d55",.25,{metalness:.5});for(let gt of[-1,1])yt(ee(K,[[gt*Dt*nt-.16,.3],[gt*Dt*nt-.16,.82],[gt*Dt*nt+.16,.82],[gt*Dt*nt+.16,.3]]),rt);let X=H.getLength(),it=[];for(let gt=0;gt<X;gt+=1.75){let qt=gt/X,Ae=H.getPointAt(qt),fe=H.getTangentAt(qt);it.push(_(b(4.5,.34,.8,.05),"#1b1c21",Ae.x,.2,Ae.z,0,Math.atan2(fe.x,fe.z)))}p.add(tt(it));let st=gt=>oe([_(b(1.8,.36,gt,.1),"#141519",0,.72,0),_(b(1.95,1.5,gt,.12),"#7d1426",0,1.65,0),_(b(1.99,.12,gt-.1,.03),"#e2b548",0,1.12,0),...[-1,1].flatMap(qt=>[...Array(5)].map((Ae,fe)=>_(b(.08,.5,.5,.03),"#fff0c2",qt*.98,1.85,(fe-2)*gt*.17))),_(z(1.02,1.02,gt,30),"#c9ced6",0,2.12,0,O,0,0,1,1,.62),...[...Array(9)].map((qt,Ae)=>_(z(1.05,1.05,.07,30),"#9aa1ab",0,2.12,(Ae-4)*gt*.108,O,0,0,1,1,.62)),Gt(gt/2),Gt(-gt/2)],gt/2),Ft=gt=>oe([_(b(1.8,.36,gt,.1),"#141519",0,.72,0),_(b(1.95,1.85,gt,.1),"#8a1a2c",0,1.85,0),...[...Array(8)].map((qt,Ae)=>_(b(2.02,1.6,.1,.03),"#6d1020",0,1.85,(Ae-3.5)*gt*.125)),_(b(2.05,.2,gt+.1,.06),"#6d1020",0,2.85,0),_(b(.4,.12,gt,.04),"#d9d4cb",0,2.98,0),_(b(2.08,1.35,1.1,.05),"#a12437",0,1.75,0),Gt(gt/2),Gt(-gt/2)],gt/2),xt=oe([_(b(1.75,.42,5.6,.14),"#141519",0,.75,.2),_(z(.82,.82,3.7,32),"#1c1d22",0,1.75,.75,O),_(z(.88,.88,.6,32),"#101114",0,1.75,2.5,O),_(b(1.85,1.9,1.6,.12),"#1c1d22",0,1.9,-1.7),_(b(1.89,.7,.8,.08),"#ffe9a8",0,2.2,-1.7),_(b(2.15,.24,2,.1),"#101114",0,2.95,-1.7),_(z(.34,.26,1,22),"#101114",0,2.85,2.3),_(b(1.9,.3,.3,.06),"#a3182b",0,.78,3),_(b(1.5,.7,.9,.1),"#141519",0,.45,3.25,.5),Gt(-2.6),...[-1,1].flatMap(gt=>[...[1.1,-.1,-1.3].map(qt=>_(z(.62,.62,.22,24),"#a3182b",gt*.95,.72,qt,0,0,O)),_(b(.14,.16,3,.04),"#c9ced6",gt*1.1,.72,-.1)])],2.8),Zt=new Pe(Fi([_(V(.42),"#fff",0,2.62,1.2),_(V(.36),"#fff",0,2.6,.1),_(V(.3),"#fff",0,2.62,2.75),_(new Mn(.36,.07,8,22),"#fff",0,3.35,2.3,O),_(new Mn(.84,.06,8,30),"#fff",0,1.75,1.8),_(new Mn(.84,.06,8,30),"#fff",0,1.75,-.6)]),w);Zt.castShadow=!0,xt.add(Zt);let $t=oe([_(b(1.8,.36,3,.1),"#141519",0,.72,0),_(b(1.95,1.3,3,.12),"#1c1d22",0,1.5,0),_(b(1.99,.1,2.9,.03),"#e2b548",0,1.95,0),...Ie("#0d0e10",8,.42).map(gt=>gt.scale(1,1,.8).translate(0,.62,0)),Gt(1.5),Gt(-1.5)],1.5),_e=[[xt,3],[$t,1.5],[st(5.4),2.7],[st(5.4),2.7],[Ft(5),2.5]];jt=gt=>{let qt=0,Ae=0;for(let[fe,pe]of _e){Ae&&(qt+=(Ae+pe+.35)*nt),Ae=pe;let Ze=Ye=>H.getPointAt(((gt-Ye/X)%1+1)%1),qe=Ze(qt-pe*.6*nt),Ss=Ze(qt+pe*.6*nt);fe.scale.setScalar(nt),fe.position.addVectors(qe,Ss).multiplyScalar(.5),fe.position.y=.72,fe.lookAt(qe.x,.72,qe.z)}xt.updateMatrixWorld(!0),de=xt.localToWorld(a(0,3.6,2.3))},jt(.1)}{let Ft=function($){X&&(K.remove(X),X.children.forEach(j=>j.geometry.dispose())),X=new An;let Z=$.filter(j=>j.distanceTo(hr)<6.8).map(j=>j.clone().sub(hr)),ft=M(Z),bt=new Pe(U(ft,zt),Wt);bt.castShadow=bt.receiveShadow=!0,X.add(bt);for(let j of[-Dt,Dt])X.add(new Pe(U(ft,[[j-.17,ct+.012],[j+.17,ct+.012]],!1),te));K.add(X),it=h?0:2.2},Zt=function($,Z){let ft=ci==="cover"||Tn===3;for(let bt of xt){let j=bt.g.position,he=Ma.x,Kt=Ma.z,re=Z.x-he,me=Z.z-Kt,Ue=re*re+me*me,Be=F(((j.x-he)*re+(j.z-Kt)*me)/Ue,0,1),Nn=Math.hypot(he+re*Be-j.x,Kt+me*Be-j.z),nn=!ft&&Tn!==1&&Tn!==2&&Nn<4.5&&Be<.86;bt.k=H(bt.k,nn?.16:1,1-Math.exp(-$*7));let gn=bt.k<.97;for(let Un of bt.m)Un.transparent!==gn&&(Un.transparent=gn,Un.depthWrite=!gn,Un.needsUpdate=!0),Un.opacity=gn?bt.k:1}},mh=function($){qe.forEach(([Z,ft,bt],j)=>{dh(En-bt+ft*.6,Wn),dh(En-bt-ft*.6,Dn),Z.position.addVectors(Wn,Dn).multiplyScalar(.5),Z.position.y+=ct-.06,ui.copy(Wn),ui.y=Z.position.y+(Wn.y-Dn.y)*.5,Z.lookAt(ui),j||xa.subVectors(Wn,Dn).normalize();for(let he of Z.wheels)he.rotation.x+=Pn*$*2;if(Qn){let he=F((Qn.t-j*.09)/.9,0,1),Kt=Math.sin(he*Math.PI);Z.position.y+=Kt*5,Z.rotateY(he*Math.PI)}})},Ll=function(){Qn||ci!=="ride"||(Qn={t:0},Pn=0,Ne=null,mn=null,u("knock"))},Pd=function(){let $=Ye.length-1,Z=Ss+.01,ft=$,bt=En-Z;for(;bt<0&&ft>0;)ft--,bt+=Ye[ft].len;let j=Ye.slice(ft).reverse().map(Kt=>({...Kt,p:[...Kt.p].reverse(),dir:Kt.e?1-Kt.dir:Kt.dir}));if(!ft&&bt<0&&(bt=0),Ye=j,En=Ye.at(-1).len-bt,Qn=null,u("clunk"),Ln=1,es(),!Ye.at(-1).e){let Kt=Ye.at(-1),re=li[Kt.node];[Kt.from,Kt.to]=[Kt.to,Kt.from]}mn=null,Ne=null},es=function(){let $=r("go");$.className="rb"+(Ln?" stop":""),$.innerHTML=Ln?'<svg viewBox="0 0 24 24"><path d="M6 6h12v12H6z"/></svg>Stop':'<svg viewBox="0 0 24 24"><path d="M7 4v16l13-8z"/></svg>Go'},Ud=function(){let $=r("fork");if(!Ne){if(!$.hidden){$.hidden=!0,$.k="";for(let bt in ns)ns[bt].visible=!1}return}let Z=Ne.n.i+"/"+Ne.l,ft=xh(Ne.w);if($.k!==Z){$.k=Z,$.hidden=!1;for(let bt of["L","M","R"]){let j=ft.indexOf(bt);if(r(bt).hidden=j<0,ns[bt].visible=j>=0,j<0)continue;let he=ph(Ne.n,Ne.w[j].b);r(bt).lastElementChild.textContent=he;let Kt=Ne.n.arcs[Ne.l+"-"+Ne.w[j].b].p,re=Kt.at(-1),me=Kt.at(-3);ns[bt].position.set(re.x,re.y+1.5,re.z),ns[bt].rotation.y=Math.atan2(re.x-me.x,re.z-me.z)}}ft.forEach((bt,j)=>{r(bt).className=mn===null?"":mn===j?"on":"off",ns[bt].scale.setScalar(mn===null?1+(h?0:Math.sin(hi*6)*.12):mn===j?1.35:.55)})},vh=function($){if(hi+=$,Qn)Qn.t+=$,Qn.t>1.3&&Pd();else if(ci==="ride"){let re=Ln?dr>0?17:9.5:0;dr>0&&(dr-=$);let me=Id(),Ue=Ye.at(-1),Be=Ue.len-En;if(me){let nn=fh(me.n,me.l);Be<40&&!Ne&&nn.length>1&&(Ne={...me,w:nn},mn=null),nn.length>1&&mn===null&&Be<26&&(re=Math.min(re,Math.max(0,(Be-1)*.6))),me.n.table&&Be<14&&(re=Math.min(re,it>.02?Math.max(0,(Be-1)*.6):6.5)),nn.length===1&&me.n.table&&Be<26&&!Ue.set&&(Ue.set=1,Ft(me.n.arcs[me.l+"-"+nn[0].b].p))}else!Ue.e&&li[Ue.node].table&&(re=Math.min(re,6.5));let Nn=xa.y;if(re>0&&(re*=1-F(Nn,-.3,.3)*.9),Pn+=F(re-Pn,-$*(re<Pn?12:0),$*5),Pn<.02&&!re&&(Pn=0),Ne&&mn===null&&Pn<.8&&Il!==Ne.n.i&&(Il=Ne.n.i,g("Which way?")),Ne||(Il=-1),En+=Pn*$,En>=Ue.len)if(me){let nn=fh(me.n,me.l),gn=nn.length===1?nn[0].b:mn===null?null:nn[mn].b;if(gn===null)En=Ue.len-.01;else{let Un=me.n.arcs[me.l+"-"+gn];En-=Ue.len,Ye.push({p:Un.p,len:Un.len,n:Un.n,node:me.n.i,from:me.l,to:gn}),Ne=null}}else{let nn=li[Ue.node].legs[Ue.to];En-=Ue.len,Pl(bn[nn.l],nn.e)}}mh($);let Z=qe[0][0].position;Pn>.6&&(Cl+=$*Pn,Cl>3.2&&(Cl=0,u("chuff",++uh),uh%2&&Nl(1))),_e.forEach((re,me)=>{re.got||Qn||(re.x-Z.x)**2+(re.z-Z.z)**2<7&&Math.abs(re.y-Z.y-2.4)<2.5&&(re.got=1,qt.got[me]=1,u("strike",1047,.035,.7,0,"bell"),Dl(re.x,re.y,re.z,0,6,0,"#ffd23f",.6,.9,0),Fl(),Ae(),Object.keys(qt.got).length===_e.length&&(qt.rounds++,Dd("You got every star!","big",6),g("You got every star!"),u("hooray"),Ld(Z),setTimeout(()=>{d||(qt.got={},_e.forEach(Ue=>Ue.got=0),Fl(),Ae())},6e3)))});let ft=qe.some(([re])=>re.position.distanceTo(ne.gateP)<17),bt=ft?1:0;bt&&!ne.down&&u("strike",690,.07,1.5),ne.down=bt,ne.g=H(ne.g||0,bt,1-Math.exp(-$*3)),ne.arms.forEach(([re,me])=>{re.rotation.z=-me*(1-ne.g)*1.35});let j=Z.distanceTo(ne.craneAt)<24;ne.c=H(ne.c||0,j?1:0,1-Math.exp(-$*.9)),ne.crane.rotation.y=-O-.35+ne.c*1.5+(h?0:Math.sin(hi*.6)*.06);let he=Math.hypot(Z.x-ne.padP.x,Z.z-ne.padP.z)<24;ne.fly=H(ne.fly,he?1:0,1-Math.exp(-$*(he?.8:.6))),ne.rotor.rotation.y+=$*(ne.fly>.03?22:0);let Kt=ne.fly;ne.heli.position.set(Math.sin(hi*.7)*5*Kt,4.98+Kt*9+Math.sin(hi*1.7)*.5*Kt,Math.sin(hi*1.4)*2.6*Kt),ne.heli.rotation.set(0,Math.cos(hi*.7)*.7*Kt,-Math.cos(hi*.7)*.16*Kt),it>0&&(it=Math.max(0,it-$*1.9)),K.rotation.y=it*it*.45,jt(hi*.022%1),Ul>0&&(Ul-=$)<=0&&(r("say").hidden=!0),Ud()},Mh=function($){let Z=qe[0][0].position,ft=Wn.copy(xa).setY(0).normalize(),bt=innerHeight>innerWidth,j=Ye.at(-1),he=bt?66:52,Kt=2.6,re=j.e&&j.e.tun?(()=>{let gn=(j.dir?j.len-En:En)/Oi;return gn>j.e.tun[0]-(j.dir?14:4)&&gn<j.e.tun[1]+(j.dir?4:14)})():!1;if(ci==="cover"||Tn===3)bt?(Dn.set(64,350,140),ui.set(61,0,112),he=46):(Dn.copy(Fd),ui.copy(Od),he=innerWidth/innerHeight<1.45?36:31),Kt=3;else if(Tn===1)Dn.set(Z.x+ft.x*1.9,Z.y+3.4,Z.z+ft.z*1.9),ui.set(Z.x+ft.x*20,Z.y+2+xa.y*20,Z.z+ft.z*20),he=bt?78:66,Kt=11;else if(re)Dn.set(ce[0]+34,24,ce[1]+4),ui.set(ce[0]+4,2,ce[1]);else{let gn=(Tn===2?24:Ne&&mn===null?17:14.5)+(bt?5:0),Un=(Tn===2?40:Ne?12.5:7.6)+(bt?3:0);if(Dn.set(Z.x-ft.x*gn,Z.y+Un,Z.z-ft.z*gn),ui.set(Z.x+ft.x*9,Z.y+1.2,Z.z+ft.z*9),Tn===0&&Math.hypot(Z.x-ce[0],Z.z-ce[1])<Je+2&&Z.y>2){let be=Z.x-ce[0],Jt=Z.z-ce[1],je=Math.hypot(be,Jt)||1;Dn.set(ce[0]+be/je*(bt?38:30),15,ce[1]+Jt/je*(bt?38:30)),ui.set(H(ce[0],Z.x,.5),6,H(ce[1],Z.z,.5))}}let me=bs?1:1-Math.exp(-$*Kt);Ma.lerp(Dn,me),yh.lerp(ui,bs?1:1-Math.exp(-$*(Tn===1?9:4))),Sa=bs?he:H(Sa,he,me),bs=!1,E.position.copy(Ma),E.lookAt(yh),Math.abs(E.fov-Sa)>.01&&(E.fov=Sa,E.updateProjectionMatrix());let Ue=ci==="cover"||Tn===3,Be=Ue?125:52;P.w!==Be&&(P.w=Be,Object.assign(P.shadow.camera,{left:-Be,right:Be,top:Be,bottom:-Be,near:20,far:420}),P.shadow.camera.updateProjectionMatrix());let Nn=Ue?90:Z.x+ft.x*16,nn=Ue?120:Z.z+ft.z*16;P.target.position.set(Nn,0,nn),P.position.set(Nn-70,170,nn+40)},Sh=function($){Bl.setFromAxisAngle(Bd,h?.6:hi*2.2),_e.forEach((Z,ft)=>{ba.compose(Wn.set(Z.x,Z.y,Z.z),Bl,Dn.setScalar(Z.got||ci==="cover"||Tn===3?0:.8)),gt.setMatrixAt(ft,ba)}),gt.instanceMatrix.needsUpdate=!0,gh.forEach((Z,ft)=>{Z.l>0&&(Z.l-=$,Z.vy-=Z.g*$,Z.x+=Z.vx*$,Z.y+=Z.vy*$,Z.z+=Z.vz*$);let bt=Z.l>0?Z.s*(Z.g<0?1.6-Z.l/Z.m*.8:Math.min(1,Z.l*2.5)):0;ba.compose(Wn.set(Z.x,Z.y,Z.z),Bl,Dn.setScalar(bt)),ts.setMatrixAt(ft,ba)}),ts.instanceMatrix.needsUpdate=!0},bh=function($){if(d)return;zl=requestAnimationFrame(bh);let Z=Ea?($-Ea)/1e3:.016,ft=Math.min(.05,Z);Ea=$,Z<.5&&ci==="ride"&&(pr=H(pr,1/Math.max(Z,.001),.04),pr<27?(Ta+=Z,Ta>2.5&&mr<4&&!c.has("hold")&&(Ta=0,mr++,pr=45,mr===1?m=Math.min(m,1):mr===2?(S.shadowMap.enabled=!1,P.castShadow=!1,p.traverse(j=>{for(let he of[].concat(j.material||[]))he.needsUpdate=!0})):m*=.75,S.setPixelRatio(m),wa())):Ta=0);let bt=+c.get("sp")||1;for(let j=0;j<bt;j++)vh(ft);Mh(ft*Math.min(bt,3)),Zt(ft,qe[0][0].position),Sh(ft),S.render(p,E)},v=[["Steam train",2,1.55,3.6,"steam"],["Wild West",2,1.5,4,"steam"],["Diesel",1,-.4,3.1,"diesel"],["Passenger",1,-1.2,3.2,"diesel"],["Bullet train",0,0,0,"electric"],["Electric",0,0,0,"electric"],["Tram",0,0,0,"electric"],["Subway",0,0,0,"electric"],["Little helper",1,1.2,2.9,"diesel"],["Snow plow",1,-.5,3.1,"diesel"]],R=[0,4,1,2,1,3,0,2,4,2],{engineK:C,tenderK:A}=(()=>{let $="#25445c",Z="#bfe9f7",ft="#1a1210",bt="#fff3d6",j=(be,Jt,je,Fe,We,ke,Xe,Ee,jn=0,Gl=0,zd=0)=>_(b(be,Jt,je,Fe),We,ke,Xe,Ee,jn,Gl,zd),he=be=>[-1,1].flatMap(Jt=>be(Jt)),Kt=(be,Jt,je=.3,Fe=.14)=>[...he(We=>[_(V(Fe*1.75,14),"#ffffff",We*je,be,Jt-.06),_(V(Fe,10),ft,We*je,be-.01,Jt+.12)]),_(new Mn(.27,.05,8,16,Math.PI),ft,0,be-.42,Jt+.05,0,0,Math.PI)],re=(be,Jt,je=.62)=>he(Fe=>[_(z(.12,.12,.12,14),"#fff6c9",Fe*je,be,Jt,O)]),me=(be="#23262b",Jt=4.4)=>j(1.75,.42,Jt,.14,be,0,.75,0),Ue=(be,Jt,je,Fe,We,ke,Xe=Z,Ee=1.9)=>[...Array(be)].map((jn,Gl)=>j(Ee,je,ke,.07,Xe,0,Jt,Fe+Gl*We)),Be=(be,Jt,je,Fe,We,ke,Xe,Ee=24,jn=0)=>_(z(be,Jt,je,Ee),Fe,We,ke,Xe,0,jn),Nn=(be,Jt,je,Fe,We,ke,Xe,Ee=28)=>{let jn=_(new ds(1,Ee,18),Fe);return jn.scale(be,Jt,je),jn.translate(We,ke,Xe),jn.computeVertexNormals(),jn},nn=(be,Jt,je=1.7,Fe=6)=>[...Array(Fe)].map((We,ke)=>j(je/Fe*.98,.34,.12,.02,ke%2?"#23262b":"#ffd23f",(ke-(Fe-1)/2)*je/Fe,be,Jt));function gn(be,Jt){if(!be)return He(Jt);let je=Jt===Oe[5],Fe=je?"#d3203a":"#fff7e6",We=Jt===Oe[6]?"#d3203a":"#23262b",ke;return be===1?ke=[me(We),_(z(.8,.8,2.7,32),Jt,0,1.68,.55,O),_(z(.84,.84,.45,32),"#23262b",0,1.68,1.85,O),_(z(.6,.6,.12,28),"#f7e6c4",0,1.68,2.1,O),j(1.8,1.9,1.45,.1,"#a5623c",0,1.9,-1.35),j(1.84,.7,.8,.08,Z,0,2.2,-1.35),j(2.25,.2,2,.09,Jt,0,2.95,-1.35),j(1.9,.14,1.7,.06,"#e2b548",0,3.1,-1.35),Be(.24,.24,.55,"#23262b",0,2.6,1.5),Be(.62,.22,.62,"#23262b",0,3.15,1.5),Be(.3,.62,.34,"#23262b",0,3.63,1.5),...[1.12,.1].map(Ee=>_(z(.83,.83,.12,32),"#e2b548",0,1.68,Ee,O)),_(V(.34,16),"#e2b548",0,2.5,.6),Be(.05,.05,.4,"#e2b548",0,2.6,-.2),_(V(.2,12),"#ffd23f",0,2.55,-.2),j(.5,.5,.42,.06,Jt,0,2.35,2.02),_(z(.17,.17,.12,16),"#fff6c9",0,2.35,2.26,O),...[-3,-2,-1,0,1,2,3].map(Ee=>j(.13,1.05,.13,.03,Jt,Ee*.25,.52,2.42-Math.abs(Ee)*.07,.62,0,Ee*-.05)),j(1.75,.16,.2,.04,Jt,0,.95,2.2),...Kt(1.86,2.08,.24,.12),Gt(-2.35)]:be===2?ke=[me(We),j(1.52,1.2,1,.22,Jt,0,1.5,1.72),j(1.86,2.05,1.15,.16,Jt,0,1.95,.75),j(1.9,.62,.62,.06,$,0,2.42,.75),j(1.45,.62,.1,.05,$,0,2.42,1.32),j(1.95,.2,1.35,.08,We,0,3.02,.75),j(1.5,1.72,2.35,.14,Jt,0,1.78,-1.02),j(1.54,.26,2.3,.05,Fe,0,1.42,-1.02),j(1.56,.26,.9,.05,Fe,0,1.42,1.72),j(1.9,.26,1.17,.05,Fe,0,1.42,.75),...[-.5,-1.05,-1.6].map(Ee=>j(1.56,.5,.36,.04,"#3a3f46",0,2.1,Ee)),j(.62,.2,1.6,.05,"#3a3f46",0,2.7,-1.05),Be(.16,.16,.3,"#23262b",0,2.85,-.4),...he(Ee=>[j(.07,.07,4.3,.02,"#e6ebef",Ee*.88,1.42,-.05),...[-1.9,-.9,1.4].map(jn=>j(.06,.62,.06,.02,"#e6ebef",Ee*.88,1.12,jn))]),...nn(.72,2.24),_(z(.17,.17,.12,16),"#fff6c9",0,2.02,2.2,O),...Kt(1.72,2.2,.3,.12),...he(Ee=>_(z(.07,.13,.4,10),"#e2b548",Ee*.3,3.2,1.05,O)),Gt(-2.35)]:be===3?ke=[me(We),j(1.86,1.95,3.3,.42,Jt,0,1.85,-.5),Nn(.93,.98,1.35,Jt,0,1.84,1),Nn(.8,.6,.95,Jt,0,1.35,1.5),j(1.89,.2,3.2,.05,Fe,0,1.32,-.5),j(1.89,.1,3.2,.03,Fe,0,1.6,-.5),j(1.2,.5,.75,.1,$,0,2.38,1.12,-.5),...Ue(4,2.24,.52,-1.85,.72,.46),j(1.3,.2,2.9,.08,"#d7dde2",0,2.86,-.6),...[-1.4,-.7].map(Ee=>Be(.18,.18,.24,"#23262b",0,3,Ee)),_(z(.26,.26,.2,18),"#fff6c9",0,1.98,2.14,O),...Kt(1.6,2.36,.32,.13),Gt(-2.35)]:be===4?ke=[me("#5b6068",3.9),j(1.86,1.85,2.5,.45,"#f7f9fb",0,1.78,-.95),Nn(.93,.98,2.35,"#f7f9fb",0,1.72,.12),Nn(.945,.3,2.36,Jt,0,1.3,.12),j(1.9,.3,2.45,.1,Jt,0,1.3,-.95),Nn(.62,.46,1.05,$,0,2.2,.72),...Ue(4,2.1,.34,-1.95,.52,.34,$),j(1.1,.1,2.2,.05,Jt,0,2.72,-.95),...he(Ee=>Nn(.16,.1,.3,"#fff6c9",Ee*.5,1.55,1.98,14)),...Kt(1.5,2.32,.26,.11),Gt(-2.35)]:be===5?ke=[me(We),j(1.86,1.75,4.1,.2,Jt,0,1.82,0),j(1.7,.75,4.3,.22,Jt,0,1.4,0),j(1.89,.22,4.12,.05,Fe,0,1.5,0),j(1.5,.6,.12,.06,$,0,2.3,2.05,-.08),j(1.9,.46,.5,.06,$,0,2.32,1.5),...[-1.5,-.75,0].map(Ee=>j(1.9,.42,.5,.05,"#3a3f46",0,2.28,Ee)),j(1.6,.16,3.8,.06,"#d7dde2",0,2.76,0),...he(Ee=>[Be(.13,.13,.3,"#a5623c",Ee*.45,2.95,-.9),j(.08,1.15,.08,.02,"#3a3f46",Ee*.42,3.2,-.55,.75),j(.08,1.15,.08,.02,"#3a3f46",Ee*.42,3.9,-.55,-.75)]),j(1.7,.09,.2,.03,"#d3203a",0,4.28,-.18),...re(1.32,2.18,.6),...Kt(1.78,2.12,.32,.13),Gt(-2.35)]:be===6?ke=[me(We,4),j(1.86,1,4.1,.3,Jt,0,1.35,0),j(1.89,.14,4,.04,"#e2b548",0,1.82,0),j(1.76,1.05,3.9,.22,bt,0,2.3,0),...Ue(5,2.34,.66,-1.5,.75,.54,Z,1.82),j(1.3,.68,.12,.06,Z,0,2.36,1.95),j(1.98,.2,4.25,.09,Jt,0,2.94,0),j(1.2,.26,2.6,.1,bt,0,3.12,0),j(.08,.08,2.3,.02,"#3a3f46",0,3.85,-.85,.52),_(V(.14,10),"#e2b548",0,4.42,-1.85),_(z(.24,.24,.16,18),"#fff6c9",0,1.02,2.12,O),j(1.1,.28,.14,.04,ft,0,3.12,1.35),...Kt(1.58,2.08,.32,.13),Gt(-2.35)]:be===7?ke=[me("#3a3f46"),j(1.86,2.05,4.2,.16,"#c7ced5",0,1.86,0),j(1.9,.3,4.22,.04,Jt,0,1.42,0),...[.95,1.12,2.72].map(Ee=>j(1.89,.05,4.2,.02,"#98a2ab",0,Ee,0)),...Ue(3,2.22,.62,-1.5,1.05,.62,$),...[-.98,.07].map(Ee=>j(1.91,1.35,.34,.03,"#e9edf0",0,1.85,Ee)),j(1.72,.85,.12,.08,$,0,2.3,2.08),j(.95,.26,.1,.04,ft,0,2.78,2.1),_(z(.14,.14,.12,18),Jt,-.28,2.78,2.13,O),j(.36,.1,.12,.03,"#ffd23f",.12,2.78,2.12),j(1.7,.14,3.9,.06,"#98a2ab",0,2.94,0),...re(1.1,2.14,.62),...Kt(1.62,2.12,.32,.13),Gt(-2.35)]:be===8?ke=[me(We,4.2),j(1.42,1.15,2.3,.2,Jt,0,1.52,.85),j(1.46,.5,.12,.03,"#3a3f46",0,1.05,2),j(1.86,2.3,1.45,.15,Jt,0,2.05,-1.2),j(1.9,.72,.85,.07,Z,0,2.6,-1.2),j(1.4,.6,.1,.05,Z,0,2.62,-.46),j(2.1,.22,1.75,.1,We,0,3.26,-1.2),_(z(.2,.24,.26,16),"#ff9d2e",0,3.48,-1.2),Be(.14,.14,.75,"#23262b",.4,2.4,1.2),...[.3,.75,1.2].map(Ee=>j(1.45,.5,.24,.03,"#3a3f46",0,1.6,Ee)),...nn(.74,2.16),...Kt(1.56,2.02,.26,.12),Gt(-2.3)]:ke=[me(We),j(1.8,1.75,2.4,.15,Jt,0,1.8,-1),j(1.86,2,1.2,.16,Jt,0,1.95,.65),j(1.9,.62,.7,.06,Z,0,2.42,.65),j(1.45,.62,.1,.05,Z,0,2.42,1.24),j(1.98,.22,1.4,.09,"#f7f9fb",0,3.02,.65),j(1.84,.24,2.4,.05,Fe,0,1.45,-1),...[-.5,-1.1,-1.7].map(Ee=>j(1.84,.5,.34,.04,"#3a3f46",0,2.1,Ee)),j(1.4,.16,1.9,.06,"#f7f9fb",0,2.72,-1.1),Be(.16,.16,.3,"#23262b",0,2.9,-.5),_(z(.8,1.4,1.3,3).scale(1,1,.72),"#ff8a1f",0,.88,1.75),_(z(1.4,1.46,.2,3).scale(1,1,.72),"#23262b",0,.2,1.75),_(z(.84,.8,.12,3).scale(1,1,.72),"#23262b",0,1.56,1.75),_(z(.16,.2,.24,14),"#ff9d2e",0,3.22,.5),...he(Ee=>[_(V(.3,10),"#ffffff",Ee*1.15,.42,1.9),_(V(.22,10),"#eef6fb",Ee*1.3,.62,1.5)]),...Kt(1.9,1.56,.34,.14),Gt(-2.35)],oe(ke,2.25)}function Un(be,Jt){let je=Jt===Oe[5]?"#d3203a":"#fff7e6",Fe=(Xe=2.5)=>j(1.7,.36,Xe,.12,"#23262b",0,.75,0),We=[Gt(-1.4)],ke;if(be===1)ke=[...Me(Jt,2.6),...[-.45,0,.45].flatMap(Xe=>[_(z(.22,.22,2.1,14),"#a5673f",Xe,1.5,0,O),_(z(.17,.17,2.14,14),"#ecc899",Xe,1.5,0,O)]),...[-.22,.22].map(Xe=>_(z(.22,.22,2.1,14),"#8d5a34",Xe,1.86,0,O))];else if(be===2||be===9)ke=[Fe(),_(z(.78,.78,2.3,30),be===9?"#f7f9fb":"#d7dde2",0,1.7,0,O),...[-.75,.75].map(Xe=>_(z(.81,.81,.16,30),Jt,0,1.7,Xe,O)),Be(.26,.26,.26,"#5b6068",0,2.5,0),...We];else if(be===3)ke=[Fe(),j(1.84,1.85,2.5,.3,Jt,0,1.8,0),j(1.88,.2,2.4,.05,je,0,1.32,0),...Ue(3,2.15,.54,-.72,.72,.48),j(1.3,.18,2.2,.08,"#d7dde2",0,2.76,0),...We];else if(be===4)ke=[Fe(2.3),j(1.86,1.85,2.55,.42,"#f7f9fb",0,1.78,0),j(1.9,.3,2.5,.08,Jt,0,1.3,0),...Ue(4,2.1,.34,-.8,.53,.34,$),j(1.1,.1,2.1,.05,Jt,0,2.72,0),...We];else if(be===5)ke=[Fe(),j(1.84,1.7,2.5,.14,Jt,0,1.8,0),j(1.88,.2,2.48,.04,je,0,1.5,0),...[-.7,0,.7].map(Xe=>j(1.88,.7,.4,.04,"#e9edf0",0,2,Xe)),j(1.6,.14,2.3,.06,"#d7dde2",0,2.7,0),...We];else if(be===6)ke=[Fe(),j(1.84,.8,2.5,.2,Jt,0,1.25,0),j(1.88,.12,2.45,.04,"#e2b548",0,1.64,0),...he(Xe=>[-1.05,-.35,.35,1.05].map(Ee=>j(.12,1.2,.12,.03,bt,Xe*.8,2.2,Ee))),j(1.98,.2,2.65,.09,Jt,0,2.86,0),...he(Xe=>[_(V(.4,14),Xe>0?"#ffb3c1":"#ffe06b",0,1.95,Xe*.62),_(V(.07,8),ft,.14,2.02,Xe*.62+.36),_(V(.07,8),ft,-.14,2.02,Xe*.62+.36)]),...We];else if(be===7)ke=[Fe(),j(1.86,2,2.5,.14,"#c7ced5",0,1.84,0),j(1.9,.3,2.52,.04,Jt,0,1.42,0),...Ue(2,2.2,.6,-.72,1.44,.6,$),j(1.91,1.35,.5,.03,"#e9edf0",0,1.85,0),j(1.7,.14,2.3,.06,"#98a2ab",0,2.9,0),...We];else if(be===8)ke=[Fe(),j(1.75,.24,2.5,.06,"#c98d5c",0,1,0),j(.95,.9,.95,.06,"#e0a868",-.3,1.58,.55),j(.8,.75,.8,.06,Jt,.35,1.5,-.6),j(.6,.55,.6,.05,"#ffd23f",-.35,2.3,.5),...We];else return oe([...Me(Jt,2.6),...Ie("#22252b",7,.4).map(Xe=>Xe.scale(1,1,.75))],1.3);return oe(ke,1.3)}return{engineK:gn,tenderK:Un}})();{let $=L(256,256,(ft,bt,j)=>{ft.clearRect(0,0,bt,j);for(let he=0;he<5200;he++){ft.globalAlpha=.1+l()*.16,ft.strokeStyle=he%2?"#fff":"#000",ft.lineWidth=1;let Kt=l()*bt,re=l()*j,me=l()*7;ft.beginPath(),ft.moveTo(Kt,re),ft.lineTo(Kt+Math.cos(me)*4,re+Math.sin(me)*4),ft.stroke()}},[34,40]),Z=new Pe(new _i(ht,ut),new en({map:$,transparent:!0,roughness:1,depthWrite:!1,opacity:.55}));Z.rotation.x=-O,Z.position.set(ht/2,0,ut/2),Z.receiveShadow=!0,p.add(Z)}P.position.set(-10,170,160),P.intensity=3.2,Object.assign(P.shadow.camera,{left:-52,right:52,top:52,bottom:-52,near:20,far:260}),P.shadow.mapSize.set(f?1536:2560,f?1536:2560),P.shadow.normalBias=.09,P.shadow.camera.updateProjectionMatrix();let F=($,Z,ft)=>Math.max(Z,Math.min(ft,$)),H=($,Z,ft)=>$+(Z-$)*ft;{let $=bn.mount,Z=M($.p.slice($.tun[0]+1,$.tun[1])),ft=[];for(let j=0;j<=14;j++){let he=Math.PI*j/14;ft.push([Math.cos(he)*1.95,j===0||j===14?0:1.8+Math.sin(he)*2.6])}let bt=new Pe(U(Z,ft,!1),new en({color:"#4a3a2e",roughness:1,side:an}));bt.material.side=fn,p.add(bt)}{let{p:$,a:Z}=St("back",.04),ft=q($.x,$.z,Z);ft.add(tt([_(b(9,.3,4.2,.1),"#6b7078",0,.02,0),...[-1,1].flatMap(bt=>[_(z(.42,.5,1.7,14),"#cfd3d8",bt*2.9,.85,bt*1.2),_(V(.34),"#d9322a",bt*2.9,2,bt*1.2)])])),ne.arms=[-1,1].map(bt=>{let j=new An;return j.position.set(bt*2.9,1.5,bt*1.2),j.add(tt([...Array(6)].map((he,Kt)=>_(b(.95,.34,.3,.05),Kt%2?"#d9322a":"#f7f5ef",-bt*(.5+Kt*.93),0,0)))),ft.add(j),[j,bt]}),ne.gateP=$}{let $=ne.heli=new An;$.add(tt([_(V(1.3),"#f5c518",0,1.7,.3,0,0,0,1,.95,1.35),_(V(1.05),"#bfe9f7",0,1.85,1.05,0,0,0,.95,.8,1),_(z(.2,.42,3.4,12),"#f5c518",0,1.9,-2.7,O),_(b(.18,1.3,.8,.05),"#d9322a",0,2.5,-4.2),_(z(.13,.13,.9,8),"#2b2c31",0,3.1,.2),...[-1,1].flatMap(ft=>[_(b(.18,.18,3.2,.06),"#2b2c31",ft*.85,.12,.2),_(b(.12,.8,.12,.03),"#2b2c31",ft*.75,.5,.9),_(b(.12,.8,.12,.03),"#2b2c31",ft*.75,.5,-.5)])]));let Z=ne.rotor=tt([_(b(7,.09,.42,.03),"#2b2c31",0,0,0),_(b(.42,.09,7,.03),"#2b2c31",0,0,0)]);Z.position.set(0,3.55,.2),$.add(Z),$.position.set(0,4.98,0),ne.pad.add($),ne.padP=ne.pad.position.clone(),ne.fly=0}let K=new An;K.position.copy(hr),p.add(K);let nt=dt("#565b62",.5),rt=tt([_(z(5.3,5.3,.3,44),"#9aa0a7",0,.3,0),_(b(9.8,.06,.3,.02),"#7f858c",0,.46,0)]);K.add(rt);let X=null,it=0,st=0;Ft(li[4].arcs["0-3"].p);let xt=[];for(let $ of p.children)if($.isGroup&&$.fade){let Z=new Map;$.traverse(ft=>{ft.isMesh&&(Z.has(ft.material)||Z.set(ft.material,ft.material.clone()),ft.material=Z.get(ft.material))}),xt.push({g:$,m:[...Z.values()],k:1})}let $t=(()=>{let $=new gi;for(let ft=0;ft<10;ft++){let bt=ft*Math.PI/5-O,j=ft%2?.42:.95;$[ft?"lineTo":"moveTo"](Math.cos(bt)*j,Math.sin(bt)*j)}$.closePath();let Z=new Li($,{depth:.22,bevelEnabled:!0,bevelSize:.06,bevelThickness:.06,bevelSegments:1});return Z.rotateZ(Math.PI),Z})(),_e=[];for(let $ in bn){let Z=bn[$];for(let ft=16;ft<Z.n-6;ft+=26){if(Z.tun&&ft>Z.tun[0]-6&&ft<Z.tun[1]+6)continue;let bt=Z.p[ft];_e.push({x:bt.x,y:bt.y+2.9,z:bt.z,got:0})}}let gt=new Yi($t,new en({color:"#ffd23f",emissive:"#ffb300",emissiveIntensity:.5,roughness:.35}),_e.length);gt.frustumCulled=!1,p.add(gt);let qt={rounds:0,got:{}};{let $=u("load");if($&&typeof $=="object"){qt.rounds=+$.rounds||0;for(let Z in $.got||{})_e[Z]&&(qt.got[Z]=1,_e[Z].got=1)}}let Ae=()=>u("save",{rounds:qt.rounds,got:{...qt.got}}),fe=t.color||Oe[0],pe=v[t.kind]?t.kind:0,Ze=v[pe],qe=[[C(pe,fe),2.25],[A(pe,fe),1.3],[oe([...Me(fe,3.8),_(b(1.6,.25,.7,.06),"#e8c08a",0,1.3,.85),_(b(1.6,.25,.7,.06),"#e8c08a",0,1.3,-.85),...Rt(20).map($=>$.translate(0,.95,.8)),...Rt(19).map($=>$.translate(0,.95,-.95))],1.9),1.9],[oe([...Me(Qe[1],3.4),...k[1](fe)],1.7),1.7]];{let $=0;qe.forEach((Z,ft)=>{$+=ft?qe[ft-1][1]+Z[1]+.35:Z[1],Z.push($)})}let Ss=qe.at(-1)[2]+qe.at(-1)[1];qe.forEach(([$])=>p.add($));let Ye=[],En=0,Pn=0,Ln=0,dr=0,mn=null,Ne=null,Qn=null,ci="cover",Tn=0,hi=0,uh=0,Cl=0,Il=-1,Wn=a(),Dn=a(),ui=a(),Y_=a(),xa=a(0,0,1),Pl=($,Z)=>{Ye.push({p:Z?[...$.p].reverse():$.p,len:$.len,n:$.n,e:$,dir:Z}),Ye.length>9&&Ye.shift(),mn=null,Ne=null},Id=()=>{let $=Ye.at(-1);if(!$.e)return null;let[Z,ft]=$.e.ends[$.dir?0:1];return{n:li[Z],l:ft}},dh=($,Z)=>{let ft=Ye.length-1;for(;$<0&&ft>0;)ft--,$+=Ye[ft].len;let bt=Ye[ft],j=F($/bt.len,0,1)*bt.n,he=Math.min(bt.n-1,Math.floor(j));return Z.lerpVectors(bt.p[he],bt.p[he+1],j-he)},fh=($,Z)=>{let ft=$.legs[Z],bt=$.ways.filter(Kt=>Kt.includes(Z)).map(([Kt,re])=>Kt===Z?re:Kt),j=-ft.out.x,he=-ft.out.z;return bt.map(Kt=>{let re=$.arcs[Z+"-"+Kt].p,me=re.at(-1),Ue=me.x-ft.p.x,Be=me.z-ft.p.z;return{b:Kt,side:j*Be-he*Ue,ang:Math.atan2(j*Be-he*Ue,j*Ue+he*Be)}}).sort((Kt,re)=>Kt.ang-re.ang)},ph=($,Z)=>{let ft=$.legs[Z];return ft.l==="mount"?ft.e?"Mountain tunnel":"Mountain top":ft.l==="gate"?$.n==="table"?"Rainbow":"Turntable":ft.l==="back"?$.n==="table"?"Red station":"Rainbow":ft.l==="left"?"Black bridge":ft.l==="wiggle"?"Crane":ft.l==="spurA"?$.n==="fan"?"Log yard":"Black bridge":ft.l==="spurB"?$.n==="logs"?"Little loop":"Log yard":ft.l==="logs"?ft.e?"Logs":"Log loop":"Little loop"},va=70,ts=new Yi(V(.5,8),new en({roughness:1,transparent:!0,opacity:.9}),va),gh=[...Array(va)].map(()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1,g:0,m:1})),ya=0;ts.frustumCulled=!1,p.add(ts);let _h=new ve("#fff");for(let $=0;$<va;$++)ts.setColorAt($,_h);let Dl=($,Z,ft,bt,j,he,Kt,re,me,Ue)=>{Object.assign(gh[ya],{x:$,y:Z,z:ft,vx:bt,vy:j,vz:he,l:re,m:re,s:me,g:Ue}),ts.setColorAt(ya,_h.set(Kt)),ts.instanceColor.needsUpdate=!0,ya=(ya+1)%va},Nl=$=>{let Z=qe[0][0];if(Ze[1]){Ze[1]===1&&($=Math.ceil($/3));for(let ft=0;ft<$;ft++)Wn.set(0,Ze[3],Ze[2]).applyMatrix4(Z.matrixWorld),Dl(Wn.x,Wn.y,Wn.z,(l()-.5)*1.2,2.6+l()*1.6,(l()-.5)*1.2,Ze[1]===1?"#c9ced4":"#ffffff",1.2,(Ze[1]===1?.35:.5)+l()*.4,-.5)}},Ld=$=>{for(let Z=0;Z<50;Z++)Dl($.x+(l()-.5)*5,$.y+4,$.z+(l()-.5)*5,(l()-.5)*13,7+l()*8,(l()-.5)*13,["#e2382c","#2f77b8","#ffd23f","#3a9a4c","#e8639a"][Z%5],1.9,.6,11)},Ul=0,Dd=($,Z="",ft=2.6)=>{let bt=r("say");bt.textContent=$,bt.className=Z,bt.hidden=!1,Ul=ft},Nd='<svg viewBox="0 0 24 24"><path d="m12 2 3 6.700 7.200.8-5.400 4.900 1.500 7.200L12 18l-6.300 3.600 1.500-7.200L1.800 9.500 9 8.700z"/></svg>',Fl=()=>{r("stars").innerHTML=Nd+Object.keys(qt.got).length+" of "+_e.length},Ol={L:"#2f74d0",M:"#2f8f4a",R:"#ff8a2a"},ns={};for(let $ in Ol){let Z=new gi([[-.9,-1.2],[-.9,.2],[-1.9,.2],[0,2.2],[1.9,.2],[.9,.2],[.9,-1.2]].map(j=>new Bt(...j))),ft=new Pe(new Li(Z,{depth:.3,bevelEnabled:!1}),new en({color:Ol[$],emissive:Ol[$],emissiveIntensity:.6}));ft.geometry.rotateX(O);let bt=new An;bt.add(ft),bt.visible=!1,p.add(bt),ns[$]=bt}let xh=$=>$.length===3?["L","M","R"]:["L","R"],fr=$=>{if(!Ne)return;let Z=xh(Ne.w).indexOf($);Z<0||(mn!==Z&&(mn=Z,u("knock"),Ne.n.table&&(Ft(Ne.n.arcs[Ne.l+"-"+Ne.w[Z].b].p),u("clunk"))),Ln||(Ln=1,es()))},Ma=a(),yh=a(),Sa=31,bs=!0,Fd=a(272,132,114),Od=a(76,0,114),ba=new Ge,Bl=new Bn,Bd=a(0,1,0),Ea=0,zl=0,pr=60,Ta=0,mr=0,wa=()=>{S.setSize(innerWidth,innerHeight,!1),E.aspect=innerWidth/innerHeight,E.updateProjectionMatrix(),bs=!0};r("go").onclick=()=>{Ln=Ln?0:1,u(Ln?"clunk":"brakes"),es()},r("fast").onclick=()=>{dr=4,Ln=1,es(),Nl(3)},r("toot").onclick=()=>{u("toot",2),Nl(6)},r("turn").onclick=Ll;for(let $ of["L","M","R"])r($).onclick=()=>fr($);let Eh=["Behind","Driver","Sky","Room"];r("view").onclick=()=>{Tn=(Tn+1)%4,r("view").textContent=Eh[Tn],u("knock")},r("start").onclick=()=>{r("cover").hidden=!0,kl(0),ci="ride",Ln=1,es(),u("clunk")};let Th=$=>{let Z=$.key,ft=n.activeElement;if(Z==="Escape"){$.stopPropagation(),Aa();return}if(Z==="ArrowLeft")fr("L");else if(Z==="ArrowRight")fr("R");else if(Z==="ArrowUp")Ne&&Ne.w.length===3?fr("M"):r("fast").click();else if(Z==="ArrowDown")Ll();else if(Z===" "){if(ft?.tagName==="BUTTON")return;r("go").click()}else if(Z==="w")r("toot").click();else if(Z==="v")r("view").click();else return;$.preventDefault()},wh=()=>{Ea=0};addEventListener("resize",wa),addEventListener("keydown",Th,!0),document.addEventListener("visibilitychange",wh);let Ah=()=>{if(!d){d=!0,cancelAnimationFrame(zl),Ae(),removeEventListener("resize",wa),removeEventListener("keydown",Th,!0),document.removeEventListener("visibilitychange",wh);try{p.traverse($=>{$.geometry?.dispose();for(let Z of[].concat($.material||[]))Z.map?.dispose(),Z.dispose()}),p.environment?.dispose(),p.background?.dispose?.(),S.dispose(),S.forceContextLoss()}catch{}e.remove()}},Aa=($="done",Z)=>{Ah(),vs=null,u($,Z)};r("back").onclick=()=>{u("knock"),Aa()},r("home").onclick=()=>{u("knock"),Aa("home")},r("c").addEventListener("webglcontextlost",$=>{$.preventDefault(),d||Aa("done","no3d")});let kl=$=>["bot","view","stars"].forEach(Z=>r(Z).style.visibility=$?"hidden":"");return kl(1),Pl(bn.wiggle,1),En=bn.wiggle.len*.42,Fl(),es(),r("view").textContent=Eh[0],wa(),mh(0),zl=requestAnimationFrame(bh),s.X={EDGES:bn,NODES:li,STARS:_e,S:qt,TRAIN:qe,get st(){return{state:ci,s:En,sp:Pn,want:Ln,ask:Ne&&{n:Ne.n.n,l:Ne.l,w:Ne.w.map($=>ph(Ne.n,$.b))},choice:mn,flip:!!Qn,e:Ye.at(-1).e?.name,node:Ye.at(-1).node,len:Ye.at(-1).len,dir:Ye.at(-1).dir,q3:mr,fps:pr}},step:$=>{for(let Z=0;Z<$;Z++)vh(1/30)},pick:fr,turnRound:Ll,view:$=>{Tn=$},go($){Ln=$,es()},fast(){dr=4},ride(){ci="ride",r("cover").hidden=!0,kl(0)},jump($,Z,ft){Ye=[],Qn=null,Pl(bn[$],Z),En=ft,Pn=0,bs=!0},render(){Mh(1),Zt(1,qe[0][0].position),Sh(0),S.render(p,E)},info:()=>S.info.render},s.close=Ah,s}}window.RayRailway={open(i,t={}){return vs?.close(),vs=q_(i,t),!!vs},close(){vs?.close(),vs=null},get now(){return vs}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
